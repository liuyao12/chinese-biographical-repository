import {sourceCitation} from './source-caption.js';
import {nativeTableURL as tableOccurrenceURL} from './native-table-links.js';
import {chapterURL, profileSourceContext} from './corpus-reader.js';

export function profileReturnLink(person, context) {
  const tableId = context.get('table');
  const tableOccurrence = tableId && (person.table_occurrences || []).find(x => x.table_id === tableId);
  if (tableOccurrence) {
    const href = tableOccurrenceURL({...tableOccurrence, cell_id:context.get('cell') || undefined,
      axis:context.get('axis') || undefined});
    if (href) return {href, text:'回到' + tableOccurrence.title + ' →'};
  }

  const workId = context.get('work');
  if (!workId || workId === 'w-shiji') {
    const chapter = Number(context.get('chapter'));
    const passage = context.get('passage');
    const volume = (person.occurrences || []).filter(x => x.number === chapter &&
      (x.work_id === 'w-shiji' || (!x.work_id && x.paragraph_id?.startsWith('c-shiji-'))));
    const exact = volume.find(x => x.paragraph_id === passage || x.paragraph_ids?.includes(passage));
    const shijiOccurrence = exact || volume[0];
    if (shijiOccurrence && chapter > 0) {
      const prefix = 'c-shiji-' + String(chapter).padStart(3, '0') + '-';
      const validPassage = exact && passage?.startsWith(prefix);
      return {
        href:chapterURL(chapter, shijiOccurrence.category, validPassage ? passage : shijiOccurrence.paragraph_id,
          shijiOccurrence.chapter_id?.startsWith(prefix) ? shijiOccurrence.chapter_id : ''),
        text:'回到' + sourceCitation({...shijiOccurrence, work_id:'w-shiji', work_title:'史記'},
          person.source_chapter_directory, person.source_work_titles) + ' →'
      };
    }
  }

  const hasSourceContext = ['table','work','book','chapter','passage','cell','axis'].some(
    key => context.has(key) && context.get(key));
  if (!hasSourceContext) return {href:'cbr.html', text:'返回 CBR 人物目錄 →'};

  const otherSource = profileSourceContext(person, context);
  if (otherSource) return otherSource;
  return {href:'cbr.html', text:'返回 CBR 人物目錄 →'};
}
