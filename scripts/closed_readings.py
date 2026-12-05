"""Track complete readings independently of excerpt publication."""

import argparse
from collections import defaultdict
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
LEDGER = Path('corpus/closed-readings.json')
DIRECTORY = Path('data/corpus/chapter-directory.json')


def read_json(path):
    return json.loads(path.read_bytes())


def index_readings(directory, readings, chapters):
    books = {
        (work['work_id'], book['book_id'])
        for work in directory['works'] for book in work['books']
    }
    units = {}
    by_book = defaultdict(set)
    for reading in readings:
        key = (reading['work_id'], reading['book_id'])
        unit = reading['unit_id']
        kind = reading['kind']
        if key not in books or kind not in ('biography', 'volume') or not unit:
            raise ValueError(f'Invalid closed reading scope: {unit}')
        if type(reading['human_reviewed']) is not bool:
            raise ValueError(f'Invalid review status: {unit}')
        if not reading['reviewer'] or not reading['edition_boundary']:
            raise ValueError(f'Missing reviewer or edition boundary: {unit}')
        if not isinstance(reading['unresolved'], list):
            raise ValueError(f'Missing unresolved findings list: {unit}')
        if kind == 'biography' and not reading['focus_person_ids']:
            raise ValueError(f'Missing biography subjects: {unit}')

        chapter = chapters.get(reading['chapter_id'])
        if (not chapter or (chapter['work_id'], chapter['book_id']) != key
                or chapter['source_id'] != reading['source_id']):
            raise ValueError(f'Closed reading citation does not match the corpus: {unit}')
        paragraph_ids = [p['id'] for p in chapter['paragraphs']]
        span = reading['paragraph_ids']
        if not span or len(set(span)) != len(span) or span[0] not in paragraph_ids:
            raise ValueError(f'Invalid paragraph span: {unit}')
        start = paragraph_ids.index(span[0])
        if paragraph_ids[start:start + len(span)] != span:
            raise ValueError(f'Non-contiguous paragraph span: {unit}')
        if kind == 'volume' and (span != paragraph_ids
                or chapter['source'].get('text_scope') not in ('chapter', 'full_chapter')):
            raise ValueError(f'A volume closure requires the full text: {unit}')

        record_key = (*key, unit)
        witnesses = units.setdefault(record_key, {})
        witness = reading['source_id']
        if witness in witnesses:
            raise ValueError(f'Duplicate closed reading receipt: {unit} / {witness}')
        if witnesses and next(iter(witnesses.values()))['kind'] != kind:
            raise ValueError(f'Conflicting unit types: {unit}')
        witnesses[witness] = reading
        by_book[key].add(record_key)
    return units, by_book


def report(directory, readings, chapters, work_id=None, biography_inventories=()):
    units, by_book = index_readings(directory, readings, chapters)
    text_books = {(chapter['work_id'], chapter['book_id']) for chapter in chapters.values()}
    books = {(work['work_id'], book['book_id']) for work in directory['works'] for book in work['books']}
    inventories = {}
    for inventory in biography_inventories:
        key = (inventory['work_id'], inventory['book_id'])
        listed = inventory['unit_ids']
        if (key not in books or key in inventories or not listed
                or len(set(listed)) != len(listed) or not inventory['edition_boundary']):
            raise ValueError(f'Invalid complete biography inventory: {key}')
        inventories[key] = set(listed)
    reports = []
    for work in directory['works']:
        wid = work['work_id']
        if work_id is not None and wid != work_id:
            continue
        rows = []
        for book in work['books']:
            bid = book['book_id']
            key = (wid, bid)
            records = [next(iter(units[k].values())) for k in sorted(by_book[key])]
            volume_closed = any(r['kind'] == 'volume' for r in records)
            closed_bios = [r['unit_id'] for r in records if r['kind'] == 'biography']
            inventory = inventories.get(key)
            if inventory is not None and not set(closed_bios) <= inventory:
                raise ValueError(f'Biographies missing from complete inventory: {key}')
            rows.append({
                'book_id': bid,
                'title': book['citation_title'] or book['title'],
                'status': ('closed' if volume_closed else
                           'partly_read' if records else
                           'has_transcription' if key in text_books else 'untracked'),
                'closed_biographies': closed_bios,
                **({'catalogued_biographies': len(inventory),
                    'closed_biography_percent': round(100 * len(closed_bios) / len(inventory), 2)}
                   if inventory else {}),
            })
        total = len(rows)
        closed = sum(row['status'] == 'closed' for row in rows)
        reports.append({
            'work_id': wid,
            'title': work['title'],
            'catalogued_units': total,
            'closed_units': closed,
            'closed_percent': round(100 * closed / total, 2) if total else None,
            'closed_biographies': sum(len(row['closed_biographies']) for row in rows),
            'units': rows,
        })
    if work_id is not None and not reports:
        raise ValueError(f'Unknown history in chapter directory: {work_id}')
    return {'format_version': '0.1', 'works': reports}


def load_report(root=ROOT, work_id=None):
    ledger = read_json(root / LEDGER)
    witnesses = {}
    for path in sorted((root / 'corpus').glob('*/*.json')):
        chapter = read_json(path)
        if chapter.get('record_type') == 'marked_chapter':
            witnesses[chapter['id']] = chapter
    return report(read_json(root / DIRECTORY), ledger['readings'], witnesses, work_id,
                  ledger.get('biography_inventories', ()))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--work', help='CBR work ID, for example w-houhanshu')
    parser.add_argument('--root', type=Path, default=ROOT)
    args = parser.parse_args()
    print(json.dumps(load_report(args.root, args.work), ensure_ascii=False, indent=2))
