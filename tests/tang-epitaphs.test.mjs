import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {timelineProfile} from '../assets/cbr-timeline-events.js';
import {toTreePerson} from '../assets/jiapu/layout/cbr-tree.js';
import {treeOrigin} from '../assets/jiapu-places.js';
import {eventColor,eventGroup,eventTimeline,profileRows} from '../assets/jiapu-profile-events.js';
import {dateDetail,vitalDate} from '../assets/event-date.js';
import {lifetimeTitle,personAt} from '../assets/jiapu-as-of.js';
import {formalTitle} from '../assets/formal-title.js';

const root = 'qwt_zhw_3ki_A';
const read = async file => JSON.parse(await readFile(new URL('../data/corpus/'+file+'.json',import.meta.url),'utf8'));
const load = async suffix => timelineProfile(await read('summaries/'+root+suffix));

test('subyear dates follow the exact event and preserve the calendar of the witness',async () => {
  const emperor = await load('И'), p = toTreePerson(emperor);
  assert.deepEqual(profileRows(p,emperor).filter(r=>r.when).map(r=>[r.when,r.label]),[
    ['十二月戊午','生'],['三月','趙國公'],['六月庚辰','秦王'],['六月甲子','皇太子'],
    ['八月癸亥','皇帝'],['五月己巳','卒']]);
  assert.equal(vitalDate({...p,dYear:'650'},emperor,'death'),'');
  assert.equal(vitalDate({...p,bDate:'正月'},emperor,'birth'),'正月');
  assert.equal(dateDetail('泰和六年閏月丙寅朔十二日丁丑'),'閏月丙寅朔十二日丁丑');
  assert.equal(dateDetail('某年閏四月'),'閏四月');
  assert.equal(dateDetail('六月甲戌朔'),'六月甲戌朔');
  assert.equal(dateDetail('圍趙十月而下之'),'');
  assert.equal(dateDetail('據五月卒齡推算'),'');
  const changle = await load('ИR');
  const rows = profileRows(toTreePerson(changle),changle);
  assert.deepEqual(rows.map(r=>[r.start,r.when,r.label]),[
    [621,'','生'],[633,'','與長孫沖成婚'],[643,'八月十日','卒']]);
  for (const id of ['2mj_6rl_6xs','q7m_r8k_2vn_ABAEB']) {
    const profile = timelineProfile(await read('summaries/'+id));
    const wedding = profileRows(toTreePerson(profile),profile).find(r=>r.start===562 && r.label.endsWith('成婚'));
    assert.equal(wedding.when,'七月己丑');
    assert.equal(wedding.evidence[0].paragraph_id,'c-chenshu-003-wang-empress-marriage-annal:p001');
  }
});

test('inscriptions distinguish direct county claims from inherited ones',async () => {
  const index = await read('person-places');
  for (const suffix of ['ИF','ИO','ИR']) {
    assert.deepEqual(treeOrigin(await load(suffix),index),{hometown:['隴西狄道'],inferredFrom:null});
  }
  assert.deepEqual(treeOrigin(await load('И'),index),{hometown:['隴西狄道'],inferredFrom:root});
  assert.deepEqual(treeOrigin(await load('CA'),index),{hometown:['隴西成紀'],inferredFrom:null});
  assert.deepEqual(index.origins[root].places,['隴西成紀']);
  assert.deepEqual(index.addresses[root].ancestral_origin,['隴西狄道']);
});

test('the epitaph death and later honour do not create a reign or erase the annal',async () => {
  const zhen = await load('ИF'), p = toTreePerson(zhen);
  assert.deepEqual([p.bYear,p.dYear],['625','686']);
  assert.equal(zhen.timeline_sources.death0[0].paragraph_id,'c-epitaph-lizhen-excerpts:p000');
  assert.match(zhen.timeline_sources.death0[1].note,/688/);
  assert.equal(personAt(p,zhen,716).title,'[唐]越王');
  assert.equal(personAt(p,zhen,717).title,'[唐]越敬王');
  assert.match(eventTimeline(p,zhen),/丙戌<\/span><span>六十二歲/);
  assert(!p.events.some(e=>e.name==='皇帝'));
  assert.equal((await load('ИB')).name.title,'濮恭王');
  assert.equal((await load('ИA')).name.title,'恆山愍王');
  const shi = title => ({mode:'posthumous_naming',title});
  assert.equal(formalTitle('越敬王',[shi('敬王')]),null);
  assert.equal(formalTitle('越王',[shi('敬侯')]),null);
  assert.equal(formalTitle('越王',[shi('敬'),shi('恭')]),null);
});

test('a chip identifies a shared rank without absorbing other kinds of events',async () => {
  for (const name of ['親王','亲王','秦王','王']) assert.equal(eventGroup({name}),'王');
  for (const name of ['國公','国公']) assert.equal(eventGroup({name}),'國公');
  for (const name of ['郡王','郡公','公']) assert.equal(eventGroup({name}),name);
  assert.deepEqual(['太子','王','親王','郡王','國公','郡公'].map(name=>eventColor({name})),
    ['#29c2b8','#70e1d9','#70e1d9','#a2ebe6','#a4c9e8','#c9e0f2']);
  for (const name of ['攝政王','公主','入嗣沂王','皇帝','太子']) assert.equal(eventGroup({name}),name);
  assert.equal(eventGroup({name:'王',posthumous:true}),null);
  const hong = await load('ИΨI'), prince = toTreePerson(hong);
  assert.equal(lifetimeTitle(prince,hong),'太子');
  assert.doesNotMatch(personAt(prince,hong,700).title,/皇帝/);
  assert.match(eventTimeline(prince,hong),/jp-honour[^>]*>孝敬皇帝/);
  const profile = await load('И'), html = eventTimeline(toTreePerson(profile),profile);
  assert.match(html,/data-band="王"[^>]*>秦王<\/button>/);
  assert.doesNotMatch(html,/為秦王/);
  assert.match(html,/data-band="太子"[^>]*>皇太子<\/button>/);
  assert.match(html,/data-band="皇帝"[^>]*>皇帝<\/button>/);
  assert.match(html,/八月癸亥<\/span><button [^>]*data-band="皇帝"/);
  assert.doesNotMatch(html,/626–|618–|終期待考/);
  assert.doesNotMatch(html,/立為|即<|<\/button>位/);
});
