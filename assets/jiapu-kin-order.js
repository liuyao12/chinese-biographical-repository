import {t} from './i18n.js';

// A preference can only permute existing relatives within one list.
// New relatives keep their current CBR positions and removed IDs disappear.
const key = (id, group) => 'ren-wen:jiapu:order:v1:' + id + ':' + group;
export function readKinOrder(id, group) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key(id, group)));
    return Array.isArray(value) ? value.filter(id => typeof id === 'string') : [];
  } catch { return []; }
}

export function orderedKin(rows, order) {
  const byId = new Map(rows.map(row => [row.id, row]));
  if (byId.size !== rows.length) return rows;
  const known = new Set(order.filter(id => byId.has(id)));
  const ids = known.values();
  return rows.map(row => known.has(row.id) ? byId.get(ids.next().value) : row);
}

export function saveKinOrder(id, group, ids) {
  if (ids.length) window.localStorage.setItem(key(id, group), JSON.stringify(ids));
  else window.localStorage.removeItem(key(id, group));
}

export function enableKinOrder(section, id) {
  const list = section.querySelector('.kin-list');
  const reset = section.querySelector('.kin-reset');
  const status = section.querySelector('[role="status"]');
  const group = section.dataset.order;
  const panel = section.closest('.timeline-details');
  const rows = () => Array.from(list.children);
  const grip = row => row.querySelector('.kin-grip');
  const close = () => {
    for (const row of rows()) grip(row).setAttribute('aria-expanded', 'false');
  };
  function commit(next, focus) {
    const original = next.every((row, i) => Number(row.dataset.index) === i);
    try {
      saveKinOrder(id, group, original ? [] : next.map(row => row.querySelector('a').dataset.kin));
    } catch {
      status.classList.add('kin-error');
      status.textContent = t('Could not save the order on this device.');
      return;
    }
    list.replaceChildren(...next);
    reset.hidden = original;
    status.classList.remove('kin-error');
    status.textContent = t(original ? 'Reset order' : 'Order saved on this device');
    grip(focus).focus({preventScroll:true});
    focus.scrollIntoView({block:'nearest'});
  }
  function move(row, to) {
    const next = rows();
    if (to < 0 || to >= next.length || next[to] === row) return;
    next.splice(next.indexOf(row), 1);
    next.splice(to, 0, row);
    commit(next, row);
  }
  reset.addEventListener('click', () => {
    close();
    const original = rows().sort((a,b) => a.dataset.index - b.dataset.index);
    commit(original, original[0]);
  });
  list.addEventListener('keydown', e => {
    if (!e.target.matches('.kin-grip')) return;
    if (e.key === 'Escape') { close(); return; }
    if (!['ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const row = e.target.closest('.kin-row');
    move(row, rows().indexOf(row) + (e.key === 'ArrowUp' ? -1 : 1));
  });
  let drag, suppressClick = false;
  list.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || (suppressClick && e.detail)) return;
    const row = button.closest('.kin-row');
    if (button.dataset.step) {
      move(row, rows().indexOf(row) + Number(button.dataset.step));
    } else {
      const open = button.getAttribute('aria-expanded') === 'true';
      close();
      if (!open) button.setAttribute('aria-expanded', 'true');
    }
  });

  // Keep the captured handle in place in the DOM until drop. A marker
  // previews the insertion point, including when the pane auto-scrolls.
  function preview() {
    const {row, y, start, scroll} = drag;
    const bounds = panel.getBoundingClientRect();
    const step = y < bounds.top + 40 ? -8 : y > bounds.bottom - 40 ? 8 : 0;
    if (step) panel.scrollTop += step;
    row.style.transform = 'translateY(' + (y - start + panel.scrollTop - scroll) + 'px)';
    const items = rows();
    const from = items.indexOf(row);
    let to = from;
    items.forEach((item, index) => {
      if (item === row) return;
      const box = item.getBoundingClientRect();
      if (index < from && y < box.top + box.height / 2) to = Math.min(to, index);
      if (index > from && y > box.top + box.height / 2) to = index;
    });
    if (drag.to !== to) {
      drag.marker?.classList.remove('kin-before','kin-after');
      drag.to = to;
      drag.marker = items[to];
      if (to !== from) drag.marker.classList.add(to < from ? 'kin-before' : 'kin-after');
    }
    if (step && list.isConnected) drag.frame = requestAnimationFrame(preview);
  }
  list.addEventListener('pointerdown', e => {
    const handle = e.target.closest('.kin-grip');
    if (!handle || !e.isPrimary || e.button !== 0 || drag) return;
    suppressClick = false;
    handle.setPointerCapture(e.pointerId);
    drag = {pointer:e.pointerId, row:handle.closest('.kin-row'), start:e.clientY, scroll:panel.scrollTop};
  });
  list.addEventListener('pointermove', e => {
    if (drag?.pointer !== e.pointerId) return;
    if (!suppressClick && Math.abs(e.clientY - drag.start) < 5) return;
    suppressClick = true;
    drag.row.classList.add('kin-grabbed');
    drag.y = e.clientY;
    cancelAnimationFrame(drag.frame);
    preview();
  });
  function finish(e) {
    if (drag?.pointer !== e.pointerId) return;
    const {row, to, frame, marker} = drag;
    drag = null;
    cancelAnimationFrame(frame);
    marker?.classList.remove('kin-before','kin-after');
    row.classList.remove('kin-grabbed');
    row.style.removeProperty('transform');
    if (e.type === 'pointerup' && suppressClick) move(row, to);
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture']) list.addEventListener(event, finish);
}
