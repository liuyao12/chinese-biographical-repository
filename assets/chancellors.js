import {bindText, t, ui} from './i18n.js';
import {escapeHTML as h, safeURL} from './core.js';
import {nativeProfileURL} from './native-table-links.js';
import {sourcePassageURL} from './corpus-reader.js';
import paired from './tang-minister-data.js';

const pairedCells = new Map(paired.rows.flatMap(r=>(r.cells||[]).map(([,id])=>[id,r.name])));
import {assembleTables, layout, reveal, findCells, lineAt} from './chancellor-grid.js';

const $ = selector => document.querySelector(selector);
const sheet = $('#sheet'), viewport = $('#rows'), dialog = $('dialog');
const families = $('#families'), clans = $('#clans'), query = $('#query');
const closed = new Set();
let grid, data, view, selected, matches = [], match = -1;
const roles = {name:'Personal name', zi:'Courtesy name', variant:'Variant name', ruler:'Ruler'};

async function read(name) {
  const response = await fetch('data/historical-tables/' + name + '.json');
  if (!response.ok) throw Error(name);
  return response.json();
}

function profile(cell, mark) {
  const {table} = cell.row.section;
  return nativeProfileURL(mark.person_id, {...table.source, table_id:table.id, cell_id:cell.id});
}

function biographyLink(bio, compact = false) {
  const key = bio.excerpt ? 'Biography excerpt' : 'Biography';
  const label = bio.name + ' · ' + t(key) + ' · ' + bio.note;
  const text = compact ? t(bio.excerpt ? 'Excerpt' : 'Bio') : bio.name + ' · ' + t(key);
  return `<a class="${compact?'bio-badge':'bio-link'}" href="${h(sourcePassageURL(bio.target))}"
    title="${h(label)}" aria-label="${h(label)}">${h(text)}</a>`;
}

function marked(cell, badge = false) {
  let first = true;
  return cell.parts.map(({value, mark}) => {
    if (!mark) return h(value);
    const extra = first && badge && cell.biography ? biographyLink(cell.biography,true) : '';
    first = false;
    const name = mark.person_id
      ? `<a class="linked" href="${h(profile(cell,mark))}" title="${h(t('Provisional identification'))}">${h(value)}</a>`
      : `<span class="pending" title="${h(t(roles[mark.role]))} · ${h(t('Unresolved name'))}">${h(value)}</span>`;
    return name + extra;
  }).join('');
}

const firstName = cell => cell.parts.find(p=>p.mark).value;

function toggleButton(id, name) {
  const expanded = !closed.has(id);
  const label = t(expanded ? 'Fold branch at {name}' : 'Unfold branch at {name}', {name});
  return `<button class="toggle" aria-expanded="${expanded}" aria-label="${h(label)}" title="${h(label)}"></button>`;
}

function renderLine(index) {
  const {row, top, size, cells, offset, group, depth} = view.lines[index];
  const {fragment, table} = row.section;
  const el = document.createElement('div');
  el.setAttribute('role','row');
  el.setAttribute('aria-rowindex',index + 2);
  el.className = 'line' + (row.index === row.section.index ? ' start' : '');
  el.dataset.index = index;
  el.style.top = top + 'px';
  el.style.height = size + 'px';
  if (group) {
    el.className = 'line group';
    el.style.setProperty('--depth',depth);
    el.innerHTML = `<div role="rowheader" aria-colspan="13">
      ${toggleButton(group.id,group.label)}
      <button class="evidence" title="${h(t('Shared ancestry'))}">${h(t('{name} · {count} tables',{name:group.label,count:group.fragments.length}))}</button>
      <small>${h(table.volume.slice(1))}</small></div>`;
    return el;
  }
  const link = offset && row.index === row.section.index ? row.section.link : null;
  el.innerHTML = `<div class="gutter" role="rowheader"><button title="${h(t('Show first entry in this row'))}">
    <strong>${h(fragment.heading)}</strong><small>${h(table.volume.slice(1))} · ${row.source.source_row}</small><span class="cue"></span>
    </button></div>` + (link ? `<button class="backlink" title="${h(t('Go to the preceding branch'))}">↑ ${h(firstName(link))}</button>` : '') + cells.map(c =>
    `<div role="cell" aria-colindex="${c.column+offset+2}" style="grid-column:${c.column+offset+2}" data-id="${h(c.id)}"
      class="entry${selected === c ? ' active' : ''}${closed.has(c.id) ? ' folded' : ''}">
      ${c.branch ? toggleButton(c.id,firstName(c)) : ''}<div class="text" tabindex="0" title="${h(t('Source cell'))}">${marked(c,true)}</div></div>`
  ).join('');
  return el;
}

