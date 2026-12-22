import test from 'node:test';import assert from 'node:assert/strict';
import {canonicalProfiles,searchPeople,groupWorks,workURL} from '../assets/corpus-discovery.js';
test('canonical registry, not legacy index aliases, determines distinct people',()=>{
 const people={one:{id:'one',label:'謝安',aliases:['安石']},two:{id:'two',label:'謝玄',aliases:['幼度']}};
 const index={profiles:[{id:'one',label:'謝安',names:['謝安','安']},{id:'old-alias',label:'謝安',names:['安石']},{id:'two',label:'謝玄',names:[]}]};
 const result=canonicalProfiles(people,index);assert.equal(result.length,2);assert.deepEqual(new Set(result.map(p=>p.id)),new Set(['one','two']));assert.ok(result.find(p=>p.id==='one').names.includes('安石'));
});
test('name variants, partial names and structural IDs are searched without rewriting source forms',()=>{
 const people=[{id:'abc_def_123_A',label:'謝安',names:['謝安','安石']},{id:'other',label:'王安',names:['王安']},{id:'third',label:'謝玄',names:['謝玄','幼度']}];
 assert.equal(searchPeople(people,'安石')[0].id,'abc_def_123_A');assert.equal(searchPeople(people,'幼')[0].id,'third');assert.equal(searchPeople(people,'DEF_123')[0].id,'abc_def_123_A');assert.equal(searchPeople(people,'謝').length,2);assert.equal(searchPeople(people,'不存在').length,0);assert.equal(searchPeople(people,' ').length,3);
});
test('exact names rank before partial matches and source names are never converted',()=>{
 const rows=[{id:'a',label:'王安',names:['王安']},{id:'b',label:'安',names:['安']},{id:'c',label:'謝𤣥',names:['謝𤣥']}];assert.equal(searchPeople(rows,'安')[0].id,'b');assert.equal(searchPeople(rows,'玄').length,0);assert.equal(rows[2].label,'謝𤣥');
});
test('all catalog works occur once, including new works not hardcoded into the homepage',()=>{
 const rows=[{id:'w-shiji'},{id:'w-jinshu'},{id:'w-epitaph-new'},{id:'w-future-work'}];
 const groups=groupWorks(rows);
 assert.deepEqual(groups.flatMap(g=>g.works),rows);
 assert.deepEqual(groups.find(g=>g.key==='epitaphs').works,[rows[2]]);
 assert.deepEqual(groups.find(g=>g.key==='other').works,[rows[3]]);
});
test('received and excavated epitaphs share one list without absorbing other sources',()=>{
 const epitaphs = [
   {id:'s-example',genre:'epitaph'}, {id:'w-example-epitaph'},
   {id:'w-inscription-example',title:'某氏墓誌'}, {id:'w-example',title:'某公墓志銘'}
 ];
 const others = [{id:'w-collection',title:'某氏文集'}, {id:'w-inscription-deed',title:'某氏買地券'}];
 const groups=groupWorks([...others,...epitaphs]);
 assert.deepEqual(groups.map(g=>g.works),[epitaphs,others]);
});
test('published homepage groups individual witnesses and preserves their destinations',()=>{
 const home=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const lists=[...home.matchAll(/<details [^>]*id="home-sources-epitaphs"[^>]*>([\s\S]*?)<\/ul>\s*<\/details>/g)];
 assert.equal(lists.length,1);
 const list=lists[0][1];
 assert.doesNotMatch(list,/home-source-card/);
 assert.doesNotMatch(home.replace(lists[0][0],''), /data-work="[^"]*epitaph|上官氏墓誌/);
 assert.match(list,/class="epitaph-highlights"/);
 assert.match(list,/work=w-quantangwen&amp;chapter=c-quantangwen-396-lanling/);
 for (const id of ['w-inscription-dengcun-shangguan','w-lu-regent-epitaph','w-epitaph-liumeizi-stone','w-epitaph-liumeizi-brick']) {
   assert.ok(list.includes('href="reader.html#work='+id+'"'));
 }
 assert.match(list,/柳子厚墓誌銘/);
 assert.match(list,/《昌黎先生集》卷三十二/);
 assert.match(list,/inscriptions\.html#liangjiazhuang-epitaph/);
 assert.match(list,/僅有著錄/);
 assert.equal(list.match(/data-epitaph="epitaph-liumeizi"/g).length,1);
 assert.equal(list.match(/data-epitaph="epitaph-dugu-shenshu"/g).length,1);
 assert.match(list,/李行諶/);
 assert.match(list,/李行純/);
});
test('book links use existing readers and safely encode identifiers',()=>{assert.equal(workURL({id:'w-shiji',reader_kind:'shiji'}),'shiji.html');assert.equal(workURL({id:'w-jinshu',reader_kind:'corpus'}),'reader.html#work=w-jinshu');assert.ok(!workURL({id:'w-<bad>&',reader_kind:'corpus'}).includes('<'));});
import fs from 'node:fs';
test('published CBR index exposes every canonical person once and all current works',()=>{
 const people=JSON.parse(fs.readFileSync(new URL('../data/corpus/persons.json',import.meta.url)));const index=JSON.parse(fs.readFileSync(new URL('../data/corpus/profiles/index.json',import.meta.url)));
 const result=canonicalProfiles(people,index);assert.equal(result.length,Object.keys(people).length);assert.equal(new Set(result.map(p=>p.id)).size,result.length);
 const works=JSON.parse(fs.readFileSync(new URL('../data/corpus/works.json',import.meta.url))).works;assert.equal(groupWorks(works).flatMap(g=>g.works).length,works.length);assert.ok(works.some(w=>w.id==='w-sanguozhi'));assert.ok(works.some(w=>w.id==='w-jinshu'));assert.ok(works.some(w=>w.id==='w-epitaph-yangshu'));
});

test('the published catalogue retains every work and distinguishes volume entries from extracts', () => {
 const read = path => fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
 const {works} = JSON.parse(read('data/corpus/works.json'));
 const {works:directory} = JSON.parse(read('data/corpus/chapter-directory.json'));
 const home = read('index.html');
 const groups = groupWorks(works);
 assert.equal(groups.filter(g=>g.collection==='histories').flatMap(g=>g.works).length,25);
 for (const group of groups) {
   for (const w of group.works) {
     assert.ok(home.includes('href="'+workURL(w)+'"'),w.id);
     if (group.collection !== 'histories') continue;
     const html = home.split('data-work="'+w.id+'"')[1].split('</article>')[0];
     assert.ok(html.includes('卷目 '+directory.find(d=>d.work_id===w.id).books.length),w.id);
     assert.ok(html.includes(w.reading_unit_count ? '收錄 '+w.reading_unit_count+' 項' : '僅卷目'),w.id);
   }
 }
 const shelf = id => groups.find(g=>g.works.some(w=>w.id===id)).collection;
 assert.equal(shelf('w-inscription-xianshu-m5-deed'),'records');
 assert.equal(shelf('w-qingshigao'),'qing');
 assert.equal(shelf('w-quantangwen'),'books');
});
