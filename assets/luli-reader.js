import {escapeHTML as h,properNameHTML} from './core.js';
import {bindSearchInputs,degreeCalendar,degreeTimeline,degreeGroups,examDate,gongshengKinds,gongshengStack,relativesFor,relativePlaceParts} from './luli.js';
import {ui,bindText,t} from './i18n.js';
import {schoolMatches,sourceGroups,volumeCoverage,volumeRanges,bannerURL,registrationParts,placeStem,openingPage,viewerURL,degreeHistogram,degreePeople,reignBands,groupReprints,biographyCounter} from './luli.js';
import {loadLuli,watchLuli,registration,filterRows,citeBiography,bookLabel,byPerson,inSource,clanLookup,drawTree,selectPath,geoPath,canonicalGeoKey,zhouBranches,comparePerson,yearPicker} from './luli.js';

const el = id=>document.getElementById(id);
const form = document.querySelector('form');
const q=el('q'), volume=el('volume'), book=el('book');
const bounds=[el('bornFrom'),el('bornTo')];
const params = new URLSearchParams(location.search);
const searchInputs=[q,...bounds];
for(const input of searchInputs)input.value=params.get(input.id)||'';
const cite = r=>citeBiography(r,ui);
const sourceLabels=new Map();
const degreeLabels={'進士':'Jinshi','翰林':'Hanlin','未殿試':'Missed palace exam','舉人':'Juren','拔貢':'Bagong','優貢':'Yougong',
  '副貢':'Fugong','歲貢':'Suigong','恩貢':'Engong','武進士':'Military Jinshi','武舉人':'Military Juren'};
const registerLabels={huishi:'Metropolitan registers',xiangshi:'Provincial registers',other:'Other registers',tongguan:'Officials’ registers'};
const yearNames=new Map();
let branches;
const degreeKinds=[...Object.keys(degreeLabels),'其他'];
const allSelected=kinds=>kinds.length===degreeKinds.length;
const degreeBoxes=[...el('degree-key').querySelectorAll('input[name="degree"]')];
const gongshengAll=el('gongsheng-all'),gongshengToggle=el('gongsheng-toggle');
function expandGongsheng(open){
  el('gongsheng-kinds').hidden=!open;
  gongshengToggle.setAttribute('aria-expanded',String(open));
}
gongshengToggle.onclick=()=>expandGongsheng(el('gongsheng-kinds').hidden);
const groupedKinds=kinds=>[...new Set(kinds.map(k=>gongshengKinds.includes(k)?'貢生':k))];
const toolbar=el('degree-tools');
new ResizeObserver(()=>toolbar.parentElement.style.setProperty('--tools-height',toolbar.offsetHeight+12+'px')).observe(toolbar);
const narrowChart=window.matchMedia('(max-width:1220px)');
const phoneChart=window.matchMedia('(max-width:600px)');
// The independent viewer owns the draft. Only count its item keys here.
function showDraftCount() {
  const badge=el('draft-count');
  if(!badge) return;
  try {
    const n=Object.keys(localStorage).filter(key=>key.startsWith('qing-luli:correction:v1:')).length;
    badge.textContent=n?' ('+n+')':'';
  } catch { badge.textContent=''; }
}
window.addEventListener('storage',showDraftCount);
window.addEventListener('pageshow',showDraftCount);
showDraftCount();
let calendar;
function career(rows) {
  const admission=rows.find(r=>r.hanlin)?.hanlin;
  return degreeTimeline(rows,calendar).map(e=>{
    const evidence=[...new Set(e.sources.map(({d})=>d.basis))];
    const han=e.degree==='進士'&&admission;
    const hanlinPosts=e.assignments.filter(r=>/翰林院|^授職編修/u.test(r.assignment.wording));
    const headline=hanlinPosts.length?hanlinPosts.map(r=>h(r.assignment.wording)).join('、'):han?ui('Hanlin'):'';
    const appointments=e.assignments.map(r=>'<div class="assignment">'+
      (hanlinPosts.includes(r)?h(r.assignment.wording):'「'+h(r.assignment.wording)+'」')+
      '<small>'+h(bookLabel(r))+(r.volume==null?' · ':' · 第'+h(r.volume)+'冊 ')+h(r.assignment.locator)+'</small></div>').join('');
    const reference=han&&!e.assignments.some(r=>han.basis.includes(r.book))?
      '<div>'+ui(han.route==='庶吉士'?'Shujishi':'Direct appointment (first class)')+' · '+h(han.basis)+'</div>':'';
    return '<div class="milestone"><details class="degree-evidence"><summary>'+
      '<span class="exam-date">'+h(e.title)+'</span><wbr><span class="exam-name">'+h(e.exam)+'</span>'+
      (e.rank?'<span class="exam-standing">'+h(e.rank)+'</span>':'')+
      (headline?'<span class="hanlin">'+headline+'</span>':'')+'</summary>'+
      (e.more.length?'<div class="other-ranks">'+e.more.map(h).join('<br>')+'</div>':'')+
      appointments+evidence.map(s=>'<div>'+h(s)+'</div>').join('')+reference+'</details></div>';
  }).join('');
}

function reignAxis(first,last,width) {
  const bands=reignBands(first,last);
  if(!bands.length)return '';
  const span=last-first+1;
  // Color boundaries follow the bars exactly. Give even a one-year
  // fragment a legible label, without stretching its share of the axis.
  const labels=bands.map(({name,start,end})=>
    '<span data-reign="'+name+'" style="flex-grow:'+(end-start+1)+'">'+name+'</span>');
  const strokes=bands.map(({name,start,end})=>
    '<i data-reign="'+name+'" style="left:'+100*(start-first)/span+'%;width:'+100*(end-start+1)/span+'%"></i>');
  return '<div class="reign-axis" style="width:'+100*span/width+'%" lang="zh-Hant">'+
    labels.join('')+strokes.join('')+'</div>';
}