// Keep the mounted rows bounded even when all eleven volumes are open.
function draw() {
  const {lines} = view;
  const current = lineAt(lines,sheet.scrollTop);
  families.value = lines[current].row.section.index;
  const first = Math.max(0,current - 6);
  const last = Math.min(lines.length-1, lineAt(lines,sheet.scrollTop + sheet.clientHeight) + 6);
  for (const node of [...viewport.children]) {
    if (+node.dataset.index < first || +node.dataset.index > last) node.remove();
  }
  const begin = Number(viewport.firstElementChild?.dataset.index ?? first);
  for (let i = begin - 1; i >= first; --i) viewport.prepend(renderLine(i));
  const end = Number(viewport.lastElementChild?.dataset.index ?? first - 1);
  for (let i = end + 1; i <= last; ++i) viewport.append(renderLine(i));
  const width = $('.head > :last-child').offsetWidth;
  const left = sheet.scrollLeft, right = left + sheet.clientWidth - $('.head > :first-child').offsetWidth;
  for (const node of viewport.children) {
    const {cells,offset} = lines[node.dataset.index];
    if (!cells) continue;
    const cue = node.querySelector('.cue');
    const visible = cells.some(c => (c.column+offset)*width + 70 >= left && (c.column+offset)*width + 52 <= right);
    const hint = visible ? '' : (cells[0].column+offset)*width < left
      ? '← ' + firstName(cells[0]) : firstName(cells[0]) + ' →';
    if (cue.textContent !== hint) cue.textContent = hint;
  }
}

function update() {
  view = layout(grid.rows,closed,clans.value);
  viewport.style.height = view.height + 'px';
  viewport.replaceChildren();
  $('#grid').setAttribute('aria-rowcount',view.lines.length + 1);
  $('#unfold').disabled = !closed.size;
  const total = clans.value ? grid.clans.get(clans.value).reduce((n,s)=>n+s.fragment.rows.length,0) : grid.rows.length;
  bindText($('#count'),'{visible} of {total} rows',{visible:view.count,total});
}

function address(cell) {
  const p = new URLSearchParams();
  if (clans.value) p.set('clan',clans.value);
  if (cell) p.set('cell',cell.id);
  return p.size ? '#' + p : location.pathname + location.search;
}

function select(cell) {
  selected = cell;
  $('.entry.active')?.classList.remove('active');
  viewport.querySelector(`[data-id="${cell.id}"]`)?.classList.add('active');
  history.replaceState(null,'',address(cell));
}

function show(cell) {
  if (!cell) return;
  const before = closed.size;
  reveal(cell,closed);
  if (closed.size !== before) update();
  const line = view.lines.find(l => !l.group && l.row === cell.row);
  const w = $('.head > :last-child').offsetWidth;
  const available = sheet.clientWidth - $('.head > :first-child').offsetWidth;
  sheet.scrollLeft = Math.max(0,(cell.column+line.offset)*w - Math.max(0,(available-w)/2));
  sheet.scrollTop = line.top;
  draw();
  select(cell);
}

function jumpHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const target = grid.cells.get(params.get('cell'));
  const clan = params.get('clan');
  const filter = grid.clans.has(clan) && (!target || target.row.section.surname===clan) ? clan : '';
  if (filter !== clans.value) changeClan(filter);
  const section = grid.sections.find(s => s.table.id === params.get('table'));
  if (target) show(target);
  else if (section && !filter) show(grid.rows[section.index].cells[0]);
}

function foldAll(fold) {
  const current = view.lines[lineAt(view.lines,sheet.scrollTop)];
  let anchor = current.row.cells[0];
  closed.clear();
  if (clans.value) {
    if (fold) {
      for (const section of grid.clans.get(clans.value)) {
        if (section.groups.length) closed.add(section.groups[0].id);
        else for (const row of grid.rows.slice(section.index,section.index+section.fragment.rows.length)) {
          for (const cell of row.cells) if (!cell.parent && cell.branch) closed.add(cell.id);
        }
      }
    }
    update();
    sheet.scrollTo(0,0);
    draw();
    history.replaceState(null,'',address());
    return;
  }
  if (fold) {
    for (const cell of grid.cells.values()) if (!cell.parent && cell.branch) closed.add(cell.id);
    while (anchor.parent) anchor = anchor.parent;
  }
  update();
  show(anchor);
}

function step(delta) {
  if (!matches.length) return;
  match = (match + delta + matches.length) % matches.length;
  $('#results').value = `${match+1} / ${matches.length}`;
  show(matches[match]);
}

function search() {
  matches = findCells(grid,query.value).filter(c=>!clans.value || c.row.section.surname === clans.value);
  match = -1;
  $('#results').value = query.value.trim() ? '0' : '';
  $('#prev').disabled = $('#next').disabled = !matches.length;
  step(1);
}

