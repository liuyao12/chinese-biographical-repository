import {foldVariants} from './search-variants.js';
import {sourcePassageURL} from './corpus-reader.js';
import {nativeTableURL} from './native-table-links.js';

let directory;
export function peopleIndex() {
  if (!directory) directory = fetch('data/corpus/person-search.json').then(async response => {
    if (!response.ok) throw Error('Missing person index');
    const {people} = await response.json();
    return new Map(people.map(row => [row.id, {...row,names:[row.label,...(row.names || [])]}]));
  }).catch(error => {directory = null; throw error;});
  return directory;
}

// Reuse the witness locators, never the quotations, for navigation.
export function personSources(person) {
  const links = [];
  for (const row of person.occurrences || []) {
    const ids = row.paragraph_ids?.length ? row.paragraph_ids : [row.paragraph_id];
    for (const paragraph of new Set(ids)) {
      if (!paragraph) continue;
      const mention = row.mention_ids?.find(id => row.mention_paragraph_ids?.[id] === paragraph);
      const url = sourcePassageURL({...row,paragraph_id:paragraph,mention_id:mention});
      if (url) links.push({url, title:row.title, witness:row.chapter_id || paragraph.split(':')[0], id:paragraph, work:row.work_id || 'w-shiji'});
    }
  }
  for (const row of person.table_occurrences || []) {
    const url = nativeTableURL(row);
    if (url) {
      const title=row.title?.replace(/^([^《〈卷]+)(卷[〇一二三四五六七八九十百千零\d]+[上中下]?)([^（(]+表)/u,'《$1》$2〈$3〉');
      links.push({url,title,witness:row.table_id,id:row.cell_id || row.table_id,work:row.work_id || 'w-shiji'});
    }
  }
  return links;
}

export function chapterPeople(paragraphs) {
  const byId = new Map();
  for (const paragraph of paragraphs) for (const mention of paragraph.mentions || []) {
    if (mention.kind !== 'person' || !mention.person_id || mention.suppress_person_link) continue;
    const id = mention.person_id;
    if (!byId.has(id)) byId.set(id, {id, forms:new Set(), mentions:[]});
    const row = byId.get(id);
    row.forms.add(mention.surface);
    row.mentions.push({paragraph_id:paragraph.id, mention_id:mention.id});
  }
  return [...byId.values()];
}

export function chapterMatches(works, term) {
  const query = foldVariants(term.trim()).toLowerCase();
  if (!query) return [];
  const matches = [];
  for (const work of works) for (const book of work.books) {
    const label = [book.title,book.citation_title].filter(Boolean).join(' ');
    if (!foldVariants(label).toLowerCase().includes(query)) continue;
    const url = work.work_id === 'w-shiji' ? 'shiji.html#chapter=' + book.number :
      'reader.html#' + new URLSearchParams({work:work.work_id,book:book.book_id});
    matches.push({url,label,title:work.title,chapter:book.citation_title,volume:book.title});
  }
  return matches;
}
