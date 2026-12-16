import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {createCbrTree,treeId} from '../assets/jiapu/layout/cbr-tree.js';
import {calculateLayout} from '../assets/jiapu/layout/family-logic.js';
import {branchExpansion, counterpart, occurrenceKey, paternalRows} from '../assets/jiapu-relationships.js';
import {connectorPaint} from '../assets/jiapu-node-box.js';

test('a related couple shares one household when her natal branch opens through her mother', async () => {
  const links = (...ids) => ids.map(id => ({id,label:id}));
  const data = {
    root:['male',{children:links('first','second')}],
    first:['male',{children:links('husband')}],
    second:['female',{spouses:links('other','father'),children:links('wife')}],
    other:['male',{}], father:['male',{children:links('wife')}],
    husband:['male',{spouses:links('wife'),children:links('son')}],
    wife:['female',{ancestors:[links('father')],mother:links('second'),spouses:links('husband')}],
    son:['male',{ancestors:[links('husband')],mother:links('wife')}]
  };
  const load = async id => ({id,label:id,gender:data[id][0],family:data[id][1]});
  const tree = createCbrTree({load});
  const view = {showSpouses:true,showMaternal:true};
  await tree.open('root',{view,fits:()=>false,update(){}});
  for (const id of ['root','first','husband','second']) await tree.expand(id,view,10);
  const db = tree.project();
  assert.deepEqual(db.people[treeId('father')].children,[treeId('wife')]);
  assert.deepEqual(db.people[treeId('other')].children,[]);
  for (const showTimeline of [false,true]) {
    const layout = calculateLayout(db,{...view,rootId:db.activeRootId,showTimeline});
    const occurrences = id => layout.nodes.filter(n=>n.id===treeId(id));
    assert.equal(occurrences('wife').length,2);
    assert.equal(occurrences('wife').filter(n=>n.isSpouse).length,1);
    assert.equal(occurrences('husband').length,1);
    assert.equal(occurrences('son').length,1);
    assert.equal(layout.lines.some(l=>l.isMarriageMerge && l.isDashed),showTimeline);
  }
});

test('cousins in either branch order keep two appearances of the wife and one set of children', () => {
  const person = (id, gender, children = [], spouses = []) => ({id,gender,firstname:id,children,spouses});
  for (const showTimeline of [true,false]) for (const showMaternal of [true,false]) {
    for (const children of [['f1','f2'],['f2','f1']]) {
      const db = {activeRootId:'root', people:{
        root:person('root','male',children),
        f1:person('f1','male',['husband']), f2:person('f2','male',['wife']),
        wife:{...person('wife','female',[],['husband']),bioFatherId:'f2'},
        husband:person('husband','male',['child'],['wife']),
        child:{...person('child','male'),motherId:'wife'}
      }};
      const {nodes,lines} = calculateLayout(db,{rootId:'root',showTimeline,showSpouses:true,showMaternal});
      const wives = nodes.filter(n=>n.id==='wife');
      assert.equal(wives.length,2);
      assert.equal(counterpart(nodes,wives.find(n=>!n.isSpouse)).renderKey,'husband>spouse>wife');
      for (const id of ['husband','child']) assert.equal(nodes.filter(n=>n.id===id).length,1);
      assert.equal(lines.some(l=>l.isMarriageMerge && l.isDashed),showTimeline);
    }
  }
});

test('one identity, independent branch controls and solid parent links for adoption', () => {
  const person = (id, children = [], extra = {}) => ({id,gender:'male',firstname:id,children,spouses:[],...extra});
  const db = {activeRootId:'root',people:{
    root:person('root',['birth','first','second','other']),
    birth:person('birth',['son']),first:person('first',['son']),second:person('second',['son']),
    son:person('son',['child'],{bioFatherId:'birth',adoptiveFatherIds:['first','second']}),
    child:person('child',['grandson']),grandson:person('grandson'),other:person('other')
  }};
  const before = JSON.stringify(db);
  for (const showTimeline of [true,false]) {
    // Layout adds temporary birth estimates to the projected people.
    const draw = overrides => calculateLayout(structuredClone(db),{rootId:'root',showTimeline,showSpouses:true,...branchExpansion(db,false,overrides)});
    const {nodes,lines} = draw();
    const son = nodes.find(n=>n.renderKey==='son');
    assert.equal(son.adoptionSuffix,'出嗣');
    assert.equal(son.iconType,'plus');
    assert.equal(counterpart(nodes,son).adoptionSuffix,'入嗣');
    assert.equal(nodes.find(n=>n.renderKey==='first>son').iconType,'minus');
    assert.equal(nodes.find(n=>n.renderKey==='second>son').iconType,'plus');
    assert.equal(nodes.filter(n=>n.id==='grandson').length,1);
    for (const father of ['birth','first','second']) {
      const branches = lines.filter(l=>l.parentId===father && l.childId==='son' && l.type==='branch');
      assert(branches.length);
      const color = father==='birth' ? '#2f3a45' : '#b5c2bf';
      assert(connectorPaint(branches,1).every(line=>line.lineColor===color && !line.isDashed));
    }
    const manual = draw(new Map([[occurrenceKey(son),true],['first>son',false]]));
    assert.equal(manual.nodes.find(n=>n.renderKey==='first>son').iconType,'plus');
    assert.equal(manual.nodes.find(n=>n.renderKey==='son').iconType,'minus');
  }
  assert.equal(JSON.stringify(db),before);
  db.people.son.events = [{adoptiveFatherId:'second',year:'634'}];
  db.people.child.adoptiveFatherIds = ['other'];
  db.people.child.bioFatherId = 'son';
  const defaults = branchExpansion(db,true);
  assert(defaults.duplicateExpandedKeys.includes('second>son'));
  assert(!defaults.duplicateExpandedKeys.includes('first>son'));
  assert(!defaults.duplicateExpandedKeys.includes('second>son>child'));
  assert(defaults.duplicateExpandedKeys.includes('other>child'));
});

test('convergent ancestry shares a single row and distinguishes each father', () => {
  const row = id => [{id}];
  const profile = {id:'child',family:{adoptive_father:row('adopter'),ancestors:[row('birth'),row('shared'),row('ancestor')]}};
  const lookup = id => id === 'adopter' ? {family:{ancestors:[row('shared'),row('ancestor')]}} : null;
  const levels = paternalRows(profile,lookup);
  assert.deepEqual(levels.map(x=>x.label),['Paternal great-grandfather','Paternal grandfather','Birth father','Adoptive father']);
  assert.deepEqual(levels.map(x=>x.level),[2,1,0,0]);
});
