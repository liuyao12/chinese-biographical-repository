import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {placeIndex, indexPlaces, projectJunwang} from '../scripts/export_person_summaries.mjs';
import {bracketPlaces, inferredOrigin, placeHTML, treeOrigin, originHTML} from '../assets/jiapu-places.js';
import {profilePanel} from '../assets/jiapu-profile-panel.js';
import {calculateLayout, getTreeDisplayParts} from '../assets/jiapu/layout/family-logic.js';
import {createCbrTree, treeId} from '../assets/jiapu/layout/cbr-tree.js';

test('a sourced family place precedes the personal reading without changing it', async () => {
  const read = async file => JSON.parse(await readFile(new URL('../data/corpus/'+file+'.json',import.meta.url),'utf8'));
  const index = await read('person-places');
  const p = await read('summaries/a16_d7f_d7e_AAACAAB');
  const relative = await read('profiles/'+p.junwang.source);
  assert.ok(relative.addresses.some(a => a.id === p.junwang.assertion && a.place.source_name === '河南洛陽'));
  assert.deepEqual(p.jiguan,['長安']);
  assert.deepEqual(index.origins[p.id].places,['長安']);
  assert.equal(index.addresses[p.id]?.residence,undefined);
  const person = {hometown:p.jiguan};
  const html = placeHTML(p,person,null,index);
  assert.equal(html,'<div>'+originHTML(p)+'</div>');
  assert.match(html,/jp-inferred.*#a16_d7f_d7e_AAACAAA.*>〔河南洛陽〕<\/a> 〔長安〕/);
  assert.equal(placeHTML(p,{hometown:[]},{hometown:[]},index),'');
  assert.equal(placeHTML(p,{hometown:['洛陽']},{hometown:['洛陽']},index),'<div>〔洛陽〕</div>');
  const {hometown,inferredFrom} = treeOrigin(p,index);
  assert.equal(inferredFrom,'a16_d7f_d7e_AAACAAA');
  const node = {firstname:'甲',hometown,bYear:'601'};
  assert.equal(getTreeDisplayParts(node,true,'').hometownPrefix,'〔河南〕');
  assert.equal(getTreeDisplayParts(node,true,'河南洛陽').hometownPrefix,'');
  for (const [id,place,jun] of [['okp_1tg_9jv_AAA','河東汾陰','河東'],['tp8_bk2_zv1_I','河南洛陽','河南'],
    ['fk8_hsc_b4m_A','遼西令支','遼西'],['75i_e5v_71m_AAA','渤海蓚','渤海'],['qvt_eq1_lcf_AI','蘭陵','蘭陵']]) {
    const origin = treeOrigin(await read('summaries/'+id),index);
    assert.deepEqual(origin.hometown,[place]);
    assert.equal(getTreeDisplayParts({...node,hometown:origin.hometown},true,'').hometownPrefix,'〔'+jun+'〕');
  }
  assert.equal(bracketPlaces(['南蘭陵中都里','彭城縣綏輿里']),'〔南蘭陵〕 〔彭城縣〕');
});

test('conflicting branches, cycles and unresolved identities do not inherit a clan reading', () => {
  const index = placeIndex();
  Object.assign(index.fathers,{a:'f',b:'f',u:'f',x:'y',y:'x'});
  const people = new Map(['a','b','u','x','y','f','other'].map(id=>[id,{id,identity_unresolved:id==='u'}]));
  const readings = ['a','b','x'].map(source => {
    index.origins[source] = {name:source,places:[source]};
    return {place:source,source,assertion:source,priority:true};
  });
  projectJunwang(people,index,readings);
  for (const p of people.values()) assert.equal(p.junwang,undefined);
  projectJunwang(people,index,[readings[0]]);
  assert.equal(people.get('f').junwang.source,'a');
  assert.equal(people.get('u').junwang,undefined);
  assert.equal(people.get('other').junwang,undefined);
});

test('tree labels abbreviate the first place and suppress only repeats of the displayed father', async () => {
  const index = placeIndex();
  index.origins.f = {name:'父',places:['隴西成紀','太原晉陽']};
  index.origins.s = {name:'子',places:['隴西狄道']};
  index.origins.d = {name:'女',places:['太原晉陽']};
  const view = {showTimeline:true, showSpouses:true, showMaternal:false};
  const tree = createCbrTree({load:async id => ({
    id, gender:id === 'd' ? 'female' : 'male', label:index.origins[id].name,
    family:id === 'f' ? {children:[{id:'s'},{id:'d'}]} : {ancestors:[[{id:'f'}]]},
  })});
  await tree.open('s',{view,paternalLine:true,fits:()=>false,update() {}});
  const db = tree.project();
  for (const p of Object.values(db.people)) p.hometown = treeOrigin({id:p.cbrPersonId},index).hometown;
  const nodes = calculateLayout(db,{...view,rootId:db.activeRootId,collapsedNodes:[]}).nodes;
  const prefix = id => nodes.find(n => n.id === treeId(id)).hometownPrefix;
  assert.equal(prefix('f'),'〔隴西〕');
  assert.equal(prefix('s'),'');
  assert.equal(prefix('d'),'〔太原〕');
  const son = {...db.people[treeId('s')],title:'將軍',surname:'李',firstname:'甲'};
  assert.equal(getTreeDisplayParts(son,true,'').name,'將軍〔隴西〕李甲');
  assert.equal(getTreeDisplayParts({...son,hometownDisplay:'狄道'},true,'隴西成紀').name,'將軍〔狄道〕李甲');
});

test('tree inference stays separate from the original place and respects unresolved identities', () => {
  const index = placeIndex();
  index.origins.f = {name:'父',places:['隴西成紀']};
  index.fathers.s = 'f';
  const p = {id:'s',jiguan:[]};
  assert.deepEqual(treeOrigin(p,index),{hometown:['隴西成紀'],inferredFrom:'f'});
  assert.deepEqual(p.jiguan,[]);
  assert.deepEqual(treeOrigin({...p,identity_unresolved:true},index),{hometown:[],inferredFrom:null});
  assert.deepEqual(treeOrigin({...p,jiguan:['太原晉陽']},null),{hometown:['太原晉陽'],inferredFrom:null});
});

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
  assert.match(hint,/timeline.html#grand.*據祖推.*>〔甲地〕<\/a>/);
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
  assert.match(html,/jp-place.*〔南陽〕.*jp-name.*甲乙.*<\/h2>.*jp-addendum">字丙、號丁<\/div>/);
  assert.doesNotMatch(html,/籍貫|Native place/);
  const index = placeIndex();
  index.addresses.test = {residence:['甲','乙','丙'],burial_place:['<丁>']};
  assert.match(placeHTML(profile,{hometown:profile.jiguan},null,index),/其他地址（4）.*居地.*〔甲〕 〔乙〕 〔丙〕.*葬地.*&lt;丁&gt;/);
});

test('introductory place labels use Jiāpu brackets, ending at the county and retaining historical names', () => {
  assert.equal(bracketPlaces(['沛豐邑中陽里','豐']),'〔沛豐邑〕');
  assert.equal(bracketPlaces(['鴈門馬邑','馬邑']),'〔鴈門馬邑〕');
  assert.equal(bracketPlaces(['河內溫縣孝敬里','河內溫縣']),'〔河內溫縣〕');
  assert.equal(bracketPlaces(['琅耶臨沂都鄉南仁里','琅耶臨沂縣都鄉南仁里']),'〔琅耶臨沂縣〕');
  assert.equal(bracketPlaces(['陽武戸牖鄕','頻陽東鄉']),'〔陽武〕 〔頻陽〕');
  assert.equal(bracketPlaces(['槐裏','馬邑','東武城']),'〔槐裏〕 〔馬邑〕 〔東武城〕');
  const index = placeIndex();
  const profile = {id:'p',addresses:[{person_id:'p',relation:'source_locality_designation',
    status:'source_attested',place:{source_name:'臨菑氾里'}}]};
  indexPlaces(index,profile,{heading:'薄吾',jiguan:[]});
  assert.equal(placeHTML(profile,{hometown:[]},null,index),'<div>〔臨菑〕</div>');
  assert.equal(profile.addresses[0].place.source_name,'臨菑氾里');
});
