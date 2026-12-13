// One device-local timestamp for the pinned demo, never a URL or a profile.
const KEY = 'cedar.web.preview.big-buck-bunny.position.v1';
const DEMO_DURATION = 634.634;
const END_MARGIN = 10;

function browserStorage() {
  try { return globalThis.localStorage; }
  catch { return null; }
}

export function createDemoProgress(storage = browserStorage()) {
  let position = 0;
  try {
    const raw = storage?.getItem(KEY);
    // Accept only the decimal representation this module writes.
    if (typeof raw === 'string' && /^[1-9]\d{0,2}(?:\.\d{1,16})?$/.test(raw)) {
      const value = Number(raw);
      if (value < DEMO_DURATION - END_MARGIN) position = value;
    }
  } catch { /* Storage is optional, including in private browsing. */ }

  function clear() {
    position = 0;
    try { storage?.removeItem(KEY); } catch { /* Keep the in-memory reset. */ }
    return position;
  }

  function save(seconds, duration = DEMO_DURATION) {
    if (!Number.isFinite(seconds) || seconds < 1 || seconds > DEMO_DURATION ||
        !Number.isFinite(duration) || duration <= END_MARGIN || seconds > duration) {
      return position;
    }
    if (seconds >= Math.min(duration, DEMO_DURATION) - END_MARGIN) return clear();
    position = seconds;
    try { storage?.setItem(KEY, String(position)); } catch { /* Keep the in-memory checkpoint. */ }
    return position;
  }

  return { get: () => position, save, clear };
}
