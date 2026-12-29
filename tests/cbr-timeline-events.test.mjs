import assert from 'node:assert/strict';
import {test} from 'node:test';
import {calculateLayout} from '../assets/jiapu/layout/family-logic.js';
import {createCbrTree} from '../assets/jiapu/layout/cbr-tree.js';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {jiapuEventIndex} from '../assets/jiapu-event-index.js';
import {timelineName} from '../assets/cbr-family-timeline.js';

async function render(id, fields = {}) {
  const profile = timelineProfile({id, heading:'甲', family:{}, ...fields});
  const tree = createCbrTree({load:async () => profile});
  await tree.open(id, {view:{}, fits:()=>false, update() {}});
  const db = tree.project();
  const [node] = calculateLayout(db,{rootId:db.activeRootId,showTimeline:true,showSpouses:true,collapsedNodes:[]}).nodes;
  const marks = node.personalEventMarks.filter(mark => !mark.isUnderlay);
  return {profile, marks, reigns:marks.filter(mark => mark.name === '皇帝')};
}

test('all bundled reigns reach the chart with their original endpoints, including single-year accessions', async () => {
  const sources = new Set();
  for (const [id,[source,,events]] of Object.entries(jiapuEventIndex)) {
    assert(!sources.has(source), source);
    sources.add(source);
    for (const [name,start,end,,posthumous] of events) {
      assert(name && Number.isInteger(start) && Number.isInteger(end) && start && end && start <= end, id);
      if (posthumous) assert.equal(name,'追',id);
    }
    const {reigns} = await render(id);
    assert.deepEqual(reigns.map(m => [m.startYear,m.endYear]),
      events.filter(([name]) => name === '皇帝').map(([,start,end]) => [start,end]), id);
    for (const mark of reigns) {
      assert.equal(mark.edgeColor, '#ffd400');
      assert.equal(mark.fillColor, 'rgba(255,228,119,0.72)');
      assert(mark.w > 0);
    }
  }
});

test('imperial honours, titles without dates and actual reigns remain distinct', async () => {
  const source = {heading:'蕭順之',name:{surname:'蕭',ming:'順之'}};
  const {profile, reigns} = await render('qvt_eq1_lcf_A',source);
  assert.equal(timelineName(profile),'蕭順之');
  assert(!profile.posthumousImperial);
  assert.equal(reigns.length,0);
  assert(!source.name.title);
  for (const id of ['7t3_isp_x7f','7t3_isp_x7f_A','qwt_zhw_3ki_AИΨI']) {
    const result = await render(id);
    assert(result.profile.posthumousImperial);
    assert.equal(result.reigns.length,0);
  }
  const unknown = await render('other', {name:{title:'皇帝'},title_holdings:[
    {id:'a',kind:'imperial_rank',title:'皇帝',mode:'posthumous_grant',start_year:500,end_year:501},
    {id:'b',kind:'imperial_rank',title:'尊號',start_year:501,end_year:502},
  ]});
  assert.equal(unknown.reigns.length,0);
  assert(!unknown.profile.posthumousImperial);
  const restored = await render('qwt_zhw_3ki_AИΨK');
  assert.deepEqual(restored.reigns.map(m => [m.startYear,m.endYear]), [[683,684],[705,710]]);
  const both = await render('tni_m8t_28z_O');
  assert(!both.profile.posthumousImperial);
  assert.equal(both.reigns.length,1);
});

test('Jiāpu colours, office points, consort transitions and dated sources survive projection', async () => {
  const yu = await render('qvt_eq1_lcf_AIJBAZ');
  assert.equal(yu.marks.length,0); // no evidence for the six sample tenures
  const start=await render('sun_iqk_5jk_AAAD');
  assert.deepEqual(start.reigns.map(m=>[m.startYear,m.endYear]),[[264,264]]);
  const wu = await render('53v_rdd_jrj');
  assert.equal(wu.marks.find(mark => mark.name === '皇后').edgeColor,'#e9a85c');
  assert.equal(wu.marks.find(mark => mark.name === '皇太后').edgeColor,'#efbe85');
  assert.equal(wu.reigns[0].startYear,690);
  const xiao = await render('qvt_eq1_lcf_AIJBA');
  assert.equal(xiao.marks.length,0);
  const quan = await render('sun_iqk_5jk_AA',{title_holdings:[
    {id:'attested',title:'皇帝',kind:'imperial_rank',start_year:229,end_year:252}
  ]});
  assert.equal(quan.reigns.length,1);
  assert.equal(quan.profile.timelineEvents.find(e => e.name === '皇帝').cbrHoldingId,'attested');
  const qin = await render('ao3_0fy_d45_AAA');
  assert.equal(qin.reigns[0].startYear,-221);
  assert.equal(qin.profile.timelineEvents[0].passages[0],'c-shiji-006-shihuang:p021');
});
