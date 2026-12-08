import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {axisMarks, lifespan, nextRelatives, timelineName, titlePeriods, visibleTimeline} from '../assets/cbr-family-timeline.js';

test('uses exact source years, keeps missing endpoints open and labels BCE across the era boundary', () => {
  const date = year_label => ({year_label});
  assert.deepEqual(lifespan({life:{
    birth:[date('西元前1年（中國曆年）')],
    death:[date('西元23年')],
  }}), {birth:0, death:23});
  assert.deepEqual(lifespan({life:{
    birth:[date('西元前20至18年（暫定範圍）')],
    death:[{...date('西元50年'),prospective:true}],
  }}), {birth:null, death:null});
  assert.deepEqual(lifespan({life:{
    death:[{...date('西元75年'),choice:'unresolved'}, {...date('西元76年'),choice:'unresolved'}],
  }}), {birth:null, death:null});
  assert.deepEqual(lifespan({life:{
    death:[{...date('西元75年'),choice:'preferred'}, {...date('西元76年'),choice:'alternative'}],
  }}), {birth:null, death:75});
  assert.deepEqual(axisMarks(-25, 25, 10), [
    {year:-19,eraYear:20}, {year:-9,eraYear:10}, {year:10,eraYear:10}, {year:20,eraYear:20},
  ]);
});

test('spreads a limited branch batch across directions while retaining child order', () => {
  const person = {id:'father',family:{
    ancestors:[[{id:'grandfather'}], [{id:'great-grandfather'}]],
    spouses:[{id:'first-spouse'}, {id:'next-spouse'}],
    children:[{id:'older'}, {id:'younger'}],
  }};
  assert.deepEqual(nextRelatives(person, new Set(), 3), ['grandfather','older','first-spouse']);
  assert.deepEqual(nextRelatives(person, new Set(['grandfather','older','first-spouse']), 10), ['younger','next-spouse']);
});

test('draws shared descendants once and keeps direct and adoptive edges distinct', () => {
  const people = new Map([
    ['a',{id:'a',family:{spouses:[{id:'b'}],children:[{id:'c'}]}}],
    ['b',{id:'b',family:{spouses:[{id:'a'}],children:[{id:'c'}],adopted_children:[{id:'d'}]}}],
    ['c',{id:'c',family:{ancestors:[[{id:'a'}]],mother:[{id:'b'}],children:[{id:'a',cycle:true}]}}],
    ['d',{id:'d',family:{adoptive_father:[{id:'b'}]}}],
  ]);
  const opened = new Map([['a',new Set(['b','c'])],['b',new Set(['a','c','d'])]]);
  assert.deepEqual(visibleTimeline('a', people, opened).rows.map(p => p.id), ['a','b','c','d']);
  assert.deepEqual(visibleTimeline('b', people, opened).rows.map(p => p.id), ['b','a','c','d']);
  const edges = visibleTimeline('a', people, opened).edges;
  assert.deepEqual(edges.map(edge => [edge.from,edge.to,edge.type]), [
    ['a','b','spouse'], ['a','c','parent'], ['b','c','parent'], ['b','d','adoptive'],
  ]);
  opened.delete('b');
  assert.deepEqual(visibleTimeline('a', people, opened).rows.map(p => p.id), ['a','b','c']);
});

test('uses the structured title and surname without duplicating a dynasty or truncating a clan label', () => {
  assert.equal(timelineName({name:{surname:'劉',ming:'邦',dynasty:'漢',title:'高祖'}}), '[漢]高祖 劉邦');
  assert.equal(timelineName({name:{surname:'李',ming:'淵',dynasty:'唐',title:'唐高祖'}}), '唐高祖 李淵');
  assert.equal(timelineName({label:'竇氏（唐太穆皇后）',name:{surname:'竇',dynasty:'唐',title:'太穆皇后'}}), '[唐]太穆皇后 竇氏');
});

test('plots dated titles independently of birth and death and converts BCE once', () => {
  const person = {title_holdings:[
    {title:'王',start_year:-4,end_year:1,kind:'royal_rank',dynasty:'漢'},
    {title:'爵',start_year:0,end_year:9},
  ]};
  assert.deepEqual(lifespan(person), {birth:null,death:null});
  assert.deepEqual(titlePeriods(person), [{title:'王',start:-3,end:1,kind:'royal_rank',dynasty:'漢'}]);
});
