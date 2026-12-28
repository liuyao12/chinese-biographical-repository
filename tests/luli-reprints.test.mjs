import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {biographyCounter,byPerson,groupReprints,inSource,openingPage} from '../assets/luli.js';

const rows=JSON.parse(readFileSync(new URL('../data/qing-luli.json',import.meta.url)));
const people=byPerson(rows);

test('the 1835 register is distinct from the same person’s reprinted examination paper',()=>{
  const dw=inSource(rows,'dw1835');
  assert.ok(dw.length>=116 && dw.every(r=>r.session_year===1835 && r.exam_type==='鄉試'));
  const an=people.get('llp-11313').filter(r=>['jc-097-057','jz-026-057','dw1835-001-011'].includes(r.id));
  assert.equal(an.length,3);
  assert.ok(an.every(r=>r.name==='安本會' && r.xian==='樂亭縣'));
  const count=biographyCounter(rows);
  assert.equal(count(an),2);
  for(const [copy,original] of [['jz-066-483','jc-322-149'],['jz-026-019','jc-097-001']]){
    const pair=rows.filter(r=>[copy,original].includes(r.id));
    assert.equal(pair.length,2);
    assert.equal(pair.find(r=>r.id===copy).same_as,original);
    assert.equal(count(pair),1);
  }
});

test('the result total matches all rendered biographies before pagination',()=>{
  const count=biographyCounter(rows);
  for(const hits of [rows,inSource(rows,'jc'),inSource(rows,'jz'),inSource(rows,'jz',3),[]]){
    let total=0;
    for(const [id,selected] of byPerson(hits)){
      total+=groupReprints(people.get(id),selected).filter(r=>r.matched).length;
    }
    assert.equal(count(hits),total);
  }
  assert.equal(count(),rows.length-rows.filter(r=>r.same_as).length);
  const kong=people.get('llp-20015');
  assert.equal(count(kong),2);
  assert.equal(count(kong.filter(r=>['jc','jz'].includes(r.book_id))),1);
  assert.equal(count(rows.filter(r=>r.id.startsWith('jz-008-247'))),2);
});

test('two matching copies count once even if the original is filtered out',()=>{
  const a={id:'a',person_id:'one'};
  const b={...a,id:'b',same_as:'a'},c={...b,id:'c'};
  const d={...b,id:'d',person_id:'two'},e={...b,id:'e',same_as:'missing'};
  const count=biographyCounter([a,b,c,d,e]);
  assert.equal(count([b,c]),1);
  assert.equal(count([a,b,c,d,e]),3);
  assert.equal(count([]),0);
});

test('every source is cited once, including a copy selected by itself',()=>{
  const seen=new Set();
  for(const all of people.values()){
    for(const group of groupReprints(all)){
      assert.ok(group.matched);
      assert.equal(group.sources[0].id,group.id);
      for(const s of group.sources){
        assert.ok(!seen.has(s.id));
        seen.add(s.id);
        assert.equal(s.same_as||s.id,group.id);
        if(s.same_as){
          const matches=groupReprints(all,[s]).filter(r=>r.matched);
          assert.equal(matches.length,1);
          assert.deepEqual(matches[0].sources,group.sources);
        }
      }
    }
  }
  assert.equal(seen.size,rows.length);
});

test('either source leads to a single row with the available opening',()=>{
  const all=people.get(rows.find(r=>r.id==='jz-093-147').person_id);
  for(const book of ['jz','dg1822']){
    const groups=groupReprints([...all].reverse(),inSource(all,book));
    assert.equal(groups.length,1);
    assert.equal(groups[0].sources.find(r=>openingPage(r)).id,'dg1822-001-061');
    assert.ok(groups[0].sources.every(r=>openingPage(r)));
    assert.equal(groups[0].id,'dg1822-001-061');
  }
});

test('separate exams, unmatched sources, and brothers stay separate',()=>{
  const all=people.get(rows.find(r=>r.id==='jc-003-179').person_id);
  assert.deepEqual(new Set(groupReprints(all).map(r=>r.exam_type)),new Set(['鄉試','會試']));
  const a={id:'a',person_id:'one',name:'甲'};
  const b={...a,id:'b',person_id:'two',same_as:'a'};
  assert.equal(groupReprints([a,b,{...a,id:'c'}]).length,3);
  assert.equal(groupReprints([b])[0].id,'b');
  assert.equal(byPerson(rows.filter(r=>r.id.startsWith('jz-008-247'))).size,2);
});
