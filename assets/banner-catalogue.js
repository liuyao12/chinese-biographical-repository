import zh from './discovery-locale.js';

// Text and date positions are local to one unit in one fixed transcription.
export function dateLabel(d) {
  if(!d) return '';
  return (/^[元一二三四五六七八九十]/u.test(d.text)?'〔'+d.era+'〕':'')+d.text;
}

export const evidenceKinds={
  start:'Appointment order or record',end:'Removal or reassignment',death:'Death dated from two records',
  by:'Vacant by this year',office:'In office',officeOther:'Other office or service',
  possibleStart:'Possible appointment',possibleEnd:'Possible removal',proposal:'Nomination only',
  transfer:'New post dated',retained:'Retained in office',confirm:'Register corroborated',
  conflict:'Conflicting chronology',order:'Prior order',unit:'Unit history'
};

export const readingKinds={
  glyph:'Variant character',context:'Other form in the entry',uncertain:'Possible variant',
  short:'Short form',renamed:'Renamed',roll:'Banner roll cited in the note',
  surface:'Original spelling',parallel:'Form in a related record'
};
export function readings(x) {
  return [...(x.surface?[{kind:'surface',form:x.surface}]:[]),...(x.readings||[]),
    ...(x.evidence||[]).filter(e=>e.alias).map(e=>({kind:'parallel',form:e.alias}))];
}

export function prior(u,i) {
  const x=u.holders[i];
  if(!i||x.sequence) return;
  const n=x.predecessor??i;
  return {n,name:u.holders[n-1].name};
}

export const volumeURL=u=>'https://zh.wikisource.org/w/index.php?oldid='+u.volumeRevision;

export function termDate(unit,x,key,references) {
  const local=unit.dates[x[key]];
  if(local) return local;
  const e=x.evidence?.find(e=>e.kind===key || (key==='end' && e.kind==='death'));
  return e && references[e.ref];
}

function csv(rows) {
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  return '\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
}

export function evidenceCSV({units,references}) {
  const rows=[['西元年','原紀年','記事類別','姓名','對讀異文','條目','錄序','條號','本條字位','出處','編者說明','數位見證']];
  for(const u of units) u.holders.forEach((x,i)=>{
    for(const e of x.evidence||[]) {
      const r=references[e.ref];
      rows.push([r.year,r.text,zh[evidenceKinds[e.kind]],x.name,e.alias,u.title,i+1,u.id,x.at,r.title,e.note,r.url]);
    }
  });
  return csv([rows[0],...rows.slice(1).sort((a,b)=>a[0]-b[0])]);
}

export function catalogueCSV({units,references}) {
  const rows=[['條號','卷','旗分','類別','職別','條目','錄序','姓名','原字','署兼','親稱','復任所指錄序',
    '接管原紀年','接管西元年','離任或出缺事由','離任或出缺原紀年','離任或出缺西元年','編立原紀年','編立西元年',
    '本條字位','編者說明','志書數位見證','接管紀年出處','離任紀年出處','實錄與檔目考證',
    '前任錄序','前任姓名','承接說明','與前任關係原詞','親稱字位','異寫及改名','繫年用語','仍管原紀年','仍管西元年','首任所涉編立年（非任年）','分卷固定版']];
  for(const u of units) {
    const origin='https://zh.wikisource.org/w/index.php?oldid='+u.revision;
    const formation=u.dates[u.formation];
    u.holders.forEach((x,i)=>{
      const start=termDate(u,x,'start',references),end=termDate(u,x,'end',references);
      const notes=(x.evidence||[]).map(e=>{
        const r=references[e.ref];
        return [zh[evidenceKinds[e.kind]],r.text,r.year,r.title,e.note,r.url].join(' · ');
      });
      const prev=prior(u,i), still=u.dates[x.still];
      rows.push([u.id,u.volume,u.banner,u.division,u.office,u.title,i+1,x.name,x.surface||x.name,x.acting,x.kin||x.relation?.word,x.returnTo,
        dateLabel(start),start?.year,x.reason,dateLabel(end),end?.year,dateLabel(formation),formation?.year,x.at,u.note,origin,
        start&&(start.title||'志書'),end&&(end.title||'志書'),notes.join(' ｜ '),
        prev?.n,prev?.name,x.sequence==='gap'?'中有闕任':x.sequence?'分管或改編':i?'依志書敘次':'本條首見',
        x.relation?.word,x.relation?.at,readings(x).map(v=>zh[readingKinds[v.kind]]+' · '+v.form).join(' ｜ '),
        x.dateBasis,dateLabel(still),still?.year,u.dates[x.inaugural]?.year,volumeURL(u)]);
    });
  }
  return csv(rows);
}
