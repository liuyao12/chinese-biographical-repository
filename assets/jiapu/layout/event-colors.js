// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
const PRESET_COLORS = Object.freeze({
  '宰相': '#cce05c',
  '内阁大学士': '#deeb95',
  '庶人': 'transparent', '废': 'transparent', '追': '#d0d0d0', '改谥': '#d0d0d0',
  '皇帝': '#ffd400', '太上皇': '#ffe773', '太子': '#29c2b8', '摄政王': '#29c2b8',
  '皇太弟': '#29c2b8', '皇太孙': '#29c2b8', '太皇太后': '#efbe85',
  '王': '#70e1d9', '亲王': '#70e1d9', '郡王': '#a2ebe6',
  '公': '#a4c9e8', '国公': '#a4c9e8',
  '郡公': '#c9e0f2', '侯': 'transparent', '伯': 'transparent', '子': 'transparent', '男': 'transparent', '皇太后': '#efbe85', '皇后': '#e9a85c', '贵妃': '#f3cfa5', '妃': '#f6dcbe', '嫔': 'transparent', '公主': '#f5abc9'
});
const EVENT_COLOR_ALIASES = Object.freeze({
  '太皇太后': '皇太后', '皇太弟': '太子', '皇太孙': '太子', '皇太叔': '太子',
  '皇贵妃': '贵妃', '贵太妃': '贵妃',
  '淑妃': '妃', '德妃': '妃', '贤妃': '妃', '宸妃': '妃',
  '惠妃': '妃', '丽妃': '妃', '华妃': '妃', '太妃': '妃', '皇太妃': '妃',
  '贵嫔': '嫔', '昭仪': '嫔', '昭容': '嫔', '昭媛': '嫔',
  '修仪': '嫔', '修容': '嫔', '修媛': '嫔',
  '充仪': '嫔', '充容': '嫔', '充媛': '嫔',
  '婕妤': '嫔', '美人': '嫔', '才人': '嫔', '贵人': '嫔',
  '常在': '嫔', '答应': '嫔', '宝林': '嫔', '御女': '嫔', '采女': '嫔',
  '婉仪': '嫔', '顺仪': '嫔', '顺容': '嫔', '贵仪': '嫔', '御侍': '嫔'
});
const FIXED_EVENT_TONES = Object.freeze({
  '皇帝': 'imperial', '太子': 'crown-prince', '摄政王': 'crown-prince', '皇太后': 'empress-dowager', '皇后': 'empress', '贵妃': 'noble-consort', '妃': 'consort', '嫔': 'consort', '公主': 'princess',
  '太上皇': 'rank', '王': 'rank', '亲王': 'rank', '郡王': 'rank',
  '公': 'rank', '国公': 'rank',
  '郡公': 'rank', '侯': 'rank', '伯': 'rank', '子': 'rank', '男': 'rank'
});
const COLOR_STORAGE_KEY = 'personalEventColors';
function getColorOverrides() {
  try { return typeof wx !== 'undefined' && wx.getStorageSync ? wx.getStorageSync(COLOR_STORAGE_KEY) || {} : {}; }
  catch (_) { return {}; }
}
function setEventColor(name, color) {
  const value = String(color || '').trim().toLowerCase();
  if (value && (!/^#[0-9a-f]{6}$/.test(value) || value === '#ffffff' || value === '#000000')) return false;
  const overrides = { ...getColorOverrides() };
  if (value) overrides[name] = value;
  else delete overrides[name];
  wx.setStorageSync(COLOR_STORAGE_KEY, overrides);
  return true;
}

function eventNameOf(event) {
  if (typeof event === 'string') return event;
  if (!event || typeof event !== 'object') return '';
  return event.name || event.label || event.title || '';
}

function normalizeTone(tone, paletteSize) {
  const size = Math.max(1, Number(paletteSize) || 3);
  const value = Number(tone);
  if (!Number.isFinite(value)) return null;
  return ((Math.trunc(value) % size) + size) % size;
}

function getFixedEventTone(name, paletteSize = 3) {
  const text = String(name || '').trim();
  const key = EVENT_COLOR_ALIASES[text] || text;
  if (!Object.prototype.hasOwnProperty.call(FIXED_EVENT_TONES, key)) return null;
  const tone = FIXED_EVENT_TONES[key];
  if (typeof tone === 'string') return tone;
  return normalizeTone(tone, paletteSize);
}

function hashEventName(name, paletteSize = 3) {
  const size = Math.max(1, Number(paletteSize) || 3);
  const text = String(name || '').trim();
  let hash = 2166136261;
  Array.from(text).forEach(char => {
    hash ^= char.codePointAt(0) || 0;
    hash = Math.imul(hash, 16777619);
  });
  return normalizeTone(hash, size);
}

function getEventTone(name, paletteSize = 3) {
  const fixedTone = getFixedEventTone(name, paletteSize);
  if (fixedTone !== null) return fixedTone;
  return hashEventName(name, paletteSize);
}

function resolveEventTone(event, paletteSize = 3) {
  const fixedTone = getFixedEventTone(eventNameOf(event), paletteSize);
  if (fixedTone !== null) return fixedTone;
  const explicitTone = normalizeTone(event && event.tone, paletteSize);
  if (explicitTone !== null) return explicitTone;
  return hashEventName(eventNameOf(event), paletteSize);
}

function makeEventTonePicker(events = [], paletteSize = 3) {
  const size = Math.max(1, Number(paletteSize) || 3);
  const names = Array.from(new Set((Array.isArray(events) ? events : [])
    .map(eventNameOf)
    .map(name => String(name || '').trim())
    .filter(Boolean)))
    .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'));
  const assigned = new Map();
  const usedNumericTones = new Set();

  names.forEach(name => {
    const fixedTone = getFixedEventTone(name, size);
    if (fixedTone === null) return;
    assigned.set(name, fixedTone);
    if (typeof fixedTone !== 'string') usedNumericTones.add(fixedTone);
  });

  names.forEach(name => {
    if (assigned.has(name)) return;
    const preferredTone = hashEventName(name, size);
    let tone = preferredTone;
    for (let offset = 0; offset < size; offset += 1) {
      const candidate = (preferredTone + offset) % size;
      if (!usedNumericTones.has(candidate)) {
        tone = candidate;
        break;
      }
    }
    assigned.set(name, tone);
    usedNumericTones.add(tone);
  });

  return function pickEventTone(name) {
    const key = String(name || '').trim();
    if (assigned.has(key)) return assigned.get(key);
    return getEventTone(name, size);
  };
}

// Preserve the established muted palette for global event bands.
function getGlobalEventColors(tone) {
  const named = {
    imperial: ['rgba(255,212,0,0.24)', 'rgba(255,212,0,0.42)', '#d59a00'],
    'crown-prince': ['rgba(0,141,122,0.22)', 'rgba(0,141,122,0.38)', '#00796b'],
    empress: ['rgba(217,144,39,0.22)', 'rgba(217,144,39,0.38)', '#b56f14'],
    'noble-consort': ['rgba(243,201,120,0.20)', 'rgba(243,201,120,0.38)', '#a26e18']
  };
  const palette = [
    ['rgba(194,137,43,0.24)', 'rgba(194,137,43,0.24)', '#c2892b'],
    ['rgba(80,137,128,0.22)', 'rgba(80,137,128,0.22)', '#508980'],
    ['rgba(132,111,151,0.22)', 'rgba(132,111,151,0.22)', '#846f97']
  ];
  const colors = named[tone] || palette[normalizeTone(tone, palette.length) || 0];
  return { fill: colors[0], edge: colors[1], label: colors[2] };
}

// Hex works consistently in both WXSS and the miniprogram export canvas.
// Preserve the existing 68% saturation / 62% lightness palette exactly.
function generatedEventColor(name) {
  const hue = hashEventName(name, 360) / 60;
  const chroma = (1 - Math.abs(2 * 0.62 - 1)) * 0.68;
  const secondary = chroma * (1 - Math.abs(hue % 2 - 1));
  const channels = [[chroma, secondary, 0], [secondary, chroma, 0],
    [0, chroma, secondary], [0, secondary, chroma],
    [secondary, 0, chroma], [chroma, 0, secondary]][Math.floor(hue) % 6];
  const offset = 0.62 - chroma / 2;
  return '#' + channels.map(channel => Math.round((channel + offset) * 255).toString(16).padStart(2, '0')).join('');
}

// One palette supplies personal bands, pills and screenshot exports.
function normalizeEventColorName(value) {
  const chars = { 親: '亲', 國: '国', 諸: '诸', 貴: '贵', 賢: '贤', 嬪: '嫔', 儀: '仪', 長: '长', 攝: '摄', 孫: '孙', 廢: '废', 諡: '谥' };
  const text = String(value || '').replace(/[親國諸貴賢嬪儀長攝孫廢諡]/g, c => chars[c]);
  const ranks = { 皇太子: '太子', 诸王: '王', 长公主: '公主', 大长公主: '公主', 帝姬: '公主', 大长帝姬: '公主' };
  return ranks[text] || text;
}
function hasPresetEventColor(name) {
  const text = normalizeEventColorName(name);
  return Object.prototype.hasOwnProperty.call(PRESET_COLORS, EVENT_COLOR_ALIASES[text] || text);
}
function resolveEventColors(event, personal, overrides) {
  const text = eventNameOf(event).trim();
  const normalized = normalizeEventColorName(text);
  const family = EVENT_COLOR_ALIASES[normalized] || normalized;
  const custom = overrides[text] || overrides[family];
  const validCustom = /^#[0-9a-f]{6}$/i.test(custom || '') && !['#ffffff', '#000000'].includes(String(custom).toLowerCase());
  const color = validCustom ? custom : PRESET_COLORS[family]
    || (personal && event && event.defaultTransparent ? 'transparent' : generatedEventColor(text));
  const originalBandFills = {
    '皇帝': 'rgba(255,228,119,0.72)',
    '太上皇': 'rgba(255,228,119,0.42)',

  };
  const fill = personal && !validCustom && originalBandFills[family] ? originalBandFills[family] : color;
  return { fill, pill: color, edge: color, label: '#263238', text: '#17232b' };
}

function getEventColors(name, personal = false) {
  return resolveEventColors(name, personal, getColorOverrides());
}
function createEventColorResolver(personal = false) {
  const overrides = getColorOverrides(), cache = new Map();
  return event => {
    const key = eventNameOf(event).trim() + (event && event.defaultTransparent ? '|transparent' : '');
    if (!cache.has(key)) cache.set(key, resolveEventColors(event, personal, overrides));
    return cache.get(key);
  };
}
function getPaletteKey() { return JSON.stringify(getColorOverrides()); }

export {
  normalizeEventColorName, hasPresetEventColor,
  PRESET_COLORS,
  createEventColorResolver, getPaletteKey,
  setEventColor,
  getGlobalEventColors,
  getEventColors,
  getFixedEventTone,
  getEventTone,
  resolveEventTone,
  makeEventTonePicker
};
