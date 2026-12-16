import {getTitleAtYear, getTreeDisplayParts} from './jiapu/layout/family-logic.js';
import {getPersonalEventTitle} from './jiapu/layout/contextual-dynasty-title.js';
import {fieldValues} from './person-values.js';
import {toTreePerson} from './jiapu/layout/cbr-tree.js';

export const validYear = y => Number.isInteger(y) && !!y && Math.abs(y) <= 9999;
export const nextYear = (y,step) => y + step || step;
export function rulerYear(layout, x) {
  const year = layout.timelineStartYear + Math.round((x - layout.rulerOffset) / layout.timelineYearWidth);
  return year || (x < rulerX(layout,0) ? -1 : 1);
}
export function rulerX(layout, year) {
  return layout.rulerOffset + (year - layout.timelineStartYear) * layout.timelineYearWidth;
}

// A year on the ruler denotes the last recorded change in that Chinese year.
// Keep intra-year transitions and independently dated attestations distinct.
export function namesAt(profile, year) {
  const result = {};
  if (!validYear(year)) return result;
  for (const change of profile.name_changes || []) {
    if (change.year <= year && change.display_title) result.title = change.display_title.value;
    for (const [key,value] of Object.entries(change.before)) {
      if (!(key in result)) result[key] = value;
      if (change.year <= year) result[key] = change.after[key];
    }
  }
  const periods = profile.name_periods || [];
  for (const key of ['surname','ming','zi','hao','title']) {
    const entries = periods.filter(p => p.field === key);
    if (!entries.length) continue;
    const rows = entries.map(p => ({[key]:p.value,value_periods:[p]}));
    const {value,active} = fieldValues(rows,key,year);
    if (value !== null) result[key] = value;
    else if (active.length || !(key in result)) result[key] = '';
  }
  return result;
}

export function personAt(person, profile, year, local = {}) {
  if (!validYear(year)) return person;
  const fields = namesAt(profile, year);
  const p = {...person};
  if (fields.surname !== undefined && !Object.hasOwn(local,'surname')) p.surname = fields.surname;
  if (fields.ming !== undefined && !Object.hasOwn(local,'firstname')) p.firstname = fields.ming;
  if (!Object.hasOwn(local,'addendum') && ('zi' in fields || 'hao' in fields || 'ming' in fields)) {
    const aliases = (profile.aliases || []).filter(a => !(a.type in fields) &&
      !(a.type === 'former_zi' && 'zi' in fields) && !(a.type === 'former_ming' && 'ming' in fields));
    for (const type of ['zi','hao']) if (fields[type]) aliases.push({type,value:fields[type]});
    p.addendum = aliases.length ? toTreePerson({...profile,aliases}).addendum : '';
  }
  if (!Object.hasOwn(local,'title')) {
    // A 諡, 追贈 or 追封 is an event. It never starts a tenure.
    const events = person.events.filter(e => !e.nameChange && !e.posthumous);
    const dated = events.some(e => e.title || e.cbrHoldingId);
    const afterDeath = person.dYear && year > Number(person.dYear);
    const fallback = fields.title ?? (dated && !afterDeath || profile.posthumousImperial ? '' : p.title);
    p.title = getTitleAtYear({...person,events,title:fallback},year);
    const honour = person.events.filter(e => e.posthumous && !e.holdingMode && e.startYear <= year && e.title).at(-1);
    if (!p.title && honour) p.title = honour.title;
  }
  return p;
}

export function nodeAt(node, person, current) {
  if (person === current) return node;
  const title = current.title === person.title ? node.title : getPersonalEventTitle(person,current.title).replace(/^\[([^\]]+)\]/,'$1');
  const nameChanged = person.firstname !== current.firstname || person.surname !== current.surname;
  const parts = getTreeDisplayParts(current,false,'');
  return {...node,title, ...(nameChanged ? {nameText:parts.nameText, rawNameText:parts.nameText} : {}),
    ...(current.addendum !== person.addendum ? {addendum:parts.addendum,rawAddendum:current.addendum} : {})};
}
