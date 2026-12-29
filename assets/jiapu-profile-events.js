import {escapeHTML as h} from './core.js';
import {sourcePassageURL} from './corpus-reader.js';
import {nativeTableURL} from './native-table-links.js';
import {collectionKeys,undatedEvents,datedAttestations} from './jiapu-event-index.js';
import {compactYears} from './year-display.js';
import {t,ui} from './i18n.js';
import {getEventColors,normalizeEventColorName} from './jiapu/layout/event-colors.js';
import {nextYear,validYear} from './jiapu-as-of.js';
import {publishedYear} from './jiapu/layout/cbr-tree.js';
import {dateDetail,vitalDate} from './event-date.js';
import {ageNumeral,calculatedAge,yearCycle} from './year-display.js';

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

// Group by the event's rank, independently of its fief and its palette.
// A regency, adoption or posthumous honour can also contain the word 王.
export function eventGroup(event) {
  if (event.posthumous || event.isPosthumous) return null;
  const name = normalizeEventColorName(event.name);
  if (/^(追|贈|赠|諡|谥|改谥)/u.test(name)) return null;
  if (/^(入嗣|出嗣|嗣子)/u.test(name)) return event.name;
  if (name === '摄政王') return '攝政王';
  if (name === '天王') return '天王';
  if (name.endsWith('郡王')) return '郡王';
  if (name.endsWith('王')) return '王';
  if (name.endsWith('郡公')) return '郡公';
  if (name.endsWith('国公')) return '國公';
  if (name.endsWith('公')) return '公';
  if (name.endsWith('公主')) return '公主';
  if (name.endsWith('太子')) return '太子';
  if (name === '皇太孙') return '皇太孫';
  if (name.endsWith('贵妃')) return '貴妃';
  if (name.endsWith('嫔')) return '嬪';
  return event.name;
}

function changeLabel(before,after) {
  return Object.keys(after).map(k => ({ming:'初名',zi:'本字',hao:'初號',surname:'本姓'}[k] || '') +
    before[k] + '，後改' + (k === 'surname' ? '姓' : '') + '為' + after[k]).join('，');
}

