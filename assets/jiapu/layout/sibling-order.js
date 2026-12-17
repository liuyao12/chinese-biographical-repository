// Jiāpu grouping with CBR's scoped ranks and separate undated daughters.
import { parseChineseRank } from './chinese-rank.js';

function recordedSiblingYear(person) {
  const year = String(person?.bYear ?? '').trim();
  if (/^-?[1-9]\d{0,3}$/.test(year)) return Number(year);
  const date = /^(-?[1-9]\d{2,3})(?=[年/-])/.exec(String(person?.bDate ?? '').trim());
  return date ? Number(date[1]) : null;
}

const byYear = (a, b) => (a.year ?? Infinity) - (b.year ?? Infinity);
const byRank = (a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || byYear(a, b);

// Between dated brothers, interpolate the intervening slots for display.
// Treating every undated son as older can put a daughter born just after
// the first anchor immediately before the last one. Never assign birth dates.
function datedSlot(row, sons) {
  if (row.year === null) return sons.length;
  const firstYounger = sons.findIndex(son => son.year !== null && son.year > row.year);
  if (firstYounger < 0 || sons.slice(firstYounger).some(son => son.year !== null && son.year <= row.year))
    return sons.length;
  let older = firstYounger - 1;
  while (older >= 0 && sons[older].year === null) older--;
  if (older < 0) return firstYounger;
  const elapsed = year => year < 0 ? year + 1 : year;
  const from = elapsed(sons[older].year);
  const span = elapsed(sons[firstYounger].year) - from;
  return older + 1 + Math.floor((elapsed(row.year) - from) * (firstYounger - older) / span);
}

function groupSiblingEntries(entries, people, childOrder = []) {
  if (childOrder.length) {
    const positions = new Map(childOrder.map((id, index) => [id, index]));
    return [entries.slice().sort((a, b) =>
      (positions.get(a.id) ?? Infinity) - (positions.get(b.id) ?? Infinity))];
  }

  const sons = [], daughters = [], other = [];
  for (const entry of entries) {
    const person = people[entry.id];
    const ranked = !entry.viaAdoption && person?.rankScope !== 'children_of_parent';
    const row = { entry, rank: ranked ? parseChineseRank(person?.rank) : null, year: recordedSiblingYear(person) };
    if (person?.gender === 'male') sons.push(row);
    else if (person?.gender === 'female') daughters.push(row);
    else other.push(entry);
  }
  const dated = daughters.filter(row => row.year !== null);
  const undated = daughters.filter(row => row.year === null).sort(byRank).map(row => row.entry);
  if (!sons.length && !dated.length) return [[...other, ...undated]];

  // Reorder the numbered sons in their existing slots. Keep the positions
  // of unnumbered sons, which can carry relative order from the source.
  const rankedSons = sons.filter(son => son.rank !== null).sort(byRank);
  let rankedIndex = 0;
  const orderedSons = sons.map(son => son.rank === null ? son : rankedSons[rankedIndex++]);
  // An explicit eldest can precede unnumbered sons too. Without ranks,
  // order known dates within their existing slots, leaving gaps unfilled.
  if (rankedSons[0]?.rank === 1 && rankedSons[1]?.rank !== 1) {
    const index = orderedSons.indexOf(rankedSons[0]);
    if (index > 0) orderedSons.unshift(...orderedSons.splice(index, 1));
  } else if (!rankedSons.length) {
    const datedSons = sons.filter(row => row.year !== null).sort(byYear);
    let i = 0;
    orderedSons.forEach((row, index) => { if (row.year !== null) orderedSons[index] = datedSons[i++]; });
  }
  const slots = Array.from({ length: orderedSons.length + 1 }, () => []);
  for (const daughter of dated.sort((a, b) => byYear(a, b) || byRank(a, b))) {
    slots[datedSlot(daughter, orderedSons)].push(daughter.entry);
  }
  const main = orderedSons.flatMap((son, index) => [...slots[index], son.entry]);
  main.push(...slots[orderedSons.length], ...other);
  // The layout estimates each parallel group from the first child's year.
  return undated.length ? [main, undated] : [main];
}

function sortSiblingEntries(entries, people, childOrder = []) {
  return groupSiblingEntries(entries, people, childOrder).flat();
}

export { sortSiblingEntries, groupSiblingEntries };
