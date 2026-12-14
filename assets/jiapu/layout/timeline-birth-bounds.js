// Jiāpu bounds plus CBR's parallel daughter estimates.
import { groupSiblingEntries } from './sibling-order.js';

// Difference bounds on drawing coordinates only. Recorded births are fixed;
// estimates, event lead-ins and relationship preferences never become data.
function constrainTimelineBirthYears(people, years, recorded, fatherIdFor, latestBirthYears = new Map(), earliestBirthYears = new Map()) {
  const astro = year => year < 0 ? year + 1 : year;
  const historic = year => year <= 0 ? year - 1 : year;
  const ids = Object.keys(people).sort();
  // Hard lifespan bounds must survive all later parent/sibling adjustments,
  // including isolated profiles and contradictory relationship estimates.
  latestBirthYears.forEach((latest, id) => {
    if (years.has(id) && !recorded.has(id)) years.set(id, Math.min(years.get(id), latest));
  });
  earliestBirthYears.forEach((earliest, id) => {
    if (years.has(id) && !recorded.has(id)) years.set(id, Math.max(years.get(id), earliest));
  });
  const neighbors = new Map(ids.map(id => [id, []]));
  const listedFathers = new Map();
  ids.forEach(pid => {
    if (people[pid].gender !== 'male') return;
    (people[pid].children || []).forEach(cid => {
      if (!listedFathers.has(cid)) listedFathers.set(cid, []);
      listedFathers.get(cid).push(pid);
    });
  });
  const natalGroups = new Map();
  const addEdge = (from, to, gap, sibling = false) => {
    if (!people[from] || !people[to] || from === to) return;
    // Preserve contradictory documented births without making the rest of
    // their connected family unconstrainable.
    if (recorded.has(from) && recorded.has(to)
      && astro(years.get(to)) < astro(years.get(from)) + gap) return;
    const edge = { from, to, gap, sibling };
    neighbors.get(from).push(edge);
    neighbors.get(to).push(edge);
  };
  ids.forEach(cid => {
    const child = people[cid];
    const adopted = new Set([child.adoptiveFatherId, ...(child.adoptiveFatherIds || [])]);
    const father = child.bioFatherId || [fatherIdFor(cid), ...(listedFathers.get(cid) || [])]
      .find(pid => people[pid] && people[pid].gender === 'male' && !adopted.has(pid));
    const mother = child.motherId;
    if (father && !adopted.has(father)) addEdge(father, cid, 13);
    if (mother) {
      addEdge(mother, cid, 13);
      addEdge(cid, mother, -40);
    }
    const natal = people[father] && !adopted.has(father) ? father : mother;
    if (people[natal]) {
      if (!natalGroups.has(natal)) natalGroups.set(natal, []);
      natalGroups.get(natal).push(cid);
    }
  });
  natalGroups.forEach((children, pid) => {
    const parent = people[pid];
    const ordered = [...new Set([...(parent.children || []).filter(id => children.includes(id)), ...children])];
    const siblingGroups = groupSiblingEntries(ordered.map(id => ({ id })), people, parent.childOrder)
      .map(group => group.map(entry => entry.id));
    if (parent.cbrPersonId && siblingGroups.length === 2) {
      const [main, daughters] = siblingGroups;
      const start = astro(years.get(main[0]));
      // Large households can have many children in the same year. Compress
      // the drawing interval instead of continuing beyond a parent's life.
      const end = Number(parent.dYear) || parent.parentDeathBound;
      const last = end ? astro(end) + (parent.gender === 'male' ? 1 : 0) : Infinity;
      const step = Math.max(0, Math.min(2, (last - start) / Math.max(1, daughters.length - 1)));
      daughters.forEach((id, index) => {
        if (recorded.has(id)) return;
        const ceiling = Math.min(last, latestBirthYears.has(id) ? astro(latestBirthYears.get(id)) : Infinity);
        const floor = earliestBirthYears.has(id) ? astro(earliestBirthYears.get(id)) : -Infinity;
        years.set(id, historic(Math.max(floor, Math.min(ceiling, start + Math.round(index * step)))));
      });
    }
    siblingGroups.forEach(siblings => {
      siblings.slice(1).forEach((childId, i) => addEdge(siblings[i], childId, 0, true));
    });
  });

  const seen = new Set();
  ids.forEach(start => {
    if (seen.has(start) || !neighbors.get(start).length) return;
    const component = [], queue = [start], edgeSet = new Set();
    seen.add(start);
    for (let i = 0; i < queue.length; i++) {
      const id = queue[i];
      component.push(id);
      neighbors.get(id).forEach(edge => {
        edgeSet.add(edge);
        const other = edge.from === id ? edge.to : edge.from;
        if (!seen.has(other)) { seen.add(other); queue.push(other); }
      });
    }
    const solve = constraints => {
      const low = new Map(), high = new Map();
      component.forEach(id => {
        const fixed = recorded.has(id);
        low.set(id, fixed ? astro(years.get(id))
          : earliestBirthYears.has(id) ? astro(earliestBirthYears.get(id)) : -Infinity);
        high.set(id, fixed ? astro(years.get(id))
          : latestBirthYears.has(id) ? astro(latestBirthYears.get(id)) : Infinity);
      });
      const propagate = () => {
        for (let pass = 0; pass <= component.length; pass++) {
          let changed = false;
          for (const { from, to, gap } of constraints) {
            const lower = low.get(from) + gap, upper = high.get(to) - gap;
            if (lower > low.get(to)) { low.set(to, lower); changed = true; }
            if (upper < high.get(from)) { high.set(from, upper); changed = true; }
            if (low.get(from) > high.get(from) || low.get(to) > high.get(to)) return false;
          }
          if (!changed) return true;
        }
        return false; // Inconsistent ancestry/age bounds must not drift forever.
      };
      if (!propagate()) return null;
      // Prefer the child's existing apparent year and move undated parents.
      // Fixed parent dates have already bounded the child's feasible interval.
      const children = new Map(component.map(id => [id, []]));
      constraints.filter(edge => edge.gap === 13).forEach(edge => children.get(edge.from).push(edge.to));
      const preferred = [], visited = new Set();
      const visit = id => {
        if (visited.has(id)) return;
        visited.add(id);
        children.get(id).forEach(visit);
        preferred.push(id);
      };
      component.slice().sort((a, b) => years.get(b) - years.get(a) || a.localeCompare(b)).forEach(visit);
      for (const id of preferred) {
        if (recorded.has(id)) continue;
        const value = Math.max(low.get(id), Math.min(high.get(id), astro(years.get(id))));
        low.set(id, value); high.set(id, value);
        if (!propagate()) return null;
      }
      return low;
    };
    const constraints = [...edgeSet];
    // Biological bounds outrank an impossible stored sibling chronology.
    let result = solve(constraints) || solve(constraints.filter(edge => !edge.sibling));
    if (!result && component.some(id => latestBirthYears.has(id) || earliestBirthYears.has(id))) {
      // If a documented date conflicts with an age/posthumous bound, retain
      // both facts and relax only incompatible relationship estimates.
      const compatible = [];
      result = solve(compatible);
      for (const edge of [...constraints.filter(edge => !edge.sibling), ...constraints.filter(edge => edge.sibling)]) {
        const candidate = solve([...compatible, edge]);
        if (candidate) { compatible.push(edge); result = candidate; }
      }
    }
    if (result) component.forEach(id => years.set(id, historic(result.get(id))));
  });
  return years;
}

export { constrainTimelineBirthYears };