function degreeCoverage(hits,years) {
  const notes=[],selection=new Set(),mixed=new Set();
  for(const r of hits){
    if(r.book_id==='hxb1789')selection.add(r.person_id);
    if(r.book_id==='mj1861')mixed.add(r.person_id);
  }
  const count=(ids,year)=>[...ids].filter(id=>years.get(year)?.拔貢.has(id)).length;
  const covered=count(selection,1789);
  if(covered)notes.push(ui('Of {total} Bagong in 1789, {count} appear in the all-province register. We provisionally count the entire register as Bagong.',
    {total:years.get(1789).拔貢.size.toLocaleString('en-US'),count:covered.toLocaleString('en-US')}));
  if(mixed.size)notes.push(ui('We provisionally count all {listed} matching people in the 1861 Mingjing tongpu as Bagong. Provincial headings identify the selection. Individual evidence is cited separately.',{listed:mixed.size}));
  const coverage=el('degree-coverage');
  coverage.hidden=!notes.length;
  coverage.innerHTML=notes.join(' ');
}

function drawDegrees(histogram,hits,year,kinds) {
  const {years,totals,dated,others}=histogram;
  const chart=el('degree-chart'),plot=el('degree-plot'),picker=el('degree-year');
  const tip=el('degree-tip');
  tip.hidden=true;
  const series=kinds.filter(kind=>kind!=='其他');
  chart.hidden=!years.size||!series.length;
  el('degree-tools').hidden=false;
  const nested=series.includes('進士')&&series.includes('翰林');
  const bars=groupedKinds(nested?series.filter(kind=>kind!=='翰林'):series);
  const stacks=new Map();
  if(bars.includes('貢生'))for(const [y,group] of years)stacks.set(y,gongshengStack(group,series));
  const size=(y,kind)=>kind==='貢生'?stacks.get(y).total:years.get(y)[kind].size;
  degreeCoverage(hits,years);
  if(!series.includes('拔貢'))el('degree-coverage').hidden=true;
  el('palace-note').hidden=!series.includes('進士')&&!series.includes('未殿試');
  el('hanlin-note').hidden=!series.includes('翰林')||!totals.翰林;
  const complete=allSelected(kinds);
  const total=complete?byPerson(hits).size:degreePeople(histogram,0,kinds).size;
  const people=complete?dated:degreePeople({...histogram,undated:null},0,series).size;
  el('degree-totals').innerHTML=ui('Dated · {people} of {total} people',{people,total});
  const options=[...years.keys()];
  if(year&&!years.has(year))options.push(year);
  picker.innerHTML='<option value="" data-i18n="All years">'+h(t('All years'))+'</option>'+
    options.map(y=>'<option value="'+y+'">'+y+'</option>').join('');
  picker.value=year?String(year):'';
  bindText(el('all-degrees'),allSelected(kinds)?'Deselect all':'Select all');
  for(const box of degreeBoxes)box.checked=kinds.includes(box.value);
  const selected=gongshengKinds.filter(k=>kinds.includes(k)).length;
  gongshengAll.checked=selected===gongshengKinds.length;
  gongshengAll.indeterminate=selected>0&&!gongshengAll.checked;
  const gongshengTotal=degreePeople(histogram,0,['貢生']).size;
  function readout(y) {
    const group=years.get(y);
    gongshengAll.parentElement.querySelector('.degree-count').textContent=
      y?(group?gongshengStack(group).total:0):gongshengTotal;
    for(const box of degreeBoxes){
      const count=y?(group?.[box.value]?.size??0):box.value==='其他'?others.size:totals[box.value];
      box.parentElement.querySelector('.degree-count').textContent=count;
    }
  }
  readout(year);
  const peak=Math.max(0,...[...years.keys()].flatMap(y=>bars.map(d=>size(y,d))));
  plot.closest('.degree-figure').hidden=!peak;
  plot.replaceChildren();
  if(!peak)return;
  const step=[1,2,5,10,20,25,50,75,100,200,250,500,1000].find(n=>n*4>=peak)||Math.ceil(peak/4);
  const levels=Math.ceil(peak/step),ceiling=levels*step;
  const first=options[0],last=[...years.keys()].at(-1),span=last-first+1;
  const lines=narrowChart.matches&&span>100?2:1;
  const width=Math.ceil(span/lines);
  const ticks='<div>'+Array.from({length:levels+1},(_,i)=>'<span>'+(ceiling-i*step)+'</span>').join('')+'</div>';
  el('degree-axis').innerHTML=ticks.repeat(lines);
  const minStep=width/(phoneChart.matches?6.6:narrowChart.matches?11:18);
  const tick=[1,2,5,10,20,25,50,100].find(gap=>gap>=minStep);
  const margin=Math.ceil(minStep*1.3);
  plot.style.setProperty('--levels',levels);
  plot.style.setProperty('--columns',width);
  const markup=[],tips=new Map();
  const groups=groupedKinds(series);
  for(let y=first;y<=last;y++){
    const column=(y-first)%width,remaining=Math.min(width-column-1,last-y);
    if(!column)markup.push('<div class="degree-strip">');
    const pair=years.get(y),at='style="grid-column:'+(column+1)+'"';
    if(pair&&series.some(d=>pair[d].size)){
      const era=reignBands(y,y)[0];
      const date=yearNames.get(y)||(era?era.name+(y-era.origin+1)+'年':'');
      const labels=groups.filter(d=>size(y,d)).map(d=>
        t(d==='貢生'?'Gongsheng':degreeLabels[d])+' '+size(y,d));
      const title=[y,date,...labels].filter(Boolean).join(' · ');
      const segments=stacks.get(y)?.segments||[];
      const details=segments.map(s=>t(degreeLabels[s.kind])+' '+s.count);
      tips.set(y,{title,segments,details});
      const label=[title,...details].join(' · ');
      markup.push('<button type="button" '+at+' data-year="'+y+'" aria-label="'+h(label)+'" aria-pressed="'+
        (year===y)+'" tabindex="-1">'+bars.map(d=>{
          const count=size(y,d);
          const part=d==='貢生'?stacks.get(y).segments.map(({kind,count:n})=>
            '<span data-degree="'+kind+'" data-count="'+n+'" style="flex-grow:'+n+'"></span>').join(''):
            nested&&d==='進士'&&pair.翰林.size?
            '<span data-degree="翰林" data-count="'+pair.翰林.size+'" style="height:'+100*pair.翰林.size/count+'%"></span>':'';
          return '<i data-degree="'+d+'" data-count="'+count+'" style="height:'+100*count/ceiling+'%">'+part+'</i>';
        }).join('')+'</button>');
    }
    if(!column||!remaining||(y%tick===0&&column>=margin&&remaining>=margin))
      markup.push('<span aria-hidden="true" class="'+(span===1?'':!column?'start':!remaining?'end':'')+'" '+at+'>'+y+'</span>');
    if(!remaining)markup.push(reignAxis(y-column,y,width),'</div>');
  }
  plot.innerHTML=markup.join('');
  const buttons=[...plot.querySelectorAll('button')];
  (buttons.find(b=>Number(b.dataset.year)===year)||buttons[0]).tabIndex=0;
  function describe(event){
    const b=event.target.closest('button');
    readout(b?Number(b.dataset.year):year);
    tip.hidden=!b;
    if(!b)return;
    const {title,segments,details}=tips.get(Number(b.dataset.year));
    tip.textContent=title;
    if(segments.length){
      const key=document.createElement('div');
      key.className='gongsheng-key';
      segments.forEach(({kind},i)=>{
        const chip=document.createElement('span');
        chip.dataset.degree=kind;
        chip.textContent=details[i];
        key.append(chip);
      });
      tip.append(key);
    }
    const rect=b.getBoundingClientRect();
    const x=rect.left+(rect.width-tip.offsetWidth)/2;
    tip.style.left=Math.max(5,Math.min(x,innerWidth-tip.offsetWidth-5))+'px';
    tip.style.top=Math.max(4,rect.top-tip.offsetHeight-6)+'px';
  }
  plot.onpointerover=plot.onfocusin=describe;
  plot.onpointerleave=plot.onfocusout=()=>{tip.hidden=true;readout(year);};
  plot.onkeydown=event=>{
    if(event.key==='Escape')tip.hidden=true;
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    const i=buttons.indexOf(event.target);
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:i+(event.key==='ArrowLeft'?-1:1);
    if(!buttons[next])return;
    event.target.tabIndex=-1;
    buttons[next].tabIndex=0;
    buttons[next].focus();
  };
}
function rankDetails(r,heading,body) {
  const evidence=r.sources.flatMap(s=>(s.exam_ranks||[]).map(x=>{
    const ref=x.supplement?'《'+x.supplement+'》頁'+x.page+'（影像'+x.supplement_scan+'）':
      s.volume==null?bookLabel(s):bookLabel(s)+'第'+x.witness_volume+'冊'+(s.locator_kind==='scan'?'影像':'頁')+x.page;
    return '<li>'+h([x.year,x.label].filter(Boolean).join(' '))+'　'+h(ref)+
      '<br>'+h(x.reading)+(x.note?'<br>'+h(x.note):'')+'</li>';
  }));
  return evidence.length||body?'<details class="rank-notes"><summary>'+heading+
    '</summary>'+body+(evidence.length?'<ul>'+evidence.join('')+'</ul>':'')+'</details>':'';
}
function filterButtons(parts,scope='') {
  return parts.map(part=>{
    if(!part.key) return h(part.text);
    const path=part.key.split('/').join(' › ');
    const params={place:path.endsWith(part.text)?path:part.text+' · '+path};
    const stem=placeStem(part.text,part.key);
    const start=part.text.indexOf(stem);
    return '<button type="button" class="geo-pick" data-path="'+h(part.key)+'" data-scope="'+h(scope)+'" data-i18n-aria-label="Filter by {place}" data-i18n-params="'+h(JSON.stringify(params))+'" aria-label="'+h(t('Filter by {place}',params))+'" title="'+h(path)+'">'+
      h(part.text.slice(0,start))+'<span class="geo-name">'+h(stem)+'</span>'+h(part.text.slice(start+stem.length))+'</button>';
  }).join('');
}
function placeButtons(p,text) {
  const scope=p.role==='原籍'?'祖籍':p.role||'';
  return filterButtons(registrationParts(p.banner?{...p,banner:null}:p,text,branches),scope);
}
function reviewButton(r) {
  const thumb=openingPage(r,true);
  return '<a class="report" target="_blank" rel="noopener noreferrer" href="'+h(viewerURL(r))+'">'+
    (thumb?'<img loading="lazy" decoding="async" alt="" src="'+h(thumb)+'">':'')+
    ui(!thumb?'Report a correction':r.locator_kind==='scan'?'Personal details and corrections':'First page and corrections')+'</a>';
}
function officerLink(command) {
  return '<a class="officer" href="'+h(bannerURL(command))+'">'+properNameHTML(command.officer)+'</a>';
}
function affiliation(r) {
  if(!r.banner) return '';
  const c=r.command;
  const who=c&&c.officer+c.office;
  const at=who?r.banner.indexOf(who+'下'):-1;
  const before=at<0?r.banner:r.banner.slice(0,at);
  const flag=before.match(/[正鑲][黃白紅藍]旗/);
  let text=flag?h(before.slice(0,flag.index))+
    filterButtons([{text:flag[0],key:geoPath(r).slice(0,3).join('/')}]):'';
  const prefix=flag?before.slice(flag.index+flag[0].length):before;
  // 慧成 names a second officer before the acting command. Link the
  // attested wording to members without assigning a numbered unit.
  const prior=c?.office==='署佐領' && prefix.match(/^(.*都統署)(\p{Script=Han}+)(佐領騎都尉)$/u);
  text+=prior ? h(prior[1])+officerLink({banner_name:c.banner_name,office:'佐領',officer:prior[2]})+h(prior[3]) : h(prefix);
  if(at>=0) text+=officerLink(c)+h(r.banner.slice(at+c.officer.length));
  return '<span class="affiliation-line">'+text+'</span>';
}
const schoolFields={school:'Studied at',schoolRegister:'Registered at'};
function schoolLines(row){
  const notes=row.sources.flatMap(s=>s.schools||[]);
  if(!notes.length)return '';
  const lines=Object.entries({school:'肄業',schoolRegister:'學籍'}).map(([key,kind])=>{
    const names=[...new Set(notes.filter(s=>s.kind===kind).flatMap(s=>s.names))];
    return names.length?'<small class="school-line">'+ui(schoolFields[key])+' · '+h(names.join('、'))+'</small>':'';
  });
  const excerpts=[...new Set(notes.map(s=>s.wording))];
  return lines.join('')+'<details class="school-evidence"><summary>'+ui('Opening text')+
    '</summary>'+h(excerpts.join('，'))+'</details>';
}
function founderLines(sources){
  const lines=new Map();
  for(const s of sources)for(const f of s.founders||[]){
    const key=JSON.stringify([f.kind,f.heading,f.name]);
    if(!lines.has(key))lines.set(key,{...f,refs:[]});
    const page=s.volume==null?'':ui(s.locator_kind==='scan'?'Vol. {volume}, image {first}':'Vol. {volume}, p. {first}',
      {volume:s.volume,first:f.page});
    lines.get(key).refs.push(h(bookLabel(s))+page);
  }
  if(!lines.size)return '';
  return '<details class="founders"><summary>'+
    [...lines.values()].map(f=>h(f.kind)+' '+properNameHTML(f.name)).join('、')+'</summary>'+
    [...lines.values()].map(f=>'<div>'+h(f.heading)+' '+properNameHTML(f.name)+
      '<small>'+f.refs.join('<br>')+'</small></div>').join('')+'</details>';
}
function relativeList(rows,query) {
  const {kin,matched}=relativesFor(rows,query);
  if(!kin.length)return '<div></div>';
  const entry=(k,i)=>{
    const marked=properNameHTML(k.name);
    const name=k.id?'<a href="?q='+encodeURIComponent(k.id)+'">'+marked+'</a>':marked;
    const dates=k.degrees.map(d=>h(String(d.year))+' '+h(d.degree)).join('、');
    const place=k.short_place?'〔'+relativePlaceParts(k.short_place).map(({text,stem})=>{
      const at=text.indexOf(stem);
      return h(text.slice(0,at))+properNameHTML(stem)+h(text.slice(at+stem.length));
    }).join('')+'〕':'';
    const who=name+(k.posthumous?'（諡'+properNameHTML(k.posthumous)+'）':'');
    return '<div class="kin-entry">'+h(k.relation)+' '+place+(i<matched?'<mark>'+who+'</mark>':who)+'<small>'+dates+'</small></div>';
  };
  return '<div lang="zh-Hant" class="kin-list"><span class="mobile-label">'+ui('Relatives')+'</span>'+
    kin.slice(0,3).map(entry).join('')+(kin.length>3?'<details><summary><span class="more">'+
    ui('More ({count})',{count:kin.length-3})+'</span><span class="less">'+ui('Fewer relatives')+
    '</span></summary>'+kin.slice(3).map((k,i)=>entry(k,i+3)).join('')+'</details>':'')+'</div>';
}
function article(id,hits,rows,query) {
  const all=groupReprints(rows,hits);
  const timeline=career(rows);
  const visible=all.filter(row=>row.matched);
  const r=all[0];
  // Older cached catalogues used the affiliation as the bracketed place.
  const titles=all.map(x=>x.banner&&x.short_place?{...x,label:x.name}:x);
  const {info,variants,placeRow,compatible}=comparePerson(titles,registration);
  const multi=all.length>1;
  const combined=multi&&compatible;
  const person='<small><a href="?q='+encodeURIComponent(r.person_id)+'">'+h(r.person_id)+
    (multi?' · '+ui('Compare biographies'):'')+'</a>'+
    (r.cbr_id?' · <a href="person.html#'+encodeURIComponent(r.cbr_id)+'">CBR '+h(r.cbr_id)+' ↗</a>':'')+'</small>';
  function fields(data,heading,notes='',pending=false,row=placeRow) {
    const comparisons=row.external||[];
    const rank=data.rank?'<span class="sibling-order">'+h(data.rank)+'</span>':'';
    const title=heading?'<h2>'+h(data.title||id)+rank+'</h2>':
      (data.title?'<span class="witness-name">'+h(data.title)+'</span>':'')+rank+(data.title||rank?'<br>':'');
    const names=[...data.names.map(n=>'<span>'+h(n.kind)+properNameHTML(n.form)+'</span>'),
      heading&&r.posthumous&&'<span>諡'+properNameHTML(r.posthumous)+'</span>'].filter(Boolean).join('、');
    const later=data.examName?'<small>卷題'+properNameHTML(data.examName)+'</small>':
      comparisons.filter(c=>c.later_name&&!row.preferred_name).map(c=>'<small>'+ui('Later name')+' '+properNameHTML(c.later_name)+' · '+h(c.source)+'</small>').join('');
    const birth=[data.year?'['+data.year+']':'',data.birth||data.age].filter(Boolean).join(' ');
    return '<div lang="zh-Hant">'+title+names+later+
      (birth?'<small class="person-birth">'+h(birth)+'</small>':'')+(data.basis?'<small>'+h(data.basis)+'</small>':'')+
      ((combined||!multi||!heading)?schoolLines(row)+founderLines(row.sources):'')+(pending?'<small>'+ui('Reading under review')+'</small>':'')+(heading?person:'')+'</div>'+
      '<div lang="zh-Hant">'+placeButtons(row,data.place)+notes+'</div>'+
      (heading?relativeList(rows,query):'<div></div>');
  }
  const parts=visible.map(row=>witnessParts(row,multi,timeline,combined));
  if(combined){
    const profile={...placeRow,sources:visible.flatMap(row=>row.sources),external:visible.flatMap(row=>row.external||[])};
    const notes=[...new Set(parts.map(p=>p.notes))].join('');
    const exams=new Map();
    for(const part of parts){
      const key=JSON.stringify([part.row.session_year,part.row.exam_type,part.row.exam_district,part.session]);
      if(!exams.has(key))exams.set(key,[]);
      exams.get(key).push(part);
    }
    const sessions=[...exams.values()].map(group=>{
      const {heading,session,row}=group[0];
      const sources=group.flatMap(p=>p.row.sources);
      const directories=[...new Set(group.map(p=>p.directory))].join('');
      if(!session)return rankDetails({sources},heading,directories);
      return timeline?rankDetails({sources},heading,session+directories):
        '<div>'+session+rankDetails({sources},ui('Exam and rank details'),directories)+'</div>';
    }).join('');
    const sources=parts.map(({row,source})=>'<div class="source-group" id="'+h(row.id)+'">'+source+'</div>').join('');
    return '<article data-person="'+h(id)+'"><div class="witness">'+
      fields(info,true,notes,visible.some(row=>row.pending_review),profile)+
      '<div class="session" lang="zh-Hant">'+timeline+sessions+'</div>'+
      '<div class="source">'+sources+'</div></div></article>';
  }
  const summary=multi?'<div class="profile">'+fields(info,true)+(timeline?'<div class="session" lang="zh-Hant">'+timeline+'</div>':'')+'</div>':'';
  return '<article data-person="'+h(id)+'">'+summary+
    parts.map(({row,notes,summary,source})=>'<div class="witness" id="'+h(row.id)+'">'+
      fields(multi?variants.get(row.id):info,!multi,notes,row.pending_review,row)+
      '<div class="session" lang="zh-Hant">'+summary+'</div><div class="source">'+source+'</div></div>').join('')+'</article>';
}
function witnessNames(row) {
  // A profile's original name can already be the entire printed heading.
  return row.names.filter(n=>!(n.kind==='原名'&&row.preferred_name&&
    (n.form===row.name||(row.surname||'')+n.form===row.name))).map(n=>n.kind+n.form);
}
function witnessParts(r,multi,timeline,combined) {
  const checks=r.external?'<details class="register"><summary>'+ui('Register comparisons')+'</summary>'+
    r.external.map(c=>'<p>'+h(sourceLabels.get(c.source)??'《'+c.source+'》')+h(c.locator)+'<br>'+h(c.reading)+'</p>').join('')+'</details>':'';
  const grouping = r.region_basis ? '<details><summary>'+ui('Indexed under {region}',{region:r.group_sheng})+
    '</summary><a href="https://zh.wikisource.org/zh-hant/清史稿/卷'+(r.region_basis.includes('卷五十八')?'58':'59')+'">'+h(r.region_basis)+'</a></details>' : '';
  const short=r.sheng==='直隸' && (r.fu==='順天府'||r.fu==='順天');
  const supplied=(r.supplied||[]).filter(k=>!(short&&k==='sheng')).map(k=>r[k]).join('')+(r.xian_printed?r.xian:'');
  const supplement = r.banner ? '' : r.book_id==='jz'&&!r.short_place ? '<small>'+ui('Registration pending')+'</small>' :
    r.short_place ? '<details><summary>'+ui('Native place')+'</summary>〔'+h(r.short_place)+'〕 '+h(r.group_basis)+'</details>' :
    r.group_basis || registration(r,true)!==registration(r) ? '<details><summary>'+
    (supplied?ui('Supplied {region}',{region:supplied}):ui('Indexed under {region}',{region:r.sheng}))+
    '</summary>'+ui('As printed')+' · '+h(registration(r,true))+(r.group_basis?'<br>'+h(r.group_basis):'')+'</details>' : '';
  const places=(r.places||[]).map(p=>'<small>'+h(p.wording)+' · '+placeButtons(p,p.place)+(p.page==null?'':' · '+ui(r.locator_kind==='scan'?'image {page}':'p. {page}',{page:p.page}))+
    (p.ji?' '+h(p.ji):'')+'</small>').join('');
  const notes=affiliation(r)+(combined?'':supplement+grouping)+places+checks;
  const session=h(examDate(r.session_label||r.session||'',r.session_year)+
    (r.exam_district||'')+(r.exam_type||''));
  const ref=r.kenian;
  const directory=ref?'<small lang="zh-Hant">科年目錄 · 第一冊頁'+h(ref.page)+' 人名第'+h(ref.column)+'欄'+
    (ref.year&&ref.year!==r.session_year?'（目錄列'+h(ref.year)+'）':'')+'</small>':'';
  const heading=multi&&r.exam_type?h([r.session_year,(r.exam_district||'')+r.exam_type].filter(Boolean).join(' ')):ui('Exam and rank details');
  const summary=timeline?(multi?'':timeline)+rankDetails(r,heading,session+directory):
    (session||ui(r.book_id==='jz'?'Not yet transcribed':'Not recorded'))+rankDetails(r,ui('Exam and rank details'),directory);
  const citations=r.sources.map(s=>'<div class="source-citation"'+(s.id===r.id?'':' id="'+h(s.id)+'"')+'>'+
    h(bookLabel(s))+(s.volume==null?'':'<br>'+cite(s))+(s.name===r.name?'':'<small>'+h(s.name)+'</small>')+'</div>').join('');
  const raw=multi||r.sources.length>1?'<details class="original"><summary>'+ui('Show all readings')+'</summary>'+
    r.sources.map(s=>'<p>'+(r.sources.length>1?h(bookLabel(s))+cite(s)+' · ':'')+
      h([s.name,...witnessNames(s),s.rank_text,s.birth_text||s.age_text,s.banner||registration(s,true)||s.short_place,...(s.schools||[]).map(x=>x.wording)].filter(Boolean).join('、'))+
      (s.pending_review?'<small>'+ui('Reading under review')+'</small>':'')+'</p>').join('')+'</details>':'';
  const preview=r.sources.find(s=>openingPage(s))||r;
  return {row:r,notes,summary,heading,session,directory,
    source:citations+raw+(combined?supplement+grouping:'')+reviewButton(preview)};
}

