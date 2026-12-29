import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSearchInputs} from '../assets/luli.js';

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
