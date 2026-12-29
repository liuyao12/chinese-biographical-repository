import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {createCbrTree, treeId} from '../assets/jiapu/layout/cbr-tree.js';
import {calculateLayout} from '../assets/jiapu/layout/family-logic.js';
import {groupSiblingEntries} from '../assets/jiapu/layout/sibling-order.js';
import {indexDemographicReadings, summarizeDemographics} from '../assets/person-demographics.js';

async function read(id) {
  return JSON.parse(await fs.readFile(new URL('../data/corpus/summaries/' + id + '.json', import.meta.url), 'utf8'));
}

test('table readings require a matching native table and cell', () => {
  const reading = {assertion_id:'a',endpoint:'subject',predicate:'father',source_term:'第三子',
    ordinal:3,scope:'sons_of_parent',table_id:'t',table_cell_id:'t-r1-c2'};
  const registry = {schema_version:1, record_type:'demographic_readings', readings:[reading]};
  const index = indexDemographicReadings(registry);
  const relation = {id:'a',subject_person_id:'c',object_person_id:'p',predicate:'father',
    qualifiers:{source_term:'第三子'},evidence:[{table_id:'t',table_cell_id:'t-r1-c2'}]};
  const profile = {id:'c',relations:[relation]};
  assert.equal(summarizeDemographics(profile,index,new Set()).birth_order.ordinal, 3);
  relation.evidence[0].table_cell_id = 't-r1-c3';
  assert.throws(() => summarizeDemographics(profile,index,new Set()), /source changed/);
});

test('Tang sons retain their natal ranks across maternal groups and adoptions', async () => {
  for (const [id, count] of [['qwt_zhw_3ki_A',22],['qwt_zhw_3ki_AИ',14]]) {
    const children = await Promise.all((await read(id)).family.children.map(row => read(row.id)));
    const sons = children.filter(child => child.gender === 'male');
    assert.equal(sons.length, count);
    sons.forEach(({birth_order:order}, index) => {
      assert.equal(order.scope, 'sons_of_parent');
      assert.equal(order.ordinal, index + 1);
      assert.equal(order.parent_person_id, id);
      assert.ok(!order.ordinal_source?.jiapu_sample);
    });
  }
  assert.equal((await read('qwt_zhw_3ki_AИB')).birth_order.ordinal_source.book_id, 'b-jiutangshu-076');
  assert.ok((await read('qwt_zhw_3ki_AИΘ')).birth_order.ordinal_source.jiapu_sample);
});

test('the complete Taizong roster mixes dated daughters and starts undated sisters near the first child', async () => {
  const id = 'qwt_zhw_3ki_AИ';
  const tree = createCbrTree({load:async k => timelineProfile(await read(k))});
  await tree.open(id,{view:{}, fits:()=>false, update() {}});
  await tree.expand(id,{});
  const db = tree.project();
  const expected = (await read(id)).family.children.map(row => row.id);
  assert.deepEqual(expected.slice(3,9), ['B','E','D','K','F','Ψ'].map(s => id+s));
  assert.equal(new Set(expected.map(i => i.slice(id.length))).size, expected.length);
  assert(expected.every(i => i.startsWith(id) && i.length === id.length + 1));
  for (const showTimeline of [false,true]) {
    const layout = calculateLayout(db,{rootId:treeId(id),showTimeline,collapsedNodes:[]});
    const children = layout.nodes.filter(n => n.id !== treeId(id) && !n.isSpouse).sort((a,b) => a.y-b.y);
    const ordered=children.map(n=>db.people[n.id].cbrPersonId);
    assert.deepEqual(new Set(ordered),new Set(expected));
    assert.deepEqual(ordered.slice(3,10),['R','B','E','D','K','F','Ψ'].map(s=>id+s));
    if (!showTimeline) continue;
    const years = children.map(n => n.timelineStartYear);
    assert.equal(years[3], 621);
    assert.equal(years[9], 628);
    assert.equal(years[15], years[0]);
    assert.ok(years.at(-1) <= 650);
  }
  assert.equal(db.people[treeId(id+'N')].bYear, '');
  assert.deepEqual((await read(id+'N')).life.birth, []);
});

