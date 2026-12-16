import {escapeHTML as h} from './core.js';
import {t,ui} from './i18n.js';
import {getEventColors} from './jiapu/layout/event-colors.js';
import {nextYear,validYear} from './jiapu-as-of.js';
import {publishedYear} from './jiapu/layout/cbr-tree.js';

const honour = {posthumous_naming:'諡',posthumous_enfeoffment:'追封',posthumous_grant:'贈'};
const other = {burial:'葬',noble_title_restoration:'復爵',noble_title_succession:'嗣爵',
  noble_state_abolition:'國除',office_restoration:'復官',office_non_reinstatement:'未復官',
  diplomatic_service:'出使',recruitment:'徵召'};
const prefixes = {zi:'字',hao:'號',former_zi:'本字',former_ming:'初名',xiaoming:'小名',xiaozhi:'小字'};
const yearText = n => n < 0 ? t('{year} BCE',{year:-n}) : String(n);
const nameText = values => Object.entries(values).map(([k,v]) => (prefixes[k] || '') + v).join(' ');

export function eventColor(event) {
  const color = getEventColors(event,true).edge;
  return /^#[0-9a-f]{6}$/i.test(color) ? color : '#d6dde1';
}

function changeLabel(before,after) {
  const kind = Object.hasOwn(after,'ming') ? '改名' : {zi:'改字',hao:'改號',surname:'改姓'}[Object.keys(after)[0]];
  return (kind || '') + ' ' + nameText(before) + ' → ' + nameText(after);
}

export function profileRows(p,profile) {
  const rows = [];
  function add(start,label,options = {}) {
    const end = options.end ?? start;
    rows.push({start:validYear(start) ? start : null,end:validYear(end) ? end : null,label,
      color:'#88969f',order:2,...options});
  }
  for (const [kind,value,place,order] of [['birth',p.bYear,p.bPlace,0],['death',p.dYear,p.dPlace,5]]) {
    const dates = profile.life?.[kind] || [];
    const ownDate = dates.length === 1 ? dates[0] : null;
    const date = kind === 'birth' ? p.bDate : p.dDate;
    if (!value && !date && !place && !ownDate) continue;
    const derived = kind === 'birth' && dates.some(d => d.status === 'editorial_derivation') &&
      value === publishedYear(dates);
    add(Number(value),[t(kind === 'birth' ? 'Birth' : 'Death'),place].filter(Boolean).join(' '),
      {order,derived,note:date || (!value || value === publishedYear(dates) ? ownDate?.source_date : '')});
  }

  const covered = new Set();
  for (const row of profile.name_changes || []) {
    for (const [field,value] of Object.entries(row.before)) covered.add(field + ':' + value);
    add(row.year,changeLabel(row.before,row.after),{order:1,color:eventColor({name:'改名'}),
      evidence:row.evidence, note:row.source_term, reference:row.reference,
      basis:row.basis + (row.display_title?.basis || '')});
  }
  // A period start can be an attestation without a recorded renaming.
  for (const row of profile.name_periods || []) {
    if (profile.name_changes?.some(r => r.year === row.from && r.after[row.field] === row.value)) continue;
    const end = validYear(row.to) ? nextYear(row.to,-1) : row.from;
    add(row.from,nameText({[row.field]:row.value}),{order:1,note:row.source_term,
      evidence:[row],basis:row.basis,end});
  }
  for (const alias of profile.aliases || []) {
    const field = {former_ming:'ming',former_zi:'zi',former_hao:'hao'}[alias.type];
    if (!field || covered.has(field + ':' + alias.value)) continue;
    const values = field === 'ming' ? [profile.name?.ming] :
      (profile.aliases || []).filter(a => a.type === field).map(a => a.value);
    const current = values.length === 1 && values[0] !== alias.value && values[0];
    add(null,current ? changeLabel({[field]:alias.value},{[field]:current}) :
      alias.source_form || nameText({[alias.type]:alias.value}),{order:1});
  }
  for (const row of profile.person_events || []) {
    add(row.year,[row.kind || other[row.type],row.title].filter(Boolean).join(' '),
      {order:row.type === 'burial' ? 7 : 3,evidence:[row],note:row.date});
  }
  for (const row of profile.posthumous_events || []) {
    add(row.year,(honour[row.mode] || '') + row.title,{order:6,evidence:[row],
      color:eventColor({name:'追'}),note:row.source_term});
  }
  for (const event of p.events || []) {
    if (event.holdingMode || event.nameChange) continue;
    // Local event forms store only the editable fields. Avoid duplicating
    // the source-linked events when an edited list contains the same row.
    if (event.name === '改名' && profile.name_changes?.some(r => r.year === event.startYear) &&
        (!event.title || event.title === event.name)) continue;
    if (event.posthumous && profile.posthumous_events?.some(r =>
      r.year === event.startYear && r.title === event.title)) continue;
    const title = (event.title || '').replace(/^\[([^\]]+)\]/,'$1');
    const label = event.posthumous ? (/帝$|^(追|贈|諡)/.test(title) ? title : '追' + title)
      : title && title !== event.name ? title : event.name;
    const kind = event.name === '皇帝' ? t('Reign') :
      (!event.posthumous && !label.endsWith(event.name) ? event.name : '');
    add(event.startYear,label,{order:event.posthumous ? 6 : 2,end:event.endYear,
      color:eventColor(event),kind,passages:event.passages});
  }
  return rows.sort((a,b) => (a.start ?? Infinity) - (b.start ?? Infinity) || a.order-b.order);
}

