import {parseCollection, hometownSource} from './jiapu/collection.js';
export {parseCollection, collectionTree, initialFilters, degreeMatch, projectCollection} from './jiapu/collection.js';
import {descentTerm} from './jiapu/layout/family-logic.js';

// The URL supplies collection and person IDs only. Resolve the public repository
// once so that a new commit cannot change a relationship midway through a load.
const repo = 'liuyao12/jiapu-data';
const slug = /^[a-z][a-z0-9-]*$/;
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
  const snapshot = {manifest};
  await Promise.all(files.map(async name => {
    snapshot[name] = await json(base + id + '/' + name + '.json');
  }));
  return {...parseCollection(snapshot), sha, offlineHead};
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
  const source = hometownSource(collection.people,id);
  const origin = source && profiles.get(source.id);
  const hometown = origin ? '<div>籍貫　' + h(origin.hometown) + (origin.id === id ? '' :
    ' <small>據<a href="' + link(origin.id) + '">' + h(origin.name) + '</a>推定</small>' + cite(origin)) + '</div>' : '';
  const residences = p.residences.map(e =>
    '<li>' + (Number.isInteger(e.year) ? e.year+' ' : '') + h(e.type) + qualification(e.status) + cite(e) + '</li>');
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
  return '<section class="collection-profile">' + heading + hometown +
    '<div class="jp-links"><a href="' + link(id) + '">此人連結</a></div>' +
    list('居遷',residences) + list('科舉',exams) + list('親屬',links) + '<h3>出處</h3><ol>' + sources.join('') + '</ol>' +
    '<a class="collection-meta" target="_blank" rel="noopener noreferrer" href="' + dataURL(sha,manifest.id) +
    '">Jiāpu · ' + h(manifest.version) + ' · ' + sha.slice(0,7) + (offlineHead ? '（上次版本）' : '') + '</a></section>';
}
