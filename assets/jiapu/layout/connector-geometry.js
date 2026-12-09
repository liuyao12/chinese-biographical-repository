// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// All connectors use centerline endpoints; stroke rectangles are derived once.
import { buildViewportIndex } from './viewport-index.js';
function connectorRect(line, width) {
  const half = width / 2;
  const start = line.trimTransportMergeStart ? 0 : half;
  const end = line.trimTransportMergeEnd ? 0 : half;
  const x = Number(line.x || 0), y = Number(line.y || 0);
  return line.type === 'branch'
    ? { drawX: x - start, drawY: y - half, drawW: Math.max(0, Number(line.w || 0)) + start + end, drawH: width }
    : { drawX: x - half, drawY: y - start, drawW: width, drawH: Math.max(0, Number(line.h || 0)) + start + end };
}

function remapConnectorLines(lines, remap) {
  // Capture junctions before moving rows. A stem's intermediate junction can
  // move farther than either old endpoint when branches compact independently.
  const junctions = new Map();
  const group = line => `${line.parentRenderKey || line.parentId || ''}|${line.householdSpouseId || ''}|${line.repeatedPersonId || ''}|${line.isMarriageMerge ? 'marriage' : line.isAdoptionCrossLink ? 'adoption' : 'family'}`;
  const key = (line, x) => `${group(line)}|${Number(x).toFixed(6)}`;
  lines.forEach(line => {
    if (line.type !== 'branch') return;
    [line.x, Number(line.x) + Number(line.w || 0)].forEach(x => {
      const k = key(line, x);
      if (!junctions.has(k)) junctions.set(k, []);
      junctions.get(k).push(Number(line.y));
    });
  });
  lines.forEach(line => {
    const start = Number(line.y);
    if (line.type !== 'stem') { line.y = remap(start); return; }
    const end = start + Number(line.h || 0);
    const ys = [remap(start), remap(end)];
    (junctions.get(key(line, line.x)) || []).forEach(y => {
      if (y >= Math.min(start, end) - 0.000001 && y <= Math.max(start, end) + 0.000001) ys.push(remap(y));
    });
    line.y = Math.min(...ys);
    line.h = Math.max(...ys) - line.y;
  });
}

