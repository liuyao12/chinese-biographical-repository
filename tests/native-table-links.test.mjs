import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{nativeTableURL,nativeProfileURL,nativeProfileReturn}from'../assets/native-table-links.js';
const table=JSON.parse(readFileSync(new URL('../data/historical-tables/hanshu-016.json',import.meta.url),'utf8'));const row=table.fragments[0].rows[0];const source={table_id:table.id,work_id:table.source.work_id,book_id:table.source.book_id,chapter_id:table.source.chapter_id,table_cell_id:row.cells[0].id,title:table.title};
const hash=url=>new URLSearchParams(new URL(url,'https://example.invalid/').hash.slice(1));
test('same volume16 preserves the Han work,book,chapter and actual native cell',()=>{const url=nativeTableURL(source),p=hash(url);assert.ok(url.startsWith('reader.html#'));assert.equal(p.get('work'),'w-hanshu');assert.equal(p.get('book'),'b-hanshu-016');assert.equal(p.get('chapter'),'table-chapter-hanshu-016');assert.equal(p.get('cell'),'hanshu-016-t1-r068-c00');assert.doesNotMatch(url,/shiji/);});
test('old Shiji links retain the established destination',()=>{const url=nativeTableURL({table_id:'shiji-016',cell_id:'synthetic-cell'});assert.equal(url,'shiji.html#chapter=16&category=biao&cell=synthetic-cell');});
test('other works require all three source identity fields',()=>{for(const key of ['work_id','book_id','chapter_id']){const x={...source};delete x[key];assert.equal(nativeTableURL(x),'',key);}});
test('cannot mislabel a Han table as Shiji16',()=>{for(const change of [{work_id:'w-shiji'},{book_id:'b-shiji-016'},{chapter_id:'table-chapter-shiji-016'}])assert.equal(nativeTableURL({...source,...change}),'');});
test('Shiji does not silently accept contradictory explicit metadata',()=>{assert.equal(nativeTableURL({table_id:'shiji-016',work_id:'w-hanshu'}),'');});
test('executable or path-like table IDs are rejected',()=>{for(const id of ['javascript:alert(1)','../hanshu-016','https://other.invalid/hanshu-016','hanshu-016?work=w-shiji'])assert.equal(nativeTableURL({...source,table_id:id}),'');});
test('cell identifiers cannot overwrite source scope through a query injection',()=>{const x={...source,table_cell_id:'x&work=w-shiji&chapter=wrong'};const p=hash(nativeTableURL(x));assert.equal(p.get('work'),'w-hanshu');assert.equal(p.get('chapter'),'table-chapter-hanshu-016');assert.equal(p.get('cell'),x.table_cell_id);});
test('profile routes retain the source table and person hash separately',()=>{const url=nativeProfileURL('synthetic#person',{...source,axis:'horizontal'}),u=new URL(url,'https://example.invalid/');assert.equal(decodeURIComponent(u.hash.slice(1)),'synthetic#person');assert.equal(u.searchParams.get('table'),'hanshu-016');assert.equal(u.searchParams.get('axis'),'horizontal');assert.equal(u.searchParams.get('work'),'w-hanshu');});
test('profile back-link returns to an actual occurrence in the same source',()=>{const params=new URL(nativeProfileURL('synthetic',source),'https://example.invalid/').searchParams;const context=nativeProfileReturn({table_occurrences:[source]},params);assert.equal(context.href,nativeTableURL(source));assert.match(context.text,/漢書/);});
test('unknown source scope never selects a different work with the same volume',()=>{const params=new URLSearchParams({work:'w-shiji',book:'b-shiji-016',chapter:'table-chapter-shiji-016',table:'hanshu-016'});assert.equal(nativeProfileReturn({table_occurrences:[source]},params),null);});
test('requested cells outside this person occurrences fall back to its own cell',()=>{const params=new URL(nativeProfileURL('synthetic',source),'https://example.invalid/').searchParams;params.set('cell','hanshu-016-another-person');assert.equal(hash(nativeProfileReturn({table_occurrences:[source]},params).href).get('cell'),source.table_cell_id);});
test('axis returns without changing the source',()=>{const params=new URL(nativeProfileURL('synthetic',{...source,axis:'horizontal'}),'https://example.invalid/').searchParams;const p=hash(nativeProfileReturn({table_occurrences:[source]},params).href);assert.equal(p.get('axis'),'horizontal');assert.equal(p.get('work'),'w-hanshu');});

test('table sections retain the actual work, chapter and cell without altering the volume ID', () => {
 for (const id of ['hanshu-015-shi','mingshi-101-branches','qingshigao-164-branches']) {
  const table = JSON.parse(readFileSync(new URL('../data/historical-tables/' + id + '.json', import.meta.url)));
  const cell = table.fragments[0].rows[0].cells[0].id;
  const params = hash(nativeTableURL({...table.source, table_id:id, cell_id:cell}));
  assert.equal(params.get('work'), table.source.work_id);
  assert.equal(params.get('book'), table.source.book_id);
  assert.equal(params.get('chapter'), table.source.chapter_id);
  assert.equal(params.get('table'), id);
  assert.equal(params.get('cell'), cell);
  assert.equal(nativeTableURL({...table.source, chapter_id:table.source.chapter_id+'-wrong', table_id:id}), '');
 }
});
