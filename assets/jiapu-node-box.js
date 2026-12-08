import {lifespan, titlePeriods} from './cbr-family-timeline.js';

// Design units (rpx) from the Jiāpu timeline renderer. The browser converts
// these to CSS pixels using the same 750-unit reference viewport.
export const jiapuNode = Object.freeze({
  height: 48, rowStep: 56, yearWidth: 6, edge: 2,
  iconBox: 48, iconSize: 18, spouseIconSize: 26,
  labelLeft: 50, hometownNudge: -8,
  rulerHeight: 64,
});

const yearText = year => year === null ? '' : String(year <= 0 ? year - 1 : year);
const titlesOf = name => name?.title || '';
const qualifiedTitle = name => {
  const title = titlesOf(name);
  if (!title || !name.dynasty || /^[[(（［]/.test(title)) return title;
  return '[' + name.dynasty + ']' + (title.startsWith(name.dynasty) ? title.slice(name.dynasty.length).trimStart() : title);
};

function hometownOf(person) {
  return person?.jiguan?.[0]?.trim().replace(/\s+/g, '') || '';
}

function shortenHometown(place) {
  const county = place.match(/[府州郡]([^府州郡]+)$/)?.[1] || place;
  const bare = county.replace(/[縣县]$/, '');
  return bare.length > 1 ? bare : county;
}

function treeAddendum(text) {
  let width = 0;
  let result = '';
  for (const character of text) {
    width += /\p{Script=Han}/u.test(character) ? 1 : .5;
    if (width > 8) break;
    result += character;
  }
  return result;
}

function ordinal(value) {
  const numerals = '零一二三四五六七八九';
  if (!Number.isInteger(value) || value < 1 || value > 99) return '';
  if (value < 10) return numerals[value];
  const tens = Math.floor(value / 10);
  return (tens === 1 ? '' : numerals[tens]) + '十' + (value % 10 ? numerals[value % 10] : '');
}

export function nodeLabel(person, treeParent, father) {
  const sourceLabel = person.label || person.heading || '';
  const note = /（([^（）]+)）$/.exec(sourceLabel);
  const heading = person.heading || sourceLabel;
  const names = person.name || {};
  let title = qualifiedTitle(names);
  const leading = /^(?:\[([^\]]+)\]|\(([^)]+)\)|（([^）]+)）|［([^］]+)］)/.exec(title);
  if (leading && treeParent) {
    const prefix = leading.slice(1).find(Boolean);
    const other = qualifiedTitle(treeParent.name);
    if ([other, other.replace(/^[\[（(［]/, '')].some(label => label.startsWith(prefix))) {
      title = title.slice(leading[0].length).trimStart();
    }
  }
  const clan = names.surname && !names.ming && sourceLabel.startsWith(names.surname + '氏')
    ? names.surname + '氏' : '';
  const personal = names.full_name || names.clan_style || clan || (names.surname || '') + (names.ming || '')
    || (note && heading.endsWith(note[0]) ? heading.slice(0, -note[0].length) : heading);
  const origin = hometownOf(person);
  const hometown = origin && origin !== hometownOf(father) ? '〔' + shortenHometown(origin) + '〕' : '';
  const order = person.birth_order;
  const rank = ['sons_of_parent','daughters_of_parent','children_of_parent'].includes(order?.scope) ? ordinal(order.ordinal) : '';
  const repeatedTitle = (names.dynasty || '') + titlesOf(names);
  const addendum = note && !['本卷未名','本卷稱呼',titlesOf(names),repeatedTitle].includes(note[1])
    ? treeAddendum(note[1]) : '';
  const {birth, death} = lifespan(person);
  return {title, personal, hometown, rank, addendum,
    mutedAddendum: Boolean(note && addendum.length < note[1].length),
    life: birth === null && death === null ? '' : (yearText(birth) || '?') + '～' + yearText(death)};
}

export function nodeSpan(person, proposedBirth = null) {
  const {birth, death} = lifespan(person);
  const periods = titlePeriods(person).filter(period => death === null || period.start <= death)
    .map(period => ({...period, end: death === null ? period.end : Math.min(period.end, death)}));
  const firstHolding = Math.min(...periods.map(period => period.start));
  const lastHolding = Math.max(...periods.map(period => period.end));
  const anchored = birth !== null || death !== null || periods.length > 0 || proposedBirth !== null;
  // Layout-only bounds. Keep the authoritative dates in the profile and in
  // nodeLabel, including the question mark / open end for a partial date.
  const start = birth ?? Math.min(death === null ? Infinity : death - 60, firstHolding - 2);
  const leftYear = Number.isFinite(start) ? start : proposedBirth ?? 0;
  const endYear = death ?? Math.max(leftYear + 80, lastHolding);
  const fade = death === null;
  const width = Math.max(jiapuNode.edge, (endYear - leftYear) * jiapuNode.yearWidth + (fade ? 0 : jiapuNode.edge));
  return {anchored, leftYear, endYear, width, fadeFrom:fade ? 70 * jiapuNode.yearWidth / width * 100 : null, periods};
}

// Place profiles with no year relative to their recorded close family, using
// Jiāpu's spouse alignment and 25-year generational fallback. These positions
// are layout-only and do not enter the date text or the CBR record.
export function nodeSpans(rows, edges) {
  const spans = new Map(rows.map(person => [person.id, nodeSpan(person)]));
  const relatives = new Map(rows.map(person => [person.id, {parent:[], child:[], spouse:[]}]));
  for (const {from, to, type, tentative} of edges) {
    if (type === 'spouse') {
      relatives.get(from).spouse.push(to);
      relatives.get(to).spouse.push(from);
    } else if (type === 'parent' && !tentative) {
      relatives.get(from).child.push(to);
      relatives.get(to).parent.push(from);
    }
  }
  const anchors = ids => ids.map(id => spans.get(id)).filter(span => span.anchored).map(span => span.leftYear);
  const place = person => {
    const {spouse, parent, child} = relatives.get(person.id);
    const partners = anchors(spouse);
    const parents = anchors(parent);
    const children = anchors(child);
    const parentYear = parents.length ? Math.max(...parents) : null;
    const childYear = children.length ? Math.min(...children) : null;
    if (parentYear !== null && childYear !== null && childYear - parentYear >= 26) {
      return Math.round((parentYear + childYear) / 2);
    }
    if (partners.length) return partners[0];
    if (parentYear !== null) return parentYear + 25;
    if (childYear !== null) return childYear - 25;
    return null;
  };
  let remaining = rows.filter(person => !spans.get(person.id).anchored);
  while (remaining.length) {
    const pending = [];
    const additions = remaining.flatMap(person => {
      const year = place(person);
      if (year === null) {
        pending.push(person);
        return [];
      }
      return [[person.id, nodeSpan(person, year)]];
    });
    if (!additions.length) break;
    for (const [id, span] of additions) spans.set(id, span);
    remaining = pending;
  }
  return spans;
}

const rankColors = {
  皇帝: ['rgba(255,228,119,0.72)', '#ffd400'],
  太上皇: ['rgba(255,228,119,0.42)', '#ffe773'],
  太子:'#29c2b8', 攝政王:'#29c2b8', 皇太弟:'#29c2b8', 皇太孫:'#29c2b8',
  太皇太后:'#efbe85', 皇太后:'#efbe85', 太后:'#efbe85', 皇后:'#e9a85c',
  貴妃:'#f3cfa5', 妃:'#f6dcbe', 公主:'#f5abc9',
  王:'#70e1d9', 親王:'#70e1d9', 郡王:'#a2ebe6', 公:'#a4c9e8', 國公:'#a4c9e8', 郡公:'#c9e0f2',
  侯:'transparent', 伯:'transparent', 子:'transparent', 男:'transparent', 嬪:'transparent',
};
function titleColor({title, kind}) {
  const suffix = /(?:太皇太后|皇太后|太后|太上皇|皇帝|帝|皇后|攝政王|皇太弟|皇太孫|太子|公主|貴妃|妃|嬪|國公|郡公|郡王|親王|王|公|侯|伯|子|男)$/.exec(title)?.[0];
  const rank = suffix === '帝' ? '皇帝' : suffix || {imperial_rank:'皇帝',royal_rank:'王',noble_rank:'侯'}[kind];
  const color = rankColors[rank] || 'transparent';
  return Array.isArray(color) ? color : [color, color];
}

export function nodeTitleMarks(span) {
  const marks = span.periods.map(period => ({...period, colors:titleColor(period)}))
    .filter(period => period.colors[0] !== 'transparent' && period.end >= span.leftYear);
  const points = new Set(marks.filter(({start, end}) => start === end).map(({start}) => start));
  const starts = new Set(marks.map(({start}) => start));
  const x = year => (year - span.leftYear) * jiapuNode.yearWidth;
  const edge = jiapuNode.edge;
  return marks.flatMap(period => {
    const point = period.start === period.end;
    const left = Math.max(0, x(period.start) + (!point && points.has(period.start) ? edge : 0));
    const limit = span.width - (!point && span.fadeFrom === null ? edge : 0);
    const right = Math.min(limit, x(period.end) + (point || !starts.has(period.end) ? edge : 0));
    if (right <= left) return [];
    return [{
      ...period, left, width:right - left, point,
      overlaysEnd:point && span.fadeFrom === null && right > span.width - edge,
      rightCap:!point && !starts.has(period.end) && (span.fadeFrom !== null || right < span.width - edge),
    }];
  });
}

export function nodeIcon(width, spouse, branch) {
  const type = spouse ? (branch === 'expand' ? 'link-filled' : 'link')
    : branch === 'expand' ? 'plus' : branch === 'collapse' ? 'minus' : 'leaf';
  return {
    type, boxLeft: Math.min(0, (width - jiapuNode.iconBox) / 2),
    size: spouse ? jiapuNode.spouseIconSize : jiapuNode.iconSize,
    dot: !spouse && width < jiapuNode.iconBox ? Math.max(2, Math.min(6, width - 4)) : 0,
  };
}
