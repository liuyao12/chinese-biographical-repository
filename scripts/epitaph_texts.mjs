import {safeURL} from '../assets/core.js';
import {workURL} from '../assets/corpus-discovery.js';

export const versionLabels = {received:'Received text', stone_reported:'Excavated stone',
  stone:'Excavated stone', brick:'Excavated brick'};

// Only an explicit editorial grouping can associate two witnesses. A person,
// title, or findspot alone cannot establish the identity of the composition.
export function epitaphTexts(entries, texts) {
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  if (entries.length !== byId.size) throw Error('Duplicate epitaph catalogue identifier');
  const ids = new Set(byId.keys());
  const assigned = new Set();
  const result = [];
  for (const text of texts) {
    if (!text.id || ids.has(text.id) || !text.title || !text.basis || text.witnesses.length < 2) {
      throw Error('Invalid epitaph text: ' + text.id);
    }
    ids.add(text.id);
    const witnesses = text.witnesses.map(version => {
      const {id, provenance} = version;
      if (!id || assigned.has(id) || !provenance || !Object.hasOwn(versionLabels,version.kind)) {
        throw Error('Invalid epitaph witness: ' + id);
      }
      assigned.add(id);
      const entry = byId.get(id);
      if (entry && !version.url) {
        return {...version, title:entry.title, href:entry.href || workURL(entry), local:!entry.href};
      }
      const href = safeURL(version.url);
      if (ids.has(id) || !href || !version.title || !['received','stone_reported'].includes(version.kind)) {
        throw Error('Unknown or conflicting epitaph witness: ' + id);
      }
      ids.add(id);
      return {...version, href};
    });
    result.push({...text, witnesses});
  }
  return [...result, ...entries.filter(entry => !assigned.has(entry.id))];
}
