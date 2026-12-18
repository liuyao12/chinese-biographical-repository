import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,realpathSync} from 'node:fs';
import {assemble,bodyHTML,noteHTML,historyURL} from '../assets/siku.js';

const json = path => JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'));
const volumes = ['045','046'].map(n => json('data/corpus/siku-zongmu/'+n+'.json'));
const {entries,byWork,endings} = assemble(volumes);
test('Each printed passage has one stable location in the two pinned witnesses',()=>{
  assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
  assert.deepEqual(volumes.map(v=>v.source.revision),[13500207,13500209]);
  for (const [i,v] of volumes.entries()) {
    const path='corpus/siku-zongmu/04'+(i+5)+'.json';
    assert.equal(realpathSync(new URL('../data/'+path,import.meta.url)),realpathSync(new URL('../'+path,import.meta.url)));
    const ids=v.paragraphs.map(p=>p.id);
    assert.deepEqual(v.entries.flatMap(e=>e.paragraph_ids),ids);
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(createHash('sha256').update(v.paragraphs.map(p=>p.text).join('\n\n')).digest('hex'),v.text_sha256);
    for(const p of v.paragraphs){
      assert.ok(p.id.startsWith(v.id+':'));
      assert.doesNotMatch(p.text,/[{}<>\[\]]/);
      for(const mark of p.marks) assert.ok(mark.start>=0 && mark.end>mark.start && mark.end<=Array.from(p.text).length);
    }
  }
});
test('The 38 included and seven reserved notices have separate full conclusions',()=>{
  assert.deepEqual(volumes.map(v=>v.entries.filter(e=>e.kind==='notice').length),[23,22]);
  for(const [group,count,total] of [['著錄',38,'三千六百九十九卷'],['存目',7,'八十五卷']]){
    assert.equal(entries.filter(e=>e.kind==='notice'&&e.group===group).length,count);
    const closing=endings.get(group);
    assert.equal(closing.paragraphs.length,2);
    assert.ok(closing.paragraphs[0].text.includes(total));
    assert.match(closing.paragraphs[1].text,/^（案/);
  }
  assert.equal(entries.flatMap(e=>e.paragraphs.flatMap(p=>p.notes)).length,15);
  assert.match(noteHTML(byWork.get('w-sanguozhi')),/少帝紀/);
});
test('Every history gets its own work-level notice, independent of chapter coverage',()=>{
  const manifest=json('data/corpus/works.json').works;
  assert.equal(byWork.size,24);
  assert.equal(byWork.get('w-shiji').title,'史記');
  assert.equal(byWork.get('w-weishu-weishou').title,'魏書');
  assert.equal(byWork.get('w-xinwudaishi').title,'新五代史記');
  assert.equal(entries.filter(e=>e.target_work_id).length,24);
  assert.ok(!byWork.has('w-zizhitongjian'));
  for(const [id,e] of byWork) {
    const work=manifest.find(w=>w.id===id);
    assert.equal(work.display_title,e.title==='新五代史記'?'新五代史':e.title);
    assert.equal(historyURL(e),id==='w-shiji'?'shiji.html':'reader.html#work='+id);
    assert.equal(e.group,'著錄');
    assert.equal(bodyHTML(e).replace(/<[^>]+>/g,''),e.paragraphs.map(p=>p.text).join(''));
  }
});
test('Both reading surfaces escape the source and keep editorial readings apart',()=>{
  const e={id:'test',paragraphs:[{id:'p',text:'𠀀<test>',marks:[],notes:[{kind:'variant',offset:1,text:'<other>'}]}]};
  assert.match(bodyHTML(e,true),/𠀀<a/);
  assert.doesNotMatch(bodyHTML(e,true),/<test>|other/);
  assert.match(noteHTML(e),/&lt;other&gt;/);
});
