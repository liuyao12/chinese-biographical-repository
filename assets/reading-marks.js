import {citationHeading,volumeHeading} from './dynastic-headings.js';
// Keep citation strings intact for textContent, the catalogue filter and source
// offsets. Only the printed delimiters are suppressed, never the title text.
const excluded='script,style,textarea,select,code,pre,svg,[contenteditable],.rw-marked';
const pair=/《[^《》\n]+》|〈[^〈〉\n]+〉/gu;
const places='button.geo-pick, .place-record h2 a, .place-card strong, .timeline-person .jiapu-hometown, '+
  '#reader [data-entity^="place-"], #reader [data-type="place"], #results .rw-proper, .rw-citation .rw-proper';

function markPlace(label) {
  // In a biography heading such as 〔吳縣〕吳鍾駿 only the bracketed part is a place.
  if(label.matches('.rw-proper') && !label.previousSibling?.textContent.endsWith('〔')) return;
  const text=label.textContent.trim();
  const unit=label.dataset.path?.split('/').pop();
  // Only the last administrative suffix is unmarked. Both 蘇州府 and its
  // shortened spelling 蘇州 retain the stroke under 州.
  const abbreviated=unit && unit.slice(0,-1)===text && /[府州縣县廳]$/u.test(unit);
  const province=/^[貴贵]州$/u.test(text);
  label.classList.toggle('rw-place-suffix', /.[府州縣县]$/u.test(text) && !province && !abbreviated);
}

function piece(tag,style,text) {
  const part=document.createElement(tag);
  part.className=style;
  part.textContent=text;
  return part;
}

function names(parts) {
  const group=piece('span','rw-marked rw-dynastic-names','');
  for(const {proper,text} of parts) group.append(proper?piece('span','rw-proper',text):text);
  return group;
}

function markVolume(label) {
  const link=label.closest('a.volume-entry');
  if(!link || label.childElementCount) return;
  const id=new URLSearchParams(link.hash.slice(1)).get('book');
  const parts=volumeHeading(id,label.textContent);
  if(parts) label.replaceWith(names(parts));
}

function citation(text) {
  const group=piece('span','rw-marked','');
  const [work,chapter,...rest]=text.slice(1,-1).split('・');
  const parts=chapter && !rest.length && citationHeading(work,chapter);
  let inChapter=false;
  // The work and chapter in sourceCaption use the interpunct as a boundary.
  for(const token of text.split(/([《》〈〉・])/u)) {
    if(!token) continue;
    if(/^[《》〈〉・]$/u.test(token)) {
      if(token==='・') inChapter=true;
      const delimiter=piece('span','rw-delimiter',token);
      delimiter.hidden=true;
      group.append(delimiter);
    } else if(parts && inChapter) {
      group.append(names(parts));
    } else {
      group.append(piece('cite','rw-title',token));
    }
  }
  return group;
}

function decorate(node) {
  const text=node.data;
  if(!/[《〈]/u.test(text) || node.parentElement?.closest(excluded)) return;
  let end=0;
  const result=document.createDocumentFragment();
  for(const match of text.matchAll(pair)) {
    if(match.index>end) result.append(text.slice(end,match.index));
    result.append(citation(match[0]));
    end=match.index+match[0].length;
  }
  if(!end) return;
  if(end<text.length) result.append(text.slice(end));
  node.replaceWith(result);
}

function mark(root) {
  if(!root.isConnected) return;
  if(root.nodeType===Node.TEXT_NODE) {
    if(root.parentElement?.matches('.volume-entry cite.rw-title')) markVolume(root.parentElement);
    const place=root.parentElement?.closest(places);
    if(place) markPlace(place);
    return decorate(root);
  }
  if(root.nodeType!==Node.ELEMENT_NODE || root.closest(excluded)) return;
  if(root.matches('.volume-entry cite.rw-title')) markVolume(root);
  for(const label of root.querySelectorAll('.volume-entry cite.rw-title')) markVolume(label);
  if(root.matches(places)) markPlace(root);
  for(const label of root.querySelectorAll(places)) markPlace(label);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const candidates=[];
  while(walker.nextNode()) {
    if(/[《〈]/u.test(walker.currentNode.data)) candidates.push(walker.currentNode);
  }
  for(const node of candidates) decorate(node);
}

// CSS sibling selectors skip intervening text and cannot see line breaks.
// Compare the actual ends of inline marks before changing any paint styles.
const inlineMarks=[
  '.rw-title','.cbr-work-mention','.sk-unit cite','.sk-history-body cite',
  '.rw-proper','.cbr-person-link','.table-person-link','.person-kinship-link',
  '.geo-pick','.text .linked','.persons a','.timeline-person .jiapu-name',
  '.timeline-person .jiapu-hometown','#reader a[data-person-link]:not(:has([data-entity]))',
  '#reader [data-entity^="person-"]','#reader [data-entity^="place-"]',
  '#reader [data-type="person"]','#reader [data-type="place"]'
].join(',');
let pending=false;
function scheduleGaps() {
  if(pending) return;
  pending=true;
  requestAnimationFrame(()=>{
    pending=false;
    const labels=document.querySelectorAll(inlineMarks);
    const before=new Set(), after=new Set();
    let previous, end;
    for(const label of labels) {
      const boxes=label.getClientRects();
      if(!boxes.length) continue;
      const start=boxes[0];
      const sameLine=end && Math.abs(start.top+start.bottom-end.top-end.bottom)<Math.min(end.height,start.height);
      if(sameLine && Math.abs(start.left-end.right)<1) {
        after.add(previous);
        before.add(label);
      }
      previous=label;
      end=label.classList.contains('rw-place-suffix') ? null : boxes[boxes.length-1];
    }
    for(const label of labels) {
      label.classList.toggle('rw-gap-before',before.has(label));
      label.classList.toggle('rw-gap-after',after.has(label));
    }
  });
}

// Readers, popovers, search results and translations replace fragments after
// initial load. Leave existing links, selection anchors and event handlers in place.
mark(document.body);
scheduleGaps();
new ResizeObserver(scheduleGaps).observe(document.body);
document.addEventListener('toggle',scheduleGaps,true);
document.fonts.addEventListener('loadingdone',scheduleGaps);
new MutationObserver(records=>{
  const roots=new Set();
  for(const record of records) {
    if(record.type==='characterData') roots.add(record.target);
    else for(const node of record.addedNodes) roots.add(node);
  }
  for(const root of roots) mark(root);
  scheduleGaps();
}).observe(document.body,{childList:true,subtree:true,characterData:true});
