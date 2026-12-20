import {parseChineseRank, toChineseRank} from './jiapu/layout/chinese-rank.js';

const key = id => 'ren-wen:jiapu:person:v1:' + id;
const strings = ['surname','firstname','title','addendum','hometownDisplay','bYear','dYear','bDate','dDate','bPlace','dPlace','age'];
const string = value => typeof value === 'string' ? value.trim() : '';
const year = value => /^-?[1-9]\d{0,3}$/.test(value);
const invalid = message => { throw new Error(message); };

function localEvent(row, index) {
  let name = string(row.name);
  const dates = string(row.year).split(/\s*[~～至–]\s*/);
  if (!name || name in Object.prototype || dates.length > 2 || !dates.every(year)) invalid('Enter an event and a year or range.');
  const [startYear, endYear = startYear] = dates.map(Number);
  if (endYear < startYear) invalid('Check the order of the years.');
  const title = string(row.title) || name;
  const posthumous = row.posthumous === true || /^(追|贈|諡)/.test(name) || /^(追|贈|諡)/.test(title);
  if (posthumous) name = '追';
  return {id:'local-' + index, name, title, posthumous, startYear, endYear, year:dates.join('~')};
}

// Explicit allowlist. Identity, source references and family edges always
// come from the public projection, even if browser storage was modified.
export function localFields(values) {
  const fields = {};
  for (const field of strings) if (Object.hasOwn(values, field)) fields[field] = string(values[field]);
  if (['male','female','unknown'].includes(values.gender)) fields.gender = values.gender;
  if (Array.isArray(values.hometown)) fields.hometown = values.hometown.map(string).filter(Boolean);
  if ('rank' in values) {
    fields.rank = toChineseRank(parseChineseRank(values.rank));
    if (string(values.rank) && !fields.rank) invalid('Use a rank between 1 and 99.');
  }
  for (const date of [fields.bYear,fields.dYear]) if (date && !year(date)) invalid('Enter a year. Use negative years for BCE.');
  if (fields.bYear && fields.dYear && Number(fields.bYear) > Number(fields.dYear)) invalid('Check the order of the years.');
  if (Array.isArray(values.events)) fields.events = values.events.map(localEvent).sort((a,b) => a.startYear-b.startYear);
  return fields;
}

export function readLocal(id) {
  try {
    const data = JSON.parse(window.localStorage.getItem(key(id)));
    return data && localFields(data);
  } catch { return null; }
}

export function saveLocal(id, fields, original) {
  const patch = localFields(fields);
  const base = localFields(original);
  // Unedited fields follow future CBR revisions. Never copy citations.
  for (const field of Object.keys(patch)) {
    if (JSON.stringify(patch[field]) === JSON.stringify(base[field] ?? '')) delete patch[field];
  }
  try { window.localStorage.setItem(key(id), JSON.stringify(patch)); }
  catch { invalid('Browser storage unavailable. Your edits were not saved.'); }
}

export function discardLocal(id) {
  try { window.localStorage.removeItem(key(id)); }
  catch { invalid('Browser storage unavailable. Your edits were not saved.'); }
}
