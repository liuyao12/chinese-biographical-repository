import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {catalogueCSV,dateLabel,evidenceCSV,evidenceKinds,termDate,prior,readings,readingKinds} from '../assets/banner-catalogue.js';
import zh from '../assets/discovery-locale.js';

const register=JSON.parse(readFileSync(new URL('../data/qing-banner-units.json',import.meta.url)));
const {units,era_first_year:eras,references}=register;
const byId=id=>units.find(u=>u.id===id);
const all=units.flatMap(u=>u.holders);

test('volumes, parallel headings and additions are individually addressable',()=>{
  assert.equal(new Set(units.map(u=>u.id)).size,1401);
  assert.deepEqual(Array.from({length:28},(_,i)=>units.filter(u=>u.volume===i+2).length),
    [52,55,56,60,52,56,44,47,50,66,52,77,50,83,54,58,52,51,59,55,42,40,40,30,30,30,30,30]);
  assert.deepEqual(['佐領','管領','分管'].map(office=>units.filter(u=>u.office===office).length),[1272,77,52]);
  assert.equal(new Set(units.map(u=>u.banner+u.division)).size,32);
  assert.equal(units.filter(u=>u.title.includes('察哈爾參領續增')).length,6);
  assert.equal(all.length,13566);
});

test('all names, dates and variant readings resolve in the same fixed passage',()=>{
  for(const u of units) {
    assert.equal(u.revision,u.volume<=18?575851:575855);
    const chars=Array.from(u.text);
    assert.ok(u.holders.length);
    for(const [i,x] of u.holders.entries()) {
      const joint=u.id==='bq-v15-026'&&i===3;
      assert.ok(x.name && (joint?x.at===u.holders[2].at:x.at>(u.holders[i-1]?.at??-1)),u.id);
      const atName=chars.slice(i?u.holders[joint?1:i-1].at:0,x.at).join('');
      assert.ok(atName.includes(x.surface||x.name),u.id+' '+x.name);
      if(x.sequence==='gap') assert.ok(atName.endsWith('遞管至'+x.name));
      else assert.match(chars.slice(x.at,x.at+8).join(''),/^(管理|管禮|兼管|兼理|署理|管其一|管一佐領|復職仍管此佐領|專管|各管半箇)/u);
      if(x.returnTo) assert.equal(u.holders[x.returnTo-1].name,x.name);
      for(const k of ['start','end','precedingEvent']) {
        if(x[k]!=null) assert.ok(Number.isInteger(u.dates[x[k]].year),u.id);
      }
      if(x.start!=null && x.end!=null) assert.ok(u.dates[x.start].year<=u.dates[x.end].year);
      if(x.start!=null && u.dates[x.start].at<x.at) {
        const clause=chars.slice(u.dates[x.start].at,x.at).join('');
        assert.ok(clause.includes(x.surface||x.name),u.id+' '+x.name);
        assert.doesNotMatch(clause,/管理|兼管|兼理|署理|管禮|管其一/u);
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
  const csv=catalogueCSV(register);
  assert.equal(csv.trimEnd().split('\r\n').length,all.length+1);
  assert.match(csv,/厄爾特.*四十八年","1709".*五十一年","1712".*二十三年","1684"/u);
  assert.match(csv,/馬武","馬武","","","","","","更代"/u);
});

test('source notes resolve to cited records and retain calendar and event distinctions',()=>{
  const used=new Set();
  const dated={start:0,end:0};
  for(const u of units) for(const x of u.holders) {
    for(const e of x.evidence||[]) {
      const r=references[e.ref];
      used.add(e.ref);
      assert.ok(r && r.title && zh[evidenceKinds[e.kind]] && e.note,u.id);
      if(e.ref.startsWith('冊')) {
        const row=Number(e.ref.slice(1));
        assert.ok(row>=1 && row<=42 && u.volume===23 && e.kind==='office');
        assert.equal(r.year,1729);
        assert.equal(r.url,'https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/94417df7-e424-47aa-b1b9-e88b39c1167b/content#page='+(row<=35?27:28));
        assert.ok(r.title.includes('185058-'+e.ref.slice(1)));
      } else if(e.ref.startsWith('祖')) {
        assert.equal(e.ref,'祖8-'+r.year);
        assert.ok([1622,1623].includes(r.year) && r.title.includes('太祖高皇帝實錄'));
        assert.equal(r.url,'https://zh.wikisource.org/w/index.php?oldid=11118799');
      } else if(e.ref.startsWith('太')) {
        const id={11:9458582,12:9458583,13:9458887,20:9458947,21:9458978,22:9458982,24:9458889,
          28:9458933,36:9458918,40:9458963,55:9458911,56:9458921,57:9458924,64:9458893,65:9458897}[e.ref.slice(1)];
        assert.ok(id && r.title.includes('太宗文皇帝實錄'));
        const volume=Number(e.ref.slice(1));
        const digits='〇一二三四五六七八九';
        const tens=Math.floor(volume/10);
        const label=(tens===1?'':digits[tens])+'十'+(volume%10?digits[volume%10]:'');
        assert.ok(r.title.includes('卷'+label+' ·'),e.ref);
        assert.equal(r.url,'https://zh.wikisource.org/w/index.php?oldid='+id);
      } else {
        assert.match(r.url,/^https:\/\/(github\.com\/garychowcmu\/daizhigev20\/blob\/[a-f0-9]{40}\/.+#L\d+|catalog\.digitalarchives\.tw\/item\/.+\.html)$/u);
      }
      const digits='〇一二三四五六七八九';
      const num=r.text.slice(2,-1);
      const [a,b]=num.split('十');
      const n=num==='元'?1:b===undefined?digits.indexOf(a):(a?digits.indexOf(a):1)*10+digits.indexOf(b);
      assert.equal(r.year,eras[r.text.slice(0,2)]+n-1,e.ref);
      if(e.kind==='death') assert.ok(['故','軍前病故','陣亡','出征陣亡','従征陣亡'].includes(x.reason));
    }
    for(const key of ['start','end']) {
      const d=termDate(u,x,key,references);
      if(d) dated[key]++;
      if(d?.url) assert.ok(x.evidence.some(e=>references[e.ref]===d &&
        (e.kind===key || (key==='end' && e.kind==='death'))));
    }
  }
  assert.equal(used.size,Object.keys(references).length);
  assert.deepEqual(dated,{start:113,end:95});
});

test('external dates stay with the identified branch and term',()=>{
  const span=(id,n)=>{
    const u=byId('bq-v'+id);
    return ['start','end'].map(k=>termDate(u,u.holders[n-1],k,references)?.year);
  };
  const undated=[undefined,undefined];
  assert.deepEqual(span('6-001',1),[undefined,1623]);
  assert.deepEqual(span('6-001',2),undated);
  assert.deepEqual(span('6-001',3),[undefined,1650]);
  assert.deepEqual(span('6-001',4),[1651,1678]);
  assert.deepEqual(readings(byId('bq-v6-001').holders[3]).map(v=>v.form),['伊理布','宜理布']);
  assert.deepEqual(span('6-001',5),undated);
  assert.deepEqual(span('2-045',4),[1664,undefined]);
  assert.deepEqual(span('2-045',5),[undefined,1704]);
  assert.deepEqual(span('2-046',1),[1672,undefined]);
  assert.deepEqual(span('19-019',7),undated);
  assert.deepEqual(span('19-019',8),undated);
  assert.deepEqual(span('9-001',3),[undefined,1661]);
  assert.deepEqual(span('6-020',2),[undefined,1661]);
  assert.deepEqual(span('6-020',3),undated);
  assert.deepEqual(span('27-029',2),[1649,undefined]);
  assert.deepEqual(span('3-024',1),[1624,1634]);
  assert.deepEqual(span('3-002',17),[1780,1793]);
  assert.deepEqual(span('22-025',6),[1686,undefined]);
  assert.deepEqual(span('25-024',1),undated);
  assert.deepEqual(span('22-013',4),[1695,undefined]);
  assert.deepEqual(span('22-029',10),undated);
  assert.deepEqual(span('16-009',3),undated);
  assert.deepEqual(span('16-031',1),[undefined,1699]);
  assert.deepEqual(span('27-011',1),[1642,undefined]);
  assert.deepEqual(span('27-012',1),undated);
  assert.deepEqual(span('27-027',3),undated);
  assert.deepEqual(span('16-029',7),[1713,1757]);
  assert.deepEqual(span('15-026',11),undated);
  assert.deepEqual(span('2-012',9),[1725,1731]);
  assert.deepEqual(span('2-008',6),undated);
  assert.deepEqual(span('7-023',6),[1744,1785]);
  assert.deepEqual(span('6-017',10),undated);
  assert.deepEqual(span('13-012',3),[undefined,1702]);
  assert.deepEqual(span('13-012',5),undated);
  assert.deepEqual(span('6-006',3),[1634,1657]);
  assert.deepEqual(span('6-006',4),undated);
  assert.deepEqual(span('6-006',1),[undefined,1621]);
  assert.deepEqual(span('6-006',2),[undefined,1627]);
  assert.deepEqual(span('13-032',1),[undefined,1631]);
  assert.deepEqual(span('13-032',2),[undefined,1634]);
  assert.deepEqual(span('13-032',3),[1634,undefined]);
  assert.deepEqual(span('14-036',3),undated);
  assert.deepEqual(span('14-036',6),[undefined,1635]);
  assert.deepEqual(span('14-046',1),[undefined,1632]);
  assert.deepEqual(span('14-046',2),[1633,1651]);
  assert.deepEqual(span('4-042',9),undated);
  assert.deepEqual(span('12-023',2),[undefined,1637]);
  assert.deepEqual(span('16-005',2),undated);
  assert.deepEqual(readings(byId('bq-v13-032').holders[2]).map(v=>v.form),['傅喀蟾','富哈禪','富喀禪','福喀禪']);
  assert.deepEqual(span('23-033',4),[1662,undefined]);
  assert.deepEqual(span('23-001',4),undated);
  assert.deepEqual(span('28-001',1),[1640,undefined]);
  const u=byId('bq-v28-001');
  assert.equal(u.dates[u.formation].year,1634);
  assert.equal(all.filter(x=>x.evidence?.some(e=>e.ref.startsWith('冊'))).length,34);
  assert.ok(!all.filter(x=>x.name==='金繼祖').some(x=>x.evidence?.some(e=>e.ref==='冊032')));
  for(const unit of units) for(const x of unit.holders) {
    const start=termDate(unit,x,'start',references)?.year;
    const end=termDate(unit,x,'end',references)?.year;
    if(start && end) assert.ok(start<=end,unit.id);
    for(const e of x.evidence||[]) if(e.kind==='office') {
      const year=references[e.ref].year;
      assert.ok((!start || start<=year) && (!end || year<=end),unit.id);
    }
  }
});

test('kinship and name forms resolve within their specific term and witness',()=>{
  for(const u of units) {
    assert.ok(Number.isInteger(u.volumeRevision));
    const chars=Array.from(u.text);
    for(const [i,x] of u.holders.entries()) {
      for(const v of readings(x)) {
        assert.ok(zh[readingKinds[v.kind]] && v.form);
        if(v.at!=null) assert.equal(chars.slice(v.at,v.at+Array.from(v.form).length).join(''),v.form);
      }
      if(x.relation) {
        const {to,at,word}=x.relation;
        assert.ok(to<=i && at>=u.holders[to-1].at && at<x.at,u.id);
        assert.equal(prior(u,i).n,to);
        assert.equal(chars.slice(at,at+Array.from(word).length).join(''),word,u.id);
      }
      if(x.still!=null) assert.ok(x.at<u.dates[x.still].at && u.dates[x.still].at<x.continuedAt);
      if(x.inaugural!=null) {
        assert.equal(i,0);
        assert.equal(x.inaugural,u.formation);
        assert.equal(termDate(u,x,'start',references),undefined);
      }
    }
  }
  assert.equal(all.filter(x=>x.relation).length,5226);
  assert.equal(prior(byId('bq-v14-036'),2).name,'夸三');
  assert.equal(prior(byId('bq-v14-036'),3).name,'李三');
  assert.equal(prior(byId('bq-v21-015'),9).name,'額爾追');
  assert.equal(byId('bq-v21-015').holders[9].relation.word,'次子');
  assert.equal(byId('bq-v2-001').holders[8].relation,undefined);
  assert.equal(byId('bq-v25-014').holders[3].readings[0].form,'王興任');
});

test('separate appointments, vacancy reports, nominations and rejected removals',()=>{
  const year=(id,j,k)=>termDate(byId(id),byId(id).holders[j-1],k,references)?.year;
  assert.equal(year('bq-v23-007',6,'start'),1727);
  assert.equal(year('bq-v23-007',10,'start'),undefined);
  assert.equal(year('bq-v23-007',2,'end'),undefined);
  assert.equal(year('bq-v4-039',1,'end'),undefined);
  assert.equal(year('bq-v3-003',13,'end'),undefined);
  assert.equal(year('bq-v3-003',14,'start'),undefined);
  assert.equal(year('bq-v23-039',6,'start'),undefined);
  assert.equal(year('bq-v23-039',6,'end'),1753);
  assert.equal(year('bq-v21-049',13,'start'),1758);
  assert.equal(year('bq-v4-006',3,'end'),1720);
  assert.equal(year('bq-v11-014',3,'end'),1683);
  assert.equal(year('bq-v4-009',5,'end'),1683);
  assert.equal(year('bq-v2-005',3,'end'),undefined);
  assert.equal(year('bq-v3-017',14,'end'),1776);
  assert.equal(year('bq-v3-017',15,'start'),1776);
  assert.equal(byId('bq-v3-017').holders[4].returnTo,3);
  assert.equal(byId('bq-v11-036').holders[9].returnTo,8);
  const csv=evidenceCSV(register);
  assert.equal(csv.trimEnd().split('\r\n').length,1+all.flatMap(x=>x.evidence||[]).length);
  assert.match(csv,/1727.*李泂徳.*185058-004/u);
  assert.match(csv,/1683.*奉旨留任.*索額圖/u);
});
