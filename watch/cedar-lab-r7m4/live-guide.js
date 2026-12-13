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
export function projectGuide(channels, day, { category = '', query = '', scope = 'all', now = Date.now() } = {}) {
  const needle = normalize(query);
  const rows = [];
  for (const { id, name, category: group, programmes } of channels) {
    if (category && category !== group) continue;
    const wholeRow = (scope !== 'programs' || !needle) && normalize(name).includes(needle);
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
        cue: demoCues.get(p), match: (scope !== 'now' || guideStatus(p, now) === 'Now') && (wholeRow || normalize(p.title).includes(needle)) });
      cursor = right;
    }
    if (cursor < day.end) cells.push({left: cursor, right: day.end});
    if ((wholeRow && scope !== 'now') || cells.some(cell => cell.match)) rows.push({id, name, category: group, cells});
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

// The same fictional lineup, programme order and descriptions as Cedar's
// GuideVisualParityHarness. These display-only records never receive a playback cue.
const brands = ['LUMA', 'HARBOR', 'PIP', 'SUNDAY', 'VELVET', 'ENCORE'];
const catalogue = new Map([
  ["Aster Vale","A botanist discovers a hidden valley where an ancient observatory is waking up. Every eclipse brings it closer to revealing why."],
  ["The Paper Atlas","Two mapmakers find a paper atlas that folds into real places. One final journey could lead them home."],
  ["Last Light Motel","A traveler checks into a desert motel where every guest is waiting for the same person. Dawn is six hours away."],
  ["The Last Signal","A radio astronomer follows an impossible transmission into the mountains—and discovers that someone is still listening."],
  ["The Glass Harbor","A missing boat brings three strangers to a coastal town where every tide reveals another secret."],
  ["Pip & the Moon Engine","A young inventor and a brass companion take flight to repair the engine that keeps the moon aloft."],
  ["One More Sunday","A baker and a florist turn one very complicated wedding weekend into a second chance at love."],
  ["The Velvet Exit","Three strangers attempt an impossible hotel heist. The perfect plan has one way out."],
  ["After the Orchard","A family gathers for a harvest that will change everything."],
  ["Night Shift at the Nova","Three unlikely coworkers keep a planetarium running after dark."]
]);
const zoomSteps = [3, 4, 6, 8, 10];

export function showcaseSchedule(day, anchor) {
  const titles = [...catalogue.keys()];
  const hour = 2 * STEP;
  return Array.from({length: 12}, (_, i) => {
    const name = brands[i % 6] + (i >= 6 ? ' +1' : '');
    const programmes = [];
    for (let start = day.start; start <= day.end; start += hour) {
      const index = i + Math.floor((start - anchor) / hour);
      const title = titles[(index % titles.length + titles.length) % titles.length];
      programmes.push({start, end: start + hour, title});
    }
    return {id: 'demo-' + i, name, category: 'Showcase', programmes};
  });
}

