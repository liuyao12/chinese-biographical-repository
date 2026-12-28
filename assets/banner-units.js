import {escapeHTML as h,properNameHTML} from './core.js';
import {ui,t,bindText} from './i18n.js';
import {loadLuli,watchLuli,bannerMembers,bannerURL,citeBiography} from './luli.js';
import {catalogueCSV,dateLabel,evidenceCSV,evidenceKinds,termDate,prior,readings,readingKinds,volumeURL} from './banner-catalogue.js';
import {foldVariants} from './search-variants.js';

const holder=document.getElementById('holder');
const output=document.getElementById('units');
const roster=document.getElementById('banner-members');
const showMembers=document.getElementById('show-members');
const showUnits=document.getElementById('show-units');
const url=new URL(location.href);
holder.value=url.searchParams.get('officer')||'';
let view=url.searchParams.get('view')||'units';
if(view!=='units') view='members';
function title() {
  document.title=t(location.hash==='#banners'?'Eight Banners Zuoling Database':'Qing examination biographies')+' · 人文';
}
title();
window.addEventListener('hashchange',title);
window.addEventListener('renwen:languagechange',title);
const variants=new Map('镶鑲 黄黃 庆慶 蓝藍 领領 参參 叅參 㕘參 𠫵參 𠫭參 满滿 乌烏 尔爾 达達 纳納 禅禪 继繼 顺順 图圖 温溫 枢樞 双雙 长長 汉漢 军軍 䝉蒙 𫎇蒙 徳德 熈熙 竒奇 禄祿 来來 彦彥 高髙 录錄 聪聰 乾乾 隆隆 额額 马馬'.split(' ').map(([a,b])=>[a,b]));
variants.set('㤗','泰');
const fold=s=>Array.from(foldVariants(s),c=>variants.get(c)||c).join('');
const controls=Object.fromEntries(['banner','division','office','feature','event','year'].map(key=>{
  const field=document.getElementById('unit-'+key);
  return [key,field];
}));
const more=document.getElementById('more-units');
const batch=12;
let limit=batch;

