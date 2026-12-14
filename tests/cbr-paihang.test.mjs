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
  for (const [id, count] of [['2b3_f0j_0m0',22],['6qq_rkp_x1d',14]]) {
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
  assert.equal((await read('6qq_rkp_x1d_B')).birth_order.ordinal_source.book_id, 'b-jiutangshu-076');
  assert.ok((await read('6qq_rkp_x1d_Θ')).birth_order.ordinal_source.jiapu_sample);
});

test('the complete Taizong roster mixes dated daughters and starts undated sisters near the first child', async () => {
  const id = '6qq_rkp_x1d';
  const tree = createCbrTree({load:async k => timelineProfile(await read(k))});
  await tree.open(id,{view:{}, fits:()=>false, update() {}});
  await tree.expand(id,{});
  const db = tree.project();
  const expected = (await read(id)).family.children.map(row => row.id);
  assert.deepEqual(expected.slice(7,10), [id+'_F',id+'_R','1o5_fbw_ps4']);
  for (const showTimeline of [false,true]) {
    const layout = calculateLayout(db,{rootId:treeId(id),showTimeline,collapsedNodes:[]});
    const children = layout.nodes.filter(n => n.id !== treeId(id) && !n.isSpouse).sort((a,b) => a.y-b.y);
    assert.deepEqual(children.map(n => db.people[n.id].cbrPersonId), expected);
    if (!showTimeline) continue;
    const years = children.map(n => n.timelineStartYear);
    assert.equal(years[8], 621);
    assert.equal(years[9], 628);
    assert.equal(years[15], years[0]);
    assert.ok(years.at(-1) <= 650);
  }
  assert.equal(db.people[treeId(id+'_N')].bYear, '');
  assert.deepEqual((await read(id+'_N')).life.birth, []);
});

test('late dated daughters precede the separate estimates even if an undated sister ranks first', () => {
  const people = {
    a:{gender:'female',rank:'一'}, b:{gender:'male',bYear:'611'},
    c:{gender:'female',rank:'二',bYear:'620'}, d:{gender:'male',bYear:'604'},
  };
  const groups = groupSiblingEntries(Object.keys(people).map(id=>({id})),people);
  assert.deepEqual(groups.map(g=>g.map(e=>e.id)), [['d','b','c'],['a']]);
});

test('the epitaph and dynastic history remain distinguishable when they disagree', async () => {
  const person = await read('tp8_bk2_zv1_D');
  assert.equal(person.birth_order, undefined);
  assert.deepEqual(person.birth_order_variants.map(x => [x.ordinal,x.paragraph_id]), [
    [2,'c-epitaph-duguxin-full:p001'],[4,'c-zhoushu-016-guanlong:dugu-sons-ranked']
  ]);
});
