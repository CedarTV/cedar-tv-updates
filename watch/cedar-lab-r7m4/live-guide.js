// Cedar guide: absolute milliseconds for listings, local calendar days for navigation.
// Only the public fixture supplies sample cues; private channels need a
// separately granted action which accepts only a pinned, opaque channel key.
import { isPlaybackOrigin } from './browser-session.js?v=7';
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
  const needle = guideTerms(query);
  const rows = [];
  for (const { id, name, category: group, programmes } of channels) {
    if (category && category !== group) continue;
    const wholeRow = (scope !== 'programs' || !needle) && matchesGuide(name,needle);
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
        cue: demoCues.get(p), match: (scope !== 'now' || guideStatus(p, now) === 'Now') && (wholeRow || matchesGuide(p.title,needle)) });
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

// A private guide is a projection, not a playlist. Limit work before painting,
// never accept a media URL/cue from an entry and never use a provider for search.
const guideKey = /^[A-Za-z0-9_-]{16,64}$/;
const guideText = s => typeof s === 'string' && !!s.trim() && s.length <= 160 &&
  !/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]|(?:\/\/|[<>{}\\])|(?:password|username|token|key|signature)\s*=|(?:data|javascript|file):/i.test(s);
const dayMS = 86_400_000;
const recently = 120 * MINUTE;
const invalidGuide = () => { throw new Error('Invalid guide'); };
const keysOnly = (o, names) => o && typeof o === 'object' && !Array.isArray(o) &&
  Object.keys(o).length === names.length && names.every(name => Object.hasOwn(o,name));
export function readGuideSnapshot(input, now = Date.now()) {
  if (!keysOnly(input,['channelRows','guideStart','guideEnd','sourceStatus'])) invalidGuide();
  const {channelRows, guideStart, guideEnd, sourceStatus} = input;
  if (!['ready','restricted','offline'].includes(sourceStatus) || !Array.isArray(channelRows) ||
      channelRows.length > 64 || !Number.isSafeInteger(guideStart) || !Number.isSafeInteger(guideEnd) ||
      guideStart >= guideEnd || guideStart < now - recently - 5 * MINUTE || guideEnd > now + dayMS + 5 * MINUTE ||
      guideEnd - guideStart > dayMS + recently || (sourceStatus==='offline' && channelRows.length)) invalidGuide();
  const seen = new Set();
  const clean = channelRows.map(row => {
    if (!keysOnly(row,['id','name','category','programmes','hasLogo','canTune'])) invalidGuide();
    const {id,name,category,programmes,hasLogo,canTune} = row;
    if (typeof id !== 'string' || !guideKey.test(id) || seen.has(id) || !guideText(name) ||
        !guideText(category) || typeof hasLogo !== 'boolean' || typeof canTune !== 'boolean' ||
        (canTune && sourceStatus !== 'ready') || !Array.isArray(programmes) || programmes.length > 32) invalidGuide();
    seen.add(id);
    const entries = programmes.map(item => {
      if (!keysOnly(item,['title','start','end'])) invalidGuide();
      const {title,start,end} = item;
      if (!guideText(title) || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= end ||
          end - start > dayMS || end <= guideStart || start >= guideEnd) invalidGuide();
      return Object.freeze({title,start,end});
    }).sort((a,b)=>a.start-b.start || a.end-b.end);
    return Object.freeze({id,name,category,hasLogo,canTune,programmes:Object.freeze(entries)});
  });
  return Object.freeze({channelRows:Object.freeze(clean),guideStart,guideEnd,sourceStatus});
}

// One chronological scale instead of snapping back to today at midnight.
// Anchor half hours to the local clock (also correct for quarter-hour zones).
export function scopedGuideWindow({guideStart,guideEnd}) {
  const midnight = guideDay(guideStart).start;
  const start = midnight + Math.floor((guideStart - midnight) / STEP) * STEP;
  const count = Math.ceil((guideEnd - start) / STEP);
  return { start, end:start + count * STEP, ticks:Array.from({length:count},(_,i)=> start + i * STEP) };
}

const guideTerms = text => normalize(text).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function matchesGuide(value, needle) {
  if (!needle) return true;
  const text = guideTerms(value);
  // Numbered fight cards should not match another card with an extra digit.
  return /\d$/.test(needle) ? (text + ' ').includes(needle + ' ') : text.includes(needle);
}
export function searchGuideSnapshot(snapshot, query, now = Date.now()) {
  if (!snapshot || snapshot.sourceStatus === 'offline' || typeof query !== 'string' ||
      query.length > 160 || !guideTerms(query)) return [];
  const needle = guideTerms(query);
  const rank = {Now:0,Upcoming:1,Ended:2};
  const hits = [];
  for (const {id,name,programmes} of snapshot.channelRows) {
    const channelMatch = matchesGuide(name,needle);
    for (const item of programmes) {
      if (item.end <= now - recently || item.start >= snapshot.guideEnd ||
          (!channelMatch && !matchesGuide(item.title,needle))) continue;
      hits.push({id,name,title:item.title,start:item.start,end:item.end,status:guideStatus(item,now)});
    }
  }
  return hits.sort((a,b) => rank[a.status]-rank[b.status] ||
    (a.status==='Ended' ? b.end-a.end : a.start-b.start)).slice(0,24);
}

