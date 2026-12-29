"""Validate the two-history concordance and export stand-off references only."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from types import SimpleNamespace
from urllib.parse import urlencode

from .minister_readings import ROOT, DIRECTORY, export as studies, require
from .quotation_refs import Quotations

INDEX = ROOT / 'corpus/tang-minister-ranges.json'
PUBLIC = ROOT / 'assets/tang-minister-data.js'
NOTES = ROOT / 'corpus/tang-parallel-readings.txt'
NARRATIVE = {'heading','attached','inline'}
KINDS = {'heading', 'attached', 'inline', 'embedded', 'lead', 'annals', 'missing'}
COMPOUND = set('長孫 宇文 令狐 豆盧 皇甫 夏侯 獨孤 第五 上官 歐陽'.split())
WORKS = {'X':('w-xintangshu','新唐書'), 'J':('w-jiutangshu','舊唐書'),
         'Z':('w-zizhitongjian','資治通鑑')}


def given(name):
    return name[2:] if name[:2] in COMPOUND else name[1:]


def read(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def chapter(cid):
    require(re.fullmatch('c-(xin|jiu)tangshu-[a-z0-9-]+', cid), cid)
    _, work, slug = cid.split('-', 2)
    path = f'corpus/{work}/{slug}.json'
    if (ROOT / path).exists():
        return path, read(ROOT / path)
    # Sparse research checkouts can read unchanged chapters directly.
    return path, json.loads(subprocess.check_output(['git', 'show', 'HEAD:' + path], cwd=ROOT))


def witnesses(volumes, cache, fetch, works=WORKS):
    """Check the private research cache or rebuild it by immutable revision."""
    if fetch:
        cache.mkdir(exist_ok=True, parents=True)
        missing = {v['revision']: k for k, v in volumes.items() if not (cache / (k+'.json')).exists()}
        for i in range(0, len(missing), 10):
            ids = list(missing)[i:i+10]
            args = dict(action='query', format='json', formatversion=2, prop='revisions',
                        rvprop='ids|content', rvslots='main', revids='|'.join(map(str, ids)))
            url = 'https://zh.wikisource.org/w/api.php?' + urlencode(args)
            response = subprocess.check_output(['curl', '-fsSL', '--retry', '3', '--max-time', '80',
                                                '-A', 'Ren-Wen/1.0 (https://liuyao12.github.io/ren-wen/)', url])
            for page in json.loads(response)['query']['pages']:
                for rev in page['revisions']:
                    key = missing[rev['revid']]
                    record = [page['title'], rev['revid'], rev['slots']['main']['content']]
                    with open(cache / (key+'.json'), 'x', encoding='utf-8') as f:
                        json.dump(record, f, ensure_ascii=False)
    lines = {}
    for k, v in volumes.items():
        title, revision, raw = read(cache / (k+'.json'))
        require(revision == v['revision'] and title.startswith(works[k[0]][1])
                and title.split('卷')[-1].lstrip('0') == k[1:]
                and sha256(raw.encode()).hexdigest() == v['sha256'], k)
        lines[k] = raw.splitlines()
    return lines


def parallel_readings(rows):
    """Join editorial annotations to existing loci, keeping the two voices separate."""
    by_name = {r['name']:r for r in rows}
    for row in rows:
        row.pop('studies', None)
        row.pop('research', None)
    seen = set()
    with open(NOTES, encoding='utf-8') as f:
        lines = f.read().splitlines()
    for line in lines:
        n, x, j = line.split('|')
        require(n in by_name and n not in seen and (x or j), n)
        seen.add(n)
        row = by_name[n]
        row['studies'] = {}
        for w,note in zip('XJ',(x,j)):
            if not note:
                continue
            kind, spans = row[w]
            require(kind in NARRATIVE | {'embedded'} and spans and note.strip()==note, (n,w))
            row['studies'][w] = note
    for row in rows:
        expected = {w for w in 'XJ' if row[w][0] in NARRATIVE | {'embedded'}}
        require(set(row.get('studies', {})) == expected, ('incomplete reading', row['name']))
        require(expected or row.get('note', '').strip(), ('unexplained entry', row['name']))
    cited = set()
    for ref in read(ROOT / 'corpus/tang-reading-bibliography.json'):
        require(ref['id'] not in cited and ref['title'] and ref['note'] and ref['names']
                and ref['url'].startswith('https://') and set(ref['names']) <= seen, ref['id'])
        cited.add(ref['id'])
        for n in ref['names']:
            by_name[n].setdefault('research', []).append(ref['id'])


def render(cache=None, fetch=False):
    data = read(INDEX)
    rows, volumes = data['rows'], data['volumes']
    parallel_readings(rows)
    data['bibliography'] = {r['id']:{k:r[k] for k in ('title','url','note')}
                            for r in read(ROOT / 'corpus/tang-reading-bibliography.json')}
    books = {code + str(b['number']) + (b['part'] or ''): b for w in read(ROOT / DIRECTORY)['works']
             for code, (work, _) in WORKS.items() if w['work_id']==work
             for b in w['books'] if (code=='X' and (b['number']<=10 or 61<=b['number']<=63
                                                    or b['number']>=70))
             or code=='J' or (code=='Z' and b['number'] in {185,203,204,205,208,225,260})}
    require(books.keys()==volumes.keys(), 'book coverage')
    for k, v in volumes.items():
        require(v['book_id']==books[k]['book_id'] and v['title']==books[k]['title']
                and type(v['revision']) is int and re.fullmatch('[a-f0-9]{64}', v['sha256']), k)
    lines = witnesses(volumes, cache, fetch) if cache else {}
    tables = read(ROOT/'data/historical-tables/chancellors.json')['tables']
    table_refs = SimpleNamespace(sources={t['id']:t['source'] for t in tables},
        cells={(t['id'],c['id']):c for t in tables for f in t['fragments']
               for r in f['rows'] for c in r['cells']})
    for t in tables:
        native = ROOT / 'data/historical-tables' / (t['id']+'.json')
        if native.exists():
            table_refs.cells.update({(t['id'], c['id']):c for f in read(native)['fragments']
                                     for r in f['rows'] for c in r['cells']})
    ids = sorted({ref[3] for row in rows for group in row.get('passages',{}).values() for ref in group})
    chapters = {cid:chapter(cid) for cid in ids}
    q = Quotations(chapters.values(), table_refs)
    units = {s['name']:s for s in studies()['studies'] if s['chapter'].startswith('c-xintangshu-')}
    names = set()
    for row in rows:
        n = row['name']
        require(n and n not in names and row['calendar'], n)
        names.add(n)
        for lang,revision in row.get('leads',[]):
            require(lang in ('zh','en') and type(revision) is int and revision>0, n)
        forms = [given(form) for form in [n]+row['forms']]
        for k, i in row['calendar'] + row.get('related',[]) + row.get('imperial',[]) + (
                [row['prose']] if 'prose' in row else []):
            require(k in volumes and i>0 and (not lines or
                    (i<=len(lines[k]) and lines[k][i-1].strip())), (n,k,i))
        for tid,cid in row.get('cells',[]):
            locus = q.locus(dict(table_id=tid,cell_id=cid))
            require(locus and cid.startswith(tid+'-') and locus[2], cid)
            require(any(form in locus[2] for form in forms)
                    or (n=='蘇瓌' and locus[2].startswith('瓖字廷碩')), cid)
            source = table_refs.sources[tid]
            require(any(source['book_id']==v['book_id'] and str(v['revision'])==source['revision']
                        for v in volumes.values()), cid)
        for w in 'XJ':
            kind, spans = row[w]
            require(kind in KINDS and bool(spans)==(kind!='missing'), n)
            opening = row.get('openings',{}).get(w)
            if opening:
                key, i = opening['volume'], opening['line']
                require(any(k==key and a<=i<=b for k,a,b in spans), (n,key,i))
                for field in ('style','origin'):
                    if field not in opening:
                        continue
                    start,end,digest = opening[field]
                    require(0<=start<end and re.fullmatch('[a-f0-9]{64}',digest), n)
                    if lines:
                        source = lines[key][i-1]
                        require(sha256(source[start:end].encode()).hexdigest()==digest, (n,key,i,field))
                        require(source[start-1]=='字' if field=='style'
                                else source[start:end].endswith(('人','人也')), (n,key,i,field))
            if lines and spans:
                text = ''.join(''.join(lines[k][a-1:b]) for k,a,b in spans)
                text = re.sub(r'-\{([^{}]*)\}-', r'\1', text)
                require(any(form in text for form in forms), (w,n))
            for k,a,b in spans:
                require(k in volumes and k.startswith(w) and 1<=a<=b, (n,k,a,b))
                if lines:
                    require(b<=len(lines[k]) and any(s.strip() and not s.startswith('=')
                            for s in lines[k][a-1:b]), (n,k,a,b))
            for k,a,b,cid,pid,sid in row.get('passages',{}).get(w,[]):
                ref = q.locus(dict(paragraph_id=pid))
                require(ref and ref[1]['chapter_id']==cid and ref[1]['source_id']==sid
                        and ref[1]['book_id']==volumes[k]['book_id']
                        and str(chapters[cid][1]['source']['revision_id'])==str(volumes[k]['revision'])
                        and any(v==k and x<=a<=b<=y for v,x,y in spans), pid)
        if n in units:
            study = units[n]
            require(any(p[4]==study['start'] for p in row['passages']['X']), n)
            row['reading'] = study['unit']
    require(len(names)==382 and set(units)<=names and
            Counter(r['scope'] for r in rows)==dict(summary=329,cell=8,supplement=30,context=15),
            'roster')
    return '// Generated by python3 -m scripts.tang_ministers\nexport default ' + json.dumps(
        data, ensure_ascii=False, separators=(',',':')) + ';\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--witnesses', type=Path)
    parser.add_argument('--fetch', action='store_true', help='Fetch missing fixed revisions to a private cache')
    args = parser.parse_args()
    if args.fetch and not args.witnesses:
        parser.error('--fetch requires --witnesses')
    output = render(args.witnesses, args.fetch)
    if args.check:
        require(PUBLIC.read_text()==output, PUBLIC)
    else:
        PUBLIC.write_text(output)
