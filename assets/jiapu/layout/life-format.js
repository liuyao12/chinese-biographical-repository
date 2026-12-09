// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// utils/life-format.js

function cleanYearText(value) {
  return String(value || '').trim();
}

// A marked age is a layout estimate, not permission to manufacture life dates.
// Keep the marker in the existing text field so export/merge preserves it.
function parseAge(value) {
  const match = String(value || '').trim().match(/^(约|約|~|≈)?\s*(\d{1,3})(?:岁|歲)?$/);
  if (!match || Number(match[2]) <= 0) return null;
  return { years: Number(match[2]), estimated: !!match[1] };
}

function offsetHistoricalYear(year, elapsed) {
  const astronomical = year < 0 ? year + 1 : year;
  const result = astronomical + elapsed;
  return result <= 0 ? result - 1 : result;
}

function formatLifeRange(bYear, dYear, options = {}) {
  const b = cleanYearText(bYear);
  const d = cleanYearText(dYear);
  if (!b && !d) return '';

  const dash = options.dash || '～';
  const birthFallback = options.birthFallback !== undefined ? options.birthFallback : '?';
  const deathFallback = options.deathFallback !== undefined ? options.deathFallback : '?';
  const left = b || birthFallback;
  const right = d || deathFallback;
  return `${left}${dash}${right}`;
}

export { formatLifeRange, parseAge, offsetHistoricalYear };
