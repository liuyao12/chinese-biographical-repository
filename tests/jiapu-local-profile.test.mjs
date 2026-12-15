import test from 'node:test';
import assert from 'node:assert/strict';
import {localFields, readLocal, saveLocal, discardLocal} from '../assets/jiapu-local-profile.js';
import {displayPerson, eventColor, profilePanel, profileEditor} from '../assets/jiapu-profile-panel.js';
import {toTreePerson} from '../assets/jiapu/layout/cbr-tree.js';

const profile = {
  id:'abc_def_ghi', heading:'唐太宗 李世民', label:'李世民（唐太宗）',
  name:{surname:'李',ming:'世民',dynasty:'唐',title:'太宗'}, gender:'male',
  timelineEvents:[{name:'皇帝',year:'626~649',startYear:626,endYear:649,title:'皇帝',source:'example'}]
};

test('local changes preserve CBR identity, kin links and citations and follow later corrections', t => {
  const store = new Map();
  globalThis.window = {localStorage:{
    getItem:key => store.get(key) ?? null, setItem:(k,v) => store.set(k,v), removeItem:k => store.delete(k)
  }};
  t.after(() => { delete globalThis.window; });
  const original = displayPerson(toTreePerson(profile));
  assert.equal(original.addendum,'');
  saveLocal(profile.id, {...original,rank:'2',firstname:'<test>',id:'other',children:['X'],source:'other'}, original);
  assert.deepEqual(readLocal(profile.id), {rank:'二',firstname:'<test>'});
  assert.equal(readLocal('abc_def_ghi_A'), null);
  const updated = displayPerson({...original, bYear:'598'});
  assert.equal(updated.bYear,'598');
  assert.equal(updated.cbrPersonId,profile.id);
  assert.equal(updated.events[0].source,'example');
  assert.deepEqual(updated.children,[]);
  assert.match(profilePanel(profile,profile.id,''), /&lt;test&gt;/);
  assert.doesNotMatch(profileEditor(profile), /<test>/);
  discardLocal(profile.id);
  assert.equal(displayPerson(original).firstname,'世民');
  assert.equal(store.size,0);
});

test('posthumous events never acquire reign colour and life dates skip year zero', () => {
  const {events} = localFields({events:[
    {name:'皇帝',year:'650',posthumous:true},
    {name:'皇帝',year:'626～649'},
    {name:'皇帝',title:'追尊皇帝',year:'651'}
  ]});
  assert.deepEqual(events.map(event => event.name), ['皇帝','追','追']);
  assert.equal(eventColor(events[0]),'#ffd400');
  assert.notEqual(eventColor(events[1]),eventColor(events[0]));
  assert.throws(() => localFields({events:[{name:'宰相',year:'620~618'}]}));
  assert.throws(() => localFields({events:[{name:'__proto__',year:'620'}]}));
  assert.throws(() => localFields({dYear:'0'}));
  assert.throws(() => localFields({bYear:'605',dYear:'601'}));
  assert.throws(() => localFields({rank:'百'}));
  assert.equal(localFields({bYear:'-1',dYear:'1'}).bYear,'-1');
});

test('blocked storage leaves the source readable and reports an unsuccessful save', t => {
  globalThis.window = {get localStorage() { throw Error('blocked'); }};
  t.after(() => { delete globalThis.window; });
  assert.equal(readLocal(profile.id), null);
  assert.equal(displayPerson(toTreePerson(profile)).firstname,'世民');
  assert.throws(() => saveLocal(profile.id,{rank:'四'},{}), /not saved/);
});
