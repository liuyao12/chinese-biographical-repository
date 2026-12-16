import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {directoryDeath, directoryName, directoryReading} from '../assets/directory-reading.js';
import {readings, witnesses} from '../assets/xiao-readings.js';
import {toTreePerson} from '../assets/jiapu/layout/cbr-tree.js';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {profilePanel} from '../assets/jiapu-profile-panel.js';

async function data(group, id) {
  return JSON.parse(await fs.readFile(new URL('../data/corpus/' + group + '/' + id + '.json', import.meta.url), 'utf8'));
}

test('each provisional reading has a CBR passage and each proposed year has a fixed witness', async () => {
  for (const [id, claim] of Object.entries(readings)) {
    const p = await data('profiles',id);
    const r = directoryReading(p);
    assert.equal(r?.id, id);
    assert.equal(r.source.paragraph_id, claim.paragraph);
    if (claim.year) {
      assert(Number.isSafeInteger(claim.year));
      assert(r.references.length > 0);
      for (const {revision,line,heading,page} of r.references) {
        assert(Number.isSafeInteger(revision) && revision > 0);
        assert(Number.isSafeInteger(line) && line > 0);
        assert(!heading || (heading > 0 && heading <= line));
        assert.match(page, /卷\d+$/u);
      }
    }
    for (const [,url] of r.studies || []) assert.equal(new URL(url).protocol, 'https:');
  }
  assert.deepEqual(new Set(Object.values(readings).flatMap(r => r.references || [])),new Set(Object.keys(witnesses)));
});

test('preserve dated records, unresolved choices, name changes and anonymous kin', async () => {
  const p = await data('profiles','qvt_eq1_lcf_AIJ');
  const r = directoryReading(p);
  assert.equal(directoryReading({...p, label:'蕭統母'}), null);
  assert.equal(directoryReading({...p, life_events:[]}), null);
  assert.equal(directoryDeath(r, [{year_label:'西元530年'}]), null);
  assert.equal(directoryDeath(r, [{choice:'unresolved'}]), null);
  assert.deepEqual(directoryName(r, {surname:'王'}), {surname:'王'});
  assert.deepEqual(directoryName(r, {ming:'贊'}), {ming:'贊'});
  const mother = Object.values(readings).find(v => v.label === '蕭坦之母');
  assert.equal(mother.year,499);
  assert.equal(mother.surname,undefined);
  assert.equal(readings.syn_jn4_wiu.year,undefined);
  assert.equal(readings.qvt_eq1_lcf_AE.year,undefined);
});

test('the single 蕭寶夤 profile keeps both reports and projects the preferred death year', async () => {
  const id = 'egx_xax_4ic_BCD';
  const p = await data('profiles', id);
  assert.equal(p.canonical_person_id, id);
  assert.equal(directoryReading(p).event, 'le-weishu010-baoyin-wangzhan');
  assert(p.life_events.some(e => e.date_expression === '中興二年'));
  assert.equal(toTreePerson(await data('summaries',id)).dYear,'530');
});

test('the chart and panel show personal names and reserve reigns for rulers', async () => {
  for (const [id,name,year,ruled] of [
    ['qvt_eq1_lcf_AIJ','統','531',false],['qvt_eq1_lcf_AI','衍','549',true],['qvt_eq1_lcf_A','順之','492',false]
  ]) {
    const p = timelineProfile(await data('summaries',id));
    const t = toTreePerson(p);
    assert.equal(t.surname, '蕭');
    assert.equal(t.firstname, name);
    assert.equal(t.dYear,year);
    assert.equal(t.events.some(e => e.name === '皇帝'),ruled);
    const html = profilePanel(p,id,'');
    assert(html.includes('蕭' + name));
    assert(!/追尊|Posthumous/.test(html));
  }
});
