import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,realpathSync} from 'node:fs';
import {assemble,bodyHTML,noteHTML,historyURL,yuHTML} from '../assets/siku.js';

const json = path => JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'));
const volumes = ['045','046'].map(n => json('data/corpus/siku-zongmu/'+n+'.json'));
const yu = json('data/corpus/siku-zongmu/yu-jiaxi.json');
const {entries,byWork,endings} = assemble(volumes,yu);
test('Yu Jiaxi references distinguish the 13 catalogue entries from the independent Shiji essay',()=>{
  const linked=entries.filter(e=>e.yu);
  assert.equal(linked.length,14);
  assert.equal(linked.filter(e=>e.yu.reading.volume==='卷三').length,10);
  assert.equal(linked.filter(e=>e.yu.reading.volume==='卷四').length,3);
  assert.equal(byWork.get('w-shiji').yu.reading.essay,'太史公書亡篇考');
  assert.doesNotMatch(yuHTML(byWork.get('w-shiji')),/四庫提要辨證/);
  assert.equal(byWork.get('w-sanguozhi').yu,undefined);
  assert.match(yuHTML(entries.find(e=>e.title==='三國志辨誤')),/僅據篇目/);
  const targets=['當以知幾爲是也','以昭所注司馬彪續漢書志與范書合爲一編','貞觀中詔','或唐以前其表早佚','疑原書六十卷爲子顯敘傳','則疑隋志舛訛'];
  assert.deepEqual(linked.filter(e=>e.yu.reading.summary).map(e=>{
    const r=e.yu.reading;
    assert.ok(bodyHTML(e,true).includes('id="'+e.id+'-passage"'));
    assert.ok(yuHTML(e,true).includes('siku.html#'+e.id+'-passage'));
    assert.match(yuHTML(e),/據轉引撮要/);
    return Array.from(e.paragraphs.find(p=>p.id===r.paragraph_id).text).slice(r.start,r.end).join('');
  }),targets);
});
test('Periodical pages, secondary quotations and unresolved entries remain distinct',()=>{
  const notices=entries.filter(e=>e.yu?.reading.volume);
  assert.equal(notices.filter(e=>e.yu.reading.excerpt).length,6);
  assert.deepEqual(notices.filter(e=>e.yu.reading.transcription).map(e=>e.title),['北史']);
  assert.equal(notices.filter(e=>yuHTML(e).includes('僅據篇目')).length,6);
  for(const e of notices){
    const r=e.yu.reading;
    if(!r.excerpt && !r.transcription) continue;
    for(const history of [true,false]) {
      const html=yuHTML(e,history);
      if(r.excerpt) assert.ok(html.includes(r.excerpt));
      assert.equal(html.includes('期刊本全文書影'), e.title==='北史');
      assert.equal(html.includes('校勘記轉引'), e.title==='北齊書');
      assert.ok(html.includes('#'+e.id+'-passage'));
      if(!r.scan) continue;
      const [first,last,passage]=e.title==='北史'?[9,14,'惟其以姓為類，分卷無法']:[113,113,'論辭重複'];
      assert.equal(Array.from(e.paragraphs[0].text).slice(r.start,r.end).join(''),passage);
      assert.equal((html.match(/<figure/g)||[]).length,last-first+1);
      for(let i=first;i<=last;i++){
        assert.ok(html.includes('#page='+i+'"'));
        assert.ok(html.includes('/page'+i+'-960px-'));
      }
    }
  }
});
test('Beishi preserves the six journal pages and small type in both margins',()=>{
  const entry=byWork.get('w-beishi');
  const {scan,transcription:t,excerpt}=entry.yu.reading;
  assert.equal(excerpt,undefined);
  assert.equal(t.witness_id,scan.id);
  assert.equal(scan.sha1,'45b4c5c796029efb8770ca21e2f1541f222e95a1');
  assert.equal(t.human_reviewed,false);
  const {pages,paragraphs}=t;
  assert.deepEqual(paragraphs.map(p=>p.role),Array(3).fill(['quotation','comment']).flat());
  assert.deepEqual(pages.map(b=>b.printed),[5,6,7,8,9,10]);
  assert.deepEqual(pages.map(b=>{
    const p=paragraphs.find(p=>p.id===b.paragraph_id);
    return Array.from(p.text).slice(b.offset,b.offset+5).join('');
  }),['延壽既與修','以為短也。','為限斷，非','及退，又安','帝紀者，皆','亦有李崇此']);
  const text=paragraphs.map(p=>p.text).join('\n\n');
  assert.equal(createHash('sha256').update(text).digest('hex'),t.text_sha256);
  assert.match(text,/未嘗細考也。$/);
  assert.doesNotMatch(text,/洛陽伽藍記/);
  const notes=paragraphs.flatMap(p=>{
    let last=0;
    const chars=Array.from(p.text);
    return p.notes.map(({start,end})=>{
      assert.ok(last<=start && start<end && end<=chars.length);
      last=end;
      return chars.slice(start,end).join('');
    });
  });
  assert.equal(notes.length,19);
  for(const history of [true,false]){
    const html=yuHTML(entry,history);
    assert.deepEqual([...html.matchAll(/class="sk-page-link" href="[^"]+#page=(\d+)"/g)].map(m=>+m[1]),[9,10,11,12,13,14]);
    assert.equal((html.match(/aria-label="PDF · \d+">〔\d+〕<\/a>/g)||[]).length,6);
    assert.deepEqual([...html.matchAll(/<small>(.*?)<\/small>/g)].map(m=>m[1]),notes);
    for(const p of paragraphs){
      assert.ok(p.id.startsWith(t.id+':'));
      const body=html.split('id="'+p.id+'" data-source-text>')[1].split(/<\/(?:p|blockquote)>/)[0];
      assert.equal(body.replace(/<a .*?<\/a>|<\/?small>/g,''),p.text);
    }
  }
});
test('Each printed passage has one stable location in the two pinned witnesses',()=>{
  assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
  assert.deepEqual(volumes.map(v=>v.source.revision),[13500207,13500209]);
  for (const [i,v] of volumes.entries()) {
    const path='corpus/siku-zongmu/04'+(i+5)+'.json';
    assert.equal(realpathSync(new URL('../data/'+path,import.meta.url)),realpathSync(new URL('../'+path,import.meta.url)));
    const ids=v.paragraphs.map(p=>p.id);
    assert.deepEqual(v.annotation,{});
    assert.deepEqual(v.entries.flatMap(e=>e.paragraph_ids),ids);
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(createHash('sha256').update(v.paragraphs.map(p=>p.text).join('\n\n')).digest('hex'),v.text_sha256);
    for(const p of v.paragraphs){
      assert.deepEqual(p.mentions,[]);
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
