import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {timelineName, timelineURL, titlePeriods} from '../assets/cbr-family-timeline.js';
import {calculateLayout, getTreeDisplayParts, prepareLayout} from '../assets/jiapu/layout/family-logic.js';
import {createCbrTree, publishedYear, treeId} from '../assets/jiapu/layout/cbr-tree.js';
import {titleFirstLabel} from '../assets/jiapu/layout/contextual-dynasty-title.js';
import {directoryDisplay} from '../assets/corpus-discovery.js';

test('undated spouses follow the partner’s final start, independent of a later recorded spouse', () => {
  const person = (id, extra) => ({id, gender:'female', bYear:'', spouses:[], children:[], ...extra});
  const starts = (partner, first, second) => {
    const db = {activeRootId:'h', people:{
      h: person('h', {gender:'male', spouses:['one','two','three'], ...partner}),
      one: person('one', first), // one-sided marriage link
      two: person('two', {spouses:['h'], ...second}),
      three: person('three', {spouses:['h']}),
    }};
    const layout = calculateLayout(db, {
      rootId:'h', showTimeline:true, showSpouses:true, preparedData:prepareLayout(db)
    });
    assert.equal(db.people.one.bYear, '');
    return ['h','one','two','three'].map(id => layout.nodes.find(n => n.id === id).timelineStartYear);
  };
  assert.deepEqual(starts({bYear:'620'}, {}, {bYear:'647'}), [620,620,647,624]);
  assert.deepEqual(starts({dYear:'680'}), [620,620,622,624]);
  assert.deepEqual(starts({events:[{name:'任官', year:'622'}]}), [620,620,622,624]);
  assert.deepEqual(starts({bYear:'620'}, {events:[{name:'在世', year:'610'}]}), [620,610,622,624]);
  assert.deepEqual(starts({bYear:'-2'}), [-2,-2,1,3]);
});

test('an independently dated sibling takes priority over spouse alignment', () => {
  const people = {
    h: {gender:'male', bYear:'620', spouses:['one','two']},
    one: {gender:'female', spouses:['h'], bioFatherId:'father'},
    two: {gender:'female', spouses:['h']},
    father: {gender:'male', children:['one','sister'], childOrder:['one','sister']},
    sister: {gender:'female', bYear:'612', bioFatherId:'father'}
  };
  Object.entries(people).forEach(([id,p]) => {people[id] = {id, spouses:[], children:[], ...p};});
  const layout = calculateLayout({people, activeRootId:'h'}, {rootId:'h', showSpouses:true, showTimeline:true});
  assert.equal(layout.nodes.find(n => n.id === 'one').timelineStartYear, 610);
  assert.equal(layout.nodes.find(n => n.id === 'two').timelineStartYear, 622);
});

test('royal titles precede names and stay separate from courtesy names and dated events', async () => {
  for (const [label,name,title,personal,note] of [
    ['蕭紀（武陵王）',{surname:'蕭',ming:'紀'},'武陵王','蕭紀',''],
    ['蕭續（梁廬陵威王）',{surname:'蕭',ming:'續',title:'廬陵郡王'},'廬陵郡王','蕭續',''],
    ['蕭瓛（字欽文，後梁義興王）',{surname:'蕭',ming:'瓛'},'後梁義興王','蕭瓛','字欽文'],
    ['孫霸〔魯王〕',null,'魯王','孫霸',''],
    ['劉休祐（晉平剌王）',null,'晉平剌王','劉休祐',''],
    ['李恪〔吳王〕',{surname:'李',ming:'恪',title:'吳王',dynasty:'唐'},'[唐]吳王','李恪',''],
    ['甲（乙王之子）',null,'','甲','（乙王之子）'],
    ['甲（後為始安王）',null,'','甲','（後為始安王）'],
    ['甲（楚王，吳王）',null,'','甲','（楚王，吳王）']
  ]) {
    const profile = {id:'focus',label,name,family:{}};
    const tree = createCbrTree({load:async () => profile});
    await tree.open('focus',{view:{},fits:()=>true,update(){}});
    const db = tree.project(), person = db.people[treeId('focus')];
    assert.equal(person.title,title,label);
    assert.equal(person.surname + person.firstname,personal,label);
    assert.equal(person.addendum,note,label);
    assert.deepEqual(person.events,[]);
    assert.equal(profile.label,label);
  }
});

