import assert from 'node:assert/strict';
import {test} from 'node:test';
import {collectionTree, degreeMatch, initialFilters, projectCollection, loadCollection, collectionPanel} from '../assets/jiapu-data.js';
import {buildReignBands,calculateLayout,getTreeDisplayParts} from '../assets/jiapu/layout/family-logic.js';
import {parseCollection,registerViews} from '../assets/jiapu/collection.js';

test('reign bands keep every Ming and Qing reign, including half a year for 泰昌',()=>{
  const layout={timelineStartYear:1320,timelineYearWidth:6,maxR:4000};
  const bands=buildReignBands(layout,12);
  const mingQing=bands.slice(-30,-3);
  assert.equal(mingQing.map(b=>b.label).join(' '),'洪武 建文 永樂 洪熙 宣德 正統 景泰 天順 成化 弘治 正德 嘉靖 隆慶 萬曆 泰昌 天啟 崇禎 順治 康熙 雍正 乾隆 嘉慶 道光 咸豐 同治 光緒 宣統');
  assert.equal(mingQing[0].x,52+(1368-1320)*6);
  assert.equal(mingQing[3].w,6);
  assert.equal(mingQing[14].x,52+(1620.5-1320)*6);
  assert.equal(mingQing[14].w,3);
  assert.equal(mingQing[26].w,18);
  for (const [i,b] of mingQing.entries()) if(i) {
    assert.equal(b.x,mingQing[i-1].x+mingQing[i-1].w);
    assert(b.center-mingQing[i-1].center>=24);
  }
  assert(bands.slice(0,-30).every(b=>b.w>=24));
  assert.deepEqual(buildReignBands({...layout,timelineStartYear:2000}),[]);
  assert.equal(getTreeDisplayParts({events:[{year:1620,name:'舉人'}]}).addendum,'泰1舉人');
});

test('modern bands span ticks and 1949 stays centered on its year',()=>{
  for (const step of [6,10]) {
    const layout={timelineStartYear:1925,timelineYearWidth:step,maxR:1000};
    const bands=buildReignBands(layout,12);
    const tick=year=>52+(year-1925)*step+step/2;
    assert.deepEqual(bands.map(b=>[b.label,b.x,b.w]),[
      ['抗戰',tick(1937),8*step],['1949',tick(1949),0],['文革',tick(1966),10*step]
    ]);
    assert.equal(bands[1].center,tick(1949));
    assert.deepEqual(buildReignBands({...layout,maxR:tick(1949)},12).map(b=>b.label),['抗戰']);
  }
});

// Synthetic independent lines, a birth and succession pair, and a disputed link.
const sources = [{id:'ref',title:'測試',url:'javascript:alert(1)'}];
const people = Array.from({length:9},(_,i) => ({
  id:'p'+i, name:'某'+i, gender:i === 2 ? 'female' : 'male', group:'a', sources:['ref']
}));
const rel = (a,b,type='parent',status='accepted') => ({from:'p'+a,to:'p'+b,type,status,sources:['ref']});
const edges = [rel(0,1),rel(1,2,'spouse'),rel(2,3),rel(1,3),rel(4,3,'adoptiveParent'),
  rel(0,5),rel(6,7),rel(0,6,'parent','reported')];
const exams = [{person:'p3',type:'進士',year:1660,status:'accepted',sources:['ref']},
  {person:'p5',type:'進士',year:1680,status:'alternative',sources:['ref']}];
const manifest = {id:'test',title:'測試',schemaVersion:1,version:'1',groups:{a:'甲'},
  defaultView:{degrees:['進士'],people:[{label:'合選',ids:['p7','p8']}]},
  counts:{people:9,events:2,relationships:edges.length,sources:1}};
const collection = () => ({...collectionTree(people,edges,exams,sources),manifest,sha:'a'.repeat(40)});

