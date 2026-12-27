import {foldVariants} from './search-variants.js';
import {escapeHTML as h,properNameHTML} from './core.js';
import {ui,t,bindText} from './i18n.js';
import {loadLuli,watchLuli,bannerMembers,bannerURL,citeBiography} from './luli.js';

const holder=document.getElementById('holder');
const output=document.getElementById('units');
const roster=document.getElementById('banner-members');
const showMembers=document.getElementById('show-members');
const showUnits=document.getElementById('show-units');
const url=new URL(location.href);
holder.value=url.searchParams.get('officer')||'';
let view=url.searchParams.get('view')||(holder.value?'units':'members');
if(view!=='units') view='members';
function title() {
  document.title=t(location.hash==='#banners'?'Eight Banners Zuoling Database':'Qing examination biographies')+' · 人文';
}
title();
window.addEventListener('hashchange',title);
window.addEventListener('renwen:languagechange',title);
const variants=new Map('镶鑲 黄黃 庆慶 蓝藍 领領 参參 叅參 㕘參 满滿 乌烏 尔爾 达達 纳納 禅禪 继繼 顺順 图圖 温溫 枢樞 双雙 长長'.split(' ').map(([a,b])=>[a,b]));
const fold=s=>Array.from(foldVariants(s),c=>variants.get(c)||c).join('');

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
async function open() {
  let rows;
  let register;
  function render() {
    const members=bannerMembers(rows||[],holder.value);
    const {source,revision,units=[]}=register||{};
    const terms=fold(holder.value.trim()).split(/\s+/u).filter(Boolean);
    const matches=units.filter(unit=>terms.every(t=>fold([unit.title,...unit.holders.flatMap(x=>[x.name,x.kin])].join('|')).includes(t)));
    bindText(showMembers,'Members · {count}',{count:members.count});
    bindText(showUnits,'Successions · {count}',{count:matches.length});
    showMembers.setAttribute('aria-pressed',String(view==='members'));
    showUnits.setAttribute('aria-pressed',String(view==='units'));
    document.getElementById('member-panel').hidden=view!=='members';
    document.getElementById('unit-panel').hidden=view!=='units';
    const failure=ui('The index could not be loaded. Please reload.');
    roster.innerHTML=!rows ? failure : members.groups.map(affiliationHTML).join('')||ui('No matching members.');
    output.innerHTML=!register ? failure : matches.map(unit=>{
      const original='https://zh.wikisource.org/w/index.php?oldid='+Number(unit.revision||revision)+'#:~:text='+
        encodeURIComponent(unit.title.replace(/^.*?(?=第)/,'').replace('參',unit.id==='bq-28-2-6'?'𠫵':unit.id==='bq-5-1-3'?'叅':'㕘')+
          ({'bq-5-1-3':'係康熙三十四年分立','bq-28-2-6':'係天聰年間','bq-3-5-5':'亦係','bq-14-2-7':'係天聰八年','bq-7-1-2':'亦係','bq-14-3-10':'亦係','bq-15-5-1':'係於布爾海','bq-15-4-1':'初令佟保貴'}[unit.id]||''));
      return '<section><h3>'+h(unit.title)+'</h3><a href="'+h(original)+'">'+h(source)+
        ui('Vol. {volume} · register',{volume:unit.volume})+' ↗</a>'+compareNames(unit,rows||[])+'<ol>'+
        unit.holders.map(x=>'<li'+(terms.some(t=>fold(x.name).includes(t))?' class="match"':'')+'>'+
          properNameHTML(x.name)+(x.kin?'<small>'+h(x.kin)+'</small>':'')+
          (x.returnTo?'<small>'+ui('Resumes position {n}',{n:x.returnTo})+'</small>':'')+'</li>').join('')+'</ol></section>';
    }).join('')||ui('No matching units.');
  }
  function update() {
    const current=new URL(location.href);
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
  document.getElementById('all-units').addEventListener('click',()=>{holder.value='';update();holder.focus();});
  const [index,book]=await Promise.allSettled([loadLuli(),fetch('data/qing-banner-units.json').then(response=>{
    if(!response.ok) throw Error('Missing banner register');
    return response.json();
  })]);
  rows=index.value?.rows;
  register=book.value;
  watchLuli(snapshot=>{rows=snapshot.rows;render();});
  render();
}
open().catch(e=>{roster.innerHTML=output.innerHTML=ui('The index could not be loaded. Please reload.');console.error(e);});
