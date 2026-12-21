import {linkSources} from './ren-wen-crossrefs.js';
import {portraitHTML, portraitSources} from './portrait.js';
import {summarizeNameComponents} from './name-components.js';
import {directoryReading} from './directory-reading.js';
import {loadPerson, loadFamily, loadProfileSourceRef, personCard} from './cbr-person.js';
import {resolveProfilePassages} from './passage-refs.js';
import {profileReturnLink} from './profile-return.js';
import {ui, t} from './i18n.js';
import {escapeHTML} from './core.js';
import {timelineURL} from './cbr-family-timeline.js';

let request = 0;

// Study links describe the scope of the essays, not genealogical assertions.
const tangStudies = new Map([
  ...['qwt_zhw_3ki_AW', 'r79_nmy_bv0_BAAC', 'r79_nmy_bv0_BA', 'r79_nmy_bv0_B'].map(id => [id, 'dou']),
  ...['qwt_zhw_3ki_AИQ', 'r79_nmy_bv0_BAABA', '5zm_9fi_d2k'].map(id => [id, 'suian']),
  ...['qwt_zhw_3ki_AИP', 'nsp_6nq_wdq_ABAB', 'd3o_c06_5hf'].map(id => [id, 'nanping']),
  ...['qwt_zhw_3ki_AИT', '1bg_y8e_3z0_AAB', '1bg_y8e_3z0_AA', 'qwt_zhw_3ki_AX'].map(id => [id, 'chai']),
  ...['qwt_zhw_3ki_AИΦ', 'a16_d7f_d7e_AAABADA', 'q5x_ixn_ueb', 'qwt_zhw_3ki_AИΠ', 'a16_d7f_d7e_AAACAAB', '8ql_kox_3mb_A'].map(id => [id, 'xincheng']),
]);

function setReturnLink(person) {
  const back = document.getElementById('cbr-person-table-back');
  if (!back) return;
  const route = profileReturnLink(person, new URLSearchParams(location.search));
  back.href = route.href;
  back.textContent = route.text;
}

function disclosures(root) {
  const occurrences = new Map();
  return Array.from(root.querySelectorAll('details'), detail => {
    const section = detail.closest('section');
    const signature = JSON.stringify([
      section?.querySelector(':scope > h4')?.textContent,
      detail.querySelector(':scope > summary')?.textContent,
      detail.querySelector('a[href]')?.getAttribute('href'),
      detail.querySelector('blockquote')?.textContent
    ]);
    const occurrence = (occurrences.get(signature) || 0) + 1;
    occurrences.set(signature, occurrence);
    return [signature + ':' + occurrence, detail];
  });
}

function addSectionNavigation(root, person) {
  const sections = [['person-family','Family members'], ['profile-passage-citations','Passage citations'], ['profile-table-citations','Table citations'], ['person-references','Contextual mentions']];
  const links = [`<a class="profile-timeline-link" href="${escapeHTML(timelineURL(person.id))}">${ui('Family timeline')}</a>`];
  const study = tangStudies.get(person.id);
  if (study) links.push(`<a class="profile-study-link" href="tang-families.html#${study}">${ui('Tang family studies')}</a>`);
  for (const [name, label] of sections) {
    const section = root.querySelector('.' + name);
    if (!section) continue;
    section.id = name;
    section.tabIndex = -1;
    links.push(`<button type="button" id="jump-${name}" aria-controls="${name}">${ui(label)}</button>`);
  }
  const nav = document.createElement('nav');
  nav.className = 'profile-shortcuts';
  nav.setAttribute('aria-label', t('On this profile'));
  nav.innerHTML = links.join('');
  nav.addEventListener('click', event => {
    const id = event.target.closest('button')?.getAttribute('aria-controls');
    if (!id) return;
    const section = document.getElementById(id);
    if (section instanceof HTMLDetailsElement) section.open = true;
    section.focus({preventScroll:true});
    section.scrollIntoView({block:'start'});
  });
  const heading = root.querySelector('h1');
  const {names} = summarizeNameComponents(person.name_components,person.preferred_name_component_readings);
  const id = person.canonical_person_id || person.id;
  const top = document.createElement('div');
  top.className = 'rw-person-top';
  top.innerHTML = portraitHTML(id,names?.surname || directoryReading(person)?.surname,person.label) + '<div></div>';
  heading.before(top);
  top.lastElementChild.append(heading,nav);
  top.insertAdjacentHTML('afterend',portraitSources(id));
  linkSources(top,person);
}

async function render() {
  const ticket = ++request;
  // A source return is valid only after checking this profile’s occurrences.
  document.getElementById('cbr-person-table-back')?.removeAttribute('href');
  const root = document.getElementById('cbr-profile');
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
  if (!id) {
    root.innerHTML = '<h1>請指定一位人物</h1><p>人物資料依據原文提及與來源連結；可從文獻的人名標記，或 <a href="cbr.html">CBR 人物目錄</a> 開啟。</p>';
    document.title = '人物資料 · 人文';
    return;
  }

  try {
    const response = await fetch('data/corpus/profiles/' + encodeURIComponent(id) + '.json');
    if (!response.ok) throw Error('人物資料尚未載入');
    const preview = await resolveProfilePassages(await response.json());
    if (preview.id !== id) throw Error('人物資料 ID 不符');
    if (ticket !== request) return;
    setReturnLink(preview);
    root.innerHTML = personCard(preview, true, 'main', null)
      + '<p class="person-family-loading" role="status">正在載入家族關係…</p>';
    addSectionNavigation(root, preview);
    document.title = (root.querySelector('h1')?.textContent || preview.label) + ' · 人文';

    const [p, ref, familyResult] = await Promise.all([
      loadPerson(id, preview).catch(() => preview),
      loadProfileSourceRef(),
      loadFamily(preview).then(family => ({family}), error => ({error}))
    ]);
    if (ticket !== request) return;
    const family = familyResult.family || null;
    const scrollY = window.scrollY;
    const focusId = document.activeElement?.id;
    const focusTop = document.activeElement?.getBoundingClientRect().top;
    const openDisclosures = new Set(disclosures(root).filter(([, detail]) => detail.open).map(([key]) => key));
    root.innerHTML = personCard(p, true, ref, family)
      + (familyResult.error ? '<p class="person-family-loading" role="status">家族資料暫時無法載入；人物及來源資料仍可閱讀。</p>' : '');
    addSectionNavigation(root, p);
    for (const [key, detail] of disclosures(root)) {
      if (openDisclosures.has(key)) detail.open = true;
    }
    const focus = focusId && document.getElementById(focusId);
    if (focus) focus.focus({preventScroll:true});
    const top = focus && root.contains(focus) ? window.scrollY + focus.getBoundingClientRect().top - focusTop : scrollY;
    window.scrollTo({top, behavior:'auto'});
  } catch (error) {
    if (ticket === request) {
      root.innerHTML = '<h1>人物資料無法載入</h1><p role="alert">' + escapeHTML(error?.message || '載入失敗') + '</p><p>可返回 <a href="cbr.html">CBR 人物目錄</a>，再從來源中的人名進入。</p>';
      document.title = '人物資料 · 人文';
    }
  }
}

window.addEventListener('hashchange', render);
render();
