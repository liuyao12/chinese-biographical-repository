import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {toTreePerson} from '../assets/jiapu/layout/cbr-tree.js';
import {namesAt,personAt,rulerX,rulerYear,nextYear} from '../assets/jiapu-as-of.js';
import {honours} from '../scripts/timeline_history.mjs';
import {profilePanel} from '../assets/jiapu-profile-panel.js';

function load(id) {
  const profile = timelineProfile(JSON.parse(readFileSync(new URL('../data/corpus/summaries/'+id+'.json',import.meta.url),'utf8')));
  const p = toTreePerson(profile);
  return {profile,p,at:year => personAt(p,profile,year)};
}
test('the dated title and name change together, and restoring the default leaves the source untouched', () => {
  const {p,profile,at} = load('qwt_zhw_3ki_AИΨK');
  assert.deepEqual([676,677,690,698,706].map(y=>[at(y).title,at(y).firstname]),
    [['周王','顯'],['英王','哲'],['廬陵王','哲'],['[周]太子','顯'],['皇帝','顯']]);
  assert.equal(at(677).addendum,'');
  assert.equal(at(null),p);
  assert.equal(profile.name.ming,'顯');
  assert.equal(personAt({...p,firstname:'甲'},profile,677,{firstname:'甲'}).firstname,'甲');
});
test('name, courtesy name, style and source order are independent', () => {
  const {at} = load('syn_jn4_wiu');
  assert.equal(at(524).firstname+at(524).addendum,'綜字世謙');
  assert.equal(at(525).firstname+at(525).addendum,'贊字德文');
  assert.equal(at(525).title,'丹陽王');
  const song = load('w44_xqc_lhx_AAAB');
  assert.equal(song.at(1101).firstname,'亶');
  assert.equal(song.at(1102).firstname,'桓');
  assert.equal(song.profile.name_changes[0].after.ming,'烜');
  const ming = load('i57_eql_nh7_DAAAA');
  assert.deepEqual([ming.at(1456).firstname,ming.at(1457).firstname],['見濬','見深']);
  const data = {name_periods:[
    {field:'hao',value:'甲',from:600,to:640},
    {field:'hao',value:'乙',from:640,to:null},
    {field:'hao',value:'丙',from:650,to:651}]};
  assert.deepEqual([599,600,640,650,651].map(y=>namesAt(data,y).hao),['','甲','乙','','乙']);
});
test('posthumous naming, grants and undated enfeoffments cannot start reigns or supply lifetime titles', () => {
  const {profile,at} = load('175_99c_b41_AA');
  assert.deepEqual(profile.timelineEvents.filter(e=>e.holdingMode).map(e=>[e.name,e.title,e.year]),
    [['追','元','266'],['追','司空公','267']]);
  assert.notEqual(at(267).title,'司空公');
  const raw = {id:'x',heading:'甲',titles:[{id:'t',person_id:'x',mode:'posthumous_enfeoffment',
    title:'某王',status:'source_attested',evidence:[{}]}]};
  const p = timelineProfile({...raw,posthumous_events:honours(raw,new Set(['x']))});
  assert.equal(p.timelineEvents.length,0);
  assert.match(profilePanel(p,'x',''),/追封某王/);
  assert.deepEqual(honours(raw,new Set(['y'])),[]);
});
test('drag, resize and keyboard coordinates agree across BCE without a year zero', () => {
  const l = {timelineStartYear:-70,timelineYearWidth:6,rulerOffset:43};
  for (const y of [-64,-1,1,4,64]) assert.equal(rulerYear(l,rulerX(l,y)),y);
  assert.equal(nextYear(-1,1),1);
  assert.equal(nextYear(1,-1),-1);
  assert.notEqual(rulerYear(l,rulerX(l,0)),0);
});
