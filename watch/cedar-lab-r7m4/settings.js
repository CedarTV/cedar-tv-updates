// Browser preferences are independent from both the household and the guest's library.
// Use a schema of closed choices: no untrusted text, URLs or credentials can be saved.
const key = 'cedar.web.preview.settings.v1';
const sizes = [['standard', 'Standard'], ['large', 'Large'], ['larger', 'Larger']];
const languages = [['auto', 'Automatic'], ['en', 'English'], ['es', 'Spanish'], ['fr', 'French'],
  ['de', 'German'], ['it', 'Italian'], ['pt', 'Portuguese'], ['ja', 'Japanese'], ['ko', 'Korean'], ['zh', 'Chinese']];
const schema = {
  colorScheme: ['system', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']]],
  appFont: ['system', [['system', 'System'], ['inter', 'Inter'], ['manrope-headings', 'Manrope Headings'], ['source-sans-3', 'Source Sans 3']]],
  startPage: ['home', [['home', 'Home'], ['live', 'Live'], ['library', 'Library'], ['search', 'Search']]],
  hideThumbnails: [false],
  captionColor: ['white', [['white', 'White'], ['yellow', 'Yellow'], ['cyan', 'Cyan']]],
  textSize: ['standard', sizes],
  highContrast: [false],
  reduceMotion: [false],
  compactCards: [false],
  showProgress: [true],
  playbackRate: [1, [.5, .75, 1, 1.25, 1.5, 1.75, 2].map(rate => [rate, rate + '×'])],
  skipSeconds: [10, [10, 15, 30].map(seconds => [seconds, seconds + ' seconds'])],
  videoFit: ['contain', [['contain', 'Fit'], ['cover', 'Fill']]],
  startMuted: [false],
  audioLanguage: ['auto', languages],
  captions: [false],
  captionLanguage: ['auto', languages],
  captionSize: ['standard', sizes],
  guideStyle: ['standard', [['standard', 'Standard'], ['minimal', 'Minimal']]],
  timeFormat: ['system', [['system', 'System'], ['12h', '12-hour'], ['24h', '24-hour']]]
};
const valid = (field, value) => Object.hasOwn(schema, field) &&
  (schema[field][1]?.some(([option]) => option === value) ?? typeof value === 'boolean');

export function readPreferences(data) {
  return Object.fromEntries(Object.entries(schema).map(([field, [fallback]]) =>
    [field, data && Object.hasOwn(data, field) && valid(field, data[field]) ? data[field] : fallback]));
}

export function createSettingsStore(storage) {
  let value = readPreferences(), saved = true;
  try {
    if (storage === undefined) storage = window.localStorage;
    const raw = storage.getItem(key);
    if (raw && raw.length < 2048) value = readPreferences(JSON.parse(raw));
  } catch { saved = false; }
  function persist(reset) {
    try {
      if (reset) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
      saved = true;
    } catch { saved = false; }
  }
  return {
    get: () => ({ ...value }),
    saved: () => saved,
    set(field, next) {
      if (!valid(field, next)) return false;
      value[field] = next;
      persist(false);
      return true;
    },
    reset() {
      value = readPreferences();
      persist(true);
    }
  };
}

// Select only media tracks exposed by the browser. Never touch metadata or chapter cues.
const matches = (track, language) => track.language?.toLowerCase().split('-')[0] === language;
export function applyTrackPreferences(video, prefs) {
  if (prefs.audioLanguage !== 'auto' && video.audioTracks) {
    const tracks = Array.from(video.audioTracks);
    const preferred = tracks.find(t => matches(t, prefs.audioLanguage));
    if (preferred && !preferred.enabled) {
      preferred.enabled = true;
      if (preferred.enabled) for (const t of tracks) if (t !== preferred) t.enabled = false;
    }
  }
  if (!prefs.captions || !video.textTracks) return;
  const tracks = Array.from(video.textTracks).filter(t => t.kind === 'captions' || t.kind === 'subtitles');
  const selected = tracks.find(t => matches(t, prefs.captionLanguage)) ||
    tracks.find(t => t.mode === 'showing') || tracks[0];
  for (const track of tracks) {
    if (track === selected) track.mode = 'showing';
    else if (track.mode === 'showing') track.mode = 'disabled';
  }
}

// Mirrors Apps/Shared/SettingsCatalog.swift. Unsupported capabilities are described
// rather than presenting credentials, activation buttons or switches that do nothing.
export const settingsCatalog = [
  ['Appearance & Navigation', [
    ['general', 'Appearance & General', [
      ['Theme', [
        ['appFont', 'App Font', 'Manrope changes headings only. Video captions stay separate.'],
        ['colorScheme', 'Light & Dark', 'System follows the appearance of this device.'],
        ['highContrast', 'Increase Contrast', 'Make secondary labels and outlines easier to see.']
      ]],
      ['General', [
        ['textSize', 'Text Size', 'Scale text throughout Cedar Web.'],
        ['reduceMotion', 'Reduce Motion', 'Limit animation and movement.']
      ]]
    ]],
    ['navigationLayout', 'Navigation', [
      ['On This Device', [['startPage', 'Start Page', 'Where Cedar opens the next time you load it.']]]
    ]]
  ]],
  ['Home & Display', [
    ['branches', 'Home Screen & Branches', [
      ['Home', [['customize', 'Customize Home', 'Choose the hero, details, visible branches and their order.']]]
    ]],
    ['posters', 'Posters & Cards', [
      ['Poster Size', [['compactCards', 'Compact Cards', 'Fit more titles into each shelf.']]]
    ]],
    ['contentDisplay', 'Detail Page Display', [
      ['Playback', [['showProgress', 'Show Progress Time', 'Show the saved position in Continue Watching and on detail pages. Hiding it keeps your progress.']]]
    ]],
    ['metadata', 'Metadata & Artwork', [
      ['Artwork', [['hideThumbnails', 'Hide Chapter Artwork', 'Avoid spoilers when browsing chapters on a title page.']]]
    ]]
  ]],
  ['Playback', [
    ['playback', 'Playback', [
      ['Video & Display', [
        ['playbackRate', 'Playback Speed', 'Default speed for new videos.'],
        ['videoFit', 'Video Display', 'Fill crops the edges to remove black bars.']
      ]],
      ['Controls & Seeking', [['skipSeconds', 'Skip Interval', 'Seek backward or forward with the player buttons.']]]
    ]],
    ['audioSubtitles', 'Audio & Subtitles', [
      ['Audio', [
        ['startMuted', 'Start Muted', 'Open each video with sound off.'],
        ['audioLanguage', 'Audio Language', 'Prefer a matching track when the browser exposes one.']
      ]],
      ['Subtitles', [
        ['captions', 'Prefer Captions', 'Show captions or subtitles when available. Otherwise use browser defaults.'],
        ['captionLanguage', 'Subtitle Language', 'Used when Prefer Captions is on.']
      ]],
      ['Subtitle Appearance', [
        ['captionSize', 'Subtitle Size', 'System players may use device settings.'],
        ['captionColor', 'Text Colour', 'For web captions where supported.']
      ]]
    ]],
    ['sourcePreferences', 'Source Settings', [
      ['On This Device', [['source', 'Open a Video', 'Choose a compatible local video without uploading it.']]]
    ]],
    ['downloads', 'Downloads', [
      ['Offline Downloads', [['offline', 'Offline Playback', 'This browser does not download titles. Use Library to play video files already on this device.']]]
    ]],
    ['liveTVDVR', 'Live TV & DVR', [
      ['Guide', [
        ['guideStyle', 'Guide Style', 'Minimal puts the name beside the logo and hides program times.'],
        ['timeFormat', 'Time Format', 'Use your system clock or choose a time display.']
      ]],
      ['Recording', [['dvr', 'Home DVR', 'Recording is not connected in this browser.']]]
    ]]
  ]],
  ['Accounts & Services', [
    ['connectedServices', 'Connected Services', [
      ['Watchlists & Ratings', [['tracking', 'Tracking Accounts', 'Trakt, Simkl and MDBList watch history is not synced. My List is local to this browser.']]]
    ]],
    ['mediaServers', 'Media Servers', [
      ['Sources', [['servers', 'Jellyfin & Silo', 'Private media servers are not connected in this browser. No server credentials are requested.']]]
    ]],
    ['whereToWatch', 'Where to Watch', [
      ['Availability', [['services', 'Streaming Services', 'This browser does not look up regional offers or subscriptions.']]]
    ]],
    ['vpn', 'VPN', [
      ['Network', [['network', 'Device VPN', 'Cedar Web uses the network connection provided by your browser. Manage VPN connections in your device settings.']]]
    ]]
  ]],
  ['Profiles & Sync', [
    ['profiles', 'Profiles & Family', [
      ['On This Device', [['profile', 'Edit Profile', 'Guest on this browser. No Cedar Home is connected.']]]
    ]],
    ['settingsSync', 'Household & Sync', [
      ['Cedar Home', [['pair', 'Device Pairing', 'Test device approval, browser playback, and revocation with generated media. This browser is not connected to Cedar Home.']]]
    ]]
  ]],
  ['App', [
    ['notifications', 'Notifications', [
      ['Alerts', [['alerts', 'Notifications', 'Cedar Web does not request notification permission or send alerts.']]]
    ]],
    ['dataStorage', 'Storage & Maintenance', [
      ['On This Device', [
        ['reset', 'Reset Preferences', 'Restore default browser settings. Your list, Home layout and saved progress stay intact.'],
        ['clear', 'Clear Demo Data', 'Remove My List and playback progress from this browser. Keep your preferences.']
      ]]
    ]],
    ['privacyDiagnostics', 'Privacy & Security', [
      ['Privacy', [
        ['storage', 'Browser Storage', 'Settings, My List and saved positions stay in this browser. Local files are not uploaded.'],
        ['stream', 'Playback', 'The sample streams from Mux when you press Play. No household sign-in is needed.']
      ]]
    ]],
    ['about', 'About Cedar', [
      ['Cedar Web', [['version', 'Web Preview', 'Browser playback for sample media and your own files. Settings apply to this browser only.']]]
    ]]
  ]]
];

// Monochrome web glyphs with the same visual roles as the native sidebar symbols.
const paths = {
  general: 'M19 15c6-2 2-12-7-12a10 10 0 1 0 0 18c5 0-1-6 4-6z M6 11h.5 M9 7h.5 M14 7h.5 M18 10h.5',
  navigationLayout: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zm6 0v16M5 8h2m-2 4h2',
  branches: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  posters: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z',
  contentDisplay: 'M4 8h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2v-9q0-2 2-2zM5 5h14M8 2h8',
  metadata: 'M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zM7 8h6m-6 4h4',
  playback: 'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1zM10 9l5 3-5 3z',
  audioSubtitles: 'M5 3h14q3 0 3 3v9q0 3-3 3h-7l-5 4v-4H5q-3 0-3-3V6q0-3 3-3zM6 10h12M6 14h5m3 0h4',
  sourcePreferences: 'M3 5h5m3 0h10M3 12h12m3 0h3M3 19h3m3 0h12M9 3v4m7 3v4M7 17v4',
  downloads: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v11m-4-4 4 4 4-4',
  liveTVDVR: 'M2 4h20v13H2zM8 20h8M10 8l5 2.5-5 2.5z',
  guideStyle: 'M3 4h18v6H3zM3 14h18v6H3z',
  connectedServices: 'M15 10a6 6 0 1 0 0 5H9l-2 2H4l-2-2v-3l2-2zM19 12h.2',
  mediaServers: 'M3 3h18v5H3zM3 10h18v5H3zM3 17h18v5H3zM17 5.5h1M17 12.5h1M17 19.5h1',
  whereToWatch: 'M3 8h18v13H3zM5 5h14M8 2h8M10 12l5 2.5-5 2.5z',
  vpn: 'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M9 11h6v5H9zM10 11V9a2 2 0 1 1 4 0v2',
  profiles: 'M11 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0zM1 20q1-12 13 0zm14-9a3 3 0 1 0 0-6M16 14q6 0 7 6h-5',
  settingsSync: 'M6 18a5 5 0 0 1 0-10 6 6 0 0 1 12 1 4.5 4.5 0 0 1 0 9z',
  notifications: 'M5 11a7 7 0 0 1 14 0q0 4 2 6H3q2-2 2-6zM10 20q2 3 4 0M12 2v2',
  dataStorage: 'M2 14l4-9h12l4 9v5H2zm0 0h20M17 16.5h1M5 16.5h4',
  privacyDiagnostics: 'M6 12V5q2-3 3 0v5-7q2-3 3 0v7-6q2-3 3 0v6-4q2-3 3 0v7l2-3q4-1 1 4l-4 6q-6 5-11-2l-4-6q-1-4 4 0z',
  about: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM11 11h1v6m-1 0h2M12 7v.3',
  search: 'M16 16l5 5M18 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0z',
  close: 'M5 5l14 14M5 19 19 5', back: 'M15 4l-8 8 8 8'
};
const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
const keywords = {
  guideStyle: 'standard minimal epg channel name logo program time minutes remaining display',
  timeFormat: 'system clock 12 24 hour',
  skipSeconds: 'forward backward skip 10 15 30 seconds',
  appFont: 'inter system manrope headings source sans 3 font typography',
  colorScheme: 'system dark light appearance',
  customize: 'hero layout order hide',
  pair: 'link sync code copy device household',
  captionLanguage: 'closed captions subtitles',
  captionColor: 'color text subtitle'
};
export function settingsSearch(query) {
  const text = normalize(query);
  const tokens = text.match(/[\p{L}\p{N}]+/gu);
  if (!tokens) return [];
  const results = [];
  // Match all words; exact row titles beat prefixes and destination-only matches.
  for (const [category, routes] of settingsCatalog) {
    for (const [route, title, sections] of routes) {
      function add(field, label, extra = '') {
        const candidate = normalize([label, title, category, extra, keywords[field] || ''].join(' '));
        if (!tokens.every(t => candidate.includes(t))) return;
        const name = normalize(label), parent = normalize(title);
        const rank = name === text ? 0 : name.startsWith(text) ? 1 : name.includes(text) ? 2 :
          parent === text ? 3 : parent.startsWith(text) ? 4 : 5;
        results.push({ field, label, route, title, rank });
      }
      add(null, title);
      for (const [section, items] of sections) {
        for (const [field, label, hint] of items) add(field, label, section + ' ' + hint);
      }
    }
  }
  return results.sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label));
}

