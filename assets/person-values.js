// A field can have several witnesses, spellings and periods. Return references
// to the underlying rows so a display choice can never replace the evidence.
const year = value => Number.isInteger(value) && value !== 0 && Math.abs(value) <= 9999;

function applicability(period, atYear) {
  if (!period || atYear == null) return 'undated';
  const {from,to} = period;
  if ((from !== null && !year(from)) || (to !== null && !year(to)) ||
    (from !== null && to !== null && to <= from)) return 'undated';
  if ((from != null && atYear < from) || (to != null && atYear >= to)) return 'outside';
  return from == null ? 'undated' : 'active';
}

export function fieldValues(records, field, atYear = null) {
  if (atYear !== null && !year(atYear)) throw RangeError('Invalid historical year');
  const claims = [];
  for (const record of records || []) {
    const add = (value, origin = record, alternative = false) => {
      if (value == null || value === '') return;
      const periods = alternative ? [] : (record.value_periods || []).filter(p =>
        p.field === field && p.value === value);
      for (const period of periods.length ? periods : [null]) {
        claims.push({value,record,origin,period,alternative,applicability:applicability(period,atYear)});
      }
    };
    if (Object.hasOwn(record,field)) add(record[field]);
    for (const alias of record.aliases || []) if (alias.type === field) add(alias.value,alias);
    for (const variant of record.component_alternatives || []) add(variant.components?.[field],variant,true);
  }
  const active = claims.filter(c => c.applicability === 'active' && !c.alternative);
  const values = new Set(active.map(c => c.value));
  return {claims,active,atYear,value:values.size === 1 ? active[0].value : null};
}

// Only separate a conflict when every distinct value has a disjoint period.
// Absence of a boundary is not itself evidence of a transition.
export function distinctPeriods(records, field) {
  const {claims} = fieldValues(records,field);
  const rows = claims.filter(c => !c.alternative);
  return rows.length > 1 && rows.every(({period:p,value}) => p && year(p.from)
    && (p.to === null || (year(p.to) && p.from < p.to))
    && rows.every(({period:q,value:other}) => other === value || q &&
      ((p.to != null && p.to <= q.from) || (q.to != null && q.to <= p.from))));
}
