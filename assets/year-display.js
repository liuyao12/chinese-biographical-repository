// Compact normalized labels at the display boundary. Source passages, dates
// as written, and the versioned summary format remain independent.
export function compactYears(label = '') {
  return String(label ?? '')
    .replace(/(?:西元|公元)\s*(前?)\s*(\d+)(?:至(?:西元|公元)?(前?\d+))?\s*年(?:（中國曆年）)?/gu,
      (_, before, start, end) => before + start + (end ? '至' + end : ''))
    .replace(/(\d{3,4})年(?=刊|攝|繪|出版|[，。、）]|$)/gu, '$1')
    .replace(/（中國曆年範圍）/gu, '（範圍）')
    .replace(/按虛歲推算生於\s*(前?)\s*(\d+)\s*年〔中國曆年〕/gu, '推算生於$1$2');
}

export function yearCycle(year) {
  if (!Number.isSafeInteger(year) || !year || Math.abs(year) > 9999) return '';
  const index = (year + (year < 0 ? 1 : 0) - 4) % 60 + 60;
  return '甲乙丙丁戊己庚辛壬癸'[index % 10] + '子丑寅卯辰巳午未申酉戌亥'[index % 12];
}

export function yearWithCycle(label) {
  const text = compactYears(label);
  const match = /^(前|-)?([1-9]\d{0,3})$/u.exec(text);
  if (!match) return text;
  return (match[1] ? '前' : '') + match[2] + ' ' + yearCycle(Number(match[2]) * (match[1] ? -1 : 1));
}

export function ageNumeral(value) {
  const digits = '零一二三四五六七八九';
  return String(value ?? '').trim().replace(/^(約|约|~)?([1-9]\d{0,3})$/u, (_, approx, n) => {
    let result = '', zero = false;
    for (let i = 0; i < n.length; i++) {
      const digit = Number(n[i]), power = n.length - i - 1;
      if (!digit) { zero = true; continue; }
      if (zero) result += '零';
      zero = false;
      if (i || power !== 1 || digit !== 1) result += digits[digit];
      result += ['','十','百','千'][power];
    }
    return (approx ? '約' : '') + result;
  });
}

export function agePhrase(value) {
  const text = ageNumeral(String(value ?? '').trim().replace(/^(?:年)?([約约~]?\d+)\s*[歲岁]$/u, '$1'));
  if (!text) return '';
  return /^(?:約)?[零一二三四五六七八九十百千]+$/u.test(text) ? '年' + text + '歲' : text;
}

export function compactAge(label) {
  return compactYears(label)
    .replace(/^(\d+)\s*歲/u, (_, n) => agePhrase(n))
    .replace(/虛歲(\d+)/gu, (_, n) => agePhrase(n));
}

export function calculatedAge(birth, death) {
  const b = Number(birth), d = Number(death);
  if (!Number.isSafeInteger(b) || !Number.isSafeInteger(d) || !b || !d || d < b) return null;
  return d - b + (b < 0 && d > 0 ? 0 : 1);
}
