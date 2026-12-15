import test from 'node:test';
import assert from 'node:assert/strict';
import {chapterMatches, chapterPeople, personSources} from '../assets/ren-wen-links.js';
import {profileReturnLink} from '../assets/profile-return.js';

test('the chapter index groups name forms by ID, keeps homonyms and skips suppressed links', () => {
  const mention = (id, person_id, surface) => ({id,kind:'person',person_id,surface});
  const list = chapterPeople([{id:'p1',mentions:[
    mention('m1','a','甲'),mention('m2','b','甲'),mention('m3',null,'乙'),
    {...mention('m4','c','丙'),suppress_person_link:true}
  ]},{id:'p2',mentions:[mention('m5','a','帝')]}]);
  assert.deepEqual(list.map(x => x.id),['a','b']);
  assert.deepEqual([...list[0].forms],['甲','帝']);
  assert.deepEqual(list[0].mentions[1],{paragraph_id:'p2',mention_id:'m5'});
});

test('source lists retain the paragraph, its own mention and native table cell without copying text', () => {
  const rows = personSources({occurrences:[{work_id:'w-test',book_id:'b-test-003',chapter_id:'c-test-003',
    title:'Sample',paragraph_ids:['p1','p2','p2'],mention_ids:['m1','m2'],
    mention_paragraph_ids:{m1:'p1',m2:'p2'},quote:'omit'}],
    table_occurrences:[{table_id:'shiji-014',title:'Table',cell_id:'cell-a'}]});
  assert.equal(rows.length,3);
  assert.match(rows[1].url,/passage=p2&mention=m2/);
  assert.match(rows[2].url,/cell=cell-a/);
  assert(!JSON.stringify(rows).includes('omit'));
});

test('a person with the same volume number in another work returns to the selected Shiji witness', () => {
  const source = {number:30,work_id:'w-shiji',chapter_id:'c-shiji-030-sample',paragraph_id:'c-shiji-030-sample:p001'};
  const p = {occurrences:[{number:30,work_id:'w-hanshu',paragraph_id:'other'},source]};
  const route = profileReturnLink(p,new URLSearchParams({chapter:'30',passage:source.paragraph_id}));
  assert.match(route.href,/passage=c-shiji-030-sample%3Ap001&text=c-shiji-030-sample/);
});

test('chapter search distinguishes an unimported directory entry from a text passage', () => {
  const works = [{work_id:'w-test',title:'Book',books:[{book_id:'b-test-001',title:'卷一',citation_title:'甲傳'}]}];
  assert.equal(chapterMatches(works,'甲')[0].url,'reader.html#work=w-test&book=b-test-001');
  assert.deepEqual(chapterMatches(works,'  '),[]);
});
