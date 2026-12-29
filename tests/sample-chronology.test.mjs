import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chronology, chronologyWitnesses} from '../assets/sample-chronology.js';
import {chronologyReading, editorialYear, chineseYearForDate} from '../assets/directory-reading.js';
import {publishedYear} from '../assets/jiapu/layout/cbr-tree.js';
import {profilePanel} from '../assets/jiapu-profile-panel.js';
import {layoutBirth,timelineProfile} from '../assets/cbr-timeline-events.js';
import {birthFromDeath,inclusiveBirthYear} from '../assets/person-life.js';

test('inclusive birth years require a death age and skip civil year zero',async()=>{
  const s=await data('summaries','qwt_zhw_3ki_AA');
  const {year,death_year,age}=s.life.birth[0].basis;
  assert.deepEqual([year,death_year,age],[589,626,38]);
  for(const key of ['death0','reported_age']) for(const ref of s.timeline_sources[key])
    assert(s.timeline_sources.birth0.some(r=>JSON.stringify(r)===JSON.stringify(ref)));
  assert.equal(inclusiveBirthYear(1,2),-1);
  assert.equal(inclusiveBirthYear(-1,1),-1);
  const life={birth:[],death:[],ages:[]};
  for(const report of [{era:'即位日'},{alternatives:[{age:37}]},{at:625}])
    assert.equal(birthFromDeath(life,{reported_age:{age,at:death_year,...report}},death_year),null);
});

test('the dated Xue epitaph and annal retain the variant biography', async () => {
  const id='okp_1tg_9jv_AAAA', s=await data('summaries',id);
  const p=await data('profiles',id), reading=chronologyReading(p);
  const {alternative}=s.life.death[0];
  assert.match(alternative.year_label,/683/);
  assert.equal(s.life.birth[0].basis.year,623);
  assert.equal(publishedYear(s.life.death),'684');
  assert(s.timeline_sources.death0.some(r=>r.paragraph_id===reading.paragraph && r.note));
  const event=p.life_events.find(e=>e.id===reading.event);
  assert(editorialYear(reading.death,[alternative],[event]));
  assert(!editorialYear(reading.death,[alternative],[{...event,id:'other'}]));
  assert(!editorialYear(reading.death,[alternative],[event,event]));
  assert(!editorialYear(reading.death,[{...alternative,choice:'unresolved'}],[event]));
});

async function data(group, id) {
  return JSON.parse(await fs.readFile(new URL('../data/corpus/' + group + '/' + id + '.json',import.meta.url),'utf8'));
}

test('each chronological reading identifies a person and a traceable witness', async () => {
  const used = new Set();
  for (const [id, claim] of Object.entries(chronology)) {
    const p = await data('profiles',id);
    const summary = await data('summaries',id);
    assert.equal(chronologyReading(p)?.source.paragraph_id,claim.paragraph,id);
    for (const field of ['birth','death','reported_age']) {
      const d = claim[field];
      if (!d) continue;
      assert(claim.event || d.study || d.references?.length, id);
      if (field==='reported_age') {
        assert(!('year' in d) && Number.isInteger(d.at) && d.age>0);
        assert.equal(summary.life.reported_age.age,d.age);
        assert(summary.timeline_sources.reported_age.length);
        const birth=summary.life.birth[0];
        if (birth) {
          assert.equal(birth.status,'confirmed_from_death_age',id);
          assert.equal(birth.basis.death_year,d.at,id);
          assert.equal(birth.basis.age,d.age,id);
          assert(summary.timeline_sources.birth0.length,id);
          assert.equal(layoutBirth(summary),null);
        } else assert(!summary.timeline_sources.birth0,id);
        if (d.alternatives || d.era?.includes('即位')) assert(!birth,id);
        if (!d.era) assert.equal(String(d.at),publishedYear(summary.life.death),id);
      } else {
        assert(Number.isSafeInteger(d.year) && d.year !== 0 && d.era);
        assert.equal(publishedYear(summary.life[field]),String(d.year),id);
      }
      for (const ref of [d,...(d.alternatives || [])].flatMap(x => x.references || [])) {
        used.add(ref);
        const [title,revision,line,heading] = chronologyWitnesses[ref];
        assert.match(title,/卷\d+[上下中]?$/u);
        assert(Number.isInteger(revision) && revision > 0);
        assert(Number.isInteger(line) && line > 0);
        if (heading) assert(heading > 0 && heading < line);
      }
      for (const link of [d.study?.[2],d.transcription].filter(Boolean)) {
        assert.equal(new URL(link).protocol,'https:');
      }
    }
  }
  assert.deepEqual(used,new Set(Object.keys(chronologyWitnesses)));
});

