// Browser guest only. No account identifiers, media data or URLs are stored here.
const KEY = 'cedar.web.preview.home.v1';
const branches = {
  browse: 'Browse chapters',
  'continue-shelf': 'Continue Watching',
  'home-my-list': 'My List',
};
const ids = Object.keys(branches);
const heroStyles = { fade: 'Fade', card: 'Card', fullscreen: 'Fullscreen', off: 'Hidden' };
const detailStyles = { plain: 'Plain', capsules: 'Capsules', off: 'Hidden' };

function guestHome(input) {
  const list = values => Array.isArray(values) ? values.filter(id => ids.includes(id)) : [];
  const name = typeof input?.name === 'string'
    ? input.name.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 32).replace(/[\ud800-\udbff]$/, '')
    : '';
  return {
    name: name || 'Guest',
    hero: Object.keys(heroStyles).includes(input?.hero) ? input.hero : 'fade',
    details: Object.keys(detailStyles).includes(input?.details) ? input.details : 'plain',
    order: [...new Set([...list(input?.order), ...ids])],
    hidden: [...new Set(list(input?.hidden))],
  };
}

function browserStorage() {
  try { return globalThis.localStorage; }
  catch { return null; }
}

export function createHomePreferences(storage = browserStorage()) {
  let raw;
  try { raw = storage?.getItem(KEY); }
  catch { storage = null; } // Do not overwrite a layout that couldn't be read.
  let prefs = guestHome();
  if (typeof raw === 'string' && raw.length <= 4096) {
    try { prefs = guestHome(JSON.parse(raw)); }
    catch { /* Ignore malformed preferences until an explicit save. */ }
  }
  let persistent = Boolean(storage);
  function commit(next) {
    prefs = guestHome(next);
    try {
      if (next) storage?.setItem(KEY, JSON.stringify(prefs));
      else storage?.removeItem(KEY);
      persistent = Boolean(storage);
    } catch { persistent = false; }
    return persistent;
  }
  return {
    get: () => guestHome(prefs),
    save: commit,
    reset: () => commit(null),
    isPersistent: () => persistent,
  };
}

// The hero is pinned, and inactive branches keep their slots while visible ones move.
export function moveHomeBranch(prefs, id, direction) {
  const next = guestHome(prefs);
  const visible = next.order.filter(key => !next.hidden.includes(key));
  const index = visible.indexOf(id);
  if (index < 0 || ![-1, 1].includes(direction) || !visible[index + direction]) return next;
  const a = next.order.indexOf(id), b = next.order.indexOf(visible[index + direction]);
  [next.order[a], next.order[b]] = [next.order[b], next.order[a]];
  return next;
}

function el(tag, style, text) {
  const node = document.createElement(tag);
  if (style) node.className = style;
  if (text) node.textContent = text;
  return node;
}
function button(label, style) {
  const node = el('button', style, label);
  node.type = 'button';
  return node;
}
function picker(label, id, options) {
  const row = el('label', 'hs-picker', label);
  const select = el('select');
  select.id = id;
  for (const [value, title] of Object.entries(options)) select.append(new Option(title, value));
  row.append(select);
  return row;
}

function mountHomeLayout(home) {
  const hero = home.querySelector('#spotlight');
  const saved = el('section', 'shelf');
  saved.id = 'home-my-list';
  const heading = el('h2', '', branches[saved.id]);
  heading.id = 'home-my-list-title';
  saved.setAttribute('aria-labelledby', heading.id);
  const rail = el('div', 'rail');
  saved.append(heading, rail);
  const empty = el('section', 'empty-state');
  const customize = button('Customize Home', 'secondary');
  customize.dataset.homeSetup = '';
  const library = button('Open Library', 'primary');
  library.dataset.view = 'library';
  const actions = el('div', 'actions');
  actions.append(library, customize);
  empty.append(el('h1', '', 'Nothing on Home yet'),
    el('p', '', 'Choose a branch to show here, or visit your Library to save a title.'), actions);
  const warning = el('p', 'hs-warning');
  warning.setAttribute('role', 'status');
  home.append(saved, empty, warning);

  const menu = document.querySelector('.sidebar-context');
  const rows = new Map(ids.map(id => {
    const node = document.getElementById(id);
    const link = menu?.querySelector('[data-jump="' + id + '"]') || button(branches[id], 'section-link');
    link.dataset.jump = id;
    return [id, { node, link }];
  }));
  let lastOrder, lastSaved = [];
  return (prefs, persistent) => {
    // Preserve keyboard focus & scroll position on periodic playback checkpoints.
    const tiles = [...document.querySelectorAll('[data-cards="my-list"] > .tile')];
    if (tiles.length !== lastSaved.length || tiles.some((tile, i) => tile !== lastSaved[i])) {
      rail.replaceChildren(...tiles.map(tile => tile.cloneNode(true)));
      lastSaved = tiles;
    }
    saved.hidden = tiles.length === 0;
    if (lastOrder !== prefs.order.join()) {
      for (const id of prefs.order) {
        const { node, link } = rows.get(id);
        home.insertBefore(node, empty);
        menu?.insertBefore(link, menu.querySelector('[data-home-setup]'));
      }
      lastOrder = prefs.order.join();
    }
    home.dataset.homeHero = prefs.hero;
    home.dataset.homeDetails = prefs.details;
    hero.hidden = prefs.hero === 'off';
    const heroLink = menu?.querySelector('[data-jump="spotlight"]');
    if (heroLink) heroLink.hidden = hero.hidden;
    let hasContent = !hero.hidden;
    for (const [id, { node, link }] of rows) {
      // The player and library own 'hidden'; never reveal an empty branch.
      node.toggleAttribute('data-home-suppressed', prefs.hidden.includes(id));
      link.hidden = node.hidden || prefs.hidden.includes(id);
      if (!link.hidden) hasContent = true;
    }
    empty.hidden = hasContent;
    warning.textContent = persistent ? '' : 'Home changes last only until this page reloads.';
  };
}

