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
      if (p && (!r.person_id || r.candidate)) assert(!p.bYear && !p.dYear,k);
      if(!r.person_id)continue;
      const profile=await read('corpus/profiles/'+r.person_id);
      const summary=await read('corpus/summaries/'+r.person_id);
      for(const field of ['identity',...Object.keys(r.facts||{})]){
        const refs=claimSources(profile,summary,r,field);
        assert(refs.length && refs.every(row=>citation(row,{})),k+'/'+field);
      }
      assert(!summary.life.birth_derivations && !summary.life.birth.some(d=>d.status==='editorial_derivation'));
      for(const id of r.identity_passages||[]) assert(profile.occurrences.some(o=>o.paragraph_id===id),id);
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

test('a relative can anchor an identity without supplying a date or resolving a name conflict',async()=>{
  const {references,workspace:{people}}=await read('jiapu/tangImperial');
  const xian=Object.values(people).find(p=>references[p.id].person_id==='qwt_zhw_3ki_AИΨJN');
  const ref=references[xian.id];
  assert(ref.identity_passages.includes('c-jiutangshu-095-northern:l7'));
  assert(ref.facts['bioFatherId/'+ref.father_from_child_list]?.length);
  assert(!xian.bYear);
  const ambiguous=Object.values(people).find(p=>p.surname==='独孤' && p.firstname==='谌');
  assert(!references[ambiguous.id].person_id);
});
