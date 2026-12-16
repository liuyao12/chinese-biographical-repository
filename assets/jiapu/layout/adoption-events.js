// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
// Adoption events refer to an existing relationship; they never create parentage.
// Visibility is presentation only and must not change the succession of adoptions.
function preferredFather(person, fathers) {
  let winner = fathers[0] || '', latest = -Infinity;
  (person.events || []).forEach(event => {
    if (!event || event.posthumous || event.isPosthumous || !fathers.includes(event.adoptiveFatherId)) return;
    const match = String(event.year || '').trim().match(/^(-?\d+)(?:\s*(?:$|[-~～至]))/);
    const year = match ? Number(match[1]) : NaN;
    // A shared year does not establish succession (e.g. concurrent 兼祧).
    // Use the stored parent order to choose one display branch, independently
    // of event sorting. Both relationships remain recorded.
    if (Number.isFinite(year) && year !== 0 && (year > latest
      || (year === latest && fathers.indexOf(event.adoptiveFatherId) < fathers.indexOf(winner)))) {
      latest = year; winner = event.adoptiveFatherId;
    }
  });
  return winner;
}
function remapEvents(events, map) {
  return (events || []).map(event => {
    if (!event || !event.adoptiveFatherId) return event;
    const next = { ...event }, id = map(event.adoptiveFatherId);
    if (id) next.adoptiveFatherId = id;
    else delete next.adoptiveFatherId;
    return next;
  });
}
function remapPerson(person, map) {
  if (Array.isArray(person.events)) person.events = remapEvents(person.events, map);
  return person;
}
export { preferredFather, remapEvents, remapPerson };
