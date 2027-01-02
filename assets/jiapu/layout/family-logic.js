// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// utils/family-logic.js
import { sortSiblingEntries, groupSiblingEntries } from './sibling-order.js';
import { firstHometown } from './hometown.js';
import { getRecordedHometownDisplay } from './cbdb-geography.js';
import { formatLifeRange, parseAge, offsetHistoricalYear } from './life-format.js';
import * as EventColors from './event-colors.js';
import { isValidDescendantSuffix } from './id-suffix.js';
import { compactFamilyLayout } from './layout-compaction.js';
import { buildTimelineCycleBands } from './year-cycle-bands.js';
import { normalizeDynastyTitle, createDynastyTitleResolver } from './contextual-dynasty-title.js';
import { constrainTimelineBirthYears } from './timeline-birth-bounds.js';
import { isConcubineOf } from './cbdb-relationships.js';

const STANDARD_ROW_H = 56;
const STANDARD_ROW_STEP = 56;
const TIMELINE_ROW_H = 48;
const TIMELINE_ROW_STEP = STANDARD_ROW_STEP;
const INDENT_W = 80;
const PX_PER_YEAR = 6;
const CURRENT_YEAR = 2026;
const TIMELINE_LEAD_YEARS = 80;
const TIMELINE_TRAIL_YEARS = 80;
const TIMELINE_EDGE_PAD = 48;
const TIMELINE_CHILD_TRUNK_LEAD_YEARS = 4.5;
const TIMELINE_YEAR_EDGE_W = 2;
const TIMELINE_YEAR_EDGE_INSET = (PX_PER_YEAR - TIMELINE_YEAR_EDGE_W) / 2;
const SONG_JURISDICTION_START_YEAR = 960;
const SONG_JURISDICTION_END_YEAR = 1279;
const NODE_BORDER_W = 2;
const PERSONAL_EVENT_MARK_GAP = 2;
const PERSONAL_EVENT_BAND_TEXT_H = 34;
const TRUNK_OFFSET = 40;
const STANDARD_NODE_MIN_W = 260;
const FIRST_CHILD_GENERATION_GAP = 25;
const SIBLING_GAP = 2;
const MIN_MARRIED_LIFESPAN = 13;
const EVENT_LABEL_GAP = 10;
const EVENT_LABEL_SHORT_GAP = 4;
const EVENT_LABEL_MIN_W = 44;
const EVENT_LABEL_PAD_X = 10;
const EVENT_LABEL_ASCII_W = 10;
const EVENT_LABEL_CJK_W = 18;
const EVENT_LABEL_MAX_SHIFT_X = 84;
const CURRENT_YEAR_LABEL_GAP = 2;
const EVENT_LABEL_COLORS = ['#c2892b', '#508980', '#846f97'];
const EVENT_LABEL_IMPERIAL_COLOR = '#e6aa00';
const EVENT_LABEL_CROWN_PRINCE_COLOR = '#00796b';
const EVENT_LABEL_EMPRESS_COLOR = '#b56f14';
const EVENT_LABEL_NOBLE_CONSORT_COLOR = '#a26e18';
const EVENT_LABEL_CURRENT_COLOR = '#e65100';

function getTimelineYearStartX(year, startYear) {
  return (year - startYear) * PX_PER_YEAR;
}

function getTimelineYearMarkLeftX(year, startYear) {
  return getTimelineYearStartX(year, startYear) + TIMELINE_YEAR_EDGE_INSET;
}

function getTimelineYearMarkRightX(year, startYear) {
  return getTimelineYearMarkLeftX(year, startYear) + TIMELINE_YEAR_EDGE_W;
}

function getTimelineRangeRect(start, end, startYear) {
  const first = Math.min(start, end);
  const last = Math.max(start, end);
  const x = getTimelineYearMarkLeftX(first, startYear);
  const right = getTimelineYearMarkRightX(last, startYear);
  return {
    x,
    w: Math.max(TIMELINE_YEAR_EDGE_W, right - x)
  };
}

const HOMETOWN_PREFIXES = [
  "黑龙江",
  "黑龍江",
  "内蒙古",
  "內蒙古",
  "南直隶",
  "南直隸",
  "直隶",
  "直隸",
  "山东",
  "山東",
  "山西",
  "河南",
  "河北",
  "陕西",
  "陝西",
  "甘肃",
  "甘肅",
  "青海",
  "四川",
  "云南",
  "雲南",
  "贵州",
  "貴州",
  "湖南",
  "湖北",
  "浙江",
  "江西",
  "江苏",
  "江蘇",
  "安徽",
  "福建",
  "广东",
  "廣東",
  "广西",
  "廣西",
  "海南",
  "辽宁",
  "遼寧",
  "吉林",
  "台湾",
  "臺灣",
  "台灣",
  "新疆",
  "西藏",
  "宁夏",
  "寧夏",
  "湖广",
  "湖廣",
  "江南",
  "顺天府",
  "順天府",
  "顺天",
  "順天",
  "应天府",
  "應天府",
  "应天",
  "應天",
  "奉天府",
  "奉天"
].sort((a, b) => b.length - a.length);

const PRE_TANG_HOMETOWN_PREFIXES = Array.from(new Set([
  "涿郡",
  "琅琊",
  "瑯琊",
  "琅邪",
  "河南",
  "河东",
  "河東",
  "河内",
  "河內",
  "弘农",
  "弘農",
  "京兆",
  "冯翊",
  "馮翊",
  "扶风",
  "扶風",
  "陇西",
  "隴西",
  "天水",
  "安定",
  "北地",
  "武威",
  "敦煌",
  "酒泉",
  "金城",
  "陈郡",
  "陳郡",
  "陈留",
  "陳留",
  "颍川",
  "潁川",
  "汝南",
  "南阳",
  "南陽",
  "荥阳",
  "滎陽",
  "谯郡",
  "譙郡",
  "谯国",
  "譙國",
  "沛国",
  "沛國",
  "彭城",
  "下邳",
  "东海",
  "東海",
  "鲁郡",
  "魯郡",
  "泰山",
  "济南",
  "濟南",
  "济阴",
  "濟陰",
  "平原",
  "北海",
  "乐安",
  "樂安",
  "东平",
  "東平",
  "山阳",
  "山陽",
  "魏郡",
  "太原",
  "清河",
  "博陵",
  "范阳",
  "范陽",
  "赵郡",
  "趙郡",
  "广平",
  "廣平",
  "高阳",
  "高陽",
  "河间",
  "河間",
  "中山",
  "常山",
  "上党",
  "上黨",
  "西河",
  "雁门",
  "雁門",
  "代郡",
  "渔阳",
  "漁陽",
  "上谷",
  "辽东",
  "遼西", "辽西", "渤海", "勃海", "鉅鹿", "巨鹿", "高平",
  "濟陽", "济阳", "琅耶", "呉郡", "東萊", "东莱", "東郡", "东郡",
  "遼東",
  "昌黎",
  "乐浪",
  "樂浪",
  "兰陵",
  "蘭陵",
  "东莞",
  "東莞",
  "吴郡",
  "吳郡",
  "会稽",
  "會稽",
  "吴兴",
  "吳興",
  "义兴",
  "義興",
  "丹阳",
  "丹陽",
  "庐江",
  "廬江",
  "豫章",
  "南郡",
  "江夏",
  "武陵",
  "长沙",
  "長沙",
  "零陵",
  "巴郡",
  "蜀郡",
  "广汉",
  "廣漢",
  "犍为",
  "犍為",
  "巴西",
  "梓潼"
])).sort((a, b) => b.length - a.length);


const POST_TANG_ADMIN_MARKERS = '省市府州郡国國路道厅廳军軍监監';

function stripCountySuffixRest(raw) {
  const countyIndex = Math.max(raw.lastIndexOf('县'), raw.lastIndexOf('縣'));
  if (countyIndex < 0) return '';
  const beforeCounty = raw.slice(0, countyIndex);
  let markerIndex = -1;
  for (let i = beforeCounty.length - 1; i >= 0; i -= 1) {
    if (POST_TANG_ADMIN_MARKERS.includes(beforeCounty[i])) {
      markerIndex = i;
      break;
    }
  }
  let start = markerIndex >= 0 ? markerIndex + 1 : 0;
  if (start === 0) {
    for (let prefix of HOMETOWN_PREFIXES) {
      if (beforeCounty.startsWith(prefix) && beforeCounty.length > prefix.length) {
        start = prefix.length;
        break;
      }
    }
  }
  const county = raw.slice(start, countyIndex + 1).replace(/^(省|市|行省|布政使司)/, '');
  return /^[\u4e00-\u9fff]{1,6}(县|縣)$/.test(county) ? county : '';
}

function getHistoricalCommanderyFromAnywhere(raw, options = {}) {
  const allowLongRest = !!options.allowLongRest;
  let best = '';
  let bestIndex = Infinity;
  for (let prefix of PRE_TANG_HOMETOWN_PREFIXES) {
    const index = raw.indexOf(prefix);
    if (index < 0) continue;
    const rest = raw.slice(index + prefix.length);
    if (hasModernHometownMarker(rest)) continue;
    const valid = !rest
      || /^(郡|国|國)/.test(rest)
      || /^[\u4e00-\u9fff]{1,4}(县|縣)?$/.test(rest)
      || allowLongRest;
    if (!valid) continue;
    if (index < bestIndex || (index === bestIndex && prefix.length > best.length)) {
      best = prefix;
      bestIndex = index;
    }
  }
  return best;
}

function stripLeadingModernJurisdiction(raw) {
  for (let prefix of HOMETOWN_PREFIXES) {
    if (!raw.startsWith(prefix)) continue;
    const rest = raw.slice(prefix.length).replace(/^(?:(?:等[處处])?(?:承宣)?布政(?:使)?司|(?:等[處处])?行中[書书]省|省|市|行省|自治区|自治區|特别行政区|特別行政區)/, '');
    return rest || prefix;
  }
  return raw;
}

function parseFirstYear(value) {
  const match = String(value || '').match(/-?\d{1,4}/);
  if (!match) return null;
  const year = parseInt(match[0], 10);
  return Number.isFinite(year) ? year : null;
}

function collectPersonYears(person) {
  if (!person) return [];
  const years = [];
  [
    person.bYear,
    person.bDate,
    person.dYear,
    person.dDate
  ].forEach(value => {
    const year = parseFirstYear(value);
    if (year !== null) years.push(year);
  });
  (Array.isArray(person.events) ? person.events : []).forEach(event => {
    if (!event) return;
    [
      event.year
    ].forEach(value => {
      const year = parseFirstYear(value);
      if (year !== null) years.push(year);
    });
  });
  return years;
}

function prefersHistoricalCommandery(...people) {
  const years = [];
  people.forEach(person => {
    years.push(...collectPersonYears(person));
  });
  if (!years.length) return false;
  return Math.min(...years) < 907;
}

function prefersSongJurisdiction(...people) {
  const years = [];
  people.forEach(person => {
    years.push(...collectPersonYears(person));
  });
  if (!years.length) return false;
  return Math.min(...years) <= SONG_JURISDICTION_END_YEAR
    && Math.max(...years) >= SONG_JURISDICTION_START_YEAR;
}

function hasModernHometownMarker(rest) {
  return /^(省|市|行省|布政使司|自治区|自治區|特别行政区|特別行政區)/.test(rest)
    || /[省市区區]$/.test(rest);
}

function getHistoricalCommanderyPrefix(raw, options = {}) {
  const allowLongRest = !!options.allowLongRest;
  for (let prefix of PRE_TANG_HOMETOWN_PREFIXES) {
    if (!raw.startsWith(prefix)) continue;
    const rest = raw.slice(prefix.length);
    if (!rest || /^(郡|国|國)/.test(rest)) return prefix;
    if (hasModernHometownMarker(rest)) continue;
    if (allowLongRest) return prefix;
    if (/^[\u4e00-\u9fff]{1,4}(县|縣)?$/.test(rest)) return prefix;
  }
  return '';
}

function getSongJurisdictionRest(raw) {
  const cleanRest = (rest) => String(rest || '').replace(/^(府|军|軍)/, '');
  const isUsefulRest = (rest) => /^[\u4e00-\u9fff]{1,6}(县|縣)?$/.test(rest);
  if (raw.length > 2 && raw[1] === '州') {
    const rest = cleanRest(raw.slice(2));
    if (isUsefulRest(rest)) return rest;
  }

  for (let prefix of ['应天府', '應天府', '应天', '應天']) {
    if (!raw.startsWith(prefix)) continue;
    const rest = cleanRest(raw.slice(prefix.length));
    if (isUsefulRest(rest)) return rest;
  }

  const militaryMatch = raw.match(/^[\u4e00-\u9fff]{2,4}[军軍]([\u4e00-\u9fff]{1,6}(县|縣)?)$/);
  return militaryMatch && isUsefulRest(militaryMatch[1]) ? militaryMatch[1] : '';
}

function getFormalName(p) {
  if (!p) return '';
  const s = String(p.surname || '').trim();
  const f = String(p.firstname || '').trim();
  if (s && f) return `${s}${f}`;
  if (s) return `${s}氏`;
  if (f) return f;
  return '';
}

function getDisplayName(p) {
  return getFormalName(p);
}

// Existing Mongol prefix convention; Manchu samples use ordinary data fields.
const ORIGIN_PREFIX_CLAN_NAMES = new Set([
  '孛儿只斤', '孛兒只斤', '博尔济吉特', '博爾濟吉特',
  '弘吉剌', '弘吉刺', '翁吉剌', '汪古', '绰罗斯', '綽羅斯'
]);
function getPrefixClanName(person) {
  const surname = String(person && person.surname || '').trim();
  return ORIGIN_PREFIX_CLAN_NAMES.has(surname) || /^borjigin$/i.test(surname) ? surname : '';
}
function getPersonOriginLabel(person) {
  return String(person && person.hometownDisplay || '').trim() || getPrefixClanName(person) || firstHometown(person && person.hometown);
}

function formatHometown(hometown, options = {}) {
  const raw = firstHometown(hometown);
  if (!raw) return '';
  const recorded = getRecordedHometownDisplay(raw, options.person);
  if (recorded) return recorded;

  const shortCounty = (value, inferCounty = false) => {
    const text = String(value || '');
    if (/^[省市府州郡县縣]$/.test(text)) return '';
    const bare = text.replace(/[县縣]$/, '');
    if (bare.length !== 1) return bare;
    if (/[县縣]$/.test(text)) return text;
    return inferCounty ? bare + (/[縣廣寧陽陰鄭東]/.test(raw) ? '縣' : '县') : bare;
  };
  // 河南府 is a prefecture, not 河南 province followed by a place called 府.
  // A recorded county beneath any 府 takes precedence over the broad label.
  const prefecture = raw.match(/^(.+)府(.*)$/);
  if (prefecture) {
    if (prefecture[2]) return shortCounty(prefecture[2], true);
    return shortCounty(stripLeadingModernJurisdiction(prefecture[1]));
  }
  if (raw === '府') return '';

  const contextPeople = [
    options.person,
    options.contextPerson,
    ...(Array.isArray(options.contextPeople) ? options.contextPeople : [])
  ].filter(Boolean);
  const hasTemporalContext = contextPeople.some(person => collectPersonYears(person).length > 0);
  const useHistoricalCommandery = !!options.useHistoricalCommandery
    || prefersHistoricalCommandery(...contextPeople);
  const useSongJurisdiction = !!options.useSongJurisdiction
    || prefersSongJurisdiction(...contextPeople);

  if (useHistoricalCommandery) {
    const commandery = getHistoricalCommanderyFromAnywhere(raw, { allowLongRest: true });
    if (commandery) return commandery;
  }

  const commanderyPrefix = !hasTemporalContext ? getHistoricalCommanderyPrefix(raw) : '';
  if (commanderyPrefix) return commanderyPrefix;

  const songJurisdictionRest = useSongJurisdiction ? getSongJurisdictionRest(raw) : '';
  if (songJurisdictionRest) return shortCounty(songJurisdictionRest, true);

  const county = stripCountySuffixRest(raw);
  if (county) return shortCounty(county);

  const shortened = stripLeadingModernJurisdiction(raw);
  return shortCounty(shortened, shortened !== raw);
}

// The complete origin stays in hometown; an optional literal label overrides
// automatic period-based formatting everywhere the tree name is displayed.
function getHometownDisplay(person, options = {}) {
  return String(person && person.hometownDisplay || '').trim()
    || getPrefixClanName(person)
    || formatHometown(person && person.hometown, { ...options, person });
}

function normalizeRankText(rank) {
  let text = String(rank || '').trim();
  if ((text.startsWith('(') && text.endsWith(')')) || (text.startsWith('\uff08') && text.endsWith('\uff09'))) {
    text = text.slice(1, -1).trim();
  }
  return text;
}

// Single annual chronology used by both the degree abbreviations and ruler.
// https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&la=0&page=6&powerMode=0
const MING_QING_REIGNS = [
  [1368,'洪武'],[1399,'建文'],[1403,'永樂'],[1425,'洪熙'],[1426,'宣德'],[1436,'正統'],
  [1450,'景泰'],[1457,'天順'],[1465,'成化'],[1488,'弘治'],[1506,'正德'],[1522,'嘉靖'],
  [1567,'隆慶'],[1573,'萬曆'],[1620,'泰昌'],[1621,'天啟'],[1628,'崇禎'],[1644,'順治'],
  [1662,'康熙'],[1723,'雍正'],[1736,'乾隆'],[1796,'嘉慶'],[1821,'道光'],[1851,'咸豐'],
  [1862,'同治'],[1875,'光緒'],[1909,'宣統']
];

// Longer periods in the earlier part of the chart, following the bundled
// cn-era chronology. Explicit exclusive ends leave omitted short reigns blank.
const EARLY_REIGNS = [
  [806,821,'元和'],[827,836,'大和'],[836,841,'開成'],[841,847,'會昌'],[847,860,'大中'],
  [860,874,'咸通'],[874,880,'乾符'],[915,921,'貞明'],[936,944,'天福'],[954,960,'顯德'],
  [963,968,'乾德'],[968,976,'開寶'],[976,984,'太平興國'],[990,995,'淳化'],[998,1004,'咸平'],
  [1008,1017,'大中祥符'],[1017,1022,'天禧'],[1023,1032,'天聖'],[1041,1049,'慶曆'],
  [1049,1054,'皇祐'],[1056,1064,'嘉祐'],[1068,1078,'熙寧'],[1078,1086,'元豐'],[1086,1094,'元祐'],
  [1102,1107,'崇寧'],[1111,1118,'政和'],[1119,1126,'宣和'],[1131,1163,'紹興'],
  [1165,1174,'乾道'],[1174,1190,'淳熙'],[1190,1195,'紹熙'],[1195,1201,'慶元'],
  [1208,1225,'嘉定'],[1228,1234,'紹定'],[1241,1253,'淳祐'],[1253,1259,'寶祐'],
  [1260,1265,'景定'],[1265,1275,'咸淳'],[1279,1295,'至元'],[1297,1308,'大德'],
  [1314,1321,'延祐'],[1324,1328,'泰定'],[1335,1341,'至元'],[1341,1368,'至正']
];

function buildReignBands(layout, offset = 0) {
  const {timelineStartYear: first, timelineYearWidth: step, maxR} = layout;
  if (!Number.isFinite(first) || !(step > 0) || !(maxR > 0)) return [];
  const palette = [
    ['#fcf8ef','#e7d9be','#80622f'], ['#f6f9f7','#d0e0da','#416961'],
    ['#f4f1f7','#ded6e6','#715b81'], ['#f1f7f6','#c9dfdb','#386b61'],
    ['#e6dbbf','#d5be8e','#725522'],
    ['#f6e6d5','#d9bb98','#875022'], ['#f2e3e8','#dbb7c6','#854458']
  ];
  const bands = [];
  const x = year => 40 + offset + (year-first)*step;
  function band(from,to,label,tone,position = x) {
    const left = Math.max(0,position(from)), right = Math.min(maxR,position(to));
    if (right <= left || (from < 1368 && right-left < 24)) return;
    const [fill,edge,ink] = palette[tone];
    // Keep short reigns at their true scale. Only their lettering can
    // extend beyond the edges. Give 天啟 room next to the half-year strip.
    const center = (left+right)/2 + (label === '天啟' ? 6 : 0);
    bands.push({label,x:left,w:right-left,center,fill,edge,ink});
  }
  EARLY_REIGNS.forEach(([from,to,label],i)=>band(from,to,label,i%2 ? 1 : 2));
  // Split the 1620 cell for display only. Keep integer exam years unchanged.
  const boundary = i => MING_QING_REIGNS[i]?.[0] === 1620 ? 1620.5 : MING_QING_REIGNS[i]?.[0] || 1912;
  MING_QING_REIGNS.forEach(([start,label],i)=>{
    const from = boundary(i), to = boundary(i+1);
    band(from,to,label,to-from <= 1 ? 4 : (start < 1644 ? 0 : 2) + i%2);
  });
  // In the original diagram modern events run tick to tick. A zero duration
  // marks a single year with a line centered on its tick at every zoom.
  const tick = year => x(year) + step/2;
  band(1937,1945,'抗戰',5,tick);
  const center = tick(1949);
  if (center >= 0 && center < maxR) {
    const ink = '#705169';
    bands.push({label:'1949',x:center,w:0,center,fill:ink,edge:ink,ink});
  }
  band(1966,1976,'文革',6,tick);
  return bands;
}

function degreeLabel(events) {
  const exams = (events || []).filter(e => e && (!e.status || e.status === 'accepted'));
  const exam = exams.find(e => /^(進士|进士)$/.test(e.name)) || exams.find(e => /^(舉人|举人)$/.test(e.name));
  if (!exam) return '';
  const year = Number(exam.year);
  if (!Number.isInteger(year) || !year || year >= 1912) return exam.name;
  for (let i = MING_QING_REIGNS.length - 1; i >= 0; i--) {
    const [start, name] = MING_QING_REIGNS[i];
    if (year >= start) return name[0] + (year - start + 1) + exam.name;
  }
  return year + exam.name;
}

function getPersonAddendum(p) {
  if (!p) return '';
  const note = String(p.addendum || '').trim();
  // A manually qualified degree takes precedence over event formatting.
  if (/[進进]士|[舉举]人/.test(note)) return note;
  return [note, degreeLabel(p.events)].filter(Boolean).join(' ');
}

