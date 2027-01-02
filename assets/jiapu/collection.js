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
    check([p.alias,p.title,p.hometown,p.bDate,p.dDate].every(t => t == null || text(t)),p.id);
    check([p.birth,p.death,p.birthCirca].every(n => n == null || Number.isInteger(n)));
    check(p.generation == null || Number.isSafeInteger(p.generation) && p.generation > 0);
    // Earlier releases repeated the generation in the title field.
    const title = p.generation && /^[〇零一二三四五六七八九十百千廿卅卌0-9]+世$/u.test(p.title) ? '' : p.title || '';
    profiles.set(p.id,{...p,title,links:[],exams:[],residences:[]});
    people[p.id] = {id:p.id, workspaceId:'jiapu', gender:p.gender, isLiving:false,
      firstname:p.name, surname:'', title, register:p.group, generation:p.generation, addendum:p.alias || '',
      ...(p.hometown ? {hometown:p.hometown.trim()} : {}),
      ...(p.bDate ? {bDate:p.bDate.trim()} : {}),
      ...(p.dDate ? {dDate:p.dDate.trim()} : {}),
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
    const profile = profiles.get(event.person);
    if (/^(遷居|寓居|僑寓|退居|隨父寓|居於).+/u.test(event.type)) {
      profile.residences.push(event);
      if (event.status === 'accepted') {
        const p = people[event.person];
        const label = (Number.isInteger(event.year) ? event.year+' ' : '') + event.type;
        p.addendum = [p.addendum,label].filter(Boolean).join(' ');
      }
      continue;
    }
    profile.exams.push(event);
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

// Mirror Jiāpu traversal. A daughter leads to her husband's household,
// never to his parents. His children can include stepchildren, whose
// recorded mother remains in the evidence and is not inferred here.
function householdScope(people) {
  if (!Object.values(people).some(p=>p.generation)) return;
  const registers = registerViews(people);
  if (!registers.size) return;
  const native = new Set(), members = new Set(), partners = new Map(), husbands = new Set();
  for (const p of Object.values(people)) {
    if (registers.has(p.register)) native.add(p.id);
  }
  for (const id of native) members.add(id);
  for (const id of members) {
    const p = people[id];
    const fathers = p.gender === 'female' ? p.spouses || [] : [id];
    for (const father of fathers) {
      for (const child of people[father]?.children || []) if (people[child]) members.add(child);
    }
  }
  for (const id of members) {
    const p = people[id];
    for (const spouse of p.spouses || []) {
      if (!people[spouse] || members.has(spouse)) continue;
      if (!partners.has(spouse)) partners.set(spouse,[]);
      partners.get(spouse).push(id);
      if (p.gender === 'female' && people[spouse].gender === 'male') husbands.add(spouse);
    }
  }
  const visible = id => members.has(id) || partners.has(id);
  return {native,members,partners,husbands,visible};
}

function initialFilters({manifest,people}) {
  const options = manifest.defaultView;
  const scope = householdScope(people);
  return {full:!options, scope, degrees:new Set(options?.degrees),
    people:new Set(options?.people.flatMap(p => p.ids ?? [p.id]).filter(id=>!scope || scope.visible(id)))};
}

function degreeMatch(p, degree, scope) {
  return (!scope || scope.members.has(p.id) || scope.husbands.has(p.id)) &&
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

// Consult the complete family before filtering out a spouse's parents.
// Like Jiāpu's editor hint, prefer the nearest father, then siblings and
// children. Use only recorded origins and never cross a marriage or adoption.
function hometownSource(people,id) {
  const person = people[id];
  if (!person) return;
  const seen = new Set();
  for (let p = person; p && !seen.has(p.id); p = people[p.bioFatherId]) {
    if (p.hometown?.trim() && !p.inferredHometown) return p;
    seen.add(p.id);
  }
  const father = people[person.bioFatherId];
  for (const relative of [father, person.gender === 'male' && person]) {
    if (!relative) continue;
    const known = (relative.children || []).map(key => people[key]).filter(p =>
      p?.bioFatherId === relative.id && p.hometown?.trim() && !p.inferredHometown);
    if (known.length) {
      const place = p => p.hometown.replace(/[縣县]$/u,'');
      return known.every(p => place(p) === place(known[0])) ? known[0] : undefined;
    }
  }
}

function withHometown(people,p) {
  const source = p.hometown ? p : hometownSource(people,p.id);
  if (!source) return p;
  const hometown = source.hometown;
  // Compact qualified county names consistently on both canvases. Keep
  // one-character counties such as 吳縣 legible and retain the full citation.
  const county = hometown.match(/(?:府|省|直隸|直隶|浙江|江蘇|江苏|福建|山東|山东)([^府省縣县]{1,2})([縣县州])$/u);
  const label = county && (county[1].length === 1 ? county[1]+county[2] : county[1]);
  return {...p,hometown,...(p === source ? {} : {inferredHometown:true}),
    ...(label && !p.hometownDisplay ? {hometownDisplay:label} : {})};
}

// Use only the selected households in the layout. The source profiles
// retain both sides of every relationship for search and citations.
function householdTree(source,scope,keep,hiddenEvents) {
  const people = Object.create(null);
  const visible = id => (!keep || keep.has(id)) && (!scope || scope.visible(id));
  for (const p of Object.values(source)) {
    if (!visible(p.id)) continue;
    const partner = scope?.partners.has(p.id);
    const parent = id => !partner && id && visible(id) ? id : undefined;
    people[p.id] = {...withHometown(source,p), spouses:(p.spouses || []).filter(visible), children:(p.children || []).filter(visible),
      bioFatherId:parent(p.bioFatherId), motherId:parent(p.motherId),
      ancestorClaims:p.ancestorClaims?.filter(c => parent(c.ancestorId)),
      adoptiveFatherIds:(p.adoptiveFatherIds || []).filter(parent),
      events:(p.events || []).map(e => hiddenEvents ? {...e,hidden:hiddenEvents.has(e.name)} : {...e})};
    if (p.adoptiveFatherId) people[p.id].adoptiveFatherId = parent(p.adoptiveFatherId);
  }
  const roots = [];
  for (const p of Object.values(people)) {
    if (scope && !scope.native.has(p.id)) continue;
    if (p.bioFatherId || p.adoptiveFatherIds.length || p.adoptiveFatherId) continue;
    if (!p.children.length && p.spouses.some(id => {
      if (scope && !scope.native.has(id)) return false;
      const partner = people[id];
      return partner.bioFatherId || partner.children.length || partner.adoptiveFatherIds.length || id < p.id;
    })) continue;
    roots.push(p.id);
  }
  const [activeRootId,...additionalRootIds] = roots;
  return {activeRootId,additionalRootIds,people};
}

// Include the union of selected paths, including a spouse's attachment
// to the natal branch even when selected alone or by a deep link.
function projectCollection(collection, filters, pinned, hiddenEvents = new Set(), branch) {
  const keep = new Set(), scope = filters.scope || householdScope(collection.people);
  const eligible = id => (!branch || branch.has(id)) && (!scope || scope.visible(id));
  for (const p of collection.profiles.values()) {
    if (!eligible(p.id)) continue;
    if (filters.full || p.id === pinned || filters.people.has(p.id) ||
        [...filters.degrees].some(degree => degreeMatch(p,degree,scope))) keep.add(p.id);
  }
  for (const id of keep) {
    const p = collection.people[id];
    const attachments = scope?.partners.get(id);
    if (attachments) {
      for (const spouse of attachments) if (eligible(spouse)) keep.add(spouse);
      continue;
    }
    for (const claim of p.ancestorClaims || []) if (eligible(claim.ancestorId)) keep.add(claim.ancestorId);
    for (const parent of [p.bioFatherId,p.motherId,...p.adoptiveFatherIds]) if (parent && eligible(parent)) keep.add(parent);
  }
  return householdTree(collection.people,scope,keep,hiddenEvents);
}

export { parseCollection, collectionTree, initialFilters, degreeMatch, projectCollection, registerViews, householdScope, householdTree, hometownSource, withHometown };
