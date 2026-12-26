import {escapeHTML as h,properNameHTML} from './core.js';
import {ui,bindText,t} from './i18n.js';
import {volumeCoverage,volumeRanges,bannerURL,registrationParts,openingPage,correctionURL} from './luli.js';
import {loadLuli,watchLuli,registration,filterRows,citeBiography,byPerson,inSource,clanLookup,drawTree,selectPath,geoPath,comparePerson,yearPicker} from './luli.js';

const el = id=>document.getElementById(id);
const form = document.querySelector('form');
const q=el('q'), volume=el('volume'), book=el('book');
const bounds=[el('bornFrom'),el('bornTo')];
const params = new URLSearchParams(location.search);
const cite = r=>citeBiography(r,ui);
function rankDetails(r) {
  const list=r.exam_ranks||[];
  if(!list.length)return {labels:'',details:''};
  const brief=list.filter(x=>['鄉試','會試','殿試'].includes(x.stage)||x.stage===r.exam_type);
  const labels=(brief.length?brief:list).map(x=>{
    const year=x.year&&x.year!==r.session_year?x.year+' ':'';
    return '<span>'+h(year+x.label)+(x.supplement?' 〔碑錄補〕':'')+'</span>';
  }).join('');
  const evidence=list.map(x=>{
    const ref=x.supplement?'《'+x.supplement+'》頁'+x.page+'（影像'+x.supplement_scan+'）':
      '第'+x.witness_volume+'冊'+(r.locator_kind==='scan'?'影像':'頁')+x.page;
    return '<li><b>'+h([x.year,x.label].filter(Boolean).join(' '))+'</b>　'+h(ref)+
      '<br>'+h(x.reading)+(x.note?'<br>'+h(x.note):'')+'</li>';
  }).join('');
  return {labels:'<div class="rank-list">'+labels+'</div>',
    details:'<details class="rank-notes"><summary>'+ui('Rank evidence')+
      ' ('+list.length+')</summary><ul>'+evidence+'</ul></details>'};
}
function placeButtons(p,text) {
  const scope=p.role==='原籍'?'祖籍':p.role||'';
  return registrationParts(p,text).map(part=>{
    if(!part.key) return h(part.text);
    const path=part.key.split('/').join(' › ');
    const params={place:path.endsWith(part.text)?path:part.text+' · '+path};
    return '<button type="button" class="geo-pick" data-path="'+h(part.key)+'" data-scope="'+h(scope)+'" data-i18n-aria-label="Filter by {place}" data-i18n-params="'+h(JSON.stringify(params))+'" aria-label="'+h(t('Filter by {place}',params))+'" title="'+h(path)+'">'+h(part.text)+'</button>';
  }).join('');
}
function reviewButton(r) {
  const thumb=openingPage(r,true);
  return '<button type="button" class="report" aria-haspopup="dialog" data-report="'+h(r.id)+'">'+
    (thumb?'<img loading="lazy" decoding="async" alt="" src="'+h(thumb)+'">':'')+
    ui('Report a correction')+'</button>';
}