function dateHTML(d) {
  return '<span class="register-date">'+h(dateLabel(d))+
    (d.year?' ['+d.year+']':' · '+h(d.issue))+'</span>';
}
function yearMatches(d,value) {
  return d && (!value||String(d.year??'').startsWith(value)||fold(d.text).includes(value)||
    fold(dateLabel(d).replace(/[〔〕]/gu,'')).includes(value));
}
function matchingRows(unit,terms,scope,year,references,feature) {
  const title=fold(unit.title+'|'+unit.id);
  const rest=terms.filter(s=>!title.includes(s));
  const dated=scope==='context'?false:Boolean(scope||year);
  if(scope==='context'&&!unit.dates.some(d=>yearMatches(d,year))) return null;
  if(!rest.length&&!dated&&!feature) return [];
  if(!feature&&scope==='context'&&unit.annotations?.some(a=>rest.every(s=>fold(a.name+a.action).includes(s))&&
    yearMatches(unit.dates[a.date],year))) return [];
  const match=unit.holders.map((x,i)=>{
    if(feature==='kin'&&!x.relation) return false;
    if(feature==='forms'&&!readings(x).length) return false;
    if((feature==='renamed'||feature==='roll')&&!x.readings?.some(v=>v.kind===feature)) return false;
    if(rest.length) {
      const fields=fold([x.name,x.kin,x.relation?.word,x.relation&&prior(unit,i)?.name,
        x.reason,x.acting,...readings(x).map(v=>v.form)].join('|'));
      if(!rest.every(s=>fields.includes(s))) return false;
    }
    if(scope==='still'||scope==='inaugural') return yearMatches(unit.dates[x[scope]],year);
    if(scope==='both') {
      const dates=['start','end'].map(k=>termDate(unit,x,k,references));
      return dates.every(Boolean)&&dates.some(d=>yearMatches(d,year));
    }
    if(scope==='sources'||scope==='transfer') return x.evidence?.some(e=>
      (scope==='sources'||e.kind==='transfer')&&yearMatches(references[e.ref],year));
    return !dated || ['start','end'].some(k=>(!scope||scope==='dated'||scope===k)&&yearMatches(termDate(unit,x,k,references),year));
  });
  if(!match.some(Boolean)) return null;
  return match;
}
function evidenceHTML(unit) {
  const chars=Array.from(unit.text);
  let last=0;
  const parts=unit.dates.map(d=>{
    const before=chars.slice(last,d.at).join('');
    last=d.at+Array.from(d.text).length;
    return h(before)+'<mark>'+h(d.text)+'</mark>';
  });
  return '<details><summary>'+ui('Register text and notes')+'</summary><p data-source-text lang="zh-Hant">'+
    parts.join('')+h(chars.slice(last).join(''))+'</p></details>';
}
function sourceNotes(x,references) {
  return (x.evidence||[]).map(e=>{
    const r=references[e.ref];
    return '<details class="source-note"><summary>'+ui(evidenceKinds[e.kind])+' · '+dateHTML(r)+
      '</summary><p>'+h(e.note)+' <a href="'+h(r.url)+'">'+h(r.title)+' ↗</a></p></details>';
  }).join('');
}
function entryHTML(unit,match,{source,references},rows) {
  const original=volumeURL(unit)+'#:~:text='+
    encodeURIComponent(Array.from(unit.text).slice(0,22).join(''));
  const dates=unit.dates.map((d,i)=>({d,i})).filter(({i})=>
    !unit.holders.some(x=>x.start===i||x.end===i)&&!unit.annotations?.some(a=>a.date===i));
  const context=dates.length?'<p class="register-context">'+ui('Other dates in this entry')+' · '+
    dates.map(({d,i})=>(i===unit.formation?ui('Formation')+' ':'')+dateHTML(d)).join('、')+'</p>':'';
  const notes=(unit.annotations||[]).map(a=>'<p>'+ui('Register note')+' · '+h(a.name)+' '+h(a.action)+' '+dateHTML(unit.dates[a.date])+'</p>').join('');
  return '<section id="'+h(unit.id)+'"><h3>'+h(unit.title)+'</h3><a href="'+h(original)+'">'+h(source)+
    ui('Vol. {volume} · register',{volume:unit.volume})+' ↗</a>'+compareNames(unit,rows)+context+
    '<ol>'+unit.holders.map((x,i)=>{
      const start=termDate(unit,x,'start',references), end=termDate(unit,x,'end',references);
      const exit=h(x.reason)||ui('Departure');
      const prev=prior(unit,i);
      const link=prev?ui('Prior holder')+' '+prev.n+' · '+properNameHTML(prev.name):
        ui(!i?'First listed':x.sequence==='gap'?'Gap in succession':'Separate or reorganized command');
      return '<li'+(match[i]?' class="match"':'')+'>'+properNameHTML(x.name)+
        (x.acting?' · '+h(x.acting):'')+
        readings(x).map(v=>'<small class="reading">'+ui(readingKinds[v.kind])+' · '+properNameHTML(v.form)+'</small>').join('')+
        '<small'+(x.relation?' class="kin"':'')+'>'+link+(x.relation?' · '+h(x.relation.word):'')+'</small>'+
        (x.kin&&!x.relation?'<small>'+ui('Kinship in the text')+' · '+h(x.kin)+'</small>':'')+
        (x.returnTo?'<small>'+ui('Resumes position {n}',{n:x.returnTo})+'</small>':'')+
        '<small>'+ui('Took charge')+' · '+(start?dateHTML(start):ui('Year unknown'))+
        (x.dateBasis?' 〔'+h(x.dateBasis)+'〕':'')+'</small>'+
        (x.inaugural!=null?'<small>'+ui('Formation only')+' · '+dateHTML(unit.dates[x.inaugural])+'</small>':'')+
        (x.still!=null?'<small>'+ui('Still in charge')+' · '+dateHTML(unit.dates[x.still])+'</small>':'')+
        (x.precedingEvent!=null?'<small>'+ui('Preceding event')+' · '+dateHTML(unit.dates[x.precedingEvent])+'</small>':'')+
        '<small>'+exit+' · '+(end?dateHTML(end):ui('Year unknown'))+'</small>'+sourceNotes(x,references)+'</li>';
    }).join('')+'</ol>'+notes+(unit.note?'<p>'+h(unit.note)+'</p>':'')+evidenceHTML(unit)+'</section>';
}

