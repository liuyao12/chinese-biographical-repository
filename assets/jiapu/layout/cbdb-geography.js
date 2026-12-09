// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Deterministic, offline lookup of CBDB's dated administrative relationships.
// Data attribution and reproducible extraction: docs/CBDB-GEOGRAPHY.md.
import LEVELS from './cbdb-geography-levels.js';
import {omitOrdinaryFu} from './hometown.js';
function year(value) {
  const n = Number(value);
  return Number.isInteger(n) && n !== 0 && n > -9000 && n < 9000 ? n : null;
}
function contains(first, last, start, end) {
  const a = year(first), b = year(last);
  return a !== null && b !== null && a <= start && b >= end;
}
function createGeography(data) {
  const places = new Map(data.places.map(p => [p[0], p]));
  const parents = new Map();
  data.parents.forEach(edge => {
    if (!parents.has(edge[0])) parents.set(edge[0], []);
    parents.get(edge[0]).push(edge);
  });
  const level = p => LEVELS[String(p[2]).toLowerCase()] || 0;
  const history = data.history || {};
  const capitalIds = new Set(history.capitalPrefectures || []);
  const regions = history.regionalLabels || [];
  const successions = history.successions || [];
  return {
    has(id) { return places.has(Number(id)); },
    place(id) {
      const p = places.get(Number(id));
      return p ? {id:p[0],name:p[1],type:p[2],county:level(p) === 1} : null;
    },
    // Both places must already occur in the person's recorded addresses.
    // An earlier commandery is an ancestral affiliation, not a new residence.
    recordedConnection(countyId, parentId, startYear, endYear, allowEarlier = false) {
      const local = places.get(Number(countyId)), parent = places.get(Number(parentId));
      if (!local || level(local) !== 1 || !parent) return null;
      const start = year(startYear), end = year(endYear) ?? start;
      if (start === null || end === null || start > end) return null;
      const matches = period => period.geo.county
        && period.geo.chain.slice(1).some(p => p.id === parent[0]);
      const current = this.resolvePeriods(countyId,start,end).filter(matches);
      if (current.length) return current[0];
      // Do not project later boundaries backwards or match places by name.
      // Only a supplied 郡, for a Tang-or-earlier date, gets this exception.
      if (!allowEarlier || end > 907 || !/^(jun|jun commandery)$/i.test(parent[2])) return null;
      const first = Math.max(local[3],parent[3]);
      const last = Math.min(local[4],parent[4],start);
      if (first > last) return null;
      const older = this.resolvePeriods(countyId,first,last).filter(matches).pop();
      if (!older) return null;
      const index = older.geo.chain.findIndex(p => p.id === parent[0]);
      // The supplied ancestral pair does not imply any higher jurisdiction.
      return {...older, geo:{county:true,chain:older.geo.chain.slice(0,index+1)}};
    },
    resolve(id, startYear, endYear) {
      const local = places.get(Number(id));
      if (!local || !level(local)) return null;
      const start = year(startYear) ?? year(local[3]);
      const end = year(endYear) ?? year(startYear) ?? year(local[4]);
      if (start === null || end === null || start > end || !contains(local[3], local[4], start, end)) return null;
      const chain = [local], visited = new Set([local[0]]);
      while (chain.length < 8) {
        const child = chain[chain.length - 1];
        const candidates = new Map();
        const overlapping = new Set();
        for (const edge of parents.get(child[0]) || []) {
          const parent = places.get(edge[1]);
          // A subordinate 州 may belong to a 府; the recorded edge, rather
          // than the coarse type grouping, establishes that extra level.
          if (!parent || !level(parent) || level(parent) < level(child) || visited.has(parent[0])) continue;
          if (year(edge[2]) !== null && year(edge[3]) !== null && edge[2] <= edge[3]
            && Math.max(edge[2], parent[3], start) <= Math.min(edge[3], parent[4], end)) overlapping.add(parent[0]);
          if (!contains(edge[2], edge[3], start, end) || !contains(parent[3], parent[4], start, end)) continue;
          candidates.set(parent[0], parent);
        }
        // Multiple contemporary civil parents are ambiguous, not a reason
        // to pick whichever record happens to come first in the database.
        if (candidates.size !== 1 || overlapping.size !== 1) break;
        const parent = candidates.values().next().value;
        chain.push(parent); visited.add(parent[0]);
      }
      const capital = chain.find(p => capitalIds.has(p[0]));
      const region = regions.find(r => r.first <= start && r.last >= end && chain.some(p => r.placeIds.includes(p[0])));
      return { county: level(local) === 1, chain: chain.map(p => ({id:p[0], name:p[1], type:p[2]})),
        ...(capital ? {displayRegion:capital[1], retainFu:true} : region ? {displayRegion:region.label} : {}) };
    },
    // A rename/continued county may have separate CBDB IDs. Only explicitly
    // reviewed continuities are followed; a split never means equivalence.
    resolvePeriods(id, startYear, endYear) {
      const start = year(startYear), end = year(endYear) ?? start;
      if (start === null || end === null || end < start) return [];
      const ids = new Set([Number(id)]);
      for (let changed = true; changed;) {
        changed = false;
        for (const s of successions) if (ids.has(s.from) || ids.has(s.to)) {
          for (const next of [s.from,s.to]) if (!ids.has(next)) { ids.add(next); changed = true; }
        }
      }
      const cuts = new Set([start, end+1]), visited = new Set();
      const addRange = (a,b) => { if (a > start && a <= end) cuts.add(a); if (b >= start && b < end) cuts.add(b+1); };
      const visit = (placeId, depth) => {
        if (visited.has(placeId) || depth > 8) return;
        visited.add(placeId);
        const p = places.get(placeId); if (!p) return;
        addRange(p[3],p[4]);
        for (const edge of parents.get(placeId) || []) {
          if (edge[2] > end || edge[3] < start) continue;
          addRange(edge[2],edge[3]); visit(edge[1],depth+1);
        }
        for (const r of regions) if (r.placeIds.includes(placeId)) addRange(r.first,r.last);
      };
      ids.forEach(id => visit(id,0));
      const points = [...cuts].sort((a,b)=>a-b), result = [];
      for (let i=0;i<points.length-1;i++) {
        const first=points[i], last=points[i+1]-1;
        const candidates=[...ids].map(id=>this.resolve(id,first,last)).filter(Boolean);
        if (candidates.length===1) result.push({geo:candidates[0],first,last});
      }
      return result;
    },
    changesFor(id) {
      return (history.splits || []).filter(s => s.from === Number(id) || s.to === Number(id));
    }
  };
}

