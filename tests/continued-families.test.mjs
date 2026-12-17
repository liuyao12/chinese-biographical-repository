import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = async id => JSON.parse(await readFile(
  new URL('../data/corpus/summaries/' + id + '.json', import.meta.url), 'utf8'));

test('虞世南 and 豆盧勣 retain their biological and adoptive fathers', async () => {
  for (const [child, father, adopter] of [
    ['frh_ly7_3h0_AAA', '虞荔', '虞寄'],
    ['6ua_1cr_x8t_AA', '豆盧永恩', '豆盧寧'],
    ['mod_lav_e9r_AAAAAA', '于宣道', '于宣敏']
  ]) {
    const {family} = await read(child);
    assert.deepEqual(family.ancestors[0].map(p => p.label), [father]);
    assert.deepEqual(family.adoptive_father.map(p => p.label), [adopter]);
  }
});

test('the epitaph age uses the death year and excludes the subsequent burial', async () => {
  for (const [id, date, birth] of [
    ['6ua_1cr_x8t_AAB', '大業六年四月三日', 568],
    ['32d_7b0_b7n_AB', '保定四年闰十二月十九日', 504],
    ['m6g_q90_4ks_AAAA', '显庆元年十月三日', 579],
  ]) {
    const {life} = await read(id);
    assert.equal(life.death[0].source_date, date);
    assert.equal(life.birth[0].status, 'editorial_derivation');
    assert.ok(life.birth[0].year_label.includes(String(birth)));
  }
});

test('both sides of the Pei family have the same registered father', async () => {
  const [li, kai] = await Promise.all(['rkt_eme_zs3_BB', 'rkt_eme_zs3_BA'].map(read));
  for (const p of [li, kai]) {
    assert.equal(p.family.ancestors[0][0].id, 'rkt_eme_zs3_B');
    assert.equal(p.family.ancestors[0][0].label, '裴徽');
  }
});
