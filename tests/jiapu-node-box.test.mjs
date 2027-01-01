import assert from 'node:assert/strict';
import {test} from 'node:test';
import {connectorPaint, jiapuNode, nodeBox} from '../assets/jiapu-node-box.js';
import {calculateLayout} from '../assets/jiapu/layout/family-logic.js';

const id = 'abc_def_ghi-';
const child = suffix => id + suffix;
const person = options => ({workspaceId:'native-reference',surname:'李',firstname:'甲',gender:'male',children:[],spouses:[],...options});
const config = {rootId:id,showTimeline:true,showSpouses:true,showMaternal:false,collapsedNodes:[],timelineCycleYears:12};

test('generation boxes end after the name or rank, regardless of annotations and dates', () => {
  const box = options => {
    const db = {activeRootId:id,people:{[id]:person(options)}};
    const [node] = calculateLayout(db,{...config,showTimeline:false}).nodes;
    return nodeBox(node, false, false);
  };
  const plain = box({});
  assert.equal(plain.labelLeft,64);
  assert.equal(plain.width,64 + 56 + 8);
  const extra = {addendum:'字子明', bYear:'1600', dYear:'1640'};
  assert.equal(box(extra).width,plain.width);
  assert.equal(box({...extra,rank:'二'}).width,plain.width + 45);
  assert.equal(box({title:'南支祖',...extra}).width,plain.width + 84 + 14);
  assert.equal(box({isLiving:true}).endEdge,true);
});

test('uses the Jiāpu birth-order priority, exact-age lifespan and faded open end', () => {
  const db = {activeRootId:id,people:{
    [id]:person({bYear:'560',dYear:'640',children:[child('A'),child('B'),child('C')],childOrder:[child('A'),child('B'),child('C')]}),
    [child('A')]:person({bYear:'589',dYear:'655',bioFatherId:id}),
    [child('B')]:person({age:'46',bioFatherId:id,events:[{name:'國公',year:'620~632'},{name:'追',year:'650',posthumous:true}]}),
    [child('C')]:person({bYear:'596',bioFatherId:id}),
  }};
  const layout = calculateLayout(db,config);
  const row = id => layout.nodes.find(node => node.id === id);
  assert.deepEqual([db.people[child('A')]._estBYear,db.people[child('B')]._estBYear,db.people[child('C')]._estBYear],[589,593,596]);
  const exact = row(child('B'));
  assert.deepEqual([exact.timelineStartYear,exact.timelineEndYear,exact.life],[593,638,'']);
  assert.equal(nodeBox(exact,false).fadeFrom,null);
  assert.equal(nodeBox(row(child('C')),false).fadeFrom,87.5);
  assert.equal(row(id).h,48);
  assert.equal(jiapuNode.rowStep,56);
});

test('an inferred death fades from the last evidence of life without an exact death edge', () => {
  function render(options) {
    const p = person({bYear:'610',deathBounds:[{not_before:620,not_after:626}],...options});
    const node = calculateLayout({activeRootId:id,people:{[id]:p}},config).nodes[0];
    return [node.timelineEndYear,nodeBox(node,false).fadeFrom,nodeBox(node,false).endEdge,p.dYear];
  }
  assert.deepEqual(render({}),[626,62.5,false,undefined]);
  assert.deepEqual(render({events:[{name:'王',year:'622'}]}),[626,75,false,undefined]);
  assert.deepEqual(render({dYear:'624'}),[624,null,true,'624']);
  assert.deepEqual(render({deathBounds:[{not_before:626,not_after:620}]}),[690,87.5,false,undefined]);
});

test('does not cover the death edge with a title duration or join distinct years', () => {
  const db = {activeRootId:id,people:{[id]:person({bYear:'600',dYear:'610',events:[
    {name:'王',year:'602~604'},
    {name:'太子',year:'604'},
    {name:'皇帝',year:'605~610'},
    {name:'太上皇',year:'610'},
  ]})}};
  const [node] = calculateLayout(db,config).nodes;
  const [prince,point,reign,last] = node.personalEventMarks.filter(mark => !mark.isUnderlay);
  assert.equal(prince.x + prince.w,point.x);
  assert.equal(reign.x - point.x - point.w,4);
  assert.equal(reign.x + reign.w,last.x);
  assert.equal(reign.overlaysEndEdge,false);
  assert.equal(last.overlaysEndEdge,true);
  assert.equal(nodeBox(node,false).width,62);
});

test('uses original icon geometry and paints solid parent lines after transport lines', () => {
  assert.deepEqual(nodeBox({w:6,iconType:'leaf'},true),{
    width:8,endEdge:true,fadeFrom:null,type:'plus',boxLeft:-20,labelLeft:30,iconSize:18,dot:4,
  });
  assert.equal(nodeBox({w:200,iconType:'marriage'},false).iconSize,26);
  const lines = connectorPaint([
    {type:'branch',lineage:'patrilineal',isDashed:false,x:40,y:24,w:30},
    {type:'branch',lineage:'patrilineal',isDashed:true,x:10,y:24,w:150},
  ],.5);
  assert.equal(lines.at(-1).isDashed,false);
  assert.equal(lines.at(-1).lineColor,'#2f3a45');
  assert.equal(lines.at(-1).drawH,2);
});