function isHanCharacter(char) {
  const codePoint = String(char || '').codePointAt(0);
  if (!Number.isFinite(codePoint)) return false;
  return (
    (codePoint >= 0x3400 && codePoint <= 0x4dbf)
    || (codePoint >= 0x4e00 && codePoint <= 0x9fff)
    || (codePoint >= 0xf900 && codePoint <= 0xfaff)
    || (codePoint >= 0x20000 && codePoint <= 0x2fa1f)
    || (codePoint >= 0x30000 && codePoint <= 0x323af)
  );
}

function truncateTreeAddendum(value, limit = 8) {
  const text = String(value || '').trim();
  const chars = Array.from(text);
  let width = 0;
  let end = chars.length;
  for (let index = 0; index < chars.length; index += 1) {
    const nextWidth = width + (isHanCharacter(chars[index]) ? 1 : 0.5);
    if (nextWidth > limit) {
      end = index;
      break;
    }
    width = nextWidth;
  }
  if (end === chars.length) return text;
  return chars.slice(0, end).join('');
}

function getTreeDisplayName(p, showHometown, visibleFatherHometown, options = {}) {
  return getTreeDisplayParts(p, showHometown, visibleFatherHometown, options).fullName;
}

function getTreeDisplayParts(p, showHometown, visibleFatherHometown, options = {}) {
  const rawName = getFormalName(p);
  const prefixClan = getPrefixClanName(p);
  const rank = normalizeRankText(p && p.rank);
  const rawAddendum = getPersonAddendum(p);
  const degree = degreeLabel(p && p.events);
  // Keep the complete degree after a long courtesy name or sobriquet.
  const addendum = degree && rawAddendum.endsWith(degree)
    ? [truncateTreeAddendum(rawAddendum.slice(0, -degree.length)), degree].filter(Boolean).join(' ')
    : truncateTreeAddendum(rawAddendum);
  const title = normalizeDynastyTitle(typeof options.displayTitle === 'string'
    ? options.displayTitle : p && p.title);
  const nameText = prefixClan ? String(p.firstname || '').trim() || '氏' : rawName;
  const hometownOptions = {
    person: p,
    contextPerson: options.contextPerson,
    contextPeople: options.contextPeople
  };
  const hometown = showHometown ? getHometownDisplay(p, hometownOptions) : '';
  const fatherHometown = showHometown ? String(options.visibleFatherHometownDisplay || '').trim() || (ORIGIN_PREFIX_CLAN_NAMES.has(visibleFatherHometown)
    || /^borjigin$/i.test(visibleFatherHometown || '')
    ? visibleFatherHometown : formatHometown(visibleFatherHometown, hometownOptions)) : '';
  const allowHometownWithoutName = options.showHometownWithoutName === true;
  const hometownPrefix = (nameText || allowHometownWithoutName) && hometown && hometown !== fatherHometown ? `〔${hometown}〕` : '';
  const nameSeparator = '';
  const titleText = title ? `${title}${hometownPrefix || !nameText ? '' : ' '}` : '';
  const name = `${titleText}${hometownPrefix}${nameSeparator}${nameText}`;
  const rankText = rank ? ` (${rank})` : '';
  const extraText = addendum ? ` ${addendum}` : '';
  const fullName = `${name}${rankText}${extraText}`;
  return {
    name,
    nameText,
    rawNameText: rawName,
    hideNameText: false,
    title,
    hometownPrefix,
    nameSeparator,
    rank,
    addendum,
    rawAddendum,
    fullName
  };
}

function extractProgenitorId(id) {
  if (!id || typeof id !== 'string') return '';
  if (id.length > 12) {
    const prefix = id.slice(0, 12);
    const suffix = id.slice(12);
    if (prefix.endsWith('-') && isValidDescendantSuffix(suffix)) return prefix;
  }
  return id;
}

function getFatherId(id) {
  const rootId = extractProgenitorId(id);
  if (!rootId || id === rootId || !id.startsWith(rootId)) return '';
  const suffix = id.slice(rootId.length);
  if (!isValidDescendantSuffix(suffix)) return '';
  return rootId + suffix.slice(0, -1);
}

function parseYearValue(value) {
  const year = parseInt(String(value || '').trim(), 10);
  return Number.isFinite(year) ? year : null;
}

function parseBirthYear(person) {
  const bYear = parseYearValue(person && person.bYear);
  if (bYear !== null) return bYear;
  const match = String(person && person.bDate || '').match(/-?\d{3,4}/);
  if (!match) return null;
  const year = parseInt(match[0], 10);
  return Number.isFinite(year) ? year : null;
}

function parseYearRangeText(text) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const match = raw.match(/^(-?\d{1,4})(?:\s*(?:-|~|\u2013|\u2014|\u81f3|\u5230)\s*(-?\d{1,4}))?$/);
  if (!match) return null;
  const start = parseInt(match[1], 10);
  const end = match[2] ? parseInt(match[2], 10) : start;
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return {
    startYear: Math.min(start, end),
    endYear: Math.max(start, end)
  };
}

function parseYearRangeListText(text) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const parts = raw.split(/[,\uFF0C\u3001;\uFF1B]+/).map(part => part.trim()).filter(Boolean);
  if (!parts.length) return null;
  const ranges = [];
  for (let i = 0; i < parts.length; i++) {
    const range = parseYearRangeText(parts[i]);
    if (!range) return null;
    ranges.push(range);
  }
  return ranges;
}

function parseEventYearRanges(event) {
  if (!event || typeof event !== 'object') return null;
  const inlineRanges = parseYearRangeListText(event.year || '');
  return inlineRanges && inlineRanges.length ? inlineRanges : null;
}

function getEventTitle(event) {
  const explicitTitle = String(event && event.title || '').trim();
  if (explicitTitle) return explicitTitle;
  const label = String(event && (event.name || event.label) || '').trim();
  return EventColors.getFixedEventTone(label) !== null ? label : '';
}

function getPreEventBlankRange(person, firstStart, lifeRange = {}) {
  if (!Number.isFinite(firstStart)) return null;
  const birth = parseBirthYear(person) ?? lifeRange.startYear;
  const death = parseYearValue(person && person.dYear) ?? lifeRange.endYear ?? Infinity;
  const end = Math.min(death, firstStart - 1);
  return Number.isFinite(birth) && birth <= end ? { start: birth, end } : null;
}

function getCbrTitleRanges(person) {
  if (!person?.cbrPersonId || !Array.isArray(person.events)) return [];
  return person.events.flatMap(event => {
    if (!event?.cbrHoldingId) return [];
    const title = getEventTitle(event);
    if (!title) return [];
    return (parseEventYearRanges(event) || []).map(range => ({ ...range, title }));
  });
}

function getCbrTitleAtYear(ranges, year, fallback) {
  let active;
  for (const range of ranges) {
    if (range.startYear <= year && year <= range.endYear && (!active || range.startYear >= active.startYear)) {
      active = range;
    }
  }
  return active?.title || fallback;
}

// Titles persist until the next titled range begins; the final range expires at its end.
// Later entries break equal-start ties; visibility does not affect titles.
function getTitleAtYear(person, year, lifeRange) {
  const fallback = String(person && person.title || '').trim();
  if (year === null || year === undefined || year === '' || !Number.isFinite(Number(year))) return fallback;
  const cbrRanges = getCbrTitleRanges(person);
  if (cbrRanges.length) return getCbrTitleAtYear(cbrRanges, Number(year), fallback);
  let title = fallback, latestStart = -Infinity;
  let finalStart = -Infinity, finalEnd = -Infinity, firstStart = Infinity;
  (Array.isArray(person && person.events) ? person.events : []).forEach(event => {
    if (!event) return;
    const candidate = getEventTitle(event);
    if (!candidate) return;
    (parseEventYearRanges(event) || []).forEach(range => {
      firstStart = Math.min(firstStart, range.startYear);
      if (range.startYear >= finalStart) {
        finalStart = range.startYear;
        finalEnd = range.endYear;
      }
      if (Number(year) >= range.startYear && range.startYear >= latestStart) {
        title = candidate;
        latestStart = range.startYear;
      }
    });
  });
  const blank = getPreEventBlankRange(person, firstStart, lifeRange);
  if (blank && Number(year) >= blank.start && Number(year) <= blank.end) return '';
  return Number(year) > finalEnd ? fallback : title;
}

// Compile once per rendered layout; scrubbing can then visit only crossed years.
function getTitleTransitions(person, lifeRange) {
  const fallback = String(person && person.title || '').trim();
  const cbrRanges = getCbrTitleRanges(person);
  if (cbrRanges.length) {
    const years = new Set(cbrRanges.flatMap(range => [range.startYear, offsetHistoricalYear(range.endYear, 1)]));
    const transitions = [];
    let previousTitle = fallback;
    for (const year of [...years].sort((a, b) => a - b)) {
      const title = getCbrTitleAtYear(cbrRanges, year, fallback);
      if (title === previousTitle) continue;
      transitions.push({ year, title });
      previousTitle = title;
    }
    return { fallback, transitions };
  }
  const starts = new Map();
  let finalStart = -Infinity, finalEnd = -Infinity;
  (Array.isArray(person && person.events) ? person.events : []).forEach(event => {
    const title = getEventTitle(event);
    if (!title) return;
    (parseEventYearRanges(event) || []).forEach(range => {
      starts.set(range.startYear, title);
      if (range.startYear >= finalStart) {
        finalStart = range.startYear;
        finalEnd = range.endYear;
      }
    });
  });
  const firstStart = starts.size ? Math.min(...starts.keys()) : Infinity;
  const blank = getPreEventBlankRange(person, firstStart, lifeRange);
  if (blank) {
    starts.set(blank.start, '');
    if (blank.end + 1 < firstStart) starts.set(blank.end + 1, fallback);
  }
  const transitions = [];
  let previousTitle = fallback;
  Array.from(starts.entries()).sort((a, b) => a[0] - b[0]).forEach(([year, title]) => {
    if (year <= finalEnd && title !== previousTitle) {
      transitions.push({ year, title });
      previousTitle = title;
    }
  });
  if (previousTitle !== fallback && Number.isFinite(finalEnd)) {
    transitions.push({ year: finalEnd + 1, title: fallback });
  }
  return { fallback, transitions };
}

function parsePersonalEventYearRange(event) {
  const ranges = parseEventYearRanges(event);
  return ranges && ranges.length ? ranges[0] : null;
}

function normalizeLivingValue(value) {
  return value === true || value === 'true' || value === '1' || value === 'living';
}

function hasExplicitLivingValue(person) {
  const value = person && person.isLiving;
  return value !== undefined && value !== null && value !== '';
}

function hasDeathDetails(person) {
  const p = person || {};
  return !!(
    String(p.dYear || '').trim()
    || String(p.dDate || '').trim()
    || String(p.dPlace || '').trim()
    || String(p.age || '').trim()
  );
}

function isLivingPerson(person) {
  if (hasExplicitLivingValue(person)) {
    return normalizeLivingValue(person && person.isLiving);
  }
  const birthYear = parseYearValue(person && person.bYear);
  return !hasDeathDetails(person)
    && birthYear !== null
    && birthYear >= 1930
    && birthYear <= CURRENT_YEAR;
}

function getVisiblePersonalEvents(person) {
  return (Array.isArray(person && person.events) ? person.events : [])
    .reduce((list, event, index) => {
      if (!event || typeof event !== 'object') return list;
      if (event.hidden === true || event.hidden === 'true' || event.checked === false) return list;
      const name = String(event.name || event.title || event.label || '').trim();
      const ranges = parseEventYearRanges(event);
      if (!name || !ranges || !ranges.length) return list;
      const baseId = event.id || `personal-event-${index}`;
      ranges.forEach((years, rangeIndex) => {
        list.push({
          id: ranges.length > 1 ? `${baseId}-${rangeIndex}` : baseId,
          name,
          ...(event.defaultTransparent === true ? { defaultTransparent: true } : {}),
          title: getEventTitle(event),
          year: years.startYear,
          startYear: years.startYear,
          endYear: years.endYear
        });
      });
      return list;
    }, [])
    .sort((a, b) => (
      a.startYear - b.startYear
      || a.endYear - b.endYear
      || String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN')
    ));
}

function getBYear(db, id) {
  const year = db.people[id] && db.people[id]._estBYear;
  // Layout-only fallback for unanchored components; never feeds back into estimation.
  return Number.isFinite(year) ? year : 1900;
}

function isPosthumousEvent(event) {
  return !!event && (!!event.posthumous || !!event.isPosthumous
    || /^(追|改谥|改諡)$|追封|追赠|追贈|追尊|追谥|追諡|谥|諡|盖棺|蓋棺|posthum/i.test(String(event.name || event.label || '')));
}

const spousePositionOffset = index => Math.min(10, Math.max(0, index) * 2);
const storedSpouses = (person, people) => [...new Set((Array.isArray(person.spouses) ? person.spouses : [])
  .filter(id => people[id] && people[id] !== person))];