function decodeUtf8(buffer) {
  const bytes = new Uint8Array(buffer), chunks = [];
  let chunk = '';
  for (let i = 0; i < bytes.length;) {
    const a = bytes[i++];
    let cp = a;
    if (a >= 0xf0) cp = ((a & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
    else if (a >= 0xe0) cp = ((a & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
    else if (a >= 0xc0) cp = ((a & 31) << 6) | (bytes[i++] & 63);
    chunk += String.fromCodePoint(cp);
    if (chunk.length >= 8192) { chunks.push(chunk); chunk = ''; }
  }
  chunks.push(chunk);
  return chunks.join('');
}
let cached;
function getGeography() {
  if (cached !== undefined) return cached;
  if (typeof wx === 'undefined' || !wx.getFileSystemManager) return null;
  try {
    const fs = wx.getFileSystemManager();
    if (!fs.readCompressedFileSync) return null;
    const bytes = fs.readCompressedFileSync({filePath:'utils/cbdb-geography.br', compressionAlgorithm:'br'});
    cached = createGeography(JSON.parse(decodeUtf8(bytes)));
  } catch (error) {
    console.warn('CBDB geography lookup unavailable; retaining recorded addresses', error);
    cached = null;
  }
  return cached;
}
function geographyDisplay(geo, atYear) {
  if (atYear !== null && atYear < 907) {
    const jun = geo.chain.find(p => /^(jun|jun commandery)$/i.test(p.type));
    if (jun) {
      const bare = jun.name.replace(/郡$/, '');
      return bare.length === 1 ? bare+'郡' : bare;
    }
    // Without an attested 郡, still shorten a known county. Do not leave the
    // full prefecture+county string or invent a commandery from another era.
  }
  const name = geo.chain[0].name;
  if (geo.county) {
    const bare = name.replace(/[縣县]$/, '');
    return bare.length === 1 ? (/[縣县]$/.test(name) ? name : name+'縣') : bare;
  }
  return geo.retainFu ? name : name.replace(/府$/, '');
}
function getRecordedHometownDisplay(label, person) {
  const choronym = person && person.externalRefs && person.externalRefs.cbdbChoronym;
  if (choronym && (choronym.label === label || choronym.hometownLabel === label)) {
    const short = choronym.label.replace(/郡$/, '');
    return short.length === 1 ? choronym.label : short;
  }
  const ref = person && person.externalRefs && person.externalRefs.cbdbHometown;
  if (!ref || ref.label !== label) return '';
  const lookup = getGeography();
  const geo = lookup && lookup.resolve(ref.addressId, ref.year, ref.endYear);
  // A prefecture ID can accompany source notes naming a specific county.
  // The enriched label is more precise: let its county-aware formatter run.
  if (geo && !geo.county && omitOrdinaryFu(label) !== omitOrdinaryFu(geo.chain[0].name)) {
    const parentName = omitOrdinaryFu(geo.chain[0].name);
    label = omitOrdinaryFu(label);
    const tail = label.startsWith(parentName) ? label.slice(parentName.length) : '';
    // The import parser already extracted this county from an explicit source
    // phrase. Its place ID still names the prefecture, not the named county.
    if (year(ref.year) >= 907 && /^[\u3400-\u9fff]{1,8}$/.test(tail)
      && !/[州府郡省路道軍军衛卫鄉乡里村]$/.test(tail)) {
      return geographyDisplay({county:true,chain:[{name:tail,type:'Xian'}]},year(ref.year));
    }
    return '';
  }
  return geo ? geographyDisplay(geo, year(ref.year)) : '';
}
export {createGeography, getGeography, year, geographyDisplay, getRecordedHometownDisplay};
