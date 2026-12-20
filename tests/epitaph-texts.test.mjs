import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {epitaphTexts} from '../scripts/epitaph_texts.mjs';

test('a text can have several independently cited versions, including received and excavated sources', () => {
  const rows = [{id:'w-a', title:'同題'}, {id:'w-b', title:'同題'}, {id:'w-c', title:'同題'}];
  const text = {id:'example', title:'甲誌', basis:'示例', witnesses:[
    {id:'w-a', kind:'stone', provenance:'石本'}, {id:'w-c', kind:'brick', provenance:'磚本'},
    {id:'s-d', kind:'received', title:'別題', provenance:'文集', url:'https://example.org/book'}
  ]};
  const [group, independent] = epitaphTexts(rows, [text]);
  assert.equal(independent,rows[1]);
  assert.deepEqual(group.witnesses.map(v => v.href), ['reader.html#work=w-a','reader.html#work=w-c','https://example.org/book']);
  assert.throws(() => epitaphTexts(rows,[text,{...text,id:'another'}]));
  for (const version of [{id:'w-missing',kind:'stone',provenance:'未知'}, {...text.witnesses[2],url:'javascript:bad()'}, {id:'w-a',kind:'stone'}]) {
    assert.throws(() => epitaphTexts(rows,[{...text,witnesses:[text.witnesses[1],version]}]));
  }
});

test('every local witness cites its own chapter, source and paragraph', () => {
  const read = path => JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
  const {texts, collected_chapters} = read('registry/epitaph-texts.json');
  const local = texts.flatMap(t=>t.witnesses).filter(v=>v.chapter_id);
  for (const version of [...local,...collected_chapters]) {
    const chapter = read('corpus/'+version.path);
    assert.equal(chapter.id,version.chapter_id);
    assert.equal(chapter.work_id,version.work_id || version.id);
    if(version.title) assert.equal(chapter.source.title,version.title);
    assert.equal(chapter.source_id,version.source_id);
    assert.ok(chapter.paragraphs.some(p=>p.id===version.paragraph_id));
  }
});