test('title-first labels also work before loading a full summary', () => {
  const label = '蕭瓛（字欽文，後梁義興王）';
  assert.equal(titleFirstLabel(label), '後梁義興王 蕭瓛（字欽文）');
  assert.equal(titleFirstLabel('蕭續（梁廬陵威王）','廬陵郡王 蕭續'), '廬陵郡王 蕭續');
  assert.equal(timelineName({label:'蕭紀（武陵王）',heading:'蕭紀'}), '武陵王 蕭紀');
  assert.deepEqual(directoryDisplay(null,label), {title:'後梁義興王',name:'蕭瓛',jiguan:'',additional:['字欽文']});
});

test('a spouse names a single attested father without opening his household', async () => {
  for (const [gender, suffix] of [['male','之子'], ['female','之女']]) {
    const parent = {id:'father',label:'李世民（唐太宗）'};
    for (const [parents,expected] of [
      [[parent],'李世民' + suffix],
      [[{...parent,label:'長孫晟〔隋〕'}],'長孫晟' + suffix],
      [[], ''], [[parent,{id:'other',label:'他人'}], ''],
      [[{...parent,role:'assembly_inferred'}], ''],
      [[{...parent,role:'legal_or_dynastic'}], ''],
      [[{...parent,cycle:true}], ''], [[{...parent,unavailable:true}], '']
    ]) {
      const rows = {
        focus:{id:'focus',label:'甲',gender:gender==='male'?'female':'male',family:{spouses:[{id:'mate',label:'乙'}]}},
        mate:{id:'mate',label:'乙',gender,family:{ancestors:[parents],adoptive_father:[{id:'adopter',label:'養父'}]}}
      };
      const requests = [];
      const tree = createCbrTree({load:async id => { requests.push(id); return rows[id]; }});
      const view = {showSpouses:true, showMaternal:false};
      await tree.open('focus',{view,fits:()=>true,update() {}});
      const db = tree.project();
      assert.deepEqual(requests,['focus','mate']);
      assert.deepEqual(Object.keys(db.people).sort(),[treeId('focus'),treeId('mate')].sort());
      for (const showTimeline of [true,false]) {
        const layout = calculateLayout(db,{...view,showTimeline,rootId:db.activeRootId,collapsedNodes:[]});
        const spouse = layout.nodes.find(n=>n.isSpouse && n.id===treeId('mate'));
        assert.equal(spouse.relationshipCaption,expected);
        assert.equal(spouse.relationshipCaptionName,expected.slice(0,-2));
      }
    }
  }
});

test('the complete paternal path includes offscreen siblings without opening their households', async () => {
  const links = (...ids) => ids.map(id => ({id}));
  const child = father => ({ancestors:[links(father)]});
  const rows = {
    first:{children:links('elder', 'great')},
    elder:{...child('first'), children:links('distant')}, distant:child('elder'),
    great:{...child('first'), children:links('grand')},
    grand:{...child('great'), children:links('aunt', 'uncle', 'father')},
    father:{...child('grand'), children:links('one', 'two', 'three', 'four', 'five', 'focus')},
    focus:{...child('father'), spouses:links('spouse')},
    one:child('father'), two:child('father'), three:child('father'), four:child('father'), five:child('father'),
    aunt:child('grand'), uncle:{...child('grand'), children:links('cousin')}, cousin:child('uncle'), spouse:{},
  };
  const requests = [];
  const tree = createCbrTree({load:async id => {
    requests.push(id);
    return {id, label:id, gender:['aunt', 'spouse'].includes(id) ? 'female' : 'male', family:rows[id]};
  }});
  const view = {showSpouses:true, showTimeline:true, showMaternal:false};
  await tree.open('focus', {view, paternalLine:true, fits:(_db, _id, owner) => owner === treeId('focus'), update() {}});
  const db = tree.project();
  assert.equal(db.activeRootId, treeId('first'));
  assert.deepEqual(requests.slice(0, 5), ['focus', 'father', 'grand', 'great', 'first']);
  assert(!requests.includes('distant'));
  assert(!requests.includes('cousin'));
  assert.equal(new Set(requests).size, requests.length);
  const visible = () => {
    const data = tree.project();
    return calculateLayout(data, {...view, rootId:data.activeRootId, focusPersonId:treeId('focus'),
      collapsedNodes:[]}).nodes.map(node => data.people[node.id].cbrPersonId);
  };
  const ids = visible();
  for (const id of ['first','elder','great','grand','father','focus','spouse','aunt','uncle','one','five']) {
    assert(ids.includes(id), id);
  }
  assert.deepEqual(tree.pending('elder').map(link => link.id), ['distant']);
  await tree.expand('uncle', view, 1);
  await tree.expand('elder', view, 1);
  assert(visible().includes('cousin'));
  assert(visible().includes('distant'));
});

