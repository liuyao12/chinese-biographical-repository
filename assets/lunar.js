import {t} from './i18n.js';

const bookKey = key => key.replace(/-\d{3}[上下]?$/, '');
const $ = id => document.getElementById(id);
const names = ['','正','二','三','四','五','六','七','八','九','十','十一','十二'];
const days = ['','初一','初二','初三','初四','初五','初六','初七','初八','初九','初十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十','廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
const label = (m,l) => (l?'閏':'') + (m===-1?'臘':m===-2?'一':names[m])+'月';
const state = {month:11,day:11,leap:false,ahead:false};
let sources,index,renderID=0;
const cached = new Map();
function load(path) {
  if (!cached.has(path)) cached.set(path,fetch(path).then(r=>{
    if (!r.ok) throw Error(path);
    return r.json();
  }).catch(err=>{cached.delete(path);throw err;}));
  return cached.get(path);
}
const json = name => load('data/lunar/'+name+'.json');
const entries = m => json('month-'+m);
function node(tag,text,cls) {
  const el=document.createElement(tag);
  if (text!==undefined) el.textContent=text;
  if (cls) el.className=cls;
  return el;
}
function link(text,url) {
  const a=node('a',text);
  if (/^https?:\/\//.test(url)) { a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; }
  return a;
}
function button(text,active,action) {
  const b=node('button',text);
  b.setAttribute('aria-pressed',String(active));
  b.onclick=action;
  return b;
}
function filters() {
  function select(id,choices) {
    const el=$(id),value=el.value;
    el.replaceChildren(new Option(t('Any'),'',true),...choices.map(([k,v])=>new Option(v,k)));
    el.value=value;
  }
  const choices=i=>Array.from(new Set(index.map(r=>r[i])),v=>[v,v]);
  select('dynasty',choices(3));
  select('category',choices(4));
  select('source',Object.entries(Object.fromEntries(Object.entries(sources).map(([k,v])=>[bookKey(k),v.book]))));
  select('importance',[['2',t('Selected readings')],['1',t('Major and selected')],['0',t('Other proposals')]]);
}
function matches(p,c,s,books) {
  const rank=$('importance').value;
  return (!$('dynasty').value||$('dynasty').value===p) &&
    (!$('category').value||$('category').value===c) &&
    (!rank||(rank==='0'?s===0:s>=Number(rank))) &&
    (!$('source').value||books.includes($('source').value));
}
function accepts(e) {
  return matches(e.polity,e.category,e.significance,e.assertions.map(a=>bookKey(a.key)));
}
function navigate(changes,scroll=false) {
  Object.assign(state,changes);
  const params=new URLSearchParams({month:state.month,day:state.day});
  if (state.leap) params.set('leap','1');
  if (state.ahead) params.set('ahead','1');
  history.replaceState(null,'','?'+params);
  render();
  if (scroll && matchMedia('(max-width:780px)').matches) $('date').scrollIntoView();
}
function grid() {
  const {month,day,leap,ahead}=state;
  const counts=Array(31).fill(0);
  let n=0;
  for (const [m,d,l,...rest] of index) {
    if (!matches(...rest)) continue;
    n++;
    if (m===month && leap===l) counts[d]++;
  }
  $('status').textContent=t('{n} matching events',{n});
  for (const [id,active] of [['regular',month>0&&!leap],['intercalary',leap],['special',month<0],['ahead',ahead]])
    $(id).setAttribute('aria-pressed',String(active));
  $('months').replaceChildren(...(month<0?[-1,-2]:names.slice(1).map((_,i)=>i+1)).map(m=>
    button(label(m,leap),m===month,()=>navigate({month:m,ahead:false}))));
  const max=Math.max(1,...counts);
  $('days').replaceChildren(...days.slice(1).map((name,i)=>{
    const d=i+1,b=button(name,day===d&&!ahead,()=>navigate({day:d,ahead:false},true));
    b.append(node('small',counts[d]));
    b.style.setProperty('--density',Math.round(counts[d]*27/max)+'%');
    return b;
  }));
  $('explain').textContent=t(month<0?'No modern equivalent assumed for these historical names.':'Counts are events per lunar day.');
}
async function card(e,scheduled,siblings) {
  const el=node('article');
  el.id=e.id;
  const meta=node('div',undefined,'meta');
  const year=e.year>0?e.year+'年':'前'+(1-e.year)+'年';
  if (scheduled) meta.append(button(t('Scheduled for')+' '+scheduled,false,()=>navigate({...{month:e.month,day:e.day,leap:e.leap},ahead:false},true)));
  meta.append(node('strong',year+' · '+e.polity),node('span',label(e.month,e.leap)+days[e.day]),node('span',e.category),
    node('span',t(['Provisional','Major candidate','Selected'][e.significance])));
  el.append(meta,node('h3',e.headline));
  if (e.significance===2 && e.description!==e.headline+'。') el.append(node('p',e.description));
  const details=node('details');
  details.append(node('summary',t('Source and conversion')+' · JDN '+e.jdn));
  for (const a of e.assertions) {
    const src=sources[a.key];
    let quote=a.quote;
    if (!quote && src.path && /^shiji-\d{3}$/.test(a.key)) {
      const chapter=await load('data/corpus/shiji/'+src.volume+'.json');
      if (chapter.id!==src.chapter_id || chapter.source.revision_id!==src.revision_id) throw Error(a.key);
      const para=chapter.paragraphs.find(p=>p.id===a.paragraph_id);
      quote=Array.from(para.text).slice(...a.quote_span).join('');
      if (!quote.startsWith(a.original)) throw Error(a.paragraph_id);
    }
    const cite=node('cite');
    cite.append(link((src.path?'史記 · ':'')+src.title+' ↗',src.permalink));
    if (src.comparison) cite.append(' · ',link(t('Read the comparison'),src.comparison));
    const c=a.calendar;
    const other=c && [c.polity,label(c.month,c.leap)+days[c.day],'JDN '+c.jdn].join(' · ');
    if (a.date_span || a.reason || (c && c.jdn!==e.jdn)) {
      const warning=c && c.jdn!==e.jdn;
      const kind=warning?'Different witness date':a.reason==='month_only'?'Recorded month only':a.reason?'Date unresolved':'Date in this witness';
      el.append(node('p',[t(kind),a.original,warning?other:null].filter(Boolean).join(' · '),warning?'witness warning':'witness'));
    }
    el.append(node('blockquote',quote),cite);
    details.append(node('p',[src.book,a.year_ref?.[1],a.month_ref?.[2],a.original,other,
      a.reason?t('Date unresolved')+' · '+a.reason:'DDBC t_month #'+a.ddbc,
      a.paragraph_id,a.date_span?.join('–'),a.quote_span?.join('–'),a.relative_to,a.year_note].filter(Boolean).join(' · ')));
  }
  if (e.uncertainty) el.append(node('p',e.uncertainty,'muted'));
  el.append(details);
  const related=(e.same_entry||[]).filter(id=>siblings.has(id));
  if (related.length) {
    const row=node('div',undefined,'siblings');
    row.append(node('span',t('Other actions in the same entry')));
    for (const id of related) {
      const a=node('a',siblings.get(id));
      a.href='#'+id;
      row.append(a);
    }
    el.append(row);
  }
  return el;
}
// Intl only labels contemporary publication days. Historical dates come from the ledger.
async function lookahead() {
  const fmt=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric'});
  const iso=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short'});
  const start=Date.now();
  const groups=await Promise.all(Array.from({length:40},async(_,i)=>{
    const when=new Date(start+i*86400000);
    const parts=Object.fromEntries(fmt.formatToParts(when).map(p=>[p.type,p.value]));
    const m=parseInt(parts.month,10),leap=parts.month.includes('bis');
    return (await entries(m)).filter(e=>e.day===Number(parts.day)&&e.leap===leap&&e.significance>0&&accepts(e))
      .sort((a,b)=>b.significance-a.significance||a.jdn-b.jdn).map(e=>[e,iso.format(when)]);
  }));
  return groups.flat();
}
async function render() {
  const id=++renderID;
  const {month,day,leap,ahead}=state;
  grid();
  const title=ahead?t('Next 40 days'):label(month,leap)+days[day];
  $('date').textContent=title;
  $('records').replaceChildren(node('p',t('Loading the calendar…')));
  try {
    const list=ahead?await lookahead():(await entries(month)).filter(e=>e.day===day&&e.leap===leap&&accepts(e)).map(e=>[e]);
    const siblings=new Map(list.map(([e])=>[e.id,e.headline]));
    const cards=await Promise.all(list.map(([e,date])=>card(e,date,siblings)));
    if (id!==renderID) return;
    $('date').textContent=title+' · '+t('{n} entries',{n:list.length});
    $('records').replaceChildren(...(cards.length?cards:[node('p',t('No matches.'))]));
    if (siblings.has(location.hash?.slice(1))) $(location.hash.slice(1))?.scrollIntoView();
  } catch(err) {
    if (id===renderID) $('records').textContent=t('Could not load calendar data.');
    console.error(err);
  }
}
async function init() {
  const p=new URLSearchParams(location.search);
  const m=Number(p.get('month')),d=Number(p.get('day'));
  if (Number.isInteger(m)&&m!==0&&m>=-2&&m<=12) state.month=m;
  if (Number.isInteger(d)&&d>0&&d<=30) state.day=d;
  state.leap=state.month>0 && p.get('leap')==='1';
  state.ahead=p.get('ahead')==='1';
  const [rows,books,births]=await Promise.all([json('index'),json('sources'),json('supplements')]);
  index=rows;
  sources={...books,...births};
  $('regular').onclick=()=>navigate({leap:false,month:Math.max(1,state.month),ahead:false});
  $('intercalary').onclick=()=>navigate({leap:true,month:Math.max(1,state.month),ahead:false});
  $('special').onclick=()=>navigate({leap:false,month:-1,ahead:false});
  $('ahead').onclick=()=>navigate({ahead:!state.ahead},true);
  $('filters').onchange=render;
  $('filters').onreset=()=>queueMicrotask(render);
  window.addEventListener('renwen:languagechange',()=>{filters();render();});
  filters();
  await render();
}
init().catch(err=>{$('status').textContent=t('Could not load calendar data.');console.error(err);});
