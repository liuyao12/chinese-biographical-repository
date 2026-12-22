// Keep citation strings intact for textContent, the catalogue filter and source
// offsets. Only the printed delimiters are suppressed, never the title text.
const excluded='script,style,textarea,select,code,pre,svg,[contenteditable],.rw-marked';
const pair=/《[^《》\n]+》|〈[^〈〉\n]+〉/gu;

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
  if(root.nodeType===Node.TEXT_NODE) return decorate(root);
  if(root.nodeType!==Node.ELEMENT_NODE || root.closest(excluded)) return;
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