test('paternal context stops at missing, competing, cyclic and non-biological links', async () => {
  for (const fathers of [[], [{id:'a'}, {id:'b'}], [{id:'a', cycle:true}], [{id:'a', unavailable:true}],
    [{id:'a', role:'legal_or_dynastic'}], [{id:'self'}], [{id:'missing'}], [{id:'adopter'}]]) {
    const tree = createCbrTree({load:async id => {
      if (id === 'missing') throw Error('offline');
      if (id === 'self') return {id, gender:'female', family:{ancestors:[fathers, [{id:'grand'}]]}};
      return {id, gender:'male', family:id === 'adopter' ? {adopted_children:[{id:'self'}]} : {children:[{id:'self'}]}};
    }});
    await tree.open('self', {view:{}, paternalLine:true, fits:()=>true, update() {}});
    assert.equal(tree.project().activeRootId, treeId('self'));
  }
});

test('a daughter can supply the direct father link without mutating a one-sided summary or looping', async () => {
  const father = {id:'father', gender:'male', family:{ancestors:[[{id:'daughter'}]]}};
  const daughter = {id:'daughter', gender:'female', family:{ancestors:[[{id:'father'}]]}};
  const tree = createCbrTree({load:async id => id === 'father' ? father : daughter});
  await tree.open('daughter', {view:{}, paternalLine:true, fits:()=>false, update() {}});
  const db = tree.project();
  assert.equal(db.activeRootId, treeId('father'));
  assert.deepEqual(db.people[db.activeRootId].children, [treeId('daughter')]);
  assert.equal(father.family.children, undefined);
});

test('keeps the CBR profile link and structured title', () => {
  assert.equal(timelineURL('abc_def_ghi_α'), 'timeline.html#abc_def_ghi_%CE%B1');
  assert.equal(timelineName({name:{surname:'劉',ming:'邦',dynasty:'漢',title:'高祖'}}), '[漢]高祖 劉邦');
  assert.equal(timelineName({name:{surname:'李',ming:'淵',dynasty:'唐',title:'唐高祖'}}), '唐高祖 李淵');
  assert.equal(timelineName({label:'竇氏（唐太穆皇后）',name:{surname:'竇',dynasty:'唐',title:'太穆皇后'}}), '[唐]太穆皇后 竇氏');
  assert.equal(publishedYear([{year_label:'西元前1年（中國曆年）'}]), '-1');
  assert.equal(publishedYear([{year_label:'西元前20至18年（暫定範圍）'}]), '');
  assert.equal(publishedYear([{year_label:'西元75年', choice:'unresolved'}]), '');
  assert.deepEqual(titlePeriods({title_holdings:[
    {title:'王',start_year:-4,end_year:1,kind:'royal_rank',dynasty:'漢'},
    {title:'爵',start_year:0,end_year:9},
  ]}), [{title:'王',start:-3,end:1,kind:'royal_rank',dynasty:'漢'}]);
});

test('the native CBR adapter fetches a collapsed branch only on expansion', async () => {
  const rows = new Map([
    ['a',{id:'a',label:'甲',gender:'male',family:{children:[{id:'b',label:'乙'},{id:'c',label:'丙'}]}}],
    ['b',{id:'b',label:'乙',gender:'male',family:{ancestors:[[{id:'a'}]]}}],
    ['c',{id:'c',label:'丙',gender:'female',family:{ancestors:[[{id:'a'}]]}}],
  ]);
  const requested = [];
  const tree = createCbrTree({load:async id => {
    requested.push(id);
    return rows.get(id);
  }});
  await tree.open('a', {view:{},fits:(_db, id) => id === 'cbr:b',update() {}});
  assert.deepEqual(requested,['a','b']);
  assert.deepEqual(tree.project().people['cbr:a'].children,['cbr:b']);
  assert.deepEqual(tree.pending('a').map(person => person.id),['c']);
  await tree.expand('a',{},1);
  assert.deepEqual(requested,['a','b','c']);
  assert.deepEqual(tree.project().people['cbr:a'].children,['cbr:b','cbr:c']);
  assert.equal(tree.project().people['cbr:a'].childOrder, undefined);
});

