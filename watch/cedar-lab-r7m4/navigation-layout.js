// Browser-only order and visibility for Cedar Web's page navigation (sidebar and tab bar).
// Mirrors the native sidebar model: destination identity is fixed, only order and
// visibility are local choices. Home and Search are always shown so the viewer can
// always leave a page and reach search. Settings is not in this list at all: it stays in
// the sidebar footer and the profile button, outside any reorderable set.
export const NAV_DESTINATIONS = Object.freeze([
  Object.freeze({ id: 'home', title: 'Home' }),
  Object.freeze({ id: 'library', title: 'Library' }),
  Object.freeze({ id: 'live', title: 'Live' }),
  Object.freeze({ id: 'listen', title: 'Listen' }),
  Object.freeze({ id: 'search', title: 'Search' }),
]);

export const NAV_REQUIRED = Object.freeze(['home', 'search']);
export const NAV_STORAGE_KEY = 'cedar.web.preview.navigation.v1';
const ids = NAV_DESTINATIONS.map(({ id }) => id);

/** Returns a complete, valid layout. Unknown, duplicate, or malformed entries are dropped. */
export function normalizeNavigationLayout(data) {
  const items = [];
  const seen = new Set();
  const saved = data && Array.isArray(data.items) ? data.items : [];
  for (const entry of saved.slice(0, ids.length)) {
    if (!entry || typeof entry.id !== 'string' || !ids.includes(entry.id) || seen.has(entry.id)) continue;
    seen.add(entry.id);
    const required = NAV_REQUIRED.includes(entry.id);
    items.push({ id: entry.id, visible: required || entry.visible !== false });
  }
  // Destinations added in a later build appear at their default position, shown.
  for (const id of ids) if (!seen.has(id)) items.push({ id, visible: true });
  return { items };
}

export function defaultNavigationLayout() {
  return normalizeNavigationLayout(null);
}

/** Moves one destination one place (delta -1 up, +1 down). Other steps and edge moves are no-ops. */
export function moveNavigationItem(layout, id, delta) {
  const items = layout.items.slice();
  const from = items.findIndex((item) => item.id === id);
  const to = from + delta;
  if (Math.abs(delta) !== 1 || from < 0 || to < 0 || to >= items.length) return normalizeNavigationLayout(layout);
  [items[from], items[to]] = [items[to], items[from]];
  return normalizeNavigationLayout({ items });
}

/** Shows or hides one destination. Required destinations are always shown. */
export function setNavigationVisible(layout, id, visible) {
  return normalizeNavigationLayout({
    items: layout.items.map((item) => (item.id === id ? { ...item, visible: visible || NAV_REQUIRED.includes(id) } : item)),
  });
}

/** Storage wrapper. Reads fall back to defaults; writes report whether the browser accepted them. */
export function createNavigationStore(storage) {
  let layout = defaultNavigationLayout();
  let saved = true;
  try {
    const raw = storage.getItem(NAV_STORAGE_KEY);
    if (raw && raw.length < 2048) layout = normalizeNavigationLayout(JSON.parse(raw));
  } catch {
    saved = false;
  }
  function persist(reset) {
    try {
      if (reset) storage.removeItem(NAV_STORAGE_KEY);
      else storage.setItem(NAV_STORAGE_KEY, JSON.stringify(layout));
      saved = true;
    } catch {
      saved = false;
    }
  }
  return {
    get: () => normalizeNavigationLayout(layout),
    saved: () => saved,
    set(next) {
      layout = normalizeNavigationLayout(next);
      persist(false);
      return saved;
    },
    reset() {
      layout = defaultNavigationLayout();
      persist(true);
      return saved;
    },
  };
}

/** Reorders and hides the existing nav buttons to match the layout. Never removes a button. */
export function applyNavigationLayout(nav, layout) {
  for (const item of layout.items) {
    const button = nav.querySelector(`.nav-item[data-view="${item.id}"]`);
    if (!button) continue;
    nav.append(button);
    button.hidden = !item.visible;
  }
}