// Merge the painted intervals, after focus visibility and colors are assigned.
// Relationship ownership has already been resolved; it must not prevent two
// visually identical strokes from sharing a single interval.
function mergeCoincidentConnectorLines(lines) {
  const groups = new Map();
  const untouched = [];
  const epsilon = 0.000001;
  lines.forEach((line, index) => {
    if (!['stem', 'branch', 'marriage'].includes(line.type)) {
      untouched.push({ line, index });
      return;
    }
    const horizontal = line.type === 'branch';
    const start = Number(horizontal ? line.x : line.y);
    const end = start + Number(horizontal ? line.w : line.h);
    const axis = Number(horizontal ? line.y : line.x);
    if (![start, end, axis].every(Number.isFinite) || end <= start) {
      untouched.push({ line, index });
      return;
    }
    const key = [horizontal ? 'branch' : 'stem', axis.toFixed(6), !!line.isDashed,
      line.isDashed ? '#000' : line.lineColor, horizontal ? line.drawH : line.drawW,
      !!line.isOutsideViewRoot].join('|');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ line: { ...line }, start, end, index });
  });
  groups.forEach(intervals => {
    intervals.sort((a, b) => a.start - b.start || b.end - a.end);
    let current;
    intervals.forEach(next => {
      if (!current || next.start > current.end + epsilon) {
        current = next;
        untouched.push(current);
        return;
      }
      current.index = Math.min(current.index, next.index);
      current.line.lineZIndex = Math.max(current.line.lineZIndex || 0, next.line.lineZIndex || 0);
      if (Math.abs(next.end - current.end) <= epsilon) {
        current.line.trimTransportMergeEnd = !!current.line.trimTransportMergeEnd && !!next.line.trimTransportMergeEnd;
      }
      if (next.end > current.end) {
        current.end = next.end;
        current.line.trimTransportMergeEnd = next.line.trimTransportMergeEnd;
      }
      if (Math.abs(next.start - current.start) <= epsilon) {
        current.line.trimTransportMergeStart = !!current.line.trimTransportMergeStart && !!next.line.trimTransportMergeStart;
      }
      current.line[current.line.type === 'branch' ? 'w' : 'h'] = current.end - current.start;
    });
  });
  const merged = untouched.sort((a, b) => a.index - b.index).map(entry => entry.line);
  // Remove collinear dotted spans covered by either gray or black solids.
  // Different-axis crossings are handled by painting all solids above dots.
  const solids = new Map();
  const axisKey = line => `${line.type === 'branch' ? 'branch' : 'stem'}|${Number(line.type === 'branch' ? line.y : line.x).toFixed(6)}|${!!line.isOutsideViewRoot}`;
  merged.filter(line => !line.isDashed && ['stem', 'branch', 'marriage'].includes(line.type)).forEach(line => {
    const key = axisKey(line), horizontal = line.type === 'branch';
    const start = Number(horizontal ? line.x : line.y);
    const end = start + Number(horizontal ? line.w : line.h);
    if (!solids.has(key)) solids.set(key, []);
    solids.get(key).push([start, end]);
  });
  return merged.flatMap(line => {
    if (!line.isDashed) return [line];
    const horizontal = line.type === 'branch';
    const start = Number(horizontal ? line.x : line.y);
    const end = start + Number(horizontal ? line.w : line.h);
    let spans = [[start, end]];
    (solids.get(axisKey(line)) || []).forEach(([left, right]) => {
      spans = spans.flatMap(([a, b]) => right <= a || left >= b ? [[a, b]]
        : [[a, Math.min(b, left)], [Math.max(a, right), b]].filter(([x, y]) => y - x > epsilon));
    });
    return spans.map(([a, b]) => ({ ...line, [horizontal ? 'x' : 'y']: a,
      [horizontal ? 'w' : 'h']: b - a,
      trimTransportMergeStart: a > start || line.trimTransportMergeStart,
      trimTransportMergeEnd: b < end || line.trimTransportMergeEnd }));
  });
}

// Cut dots against the actual pixel-snapped paint, including crossings and
// nearly coincident axes. Centerline equality alone misses these overlaps.
function clipDottedConnectorPaint(lines) {
  const solids = lines.filter(line => !line.isDashed);
  const bounds = line => ({ left: line.drawX, top: line.drawY,
    right: line.drawX + line.drawW, bottom: line.drawY + line.drawH });
  const index = buildViewportIndex(solids, bounds);
  return lines.flatMap(line => {
    if (!line.isDashed) return [line];
    const horizontal = line.type === 'branch';
    const along = horizontal ? 'drawX' : 'drawY', size = horizontal ? 'drawW' : 'drawH';
    const across = horizontal ? 'drawY' : 'drawX', thickness = horizontal ? 'drawH' : 'drawW';
    let spans = [[line[along], line[along] + line[size]]];
    index.query(bounds(line)).forEach(solid => {
      if (solid.isOutsideViewRoot && !line.isOutsideViewRoot) return;
      if (solid[across] >= line[across] + line[thickness]
        || solid[across] + solid[thickness] <= line[across]) return;
      const left = solid[along], right = left + solid[size];
      spans = spans.flatMap(([a, b]) => right <= a || left >= b ? [[a, b]]
        : [[a, Math.min(b, left)], [Math.max(a, right), b]].filter(([x, y]) => y > x));
    });
    return spans.map(([start, end]) => ({ ...line, [along]: start, [size]: end - start }));
  });
}

export { connectorRect, remapConnectorLines, mergeCoincidentConnectorLines, clipDottedConnectorPaint };
