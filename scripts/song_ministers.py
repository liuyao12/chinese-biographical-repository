"""Song appointment lists and editorial readings. Export references only."""
import argparse
import csv
import json
from pathlib import Path
import re

from .minister_readings import DIRECTORY, ROOT, require
from .tang_ministers import read, witnesses

INDEX = ROOT / 'corpus/song-minister-index.json'
NOTES = ROOT / 'corpus/song-minister-readings.json'
PUBLIC = ROOT / 'assets/song-minister-data.js'
WORKS = {'S': ('w-songshi', '宋史')}


def export(cache=None, fetch=False):
    data = read(INDEX)
    notes = read(NOTES)
    books = {b['number']: b for w in read(ROOT / DIRECTORY)['works']
             if w['work_id'] == 'w-songshi' for b in w['books']}
    volumes = data['volumes']
    for key, v in volumes.items():
        require(key.startswith('S') and books[int(key[1:])]['book_id'] == v['book_id']
                and re.fullmatch('[a-f0-9]{64}', v['sha256']) and v['revision'] > 0, key)
    lines = witnesses(volumes, cache, fetch, WORKS) if cache else {}

    def check(vol, line):
        key = 'S' + str(vol)
        require(key in volumes and type(line) is int and line > 0, (key, line))
        if lines:
            require(line <= len(lines[key]) and lines[key][line-1].strip(), (key, line))
            return lines[key][line-1]

    def references(refs):
        for ref in refs:
            require(re.fullmatch(r'[1-9]\d*:[1-9]\d*', ref), ref)
            check(*map(int, ref.split(':')))

    annual = data['annual']
    require([r[0] for r in annual] == list(range(960, 1277)), 'annual sequence')
    rows = {}
    for year, vol, line in annual:
        source = check(vol, line)
        require(210 <= vol <= 214, vol)
        if lines:
            cells = source.split('||')
            require(len(cells) == 6 and int(cells[0].strip('| ')) == year, year)
            rows[year] = ''.join(cells[2].split())
    names = {}
    for entry in data['roster'] + data['extra']:
        n, years = entry['name'], entry['years']
        require(n and n not in names and years == sorted(set(years)), n)
        require(bool(years) == (entry in data['roster']), n)
        names[n] = entry
        for year in years:
            require(960 <= year <= 1276, year)
            if lines:
                form = {'何㮚': '{上鹵下木}', '魏杞': '魏〈木巳〉', '万俟卨': '-{万俟}-卨'}.get(n, n)
                require(form in rows[year], (n, year))
        for vol in entry['candidates']:
            require(books[vol]['category'] == '列傳' and
                    entry.get('lookup', n) in books[vol]['directory_quote'], (n, vol))
        if entry.get('attached'):
            require(any(r.startswith(str(entry['attached']) + ':') for r in entry['compare']), n)
        references(entry.get('compare', []))
        require(entry['candidates'] or (entry.get('note') and entry.get('compare')), n)
    citations = set()
    for s in notes['studies']:
        n, vol = s['name'], s['volume']
        require(n in names and 'study' not in names[n] and vol in names[n]['candidates'], n)
        start, end = s['span']
        first, last = s['family']
        require(start < end < first <= last < s['comment'], n)
        for number in (start, end, first, last, s['comment']):
            check(vol, number)
        if lines:
            chapter = lines['S' + str(vol)]
            require(chapter[start-1].strip() == '==' + n + '==' and
                    all(not t.strip() for t in chapter[end:first-1]) and
                    re.match('^(論|贊)曰', chapter[s['comment']-1].strip()), n)
        require(s['sections'] and s['sources'], n)
        for title, text, refs in s['sections']:
            require(title and text and refs.split(), n)
            references(refs.split())
        citations.update(s['sources'])
        names[n]['study'] = s
    require(citations == set(notes['research']), 'research references')
    for title, url, note in notes['research'].values():
        require(title and url.startswith('https://') and note, url)
    data['research'] = notes['research']
    return data


def write_csv(data, path):
    years = {y: (v, j) for y, v, j in data['annual']}
    def link(v):
        return 'https://zh.wikisource.org/w/index.php?oldid=' + str(data['volumes']['S'+str(v)]['revision'])
    with open(path, 'w', newline='', encoding='utf-8-sig') as file:
        writer = csv.writer(file)
        writer.writerow(['查考名','範圍','表末列名年次（非任期）','列傳候選卷','辨析','本傳行號','逐傳辨析（AI 初稿）','旁證卷及行','固定修訂','研究'])
        for r in data['roster'] + data['extra']:
            study = r.get('study', {})
            refs = list(r.get('compare', []))
            refs.extend(i for _, _, loc in study.get('sections', []) for i in loc.split())
            vols = {int(i.split(':')[0]) for i in refs} | {years[y][0] for y in r['years']}
            if study:
                vols.add(study['volume'])
            writer.writerow([r['name'], '表列' if r['years'] else '另考',
                ' '.join(f'{y}({years[y][0]}:{years[y][1]})' for y in r['years']),
                ' '.join(map(str, r['candidates'] or ([r['attached']] if 'attached' in r else []))),
                r.get('note',''), '–'.join(map(str,study.get('span',[]))),
                '\n'.join(t+'　'+s+' ['+loc+']' for t,s,loc in study.get('sections',[])),
                ' '.join(dict.fromkeys(refs)), '\n'.join(f'{v} {link(v)}' for v in sorted(vols)),
                '\n'.join(' '.join(data['research'][k]) for k in study.get('sources',[]))])


def render(data):
    return '// Generated by python3 -m scripts.song_ministers\nexport default ' + json.dumps(
        data, ensure_ascii=False, separators=(',', ':')) + ';\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--witnesses', type=Path)
    parser.add_argument('--fetch', action='store_true')
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--csv', type=Path)
    args = parser.parse_args()
    if args.fetch and not args.witnesses:
        parser.error('--fetch requires --witnesses')
    data = export(args.witnesses, args.fetch)
    if args.check:
        require(PUBLIC.read_text(encoding='utf-8') == render(data), PUBLIC)
    else:
        PUBLIC.write_text(render(data), encoding='utf-8')
    if args.csv:
        write_csv(data, args.csv)
