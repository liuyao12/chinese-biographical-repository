import {escapeHTML as h} from './core.js';
import {ui} from './i18n.js';

const holder=document.getElementById('holder');
const output=document.getElementById('units');
const url=new URL(location.href);
holder.value=url.searchParams.get('officer')||'';
const variants=new Map('镶鑲 黄黃 庆慶 蓝藍 领領 参參 叅參 㕘參 满滿 乌烏 尔爾 达達 纳納 禅禪 继繼 顺順 图圖 温溫 枢樞 双雙 长長'.split(' ').map(([a,b])=>[a,b]));
const fold=s=>Array.from(s,c=>variants.get(c)||c).join('');
async function open() {
  const response=await fetch('data/qing-banner-units.json');
  if(!response.ok) throw Error('Missing banner register');
  const {source,revision,units}=await response.json();
  function render() {
    const terms=fold(holder.value.trim()).split(/\s+/u).filter(Boolean);
    const matches=units.filter(unit=>terms.every(t=>fold([unit.title,...unit.holders.flatMap(x=>[x.name,x.kin])].join('|')).includes(t)));
    output.innerHTML=matches.map(unit=>{
      const original='https://zh.wikisource.org/w/index.php?oldid='+Number(unit.revision||revision)+'#:~:text='+
        encodeURIComponent(unit.title.replace(/^.*?(?=第)/,'').replace('參',unit.id==='bq-28-2-6'?'𠫵':unit.id==='bq-5-1-3'?'叅':'㕘')+
          ({'bq-5-1-3':'係康熙三十四年分立','bq-28-2-6':'係天聰年間','bq-3-5-5':'亦係','bq-14-2-7':'係天聰八年','bq-7-1-2':'亦係','bq-14-3-10':'亦係','bq-15-5-1':'係於布爾海','bq-15-4-1':'初令佟保貴'}[unit.id]||''));
      return '<section><h3>'+h(unit.title)+'</h3><a href="'+h(original)+'">'+h(source)+
        ui('Vol. {volume} · register',{volume:unit.volume})+' ↗</a><ol>'+
        unit.holders.map(x=>'<li'+(terms.some(t=>fold(x.name).includes(t))?' class="match"':'')+'>'+
          h(x.name)+(x.kin?'<small>'+h(x.kin)+'</small>':'')+
          (x.returnTo?'<small>'+ui('Resumes position {n}',{n:x.returnTo})+'</small>':'')+'</li>').join('')+'</ol></section>';
    }).join('')||ui('No matching units.');
  }
  function update() {
    const current=new URL(location.href);
    if(holder.value) current.searchParams.set('officer',holder.value);
    else current.searchParams.delete('officer');
    current.hash='banners';
    history.replaceState(null,'',current);
    render();
  }
  holder.addEventListener('input',update);
  document.getElementById('all-units').addEventListener('click',()=>{holder.value='';update();holder.focus();});
  render();
}
open().catch(e=>{output.innerHTML=ui('The index could not be loaded. Please reload.');console.error(e);});
