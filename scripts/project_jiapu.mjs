// Inspect a collection before publication. No network or rendering dependencies.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseCollection,initialFilters,projectCollection} from '../assets/jiapu/collection.js';

const [directory,...flags] = process.argv.slice(2);
if (!directory || directory.startsWith('--') || flags.some(f=>!['--full','--json'].includes(f))) {
  console.error('Usage: node scripts/project_jiapu.mjs COLLECTION_DIRECTORY [--full] [--json]');
  process.exit(2);
}
const input = {};
for (const name of ['manifest','people','relationships','events','sources']) {
  input[name] = JSON.parse(readFileSync(join(directory,name+'.json'),'utf8'));
}
const collection = parseCollection(input);
const filters = initialFilters(collection);
if (flags.includes('--full')) filters.full = true;
const snapshot = projectCollection(collection,filters);
if (flags.includes('--json')) {
  console.log(JSON.stringify(snapshot,null,2));
} else {
  const ids = new Set(Object.keys(snapshot.people));
  const roots = [snapshot.activeRootId,...snapshot.additionalRootIds].filter(Boolean);
  console.log(collection.manifest.title,ids.size + '/' + collection.profiles.size);
  console.log('Roots',roots.join(' '));
  for (const p of collection.profiles.values()) {
    console.log([ids.has(p.id) ? '+' : '-',p.id,p.name].join('\t'));
  }
}