// GuidePalette's DJB2/64 on EPGProgramRecord.eventIdentityKey. All repeated airings
// share a hue, with the same saturation and brightness as the native guide.
export function guideHue(title) {
  const identity = normalize(title.normalize('NFKC')).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  let hash = 5381n;
  for (const byte of new TextEncoder().encode(identity)) hash = BigInt.asUintN(64, hash * 33n + BigInt(byte));
  return Number(hash % 360n);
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

function icon(path) {
  const ns = 'http://www.w3.org/2000/svg';
  const graphic = document.createElementNS(ns, 'svg');
  graphic.setAttribute('viewBox', '0 0 24 24');
  graphic.setAttribute('aria-hidden', 'true');
  const line = document.createElementNS(ns, 'path');
  line.setAttribute('d', path);
  graphic.append(line);
  return graphic;
}

export function mountLiveGuide(container, { clips, onPlay, guideStyle, timeFormat }) {
  const root = element('div', 'cg');
  const heading = element('header', 'cg-heading');
  const title = element('h1', '', 'Live TV');
  title.id = 'live-title';
  const back = button('cg-glass cg-back', '', 'Back to Home');
  back.dataset.view = 'home';
  back.append(icon('M15 5 8 12l7 7'));
  const category = picker('Channel category');
  const options = [['', 'Live TV'], ['favorites', 'Favorites'], ['samples', 'Playable samples'],
    ['Showcase', 'Showcase'], ['Movies', 'Movies'], ['Chapters', 'Chapters']];
  const categories = element('aside', 'cg-categories');
  categories.setAttribute('aria-label', 'Guide categories');
  categories.append(element('strong', '', 'Demo schedule'));
  for (const [key, label] of options) {
    category.add(new Option(label, key));
    if (key === '' || key === 'Showcase') {
      const section = element('details', '');
      section.open = true;
      section.append(element('summary', '', key ? 'Categories' : 'Quick Access'));
      categories.append(section);
    }
    const option = button('cg-category', key ? label : 'All Channels');
    option.value = key;
    option.addEventListener('click', () => { category.value = key; changeCategory(); });
    categories.lastChild.append(option);
  }
  const categoryFilter = element('input', 'cg-filter-categories');
  categoryFilter.type = 'search';
  categoryFilter.placeholder = 'Filter Categories';
  categoryFilter.setAttribute('aria-label', categoryFilter.placeholder);
  categoryFilter.addEventListener('input', () => {
    for (const entry of categories.querySelectorAll('button')) {
      entry.hidden = !normalize(entry.textContent).includes(normalize(categoryFilter.value));
    }
  });
  categories.append(categoryFilter);
  const menu = element('label', 'cg-glass cg-menu');
  const currentCategory = element('strong', '', 'Live TV');
  const menuTitle = element('span', '');
  menuTitle.append(currentCategory, icon('m6 9 6 6 6-6'));
  menu.append(menuTitle, element('small', '', 'Demo schedule'), category);
  const sortLabel = element('label', 'cg-glass cg-sort');
  const sort = picker('Sort channels');
  for (const value of ['Provider Order', 'Name', 'Favorites First']) sort.add(new Option(value, value));
  sortLabel.append(icon('M6 20V3M1 8l5-5 5 5m7-5v17m-5-5 5 5 5-5'), sort);
  heading.append(back, title, menu, sortLabel);
  const filters = element('div', 'cg-filters');
  const search = element('input', 'cg-query');
  search.type = 'search';
  search.maxLength = 160;
  search.autocomplete = 'off';
  search.placeholder = 'Search channels & programs';
  search.setAttribute('aria-label', search.placeholder);
  filters.append(icon('M20.5 21 15 15m2-5A7 7 0 1 1 3 10a7 7 0 0 1 14 0'), search);
  const scopes = element('div', 'cg-scopes');
  const scopeList = [['all', 'All'], ['programs', 'Programs'], ['now', 'On Now'], ['guide', 'This Guide']];
  let scope = 'all';
  for (const [id, text] of scopeList) {
    const option = button('', text);
    option.value = id;
    option.addEventListener('click', () => { scope = id; render(); });
    scopes.append(option);
  }
  scopes.hidden = true;
  const controls = element('div', 'cg-controls');
  const date = picker('Guide day');
  const nowButton = button('cg-now', 'Now', 'Jump to now');
  const tonight = button('cg-tonight', 'Tonight', 'Show tonight at 8 PM');
  const hideLabel = element('label', 'cg-hide');
  const hide = element('input', '');
  hide.type = 'checkbox';
  hideLabel.append(hide, element('span', '', 'Hide Channels With No Guide'));
  const zoom = element('div', 'cg-zoom');
  const zoomOut = button('', '−', 'Zoom out');
  const range = element('span', '');
  const zoomIn = button('', '+', 'Zoom in');
  zoom.append(zoomOut, range, zoomIn);
  controls.append(date, nowButton, tonight, hideLabel, zoom);
  const board = element('div', 'cg-board');
  board.setAttribute('role', 'group');
  board.setAttribute('aria-label', 'Demo schedule. Use arrow keys to browse programs. Press Enter for details.');
  const message = element('div', 'cg-message');
  message.setAttribute('role', 'status');
  const reset = button('cg-reset', 'Clear filters');
  const pane = element('div', 'cg-pane');
  pane.append(filters, scopes, controls, board, message, reset);
  const workspace = element('div', 'cg-workspace');
  const sheet = element('dialog', 'cg-sheet');
  const preview = element('aside', 'cg-preview');
  sheet.setAttribute('aria-labelledby', 'cg-programme');
  preview.setAttribute('aria-label', 'Program details');
  preview.hidden = true;
  const close = button('cg-close', '×', 'Close program details');
  const poster = element('img', 'cg-art');
  poster.alt = '';
  const channelInfo = element('p', 'cg-channel-info');
  const programme = element('h2', '');
  programme.id = 'cg-programme';
  const timing = element('p', 'cg-time');
  const progress = element('progress', '');
  progress.setAttribute('aria-label', 'Program progress');
  const synopsis = element('p', 'cg-synopsis');
  const next = button('cg-next');
  const play = button('cg-play', 'Play sample');
  const favorite = button('cg-favorite');
  const disclaimer = element('p', 'cg-disclaimer');
  preview.append(close, poster, channelInfo, programme, timing, progress, play, favorite, synopsis, next, disclaimer);
  workspace.append(categories, pane, preview);
  root.append(heading, workspace, sheet);
  container.replaceChildren(root);

  const favorites = new Set();
  const hues = new Map();
  const origin = new Date(Date.now());
  origin.setMinutes(0, 0, 0);
  const dayLabel = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const percentage = t => ((t - day.start) / (day.end - day.start)) * 100 + '%';
  const format = t => clock.format(t);
  let day, clock, selected, pointer, activeRows, ticks, corner, focusAt;
  let follow = true, tickWidth = 0, frame = 0, pendingScroll = true, zoomIndex = 2, dirtyFavorites = false;

  function showSelection(cell, timestamp) {
    if (selected && selected !== cell) {
      selected.node.tabIndex = -1;
      selected.node.setAttribute('aria-pressed', 'false');
    }
    selected = cell;
    if (!cell) return;
    cell.node.tabIndex = 0;
    cell.node.setAttribute('aria-pressed', String(!preview.hidden));
    if (preview.hidden) return;
    const status = guideStatus(cell, timestamp);
    channelInfo.textContent = status + ' · ' + cell.name;
    programme.textContent = cell.title;
    timing.textContent = dayLabel.format(cell.start) + ' · ' + format(cell.start) + ' – ' + format(cell.end);
    progress.hidden = status !== 'Now';
    progress.value = Math.min(1, Math.max(0, (timestamp - cell.start) / (cell.end - cell.start)));
    next.hidden = !cell.next;
    next.disabled = !activeRows.some(row => row.some(c => c.id === cell.id && c.start === cell.nextStart));
    next.textContent = 'Up next · ' + (cell.next ?? '');
    const art = cueArt.get(cell.cue);
    play.hidden = poster.hidden = !art;
    if (art && poster.getAttribute('src') !== './art/' + art + '.webp') poster.src = './art/' + art + '.webp';
    play.setAttribute('aria-label', 'Play sample: ' + cell.title);
    favorite.setAttribute('aria-pressed', String(favorites.has(cell.id)));
    favorite.textContent = favorites.has(cell.id) ? '★ Remove from Favorites' : '☆ Add to Favorites';
    synopsis.textContent = catalogue.get(cell.title) ?? '';
    disclaimer.textContent = art ? 'Demo schedule. Playback opens Big Buck Bunny, not a live stream.'
      : 'Demo schedule. This fictional listing has no stream.';
  }

  function dismiss(returnFocus = true) {
    if (preview.hidden) return;
    preview.hidden = true;
    if (sheet.open) sheet.close();
    workspace.append(preview);
    selected?.node.setAttribute('aria-pressed', 'false');
    if (dirtyFavorites && returnFocus) render({preserve:true});
    if (returnFocus) (selected?.node || reset).focus({preventScroll:true});
  }
  function inspect(cell) {
    follow = false;
    preview.hidden = false;
    showSelection(cell, Date.now());
    if (!sheet.open && root.clientWidth < 900) {
      sheet.append(preview);
      sheet.showModal();
    }
    close.focus({preventScroll:true});
  }
  close.addEventListener('click', () => dismiss());
  sheet.addEventListener('cancel', e => { e.preventDefault(); dismiss(); });
  sheet.addEventListener('click', e => { if (e.target === sheet) dismiss(); });
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !preview.hidden) { e.preventDefault(); dismiss(); }
  });
  favorite.addEventListener('click', () => {
    if (favorites.has(selected.id)) favorites.delete(selected.id);
    else favorites.add(selected.id);
    dirtyFavorites = category.value === 'favorites' || sort.value === 'Favorites First';
    showSelection(selected, Date.now());
  });
  next.addEventListener('click', () => {
    const target = activeRows.flat().find(c => c.id === selected.id && c.start === selected.nextStart);
    if (target) {
      inspect(target);
      board.scrollLeft = (target.left - day.start) / STEP * tickWidth;
    }
  });
  play.addEventListener('click', () => {
    const cue = selected?.cue;
    if (cueArt.has(cue)) { dismiss(); onPlay(cue); }
  });
  function position() {
    if (!corner || !ticks || board.hidden) return;
    const width = board.clientWidth - corner.offsetWidth;
    if (width <= 0 || !ticks.length) return;
    tickWidth = ticks[0].getBoundingClientRect().width;
    if (pendingScroll && tickWidth) {
      const timestamp = Date.now();
      const target = focusAt ?? (selected && guideStatus(selected, timestamp) !== 'Now' ? selected.left : timestamp);
      board.scrollLeft = (target - day.start) / STEP * tickWidth - (focusAt ? 0 : 48);
      focusAt = null;
      pendingScroll = false;
    }
    const visible = Math.round(width / tickWidth) / 2 + ' h';
    if (range.textContent !== visible) range.textContent = visible;
    const visibleDay = guideDay(day.start + Math.max(0, board.scrollLeft / tickWidth * STEP));
    const heading = visibleDay.start === guideDay(Date.now()).start ? 'Today' : dayLabel.format(visibleDay.start);
    if (corner.firstChild.nodeValue !== heading) corner.firstChild.nodeValue = heading;
    // A half-visible label like ":00 AM" is worse than an empty edge.
    for (const [index, label] of ticks.entries()) {
      const start = index * tickWidth - board.scrollLeft;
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
      if (left > available - 48 || left + cell.node.offsetWidth < 48) board.scrollLeft += left;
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
    dismiss(false);
    dirtyFavorites = false;
    if (!day || (follow && !search.value.trim())) day = today;
    const previous = preserve ? selected : null;
    const minimal = guideStyle === 'minimal';
    root.classList.toggle('cg-minimal', minimal);
    clock = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric', minute: '2-digit',
      ...(['24h', '24'].includes(timeFormat) ? { hourCycle: 'h23' } : ['12h', '12'].includes(timeFormat) ? { hour12: true } : {})
    });
    if (day.start < guideDay(timestamp, -3).start || day.start > guideDay(timestamp, 3).start) day = today;
    // Continue through midnight as on Apple; the late-night ruler doesn't end
    // just because tomorrow's listings are on another local calendar date.
    day = guideDay(day.start);
    day.ticks.push(...Array.from({length:16}, (_,i) => day.end + i * STEP));
    day.end += 16 * STEP;
    const channels = [...showcaseSchedule(day, origin.getTime()), ...demoSchedule(day, clips)];
    const query = search.value.trim();
    const selectedGroup = category.value;
    currentCategory.textContent = category.selectedOptions[0].textContent;
    for (const row of categories.querySelectorAll('button')) row.setAttribute('aria-pressed', String(row.value === selectedGroup));
    scopes.hidden = !query;
    for (const row of scopes.children) row.setAttribute('aria-pressed', String(row.value === scope));
    date.replaceChildren();
    for (let offset = -3; offset <= 3; offset++) {
      const { start } = guideDay(timestamp, offset);
      date.add(new Option(offset === 0 ? 'Today' : dayLabel.format(start), String(start)));
    }
    date.value = String(day.start);
    const source = query && scope !== 'guide' ? channels : channels.filter(c => {
      if (selectedGroup === 'favorites') return favorites.has(c.id);
      if (selectedGroup === 'samples') return c.programmes.some(p => demoCues.has(p));
      return !selectedGroup || c.category === selectedGroup;
    });
    const rows = projectGuide(source.filter(c => !hide.checked || c.programmes.length), day, {
      query, scope: query ? scope : 'all', now: timestamp
    });
    if (sort.value !== 'Provider Order') rows.sort((a,b) => {
      if (sort.value === 'Favorites First' && favorites.has(a.id) !== favorites.has(b.id)) return favorites.has(a.id) ? -1 : 1;
      return a.name.localeCompare(b.name, undefined, {numeric:true});
    });
    const track = element('div', 'cg-track');
    track.style.setProperty('--ticks', String((day.end - day.start) / STEP));
    const ruler = element('div', 'cg-row cg-ruler');
    corner = element('label', 'cg-rail', date.selectedOptions[0].textContent);
    const phoneDate = date.cloneNode(true);
    phoneDate.value = date.value;
    phoneDate.add(new Option('Jump to now', 'now'));
    phoneDate.add(new Option('Tonight', 'tonight'));
    phoneDate.addEventListener('change', () => {
      if (phoneDate.value === 'now') nowButton.click();
      else if (phoneDate.value === 'tonight') tonight.click();
      else { date.value = phoneDate.value; date.dispatchEvent(new Event('change')); }
    });
    corner.append(phoneDate);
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
    pointer = element('div', 'cg-pointer');
    scales.append(pointer);
    activeRows = [];
    for (const row of rows) {
      const buttons = [];
      const line = element('div', 'cg-row');
      line.dataset.channel = row.id;
      line.setAttribute('role', 'group');
      line.setAttribute('aria-label', row.name);
      const rail = element('div', 'cg-rail');
      const logo = button('cg-logo', '', row.name + ' details');
      const brand = row.name.split(' +')[0];
      const wordmark = element('span', 'cg-brand', brand.toUpperCase());
      wordmark.append(element('small', '', 'TELEVISION'));
      logo.append(wordmark);
      logo.dataset.brand = String(brands.indexOf(brand));
      logo.addEventListener('click', () => {
        const cell = buttons.find(c => guideStatus(c, Date.now()) === 'Now') || buttons[0];
        if (cell) inspect(cell);
      });
      if (favorites.has(row.id)) logo.classList.add('cg-starred');
      rail.append(logo, element('span', 'cg-name', row.name));
      const lane = element('div', 'cg-lane');
      for (const cell of row.cells) {
        let node;
        if (!cell.title) {
          node = element('div', 'cg-gap');
          node.append(element('span', '', 'No Event Scheduled'));
        } else {
          node = button('cg-slot', '', [row.name, cell.title, format(cell.start) + ' to ' + format(cell.end)].join(', '));
          if (!hues.has(cell.title)) hues.set(cell.title, guideHue(cell.title));
          node.style.setProperty('--hue', hues.get(cell.title));
          node.tabIndex = -1;
          node.setAttribute('aria-pressed', 'false');
          const content = element('span', 'cg-content');
          if (!minimal) {
            const meta = element('span', 'cg-meta');
            meta.append(element('span', 'cg-station', row.name), element('span', '', format(cell.start)));
            content.append(meta);
          }
          content.append(element('span', 'cg-title', cell.title));
          if (!minimal) {
            cell.remaining = element('span', 'cg-remaining');
            node.append(cell.remaining);
          }
          node.append(content);
          if (cell.match) {
            Object.assign(cell, { id: row.id, name: row.name, node });
            buttons.push(cell);
            node.addEventListener('click', () => inspect(cell));
            node.addEventListener('keydown', event => keyboard(event, buttons, cell));
          } else node.disabled = true;
        }
        node.style.left = percentage(cell.left);
        node.style.width = ((cell.right - cell.left) / (day.end - day.start)) * 100 + '%';
        lane.append(node);
      }
      if (buttons.length) activeRows.push(buttons);
      else {
        logo.disabled = true;
        logo.setAttribute('aria-label', row.name + ': No Event Scheduled');
      }
      line.append(rail, lane);
      track.append(line);
    }
    board.replaceChildren(track);
    board.hidden = !rows.length;
    reset.hidden = rows.length > 0;
    message.textContent = rows.length ? '' : selectedGroup === 'favorites' && !query
      ? 'No favorite channels yet. Open a program to add its channel.' : 'No matching channels or programs on this day.';
    const choices = activeRows.flat();
    const anchor = new Date(day.start);
    const time = new Date(timestamp);
    anchor.setHours(time.getHours(), time.getMinutes());
    const at = focusAt ?? (day.start === today.start ? timestamp : anchor.getTime());
    const selectedCell = choices.find(c => c.id === previous?.id && c.start === previous.start)
      || choices.find(c => c.left <= at && at < c.right) || choices.find(c => c.left >= at) || choices[0];
    showSelection(selectedCell, timestamp);
    if (!focusAt && !query && day.start !== today.start) focusAt = at;
    pendingScroll = true;
    tick(timestamp);
  }

  function changeCategory() {
    search.value = '';
    render();
  }
  date.addEventListener('change', () => { day = guideDay(Number(date.value)); follow = false; render(); });
  category.addEventListener('change', changeCategory);
  sort.addEventListener('change', () => render({preserve:true}));
  hide.addEventListener('change', () => render({preserve:true}));
  search.addEventListener('input', () => render());
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter' && selected) choose(selected, true);
  });
  reset.addEventListener('click', () => {
    category.value = search.value = '';
    hide.checked = false;
    render();
    search.focus();
  });
  nowButton.addEventListener('click', () => {
    follow = true;
    search.value = '';
    day = guideDay(Date.now());
    render();
  });
  tonight.addEventListener('click', () => {
    follow = false;
    search.value = '';
    focusAt = new Date(day.start).setHours(20, 0, 0, 0);
    render();
  });
  for (const [control, direction] of [[zoomOut, -1], [zoomIn, 1]]) {
    control.addEventListener('click', () => {
      const origin = tickWidth ? board.scrollLeft / tickWidth : 0;
      zoomIndex = Math.max(0, Math.min(zoomIndex + direction, zoomSteps.length - 1));
      root.style.setProperty('--cg-step', zoomSteps[zoomIndex] * 30 + 'px');
      zoomOut.disabled = zoomIndex === 0;
      zoomIn.disabled = zoomIndex === zoomSteps.length - 1;
      board.scrollLeft = origin * zoomSteps[zoomIndex] * 30;
      position();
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
  if (!container.hidden) render();
  return {
    update(changes) {
      if (guideStyle === changes.guideStyle && timeFormat === changes.timeFormat) return;
      guideStyle = changes.guideStyle ?? guideStyle;
      timeFormat = changes.timeFormat ?? timeFormat;
      if (day || !container.hidden) render({ preserve: true });
    },
    refresh,
    destroy() {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
      cancelAnimationFrame(frame);
      size.disconnect();
      dismiss(false);
      root.remove();
    }
  };
}
