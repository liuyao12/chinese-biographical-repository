import {descentTerm} from './jiapu/layout/family-logic.js';

// The URL supplies collection and person IDs only. Resolve the public repository
// once so that a new commit cannot change a relationship midway through a load.
const repo = 'liuyao12/jiapu-data';
const slug = /^[a-z][a-z0-9-]*$/;
const personId = /^p[0-9]+$/;
const revision = /^[0-9a-f]{40}$/;
const files = ['people','relationships','events','sources'];
export const examColors = new Map([['進士','#bb221a'],['舉人','#187955']]);
export const dataURL = (sha, path) => 'https://github.com/' + repo + '/tree/' + sha + '/' + path;
export const familyLink = (id, person) => '#jiapu/' + id + (person ? '/' + person : '');

function check(ok) {
  if (!ok) throw new Error('Invalid Jiāpu collection');
}

async function json(url) {
  const response = await fetch(url, {credentials:'omit',referrerPolicy:'no-referrer'});
  if (!response.ok) throw new Error('Jiāpu data unavailable');
  return response.json();
}

let catalogue;
export function getCatalogue() {
  if (!catalogue) catalogue = resolveCatalogue().catch(error => {
    catalogue = undefined;
    throw error;
  });
  return catalogue;
}

async function resolveCatalogue() {
  let sha, offlineHead = false;
  try {
    ({sha} = await json('https://api.github.com/repos/' + repo + '/commits/main'));
    check(revision.test(sha));
  } catch (error) {
    // A shared IP may reach the anonymous GitHub API limit. Use only a known
    // immutable revision, and identify it as such in the profile panel.
    try { sha = localStorage.getItem('renwen.jiapu-data.commit'); } catch {}
    if (!revision.test(sha)) throw error;
    offlineHead = true;
  }
  const base = 'https://raw.githubusercontent.com/' + repo + '/' + sha + '/';
  const {schemaVersion,collections} = await json(base + 'catalog.json');
  check(schemaVersion === 1 && Array.isArray(collections));
  for (const item of collections) {
    check(slug.test(item.id) && item.manifest === item.id + '/manifest.json' && typeof item.title === 'string');
  }
  try { localStorage.setItem('renwen.jiapu-data.commit',sha); } catch {}
  return {sha, base, collections, offlineHead};
}

export async function loadCollection(id) {
  check(slug.test(id));
  const {sha,base,collections,offlineHead} = await getCatalogue();
  const entry = collections.find(item => item.id === id);
  check(entry);
  const manifest = await json(base + entry.manifest);
  check(manifest.id === id && manifest.title === entry.title && manifest.schemaVersion === 1);
  const rows = await Promise.all(files.map(async name => {
    const values = await json(base + id + '/' + name + '.json');
    check(Array.isArray(values) && values.length === manifest.counts[name]);
    return values;
  }));
  const tree = collectionTree(...rows);
  if (manifest.defaultView) {
    const {people,degrees,lineageGroups} = manifest.defaultView;
    if (lineageGroups !== undefined) check(Array.isArray(lineageGroups) && lineageGroups.length &&
      lineageGroups.every(key => typeof key === 'string' && Object.hasOwn(manifest.groups,key)));
    check(Array.isArray(people) && people.every(p => typeof p.label === 'string' &&
      (p.ids ?? [p.id]).length && (p.ids ?? [p.id]).every(id => tree.profiles.has(id))));
    check(Array.isArray(degrees) && degrees.every(name => typeof name === 'string'));
  }
  return {...tree, manifest, sha, offlineHead};
}

