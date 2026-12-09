// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
const digits = '一二三四五六七八九';

function toChineseRank(number) {
  if (!Number.isInteger(number) || number < 1 || number > 99) return '';
  if (number < 10) return digits[number - 1];
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  return `${tens > 1 ? digits[tens - 1] : ''}十${ones ? digits[ones - 1] : ''}`;
}

function parseChineseRank(value) {
  const text = String(value ?? '').trim();
  if (/^[1-9]\d?$/.test(text)) return Number(text);
  if (text.length === 1 && digits.includes(text)) return digits.indexOf(text) + 1;
  const match = /^([一二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(text);
  if (!match) return null;
  const [, tens, ones] = match;
  return (tens ? digits.indexOf(tens) + 1 : 1) * 10 + (ones ? digits.indexOf(ones) + 1 : 0);
}

export { toChineseRank, parseChineseRank };
