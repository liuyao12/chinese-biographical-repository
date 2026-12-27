import {foldVariants} from './search-variants.js';
// A fold covers indentation within one transcription grid. These display
// intervals are deliberately separate from CBR's evidence of kinship.
export function assembleTables(data, originals) {
  const rows = [], cells = new Map(), sections = [], clans = new Map();
  if (data.width !== 12) throw Error('Unexpected grid width');
  for (const table of data.tables) {
    const original = originals.get(table.id);
    if (original && original.source.response_sha256 !== table.source.response_sha256) throw Error(table.id);
    const native = new Map(original?.fragments.flatMap(f => f.rows.map(r => [r.id, r])));
    for (const fragment of table.fragments) {
      const stack = [];
      const surname = fragment.clan === '三公三師' ? fragment.heading : fragment.clan;
      const groups = table.groups.filter(g=>g.fragments.includes(fragment.id));
      const section = {table, fragment, surname, groups, index:rows.length};
      if (!clans.has(surname)) clans.set(surname,[]);
      clans.get(surname).push(section);
      sections.push(section);
      for (const source of fragment.rows) {
        const base = native.get(source.id);
        if (!!base !== !!source.native) throw Error(source.id);
        native.delete(source.id);
        const row = {section, index:rows.length, source, cells:[]};
        rows.push(row);
        for (const item of source.cells) {
          const {id, column} = item;
          const prev = base?.cells[column];
          if (cells.has(id) || (base && (prev?.id !== id || item.text !== undefined))) throw Error(id);
          const text = (prev || item).text;
          const marks = [...(prev?.person_mentions || []), ...(item.unresolved_mentions || [])]
            .sort((a,b) => a.start - b.start);
          const glyphs = Array.from(text);
          let cursor = 0;
          const parts = [];
          for (const mark of marks) {
            const value = glyphs.slice(mark.start,mark.end).join('');
            if (!value || mark.start < cursor || mark.end > glyphs.length ||
                (mark.person_id && value !== mark.surface)) throw Error(mark.id);
            if (cursor < mark.start) parts.push({value:glyphs.slice(cursor,mark.start).join('')});
            parts.push({value, mark});
            cursor = mark.end;
          }
          if (cursor < glyphs.length) parts.push({value:glyphs.slice(cursor).join('')});
          while (stack.length && stack.at(-1).column >= column) stack.pop().end = row.index;
          const parent = stack.at(-1);
          if (parent) parent.branch = true;
          const cell = {id, row, column, text, parts, parent, branch:false, biography:item.biography,
            height:Math.max(72, 22 + 26 * Math.ceil((glyphs.length + (item.biography ? 5 : 0)) / 9))};
          cells.set(id,cell);
          row.cells.push(cell);
          stack.push(cell);
        }
      }
      for (const cell of stack) cell.end = rows.length;
      if (fragment.join) {
        const {anchor,target} = fragment.join;
        const link = cells.get(anchor);
        if (!link || link.row.section.table !== table || link.row.section.surname !== surname ||
            link.end !== section.index || rows[section.index].cells[0].id !== target) throw Error(target);
        section.link = link;
        link.joinEnd = rows.length;
      }
    }
    if (native.size) throw Error(table.id);
  }
  return {rows, cells, sections, clans};
}

export function layout(rows, closed, clan = '') {
  const lines = [];
  let height = 0, count = 0;
  for (let i = 0; i < rows.length;) {
    const row = rows[i++];
    const {section} = row;
    if (clan) {
      if (section.surname !== clan) continue;
      if (row.index === section.index) {
        for (const [depth,group] of section.groups.entries()) {
          if (group.fragments[0] === section.fragment.id) {
            lines.push({row, group, depth, top:height, size:44});
            height += 44;
          }
          if (closed.has(group.id)) break;
        }
      }
      if (section.groups.some(g=>closed.has(g.id))) continue;
    }
    const limit = row.cells.findIndex(c => closed.has(c.id));
    const cells = limit < 0 ? row.cells : row.cells.slice(0,limit+1);
    if (limit >= 0) i = (clan && row.cells[limit].joinEnd) || row.cells[limit].end;
    const size = Math.max(...cells.map(c => c.height));
    lines.push({row, cells, offset:clan && section.link ? 1 : 0, top:height, size});
    height += size;
    count++;
  }
  return {lines, height, count};
}

export function reveal(cell, closed) {
  const {groups,link} = cell.row.section;
  if (link) closed.delete(link.id);
  for (const group of groups) closed.delete(group.id);
  for (let node = cell.parent; node; node = node.parent) closed.delete(node.id);
}

export function findCells(grid, query) {
  const q = foldVariants(query.trim());
  if (!q) return [];
  return Array.from(grid.cells.values()).filter(cell => {
    if (foldVariants(cell.text).includes(q)) return true;
    const {surname} = cell.row.section;
    return q.startsWith(foldVariants(surname)) && q.length > surname.length &&
      cell.parts.some(({value, mark}) => mark && (!mark.role || mark.role === 'name') && foldVariants(surname + value) === q);
  });
}

// The row under a pixel in the scrollable body, excluding the fixed header.
export function lineAt(lines, pixel) {
  let lo = 0, hi = lines.length;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].top <= pixel) lo = mid;
    else hi = mid;
  }
  return lo;
}
