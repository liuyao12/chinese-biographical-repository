import test from 'node:test';
import assert from 'node:assert/strict';
import {agePhrase, calculatedAge, compactAge, compactYears, yearWithCycle} from '../assets/year-display.js';

test('a Chinese age is one phrase, with no year zero and no guesses for absent dates', () => {
  for (const [n,text] of [[1,'一'],[10,'十'],[12,'十二'],[68,'六十八'],[101,'一百零一'],[110,'一百一十']]) {
    assert.equal(agePhrase(n),'年' + text + '歲');
  }
  assert.equal(agePhrase('約50歲'),'年約五十歲');
  assert.equal(agePhrase(''),'');
  assert.equal(compactAge('68 歲（來源報齡）'),'年六十八歲（來源報齡）');
  assert.equal(compactAge('七八歲'),'七八歲');
  assert.equal(calculatedAge(-1,1),2);
  assert.equal(calculatedAge(1883,1950),68);
  assert.equal(calculatedAge('',1950),null);
  assert.equal(calculatedAge(1950,1883),null);
});

test('compact labels retain BCE, cross-era boundaries and provisional ranges', () => {
  assert.equal(compactYears('西元前155至154年（暫定範圍）'),'前155至154（暫定範圍）');
  assert.equal(compactYears('西元前1至西元1年（暫定範圍）'),'前1至1（暫定範圍）');
  assert.equal(compactYears('西元前1年（中國曆年）'),'前1');
  assert.equal(yearWithCycle(-1),'前1 庚申');
  assert.equal(yearWithCycle(1),'1 辛酉');
  assert.equal(yearWithCycle('西元1950年（中國曆年）'),'1950 庚寅');
  assert.equal(yearWithCycle(''), '');
  assert.equal(yearWithCycle('前154至153'), '前154至153');
});