test('origins are resolved before pruning and kept separate from the source',()=>{
  const rows=people.map(p=>({...p}));
  rows[0].hometown='浙江海寧';
  rows[2].hometown='江蘇松江府青浦縣';
  rows[4].hometown='浙江海鹽';
  const c={...collectionTree(rows,edges,exams,sources),manifest,sha:'a'.repeat(40)};
  const tree=projectCollection(c,initialFilters(c));
  assert.equal(tree.people.p3.hometown,'浙江海寧');
  assert.equal(tree.people.p3.inferredHometown,true);
  assert.equal(tree.people.p2.hometown,'江蘇松江府青浦縣');
  assert.equal(tree.people.p2.hometownDisplay,'青浦');
  assert(!c.people.p3.hometown && !rows[3].hometown && !tree.people.p6.hometown);
  assert.match(collectionPanel(c,'p3',String),/〔浙江海寧〕.*某0<\/a>推定/);
  assert.doesNotMatch(collectionPanel(c,'p2',String),/推定/);
  rows[1].hometown='順天府宛平縣';
  const revised={...collectionTree(rows,edges,exams,sources),manifest};
  assert.equal(projectCollection(revised,initialFilters(revised)).people.p3.hometown,'順天府宛平縣');
  rows[0].hometown=' ';
  assert.throws(()=>collectionTree(rows,edges,exams,sources));
});

test('a son-in-law can use his own child’s recorded origin, never his wife’s',()=>{
  const rows=people.map(p=>({...p}));
  rows[0].hometown='浙江海寧';
  rows[3].hometown='江蘇松江府青浦縣';
  const family=[rel(0,2),rel(2,1,'spouse'),rel(1,3),rel(2,3)];
  const project=()=>projectCollection({...collectionTree(rows,family,[],sources),manifest},
    {people:new Set(['p1']),degrees:new Set()});
  assert.equal(project().people.p1.hometown,'江蘇松江府青浦縣');
  assert.equal(project().people.p1.inferredHometown,true);
  assert(!project().people.p3);
  rows[5].hometown='江蘇松江府青浦';
  family.push(rel(1,5));
  assert.equal(project().people.p1.hometownDisplay,'青浦');
  rows[5].hometown='山東海豐';
  assert(!project().people.p1.hometown);
});

test('documented moves are cited in the addendum without creating exam marks or changing registration',()=>{
  const rows=people.map(p=>({...p}));
  rows[0].hometown='浙江海寧';
  rows[3].alias='憺餘';
  const move={person:'p3',type:'隨父寓津',status:'accepted',sources:['ref']};
  const c={...collectionTree(rows,edges,[...exams,move,{...move,type:'遷居宛平',status:'reported'}],sources),manifest,sha:'a'.repeat(40)};
  const tree=projectCollection(c,initialFilters(c));
  assert.equal(tree.people.p3.hometown,'浙江海寧');
  assert.equal(tree.people.p3.addendum,'憺餘 隨父寓津');
  assert.equal(tree.people.p3.events.length,1);
  assert.deepEqual(c.profiles.get('p3').exams,[exams[0]]);
  assert.match(collectionPanel(c,'p3',String),/aria-label="居遷".*隨父寓津.*<sup.*aria-label="科舉"/);
});

test('source dates survive projection independently from years and are escaped in the read-only profile',()=>{
  const rows=structuredClone(people);
  Object.assign(rows[3],{birth:1650,death:1707,bDate:'順治庚寅四月初二日午時',dDate:'康熙丁亥十二月廿一日<test>'});
  rows[0].dDate='成化年間';
  rows[1].birth=1620;
  const c={...collectionTree(rows,edges,exams,sources),manifest,sha:'a'.repeat(40)};
  const tree=projectCollection(c,initialFilters(c));
  assert.equal(tree.people.p3.bYear,'1650');
  assert.equal(tree.people.p3.dDate,rows[3].dDate);
  const html=collectionPanel(c,'p3',s=>String(s).replaceAll('<','&lt;'),'三世');
  assert.match(html,/三世.*某3.*1650～1707.*58 虛歲.*生於順治庚寅四月初二日午時.*卒於康熙丁亥十二月廿一日&lt;test>/);
  assert.match(html,/祖父.*某0.*本生父.*某1.*嗣父.*某4.*母.*某2/);
  assert.doesNotMatch(html,/<test>/);
  assert.match(collectionPanel(c,'p0',String),/卒於成化年間/);
  assert.doesNotMatch(collectionPanel(c,'p1',String),/生於|卒於|虛歲/);
  for (const bad of ['  ',123,{}]) {
    rows[3].bDate=bad;
    assert.throws(()=>collectionTree(rows,edges,exams,sources));
  }
});

