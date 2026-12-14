// Recent Searches for the web Search page. Origin-local only (localStorage), bounded, deduplicated.
// Mirrors Apps/Shared/CatalogViews.swift + Packages/CedarCore/RecentSearchPolicy.swift:
// max 10 terms, newest first, case- and diacritic-insensitive dedupe, whitespace trimmed.
// Pass scope=null to disable persistence entirely (e.g. a private profile is active).
const MAX = 10;
const KEY_PREFIX = 'cedar.web.ties.recent-searches.v1:';
const SCOPE = /^[a-z0-9-]{1,32}$/;
// Never store anything that looks like a credential, bearer value, URL or query string.
const SENSITIVE = /\b(bearer|authorization|api[\s_-]?key|password|passwd|secret|access[\s_-]?token|refresh[\s_-]?token)\b|:\/\/|[?&=]|[A-Za-z0-9_.\-]{32,}/i;

export function normalizeTerm(value) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, 80);
}

const fold = term => term.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function isRecordableTerm(value) {
  const term = normalizeTerm(value);
  return term.length >= 2 && !SENSITIVE.test(term);
}

function dedupe(terms, max = MAX) {
  const seen = new Set(), out = [];
  for (const raw of terms) {
    const term = normalizeTerm(raw);
    if (!term || seen.has(fold(term))) continue;
    seen.add(fold(term));
    out.push(term);
    if (out.length === max) break;
  }
  return out;
}

export function createRecentSearches({storage = null, scope = 'guest', max = MAX} = {}) {
  const enabled = scope !== null && SCOPE.test(scope) && !!storage;
  const key = KEY_PREFIX + scope;

  // Re-validate on every read so anything stored by an older or foreign writer is scrubbed.
  function list() {
    if (!enabled) return [];
    try {
      const parsed = JSON.parse(storage.getItem(key) || '[]');
      return dedupe(Array.isArray(parsed) ? parsed.filter(isRecordableTerm) : [], max);
    } catch {
      return [];
    }
  }

  function write(terms) {
    if (!enabled) return terms;
    try {
      if (terms.length) storage.setItem(key, JSON.stringify(terms));
      else storage.removeItem(key);
    } catch { /* quota or privacy mode: keep the in-memory result for this render */ }
    return terms;
  }

  return {
    enabled,
    list,
    // Call only after a committed search that returned results.
    record(term) {
      if (!enabled || !isRecordableTerm(term)) return list();
      return write(dedupe([normalizeTerm(term), ...list()], max));
    },
    remove(term) {
      const target = fold(normalizeTerm(term));
      return write(list().filter(item => fold(item) !== target));
    },
    clear() {
      return write([]);
    },
  };
}

export function browserStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}