export function mountHomeSetup(host, { storage, onClose, onChange } = {}) {
  const state = createHomePreferences(storage);
  const apply = mountHomeLayout(document.getElementById('view-home'));
  const dialog = host.closest('dialog');
  const close = onClose || (() => dialog?.close());
  const name = el('input');
  name.type = 'text';
  name.id = 'home-profile-name';
  name.maxLength = 32;
  name.placeholder = 'Guest';
  name.autocomplete = 'off';
  const profile = el('label', 'hs-profile', 'Display name');
  profile.append(name);
  const hero = picker('Hero style', 'home-hero-style', heroStyles);
  const details = picker('Hero details', 'home-hero-details', detailStyles);
  const heroSelect = hero.querySelector('select'), detailSelect = details.querySelector('select');
  const controls = el('div', 'hs-hero');
  controls.append(hero, details);
  const list = el('ol', 'hs-branches');
  const note = el('p', 'hs-note');
  const status = el('p', 'hs-status');
  status.setAttribute('role', 'status');
  const reset = button('Reset', 'hs-reset');
  const cancel = button('Cancel', 'secondary');
  const save = button('Save', 'primary');
  const footer = el('div', 'hs-footer');
  footer.append(reset, cancel, save);
  host.replaceChildren(profile, controls, el('h3', '', 'Home Branches'), list, note, status, footer);

  let draft;
  function renderBranches() {
    const visible = draft.order.filter(id => !draft.hidden.includes(id));
    const rows = draft.order.map(id => {
      const row = el('li', 'hs-row');
      row.dataset.branch = id;
      const label = el('label', 'hs-visibility');
      const toggle = el('input');
      toggle.type = 'checkbox';
      toggle.checked = visible.includes(id);
      toggle.setAttribute('role', 'switch');
      toggle.setAttribute('aria-label', 'Show ' + branches[id]);
      label.append(toggle, el('span', '', branches[id]));
      row.append(label);
      const index = visible.indexOf(id);
      for (const [direction, delta] of [['up', -1], ['down', 1]]) {
        const move = button('', 'hs-move');
        move.dataset.move = direction;
        move.setAttribute('aria-label', 'Move ' + branches[id] + ' ' + direction);
        move.disabled = index < 0 || !visible[index + delta];
        move.addEventListener('click', () => {
          draft = moveHomeBranch(draft, id, delta);
          renderBranches();
          const at = list.querySelector('[data-branch="' + id + '"]');
          const focus = at.querySelector('[data-move="' + direction + '"]:enabled') || at.querySelector('button:enabled');
          focus?.focus({ preventScroll: true });
          status.textContent = branches[id] + ' moved to position ' + (index + delta + 1) + ' of ' + visible.length + '.';
        });
        row.append(move);
      }
      toggle.addEventListener('change', () => {
        draft.hidden = toggle.checked ? draft.hidden.filter(key => key !== id) : [...draft.hidden, id];
        renderBranches();
        list.querySelector('[data-branch="' + id + '"] input').focus({ preventScroll: true });
        status.textContent = '';
      });
      return row;
    });
    list.replaceChildren(...rows);
    note.textContent = 'Empty branches appear once you start watching or save a title. '
      + (state.isPersistent() ? 'Changes stay in this browser.' : 'Changes last only until reload.');
  }
  function setDraft(prefs) {
    draft = prefs;
    name.value = draft.name;
    heroSelect.value = draft.hero;
    detailSelect.value = draft.details;
    detailSelect.disabled = draft.hero === 'off';
    status.textContent = '';
    renderBranches();
  }
  function refresh() {
    apply(state.get(), state.isPersistent());
    // Settings is mounted after Home and may rebuild its profile description.
    const { name } = state.get();
    for (const node of document.querySelectorAll('[data-home-name]')) {
      if (node.textContent !== name) node.textContent = name;
    }
  }
  function updateProfile() {
    const { name } = state.get();
    for (const node of document.querySelectorAll('.desktop-profile strong')) node.textContent = name;
    const badge = document.querySelector('.desktop-profile .profile-initial');
    if (badge) badge.textContent = Array.from(name)[0].toLocaleUpperCase();
    for (const node of document.querySelectorAll('#view-library .page-intro .eyebrow, #home-setup-dialog .eyebrow')) {
      node.textContent = name + ' · Local profile';
    }
  }
  function commit(prefs) {
    const persisted = prefs ? state.save(prefs) : state.reset();
    updateProfile();
    refresh();
    onChange?.(state.get());
    return persisted;
  }
  heroSelect.addEventListener('change', () => { detailSelect.disabled = heroSelect.value === 'off'; });
  reset.addEventListener('click', () => {
    setDraft(guestHome());
    status.textContent = 'Save to restore the default name and layout.';
  });
  cancel.addEventListener('click', close);
  save.addEventListener('click', () => {
    commit({ ...draft, name: name.value, hero: heroSelect.value, details: detailSelect.value });
    close();
  });
  name.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save.click(); }
  });
  function open() {
    setDraft(state.get());
    if (dialog) dialog.scrollTop = 0;
  }
  updateProfile();
  refresh();
  open();
  return { open, refresh, reset: () => commit(null), get: state.get, isPersistent: state.isPersistent };
}