test('registers separate independent counts, keep attached households and preserve the joint view', () => {
  const rows = people.map((p,i)=>({...p,group:['a','a','inlaw','a','b','a','b','b','c'][i]}));
  rows[0].generation = rows[4].generation = 1;
  const c = {...collectionTree(rows,edges,[{...exams[0],type:'解元'}],sources),manifest};
  const views = registerViews(c.people);
  assert.deepEqual([...views.keys()],['a','b','c']);
  assert(views.get('a').has('p2'));
  const f = initialFilters(c);
  f.degrees = new Set(['舉人']);
  assert(degreeMatch(c.profiles.get('p3'),'舉人',f.scope));
  const a = projectCollection(c,f,undefined,new Set(),views.get('a'));
  assert.deepEqual(Object.keys(a.people),['p0','p1','p2','p3']);
  assert.deepEqual(a.people.p3.adoptiveFatherIds,[]);
  assert.equal(a.people.p3.events[0].name,'舉人');
  assert.equal(c.profiles.get('p3').exams[0].type,'解元');
  const b = projectCollection(c,{full:true},undefined,new Set(),views.get('b'));
  assert.deepEqual(Object.keys(b.people),['p4','p6','p7']);
  assert.deepEqual(b.people.p4.children,[]);
  assert.equal(Object.keys(projectCollection(c,{full:true}).people).length,9);
  assert.deepEqual(c.people.p3.adoptiveFatherIds,['p4']);
});

test('a local snapshot projects without fetching, drawing or changing its evidence', () => {
  const input = {manifest,people,relationships:edges,events:exams,sources};
  const before = JSON.stringify(input);
  const parsed = parseCollection(input);
  const first = projectCollection(parsed,initialFilters(parsed));
  first.people.p3.events[0].year = '1500';
  first.people.p1.children.length = 0;
  const second = projectCollection(parsed,initialFilters(parsed));
  assert.equal(second.people.p3.events[0].year,'1660');
  assert.deepEqual(second.people.p1.children,['p3']);
  assert.equal(JSON.stringify(input),before);
  assert.throws(()=>parseCollection({...input,people:[]}),/people/);
  assert.throws(()=>parseCollection({...input,relationships:[...edges.slice(1),rel(1,9)]}));
  assert.throws(()=>parseCollection({...input,sources:[{id:'wrong',title:'例'}]}));
});

test('filtered trees follow only accepted ancestry, including mothers and adoption', () => {
  const c = collection(), filters = initialFilters(c);
  const db = projectCollection(c, filters);
  assert.deepEqual(Object.keys(db.people),['p0','p1','p2','p3','p4','p6','p7','p8']);
  assert.deepEqual(db.people.p0.children,['p1']);
  assert.deepEqual(db.people.p3.adoptiveFatherIds,['p4']);
  assert.equal(db.people.p3.motherId,'p2');
  assert.equal(db.people.p3.bioFatherId,'p1');
  assert.equal(db.people.p6.bioFatherId,undefined);
  assert.deepEqual(db.additionalRootIds,['p4','p6','p8']);
  for (const showTimeline of [false,true]) {
    const layout = calculateLayout(db,{rootId:db.activeRootId, additionalRootIds:db.additionalRootIds,
      showMaternal:true,showSpouses:true,showTimeline});
    assert.deepEqual(new Set(layout.nodes.map(n => n.id)),new Set(Object.keys(db.people)));
    assert(layout.nodes.filter(n => n.id === 'p3').every(n => n.addendum === '順17進士'));
    assert.equal(layout.nodes.find(n => n.id === 'p7').addendum,'');
  }
  assert(!c.people.p3._estBYear);
  filters.people.clear();
  assert.equal(Object.keys(projectCollection(c,filters).people).length,5);
  filters.degrees.clear();
  assert.equal(projectCollection(c,filters).activeRootId,undefined);
  assert.deepEqual(Object.keys(projectCollection(c,filters,'p5').people),['p0','p5']);
  filters.full = true;
  assert.equal(Object.keys(projectCollection(c,filters).people).length,9);
  assert.equal(c.people.p5.events.length,0);
  assert.doesNotMatch(collectionPanel(c,'p6',String),/javascript:/);
  assert.match(collectionPanel(c,'p6',String),/待核/);
});