function inspect(cell) {
  const {table,fragment} = cell.row.section;
  select(cell);
  $('#detail-title').textContent = `${table.source.title.split('/').at(-1)} · ${fragment.heading}`;
  $('#detail').innerHTML = `${ui('Source line {line} · column {column}',{line:cell.row.source.source_row,column:cell.column+1})}
    <blockquote lang="zh-Hant">${marked(cell)}</blockquote>
    ${pairedCells.has(cell.id) ? `<p><a href="tang-ministers.html#${encodeURIComponent(pairedCells.get(cell.id))}" style="font-weight:400">${ui('Tang chancellors in both histories')} · ${h(pairedCells.get(cell.id))} →</a></p>` : ''}
    ${cell.biography ? `<p>${biographyLink(cell.biography)} ${ui(cell.biography.original_link ? 'Transcription link' : 'Editorial link')}<br>${h(cell.biography.note)}</p>` : ''}
    <ul>${cell.parts.filter(p=>p.mark).map(({value,mark}) => `<li>${mark.person_id
      ? `<a href="${h(profile(cell,mark))}">${h(value)}</a> · ${ui('Provisional identification')}`
      : `${h(value)} · ${ui(roles[mark.role])} · ${ui('Unresolved name')}`}
      <code>${h(mark.id)}</code></li>`).join('')}</ul>
    <a href="${h(safeURL(table.source.revision_url))}">${ui('Fixed source version')} ↗</a>
    <a href="${h(address(cell))}">${ui('Link to this cell')}</a>
    <code>${h(cell.id)}</code>`;
  dialog.showModal();
}

function evidence({row,group}) {
  const {table} = row.section;
  $('#detail-title').textContent = group.label;
  $('#detail').innerHTML = `<p>${ui('Combined headings follow the prose introducing the tables. Each heading refers to the opening lineages. The number of intervening generations can vary.')}</p>
    <a href="${h(safeURL(table.source.revision_url))}">${h(table.source.title)} ↗</a>
    <p>${ui('Prose lines {lines}',{lines:group.evidence_lines.join('、')})}</p>`;
  for (const id of group.fragments) {
    const section = grid.sections.find(s=>s.fragment.id === id);
    const cell = grid.rows[section.index].cells[0];
    const link = document.createElement('a');
    link.textContent = section.fragment.heading + ' · ' + firstName(cell) + ' (' + section.fragment.line + ')';
    link.href = address(cell);
    link.onclick = event=>{event.preventDefault();dialog.close();show(cell);};
    $('#detail').append(link);
  }
  dialog.showModal();
}

function biographies() {
  $('#detail-title').textContent = t('New Tang History biographies');
  const links = Array.from(grid.cells.values()).filter(c=>c.biography);
  links.sort((a,b)=>a.biography.target.book_id.localeCompare(b.biography.target.book_id));
  $('#detail').innerHTML = `<a href="ministers.html" style="font-weight:400">${ui('Compare biographies')} · ${ui('Chancellors and senior officials')} →</a>
    <p><a href="tang-ministers.html" style="font-weight:400">${ui('Tang chancellors in both histories')} →</a></p>
    <p>${ui('Biography links open at the cited paragraph. Excerpts cover only the selected text.')}</p>`;
  for (const cell of links) {
    const {biography:bio} = cell;
    const item = document.createElement('p');
    item.innerHTML = `${h(bio.target.book_id.slice(-3))} · ${biographyLink(bio)}<br><small>${ui(bio.original_link ? 'Transcription link' : 'Editorial link')} · ${h(bio.note)}</small>`;
    const jump = document.createElement('a');
    jump.textContent = t('Source cell');
    jump.href = '#cell=' + cell.id;
    jump.onclick = event=>{
      event.preventDefault();
      dialog.close();
      if (clans.value && clans.value !== cell.row.section.surname) changeClan('');
      show(cell);
    };
    item.querySelector('a').after(jump);
    $('#detail').append(item);
  }
  dialog.showModal();
}

function notes() {
  $('#detail-title').textContent = t('Source and notes');
  $('#detail').innerHTML = [
    'The grids in volumes 71–75 follow the pinned Wikisource transcriptions. Prose between grids is omitted.',
    'The numbers at left are source lines. Tap a row heading to bring its first entry into view.',
    'Fold by indentation within a grid. Blank cells remain blank. Folding makes no claim about kinship.',
    'Combined headings follow the prose introducing the tables. Each heading refers to the opening lineages. The number of intervening generations can vary.',
    'A surname can include unrelated houses. Column numbers follow the transcription in source order. In combined view, Cui Yu moves one column right under Cui Wei.',
    'Name marking is preliminary. Search also tries the section surname with a given name. Select a cell for its source.',
    'Printed page and image position have not been verified.'
  ].map(key=>`<p>${ui(key)}</p>`).join('') + `${ui('Wikisource contributors')} · <a href="${h(safeURL(data.rights_url))}">${ui('Source licensing')}</a>
    <p>${data.tables.map(({source,volume})=>`<a href="${h(safeURL(source.revision_url))}">${volume} ↗</a>`).join(' ')}</p>`;
  dialog.showModal();
}

