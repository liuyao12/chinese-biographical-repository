import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {sourcePassageURL} from '../assets/corpus-reader.js';
import data from '../assets/minister-data.js';

test('minister readings resolve Unicode ranges and links against each public witness', () => {
  const chapters = new Map();
  for (const study of data.studies) {
    for (const ref of study.findings.flatMap(f => f.evidence)) {
      const source = data.sources[ref.chapter_id];
      if (!chapters.has(source.path)) {
        chapters.set(source.path, JSON.parse(readFileSync(new URL('../' + source.path, import.meta.url))));
      }
      const chapter = chapters.get(source.path);
      assert.equal(chapter.id, ref.chapter_id);
      assert.equal(chapter.source_id, ref.source_id);
      assert.equal(chapter.source.revision_id, ref.revision_id);
      const passage = chapter.paragraphs.find(p => p.id === ref.paragraph_id);
      const span = Array.from(passage.text).slice(ref.start, ref.end).join('');
      assert.equal(createHash('sha256').update(span).digest('hex'), ref.sha256);
      const params = new URLSearchParams(sourcePassageURL({...source,...ref}).split('#')[1]);
      assert.equal(params.get('passage'), passage.id);
      assert.equal(params.get('chapter'), chapter.id);
      assert.equal(params.get('book'), chapter.book_id);
      assert.equal(params.get('work'), chapter.work_id);
    }
  }
});