test('degree scope connects a husband through his wife and stops at married-in parents', () => {
  const rows = people.map((p,i) => ({...p,group:i < 3 ? 'a' : 'b',
    gender:[2,5].includes(i) ? 'female' : 'male'}));
  rows[0].generation = 1;
  const links = [rel(0,1),rel(0,2),rel(3,2,'spouse'),rel(2,4),rel(3,4),
    rel(1,5,'spouse'),rel(6,5),rel(1,7),rel(5,7),rel(8,3)];
  const records = [3,4,6,7,8].map(i=>({...exams[0],person:'p'+i}));
  const c = {...collectionTree(rows,links,records,sources),
    manifest:{...manifest,groups:{a:'甲',b:'乙'},defaultView:{degrees:['進士'],people:[]}}};
  const f = initialFilters(c);
  assert.deepEqual([...c.profiles.values()].filter(p=>degreeMatch(p,'進士',f.scope)).map(p=>p.id),['p3','p4','p7']);
  const db = projectCollection(c,f);
  assert.deepEqual(Object.keys(db.people),['p0','p1','p2','p3','p4','p5','p7']);
  assert.equal(db.people.p5.bioFatherId,undefined);
  assert.equal(db.people.p3.bioFatherId,undefined);
  assert.equal(db.people.p4.motherId,'p2');
  assert.equal(projectCollection(c,f,'p5').people.p5.bioFatherId,undefined);
  assert.equal(c.people.p5.bioFatherId,'p6');
  for (const full of [false,true]) for (const pinned of ['p3','p5','p6','p8']) {
    const projection = projectCollection(c,{...f,full},pinned);
    assert.deepEqual(projection.additionalRootIds,[]);
    assert(!projection.people.p6 && !projection.people.p8);
    for (const showTimeline of [false,true]) for (const showMaternal of [false,true]) {
      const view = calculateLayout(projection,{...projection,rootId:projection.activeRootId,
        showSpouses:true,showTimeline,showMaternal});
      const husbands = view.nodes.filter(n=>n.id==='p3');
      assert.equal(husbands.length,1);
      assert(husbands[0].isSpouse && husbands[0].renderKey.startsWith('p2>spouse>'));
      assert.equal(view.nodes.filter(n=>n.id==='p4').length,Number(showMaternal));
      assert(!view.nodes.some(n=>n.relationshipCaptionName==='某8' || n.relationshipCaptionName==='某6'));
    }
  }
  assert.match(collectionPanel({...c,sha:'a'.repeat(40)},'p3',String),/某8/);
  f.degrees.clear();
  f.people.add('p3');
  const pair = projectCollection(c,f);
  assert.deepEqual(Object.keys(pair.people),['p0','p2','p3']);
  for (const showTimeline of [true,false]) {
    const chart = calculateLayout(pair,{rootId:pair.activeRootId,showSpouses:true,showTimeline});
    assert.deepEqual(new Set(chart.nodes.map(n=>n.id)),new Set(['p0','p2','p3']));
  }
});

test('register starts position independent branches without persisting generated titles', () => {
  const rows = people.map(p => ({...p}));
  Object.assign(rows[0], {generation:1,title:'始祖'});
  Object.assign(rows[6], {generation:19});
  rows[3].alias = '子雲';
  const c = collectionTree(rows,edges,exams,sources);
  const db = projectCollection(c,{full:true});
  const base = {rootId:db.activeRootId,additionalRootIds:db.additionalRootIds,showSpouses:true,showMaternal:true};
  for (const showTimeline of [false,true]) {
    const config = {...base,showTimeline,showGenerations:true};
    const layout = calculateLayout(db,config);
    const node = id => layout.nodes.find(n => n.id === id);
    assert.equal(node('p0').title,'始祖');
    assert(!node('p0').isGeneration);
    assert.equal(node('p3').addendum,'子雲 順17進士');
    assert.equal(node('p6').title,'十九世');
    assert.equal(node('p7').title,'二十世');
    assert(node('p7').isGeneration);
    assert(!node('p8').title);
    assert(!db.people.p7.title);
    assert(!db.people.p6.bioFatherId);
    if (!showTimeline) assert.equal(node('p6').x,18 * node('p1').x);
    const off = calculateLayout(db,{...config,showGenerations:false});
    assert(!off.nodes.some(n=>n.isGeneration));
    assert.equal(off.nodes.find(n=>n.id==='p0').title,'始祖');
  }
});

