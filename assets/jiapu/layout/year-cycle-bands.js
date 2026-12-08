// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Zi years repeat every twelve astronomical years (2020 is Geng-zi).
// Match chinese-era.js: historical BCE dates have no year zero.
function buildZiYearBands(startYear, maxR, yearWidth = 6) {
  if (![startYear, maxR, yearWidth].every(Number.isFinite) || maxR <= 0 || yearWidth <= 0) return [];
  const offset = 40 + yearWidth / 2;
  const firstYear = startYear - offset / yearWidth;
  const astronomical = firstYear < 0 ? firstYear + 1 : firstYear;
  let cycle = Math.floor((astronomical - 4) / 12) - 1;
  const historical = year => year <= 0 ? year - 1 : year;
  const xFor = year => offset + (year - startYear) * yearWidth;
  const bands = [];
  while (true) {
    const year = historical(4 + cycle * 12);
    const next = historical(4 + (cycle + 1) * 12);
    const left = Math.max(0, xFor(year));
    const right = Math.min(maxR, xFor(next));
    if (left >= maxR) break;
    if (right > left) bands.push({
      startYear: year, x: left, w: right - left,
      markX: xFor(year),
      isJiazi: ((cycle % 5) + 5) % 5 === 0,
      isMajor: ((cycle % 5) + 5) % 5 === 0,
      tone: ((cycle % 2) + 2) % 2
    });
    cycle += 1;
  }
  return bands;
}

// Decimal decades follow round calendar years: 1900, 1910, ...; the
// darker marks are at 1900, 2000, ... . At the BC/AD boundary use AD 1
// instead of displaying a historical year zero. Keep the existing linear axis.
function buildDecadeBands(startYear, maxR, yearWidth = 6) {
  if (![startYear, maxR, yearWidth].every(Number.isFinite) || maxR <= 0 || yearWidth <= 0) return [];
  const offset = 40 + yearWidth / 2;
  const xFor = year => offset + (year - startYear) * yearWidth;
  const boundaryYear = decade => decade === 0 ? 1 : decade * 10;
  let decade = Math.floor((startYear - offset / yearWidth) / 10) - 1;
  const bands = [];
  while (true) {
    const year = boundaryYear(decade);
    const next = boundaryYear(decade + 1);
    const left = Math.max(0, xFor(year));
    const right = Math.min(maxR, xFor(next));
    if (left >= maxR) break;
    if (right > left) bands.push({
      startYear: year, x: left, w: right - left, markX: xFor(year),
      isJiazi: false, isCentury: decade % 10 === 0,
      isMajor: decade % 10 === 0,
      tone: ((decade % 2) + 2) % 2
    });
    decade += 1;
  }
  return bands;
}

function buildTimelineCycleBands(startYear, maxR, yearWidth = 6, cycleYears = 12) {
  return cycleYears === 10
    ? buildDecadeBands(startYear, maxR, yearWidth)
    : buildZiYearBands(startYear, maxR, yearWidth);
}

export { buildZiYearBands, buildDecadeBands, buildTimelineCycleBands };
