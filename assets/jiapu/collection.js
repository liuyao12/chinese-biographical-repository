// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Pure Jiāpu collection reader. No network, storage, page, or drawing dependencies.
// Parse one snapshot, then project fresh layout input for each view.
const personId = /^p[0-9]+$/;
const exams = new Set(['進士','舉人']);
const degreeOf = type => type === '解元' ? '舉人' : type;
const has = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
const text = value => typeof value === 'string' && value.trim().length > 0;

function check(ok, context = '') {
  if (!ok) throw new Error('Invalid Jiāpu collection' + (context ? ' (' + context + ')' : ''));
}

function parseCollection({manifest,people,relationships,events,sources}) {
  check(manifest && manifest.schemaVersion === 1 && /^[a-z][a-z0-9-]*$/.test(manifest.id) &&
    text(manifest.id) && text(manifest.title) && manifest.counts && manifest.groups, 'manifest');
  for (const [name,rows] of Object.entries({people,relationships,events,sources})) {
    check(Array.isArray(rows) && rows.length === manifest.counts[name],name);
  }
  for (const p of people) check(has(manifest.groups,p.group) && text(manifest.groups[p.group]),p.id);
  const tree = collectionTree(people,relationships,events,sources);
  if (manifest.defaultView) {
    const {people,degrees} = manifest.defaultView;
    check(Array.isArray(people) && people.every(p => typeof p.label === 'string' &&
      (p.ids ?? [p.id]).length && (p.ids ?? [p.id]).every(id => tree.profiles.has(id))));
    check(Array.isArray(degrees) && degrees.every(name => typeof name === 'string'));
  }
  return {...tree, manifest};
}

function collectionTree(records, relationships, events, sources) {
  const people = Object.create(null);
  const refs = new Map(sources.map(source => [source.id,source]));
  const profiles = new Map();
  const cited = row => check(Array.isArray(row.sources) && row.sources.length &&
    row.sources.every(key => refs.has(key)),row.id || row.person || row.from);
  for (const s of sources) check(text(s.id) && text(s.title),'source');
  check(records.length && refs.size === sources.length);
  for (const p of records) {
    cited(p);
    check(personId.test(p.id) && !profiles.has(p.id) && text(p.name) &&
      ['female','male','unknown'].includes(p.gender),p.id);
    check([p.alias,p.title].every(t => t == null || text(t)),p.id);
    check([p.birth,p.death,p.birthCirca].every(n => n == null || Number.isInteger(n)));
    check(p.generation == null || Number.isSafeInteger(p.generation) && p.generation > 0);
    // Earlier releases repeated the generation in the title field.
    const title = p.generation && /^[〇零一二三四五六七八九十百千廿卅卌0-9]+世$/u.test(p.title) ? '' : p.title || '';
    profiles.set(p.id,{...p,title,links:[],exams:[]});
    people[p.id] = {id:p.id, workspaceId:'jiapu', gender:p.gender, isLiving:false,
      firstname:p.name, surname:'', title, register:p.group, generation:p.generation, addendum:p.alias || '',
      bYear:String(p.birth ?? ''), dYear:String(p.death ?? ''),
      children:[], spouses:[], adoptiveFatherIds:[], events:[]};
  }
  for (const record of relationships) {
    const legacyGap = record.type === 'greatGrandparent' ? 3 : record.type === 'greatGreatGrandparent' ? 4 : 0;
    const edge = legacyGap ? {...record,type:'ancestor',generationGap:legacyGap} : record;
    cited(edge);
    check(['parent','adoptiveParent','spouse','ancestor','paternalCousin','paternalUncle','kinsman','lineageClaim'].includes(edge.type) &&
      ['accepted','reported','proposed'].includes(edge.status),edge.from);
    const a = people[edge.from], b = people[edge.to];
    check(a && b && a !== b);
    profiles.get(a.id).links.push(edge);
    profiles.get(b.id).links.push(edge);
    if (edge.type === 'ancestor') {
      check(Number.isSafeInteger(edge.generationGap) && edge.generationGap >= 2);
      check(['accepted','reported','proposed'].includes(edge.status));
      (b.ancestorClaims ||= []).push({ancestorId:a.id,generationGap:edge.generationGap,status:edge.status});
      continue;
    }
    if (edge.status !== 'accepted') continue;
    if (edge.type === 'spouse') {
      a.spouses.push(b.id);
      b.spouses.push(a.id);
    } else if (edge.type === 'adoptiveParent') {
      b.adoptiveFatherIds.push(a.id);
      a.children.push(b.id);
    } else if (edge.type === 'parent') {
      const field = a.gender === 'female' ? 'motherId' : 'bioFatherId';
      check(!b[field] && ['male','female'].includes(a.gender));
      b[field] = a.id;
      if (field === 'bioFatherId') a.children.push(b.id);
    }
  }
  for (const event of events) {
    cited(event);
    check(profiles.has(event.person) && text(event.type) &&
      ['accepted','reported','alternative'].includes(event.status),event.person);
    profiles.get(event.person).exams.push(event);
    const degree = degreeOf(event.type);
    const marks = people[event.person].events;
    if (event.status === 'accepted' && exams.has(degree) && Number.isInteger(event.year) &&
        !marks.some(m => m.name === degree && m.year === String(event.year))) {
      marks.push({name:degree,year:String(event.year)});
    }
  }
  const visiting = new Set(), done = new Set();
  function visit(id) {
    if (!id || done.has(id)) return;
    check(!visiting.has(id));
    visiting.add(id);
    const p = people[id];
    for (const parent of [p.bioFatherId,p.motherId,...p.adoptiveFatherIds]) visit(parent);
    for (const claim of p.ancestorClaims || []) if (claim.status === 'accepted') visit(claim.ancestorId);
    visiting.delete(id);
    done.add(id);
  }
  for (const id of profiles.keys()) visit(id);
  return {profiles,refs,people};
}