test('named ancestors across missing generations remain distinct from parents and register ordinals', () => {
  const rows = people.map(p => ({...p}));
  rows[0].generation = 1;
  const claim = {...rel(1,6,'ancestor','reported'),generationGap:5,sourceTerm:'五世孫'};
  const build = e => ({...collectionTree(rows,[...edges,e],exams,sources),manifest,sha:'a'.repeat(40)});
  for (const status of ['reported','accepted']) {
    const c = build({...claim,status});
    const db = projectCollection(c,{full:false,people:new Set(['p7']),degrees:new Set()});
    assert.deepEqual(Object.keys(db.people),['p0','p1','p6','p7']);
    assert(!db.people.p6.bioFatherId);
    const chart = calculateLayout(db,{rootId:db.activeRootId,additionalRootIds:db.additionalRootIds,generationPeople:c.people,showGenerations:true});
    const n = chart.nodes.find(n=>n.id==='p6');
    assert.equal(n.title,'七世');
    assert(n.isGeneration);
    assert.equal(chart.nodes.find(n=>n.id==='p7').title,'八世');
    assert(!c.people.p6.generation && !db.people.p6.generation);
    const gaps = chart.lines.filter(l=>l.isDescentGap);
    const end = gaps.find(l=>l.gapLabel);
    assert.equal(end.x+end.w,n.x);
    assert.equal(end.y,n.y+n.h/2);
    assert(gaps.every(l=>l.isDashed && l.ancestorId==='p1' && l.descendantId==='p6'));
    assert.deepEqual(gaps.filter(l=>l.gapLabel).map(l=>l.gapLabel),['五世孫']);
    assert(!n.addendum);
    assert.match(collectionPanel(c,'p6',String),/某1<\/a>之五世孫.*相隔 5 代.*原文「五世孫」/);
    assert.match(collectionPanel(c,'p1',String),/五世孫 .*某6/);
    assert(!c.people.p6.title);
  }
  assert.throws(()=>build({...claim,generationGap:1}));
  assert.throws(()=>build({...claim,from:'p3',to:'p0',status:'accepted'}));
});

test('reported generation is a same-register fallback and conflicting reports remain unresolved', () => {
  const title = (claims,extra={}) => {
    const c = collection();
    c.people.p0.generation = 1;
    const db = projectCollection(c,{full:true});
    Object.assign(db.people.p6,{ancestorClaims:claims},extra);
    const layout = calculateLayout(db,{rootId:db.activeRootId,additionalRootIds:db.additionalRootIds,showGenerations:true});
    return layout.nodes.find(n=>n.id==='p6').title;
  };
  const report = {ancestorId:'p1',generationGap:3,status:'reported'};
  const other = {...report,generationGap:4};
  assert.equal(title([report]),'五世');
  assert.equal(title([report,other]),'');
  assert.equal(title([report,{...other,status:'accepted'}]),'六世');
  assert.equal(title([report],{generation:9}),'九世');
  assert.equal(title([report],{register:'other'}),'');
  assert.equal(title([{...report,status:'proposed'}]),'');
});

test('Jiāpu dotted adoption lines remain on the shared axis of both solid stems',()=>{
  const person=(id,birth,children=[])=>({id,firstname:id,gender:'male',bYear:String(birth),children,spouses:[],register:'a'});
  for(const [adoptiveYear,birthYear,childYear] of [[1798,1826,1849],[1795,1798,1829],[1826,1798,1849]]) {
    const people={
      root:person('root',1770,['adoptive','birth']),
      adoptive:person('adoptive',adoptiveYear,['child']),
      birth:person('birth',birthYear,['child']),
      child:{...person('child',childYear),bioFatherId:'birth',adoptiveFatherIds:['adoptive']}
    };
    const {lines}=calculateLayout({people},{rootId:'root',showTimeline:true});
    const stems=lines.filter(l=>l.type==='stem'&&['adoptive','birth'].includes(l.parentId));
    assert.equal(stems.length,2);
    const cross=lines.filter(l=>l.isAdoptionCrossLink);
    assert.equal(cross.length,1);
    assert(cross[0].isDashed && cross[0].type==='stem');
    for(const stem of stems)assert.equal(cross[0].x,stem.x);
    const endpoints=stems.flatMap(s=>[s.y,s.y+s.h]);
    assert(endpoints.includes(cross[0].y)&&endpoints.includes(cross[0].y+cross[0].h));
  }
});

