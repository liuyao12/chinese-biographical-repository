import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldValues} from '../assets/person-values.js';
import {summarizeNameComponents} from '../assets/name-components.js';
import {personCard} from '../assets/cbr-person.js';

const record = (id,ming,zi,former) => ({
  id, person_id:'p', work_id:'w-test', book_id:'b-test-001', chapter_id:'c-test-001',
  paragraph_id:'c-test-001:' + id, ming,
  aliases:[{type:'zi',value:zi},...(former ? [{type:'former_ming',value:former}] : [])],
});
const old = record('a','甲','一');
const next = record('b','乙','二','甲');
const timed = (r,from,to) => ({...r, value_periods:[{field:'ming',value:r.ming,from,to}]});

test('explicit former name orders the pair without dating it or replacing the default heading', () => {
  const records = [next,old];
  const before = JSON.stringify(records);
  const view = summarizeNameComponents(records);
  assert.deepEqual(view.conflicts,[]);
  assert.equal(view.changes[0].formerZi,'一');
  assert.equal(view.changes[0].laterZi,'二');
  assert.equal(view.names.ming,undefined);
  assert.equal(view.names.zi,undefined);
  assert.equal(fieldValues(records,'ming',600).value,null);
  const html = personCard({id:'p',label:'原有標籤',name_components:records},true);
  assert.match(html,/<h1>原有標籤<\/h1>/);
  assert.match(html,/person-name-change.*甲.*一.*乙.*二.*c-test-001%3Aa.*c-test-001%3Ab/);
  assert.equal(JSON.stringify(records),before);
});

test('unrelated people, unknown sequence, extra readings and contrary orders stay unresolved', () => {
  for (const rows of [
    [old,{...next,person_id:'other'}], [old,record('b','乙','二')],
    [old,next,record('c','丙','三')], [next,record('c','甲','一','乙')],
  ]) assert(summarizeNameComponents(rows).conflicts.some(c => c.field === 'ming'));
  const records = [old,next,record('c','甲','三')];
  assert(summarizeNameComponents(records).conflicts.some(c => c.field === 'zi'));
});

test('dated values use explicit historical boundaries, and leave undated claims available', () => {
  const a = timed(old,-10,1), b = timed(record('b','乙','一'),1,null);
  const rows = [b,a];
  assert.equal(fieldValues(rows,'ming',-1).value,'甲');
  assert.equal(fieldValues(rows,'ming',1).value,'乙');
  assert.equal(fieldValues(rows,'ming',-11).value,null);
  assert.equal(fieldValues(rows,'zi',1).value,null);
  assert.equal(fieldValues([timed(old,null,5)],'ming',1).value,null);
  assert.equal(fieldValues(rows,'ming').claims.length,2);
  assert.throws(()=>fieldValues(rows,'ming',0));
  assert.equal(summarizeNameComponents(rows).coreConflict,false);
  const overlap = [...rows,timed(record('c','丙','一'),1,3)];
  assert.equal(fieldValues(overlap,'ming',1).value,null);
  assert.equal(summarizeNameComponents(overlap).coreConflict,true);
  assert.equal(fieldValues(overlap,'ming',3).value,'乙');
});

test('multiple witnesses and unselected alternatives remain independent even with identical values', () => {
  const r = {...timed(old,5,8),component_alternatives:[{components:{ming:'丙'}}]};
  const result = fieldValues([r,{...r,id:'second'}],'ming',6);
  assert.deepEqual(result.claims.map(x=>x.value),['甲','丙','甲','丙']);
  assert.equal(result.active.length,2);
  assert.equal(result.value,'甲');
  assert.equal(result.claims[1].origin,r.component_alternatives[0]);
});