function runEstimation(db) {
  if (!db || !db.people) return;
  const people = db.people;
  const entries = Object.entries(people).sort(([a], [b]) => a.localeCompare(b));
  const MIN_PARENT_AGE = 13;
  const siblingGroups = [];
  const parentOf = {};
  const recordedYears = new Map();
  const estimates = new Map();
  const spousesByPerson = new Map(entries.map(([id]) => [id, new Set()]));
  const spouseLists = new Map(entries.map(([id, person]) => [id, storedSpouses(person, people)]));
  spouseLists.forEach((spouses, id) => {
    spouses.forEach(sid => {
      spousesByPerson.get(id).add(sid);
      spousesByPerson.get(sid).add(id);
    });
  });
  // Work in elapsed years internally; historical dates skip year zero.
  const toAstronomical = year => year < 0 ? year + 1 : year;
  const toHistorical = year => year <= 0 ? year - 1 : year;

  entries.forEach(([id, person]) => {
    const realYear = parseBirthYear(person);
    person._estBYear = realYear;
    if (realYear !== null) {
      recordedYears.set(id, toAstronomical(realYear));
      estimates.set(id, toAstronomical(realYear));
    }
  });

  const listedParents = new Map();
  entries.forEach(([id, person]) => {
    (Array.isArray(person.children) ? person.children : []).forEach(cid => {
      if (!people[cid] || cid === id) return;
      if (!listedParents.has(cid)) listedParents.set(cid, []);
      listedParents.get(cid).push(id);
    });
  });
  // A person's natal order determines birth estimates. Adoption can have a
  // different display order, so use it only when no biological parent is known.
  entries.forEach(([id, person]) => {
    const parents = listedParents.get(id) || [];
    const adoptiveIds = new Set([
      ...(Array.isArray(person.adoptiveFatherIds) ? person.adoptiveFatherIds : []),
      person.adoptiveFatherId
    ]);
    const encodedFather = getFatherId(id);
    const parentId = [
      person.bioFatherId,
      ...parents.filter(pid => people[pid].gender === 'male' && !adoptiveIds.has(pid)),
      encodedFather && !adoptiveIds.has(encodedFather) ? encodedFather : '',
      person.motherId,
      ...parents.filter(pid => people[pid].gender === 'female'),
      ...parents
    ].find(pid => pid && pid !== id && people[pid]);
    if (parentId) parentOf[id] = { id: parentId };
  });
  const relatedChildren = new Map();
  Object.entries(parentOf).forEach(([cid, relation]) => {
    if (!relatedChildren.has(relation.id)) relatedChildren.set(relation.id, []);
    relatedChildren.get(relation.id).push(cid);
  });
  entries.forEach(([id, person]) => {
    const listed = Array.isArray(person.children) ? person.children : [];
    const related = relatedChildren.get(id) || [];
    const kids = Array.from(new Set([...listed, ...related]))
      .filter(cid => parentOf[cid] && parentOf[cid].id === id);
    const groups = groupSiblingEntries(kids.map(id => ({ id })), people, person.childOrder)
      .map(group => group.map(entry => entry.id));
    groups.forEach((siblings, groupIndex) => {
      if (!siblings.length) return;
      siblingGroups.push(siblings);
      siblings.forEach((cid, index) => {
        parentOf[cid].index = index;
        if (groupIndex > 0) parentOf[cid].parallelTo = groups[0][0];
      });
    });
  });

  const fatherChildGap = childId => FIRST_CHILD_GENERATION_GAP + parentOf[childId].index * SIBLING_GAP;

  // Evidence is independent of visibility. A posthumous grant is not an age
  // clue, even when the person's death is unknown; same-year events can be
  // lifetime events and are retained unless explicitly labelled posthumous.
  const birthCeilings = new Map();
  entries.forEach(([id, person]) => {
    const death = parseYearValue(person.dYear);
    const lifetimeEvents = (Array.isArray(person.events) ? person.events : [])
      .filter(event => event && !isPosthumousEvent(event));
    const eventStarts = events => events.flatMap(event => parseEventYearRanges(event) || [])
      .map(range => range.startYear)
      .filter(year => Number.isFinite(year) && year !== 0 && (death === null || year <= death));
    const starts = eventStarts(lifetimeEvents);
    // Every lifetime event is only an upper bound on birth, never evidence
    // of an assumed age at appointment, examination, accession or marriage.
    const ceilings = starts.map(toAstronomical);
    if (death !== null) {
      const age = parseAge(person.age);
      const marriageMinimum = spousesByPerson.get(id).size && (!age || age.estimated)
        ? MIN_MARRIED_LIFESPAN : 0;
      ceilings.push(toAstronomical(death) - marriageMinimum);
    }
    if (recordedYears.has(id)) birthCeilings.set(id, recordedYears.get(id));
    else if (ceilings.length) birthCeilings.set(id, Math.min(...ceilings));
  });
  // A biological child supplies an upper bound on a missing parent's birth.
  // Thirteen years is only a conservative layout bound, not a recorded age.
  const biologicalParents = id => {
    const person = people[id];
    const adoptive = new Set([person.adoptiveFatherId, ...(person.adoptiveFatherIds || [])]);
    return [...new Set([person.bioFatherId || (parentOf[id] && parentOf[id].id), person.motherId])]
      .filter(pid => pid && pid !== id && people[pid] && !adoptive.has(pid));
  };
  for (let pass = 0; pass < entries.length; pass++) {
    let changed = false;
    entries.forEach(([id]) => biologicalParents(id).forEach(pid => {
      const childCeiling = birthCeilings.get(id);
      if (childCeiling === undefined || recordedYears.has(pid)) return;
      const ceiling = childCeiling - MIN_PARENT_AGE;
      if (!birthCeilings.has(pid) || ceiling < birthCeilings.get(pid)) {
        birthCeilings.set(pid, ceiling); changed = true;
      }
    }));
    if (!changed) break;
  }

  const hasEstimate = id => estimates.has(id);
  const getEstimate = id => hasEstimate(id) ? estimates.get(id) : null;
  const addProposal = (bucket, id, year) => {
    if (!people[id] || hasEstimate(id) || !Number.isFinite(year)) return;
    if (!bucket.has(id)) bucket.set(id, []);
    bucket.get(id).push(year);
  };

  // Constrain each batch BEFORE accepting it, so spouses or descendants never
  // inherit an estimate which will later be moved past a sibling. Existing
  // anchors stay fixed. Two-year spacing is a preference, not a requirement:
  // reduce it to fit tight dated bounds (including siblings born the same year).
  const constrainSiblingProposals = proposals => {
    siblingGroups.forEach(kids => {
      const anchors = kids.map((id, index) => ({ id, index, year: getEstimate(id) }))
        .filter(item => item.year !== null);
      const bounds = [{ index: -1, year: null }, ...anchors, { index: kids.length, year: null }];
      for (let i = 0; i < bounds.length - 1; i++) {
        const left = bounds[i], right = bounds[i + 1];
        const step = left.year !== null && right.year !== null
          ? Math.min(SIBLING_GAP, Math.max(0, (right.year - left.year) / (right.index - left.index)))
          : SIBLING_GAP;
        let lower = left.year === null ? -Infinity : left.year - left.index * step;
        let upper = right.year === null ? Infinity : right.year - right.index * step;
        // Contradictory recorded dates cannot satisfy the assigned order.
        // Keep both records; place missing dates inside their chronological span.
        if (lower > upper) [lower, upper] = [upper, lower];
        const blocks = [];
        for (let index = left.index + 1; index < right.index; index++) {
          const id = kids[index];
          if (!proposals.has(id)) continue;
          const value = Math.max(lower, Math.min(upper, proposals.get(id) - index * step));
          blocks.push({ sum: value, items: [{ id, index }] });
          // Pool adjacent out-of-order proposals instead of favoring whichever
          // child happened to be visited first.
          while (blocks.length > 1) {
            const a = blocks[blocks.length - 2], b = blocks[blocks.length - 1];
            if (a.sum / a.items.length <= b.sum / b.items.length) break;
            a.sum += b.sum;
            a.items.push(...b.items);
            blocks.pop();
          }
        }
        blocks.forEach(block => block.items.forEach(({ id, index }) => {
          proposals.set(id, block.sum / block.items.length + index * step);
        }));
      }
    });
  };

  const applyProposals = bucket => {
    const proposals = new Map();
    bucket.forEach((items, id) => {
      if (!hasEstimate(id) && items.length) proposals.set(id, items.reduce((sum, item) => sum + item, 0) / items.length);
    });
    constrainSiblingProposals(proposals);
    proposals.forEach((year, id) => {
      // Known life/event bounds outrank heuristic sibling spacing and spouse
      // matching. Recorded births never enter this proposal path.
      let ceiling = birthCeilings.get(id) ?? Infinity;
      let floor = -Infinity;
      biologicalParents(id).forEach(pid => {
        const death = parseYearValue(people[pid].dYear);
        if (death !== null) ceiling = Math.min(ceiling, toAstronomical(death) + (people[pid].gender === 'male' ? 1 : 0));
        if (recordedYears.has(pid)) floor = Math.max(floor, recordedYears.get(pid) + MIN_PARENT_AGE);
      });
      const rounded = Math.round(Math.min(ceiling, Math.max(floor <= ceiling ? floor : -Infinity, year)));
      estimates.set(id, rounded);
      people[id]._estBYear = toHistorical(rounded);
    });
    return proposals.size > 0;
  };

  const applySiblingPass = () => {
    const siblingProposals = new Map();
    siblingGroups.forEach(kids => {
      const anchors = kids
        .map((id, index) => ({ id, index, year: getEstimate(id) }))
        .filter(item => item.year !== null);
      if (!anchors.length) return;

      for (let i = 0; i < anchors.length - 1; i++) {
        const left = anchors[i];
        const right = anchors[i + 1];
        const span = right.index - left.index;
        if (span <= 1) continue;
        for (let index = left.index + 1; index < right.index; index++) {
          addProposal(
            siblingProposals,
            kids[index],
            left.year + (right.year - left.year) * (index - left.index) / span
          );
        }
      }

      const firstAnchor = anchors[0];
      const lastAnchor = anchors[anchors.length - 1];
      for (let index = 0; index < firstAnchor.index; index++) {
        addProposal(siblingProposals, kids[index], firstAnchor.year - (firstAnchor.index - index) * SIBLING_GAP);
      }
      for (let index = lastAnchor.index + 1; index < kids.length; index++) {
        addProposal(siblingProposals, kids[index], lastAnchor.year + (index - lastAnchor.index) * SIBLING_GAP);
      }
    });
    return applyProposals(siblingProposals);
  };

  // A small layout preference follows the stored list, independently of
  // titles or CBDB wife numbers. Reverse the offset when deriving the owner's
  // birth from a later spouse. Cap the total at ten years for long lists;
  // ambiguous multiple-marriage networks stay peers.
  const spouseOffset = (id, sid) => {
    const own = spouseLists.get(id);
    const other = spouseLists.get(sid);
    if (other.length > 1 && own.length <= 1) return spousePositionOffset(other.indexOf(id));
    if (own.length > 1 && other.length <= 1) return -spousePositionOffset(own.indexOf(sid));
    return 0;
  };
  // Estimate directly from the partner, never from another spouse in
  // the list. The first spouse shares the partner's year (offset zero).
  const applySpousePass = recordedOnly => {
    const spouseProposals = new Map();
    spousesByPerson.forEach((spouses, id) => {
      spouses.forEach(sid => {
        const year = getEstimate(sid);
        if (year !== null && (!recordedOnly || recordedYears.has(sid))) {
          addProposal(spouseProposals, id, year + spouseOffset(id, sid));
        }
      });
    });
    return applyProposals(spouseProposals);
  };

  const getFatherRelation = childId => parentOf[childId] || null;

  const applyGenerationPass = interpolateOnly => {
    const interpolationProposals = new Map();
    const extrapolationProposals = new Map();

    entries.map(([id]) => id).filter(hasEstimate).forEach(descendantId => {
      const descendantYear = getEstimate(descendantId);
      const path = [];
      const seen = new Set([descendantId]);
      let currentId = descendantId;
      let foundAssignedAncestor = false;

      while (true) {
        const relation = getFatherRelation(currentId);
        if (!relation || !people[relation.id] || seen.has(relation.id)) break;
        path.push({ fatherId: relation.id, childId: currentId });
        const ancestorYear = getEstimate(relation.id);
        if (ancestorYear !== null) {
          foundAssignedAncestor = true;
          if (path.length > 1) {
            const edgeCount = path.length;
            path.slice().reverse().forEach((edge, index) => {
              addProposal(
                interpolationProposals,
                edge.childId,
                ancestorYear + (descendantYear - ancestorYear) * (index + 1) / edgeCount
              );
            });
          }
          break;
        }
        seen.add(relation.id);
        currentId = relation.id;
      }

      if (!foundAssignedAncestor) {
        let childYear = descendantYear;
        path.forEach(edge => {
          const year = childYear - fatherChildGap(edge.childId);
          addProposal(extrapolationProposals, edge.fatherId, year);
          childYear = year;
        });
      }
    });

    Object.entries(parentOf).forEach(([childId, relation]) => {
      const firstYear = getEstimate(relation.parallelTo);
      const fatherYear = getEstimate(relation.id);
      if (firstYear !== null) {
        addProposal(extrapolationProposals, childId, firstYear + relation.index * SIBLING_GAP);
      } else if (fatherYear !== null) {
        addProposal(extrapolationProposals, childId, fatherYear + fatherChildGap(childId));
      }
    });

    return applyProposals(interpolateOnly ? interpolationProposals : extrapolationProposals);
  };

  // The default lifespan inferred from a death yields to family evidence.
  const constrainProvisionalAge = (id, year) => {
    const relation = parentOf[id];
    const parentYear = relation && getEstimate(relation.id);
    // This also covers an adoptive parent used as a last-resort generation
    // anchor when the biological parents are unknown. Recorded births remain
    // immutable; a default lifespan is not stronger evidence.
    if (parentYear != null) {
      const generationYear = parentYear + fatherChildGap(id);
      return year < parentYear + MIN_PARENT_AGE ? generationYear : Math.min(year, generationYear);
    }
    return year;
  };
  const applyDeathPass = () => {
    const proposals = new Map();
    entries.forEach(([id, person]) => {
      const death = parseYearValue(person.dYear);
      if (death !== null) addProposal(proposals, id, constrainProvisionalAge(id, toAstronomical(death) - 60));
    });
    return applyProposals(proposals);
  };

  const applyAgePass = () => {
    const proposals = new Map();
    entries.forEach(([id, person]) => {
      const age = parseAge(person.age);
      const death = parseYearValue(person.dYear);
      if (age && death !== null) addProposal(proposals, id, toAstronomical(death) - age.years + 1);
    });
    // Explicit birth dates stay fixed; the usual sibling/parent constraints
    // still reconcile approximate ages. Nothing writes bYear or dYear.
    return applyProposals(proposals);
  };

  // Restart at the highest priority whenever new evidence becomes available:
  // 1. Recorded births are immutable.
  // 2. Supplied age plus recorded death anchors an estimated birth.
  //    Assigned sibling order still bounds proposals.
  // 3. Interpolate between dated ancestors and descendants.
  // 4. Use a spouse's recorded birth as an approximate peer age.
  // 5. Align with an already estimated spouse before assuming a generation gap.
  //    A large parent-child gap (including 60 years) is not itself a conflict.
  // 6. A known death supplies a weak provisional lifespan of 60 years.
  // 7. Fall back to 25 years per generation and 2 years per sibling.
  // Events constrain containment only; they never supply an assumed age.
  // Never average a whole marriage component over already assigned estimates.
  const passes = [
    applyAgePass,
    applySiblingPass,
    () => applyGenerationPass(true),
    () => applySpousePass(true),
    () => applySpousePass(false),
    applyDeathPass,
    () => applyGenerationPass(false)
  ];
  const maxPasses = Math.max(1, entries.length);
  for (let pass = 0; pass < maxPasses; pass++) {
    if (!passes.some(apply => apply())) break;
  }
  // A child's estimated birth may become available after its parent was
  // assigned (for example, both first inherited spouse/event estimates).
  // Propagate this age bound back through estimated biological ancestors.
  // Recorded births and adoption links never change in this pass.
  for (let pass = 0; pass < maxPasses; pass++) {
    let changed = false;
    entries.forEach(([id]) => {
      const childYear = getEstimate(id);
      if (childYear === null) return;
      biologicalParents(id).forEach(pid => {
        const parentYear = getEstimate(pid);
        if (parentYear === null || recordedYears.has(pid)) return;
        const latestBirth = childYear - MIN_PARENT_AGE;
        if (parentYear > latestBirth) {
          estimates.set(pid, latestBirth);
          people[pid]._estBYear = toHistorical(latestBirth);
          changed = true;
        }
      });
    });
    // Parent constraints can move an estimated sibling after its batch was
    // accepted. Reconcile natal order again; allow shared years rather than
    // turning display order into an invented age gap. Real births stay fixed.
    siblingGroups.forEach(kids => {
      for (let i = kids.length - 2; i >= 0; i--) {
        const older = kids[i], younger = kids[i + 1];
        const a = getEstimate(older), b = getEstimate(younger);
        if (a === null || b === null || a <= b) continue;
        if (!recordedYears.has(older)) {
          estimates.set(older, b);
          people[older]._estBYear = toHistorical(b);
          changed = true;
        }
      }
      for (let i = 1; i < kids.length; i++) {
        const older = kids[i - 1], younger = kids[i];
        const a = getEstimate(older), b = getEstimate(younger);
        if (a === null || b === null || a <= b || recordedYears.has(younger)) continue;
        estimates.set(younger, a);
        people[younger]._estBYear = toHistorical(a);
        changed = true;
      }
    });
    if (!changed) break;
  }
  // A partner's estimate can still move during sibling reconciliation or
  // final timeline bounds. Only follow it when there is no competing family
  // link. Keep an isolated couple's sole date/event anchor on the source side.
  const familyLinks = new Set(Object.keys(parentOf));
  entries.forEach(([id]) => {
    if (parentOf[id]) familyLinks.add(parentOf[id].id);
    biologicalParents(id).forEach(pid => familyLinks.add(pid));
  });
  const followsPartner = new Map();
  const independent = id => familyLinks.has(id) || spousesByPerson.get(id).size !== 1
    || recordedYears.has(id) || (parseAge(people[id].age) && parseYearValue(people[id].dYear) !== null);
  const hasClue = id => birthCeilings.has(id) || (Array.isArray(people[id].events) && people[id].events.some(isPosthumousEvent));
  spousesByPerson.forEach((spouses, id) => {
    if (independent(id)) return;
    const [partner] = spouses;
    if (!independent(partner) && (hasClue(id) || !hasClue(partner))) return;
    const offset = spouseOffset(id, partner);
    followsPartner.set(id, { partner, offset });
    const year = getEstimate(partner);
    if (year !== null) people[id]._estBYear = toHistorical(Math.min(year + offset, birthCeilings.get(id) ?? Infinity));
  });
  return { spousesByPerson, followsPartner };
}

function estimateTimelineEventLabelWidth(label) {
  const chars = Array.from(String(label || ''));
  const textW = chars.reduce((sum, ch) => (
    sum + (/^[\x00-\x7F]$/.test(ch) ? EVENT_LABEL_ASCII_W : EVENT_LABEL_CJK_W)
  ), 0);
  return Math.max(EVENT_LABEL_MIN_W, textW + EVENT_LABEL_PAD_X * 2);
}

function getTimelineEventLabelGap(labelW) {
  return labelW <= 60 ? EVENT_LABEL_SHORT_GAP : EVENT_LABEL_GAP;
}

function getTimelineEventLabelColor(event) {
  if (event && event.isCurrentYear) return EVENT_LABEL_CURRENT_COLOR;
  if (event && event.tone === 'imperial') return EVENT_LABEL_IMPERIAL_COLOR;
  if (event && event.tone === 'crown-prince') return EVENT_LABEL_CROWN_PRINCE_COLOR;
  if (event && event.tone === 'empress') return EVENT_LABEL_EMPRESS_COLOR;
  if (event && event.tone === 'noble-consort') return EVENT_LABEL_NOBLE_CONSORT_COLOR;
  const tone = Number(event && event.tone);
  const index = Number.isFinite(tone) ? Math.abs(tone) % EVENT_LABEL_COLORS.length : 0;
  return EVENT_LABEL_COLORS[index];
}

function fitTimelineEventLabelCenters(items) {
  if (!items.length) return [];
  const sorted = [...items].sort((a, b) => a.centerX - b.centerX || a.index - b.index);
  const cumulativeSeparation = [0];
  for (let i = 1; i < sorted.length; i++) {
    const previous = sorted[i - 1];
    const current = sorted[i];
    const gap = -EVENT_LABEL_PAD_X * 2 - EVENT_LABEL_CJK_W / 2;
    cumulativeSeparation[i] = cumulativeSeparation[i - 1] + previous.labelW / 2 + current.labelW / 2 + gap;
  }

  const blocks = [];
  sorted.forEach((item, index) => {
    const adjustedDesired = item.desiredCenter - cumulativeSeparation[index];
    blocks.push({
      start: index,
      end: index,
      weight: 1,
      value: adjustedDesired
    });
    while (blocks.length > 1) {
      const right = blocks[blocks.length - 1];
      const left = blocks[blocks.length - 2];
      if (left.value <= right.value) break;
      const weight = left.weight + right.weight;
      blocks.splice(blocks.length - 2, 2, {
        start: left.start,
        end: right.end,
        weight,
        value: (left.value * left.weight + right.value * right.weight) / weight
      });
    }
  });

  const fittedAdjusted = Array(sorted.length).fill(0);
  blocks.forEach(block => {
    for (let i = block.start; i <= block.end; i++) fittedAdjusted[i] = block.value;
  });

  return sorted.map((item, index) => ({
    ...item,
    fittedCenter: fittedAdjusted[index] + cumulativeSeparation[index]
  }));
}

function assignTimelineEventLabelPositions(events, startYear) {
  const labelItems = events.map((event, index) => {
    const rect = getTimelineRangeRect(event.startYear, event.endYear, startYear);
    const centerX = rect.x + rect.w / 2;
    const labelW = estimateTimelineEventLabelWidth(event.label);
    const labelGap = getTimelineEventLabelGap(labelW);
    const desiredCenter = event.isCurrentYear
      ? rect.x + rect.w + CURRENT_YEAR_LABEL_GAP + labelW / 2
      : centerX;
    return { event, index, lane: 0, rect, centerX, desiredCenter, labelW, labelGap };
  });

  // Small shifts are allowed, but the date/band center must remain inside
  // the label's text footprint. Rows resolve all remaining collisions.
  const placedEvents = [...events];
  fitTimelineEventLabelCenters(labelItems).forEach(item => {
    const maxShift = Math.min(40, Math.max(0, (item.labelW - EVENT_LABEL_PAD_X * 2) / 2));
    const shift = Math.max(-maxShift, Math.min(maxShift, item.fittedCenter - item.centerX));
    placedEvents[item.index] = { ...item.event, labelLane: 0,
      labelOffsetX: Math.trunc(shift), labelColor: getTimelineEventLabelColor(item.event) };
  });
  const laneEnds = [];
  const intervals = labelItems.map(item => {
    const event = placedEvents[item.index];
    const center = item.centerX + event.labelOffsetX;
    return { index: item.index, left: center - item.labelW / 2 + EVENT_LABEL_PAD_X,
      right: center + item.labelW / 2 - EVENT_LABEL_PAD_X };
  }).sort((a, b) => a.left - b.left || a.index - b.index);
  intervals.forEach(item => {
    let lane = laneEnds.findIndex(end => end <= item.left + EVENT_LABEL_CJK_W / 2);
    if (lane < 0) lane = laneEnds.length;
    laneEnds[lane] = item.right;
    placedEvents[item.index].labelLane = lane;
  });
  return placedEvents;
}

function prepareLayout(db) {
  return { db, ...runEstimation(db) };
}

// Only branch heads need a recorded starting generation. Keep unplaced
// fragments unnumbered when a register supplies its own starting points.
function registerGenerations(people, defaultRoot) {
  const parents = new Map(), numbers = new Map(), visiting = new Set();
  let anchored = false;
  for (const p of Object.values(people)) {
    if (p.generation) anchored = true;
    for (const id of p.children || []) {
      if (!parents.has(id)) parents.set(id, new Set());
      parents.get(id).add(p.id);
    }
  }
  function resolve(id) {
    if (numbers.has(id)) return numbers.get(id);
    const p = people[id];
    if (!p || visiting.has(id)) return null;
    visiting.add(id);
    let n = Number.isSafeInteger(p.generation) && p.generation > 0 ? p.generation : null;
    if (!anchored && id === defaultRoot) n = 1;
    else if (!n) {
      const upstream = new Set(parents.get(id));
      if (p.bioFatherId) upstream.add(p.bioFatherId);
      for (const father of p.adoptiveFatherIds || []) upstream.add(father);
      if (p.register && p.motherId && p.register === people[p.motherId]?.register) upstream.add(p.motherId);
      const known = new Set();
      for (const parent of upstream) {
        if (p.register && p.register !== people[parent]?.register) continue;
        const value = resolve(parent);
        if (value) known.add(value + 1);
      }
      // A reported descent can supply a display ordinal when the register
      // has no stronger answer. Leave conflicting reports unnumbered.
      const reported = new Set();
      for (const claim of p.ancestorClaims || []) {
        if (claim.status !== 'accepted' && claim.status !== 'reported') continue;
        if (!Number.isSafeInteger(claim.generationGap) || claim.generationGap < 2) continue;
        if (p.register !== people[claim.ancestorId]?.register) continue;
        const value = resolve(claim.ancestorId);
        if (value) (claim.status === 'accepted' ? known : reported).add(value + claim.generationGap);
      }
      const candidates = known.size ? known : reported;
      if (candidates.size === 1) n = [...candidates][0];
    }
    visiting.delete(id);
    numbers.set(id, n);
    return n;
  }
  Object.keys(people).forEach(resolve);
  return numbers;
}

function generationText(n) {
  const digits = '零一二三四五六七八九';
  if (!n) return '';
  if (n >= 10000) return String(n) + '世';
  const units = ['', '十', '百', '千'];
  let text = '', zero = false;
  for (let i = 3; i >= 0; i--) {
    const d = Math.floor(n / Math.pow(10, i)) % 10;
    if (!d) { zero = !!text; continue; }
    if (zero) text += digits[0];
    if (!(i === 1 && !text && d === 1)) text += digits[d];
    text += units[i];
    zero = false;
  }
  return text + '世';
}

// Count parent-child steps. Never interpret a register ordinal as a distance.
function descentTerm(gap, gender) {
  const term = ({2:'孫',3:'曾孫',4:'玄孫'})[gap] || generationText(gap) + '孫';
  return term + (gender === 'female' ? '女' : '');
}

