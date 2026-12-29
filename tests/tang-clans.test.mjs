import {layoutBirth} from '../assets/cbr-timeline-events.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {recordedNaming} from '../assets/formal-title.js';

const read = async (id, type='summaries') => JSON.parse(await readFile(
  new URL('../data/corpus/'+type+'/'+id+'.json', import.meta.url), 'utf8'));

test('Dou Dan has separate birth, death and dated appointments', async () => {
  const id = 'r79_nmy_bv0_BAAC';
  const person = await read(id);
  assert.equal(person.name.title,'莘安公');
  assert.equal(person.birth_order.ordinal,3);
  assert.equal(person.life.birth[0].basis.year,581);
  assert.equal(layoutBirth(person),null);
  assert.match(person.life.death[0].year_label,/648/);
  assert.equal(person.life.death[0].source_date,'廿二年');
  assert.deepEqual(person.family.ancestors.map(row => row[0].label),['竇抗','竇榮定','竇善']);
  assert.deepEqual(person.person_events.filter(e => e.year === 630).map(e => e.title).sort(),
    ['大理卿','右領軍大將軍'].sort());
  const profile = await read(id,'profiles');
  assert.equal(recordedNaming(profile, '莘國公')?.title,'安');
  assert.equal(recordedNaming({...profile, occurrences:[]}, '莘國公'),null);
});

test('Fang adoption, Shangguan grandfather and the two named princesses stay distinct', async () => {
  const fang = await read('1mk_b23_h61_AAAA');
  assert.equal(fang.family.ancestors[0][0].label,'房熊');
  assert.equal(fang.family.adoptive_father[0].label,'房子貞');
  const shangguan = await read('oxl_n4y_fx3_AAA');
  assert.deepEqual(shangguan.family.ancestors.map(row => row[0].label),['上官庭芝','上官儀','上官弘']);
  const husband = await read('0zq_rbf_10d_AAAAB');
  assert.deepEqual(husband.family.spouses.map(row => row.id),['qwt_zhw_3ki_AИΘ']);
  const changle = await read('qwt_zhw_3ki_AИR');
  assert.ok(!changle.family.spouses.some(row => row.id === husband.id));
});
