// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
import { remapConnectorLines } from './connector-geometry.js';
// Source-first family packing, adapted from genealogy-timeline/timeline-compaction.js.
// Both views use the same ordering and clearance rules; only their geometry differs.
function compactFamilyLayout(nodes, lines, { rowStep, rowH, widthFor }) {
  if (!nodes.length) return;
  const originalCenters = nodes.map(node => node.y + rowH / 2);
  const indexAtCenter = new Map(originalCenters.map((y, index) => [y, index]));
  const structural = line => !line.isMarriageMerge && !line.isAdoptionCrossLink
    && (!line.isDashed || line.isAdoptionLine);
  const horizontal = nodes.map(() => []);
  lines.filter(line => line.type === 'branch' && structural(line)).forEach(line => {
    const index = indexAtCenter.get(line.y);
    if (index === undefined) return;
    horizontal[index].push({ left: Math.min(line.x, line.x + line.w) - 4,
      right: Math.max(line.x, line.x + line.w) + 4 });
  });
  const ranges = nodes.map(node => ({ left: node.x - 8, right: node.x + widthFor(node) + 8 }));
  const overlaps = (a, b) => a.left < b.right && b.left < a.right;
  const conflicts = (a, b) => overlaps(ranges[a], ranges[b])
    || horizontal[a].some(line => overlaps(line, ranges[b]))
    || horizontal[b].some(line => overlaps(line, ranges[a]));

  // Use traversal depth and occurrence indexes, never birth-year x coordinates
  // or person ids: adopted and repeated profiles can belong to several branches.
  const owners = new Map(), households = new Map(), lastSibling = new Map();
  const childOwners = [], spouseOwners = [], predecessors = nodes.map(() => []);
  nodes.forEach((node, index) => {
    const depth = node.layoutDepth;
    const owner = owners.get(depth);
    const parent = node.isSpouse ? owner : households.get(depth - 1);
    const family = node.isSpouse ? `spouses:${owner}` : `children:${owners.get(depth - 1)}`;
    childOwners[index] = node.isSpouse ? undefined : owners.get(depth - 1);
    spouseOwners[index] = node.isSpouse ? owner : undefined;
    if (parent !== undefined) predecessors[index].push(parent);
    if (lastSibling.has(family)) predecessors[index].push(lastSibling.get(family));
    lastSibling.set(family, index);
    if (!node.isSpouse) owners.set(depth, index);
    households.set(depth, index);
    for (const key of owners.keys()) if (key > depth) owners.delete(key);
    for (const key of households.keys()) if (key > depth) households.delete(key);
  });

  // Classify only these displayed occurrences. A parent's displayed partners
  // are direct family to that parent's displayed children, including stepchildren.
  const immediate = (a, b) => spouseOwners[a] === b || spouseOwners[b] === a
    || (spouseOwners[a] !== undefined && spouseOwners[a] === spouseOwners[b]
      && nodes[spouseOwners[a]].gender === 'male')
    || childOwners[a] === b || childOwners[b] === a
    || (childOwners[a] !== undefined && childOwners[a] === childOwners[b])
    || (childOwners[a] !== undefined && childOwners[a] === spouseOwners[b])
    || (childOwners[b] !== undefined && childOwners[b] === spouseOwners[a]);
  const maxSeparation = Math.max(rowStep, rowH * 1.5);
  const separation = (a, b) => immediate(a, b) ? rowStep : maxSeparation;

  // Arrange a subtree internally before fitting it against earlier branches.
  // Every external move translates its complete geometry by one offset, so a
  // hole cannot pull the branch's first rows away from its later descendants.
  const subtreeEnd = index => {
    let end = index + 1;
    while (end < nodes.length && (nodes[end].layoutDepth > nodes[index].layoutDepth
      || spouseOwners[end] === index)) end++;
    return end;
  };
  const husbandCounts = new Map();
  spouseOwners.forEach((owner, index) => {
    if (owner !== undefined && nodes[owner].gender === 'female' && nodes[index].gender === 'male') {
      husbandCounts.set(owner, (husbandCounts.get(owner) || 0) + 1);
    }
  });
  function packBlocks(blocks) {
    const placed = [], placedSet = new Set();
    const placedRows = new Map();
    const rowOf = y => Math.floor(y / maxSeparation);
    blocks.forEach(block => {
      const offsets = block.map(index => nodes[index].y);
      let top = 0;
      block.forEach((index, position) => predecessors[index].forEach(upper => {
        if (placedSet.has(upper)) top = Math.max(top, nodes[upper].y + rowStep - offsets[position]);
      }));
      // Search for a hole fitting every row at its already established offset.
      // Profile bounds, text halos and horizontal connectors constrain packing;
      // vertical stems retain their existing ability to pass behind profiles.
      while (true) {
        let nextTop = top;
        block.forEach((index, position) => {
          const y = top + offsets[position];
          const row = rowOf(y);
          // Only rows within maxSeparation can constrain this placement.
          for (let nearby = row - 1; nearby <= row + 1; nearby++) {
            for (const other of placedRows.get(nearby) || []) {
              const distance = separation(index, other);
              if (Math.abs(y - nodes[other].y) < distance && conflicts(index, other)) {
                nextTop = Math.max(nextTop, nodes[other].y + distance - offsets[position]);
              }
            }
          }
        });
        if (nextTop === top) break;
        top = nextTop;
      }
      block.forEach((index, position) => {
        nodes[index].y = top + offsets[position];
        placed.push(index);
        placedSet.add(index);
        const row = rowOf(nodes[index].y);
        if (!placedRows.has(row)) placedRows.set(row, []);
        placedRows.get(row).push(index);
      });
    });
    return placed;
  }
  function packSubtree(start, end) {
    // A woman's separate marriage households stay in one consecutive block.
    // Their repeated spouses are occurrences, not interchangeable person IDs.
    if ((husbandCounts.get(start) || 0) > 1) {
      const block = [];
      for (let index = start; index < end; index++) {
        nodes[index].y = index === start ? 0
          : nodes[index - 1].y + separation(index, index - 1);
        block.push(index);
      }
      return block;
    }
    nodes[start].y = 0;
    const blocks = [[start]];
    for (let index = start + 1; index < end;) {
      if (nodes[index].isSpouse) {
        nodes[index].y = 0;
        blocks.push([index++]);
      } else {
        const childEnd = Math.min(end, subtreeEnd(index));
        blocks.push(packSubtree(index, childEnd));
        index = childEnd;
      }
    }
    return packBlocks(blocks);
  }
  const roots = [];
  for (let index = 0; index < nodes.length;) {
    const end = subtreeEnd(index);
    roots.push(packSubtree(index, end));
    index = end;
  }
  packBlocks(roots);

  // Remap from the original unique traversal rows exactly once, including
  // marriage/adoption transports. Shared packed rows must never identify nodes.
  const remap = y => {
    const index = indexAtCenter.get(y);
    return index === undefined ? y : nodes[index].y + rowH / 2;
  };
  remapConnectorLines(lines, remap);
}

export { compactFamilyLayout };
