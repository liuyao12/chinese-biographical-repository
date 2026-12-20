import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {activeIds} from './export_person_summaries.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const read = async k => JSON.parse(await fs.readFile(path.join(root,'data/jiapu',k+'.json'),'utf8'));
const expect = (ok,id) => { if (!ok) throw Error('Invalid Jiāpu collection reference: '+id); };
function years(event) {
  const match = /^(-?\d+)(?:[-~](-?\d+))?$/.exec(event.year);
  expect(match,event.id);
  const [a,b]=[Number(match[1]),Number(match[2] || match[1])];
  expect(a && b && a <= b,event.id);
  return [a,b];
}
export async function collections() {
  const {collections} = await read('index'), {bindings}=await read('display');
  const active = new Set(await activeIds(root));
  const snapshots={}, events={}, ages={}, deaths={}, witnesses={}, targets={}, citedEvents={};
  const profiles=new Map();
  for (const item of collections) {
    const group=await read(item.key);
    const {workspace, references}=group;
    expect(workspace.activeRootId===item.rootId && workspace.people[item.rootId] &&
      Object.keys(workspace.people).length===item.people && item.version===group.version &&
      workspace.timelineEvents.length===item.shared,item.key);
    let count=0;
    for(const [id,p] of Object.entries(workspace.people)) {
      const ref=references[id];
      expect(id===p.id && ref && (!ref.person_id || active.has(ref.person_id)),id);
      for (const link of [p.bioFatherId,p.motherId,p.adoptiveFatherId,...(p.adoptiveFatherIds||[]),
        ...p.children,...p.spouses].filter(Boolean)) expect(workspace.people[link],link);
      expect(new Set(p.events.map(e=>e.id)).size===p.events.length,id);
      p.events.forEach(years);
      count+=p.events.length;
      expect(!profiles.has(id),id);
      // A collection entry isn't a user's saved CBR copy. In particular, a
      // person can appear in several collections without blocking local saves.
      profiles.set(id,{p,ref,key:item.key});
    }
    expect(count===item.events,item.key);
    for(const e of workspace.timelineEvents) expect(references[e.id],e.id);
    snapshots[item.key]=workspace;
  }
  for (const [id,row] of Object.entries(bindings)) {
    expect(active.has(id),id);
    const get=source=>profiles.get(source.split('/')[1]);
    const match=get(row.source);
    if (row.periods) events[id]=[row.source,row.title,row.periods];
    if (row.event_forms) {
      expect(match?.ref.person_id===id,id);
      const items=match.p.events;
      expect(items.length===row.event_forms.length && new Set(row.event_forms.map(r=>r[0])).size===items.length,id);
      const periods=row.event_forms.map(([key,kind,...rest])=>{
        const event=items.find(e=>e.id===key);
        expect(event,key);
        return [kind,...years(event),...rest];
      });
      events[id]=[row.source,row.title,periods];
    }
    if (row.evidence) {
      for(const [j,refs]of Object.entries(row.evidence)) {
        expect(events[id][2][j] && refs.every(r=>r.url ? r.scope==='start' && r.url.startsWith('https://') && r.label :
          r.page && r.revision>0 && r.line>0),id);
      }
      witnesses[id]=row.evidence;
      if (row.event_forms) citedEvents[row.source.split('/')[1]]=Object.fromEntries(
        Object.keys(row.evidence).map(j=>[row.event_forms[j][0],Number(j)]));
    }
    if (row.layout) {
      const year=row.layout_year || Number(get(row.layout)?.p.bYear);
      expect(Number.isInteger(year) && year && (row.layout_year || get(row.layout)?.ref.person_id===id),id);
      ages[id]=[year,row.layout];
    }
    if (row.death_bound) {
      expect(match?.ref.person_id===id && Number(match.p.dYear),id);
      deaths[id]=Number(match.p.dYear);
    }
    if (match?.ref.person_id===id) targets[id]=match.key;
  }
  return {snapshots,events,ages,deaths,witnesses,targets,citedEvents};
}

const generated='// Generated from data/jiapu by scripts/export_jiapu_collections.mjs.\n';
const moduleText=(name,obj)=>'export const '+name+' = {\n'+Object.entries(obj).map(([k,v]) =>
  '  '+JSON.stringify(k)+': '+JSON.stringify(v)+',\n').join('')+'};\n';
export async function exportCollections(mode,directory) {
  const {snapshots,events,ages,deaths,witnesses,targets,citedEvents}=await collections();
  const outputs={
    'jiapu-event-index.js':generated+moduleText('jiapuEventIndex',events)+moduleText('periodWitnesses',witnesses)+moduleText('collectionKeys',targets)+moduleText('citedEvents',citedEvents),
    'jiapu-sibling-years.js':generated+moduleText('jiapuSiblingYears',ages)+moduleText('jiapuParentDeathYears',deaths)
  };
  for(const [file,body] of Object.entries(outputs)) {
    const dest=path.join(root,'assets',file);
    if(mode==='--write') await fs.writeFile(dest,body);
    else expect(await fs.readFile(dest,'utf8')===body,file);
  }
  if(mode==='--mini') {
    const dest=path.join(directory,'utils/cbr-collection-cache.js');
    const body=generated+'const data = '+JSON.stringify(snapshots)+';\nmodule.exports = key => JSON.parse(JSON.stringify(data[key]));\n';
    await fs.writeFile(dest,body);
  }
}
if(process.argv[1]===fileURLToPath(import.meta.url)) await exportCollections(...process.argv.slice(2));
