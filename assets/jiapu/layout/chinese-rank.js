// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
function toChineseRank(number) {
  if (!Number.isInteger(number) || number < 1 || number > 99) return '';
  const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (number < 10) return digits[number];
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  return `${tens > 1 ? digits[tens] : ''}十${digits[ones]}`;
}

export { toChineseRank };
