"""Import the twelve-column grids only, from pinned [title, revision, wikitext] records."""
import argparse
import hashlib
import json
from pathlib import Path
import re

from .chancellor_names import anchors
from .chancellor_groups import attach_groups
from .chancellor_biographies import biography
from .table_passage_refs import TablePassages

ROOT = Path(__file__).resolve().parents[1]
FOLDER = ROOT / 'data/historical-tables'
OUTPUT = FOLDER / 'chancellors.json'
VOLUMES = [
    ('071上', '071a', 14169160, 'd9846970e7a3ecdabc3677321c359eb8a436a7e8278cce7e9a0e2cec526ae470'),
    ('071下', '071-xia', 14169163, '5c071b9315356be16ae0fd2aee37e05eb964544e2236c4e57d4bf2bd6172e206'),
    ('072上', '072a', 14169165, 'b5b61f8c3e4e97717294889f8a4c333f5d4b6cb518902240ea663968b722dbfb'),
    ('072中', '072b', 14169169, '08accca94bc06be18a72041deb01e06d4b505483dabaa2c4ebe2beb4f7080380'),
    ('072下', '072c', 14169167, '7485b8793cfb205a8c3d64ff37cbae1c53a4d479e8d3bbc47022269b2a986a3b'),
    ('073上', '073a', 14169171, 'db6b98b2c128f3eed65c14e233b2730b7e2503e4b30f5a6609f090082f47f95e'),
    ('073下', '073c', 14169173, '76876dc3c9da78290fcdcef2d38884e811f16efee2a6b97c1e08fea6bf074c0f'),
    ('074上', '074a', 14169175, '89ab5ea0599b9f4ccaa217d96c2525d935bffce017b7773924d249e7216c88fb'),
    ('074下', '074c', 14169177, '67ab737acbd94c3826fbe50e74283125bcff7ab9bd8ce58ae9cf70160e94c2cf'),
    ('075上', '075a', 14169180, '1955284b2613690e90541c64af5d24d95eb12a1094be0330cd2a1bb25f9b459f'),
    ('075下', '075c', 14169183, 'f63095cbb9ae8da79d912c978a89537cc26e2037ad3b38991419372e675f852e'),
]


def plain(cell):
    cell = re.sub(r'^\s*width="80px"\s*\|', '', cell).strip()
    cell = re.sub(r'\[\[[^]|]+\|([^]]+)\]\]', r'\1', cell)
    cell = cell.replace('{{?|⿰亻雚}}', '⿰亻雚')
    assert not re.search(r'[|=<>{}\[\]]', cell), cell
    return cell


def import_volume(folder, passages, volume, suffix, revision, digest):
    raw = (folder / ('新唐書 (維基文庫點校本)-卷' + volume)).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == digest
    title, rev, body = json.loads(raw)
    assert rev == revision and title == '新唐書 (維基文庫點校本)/卷' + volume
    tid = 'xintangshu-' + suffix + '-families'
    src = dict(id='table-witness-' + tid, work_id='w-xintangshu', book_id='b-xintangshu-' + suffix,
               chapter_id='table-chapter-' + tid, title=title, revision=str(rev),
               revision_url='https://zh.wikisource.org/w/index.php?oldid=' + str(rev),
               response_sha256=digest, image_verified=False, printed_page=None,
               review_status='structural_import')
    # Keep the canonical selected rows (including all their original anchors) in place.
    existing = {}
    if tid in passages.sources:
        for key in ('id','work_id','book_id','chapter_id','revision','response_sha256'):
            assert passages.sources[tid][key] == src[key], key
        for (table_id, cid), cell in passages.cells.items():
            if table_id == tid:
                existing.setdefault(cid.rsplit('-c', 1)[0], []).append(cell)
    fragments = []
    group = clan = None
    fragment = None
    waiting = False
    for n, line in enumerate(body.splitlines(),1):
        if line.startswith('=='):
            group = line.strip('= ')
            if not line.startswith('==='):
                clan = group
        elif line.startswith('{|'):
            assert fragment is None and group and clan
            fragment = dict(id=f'{tid}-t{n}', clan=clan, heading=group, line=n, rows=[])
            fragments.append(fragment)
        elif line == '|}':
            assert fragment and fragment['rows'] and not waiting
            fragment = None
        elif fragment:
            if line == '|-':
                assert not waiting
                waiting = True
                continue
            assert waiting and line.startswith('|')
            waiting = False
            raw_cells = line[1:].split('||')
            cells = [plain(c) for c in raw_cells]
            assert len(cells) == 12 and any(cells)
            rid = fragment['id'] + f'-r{n:04d}'
            native = existing.pop(rid, None)
            row = dict(id=rid, source_row=n, cells=[])
            if native:
                assert cells == [c['text'] for c in native]
                row['native'] = True
            # Unoccupied coordinates are explicit blanks in the 12-column source.
            for col, text in enumerate(cells):
                if not text:
                    continue
                cid = rid + f'-c{col:02d}'
                cell = dict(id=cid, column=col)
                linked = {}
                if native:
                    base = native[col]
                    assert base['id'] == cid and base['column'] == col
                    linked = {(m['start'],m['end']):m for m in base['person_mentions']}
                else:
                    cell['text'] = text
                unresolved = []
                spans = anchors(volume,n,col,text)
                first = text[spans[0][0]:spans[0][1]]
                route = biography(volume,n,col,raw_cells[col],clan,first)
                if route:
                    cell['biography'] = route
                for start,end,role in spans:
                    match = linked.pop((start,end),None)
                    if match:
                        assert text[start:end] == match['surface']
                    else:
                        unresolved.append(dict(id=cid+f'-u{start:03d}',start=start,end=end,role=role))
                assert not linked, (cid,linked)
                if unresolved:
                    cell['unresolved_mentions'] = unresolved
                row['cells'].append(cell)
            fragment['rows'].append(row)
        else:
            assert '||' not in line
    assert not existing and fragment is None
    return dict(id=tid,volume=volume,source=src,fragments=fragments,
                groups=attach_groups(volume, fragments, body.splitlines()))


def export(folder):
    passages = TablePassages(ROOT)
    tables = [import_volume(folder, passages, *args) for args in VOLUMES]
    data = dict(schema_version=1, width=12, tables=tables,
                scope='卷七十一上至七十五下全部十二欄數位表格，不含格外序文、敘文及附記。格位依原表，空格不補人。未校印本。',
                normalization='略欄寬及格邊空白，內鏈保留顯示字，缺字模板保留組字式。',
                rights='古籍正文公有領域。維基文庫數位轉錄依原頁所列授權，署名各固定版本貢獻者。',
                rights_url='https://zh.wikisource.org/wiki/Wikisource:版權信息')
    raw = json.dumps(data,ensure_ascii=False,separators=(',',':'))
    return (raw.replace('},{"id":"xintangshu-', '},\n{"id":"xintangshu-')+'\n').encode()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder',type=Path)
    parser.add_argument('--check',action='store_true')
    args = parser.parse_args()
    compiled = export(args.folder)
    if args.check:
        assert compiled == OUTPUT.read_bytes()
    else:
        OUTPUT.write_bytes(compiled)
