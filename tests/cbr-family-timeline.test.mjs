import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {timelineName, timelineURL, titlePeriods} from '../assets/cbr-family-timeline.js';
import {calculateLayout, getTreeDisplayParts} from '../assets/jiapu/layout/family-logic.js';
import {createCbrTree, publishedYear} from '../assets/jiapu/layout/cbr-tree.js';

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
