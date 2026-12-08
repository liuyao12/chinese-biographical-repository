export const timelineURL = id => 'timeline.html' + (id ? '#' + encodeURIComponent(id) : '');

export function adjacentFamily(person) {
  const family = person.family || {};
  const entries = [
    [family.ancestors?.[0], 'parent', -1], [family.mother, 'parent', -1],
    [family.adoptive_father, 'adoptive', -1], [family.spouses, 'spouse', 0],
    [family.children, 'parent', 1], [family.adopted_children, 'adoptive', 1],
  ];
  return entries.flatMap(([relatives, type, generation]) => (relatives || [])
    .filter(entry => entry.id && entry.id !== person.id && !entry.cycle && !entry.unavailable)
    .map(entry => ({
      id: entry.id, generation, type: type === 'parent' && entry.role === 'legal_or_dynastic' ? 'dynastic' : type,
      tentative: entry.role === 'assembly_inferred', label: entry.label,
    })));
}

// The first batch should reach each direction even when a person has dozens
// of spouses or children. Preserve CBR order within each direction.
export function nextRelatives(person, excluded, limit) {
  const groups = new Map([[-1, []], [1, []], [0, []]]);
  for (const entry of adjacentFamily(person)) {
    if (!excluded.has(entry.id)) groups.get(entry.generation).push(entry.id);
  }
  const picked = new Set();
  for (let i = 0; [...groups.values()].some(group => i < group.length); i++) {
    for (const group of groups.values()) {
      if (group[i]) picked.add(group[i]);
      if (picked.size === limit) return [...picked];
    }
  }
  return [...picked];
}

// The summaries currently expose these exact-year formats. Ranges, alternatives
// and qualified reports remain in the record and cannot supply a lifespan bound.
export function timelineYear(rows = []) {
  const preferred = rows.filter(row => row.choice === 'preferred');
  const choices = preferred.length ? preferred : rows.filter(row => row.choice !== 'alternative');
  if (choices.some(row => row.choice === 'unresolved')) return null;
  const years = new Set();
  for (const row of choices) {
    if (row.prospective || row.reporting_status === 'qualified_report') continue;
    const match = /^西元(前?)([1-9]\d*)年(?:（中國曆年）)?$/.exec(row.year_label || '');
    if (match) years.add(match[1] ? 1 - Number(match[2]) : Number(match[2]));
  }
  return years.size === 1 ? years.values().next().value : null;
}

export function lifespan(person) {
  const birth = timelineYear(person.life?.birth);
  const death = timelineYear(person.life?.death);
  return birth !== null && death !== null && death < birth ? {birth: null, death: null} : {birth, death};
}

export function titlePeriods(person) {
  const validYear = year => Number.isSafeInteger(year) && year !== 0;
  const axisYear = year => year < 0 ? year + 1 : year;
  return (person.title_holdings || [])
    .filter(holding => validYear(holding.start_year) && validYear(holding.end_year)
      && holding.start_year <= holding.end_year)
    .map(holding => ({
      start: axisYear(holding.start_year), end: axisYear(holding.end_year),
      title: holding.title, dynasty: holding.dynasty, kind: holding.kind,
    }));
}

export function timelineName(person) {
  const names = person.name || {};
  const clanLabel = names.surname && !names.ming && person.label?.startsWith(names.surname + '氏')
    ? names.surname + '氏' : '';
  const fullName = names.full_name || names.clan_style || clanLabel || [names.surname, names.ming].filter(Boolean).join('');
  const title = names.title && (names.dynasty && !names.title.startsWith(names.dynasty)
    ? '[' + names.dynasty + ']' + names.title : names.title);
  return title && fullName ? title + ' ' + fullName : person.heading || person.label;
}

// An open branch admits its own neighbors. A person reached by more than one
// branch keeps one row, with each distinct relationship drawn separately.
export function visibleTimeline(root, people, opened) {
  if (!people.has(root)) return {rows: [], edges: []};
  const generations = new Map([[root, 0]]);
  const queue = [root];
  const reachedBy = new Map();
  for (const id of queue) {
    for (const entry of adjacentFamily(people.get(id))) {
      if (!opened.get(id)?.has(entry.id) || !people.has(entry.id) || generations.has(entry.id)) continue;
      generations.set(entry.id, generations.get(id) + entry.generation);
      reachedBy.set(entry.id, {
        treeParent:entry.generation >= 0 ? id : null, spouse:entry.type === 'spouse',
      });
      queue.push(entry.id);
    }
  }

  const edges = new Map();
  for (const id of queue) {
    for (const entry of adjacentFamily(people.get(id))) {
      if (!generations.has(entry.id)) continue;
      const [from, to] = entry.generation < 0 || (!entry.generation && entry.id < id) ? [entry.id, id] : [id, entry.id];
      const key = JSON.stringify([from, to, entry.type]);
      if (!edges.has(key) || !entry.tentative) edges.set(key, {from, to, type: entry.type, tentative: entry.tentative});
    }
  }
  const rows = queue.map(id => ({...people.get(id), ...reachedBy.get(id), generation: generations.get(id)}))
    .sort((a, b) => a.generation - b.generation);
  return {rows, edges: [...edges.values()]};
}

export function axisMarks(first, last, interval) {
  const marks = [];
  const add = (from, to, anchor) => {
    for (let year = Math.ceil((from - anchor) / interval) * interval + anchor; year <= to; year += interval) {
      marks.push({year, eraYear: year > 0 ? year : 1 - year});
    }
  };
  if (first <= 0) add(first, Math.min(0, last), 1);
  if (last > 0) add(Math.max(1, first), last, 0);
  return marks;
}
