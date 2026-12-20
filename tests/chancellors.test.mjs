import test from 'node:test';
import assert from 'node:assert/strict';
import {nativeProfileURL, nativeProfileReturn} from '../assets/native-table-links.js';
import {volumeModel, volumeLanding} from '../assets/volume-directory.js';
import {sourcePassageURL} from '../assets/corpus-reader.js';
import {assembleTables,findCells,layout,reveal,lineAt} from '../assets/chancellor-grid.js';
import {readFileSync} from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL('../data/historical-tables/'+name+'.json', import.meta.url)));
const data = read('chancellors');
const originals = new Map(data.tables.filter(t=>t.fragments.some(f=>f.rows.some(r=>r.native))).map(t=>[t.id,read(t.id)]));
const grid = assembleTables(data, originals);
const cells = Array.from(grid.cells.values()), parts=cells.flatMap(c=>c.parts.filter(p=>p.mark));

test('biographies resolve to their own local passage, with separate source and editorial links',()=>{
  const load = path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
  const index = load('data/corpus/xintangshu/index.json');
  const links = cells.filter(c=>c.biography);
  assert.equal(links.length,44);
  assert.deepEqual(links.filter(c=>c.biography.original_link).map(c=>c.biography.name),['孔穎達','孔戣']);
  for (const cell of links) {
    const {target,name,excerpt} = cell.biography;
    const entry = index.chapters.find(e=>e.chapter_id===target.chapter_id);
    const chapter = load(entry.path);
    assert.equal(chapter.work_id,target.work_id);
    assert.equal(chapter.book_id,target.book_id);
    assert.equal(chapter.id,entry.chapter_id);
    const passage = chapter.paragraphs.find(p=>p.id===target.paragraph_id);
    assert.ok(passage.text.includes(cell.parts[0].value),name);
    assert.ok(sourcePassageURL(target).includes('passage='+encodeURIComponent(passage.id)));
    if (!excerpt) {
      assert.equal(passage,chapter.paragraphs[0]);
      if (chapter.id==='c-xintangshu-088-pei-ji') {
        assert.equal(passage.mentions[0].surface,'裴寂');
        assert.ok(chapter.paragraphs.slice(0,7).every(p=>p.annotation_status==='in_progress' && p.mentions.length));
        assert.ok(chapter.paragraphs.slice(7).every(p=>p.annotation_status==='pending' && !p.mentions.length));
      } else {
        assert.ok(chapter.paragraphs.every(p=>p.annotation_status==='pending'));
      }
      assert.equal(chapter.source.image_verified,false);
    }
  }
  const [other,minister] = findCells(grid,'王珪');
  assert.equal(other.biography,undefined);
  assert.equal(minister.biography.target.book_id,'b-xintangshu-098');
  assert.ok(findCells(grid,'蕭瑀')[0].parts[0].mark.person_id);
  assert.equal(findCells(grid,'蕭瑀')[0].biography.name,'蕭瑀');
});

test('all 11 parts have fixed witnesses and use the existing directory and cell IDs',()=>{
  const directory = JSON.parse(readFileSync(new URL('../data/corpus/chapter-directory.json',import.meta.url)));
  const volumes = volumeModel(directory,'w-xintangshu',{chapters:[]});
  assert.equal(data.tables.length,11);
  assert.equal(grid.sections.length,243);
  assert.equal(grid.rows.length,7207);
  assert.equal(cells.length,13931);
  assert.equal(originals.size,9);
  for (const table of data.tables) {
    assert.equal(table.source.chapter_id,'table-chapter-'+table.id);
    const landing = volumeLanding(volumes,table.source.book_id);
    assert.ok(landing.html.includes('chancellors.html#work=w-xintangshu'));
    assert.ok(landing.html.includes('table='+table.id));
    assert.equal(table.source.revision_url,'https://zh.wikisource.org/w/index.php?oldid='+table.source.revision);
  }
  for (const row of grid.rows) {
    const {source,section} = row;
    assert.equal(source.id,section.fragment.id+'-r'+String(source.source_row).padStart(4,'0'));
    let previous = -1;
    for (const cell of row.cells) {
      assert.ok(cell.column > previous && cell.column < 12);
      previous = cell.column;
      assert.equal(cell.id,source.id+'-c'+String(cell.column).padStart(2,'0'));
      assert.equal(cell.parts.map(p=>p.value).join(''),cell.text);
      assert.ok(cell.parts.some(p=>p.mark));
      assert.ok(cell.end > row.index && cell.end <= section.index+section.fragment.rows.length);
      if (cell.parent) assert.equal(cell.parent.row.section,section);
    }
  }
  const nativeRows = grid.rows.filter(r=>r.source.native);
  assert.equal(nativeRows.length,187);
  for (const row of nativeRows) {
    const original = originals.get(row.section.table.id).fragments.flatMap(f=>f.rows).find(r=>r.id===row.source.id);
    assert.ok(row.source.cells.every(c=>!Object.hasOwn(c,'text')));
    assert.deepEqual(original.cells.filter(c=>c.text).map(c=>c.id),row.cells.map(c=>c.id));
  }
});