async function start() {
  data = await read('chancellors');
  const required = data.tables.filter(t=>t.fragments.some(f=>f.rows.some(r=>r.native)));
  const originals = await Promise.all(required.map(t=>read(t.id)));
  grid = assembleTables(data,new Map(originals.map(t=>[t.id,t])));
  $('.head').innerHTML = `<div role="columnheader">${ui('Clan · line')}</div>` +
    Array.from({length:data.width},(_,i)=>`<div role="columnheader">${i+1}</div>`).join('');
  populateClans();
  populateSections();
  clans.onchange = () => {
    changeClan(clans.value);
    history.replaceState(null,'',address());
  };
  install();
}

function populateClans() {
  const chosen = clans.value;
  const group = document.createElement('optgroup');
  group.label = t('Read by surname');
  for (const [name,sections] of grid.clans) {
    group.append(new Option(sections.length===1 ? name : t('{name} · {count} tables',{name,count:sections.length}),name));
  }
  clans.replaceChildren(new Option(t('All tables in source order'),''),group);
  clans.value = chosen;
}

function populateSections() {
  families.replaceChildren();
  let group;
  for (const {table,fragment,index} of grid.clans.get(clans.value) || grid.sections) {
    const label = table.volume + (fragment.clan === '三公三師' ? ' · 三公三師' : '');
    if (group?.label !== label) {
      group = document.createElement('optgroup');
      group.label = label;
      families.append(group);
    }
    const start = firstName(grid.rows[index].cells[0]);
    group.append(new Option(`${table.volume.slice(1)} · ${fragment.heading} · ${start} (${fragment.line})`,index));
  }
}

function changeClan(name) {
  clans.value = name;
  populateSections();
  selected = null;
  query.value = '';
  search();
  update();
  sheet.scrollTo(0,0);
  draw();
}

function install() {
  for (const el of [clans,families,query,$('#fold'),$('#notes'),$('#biographies')]) el.disabled = false;
  $('#loading').hidden = true;
  $('#grid').hidden = false;
  update();
  draw();
  jumpHash();
  families.onchange = () => show(grid.rows[+families.value].cells[0]);
  $('#fold').onclick = () => foldAll(true);
  $('#unfold').onclick = () => foldAll(false);
  $('#notes').onclick = notes;
  $('#biographies').onclick = biographies;
  query.oninput = search;
  query.form.onsubmit = event => {event.preventDefault(); step(1);};
  $('#prev').onclick = () => step(-1);
  viewport.onclick = event => {
    const target = event.target;
    const node = target.closest('.line');
    if (!node) return;
    const line = view.lines[node.dataset.index];
    if (target.closest('.backlink')) return show(line.row.section.link);
    if (line.group) {
      if (target.closest('.evidence')) return evidence(line);
      if (!target.closest('.toggle')) return;
      const {id} = line.group;
      if (closed.has(id)) closed.delete(id);
      else closed.add(id);
      update();
      draw();
      viewport.querySelector(`[data-index="${node.dataset.index}"] .toggle`)?.focus({preventScroll:true});
      history.replaceState(null,'',address());
      return;
    }
    if (target.closest('.gutter')) {
      show(view.lines[+target.closest('.line').dataset.index].cells[0]);
      return;
    }
    const cell = grid.cells.get(target.closest('.entry')?.dataset.id);
    if (!cell) return;
    if (target.closest('.toggle')) {
      select(cell);
      if (closed.has(cell.id)) closed.delete(cell.id);
      else closed.add(cell.id);
      update();
      draw();
      $('.entry.active .toggle')?.focus({preventScroll:true});
    } else if (target.closest('a')) select(cell);
    else if (!window.getSelection()?.toString()) inspect(cell);
  };
  viewport.onkeydown = event => {
    if (event.target.matches('.text') && ['Enter',' '].includes(event.key)) {
      event.preventDefault();
      event.target.click();
    }
  };
  dialog.onclick = event => {if (event.target.closest('a[href^="#"]')) dialog.close();};
  let pending = false;
  sheet.onscroll = () => {
    if (!pending) requestAnimationFrame(()=>{pending = false; draw();});
    pending = true;
  };
  new ResizeObserver(draw).observe(sheet);
  window.addEventListener('hashchange',jumpHash);
  window.addEventListener('renwen:languagechange',()=>{populateClans(); viewport.replaceChildren(); draw();});
}

start().catch(error => {
  console.error(error);
  $('#loading').hidden = false;
  bindText($('#loading'),'Table data could not be loaded.');
});
