import {foldVariants} from './search-variants.js';
import {escapeHTML as h,safeURL} from './core.js';
import {yearWithCycle} from './year-display.js';
import {citedEvents,periodWitnesses} from './jiapu-event-index.js';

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
const witness=r=>r.url ? external(r.url,r.label) : link('https://zh.wikisource.org/w/index.php?oldid='+r.revision,
  r.page.replace(' (維基文庫點校本)/',' · ')+' 第'+r.line+'行');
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
  const pending=field=>facts[field]||observations.some(r=>r.field===field)?'':'<small>待考</small>';
  const detail=['bYear','dYear'].map(k=>p[k]?labels[k]+' '+h(yearWithCycle(p[k]))+pending(k):'');
  const kin=[['父',p.bioFatherId||ref.father_from_child_list],['母',p.motherId],['養父',...(p.adoptiveFatherIds||[])],
    ['配偶',...(p.spouses||[])],['子女',...(p.children||[])]].filter(a=>a[1]);
  const citations=citedEvents[id];
  function event(e) {
    const m=/^(-?\d+)(?:[-~](-?\d+))?$/.exec(e.year);
    const j=citations?.[e.id];
    const refs=periodWitnesses[person]?.[j] || ref.witnesses || [];
    const years=m?[...new Set(m.slice(1).filter(Boolean))].map(yearWithCycle).join('–'):e.year;
    return '<li>'+h(years+'　'+(e.title||e.name))+' '+(refs.length?refs.map(r=>witness(r)+(r.scope==='start'?'〔僅據始期〕':r.scope==='event_only'?'〔僅據其事〕':'')+h(r.note)).join(' '):
      ref.passage?link('shiji.html#chapter='+Number(ref.passage.split('-')[2])+'&passage='+encodeURIComponent(ref.passage),'史記'):pending(e.id))+'</li>';
  }
  const leads=[...(p.sources||[]),...(ref.bibliography||[])];
  const sources=Object.keys(facts).map(k=>{const [f,target]=k.split('/');return labels[f]+(target?' '+name(entries.get(target)):'');});
  const sub=(title,body)=>body?'<h3>'+title+'</h3>'+body:'';
  $('article').innerHTML='<small>'+h(label)+' · 原例第'+h(edition)+'版 · 暫編</small><h2>'+h(name(p))+'</h2>'+
    (person?'<p>'+link('timeline.html#'+encodeURIComponent(person),'世系圖')+' '+link('person.html#'+encodeURIComponent(person),ref.candidate?'CBR 候選記錄與出處':'CBR 原始記錄與出處')+'</p>':
      p.events?'<small>尚未確認 CBR 身份</small>':'')+
    '<p>'+detail.filter(Boolean).join('　')+'</p>'+kin.map(([l,...ids])=>'<p>'+l+'　'+ids.map(go).join(' ')+'</p>').join('')+
    sub('已對照的 CBR 欄位',sources.length?'<p>'+h(sources.join('、'))+'</p>':'')+
    sub('史例記事',p.events?.length||p.year?'<ul>'+(p.events||[p]).map(event).join('')+'</ul>':'')+
    sub('考證',observations.map(r=>'<p>'+h(r.note)+' '+r.references.map((url,i)=>external(url,'出處 '+(i+1))).join(' ')+'</p>').join('')+h(p.sourceNotes))+
    sub('檢索線索 · 尚待核對', [...(ref.concordance||[]).map(([page,revision,line,term])=>
      '<p>'+witness({page,revision,line})+'「'+h(term)+'」</p>'),...leads.map(url=>'<p>'+external(url,new URL(url).hostname+' · '+decodeURI(url).split('/').pop())+'</p>')].join(''));
}
function render(){show().catch(()=>{$('article').textContent='無法讀取史例，請重新載入。';});}
window.addEventListener('hashchange',render);
render();