test('a changed witness, a dated field or an unresolved choice prevents projection', async () => {
  const p = await data('profiles','tp8_bk2_zv1');
  assert.match(chronologyReading(p).paragraph,/epitaph/);
  assert.equal(chronologyReading({...p,life_events:[]}),null);
  assert.equal(chronologyReading({...p,label:'獨孤信母'}),null);
  const {reported_age:birth} = chronologyReading(p);
  assert.equal(editorialYear({...birth,year:504},[]),null);
  assert.equal(editorialYear(birth,[{year_label:'西元505年'}]),null);
  assert.equal(editorialYear(birth,[{choice:'unresolved'}]),null);
  const panel=profilePanel(timelineProfile(await data('summaries',p.id)),p.id,'');
  assert.match(panel,/504 甲申/);
  assert.match(panel,/據卒年及卒時虛歲核定/);
  assert.doesNotMatch(panel,/約504/);
});

test('an inscription and later histories can disagree without losing the alternatives', () => {
  const {death,reported_age:birth} = chronology['qwt_zhw_3ki_AИA'];
  assert.match(death.study[0], /墓誌/);
  assert.deepEqual([death,...death.alternatives].map(d=>d.year),[643,644,645]);
  assert.equal(birth.at,626);
  assert.equal(birth.age,8);
  assert.equal(chronology['qvt_eq1_lcf_AIJ'].birth.year,501);
});

test('accession ages and conflicting annals remain reviewable', () => {
  const {reported_age:r} = chronology.qxk_set_wow;
  assert.deepEqual([r.at,r.age],[710,16]);
  assert.deepEqual([r.alternatives[0].at,r.alternatives[0].age],[714,17]);
  assert.equal(layoutBirth({life:{reported_age:r},timeline_sources:{reported_age:[{}]}}),null);
  const {death} = chronology['dad_b77_b38_C'];
  assert.equal(death.year,260);
  assert.equal(death.alternatives[0].year,237);
});

test('only the tree estimates a birth across the era boundary',()=>{
  const profile={life:{reported_age:{at:1,age:2,era:'即位'}},timeline_sources:{reported_age:[{paragraph_id:'p'}]}};
  assert.equal(layoutBirth(profile).year,-1);
  assert.equal(layoutBirth({...profile,timeline_sources:{}}),null);
  assert.equal(layoutBirth({...profile,life:{...profile.life,birth:[{choice:'unresolved'}]}}),null);
  assert.equal(publishedYear(timelineProfile(profile).life.birth),'-1');
  assert.equal(profile.life.birth,undefined);
  assert.equal(profile.timeline_sources.birth0,undefined);
});

test('modern dates use the lunar year, retaining Gregorian evidence', () => {
  const {birth,death} = chronology['qpj_a5j_hdv_A'];
  assert.match(editorialYear(birth,[]).year_label,/中國曆年/);
  assert.equal(editorialYear(death,[]).year_label,'西元1967年（中國曆年）');
  assert.match(death.study[1],/人民日報/);
});

test('Gregorian cases cite their boundaries and project the same year on the tree', async () => {
  assert.equal(chineseYearForDate('1951-02-05','1951-02-06'),1950);
  assert.equal(chineseYearForDate('1951-02-06','1951-02-06'),1951);
  for (const d of ['1951','1951-02-29','1952-01-01']) assert.equal(chineseYearForDate(d,'1951-02-06'),null);
  for (const [id,year,phrase] of [['qpj_a5j_hdv','1950 庚寅','年六十八歲'], ['qpj_a5j_hdv_A','1967 丁未','年六十二歲']]) {
    const {death} = chronology[id];
    assert.equal(chineseYearForDate(death.gregorian,death.newYear),death.year);
    assert.equal(editorialYear({...death,year:death.year+1},[]),null);
    const html = profilePanel(timelineProfile(await data('summaries',id)),id,'');
    assert(html.includes(year));
    assert(html.includes(phrase));
    assert.doesNotMatch(html,/虛歲|西元|19\d\d年/);
  }
});