test('detached great-grandsons pack like sons without creating parent links', () => {
  // A descendant across missing generations uses the same row allocation
  // as a son, with its own date/column and no inferred parent.
  for (const showTimeline of [false,true]) {
    const makePerson = (id,year,children=[]) => ({
      id,firstname:id,workspaceId:'test',gender:'male',bYear:String(year),children,spouses:[]
    });
    const people = {
      root:makePerson('root',1680,['elder','younger']),
      elder:makePerson('elder',1710,['cousin']),
      cousin:makePerson('cousin',1750,['neighbor']),
      neighbor:makePerson('neighbor',1790),
      younger:makePerson('younger',1715,['son']),
      son:makePerson('son',1740),
      lower:makePerson('lower',1791),
      second:makePerson('second',1793)
    };
    people.root.generation = 1;
    for (const p of [people.lower,people.second]) {
      p.ancestorClaims = [{ancestorId:'younger',generationGap:3,status:'reported'}];
    }
    const options = {rootId:'root',additionalRootIds:['lower','second'],showTimeline,showGenerations:true};
    const layout = calculateLayout({activeRootId:'root',people},options);
    const find = id => layout.nodes.find(n=>n.id===id);
    const upper = find('younger'), son = find('son');
    const step = son.y - upper.y;
    assert(step > 0);
    assert.equal(find('lower').y,son.y + step);
    assert.equal(find('second').y,find('lower').y + step);
    for (const id of ['lower','second']) {
      const node = find(id);
      assert.equal(layout.nodes.filter(n=>n.id===id).length,1);
      assert(Math.abs(node.y-find('neighbor').y) >= node.h * 1.5);
      if (!showTimeline) assert.equal(node.x-upper.x,3*(son.x-upper.x));
      const end = layout.lines.find(l=>l.descendantId===id && l.gapLabel);
      assert.equal(end.gapLabel,'曾孫');
      assert.equal(end.x+end.w,node.x+(showTimeline ? 2 : 0));
      assert.equal(end.y,node.y+node.h/2);
      assert(!layout.lines.some(l=>l.childId===id));
      assert(!people[id].bioFatherId && !people[id].generation && !people[id].title);
      assert.equal(node.title,'五世');
      assert(node.isGeneration);
    }
    assert.deepEqual(people.younger.children,['son']);
  }
});

test('invalid ancestry, broken citations and contradictory parents are rejected', () => {
  for (const bad of [rel(3,0),rel(3,2),rel(4,1),rel(0,99)]) {
    assert.throws(() => collectionTree(people,edges.concat(bad),exams,sources));
  }
  assert.throws(() => collectionTree(people,edges,exams,[]));
});

test('catalogue, manifest, evidence and relationships use one public revision',async t => {
  const sha = 'b'.repeat(40);
  const files = {'catalog.json':{schemaVersion:1,collections:[{id:'test',title:'測試',manifest:'test/manifest.json'}]},
    'test/manifest.json':manifest,'test/people.json':people,'test/relationships.json':edges,
    'test/sources.json':sources,'test/events.json':exams};
  const original = globalThis.fetch;
  t.after(() => {globalThis.fetch = original;});
  const seen = [];
  globalThis.fetch = async url => {
    if (url === 'https://api.github.com/repos/liuyao12/jiapu-data/commits/main') return Response.json({sha});
    const prefix = 'https://raw.githubusercontent.com/liuyao12/jiapu-data/'+sha+'/';
    assert(url.startsWith(prefix));
    seen.push(url.slice(prefix.length));
    return Response.json(files[seen.at(-1)]);
  };
  assert.equal((await loadCollection('test')).profiles.size,9);
  assert.deepEqual(seen.sort(),Object.keys(files).sort());
  await assert.rejects(loadCollection('../other'));
  await assert.rejects(loadCollection('unlisted'));
  files['test/people.json'] = [];
  await assert.rejects(loadCollection('test'));
});