const drafts=new Map();
function reviewEntry(r) {
  const src=openingPage(r), dialog=document.createElement('dialog');
  dialog.className='opening';
  dialog.setAttribute('aria-labelledby','opening-title');
  dialog.innerHTML='<div class="opening-head"><h2 id="opening-title">'+h(r.name)+' · '+
      ui(src?'First page and corrections':'Report a correction')+'</h2>'+
      '<button type="button" class="close" data-i18n-aria-label="Close viewer" aria-label="'+h(t('Close viewer'))+'">×</button></div>'+
    '<div class="opening-layout">'+(src?'<div class="sheet"><div class="viewport" tabindex="0"><img alt="'+h(r.name)+'"></div>'+
      '<div class="zoom"><button type="button">'+ui('Zoom out')+'</button><button type="button">'+ui('Fit page')+
      '</button><button type="button">'+ui('Zoom in')+'</button></div></div>':'')+
    '<form><p>《'+h(r.book)+'》<br>'+cite(r)+'</p><div class="reading" lang="zh-Hant">'+
    h([r.name,...r.names.map(n=>n.kind+n.form),r.rank_text,registration(r),r.birth_text||r.age_text].filter(Boolean).join('，'))+
    '</div><small>'+h(r.id)+'</small><label for="proposal">'+ui('Suggested correction and evidence')+
    '</label><textarea id="proposal" rows="5" maxlength="500" required></textarea>'+
    '<p>'+ui('Sign in to GitHub to submit a public issue. Please omit personal contact details.')+
    '</p><button type="submit">'+ui('Review on GitHub')+'</button></form></div>';
  document.body.append(dialog);
  const box=dialog.querySelector('textarea');
  box.value=drafts.get(r.id)||'';
  box.oninput=()=>box.setCustomValidity('');
  dialog.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    if(!box.value.trim()){
      box.setCustomValidity(t('Enter a correction first.'));
      box.reportValidity();
      return;
    }
    window.open(correctionURL(r,box.value),'_blank','noopener,noreferrer');
  };
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    if(box.value) drafts.set(r.id,box.value); else drafts.delete(r.id);
    dialog.remove();
  };
  dialog.showModal();
  if(!src) return;
  const viewport=dialog.querySelector('.viewport'),img=viewport.querySelector('img');
  const [minus,fit,plus]=dialog.querySelectorAll('.zoom button');
  let scale=1;
  function resize(factor,x=viewport.clientWidth/2,y=viewport.clientHeight/2) {
    const before=img.getBoundingClientRect(),outer=viewport.getBoundingClientRect();
    const u=(outer.left+x-before.left)/before.width,v=(outer.top+y-before.top)/before.height;
    scale=Math.max(1,Math.min(6,factor));
    const width=Math.min(viewport.clientWidth,viewport.clientHeight*img.naturalWidth/img.naturalHeight);
    img.style.width=width*scale+'px';
    viewport.scrollTo(u*img.width-x,v*img.height-y);
    plus.disabled=scale>=6;
    minus.disabled=scale<=1;
  }
  minus.onclick=()=>resize(scale/1.5);
  fit.onclick=()=>resize(1);
  plus.onclick=()=>resize(scale*1.5);
  img.onclick=event=>{
    const rect=viewport.getBoundingClientRect();
    resize(scale>1?1:2.5,event.clientX-rect.left,event.clientY-rect.top);
  };
  img.onload=()=>resize(1);
  img.onerror=()=>{viewport.innerHTML=ui('First page unavailable');dialog.querySelector('.zoom').hidden=true;};
  img.src=src;
}
function article(id,visible,all) {
  const r=all[0];
  const {info,variants}=comparePerson(all,x=>registration({...x,ji:null}));
  const multi=all.length>1;
  const person='<small><a href="?q='+encodeURIComponent(r.person_id)+'">'+h(r.person_id)+
    (multi?' · '+ui('Compare biographies'):'')+'</a>'+
    (r.cbr_id?' · <a href="person.html#'+encodeURIComponent(r.cbr_id)+'">CBR '+h(r.cbr_id)+' ↗</a>':'')+'</small>';
  function fields(data,heading,notes='',pending=false,row=r) {
    const comparisons=row.external||[];
    const rank=data.rank?'<span class="sibling-order">'+h(data.rank)+'</span>':'';
    const title=heading?'<h2><a href="#'+h(visible[0].id)+'">'+(data.title?properNameHTML(data.title):h(id))+'</a>'+rank+'</h2>':
      (data.title?'<b>'+properNameHTML(data.title)+'</b>':'')+rank+(data.title||rank?'<br>':'');
    const names=data.names.map(n=>'<span>'+h(n.kind)+properNameHTML(n.form)+'</span>').join('、');
    const later=comparisons.filter(c=>c.later_name).map(c=>'<small>'+ui('Later name')+' '+properNameHTML(c.later_name)+' · '+h(c.source)+'</small>').join('');
    return '<div lang="zh-Hant">'+title+names+later+(pending?'<small>'+ui('Reading under review')+'</small>':'')+(heading?person:'')+'</div>'+
      '<div lang="zh-Hant">'+placeButtons(row,data.place)+notes+'</div>'+
      '<div lang="zh-Hant">'+(data.year?'['+h(data.year)+'] ':'')+
      (data.birth||data.age?'<small>'+h(data.birth||data.age)+'</small>':'')+(data.basis?'<small>'+h(data.basis)+'</small>':'')+'</div>';
  }
  const summary=multi?'<div class="profile">'+fields(info,true)+'</div>':'';
  return '<article data-person="'+h(id)+'">'+summary+
    visible.map(row=>witness(row,multi?variants.get(row.id):info,multi,fields)).join('')+'</article>';
}
function witness(r,data,multi,fields) {
  const checks=r.external?'<details class="register"><summary>'+ui('Register comparisons')+'</summary>'+
    r.external.map(c=>'<p>《'+h(c.source)+'》'+h(c.locator)+'<br>'+h(c.reading)+'</p>').join('')+'</details>':'';
  const grouping = r.region_basis ? '<details><summary>'+ui('Indexed under {region}',{region:r.group_sheng})+
    '</summary><a href="https://zh.wikisource.org/zh-hant/清史稿/卷'+(r.region_basis.includes('卷五十八')?'58':'59')+'">'+h(r.region_basis)+'</a></details>' : '';
  const short=r.sheng==='直隸' && (r.fu==='順天府'||r.fu==='順天');
  const supplied=(r.supplied||[]).filter(k=>!(short&&k==='sheng')).map(k=>r[k]).join('')+(r.xian_printed?r.xian:'');
  const supplement = r.book_id==='jz'&&!r.short_place ? '<small>'+ui('Registration pending')+'</small>' :
    r.short_place ? '<details><summary>'+ui('Preliminary · name and place')+'</summary>〔'+h(r.short_place)+'〕 '+h(r.group_basis)+'</details>' :
    r.group_basis || registration(r,true)!==registration(r) ? '<details><summary>'+
    (supplied?ui('Supplied {region}',{region:supplied}):ui('Indexed under {region}',{region:r.sheng}))+
    '</summary>'+ui('As printed')+' · '+h(registration(r,true))+(r.group_basis?'<br>'+h(r.group_basis):'')+'</details>' : '';
  const places=(r.places||[]).map(p=>'<small>'+h(p.wording)+' · '+placeButtons(p,p.place)+' · '+ui(r.locator_kind==='scan'?'image {page}':'p. {page}',{page:p.page})+
    (p.ji?' '+h(p.ji):'')+'</small>').join('');
  const officer=r.command ? '<a class="officer" href="'+h(bannerURL(r.command))+'">'+
    properNameHTML(r.command.officer)+h(r.command.office)+' · '+ui(r.command.has_comparison?'Compare successions':'View members')+'</a>' : '';
  const notes=supplement+grouping+places+officer+checks;
  const session=r.session_label?
    '<span>'+h(r.session_label.split('年')[0])+'年</span><span>'+h(r.session_label.split('年')[1])+'</span>':
    r.session?h(r.session):r.kenian?'科份不詳':ui(r.book_id==='jz'?'Not yet transcribed':'Not recorded');
  const ref=r.kenian;
  const directory=ref?'<small lang="zh-Hant">科年目錄 · 第一冊頁'+h(ref.page)+' 人名第'+h(ref.column)+'欄'+
    (ref.year&&ref.year!==r.session_year?'（目錄列'+h(ref.year)+'）':'')+'</small>':'';
  const ranks=rankDetails(r);
  const raw=multi?'<details class="original"><summary>'+ui('Show all readings')+'</summary>'+
    h([r.name,...r.names.map(n=>n.kind+n.form),r.rank_text,r.birth_text||r.age_text,r.short_place||registration(r,true)].filter(Boolean).join('、'))+'</details>':'';
  return '<div class="witness" id="'+h(r.id)+'">'+fields(data,!multi,notes,r.pending_review,r)+
    '<div class="session"><span class="mobile-label">'+ui('Exam session')+' · </span>'+session+
      (r.exam_type?'<small>'+h([r.session_year,(r.exam_district||'')+r.exam_type].filter(Boolean).join(' · '))+'</small>':'')+
      directory+ranks.labels+'</div>'+
    '<div class="source">《'+h(r.book)+'》<br>'+cite(r)+raw+reviewButton(r)+'</div>'+ranks.details+'</div>';
}

