// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
const LATIN_SUFFIX_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LATIN_EXTENDED_SUFFIX_CHARS = 'ÆÐÞØŒŁŊŦĦĐẞÅÄÖÜÑÇŠŽČĞİŞŴŶŸ';
const GREEK_CAPITAL_SUFFIX_CHARS = 'ΓΔΘΛΞΠΣΦΨΩ';
const CYRILLIC_CAPITAL_SUFFIX_CHARS = 'БДЖЗИЙЦЧШЩЪЫЬЭЮЯ';
const ID_SUFFIX_CHARS = [
  LATIN_SUFFIX_CHARS,
  GREEK_CAPITAL_SUFFIX_CHARS,
  CYRILLIC_CAPITAL_SUFFIX_CHARS,
  LATIN_EXTENDED_SUFFIX_CHARS
].join('');
const ID_SUFFIX_CHAR_LIST = Array.from(ID_SUFFIX_CHARS);

function isValidSuffixChar(value) {
  const chars = Array.from(String(value || ''));
  if (chars.length !== 1) return false;
  return ID_SUFFIX_CHARS.includes(chars[0]);
}

function isValidDescendantSuffix(value) {
  const chars = Array.from(String(value || ''));
  return chars.length > 0 && chars.every(isValidSuffixChar);
}

function getIdSuffixChar(index) {
  const safeIndex = Math.max(0, Math.floor(Number(index) || 0));
  if (safeIndex < ID_SUFFIX_CHAR_LIST.length) return ID_SUFFIX_CHAR_LIST[safeIndex];
  return '';
}

function isSchemaPersonId(id) {
  const match = String(id || '').match(/^([a-z0-9]{3}_[a-z0-9]{3}_[a-z0-9]{3}-)(.*)$/);
  if (!match) return false;
  return !match[2] || isValidDescendantSuffix(match[2]);
}

export {
  ID_SUFFIX_CHARS,
  ID_SUFFIX_CHAR_LIST,
  getIdSuffixChar,
  isSchemaPersonId,
  isValidDescendantSuffix,
  isValidSuffixChar
};
