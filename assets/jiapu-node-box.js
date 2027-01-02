import {clipDottedConnectorPaint, connectorRect, mergeCoincidentConnectorLines} from './jiapu/layout/connector-geometry.js';

// Jiāpu's pages/tree/tree.js renderer uses a 750-rpx reference viewport.
export const jiapuNode = Object.freeze({ rulerHeight:64, topGap:44, rowStep:56, leftPad:40, yearWidth:6 });

export function nodeBox(node, openBranch, showTimeline = true) {
  const type = openBranch ? 'plus' : node.iconType;
  const bracket = (node.title || node.hometownPrefix || node.nameText || node.rawNameText || '').startsWith('〔');
  const iconSize = type === 'marriage' || type === 'marriageCollapsed' ? 26 : 18;
  if (!showTimeline) {
    return {width:node.w, endEdge:true, fadeFrom:null, type, boxLeft:18,
      labelLeft:bracket ? 56 : 64, iconSize, dot:0};
  }
  const fade = Number(node.fadeStartPercent);
  const fadeFrom = fade > 0 && fade < 100 ? fade : null;
  const endEdge = !node.isLiving && fadeFrom === null;
  const width = Math.max(2, node.w + (endEdge ? 2 : 0));
  const boxLeft = Math.min(0, (width - 48) / 2);
  return {
    width, endEdge:endEdge && node.w > 0, fadeFrom, type, boxLeft,
    labelLeft:boxLeft + 50 - (bracket ? 8 : 0),
    iconSize,
    dot:['leaf','plus','minus'].includes(type) && width < 48 ? Math.max(2, Math.min(6, width - 4)) : 0,
  };
}

function lineZIndex(line) {
  if (line.isDashed) return 4;
  if (line.isLineageOverlay) return 9;
  if (line.isAdoptionLine) return 8;
  return line.lineage === 'patrilineal' ? 6 : 5;
}

export function connectorPaint(lines, unit) {
  const width = Math.max(1, Math.round(2 * unit)) / unit;
  const rect = line => connectorRect(line, width);
  const snap = value => Math.round(value * unit) / unit;
  const decorated = lines.map(original => {
    const line = original.isAdoptionLine ? {...original, lineage:'affinal', isDashed:false} : original;
    const lineColor = line.type === 'marriage' || line.lineage === 'affinal' ? '#b5c2bf' : '#2f3a45';
    return {...line, ...rect(line), lineColor, lineZIndex:lineZIndex(line)};
  });
  return clipDottedConnectorPaint(mergeCoincidentConnectorLines(decorated).map(line => {
    const {drawX, drawY, drawW, drawH} = rect(line);
    return {...line, drawX:snap(drawX), drawY:snap(drawY),
      drawW:Math.max(1 / unit, snap(drawX + drawW) - snap(drawX)),
      drawH:Math.max(1 / unit, snap(drawY + drawH) - snap(drawY))};
  })).sort((a, b) => a.lineZIndex - b.lineZIndex);
}
