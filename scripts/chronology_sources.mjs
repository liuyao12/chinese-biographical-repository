import {recordAliases} from '../assets/name-components.js';
import {chronologyWitnesses} from '../assets/sample-chronology.js';
import {chronologyReading} from '../assets/directory-reading.js';
import {lifeYearLabel} from '../assets/person-life.js';
import {dateDetail} from '../assets/event-date.js';

// A month in the annal can precede several unrelated entries. Use only
// the specific readings checked against the dated death clauses.
const deathReadings = new Map([
  ['le-jiutangshu-011-households-l327-m0108', ['乙未', '四月乙未']],
  ['le-zizhitongjian-185-households-l14-m0461', ['丙辰', '三月丙辰']],
  ['le-quantangwen-565-households-l2-m0002', ['十年正月，病遂殆。甲午', '正月甲午']],
]);

// References only. Do not copy source text or treat an identification as
// evidence for an independently supplied date.
export function chronologySources(p, own, life, summary, editorial) {
  const sources = Object.create(null);
  function attach(key, items) {
    const refs = new Map();
    for (const r of items.filter(Boolean)) {
      const {paragraph_id,table_id,table_cell_id} = r;
      if (!paragraph_id && !table_cell_id) continue;
      const chapter_id = r.chapter_id || paragraph_id?.split(':')[0];
      const context = p.sources?.find(s => s.chapter_id === chapter_id);
      const work_id = r.work_id || context?.work_id, book_id = r.book_id || context?.book_id;
      const ref = {work_id,book_id,chapter_id,paragraph_id,table_id,table_cell_id};
      refs.set(JSON.stringify(ref),ref);
    }
    if (refs.size) sources[key] = [...refs.values()];
  }
  for (const kind of ['birth','death']) {
    for (const [index,date] of summary.life[kind].entries()) {
      const key = kind + index;
      const reading = editorial[kind];
      if (reading) {
        const refs = (reading.references || []).map(r => {
          if (typeof r === 'object') return r;
          const [page,revision,line,heading] = chronologyWitnesses[r];
          return {page,revision,line,heading};
        });
        if (reading.study) refs.unshift({url:reading.study[2],label:reading.study[1]});
        if (reading.dateSource) refs.push({url:reading.dateSource[1],label:reading.dateSource[0]});
        if (reading.gregorian) refs.push({url:'https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/' +
          reading.gregorian.slice(0,4) + '.pdf',label:'香港天文台曆表'});
        if (refs.length) sources[key] = refs;
        else if (reading.event) attach(key,[reading.source]);
        continue;
      }
      if (date.status === 'editorial_derivation') {
        const ages = life.ages.filter(a => a.birth_year_derivation);
        const deaths = new Set(ages.map(a => a.birth_year_derivation.death_event_id));
        attach(key,[...ages,...(p.life_events || []).filter(e => own.has(e.person_id) && deaths.has(e.id))]
          .flatMap(r => r.evidence || []));
        continue;
      }
      const places = (p.addresses || []).filter(a => own.has(a.person_id) &&
        a.status === 'source_attested' && a.relation === kind + '_place' && a.normalized_date);
      const claims = [...life[kind],...places].filter(e => {
        if ((lifeYearLabel(e) || '') !== (date.year_label || '')) return false;
        const decision = p.life_event_date_decisions?.find(d => d.candidate_event_ids.includes(e.id));
        return !decision ? !date.choice : date.choice === (decision.status === 'unresolved' ?
          'unresolved' : decision.preferred_event_id === e.id ? 'preferred' : 'alternative');
      });
      attach(key,claims.flatMap(r => r.evidence || []));
      if (kind === 'death') {
        for (const claim of claims) {
          const reading = deathReadings.get(claim.id);
          if (reading && claim.event_type === 'death' && reading[0] === claim.date_expression) {
            date.date_detail = reading[1];
          }
        }
      }
      // Some marked imperial births normalize only a year but the bounded
      // birth expression itself gives the lunar month and sometimes the day.
      if (kind === 'birth') {
        const details = new Set(claims.filter(e => e.event_type === 'birth' &&
          e.source_anchor?.surface === e.source_term && /月[^月]{0,12}生/u.test(e.source_term))
          .map(e => dateDetail(e.source_term)).filter(Boolean));
        if (details.size && !dateDetail(date.source_date)) date.date_detail = [...details].join('／');
      }
      const readingWithEvent = chronologyReading(p);
      if (readingWithEvent?.event && claims.some(e => e.id === readingWithEvent.event)) {
        for (const alt of readingWithEvent[kind]?.alternatives || []) {
          for (const ref of alt.references || []) {
            const [page,revision,line,heading] = chronologyWitnesses[ref];
            (sources[key] ||= []).push({page,revision,line,heading,
              note:'異記 ' + alt.year + (alt.era ? '（' + alt.era + '）' : '')});
          }
        }
      }
    }
  }
  attach('ages',life.ages.flatMap(a => a.evidence || []));
  for (const a of summary.aliases.filter(a=>a.type?.startsWith('former_'))) {
    attach(a.type + ':' + a.value,(p.name_components || []).filter(r => own.has(r.person_id) &&
      recordAliases(r).some(v => v.type === a.type && v.value === a.value)));
  }
  for (const h of summary.title_holdings || []) {
    const r = p.titles.find(t => t.id === h.id && own.has(t.person_id));
    attach(h.id,[...r.effective_period.start.evidence,...r.effective_period.end.evidence]);
  }
  if (Object.keys(sources).length) summary.timeline_sources = sources;
}
