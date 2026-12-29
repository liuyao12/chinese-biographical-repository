import fs from 'node:fs/promises';
import path from 'node:path';
import {indexPassageDocument} from '../assets/passage-refs.js';
import {dateDetail} from '../assets/event-date.js';

const year = y => Number.isInteger(y) && y !== 0 && Math.abs(y) <= 9999;
const modes = new Set(['posthumous_grant','posthumous_naming','posthumous_enfeoffment']);

function singleYear(event) {
  const date = event?.normalized_date;
  if (event?.normalized_date_range || !event?.evidence?.length ||
      !year(date?.era_year) || date.era_year < 1 || !['BCE','CE'].includes(date.era)) return null;
  return date.era === 'BCE' ? -date.era_year : date.era_year;
}

// The year numbers restart at 貞觀元年. Keep the two appointments in
// 貞觀四年 together, and distinguish the second 殿中監 from the earlier one.
const douAppointments = new Map([
  [571, ['刑部尚书', '刑部尚書', '武德三年', 620]],
  [618, ['太常卿', '太常卿', '四年', 621]],
  [890, ['梁州刺史', '梁州刺史', '贞观元年', 627]],
  [919, ['殿中监', '殿中監', '二年', 628]],
  [934, ['右领军大将军', '右領軍大將軍', '四年', 630]],
  [1004, ['大理卿', '大理卿', '其年', 630]],
  [1082, ['莘国公', '莘國公', '九年', 635]],
  [1147, ['宗正卿', '宗正卿', '十八年', 644]],
]);

export function personalEvents(profile, own) {
  const rows = [];
  for (const e of profile.person_events || []) {
    if (!own.has(e.person_id) || e.status !== 'source_attested' || !e.id || !e.evidence?.length) continue;
    const kind = e.event_type === 'burial' ? /改葬|合葬|歸葬|祔葬|遷葬/.exec(e.source_term)?.[0] : undefined;
    rows.push({id:e.id, type:e.event_type, year:singleYear(e), title:e.title || e.office_title,
      kind, date:e.date_expression, ...anchor(e.evidence[0])});
  }
  // A known day of appointment does not establish the length of a tenure.
  for (const h of profile.titles || []) {
    const [evidence] = h.evidence || [];
    if (own.has(h.person_id) && h.status === 'source_attested' &&
        evidence?.source_id === 's-epitaph-doudan-excerpts-qwt061' &&
        evidence.paragraph_id === 'c-epitaph-doudan-excerpts:p001' &&
        evidence.person_mention_id === evidence.paragraph_id+':m0000') {
      const mark = h.attestations?.[0];
      const reading = douAppointments.get(mark?.start);
      if (reading && mark.surface === reading[0] && h.title === reading[0] &&
          mark.date_expression === reading[2]) {
        rows.push({id:h.id, type:'title_start', title:reading[1], date:reading[2],
          year:reading[3], ...anchor(evidence)});
        continue;
      }
    }
    if (!own.has(h.person_id) || h.status !== 'source_attested' || !h.evidence?.length ||
        !['grant','accession','transfer'].includes(h.mode) || !h.title) continue;
    const {start,end} = h.effective_period || {};
    if (start?.status !== 'source_event' || !singleYear(start) || singleYear(end) ||
        !dateDetail(start.date_expression)) continue;
    rows.push({id:h.id,type:'title_start',title:h.title,date:start.date_expression,
      year:singleYear(start),...anchor(start.evidence[0])});
  }
  for (const r of profile.relations || []) {
    // Only an explicitly dated wedding qualifies. A betrothal, grant of
    // rank or death elsewhere in a spouse passage cannot supply its date.
    const date = r.qualifiers?.marriage_date;
    if (!date || r.predicate !== 'spouse' || r.status !== 'source_attested') continue;
    const evidence = r.evidence?.find(e => e.paragraph_id === date.paragraph_id);
    const subject = own.has(r.subject_person_id);
    if (!evidence || subject === own.has(r.object_person_id)) continue;
    if (!date.date_expression || (date.year !== null && !year(date.year))) continue;
    const study = date.year === null && date.reconstruction?.status === 'editorial_derivation' &&
      year(date.reconstruction.year) ? date.reconstruction : null;
    rows.push({id:r.id,type:'marriage',year:date.year,date:date.date_expression,
      study:study && {url:study.url,author:study.author,title:study.title,publication:study.publication},
      alternative:date.alternative && {...anchor(date.alternative),source_term:date.alternative.source_term},
      spouse_id:subject ? r.object_person_id : r.subject_person_id,...anchor(evidence)});
  }
  return rows;
}

export function honours(profile, own) {
  const rows = [];
  for (const h of profile.titles || []) {
    if (!own.has(h.person_id) || !modes.has(h.mode) || h.status !== 'source_attested') continue;
    const start = h.effective_period?.start;
    if (!h.id || !h.title || !h.evidence?.length) continue;
    rows.push({id:h.id, mode:h.mode, title:h.title,
      year:start?.status === 'source_event' ? singleYear(start) : null,
      source_term:start?.date_expression || '', ...anchor(h.evidence[0])});
  }
  return rows;
}

