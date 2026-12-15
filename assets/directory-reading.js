import {readings, witnesses} from './xiao-readings.js';

// Do not infer a surname from a prefix, a husband, or a parent. The key
// and the cited occurrence must both survive a refresh of the corpus.
export function directoryReading(p) {
  const id = p.canonical_person_id || p.id;
  if (!Object.hasOwn(readings, id)) return null;
  const r = readings[id];
  const event = r.event && p.life_events?.find(e => e.id === r.event
    && e.person_id === id && e.event_type === 'death'
    && e.source_anchor?.paragraph_id === r.paragraph);
  const occurrence = p.occurrences?.find(o => o.paragraph_id === r.paragraph);
  if (p.label?.split(/[（〔]/u)[0] !== r.label || !(r.event ? event : occurrence)) return null;
  const source = p.sources?.find(s => s.chapter_id === r.paragraph.split(':')[0]);
  if (!source) return null;
  return {...r, id, source:{...source,paragraph_id:r.paragraph},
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
  if (!reading?.year || dates.some(row => row.year_label || row.choice)) return null;
  const {year,era} = reading;
  return {year_label:'西元' + (year < 0 ? '前' : '') + Math.abs(year) + '年（中國曆年）',
    source_date:era || '', status:'editorial_provisional'};
}