function memberHTML(records) {
  const first=records[0];
  const person='?q='+encodeURIComponent(first.person_id);
  const names=[...new Set(records.map(r=>r.name))].join('／');
  const citations=records.map(r=>'<a href="'+person+'#'+encodeURIComponent(r.id)+'">'+
    h([r.session,r.exam_type].join(''))+' 《'+h(r.book)+'》'+citeBiography(r,ui)+'</a>').join('');
  return '<div class="member"><strong><a href="'+person+'">'+h(names)+'</a><small>'+h(first.person_id)+
    '</small></strong><div>'+citations+'</div></div>';
}
function affiliationHTML({banner,command,people}) {
  const comparison=command.has_comparison ?
    '<a href="'+h(bannerURL(command))+'">'+ui('Compare names in the register')+' →</a>' : '';
  const start=banner.indexOf(command.officer+command.office+'下');
  const marked=h(banner.slice(0,start))+properNameHTML(command.officer)+h(banner.slice(start+command.officer.length));
  return '<section class="affiliation"><div><h3>'+marked+'</h3>'+comparison+'</div><div>'+
    [...people.values()].map(memberHTML).join('')+'</div></section>';
}
// Mirror the lüli comparison by banner, office and name only. No numbered
// unit is assigned to a member through this cross-reference.
function compareNames(unit,rows) {
  const officers=new Map();
  for(const {command:c} of rows) {
    if(c?.has_comparison && c.banner_name===unit.banner && c.office===unit.office &&
      unit.holders.some(holder=>holder.name===c.officer)) officers.set(c.officer,c);
  }
  if(!officers.size) return '';
  return '<p>'+ui('Same officer name in biographies')+' · '+[...officers.values()].map(c=>
    '<a href="'+h(bannerURL(c,'members'))+'">'+h(c.officer)+' →</a>').join('、')+'</p>';
}
// The full site carries the JSON locally. During independent reader releases
// the older site may still contain only the eight-entry pilot.
async function loadRegister() {
  const pin='0fdc522e090aa30f28d6c7c58025c1b221f5b53b';
  const path='data/qing-banner-units.json';
  const local=await fetch(path).then(r=>r.ok?r.json():null).catch(()=>null);
  if(local?.units?.[0]?.volumeRevision) return local;
  const response=await fetch('https://raw.githubusercontent.com/liuyao12/chinese-biographical-repository/'+pin+'/'+path,{
    integrity:'sha256-1GZ4sXr3t9dAKwZTyQRMIjpgZuzn1sSx0+2ZQe1H1qY=',referrerPolicy:'no-referrer'
  });
  if(!response.ok) throw Error('Missing banner register');
  return response.json();
}
async function open() {
  let rows;
  let register;
  function render() {
    const members=bannerMembers(rows||[],holder.value);
    const {references,units=[]}=register||{};
    const terms=fold(holder.value.trim()).split(/\s+/u).filter(Boolean);
    const matches=[];
    const year=fold(controls.year.value.trim());
    for(const unit of units) {
      if(['banner','office','division'].some(k=>controls[k].value&&unit[k]!==controls[k].value)) continue;
      const match=matchingRows(unit,terms,controls.event.value,year,references,controls.feature.value);
      if(match) matches.push({unit,match});
    }
    bindText(showMembers,'Members · {count}',{count:members.count});
    bindText(showUnits,'Successions · {count}',{count:matches.length});
    bindText(document.getElementById('term-count'),'{count} matching terms',
      {count:matches.reduce((sum,m)=>sum+(m.match.length?m.match.filter(Boolean).length:m.unit.holders.length),0)});
    showMembers.setAttribute('aria-pressed',String(view==='members'));
    showUnits.setAttribute('aria-pressed',String(view==='units'));
    document.getElementById('member-panel').hidden=view!=='members';
    document.getElementById('unit-panel').hidden=view!=='units';
    const failure=ui('The index could not be loaded. Please reload.');
    roster.innerHTML=!rows ? failure : members.groups.map(affiliationHTML).join('')||ui('No matching members.');
    more.hidden=matches.length<=limit;
    if(view==='units') output.innerHTML=!register ? failure : matches.slice(0,limit)
      .map(({unit,match})=>entryHTML(unit,match,register,rows||[])).join('')||ui('No matching units.');
  }
  function update() {
    limit=batch;
    const current=new URL(location.href);
    for(const [k,field] of Object.entries(controls)) {
      if(view==='units'&&field.value) current.searchParams.set('unit-'+k,field.value);
      else current.searchParams.delete('unit-'+k);
    }
    if(holder.value) current.searchParams.set('officer',holder.value);
    else current.searchParams.delete('officer');
    current.searchParams.set('view',view);
    current.hash='banners';
    history.replaceState(null,'',current);
    render();
  }
  holder.addEventListener('input',update);
  showMembers.addEventListener('click',()=>{view='members';update();});
  showUnits.addEventListener('click',()=>{view='units';update();});
  document.getElementById('all-units').addEventListener('click',()=>{
    holder.value='';
    for(const field of Object.values(controls)) field.value='';
    update();holder.focus();
  });
  more.addEventListener('click',()=>{limit+=batch;render();});
  const [index,book]=await Promise.allSettled([loadLuli(),loadRegister()]);
  rows=index.value?.rows;
  register=book.value;
  for(const [id,exportCSV,filename] of [['download-register',catalogueCSV,'baqi-zuoling.csv'],
    ['download-evidence',evidenceCSV,'baqi-archival-evidence.csv']]) {
    const download=document.getElementById(id);
    download.disabled=!register;
    download.addEventListener('click',()=>{
      const blob=new Blob([exportCSV(register)],{type:'text/csv;charset=utf-8'});
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);
      link.download=filename;
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    });
  }
  for(const [k,field] of Object.entries(controls)) {
    if(['banner','office','division'].includes(k)) {
      for(const label of new Set(register?.units.map(u=>u[k]))) field.add(new Option(label,label));
    }
    field.value=url.searchParams.get('unit-'+k)||'';
    field.addEventListener('input',update);
  }
  watchLuli(snapshot=>{rows=snapshot.rows;render();});
  render();
}
function activate() {
  if(location.hash!=='#banners') return;
  window.removeEventListener('hashchange',activate);
  open().catch(e=>{roster.innerHTML=output.innerHTML=ui('The index could not be loaded. Please reload.');console.error(e);});
}
window.addEventListener('hashchange',activate);
activate();
