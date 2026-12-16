import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {placeIndex, indexPlaces} from '../scripts/export_person_summaries.mjs';
import {inferredOrigin, placeHTML} from '../assets/jiapu-places.js';
import {profilePanel} from '../assets/jiapu-profile-panel.js';

test('the place index retains only the person’s sourced place names and direct, unambiguous fathers', () => {
  const index = placeIndex();
  const address = {person_id:'a',place:{source_name:'臨沂'},relation:'residence',status:'source_attested',quote:'not copied'};
  const profile = {id:'a',addresses:[address,address,{...address,person_id:'b',relation:'birth_place'},
    {...address,relation:'burial_place',status:'provisional'}]};
  const summary = {jiguan:['琅邪'],heading:'甲',family:{ancestors:[[{id:'father'}]]}};
  indexPlaces(index,profile,summary);
  assert.equal(index.fathers.a,'father');
  assert.deepEqual(Object.keys(index.addresses.a),['residence']);
  assert.deepEqual(index.addresses.a.residence,['臨沂']);
  assert(!JSON.stringify(index).includes(address.quote));
  for (const parents of [[],[{id:'a'},{id:'b'}],[{id:'a',role:'legal_or_dynastic'}],
    [{id:'a',role:'assembly_inferred'}],[{id:'a',cycle:true}],[{id:'a',unavailable:true}]]) {
    indexPlaces(index,{id:'child'},{jiguan:[],family:{ancestors:[parents],adoptive_father:[{id:'a'}]}});
    assert.equal(index.fathers.child,undefined);
  }
});

test('inferred places follow paternal links, preserve the witness, and never override recorded or local values', () => {
  const index = placeIndex();
  index.origins.grand = {name:'祖',places:['甲地']};
  index.origins.sibling = {name:'弟',places:['乙地']};
  Object.assign(index.fathers,{p:'father',sibling:'father',father:'grand'});
  const empty = {hometown:[]};
  const hint = placeHTML({id:'p'},empty,null,index);
  assert.match(hint,/甲地.*timeline.html#grand.*據祖推/);
  assert.equal(placeHTML({id:'p'},empty,{hometown:[]},index),'');
  assert.doesNotMatch(placeHTML({id:'p'},{hometown:['本人所記']},null,index),/甲地|jp-inferred/);
  assert.deepEqual(empty,{hometown:[]});
  delete index.fathers.father;
  assert.equal(inferredOrigin('p',index),'sibling');
  index.fathers.other = 'father';
  index.origins.other = {name:'兄',places:['丙地']};
  assert.equal(inferredOrigin('p',index),null);
  index.fathers.father = 'p';
  assert.equal(inferredOrigin('p',index),null);
});

test('the profile presents places above the name and typed aliases below it', () => {
  const profile = {id:'test',heading:'甲乙',name:{surname:'甲',ming:'乙'},jiguan:['南陽'],
    aliases:[{type:'zi',value:'丙'},{type:'hao',value:'丁'},{type:'hao',value:'丁'}]};
  const html = profilePanel(profile,profile.id,'');
  assert.match(html,/jp-place.*南陽.*jp-name.*甲乙.*<\/h2>.*jp-addendum">字丙、號丁<\/div>/);
  const index = placeIndex();
  index.addresses.test = {residence:['甲','乙','丙'],burial_place:['<丁>']};
  assert.match(placeHTML(profile,{hometown:profile.jiguan},null,index),/其他地址（4）.*居地.*甲、乙、丙.*葬地.*&lt;丁&gt;/);
});
