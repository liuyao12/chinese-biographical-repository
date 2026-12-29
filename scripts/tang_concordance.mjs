// Build a private research concordance from verified source lines. No passages are copied.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import data from '../assets/tang-minister-data.js';
import {verify,range,plain,markers,fixed} from '../assets/tang-witness.js';

const [cache,dir]=process.argv.slice(2);
if (!cache || !dir) throw Error('node scripts/tang_concordance.mjs CACHE OUTPUT');
const {volumes,rows}=data;
const text=new Map();
for (const [key,v] of Object.entries(volumes)) {
  const [,revid,content]=JSON.parse(await readFile(join(cache,key+'.json'),'utf8'));
  text.set(key,await verify(v,{revid,slots:{main:{content}}}));
}
const records=new Map(), csv=[];
const counts={office:0,kin:0,time:0,life:0};
const kinds={heading:'列傳有題',attached:'附傳',inline:'無題附敘',embedded:'段內短記',
  missing:'待查',lead:'旁證',annals:'本紀'};
const scopes={summary:'各姓小結',cell:'表格補列',supplement:'相表等補列',context:'另案辨析'};
const column=(s)=>'"'+String(s).replaceAll('"','""')+'"';
const line=(values)=>csv.push(values.map(column).join(','));
const locate=([key,a,b=a])=>(key[0]==='X'?'新唐書':'舊唐書')+volumes[key].title+' '+a+(b===a?'':'–'+b);
line(['查考名','異名與參照形','來源分組','世系表格ID','表文及旁證行號',
  ...['新唐書','舊唐書'].flatMap(w=>['範圍','卷與行號','固定版本','續卷','CBR段落ID'].map(c=>w+c)),
  '辨析','通讀札記ID']);
for (const row of rows) {
  const evidence=[...(row.prose?[row.prose]:[]),...(row.imperial||[]),...row.calendar,...(row.related||[])];
  const output=[row.name,row.forms.join('、'),scopes[row.scope],
    (row.cells||[]).map(pair=>pair[1]).join(' '),evidence.map(locate).join('；')];
  for (const w of ['X','J']) {
    const [kind,spans]=row[w];
    const refs=row.passages?.[w]||[];
    const revisions=Array.from(new Set(spans.map(([k])=>fixed(volumes[k]))));
    output.push(kinds[kind],spans.map(locate).join('；'),revisions[0]||'',revisions[1]||'',refs.map(p=>p[4]).join(' '));
    for (const [key,a,b] of spans) {
      const lines=text.get(key);
      assert(range(lines,a,b).length>0);
      for (let i=a;i<=b;i++) {
        const source=lines[i-1];
        if (!plain(source)) continue;
        const id=key+'/'+i;
        if (!records.has(id)) {
          // Positions are Unicode code points in unaltered wikitext, with exclusive ends.
          const marks=[];
          let pos=0, offset=0;
          for (const m of markers(source)) {
            offset+=Array.from(source.slice(pos,m.index)).length;
            const end=offset+Array.from(m.value).length;
            marks.push([m.tag,offset,end]);
            pos=m.index+m.value.length;
            offset=end;
            counts[m.tag]++;
          }
          const v=volumes[key];
          records.set(id,{book_id:v.book_id, revision:v.revision, line:i,
            sha256:createHash('sha256').update(source).digest('hex'),
            references:[], candidates:[], marks});
        }
        const entry=records.get(id);
        entry.candidates.push([row.name,kind]);
        for (const [k,start,last,chapter,paragraph,sid] of refs) {
          if (k===key && start<=i && i<=last && !entry.references.some(r=>r[2]===paragraph))
            entry.references.push([sid,chapter,paragraph]);
        }
      }
    }
  }
  line([...output,row.note||'',row.reading||'']);
}
await mkdir(dir,{recursive:true});
await writeFile(join(dir,'CBR-Tang-biographies.csv'),'\ufeff'+csv.join('\r\n')+'\r\n');
await writeFile(join(dir,'CBR-Tang-lines.jsonl'),Array.from(records.values(),r=>JSON.stringify(r)).join('\n')+'\n');
console.log({entries:rows.length,lines:records.size,counts});