function showCoverage(rows) {
  const panel=el('coverage');
  const opened=new Set([...panel.querySelectorAll('details[open]')].map(d=>d.dataset.book));
  panel.innerHTML=volumeCoverage(rows).map(({id,title,total,reviewed,selected,people,complete})=>{
    const url='?book='+encodeURIComponent(id);
    const name='<b lang="zh-Hant">《'+h(title)+'》</b>';
    const count=ui(complete?'People · {people}':'Fully reviewed · {people} people',{people});
    const indexed=ui('Indexed {count} volumes · {people} people',{
      count:reviewed.length+selected.length,people:byPerson(inSource(rows,id)).size
    });
    if(complete) return '<a class="complete" href="'+url+'">'+name+' '+count+'</a>';
    const progress=total ? ui('Reviewed {count} of {total} volumes',{count:reviewed.length,total}) :
      ui('Reviewed volumes · {count}',{count:reviewed.length});
    const ranges=reviewed.length?' · '+ui('Vols. {ranges}',{ranges:volumeRanges(reviewed).join('、')}):'';
    const extra=selected.length?' · '+ui('Selected · vol. {ranges}',{ranges:volumeRanges(selected).join('、')}):'';
    const links=[...reviewed,...selected].map(v=>
      '<a href="'+url+'&amp;volume='+v.number+'">'+ui('Vol. {volume}',{volume:v.number})+
      (v.reviewed?'':' · '+ui('Selected entries'))+'<small>'+ui('People · {people}',{people:v.people.size})+'</small></a>');
    return '<details data-book="'+h(id)+'"'+(opened.has(id)?' open':'')+'><summary>'+name+' '+indexed+' · '+progress+
      '</summary><div><p>'+(reviewed.length?count:'')+ranges+extra+'</p><p>'+
      ui('Full review means checking each entry in the contents. Only surviving biographies are indexed. Select a volume to see its people.')+
      '</p><nav>'+links.join('')+'</nav></div></details>';
  }).join('');
}

