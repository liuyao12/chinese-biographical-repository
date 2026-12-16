import {titleFirstLabel} from './jiapu/layout/contextual-dynasty-title.js';
export const timelineURL = id => 'timeline.html' + (id ? '#' + encodeURIComponent(id) : '');

export function titlePeriods(person) {
  const validYear = year => Number.isSafeInteger(year) && year !== 0;
  const axisYear = year => year < 0 ? year + 1 : year;
  return (person.title_holdings || [])
    .filter(holding => validYear(holding.start_year) && validYear(holding.end_year)
      && holding.start_year <= holding.end_year)
    .map(holding => ({
      start: axisYear(holding.start_year), end: axisYear(holding.end_year),
      title: holding.title, dynasty: holding.dynasty, kind: holding.kind,
    }));
}

export function timelineName(person) {
  if (person.timelineTitle) return person.timelineTitle + ' ' + (person.heading || person.label);
  const names = person.name || {};
  const clanLabel = names.surname && !names.ming && person.label?.startsWith(names.surname + '氏')
    ? names.surname + '氏' : '';
  const fullName = names.full_name || names.clan_style || clanLabel || [names.surname, names.ming].filter(Boolean).join('');
  const title = names.title && (names.dynasty && !names.title.startsWith(names.dynasty)
    ? '[' + names.dynasty + ']' + names.title : names.title);
  const clan = names.hala ? '〔' + names.hala + '〕' : '';
  return title && (fullName || clan) ? title + ' ' + clan + (fullName || '氏') : titleFirstLabel(person.label, person.heading);
}