function showCoverage(rows,groups) {
  const panel=el('coverage');
  const opened=new Set([...panel.querySelectorAll('details[open]')].map(d=>d.dataset.book));
  const coverage=new Map(volumeCoverage(rows).map(item=>[item.id,item]));
  function showBook({id,label}){
    const {total,reviewed,selected,people,complete,titleOnly}=coverage.get(id);
    const url='?book='+encodeURIComponent(id);
    const name='<span lang="zh-Hant">'+h(label)+'</span>';
    if(titleOnly)return '<a href="'+url+'">'+name+' '+ui('People · {people}',{people})+'</a>';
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
  }
  panel.innerHTML=groups.map(({id,books,people})=>{
    const items=books.map(showBook).join('');
    if(!id)return items;
    return '<details class="register-group" data-book="'+id+'"'+(opened.has(id)?' open':'')+'><summary>'+
      ui(registerLabels[id])+' · '+ui('{count} books',{count:books.length})+' · '+ui('People · {people}',{people:people.size})+
      '</summary><section><a href="?book='+id+'">'+ui('View group')+'</a>'+items+'</section></details>';
  }).join('');
}

async function open() {
  let loaded=false;
  const search=bindSearchInputs(searchInputs,()=>{
    if(loaded&&commitSearch()){
      render();
      scrollToFilters();
    }
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    search.flush();
    el('toggle-filters').setAttribute('aria-expanded','false');
  });
  let {rows}=await loadLuli();
  branches=zhouBranches(rows);
  let people=byPerson(rows),clans=clanLookup(rows);
  let countBiographies=biographyCounter(rows);
  let allDegrees=degreeHistogram(rows,people);
  function books() {
    calendar=degreeCalendar(rows);
    const groups=sourceGroups(rows);
    showCoverage(rows,groups);
    yearNames.clear();
    for(const r of rows)if(r.session_label&&r.session_year)
      yearNames.set(r.session_year,r.session_label.replace(/恩?科$/,''));
    book.replaceChildren(book.options[0]);
    sourceLabels.clear();
    sourceLabels.set('嘉慶七年壬戌科齒錄','1802 《嘉慶七年壬戌科齒錄》');
    for (const {id,books} of groups) {
      const target=id?document.createElement('optgroup'):book;
      if(id){
        target.label=t(registerLabels[id]);
        target.append(new Option(t(registerLabels[id])+' · '+t('View group'),id));
        book.append(target);
      }
      for(const item of books){
        sourceLabels.set(item.title,item.label);
        target.append(new Option(item.label,item.id));
      }
    }
  }
  books();
  function volumes() {
    volume.length=1;
    for (const v of [...new Set(inSource(rows,book.value).map(r=>r.volume).filter(Number.isInteger))].sort((a,b)=>a-b)) {
      const option=new Option('',String(v));
      bindText(option,'Vol. {volume}',{volume:v});
      volume.add(option);
    }
  }
  book.value=params.get('book')||'';
  volumes();
  volume.value=params.get(volume.id)||'';
  const scope=el('scope');
  scope.value=params.get('scope')||'';
  const controls=[el('surname')];
  const state=Object.fromEntries(controls.map(input=>[input.id,params.get(input.id)||'']));
  state.surname=clans.canonical(state.surname);
  state.geo=[...new Set(params.getAll('geo').filter(Boolean).map(canonicalGeoKey))];
  state.garrison=[...new Set(params.getAll('garrison').filter(Boolean))];
  const schools=el('schools'),findSchool=el('school-find');
  for(const key of Object.keys(schoolFields))state[key]=[...new Set(params.getAll(key).filter(Boolean))];
  schools.open=!!(state.school.length||state.schoolRegister.length);
  function narrowSchools(){
    for(const box of schools.querySelectorAll('input[type=checkbox]')){
      box.parentElement.hidden=!box.checked&&!schoolMatches(box.value,findSchool.value);
    }
  }
  function drawSchools(key,items,total){
    const list=el(key+'-options'),focus=document.activeElement;
    el(key+'-total').textContent=total;
    const offset=list.scrollTop;
    list.replaceChildren(...items.map(([name,n])=>{
      const label=document.createElement('label'),box=document.createElement('input'),count=document.createElement('small');
      box.type='checkbox';
      box.name=key;
      box.value=name;
      box.checked=state[key].includes(name);
      count.textContent=n;
      label.append(box,name,count);
      return label;
    }));
    list.scrollTop=offset;
    if(focus?.name===key)Array.from(list.querySelectorAll('input')).find(b=>b.value===focus.value)?.focus({preventScroll:true});
    for(const name of state[key]){
      const button=document.createElement('button');
      button.type='button';
      button.innerHTML=ui(schoolFields[key])+' · '+h(name)+' ×';
      button.onclick=event=>{
        state[key]=state[key].filter(item=>item!==name);
        update(event);
      };
      el('chosen').append(button);
    }
  }
  const stations=el('garrisons'),stationOptions=el('station-options');
  stations.open=!!state.garrison.length;
  function drawStations(items,total) {
    stations.hidden=!items.length;
    stations.querySelector('summary small').textContent=total;
    const focus=document.activeElement;
    stationOptions.replaceChildren(...items.map(([place,n])=>{
      const label=document.createElement('label'),box=document.createElement('input'),count=document.createElement('small');
      box.type='checkbox';
      box.name='garrison';
      box.value=place;
      box.checked=state.garrison.includes(place);
      count.textContent=n;
      label.append(box,place,count);
      return label;
    }));
    if(focus?.name==='garrison')Array.from(stationOptions.querySelectorAll('input')).find(b=>b.value===focus.value)?.focus({preventScroll:true});
    for(const place of state.garrison){
      const button=document.createElement('button');
      button.type='button';
      button.innerHTML=ui('Garrison · {place}',{place});
      button.onclick=event=>{
        state.garrison=state.garrison.filter(item=>item!==place);
        update(event);
      };
      el('chosen').append(button);
    }
  }
  const legacy=['sheng','fu','district'].filter(k=>params.get(k));
  if(!state.geo.length && legacy.length) {
    const matches=filterRows(rows,Object.fromEntries(legacy.map(k=>[k,params.get(k)]))).hits;
    const last=canonicalGeoKey(params.get(legacy.at(-1))).replace(/^直隸(?=.+州$)/,'');
    state.geo=[...new Set(matches.map(p=>{
      const path=geoPath(p),index=path.indexOf(last);
      return path.slice(0,index<0?path.length:index+1).join('/');
    }))];
    if(!state.geo.length) state.geo=[canonicalGeoKey(legacy.map(k=>params.get(k)).join('/'))];
  }
  const expanded=new Set(['旗籍']);
  for(const key of state.geo) {
    const path=key.split('/');
    for(let i=1;i<path.length;i++) expanded.add(path.slice(0,i).join('/'));
  }
  state.place=(params.get('place')||'').replace(/^直隸順天府?/,'順天府');
  const summary=el('address-counts'), clearPlace=el('remove-place');
  let addresses=[];
  function drawAddresses(){
    const table=summary.querySelector('tbody');
    if(!summary.open){table.replaceChildren();return;}
    table.innerHTML=addresses.map(({name,people,categories},i)=>
      '<tr><td><button type="button" data-place="'+i+'">'+h(name)+'</button></td><td>'+people+'</td><td>'+
      categories.map(([ji,n])=>h(ji)+' '+n).join('、')+'</td></tr>').join('');
  }
  summary.addEventListener('toggle',drawAddresses);
  summary.onclick=event=>{
    const index=event.target.dataset.place;
    if(index===undefined) return;
    state.place=addresses[index].name;
    summary.open=false;
    update(event);
    clearPlace.focus();
  };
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
  let groups=[],page=0,query='';
  function showPage(index){
    const pages=Math.ceil(groups.length/pageSize);
    page=Math.max(0,Math.min(index,pages-1));
    el('results').innerHTML=groups.slice(page*pageSize,(page+1)*pageSize)
      .map(([id,group])=>article(id,group,people.get(id),query)).join('');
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
  let degreeYear=/^1[6-9][0-9]{2}$/.test(params.get('degreeYear'))?Number(params.get('degreeYear')):0;
  const queryDegrees=params.getAll('degree');
  const requested=degreeKinds.filter(d=>queryDegrees.includes(d)||(d==='拔貢'&&queryDegrees.includes('拔優待分'))||(d==='進士'&&queryDegrees.includes('會試'))||
    (queryDegrees.includes('貢生')&&gongshengKinds.includes(d)));
  let selectedDegrees=requested.length?requested:params.get('degree')==='none'?[]:degreeKinds;
  expandGongsheng(requested.some(d=>gongshengKinds.includes(d)));
  el('degree-year').onchange=event=>{degreeYear=Number(event.target.value);update(event);};
  el('degree-key').onchange=event=>{
    if(event.target===gongshengAll){
      for(const box of degreeBoxes)if(gongshengKinds.includes(box.value))box.checked=gongshengAll.checked;
    }
    selectedDegrees=degreeBoxes.filter(box=>box.checked).map(box=>box.value);
    update(event);
  };
  el('all-degrees').onclick=event=>{
    selectedDegrees=allSelected(selectedDegrees)?[]:degreeKinds;
    update(event);
  };
  el('degree-plot').onclick=event=>{
    const btn=event.target.closest('button');
    if(!btn)return;
    const y=Number(btn.dataset.year);
    degreeYear=degreeYear===y?0:y;
    update(event);
    el('degree-plot').querySelector('[data-year="'+y+'"]')?.focus({preventScroll:true});
  };
  function render() {
    el('hanlin-choice').hidden=!allDegrees.totals.翰林;
    const matched=inSource(rows,book.value,volume.value);
    // Resizes and background index refreshes must use the last submitted
    // values, even when an IME is displaying an unfinished query.
    const applied=new URLSearchParams(location.search);
    query=applied.get('q')||'';
    const facets={...state,zhouBranches:branches,bornFrom:applied.get('bornFrom'),bornTo:applied.get('bornTo'),year:picker.selected(),ji:selectedTypes(),scope:scope.value};
    let result=filterRows(matched,facets,query,people);
    const chart=degreeHistogram(result.hits,people);
    drawDegrees(chart,result.hits,degreeYear,selectedDegrees);
    // All includes undated biographies. Clearing the boxes keeps the other
    // filters available while the reader chooses a new combination.
    const wholePeople=!!degreeYear||!allSelected(selectedDegrees);
    if(!selectedDegrees.length) result.hits=[];
    else if(wholePeople) {
      const ids=degreePeople(allDegrees,degreeYear,selectedDegrees);
      result=filterRows(matched.filter(r=>ids.has(r.person_id)),facets,query,people);
    }
    const {hits,options,tree,years,reigns}=result;
    for (const input of controls) {
      input.length=1;
      for(const [name,n] of options[input.id]) input.add(new Option((input.id==='surname'?clans.label(name):name)+' · '+n,name));
      input.value=state[input.id];
      input.disabled=input.length===1;
    }
    drawTree(el('geo'),tree.filter(n=>n.key!=='旗籍'),state.geo,expanded);
    const flags=tree.filter(n=>n.key==='旗籍');
    el('banner-filter').parentElement.hidden=!flags.length;
    drawTree(el('banner-filter'),flags,state.geo,expanded);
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
    drawStations(options.garrison,result.stationed);
    drawSchools('school',options.school,result.studied);
    drawSchools('schoolRegister',options.schoolRegister,result.registered);
    narrowSchools();
    if(degreeYear){
      const clear=document.createElement('button');
      clear.type='button';
      clear.innerHTML=ui('Degree year · {year}',{year:degreeYear});
      clear.onclick=event=>{degreeYear=0;update(event);};
      el('chosen').append(clear);
    }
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
    addresses=result.addresses;
    summary.querySelector('summary').innerHTML=ui('Address counts · {count} places',{count:addresses.length});
    drawAddresses();
    groups=degreeGroups(hits,people,wholePeople,query);
    el('count').innerHTML=groups.length ? ui('People · {people}',{people:groups.length}) : ui('No matching biographies.');
    el('biography-count').innerHTML=groups.length ? ' · '+ui('Biographies · {count}',{count:countBiographies(wholePeople?groups.flatMap(([,list])=>list):hits)}) : '';
    const target=location.hash.slice(1);
    const idx=target?groups.findIndex(([,group])=>group.some(r=>r.id===target)):-1;
    showPage(idx<0?0:Math.floor(idx/pageSize));
  }
  function update(event) {
    search.cancel();
    const atResults=toolbar.contains(event?.target||null)&&el('results').getBoundingClientRect().top<toolbar.offsetHeight;
    if(!event || event.target===book) volumes();
    const key=event?.target.dataset.geo;
    if(!event || event.target===scope || key || event.currentTarget===clearPlace) state.place='';
    if(!event || event.target===scope) {
      state.geo=[];
      expanded.clear();
      expanded.add('旗籍');
    }
    if(!event){
      state.garrison=[];
      stations.open=false;
      state.school=[];
      state.schoolRegister=[];
      findSchool.value='';
      schools.open=false;
    }else if(Object.hasOwn(schoolFields,event.target.name)){
      const key=event.target.name;
      state[key]=Array.from(el(key+'-options').querySelectorAll('input:checked'),box=>box.value);
    }else if(event.target.name==='garrison'){
      state.garrison=Array.from(stationOptions.querySelectorAll('input:checked'),box=>box.value);
    }
    if(key) state.geo=selectPath(state.geo,key,event.target.checked);
    for(const input of controls) state[input.id]=input.value;
    const url=new URL(location.href);
    url.hash='';
    if(state.place) url.searchParams.set('place',state.place);
    else url.searchParams.delete('place');
    for(const k of ['geo','sheng','fu','district','ji','garrison']) url.searchParams.delete(k);
    for(const name of state.garrison)url.searchParams.append('garrison',name);
    for(const key of Object.keys(schoolFields)){
      url.searchParams.delete(key);
      for(const name of state[key])url.searchParams.append(key,name);
    }
    url.searchParams.delete('year');
    if(degreeYear)url.searchParams.set('degreeYear',degreeYear);
    else url.searchParams.delete('degreeYear');
    url.searchParams.delete('degree');
    if(!selectedDegrees.length)url.searchParams.set('degree','none');
    else if(!allSelected(selectedDegrees)){
      const groups=gongshengKinds.every(k=>selectedDegrees.includes(k))?groupedKinds(selectedDegrees):selectedDegrees;
      for(const kind of groups)url.searchParams.append('degree',kind);
    }
    for(const key of picker.selected()) url.searchParams.append('year',key);
    for(const key of state.geo) url.searchParams.append('geo',key);
    for(const name of selectedTypes()) url.searchParams.append('ji',name);
    for (const input of [...controls,book,volume,scope]) {
      if(input.value) url.searchParams.set(input.id,input.value);
      else url.searchParams.delete(input.id);
    }
    if(!event||!search.pending)writeSearch(url);
    if(url.href!==location.href)history.replaceState(null,'',url);
    render();
    if(atResults)el('results').scrollIntoView({block:'start'});
  }
  clearPlace.addEventListener('click',update);
  function centerSelection(tree) {
    const selected=tree.querySelector('input:checked');
    if(selected?.offsetWidth)tree.scrollTop+=selected.getBoundingClientRect().top-tree.getBoundingClientRect().top-tree.clientHeight/2;
  }
  el('results').addEventListener('click',event=>{
    const pick=event.target.closest('button.geo-pick');
    if(!pick) return;
    const key=pick.dataset.path, levels=key.split('/');
    state.place='';
    state.geo=[key];
    if(scope.value!=='all') scope.value=pick.dataset.scope;
    for(let i=1;i<=levels.length;i++) expanded.add(levels.slice(0,i).join('/'));
    update(event);
    const tree=el(levels[0]==='旗籍'?'banner-filter':'geo');
    centerSelection(tree);
    const active=el('chosen').querySelector('button');
    active?.focus({preventScroll:true});
    el('count').scrollIntoView({block:'nearest'});
  });
  const toggle=el('toggle-filters');
  toggle.addEventListener('click',()=>{
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
    centerSelection(el('banner-filter'));
  });
  function scrollToFilters(){
    if(toggle.offsetWidth===0 && el('biographies').getBoundingClientRect().top<0) el('biographies').scrollIntoView();
  }
  function writeSearch(url){
    for(const input of searchInputs){
      if(input.value)url.searchParams.set(input.id,input.value);
      else url.searchParams.delete(input.id);
    }
  }
  function commitSearch(){
    const url=new URL(location.href);
    if(searchInputs.every(input=>input.value===(url.searchParams.get(input.id)||'')))return false;
    url.hash='';
    writeSearch(url);
    history.replaceState(null,'',url);
    return true;
  }
  form.addEventListener('input',event=>{
    if(event.target===findSchool){narrowSchools();return;}
    if(searchInputs.includes(event.target))return;
    update(event);
    scrollToFilters();
  });
  form.addEventListener('reset',event=>{
    event.preventDefault();
    for(const input of [q,...controls,book,volume,scope,...bounds]) input.value='';
    for(const {box} of checks.values()) box.checked=false;
    picker.clear();
    degreeYear=0;
    selectedDegrees=degreeKinds;
    update();
    el('geo').scrollTop=el('banner-filter').scrollTop=0;
    scrollToFilters();
  });
  // Preserve text entered while the index was downloading.
  loaded=true;
  if(!search.pending)commitSearch();
  render();
  centerSelection(el('banner-filter'));
  narrowChart.addEventListener('change',render);
  phoneChart.addEventListener('change',render);
  watchLuli(snapshot=>{
    const source=book.value,number=volume.value,years=picker.selected();
    const open=yearsPanel.open;
    const expandedReigns=new Set(Array.from(yearsPanel.querySelectorAll('details[open] summary'),n=>n.firstChild.textContent));
    rows=snapshot.rows;
    branches=zhouBranches(rows);
    people=byPerson(rows);
    countBiographies=biographyCounter(rows);
    allDegrees=degreeHistogram(rows,people);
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
    if (entry?.closest('#results .witness')) {
      entry.closest('article').classList.add('current');
      entry.closest('article').scrollIntoView();
    }
  }
  window.addEventListener('hashchange',focusEntry);
  focusEntry();
  if(location.hash==='#banners') el('banners').scrollIntoView();
}
// Also start when a cached page loads this file directly as a module script.
export const ready=open();
