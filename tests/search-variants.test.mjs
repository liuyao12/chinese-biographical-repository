import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchIndex,byPerson} from '../assets/luli.js';
import {searchPeople} from '../assets/corpus-discovery.js';
import {filteredChapters} from '../assets/corpus-reader.js';
import {chapterMatches} from '../assets/ren-wen-links.js';
import {findCells} from '../assets/historical-tables.js';
import {findCells as findNames} from '../assets/chancellor-grid.js';
import {selectImages} from '../assets/portraits.js';

test('both forms find the same biographies without rewriting headings',()=>{
  const rows=JSON.parse(readFileSync(new URL('../data/qing-luli.json',import.meta.url)));
  const find=searchIndex(rows.filter(r=>/[麟麐]/.test(r.name)));
  for(const q of ['徐爾麐','徐爾麟','徐尔麟']){
    assert.deepEqual(find(q).map(r=>r.name),['徐爾麐','徐爾麐']);
    assert.equal(byPerson(find(q)).size,1);
  }
  assert.ok(find('張一麟').some(r=>r.name==='張一麐'));
  const ordinary=rows.find(r=>r.name.endsWith('麟'));
  assert.ok(find(ordinary.name.slice(0,-1)+'麐').includes(ordinary));
  assert.deepEqual(find('麐'),find('麟'));
});

test('name, title and table searches match either spelling and preserve the original',()=>{
  for(const [written,query] of [['麐','麟'],['麟','麐']]){
    const person={id:'a',names:['甲'+written]};
    const other={id:'b',names:['甲'+query]};
    assert.deepEqual(searchPeople([person,other],'甲'+query),[person,other]);
    const chapter={title:'甲'+written};
    assert.deepEqual(filteredChapters({chapters:[chapter]},'all',query),[chapter]);
    assert.equal(chapterMatches([{books:[chapter]}],query)[0].label,'甲'+written);
    assert.deepEqual(selectImages([chapter],{search:query}),[chapter]);
    const cell={id:'c',text:written,row:{section:{surname:'甲'}},parts:[{value:written,mark:{role:'name'}}]};
    const table={source:{id:'s'},fragments:[{source_id:'s',rows:[{id:'r',cells:[cell]}]}]};
    assert.deepEqual(findCells(table,query),['c']);
    assert.deepEqual(findNames({cells:new Map([['c',cell]])},'甲'+query),[cell]);
    assert.equal(cell.text,written);
    assert.equal(person.names[0],'甲'+written);
  }
});