// The layout's children array is paternal. Use the evidence links here so
// descendants of daughters are in scope too, without following marriages upward.
function lineageScope(profiles) {
  // An explicit generation anchors a register, never a new parent edge.
  // Without any anchors there is no basis for picking a side of a marriage.
  const groups = new Set();
  for (const p of profiles.values()) if (p.generation) groups.add(p.group);
  if (!groups.size) return;
  const members = new Set();
  for (const p of profiles.values()) if (groups.has(p.group)) members.add(p.id);
  for (const id of members) {
    for (const edge of profiles.get(id).links) {
      if (edge.from === id && edge.status === 'accepted' &&
          (edge.type === 'parent' || edge.type === 'adoptiveParent')) members.add(edge.to);
    }
  }
  const spouses = new Set(), wives = new Map();
  for (const id of members) {
    const p = profiles.get(id);
    for (const edge of p.links) {
      if (edge.type !== 'spouse' || edge.status !== 'accepted') continue;
      const other = edge.from === id ? edge.to : edge.from;
      if (members.has(other)) continue;
      spouses.add(other);
      if (p.gender === 'female' && profiles.get(other).gender === 'male') {
        if (!wives.has(other)) wives.set(other,[]);
        wives.get(other).push(id);
      }
    }
  }
  // Exclude only the outside spouse's upper family. Other independent
  // registers remain searchable by degree even if they lack a generation.
  const outside = new Set(spouses);
  for (const id of outside) {
    for (const edge of profiles.get(id).links) {
      if (edge.to !== id || members.has(edge.from) || edge.status === 'proposed') continue;
      if (['parent','adoptiveParent','ancestor','paternalUncle'].includes(edge.type)) outside.add(edge.from);
    }
  }
  return {outside,spouses,wives};
}

function initialFilters({manifest,profiles}) {
  const options = manifest.defaultView;
  const scope = options && lineageScope(profiles);
  return {full:!options, scope, degrees:new Set(options?.degrees), people:new Set(options?.people.flatMap(p => p.ids ?? [p.id]))};
}

function degreeMatch(p, degree, scope) {
  return (!scope?.outside.has(p.id) || scope.wives.has(p.id)) &&
    p.exams.some(e => e.status === 'accepted' && (e.type === degree || degreeOf(e.type) === degree));
}

