import {publishedYear} from './jiapu/layout/cbr-tree.js';

// Only read dates attached to the event. In particular a year in a death
// citation does not supply a month for a birth calculated from that death.
const cycle = '[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]';
const day = '(?:初?[一二三四五六七八九十廿卅有〇零兩两0-9]+日)';
const month = '(?:[閏闰](?:正|冬|臘|腊|十[一二]?|[一二三四五六七八九])?|正|冬|臘|腊|十[一二]?|[一二三四五六七八九]|1[0-2]|[1-9])月';
const calendarDate = new RegExp('(?:^|[年載载春夏秋冬其歲嵗，、：\\s]|'+cycle+')(' + month +
  '(?!餘|余|後|后|間|间|而)(?:[，、]?'+cycle+'朔)?(?:[，、]?'+day+')?(?:[，、]?'+cycle+')?[朔晦望]?)','u');
const dayOnly = new RegExp('^(?:'+day+'|'+cycle+'[朔晦望]?)$','u');

export function dateDetail(value) {
  const parts = String(value || '').split('／').map(raw => {
    const date = raw.replace(/^.*（原文[：:]\s*(.+)）$/u,'$1').trim()
      .replace('大足元年六[月]廿六日', '大足元年六月廿六日');
    if (/推算|推定|月餘|月余|月而|旬日|[年載载月日]至.{0,8}月/u.test(date)) return '';
    if (dayOnly.test(date)) return date;
    return calendarDate.exec(date)?.[1]?.replace(/[，、]/gu,'') || '';
  });
  return [...new Set(parts.filter(Boolean))].join('／');
}

export function vitalDate(person,profile,kind) {
  const birth = kind === 'birth';
  const local = birth ? person.bDate : person.dDate;
  if (local) return local;
  const year = String((birth ? person.bYear : person.dYear) || '');
  const rows = (profile.life?.[kind] || []).filter(r => !['alternative','unresolved'].includes(r.choice));
  const row = rows.find(r=>year && publishedYear([r]) === year)
    || (!year && rows.length === 1 && !rows[0].year_label ? rows[0] : null);
  return row && row.status !== 'editorial_derivation' ? row.date_detail || dateDetail(row.source_date) : '';
}