async function guideResponse(response) {
  const limit = 2 * 1024 * 1024;
  if (response.status !== 200 || !/^application\/json\b/i.test(response.headers.get('Content-Type') || '') ||
      Number(response.headers.get('Content-Length')) > limit || !response.body) {
    await response.body?.cancel().catch(()=>{});
    throw Object.assign(new Error('Could not refresh guide'), {status:response.status});
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8',{fatal:true});
  let size = 0, text = '';
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) invalidGuide();
      text += decoder.decode(value,{stream:true});
    }
    return readGuideSnapshot(JSON.parse(text + decoder.decode()));
  } finally {
    await reader.cancel().catch(()=>{});
    reader.releaseLock();
  }
}

const COUNTRY_FLAGS = {
  US: '🇺🇸', USA: '🇺🇸', UK: '🇬🇧', GB: '🇬🇧', CA: '🇨🇦', AU: '🇦🇺',
  FR: '🇫🇷', DE: '🇩🇪', ES: '🇪🇸', IT: '🇮🇹', NL: '🇳🇱', PT: '🇵🇹',
  BR: '🇧🇷', MX: '🇲🇽', IN: '🇮🇳', JP: '🇯🇵', KR: '🇰🇷', IE: '🇮🇪',
  NZ: '🇳🇿', SE: '🇸🇪', NO: '🇳🇴', DK: '🇩🇰', FI: '🇫🇮', PL: '🇵🇱',
  TR: '🇹🇷', AR: '🇦🇷', ZA: '🇿🇦'
};
const SPORT_PATTERNS = [
  [/\b(soccer|premier league|champions league|la liga|bundesliga|serie a|mls)\b/i, '⚽'],
  [/\b(nfl|american football)\b/i, '🏈'],
  [/\b(nba|basketball)\b/i, '🏀'],
  [/\b(mlb|baseball)\b/i, '⚾'],
  [/\b(nhl|hockey)\b/i, '🏒'],
  [/\b(tennis|atp|wta|wimbledon)\b/i, '🎾'],
  [/\b(golf|pga|lpga)\b/i, '⛳'],
  [/\b(ufc|boxing|mma)\b/i, '🥊'],
  [/\b(f1|formula 1|nascar|motogp|motorsport|racing)\b/i, '🏎️'],
  [/\b(cricket)\b/i, '🏏'],
  [/\b(rugby)\b/i, '🏉']
];
const FLAG_RE = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;
const SPORT_EMOJI_RE = /[\u26BD\u26BE\u26F3\u26F7\u26F8\u{1F3C0}\u{1F3C1}\u{1F3C5}\u{1F3C6}\u{1F3C7}\u{1F3C8}\u{1F3C9}\u{1F3CA}\u{1F3CC}\u{1F3CD}\u{1F3CE}\u{1F3CF}\u{1F3D0}\u{1F3D1}\u{1F3D2}\u{1F3D3}\u{1F3F8}\u{1F3AF}\u{1F3B1}\u{1F3BE}\u{1F6B4}\u{1F93C}\u{1F93E}\u{1F94A}\u{1F94B}\u{1F94E}\u{1F947}\u{1F3C2}\u{1F3DF}\u{1F3AE}]\uFE0F?/gu;

