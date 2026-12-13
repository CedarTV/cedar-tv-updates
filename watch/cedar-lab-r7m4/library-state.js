// Guest My List stores only known demo title IDs. Never accept media URLs or file names.
const KEY = 'cedar.web.preview.my-list.v1';

function browserStorage() {
  try { return globalThis.localStorage; }
  catch { return null; }
}

export function createLibraryState(titleIDs, storage = browserStorage()) {
  const allowed = new Set(titleIDs.filter(id =>
    typeof id === 'string' && /^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)));
  let saved = [];
  let persistent = Boolean(storage);
  let raw;
  try {
    raw = storage?.getItem(KEY);
  } catch {
    // Don't overwrite a list that was inaccessible when the page opened.
    storage = null;
    persistent = false;
  }
  if (typeof raw === 'string' && raw.length <= 65536) {
    try {
      const ids = JSON.parse(raw);
      if (Array.isArray(ids)) saved = [...new Set(ids.filter(id => allowed.has(id)))];
    } catch { /* Invalid data is replaced on the next explicit change. */ }
  }

  function persist() {
    if (!storage) return;
    try {
      if (saved.length) storage.setItem(KEY, JSON.stringify(saved));
      else storage.removeItem(KEY);
      persistent = true;
    } catch { persistent = false; }
  }

  function toggle(id) {
    if (!allowed.has(id)) return false;
    const adding = !saved.includes(id);
    if (adding) saved.unshift(id);
    else saved = saved.filter(entry => entry !== id);
    persist();
    return adding;
  }

  function clear() {
    saved = [];
    persist();
  }

  return {
    has: id => saved.includes(id),
    ids: () => saved.slice(),
    isPersistent: () => persistent,
    toggle,
    clear
  };
}