async function open() {
  let {rows}=await loadLuli();
  let people=byPerson(rows),clans=clanLookup(rows);
  function books() {
    showCoverage(rows);
    book.length=1;
    for (const [id,title] of new Map(rows.map(r=>[r.book_id,r.book]))) book.add(new Option('《'+title+'》',id));
  }
  books();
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
  for (const input of [volume,q,...bounds]) input.value=params.get(input.id)||'';
  const scope=el('scope');
  scope.value=params.get('scope')||'';
  const controls=[el('surname')];
  const state=Object.fromEntries(controls.map(input=>[input.id,params.get(input.id)||'']));
  state.surname=clans.canonical(state.surname);
  state.geo=params.getAll('geo').filter(Boolean);
  const legacy=['sheng','fu','district'].filter(k=>params.get(k));
  if(!state.geo.length && legacy.length) {
    const matches=filterRows(rows,Object.fromEntries(legacy.map(k=>[k,params.get(k)]))).hits;
    const last=params.get(legacy.at(-1)).replace(/^直隸(?=.+州$)/,'');
    state.geo=[...new Set(matches.map(p=>{
      const path=geoPath(p),index=path.indexOf(last);
      return path.slice(0,index<0?path.length:index+1).join('/');
    }))];
    if(!state.geo.length) state.geo=[legacy.map(k=>params.get(k)).join('/')];
  }
  const expanded=new Set();
  for(const key of state.geo) {
    const path=key.split('/');
    for(let i=1;i<path.length;i++) expanded.add(path.slice(0,i).join('/'));
  }
  state.place=(params.get('place')||'').replace(/^直隸順天府?/,'順天府');
  const summary=el('address-counts'), clearPlace=el('remove-place');
  const checks=new Map();
  function registrationChoices(selected) {
    checks.clear();
    el('ji').querySelectorAll('label').forEach(node=>node.remove());
    for(const [name] of filterRows(rows,{scope:'all'}).options.ji) {
      const label=document.createElement('label'), box=document.createElement('input'), total=document.createElement('small');
      box.type='checkbox';
      box.name='ji';
      box.value=name;
      label.append(box,name,total);
      box.checked=selected.includes(name);
      el('ji').append(label);
      checks.set(name,{box,total});
    }
  }
  registrationChoices(params.getAll('ji'));
  const yearsPanel=el('years');
  let picker=yearPicker(yearsPanel,rows,params.getAll('year'));
  const pageSize=100;
  let groups=[],page=0;
  function showPage(index){
    const pages=Math.ceil(groups.length/pageSize);
    page=Math.max(0,Math.min(index,pages-1));
    el('results').innerHTML=groups.slice(page*pageSize,(page+1)*pageSize)
      .map(([id,group])=>article(id,group,people.get(id))).join('');
    const pager=el('pager');
    pager.hidden=pages<2;
    pager.replaceChildren();
    if(pager.hidden)return;
    const back=document.createElement('button'),next=document.createElement('button');
    back.innerHTML=ui('Previous page');
    next.innerHTML=ui('Next page');
    back.disabled=!page;
    next.disabled=page+1>=pages;
    function turn(delta){
      history.replaceState(null,'',location.pathname+location.search);
      showPage(page+delta);
      el('count').scrollIntoView({block:'start'});
    }
    back.onclick=()=>turn(-1);
    next.onclick=()=>turn(1);
    pager.append(back,'　'+(page+1)+' / '+pages+'　',next);
  }
  const selectedTypes=()=>[...checks.keys()].filter(name=>checks.get(name).box.checked);
  function render() {
    const matched=inSource(rows,book.value,volume.value);
    const {hits,options,addresses,tree,years,reigns}=filterRows(matched,{...state,bornFrom:bounds[0].value,bornTo:bounds[1].value,year:picker.selected(),ji:selectedTypes(),scope:scope.value},q.value,people);
    for (const input of controls) {
      input.length=1;
      for(const [name,n] of options[input.id]) input.add(new Option((input.id==='surname'?clans.label(name):name)+' · '+n,name));
      input.value=state[input.id];
      input.disabled=input.length===1;
    }
    drawTree(el('geo'),tree,state.geo,expanded);
    el('chosen').replaceChildren(...state.geo.map(key=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=key.split('/').join(' › ');
      button.onclick=event=>{
        state.geo=selectPath(state.geo,key,false);
        update(event);
      };
      return button;
    }));
    picker.update({years,reigns});
    for(const key of picker.selected()){
      const {box,title}=picker.boxes.get(key);
      const button=document.createElement('button');
      button.type='button';
      button.textContent=title;
      button.onclick=event=>{box.checked=false;update(event);};
      el('chosen').append(button);
    }
    const counts=new Map(options.ji);
    for(const [name,{total}] of checks) total.textContent=counts.get(name)||0;
    clearPlace.hidden=!state.place;
    clearPlace.innerHTML=ui('Clear address')+' · '+h(state.place)+' ×';
    summary.querySelector('summary').innerHTML=ui('Address counts · {count} places',{count:addresses.length});
    summary.querySelector('tbody').innerHTML=addresses.map(({name,people,categories},i)=>
      '<tr><td><button type="button" data-place="'+i+'">'+h(name)+'</button></td><td>'+people+'</td><td>'+
      categories.map(([ji,n])=>h(ji)+' '+n).join('、')+'</td></tr>').join('');
    summary.onclick=event=>{
      const index=event.target.dataset.place;
      if(index===undefined) return;
      state.place=addresses[index].name;
      summary.open=false;
      update(event);
      clearPlace.focus();
    };
    groups=[...byPerson(hits)];
    el('count').innerHTML=groups.length ? ui('People · {people}',{people:groups.length}) : ui('No matching biographies.');
    const target=location.hash.slice(1);
    const idx=target?groups.findIndex(([,group])=>group.some(r=>r.id===target)):-1;
    showPage(idx<0?0:Math.floor(idx/pageSize));
  }
  function update(event) {
    if(!event || event.target===book) volumes();
    const key=event?.target.dataset.geo;
    if(!event || event.target===scope || key || event.currentTarget===clearPlace) state.place='';
    if(!event || event.target===scope) {
      state.geo=[];
      expanded.clear();
    }
    if(key) state.geo=selectPath(state.geo,key,event.target.checked);
    for(const input of controls) state[input.id]=input.value;
    const url=new URL(location.href);
    url.hash='';
    if(state.place) url.searchParams.set('place',state.place);
    else url.searchParams.delete('place');
    for(const k of ['geo','sheng','fu','district','ji']) url.searchParams.delete(k);
    url.searchParams.delete('year');
    for(const key of picker.selected()) url.searchParams.append('year',key);
    for(const key of state.geo) url.searchParams.append('geo',key);
    for(const name of selectedTypes()) url.searchParams.append('ji',name);
    for (const input of [q,...controls,book,volume,scope,...bounds]) {
      if(input.value) url.searchParams.set(input.id,input.value);
      else url.searchParams.delete(input.id);
    }
    history.replaceState(null,'',url);
    render();
  }
  clearPlace.addEventListener('click',update);
  el('results').addEventListener('click',event=>{
    const report=event.target.closest('[data-report]');
    if(report) return reviewEntry(rows.find(r=>r.id===report.dataset.report));
    const pick=event.target.closest('button.geo-pick');
    if(!pick) return;
    const key=pick.dataset.path, levels=key.split('/');
    state.place='';
    state.geo=[key];
    if(scope.value!=='all') scope.value=pick.dataset.scope;
    for(let i=1;i<=levels.length;i++) expanded.add(levels.slice(0,i).join('/'));
    update(event);
    const tree=el('geo');
    const selected=tree.querySelector('input:checked');
    if(selected) tree.scrollTop+=selected.getBoundingClientRect().top-tree.getBoundingClientRect().top-tree.clientHeight/2;
    const active=el('chosen').querySelector('button');
    active?.focus({preventScroll:true});
    el('count').scrollIntoView({block:'nearest'});
  });
  const toggle=el('toggle-filters');
  toggle.addEventListener('click',()=>{
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
  });
  form.addEventListener('input',event=>{
    update(event);
    if(toggle.offsetWidth===0 && el('biographies').getBoundingClientRect().top<0) el('biographies').scrollIntoView();
  });
  form.addEventListener('submit',event=>{event.preventDefault();toggle.setAttribute('aria-expanded','false');});
  form.addEventListener('reset',event=>{
    event.preventDefault();
    for(const input of [q,...controls,book,volume,scope,...bounds]) input.value='';
    for(const {box} of checks.values()) box.checked=false;
    picker.clear();
    update();
    el('geo').scrollTop=0;
    if(toggle.offsetWidth===0 && el('biographies').getBoundingClientRect().top<0) el('biographies').scrollIntoView();
  });
  render();
  watchLuli(snapshot=>{
    const source=book.value,number=volume.value,years=picker.selected();
    const open=yearsPanel.open;
    const expandedReigns=new Set(Array.from(yearsPanel.querySelectorAll('details[open] summary'),n=>n.firstChild.textContent));
    rows=snapshot.rows;
    people=byPerson(rows);
    clans=clanLookup(rows);
    state.surname=clans.canonical(state.surname);
    books();
    book.value=source;
    volumes();
    volume.value=number;
    registrationChoices(selectedTypes());
    yearsPanel.querySelectorAll(':scope > details,:scope > label').forEach(node=>node.remove());
    picker=yearPicker(yearsPanel,rows,years);
    yearsPanel.open=open;
    for(const section of yearsPanel.querySelectorAll('details'))
      section.open=expandedReigns.has(section.querySelector('summary').firstChild.textContent);
    render();
    el(location.hash.slice(1))?.closest('#results article')?.classList.add('current');
  });
  function focusEntry() {
    const target=location.hash.slice(1);
    if(target&&!el(target)){
      const idx=groups.findIndex(([,group])=>group.some(r=>r.id===target));
      if(idx>=0)showPage(Math.floor(idx/pageSize));
    }
    el('results').querySelector('.current')?.classList.remove('current');
    const entry=el(location.hash.slice(1));
    if (entry?.matches('#results .witness')) {
      entry.closest('article').classList.add('current');
      entry.closest('article').scrollIntoView();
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
