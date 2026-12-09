// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Index stable geometry once; scrolling visits nearby rows, not the whole tree.
function buildViewportIndex(items, bounds) {
  const bins = new Map(), long = [];
  items.forEach((item, index) => {
    const rect = bounds(item), entry = { item, index, ...rect };
    const first = Math.floor(rect.top / 512), last = Math.floor(rect.bottom / 512);
    if (last - first > 64) { long.push(entry); return; }
    for (let row = first; row <= last; row++) {
      if (!bins.has(row)) bins.set(row, []);
      bins.get(row).push(entry);
    }
  });
  return { query(rect) {
    const candidates = new Set(long);
    for (let row = Math.floor(rect.top / 512); row <= Math.floor(rect.bottom / 512); row++) {
      (bins.get(row) || []).forEach(entry => candidates.add(entry));
    }
    return [...candidates].filter(entry => entry.left <= rect.right && entry.right >= rect.left
      && entry.top <= rect.bottom && entry.bottom >= rect.top)
      .sort((a, b) => a.index - b.index).map(entry => entry.item);
  } };
}
export { buildViewportIndex };