export function mountSettings(root, { onChange, onReset, onPair, onClose, storage } = {}) {
  const state = createSettingsStore(storage);
  const doc = root.ownerDocument;
  const video = doc.getElementById('video');
  const speed = doc.getElementById('playback-speed');
  const controller = new AbortController();
  const listen = (el, event, fn) => el?.addEventListener(event, fn, { signal: controller.signal });
  const node = (type, className, text) => {
    const el = doc.createElement(type);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const button = (label, action) => {
    const el = node('button', 'pref-action', label);
    el.type = 'button';
    listen(el, 'click', action);
    return el;
  };

  const layout = node('div', 'preferences');
  const compact = doc.defaultView.matchMedia('(max-width: 760px)');
  const controls = new Map(), rows = new Map(), panels = new Map();
  const browser = node('div', 'pref-browser');
  const routes = node('nav', 'pref-routes');
  routes.setAttribute('aria-label', 'Settings categories');
  const catalog = node('div', 'pref-catalog');
  const matches = node('div', 'pref-matches');
  const detail = node('div', 'pref-detail');
  const bar = node('div', 'pref-bar');
  const title = node('h2', 'pref-title', 'Appearance & General');
  title.tabIndex = -1;
  const content = node('div', 'pref-content');
  const status = node('p', 'pref-status');
  status.setAttribute('role', 'status');
  const count = node('p', 'pref-sr');
  count.setAttribute('role', 'status');
  const warning = node('p', 'pref-warning', 'Browser storage is unavailable. Changes may only last until you reload.');
  warning.setAttribute('role', 'status');
  const search = node('input', 'pref-search');
  search.type = 'search';
  search.autocomplete = 'off';
  search.placeholder = 'Search Settings';
  search.setAttribute('aria-label', search.placeholder);
  search.maxLength = 128;
  const icon = name => {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = doc.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths[name]);
    svg.append(path);
    return svg;
  };
  const iconButton = (name, label, action) => {
    const el = button('', action);
    el.className = 'pref-icon pref-' + name;
    el.setAttribute('aria-label', label);
    el.append(icon(name));
    return el;
  };
  let confirmation, lastTrigger, selected = 'general';
  function leave() {
    confirmation?.cancel();
    if (onClose) onClose();
    else doc.querySelector('[data-view="home"]')?.click();
    doc.querySelector('.avatar[data-view="settings"]')?.focus({ preventScroll: true });
  }
  function back() {
    confirmation?.cancel();
    layout.classList.remove('pref-pushed');
    lastTrigger?.focus({ preventScroll: true });
  }
  const close = iconButton('close', 'Close Settings', leave);
  const goBack = iconButton('back', 'Back to Settings', back);
  const cancelSearch = iconButton('close', 'Cancel Search', () => {
    search.value = '';
    search.blur();
    filter();
    close.focus();
  });
  cancelSearch.className = 'pref-icon pref-cancel';
  const heading = node('div', 'pref-heading', 'Settings');
  const searchBox = node('div', 'pref-searchbox');
  searchBox.append(icon('search'), search, cancelSearch);
  const header = node('div', 'pref-header');
  header.append(heading, searchBox);
  const empty = node('div', 'pref-empty');
  empty.append(icon('search'), node('h3', '', 'No Results'), node('p', '', 'Try another setting or keyword.'));
  routes.append(catalog, matches, empty, count);
  browser.append(header, routes);
  bar.append(goBack, title);
  detail.append(bar, content);
  layout.append(close, browser, detail, warning);
  root.replaceChildren(layout);

  function selectRoute(route, trigger, target) {
    confirmation?.cancel();
    status.textContent = '';
    selected = route;
    if (trigger) lastTrigger = trigger;
    for (const [id, panel] of panels) panel.hidden = id !== selected;
    for (const button of routes.querySelectorAll('button')) {
      if (button.dataset.prefRoute === selected && (!button.dataset.prefField || button === trigger))
        button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    title.textContent = panels.get(route).getAttribute('aria-label');
    content.scrollTop = 0;
    layout.classList.toggle('pref-pushed', Boolean(trigger));
    if (target) {
      const row = rows.get(target);
      const focus = row.querySelector('button,input,select') || row;
      focus.focus({ preventScroll: true });
      row.scrollIntoView({ block: 'center', inline: 'nearest' });
    } else if (trigger && compact.matches) title.focus({ preventScroll: true });
  }
  function routeButton(route, label, field, subtitle) {
    const el = node('button', 'pref-route');
    el.type = 'button';
    el.dataset.prefRoute = route;
    if (field) el.dataset.prefField = field;
    const text = node('span', '', label);
    if (subtitle) text.append(node('small', '', subtitle));
    el.append(icon(paths[field] ? field : route), text);
    return el;
  }
  function group(name, parent) {
    const section = node('section', 'pref-group');
    const list = node('div', 'pref-list');
    section.append(node('h3', '', name), list);
    parent.append(section);
    return list;
  }
  listen(routes, 'click', event => {
    const trigger = event.target.closest('[data-pref-route]');
    if (trigger) selectRoute(trigger.dataset.prefRoute, trigger, trigger.dataset.prefField);
  });
  function filter() {
    const searching = Boolean(search.value.trim());
    layout.classList.toggle('pref-searching', searching);
    const results = searching ? settingsSearch(search.value).filter(it => !it.field || rows.has(it.field)) : [];
    matches.replaceChildren();
    if (results.length) {
      const list = group('Search Results', matches);
      for (const result of results) list.append(routeButton(result.route, result.label, result.field, result.title));
    }
    matches.hidden = !results.length;
    catalog.hidden = searching;
    empty.hidden = !searching || results.length > 0;
    count.textContent = searching ? results.length + (results.length === 1 ? ' setting' : ' settings') : '';
    routes.scrollTop = 0;
  }
  function open() {
    search.value = '';
    filter();
    selectRoute(compact.matches ? 'general' : selected);
  }
  listen(search, 'input', filter);
  listen(layout, 'keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (confirmation) { confirmation.cancel(); return; }
      if (compact.matches && layout.classList.contains('pref-pushed')) back();
      else if (search.value) { search.value = ''; filter(); search.focus(); }
      else leave();
    } else if (event.target === search && event.key === 'Enter' && search.value.trim()) {
      matches.querySelector('button')?.click();
    } else if (['ArrowUp', 'ArrowDown'].includes(event.key) && routes.contains(event.target)) {
      event.preventDefault();
      const buttons = [...(catalog.hidden ? matches : catalog).querySelectorAll('button')];
      const next = buttons.indexOf(event.target.closest('button')) + (event.key === 'ArrowDown' ? 1 : -1);
      buttons[next]?.focus();
    }
  });

  function refresh(field) {
    const prefs = state.get();
    for (const [name, control] of controls) {
      if (control.type === 'checkbox') control.checked = prefs[name];
      else control.value = String(prefs[name]);
    }
    warning.hidden = state.saved();
    const dataset = doc.documentElement.dataset;
    for (const name of ['colorScheme', 'appFont', 'captionColor', 'hideThumbnails', 'textSize', 'highContrast', 'reduceMotion', 'compactCards', 'videoFit', 'captionSize']) {
      dataset[name] = String(prefs[name]);
    }
    if (!field || field === 'playbackRate') {
      if (speed) speed.value = String(prefs.playbackRate);
      if (video) video.defaultPlaybackRate = prefs.playbackRate;
    }
    if (video && (!field || field === 'startMuted')) video.muted = prefs.startMuted;
  }
  function change(field, value) {
    if (!state.set(field, value)) return false;
    status.textContent = '';
    refresh(field);
    onChange?.(state.get(), field);
    return true;
  }
  function reset() {
    state.reset();
    refresh();
    onChange?.(state.get(), 'reset');
    status.textContent = state.saved() ? 'Preferences reset.' : 'Preferences reset for this session.';
  }
  function confirmAction(trigger, action) {
    confirmation?.cancel();
    status.textContent = '';
    const box = node('div', 'pref-confirm');
    box.setAttribute('role', 'group');
    const clearing = action === 'clear';
    const message = clearing ? 'Remove My List and saved progress? This can’t be undone.' : 'Restore default preferences?';
    box.setAttribute('aria-label', message);
    const cancel = () => {
      box.remove();
      trigger.hidden = false;
      confirmation = null;
    };
    const dismiss = () => { cancel(); trigger.focus(); };
    const keep = button('Cancel', dismiss);
    const confirm = button(clearing ? 'Clear data' : 'Reset', async () => {
      if (!clearing) { dismiss(); reset(); return; }
      confirm.disabled = keep.disabled = true;
      let result;
      try { result = await onReset(); } catch { result = false; }
      if (confirmation?.cancel === cancel) dismiss();
      status.textContent = result === true ? 'Demo data cleared.' :
        result === false ? 'Could not clear all demo data.' : 'Check Library and Continue Watching to verify the change.';
    });
    confirm.classList.add('pref-destructive');
    listen(box, 'keydown', event => {
      if (event.key === 'Escape' && !keep.disabled) { event.preventDefault(); dismiss(); }
    });
    box.append(node('p', '', message), keep, confirm);
    trigger.hidden = true;
    trigger.after(box);
    confirmation = { cancel };
    keep.focus();
  }


  function appendRow(list, field, label, hint) {
    if (field === 'audioLanguage' && !video?.audioTracks) return;
    if (field === 'clear' && !onReset) return;
    const row = node('div', 'pref-row');
    row.tabIndex = -1;
    const copy = node('div', 'pref-copy');
    const labelEl = node(schema[field] ? 'label' : 'strong', '', label);
    const description = node('p', '', hint);
    description.id = 'pref-hint-' + field;
    if (field === 'profile') {
      const name = node('span', '', 'Guest');
      name.setAttribute('data-home-name', '');
      description.replaceChildren(name, ' on this browser. No Cedar Home is connected.');
    }
    copy.append(labelEl, description);
    row.append(copy);
    if (schema[field]) {
      const options = schema[field][1];
      const input = node(options ? 'select' : 'input', 'pref-input');
      input.id = 'pref-' + field;
      labelEl.htmlFor = input.id;
      input.setAttribute('aria-describedby', description.id);
      if (options) {
        for (const [value, text] of options) {
          const option = node('option', '', text);
          option.value = String(value);
          input.append(option);
        }
        const picker = node('span', 'pref-picker');
        picker.append(input);
        row.append(picker);
      } else {
        input.type = 'checkbox';
        input.setAttribute('role', 'switch');
        row.append(input);
      }
      listen(input, 'change', () => {
        const value = options ? options.find(([value]) => String(value) === input.value)?.[0] : input.checked;
        change(field, value);
      });
      controls.set(field, input);
    } else if (field === 'pair' && onPair) row.append(button('Test Device Pairing', onPair));
    else if (field === 'source') {
      const local = doc.getElementById('open-local-video');
      if (local) row.append(button('Choose Video', () => local.click()));
    } else if (['customize', 'profile'].includes(field)) {
      const trigger = node('button', 'pref-action', field === 'customize' ? 'Customize Home' : 'Edit');
      trigger.type = 'button';
      trigger.dataset.homeSetup = '';
      row.append(trigger);
    } else if (field === 'clear' || field === 'reset') {
      const trigger = button(field === 'clear' ? 'Clear demo data' : 'Reset preferences', () => confirmAction(trigger, field));
      trigger.classList.add('pref-destructive');
      trigger.setAttribute('aria-describedby', description.id);
      row.append(trigger);
    }
    list.append(row);
    rows.set(field, row);
  }
  for (const [category, destinations] of settingsCatalog) {
    const links = group(category, catalog);
    for (const [route, label, sections] of destinations) {
      links.append(routeButton(route, label));
      const panel = node('div', 'pref-panel');
      panel.setAttribute('aria-label', label);
      panel.setAttribute('role', 'group');
      panel.dataset.prefPanel = route;
      if (route === 'audioSubtitles') {
        const preview = node('div', 'pref-caption-preview');
        preview.setAttribute('aria-label', 'Subtitle preview');
        preview.append(node('span', '', 'This is a subtitle preview.\nEvery line stays easy to read.'));
        panel.append(preview);
      }
      for (const [name, items] of sections) {
        const list = group(name, panel);
        for (const [field, title, hint] of items) appendRow(list, field, title, hint);
      }
      if (route === 'dataStorage') panel.append(status);
      panels.set(route, panel);
      content.append(panel);
    }
  }
  // Reapply at the start of a new item, not during playback or user track changes.
  const tracks = () => applyTrackPreferences(video, state.get());
  listen(video, 'loadstart', () => {
    const prefs = state.get();
    if (speed) speed.value = String(prefs.playbackRate);
    video.muted = prefs.startMuted;
  });
  listen(video, 'loadedmetadata', () => {
    video.playbackRate = state.get().playbackRate;
    tracks();
  });
  listen(video?.textTracks, 'addtrack', tracks);
  listen(video?.audioTracks, 'addtrack', tracks);
  refresh();
  open();
  return { open, get: state.get, set: change, reset, destroy: () => controller.abort() };
}
