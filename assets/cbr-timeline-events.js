import {cbrTitleEvents,publishedYear} from './jiapu/layout/cbr-tree.js';
import {jiapuEventIndex,periodWitnesses,collectionKeys} from './jiapu-event-index.js';
import {jiapuParentDeathYears} from './jiapu-sibling-years.js';

// The CBR titles in 史記卷六 have relative dates. Keep this year-scale
// interpretation separate from normalized dates and from the Jiāpu sample.
// th-shiji006-028 / le-shiji006-019 and th-shiji006-055 / le-shiji006-026.
// 年代對照《中國歷史年表》秦朝表，取胡亥襲位年，非二世元年。
// https://ilib.byau.edu.cn/_upload/article/files/03/c9/e35e6c8d4bae928e933dafbde16c/a6a52d34-9185-429d-9921-e70d00e22cf7.pdf#page=4
const qin = {
  ao3_0fy_d45_AAA: ['始皇帝', -221, -210, 'p021', 'p051'],
  ao3_0fy_d45_AAAA: ['二世皇帝', -210, -207, 'p052', 'p062'],
};

// The witnesses establish the later honour without supplying a precise year
// for the chart. Neither a death nor the next ruler's accession dates the grant.
const undatedHonours = {
  '7t3_isp_x7f':['魏書卷一', 'https://zh.wikisource.org/wiki/魏書_(維基文庫點校本)/卷1'],
  '7t3_isp_x7f_A':['北史卷一', 'reader.html#work=w-beishi&chapter=c-beishi-001-tuoba-yuan&book=b-beishi-001&passage=c-beishi-001-tuoba-yuan%3Ashi'],
};

// Inclusive civil-year reckoning is a layout assumption. Never mutate a
// summary, persist the result in a collection, or use a burial as a death.
export function layoutBirth(profile) {
  const {birth,death,reported_age:report,ages=[]}=profile.life || {};
  if (birth?.length) return null;
  const end=Number(publishedYear(death));
  const candidates=[];
  if (report && !report.alternatives?.length && (report.era || report.at===end))
    candidates.push([report.at,report.age,'reported_age']);
  for (const a of ages) {
    if (end && a.context==='at_death' && a.death_event_id && !a.approximate &&
        a.status==='source_attested' && a.reporting_status!=='qualified_report')
      candidates.push([end,a.value,a.age_assertion_id]);
  }
  const years=new Set(), evidence=[];
  for (const [at,age,key] of candidates) {
    const refs=profile.timeline_sources?.[key];
    if (!refs?.length || !Number.isInteger(at) || !at || !Number.isInteger(age) || age<=0) continue;
    const year=(at<0 ? at+1 : at)-age+1;
    years.add(year<=0 ? year-1 : year);
    evidence.push(...refs);
  }
  if (years.size!==1 || report?.alternatives?.length) return null;
  return {year:[...years][0],evidence};
}

export function timelineProfile(profile) {
  const estimate=layoutBirth(profile);
  if (estimate) {
    const year=estimate.year;
    profile={...profile,life:{...profile.life,birth:[{
      year_label:(year<0?'前':'')+Math.abs(year),status:'editorial_derivation',source_date:'繪圖時按虛歲推算'}]},
      timeline_sources:{...profile.timeline_sources,birth0:estimate.evidence}};
  }
  const timelineEvents = cbrTitleEvents(profile);
  for (const event of timelineEvents) {
    const date = profile.title_holdings.find(h => h.id === event.cbrHoldingId)?.start_date;
    if (date) event.startDate = date;
  }
  for (const row of profile.posthumous_events || []) {
    if (!Number.isInteger(row.year) || !row.year) continue;
    timelineEvents.push({id:row.id, holdingMode:row.mode, name:'追', title:row.title,
      posthumous:true, startYear:row.year, endYear:row.year, year:String(row.year)});
  }
  for (const row of profile.name_changes || []) {
    if (timelineEvents.some(e => e.nameChange && e.startYear === row.year)) continue;
    timelineEvents.push({id:row.id, nameChange:true, name:'改名', title:'',
      startYear:row.year, endYear:row.year, year:String(row.year)});
  }
  const sample = Object.hasOwn(jiapuEventIndex, profile.id) && jiapuEventIndex[profile.id];
  const reign = Object.hasOwn(qin, profile.id) && qin[profile.id];
  const timelineTitle = profile.name?.title ? '' : sample?.[1] || (reign && !profile.name ? reign[0] : '');
  function append(event) {
    // Do not paint two competing versions of the same tenure. A bounded
    // CBR record takes precedence over a supplemental overlapping interval.
    if (timelineEvents.some(e => e.cbrHoldingId && e.name === event.name
      && e.startYear <= event.endYear && event.startYear <= e.endYear)) return;
    timelineEvents.push({...event, year:event.startYear === event.endYear ?
      String(event.startYear) : event.startYear + '~' + event.endYear});
  }
  if (reign) {
    const [title, startYear, endYear, start, end] = reign;
    append({id:'shiji006-' + start, name:'皇帝', title, startYear, endYear,
      passages:[start,end].map(id => 'c-shiji-006-shihuang:' + id)});
  }
  if (sample) {
    const [source, , events] = sample;
    events.forEach(([kind,startYear,endYear,title,posthumous], index) => {
      const name = posthumous ? '追' : kind;
      append({id:'jiapu-' + source + '-' + index, source, name, startYear, endYear,
        evidence:periodWitnesses[profile.id]?.[index],collection:collectionKeys[profile.id],
        title:title || kind, posthumous:!!posthumous});
    });
  }
  timelineEvents.sort((a,b) => a.startYear - b.startYear || a.endYear - b.endYear);
  const honourSource = Object.hasOwn(undatedHonours, profile.id) ? undatedHonours[profile.id] : null;
  const posthumousImperial = (!!honourSource || timelineEvents.some(e => e.posthumous && /帝$/.test(e.title)))
    && !timelineEvents.some(e => e.name === '皇帝');
  const parentDeathBound = Object.hasOwn(jiapuParentDeathYears, profile.id)
    ? jiapuParentDeathYears[profile.id] : undefined;
  return {...profile, timelineEvents, timelineTitle, posthumousImperial, honourSource, parentDeathBound};
}
