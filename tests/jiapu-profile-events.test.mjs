import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {profileRows,eventTimeline} from '../assets/jiapu-profile-events.js';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {toTreePerson} from '../assets/jiapu/layout/cbr-tree.js';

function timeline(id) {
  const profile = timelineProfile(JSON.parse(readFileSync(new URL('../data/corpus/summaries/'+id+'.json',import.meta.url),'utf8')));
  const p = toTreePerson(profile);
  return {rows:profileRows(p,profile),html:eventTimeline(p,profile)};
}
test('profile timeline shows every transition, including the intermediate name in one year', () => {
  const {rows,html} = timeline('w44_xqc_lhx_AAAB');
  assert.deepEqual(rows.filter(r=>r.start===1102).map(r=>r.label),['二月甲午，改名烜','十一月丁亥，又改名桓']);
  assert.match(html,/<ol>.*data-at-year="1102".*二月甲午，改名烜.*十一月丁亥，又改名桓.*<\/ol>/);
  const xiao = timeline('syn_jn4_wiu');
  assert.equal(xiao.rows.filter(r=>r.label.includes('改名')).length,1);
  assert.match(xiao.html,/改名贊，字德文.*原稱綜 字世謙/);
  assert.match(xiao.html,/xiaozong-wangtai%3Ap004/);
});
test('dated and undated former names, lifetime events and honours stay distinct', () => {
  assert.deepEqual(timeline('175_99c_b41_AA').rows.map(r=>[r.start,r.label]),
    [[266,'卒'],[266,'諡元'],[267,'贈司空公']]);
  assert.deepEqual(timeline('q7m_r8k_2vn_ABAE').rows.map(r=>[r.start,r.label]),
    [[513,'生'],[575,'卒'],[584,'改葬'],[null,'諡恭子']]);
  const confirmed=timeline('q7m_r8k_2vn_ABAE').rows[0];
  assert(!confirmed.derived && confirmed.evidence.length);
  assert.match(confirmed.note,/卒時虛歲/);
  assert(timeline('tp8_bk2_zv1').rows.some(r=>r.label === '初名如願，後改為信' && r.start===null));
  assert(timeline('fum_370_iq6_AAAA').rows.some(r=>r.label==='本字元休，後改為延慶' && r.start===null));
});
test('an occasion and change are a single notice with a cycle, Chinese age and verifiable witnesses', () => {
  const {rows,html} = timeline('qwt_zhw_3ki_AИΨK');
  assert.deepEqual(rows.filter(r=>r.start===677).map(r=>r.label),['八月，徙封英王，改名哲']);
  assert.match(html,/677<\/button><span>丁丑<\/span><span>二十二歲/);
  assert.match(html,/oldid=14175188/);
  assert.match(html,/oldid=14168885/);
  assert(rows.every(r=>r.evidence?.length));
  assert.match(timeline('tp8_bk2_zv1').html,/epitaph-duguxin-full%3Ap001/);
  const local = profileRows({bYear:'650'}, {life:{birth:[{year_label:'656'}]},timeline_sources:{birth0:[{}]}});
  assert(!local[0].evidence);
});
test('a roll identifying the prince is distinct from the cited renaming in his biography', () => {
  const {rows,html} = timeline('qwt_zhw_3ki_AИΨA');
  assert.deepEqual(rows.filter(r=>r.start===672||r.start===674).map(r=>r.label),['徙封雍王，改名德','復名賢']);
  assert.match(html,/oldid=14168923/);
  assert.match(timeline('qwt_zhw_3ki_AИΨI').html,/異說.*653.*655/);
});
test('local events and bounded style periods sort with historical years and escape display text', () => {
  const p = {events:[{name:'<local>',title:'<local>',startYear:3,endYear:4}]};
  const profile = {name_periods:[{from:-4,to:1,field:'hao',value:'甲'}]};
  const rows = profileRows(p,profile);
  assert.deepEqual(rows.map(r=>[r.start,r.end]),[[-4,-1],[3,4]]);
  const html = eventTimeline(p,profile);
  assert.match(html,/號甲.*&lt;local&gt;/);
  assert.doesNotMatch(html,/<local>/);
});
