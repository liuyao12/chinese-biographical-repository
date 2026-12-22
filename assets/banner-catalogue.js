// Text and date positions are local to one unit in one fixed transcription.
export function dateLabel(d) {
  if(!d) return '';
  return (/^[元一二三四五六七八九十]/u.test(d.text)?'〔'+d.era+'〕':'')+d.text;
}

export function catalogueCSV(units) {
  const rows=[['條號','卷','旗分','類別','職別','條目','錄序','姓名','原字','署兼','親稱','復任所指錄序',
    '接管原紀年','接管西元年','離任或出缺事由','離任或出缺原紀年','離任或出缺西元年','編立原紀年','編立西元年',
    '本條字位','編者說明','數位見證']];
  for(const u of units) {
    const origin='https://zh.wikisource.org/w/index.php?oldid='+u.revision;
    const formation=u.dates[u.formation];
    u.holders.forEach((x,i)=>{
      const start=u.dates[x.start],end=u.dates[x.end];
      rows.push([u.id,u.volume,u.banner,u.division,u.office,u.title,i+1,x.name,x.surface||x.name,x.acting,x.kin,x.returnTo,
        dateLabel(start),start?.year,x.reason,dateLabel(end),end?.year,dateLabel(formation),formation?.year,x.at,u.note,origin]);
    });
  }
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  return '\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
}
