import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

const source = process.argv[2];
if (!source) throw Error('Usage: node scripts/sync_jiapu_layout.mjs <Jiāpu source directory>');
// The profile header can be synced independently of the canvas renderer.
const profileOnly = process.argv.includes('--profile-only');
const familyOnly = process.argv.includes('--family-logic-only');
// Share only the pure reader. Keep it outside the layout dependency graph.
const collectionOnly = process.argv.includes('--collection-only');
if (collectionOnly || (!profileOnly && !familyOnly)) {
  const input = await readFile(path.join(source,'utils','jiapu-collection.js'),'utf8');
  const reader = input.replace(/^module\.exports = /m, 'export ');
  if (/\brequire\s*\(|\bmodule\.exports\b/.test(reader) || !/^export \{ parseCollection,/m.test(reader))
    throw Error('Unexpected collection reader module');
  const dir = new URL('../assets/jiapu/',import.meta.url);
  await mkdir(dir,{recursive:true});
  await writeFile(new URL('collection.js',dir),
    '// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.\n' + reader);
}
if (collectionOnly) process.exit(0);
const emblemPath = path.join(source,'utils','profile-emblem.js');
if (!familyOnly) try {
  const input = await readFile(emblemPath, 'utf8');
  const module = input.replace('function profileEmblem(', 'export function profileEmblem(')
    .replace(/\nmodule\.exports = \{ profileEmblem \};\s*$/, '');
  if (!module.includes('export function profileEmblem(') || /module\.exports|require\(/.test(module))
    throw Error('Unexpected profile emblem module');
  await writeFile(new URL('../assets/profile-emblem.js',import.meta.url),module.trimEnd() + '\n');
} catch (error) {
  if (profileOnly || error.code !== 'ENOENT') throw error;
}
if (profileOnly) process.exit(0);
const output = new URL('../assets/jiapu/layout/', import.meta.url);
const files = [
  'family-logic', 'cbr-tree', 'cbr-client', 'sibling-order', 'hometown',
  'cbdb-geography', 'cbdb-geography-levels', 'life-format', 'event-colors',
  'id-suffix', 'layout-compaction', 'year-cycle-bands', 'contextual-dynasty-title',
  'timeline-birth-bounds', 'cbdb-relationships', 'connector-geometry',
  'viewport-index', 'chinese-rank', 'adoption-events',
];
const vendor = [];
for (const name of files) {
  if (familyOnly && name !== 'family-logic') continue;
  const file = name + '.js';
  let text = await readFile(path.join(source, 'utils', file), 'utf8');
  // Preserve Jiāpu's implementation. Translate only the module boundary for Pages.
  text = text.replace(/^const (\{[^\n]+\}|\w+) = require\('\.\/([\w-]+)'\);$/gm,
    (_, binding, dependency) => {
      if (!files.includes(dependency)) throw Error(file + ' imports a missing module ' + dependency);
      const clause = binding.startsWith('{') || dependency === 'cbdb-geography-levels'
        ? binding : '* as ' + binding;
      return 'import ' + clause + " from './" + dependency + ".js';";
    });
  if (name === 'cbr-tree' && !/^module\.exports = .*\btoTreePerson\b/m.test(text)) {
    text = text.replace(/^(module\.exports = \{[^\n]+?) \};/m, '$1, toTreePerson };');
  }
  if (name === 'family-logic') {
    text = text.replace(/import \{ normalizeDynastyTitle \}/, 'import { normalizeDynastyTitle, createDynastyTitleResolver }')
      .replace("require('./contextual-dynasty-title').createDynastyTitleResolver", 'createDynastyTitleResolver');
  }
  text = text.replace(/^module\.exports = /m, name === 'cbdb-geography-levels' ? 'export default ' : 'export ');
  if (/\brequire\s*\(|\bmodule\.exports\b/.test(text) || !/^export /m.test(text)) {
    throw Error('Unexpected module syntax in ' + file);
  }
  vendor.push([file, '// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.\n' + text]);
}
await mkdir(output, {recursive:true});
await Promise.all(vendor.map(([file, text]) => writeFile(new URL(file, output), text)));