test('loaded sons and daughters use their dates and paihang in both layouts', async () => {
  const roster = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
  const birth = year => year ? {birth:[{year_label:`西元${year}年（中國曆年）`}]} : {};
  const child = (id, gender, rank, year) => ({
    id, gender, label:id, life:birth(year), family:{ancestors:[[{id:'root'}]]},
    birth_order:{ordinal:rank, scope:gender === 'female' ? 'daughters_of_parent' : 'sons_of_parent'},
  });
  const profiles = new Map([
    ['root', {id:'root', gender:'male', label:'root', life:birth(580), family:{children:roster.map(id => ({id}))}}],
    ['a', child('a', 'female')],
    ['b', child('b', 'male', 12, 622)],
    ['c', child('c', 'female', 11)],
    ['d', child('d', 'male', 1, 610)],
    ['e', child('e', 'female', 6, 615)],
    ['f', child('f', 'female', 2)],
    ['g', child('g', 'male', 3, 618)],
  ]);
  const tree = createCbrTree({load:async id => profiles.get(id)});
  await tree.open('root', {view:{}, fits:()=>true, update() {}});
  const db = tree.project();
  const state = {rootId:db.activeRootId, collapsedNodes:[]};
  const childNodes = config => calculateLayout(db, {...state, ...config}).nodes
    .filter(node => node.id !== state.rootId).sort((a, b) => a.y - b.y);
  const ids = nodes => nodes.map(node => node.id.replace(/^cbr:/, ''));
  const expected = ['d', 'e', 'g', 'b', 'f', 'c', 'a'];
  assert.deepEqual(ids(childNodes({showTimeline:false})), expected);
  const timeline = childNodes({showTimeline:true});
  assert.deepEqual(ids(timeline), expected);
  assert.deepEqual(timeline.map(node => node.timelineStartYear), [610, 615, 618, 622, 610, 612, 614]);
  assert.deepEqual(db.people[state.rootId].children, roster.map(id => 'cbr:' + id));

  const manual = ['a', 'f', 'e', 'b', 'c', 'd', 'g'];
  db.people[state.rootId].childOrder = manual.map(id => 'cbr:' + id);
  assert.deepEqual(ids(childNodes({showTimeline:true})), manual);
});

test('uses hala alone in the bracket slot and preserves real native place and mukun', async () => {
  const profile = {id:'a',label:'甲',family:{},name:{
    title:'王',ming:'甲',hala:'奇渥溫',mukun:'乙支',
  },jiguan:['故地']};
  const tree = createCbrTree({load:async () => profile});
  await tree.open('a',{view:{},fits:()=>true,update() {}});
  const person = tree.project().people['cbr:a'];
  assert.equal(person.hala, '奇渥溫');
  assert.equal(person.mukun, '乙支');
  assert.deepEqual(person.hometown, ['故地']);
  assert.equal(getTreeDisplayParts(person,true,'').hometownPrefix, '〔奇渥溫〕');
  assert.equal(getTreeDisplayParts(person,true,'奇渥溫',{visibleFatherHometownDisplay:'奇渥溫'}).hometownPrefix,'');
  assert.equal(timelineName(profile), '王 〔奇渥溫〕甲');
});

test('builds a Jiāpu addendum from typed and untyped CBR aliases', async () => {
  const profile = {id:'a',label:'王筠',name:{surname:'王',ming:'筠'},family:{},aliases:[
    {type:'zi',value:'元禮'},
    {type:'zi',value:'德柔',source_form:'一字德柔'},
    {type:'hao',value:'某號'},
    {value:'源錄異稱'},
  ]};
  const tree = createCbrTree({load:async () => profile});
  await tree.open('a',{view:{},fits:()=>true,update() {}});
  assert.equal(tree.project().people['cbr:a'].addendum, '字元禮、一字德柔、號某號、源錄異稱');
});
