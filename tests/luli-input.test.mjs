import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSearchInputs,searchIndex} from '../assets/luli.js';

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
