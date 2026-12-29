import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {publishedYear} from '../assets/jiapu/layout/cbr-tree.js';
import {activeIds} from './export_person_summaries.mjs';
import {inclusiveBirthYear} from '../assets/person-life.js';
import {nativeTableURL} from '../assets/native-table-links.js';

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
  const snapshots={}, events={}, deaths={}, witnesses={}, targets={}, citedEvents={};
  const undated={},attestations={};
  const profiles=new Map(), dated=new Set(), tables=new Map();
  const chapters=new Map();
  async function checkPassage(a) {
    expect(/^[a-z]+$/.test(a.collection) && /^[a-z0-9-]+$/.test(a.file),a.paragraph_id);
    const file=path.join(root,'data/corpus',a.collection,a.file+'.json');
    if(!chapters.has(file)) chapters.set(file,JSON.parse(await fs.readFile(file,'utf8')));
    const c=chapters.get(file);
    expect(c.id===a.chapter_id && c.work_id===a.work_id && c.book_id===a.book_id &&
      c.paragraphs.some(p=>p.id===a.paragraph_id && p.text),a.paragraph_id);
  }
  async function tableRows(table_id) {
    if(!tables.has(table_id)) {
      const table=JSON.parse(await fs.readFile(path.join(root,'data/historical-tables',table_id+'.json'),'utf8'));
      expect(table.id===table_id,table_id);
      tables.set(table_id,table.fragments.flatMap(f=>f.rows));
    }
    return tables.get(table_id);
  }
  async function tableYear({table_id,table_cell_id,year_cell_id}) {
    expect(/^shiji-01[457]$/.test(table_id),table_id);
    const row=(await tableRows(table_id)).find(r=>r.year?.source_cell_id===year_cell_id);
    expect(row?.cells.some(c=>c.id===table_cell_id && c.text),table_cell_id);
    return row.year.era==='BCE' ? -row.year.value : row.year.value;
  }
  const witness=r=>r.url ? r.scope==='start' && r.url.startsWith('https://') && r.label :
    r.page && Number.isInteger(r.revision) && r.revision>0 && Number.isInteger(r.line) && r.line>0;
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
      expect(!('age' in p),id);
      if (ref.person_id) expect(ref.identity_passages?.length,id);
      for(const a of ref.attestations||[]) {
        expect(a.label && (!('year' in a) || (Number.isInteger(a.year) && a.year!==0)),id);
        if (a.table_id?.startsWith('xintangshu-')) {
          expect(nativeTableURL(a).startsWith('chancellors.html#') && !a.cell_id &&
            !('year' in a) && !('year_cell_id' in a),id);
          const rows=await tableRows(a.table_id);
          expect(rows.some(r=>r.cells.some(c=>c.id===a.table_cell_id && c.text)),id);
        } else if (a.table_id) expect(a.year===await tableYear(a),id);
        else if (a.paragraph_id) await checkPassage(a);
        else expect((a.url ? a.publication && a.url.startsWith('https://') : witness(a)) &&
          (!a.year || a.source_year),id);
        if (a.heading) expect(Number.isInteger(a.heading) && a.heading>0 && a.heading<a.line,id);
        if (a.calendar) expect(a.calendar==='gregorian' && a.year>0 && a.source_year.startsWith('公曆') && !ref.person_id,id);
        if (ref.person_id && !ref.candidate && a.year) {
          const rows=attestations[ref.person_id]??=[];
          if(!rows.some(r=>JSON.stringify(r)===JSON.stringify(a))) rows.push(a);
        }
      }
      const summary=ref.person_id && !ref.candidate && JSON.parse(await fs.readFile(
        path.join(root,'data/corpus/summaries',ref.person_id+'.json'),'utf8'));
      for(const [field,kind] of [['bYear','birth'],['dYear','death']]) {
        const keys=ref.facts?.[field];
        const direct=ref.vital_sources?.[field];
        if (direct) {
          const a=ref.attestations?.[direct.index], basis=direct.basis;
          expect(!ref.person_id && !ref.candidate && !keys && a?.year && !a.calendar && Number.isInteger(direct.index),id);
          if ('age_index' in direct) expect(basis && Number.isInteger(direct.age_index),id);
          if (basis) {
            const report=ref.attestations[direct.age_index ?? direct.index];
            expect(kind==='birth' && a.kind==='death' && report?.age_at_death===basis.age &&
              (report===a || (report.kind==='death_age' && !report.year)) &&
              basis.counting==='inclusive_chinese_civil_year' && basis.death_year===a.year &&
              ref.vital_sources.dYear?.index===direct.index && basis.year===inclusiveBirthYear(a.year,basis.age) &&
              basis.year && String(basis.year)===p[field],id);
          } else expect(a.kind===kind && String(a.year)===p[field],id);
          continue;
        }
        if (!(field in p) && !keys) continue;
        expect(summary && summary.id===ref.person_id && p[field] && keys?.length &&
          publishedYear(summary.life[kind])===p[field] && keys.every(key=>{
            const m=/^(birth|death)([0-9]+)$/.exec(key);
            const row=m && m[1]===kind && summary.life[kind][Number(m[2])];
            return row && ['source_attested','editorial_provisional','confirmed_from_death_age'].includes(row.status) &&
              row.choice!=='alternative' && publishedYear([row])===p[field] && summary.timeline_sources?.[key]?.length;
          }),id+'/'+field);
      }
      for(const [key,refs] of Object.entries(ref.undated_events || {})) {
        const e=p.events.find(event=>event.id===key);
        expect(summary && e && !('year' in e) && refs.length && refs.every(witness),key);
        (undated[ref.person_id]??=[]).push({label:e.title||e.name,evidence:refs});
      }
      for(const e of p.events) if('year' in e) dated.add(e);
      count+=p.events.length;
      expect(!profiles.has(id),id);
      // A collection entry isn't a user's saved CBR copy. In particular, a
      // person can appear in several collections without blocking local saves.
      profiles.set(id,{p,ref,key:item.key});
    }
    expect(count===item.events,item.key);
    for(const e of workspace.timelineEvents) {
      const ref=references[e.id];
      expect(ref,e.id);
      if ('year' in e) {
        const [start,end]=years(e);
        if (ref.tables) {
          const anchors=await Promise.all(ref.tables.map(tableYear));
          expect(anchors.length && start===anchors[0] && end===anchors.at(-1),e.id);
        } else expect(ref.witnesses?.some(r=>!r.scope && witness(r)),e.id);
      }
    }
    snapshots[item.key]=workspace;
  }
  for (const [id,row] of Object.entries(bindings)) {
    expect(active.has(id),id);
    const get=source=>profiles.get(source.split('/')[1]);
    const match=get(row.source);
    expect(!('layout' in row || 'layout_year' in row),id);
    if (row.periods) events[id]=[row.source,row.title,row.periods];
    if (row.event_forms) {
      expect(match?.ref.person_id===id,id);
      const items=match.p.events;
      expect(new Set(row.event_forms.map(r=>r[0])).size===row.event_forms.length,id);
      const periods=row.event_forms.map(([key,kind,...rest])=>{
        const event=items.find(e=>e.id===key);
        expect(event && dated.delete(event),key);
        return [kind,...years(event),...rest];
      });
      events[id]=[row.source,row.title,periods];
    }
    if (events[id]) {
      expect(row.evidence && events[id][2].length===Object.keys(row.evidence).length,id);
      for(const [j,[,start,end]] of events[id][2].entries()) {
        const refs=row.evidence[j];
        expect(Number.isInteger(start) && Number.isInteger(end) && start && end && start<=end &&
          refs?.length && refs.every(r=>witness(r) && (!r.scope || r.scope==='start')) &&
          (start===end || refs.some(r=>!r.scope)),id+'/'+j);
      }
      witnesses[id]=row.evidence;
      if (row.event_forms) citedEvents[row.source.split('/')[1]]=Object.fromEntries(
        Object.keys(row.evidence).map(j=>[row.event_forms[j][0],Number(j)]));
    }
    if (row.death_bound) {
      expect(match?.ref.person_id===id && Number(match.p.dYear),id);
      deaths[id]=Number(match.p.dYear);
    }
    if (match?.ref.person_id===id) targets[id]=match.key;
  }
  expect(!dated.size,[...dated][0]?.id);
  return {snapshots,events,deaths,witnesses,targets,citedEvents,undated,attestations};
}

