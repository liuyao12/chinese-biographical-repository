import {sourcePassageURL} from './corpus-reader.js';
import {nativeTableURL} from './native-table-links.js';
import {sourceCitation} from './source-caption.js';
import {safeURL} from './core.js';
import {publishedYear} from './jiapu/layout/cbr-tree.js';

// A search lead or a match to another member of the family is never
// evidence for this claim. Resolve IDs against the same profile revision.
export function claimSources(profile,summary,ref,field) {
  if (!profile || profile.id!==ref.person_id || summary?.id!==profile.id) return [];
  const ids=field==='identity'?ref.identity_passages:ref.facts?.[field];
  const rows=(ids||[]).flatMap(id=>{
    if (field==='bYear'||field==='dYear') {
      const kind=field==='bYear'?'birth':'death';
      const m=/^(birth|death)(\d+)$/.exec(id);
      const row=m && m[1]===kind && summary.life[kind][Number(m[2])];
      if (ref.candidate || !row || !['source_attested','editorial_provisional','confirmed_from_death_age'].includes(row.status) ||
          ['unresolved','alternative'].includes(row.choice) ||
          publishedYear([row])!==publishedYear(summary.life[kind])) return [];
      return summary.timeline_sources?.[id] || [];
    }
    if (field.includes('/')) return profile.relations.find(r=>r.id===id)?.evidence || [];
    if (field==='identity') {
      const cell=profile.table_occurrences?.find(o=>o.cell_id===id && o.mention?.person_id===profile.id);
      if (cell) return [{...cell,table_cell_id:id}];
      return profile.occurrences.flatMap(o=>{
        if (o.paragraph_id===id) return [o];
        const mid=Object.keys(o.mention_paragraph_ids||{}).find(m=>o.mention_paragraph_ids[m]===id);
        return mid && o.paragraph_ids?.includes(id) ? [{...o,paragraph_id:id,mention_id:mid}] : [];
      });
    }
    return profile.name_components.filter(c=>c.paragraph_id===id || c.table_cell_id===id);
  });
  return rows.map(row=>{
    const chapter=row.chapter_id || row.paragraph_id?.split(':')[0];
    const src=chapter && profile.sources.find(s=>s.chapter_id===chapter);
    return {...src,...row,caption:field==='identity'?row.title:''};
  });
}

export function citation(r,directory) {
  if (r.url && safeURL(r.url)) return [r.url,r.publication||r.label];
  if (r.revision && r.page && r.line) {
    const title=r.page.replace(' (維基文庫點校本)/',' · ');
    const heading=r.heading?'，年題第'+r.heading+'行':'';
    return ['https://zh.wikisource.org/w/index.php?oldid='+encodeURIComponent(r.revision),
      title+' 原始碼第'+r.line+'行'+heading];
  }
  if (r.table_cell_id) {
    const url=nativeTableURL(r);
    if (url) return [url,(r.table_id.startsWith('shiji-')?'《史記》卷'+Number(r.table_id.slice(-3)):
      r.title||sourceCitation(r,directory))+' · '+r.table_cell_id.slice(r.table_id.length+1)];
  }
  if (r.paragraph_id) {
    const url=sourcePassageURL(r);
    if (url) return [url,(r.caption || sourceCitation(r,directory))+' · '+r.paragraph_id.split(':').slice(1).join(':')];
  }
  return null;
}
