// Cedar guide: absolute milliseconds for listings, local calendar days for navigation.
// Listings are inert display data. Only the demo fixture below can supply a playable cue.
const MINUTE = 60_000;
const STEP = 30 * MINUTE;
const cueArt = new Map([[0, 'hero'], [100, 'forest'], [170, 'trailer'], [360, 'chapter'], [435, 'outro']]);
const demoCues = new WeakMap();

export function guideDay(timestamp, offset = 0) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  const start = date.getTime();
  date.setDate(date.getDate() + 1);
  const end = date.getTime();
  return { start, end, ticks: Array.from({length: Math.ceil((end - start) / STEP)}, (_, i) => start + i * STEP) };
}

const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().trim();
export function guideStatus({ start, end }, now) {
  return now < start ? 'Upcoming' : now < end ? 'Now' : 'Ended';
}

// Adapter for an already authorized, profile-scoped snapshot. No URL, account,
// provider metadata, or playback fields are interpreted. Keep original times even
// when clipping a cell at midnight so elapsed/remaining time stays accurate.
export function projectGuide(channels, day, { category = '', query = '' } = {}) {
  const needle = normalize(query);
  const rows = [];
  for (const { id, name, category: group, programmes } of channels) {
    if (category && category !== group) continue;
    const wholeRow = normalize(name).includes(needle);
    const entries = programmes.filter(p => p && Number.isSafeInteger(p.start) && Number.isSafeInteger(p.end)
      && p.start < p.end && p.end > day.start && typeof p.title === 'string' && p.title.trim())
      .sort((a, b) => a.start - b.start);
    const cells = [];
    let cursor = day.start;
    for (const [index, p] of entries.entries()) {
      if (p.start >= day.end) break;
      const left = Math.max(cursor, p.start);
      const right = Math.min(p.end, day.end);
      if (left >= right) continue;
      if (left > cursor) cells.push({left: cursor, right: left});
      let nextIndex = index + 1;
      while (entries[nextIndex]?.end <= p.end) nextIndex++;
      const next = entries[nextIndex];
      cells.push({ left, right, start: p.start, end: p.end, title: p.title, next: next?.title, nextStart: next?.start,
        cue: demoCues.get(p), match: wholeRow || normalize(p.title).includes(needle) });
      cursor = right;
    }
    if (cursor < day.end) cells.push({left: cursor, right: day.end});
    if (wholeRow || cells.some(cell => cell.match)) rows.push({id, name, category: group, cells});
  }
  return rows;
}

// Illustrative slots, not claimed runtimes or broadcasts. The extra slot supplies
// tomorrow's "Up next" without assuming there are 24 hours in a local day.
export function demoSchedule(day, clips) {
  const approved = clips.filter(c => cueArt.get(c.at) === c.art && cueArt.has(c.at));
  const channel = (id, name, category, sequence, duration) => {
    const programmes = [];
    if (sequence.length) {
      for (let start = day.start, n = 0; start <= day.end; n++) {
        const clip = sequence[n % sequence.length];
        const end = start < day.end ? Math.min(start + duration, day.end) : start + duration;
        const item = { start, end, title: clip.title };
        demoCues.set(item, clip.at);
        programmes.push(item);
        start = end;
      }
    }
    return {id, name, category, programmes};
  };
  return [
    channel('film', 'Film Club', 'Movies', approved.filter(c => c.at === 0), STEP * 2),
    channel('chapters', 'Highlights', 'Chapters', approved.filter(c => c.at > 0), STEP),
    channel('extra', 'Extras', 'Chapters', [], STEP)
  ];
}

function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function button(className, text, label) {
  const node = element('button', className, text);
  node.type = 'button';
  if (label) node.setAttribute('aria-label', label);
  return node;
}
function picker(label) {
  const select = element('select', 'cg-select');
  select.setAttribute('aria-label', label);
  return select;
}