// Group the displays, without changing the recorded descent or inferring a
// shared ordinal. Never merge independently numbered registers via a spouse.
function registerViews(people) {
  const byGroup = new Map(), numbered = new Set(), adjacent = new Map();
  for (const p of Object.values(people)) {
    if (!p.register) return new Map();
    if (!byGroup.has(p.register)) {
      byGroup.set(p.register,new Set());
      adjacent.set(p.register,new Set());
    }
    byGroup.get(p.register).add(p.id);
    if (p.generation) numbered.add(p.register);
  }
  for (const p of Object.values(people)) {
    for (const id of [p.bioFatherId,p.motherId,...(p.adoptiveFatherIds || []),...(p.spouses || [])]) {
      const other = people[id]?.register;
      if (!other || other === p.register) continue;
      adjacent.get(p.register).add(other);
      adjacent.get(other).add(p.register);
    }
  }
  const views = new Map(), seen = new Set();
  for (const group of byGroup.keys()) if (numbered.has(group)) views.set(group,byGroup.get(group));
  for (const group of byGroup.keys()) {
    if (numbered.has(group) || seen.has(group)) continue;
    const cluster = new Set([group]), anchors = new Set();
    for (const g of cluster) {
      seen.add(g);
      for (const next of adjacent.get(g)) {
        if (numbered.has(next)) anchors.add(next);
        else cluster.add(next);
      }
    }
    // A group of in-laws with exactly one attachment follows that register.
    // Ambiguous ties stay separate. No additional links are introduced.
    if (anchors.size === 1) {
      const ids = views.get([...anchors][0]);
      for (const g of cluster) for (const id of byGroup.get(g)) ids.add(id);
    } else {
      for (const g of cluster) views.set(g,byGroup.get(g));
    }
  }
  return views;
}

// Include the union of the selected paths, even through a non-matching
// intermediary. Spouses and siblings are not a route to unrelated leaves.
function projectCollection(collection, filters, pinned, hiddenEvents = new Set(), branch) {
  const keep = new Set(), scope = filters.full ? undefined : filters.scope;
  for (const p of collection.profiles.values()) {
    if (branch && !branch.has(p.id)) continue;
    if (filters.full || p.id === pinned || filters.people.has(p.id) ||
        [...filters.degrees].some(degree => degreeMatch(p,degree,scope))) keep.add(p.id);
  }
  for (const id of keep) {
    const p = collection.people[id];
    for (const wife of scope?.wives.get(id) || []) if (!branch || branch.has(wife)) keep.add(wife);
    if (scope?.spouses.has(id) && id !== pinned) continue;
    // Show the named reference without making it a structural parent.
    for (const claim of p.ancestorClaims || []) if (!branch || branch.has(claim.ancestorId)) keep.add(claim.ancestorId);
    for (const parent of [p.bioFatherId,p.motherId,...p.adoptiveFatherIds]) if (parent && (!branch || branch.has(parent))) keep.add(parent);
  }
  const people = Object.create(null);
  const visible = k => keep.has(k);
  for (const id of collection.profiles.keys()) {
    if (!keep.has(id)) continue;
    const p = collection.people[id];
    people[id] = {...p, spouses:p.spouses.filter(visible), children:p.children.filter(visible),
      bioFatherId:visible(p.bioFatherId) ? p.bioFatherId : undefined,
      motherId:visible(p.motherId) ? p.motherId : undefined,
      ancestorClaims:p.ancestorClaims?.filter(c => visible(c.ancestorId)),
      adoptiveFatherIds:p.adoptiveFatherIds.filter(visible), events:p.events.map(e => ({...e,hidden:hiddenEvents.has(e.name)}))};
  }
  // Keep independent natal lines even when they meet through marriage.
  const roots = [];
  for (const p of Object.values(people)) {
    if (p.bioFatherId || p.adoptiveFatherIds.length) continue;
    if (!p.children.length && p.spouses.some(id => {
      const partner = people[id];
      return partner.bioFatherId || partner.children.length || partner.adoptiveFatherIds.length || id < p.id;
    })) continue;
    roots.push(p.id);
  }
  const [activeRootId,...additionalRootIds] = roots;
  return {activeRootId,additionalRootIds,people};
}

export { parseCollection, collectionTree, initialFilters, degreeMatch, projectCollection, registerViews };