function changeNotice(row) {
  const {time,description,restoration} = row.occasion || {};
  const parts = [time,description];
  const f = row.after;
  if (f.surname) parts.push('改姓' + f.surname);
  if (f.ming) parts.push((restoration ? '復名' : row.order > 1 ? '又改名' : '改名') + f.ming);
  if (f.zi) parts.push((f.ming ? '字' : '改字') + f.zi);
  if (f.hao) parts.push((f.ming ? '號' : '改號') + f.hao);
  return parts.filter(Boolean).join('，');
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
    const published = publishedYear(dates);
    const same = String(value || '') === published;
    const index = same ? dates.findIndex(d => d.choice !== 'alternative' &&
      publishedYear([d]) === published && (published || dates.length === 1)) : -1;
    const ownDate = dates[index];
    const sample = kind === 'birth' && !dates.length && profile.sampleBirth &&
      Number(value) === profile.sampleBirth[0] ? profile.sampleBirth[1] : '';
    const evidence = profile.timeline_sources?.[kind+index];
    const date = kind === 'birth' ? p.bDate : p.dDate;
    if (!value && !date && !place && !ownDate) continue;
    const derived = kind === 'birth' && dates.some(d => d.status === 'editorial_derivation') &&
      value === publishedYear(dates);
    add(Number(value),t(kind === 'birth' ? 'Birth' : 'Death') + (place ? '於' + place : ''),
      {order,derived,vital:kind,when:vitalDate(p,profile,kind),evidence,sample,collection:collectionKeys[profile.id],
       note:date || compactYears(ownDate?.source_date),local:!!(date || place || (!same && !sample && value))});
  }

  for (const row of undatedEvents[profile.id] || []) {
    add(null,row.label,{evidence:row.evidence});
  }
  for (const row of datedAttestations[profile.id] || []) {
    const evidence=row.table_id?[row,{...row,table_cell_id:row.year_cell_id}]:[row];
    add(row.year,row.label,{note:row.source_year,evidence});
  }
  const covered = new Set(), linked = new Set();
  for (const row of profile.name_changes || []) {
    for (const [field,value] of Object.entries(row.before)) covered.add(field + ':' + value);
    // Only combine an explicitly linked occasion with its exact dated title.
    const reason = row.occasion;
    const matching = reason?.event_kind && p.events?.find(e => !e.posthumous &&
      e.startYear === row.year && e.name === reason.event_kind && e.title === reason.event_title);
    if (matching) linked.add(matching);
    add(row.year,changeNotice(row),{order:1,color:eventColor(matching || {name:'改名'}),
      end:matching?.endYear ?? row.year, former:nameText(row.before),band:matching,
      evidence:[...(row.evidence || []),...(matching?.evidence || [])], note:row.source_term, reference:row.reference,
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
      alias.source_form || nameText({[alias.type]:alias.value}),{order:1,
        evidence:profile.timeline_sources?.[alias.type+':'+alias.value]});
  }
  for (const row of profile.person_events || []) {
    if (row.type === 'title_start' && p.events?.some(e => !e.posthumous && !e.id?.startsWith('local-') && e.startYear === row.year &&
        e.title?.replace(/^\[[^\]]+\]/u,'') === row.title)) continue;
    const spouse = row.spouse_id && profile.family?.spouses?.find(r => r.id === row.spouse_id);
    const partner = spouse?.label?.match(/〔([^，〕]*公主)/u)?.[1] || spouse?.label?.split(/[（〔]/u)[0];
    const label = row.type === 'marriage' ? (partner ? '與' + partner + '成婚' : '成婚')
      : [row.kind || other[row.type],row.title].filter(Boolean).join(' ');
    const wedding = row.type === 'marriage';
    const evidence = [row];
    const study = wedding && row.study;
    if (study) evidence.push({url:study.url,label:study.author + '〈' + study.title + '〉' + study.publication});
    if (wedding && row.alternative)
      evidence.push({...row.alternative,note:'異文「' + row.alternative.source_term + '」'});
    add(row.year,label,{order:row.type === 'burial' ? 7 : 3,evidence,note:row.date,estimatedDate:false,
      when:wedding && !row.year ? row.date : dateDetail(row.date)});
  }
  for (const row of profile.posthumous_events || []) {
    add(row.year,(honour[row.mode] || '') + row.title,{order:6,evidence:[row],honour:true,
      color:eventColor({name:'追'}),note:row.source_term,when:dateDetail(row.source_term)});
  }
  for (const event of p.events || []) {
    if (event.holdingMode || event.nameChange || linked.has(event)) continue;
    // Local event forms store only the editable fields. Avoid duplicating
    // the source-linked events when an edited list contains the same row.
    if (event.name === '改名' && profile.name_changes?.some(r => r.year === event.startYear) &&
        (!event.title || event.title === event.name)) continue;
    if (event.posthumous && profile.posthumous_events?.some(r =>
      r.year === event.startYear && r.title === event.title)) continue;
    const title = (event.title || '').replace(/^\[([^\]]+)\]/,'$1');
    const label = event.posthumous ? (/帝$|^(追|贈|諡)/.test(title) ? title : '追' + title)
      : title && title !== event.name ? title : event.name;
    const notice = event.name === '太子' && label === '太子' && !event.id?.startsWith('local-') ? '皇太子' : label;
    const start = !event.posthumous && !event.id?.startsWith('local-') && profile.person_events?.find(r =>
      r.type === 'title_start' && r.year === event.startYear && event.title?.replace(/^\[[^\]]+\]/u,'') === r.title);
    const evidence = event.evidence || profile.timeline_sources?.[event.cbrHoldingId];
    add(event.startYear,notice,{order:event.posthumous ? 6 : 2,
      when:event.startDate || event.evidence?.find(r=>r.start_date)?.start_date || dateDetail(start?.date),
      end:event.endYear,color:eventColor(event),passages:event.passages,band:event,honour:!eventGroup(event),
      sample:event.source,collection:event.collection,local:event.id?.startsWith('local-'),
      evidence:start ? [start,...(evidence || [])] : evidence});
  }
  return rows.sort((a,b) => (a.start ?? Infinity) - (b.start ?? Infinity) || a.order-b.order);
}

