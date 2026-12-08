import assert from 'node:assert/strict';
import {test} from 'node:test';
import {jiapuNode, nodeIcon, nodeLabel, nodeSpan, nodeSpans, nodeTitleMarks} from '../assets/jiapu-node-box.js';

const givenYear = year => [{year_label:'西元' + year + '年'}];

test('Jiāpu exact years add one end stripe, while an undated end fades', () => {
  const birth = givenYear('前1');
  const exact = nodeSpan({life:{birth,death:givenYear('5')}});
  assert.deepEqual(exact, {anchored:true,leftYear:0,endYear:5,width:32,fadeFrom:null,periods:[]});
  const open = nodeSpan({life:{birth}});
  assert.equal(open.width, 480);
  assert.equal(open.fadeFrom, 87.5);
  assert.equal(nodeSpan({}).anchored, false);
  assert.equal(jiapuNode.height, 48);
  assert.equal(jiapuNode.labelLeft, 50);
  assert.deepEqual(nodeIcon(8, false, 'expand'), {type:'plus',boxLeft:-20,size:18,dot:4});
  assert.deepEqual(nodeIcon(100, true, 'expand'), {type:'link-filled',boxLeft:0,size:26,dot:0});
});

test('renders the single-line name and range without repeating the immediate parent title or paternal origin', () => {
  const father = {name:{title:'皇帝',dynasty:'唐'},jiguan:['陝州陝縣']};
  const person = {
    label:'李四（明）',
    name:{title:'公主',dynasty:'唐',surname:'李',ming:'四'},
    jiguan:['陝州陝縣'], birth_order:{scope:'daughters_of_parent',ordinal:4},
    life:{death:givenYear('前1')},
  };
  assert.deepEqual(nodeLabel(person, father, father), {
    title:'公主', personal:'李四', hometown:'', rank:'四', addendum:'明', mutedAddendum:false, life:'?～-1',
  });
  assert.equal(nodeLabel(person, father, null).hometown,'〔陝縣〕');
  assert.equal(nodeLabel(person, null, father).title,'[唐]公主');
  assert.equal(nodeLabel({life:{birth:givenYear('618')}}).life,'618～');
});

test('joins shared years, preserves distinct-year gaps, and only puts points over the end stripe', () => {
  const span = nodeSpan({
    life:{birth:givenYear('1'), death:givenYear('10')},
    title_holdings:[
      {title:'王', kind:'royal_rank', start_year:2, end_year:4},
      {title:'太子', kind:'royal_rank', start_year:4, end_year:4},
      {title:'皇帝', kind:'imperial_rank', start_year:5, end_year:10},
      {title:'侯', kind:'noble_rank', start_year:8, end_year:9},
      {title:'皇帝', kind:'imperial_rank', start_year:10, end_year:10},
    ],
  });
  const [prince, point, reign, last] = nodeTitleMarks(span);
  assert.equal(prince.left + prince.width, point.left);
  assert.equal(reign.left - point.left - point.width, 4);
  assert.equal(reign.left + reign.width, last.left);
  assert.equal(reign.overlaysEnd, false);
  assert.equal(last.overlaysEnd, true);
  assert.equal(last.left + last.width, span.width);
});

test('places an undated spouse by a date anchor and leaves the displayed date empty', () => {
  const dated = {id:'dated',life:{birth:givenYear('500')}};
  const spouse = {id:'spouse'};
  const child = {id:'child'};
  const spans = nodeSpans([dated,spouse,child,{id:'unlinked'}], [
    {from:'dated',to:'spouse',type:'spouse'},
    {from:'spouse',to:'child',type:'parent'},
  ]);
  assert.equal(spans.get('spouse').leftYear, 500);
  assert.equal(spans.get('child').leftYear, 525);
  assert.equal(spans.get('unlinked').anchored, false);
  assert.equal(nodeLabel(spouse).life, '');
});