export function collectionTree(records, relationships, events, sources) {
  const people = Object.create(null);
  const refs = new Map(sources.map(source => [source.id,source]));
  const profiles = new Map();
  const cited = row => check(row.sources?.length && row.sources.every(key => refs.has(key)));
  check(records.length && refs.size === sources.length);
  for (const p of records) {
    cited(p);
    check(personId.test(p.id) && !profiles.has(p.id) && typeof p.name === 'string' && p.name);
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
    check(profiles.has(event.person));
    profiles.get(event.person).exams.push(event);
    if (event.status === 'accepted' && examColors.has(event.type) && Number.isInteger(event.year)) {
      people[event.person].events.push({name:event.type,year:String(event.year)});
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
function lineageScope(profiles, groups) {
  const members = new Set();
  for (const p of profiles.values()) if (groups.includes(p.group)) members.add(p.id);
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
  return {members,spouses,wives};
}

export function initialFilters({manifest,profiles}) {
  const options = manifest.defaultView;
  const scope = options?.lineageGroups && lineageScope(profiles,options.lineageGroups);
  return {full:!options, scope, degrees:new Set(options?.degrees), people:new Set(options?.people.flatMap(p => p.ids ?? [p.id]))};
}

export function degreeMatch(p, degree, scope) {
  return (!scope || scope.members.has(p.id) || scope.wives.has(p.id)) &&
    p.exams.some(e => e.status === 'accepted' && e.type === degree);
}

// Include the union of the selected paths, even through a non-matching
// intermediary. Spouses and siblings are not a route to unrelated leaves.
export function projectCollection(collection, filters, pinned, hiddenEvents = new Set()) {
  const keep = new Set(), scope = filters.full ? undefined : filters.scope;
  for (const p of collection.profiles.values()) {
    if (filters.full || p.id === pinned || filters.people.has(p.id) ||
        [...filters.degrees].some(degree => degreeMatch(p,degree,scope))) keep.add(p.id);
  }
  for (const id of keep) {
    const p = collection.people[id];
    for (const wife of scope?.wives.get(id) || []) keep.add(wife);
    if (scope?.spouses.has(id) && id !== pinned) continue;
    // Show the named reference without making it a structural parent.
    for (const claim of p.ancestorClaims || []) keep.add(claim.ancestorId);
    for (const parent of [p.bioFatherId,p.motherId,...p.adoptiveFatherIds]) if (parent) keep.add(parent);
  }
  const people = Object.create(null);
  for (const id of collection.profiles.keys()) {
    if (!keep.has(id)) continue;
    const p = collection.people[id];
    const visible = k => keep.has(k);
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

const kin = {
  parent:['子女','生親'], adoptiveParent:['嗣子女','嗣親'], spouse:['配偶','配偶'],
  paternalCousin:['堂親','堂親'], paternalUncle:['姪輩','伯叔'],
  kinsman:['親族','親族'], lineageClaim:['支系說','支系說']
};
const qualification = status => status === 'accepted' ? '' :
  '<small>' + (status === 'alternative' ? '異說' : status === 'proposed' ? '推測' : '待核') + '</small>';

export function collectionPanel(collection, id, h, generation = '') {
  const {profiles,refs,manifest,sha,offlineHead} = collection;
  const p = profiles.get(id);
  const link = key => familyLink(manifest.id,key);
  const citations = new Map();
  function cite(row) {
    return '<sup>' + row.sources.map(key => {
      if (!citations.has(key)) citations.set(key,citations.size + 1);
      return citations.get(key);
    }).join('·') + '</sup>';
  }
  const bio = [manifest.groups[p.group],p.nameStatus ? '姓名待核' : '',p.alias].filter(Boolean).map(h).join(' · ');
  const dates = [p.birth || (p.birthCirca ? '約' + p.birthCirca : ''),p.death];
  const years = dates.some(Boolean) ? dates.map(y => h(y || '？')).join('–') : '生卒未詳';
  const heading = '<div class="collection-meta">' + bio + '</div><h2>' +
    (p.title ? h(p.title) + ' ' : generation ? '<small>' + h(generation) + '</small> ' : '') + h(p.name) + '</h2>' + years + cite(p);
  const exams = p.exams.map(e => {
    const when = Number.isInteger(e.year) && e.status === 'accepted'
      ? '<button type="button" data-at-year="' + e.year + '">' + e.year + '</button>'
      : h(e.year || e.range?.join('–') || '年份未詳');
    return '<li>' + when + ' ' + h(e.type) + qualification(e.status) + cite(e) + '</li>';
  });
  const links = p.links.map(edge => {
    const outgoing = edge.from === id;
    const other = profiles.get(outgoing ? edge.to : edge.from);
    if (edge.type === 'ancestor') {
      const relation = descentTerm(edge.generationGap,profiles.get(edge.to).gender);
      const name = '<a href="' + link(other.id) + '">' + h(other.name) + '</a>';
      const statement = outgoing ? relation + ' ' + name : name + '之' + relation;
      return '<li>' + statement + qualification(edge.status) + cite(edge) +
        '<br><small>相隔 ' + edge.generationGap + ' 代' + (edge.sourceTerm ? ' · 原文「' + h(edge.sourceTerm) + '」' : '') + '</small></li>';
    }
    let term = kin[edge.type]?.[outgoing ? 0 : 1] || edge.type;
    if (edge.type === 'lineageClaim' && edge.sourceTerm) term += '「' + edge.sourceTerm + '」';
    if (edge.type === 'parent') term = outgoing ? (other.gender === 'female' ? '女' : '子') :
      (other.gender === 'female' ? '母' : '父');
    return '<li>' + h(term) + ' <a href="' + link(other.id) + '">' + h(other.name) + '</a>' +
      qualification(edge.status) + cite(edge) + '</li>';
  });
  const sources = [...citations.keys()].map(key => {
    const s = refs.get(key);
    const label = [s.title,s.volume && '卷' + s.volume,s.pdfPage && '影像' + s.pdfPage].filter(Boolean).map(h).join(' · ');
    let url;
    try { url = new URL(s.url); } catch {}
    if (url?.protocol !== 'https:' || url.username || url.password) return '<li>' + label + '</li>';
    if (s.pdfPage && url.hostname === 'commons.wikimedia.org') url.searchParams.set('page',s.pdfPage);
    return '<li><a target="_blank" rel="noopener noreferrer" href="' + h(url.href) + '">' + label + '</a></li>';
  });
  const list = (name,rows) => rows.length ? '<h3>' + name + '</h3><ul>' + rows.join('') + '</ul>' : '';
  return '<section class="collection-profile">' + heading +
    '<div class="jp-links"><a href="' + link(id) + '">此人連結</a></div>' +
    list('科舉',exams) + list('親屬',links) + '<h3>出處</h3><ol>' + sources.join('') + '</ol>' +
    '<a class="collection-meta" target="_blank" rel="noopener noreferrer" href="' + dataURL(sha,manifest.id) +
    '">Jiāpu · ' + h(manifest.version) + ' · ' + sha.slice(0,7) + (offlineHead ? '（上次版本）' : '') + '</a></section>';
}