function evidenceLinks(row) {
  const links = (row.evidence || []).filter(e => e.paragraph_id).map((e,i) => {
    const query = new URLSearchParams({work:e.work_id,book:e.book_id,chapter:e.chapter_id,passage:e.paragraph_id});
    return '<a href="reader.html#' + h(query.toString()) + '">' + ui('Sources') +
      (row.evidence.length > 1 ? ' ' + (i+1) : '') + '</a>';
  });
  for (const [i,id] of (row.passages || []).entries()) links.push(
    '<a href="shiji.html#chapter=6&passage=' + encodeURIComponent(id) + '">史記 ' + (i+1) + '</a>');
  const date = h(row.note || '');
  const detail = row.reference?.startsWith('https://') ? '<a href="' + h(row.reference) + '">' + date + '</a>' : date;
  return [detail,...links,row.basis ? '<small>' + h(row.basis) + '</small>' : ''].filter(Boolean).join(' ');
}

function eventItem(row) {
  const date = y => '<button type="button" data-at-year="' + y + '">' + h(yearText(y)) + '</button>';
  const time = row.start ? (row.derived ? '約' : '') + date(row.start) +
    (row.end && row.end !== row.start ? '–' + date(row.end) : '') : '';
  const label = h(row.label) + (row.kind ? '<small>' + h(row.kind) + '</small>' : '');
  const sources = evidenceLinks(row);
  const body = sources ? '<details><summary>' + label + '</summary><div>' + sources + '</div></details>' :
    '<span>' + label + '</span>';
  const range = row.start ? ' data-from="' + row.start + '" data-to="' + row.end + '"' : '';
  return '<li style="--event:' + row.color + '"' + range + '><span class="jp-when">' + time +
    '</span><i aria-hidden="true"></i>' + body + '</li>';
}

export function eventTimeline(p,profile) {
  const rows = profileRows(p,profile);
  const dated = rows.filter(r => r.start), undated = rows.filter(r => !r.start);
  const list = items => '<ol>' + items.map(eventItem).join('') + '</ol>';
  return '<section class="jp-events"><header><h3>' + ui('Personal events') + '</h3>' +
    '<button type="button" data-panel="add">＋' + ui('Event') + '</button></header>' +
    (dated.length ? list(dated) : '') +
    (undated.length ? '<h4>' + ui('Date unknown') + '</h4>' + list(undated) : '') + '</section>';
}