function evidenceLinks(row) {
  const links = (row.evidence || []).map((e,i) => {
    if (e.revision && e.page && e.line) {
      const title = e.page.replace(' (維基文庫點校本)/',' · ');
      return '<a href="https://zh.wikisource.org/w/index.php?oldid=' + encodeURIComponent(e.revision) +
        '">' + h(title) + '</a>（原始碼第' + h(e.line) + '行' +
        (e.heading ? '，年題第' + h(e.heading) + '行' : '') +
        (e.month_line ? '，月分見第' + h(e.month_line) + '行' : '') + '）';
    }
    if (e.url?.startsWith('https://')) return '<a href="' + h(e.url) + '">' + h((e.publication||e.label).replace(/(\d{4})年(\d+)月(\d+)日/g,'$1.$2.$3')) + '</a>';
    const url = e.table_cell_id ? nativeTableURL(e) : e.paragraph_id && sourcePassageURL(e);
    return url ? '<a href="' + h(url) + '">' + ui('Sources') +
      (row.evidence.length > 1 ? ' ' + (i+1) : '') + '</a>' : '';
  }).filter(Boolean);
  if (row.sample && !links.length) {
    const id = row.sample.split('/')[1];
    links.push(row.collection ? '<a href="collections.html#' + encodeURIComponent(row.collection) +
      '/' + encodeURIComponent(id) + '">家譜史例</a>' : '家譜史例 ' + h(row.sample));
  }
  if (row.local) links.push(ui('Local copy'));
  for (const [i,id] of (row.passages || []).entries()) links.push(
    '<a href="shiji.html#chapter=6&passage=' + encodeURIComponent(id) + '">史記 ' + (i+1) + '</a>');
  const date = h(row.note || '');
  const detail = row.reference?.startsWith('https://') ? '<a href="' + h(row.reference) + '">' + date + '</a>' : date;
  const period = !row.band && row.start && row.end !== row.start ? h(yearText(row.start)) + '–' + dateButton(row.end) : '';
  return [period,detail,...links,row.former ? '<small>原稱' + h(row.former) + '</small>' : '',
    ...(row.evidence || []).filter(e=>e.note).map(e=>'<small>'+h(e.note)+'</small>'),
    row.basis ? '<small>' + h(row.basis) + '</small>' : ''].filter(Boolean).join(' ');
}

const dateButton = y => '<button type="button" data-at-year="' + y + '">' + h(yearText(y)) + '</button>';

