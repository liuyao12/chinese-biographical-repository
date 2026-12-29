import {layoutBirth} from '../assets/cbr-timeline-events.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = async id => JSON.parse(await readFile(
  new URL('../data/corpus/summaries/' + id + '.json', import.meta.url), 'utf8'));

test('虞世南 and 豆盧勣 retain their biological and adoptive fathers', async () => {
  for (const [child, father, adopter] of [
    ['frh_ly7_3h0_AAA', '虞荔', '虞寄'],
    ['ihq_dec_98j_AAA', '豆盧永恩', '豆盧寧'],
    ['tig_euy_xnr_AFAAAAAAA', '于宣道', '于宣敏']
  ]) {
    const {family} = await read(child);
    assert.deepEqual(family.ancestors[0].map(p => p.label), [father]);
    assert.deepEqual(family.adoptive_father.map(p => p.label), [adopter]);
  }
});

test('the epitaph age uses the death year and excludes the subsequent burial', async () => {
  for (const [id, date, birth] of [
    ['ihq_dec_98j_AAAB', '大業六年四月三日', 568],
    ['vcz_cx7_88z_AAB', '保定四年闰十二月十九日', 504],
    ['m6g_q90_4ks_AAAA', '显庆元年十月三日', 579],
  ]) {
    const summary = await read(id);
    const {life} = summary;
    assert.equal(life.death[0].source_date, date);
    assert.equal(summary.life.birth[0].basis.year,birth);
    assert.equal(layoutBirth(summary),null);
  }
});

test('both sides of the Pei family have the same registered father', async () => {
  const [li, kai] = await Promise.all(['t4b_ak9_4nx_ABB', 't4b_ak9_4nx_ABA'].map(read));
  for (const p of [li, kai]) {
    assert.equal(p.family.ancestors[0][0].id, 't4b_ak9_4nx_AB');
    assert.equal(p.family.ancestors[0][0].label, '裴徽');
  }
});
