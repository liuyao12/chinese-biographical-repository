import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {claimSources,citation} from '../assets/jiapu-collection-sources.js';
import {collections,exportCollections} from '../scripts/export_jiapu_collections.mjs';
import {jiapuEventIndex,periodWitnesses} from '../assets/jiapu-event-index.js';

const read=async file=>JSON.parse(await fs.readFile(new URL('../data/'+file+'.json',import.meta.url),'utf8'));
test('collection citations refer to this person and retain their claim scope',async()=>{
  await exportCollections('--check');
  const {snapshots}=await collections();
  assert.equal(Object.keys(snapshots).length,4);
  let count=0;
  for(const key of Object.keys(snapshots)){
    const {references,workspace}=await read('jiapu/'+key);
    for(const [k,r]of Object.entries(references)){
      const p=workspace.people[k];
      if (p && (!r.person_id || r.candidate)) {
        for (const field of ['bYear','dYear']) {
          assert.equal(!!p[field],!!r.vital_sources?.[field],k);
          if(p[field]) assert(!r.candidate && citation(r.attestations[r.vital_sources[field].index],{}));
        }
      }
      if(!r.person_id)continue;
      const profile=await read('corpus/profiles/'+r.person_id);
      const summary=await read('corpus/summaries/'+r.person_id);
      for(const field of ['identity',...Object.keys(r.facts||{})]){
        const refs=claimSources(profile,summary,r,field);
        assert(refs.length && refs.every(row=>citation(row,{})),k+'/'+field);
      }
      assert(!summary.life.birth_derivations && !summary.life.birth.some(d=>d.status==='editorial_derivation'));
      for(const id of r.identity_passages||[]) assert(claimSources(profile,summary,r,'identity').some(o=>(o.paragraph_id||o.table_cell_id)===id),id);
      for(const [claim,ids]of Object.entries(r.facts||{})){
        const [field,target]=claim.split('/');
        for(const id of ids){
          count++;
          if(target){
            const other=references[target]?.person_id;
            const kind={bioFatherId:'father',motherId:'mother',spouses:'spouse',adoptiveFatherIds:'adoptive_father'}[field];
            const rel=profile.relations.find(v=>v.id===id);
            assert(other && rel.predicate===kind && rel.evidence.length && (
              (rel.subject_person_id===profile.id && rel.object_person_id===other) ||
              (kind==='spouse' && rel.object_person_id===profile.id && rel.subject_person_id===other)),id);
          }else if(field==='bYear'||field==='dYear'){
            assert(summary.timeline_sources[id]?.length);
            const [kind,index]=id.match(/^(birth|death)(\d+)$/).slice(1);
            const year=summary.life[kind][index].year_label;
            assert.equal(year.replace(/^(西元|公元)/,'').replace('前','-').split('年')[0],workspace.people[k][field]);
          }else assert(profile.name_components.some(c=>c.paragraph_id===id||c.table_cell_id===id));
        }
      }
    }
  }
  assert(count>2500);
  assert.equal((await read('jiapu/zhouFeudal')).references['zho_roy_001-BAAAAAAAAAAA'].person_id,'nek_dsn_nih_AAAAAAAAA');
  assert.equal(jiapuEventIndex['qwt_zhw_3ki_AИΨK'][2].length,7);
  assert.equal(Object.keys(periodWitnesses['qwt_zhw_3ki_AИΨK']).length,7);
});

test('a direct death report supplies a confirmed birth, while office dates stay separate',async()=>{
  const han=await read('jiapu/hanSouthern'), id='sng_xun_001-';
  const p=han.workspace.people[id], r=han.references[id];
  assert.deepEqual([p.bYear,p.dYear],['1192','1220']);
  assert.equal(r.vital_sources.bYear.basis.age,29);
  assert.equal(r.vital_sources.dYear.index,r.vital_sources.bYear.index);
  const tang=await read('jiapu/tangImperial'), k='tang_full_guanlong_liu_wenjing';
  const a=tang.references[k].attestations.find(row=>row.year===618);
  assert(a.heading<a.line && a.year!==Number(tang.workspace.people[k].dYear));
  const years=tang.references[k].vital_sources;
  assert.deepEqual([tang.workspace.people[k].bYear,tang.workspace.people[k].dYear],['568','619']);
  assert.equal(tang.references[k].attestations[years.dYear.index].year,619);
  assert.equal(tang.references[k].attestations[years.bYear.age_index].age_at_death,52);
  const cell=tang.references.tang_full_guanlong_pei_fashi;
  const profile=await read('corpus/profiles/'+cell.person_id);
  const source=claimSources(profile,profile,cell,'identity')[0];
  assert.match(citation(source,{})[0],/chancellors.html#.*cell=xintangshu-071a-families-t19-r0033-c06/);
});

test('a death year and age can have independent witnesses, but conflicting ages stay open',async()=>{
  const {references,workspace:{people}}=await read('jiapu/tangImperial');
  const id='tang_full_guanlong_yang_da', r=references[id], b=r.vital_sources.bYear;
  assert.deepEqual([people[id].bYear,people[id].dYear],['551','612']);
  assert.equal(r.attestations[b.index].year,612);
  assert.equal(r.attestations[b.age_index].age_at_death,62);
  assert.notEqual(r.attestations[b.index].page,r.attestations[b.age_index].page);
  const zan=people.tang_full_guanlong_yang_zan_zhou;
  assert.equal(zan.dYear,'591');
  assert(!zan.bYear && !references[zan.id].vital_sources.bYear);
});

test('a relative can anchor an identity without supplying a date or resolving a name conflict',async()=>{
  const {references,workspace:{people}}=await read('jiapu/tangImperial');
  const xian=Object.values(people).find(p=>references[p.id].person_id==='qwt_zhw_3ki_AИΨJN');
  const ref=references[xian.id];
  assert(ref.identity_passages.includes('c-jiutangshu-095-northern:l7'));
  assert(ref.facts['bioFatherId/'+ref.father_from_child_list]?.length);
  assert(!xian.bYear);
  const ambiguous=Object.values(people).find(p=>p.surname==='独孤' && p.firstname==='谌');
  const husband=references[ambiguous.id];
  assert.equal(husband.person_id,'ogn_y52_16n');
  assert.equal(husband.identity_passages.length,3);
  assert.match(husband.identity_note,/彥雲/);
  assert(!Object.keys(husband.facts||{}).some(k=>k.startsWith('bioFatherId/')));
  const dou=Object.values(references).flatMap(r=>r.attestations||[])
    .find(a=>a.table_cell_id==='xintangshu-071-xia-families-t145-r0149-c03');
  assert.match(citation(dou,{})[0],/chancellors.html#.*cell=xintangshu-071-xia-families-t145-r0149-c03/);
  assert(!dou.year);
});
