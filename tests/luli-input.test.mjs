import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSearchInputs,byPerson,degreeGroups,filterRows,relativesFor,relativePlaceParts,searchIndex} from '../assets/luli.js';

test('kin locality marks keep jurisdiction words separate',()=>{
  for(const [place,expected] of [['吳縣',['吳']],['德州',['德']],['四川雷波廳',['四川','雷波']],
    ['貴州貴陽府貴筑縣',['貴州','貴陽','貴筑']],['江蘇常州府江陰縣',['江蘇','常州','江陰']]]){
    const parts=relativePlaceParts(place);
    assert.equal(parts.map(p=>p.text).join(''),place);
    assert.deepEqual(parts.map(p=>p.stem),expected);
  }
});

test('mentions are searchable across witnesses without assigning a relative’s attributes to the owner',()=>{
  const kin=['吳甲','吳乙','吳丙','周學濬'].map(name=>({name,relation:'堂兄'}));
  Object.assign(kin[3],{id:'p2',short_place:'烏程',posthumous:'文貞',degrees:[{degree:'舉人',year:1840}]});
  const first={id:'a',person_id:'p1',name:'吳丁',names:[],xian:'吳縣',relations:kin};
  const second={...first,id:'b',relations:undefined};
  const owner={id:'c',person_id:'p2',name:'周學濬',names:[],xian:'烏程縣'};
  const rows=[first,second,owner],people=byPerson(rows),search=searchIndex(rows);
  assert.deepEqual(search('周学浚'),rows);
  assert.deepEqual(search('諡文貞'),[first,second]);
  for(const q of ['p2','烏程'])assert.deepEqual(search(q),[owner]);
  for(const q of ['1840舉人','始祖周學濬','周學湷','吳丙周學濬'])assert.deepEqual(search(q),[]);
  assert.deepEqual(filterRows([second],{},'周學濬 吳縣',people).hits,[second]);
  const hits=filterRows(rows,{},'周學浚',people).hits;
  assert.deepEqual(degreeGroups(hits,people,false,'周學浚').map(([id])=>id),['p2','p1']);
  assert.deepEqual(relativesFor(people.get('p1'),'周学浚 吳縣'),{kin:[kin[3],...kin.slice(0,3)],matched:1});
  assert.equal(relativesFor([first],'').kin[0].name,'吳甲');
});

test('濬 and 浚 match in names and aliases while the witnesses keep separate identities',()=>{
  const rows=['濬','浚'].map((ch,i)=>({
    id:'entry'+i,person_id:'person'+i,surname:'趙',name:'趙'+ch,
    names:[{kind:'字',form:'德'+ch}],founders:[{kind:'始祖',heading:'始祖',name:'趙元'+ch}]
  }));
  const search=searchIndex(rows);
  for(const ch of ['濬','浚']){
    for(const prefix of ['趙','字德','始祖趙元']){
      assert.deepEqual(search(prefix+ch).map(r=>r.name),['趙濬','趙浚']);
    }
  }
  assert.deepEqual(search('趙湷'),[]);
});

function setup(t){
  t.mock.timers.enable({apis:['setTimeout']});
  const q=new EventTarget(),year=new EventTarget(),calls=[];
  const search=bindSearchInputs([q,year],()=>calls.push([q.value,year.value]));
  q.form=year.form={requestSubmit:search.flush};
  const type=(field,value,props={})=>{
    field.value=value;
    field.dispatchEvent(Object.assign(new Event('input'),props));
  };
  const enter=field=>field.dispatchEvent(Object.assign(new Event('keydown',{cancelable:true}),{key:'Enter'}));
  return {q,year,search,calls,type,enter,tick:ms=>t.mock.timers.tick(ms)};
}

test('rapid typing across the query and birth years applies only the final values',t=>{
  const {q,year,type,tick,calls}=setup(t);
  type(q,'王');
  tick(150);
  type(q,'王文');
  tick(150);
  type(year,'18');
  type(year,'1800');
  assert.deepEqual(calls,[]);
  tick(300);
  assert.deepEqual(calls,[['王文','1800']]);
});

test('IME confirmation does not submit, with or without a trailing input event',t=>{
  const {q,type,enter,tick,calls}=setup(t);
  for(const trailing of [false,true]){
    type(q,'w');
    q.dispatchEvent(new Event('compositionstart'));
    type(q,'wang',{isComposing:true});
    assert.ok(enter(q));
    tick(500);
    assert.equal(calls.length,0);
    q.value='王';
    q.dispatchEvent(new Event('compositionend'));
    if(trailing)type(q,'王');
    tick(500);
    assert.deepEqual(calls.splice(0),[['王',undefined]]);
  }
});

test('Enter flushes once and immediate filter changes can cancel queued work',t=>{
  const {q,year,type,enter,tick,search,calls}=setup(t);
  type(q,'王');
  assert.equal(enter(q),false);
  assert.equal(calls.length,1);
  tick(500);
  type(year,'1800');
  search.cancel();
  tick(500);
  assert.equal(calls.length,1);
  assert.equal(search.pending,false);
});