export function formatGuideChannelName(rawName, { cleanUpNames = true, countryFlags = 'show', sportIcons = 'provider' } = {}) {
  const raw = String(rawName ?? '');
  if (!cleanUpNames || !raw.trim()) return raw;
  const providerFlags = [...new Set(raw.match(FLAG_RE) || [])];
  const providerSports = [...new Set(raw.match(SPORT_EMOJI_RE) || [])];
  let text = raw.replace(FLAG_RE, ' ').replace(SPORT_EMOJI_RE, ' ').replace(/\s+/g, ' ').trim();
  const inferredFlags = [];
  const prefixMatch = text.match(/^([A-Za-z]{2,3})\s*(?:\||:|-|\/)\s*(.+)$/);
  if (prefixMatch) {
    const code = prefixMatch[1].toUpperCase();
    if (COUNTRY_FLAGS[code]) {
      inferredFlags.push(COUNTRY_FLAGS[code]);
      text = prefixMatch[2].trim();
    }
  }
  text = text
    .replace(/(?:\[|\()\s*(?:4K|UHD|FHD|HD|SD|HEVC|H\.?265|RAW|VIP|BACKUP)\s*(?:\]|\))/gi, ' ')
    .replace(/\b(?:4K|UHD|FHD|HEVC|H\.?265)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return raw;
  const inferredSports = [];
  for (const [re, icon] of SPORT_PATTERNS) {
    if (re.test(text) && !inferredSports.includes(icon)) inferredSports.push(icon);
  }
  const finalFlags = countryFlags === 'hide' ? []
    : countryFlags === 'provider' ? providerFlags
    : [...new Set([...providerFlags, ...inferredFlags])];
  const finalSports = sportIcons === 'hide' ? []
    : sportIcons === 'provider' ? providerSports
    : [...new Set([...providerSports, ...inferredSports])];
  return [...finalFlags, ...finalSports, text].join(' ');
}

const EMPTY_SLOT_TITLES = {
  continuousTransmission: 'Continuous Transmission',
  localProgramming: 'Local Programming',
  programmingContinues: 'Programming Continues',
  liveBroadcast: 'Live Broadcast'
};

export function isEmptySlotProgramBlock(emptySlotLabel) {
  return Boolean(emptySlotLabel && emptySlotLabel !== 'none');
}

export function resolveEmptySlotTitle(emptySlotLabel, channelName) {
  if (emptySlotLabel === 'channelName') return channelName || 'No Event Scheduled';
  return EMPTY_SLOT_TITLES[emptySlotLabel] || 'No Event Scheduled';
}

export function mountLiveGuide(container, { clips, onPlay, guideStyle, timeFormat, cleanUpNames, countryFlags, sportIcons, emptySlotLabel }) {
  return drawGuide(container, { clips, onPlay, guideStyle, timeFormat, cleanUpNames, countryFlags, sportIcons, emptySlotLabel });
}

// App supplies this capability only after receiving an authenticated guide
// grant. The host independently verifies each request and each channel logo.
export function mountScopedLiveGuide(container, {guideStyle,timeFormat,cleanUpNames,countryFlags,sportIcons,emptySlotLabel,onTune,onExpired} = {}) {
  const marker = document.querySelector('meta[name="cedar-private-origin"]')?.content;
  if (!isPlaybackOrigin(marker)) throw new Error('Private Cedar host required');
  let widget, snapshot, pending, alertBox, retry, due = 0, timer = 0, revision = 0;
  let visible = false, disposed = false;
  const preferences = {guideStyle,timeFormat,cleanUpNames,countryFlags,sportIcons,emptySlotLabel};
  const active = () => visible && !container.hidden && !document.hidden && !disposed;

  function dropWidget() {
    widget?.destroy();
    widget = snapshot = alertBox = retry = null;
    container.replaceChildren();
  }
  function stop() {
    ++revision;
    clearTimeout(timer);
    pending?.controller.abort();
    pending = null;
  }
  function state(text,action = false) {
    dropWidget();
    const empty = element('section','cg-empty');
    const heading = element('h1','','Live TV');
    heading.id = 'live-title';
    alertBox = element('p','',text);
    alertBox.setAttribute('role','status');
    empty.append(heading,alertBox);
    if (action) {
      retry = button('cg-retry','Try Again');
      retry.addEventListener('click',()=>read(true));
      empty.append(retry);
    }
    container.replaceChildren(empty);
  }
  function schedule() {
    clearTimeout(timer);
    if (active() && snapshot) timer = setTimeout(()=>read(true),Math.max(1000,due-Date.now()));
  }
  function paint() {
    if (!active() || !snapshot) return;
    if (!widget) widget = drawGuide(container, preferences, {snapshot,onTune});
    else widget.replaceSnapshot(snapshot);
    schedule();
  }
  async function read(force = false) {
    if (disposed) return null;
    if (pending) return pending.promise;
    if (!force && snapshot && due > Date.now()) { paint(); return snapshot; }
    const seq = ++revision;
    if (!snapshot && active()) state('Loading the guide…');
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),12_000);
    const promise = (async()=>{
      try {
        const response = await fetch('/v1/web/guide', {method:'GET',credentials:'same-origin',
          mode:'same-origin',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
        const next = await guideResponse(response);
        if (disposed || seq !== revision) return null;
        if (next.sourceStatus === 'offline') throw new Error('Unavailable');
        snapshot = next;
        const at = Date.now();
        const ends = next.channelRows.flatMap(row=>row.programmes.filter(p=>p.start<=at && p.end>at).map(p=>p.end));
        due = Math.max(at+5000,Math.min(at+120_000,...ends));
        paint();
        return next;
      } catch (error) {
        if (disposed || seq !== revision) return null;
        const ended = [401,403,410].includes(error?.status);
        const text = ended ? 'Your access to Live TV has ended.' :
          error?.status === 404 ? 'No live channels are available for this profile.' :
          !navigator.onLine ? 'You’re offline. Reconnect to load the guide.' :
          'The guide is temporarily unavailable. Try again in a moment.';
        if (active()) state(text,!ended && error?.status !== 404);
        else dropWidget();
        if (ended) onExpired?.();
        return null;
      } finally {
        clearTimeout(timeout);
        if (seq === revision) pending = null;
      }
    })();
    pending = {controller,promise};
    return promise;
  }
  function hide() {
    visible = false;
    stop();
    widget?.dismiss();
  }
  function clear() {
    hide();
    due = 0;
    dropWidget();
  }
  function offline() {
    stop();
    if (active()) state('You’re offline. Reconnect to load the guide.',true);
    else dropWidget();
  }
  function online() { if (active()) read(true); }
  function visibility() {
    if (document.hidden) { stop(); due = 0; }
    else if (active()) read(true);
  }
  window.addEventListener('offline',offline);
  window.addEventListener('online',online);
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',clear);
  return {
    show() { if (disposed) return; visible = true; return read(); },
    hide,clear,
    refresh() { if (!visible && !container.hidden) visible = true; return read(true); },
    update(changes) {
      preferences.guideStyle = changes.guideStyle ?? preferences.guideStyle;
      preferences.timeFormat = changes.timeFormat ?? preferences.timeFormat;
      preferences.cleanUpNames = changes.cleanUpNames ?? preferences.cleanUpNames;
      preferences.countryFlags = changes.countryFlags ?? preferences.countryFlags;
      preferences.sportIcons = changes.sportIcons ?? preferences.sportIcons;
      preferences.emptySlotLabel = changes.emptySlotLabel ?? preferences.emptySlotLabel;
      widget?.update(preferences);
    },
    async search(query) {
      if (typeof query !== 'string' || !query.trim() || query.length>160) return [];
      const data = await read();
      return data && snapshot === data ? searchGuideSnapshot(data,query) : [];
    },
    async openMatch(hit) {
      if (!hit || disposed || container.hidden) return false;
      visible = true;
      const data = await read();
      return !!(data && data === snapshot && active() && widget?.openMatch(hit));
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      clear();
      window.removeEventListener('offline',offline);
      window.removeEventListener('online',online);
      document.removeEventListener('visibilitychange',visibility);
      window.removeEventListener('pagehide',clear);
    },
  };
}


function drawGuide(container, { clips, onPlay, guideStyle, timeFormat, cleanUpNames = true, countryFlags = 'show', sportIcons = 'provider', emptySlotLabel = 'none' }, feed = null) {
  let snapshot = feed?.snapshot;
  let selectedDay, filterStamp, tuning = false, tornDown = false;
  const guideOnly = () => !!snapshot && (snapshot.sourceStatus !== 'ready' || typeof feed.onTune !== 'function');
  function channelFor(id) { return snapshot?.channelRows.find(item => item.id === id); }
  function permitted(cell, at) {
    return !tornDown && !tuning && !!snapshot && !guideOnly() && !!channelFor(cell?.id)?.canTune &&
      guideStatus(cell,at) === 'Now' && channelFor(cell.id).programmes.some(item =>
        item.start === cell.start && item.end === cell.end && item.title === cell.title);
  }

  const root = element('div', 'cg');
  const heading = element('header', 'cg-heading');
  const title = element('h1', '', 'Live TV');
  title.id = 'live-title';
  const back = button('cg-glass cg-back', '', 'Back to Home');
  back.dataset.view = 'home';
  back.append(icon('M15 5 8 12l7 7'));
  const category = picker('Channel category');
  const options = [['', 'Live TV'], ['favorites', 'Favorites']];
  const groups = snapshot ? [...new Set(snapshot.channelRows.map(row=>row.category))] : [];
  if (snapshot) groups.forEach((name,index)=>options.push(['group-' + index,name]));
  else options.push(['samples','Playable samples'],['Showcase','Showcase'],['Movies','Movies'],['Chapters','Chapters']);
  const categories = element('aside', 'cg-categories');
  categories.setAttribute('aria-label', 'Guide categories');
  categories.append(element('strong', '', snapshot ? 'Live TV' : 'Demo schedule'));
  for (const [key, label] of options) {
    category.add(new Option(label, key));
    if (key === '' || key === 'Showcase' || key === 'group-0') {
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
  const access = element('small', '', snapshot ? '' : 'Demo schedule');
  menu.append(menuTitle,access,category);
  root.classList.toggle('cg-scoped',!!snapshot);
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
  board.setAttribute('aria-label', (snapshot?'Live TV. ':'Demo schedule. ') + 'Use arrow keys to browse programs. Press Enter for details.');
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
  const play = button('cg-play', snapshot ? 'Watch Live' : 'Play sample');
  const favorite = button('cg-favorite');
  const disclaimer = element('p', 'cg-disclaimer');
  const tuneError = element('p','cg-tune-error');
  tuneError.setAttribute('role','status');
  preview.append(close, poster, channelInfo, programme, timing, progress, play, tuneError, favorite, synopsis, next, disclaimer);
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
    if (cell !== selected) tuneError.textContent = '';
    selected = cell;
    if (!cell) return;
    cell.node.tabIndex = 0;
    cell.node.setAttribute('aria-pressed', String(!preview.hidden));
    if (preview.hidden) return;
    const status = guideStatus(cell, timestamp);
    channelInfo.textContent = status + ' · ' + cell.name;
    programme.textContent = cell.title;
    const endDate = guideDay(cell.start).start === guideDay(cell.end).start ? '' : dayLabel.format(cell.end) + ' · ';
    timing.textContent = dayLabel.format(cell.start) + ' · ' + format(cell.start) + ' – ' + endDate + format(cell.end);
    progress.hidden = status !== 'Now';
    progress.value = Math.min(1, Math.max(0, (timestamp - cell.start) / (cell.end - cell.start)));
    next.hidden = !cell.next;
    next.disabled = !activeRows.some(row => row.some(c => c.id === cell.id && c.start === cell.nextStart));
    next.textContent = 'Up next · ' + (cell.next ?? '');
    favorite.setAttribute('aria-pressed', String(favorites.has(cell.id)));
    favorite.textContent = favorites.has(cell.id) ? '★ Remove from Favorites' : '☆ Add to Favorites';
    if (snapshot) {
      poster.hidden = true;
      play.hidden = !tuning && !permitted(cell,timestamp);
      play.disabled = tuning;
      play.setAttribute('aria-label','Watch live: ' + cell.name);
      disclaimer.textContent = guideOnly() || !channelFor(cell.id)?.canTune ?
        'Guide only. Live playback isn’t available for this channel.' :
        status === 'Ended' ? 'This program has ended.' : status === 'Upcoming' ? 'This program hasn’t started yet.' : '';
    } else {
      const art = cueArt.get(cell.cue);
      play.hidden = poster.hidden = !art;
      if (art && poster.getAttribute('src') !== './art/' + art + '.webp') poster.src = './art/' + art + '.webp';
      play.setAttribute('aria-label', 'Play sample: ' + cell.title);
      synopsis.textContent = catalogue.get(cell.title) ?? '';
      disclaimer.textContent = art ? 'Demo schedule. Playback opens Big Buck Bunny, not a live stream.'
        : 'Demo schedule. This fictional listing has no stream.';
    }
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
  play.addEventListener('click', async () => {
    if (snapshot) {
      const target = selected;
      if (!permitted(target,Date.now())) return;
      tuning = play.disabled = true;
      tuneError.textContent = '';
      try {
        const result = await feed.onTune(target.id);
        if (tornDown || selected !== target) return;
        if (result === false) tuneError.textContent = 'Can’t play this channel right now.';
        else dismiss(false);
      } catch {
        if (!tornDown && selected === target) tuneError.textContent = 'Can’t play this channel right now.';
      } finally {
        tuning = play.disabled = false;
        if (!tornDown) showSelection(selected,Date.now());
      }
      return;
    }
    const cue = selected?.cue;
    if (cueArt.has(cue)) { dismiss(); onPlay(cue); }
  });
  function position() {
    if (!corner || !ticks || board.hidden) return;
    const width = board.clientWidth - corner.offsetWidth;
    if (width <= 0 || !ticks.length) return;
    if (snapshot && root.style.getPropertyValue('--cg-pane-width') !== board.clientWidth+'px')
      root.style.setProperty('--cg-pane-width',board.clientWidth+'px');
    tickWidth = ticks[0].getBoundingClientRect().width;
    if (pendingScroll && tickWidth) {
      const timestamp = Date.now();
      const target = focusAt ?? (selected && guideStatus(selected, timestamp) !== 'Now' ? selected.left : timestamp);
      board.scrollLeft = (target - day.start) / STEP * tickWidth - (focusAt ? 0 : 48);
      focusAt = null;
      pendingScroll = false;
    }
    if (!tickWidth) return;
    const visible = Math.round(width / tickWidth) / 2 + ' h';
    if (range.textContent !== visible) range.textContent = visible;
    const visibleDay = guideDay(day.start + Math.max(0, (board.scrollLeft + (pointer.hidden ? 0 : 48)) / tickWidth * STEP));
    const heading = visibleDay.start === guideDay(Date.now()).start ? 'Today' : dayLabel.format(visibleDay.start);
    if (snapshot && selectedDay !== visibleDay.start && [...date.options].some(o=>Number(o.value)===visibleDay.start)) {
      date.value = corner.querySelector('select').value = String(visibleDay.start);
      selectedDay = visibleDay.start;
      const evening = new Date(selectedDay).setHours(20,0,0,0);
      tonight.hidden = evening < snapshot.guideStart || evening >= snapshot.guideEnd;
      const phone = corner.querySelector('select');
      phone.querySelector('[value=tonight]')?.remove();
      if (!tonight.hidden) phone.add(new Option('Tonight','tonight'));
    }
    if (corner.firstChild.nodeValue !== heading) corner.firstChild.nodeValue = heading;
    // A half-visible label like ":00 AM" is worse than an empty edge.
    for (const [index, label] of ticks.entries()) {
      const start = index * tickWidth - board.scrollLeft;
      const span = label.firstChild;
      span.style.visibility = start < 0 || span.offsetWidth > tickWidth || start + span.offsetWidth > width ? 'hidden' : 'visible';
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
        if (cell.remaining) cell.remaining.textContent = !current ? '' :
          cell.end - timestamp < MINUTE ? 'Ending now' : Math.ceil((cell.end - timestamp) / MINUTE) + ' min left';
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
    if (snapshot) {
      selectedDay ??= today.start;
      access.hidden = !guideOnly();
      access.textContent = guideOnly() ? 'Guide only' : '';
    }
    const previous = preserve ? selected : null;
    const minimal = guideStyle === 'minimal';
    root.classList.toggle('cg-minimal', minimal);
    clock = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric', minute: '2-digit',
      ...(['24h', '24'].includes(timeFormat) ? { hourCycle: 'h23' } : ['12h', '12'].includes(timeFormat) ? { hour12: true } : {})
    });
    if (snapshot) {
      day = scopedGuideWindow(snapshot);
    } else {
      if (day.start < guideDay(timestamp, -3).start || day.start > guideDay(timestamp, 3).start) day = today;
      // In the public showroom let late-night viewers browse into tomorrow.
      day = guideDay(day.start);
      day.ticks.push(...Array.from({length:16}, (_,i) => day.end + i * STEP));
      day.end += 16 * STEP;
    }
    const channels = snapshot?.channelRows ?? [...showcaseSchedule(day, origin.getTime()), ...demoSchedule(day, clips)];
    const query = search.value.trim();
    const selectedGroup = category.value;
    currentCategory.textContent = category.selectedOptions[0].textContent;
    for (const row of categories.querySelectorAll('button')) row.setAttribute('aria-pressed', String(row.value === selectedGroup));
    scopes.hidden = !query;
    for (const row of scopes.children) row.setAttribute('aria-pressed', String(row.value === scope));
    date.replaceChildren();
    for (let offset = -3; offset <= 3; offset++) {
      const { start,end } = guideDay(timestamp, offset);
      if (snapshot && (end <= snapshot.guideStart || start >= snapshot.guideEnd)) continue;
      date.add(new Option(offset === 0 ? 'Today' : dayLabel.format(start), String(start)));
    }
    date.value = String(snapshot ? selectedDay : day.start);
    if (date.selectedIndex < 0) date.selectedIndex = 0;
    if (snapshot) selectedDay = Number(date.value);
    const tonightAt = new Date(snapshot ? selectedDay : day.start).setHours(20,0,0,0);
    tonight.hidden = !!snapshot && (tonightAt < snapshot.guideStart || tonightAt >= snapshot.guideEnd);
    const source = query && scope !== 'guide' ? channels : channels.filter(c => {
      if (selectedGroup === 'favorites') return favorites.has(c.id);
      if (selectedGroup === 'samples') return c.programmes.some(p => demoCues.has(p));
      return !selectedGroup || c.category === (snapshot ? groups[Number(selectedGroup.slice(6))] : selectedGroup);
    });
    const eligible = snapshot ? source.map(row=>({...row,
      programmes:row.programmes.filter(p=>p.end > timestamp - recently)})) : source;
    const rows = projectGuide(eligible.filter(c => !hide.checked || c.programmes.length), day, {
      query, scope: query ? scope : 'all', now: timestamp
    });
    filterStamp = snapshot ? liveFilterStamp(timestamp) : '';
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
    if (!tonight.hidden) phoneDate.add(new Option('Tonight', 'tonight'));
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
      if (snapshot) {
        // Native ChannelLogoArtwork uses the first three initials when
        // artwork is absent. The full station name stays in the rail/label.
        const initials = row.name.trim().split(/\s+/).slice(0,3).map(word=>Array.from(word)[0]).join('');
        const fallback = element('span','cg-logo-name',initials);
        logo.style.setProperty('--station-hue',guideHue(row.name));
        logo.append(fallback);
        if (channelFor(row.id)?.hasLogo) {
          const image = element('img','cg-logo-image');
          image.alt = '';
          image.loading = 'lazy';
          image.referrerPolicy = 'no-referrer';
          image.addEventListener('error',()=>{ image.remove(); fallback.hidden = false; });
          image.addEventListener('load',()=>{ fallback.hidden = true; });
          image.src = '/v1/web/guide/logo/' + row.id;
          logo.append(image);
        }
      } else {
        const brand = row.name.split(' +')[0];
        const wordmark = element('span', 'cg-brand', brand.toUpperCase());
        wordmark.append(element('small', '', 'TELEVISION'));
        logo.append(wordmark);
        logo.dataset.brand = String(brands.indexOf(brand));
      }
      logo.addEventListener('click', () => {
        const cell = buttons.find(c => guideStatus(c, Date.now()) === 'Now') || buttons[0];
        if (cell) inspect(cell);
      });
      if (favorites.has(row.id)) logo.classList.add('cg-starred');
      const displayName = formatGuideChannelName(row.name, { cleanUpNames, countryFlags, sportIcons });
      const stationName = element('span','cg-name',displayName);
      if (snapshot) stationName.addEventListener('click',()=>logo.click());
      rail.append(logo,stationName);
      const lane = element('div', 'cg-lane');
      for (const cell of row.cells) {
        let node;
        if (!cell.title) {
          if (isEmptySlotProgramBlock(emptySlotLabel)) {
            const fillerTitle = resolveEmptySlotTitle(emptySlotLabel, displayName);
            node = element('div', 'cg-slot cg-filler');
            node.style.setProperty('--hue', guideHue(row.id));
            const content = element('span', 'cg-content');
            if (!minimal) {
              const meta = element('span', 'cg-meta');
              meta.append(element('span', 'cg-station', displayName), element('span', '', format(cell.start)));
              content.append(meta);
            }
            content.append(element('span', 'cg-title', fillerTitle));
            node.append(content);
          } else {
            node = element('div', 'cg-gap');
            node.append(element('span', '', 'No Event Scheduled'));
          }
        } else {
          node = button('cg-slot', '', [displayName, cell.title, format(cell.start) + ' to ' + format(cell.end)].join(', '));
          if (!hues.has(cell.title)) hues.set(cell.title, guideHue(cell.title));
          node.style.setProperty('--hue', hues.get(cell.title));
          if (snapshot && minimal && cell.title.toLowerCase().trim().replace(/\s+/g,' ')==='streaming on this service')
            node.classList.add('cg-quiet-feed');
          node.tabIndex = -1;
          node.setAttribute('aria-pressed', 'false');
          const content = element('span', 'cg-content');
          if (!minimal) {
            const meta = element('span', 'cg-meta');
            meta.append(element('span', 'cg-station', displayName), element('span', '', format(cell.start)));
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
    message.textContent = rows.length ? '' : snapshot && !channels.length ? 'No live channels are available for this profile.'
      : selectedGroup === 'favorites' && !query ? 'No favorite channels yet. Open a program to add its channel.'
      : snapshot ? 'No matching channels or programs in the guide.' : 'No matching channels or programs on this day.';
    if (snapshot && !channels.length) reset.hidden = true;
    const choices = activeRows.flat();
    const anchor = new Date(day.start);
    const time = new Date(timestamp);
    anchor.setHours(time.getHours(), time.getMinutes());
    const at = focusAt ?? (snapshot || day.start === today.start ? timestamp : anchor.getTime());
    const selectedCell = choices.find(c => c.id === previous?.id && c.start === previous.start)
      || choices.find(c => c.left <= at && at < c.right) || choices.find(c => c.left >= at) || choices[0];
    showSelection(selectedCell, timestamp);
    if (!snapshot && !focusAt && !query && day.start !== today.start) focusAt = at;
    if (snapshot && query && selectedCell && !focusAt) {
      focusAt = guideStatus(selectedCell,timestamp)==='Now' ? timestamp - 8*MINUTE : selectedCell.left;
    }
    pendingScroll = true;
    tick(timestamp);
  }

  function changeCategory() {
    search.value = '';
    render();
  }
  date.addEventListener('change', () => {
    if (snapshot) {
      selectedDay = Number(date.value);
      focusAt = Math.max(snapshot.guideStart,selectedDay);
    } else day = guideDay(Number(date.value));
    follow = false;
    render();
  });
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
    focusAt = new Date(snapshot ? selectedDay : day.start).setHours(20, 0, 0, 0);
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
  function liveFilterStamp(at) {
    // Recalculate only at airing/search boundaries, never on every clock tick.
    return guideDay(at).start + ':' + snapshot.channelRows.map(row=>row.programmes.map(item =>
      item.end <= at - recently ? 'x' : scope==='now' && search.value.trim() ? guideStatus(item,at) : '-').join('')).join('|');
  }
  function refresh() {
    const now = Date.now();
    if (!day || (snapshot ? filterStamp !== liveFilterStamp(now) : Number(date.options[3]?.value) !== guideDay(now).start)) {
      render({ preserve: !follow });
    } else tick(now);
  }
  function refreshIfVisible() { if (!container.hidden && !document.hidden) refresh(); }
  document.addEventListener('visibilitychange', refreshIfVisible);
  const timer = setInterval(refreshIfVisible, 15_000);
  if (!container.hidden) render();
  return {
    update(changes) {
      if (
        guideStyle === changes.guideStyle &&
        timeFormat === changes.timeFormat &&
        cleanUpNames === changes.cleanUpNames &&
        countryFlags === changes.countryFlags &&
        sportIcons === changes.sportIcons &&
        emptySlotLabel === changes.emptySlotLabel
      ) return;
      guideStyle = changes.guideStyle ?? guideStyle;
      timeFormat = changes.timeFormat ?? timeFormat;
      cleanUpNames = changes.cleanUpNames ?? cleanUpNames;
      countryFlags = changes.countryFlags ?? countryFlags;
      sportIcons = changes.sportIcons ?? sportIcons;
      emptySlotLabel = changes.emptySlotLabel ?? emptySlotLabel;
      if (day || !container.hidden) render({ preserve: true });
    },
    refresh,
    dismiss:()=>dismiss(false),
    replaceSnapshot(next) {
      if (!snapshot || snapshot === next || tornDown) return;
      const selectedKey = selected && [selected.id,selected.start,selected.end,selected.title];
      const hadPreview = !preview.hidden;
      const oldScroll = board.scrollTop;
      const oldLeft = tickWidth && day ? day.start + board.scrollLeft / tickWidth * STEP : null;
      const focused = board.contains(document.activeElement);
      const oldGroup = category.value.startsWith('group-') ? groups[Number(category.value.slice(6))] : null;
      snapshot = next;
      const nextGroups = [...new Set(snapshot.channelRows.map(row=>row.category))];
      if (JSON.stringify(groups)!==JSON.stringify(nextGroups)) {
        groups.splice(0,groups.length,...nextGroups);
        const old = categories.querySelectorAll('details')[1];
        old?.remove();
        while (category.options.length > 2) category.remove(2);
        if (groups.length) {
          const section = element('details','');
          section.open = true;
          section.append(element('summary','','Categories'));
          groups.forEach((name,index)=>{
            const key = 'group-'+index;
            category.add(new Option(name,key));
            const option = button('cg-category',name);
            option.value = key;
            option.addEventListener('click',()=>{category.value=key;changeCategory();});
            section.append(option);
          });
          categories.insertBefore(section,categoryFilter);
        }
        if (oldGroup) category.value = groups.includes(oldGroup) ? 'group-' + groups.indexOf(oldGroup) : '';
      }
      for (const id of favorites) if (!channelFor(id)) favorites.delete(id);
      render({preserve:true});
      board.scrollTop = oldScroll;
      if (oldLeft && !follow) board.scrollLeft = (oldLeft-day.start) / STEP * tickWidth;
      if (hadPreview && selected && selected.id===selectedKey?.[0] && selected.start===selectedKey[1] &&
          selected.end===selectedKey[2] && selected.title===selectedKey[3]) inspect(selected);
      else if (focused) selected?.node.focus({preventScroll:true});
    },
    openMatch(hit) {
      const row = channelFor(hit.id);
      const item = row?.programmes.find(p=>p.start===hit.start && p.end===hit.end && p.title===hit.title);
      if (!item || item.end<=Date.now()-recently || tornDown) return false;
      category.value = search.value = '';
      hide.checked = false;
      follow = false;
      focusAt = Math.max(day.start,guideStatus(item,Date.now())==='Now' ? Date.now()-8*MINUTE : item.start);
      render();
      const cell = activeRows.flat().find(c=>c.id===row.id && c.start===item.start && c.end===item.end && c.title===item.title);
      if (!cell) return false;
      cell.node.scrollIntoView({block:'nearest',inline:'nearest'});
      inspect(cell);
      return true;
    },
    destroy() {
      tornDown = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
      cancelAnimationFrame(frame);
      size.disconnect();
      dismiss(false);
      root.remove();
    }
  };
}
