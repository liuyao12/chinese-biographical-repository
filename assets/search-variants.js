// Search only. Keep the original spelling for display and identity checks.
// Preserve UTF-16 offsets so chapter matches can highlight the source text.
export function foldVariants(text) {
  return text.replace(/麐/g,'麟').replace(/濬/g,'浚');
}
