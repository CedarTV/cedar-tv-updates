// Device-only settings. Reuse the browser settings store; never persist a source,
// URL, provider name, credential or ephemeral playback grant with these fields.
const gb = 1_000_000_000;
const fileSizes = [[0, 'Any'], ...[1, 2, 5, 10, 20, 40, 80].map(n => [n * gb, n + ' GB'])];
export const sourceSchema = {
  sourceSort: ['tieOrder', [
    ['tieOrder', 'Original Order'], ['cachedFirst', 'Cached First'],
    ['highestQuality', 'Highest Quality'], ['smallerFiles', 'Smaller Files'],
  ]],
  sourceMinResolution: [0, [[0,'Any'], [720,'720p'], [1080,'1080p'], [1440,'1440p'], [2160,'4K'], [4320,'8K']]],
  sourceMinBytes: [0, fileSizes],
  sourceMaxBytes: [0, fileSizes],
  sourceCachedOnly: [false],
  sourceKeepUnknown: [true],
  sourceMaxResults: [40, [[0, 'Unlimited'], ...Array.from({length: 20}, (_, i) => [(i+1)*5, String((i+1)*5)])]],
};

export const sourceSections = [
  ['Selection', [
    ['sourceSort', 'Sorting Preset', 'Order Tobacco Tie choices and Try Best Available by provider order, cache status, resolution or file size.'],
  ]],
  ['Requirements', [
    ['sourceMinResolution', 'Minimum Resolution', 'Hide versions below this resolution.'],
    ['sourceMinBytes', 'Minimum File Size', 'Hide smaller files using the size reported by the source.'],
    ['sourceMaxBytes', 'Maximum File Size', 'Hide larger files using the size reported by the source.'],
    ['sourceCachedOnly', 'Cached Streams Only', 'Require the provider to confirm the stream is cached.'],
    ['sourceKeepUnknown', 'Keep Sources With Unknown Details', 'Keep missing sizes or resolutions when filtering. Cached Streams Only still requires confirmation.'],
  ]],
  ['Limits', [
    ['sourceMaxResults', 'Max Sources', 'Limit available choices after sorting and filtering. Unlimited shows all results returned to this browser.'],
  ]],
];

function choice(settings, key) {
  const [fallback, values] = sourceSchema[key];
  const value = settings && Object.hasOwn(settings, key) ? settings[key] : undefined;
  return (values ? values.some(([v]) => v === value) : typeof value === 'boolean') ? value : fallback;
}

const heights = new Map([['SD',576],['HD',720],['FHD',1080],['4K',2160],['8K',4320]]);
function height(tag) {
  if (typeof tag !== 'string') return 0;
  if (/^[1-9]\d{2,3}p$/i.test(tag)) return Number(tag.slice(0,-1));
  return heights.get(tag.toUpperCase()) || 0;
}

function facts(row) {
  // Older preview hosts have display-only, rounded sizes in MB/GB. Use them
  // for ordering only. Never enforce an exact byte limit on a rounded label.
  const labels = typeof row.detail === 'string' ? row.detail.slice(0,160).split(' · ') : [];
  const resolution = height(row.resolution) || height(labels[0]);
  const bytes = Number.isSafeInteger(row.sizeBytes) && row.sizeBytes > 0 ? row.sizeBytes : 0;
  const size = labels.find(v => /^\d{1,7}(?:\.\d{1,2})? (?:MB|GB)$/.test(v));
  const approx = size ? Number.parseFloat(size) * (size.endsWith('GB') ? 1024 ** 3 : 1024 ** 2) : 0;
  return {row, resolution, bytes, sortBytes:bytes || approx || Number.MAX_SAFE_INTEGER, cached:row.cached === true};
}

// Rank only host-approved candidates. The same ordered array powers manual
// taps and fallback attempts. Neither the UI nor its preferences grant access.
export function planSources(sources, settings) {
  const order = choice(settings, 'sourceSort');
  const min = choice(settings, 'sourceMinResolution');
  const minBytes = choice(settings, 'sourceMinBytes');
  const max = choice(settings, 'sourceMaxBytes');
  const unknown = choice(settings, 'sourceKeepUnknown');
  const cachedOnly = choice(settings, 'sourceCachedOnly');
  const limit = choice(settings, 'sourceMaxResults');
  const blocked = [], eligible = [];
  let hidden = 0;
  for (const row of sources) {
    if (row?.playable !== true) { if (row) blocked.push(row); continue; }
    const candidate = facts(row);
    if ((cachedOnly && !candidate.cached) ||
        (min && (candidate.resolution ? candidate.resolution < min : !unknown)) ||
        (minBytes && (candidate.bytes ? candidate.bytes < minBytes : !unknown)) ||
        (max && (candidate.bytes ? candidate.bytes > max : !unknown))) {
      hidden++;
    } else eligible.push(candidate);
  }
  const quality = (a,b) => b.resolution - a.resolution;
  const cached = (a,b) => Number(b.cached) - Number(a.cached);
  // Stable ties preserve the provider's order. Smaller Files follows native
  // cache-first ordering; unsupported traits do not get made-up scores.
  if (order === 'highestQuality') eligible.sort(quality);
  if (order === 'cachedFirst') eligible.sort((a,b) => cached(a,b) || quality(a,b));
  if (order === 'smallerFiles') eligible.sort((a,b) => cached(a,b) || a.sortBytes - b.sortBytes || quality(a,b));
  const playable = eligible.slice(0, limit || eligible.length).map(candidate => candidate.row);
  hidden += eligible.length - playable.length;
  const notice = !hidden ? '' : playable.length ? hidden + ' hidden by Source Settings' :
    'No sources match your filters. Change Source Settings to see more.';
  return {playable, blocked, notice};
}
