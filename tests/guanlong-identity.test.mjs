import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const read = async file => JSON.parse(await readFile(new URL('../' + file, import.meta.url)));
const summary = id => read('data/corpus/summaries/' + id + '.json');

test('Guanlong consort and the Sui family trace to the same 宇文述', async () => {
  const fatherId = '3tg_ku8_ygx_AAAA';
  const [father, consort, huaji, ancestry, registry] = await Promise.all([
    summary(fatherId),
    summary('3tg_ku8_ygx_AAAAB'),
    summary('3tg_ku8_ygx_AAAAA'),
    read('corpus/xintangshu/079-yuwen-shu-identities.json'),
    read('registry/persons.json'),
  ]);
  assert.equal(father.name.surname, '宇文');
  assert.equal(father.name.ming, '述');
  assert.deepEqual(consort.family.ancestors[0].map(person => person.id), [fatherId]);
  assert.deepEqual(huaji.family.ancestors[0].map(person => person.id), [fatherId]);
  const [decision] = ancestry.decisions;
  assert.equal(decision.person_id, fatherId);
  assert.deepEqual(new Set(decision.evidence.map(source => source.work_id)),
    new Set(['w-jiutangshu', 'w-xintangshu', 'w-suishu']));
  assert.ok(!registry.persons.some(person => person.id === 'kfj_9ye_3pl'));
  for (const folder of ['exports/persons', 'data/corpus/profiles', 'data/corpus/summaries']) {
    await assert.rejects(access(new URL('../' + folder + '/kfj_9ye_3pl.json', import.meta.url)),
      { code: 'ENOENT' });
  }
});
