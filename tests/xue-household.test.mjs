import {layoutBirth} from '../assets/cbr-timeline-events.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const summary = async id => JSON.parse(await fs.readFile(
  new URL('../data/corpus/summaries/' + id + '.json', import.meta.url), 'utf8'));
const ids = rows => (rows || []).map(r => r.id);

test('薛瓘兩支與武氏婚配分立，賜姓不改世系', async () => {
  const guan = await summary('u7b_5aq_5wa_AA');
  const [yi, xu, shao] = ids(guan.family.children);
  assert.deepEqual([yi, xu, shao], ['u7b_5aq_5wa_AAA', 'u7b_5aq_5wa_AAB', 'u7b_5aq_5wa_AAC']);
  const jian = await summary(shao + 'A');
  assert.equal(jian.name.ming, '崇簡');
  assert.deepEqual(jian.aliases, [{value:'崇簡', type:'zi'}]);
  assert.deepEqual(jian.name_changes.map(r => [r.year,r.before.surname,r.after.surname]), [[713,'薛','李']]);
  assert.match(jian.life.death[0].source_date, /九月廿三日$/u);
  assert.equal(jian.person_events.find(r => r.type === 'burial').year,726);
  const wife = await summary(ids(jian.family.spouses)[0]);
  assert.equal(wife.name.title, '方城縣主');
  assert.match(wife.life.death[0].source_date, /三月四日$/u);
  const sansi = await summary(wife.family.ancestors[0][0].id);
  assert.deepEqual(new Set(ids(sansi.family.children)), new Set([wife.id,'vfy_bek_4n1_B']));
  const taiping = await summary(ids(jian.family.mother)[0]);
  assert.deepEqual(new Set(ids(taiping.family.spouses)),new Set([shao,'vj9_8nt_v30']));
  const yun = await summary(xu + 'A');
  assert.equal(yun.name.ming, '崇允');
  assert.equal(yun.life.birth[0].basis.year,684);
  assert.equal(layoutBirth(yun),null);
  assert.match(yun.life.death[0].year_label,/738/u);
});
