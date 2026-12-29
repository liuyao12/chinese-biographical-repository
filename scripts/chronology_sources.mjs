import {recordAliases} from '../assets/name-components.js';
import {chronologyWitnesses} from '../assets/sample-chronology.js';
import {chronologyReading} from '../assets/directory-reading.js';
import {lifeYearLabel} from '../assets/person-life.js';
import {dateDetail} from '../assets/event-date.js';

// A month in the annal can precede several unrelated entries. Use only
// the specific readings checked against the dated death clauses.
const deathReadings = new Map([
  ['le-zizhitongjian-150-eastern-l15-m0066', ['丁酉', '八月丁酉']],
  ['le-weishu-weishou-040-eastern-l56-m1151', ['武定八年二月，除中書監。三月', '三月']],
  ['le-weishu-weishou-005-eastern-l96-m0056', ['乙丑', '三月乙丑']],
  ['le-epitaph-muliang-excerpts-p001-m0021', ['闰四月晦', '閏四月晦']],
  ['le-jiutangshu-013-eastern-l85-m0056', ['庚寅', '十一月庚寅']],
  ['le-jiutangshu-014-eastern-l40-m0008', ['癸巳', '十一月癸巳']],
  ['le-houhanshu-069-northern-l24-m0002', ['武、紹走', '九月丁亥']],
  ['le-epitaph-doulukuan-excerpts-p001-m0003', ['永徽元年六月四。日', '六月四日']],
  ['le-epitaph-doulu-guifei-excerpts-p001-m0026', ['开元廿八年夏四月', '四月甲申']],
  ['le-epitaph-douluqinwang-excerpts-p001-m0002', ['景龙三年十一月廿二日', '十一月廿二日']],
  ['le-epitaph-hebaliang-excerpts-p001-m0002', ['贞观廿二年五月廿三日', '五月廿三日']],
  ['le-epitaph-cuidoulu-excerpts-p001-m0010', ['天宝四载三月廿四日', '三月廿四日']],
  ['le-beishi-008-northern-l37-m0031', ['閏月戊戌', '閏二月戊戌']],
  ['le-houhanshu-004-northern-l225-m0051', ['閏月辛巳', '閏八月辛巳']],
  ['le-houhanshu-008-northern-l111-m0034', ['癸巳', '六月癸巳']],
  ['le-xintangshu-005-northern-l262-m0056', ['辛巳', '十一月辛巳']],
  ['le-xintangshu-009-northern-l339-m0161', ['庚子', '十二月庚子']],
  ['le-zizhitongjian-276-northern-l19-m0072', ['癸酉', '七月癸酉']],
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
        if (reading.preferred_over) refs.push({...reading.source,note:reading.note});
        if (reading.dateSource) refs.push({url:reading.dateSource[1],label:reading.dateSource[0]});
        if (reading.gregorian) refs.push({url:'https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/' +
          reading.gregorian.slice(0,4) + '.pdf',label:'香港天文台曆表'});
        if (refs.length) sources[key] = refs;
        else if (reading.event) attach(key,[reading.source]);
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
  for (const row of summary.life.ages) {
    if (!row.death_event_id) continue;
    const age = life.ages.find(a => a.id === row.age_assertion_id);
    const death = life.death.find(e => e.id === row.death_event_id);
    attach(row.age_assertion_id,[...age.evidence,...death.evidence]);
  }
  const report = editorial.reported_age;
  if (report) {
    const refs = [report,...(report.alternatives || [])].flatMap(r => r.references || []).map(id => {
      const [page,revision,line,heading] = chronologyWitnesses[id];
      return {page,revision,line,heading};
    });
    if (report.study) refs.push({url:report.study[2],label:report.study[1]});
    if (report.transcription && !report.transcription.includes('wikipedia.org'))
      refs.push({url:report.transcription,label:'墓誌錄文'});
    if (report.event) attach('reported_age',[report.source]);
    if (refs.length) (sources.reported_age ||= []).push(...refs);
    if (!sources.reported_age?.length) throw Error('Missing dated age evidence: '+p.id);
  }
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
