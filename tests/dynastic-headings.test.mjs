import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {headingParts,indexHeadings,citationHeading,volumeHeading} from '../assets/dynastic-headings.js';

const read=file=>JSON.parse(fs.readFileSync(new URL('../data/corpus/'+file,import.meta.url)));
const {works}=read('chapter-directory.json');
indexHeadings(works);
const names=parts=>parts?.filter(p=>p.proper).map(p=>p.text)??[];
const marks=(title,n,part)=>names(headingParts(title,works.find(w=>w.title===title).books.find(
  b=>b.number===n && (!part||b.part===part))));

test('directory, volume links and citations agree across the 24 histories without changing any text',()=>{
  const expected={
    史記:69,漢書:54,後漢書:65,三國志:48,晉書:81,宋書:42,南齊書:25,梁書:37,陳書:24,
    魏書:66,北齊書:31,周書:35,隋書:34,南史:46,北史:56,舊唐書:126,新唐書:105,
    舊五代史:64,新五代史:45,宋史:184,遼史:31,金史:58,元史:72,明史:160
  };
  const counts={};
  for(const work of works) for(const b of work.books) {
    const parts=headingParts(work.title,b);
    assert.deepEqual(volumeHeading(b.book_id,b.citation_title),parts,b.book_id);
    assert.deepEqual(citationHeading(work.title,b.citation_title),parts,b.book_id);
    if(!parts) continue;
    counts[work.title]=(counts[work.title]||0)+1;
    assert.equal(parts.map(p=>p.text).join(''),b.citation_title,b.book_id);
    assert.ok(names(parts).length,b.book_id);
    for(const text of names(parts)) assert.doesNotMatch(text,/列傳|本紀|世家|[（）()+，:]|^\s|\s$|^[二三四兩]$/u);
  }
  assert.deepEqual(counts,expected);
});

test('the numbered Shiji reader uses the same boundaries, including in pagination',()=>{
  for(const row of read('index.json').chapters) {
    const b=works.find(w=>w.title==='史記').books.find(b=>b.number===row.number);
    if(row.book_id) assert.equal(row.book_id,b.book_id);
    const parts=headingParts('史記',{number:row.number,citation_title:row.title});
    assert.deepEqual(names(parts),names(citationHeading('史記',b.citation_title)),row.title);
    if(parts) assert.equal(parts.map(p=>p.text).join(''),row.title);
  }
  assert.deepEqual(marks('史記',62),['管','晏']);
  assert.deepEqual(marks('史記',99),['劉敬','叔孫通']);
  assert.deepEqual(marks('史記',109),['李']);
});

test('names, surname abbreviations, compounds, counts and divided volumes',()=>{
  assert.deepEqual(marks('漢書',31),['陳勝','項籍']);
  assert.deepEqual(marks('漢書',75),['眭','夏侯','京','翼','李']);
  assert.deepEqual(marks('後漢書',30,'上'),['蘇竟','楊厚']);
  assert.deepEqual(marks('後漢書',30,'下'),['郎顗','襄楷']);
  assert.deepEqual(marks('後漢書',41),['第五','鍾離','宋','寒']);
  assert.deepEqual(marks('後漢書',74,'下'),['袁紹','劉表']);
  assert.deepEqual(marks('三國志',8),['公孫','陶','張']);
  assert.deepEqual(marks('三國志',28),['王','毌丘','諸葛','鄧','鍾']);
  assert.deepEqual(marks('三國志',49),['劉繇','太史慈','士燮']);
  assert.deepEqual(marks('新唐書',91).slice(3,5),['李襲志','姜謨']);
  assert.deepEqual(marks('新唐書',147),['王','魯','辛','馮','李','曲','盧']);
  assert.deepEqual(marks('新唐書',167),['白','裴','崔','韋','李','皇甫','王']);
});

test('rank, kinship, alternate names, rare characters and different name conventions',()=>{
  assert.deepEqual(marks('晉書',106),['石季龍','石虎']);
  assert.equal(marks('南齊書',43)[2],'謝𤅢');
  assert.deepEqual(marks('梁書',15),['謝朏','覽']);
  assert.ok(marks('梁書',35).includes('子範'));
  assert.ok(marks('北史',55).includes('赫連 子悅'));
  assert.deepEqual(marks('舊唐書',64).slice(13,15),['鳳','元慶']);
  assert.deepEqual(marks('宋史',483),['周','高','留','陳']);
  assert.deepEqual(marks('遼史',30),['耶律淳','耶律雅里','耶律大石']);
  assert.deepEqual(marks('金史',76).slice(4,7),['宗本','阿魯','蕭玉']);
  assert.deepEqual(marks('元史',134).slice(-4),['朵羅台','闊闊出','脫歡','也先不花']);
  assert.deepEqual(marks('明史',122),['郭子興','韓林兒']);
});

test('thematic titles, non-history works and unmatched wording get no guessed names',()=>{
  for(const [work,n] of [['史記',86],['漢書',24],['後漢書',67],['新唐書',120],['新唐書',131],['舊唐書',175],['清史稿',221]])
    assert.deepEqual(marks(work,n),[]);
  assert.equal(citationHeading('別集','管晏列傳'),null);
  assert.equal(volumeHeading('b-hanshu-031','陳勝項籍傳選段'),null);
  assert.equal(headingParts('史記',{number:62,citation_title:'管晏列傳選段'}),null);
});
