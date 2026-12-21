import {escapeHTML as h} from './core.js';
import {ui,bindText} from './i18n.js';
import {loadLuli,registration,filterRows,citation,byPerson,inSource,clanLookup} from './luli.js';

const el = id=>document.getElementById(id);
const form = document.querySelector('form');
const q=el('q'), volume=el('volume'), book=el('book');
const params = new URLSearchParams(location.search);
const cite = r=>ui('Vol. {volume}, pp. {first}–{last}',citation(r));
function article(r,personRows) {
  const person='<small><a href="?q='+encodeURIComponent(r.person_id)+'">'+h(r.person_id)+
    (personRows.length>1?' · '+ui('{count} biographies',{count:personRows.length}):'')+'</a>'+
    (r.cbr_id?' · <a href="person.html#'+encodeURIComponent(r.cbr_id)+'">CBR '+h(r.cbr_id)+' ↗</a>':'')+'</small>';
  const checks=r.external?'<details class="register"><summary>'+ui('Register comparisons')+'</summary>'+
    r.external.map(c=>'<p>《'+h(c.source)+'》'+h(c.locator)+'<br>'+h(c.reading)+'</p>').join('')+'</details>':'';
  const anchor = '#'+encodeURIComponent(r.id);
  const grouping = r.region_basis ? '<details><summary>'+ui('Indexed under {region}',{region:r.group_sheng})+
    '</summary><a href="https://zh.wikisource.org/zh-hant/清史稿/卷'+(r.region_basis.includes('卷五十八')?'58':'59')+'">'+h(r.region_basis)+'</a></details>' : '';
  const supplement = r.group_basis ? '<details><summary>'+ui('Supplied {region}',{region:(r.supplied||['sheng']).map(k=>r[k]).join('')})+
    '</summary>'+ui('As printed')+' · '+h(registration(r,true))+'<br>'+h(r.group_basis)+'</details>' : '';
  const places=(r.places||[]).map(p=>'<small>'+h(p.wording)+' · '+h(p.place)+' · '+ui('p. {page}',{page:p.page})+
    (p.ji?' '+h(p.ji):'')+'</small>').join('');
  const officer=r.command?.has_comparison===false ? '<small>'+ui('No matching succession identified')+'</small>' : r.command ? '<a class="officer" href="?officer='+encodeURIComponent([r.command.banner_name,r.command.office,r.command.officer].join(' '))+
    '#banners">'+h(r.command.officer+r.command.office)+' · '+ui('Compare successions')+'</a>' : '';
  return '<article id="'+h(r.id)+'"><div lang="zh-Hant"><h2><a href="'+anchor+'">'+h(r.label)+'</a></h2>'+
    r.names.map(n=>'<span>'+h(n.kind+n.form)+'</span>').join('、')+(r.pending_review?'<small>'+ui('Reading under review')+'</small>':'')+person+'</div>'+
    '<div lang="zh-Hant">'+h(registration(r))+'<small>'+h(r.session)+'</small>'+supplement+grouping+places+officer+checks+'</div>'+
    '<div lang="zh-Hant">'+(r.birth_year?'['+h(r.birth_year)+'] ':'')+h(r.rank_text)+'<small>'+h(r.birth_text||r.age_text)+'</small></div>'+
    '<a href="'+anchor+'">《'+h(r.book)+'》<br>'+cite(r)+'</a></article>';
}

async function open() {
  const {rows}=await loadLuli();
  const people=byPerson(rows),clans=clanLookup(rows);
  for (const [id,title] of new Map(rows.map(r=>[r.book_id,r.book]))) book.add(new Option('《'+title+'》',id));
  function volumes() {
    volume.length=1;
    for (const v of [...new Set(inSource(rows,book.value).map(r=>r.volume))].sort((a,b)=>a-b)) {
      const option=new Option('',String(v));
      bindText(option,'Vol. {volume}',{volume:v});
      volume.add(option);
    }
  }
  book.value=params.get('book')||'';
  volumes();
  for (const input of [volume,q]) input.value=params.get(input.id)||'';
  const scope=el('scope');
  scope.value=params.get('scope')||'';
  const controls=['sheng','fu','district','surname','ji'].map(el);
  const state=Object.fromEntries(controls.map(input=>[input.id,params.get(input.id)||'']));
  state.surname=clans.canonical(state.surname);
  function render() {
    const matched=inSource(rows,book.value,volume.value);
    const {hits,options}=filterRows(matched,{...state,scope:scope.value},q.value);
    for (const input of controls) {
      input.length=1;
      for(const [name,n] of options[input.id]) input.add(new Option((input.id==='surname'?clans.label(name):name)+' · '+n,name));
      input.value=state[input.id];
      input.disabled=input.length===1;
    }
    el('count').innerHTML=hits.length ? ui('{people} people · {count} biographies',{people:byPerson(hits).size,count:hits.length}) : ui('No matching biographies.');
    el('results').innerHTML=hits.map(r=>article(r,people.get(r.person_id))).join('');
  }
  function update(event) {
    if(!event || event.target===book) volumes();
    if(event?.target===scope) for(const input of controls.slice(0,3)) input.value='';
    if (event?.target===el('sheng')) el('fu').value='';
    if (event?.target===el('sheng') || event?.target===el('fu')) el('district').value='';
    for(const input of controls) state[input.id]=input.value;
    const url=new URL(location.href);
    url.hash='';
    for (const input of [q,...controls,book,volume,scope]) {
      if(input.value) url.searchParams.set(input.id,input.value);
      else url.searchParams.delete(input.id);
    }
    history.replaceState(null,'',url);
    render();
  }
  form.addEventListener('input',update);
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('reset',event=>{
    event.preventDefault();
    for(const input of [q,...controls,book,volume,scope]) input.value='';
    update();
  });
  render();
  function focusEntry() {
    el('results').querySelector('.current')?.classList.remove('current');
    const entry=el(location.hash.slice(1));
    if (entry?.matches('#results article')) {
      entry.classList.add('current');
      entry.scrollIntoView();
    }
  }
  window.addEventListener('hashchange',focusEntry);
  focusEntry();
  if(location.hash==='#banners') el('banners').scrollIntoView();
}
open().catch(error=>{
  el('count').innerHTML=ui('The index could not be loaded. Please reload.');
  console.error(error);
});