function eventItem(row, estimatedYear) {
  const prefix = row.estimatedDate && !estimatedYear ? '約' : '';
  const when = row.when || prefix ? '<span class="jp-event-date">' + prefix + h(row.when || '') + '</span>' : '';
  const status = (row.sample && !row.evidence?.length ? '<small class="jp-pending">待考</small>' :
      row.evidence?.some(e=>e.scope==='disputed') ? '<small class="jp-pending">異說</small>' :
      row.evidence?.length && row.evidence.every(e=>e.scope==='start') ? '<small class="jp-pending">僅始期</small>' :
      row.evidence?.some(e=>e.scope==='event_only') ? '<small class="jp-pending">繫年待考</small>' : '');
  const sources = evidenceLinks(row);
  if (row.band && row.start && !row.honour) {
    const kind = eventGroup(row.band);
    const title = row.label === '皇太子' ? row.label : (row.band.title || row.band.name).replace(/^\[([^\]]+)\]/,'$1');
    const caption = row.label.includes(title) ? title : row.label;
    const at = row.label.indexOf(caption);
    const chip = '<button type="button" class="jp-band" data-band="' + h(kind) +
      '" aria-pressed="true" title="顯示或隱藏全樹的「' + h(kind) + '」色帶" style="--band:' + row.color +
      '">' + h(caption) + '</button>';
    const text = h(row.label.slice(0,at)) + chip + h(row.label.slice(at+caption.length));
    return '<div class="jp-band-row">' + when + text + status + (sources ?
      '<details><summary aria-label="' + h(row.label) + ' ' + ui('Sources') + '"></summary><div>' +
      sources + '</div></details>' : '') + '</div>';
  }
  const text = h(row.label) + (/[。！？]$/u.test(row.label) ? '' : '。');
  const label = when + (row.honour ? '<span class="jp-honour">' + text + '</span>' : text) + status;
  return sources ? '<details><summary>' + label + '</summary><div>' + sources + '</div></details>' :
    '<span>' + label + '</span>';
}

function annualEntry(p,year,items,derived) {
  const birth = items.some(r => r.vital === 'birth');
  const death = items.some(r => r.vital === 'death');
  const alive = items.some(r => r.order < 6) && (!p.dYear || year <= Number(p.dYear));
  const age = year && alive && (death && p.age ? p.age : !p.layoutBirth && calculatedAge(p.bYear,year));
  const aged = age && /^[約约~]?\d+$/.test(String(age)) ?
    '<span>' + (derived && !birth && !(death && p.age) ? '約' : '') + h(ageNumeral(age)) + '歲</span>' : '';
  const estimated = items.every(r=>r.estimatedDate);
  const heading = year ? '<div class="jp-when">' + (estimated || (derived && birth) ? '約' : '') + dateButton(year) +
    '<span>' + yearCycle(year) + '</span>' + aged + '</div>' : '';
  const range = year ? ' data-from="' + year + '" data-to="' + Math.max(...items.map(r => r.end)) + '"' : '';
  const color = items.find(r=>r.color !== '#88969f')?.color || items[0].color;
  return '<li style="--event:' + color + '"' + range + '><i aria-hidden="true"></i><div>' + heading +
    '<div class="jp-notices">' + items.map(row=>eventItem(row,estimated)).join('') + '</div></div></li>';
}

export function eventTimeline(p,profile) {
  const rows = profileRows(p,profile);
  const dated = new Map(), undated = [];
  for (const row of rows) {
    if (!row.start) { undated.push(row); continue; }
    if (!dated.has(row.start)) dated.set(row.start,[]);
    dated.get(row.start).push(row);
  }
  const derived = rows.some(r=>r.vital === 'birth' && r.derived);
  let subject = rows.some(r=>r.vital === 'birth' && r.sample) ? {...p,layoutBirth:true} : p;
  // Only the birth year was reconstructed when the witness states the age at death.
  const ages = profile.life?.ages?.filter(a => a.context === 'at_death' && !a.approximate && a.status === 'source_attested');
  if (derived && !p.age && ages?.length === 1 && String(p.dYear) === publishedYear(profile.life?.death)) {
    const reported = /^(\d+)\s*歲/u.exec(ages[0].label)?.[1];
    if (reported && Number(reported) === Number(calculatedAge(p.bYear,p.dYear))) subject = {...subject,age:reported};
  }
  const years = [...dated].map(([year,items]) => annualEntry(subject,year,items,derived));
  const otherRows = undated.map(row => annualEntry(p,null,[row],false));
  return '<section class="jp-events"><header><h3>' + ui('Chronology') + '</h3>' +
    '<button type="button" data-panel="add">＋' + ui('Event') + '</button></header>' +
    (years.length ? '<ol>' + years.join('') + '</ol>' : '') +
    (otherRows.length ? '<h4>' + ui('Date unknown') + '</h4><ol>' + otherRows.join('') + '</ol>' : '') + '</section>';
}
