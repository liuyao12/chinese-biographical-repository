import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {plain, range, verify, labels, highlight} from '../assets/tang-witness.js';
import data from '../assets/tang-minister-data.js';
const {rows,volumes} = data;

test('both histories have an explicit result per entry', () => {
  assert.equal(rows.length,382);
  assert.equal(Object.keys(volumes).length,407);
  assert.equal(new Set(rows.map(r=>r.name)).size,rows.length);
  assert.equal(rows.filter(r=>r.reading).length,5);
  assert.equal(rows.filter(r=>r.studies).length,351);
  assert.equal(rows.filter(r=>r.studies?.X).length,345);
  assert.equal(rows.filter(r=>r.studies?.J).length,337);
  assert.equal(rows.filter(r=>r.compare).length,28);
  assert.equal(rows.filter(r=>r.openings?.X && r.openings?.J).length,109);
  for (const row of rows) for (const w of ['X','J']) {
    const [kind,spans]=row[w];
    assert.equal(Boolean(row.studies?.[w]),['heading','attached','inline','embedded'].includes(kind));
    assert.ok(row.studies || row.note);
    assert.ok(labels[kind]);
    assert.equal(kind==='missing',spans.length===0);
    for (const [volume,a,b] of spans) {
      assert.ok(volumes[volume] && volume.startsWith(w) && a>0 && b>=a);
    }
  }
});

test('family accounts, shared passages, homonyms and variant forms', () => {
  const get = name => rows.find(r=>r.name===name);
  assert.equal(get('魏扶').J[0],'lead');
  assert.equal(get('魏扶').openings,undefined);
  assert.ok(get('魏扶').related.some(([v,line])=>v==='X74下' && line===1036));
  assert.deepEqual(get('高璩').X[1],[['X177',161,161]]);
  assert.equal(get('李元素').X[1][0][0],'X106');
  assert.equal(get('李元素').J[1][0][0],'J81');
  assert.equal(get('韋溫').J[1][0][0],'J183');
  assert.equal(get('蕭寘').X[0],'embedded');
  assert.deepEqual(get('王璿').J,['lead',[['J82',26,26]]]);
  assert.deepEqual(get('崔詧').J,['lead',[['J87',12,12]]]);
  assert.equal(get('沈君諒').J[0],'missing');
  assert.ok(get('武什方').related.some(([k,i])=>k==='Z205' && i===128));
  assert.equal(get('李福').scope,'context');
  assert.equal(get('崔慎由').J[1].length,2);
  assert.deepEqual(get('韋貽範').X,get('蘇檢').X);
  assert.equal(get('杜黃裳').cells.length,2);
  assert.ok(get('李藩').forms.includes('李籓'));
  assert.equal(get('李适').J[1].length,2);
});

test('reject changed revisions and preserve original line coordinates', async () => {
  const content='==示例==\n\n{{YL|元年}}，同平章事。𣏌<script>fault()</script>';
  const source={revision:5,sha256:createHash('sha256').update(content).digest('hex')};
  const rev={revid:5,slots:{main:{content}}};
  const lines=await verify(source,rev);
  await assert.rejects(verify(source,{...rev,revid:6}),/revision/);
  await assert.rejects(verify({...source,sha256:'00'},rev),/digest/);
  assert.equal(plain(lines[2]),'元年，同平章事。𣏌<script>fault()</script>');
  assert.match(range(lines,3,3),/<sup>3<\/sup>/);
  assert.match(range(lines,3,3),/𣏌&lt;script/);
  assert.match(range(lines,3,3,true),/\{\{YL/);
  assert.throws(()=>range(lines,3,4));
  assert.match(highlight('𣏌同平章事'),/𣏌<mark data-tag="office">同平章事/);
});