const generated='// Generated from data/jiapu by scripts/export_jiapu_collections.mjs.\n';
const moduleText=(name,obj)=>'export const '+name+' = {\n'+Object.entries(obj).map(([k,v]) =>
  '  '+JSON.stringify(k)+': '+JSON.stringify(v)+',\n').join('')+'};\n';
export async function exportCollections(mode,directory) {
  const {snapshots,events,deaths,witnesses,targets,citedEvents,undated,attestations}=await collections();
  const outputs={
    'jiapu-event-index.js':generated+moduleText('jiapuEventIndex',events)+moduleText('periodWitnesses',witnesses)+moduleText('collectionKeys',targets)+moduleText('citedEvents',citedEvents)+moduleText('undatedEvents',undated)+moduleText('datedAttestations',attestations),
    'jiapu-sibling-years.js':generated+moduleText('jiapuParentDeathYears',deaths)
  };
  for(const [file,body] of Object.entries(outputs)) {
    const dest=path.join(root,'assets',file);
    if(mode==='--write') await fs.writeFile(dest,body);
    else expect(await fs.readFile(dest,'utf8')===body,file);
  }
  if(mode==='--mini') {
    // Undated leads stay in the research inventory, outside the dated tree cache.
    for (const workspace of Object.values(snapshots)) {
      for (const p of Object.values(workspace.people)) p.events=p.events.filter(e=>e.year);
      workspace.timelineEvents=workspace.timelineEvents.filter(e=>e.year);
    }
    const dest=path.join(directory,'utils/cbr-collection-cache.js');
    const body=generated+'const data = '+JSON.stringify(snapshots)+';\nmodule.exports = key => JSON.parse(JSON.stringify(data[key]));\n';
    await fs.writeFile(dest,body);
  }
}
if(process.argv[1]===fileURLToPath(import.meta.url)) await exportCollections(...process.argv.slice(2));
