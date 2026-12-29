import {readings, witnesses} from './xiao-readings.js';

import {chronology} from './sample-chronology.js';

// Do not infer a surname from a prefix, a husband, or a parent. The key
// and the cited occurrence must both survive a refresh of the corpus.
function anchoredReading(p, registry) {
  const id = p.canonical_person_id || p.id;
  if (!Object.hasOwn(registry, id)) return null;
  const r = registry[id];
  const event = r.event && p.life_events?.find(e => e.id === r.event
    && e.person_id === id && e.event_type === 'death'
    && e.source_anchor?.paragraph_id === r.paragraph);
  // A chapter groups all mentions under its first occurrence. A later
  // paragraph may supply the date even if the first only names a relative.
  const occurrence = p.occurrences?.find(o => o.paragraph_id === r.paragraph ||
    (o.paragraph_ids?.includes(r.paragraph) &&
     Object.values(o.mention_paragraph_ids || {}).includes(r.paragraph)));
  if (p.label?.split(/[（〔]/u)[0] !== r.label || !(r.event ? event : occurrence)) return null;
  const source = p.sources?.find(s => s.chapter_id === r.paragraph.split(':')[0]);
  if (!source) return null;
  return {...r, id, source:{...source,paragraph_id:r.paragraph}};
}

export function chronologyReading(p) {
  return anchoredReading(p, chronology);
}

export function directoryReading(p) {
  const r = anchoredReading(p, readings);
  if (!r) return null;
  return {...r,
    references:(r.references || []).map(key => {
      const [page,revision,line,heading] = witnesses[key];
      return {page,revision,line,heading};
    })};
}

export function directoryName(reading, names) {
  if (!reading?.surname || names?.surname || names?.hala || names?.full_name
      || (names?.ming && names.ming !== reading.ming)) return names;
  const {surname,ming,title} = reading;
  return {surname, ...(ming ? {ming} : {}), ...(title ? {title} : {}), ...names};
}

export function directoryDeath(reading, dates) {
  return editorialYear(reading, dates);
}

export function editorialYear(reading, dates, events = []) {
  if (!reading?.year || reading.age || dates.some(row => row.choice)) return null;
  // Keep the original event. A preference only applies to the exact
  // single dated reading that the editor compared to independent sources.
  const other = reading.preferred_over;
  if (other) {
    if (events.length !== 1 || events[0].id !== other.event || events[0].event_type !== 'death' ||
        events[0].choice || events[0].normalized_date_range || dates.length !== 1 ||
        dates[0].year_label !== '西元' + other.year + '年（中國曆年）' ||
        !reading.note || !reading.study || !reading.references?.length) return null;
  } else if (dates.some(row => row.year_label)) return null;
  const {year,era} = reading;
  if (reading.gregorian && chineseYearForDate(reading.gregorian, reading.newYear) !== year) return null;
  return {year_label:'西元' + (year < 0 ? '前' : '') + Math.abs(year) + '年（中國曆年）',
    source_date:era || '', status:'editorial_provisional'};
}

// A civil date requires an explicit, independently sourced first day of
// 正月 for that Gregorian year. Never default an incomplete date to Jan 1.
export function chineseYearForDate(date, newYear) {
  const valid = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) &&
    Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10) === d;
  if (!valid(date) || !valid(newYear) || date.slice(0,4) !== newYear.slice(0,4)) return null;
  return Number(date.slice(0,4)) - (date < newYear ? 1 : 0);
}
