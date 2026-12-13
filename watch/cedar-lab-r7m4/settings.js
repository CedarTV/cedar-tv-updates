// Browser preferences are independent from both the household and the guest's library.
// Use a schema of closed choices: no untrusted text, URLs or credentials can be saved.
const key = 'cedar.web.preview.settings.v1';
const sizes = [['standard', 'Standard'], ['large', 'Large'], ['larger', 'Larger']];
const languages = [['auto', 'Automatic'], ['en', 'English'], ['es', 'Spanish'], ['fr', 'French'],
  ['de', 'German'], ['it', 'Italian'], ['pt', 'Portuguese'], ['ja', 'Japanese'], ['ko', 'Korean'], ['zh', 'Chinese']];
const schema = {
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

const groups = [
  ['Appearance', 'Appearance & General', [
    ['textSize', 'Text size', 'Scale text throughout Cedar Web.'],
    ['highContrast', 'Increase contrast', 'Brighten secondary labels and strengthen outlines.'],
    ['reduceMotion', 'Reduce motion', 'Turn off animations, even when your system allows them.']
  ]],
  ['Home', 'Home & Display', [
    ['compactCards', 'Compact cards', 'Fit more titles into each shelf.'],
    ['showProgress', 'Show progress time', 'Show the saved position in Continue Watching. Hiding it keeps your progress.']
  ]],
  ['Playback', 'Playback', [
    ['playbackRate', 'Playback speed', 'Default speed for new videos.'],
    ['skipSeconds', 'Skip interval', 'Seek backward or forward with the player buttons.'],
    ['videoFit', 'Video display', 'Fill crops the edges to remove black bars.']
  ]],
  ['Audio', 'Audio & Subtitles', [
    ['startMuted', 'Start muted', 'Open each video with sound off.'],
    ['audioLanguage', 'Audio language', 'Prefer this language when the browser exposes a matching audio track.'],
    ['captions', 'Prefer captions', 'Show captions or subtitles when available. Otherwise use browser defaults.'],
    ['captionLanguage', 'Subtitle language', 'Used when Prefer captions is on.'],
    ['captionSize', 'Subtitle size', 'Applies to web captions. System players may use device settings.']
  ]],
  ['Live TV', 'Live TV Guide', [
    ['guideStyle', 'Guide style', 'Minimal keeps the channel name beside its logo and hides program times.'],
    ['timeFormat', 'Time format', 'Use your system clock or choose a specific time display.']
  ]],
  ['Accounts', 'Profiles & Sync', [
    ['profile', 'Profiles & Family', 'Guest on this browser. No Cedar Home is connected.'],
    ['pair', 'Household & Sync', 'Preview device pairing without signing in or sharing a profile.'],
    ['servers', 'Media servers', 'Jellyfin and Silo accounts are not connected in this preview.'],
    ['tracking', 'Connected Services', 'Trakt, Simkl and MDBList watch history is not synced.']
  ]],
  ['Privacy', 'Privacy & Storage', [
    ['storage', 'On this device', 'Preferences stay in this browser. Files opened from your device are not uploaded.'],
    ['reset', 'Reset preferences', 'Restore the defaults above. Your list and saved progress stay intact.'],
    ['clear', 'Clear demo data', 'Remove My List and playback progress from this browser. Keep your preferences.']
  ]]
];

export function mountSettings(root, { onChange, onReset, onPair, storage } = {}) {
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
  const search = node('input', 'pref-search');
  search.type = 'search';
  search.autocomplete = 'off';
  search.placeholder = 'Search settings';
  search.setAttribute('aria-label', search.placeholder);
  const categories = node('div', 'pref-categories');
  categories.setAttribute('role', 'group');
  categories.setAttribute('aria-label', 'Settings categories');
  const body = node('div', 'pref-sections');
  const countLabel = node('p', 'pref-status');
  countLabel.setAttribute('role', 'status');
  const status = node('p', 'pref-status pref-result');
  status.setAttribute('role', 'status');
  const empty = node('div', 'pref-empty', 'No matching settings.');
  const controls = new Map();
  const sections = [];
  let active = 'All', confirmation;
  function filter() {
    confirmation?.cancel();
    const words = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const { section, rows, name } of sections) {
      section.hidden = active !== 'All' && active !== name;
      if (section.hidden) continue;
      for (const [row, text] of rows) {
        row.hidden = !words.every(word => text.includes(word));
        if (!row.hidden) count++;
      }
      section.hidden = !rows.some(([row]) => !row.hidden);
    }
    for (const item of categories.children) item.setAttribute('aria-pressed', String(item.textContent === active));
    empty.hidden = count !== 0;
    status.textContent = '';
    countLabel.textContent = search.value.trim() ? count + (count === 1 ? ' setting' : ' settings') : '';
  }
  function clearSearch() {
    search.value = '';
    active = 'All';
    categories.scrollLeft = 0;
    filter();
    search.focus();
  }
  empty.append(button('Clear search', clearSearch));
  listen(search, 'input', () => { active = 'All'; categories.scrollLeft = 0; filter(); });
  for (const name of ['All', ...groups.map(([name]) => name)]) {
    categories.append(button(name, () => { active = name; search.value = ''; filter(); }));
  }
  const warning = node('p', 'pref-warning', 'Browser storage is unavailable. Changes may only last until you reload.');
  warning.setAttribute('role', 'status');
  layout.append(search, categories, warning, countLabel, body, empty);
  root.replaceChildren(layout);

  function refresh(field) {
    const prefs = state.get();
    for (const [name, control] of controls) {
      if (control.type === 'checkbox') control.checked = prefs[name];
      else control.value = String(prefs[name]);
    }
    warning.hidden = state.saved();
    const dataset = doc.documentElement.dataset;
    for (const name of ['textSize', 'highContrast', 'reduceMotion', 'compactCards', 'videoFit', 'captionSize']) {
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

  for (const [name, title, items] of groups) {
    const section = node('section', 'pref-group');
    const heading = node('h2', '', title);
    heading.id = 'pref-heading-' + sections.length;
    section.setAttribute('aria-labelledby', heading.id);
    const list = node('div', 'pref-list');
    section.append(heading, list);
    if (name === 'Privacy') section.append(status);
    const rows = [];
    for (const [field, label, hint] of items) {
      if (field === 'audioLanguage' && !video?.audioTracks) continue;
      if (field === 'clear' && !onReset) continue;
      if (field === 'pair' && !onPair) continue;
      const row = node('div', 'pref-row');
      const copy = node('div', 'pref-copy');
      const heading = node(schema[field] ? 'label' : 'strong', '', label);
      const detail = node('p', '', hint);
      detail.id = 'pref-hint-' + field;
      if (field === 'profile') {
        const name = node('span', '', 'Guest');
        name.setAttribute('data-home-name', '');
        detail.replaceChildren(name, ' on this browser. No Cedar Home is connected.');
      }
      copy.append(heading, detail);
      row.append(copy);
      if (schema[field]) {
        const options = schema[field][1];
        const input = node(options ? 'select' : 'input', 'pref-input');
        input.id = 'pref-' + field;
        heading.htmlFor = input.id;
        input.setAttribute('aria-describedby', detail.id);
        if (options) {
          for (const [value, text] of options) {
            const option = node('option', '', text);
            option.value = String(value);
            input.append(option);
          }
        } else {
          input.type = 'checkbox';
          input.setAttribute('role', 'switch');
        }
        listen(input, 'change', () => {
          const value = options ? options.find(([value]) => String(value) === input.value)?.[0] : input.checked;
          change(field, value);
        });
        controls.set(field, input);
        row.append(input);
      } else if (field === 'pair') row.append(button('Try demo pairing', onPair));
      else if (field === 'clear' || field === 'reset') {
        const trigger = button(field === 'clear' ? 'Clear demo data' : 'Reset preferences', () => confirmAction(trigger, field));
        trigger.classList.add('pref-destructive');
        trigger.setAttribute('aria-describedby', detail.id);
        row.append(trigger);
      }
      list.append(row);
      rows.push([row, [name, title, label, hint, field].join(' ').toLowerCase()]);
    }
    sections.push({ section, rows, name });
    body.append(section);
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
  filter();
  return { get: state.get, set: change, reset, destroy: () => controller.abort() };
}
