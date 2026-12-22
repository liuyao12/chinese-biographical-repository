import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {catalogueCSV,dateLabel} from '../assets/banner-catalogue.js';

const {units,era_first_year:eras}=JSON.parse(readFileSync(new URL('../data/qing-banner-units.json',import.meta.url)));
const byId=id=>units.find(u=>u.id===id);
const all=units.flatMap(u=>u.holders);

test('volumes, parallel headings and additions are individually addressable',()=>{
  assert.equal(new Set(units.map(u=>u.id)).size,1401);
  assert.deepEqual(Array.from({length:28},(_,i)=>units.filter(u=>u.volume===i+2).length),
    [52,55,56,60,52,56,44,47,50,66,52,77,50,83,54,58,52,51,59,55,42,40,40,30,30,30,30,30]);
  assert.deepEqual(['佐領','管領','分管'].map(office=>units.filter(u=>u.office===office).length),[1272,77,52]);
  assert.equal(new Set(units.map(u=>u.banner+u.division)).size,32);
  assert.equal(units.filter(u=>u.title.includes('察哈爾參領續增')).length,6);
  assert.equal(all.length,13554);
});

test('all names, dates and variant readings resolve in the same fixed passage',()=>{
  for(const u of units) {
    assert.equal(u.revision,u.volume<=18?575851:575855);
    const chars=Array.from(u.text);
    assert.ok(u.holders.length);
    for(const [i,x] of u.holders.entries()) {
      assert.ok(x.name && x.at>(u.holders[i-1]?.at??-1),u.id);
      const atName=chars.slice(i?u.holders[i-1].at:0,x.at).join('');
      assert.ok(atName.includes(x.surface||x.name),u.id+' '+x.name);
      assert.match(chars.slice(x.at,x.at+8).join(''),/^(管理|管禮|兼管|署理|管其一|管一佐領|復職仍管此佐領)/u);
      if(x.returnTo) assert.equal(u.holders[x.returnTo-1].name,x.name);
      for(const k of ['start','end','precedingEvent']) {
        if(x[k]!=null) assert.ok(Number.isInteger(u.dates[x[k]].year),u.id);
      }
      if(x.start!=null && x.end!=null) assert.ok(u.dates[x.start].year<=u.dates[x.end].year);
      if(x.start!=null && u.dates[x.start].at<x.at) {
        const clause=chars.slice(u.dates[x.start].at,x.at).join('');
        assert.ok(clause.includes(x.surface||x.name),u.id+' '+x.name);
        assert.doesNotMatch(clause,/管理|兼管|署理|管禮|管其一/u);
      }
    }
    for(const d of u.dates) {
      assert.equal(chars.slice(d.at,d.at+Array.from(d.text).length).join(''),d.text);
      if(d.year===null) {
        assert.equal(d.text,'崇徳九年');
        assert.ok(d.issue);
        continue;
      }
      const digits='〇一二三四五六七八九';
      const num=d.text.match(/[元一二三四五六七八九十]+年$/u)[0].slice(0,-1);
      const [a,b]=num.split('十');
      const n=num==='元'?1:b===undefined?digits.indexOf(a):(a?digits.indexOf(a):1)*10+digits.indexOf(b);
      assert.equal(d.year,eras[d.era]+n-1,u.id);
    }
    for(const a of u.annotations||[]) {
      assert.ok(u.text.slice(u.text.indexOf('〈謹')).includes(a.name));
      assert.ok(u.dates[a.date].year);
    }
  }
});

test('dates attach to the stated action, independently of adjacent appointments',()=>{
  const u=byId('bq-v2-044');
  assert.equal(u.dates[u.formation].year,1684);
  assert.deepEqual(u.holders.slice(0,3).map(x=>[x.name,u.dates[x.start]?.year,u.dates[x.end]?.year]),
    [['馬武',undefined,1709],['厄爾特',1709,1712],['馬齊',1712,undefined]]);
  assert.equal(dateLabel(u.dates[1]),'〔康熙〕四十八年');
  const v=byId('bq-v19-012');
  assert.equal(v.holders[0].reason,'革退');
  assert.equal(v.dates[v.holders[0].end].year,1637);
  assert.equal(v.holders[1].start,undefined);
  const reformed=byId('bq-v4-035');
  assert.deepEqual(reformed.holders.slice(3,6).map(x=>[x.name,reformed.dates[x.start]?.year]),
    [['圖喇',undefined],['圖喇',1716],['佛佑',undefined]]);
  const w=byId('bq-v23-040');
  assert.equal(w.holders[0].name,'王進忠');
  assert.equal(w.annotations[0].name,'王允成');
  assert.equal(byId('bq-15-4-1').holders[6].returnTo,5);
  assert.equal(byId('bq-14-2-7').holders.at(-1).surface,'竒勒炳阿');
});

test('download preserves empty personal dates and separately labelled formation years',()=>{
  const csv=catalogueCSV(units);
  assert.equal(csv.trimEnd().split('\r\n').length,all.length+1);
  assert.match(csv,/厄爾特.*四十八年","1709".*五十一年","1712".*二十三年","1684"/u);
  assert.match(csv,/馬武","馬武","","","","","","更代"/u);
});