function calculateLayout(db, config) {
  const { rootId, showTimeline, showSpouses, showMaternal, collapsedNodes } = config;
  const focusSpouseId = String(config.focusSpouseId || '').trim();
  const focusPersonId = String(config.focusPersonId || rootId || '').trim();
  const duplicateExpandedKeys = new Set(config.duplicateExpandedKeys || []);
  const hiddenRelationKeys = new Set(
    (Array.isArray(config.hiddenRelationKeys) ? config.hiddenRelationKeys : [])
      .map(key => String(key || '').trim())
      .filter(Boolean)
  );
  const hiddenProfileIds = new Set(Array.isArray(config.hiddenTreeIds) ? config.hiddenTreeIds : []);
  const isHiddenInTree = (id) => !!(id && id !== rootId && hiddenProfileIds.has(id));
  const isRelationHidden = (parentKey, relationId) => {
    if (!relationId) return false;
    const relationKey = `${parentKey || ''}>${relationId}`;
    return hiddenRelationKeys.has(relationKey);
  };
  const isSpouseHidden = (personId, parentKey, spouseId) => {
    const spouse = db.people[spouseId];
    return isHiddenInTree(spouseId) || isRelationHidden(parentKey, spouseId)
      || (spouse && !spouse.showConcubine && isConcubineOf(db.people[personId], spouse));
  };
  const timelineEvents = Array.isArray(config.timelineEvents) ? config.timelineEvents : [];
  const nodes = [], lines = [], rulerTicks = [], timelineEventBands = [];
  let maxR = 0, minY = 2026, maxD = 1, maxRow = 0;

  if (!db || !db.people || !rootId || !db.people[rootId]) {
    return { nodes: [], lines: [], rulerTicks: [], timelineEventBands: [], maxR: 750, maxH: 1000, timelineYearWidth: PX_PER_YEAR };
  }

  const { spousesByPerson, followsPartner } = config.preparedData?.db === db ? config.preparedData : prepareLayout(db);
  const resolveDynastyTitle = createDynastyTitleResolver(db.people);
  const numbers = registerGenerations(config.generationPeople || db.people, db.activeRootId || rootId);
  const getLayoutDisplayParts = (person, showHometown, fatherHometown, options = {}) => {
    const parts = getTreeDisplayParts(person, showHometown, fatherHometown, {
      ...options, displayTitle: resolveDynastyTitle(person, undefined, options.titleParentId || '')
    });
    if (!config.showGenerations || parts.title || !numbers.get(person.id)) return parts;
    const title = generationText(numbers.get(person.id));
    return { ...parts, title, isGeneration: true, name: title + ' ' + parts.name, fullName: title + ' ' + parts.fullName };
  };
  const personalEventColors = EventColors.createEventColorResolver(true);
  const rowH = showTimeline ? TIMELINE_ROW_H : STANDARD_ROW_H;
  const rowStep = showTimeline ? TIMELINE_ROW_STEP : STANDARD_ROW_STEP;
  const personalEventsByPerson = {};
  const personalEventNameStats = {};
  const hasWorkspaceIds = Object.values(db.people).some(person => person && person.workspaceId);
  const rootWorkspaceId = (db.people[rootId] && db.people[rootId].workspaceId) || extractProgenitorId(rootId) || rootId;
  const additionalRootIds = config.additionalRootIds !== undefined ? config.additionalRootIds
    : (!config.focusPersonId && rootId === db.activeRootId ? db.additionalRootIds : []);
  const layoutRootIds = [rootId, ...new Set(Array.isArray(additionalRootIds) ? additionalRootIds : [])]
    .filter((id, index) => index === 0 || (id !== rootId && db.people[id]
      && !isHiddenInTree(id) && db.people[id].workspaceId === rootWorkspaceId));
  const isCurrentWorkspacePerson = (id, person) => {
    const workspaceId = (person && person.workspaceId) || extractProgenitorId(id) || id;
    return !hasWorkspaceIds || !rootWorkspaceId || workspaceId === rootWorkspaceId;
  };
  const shouldShowCurrentYear = !!(showTimeline
    && Object.entries(db.people).some(([id, person]) => isCurrentWorkspacePerson(id, person) && isLivingPerson(person)));
  if (showTimeline) {
    Object.entries(db.people).forEach(([id, person]) => {
      if (!isCurrentWorkspacePerson(id, person)) return;
      const events = getVisiblePersonalEvents(person);
      if (!events.length) return;
      personalEventsByPerson[id] = events;
      events.forEach(event => {
        if (!personalEventNameStats[event.name]) {
          personalEventNameStats[event.name] = { name: event.name, startYear: Number.MAX_SAFE_INTEGER, endYear: Number.MAX_SAFE_INTEGER };
        }
        if (
          event.startYear < personalEventNameStats[event.name].startYear
          || (event.startYear === personalEventNameStats[event.name].startYear && event.endYear < personalEventNameStats[event.name].endYear)
        ) {
          personalEventNameStats[event.name].startYear = event.startYear;
          personalEventNameStats[event.name].endYear = event.endYear;
        }
      });
    });
  }
  const personalEventToneByName = {};
  const sortedPersonalEventStats = Object.values(personalEventNameStats)
    .sort((a, b) => (
      a.startYear - b.startYear
      || a.endYear - b.endYear
      || String(a.name).localeCompare(String(b.name), 'zh-Hans-CN')
    ));
  const pickPersonalEventTone = EventColors.makeEventTonePicker(
    sortedPersonalEventStats.map(item => item.name),
    EVENT_LABEL_COLORS.length
  );
  sortedPersonalEventStats
    .forEach(item => {
      personalEventToneByName[item.name] = pickPersonalEventTone(item.name);
    });
  const visibleTimelineEvents = showTimeline
    ? timelineEvents.filter(event => event && !event.hidden && event.checked !== false)
    : [];
  const parsedTimelineEvents = showTimeline
    ? visibleTimelineEvents.reduce((list, event, index) => {
      const ranges = parseEventYearRanges(event);
      const label = event.name || event.title || '';
      if (!ranges || !ranges.length || !label) return list;
      const baseId = event.id || `event-${index}`;
      const tone = EventColors.resolveEventTone({ ...event, name: label }, EVENT_LABEL_COLORS.length);
      ranges.forEach((years, rangeIndex) => {
        list.push({
          id: ranges.length > 1 ? `${baseId}-${rangeIndex}` : baseId,
          label,
          startYear: years.startYear,
          endYear: years.endYear,
          tone
        });
      });
      return list;
    }, [])
    : [];
  if (shouldShowCurrentYear) {
    parsedTimelineEvents.push({
      id: 'current-year',
      label: String(CURRENT_YEAR),
      startYear: CURRENT_YEAR,
      endYear: CURRENT_YEAR,
      tone: 'current',
      isCurrentYear: true
    });
    parsedTimelineEvents.sort((a, b) => (
      a.startYear - b.startYear
      || a.endYear - b.endYear
      || String(a.label || '').localeCompare(String(b.label || ''), 'zh-Hans-CN')
    ));
  }
  const getUndatedExactAge = p => {
    if (!p || isLivingPerson(p) || parseBirthYear(p) !== null || parseYearValue(p.dYear) !== null) return null;
    const age = parseAge(p.age);
    return age && !age.estimated ? age.years : null;
  };
  const firstPosthumousYears = new WeakMap();
  const getFirstPosthumousYear = (p) => {
    if (!p) return Infinity;
    if (firstPosthumousYears.has(p)) return firstPosthumousYears.get(p);
    let first = Infinity;
    (Array.isArray(p.events) ? p.events : []).forEach(event => {
      if (!event) return;
      if (!isPosthumousEvent(event)) return;
      // Hidden honours still bound the lifespan. They need not be drawn.
      (parseEventYearRanges(event) || []).forEach(range => {
        if (range.startYear !== 0) first = Math.min(first, range.startYear);
      });
    });
    firstPosthumousYears.set(p, first);
    return first;
  };
  const timelineBirthYears = new Map();
  const latestTimelineBirthYears = new Map();
  const earliestTimelineBirthYears = new Map();
  const recordedTimelineBirthIds = showTimeline
    ? new Set(Object.keys(db.people).filter(id => parseBirthYear(db.people[id]) !== null)) : null;
  const lifetimeEventBounds = new WeakMap();
  const inferredDeathEnds = new WeakMap();
  Object.entries(db.people).forEach(([id, p]) => {
    let year = getBYear(db, id);
    const bounds = { first: Infinity, last: -Infinity };
    (Array.isArray(p.events) ? p.events : []).forEach(event => {
      if (!event || isPosthumousEvent(event)) return;
      (parseEventYearRanges(event) || []).forEach(range => {
        if (range.startYear !== 0) bounds.first = Math.min(bounds.first, range.startYear);
        if (range.endYear !== 0) bounds.last = Math.max(bounds.last, range.endYear);
      });
    });
    // A source-based interval constrains geometry only. Never populate dYear
    // or derive an age from its upper limit. Leave competing readings open.
    const interval = p.deathBounds?.length === 1 && p.deathBounds[0];
    if (showTimeline && interval && !isLivingPerson(p) && parseYearValue(p.dYear) === null
        && (!parseAge(p.age) || parseAge(p.age).estimated)) {
      const lower = parseYearValue(interval.not_before);
      const upper = parseYearValue(interval.not_after);
      if (lower !== null && upper !== null && lower >= (parseBirthYear(p) ?? -Infinity)
          && Math.max(lower, bounds.last) < Math.min(upper, getFirstPosthumousYear(p), CURRENT_YEAR)) {
        bounds.first = Math.min(bounds.first, lower);
        bounds.last = Math.max(bounds.last, lower);
        inferredDeathEnds.set(p, Math.min(upper, getFirstPosthumousYear(p), CURRENT_YEAR));
      }
    }
    lifetimeEventBounds.set(p, bounds);
    if (showTimeline && !recordedTimelineBirthIds.has(id)) {
      // Retain the two-year visual lead-in, without assuming an event age.
      // Hidden lifetime events still constrain the span; posthumous ones do not.
      if (Number.isFinite(bounds.first)) {
        year = Math.min(year, offsetHistoricalYear(bounds.first, -2));
        latestTimelineBirthYears.set(id, bounds.first);
      }
      const posthumousYear = getFirstPosthumousYear(p);
      if (Number.isFinite(posthumousYear) && parseYearValue(p.dYear) === null) {
        const latest = offsetHistoricalYear(posthumousYear, -1);
        latestTimelineBirthYears.set(id, Math.min(latestTimelineBirthYears.get(id) ?? Infinity, latest));
        // With no family/life-date estimate, place the generic lifespan before
        // its upper bound instead of leaving the fallback birth after death.
        if (!Number.isFinite(p._estBYear)) {
          const age = parseAge(p.age);
          year = Math.min(year, offsetHistoricalYear(latest, age ? 1 - age.years : -80));
        }
      }
    }
    const exactAge = getUndatedExactAge(p);
    if (showTimeline && exactAge !== null) {
      // Move the undated lifespan rather than shorten a documented age.
      const posthumousYear = getFirstPosthumousYear(p);
      const latestEnd = Math.min(Number.isFinite(posthumousYear)
        ? offsetHistoricalYear(posthumousYear, -1) : Infinity, CURRENT_YEAR);
      const latestBirth = Math.min(bounds.first, offsetHistoricalYear(latestEnd, 1 - exactAge));
      latestTimelineBirthYears.set(id, latestBirth);
      year = Math.min(year, latestBirth);
      if (Number.isFinite(bounds.last)) {
        const earliestBirth = offsetHistoricalYear(bounds.last, 1 - exactAge);
        // Conflicting records cannot all fit in an exact age; do not rewrite
        // that age or move the endpoint beyond a posthumous honour.
        if (earliestBirth <= latestBirth) {
          earliestTimelineBirthYears.set(id, earliestBirth);
          year = Math.max(year, earliestBirth);
        }
      }
    }
    timelineBirthYears.set(id, year);
  });
  // Event-only families have no factual/age-based birth anchor. Carry their
  // bounded drawing position to undated relatives through the ordinary
  // generation spacing, instead of stranding those relatives at year 1900.
  if (showTimeline && Object.values(db.people).some(p => !Number.isFinite(p._estBYear))) {
    const anchored = new Set(Object.entries(db.people).filter(([id, p]) =>
      Number.isFinite(p._estBYear) || latestTimelineBirthYears.has(id)).map(([id]) => id));
    const parents = new Map();
    Object.entries(db.people).forEach(([pid, p]) => (p.children || []).forEach(cid => {
      if (!parents.has(cid) || p.gender === 'male') parents.set(cid, pid);
    }));
    Object.entries(db.people).forEach(([id, p]) => {
      const pid = [p.bioFatherId, getFatherId(id), parents.get(id), p.motherId].find(candidate => db.people[candidate]);
      if (db.people[pid]) parents.set(id, pid);
    });
    const groups = new Map();
    parents.forEach((pid, cid) => {
      if (!db.people[cid] || !db.people[pid]) return;
      if (!groups.has(pid)) groups.set(pid, []);
      groups.get(pid).push(cid);
    });
    const edges = [], parallelFamilies = [];
    groups.forEach((kids, pid) => {
      const p = db.people[pid];
      const ordered = [...new Set([...(p.children || []).filter(cid => kids.includes(cid)), ...kids])];
      const siblingGroups = groupSiblingEntries(ordered.map(id => ({ id })), db.people, p.childOrder)
        .map(group => group.map(entry => entry.id));
      if (siblingGroups.length > 1) parallelFamilies.push({ pid, siblingGroups });
      siblingGroups.forEach(siblings => siblings.forEach((id, index) => {
        edges.push({ pid, cid: id, gap: FIRST_CHILD_GENERATION_GAP + index * SIBLING_GAP });
      }));
    });
    for (let pass = 0; pass < Object.keys(db.people).length; pass++) {
      let changed = false;
      edges.forEach(({ pid, cid, gap }) => {
        if (anchored.has(pid) === anchored.has(cid)) return;
        const target = anchored.has(pid) ? cid : pid;
        const source = target === cid ? pid : cid;
        timelineBirthYears.set(target, offsetHistoricalYear(timelineBirthYears.get(source), target === cid ? gap : -gap));
        anchored.add(target);
        changed = true;
      });
      if (!changed) break;
    }
    parallelFamilies.forEach(({ pid, siblingGroups }) => {
      const first = siblingGroups[0][0];
      const start = anchored.has(first) ? timelineBirthYears.get(first)
        : offsetHistoricalYear(timelineBirthYears.get(pid), FIRST_CHILD_GENERATION_GAP);
      siblingGroups.forEach(siblings => siblings.forEach((id, index) => {
        if (!anchored.has(id)) timelineBirthYears.set(id, offsetHistoricalYear(start, index * SIBLING_GAP));
      }));
    });
    // Give undated households the same initial spacing before family bounds.
    Object.entries(db.people).forEach(([id, person]) => {
      const spouses = storedSpouses(person, db.people);
      if (spouses.length < 2) return;
      spouses.forEach((sid, index) => {
        if (!anchored.has(sid) && spousesByPerson.get(sid).size === 1) {
          timelineBirthYears.set(sid, offsetHistoricalYear(timelineBirthYears.get(id), spousePositionOffset(index)));
        }
      });
    });
  }
  const marriedLifespanEndLimits = new WeakMap();
  if (showTimeline) {
    Object.entries(db.people).forEach(([id, p]) => {
      const age = parseAge(p.age);
      if (!spousesByPerson.get(id).size || (age && !age.estimated)) return;
      const death = parseYearValue(p.dYear);
      const endLimit = isLivingPerson(p) ? CURRENT_YEAR
        : Math.min(death ?? offsetHistoricalYear(getFirstPosthumousYear(p), -1), CURRENT_YEAR);
      marriedLifespanEndLimits.set(p, endLimit);
      if (!recordedTimelineBirthIds.has(id)) {
        // Constrain the solver as well as the initial estimate, so sibling
        // order or spouse alignment cannot reinstate an implausibly late birth.
        const latestBirth = offsetHistoricalYear(endLimit, -MIN_MARRIED_LIFESPAN);
        latestTimelineBirthYears.set(id, Math.min(latestTimelineBirthYears.get(id) ?? Infinity, latestBirth));
      }
    });
    constrainTimelineBirthYears(db.people, timelineBirthYears, recordedTimelineBirthIds, getFatherId,
      latestTimelineBirthYears, earliestTimelineBirthYears);
    // Follow the actual node, including event-only and otherwise undated
    // families. A spouse's own lifespan and event bounds still take priority.
    followsPartner.forEach(({ partner, offset }, id) => {
      const earliest = earliestTimelineBirthYears.get(id) ?? -Infinity;
      const latest = latestTimelineBirthYears.get(id) ?? Infinity;
      const year = offsetHistoricalYear(timelineBirthYears.get(partner), offset);
      timelineBirthYears.set(id, Math.max(earliest, Math.min(latest, year)));
    });
  }
  const timelineBirthByPerson = new WeakMap();
  Object.entries(db.people).forEach(([id, p]) => {
    const year = timelineBirthYears.get(id);
    timelineBirthByPerson.set(p, year);
    if (isCurrentWorkspacePerson(id, p) && (p._estBYear || year !== 1900)) minY = Math.min(minY, year);
  });
  const getTimelineBirthYear = id => timelineBirthYears.get(id) ?? getBYear(db, id);
  let maxEventYear = shouldShowCurrentYear ? CURRENT_YEAR : -Infinity;
  parsedTimelineEvents.forEach(event => {
    minY = Math.min(minY, event.startYear);
    maxEventYear = Math.max(maxEventYear, event.endYear);
  });
  Object.values(personalEventsByPerson).forEach(events => {
    events.forEach(event => {
      minY = Math.min(minY, event.startYear);
      maxEventYear = Math.max(maxEventYear, event.endYear);
    });
  });
  const startYear = Math.floor((minY - TIMELINE_LEAD_YEARS) / 20) * 20;
  const timelineEventsWithLabelPositions = showTimeline
    ? assignTimelineEventLabelPositions(parsedTimelineEvents, startYear)
    : [];
  const hasTimelineEventStartingAt = (year, exceptId = '') => timelineEventsWithLabelPositions.some(event => (
    event
    && event.id !== exceptId
    && event.startYear === year
  ));
  const shouldHideTimelineEventRightEdge = (event) => !!(
    event
    && event.startYear !== event.endYear
    && hasTimelineEventStartingAt(event.endYear, event.id)
  );
  const getKnownAge = (p) => {
    const age = parseAge(p && p.age);
    return age ? age.years : null;
  };

  const hasAgeWithoutDeath = (p) => parseYearValue(p && p.dYear) === null && getKnownAge(p) !== null;

  // Timeline lifespan behavior:
  // - Explicitly living people extend to current year with no fade.
  // - A supplied age (including 约 estimates) bounds an undated death, without
  //   saving a death year or appending the generic 70–80-year faded tail.
  // - An exact age with neither life date keeps a solid, fixed-length lifespan.
  // - Posthumous honours cap other unknown deaths and fade their endpoints,
  //   including approximate ages. A marriage supplies a minimum inferred lifespan.
  // - Missing death year without living status still uses the inferred/faded tail.
  const getTimelineBoxEndYear = (p, rawBirthYear) => {
    if (isLivingPerson(p)) return CURRENT_YEAR;
    const deathYear = parseYearValue(p && p.dYear);
    if (deathYear !== null) return Math.min(deathYear, CURRENT_YEAR);
    if (inferredDeathEnds.has(p)) return inferredDeathEnds.get(p);
    const exactAge = getUndatedExactAge(p);
    if (exactAge !== null) return offsetHistoricalYear(timelineBirthByPerson.get(p), exactAge - 1);
    const knownAge = getKnownAge(p);
    const lifespanBirth = Number.isFinite(p && p._estBYear) ? rawBirthYear : timelineBirthByPerson.get(p);
    const estimatedEnd = knownAge !== null
      ? offsetHistoricalYear(lifespanBirth, knownAge - 1) : offsetHistoricalYear(lifespanBirth, 80);
    // Lifetime evidence can extend an unknown endpoint; a posthumous honour
    // remains an upper bound, never a recorded death date.
    const lastLifetimeEvent = (lifetimeEventBounds.get(p) || {}).last ?? -Infinity;
    const marriedEndLimit = marriedLifespanEndLimits.get(p);
    const minimumEnd = marriedEndLimit === undefined ? -Infinity
      : offsetHistoricalYear(timelineBirthByPerson.get(p), MIN_MARRIED_LIFESPAN);
    return Math.min(Math.max(estimatedEnd, lastLifetimeEvent, minimumEnd),
      marriedEndLimit ?? getFirstPosthumousYear(p), CURRENT_YEAR);
  };


  function endsAtCurrentYearDeath(p) {
    return !isLivingPerson(p) && parseYearValue(p && p.dYear) === CURRENT_YEAR;
  }

  const getFadeStartPercent = (p, bYear) => {
    if (!showTimeline || isLivingPerson(p) || parseYearValue(p && p.dYear) !== null) return null;
    if (getUndatedExactAge(p) !== null) return null;
    // Extending the left edge must not shift the existing estimated endpoint.
    const rawBirthYear = Number.isFinite(p && p._estBYear) ? p._estBYear : timelineBirthByPerson.get(p);
    if (inferredDeathEnds.has(p)) {
      const lastAlive = lifetimeEventBounds.get(p).last;
      return 100 * (lastAlive - bYear) / (inferredDeathEnds.get(p) - bYear);
    }
    if (Number.isFinite(getFirstPosthumousYear(p))) {
      const boxEnd = getTimelineBoxEndYear(p, rawBirthYear);
      if (boxEnd <= bYear) return null;
      // Keep the first half solid for very short inferred lifespans.
      const fadeStart = Math.max(bYear + (boxEnd - bYear) / 2, offsetHistoricalYear(boxEnd, -10));
      return ((fadeStart - bYear) / (boxEnd - bYear)) * 100;
    }
    if (hasAgeWithoutDeath(p)) return null;
    // No fade if person would be younger than 70
    if (rawBirthYear + 70 > CURRENT_YEAR) return null;
    const boxEnd = getTimelineBoxEndYear(p, rawBirthYear);
    const boxStart = bYear;
    if (boxEnd <= boxStart) return null;
    // Keep the existing age-70 fade boundary when adding a visual lead-in.
    const fadeStartYear = rawBirthYear + 70;
    // Calculate fade start as percentage of total box width
    return ((fadeStartYear - boxStart) / (boxEnd - boxStart)) * 100;
  };

  const getMask = (p, bYear) => {
    const fadeStartPercent = getFadeStartPercent(p, bYear);
    if (fadeStartPercent === null) return "";
    const gradient = `linear-gradient(to right, black ${fadeStartPercent}%, transparent 100%)`;
    // Apply gradient: fade from fadeStartYear to boxEnd
    return `-webkit-mask-image: ${gradient}; mask-image: ${gradient};`;
  };

  const getLifeText = (p) => formatLifeRange(p && p.bYear, p && p.dYear, {
    birthFallback: '?',
    deathFallback: ''
  });

  const getCompactNodeWidth = (parts) => {
    // Title, hometown, name and rank belong inside the standard box.
    const nameText = parts.hideNameText ? '' : (parts.nameText || parts.rawNameText || '');
    const titleGap = parts.title && nameText && !parts.hometownPrefix ? (parts.isGeneration ? 8 : 14) : 0;
    const label = `${parts.title || ''}${parts.hometownPrefix || ''}${parts.nameSeparator || ''}${nameText}`;
    const rankText = parts.rank ? ` (${parts.rank})` : '';
    // Match the renderer's opening-bracket inset. Keep only a narrow margin
    // after the final name or rank glyph, independent of notes and dates.
    const labelLeft = label.startsWith('〔') ? 56 : 64;
    const adjustment = parts.isGeneration ? estimateTimelineTextWidth(parts.title, 10, 5) : 0;
    return labelLeft + estimateTimelineTextWidth(label, 28, 14) - adjustment + titleGap
      + estimateTimelineTextWidth(rankText, 18, 9) + 8;
  };
  const estimateTimelineTextWidth = (text, cjkWidth, asciiWidth) => (
    Array.from(String(text || '')).reduce((sum, char) => (
      sum + (/[\x00-\x7F]/.test(char) ? asciiWidth : cjkWidth)
    ), 0)
  );
  const getTimelineAdoptionBadgeWidth = (text) => {
    if (!text) return 0;
    return 6 + Math.max(38, estimateTimelineTextWidth(text, 17, 9) + 16);
  };
  const getTimelineRelationshipBadgeWidth = (parts = {}) => {
    if (!parts.relationshipCaption) return 0;
    return 8
      + estimateTimelineTextWidth(parts.relationshipCaptionPrefix, 17, 9)
      + estimateTimelineTextWidth(parts.relationshipCaptionName, 17, 9)
      + estimateTimelineTextWidth(parts.relationshipCaptionSuffix, 17, 9);
  };
  const getTimelineLabelOccupancyWidth = (displayParts, person, adoptionSuffix = '') => {
    const parts = displayParts || {};
    const nameText = parts.hideNameText ? '' : (parts.nameText || getDisplayName(person));
    const titles = [parts.isGeneration ? '' : parts.title || '', ...(showTimeline ? (person.events || []).map(getEventTitle) : [])];
    const widestTitle = titles.reduce((widest, title) => estimateTimelineTextWidth(title, 28, 14) > estimateTimelineTextWidth(widest, 28, 14) ? title : widest, '');
    const titleText = widestTitle ? `${widestTitle}${parts.hometownPrefix || !nameText ? '' : ' '}` : '';
    const prefixWidth = parts.isGeneration ? estimateTimelineTextWidth(parts.title, 18, 9)
      + (parts.hometownPrefix || !nameText ? 0 : 8) : 0;
    const labelText = `${parts.hometownPrefix || ''}${parts.nameSeparator || ''}${nameText}`;
    const rankText = parts.rank ? ` (${parts.rank})` : '';
    const extraText = parts.addendum ? ` ${parts.addendum}` : '';
    const lifeText = getLifeText(person);
    return 54
      + Math.max(prefixWidth, estimateTimelineTextWidth(titleText, 28, 14))
      + estimateTimelineTextWidth(labelText, 28, 14)
      + estimateTimelineTextWidth(rankText, 18, 9)
      + getTimelineAdoptionBadgeWidth(adoptionSuffix)
      + getTimelineRelationshipBadgeWidth(parts)
      + estimateTimelineTextWidth(extraText, 18, 9)
      + (lifeText ? 14 + estimateTimelineTextWidth(lifeText, 20, 10) : 0)
      + 18;
  };
  const getTimelineOccupancyWidth = (id, person, displayParts, adoptionSuffix = '') => {
    if (!showTimeline) return STANDARD_NODE_MIN_W;
    // Reserve the full label, dates and as-of titles so text never crosses
    // another branch when changing the selected year.
    const parts = displayParts || getLayoutDisplayParts(person, true, '', { showManualHometown: true });
    return Math.max(getTimelineNodeWidth(id, person), getTimelineLabelOccupancyWidth(parts, person, adoptionSuffix));
  };

  const currentYearLineX = shouldShowCurrentYear ? getTimelineYearMarkLeftX(CURRENT_YEAR, startYear) : -1;
  const getTimelineYear = (id) => Math.min(getTimelineBirthYear(id), CURRENT_YEAR);
  const getTimelineX = (id) => (getTimelineYear(id) - startYear) * PX_PER_YEAR;
  const getChildTrunkX = (childIds, fallbackX, anchorChildIds = childIds) => {
    if (!showTimeline) return fallbackX;
    const anchorIds = (Array.isArray(anchorChildIds) && anchorChildIds.length ? anchorChildIds : childIds)
      .filter(childId => childId && db.people[childId]);
    if (!anchorIds.length) return fallbackX;
    const firstChildYear = Math.min(...anchorIds.map(c => getTimelineYear(c)));
    // Year/event marks are centered within each year cell, so center the 4.5-year lead too.
    return (firstChildYear - TIMELINE_CHILD_TRUNK_LEAD_YEARS - startYear) * PX_PER_YEAR + PX_PER_YEAR / 2;
  };
  const getChildBranchTargetX = (childX) => showTimeline
    ? childX + TIMELINE_YEAR_EDGE_INSET + NODE_BORDER_W / 2
    : childX + TRUNK_OFFSET;
  const getTimelineNodeWidth = (id, p) => {
    const birthYear = getTimelineYear(id);
    const rawBirthYear = getBYear(db, id);
    const boxEndYear = getTimelineBoxEndYear(p, rawBirthYear);
    const livingYearEdgeOverlap = isLivingPerson(p) ? TIMELINE_YEAR_EDGE_W : 0;
    const currentYearDeathOffset = !isLivingPerson(p) && parseYearValue(p && p.dYear) === CURRENT_YEAR ? -TIMELINE_YEAR_EDGE_W : 0;
    return Math.max(0, (boxEndYear - birthYear) * PX_PER_YEAR + livingYearEdgeOverlap + currentYearDeathOffset);
  };
  const timelineRowOccupancy = new Map();
  const TIMELINE_ROW_NODE_GAP = 36;
  const getTimelineNodeRange = (x, w) => ({
    left: x - TIMELINE_ROW_NODE_GAP,
    right: x + Math.max(w || 0, TIMELINE_YEAR_EDGE_W) + TIMELINE_ROW_NODE_GAP
  });
  const rangeOverlaps = (a, b) => a.left < b.right && b.left < a.right;
  const reserveTimelineRowRange = (rowIdx, x, w) => {
    if (!showTimeline) return;
    const range = getTimelineNodeRange(x, w);
    const row = Math.max(0, Math.round(rowIdx));
    const ranges = timelineRowOccupancy.get(row) || [];
    ranges.push(range);
    timelineRowOccupancy.set(row, ranges);
  };
  const findTimelineRowForRange = (minRow, x, w) => {
    if (!showTimeline) return minRow;
    const range = getTimelineNodeRange(x, w);
    let row = Math.max(0, Math.round(minRow));
    while ((timelineRowOccupancy.get(row) || []).some(occupied => rangeOverlaps(range, occupied))) {
      row += 1;
    }
    return row;
  };
  const getPersonalEventMarks = (id, nodeWidth, person) => {
    if (!showTimeline) return [];
    const deathYear = parseYearValue(person && person.dYear);
    const events = (personalEventsByPerson[id] || []).filter(event => {
      const colors = personalEventColors(event);
      return !(colors.fill === 'transparent' && colors.edge === 'transparent')
        && !(event.title && deathYear !== null && event.startYear > deathYear);
    }).map(event => ({ ...event, endYear: event.title && deathYear !== null
      ? Math.min(event.endYear, deathYear) : event.endYear }));
    const birthYear = getTimelineYear(id);
    const pointWidth = TIMELINE_YEAR_EDGE_W;
    const drawableStart = 0;
    const drawableEnd = Math.max(pointWidth, nodeWidth + TIMELINE_YEAR_EDGE_W);
    const markTop = NODE_BORDER_W;
    const markH = Math.max(1, rowH - NODE_BORDER_W * 2);
    const nodeHasRightEdge = !isLivingPerson(person) && getFadeStartPercent(person, birthYear) === null && nodeWidth > 0;
    const nodeRightEdgeLeft = nodeWidth;
    const startsByYear = events.reduce((bucket, event) => {
      if (event && Number.isFinite(event.startYear)) {
        bucket[String(event.startYear)] = (bucket[String(event.startYear)] || 0) + 1;
      }
      return bucket;
    }, {});
    const singleYears = new Set(events.filter(event => event.startYear === event.endYear).map(event => event.startYear));
    const yearX = year => (year - birthYear) * PX_PER_YEAR;
    const marks = events.map((event, index) => {
      const colors = personalEventColors(event);
      const endYear = event.endYear;
      const isSingleYear = event.startYear === event.endYear;
      const isRange = !isSingleYear;
      // Join only a shared boundary year. Consecutive but distinct calendar
      // years retain the gap between their stripes.
      let rawStartX = yearX(event.startYear), rawEndX = yearX(endYear) + pointWidth;
      if (isRange) {
        const precedingPoint = singleYears.has(event.startYear) ? event.startYear : null;
        if (precedingPoint !== null) rawStartX = yearX(precedingPoint) + pointWidth;
        const followingPoint = singleYears.has(endYear) ? endYear : null;
        if (followingPoint !== null) rawEndX = yearX(followingPoint);
        else if (startsByYear[String(endYear)]) rawEndX = yearX(endYear);
      }
      if (rawEndX <= drawableStart || rawStartX >= drawableEnd) return null;
      const x = Math.max(drawableStart, rawStartX);
      const endX = Math.min(drawableEnd, rawEndX);
      return {
        id: event.id || `${id}-personal-event-${index}`,
        name: event.name,
        fillColor: colors.fill,
        edgeColor: colors.edge,
        year: event.startYear,
        startYear: event.startYear,
        endYear,
        x,
        w: Math.max(0.5, endX - x),
        isRange,
        isSingleYear,
        // Only a single-year stripe may replace the lifespan end edge.
        // Duration fills stay beneath that edge on screen and in exports.
        overlaysEndEdge: isSingleYear && nodeHasRightEdge && endX > nodeRightEdgeLeft,
        hideLeftCap: false,
        splitLeftCap: false,
        isStacked: false,
        lane: 0,
        top: markTop,
        h: markH,
        splitRightCap: false,
        splitPoint: false,
        hideRightCap: isSingleYear || (isRange && event.startYear !== event.endYear && (
          !!startsByYear[String(event.endYear)]
          || (nodeHasRightEdge && endX >= nodeRightEdgeLeft)
        )),
        tone: personalEventToneByName[event.name] !== undefined ? personalEventToneByName[event.name] : 0
      };
    }).filter(Boolean);
    const underlays = [];
    [...marks]
      .sort((a, b) => a.x - b.x || (a.x + a.w) - (b.x + b.w))
      .forEach((mark, index) => {
        const left = mark.x;
        const right = mark.x + mark.w;
        const last = underlays[underlays.length - 1];
        if (last && left <= last.x + last.w) {
          last.w = Math.max(last.w, right - last.x);
        } else {
          underlays.push({
            id: `${id}-personal-event-underlay-${index}`,
            x: left,
            w: mark.w,
            top: markTop,
            h: markH,
            isUnderlay: true
          });
        }
      });
    return underlays.concat(marks);
  };

  const isBirthMotherOf = (motherId, childId) => {
    const child = db.people[childId];
    return !!(child && motherId && String(child.motherId || '') === String(motherId));
  };
  const getRecordedMotherId = (childId) => {
    const child = db.people[childId];
    return String(child && child.motherId || '').trim();
  };
  const getAdoptiveFatherIds = (child) => {
    const ids = [];
    const add = (value) => {
      const id = String(value || '').trim();
      if (id && db.people[id] && !ids.includes(id)) ids.push(id);
    };
    if (Array.isArray(child && child.adoptiveFatherIds)) child.adoptiveFatherIds.forEach(add);
    add(child && child.adoptiveFatherId);
    return ids;
  };

  const listedFatherByChildId = new Map();
  Object.entries(db.people).forEach(([personId, person]) => {
    if (!person || person.gender !== 'male' || !Array.isArray(person.children)) return;
    person.children.forEach(childId => {
      if (!listedFatherByChildId.has(childId)) listedFatherByChildId.set(childId, personId);
    });
  });
  const pushMapList = (map, key, value) => {
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(value);
  };
  const adoptiveChildrenByFatherId = new Map();
  const biologicalReferenceChildrenByFatherId = new Map();
  Object.entries(db.people).forEach(([childId, child]) => {
    const adoptiveFatherIds = getAdoptiveFatherIds(child);
    adoptiveFatherIds.forEach(adoptiveFatherId => {
      pushMapList(adoptiveChildrenByFatherId, adoptiveFatherId, childId);
    });
    if (!adoptiveFatherIds.length) return;

    const biologicalFatherId = String(child && child.bioFatherId || '').trim();
    if (!biologicalFatherId || !db.people[biologicalFatherId]) return;
    const listedFatherId = listedFatherByChildId.get(childId) || getFatherId(childId);
    if (listedFatherId === biologicalFatherId) return;
    pushMapList(biologicalReferenceChildrenByFatherId, biologicalFatherId, childId);
  });
  const isAdoptiveChildOf = (fatherId, childId) => {
    const child = db.people[childId];
    return !!(child && fatherId && getAdoptiveFatherIds(child).includes(String(fatherId)));
  };
  const isBiologicalReferenceChildOf = (fatherId, childId) => {
    const child = db.people[childId];
    return !!(child && fatherId && String(child.bioFatherId || '').trim() === String(fatherId));
  };
  const getBiologicalFatherIdForAdoption = (childId) => {
    const child = db.people[childId];
    if (!child) return '';
    return String(child.bioFatherId || '').trim()
      || listedFatherByChildId.get(childId)
      || getFatherId(childId);
  };
  const getAdoptionSuffixForParent = (childId, fatherId) => {
    const child = db.people[childId];
    if (!child || !fatherId) return '';
    const adoptiveFatherIds = getAdoptiveFatherIds(child);
    if (!adoptiveFatherIds.length) return '';
    const explicitBiologicalFatherId = String(child.bioFatherId || '').trim();
    const biologicalFatherId = explicitBiologicalFatherId
      || listedFatherByChildId.get(childId)
      || getFatherId(childId);
    if (adoptiveFatherIds.includes(fatherId) && explicitBiologicalFatherId !== fatherId) return '入嗣';
    if (!adoptiveFatherIds.includes(fatherId) && biologicalFatherId === fatherId) return '出嗣';
    return '';
  };
  const getVisibleFatherId = (id, directParentId) => {
    const parent = directParentId ? db.people[directParentId] : null;
    if (
      parent
      && parent.gender === 'male'
      && (
        (Array.isArray(parent.children) && parent.children.includes(id))
        || isAdoptiveChildOf(directParentId, id)
        || isBiologicalReferenceChildOf(directParentId, id)
      )
    ) {
      return directParentId;
    }
    const listedFatherId = listedFatherByChildId.get(id);
    if (listedFatherId && listedFatherId === directParentId) return listedFatherId;
    const encodedFatherId = getFatherId(id);
    return encodedFatherId && encodedFatherId === directParentId ? encodedFatherId : '';
  };
  const getRenderedFatherIdAbove = (id) => {
    const fatherId = listedFatherByChildId.get(id) || getFatherId(id);
    if (!fatherId || !db.people[fatherId]) return '';
    return nodes.some(node => node && node.id === fatherId && !node.isSpouse) ? fatherId : '';
  };

  const cousinMarriageAnchors = new Map();
  const cousinBirthBranchAnchors = new Map();
  const transportSourceParentAnchors = new Map();
  const cousinMarriageMergeLineKeys = new Set();
  const pendingCousinMarriageSpouseIds = new Set();
  const visiblePrimaryTreePersonIds = new Set();
  const visibleTransportSourceParentIds = new Set();
  const noteVisibleTransportSourceParent = (parentKey, personId) => {
    if (!personId || !db.people[personId]) return;
    if (isHiddenInTree(personId) || isRelationHidden(parentKey, personId)) return;
    visibleTransportSourceParentIds.add(personId);
  };
  const collectVisiblePrimaryTreePersonIds = (id) => {
    if (!id || !db.people[id] || visiblePrimaryTreePersonIds.has(id) || isHiddenInTree(id)) return;
    visiblePrimaryTreePersonIds.add(id);
    visibleTransportSourceParentIds.add(id);
    const person = db.people[id];
    if ((collapsedNodes || []).includes(id)) return;

    if (showSpouses && Array.isArray(person.spouses)) {
      person.spouses.forEach(sid => {
        if (!isSpouseHidden(id, id, sid)) noteVisibleTransportSourceParent(id, sid);
      });
    }

    if (person.gender === 'male') {
      (person.children || []).forEach(cid => {
        if (!db.people[cid] || isRelationHidden(id, cid)) return;
        collectVisiblePrimaryTreePersonIds(cid);
      });
      (biologicalReferenceChildrenByFatherId.get(id) || []).forEach(cid => {
        if (!db.people[cid] || isRelationHidden(id, cid)) return;
        collectVisiblePrimaryTreePersonIds(cid);
      });
    } else if (person.gender === 'female' && showMaternal) {
      (person.spouses || []).forEach(sid => {
        if (isRelationHidden(id, sid)) return;
        const spouse = db.people[sid];
        if (spouse && Array.isArray(spouse.children)) {
          spouse.children.forEach(cid => {
            if (!db.people[cid] || isRelationHidden(id, cid)) return;
            const child = db.people[cid];
            const motherId = String(child && child.motherId || '').trim();
            if (motherId && motherId !== String(id)) return;
            collectVisiblePrimaryTreePersonIds(cid);
          });
        }
      });
    }
  };
  collectVisiblePrimaryTreePersonIds(rootId);
  layoutRootIds.slice(1).forEach(collectVisiblePrimaryTreePersonIds);
  const isVisiblePrimaryTreeNode = (id) => visiblePrimaryTreePersonIds.has(id);
  const getTransportSourceParentId = (id) => (
    listedFatherByChildId.get(id)
    || getFatherId(id)
    || ''
  );
  const hasVisibleTransportSourceParent = (id) => {
    const sourceParentId = getTransportSourceParentId(id);
    return !!(sourceParentId && visibleTransportSourceParentIds.has(sourceParentId));
  };
  const isCousinMarriagePair = (id, spouseId) => {
    const person = db.people[id];
    const spouse = db.people[spouseId];
    if (!person || !spouse) return false;
    if (person.gender === 'male' && spouse.gender === 'female') {
      return isVisiblePrimaryTreeNode(id) && hasVisibleTransportSourceParent(spouseId);
    }
    if (person.gender === 'female' && spouse.gender === 'male') {
      return isVisiblePrimaryTreeNode(spouseId) && hasVisibleTransportSourceParent(id);
    }
    return false;
  };
  const shouldRenderCousinSpouseAsAuxiliary = (id, spouseId) => {
    const person = db.people[id];
    const spouse = db.people[spouseId];
    return !!(person && spouse && person.gender === 'male' && spouse.gender === 'female' && isCousinMarriagePair(id, spouseId));
  };
  const shouldSuppressCousinHusbandOnFemaleSide = (id, spouseId) => {
    const person = db.people[id];
    const spouse = db.people[spouseId];
    return !!(person && spouse && person.gender === 'female' && spouse.gender === 'male' && isCousinMarriagePair(id, spouseId));
  };
  const withRelationshipCaption = (parts, caption) => {
    const captionParts = caption && typeof caption === 'object'
      ? caption
      : { prefix: '', name: String(caption || '').trim(), suffix: '' };
    const relationshipCaptionPrefix = String(captionParts.prefix || '').trim();
    const relationshipCaptionName = String(captionParts.name || '').trim();
    const relationshipCaptionSuffix = String(captionParts.suffix || '').trim();
    const relationshipCaption = `${relationshipCaptionPrefix}${relationshipCaptionName}${relationshipCaptionSuffix}`;
    if (!relationshipCaptionName) {
      return {
        ...parts,
        relationshipCaption: '',
        relationshipCaptionPrefix: '',
        relationshipCaptionName: '',
        relationshipCaptionSuffix: ''
      };
    }
    const rankText = parts.rank ? ` (${parts.rank})` : '';
    const relationshipText = ` ${relationshipCaption}`;
    const addendumText = parts.addendum ? ` ${parts.addendum}` : '';
    return {
      ...parts,
      relationshipCaption,
      relationshipCaptionPrefix,
      relationshipCaptionName,
      relationshipCaptionSuffix,
      fullName: `${parts.name}${rankText}${relationshipText}${addendumText}`
    };
  };
  const getNatalFamilyHusbandCaption = (id, visibleFatherId, parentRenderKey = id) => {
    const woman = db.people[id];
    if (!woman || woman.gender !== 'female') return '';
    const husbandId = (woman.spouses || []).find(spouseId => {
      const husband = db.people[spouseId];
      const illustratesCousinMarriage = shouldSuppressCousinHusbandOnFemaleSide(id, spouseId);
      const renderedBesideWoman = !!(
        showSpouses
        && !illustratesCousinMarriage
        && !isSpouseHidden(id, parentRenderKey, spouseId)
      );
      return !!(
        husband
        && husband.gender === 'male'
        && !renderedBesideWoman
        && getFormalName(husband)
      );
    });
    if (!husbandId) return '';
    const husband = db.people[husbandId];
    return { prefix: '适', name: getFormalName(husband), suffix: '' };
  };
  const getAbsentFatherCaption = (id, visibleFatherId, spouse = false) => {
    const child = db.people[id];
    if (!child || !['female', 'male'].includes(child.gender)) return '';
    const fatherId = String(child.bioFatherId || '').trim()
      || listedFatherByChildId.get(id)
      || getFatherId(id);
    const father = db.people[fatherId];
    if (!fatherId || String(fatherId) === String(visibleFatherId || '')) return '';
    const projected = spouse && child.cbrPersonId;
    if (projected && (!child.cbrFatherLabel || fatherId !== child.bioFatherId)) return '';
    if (father && father.gender === 'female') return '';
    const fatherName = (father && father.gender === 'male' && getFormalName(father))
      || (projected && child.cbrFatherLabel);
    return fatherName ? { prefix: '', name: fatherName, suffix: child.gender === 'female' ? '之女' : '之子' } : '';
  };
  const hasVisibleBirthMotherOccurrence = (childId) => {
    const motherId = getRecordedMotherId(childId);
    const mother = db.people[motherId];
    if (!motherId || !mother || mother.gender !== 'female') return false;
    if (!showMaternal || isHiddenInTree(motherId) || (collapsedNodes || []).includes(motherId)) return false;
    if (!visiblePrimaryTreePersonIds.has(motherId) || isRelationHidden(motherId, childId)) return false;
    return (mother.spouses || []).some(spouseId => {
      if (shouldSuppressCousinHusbandOnFemaleSide(motherId, spouseId)) return false;
      if (isHiddenInTree(spouseId) || isRelationHidden(motherId, spouseId)) return false;
      const spouse = db.people[spouseId];
      return !!(spouse && Array.isArray(spouse.children) && spouse.children.includes(childId));
    });
  };
  const addCousinMarriageMergeLines = (spouseId) => {
    if (spouseId) pendingCousinMarriageSpouseIds.add(spouseId);
  };
  const flushCousinMarriageMergeLines = () => {
    // Cross-branch references belong to the timeline, not the generation tree.
    if (!showTimeline) return;
    pendingCousinMarriageSpouseIds.forEach(spouseId => {
      const anchor = cousinMarriageAnchors.get(spouseId);
      const sourceParentId = getTransportSourceParentId(spouseId);
      const sourceParentAnchor = sourceParentId ? transportSourceParentAnchors.get(sourceParentId) : null;
      const birthBranchAnchor = cousinBirthBranchAnchors.get(spouseId) || sourceParentAnchor;
      const mergeKey = `${spouseId}>${anchor && anchor.husbandId || ''}`;
      if (!anchor || !birthBranchAnchor || cousinMarriageMergeLineKeys.has(mergeKey)) return;
      const mergeX = Number.isFinite(Number(birthBranchAnchor.x)) ? Number(birthBranchAnchor.x) : anchor.x;
      const stemH = Math.abs(birthBranchAnchor.y - anchor.y);
      const branchW = Math.abs(anchor.x - mergeX);
      if (stemH <= 0 && branchW <= 0) return;
      cousinMarriageMergeLineKeys.add(mergeKey);
      if (stemH > 0) {
        lines.push({
          type: 'stem',
          lineage: 'affinal',
          isMarriageMerge: true,
          isDashed: true,
          x: mergeX,
          y: Math.min(anchor.y, birthBranchAnchor.y),
          h: stemH
        });
      }
      if (mergeX !== anchor.x) {
        lines.push({
          type: 'branch',
          lineage: 'affinal',
          isMarriageMerge: true,
          isDashed: true,
          x: Math.min(mergeX, anchor.x),
          y: anchor.y,
          w: branchW
        });
      }
      if (
        !cousinBirthBranchAnchors.has(spouseId)
        && sourceParentAnchor
        && Number.isFinite(Number(sourceParentAnchor.nodeCenterX))
        && sourceParentAnchor.nodeCenterX !== mergeX
      ) {
        lines.push({
          type: 'branch',
          lineage: 'affinal',
          isMarriageMerge: true,
          isDashed: true,
          x: Math.min(sourceParentAnchor.nodeCenterX, mergeX),
          y: birthBranchAnchor.y,
          w: Math.abs(sourceParentAnchor.nodeCenterX - mergeX)
        });
      }
    });
  };
  const addCousinMarriageMergeLinesForSourceParent = (parentId) => {
    const parent = db.people[parentId];
    if (!parent) return;
    const sourceChildren = new Set([
      ...(Array.isArray(parent.children) ? parent.children : []),
      ...(biologicalReferenceChildrenByFatherId.get(parentId) || [])
    ]);
    sourceChildren.forEach(childId => addCousinMarriageMergeLines(childId));
  };

  const sortKidEntries = (entries, childOrder = []) => sortSiblingEntries(entries, db.people, childOrder);

  const getKidConnectionStyle = (childId, fatherId) => {
    const suffix = getAdoptionSuffixForParent(childId, fatherId);
    if (suffix === '入嗣') return { viaAdoption: true, isDashed: false };
    // 出嗣 still records biological parentage. Only the separate link between
    // occurrences transports a person; the parent-child connector stays solid.
    if (suffix === '出嗣') return { lineage: 'patrilineal', isDashed: false };
    return {};
  };

  const getRenderableKidEntries = (id, lineage = 'patrilineal', parentRenderKey = id) => {
    const p = db.people[id];
    if (!p) return [];

    const entries = [];
    const seen = new Set();
    const addKid = (cid, childLineage, viaMaternal = false, extra = {}) => {
      if (!db.people[cid] || seen.has(cid)) return;
      seen.add(cid);
      entries.push({ id: cid, lineage: childLineage, viaMaternal, ...extra });
    };

    if (p.gender === 'male') {
      const childLineage = 'patrilineal';
      (p.children || []).forEach((cid, listedChildIndex) => {
        if (isHiddenInTree(cid) || isRelationHidden(parentRenderKey, cid)) return;
        const child = db.people[cid];
        const childAdoptiveFatherIds = getAdoptiveFatherIds(child);
        const explicitChildBiologicalFatherId = String(child && child.bioFatherId || '').trim();
        const isAdoptiveSide = !!(
          childAdoptiveFatherIds.includes(id)
          && explicitChildBiologicalFatherId !== id
        );
        const adoptionSuffix = getAdoptionSuffixForParent(cid, id);
        addKid(cid, isAdoptiveSide ? 'affinal' : childLineage, false, {
          listedChildIndex,
          adoptionSuffix,
          ...getKidConnectionStyle(cid, id)
        });
      });
      (biologicalReferenceChildrenByFatherId.get(id) || []).forEach(cid => {
        if (isHiddenInTree(cid) || isRelationHidden(parentRenderKey, cid)) return;
        addKid(cid, childLineage, false, { isBiologicalReference: true, adoptionSuffix: getAdoptionSuffixForParent(cid, id), ...getKidConnectionStyle(cid, id) });
      });
      (adoptiveChildrenByFatherId.get(id) || []).forEach(cid => {
        if (isHiddenInTree(cid) || isRelationHidden(parentRenderKey, cid)) return;
        addKid(cid, 'affinal', false, { viaAdoption: true, isDashed: false, adoptionSuffix: getAdoptionSuffixForParent(cid, id) });
      });
    } else if (p.gender === 'female' && showMaternal && p.spouses && p.spouses.length > 0) {
      p.spouses.forEach(sid => {
        if (id === focusPersonId && focusSpouseId && sid !== focusSpouseId) return;
        // In a cousin marriage the husband already owns the structural child
        // branch elsewhere; do not duplicate it on the wife's occurrence.
        if (shouldSuppressCousinHusbandOnFemaleSide(id, sid)) return;
        const spouse = db.people[sid];
        if (spouse && spouse.children && spouse.children.length > 0) {
          spouse.children.forEach(cid => {
            if (isHiddenInTree(cid) || isRelationHidden(parentRenderKey, cid)) return;
            const childLineage = isBirthMotherOf(id, cid) ? 'patrilineal' : 'affinal';
            addKid(cid, isAdoptiveChildOf(sid, cid) ? 'affinal' : childLineage, true, getKidConnectionStyle(cid, sid));
          });
        }
      });
    }

    return sortKidEntries(entries, p.childOrder);
  };

  const getMaternalSpouseKidGroups = (id, lineage = 'patrilineal', parentRenderKey = id) => {
    const p = db.people[id];
    if (!p || p.gender !== 'female' || !showMaternal || !p.spouses || p.spouses.length === 0) return [];

    // Husband rows are presentational. Household groups exist independently of
    // whether each husband row is visible, so hiding one husband cannot remove
    // or reorder the children belonging to that marriage.
    const seen = new Set();
    return p.spouses
      .filter(sid => id !== focusPersonId || !focusSpouseId || sid === focusSpouseId)
      .filter(sid => !shouldSuppressCousinHusbandOnFemaleSide(id, sid))
      .map(sid => {
        const spouse = db.people[sid];
        const kidEntries = [];
        if (spouse && Array.isArray(spouse.children)) {
          spouse.children.forEach(cid => {
            if (!db.people[cid] || seen.has(cid) || isHiddenInTree(cid) || isRelationHidden(parentRenderKey, cid)) return;
            seen.add(cid);
            kidEntries.push({
              id: cid,
              lineage: !isAdoptiveChildOf(sid, cid) && isBirthMotherOf(id, cid) ? 'patrilineal' : 'affinal',
              viaMaternal: true,
              ...getKidConnectionStyle(cid, sid)
            });
          });
        }
        return {
          spouseId: sid,
          showSpouseNode: !!(
            showSpouses
            && !isSpouseHidden(id, parentRenderKey, sid)
          ),
          kidEntries: sortKidEntries(kidEntries, p.childOrder || (spouse && spouse.childOrder) || [])
        };
      });
  };

  const getRenderableKids = (id, lineage = 'patrilineal', parentRenderKey = id) => getRenderableKidEntries(id, lineage, parentRenderKey).map(entry => entry.id);
  const getChildTrunkAnchorIdsForParent = (id, entries = []) => {
    const anchorIds = [];
    const seen = new Set();
    const add = (childId) => {
      if (!childId || !db.people[childId] || seen.has(childId)) return;
      seen.add(childId);
      anchorIds.push(childId);
    };
    const parent = db.people[id];
    if (parent && parent.gender === 'male') {
      (parent.children || []).forEach(add);
      (biologicalReferenceChildrenByFatherId.get(id) || []).forEach(add);
      (adoptiveChildrenByFatherId.get(id) || []).forEach(add);
    } else if (parent && parent.gender === 'female' && showMaternal) {
      (parent.spouses || []).forEach(spouseId => {
        const spouse = db.people[spouseId];
        if (!spouse || isHiddenInTree(spouseId)) return;
        (spouse.children || []).forEach(add);
      });
    }
    if (!anchorIds.length) {
      (entries || []).forEach(entry => add(entry && entry.id));
    }
    const childOrder = parent && Array.isArray(parent.childOrder) ? parent.childOrder : [];
    return sortKidEntries(anchorIds.map(childId => ({
      id: childId, viaAdoption: (adoptiveChildrenByFatherId.get(id) || []).includes(childId)
    })), childOrder).map(entry => entry.id);
  };
  const getChildTrunkAnchorIdsForSpouseGroup = (spouseId, entries = []) => {
    const anchorIds = [];
    const seen = new Set();
    const add = (childId) => {
      if (!childId || !db.people[childId] || seen.has(childId)) return;
      seen.add(childId);
      anchorIds.push(childId);
    };
    const spouse = db.people[spouseId];
    if (spouse) (spouse.children || []).forEach(add);
    if (!anchorIds.length) {
      (entries || []).forEach(entry => add(entry && entry.id));
    }
    return sortKidEntries(anchorIds.map(childId => ({ id: childId,
      viaAdoption: (adoptiveChildrenByFatherId.get(spouseId) || []).includes(childId)
    })), (spouse && spouse.childOrder) || []).map(entry => entry.id);
  };
  const getTransportSourceParentAnchor = (parentId, parentNode) => {
    if (!parentId || !parentNode) return null;
    const nodeCenterX = Number(parentNode.x || 0) + TRUNK_OFFSET;
    const entries = getRenderableKidEntries(
      parentId,
      parentNode.lineage || 'patrilineal',
      parentNode.renderKey || parentId
    ).filter(entry => entry && entry.id);
    const childIds = entries.map(entry => entry.id);
    return {
      nodeCenterX,
      x: getChildTrunkX(childIds, nodeCenterX, getChildTrunkAnchorIdsForParent(parentId, entries)),
      y: Number(parentNode.y || 0) + rowH / 2
    };
  };
  const isAdoptionKidEntry = (entry) => !!(entry && entry.viaAdoption);
  const getConnectorLineMeta = (entries = []) => {
    const hasAdoption = entries.some(isAdoptionKidEntry);
    const hasSolidPatrilineal = entries.some(entry => entry && entry.lineage === 'patrilineal' && !entry.isDashed && !isAdoptionKidEntry(entry));
    const connectorLineage = entries.every(entry => entry && entry.lineage === 'patrilineal') ? 'patrilineal' : 'affinal';
    return {
      connectorLineage,
      connectorDashed: entries.length > 0 && entries.every(entry => entry.isDashed),
      connectorAdoptionLine: hasAdoption,
      hasSolidPatrilineal,
      needsSolidPatrilinealOverlay: hasSolidPatrilineal && (connectorLineage !== 'patrilineal' || hasAdoption)
    };
  };
  const findMaxRight = (id, depth, visitedFmr) => {
    if (visitedFmr.has(id)) return;
    visitedFmr.add(id);
    const p = db.people[id]; if (!p) return;
    maxD = Math.max(maxD, depth + 1);
    const startX = showTimeline ? getTimelineX(id) : depth * INDENT_W;
    const father = db.people[listedFatherByChildId.get(id) || getFatherId(id)];
    const displayName = getLayoutDisplayParts(p, true, getPersonOriginLabel(father), { showManualHometown: true, visibleFatherHometownDisplay: father && father.hometownDisplay }).fullName;
    maxR = Math.max(maxR, startX + (displayName.length * 30) + 350);
    const isCollapsedForLayout = (collapsedNodes || []).includes(id);
    if (!isCollapsedForLayout) {
      const sIds = (showSpouses && p.spouses)
        ? p.spouses.filter(sid => !shouldSuppressCousinHusbandOnFemaleSide(id, sid) && !isSpouseHidden(id, id, sid))
        : [];
      if (sIds.length) {
        sIds.forEach(sid => {
          const s = db.people[sid]; if (s) {
            const spouseName = getLayoutDisplayParts(s, true, '', { showManualHometown: true }).fullName;
            maxR = Math.max(maxR, (showTimeline ? getTimelineX(sid) : startX) + (spouseName.length * 30) + 350);
          }
        });
      }
      const kids = getRenderableKids(id);
      kids.forEach(cid => findMaxRight(cid, depth + 1, visitedFmr));
    }
  };
  const firstGeneration = Math.min(...layoutRootIds.map(id => numbers.get(id) || Infinity));
  const rootDepth = id => !showTimeline && numbers.get(id) ? numbers.get(id) - firstGeneration : 0;
  layoutRootIds.forEach(id => findMaxRight(id, rootDepth(id), new Set()));

  const visitedTraverse = new Set();
  const expandedHouseholdPersonIds = new Set();
  const duplicateBranchCounts = {};
  const maternalExpansionOwnerByChildId = new Map();
  const getDuplicateInstanceKey = (parentKey, id) => `${parentKey || 'root'}>${id}`;
  const shouldRenderKidEntryAsDuplicate = (parentId, childId, childEntry = {}) => {
    if (childEntry.viaAdoption) return true;
    if (visitedTraverse.has(childId)) return true;
    if (childEntry.preferHouseholdPrimary) return false;
    if (!childEntry.viaMaternal) return false;
    const recordedMotherId = getRecordedMotherId(childId);
    if (recordedMotherId && hasVisibleBirthMotherOccurrence(childId)) {
      return recordedMotherId !== String(parentId || '');
    }
    const parentKey = String(parentId || '');
    if (!maternalExpansionOwnerByChildId.has(childId)) {
      maternalExpansionOwnerByChildId.set(childId, parentKey);
      return false;
    }
    return maternalExpansionOwnerByChildId.get(childId) !== parentKey;
  };
  const addDuplicateBranchNode = (id, depth, rowIdx, lineage = 'patrilineal', options = {}) => {
    const person = db.people[id];
    if (!person) return rowIdx;
    const duplicateIndex = duplicateBranchCounts[id] || 0;
    duplicateBranchCounts[id] = duplicateIndex + 1;
    const visibleFatherId = getVisibleFatherId(id, options.parentId);
    const fatherId = visibleFatherId || getFatherId(id);
    const fatherPerson = fatherId ? db.people[fatherId] : null;
    const rootPerson = rootId ? db.people[rootId] : null;
    const instanceKey = options.instanceKey || getDuplicateInstanceKey(options.parentRenderKey, id);
    const duplicateSpouseIds = (showSpouses && person.spouses)
      ? person.spouses.filter(sid => !shouldSuppressCousinHusbandOnFemaleSide(id, sid) && !isSpouseHidden(id, instanceKey, sid))
      : [];
    const usesInstanceCollapse = true;
    const duplicateIsExpanded = options.forceExpanded === true
      || (usesInstanceCollapse ? duplicateExpandedKeys.has(instanceKey) : !(collapsedNodes || []).includes(id));
    const displayParentId = options.displayParentId ?? options.parentId ?? '';
    const displayedFather = db.people[getVisibleFatherId(id, displayParentId)];
    const baseDisplayParts = getLayoutDisplayParts(person, true, getPersonOriginLabel(displayedFather), {
      titleParentId: displayParentId,
      contextPeople: [fatherPerson, rootPerson],
      visibleFatherHometownDisplay: displayedFather?.hometownDisplay,
      showManualHometown: true
    });
    const displayParts = withRelationshipCaption(
      baseDisplayParts,
      getNatalFamilyHusbandCaption(id, visibleFatherId, instanceKey) || getAbsentFatherCaption(id, visibleFatherId)
    );
    const nodeWidth = showTimeline
      ? getTimelineNodeWidth(id, person)
      : getCompactNodeWidth(displayParts);
    const adoptionSuffix = options.adoptionSuffix || getAdoptionSuffixForParent(id, options.parentId);
    const timelineOccupancyW = showTimeline ? getTimelineOccupancyWidth(id, person, displayParts, adoptionSuffix) : nodeWidth;
    const onlyChildIds = options.onlyChildIds
      ? new Set((Array.isArray(options.onlyChildIds) ? options.onlyChildIds : [options.onlyChildIds]).filter(Boolean))
      : null;
    const duplicateKidEntries = getRenderableKidEntries(id, lineage, instanceKey)
      .filter(entry => !onlyChildIds || onlyChildIds.has(entry.id));
    const duplicateHasExpandableItems = duplicateKidEntries.length > 0 || duplicateSpouseIds.length > 0;
    // Every repeated occurrence owns its expansion state. The profile and its
    // descendant relationships remain shared; only this rendered branch key is
    // added to or removed from duplicateExpandedKeys.
    nodes.push({
      id,
      renderKey: instanceKey || `${id}__duplicate_${duplicateIndex}`,
      name: displayParts.name,
      rank: displayParts.rank,
      gender: person.gender || 'unknown',
      lineage,
      isLiving: isLivingPerson(person),
      nameText: displayParts.nameText,
      rawNameText: displayParts.rawNameText,
      hideNameText: displayParts.hideNameText,
      title: displayParts.title,
      isGeneration: !!displayParts.isGeneration,
      titleParentId: displayParentId,
      adoptionSuffix,
      hometownPrefix: displayParts.hometownPrefix,
      nameSeparator: displayParts.nameSeparator,
      relationshipCaption: displayParts.relationshipCaption,
      relationshipCaptionPrefix: displayParts.relationshipCaptionPrefix,
      relationshipCaptionName: displayParts.relationshipCaptionName,
      relationshipCaptionSuffix: displayParts.relationshipCaptionSuffix,
      addendum: displayParts.addendum,
      rawAddendum: displayParts.rawAddendum,
      life: getLifeText(person),
      layoutDepth: depth,
      x: showTimeline ? getTimelineX(id) : depth * INDENT_W,
      y: rowIdx * rowStep,
      h: rowH,
      iconType: duplicateHasExpandableItems ? (duplicateIsExpanded ? 'minus' : 'plus') : 'leaf',
      maskStyle: getMask(person, getTimelineBirthYear(id)),
      fadeStartPercent: getFadeStartPercent(person, getTimelineBirthYear(id)),
      personalEventMarks: getPersonalEventMarks(id, nodeWidth, person),
      w: nodeWidth,
      timelineOccupancyW,
      isDuplicateBranch: true,
      duplicateBranchTargetId: id,
      duplicateInstanceKey: instanceKey,
      duplicateParentRenderKey: options.parentRenderKey || '',
      duplicateHaloGroup: options.duplicateHaloGroup || '',
      usesInstanceCollapse
    });
    reserveTimelineRowRange(rowIdx, showTimeline ? getTimelineX(id) : depth * INDENT_W, timelineOccupancyW);
    maxRow = Math.max(maxRow, rowIdx);
    maxD = Math.max(maxD, depth + 1);
    let nextRow = rowIdx + 1;
    if (!duplicateHasExpandableItems || !duplicateIsExpanded) return nextRow;

    duplicateSpouseIds.forEach(sid => {
      const spouse = db.people[sid];
      if (!spouse) return;
      const spouseRenderKey = `${instanceKey}>spouse>${sid}`;
      const spouseX = showTimeline ? getTimelineX(sid) : (depth * INDENT_W);
      const spouseFatherId = getRenderedFatherIdAbove(sid);
      const spouseFather = spouseFatherId ? db.people[spouseFatherId] : null;
      const baseSpouseParts = getLayoutDisplayParts(spouse, true, getPersonOriginLabel(spouseFather), {
        titleParentId: id,
        contextPeople: [person, spouseFather, rootId ? db.people[rootId] : null],
        visibleFatherHometownDisplay: spouseFather && spouseFather.hometownDisplay,
        showManualHometown: true
      });
      const spouseParts = withRelationshipCaption(
        baseSpouseParts,
        getAbsentFatherCaption(sid, getVisibleFatherId(sid, id), true)
      );
      const spouseWidth = showTimeline
        ? getTimelineNodeWidth(sid, spouse)
        : getCompactNodeWidth(spouseParts);
      const spouseOccupancyW = showTimeline ? getTimelineOccupancyWidth(sid, spouse, spouseParts) : spouseWidth;
      const spouseRow = showTimeline ? findTimelineRowForRange(nextRow, spouseX, spouseOccupancyW) : nextRow;
      const spouseY = spouseRow * rowStep;
      nodes.push({
        id: sid,
        renderKey: spouseRenderKey,
        name: spouseParts.name,
        rank: spouseParts.rank,
        gender: spouse.gender || 'female',
        isSpouse: true,
        lineage,
        isLiving: isLivingPerson(spouse),
        nameText: spouseParts.nameText,
        rawNameText: spouseParts.rawNameText,
        hideNameText: spouseParts.hideNameText,
        title: spouseParts.title,
        isGeneration: !!spouseParts.isGeneration,
        titleParentId: id,
        hometownPrefix: spouseParts.hometownPrefix,
        nameSeparator: spouseParts.nameSeparator,
        relationshipCaption: spouseParts.relationshipCaption,
        relationshipCaptionPrefix: spouseParts.relationshipCaptionPrefix,
        relationshipCaptionName: spouseParts.relationshipCaptionName,
        relationshipCaptionSuffix: spouseParts.relationshipCaptionSuffix,
        addendum: spouseParts.addendum,
        rawAddendum: spouseParts.rawAddendum,
        life: getLifeText(spouse),
        layoutDepth: depth,
        x: spouseX,
        y: spouseY,
        h: rowH,
        iconType: 'marriage',
        maskStyle: getMask(spouse, getTimelineBirthYear(sid)),
        fadeStartPercent: getFadeStartPercent(spouse, getTimelineBirthYear(sid)),
        personalEventMarks: getPersonalEventMarks(sid, spouseWidth, spouse),
        w: spouseWidth,
        timelineOccupancyW: spouseOccupancyW
      });
      reserveTimelineRowRange(spouseRow, spouseX, spouseOccupancyW);
      transportSourceParentAnchors.set(sid, getTransportSourceParentAnchor(sid, nodes[nodes.length - 1]));
      nextRow = Math.max(nextRow, spouseRow + 1);
    });

    const childEntries = duplicateKidEntries;
    const childIds = childEntries.map(entry => entry.id);
    if (childIds.length > 0) {
      const parentIconX = (showTimeline ? getTimelineX(id) : depth * INDENT_W) + TRUNK_OFFSET;
      const childXBase = getChildTrunkX(childIds, parentIconX, getChildTrunkAnchorIdsForParent(id, childEntries));
      const stemStartMidY = rowIdx * rowStep + rowH / 2;
      const {
        connectorLineage,
        connectorDashed,
        connectorAdoptionLine,
        needsSolidPatrilinealOverlay
      } = getConnectorLineMeta(childEntries);
      if (showTimeline) {
        lines.push({
          type: 'branch',
          lineage: connectorLineage,
          isDashed: connectorDashed,
          isAdoptionLine: connectorAdoptionLine,
          parentId: id,
          parentRenderKey: instanceKey,
          childIds,
          x: Math.min(parentIconX, childXBase),
          y: stemStartMidY,
          w: Math.abs(childXBase - parentIconX)
        });
        if (needsSolidPatrilinealOverlay) {
          lines.push({
            type: 'branch',
            lineage: 'patrilineal',
            isLineageOverlay: true,
            parentId: id,
            parentRenderKey: instanceKey,
            childIds,
            x: Math.min(parentIconX, childXBase),
            y: stemStartMidY,
            w: Math.abs(childXBase - parentIconX)
          });
        }
      }
      let lastChildMidY = stemStartMidY;
      const patrilinealStemEndYs = [];
      childIds.forEach(cid => {
        const childEntry = childEntries.find(entry => entry.id === cid);
        const childLineage = (childEntry && childEntry.lineage) || connectorLineage;
        const childX = showTimeline ? getTimelineX(cid) : (depth + 1) * INDENT_W;
        const childWidth = showTimeline ? getTimelineOccupancyWidth(cid, db.people[cid], null, childEntry && childEntry.adoptionSuffix) : STANDARD_NODE_MIN_W;
        const childRow = findTimelineRowForRange(nextRow, childX, childWidth);
        const targetX = getChildBranchTargetX(childX);
        const childMidY = childRow * rowStep + rowH / 2;
        if (childLineage === 'patrilineal' && !(childEntry && childEntry.isDashed) && !isAdoptionKidEntry(childEntry)) patrilinealStemEndYs.push(childMidY);
        lines.push({
          type: 'branch',
          lineage: childLineage,
          isDashed: !!(childEntry && childEntry.isDashed),
          isAdoptionLine: isAdoptionKidEntry(childEntry),
          parentId: id,
          parentRenderKey: instanceKey,
          childId: cid,
          x: childXBase,
          y: childMidY,
          w: Math.max(targetX - childXBase, 0)
        });
        nextRow = addDuplicateBranchNode(cid, depth + 1, childRow, childLineage, {
          parentRenderKey: instanceKey,
          parentId: id,
          adoptionSuffix: childEntry && childEntry.adoptionSuffix,
          usesInstanceCollapse: !!(childEntry && childEntry.viaAdoption)
        });
        if (nextRow > childRow) lastChildMidY = childMidY;
      });
      lines.push({
        type: 'stem',
        lineage: connectorLineage,
        isDashed: connectorDashed,
        isAdoptionLine: connectorAdoptionLine,
        parentId: id,
        parentRenderKey: instanceKey,
        childIds,
        x: childXBase,
        y: stemStartMidY,
        h: lastChildMidY - stemStartMidY
      });
      if (needsSolidPatrilinealOverlay) {
        patrilinealStemEndYs.forEach(stemEndMidY => {
          const overlayH = stemEndMidY - stemStartMidY;
          if (overlayH > 0) {
            lines.push({
              type: 'stem',
              lineage: 'patrilineal',
              isLineageOverlay: true,
              parentId: id,
              parentRenderKey: instanceKey,
              childIds,
              x: childXBase,
              y: stemStartMidY,
              h: overlayH
            });
          }
        });
      }
    }
    return nextRow;
  };
  // An isolated descendant gets a normal child slot, without assigning
  // a father, changing generation evidence or creating a solid child edge.
  const gapLeaves = new Map(), deferredRoots = new Set(), gapLanes = [];
  for (const cid of layoutRootIds.slice(1)) {
    const child = db.people[cid];
    if (child.bioFatherId || child.motherId || child.adoptiveFatherId || child.adoptiveFatherIds?.length
        || child.children?.length || child.spouses?.length) continue;
    for (const claim of child.ancestorClaims || []) {
      const ancestor = claim.ancestorId;
      if (ancestor === cid || !db.people[ancestor]) continue;
      if (!gapLeaves.has(ancestor)) gapLeaves.set(ancestor, []);
      gapLeaves.get(ancestor).push({cid, claim});
      deferredRoots.add(cid);
    }
  }
  const gapLead = label => Array.from(label).length * 18 + 26;

  const traverse = (id, depth, rowIdx, lineage = 'patrilineal', renderKey = id, directParentId = '', displayParentId = directParentId) => {
    if (visitedTraverse.has(id)) return rowIdx;
    if (expandedHouseholdPersonIds.has(id) && id !== rootId) {
      return addDuplicateBranchNode(id, depth, rowIdx, lineage, { instanceKey: renderKey, parentId: directParentId, displayParentId });
    }
    visitedTraverse.add(id);
    const p = db.people[id];
    if (!p) return rowIdx;
    maxRow = Math.max(maxRow, rowIdx);
    const isCollapsed = (collapsedNodes || []).includes(id);
    const myX = showTimeline ? getTimelineX(id) : depth * INDENT_W;
    const myY = rowIdx * rowStep;
    const midY = myY + rowH / 2;

    const kidEntries = getRenderableKidEntries(id, lineage, renderKey);
    const kids = kidEntries.map(entry => entry.id);
    if (!isCollapsed && kids.length) expandedHouseholdPersonIds.add(id);
    const sIds = (showSpouses && p.spouses)
      ? p.spouses.filter(sid => !shouldSuppressCousinHusbandOnFemaleSide(id, sid) && !isSpouseHidden(id, renderKey, sid))
      : [];
    const maternalSpouseKidGroups = getMaternalSpouseKidGroups(id, lineage, renderKey);
    const groupMaternalKidsBySpouse = maternalSpouseKidGroups.length > 0;
    const spouseTraversalIds = groupMaternalKidsBySpouse
      ? maternalSpouseKidGroups.map(group => group.spouseId)
      : sIds;
    const hasExpandableItems = kids.length > 0 || sIds.length > 0;

    const isOutsider = !!(rootId && extractProgenitorId(id) !== extractProgenitorId(rootId));
    const visibleFatherId = getVisibleFatherId(id, directParentId);
    const fatherId = visibleFatherId || getFatherId(id);
    const fatherPerson = fatherId ? db.people[fatherId] : null;
    const rootPerson = rootId ? db.people[rootId] : null;
    const displayedFather = db.people[getVisibleFatherId(id, displayParentId)];
    const baseDisplayParts = getLayoutDisplayParts(p, true, getPersonOriginLabel(displayedFather), {
      titleParentId: displayParentId,
      contextPeople: [fatherPerson, rootPerson],
      visibleFatherHometownDisplay: displayedFather?.hometownDisplay,
      showManualHometown: true
    });
    const displayParts = withRelationshipCaption(
      baseDisplayParts,
      getNatalFamilyHusbandCaption(id, visibleFatherId, renderKey || id) || getAbsentFatherCaption(id, visibleFatherId)
    );

    // In timeline view: box ends at current year line, no right border line needed
    let nodeWidth;
    if (showTimeline) {
      nodeWidth = getTimelineNodeWidth(id, p);
    } else {
      nodeWidth = getCompactNodeWidth(displayParts);
    }
    const adoptionSuffix = getAdoptionSuffixForParent(id, directParentId || fatherId);
    const timelineOccupancyW = showTimeline ? getTimelineOccupancyWidth(id, p, displayParts, adoptionSuffix) : nodeWidth;
    // CRITICAL: Use the 'id' parameter (db key) instead of p.id to ensure consistency
    // p.id might not match the db key if there was a data inconsistency
    nodes.push({
      id: id, renderKey: renderKey || id, name: displayParts.name, rank: displayParts.rank, gender: p.gender || 'unknown',
      lineage,
      isLiving: isLivingPerson(p),
      nameText: displayParts.nameText,
      rawNameText: displayParts.rawNameText,
      hideNameText: displayParts.hideNameText,
      title: displayParts.title,
      isGeneration: !!displayParts.isGeneration,
      titleParentId: displayParentId,
      adoptionSuffix,
      hometownPrefix: displayParts.hometownPrefix,
      nameSeparator: displayParts.nameSeparator,
      relationshipCaption: displayParts.relationshipCaption,
      relationshipCaptionPrefix: displayParts.relationshipCaptionPrefix,
      relationshipCaptionName: displayParts.relationshipCaptionName,
      relationshipCaptionSuffix: displayParts.relationshipCaptionSuffix,
      addendum: displayParts.addendum,
      rawAddendum: displayParts.rawAddendum,
      life: getLifeText(p),
      layoutDepth: depth,
      x: myX, y: myY, h: rowH, iconType: hasExpandableItems ? (isCollapsed ? 'plus' : 'minus') : 'leaf',
      maskStyle: getMask(p, getTimelineBirthYear(id)),
      fadeStartPercent: getFadeStartPercent(p, getTimelineBirthYear(id)),
      personalEventMarks: getPersonalEventMarks(id, nodeWidth, p),
      w: nodeWidth,
      timelineOccupancyW,
      isOutsider: isOutsider
    });
	    reserveTimelineRowRange(rowIdx, myX, timelineOccupancyW);
	    transportSourceParentAnchors.set(id, getTransportSourceParentAnchor(id, nodes[nodes.length - 1]));

	    addCousinMarriageMergeLines(id);
	    addCousinMarriageMergeLinesForSourceParent(id);

	    let nextAvailableRow = rowIdx + 1;
    const parentIconX = myX + TRUNK_OFFSET;

    if (!isCollapsed) {
      spouseTraversalIds.forEach(sid => {
        const s = db.people[sid]; if (!s) return;
        const spouseGroup = groupMaternalKidsBySpouse
          ? maternalSpouseKidGroups.find(group => group.spouseId === sid)
          : null;
        const showSpouseNode = !groupMaternalKidsBySpouse || !!(spouseGroup && spouseGroup.showSpouseNode);
        const renderAsCousinAuxiliary = shouldRenderCousinSpouseAsAuxiliary(id, sid);
        const spouseRenderKey = `${renderKey || id}>spouse>${sid}`;
        const sX = showTimeline ? getTimelineX(sid) : myX;
        const spouseFatherId = getRenderedFatherIdAbove(sid);
        const spouseFather = spouseFatherId ? db.people[spouseFatherId] : null;
        const baseSpouseParts = getLayoutDisplayParts(s, true, getPersonOriginLabel(spouseFather), {
          titleParentId: id,
          contextPeople: [p, spouseFather, rootId ? db.people[rootId] : null],
          visibleFatherHometownDisplay: spouseFather && spouseFather.hometownDisplay,
          showManualHometown: true
        });
        const spouseParts = withRelationshipCaption(
          baseSpouseParts,
          getAbsentFatherCaption(sid, getVisibleFatherId(sid, id), true)
        );
        const spouseKidEntries = groupMaternalKidsBySpouse
          ? (spouseGroup && spouseGroup.kidEntries) || []
          : [];
        const spouseKids = spouseKidEntries.map(entry => entry.id);
        const spouseHasExpandableItems = spouseKids.length > 0;
        const repeatedHousehold = spouseHasExpandableItems && expandedHouseholdPersonIds.has(sid);
        const householdExpanded = !repeatedHousehold || duplicateExpandedKeys.has(spouseRenderKey);
        if (spouseHasExpandableItems && householdExpanded) expandedHouseholdPersonIds.add(sid);
        // In timeline view: box ends at current year line
        let spouseWidth;
        if (showTimeline) {
          spouseWidth = getTimelineNodeWidth(sid, s);
        } else {
          spouseWidth = getCompactNodeWidth(spouseParts);
        }
        const spouseOccupancyW = showTimeline ? getTimelineOccupancyWidth(sid, s, spouseParts) : spouseWidth;
        const spouseRow = showSpouseNode
          ? (showTimeline ? findTimelineRowForRange(nextAvailableRow, sX, spouseOccupancyW) : nextAvailableRow)
          : -1;
        const sY = spouseRow * rowStep;
        if (showSpouseNode) {
          nodes.push({
            id: sid, renderKey: spouseRenderKey, name: spouseParts.name, rank: spouseParts.rank, gender: s.gender || 'female', isSpouse: true,
            lineage,
            isLiving: isLivingPerson(s),
            nameText: spouseParts.nameText,
            rawNameText: spouseParts.rawNameText,
            hideNameText: spouseParts.hideNameText,
            title: spouseParts.title,
            isGeneration: !!spouseParts.isGeneration,
            titleParentId: id,
            hometownPrefix: spouseParts.hometownPrefix,
            nameSeparator: spouseParts.nameSeparator,
            relationshipCaption: spouseParts.relationshipCaption,
            relationshipCaptionPrefix: spouseParts.relationshipCaptionPrefix,
            relationshipCaptionName: spouseParts.relationshipCaptionName,
            relationshipCaptionSuffix: spouseParts.relationshipCaptionSuffix,
            addendum: spouseParts.addendum,
            rawAddendum: spouseParts.rawAddendum,
            life: getLifeText(s),
            layoutDepth: depth,
            x: sX, y: sY, h: rowH, iconType: repeatedHousehold ? (householdExpanded ? 'minus' : 'plus') : 'marriage',
            ...(repeatedHousehold ? { isDuplicateBranch: true, usesInstanceCollapse: true, duplicateInstanceKey: spouseRenderKey, duplicateBranchTargetId: sid } : {}),
            maskStyle: getMask(s, getTimelineBirthYear(sid)),
            fadeStartPercent: getFadeStartPercent(s, getTimelineBirthYear(sid)),
            personalEventMarks: getPersonalEventMarks(sid, spouseWidth, s),
            w: spouseWidth,
            timelineOccupancyW: spouseOccupancyW
          });
          reserveTimelineRowRange(spouseRow, sX, spouseOccupancyW);
          transportSourceParentAnchors.set(sid, getTransportSourceParentAnchor(sid, nodes[nodes.length - 1]));
          if (renderAsCousinAuxiliary) {
            cousinMarriageAnchors.set(sid, {
              spouseId: sid,
              husbandId: id,
              x: sX + TRUNK_OFFSET,
              y: sY + rowH / 2
            });
            addCousinMarriageMergeLines(sid);
          }
          nextAvailableRow = Math.max(nextAvailableRow, spouseRow + 1);
        }

        if (!groupMaternalKidsBySpouse) return;
        if (!spouseHasExpandableItems || !householdExpanded) return;

        const childXBase = getChildTrunkX(spouseKids, parentIconX, getChildTrunkAnchorIdsForSpouseGroup(sid, spouseKidEntries));
        const stemStartMidY = midY;
        const {
          connectorLineage,
          connectorDashed,
          connectorAdoptionLine,
          needsSolidPatrilinealOverlay
        } = getConnectorLineMeta(spouseKidEntries);
        if (showTimeline) {
          const spouseControlsChildren = !!(s && s.gender === 'male');
          const householdParentId = spouseControlsChildren ? sid : id;
          const householdParentRenderKey = spouseControlsChildren ? spouseRenderKey : (renderKey || id);
          lines.push({
            type: 'branch',
            lineage: connectorLineage,
            isDashed: connectorDashed,
            isAdoptionLine: connectorAdoptionLine,
            householdSpouseId: sid,
            parentId: householdParentId,
            parentRenderKey: householdParentRenderKey,
            childIds: spouseKids,
            x: Math.min(parentIconX, childXBase),
            y: stemStartMidY,
            w: Math.abs(childXBase - parentIconX)
          });
          if (needsSolidPatrilinealOverlay) {
            lines.push({
              type: 'branch',
              lineage: 'patrilineal',
              isLineageOverlay: true,
              householdSpouseId: sid,
              parentId: householdParentId,
              parentRenderKey: householdParentRenderKey,
              childIds: spouseKids,
              x: Math.min(parentIconX, childXBase),
              y: stemStartMidY,
              w: Math.abs(childXBase - parentIconX)
            });
          }
        }
        let lastChildMidY = stemStartMidY;
        const patrilinealStemEndYs = [];
        spouseKids.forEach(cid => {
          const childEntry = spouseKidEntries.find(entry => entry.id === cid);
          const childX = showTimeline ? getTimelineX(cid) : (depth + 1) * INDENT_W;
          const childWidth = showTimeline ? getTimelineOccupancyWidth(cid, db.people[cid], null, childEntry && childEntry.adoptionSuffix) : STANDARD_NODE_MIN_W;
          const childLineage = (childEntry && childEntry.lineage) || connectorLineage;
          const shouldRenderAsDuplicateBranch = shouldRenderKidEntryAsDuplicate(id, cid, { ...childEntry, preferHouseholdPrimary: true });
          const childRow = findTimelineRowForRange(nextAvailableRow, childX, childWidth);
          const childY = childRow * rowStep;
          const targetX = getChildBranchTargetX(childX);
          const childMidY = childY + rowH / 2;
          if (childLineage === 'patrilineal' && !(childEntry && childEntry.isDashed) && !isAdoptionKidEntry(childEntry)) patrilinealStemEndYs.push(childMidY);
          if (!shouldRenderAsDuplicateBranch) {
            cousinBirthBranchAnchors.set(cid, { x: childXBase, y: childMidY });
            addCousinMarriageMergeLines(cid);
          }

          const directChildParentId = (
            s
            && s.gender === 'male'
            && Array.isArray(s.children)
            && s.children.includes(cid)
          ) ? sid : id;
          const directChildParentRenderKey = directChildParentId === sid
            ? spouseRenderKey
            : (renderKey || id);
          // Hidden spouse rows leave their children displayed under the mother.
          const childDisplayParentId = showSpouseNode ? directChildParentId : id;
          lines.push({
            type: 'branch',
            lineage: childLineage,
            isDashed: !!(childEntry && childEntry.isDashed),
            isAdoptionLine: isAdoptionKidEntry(childEntry),
            householdSpouseId: sid,
            parentId: directChildParentId,
            parentRenderKey: directChildParentRenderKey,
            childId: cid,
            x: childXBase,
            y: childMidY,
            w: Math.max(targetX - childXBase, 0)
          });

          const beforeTraverseRow = nextAvailableRow;
          const childEndRow = shouldRenderAsDuplicateBranch
            ? addDuplicateBranchNode(cid, depth + 1, childRow, childLineage, {
              parentRenderKey: renderKey || id,
              parentId: directChildParentId,
              displayParentId: childDisplayParentId,
              adoptionSuffix: childEntry && childEntry.adoptionSuffix,
              usesInstanceCollapse: !!(
                childEntry
                && (
                  childEntry.viaAdoption
                  || (
                    childEntry.viaMaternal
                    && !isBirthMotherOf(id, cid)
                  )
                )
              )
            })
            : traverse(cid, depth + 1, childRow, childLineage, cid, directChildParentId, childDisplayParentId);
          nextAvailableRow = Math.max(nextAvailableRow, childEndRow);
          if (nextAvailableRow > beforeTraverseRow || childEndRow > childRow) {
            lastChildMidY = childMidY;
          }
        });

        const spouseControlsChildren = !!(s && s.gender === 'male');
        lines.push({
          type: 'stem',
          lineage: connectorLineage,
          isDashed: connectorDashed,
          isAdoptionLine: connectorAdoptionLine,
          householdSpouseId: sid,
          parentId: spouseControlsChildren ? sid : id,
          parentRenderKey: spouseControlsChildren ? spouseRenderKey : (renderKey || id),
          childIds: spouseKids,
          x: childXBase,
          y: stemStartMidY,
          h: (lastChildMidY - stemStartMidY)
        });
        if (needsSolidPatrilinealOverlay) {
          patrilinealStemEndYs.forEach(stemEndMidY => {
            const overlayH = stemEndMidY - stemStartMidY;
            if (overlayH > 0) {
              lines.push({
                type: 'stem',
                lineage: 'patrilineal',
                isLineageOverlay: true,
                householdSpouseId: sid,
                parentId: spouseControlsChildren ? sid : id,
                parentRenderKey: spouseControlsChildren ? spouseRenderKey : (renderKey || id),
                childIds: spouseKids,
                x: childXBase,
                y: stemStartMidY,
                h: overlayH
              });
            }
          });
        }
      });
      if (!groupMaternalKidsBySpouse && kids.length > 0) {
        const childXBase = getChildTrunkX(kids, parentIconX, getChildTrunkAnchorIdsForParent(id, kidEntries));
        if (p.gender === 'male') {
          sIds.forEach(sid => {
            if (!shouldRenderCousinSpouseAsAuxiliary(id, sid) || !cousinMarriageAnchors.has(sid)) return;
            addCousinMarriageMergeLines(sid);
          });
        }
        const stemStartMidY = midY;
        const {
          connectorLineage,
          connectorDashed,
          connectorAdoptionLine,
          needsSolidPatrilinealOverlay
        } = getConnectorLineMeta(kidEntries);
        if (showTimeline) {
          const branchLine = {
            type: 'branch',
            lineage: connectorLineage,
            isDashed: connectorDashed,
            isAdoptionLine: connectorAdoptionLine,
            parentId: id,
            parentRenderKey: renderKey || id,
            childIds: kids,
            x: Math.min(parentIconX, childXBase),
            y: stemStartMidY,
            w: Math.abs(childXBase - parentIconX)
          };
          lines.push(branchLine);
          if (needsSolidPatrilinealOverlay) {
            lines.push({
              type: 'branch',
              lineage: 'patrilineal',
              isLineageOverlay: true,
              parentId: id,
              parentRenderKey: renderKey || id,
              childIds: kids,
              x: Math.min(parentIconX, childXBase),
              y: stemStartMidY,
              w: Math.abs(childXBase - parentIconX)
            });
          }
        }
        let lastChildMidY = stemStartMidY;
        const patrilinealStemEndYs = [];
        kids.forEach((cid) => {
          const childEntry = kidEntries.find(entry => entry.id === cid);
          const isDuplicateChild = shouldRenderKidEntryAsDuplicate(id, cid, childEntry);

          const childX = showTimeline ? getTimelineX(cid) : (depth + 1) * INDENT_W;
          const childWidth = showTimeline ? getTimelineOccupancyWidth(cid, db.people[cid], null, childEntry && childEntry.adoptionSuffix) : STANDARD_NODE_MIN_W;
          const childLineage = (childEntry && childEntry.lineage) || connectorLineage;
          const childRow = findTimelineRowForRange(nextAvailableRow, childX, childWidth);
          const childY = childRow * rowStep;
          const targetX = getChildBranchTargetX(childX);
          const childMidY = childY + rowH / 2;
          if (childLineage === 'patrilineal' && !(childEntry && childEntry.isDashed) && !isAdoptionKidEntry(childEntry)) patrilinealStemEndYs.push(childMidY);
          if (!isDuplicateChild) {
            cousinBirthBranchAnchors.set(cid, { x: childXBase, y: childMidY });
            addCousinMarriageMergeLines(cid);
          }
          const branchLine = {
            type: 'branch',
            lineage: childLineage,
            isDashed: !!(childEntry && childEntry.isDashed),
            isAdoptionLine: isAdoptionKidEntry(childEntry),
            parentId: id,
            parentRenderKey: renderKey || id,
            childId: cid,
            x: childXBase,
            y: childMidY,
            w: Math.max(targetX - childXBase, 0)
          };
          lines.push(branchLine);

          const beforeTraverseRow = nextAvailableRow;
          const childEndRow = isDuplicateChild
            ? addDuplicateBranchNode(cid, depth + 1, childRow, childLineage, {
              parentRenderKey: renderKey || id,
              parentId: id,
              adoptionSuffix: childEntry && childEntry.adoptionSuffix,
              usesInstanceCollapse: !!(
                childEntry
                && (
                  childEntry.viaAdoption
                  || (
                    childEntry.viaMaternal
                    && !isBirthMotherOf(id, cid)
                  )
                )
              )
            })
            : traverse(cid, depth + 1, childRow, childLineage, cid, id);
          nextAvailableRow = Math.max(nextAvailableRow, childEndRow);

          if (nextAvailableRow > beforeTraverseRow || childEndRow > childRow) {
            lastChildMidY = Math.max(lastChildMidY, childMidY);
          }
        });
        const stemLine = {
          type: 'stem',
          lineage: connectorLineage,
          isDashed: connectorDashed,
          isAdoptionLine: connectorAdoptionLine,
          parentId: id,
          parentRenderKey: renderKey || id,
          childIds: kids,
          x: childXBase,
          y: stemStartMidY,
          h: (lastChildMidY - stemStartMidY)
        };
        lines.push(stemLine);
        if (needsSolidPatrilinealOverlay) {
          patrilinealStemEndYs.forEach(stemEndMidY => {
            const overlayH = stemEndMidY - stemStartMidY;
            if (overlayH > 0) {
              lines.push({
                type: 'stem',
                lineage: 'patrilineal',
                isLineageOverlay: true,
                parentId: id,
                parentRenderKey: renderKey || id,
                childIds: kids,
                x: childXBase,
                y: stemStartMidY,
                h: overlayH
              });
            }
          });
        }

      }
    }
    // Use the same row search and depth-first order as sons. In generation
    // mode the column still reflects the actual number of missing steps.
    for (const {cid, claim} of gapLeaves.get(id) || []) {
      if (visitedTraverse.has(cid)) continue;
      const child = db.people[cid];
      const column = numbers.get(cid) ? rootDepth(cid) : depth + claim.generationGap;
      const x = showTimeline ? getTimelineX(cid) : column * INDENT_W;
      const width = showTimeline ? getTimelineOccupancyWidth(cid, child) : STANDARD_NODE_MIN_W;
      const row = findTimelineRowForRange(nextAvailableRow, x, width);
      const index = nodes.length;
      nextAvailableRow = traverse(cid, depth + 1, row, lineage);
      const leaf = nodes[index];
      if (!leaf) continue;
      leaf.x = x;
      // Reserve the incoming stroke and its label during compaction. Only
      // the final dashed path is painted, using the packed coordinates.
      const left = Math.min(parentIconX, x - gapLead(descentTerm(claim.generationGap, child.gender)));
      gapLanes.push({type:'branch', x:left, y:leaf.y + rowH / 2, w:x - left});
    }
    return nextAvailableRow;
  };

  const spouseAdoptionLinks = [];
  const collectSpouseAdoptionTransportLinks = () => {
    // Cross-branch references belong to the timeline, not the generation tree.
    if (!showTimeline) return;
    const visibleAdoptedOutNodes = nodes.filter(node => (
      node
      && !node.isSpouse
      && node.id
      && node.adoptionSuffix === '出嗣'
    ));

    visibleAdoptedOutNodes.forEach(childNode => {
      const childId = childNode.id;
      const child = db.people[childId];
      getAdoptiveFatherIds(child).forEach(adoptiveFatherId => {
        if (!adoptiveFatherId || !db.people[adoptiveFatherId]) return;
        const alreadyHasAdoptiveInstance = nodes.some(node => (
          node
          && !node.isSpouse
          && node.id === childId
          && node.adoptionSuffix === '入嗣'
          && String(node.duplicateParentRenderKey || node.parentRenderKey || '') === String(adoptiveFatherId)
        ));
        if (alreadyHasAdoptiveInstance) return;
        const adoptiveFatherBranchNode = nodes.find(node => (
          node
          && node.id === adoptiveFatherId
          && !node.isSpouse
          && !node.isDuplicateBranch
        ));
        if (adoptiveFatherBranchNode) return;
        const adoptiveFatherSpouseNode = nodes.find(node => (
          node
          && node.id === adoptiveFatherId
          && node.isSpouse
        ));
        const renderableAdoptiveChildren = getRenderableKidEntries(adoptiveFatherId, 'affinal', adoptiveFatherId);
        if (!renderableAdoptiveChildren.some(entry => entry && entry.id === childId)) return;
        if (!adoptiveFatherSpouseNode) return;
        spouseAdoptionLinks.push({
          adoptiveFatherId,
          adoptiveFatherNode: adoptiveFatherSpouseNode,
          childId,
          childNode
        });
      });
    });
  };

  traverse(rootId, rootDepth(rootId), 0);
  const placeRoot = id => {
    if (visitedTraverse.has(id)) return;
    const nextRow = Math.ceil(Math.max(0, ...nodes.map(node => node.y / rowStep))) + 2;
    traverse(id, rootDepth(id), nextRow);
  };
  layoutRootIds.slice(1).filter(id => !deferredRoots.has(id)).forEach(placeRoot);
  // Keep the independent entry when its claimed ancestor is out of view.
  deferredRoots.forEach(placeRoot);
  flushCousinMarriageMergeLines();
  collectSpouseAdoptionTransportLinks();
  compactFamilyLayout(nodes, gapLanes.length ? lines.concat(gapLanes) : lines, {
    rowStep, rowH,
    widthFor: node => showTimeline
      ? Math.max(node.w || 0, getTimelineLabelOccupancyWidth(node, db.people[node.id], node.adoptionSuffix),
        ...(node.personalEventMarks || []).map(mark => mark.x + mark.w))
      : Math.max(node.w || 0, getTimelineLabelOccupancyWidth(node, db.people[node.id], node.adoptionSuffix) + 32)
  });
  // Join repeated occurrences without inventing a father profile. Build after
  // packing so these reference links never change the displayed family order.
  const occurrencesById = new Map();
  const renderedIds = new Set(nodes.map(node => node.id));
  nodes.forEach(node => {
    if (!occurrencesById.has(node.id)) occurrencesById.set(node.id, []);
    occurrencesById.get(node.id).push(node);
  });
  const independentlyExpandedIds = new Set();
  // The first spouse occurrence keeps a marriage icon even when its children
  // are expanded. Its outgoing parentage lines identify that expanded branch.
  const expandedParentKeys = new Set(lines.filter(line => line.parentRenderKey
    && (line.childId || (line.childIds && line.childIds.length))).map(line => line.parentRenderKey));
  occurrencesById.forEach((occurrences, id) => {
    if (occurrences.filter(node => node.iconType === 'minus'
      || expandedParentKeys.has(node.renderKey || node.id)).length > 1) independentlyExpandedIds.add(id);
  });
  occurrencesById.forEach((occurrences, id) => {
    if (occurrences.length < 2) return;
    if (independentlyExpandedIds.has(id)) return;
    const fatherId = String(db.people[id].bioFatherId || '').trim() || getTransportSourceParentId(id);
    if (fatherId && renderedIds.has(fatherId)) return;
    const spineX = Math.min(...occurrences.map(node => node.x)) - 24;
    const centers = occurrences.map(node => node.y + node.h / 2);
    const top = Math.min(...centers), bottom = Math.max(...centers);
    if (bottom <= top) return;
    const metadata = { lineage: 'affinal', isDashed: true, isRepeatedPersonLink: true, repeatedPersonId: id };
    lines.push({ ...metadata, type: 'stem', x: spineX, y: top, h: bottom - top });
    occurrences.forEach((node, index) => {
      const targetX = showTimeline ? getChildBranchTargetX(node.x) : node.x;
      lines.push({ ...metadata, type: 'branch', x: spineX, y: centers[index], w: targetX - spineX });
    });
  });
  maxRow = Math.max(0, ...nodes.map(node => node.y / rowStep));

  // These links annotate an adoption between two nodes that are already visible in
  // the primary tree. They must not add nodes or participate in row packing: hiding
  // the annotations should leave the same complete, connected tree behind.
  spouseAdoptionLinks.forEach(({ adoptiveFatherNode, childNode }) => {
    if (!adoptiveFatherNode || !childNode) return;
    const sourceAnchor = getTransportSourceParentAnchor(adoptiveFatherNode.id, adoptiveFatherNode);
    if (!sourceAnchor) return;
    const startX = sourceAnchor.x;
    const startY = sourceAnchor.y;
    const endX = getChildBranchTargetX(Number(childNode.x || 0));
    const endY = Number(childNode.y || 0) + rowH / 2;
    if (![startX, startY, endX, endY].every(Number.isFinite)) return;
    if (Math.abs(startY - endY) > 0.001) {
      lines.push({
        type: 'stem',
        lineage: 'affinal',
        isDashed: false,
        isAdoptionLine: true,
        x: startX,
        y: Math.min(startY, endY),
        h: Math.abs(startY - endY)
      });
    }
    if (Math.abs(startX - endX) > 0.001) {
      lines.push({
        type: 'branch',
        lineage: 'affinal',
        isDashed: false,
        isAdoptionLine: true,
        x: Math.min(startX, endX),
        y: endY,
        w: Math.abs(startX - endX)
      });
    }
  });

  const addTimelineAdoptionCrossLinks = () => {
    if (!showTimeline) return;
    const SAME_POINT_EPSILON = 0.001;
    const nearlySame = (a, b) => Math.abs(Number(a || 0) - Number(b || 0)) <= SAME_POINT_EPSILON;
    const spansValue = (value, start, end) => (
      Number(value) >= Math.min(start, end) - SAME_POINT_EPSILON
      && Number(value) <= Math.max(start, end) + SAME_POINT_EPSILON
    );
    const visibleNodesById = new Map();
    nodes.forEach(node => {
      if (!node || !node.id) return;
      pushMapList(visibleNodesById, node.id, node);
    });
    const getSourceOccurrenceRank = (node) => {
      if (!node) return 99;
      if (node.isDuplicateBranch) return 0;
      if (node.isSpouse) return 1;
      return 2;
    };
    const getPreferredSourceParentOccurrence = (parentId, requiredChildId) => {
      const candidates = (visibleNodesById.get(parentId) || [])
        .map((node, index) => ({
          node,
          index,
          sourceAnchor: getTransportSourceParentAnchor(parentId, node),
          rank: getSourceOccurrenceRank(node)
        }))
        .filter(candidate => {
          if (candidate.rank < 2) return true;
          const entries = getRenderableKidEntries(parentId, candidate.node.lineage || 'patrilineal', candidate.node.renderKey || parentId);
          return entries.some(entry => entry && entry.id === requiredChildId);
        })
        .sort((a, b) => (a.rank - b.rank) || (a.index - b.index));
      return candidates[0] || null;
    };
    const findAdoptionMergePoint = (childId, startX, startY, endX, endY) => {
      const branch = lines.find(line => line.isAdoptionLine && line.type === 'branch'
        && line.childId === childId && nearlySame(line.y, endY) && spansValue(endX, line.x, line.x + line.w));
      if (!branch) return { x: endX, y: endY };

      const branchStartX = branch.x;
      const branchEndX = branch.x + branch.w;
      const verticalRouteMinY = Math.min(startY, endY);
      const verticalRouteMaxY = Math.max(startY, endY);
      const stem = lines
        .filter(line => line.isAdoptionLine && line.type === 'stem' && nearlySame(line.x, branchStartX)
          && line.parentRenderKey === branch.parentRenderKey && line.householdSpouseId === branch.householdSpouseId)
        .map(line => ({
          y1: Number(line.y || 0),
          y2: Number(line.y || 0) + Number(line.h || 0)
        }))
        .filter(line => spansValue(endY, line.y1, line.y2))
        .filter(line => Math.max(verticalRouteMinY, Math.min(line.y1, line.y2)) <= Math.min(verticalRouteMaxY, Math.max(line.y1, line.y2)) + SAME_POINT_EPSILON)
        .sort((a, b) => Math.min(a.y1, a.y2) - Math.min(b.y1, b.y2))[0];

      if (stem && nearlySame(startX, branchStartX)) {
        const stemStartY = Math.min(stem.y1, stem.y2);
        const stemEndY = Math.max(stem.y1, stem.y2);
        const mergeY = startY <= endY
          ? Math.max(verticalRouteMinY, stemStartY)
          : Math.min(verticalRouteMaxY, stemEndY);
        return { x: startX, y: mergeY, alignedStem: true };
      }

      if (spansValue(startX, branchStartX, branchEndX)) return { x: startX, y: endY };
      return {
        x: startX < branchStartX ? branchStartX : branchEndX,
        y: endY
      };
    };
    const addTransportStem = (x, startY, endY) => {
      if (Math.abs(startY - endY) <= SAME_POINT_EPSILON) return;
      lines.push({
        type: 'stem',
        lineage: 'affinal',
        isDashed: true,
        isTransportLine: true,
        isAdoptionCrossLink: true,
        trimTransportMergeStart: endY < startY,
        trimTransportMergeEnd: endY > startY,
        x,
        y: Math.min(startY, endY),
        h: Math.abs(startY - endY)
      });
    };
    const addTransportBranch = (startX, endX, y) => {
      if (Math.abs(startX - endX) <= SAME_POINT_EPSILON) return;
      lines.push({
        type: 'branch',
        lineage: 'affinal',
        isDashed: true,
        isTransportLine: true,
        isAdoptionCrossLink: true,
        trimTransportMergeStart: endX < startX,
        trimTransportMergeEnd: endX > startX,
        x: Math.min(startX, endX),
        y,
        w: Math.abs(startX - endX)
      });
    };
    const separateTransportX = (startX, startY, endY) => {
      const clearance = 12;
      const top = Math.min(startY, endY), bottom = Math.max(startY, endY);
      const occupied = lines.filter(line => line.type === 'stem'
        && line.y <= bottom && line.y + line.h >= top).map(line => line.x);
      const blocked = x => occupied.some(otherX => Math.abs(x - otherX) < clearance);
      // Child branches leave the trunk toward later years.
      let x = startX - clearance;
      while (x > 0 && blocked(x)) x -= clearance;
      if (x > 0) return x;
      x = startX + clearance;
      while (blocked(x)) x += clearance;
      return x;
    };
    nodes.forEach(node => {
      if (!node || !node.isDuplicateBranch || !node.duplicateBranchTargetId) return;
      if (node.adoptionSuffix !== '入嗣') return;
      const childId = node.duplicateBranchTargetId;
      if (independentlyExpandedIds.has(childId)) return;
      const child = db.people[childId];
      if (!child || !getAdoptiveFatherIds(child).length) return;
      const biologicalFatherId = getBiologicalFatherIdForAdoption(childId);
      if (String(node.duplicateParentRenderKey || '') === String(biologicalFatherId || '')) return;
      const biologicalFatherOccurrence = getPreferredSourceParentOccurrence(biologicalFatherId, childId);
      if (!biologicalFatherOccurrence) return;
      const biologicalFatherNode = biologicalFatherOccurrence.node;
      const sourceAnchor = biologicalFatherOccurrence.sourceAnchor;
      if (!sourceAnchor) return;
      const startX = sourceAnchor.x;
      const startY = sourceAnchor.y;
      const endX = getChildBranchTargetX(Number(node.x || 0));
      const endY = Number(node.y || 0) + rowH / 2;
      if (!Number.isFinite(startX) || !Number.isFinite(startY) || !Number.isFinite(endX) || !Number.isFinite(endY)) return;
      const mergePoint = findAdoptionMergePoint(childId, startX, startY, endX, endY);
      // Only CBR profiles use a separate column between aligned household stems.
      // In Jiāpu keep the mini-program's continuous axis through 入嗣 and 出嗣.
      const separateColumns = child.cbrPersonId && mergePoint.alignedStem && lines.some(line => line.type === 'stem' && !line.isDashed
        && line.parentRenderKey === (biologicalFatherNode.renderKey || biologicalFatherId)
        && nearlySame(line.x, startX) && spansValue(startY, line.y, line.y + line.h));
      if (separateColumns && !nearlySame(startY, mergePoint.y)) {
        const transportX = separateTransportX(startX, startY, mergePoint.y);
        addTransportBranch(startX, transportX, startY);
        addTransportStem(transportX, startY, mergePoint.y);
        addTransportBranch(transportX, mergePoint.x, mergePoint.y);
        return;
      }
      addTransportStem(startX, startY, mergePoint.y);
      if (nearlySame(mergePoint.y, endY)) addTransportBranch(startX, mergePoint.x, endY);
    });
  };
  addTimelineAdoptionCrossLinks();

  // Draw references after packing. Never move nodes or existing junctions here.
  const gaps = [];
  const seenClaims = new Set();
  for (const lower of nodes) {
    const person = db.people[lower.id];
    for (const claim of person.ancestorClaims || []) {
      const upper = occurrencesById.get(claim.ancestorId)?.[0];
      const key = claim.ancestorId + '>' + lower.id + ':' + claim.generationGap;
      if (!upper || upper.id === lower.id || seenClaims.has(key)) continue;
      seenClaims.add(key);
      gaps.push({upper,lower,claim,label:descentTerm(claim.generationGap,person.gender)});
    }
  }
  for (const {upper,lower,claim,label} of gaps) {
    const meta = {isDashed:true,isDescentGap:true,ancestorId:upper.id,descendantId:lower.id,
      generationGap:claim.generationGap,claimStatus:claim.status};
    const ax = upper.x + TRUNK_OFFSET;
    // End the horizontal stroke at the middle of the left box edge, with
    // room for the relationship above its final dashes.
    const bx = lower.x + (showTimeline ? TIMELINE_YEAR_EDGE_INSET : 0);
    const by = lower.y + rowH / 2;
    const below = lower.y >= upper.y;
    const ay = upper.y + (below ? rowH : 0);
    const lead = gapLead(label);
    let elbow = ax;
    if (bx - ax < lead || Math.abs(lower.y - upper.y) < rowStep) {
      // Backtrack through the inter-row gap for overlapping lifespans.
      elbow = bx - lead;
      const turnY = ay + (below ? 1 : -1) * rowStep / 2;
      lines.push({...meta,type:'stem',x:ax,y:Math.min(ay,turnY),h:Math.abs(ay-turnY)});
      lines.push({...meta,type:'branch',x:Math.min(elbow,ax),y:turnY,w:Math.abs(ax-elbow)});
      lines.push({...meta,type:'stem',x:elbow,y:Math.min(turnY,by),h:Math.abs(by-turnY)});
    } else {
      lines.push({...meta,type:'stem',x:ax,y:Math.min(ay,by),h:Math.abs(ay-by)});
    }
    lines.push({...meta,type:'branch',x:elbow,y:by,w:bx-elbow,gapLabel:label});
    maxD = Math.max(maxD,Math.ceil(Math.max(upper.x,lower.x)/INDENT_W)+1);
  }
  if (gaps.length) maxRow = Math.max(...nodes.map(n=>n.y / rowStep));

  if (!showTimeline && nodes.length > 0) {
    // Keep overflowing annotations reachable when scrolling and exporting.
    const nodesRight = Math.max(...nodes.map(node => (node.x || 0) + Math.max(
      node.w,
      getTimelineLabelOccupancyWidth(node, db.people[node.id], node.adoptionSuffix) + 32
    )));
    maxR = Math.max(maxR, nodesRight + 150);
  }
  if (showTimeline && nodes.length > 0) {
    nodes.forEach(node => {
      // Keep the lifespan's dates separate from label/box geometry. Export
      // relevance must not treat a long annotation as additional years.
      node.timelineStartYear = getTimelineYear(node.id);
      node.timelineEndYear = getTimelineBoxEndYear(db.people[node.id], getBYear(db, node.id));
      maxR = Math.max(
        maxR,
        Number(node.x || 0) + Math.max(node.w || TIMELINE_YEAR_EDGE_W,
          getTimelineLabelOccupancyWidth(node, db.people[node.id], node.adoptionSuffix)) + TIMELINE_EDGE_PAD
      );
    });
  }

  const currentYearLineMinHeight = shouldShowCurrentYear
    ? (CURRENT_YEAR - startYear + 20) * PX_PER_YEAR + 200
    : 0;
  const minHeight = Math.max((maxRow * rowStep) + rowH + 400, currentYearLineMinHeight);

  if (!showTimeline) {
    // Standard ruler blocks: left boundary aligns with node left edge;
    // the block midpoint aligns with the expand/collapse trunk line.
    const generationsToShow = Math.max(maxD, 3);
    for (let i = 0; i < generationsToShow; i++) {
      rulerTicks.push({
        x: 40 + i * INDENT_W,
        label: (i + 1) + '世',
        type: 'standard',
        tone: i % 2,
        isLast: i === generationsToShow - 1
      });
    }
  }
  if (showTimeline) {
    timelineEventsWithLabelPositions.forEach(event => {
      const rect = getTimelineRangeRect(event.startYear, event.endYear, startYear);
      timelineEventBands.push({
        id: event.id,
        label: event.label,
        x: rect.x,
        w: rect.w,
        edgeInset: 0,
        edgeMarkWidth: TIMELINE_YEAR_EDGE_W,
        hideRightEdge: shouldHideTimelineEventRightEdge(event),
        startYear: event.startYear,
        endYear: event.endYear,
        tone: event.tone,
        isCurrentYear: !!event.isCurrentYear,
        labelLane: event.labelLane || 0,
        labelOffsetX: event.labelOffsetX || 0,
        labelColor: event.labelColor || getTimelineEventLabelColor(event)
      });
    });
  }
  const finalMaxR = showTimeline
    ? Math.max(
      maxR,
      shouldShowCurrentYear ? currentYearLineX + (TIMELINE_TRAIL_YEARS * PX_PER_YEAR) + TIMELINE_EDGE_PAD : 0,
      getTimelineYearMarkRightX(maxEventYear, startYear) + TIMELINE_EDGE_PAD
    )
    : maxR + 150;

  const cycleYears = config.timelineCycleYears !== undefined
    ? config.timelineCycleYears : (db.viewOptions || {}).timelineCycleYears;
  const timelineCycleBands = showTimeline ? buildTimelineCycleBands(startYear, finalMaxR, PX_PER_YEAR, cycleYears) : [];
  // Ruler labels and major marks share the boundaries of the selected bands.
  if (showTimeline) timelineCycleBands.filter(band => band.markX >= 0).forEach(band => {
    rulerTicks.push({
      x: band.markX - 40 - PX_PER_YEAR / 2,
      label: band.startYear,
      type: band.isMajor ? 'major' : 'minor',
      isJiazi: band.isJiazi,
      isCentury: !!band.isCentury,
      isMajor: band.isMajor,
      isCurrentYear: shouldShowCurrentYear && band.startYear === CURRENT_YEAR
    });
  });

  return {
    nodes,
    lines,
    rulerTicks,
    timelineEventBands,
    timelineCycleBands,
    maxR: finalMaxR,
    maxH: minHeight,
    currentYearLineX,
    currentYear: CURRENT_YEAR,
    timelineStartYear: startYear,
    timelineYearWidth: PX_PER_YEAR
  };
}

export { buildReignBands, descentTerm, calculateLayout, prepareLayout, formatHometown, getHometownDisplay, getTreeDisplayName, getTreeDisplayParts, getTitleAtYear, getTitleTransitions };
