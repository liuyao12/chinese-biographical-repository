import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {selectImages,subjects} from '../assets/portraits.js';
import {profileEmblem} from '../assets/profile-emblem.js';
import {portraitSources} from '../assets/portrait.js';

const rows = JSON.parse(await readFile(new URL('../data/portraits.json',import.meta.url),'utf8'));
test('every image has distinct source identifiers, per-file rights and safe external links',()=>{
  const seen = new Set(), hashes = new Set();
  for (const row of rows) {
    const key = (row.accession ? 'cma:' : 'commons:') + row.id;
    assert(!seen.has(key)); seen.add(key);
    assert(Number.isSafeInteger(row.id) && row.id>0);
    assert(['CC0','Public domain'].includes(row.license));
    assert(['painting','photo'].includes(row.kind));
    assert(row.title && row.group);
    for(const url of [row.preview,row.url,row.museum].filter(Boolean)){
      const link = new URL(url);
      assert.equal(link.protocol,'https:');
      assert(['upload.wikimedia.org','openaccess-cdn.clevelandart.org','www.clevelandart.org',
        'digitalarchive.npm.gov.tw','theme.npm.edu.tw','digicol.dpm.org.cn'].includes(link.hostname),url);
    }
    if (row.accession) {
      assert(row.museum && row.date);
      assert.equal(row.license,'CC0');
    } else {
      assert.match(row.sha1,/^[0-9a-f]{40}$/);
      assert(!hashes.has(row.sha1)); hashes.add(row.sha1);
      assert(row.revision && row.file);
    }
    for (const s of subjects(row)) assert.equal(s.status,'editorial_provisional');
  }
});
test('a link to a person preserves all catalogue witnesses and only reviewed frames enter the header',()=>{
  for(const id of new Set(rows.flatMap(subjects).map(s=>s.person))){
    const results=selectImages(rows,{person:id});
    const framed=results.filter(r=>subjects(r).some(s=>s.person===id && s.frame));
    assert(framed.length<=1);
    const header=profileEmblem(id);
    assert.equal(header.image,framed[0]?.preview||'');
    assert.equal(header.sources.length,results.length);
    assert(portraitSources(id).includes('portraits.html?person='+encodeURIComponent(id)));
  }
  assert.equal(profileEmblem('person-zeng-guofan').credit,'晚清攝影');
  assert.equal(profileEmblem('2jz_h0s_ytm_A').image,'');
  assert.equal(selectImages(rows,{person:'2jz_h0s_ytm_A'}).length,2);
  assert.equal(selectImages(rows,{person:'not-a-profile'}).length,0);
});
test('painting and photograph searches respect catalogue group, sitter and accession',()=>{
  assert.equal(selectImages(rows,{group:'至聖先賢半身像冊'}).length,120);
  assert.equal(selectImages(rows,{kind:'photo',search:'奕訢 Beato'}).length,2);
  assert.equal(selectImages(rows,{kind:'painting',search:'1969.31',person:'4yy_hhc_6f0_BCAAA'})[0].id,144689);
  assert(selectImages(rows,{kind:'linked'}).every(r=>r.person));
  assert(!selectImages(rows,{kind:'photo'}).some(r=>!r.date));
});