function anchor(row) {
  const {work_id,book_id,chapter_id,paragraph_id,table_id,table_cell_id} = row;
  return {work_id,book_id,chapter_id,paragraph_id,table_id,table_cell_id};
}

export async function nameTransitions(root) {
  let registry;
  try {
    registry = JSON.parse(await fs.readFile(path.join(root,'registry/name-transitions.json'),'utf8'));
  } catch (err) { if (err.code !== 'ENOENT') throw err; }
  const groups = new Map(), seen = new Set(), ids = new Set();
  if (registry && (registry.schema_version !== 1 || registry.record_type !== 'dated_name_transitions'
      || registry.status !== 'editorial_provisional' || registry.human_reviewed !== false
      || !Array.isArray(registry.changes))) throw Error('invalid name transition register');
  for (const r of registry?.changes || []) {
    if (!r.id || ids.has(r.id) || !year(r.year) || !Number.isInteger(r.order) || r.order < 1 ||
        !r.basis || !r.source_term || !r.person_id || !r.records?.length ||
        (r.reference && !r.reference.startsWith('https://'))) throw Error('invalid name transition ' + r.id);
    ids.add(r.id);
    if (!groups.has(r.person_id)) groups.set(r.person_id,[]);
    groups.get(r.person_id).push(r);
  }

  async function project(p, own, out) {
    const records = (p.name_components || []).filter(r => own.has(r.person_id));
    const dated = records.flatMap(r => (r.value_periods || []).map(period => ({
      ...period, record_id:r.id, ...anchor(r)
    })));
    if (dated.length) out.name_periods = dated;
    const changes = groups.get(p.id);
    if (!changes) return;
    seen.add(p.id);
    const previous = new Map();
    out.name_changes = [];
    for (const row of [...changes].sort((a,b) => a.year-b.year || a.order-b.order)) {
      const title = row.display_title;
      if (title && (!row.reference || !title.id || !title.value || !title.basis ||
          !title.source_term?.includes(title.value))) throw Error('unanchored display title ' + row.id);
      const evidence = [];
      const texts = [];
      for (const id of row.records) {
        const r = records.find(n => n.id === id && n.person_id === row.person_id);
        if (!r || !/^data\/corpus\/[\w-]+\/[\w-]+\.json$/.test(r.quote_passage_ref))
          throw Error('missing name witness ' + id);
        const doc = indexPassageDocument(JSON.parse(await fs.readFile(path.join(root,r.quote_passage_ref),'utf8')));
        const text = doc.texts.get(r.paragraph_id);
        if (!text || doc.doc.id !== r.chapter_id) throw Error('invalid name passage ' + id);
        texts.push(text);
        evidence.push({id,...anchor(r)});
      }
      const keys = Object.keys(row.after);
      const occasion = row.occasion;
      // A native roster can identify a person while a separate fixed
      // biography records the intermediate name. Require the initial name
      // in that roster and a continuous, explicitly cited succession.
      const witness = row.fixed_witness;
      if (witness) {
        if (keys.length!==1 || keys[0]!=='ming' || !witness.page ||
            !Number.isSafeInteger(witness.revision) || witness.revision <= 0 ||
            !Number.isSafeInteger(witness.line) || witness.line <= 0 ||
            row.reference!=='https://zh.wikisource.org/w/index.php?oldid='+witness.revision ||
            !row.source_term.includes('名'+row.after.ming) ||
            (!previous.has('ming') && !texts.some(t=>t.includes(row.before.ming)))) {
          throw Error('invalid fixed name witness ' + row.id);
        }
        evidence.push(witness);
      }
      if (occasion && ((!occasion.description && !occasion.time && !occasion.restoration) ||
          (!!occasion.event_kind !== !!occasion.event_title) ||
          (occasion.event_title && !occasion.description?.includes(occasion.event_title.replace(/^\[[^\]]+\]/,''))) ||
          (occasion.time && !row.reference && !row.source_term.includes(occasion.time)) ||
          (occasion.restoration && !changes.some(c => c.year < row.year && c.before.ming === row.after.ming)))) {
        throw Error('inconsistent name occasion ' + row.id);
      }
      if (!keys.length || keys.length !== Object.keys(row.before).length ||
          (!row.reference && !texts.some(t => t.includes(row.source_term)))) throw Error('missing transition evidence ' + row.id);
      for (const field of keys) {
        const prev = previous.get(field);
        if (!['ming','surname','zi','hao'].includes(field) ||
            [row.before[field],row.after[field]].some(v => !v || (!witness && !texts.some(t => t.includes(v)))) ||
            (prev && (prev.after[field] !== row.before[field] ||
              (prev.year === row.year && prev.order === row.order)))) throw Error('inconsistent name change ' + row.id);
        previous.set(field,row);
      }
      const {records:_,person_id,...change} = row;
      out.name_changes.push({...change, evidence, status:registry.status, human_reviewed:registry.human_reviewed});
    }
  }
  return {project, check() {
    for (const id of groups.keys()) if (!seen.has(id)) throw Error('unresolved name transition ' + id);
  }};
}
