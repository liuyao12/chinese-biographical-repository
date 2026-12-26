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

function citation(text) {
  const group=piece('span','rw-marked','');
  // The work and chapter in sourceCaption use the interpunct as a boundary.
  for(const token of text.split(/([《》〈〉・])/u)) {
    if(!token) continue;
    if(/^[《》〈〉・]$/u.test(token)) {
      const delimiter=piece('span','rw-delimiter',token);
      delimiter.hidden=true;
      group.append(delimiter);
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
    const place=root.parentElement?.closest(places);
    if(place) markPlace(place);
    return decorate(root);
  }
  if(root.nodeType!==Node.ELEMENT_NODE || root.closest(excluded)) return;
  if(root.matches(places)) markPlace(root);
  for(const label of root.querySelectorAll(places)) markPlace(label);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const candidates=[];
  while(walker.nextNode()) {
    if(/[《〈]/u.test(walker.currentNode.data)) candidates.push(walker.currentNode);
  }
  for(const node of candidates) decorate(node);
}

// Readers, popovers, search results and translations replace fragments after
// initial load. Leave existing links, selection anchors and event handlers in place.
mark(document.body);
new MutationObserver(records=>{
  const roots=new Set();
  for(const record of records) {
    if(record.type==='characterData') roots.add(record.target);
    else for(const node of record.addedNodes) roots.add(node);
  }
  for(const root of roots) mark(root);
}).observe(document.body,{childList:true,subtree:true,characterData:true});
