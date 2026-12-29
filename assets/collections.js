import {foldVariants} from './search-variants.js';
import {escapeHTML as h,safeURL} from './core.js';
import {yearWithCycle} from './year-display.js';
import {citedEvents,periodWitnesses} from './jiapu-event-index.js';

import {claimSources,citation} from './jiapu-collection-sources.js';
import {loadChapterDirectory} from './source-caption.js';
import {publishedYear} from './jiapu/layout/cbr-tree.js';

const directory=loadChapterDirectory();
async function personData(id) {
  const get=async type=>{
    const response=await fetch('data/corpus/'+type+'/'+encodeURIComponent(id)+'.json');
    if (!response.ok) throw Error(type);
    return response.json();
  };
  return Promise.all([get('profiles'),get('summaries')]);
}
const $=s=>document.querySelector(s);
const load=async key=>{
  const res=await fetch('data/jiapu/'+encodeURIComponent(key)+'.json');
  if (!res.ok) throw Error('collection');
  return res.json();
};
const link=(url,text,current=false)=>'<a href="'+h(url)+'"'+(current?' aria-current="page"':'')+'>'+h(text)+'</a>';
const external=(url,text)=>safeURL(url) || url.startsWith('shiji.html#') ? link(url,text) : '';
const name=p=>[p.title,(p.surname||'')+(p.firstname||'')].filter(Boolean).join(' ') || p.name || '未詳';
const labels={surname:'姓',firstname:'名',title:'稱號',bYear:'生',dYear:'卒',bioFatherId:'父',motherId:'母',spouses:'配偶',adoptiveFatherIds:'養父'};
const cache=new Map();
let version=0;
async function show() {
  const ticket=++version;
  const {collections}=await (cache.get('index') || cache.set('index',load('index')).get('index'));
  const [group,requested]=location.hash.slice(1).split('/').map(decodeURIComponent);
  const {key,rootId}=collections.find(c=>c.key===group)||collections[0];
  if(!cache.has(key))cache.set(key,load(key));
  const {workspace,references,label,version:edition}=await cache.get(key);
  if(ticket!==version)return;
  const entries=new Map([...Object.entries(workspace.people),...workspace.timelineEvents.map(e=>[e.id,e])]);
  const id=entries.has(requested)?requested:rootId;
  const p=entries.get(id),ref=references[id],person=ref.person_id;
  const go=k=>link('#'+key+'/'+encodeURIComponent(k),name(entries.get(k)),k===id);
  $('nav').innerHTML=collections.map(c=>link('#'+c.key,c.label+' · '+c.people,c.key===key)).join('');
  const input=$('input');
  if(input.dataset.key!==key)input.value='';
  input.dataset.key=key;
  input.oninput=()=>{
    const q=foldVariants(input.value.trim());
    $('#list').innerHTML=[...entries].filter(([,r])=>foldVariants(name(r)).includes(q)).map(([k])=>go(k)).join('')||'未檢出';
  };
  input.oninput();
  const selected=$('#list [aria-current]');
  if(selected)$('#list').scrollTop+=selected.getBoundingClientRect().top-$('#list').getBoundingClientRect().top-32;
  const facts=ref.facts||{}, observations=ref.judgments||[];
  const [profile,summary]=person ? await personData(person) : [];
  const titles=await directory;
  if(ticket!==version)return;
  const refs=rows=>[...new Set(rows.map(r=>{
    const item=citation(r,titles);
    return item ? link(...item) : '';
  }).filter(Boolean))].join('　');
  const sources=k=>refs(claimSources(profile,summary,ref,k));
  const detail=['bYear','dYear'].map(k=>{
    const direct=ref.vital_sources?.[k];
    const evidence=direct ? refs([direct.index,direct.age_index].filter(Number.isInteger)
      .map(i=>ref.attestations[i])) : sources(k);
    const year=direct ? p[k] : publishedYear(summary?.life[k==='bYear'?'birth':'death']);
    const basis=k==='bYear' && (direct?.basis || summary?.life.birth[0]?.basis);
    const method=basis?'（據卒年及卒時虛歲'+h(basis.age)+'歲核定）':'';
    return year && evidence ? '<p>'+labels[k]+' '+h(yearWithCycle(year))+method+'　'+evidence+'</p>' : '';
  }).join('');
  const kin=[['父',p.bioFatherId||ref.father_from_child_list],['母',p.motherId],['養父',...(p.adoptiveFatherIds||[])],
    ['配偶',...(p.spouses||[])],['子女',...(p.children||[])]].filter(a=>a[1]);
  const citations=citedEvents[id];
  function event(e) {
    const j=citations?.[e.id];
    const docs=periodWitnesses[person]?.[j] || ref.undated_events?.[e.id] || ref.witnesses || [];
    const passage=ref.passage && !(id==='zhou_eastward' && ref.passage.endsWith(':p040'))?[{work_id:'w-shiji',chapter_id:ref.passage.split(':')[0],paragraph_id:ref.passage}]:[];
    const cells=(ref.tables||[]).flatMap(r=>[r,{...r,table_cell_id:r.year_cell_id}]);
    const links=refs([...docs,...passage,...cells]);
    const start=docs.length && docs.every(r=>r.scope==='start');
    const dated=links && !docs.some(r=>['disputed','event_only'].includes(r.scope)) &&
      (cells.length || docs.length && !ref.undated_events?.[e.id]);
    const m=dated && /^(-?\d+)(?:[-~](-?\d+))?$/.exec(e.year);
    const years=m?[...new Set(m.slice(1,start?2:3).filter(Boolean))].map(yearWithCycle).join('–'):'';
    const note=[ref.scope_note,...docs.map(r=>r.note)].filter(Boolean).join(' ');
    return '<li>'+h((years?years+(start?'（始）':'')+'　':'')+(e.title||e.name))+
      (!links?' <small>原例線索，待核</small>':(!years?' <small>繫年待核</small>':'')+' '+links)+
      (note?'<br><small>'+h(note)+'</small>':'')+'</li>';
  }
  const datedAge=summary?.life.reported_age;
  const alternative=summary?.life.death[0]?.alternative;
  const age=datedAge && !ref.candidate && summary.timeline_sources?.reported_age?.length ?
    '<p>'+h(yearWithCycle(datedAge.at)+'　'+(datedAge.era||'卒時')+'報齡'+datedAge.age+'歲')+
    '　'+refs(summary.timeline_sources.reported_age)+'</p>'+h(datedAge.note) : '';
  const leads=[...(p.sources||[]),...(ref.bibliography||[])];
  const claims=Object.keys(facts).filter(k=>!['bYear','dYear'].includes(k)).map(k=>{
    const [field,target]=k.split('/'),links=sources(k);
    return links?'<li>'+h(labels[field]+(target?' '+name(entries.get(target)):''))+'　'+links+'</li>':'';
  }).join('');
  const sub=(title,body)=>body?'<h3>'+title+'</h3>'+body:'';
  const records=(ref.attestations||[]).map(a=>{
    const docs=a.year_cell_id?[a,{...a,table_cell_id:a.year_cell_id}]:[a];
    const date=a.calendar==='gregorian' ? a.source_year.replace('公曆','公曆'+a.year+'年') :
      [a.year && yearWithCycle(a.year),a.source_year].filter(Boolean).join('　');
    return '<li>'+h([date,a.label].filter(Boolean).join('　'))+
      '　'+refs(docs)+'</li>';
  });
  $('article').innerHTML='<small>'+h(label)+' · 原例第'+h(edition)+'版 · 原例條目 '+h(id)+'</small><h2>'+h(name(p))+'</h2>'+
    (person?'<p>'+link('timeline.html#'+encodeURIComponent(person),'世系圖')+' '+link('person.html#'+encodeURIComponent(person),ref.candidate?'CBR 候選記錄與出處':'CBR 原始記錄與出處')+'</p>':
      p.events?'<small>尚未確認 CBR 身份</small>':'')+
    (person?sub(ref.candidate?'候選人物原文':'人物原文',sources('identity')):'')+
    (ref.identity_note?'<p>'+h(ref.identity_note)+'</p>':'')+
    (alternative?'<p>'+h('異記　'+alternative.year_label+'　'+alternative.note)+'</p>':'')+
    detail+age+sub(ref.candidate?'候選記錄的陳述':'逐項出處',claims?'<ul>'+claims+'</ul>':'')+
    sub('文獻所見',records.length?(ref.witness_name?'<p>原書稱名　'+h(ref.witness_name)+'</p>':'')+
      '<ul>'+records.join('')+'</ul>':'')+
    sub('記事',p.events?.length||!p.events?'<ul>'+(p.events||[p]).map(event).join('')+'</ul>':'')+
    sub('原例親屬索引 · 未逐項核定',kin.map(([l,...ids])=>'<p>'+l+'　'+ids.map(go).join(' ')+'</p>').join(''))+
    sub('考證',observations.map(r=>'<p>'+h(r.note)+' '+r.references.map((url,i)=>external(url,'出處 '+(i+1))).join(' ')+'</p>').join('')+ (p.sourceNotes?'<p>原例附註（待核）　'+h(p.sourceNotes)+'</p>':''))+
    sub('檢索線索 · 尚待核對', [...(ref.concordance||[]).map(([page,revision,line,term])=>
      '<p>'+refs([{page,revision,line}])+'「'+h(term)+'」</p>'),...leads.map(url=>'<p>'+external(url,new URL(url).hostname+' · '+decodeURI(url).split('/').pop())+'</p>')].join(''));
}
function render(){show().catch(()=>{$('article').textContent='無法讀取史例，請重新載入。';});}
window.addEventListener('hashchange',render);
render();
