import {escapeHTML as h} from './core.js';
import {ui,bindText} from './i18n.js';
import {loadLuli,registration,district,citation} from './luli.js';

const el = id=>document.getElementById(id);
const form = document.querySelector('form');
const q=el('q'), place=el('district'), volume=el('volume');
const params = new URLSearchParams(location.search);
const cite = r=>ui('Vol. {volume}, pp. {first}–{last}',citation(r));
function article(r) {
  const anchor = '#'+encodeURIComponent(r.id);
  const supplement = r.group_basis ? '<details><summary>'+ui('Supplied {region}',{region:r.sheng})+
    '</summary>'+ui('As printed')+' · '+h(registration(r,true))+'<br>'+h(r.group_basis)+'</details>' : '';
  return '<article id="'+h(r.id)+'"><div lang="zh-Hant"><h2><a href="'+anchor+'">'+h(r.label)+'</a></h2>'+
    r.names.map(n=>'<span>'+h(n.kind+n.form)+'</span>').join('、')+'</div>'+
    '<div lang="zh-Hant">'+h(registration(r))+'<small>'+h(r.session)+'</small>'+supplement+'</div>'+
    '<div lang="zh-Hant">'+(r.birth_year?'['+h(r.birth_year)+'] ':'')+h(r.rank_text)+'<small>'+h(r.birth_text)+'</small></div>'+
    '<a href="'+anchor+'">'+cite(r)+'</a></article>';
}

async function open() {
  const {rows,find}=await loadLuli();
  for (const v of new Set(rows.map(r=>r.volume))) {
    const option=new Option('',String(v));
    bindText(option,'Vol. {volume}',{volume:v});
    volume.add(option);
  }
  for (const input of [volume,q]) input.value=params.get(input.id)||'';
  let selected=params.get('district')||'';
  function render() {
    const matched=find(q.value).filter(r=>!volume.value || r.volume===Number(volume.value));
    const counts=new Map();
    for(const r of matched) counts.set(district(r),(counts.get(district(r))||0)+1);
    if(selected && !counts.has(selected)) counts.set(selected,0);
    place.length=1;
    for(const [name,n] of [...counts].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0],'zh-Hant'))) {
      place.add(new Option(name+' · '+n,name));
    }
    place.value=selected;
    const hits=matched.filter(r=>!selected || district(r)===selected);
    el('count').innerHTML=hits.length ? ui('{count} biographies',{count:hits.length}) : ui('No matching biographies.');
    el('results').innerHTML=hits.map(article).join('');
  }
  function update() {
    selected=place.value;
    const url=new URL(location.href);
    url.hash='';
    for (const input of [q,place,volume]) {
      if(input.value) url.searchParams.set(input.id,input.value);
      else url.searchParams.delete(input.id);
    }
    history.replaceState(null,'',url);
    render();
  }
  form.addEventListener('input',update);
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('reset',()=>setTimeout(update,0));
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
}
open().catch(error=>{
  el('count').innerHTML=ui('The index could not be loaded. Please reload.');
  console.error(error);
});
