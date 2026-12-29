import {escapeHTML as h} from './core.js';
import {ui, t, bindText} from './i18n.js';
import {sourcePassageURL} from './corpus-reader.js';
import {fixed, load, range, labels, plain} from './tang-witness.js';
import data from './tang-minister-data.js';

const {rows,volumes} = data;
const $ = selector => document.querySelector(selector);
const input = $('input'), filter = $('select'), nav = $('nav'), article = $('#profile');
const book = {X:'新唐書',J:'舊唐書',Z:'資治通鑑'};
const scopes = {summary:'Family summaries',cell:'Additional table cells',supplement:'Other lists',context:'Cases to distinguish'};
const filters = {
  'All entries':()=>true,
  ...Object.fromEntries(Object.entries(scopes).map(([scope,key])=>[key,row=>row.scope===scope])),
  'Both biographies':row=>['X','J'].every(w=>['heading','attached','inline'].includes(row[w][0])),
  'Individual studies':row=>!!row.studies,
  'Awaiting study':row=>['X','J'].some(w=>['heading','attached','inline','embedded'].includes(row[w][0]) && !row.studies?.[w] && !(w==='X' && row.reading)),
  'Differing origin phrases':row=>row.compare,
  'Opening comparisons':row=>row.openings?.X && row.openings?.J,
  'Embedded or attached':row=>['X','J'].some(w=>['attached','inline','embedded'].includes(row[w][0])),
  'Other evidence only in at least one history':row=>['X','J'].some(w=>['lead','missing'].includes(row[w][0])),
  'No secure passage':row=>['X','J'].some(w=>row[w][0]==='missing'),
  'Reading notes':row=>!!row.reading,
};
for (const [key,keep] of Object.entries(filters)) {
  const option = document.createElement('option');
  option.value = key;
  filter.append(bindText(option,'{filter} ({count})',{filter:t(key),count:rows.filter(keep).length}));
}
const selected = new Set(['office']);
const name = () => {
  try {return decodeURIComponent(location.hash.slice(1)) || rows[0].name;} catch {return '';}
};
function list() {
  const query = input.value.trim();
  const candidates = rows.filter(filters[filter.value]);
  const exact = query && candidates.filter(row=>[row.name,...row.forms].includes(query));
  const matches = exact.length ? exact : candidates.filter(row=>
    [row.name,...row.forms,...Object.values(row.studies||{})].some(v=>v.includes(query)));
  bindText($('output'),'{count} of {total}',{count:matches.length,total:rows.length});
  nav.innerHTML = matches.map(r=>'<a lang="zh-Hant" href="#'+encodeURIComponent(r.name)+'"'+
    (r.name===name()?' aria-current="page"':'')+'>'+h(r.name)+'<small>'+
    ['X','J'].map(w=>(w==='X'?'新':'舊')+(r[w][1][0]?.[0].slice(1) || '…')).join(' · ')+
    '</small></a>').join('');
}
function caption(k,a,b) {
  const v=volumes[k];
  return '<a lang="zh-Hant" href="'+fixed(v)+'" target="_blank" rel="noopener noreferrer">'+
    book[k[0]]+' · '+h(v.title)+' ↗</a> '+ui('Lines {range}',{range:a===b?a:a+'–'+b});
}
function figure([k,a,b=a],refs=[]) {
  const seen = new Set();
  const links = refs.filter(([v,i,j,c])=>v===k && i>=a && j<=b && !seen.has(c) && seen.add(c))
    .map(([v,i,j,chapter_id,paragraph_id])=>{
      const book_id=volumes[v].book_id;
      const url=sourcePassageURL({work_id:'w-'+book_id.split('-')[1],book_id,chapter_id,paragraph_id});
      return '<a href="'+h(url)+'">CBR · '+i+' ↗</a>';
    }).join(' ');
  return '<figure><figcaption>'+caption(k,a,b)+' '+links+'</figcaption>'+
    '<div class="lines" data-source-text data-key="'+k+'" data-first="'+a+'" data-last="'+b+'">…</div></figure>';
}
function materialize(root) {
  for (const box of root.querySelectorAll('.lines')) {
    const {key,first,last}=box.dataset;
    load(volumes[key]).then(lines=>{
      box.innerHTML=range(lines,Number(first),Number(last),selected.has('raw'));
      const opening = box.closest('section')?.querySelector('.opening');
      if (opening && !opening.dataset.ready) {
        const record=JSON.parse(opening.dataset.record);
        if (record.volume!==key || record.line<Number(first) || record.line>Number(last)) return;
        const line=Array.from(lines[record.line-1]);
        const term=([a,b])=>plain(line.slice(a,b).join(''));
        opening.textContent='字'+term(record.style)+(record.origin?'　·　'+term(record.origin):'');
        opening.dataset.ready='true';
      }
    }).catch(()=>{box.innerHTML=ui('Source unavailable or changed. Use the fixed revision above.');});
  }
}
function column(r,w) {
  const [kind,spans]=r[w];
  const opening=r.openings?.[w];
  return '<section><h3 lang="zh-Hant">'+book[w]+'<small>'+ui(labels[kind])+'</small></h3>'+
    (opening?'<div lang="zh-Hant" class="opening" data-record="'+h(JSON.stringify(opening))+'"></div>':'')+
    (r.studies?.[w]?'<div class="study"><small>'+ui('Editorial reading · AI draft')+'</small><p lang="zh-Hant">'+h(r.studies[w])+'</p></div>':'')+
    (kind==='lead'?'<p class="review">'+ui('A related passage only. No separate account located.')+'</p>':'')+
    (kind==='missing'?'<p>'+ui('No secure match in the checked transcription. The name may occur in another form.')+'</p>':'')+
    spans.map(span=>figure(span,r.passages?.[w])).join('')+'</section>';
}
function tools() {
  return '<div class="tools">'+ui('Find terms')+
    Object.entries({office:'Offices',kin:'Kinship',time:'Dates',life:'Life events',raw:'Raw text'}).map(
      ([key,label])=>'<button data-mode="'+key+'" aria-pressed="'+selected.has(key)+'">'+ui(label)+'</button>').join('')+'</div>';
}
function show() {
  const r=rows.find(r=>r.name===name());
  if (!r) {article.innerHTML=ui('No matching reading.');return;}
  const evidence = [...(r.prose?[r.prose]:[]),...(r.imperial||[]),...r.calendar,...(r.related||[])];
  const unique = [...new Map(evidence.map(ref=>[ref.join('-'),ref])).values()];
  article.className=[...selected].join(' ');
  article.innerHTML='<h2 lang="zh-Hant">'+h(r.name)+'<small>'+h(r.forms.join(' · '))+'</small></h2>'+
    '<div class="links">'+ui(scopes[r.scope])+
    (r.cells||[]).map(([,id])=>'<a href="chancellors.html#cell='+encodeURIComponent(id)+'">'+ui('Source cell')+' ↗</a>').join('')+
    (r.reading?'<a href="ministers.html#'+encodeURIComponent(r.reading)+'">'+ui('Reading notes')+' ↗</a>':'')+'</div>'+
    '<div class="sources">'+(r.note?'<p lang="zh-Hant">'+h(r.note)+'</p>':'')+
    (r.research||[]).map(id=>{
      const ref=data.bibliography[id];
      return '<p lang="zh-Hant"><a target="_blank" rel="noopener noreferrer" href="'+h(ref.url)+'">'+h(ref.title)+' ↗</a>　'+h(ref.note)+'</p>';
    }).join('')+
    '<details><summary>'+ui('Table and related passages ({count})',{count:unique.length})+'</summary>'+
    unique.map(ref=>figure(ref)).join('')+
    (r.leads||[]).map(([lang,revision])=>'<a href="https://'+lang+
      '.wikipedia.org/w/index.php?oldid='+revision+'">'+ui('Research lead')+' · Wikipedia ('+lang+') ↗</a> ').join('')+
    '</details></div>'+
    tools()+'<p class="review">'+ui('Working ranges. Highlights are word matches. Only linked reading notes record completed readings.')+'</p>'+
    '<div class="columns">'+column(r,'X')+column(r,'J')+'</div>';
  const evidencePanel = article.querySelector('details');
  evidencePanel.ontoggle=()=>{if(evidencePanel.open)materialize(evidencePanel);};
  materialize($('.columns'));
  for (const btn of article.querySelectorAll('[data-mode]')) btn.onclick=()=>{
    const key=btn.dataset.mode;
    if (selected.has(key)) selected.delete(key); else selected.add(key);
    btn.setAttribute('aria-pressed',String(selected.has(key)));
    article.className=[...selected].join(' ');
    if (key==='raw') {
      materialize($('.columns'));
      if (evidencePanel.open)materialize(evidencePanel);
    }
  };
}
$('#total').href=fixed(volumes['X75下']);
input.oninput=list;
filter.onchange=list;
window.addEventListener('hashchange',()=>{
  for (const a of nav.children) {
    if (a.hash===location.hash) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  show();
  article.scrollIntoView({block:'start'});
});
window.addEventListener('renwen:languagechange',()=>{
  for (const option of filter.options) {
    const key=option.value;
    bindText(option,'{filter} ({count})',{filter:t(key),count:rows.filter(filters[key]).length});
  }
});
list();
show();
nav.querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'});