test('each mention has a separate anchor, including repeated and supplementary characters',()=>{
  assert.equal(new Set(parts.map(p=>p.mark.id)).size,parts.length);
  assert.equal(parts.filter(p=>p.mark.person_id).length,366);
  const persons = JSON.parse(readFileSync(new URL('../data/corpus/persons.json',import.meta.url)));
  const ids = new Set(parts.map(p=>p.mark.person_id).filter(Boolean));
  assert.equal(ids.size,365);
  for (const id of ids) assert.equal(persons[id].id,id);
  assert.equal(parts.filter(p=>!p.mark.person_id).length,16286);
  assert.equal(findCells(grid,'穀熟令，生潁')[0].parts.filter(p=>p.mark).length,17);
  assert.equal(findCells(grid,'八子：承休')[0].parts.filter(p=>p.mark).length,22);
  const [long] = findCells(grid,'𤩁');
  assert.deepEqual(long.parts.filter(p=>p.mark).map(p=>p.value),
    '經 瑜 昈 況 𤩁 義 揖 瑜 恰 忻 恰 忻 連慶 昈 琚 蓬 防 琚 蓬 防 覽 畫'.split(' '));
  assert.equal(findCells(grid,'裴寂')[0].text,'寂字真玄，相高祖。');
  assert.deepEqual(findCells(grid,'   '),[]);
});

test('every profile route retains the same volume and cell, including 卷七十一下',()=>{
  for (const cell of cells) for (const {mark} of cell.parts) {
    if (!mark?.person_id) continue;
    const {table} = cell.row.section;
    const source = {...table.source,table_id:table.id,cell_id:cell.id};
    const href = nativeProfileURL(mark.person_id,source);
    assert.ok(href.startsWith('person.html?'));
    const {searchParams} = new URL(href,'https://example.invalid');
    const back = nativeProfileReturn({table_occurrences:[source]},searchParams);
    assert.ok(back.href.startsWith('chancellors.html#'));
    assert.equal(new URLSearchParams(back.href.split('#')[1]).get('cell'),cell.id);
  }
});

test('folds stop at peers and grid boundaries, retain nested state, and reveal search hits',()=>{
  const [yu] = findCells(grid,'蕭瑀'), [rui] = findCells(grid,'蕭銳');
  const other = grid.rows[0].cells[0];
  const closed = new Set([other.id,rui.id,yu.id]);
  const visible = () => layout(grid.rows,closed).lines;
  const i = visible().findIndex(l=>l.row===yu.row);
  assert.equal(visible()[i].cells.at(-1),yu);
  assert.equal(visible()[i+1].row.source.source_row,129);
  closed.delete(yu.id);
  assert.equal(visible()[i].cells.at(-1),rui);
  assert.equal(visible()[i+1].row.source.source_row,125);
  closed.add(yu.id);
  reveal(rui,closed);
  assert.deepEqual([...closed],[other.id,rui.id]);
  const restored = layout(grid.rows,new Set());
  for (const [index,line] of restored.lines.entries()) {
    assert.equal(lineAt(restored.lines,line.top),index);
    assert.equal(lineAt(restored.lines,line.top+line.size-1),index);
  }
});

test('surname views together cover every source row once, including the distinct supplementary houses',()=>{
  const seen = new Set();
  assert.equal(grid.clans.size,98);
  assert.equal(grid.clans.get('李').length,21);
  assert.equal(grid.clans.get('王').length,15);
  for (const [surname,sections] of grid.clans) {
    const combined = layout(grid.rows,new Set(),surname);
    for (const line of combined.lines) {
      if (line.group) {
        const g = line.group, start = sections.indexOf(line.row.section);
        assert.deepEqual(g.fragments,sections.slice(start,start+g.fragments.length).map(s=>s.fragment.id));
        assert.ok(g.evidence_lines.length);
        const folded = layout(grid.rows,new Set([g.id]),surname);
        assert.equal(folded.lines.filter(l=>l.group===g).length,1);
        assert.deepEqual(folded.lines.filter(l=>!l.group).map(l=>l.row.index),
          combined.lines.filter(l=>!l.group && !g.fragments.includes(l.row.section.fragment.id)).map(l=>l.row.index));
        continue;
      }
      assert.equal(line.row.section.surname,surname);
      assert.ok(!seen.has(line.row.source.id));
      seen.add(line.row.source.id);
      assert.ok(line.cells.at(-1).column+line.offset < data.width);
    }
  }
  assert.equal(seen.size,grid.rows.length);
});

test('joining 崔蔚 and 崔彧 is opt-in and leaves source coordinates and the following branch intact',()=>{
  const [wei] = findCells(grid,'崔蔚'), [yu] = findCells(grid,'崔彧');
  const closed = new Set([wei.id]);
  const original = layout(grid.rows,closed);
  assert.equal(original.lines.find(l=>l.row===yu.row).offset,0);
  const combined = layout(grid.rows,closed,'崔');
  assert.ok(!combined.lines.some(l=>l.row===yu.row));
  assert.ok(combined.lines.some(l=>l.row.section.fragment.line===808));
  reveal(yu,closed);
  const reopened = layout(grid.rows,closed,'崔').lines.find(l=>l.row===yu.row);
  assert.equal(reopened.offset,1);
  assert.equal(yu.column,0);
  assert.equal(yu.row.section.fragment.join.anchor,wei.id);
});
