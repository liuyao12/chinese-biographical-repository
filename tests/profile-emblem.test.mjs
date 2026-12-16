import assert from 'node:assert/strict';
import test from 'node:test';
import {profileEmblem} from '../assets/profile-emblem.js';
import {portraitHTML,portraitSources} from '../assets/portrait.js';

test('render a complete surname without assigning the label initial to the record', () => {
  assert.equal(profileEmblem('p','獨孤','藏').text,'獨孤');
  assert.equal(profileEmblem('p','萧','銳').text,'蕭');
  assert.equal(profileEmblem('p','','王玉龜（王建之大女）').kind,'label');
  assert.equal(profileEmblem('p','','獨孤信').text,'獨孤');
  assert.equal(profileEmblem('p','','某公主').text,'人');
  assert.equal(profileEmblem('p','','').kind,'unknown');
  assert.doesNotMatch(portraitHTML('p','<img>',''), /<img/);
});

test('portraits are keyed by CBR identity and distinguish the artwork from the subject', () => {
  const sample = profileEmblem('qwt_zhw_3ki_AИ','李','李世民');
  assert.match(sample.image,/TangTaizongP/);
  assert.equal(sample.sources.length,3);
  assert.match(portraitSources('qwt_zhw_3ki_AИ'),/明人繪/);
  assert.equal(profileEmblem('53v_rdd_jrj').credit,'清人繪');
  assert.match(profileEmblem('ce8_yhf_283_AAAAAA').credit,/傳唐/);
  assert.equal(profileEmblem('30f_010_724','楊','楊廣').image,'');
  assert.equal(profileEmblem('private','李','李世民').image,'');
  assert.equal(profileEmblem('constructor').image,'');
  const markup = portraitHTML('qwt_zhw_3ki_AИ','李','private note');
  assert.doesNotMatch(markup,/private note/);
  assert.match(markup,/referrerpolicy="no-referrer"/);
});