test('late dated daughters precede the separate estimates even if an undated sister ranks first', () => {
  const people = {
    a:{gender:'female',rank:'一'}, b:{gender:'male',bYear:'611'},
    c:{gender:'female',rank:'二',bYear:'620'}, d:{gender:'male',bYear:'604'},
  };
  const groups = groupSiblingEntries(Object.keys(people).map(id=>({id})),people);
  assert.deepEqual(groups.map(g=>g.map(e=>e.id)), [['d','b','c'],['a']]);
});

test('the Dugu epitaph governs the chart while the received ranks stay inspectable', async () => {
  const id = 'tp8_bk2_zv1';
  const [shan, zang, zhen, mu] = await Promise.all(['C','D','E','F'].map(suffix => read(id+'_'+suffix)));
  assert.deepEqual([shan, zang, zhen].map(p => p.birth_order.ordinal), [1,2,3]);
  assert.equal(zang.birth_order.ordinal_source.kind, 'epitaph');
  assert.deepEqual(zang.birth_order_variants.map(x => [x.ordinal,x.paragraph_id]), [
    [2,'c-epitaph-duguxin-full:p001'],[4,'c-zhoushu-016-guanlong:dugu-sons-ranked']
  ]);
  assert.equal(mu.birth_order, undefined);
  assert.equal(mu.birth_order_variants[0].ordinal, 3);
  assert.equal(mu.birth_order_claimed_by.person_id, zhen.id);
  const tree = createCbrTree({load:read});
  await tree.open(id,{view:{}, fits:()=>false, update() {}});
  await tree.expand(id,{});
  const db = tree.project();
  assert.deepEqual([shan,zang,zhen,mu].map(p => db.people[treeId(p.id)].rank), ['一','二','三','']);
});

test('father and mother each have their own attestation for Wang Yugui', async () => {
  const p = await read('7r6_k52_qji_ABDBAAA');
  assert.equal(p.birth_order.ordinal_source.work_id, 'w-epitaph-wangjianzhi');
  assert.equal(p.maternal_birth_order.ordinal_source.work_id, 'w-epitaph-liumeizi-stone');
  assert.equal(p.maternal_birth_order.parent_person_id, p.family.mother[0].id);
  assert.notEqual(p.birth_order.parent_person_id, p.maternal_birth_order.parent_person_id);
});

function rankAssertion(id, role, ordinal, inscription) {
  const work_id = inscription ? 'w-epitaph-test' : 'w-zhoushu';
  return {id, subject_person_id:'c', predicate:role, object_person_id:role,
    evidence:[{work_id, paragraph_id:id + ':p001'}],
    qualifiers:{birth_order:{parent_person_id:role, ordinal,
      scope:'sons_of_parent', interpretation_status:'source_attested'}}};
}
const resolve = (...relations) => summarizeDemographics({id:'c',relations},new Map(),new Set());

test('maternal rank never replaces a paternal rank, even if the only stone is the mother’s', async () => {
  const paternal = rankAssertion('book','father',4,false);
  const maternal = rankAssertion('stone','mother',1,true);
  for (const pair of [[paternal,maternal],[maternal,paternal]]) {
    const result = resolve(...pair);
    assert.equal(result.birth_order.ordinal, 4);
    assert.equal(result.maternal_birth_order.ordinal, 1);
    assert.equal(result.birth_order_variants, undefined);
  }
  const tree = createCbrTree({load:async () => ({id:'c', label:'子', ...resolve(maternal),
    family:{ancestors:[[{id:'father'}]], mother:[{id:'mother'}]}})});
  await tree.open('c',{view:{},fits:()=>false,update() {}});
  assert.equal(tree.project().people['cbr:c'].rank,'');
});

test('inscription priority is independent of input order and does not settle conflicting stones', () => {
  const history = rankAssertion('text','father',4,false);
  const stone = rankAssertion('stone','father',2,true);
  assert.equal(resolve(history,stone).birth_order.ordinal, 2);
  assert.equal(resolve(stone,history).birth_order.ordinal, 2);
  const split = resolve(history,stone,rankAssertion('second','father',3,true));
  assert.equal(split.birth_order, undefined);
  assert.equal(split.birth_order_variants.length, 3);
});