export function mountLiveGuide(container, { clips, onPlay, guideStyle, timeFormat }) {
  const root = element('div', 'cg');
  const heading = element('header', 'cg-heading');
  const title = element('h1', '', 'Live Guide');
  title.id = 'live-title';
  heading.append(title, element('span', 'cg-badge', 'Demo schedule'));
  const note = element('p', 'cg-note', 'Sample time slots from Big Buck Bunny. Playback opens the film, not a live feed.');
  const filters = element('div', 'cg-filters');
  const category = picker('Channel category');
  const search = element('input', 'search');
  search.type = 'search';
  search.maxLength = 160;
  search.autocomplete = 'off';
  search.placeholder = 'Search channels & programs';
  search.setAttribute('aria-label', search.placeholder);
  filters.append(category, search);

  const preview = element('div', 'cg-preview');
  const poster = element('img', 'cg-art');
  poster.alt = '';
  const copy = element('div', 'cg-copy');
  const channelInfo = element('p', 'cg-channel-info');
  const programme = element('h2', '');
  const timing = element('p', 'cg-time');
  const next = element('p', 'cg-next');
  copy.setAttribute('aria-live', 'polite');
  copy.setAttribute('aria-atomic', 'true');
  copy.append(channelInfo, programme, timing, next);
  const play = button('primary cg-play', 'Play sample');
  preview.append(poster, copy, play);

  const controls = element('div', 'cg-controls');
  const date = picker('Guide day');
  const earlier = button('cg-shift', '‹', 'Earlier programs');
  const later = button('cg-shift', '›', 'Later programs');
  const nowButton = button('cg-now', 'Now', 'Jump to now');
  controls.append(date, earlier, nowButton, later);
  const board = element('div', 'cg-board');
  board.setAttribute('role', 'group');
  board.setAttribute('aria-label', 'Demo schedule. Use arrow keys to browse programs.');
  const message = element('div', 'cg-message');
  message.setAttribute('role', 'status');
  const reset = button('secondary cg-reset', 'Clear filters');
  root.append(heading, note, filters, preview, controls, board, message, reset);
  container.replaceChildren(root);

  let day, clock, selected, pointer, activeRows, ticks, corner;
  let follow = true, tickWidth = 0, frame = 0, pendingScroll = true;
  const dayLabel = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const percentage = t => ((t - day.start) / (day.end - day.start)) * 100 + '%';
  const format = t => clock.format(t);

  function showSelection(cell, timestamp) {
    if (selected && selected !== cell) {
      selected.node.tabIndex = -1;
      selected.node.setAttribute('aria-pressed', 'false');
    }
    selected = cell;
    preview.hidden = !cell;
    if (!cell) return;
    cell.node.tabIndex = 0;
    cell.node.setAttribute('aria-pressed', 'true');
    const status = guideStatus(cell, timestamp);
    const text = status + ' · ' + cell.name;
    if (channelInfo.textContent !== text) channelInfo.textContent = text;
    if (programme.textContent !== cell.title) programme.textContent = cell.title;
    const when = format(cell.start) + ' – ' + format(cell.end);
    if (timing.textContent !== when) timing.textContent = when;
    const following = cell.next === cell.title ? 'Repeats at ' + format(cell.nextStart)
      : cell.next ? 'Up next · ' + cell.next : '';
    if (next.textContent !== following) next.textContent = following;
    const art = cueArt.get(cell.cue);
    play.hidden = poster.hidden = !art;
    if (art && poster.getAttribute('src') !== './art/' + art + '.webp') poster.src = './art/' + art + '.webp';
    play.setAttribute('aria-label', 'Play sample: ' + cell.title);
  }

  function position() {
    const width = board.clientWidth - corner.offsetWidth;
    if (width <= 0 || !ticks.length) return;
    tickWidth = ticks[0].getBoundingClientRect().width;
    if (pendingScroll && tickWidth) {
      const timestamp = Date.now();
      const target = selected && guideStatus(selected, timestamp) !== 'Now' ? selected.left : timestamp;
      board.scrollLeft = Math.floor((target - day.start) / STEP) * tickWidth;
      pendingScroll = false;
    }
    earlier.disabled = board.scrollLeft <= 1;
    later.disabled = board.scrollLeft + board.clientWidth >= board.scrollWidth - 1;
    // A half-visible label like ":00 AM" is worse than an empty edge.
    for (const [index, label] of ticks.entries()) {
      const start = index * tickWidth - board.scrollLeft + 7;
      const span = label.firstChild;
      span.style.visibility = start < 0 || start + span.offsetWidth > width ? 'hidden' : 'visible';
    }
  }

  function choose(cell, focus = false) {
    follow = false;
    showSelection(cell, Date.now());
    if (focus) {
      cell.node.focus({ preventScroll: true });
      const left = cell.node.getBoundingClientRect().left - corner.getBoundingClientRect().right;
      const available = board.clientWidth - corner.offsetWidth;
      if (left < 0 || left + cell.node.offsetWidth > available) board.scrollLeft += left;
      cell.node.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function keyboard(event, row, cell) {
    const rowIndex = activeRows.indexOf(row);
    const index = row.indexOf(cell);
    const delta = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (event.altKey || event.ctrlKey || event.metaKey || !delta) return;
    event.preventDefault();
    const other = activeRows[rowIndex + delta];
    const timestamp = Date.now();
    const anchor = guideStatus(cell, timestamp) === 'Now' ? timestamp : cell.left;
    const target = event.key === 'ArrowRight' || event.key === 'ArrowLeft' ? row[index + delta]
      : other?.find(c => c.left <= anchor && c.right > anchor)
        || other?.find(c => c.left >= anchor) || other?.at(-1);
    if (target) choose(target, true);
  }

  function tick(timestamp) {
    const isToday = day.start <= timestamp && timestamp < day.end;
    pointer.hidden = !isToday;
    if (isToday) pointer.style.left = percentage(timestamp);
    for (const row of activeRows) {
      for (const cell of row) {
        const current = guideStatus(cell, timestamp) === 'Now';
        cell.node.classList.toggle('cg-current', current);
        if (current) cell.node.setAttribute('aria-current', 'time');
        else cell.node.removeAttribute('aria-current');
        const fraction = Math.min(1, Math.max(0, (timestamp - cell.left) / (cell.right - cell.left)));
        cell.node.style.setProperty('--elapsed', fraction * 100 + '%');
        if (cell.remaining) cell.remaining.textContent = current ? Math.ceil((cell.end - timestamp) / MINUTE) + ' min left' : '';
      }
    }
    if (isToday && follow && selected && !search.value.trim() && guideStatus(selected, timestamp) !== 'Now') {
      const current = activeRows.flat().find(c => c.id === selected.id && c.left <= timestamp && timestamp < c.right);
      if (current) {
        if (document.activeElement === selected.node) current.node.focus({preventScroll: true});
        showSelection(current, timestamp);
        const width = board.clientWidth - corner.offsetWidth;
        const x = (timestamp - day.start) / STEP * tickWidth - board.scrollLeft;
        if (x < 0 || x >= width) pendingScroll = true;
      }
    }
    showSelection(selected, timestamp);
    position();
  }

  function render({ preserve = false } = {}) {
    const timestamp = Date.now();
    const today = guideDay(timestamp);
    if (!day || (follow && !search.value.trim())) day = today;
    const previous = preserve ? selected : null;
    const minimal = guideStyle === 'minimal';
    root.classList.toggle('cg-minimal', minimal);
    clock = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric', minute: '2-digit',
      ...(['24h', '24'].includes(timeFormat) ? { hourCycle: 'h23' } : ['12h', '12'].includes(timeFormat) ? { hour12: true } : {})
    });
    if (day.start < guideDay(timestamp, -3).start || day.start > guideDay(timestamp, 3).start) day = today;
    const channels = demoSchedule(day, clips);
    const oldGroup = category.value;
    category.replaceChildren(new Option('All channels', ''));
    for (const group of new Set(channels.map(c => c.category))) category.add(new Option(group, group));
    category.value = oldGroup;
    date.replaceChildren();
    for (let offset = -3; offset <= 3; offset++) {
      const { start } = guideDay(timestamp, offset);
      date.add(new Option(offset === 0 ? 'Today' : dayLabel.format(start), String(start)));
    }
    date.value = String(day.start);
    const rows = projectGuide(channels, day, { category: category.value, query: search.value });
    const track = element('div', 'cg-track');
    track.style.setProperty('--ticks', String((day.end - day.start) / STEP));
    const ruler = element('div', 'cg-row cg-ruler');
    corner = element('span', 'cg-rail', dayLabel.format(day.start));
    ruler.append(corner);
    const scales = element('div', 'cg-scale');
    ticks = day.ticks.map(t => {
      const mark = element('span', 'cg-mark');
      const offset = new Date(t).getTimezoneOffset();
      const repeated = [-1, 1].some(n => new Date(t + n * STEP * 2).getTimezoneOffset() !== offset &&
        format(t + n * STEP * 2) === format(t));
      mark.append(element('span', '', repeated ? new Intl.DateTimeFormat(undefined, {
        hour: 'numeric', minute: '2-digit', timeZoneName: 'short', hour12: clock.resolvedOptions().hour12
      }).format(t) : format(t)));
      return mark;
    });
    scales.append(...ticks);
    ruler.append(scales);
    track.append(ruler);
    const overlay = element('div', 'cg-overlay');
    pointer = element('div', 'cg-pointer');
    overlay.append(pointer);
    track.append(overlay);
    activeRows = [];
    for (const row of rows) {
      const buttons = [];
      const line = element('div', 'cg-row');
      line.dataset.channel = row.id;
      line.setAttribute('role', 'group');
      line.setAttribute('aria-label', row.name);
      const rail = element('div', 'cg-rail');
      const logo = element('span', 'cg-logo', row.name.split(' ').map(word => word[0]).join(''));
      logo.setAttribute('aria-hidden', 'true');
      rail.append(logo, element('span', 'cg-name', row.name));
      const lane = element('div', 'cg-lane');
      for (const cell of row.cells) {
        let node;
        if (!cell.title) {
          node = element('div', 'cg-gap');
          node.append(element('span', '', 'No Event Scheduled'));
        } else {
          node = button('cg-slot', '', [row.name, cell.title, format(cell.start) + ' to ' + format(cell.end)].join(', '));
          node.tabIndex = -1;
          node.setAttribute('aria-pressed', 'false');
          const content = element('span', 'cg-content');
          if (!minimal) content.append(element('span', 'cg-meta', row.name + ' · ' + format(cell.start)));
          content.append(element('span', 'cg-title', cell.title));
          if (!minimal) {
            cell.remaining = element('span', 'cg-remaining');
            content.append(cell.remaining);
          }
          node.append(content);
          if (cell.match) {
            Object.assign(cell, { id: row.id, name: row.name, node });
            buttons.push(cell);
            node.addEventListener('click', () => choose(cell));
            node.addEventListener('keydown', event => keyboard(event, buttons, cell));
          } else node.disabled = true;
        }
        node.style.left = percentage(cell.left);
        node.style.width = ((cell.right - cell.left) / (day.end - day.start)) * 100 + '%';
        lane.append(node);
      }
      if (buttons.length) activeRows.push(buttons);
      line.append(rail, lane);
      track.append(line);
    }
    board.replaceChildren(track);
    board.hidden = !rows.length;
    earlier.disabled = later.disabled = board.hidden;
    reset.hidden = rows.length > 0;
    message.textContent = rows.length ? '' : 'No matching channels or programs on this day.';
    const choices = activeRows.flat();
    const anchor = new Date(day.start);
    const time = new Date(timestamp);
    anchor.setHours(time.getHours(), time.getMinutes());
    const at = day.start === today.start ? timestamp : anchor.getTime();
    const selectedCell = choices.find(c => c.id === previous?.id && c.start === previous.start)
      || choices.find(c => c.left <= at && at < c.right) || choices.find(c => c.left >= at) || choices[0];
    showSelection(selectedCell, timestamp);
    pendingScroll = true;
    tick(timestamp);
  }

  play.addEventListener('click', () => {
    if (cueArt.has(selected?.cue)) onPlay(selected.cue);
  });
  date.addEventListener('change', () => { day = guideDay(Number(date.value)); follow = false; render(); });
  category.addEventListener('change', () => render());
  search.addEventListener('input', () => render());
  reset.addEventListener('click', () => {
    category.value = search.value = '';
    render();
    search.focus();
  });
  nowButton.addEventListener('click', () => {
    follow = true;
    search.value = '';
    day = guideDay(Date.now());
    render();
  });
  for (const [control, direction] of [[earlier, -1], [later, 1]]) {
    control.addEventListener('click', () => {
      if (!tickWidth || board.hidden) return;
      follow = false;
      board.scrollLeft += direction * tickWidth * Math.max(1, Math.floor((board.clientWidth - corner.offsetWidth) / tickWidth));
    });
  }
  board.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; position(); });
  });
  const size = new ResizeObserver(position);
  size.observe(board);
  function refresh() {
    const now = Date.now();
    if (!day || Number(date.options[3]?.value) !== guideDay(now).start) render({ preserve: !follow });
    else tick(now);
  }
  function refreshIfVisible() { if (!container.hidden && !document.hidden) refresh(); }
  document.addEventListener('visibilitychange', refreshIfVisible);
  const timer = setInterval(refreshIfVisible, 15_000);
  render();
  return {
    update(changes) {
      if (guideStyle === changes.guideStyle && timeFormat === changes.timeFormat) return;
      guideStyle = changes.guideStyle ?? guideStyle;
      timeFormat = changes.timeFormat ?? timeFormat;
      render({ preserve: true });
    },
    refresh,
    destroy() {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
      cancelAnimationFrame(frame);
      size.disconnect();
      root.remove();
    }
  };
}
