"""為靜態閱讀器匯出分類目錄與原樣標註文本；不重新識別人物。"""
from pathlib import Path
import argparse
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
CATEGORIES = [(1, 12, 'benji', '本紀'), (13, 22, 'biao', '表'),
              (23, 30, 'shu', '書'), (31, 60, 'shijia', '世家'), (61, 130, 'liezhuan', '列傳')]


def reading_counts(chapter):
    if 'reading_layout' not in chapter: return {}
    return {'primary_paragraph_count':len(chapter['reading_layout']['primary_paragraph_ids']),'archival_excerpt_count':len(chapter['reading_layout']['archival_excerpts'])}


def outputs(root=None):
    root = Path(root) if root is not None else ROOT
    directory = root / 'data/corpus'
    contents = json.loads((directory / 'shiji-contents.json').read_text())
    progress_rows = json.loads((root / 'corpus/progress.json').read_text())['books']
    progress = {b['chapter_id']: b for b in progress_rows}
    assert len(progress) == len(progress_rows), 'duplicate chapter progress IDs'
    chapters, excerpts, other_chapters = {}, {}, []
    for path in sorted((root / 'corpus').glob('*/*.json')):
        chapter = json.loads(path.read_text())
        if chapter.get('record_type') in ('bibliographic_chapter', 'bibliographic_commentary'):
            # Shared with the work margins. Pages materializes the canonical link.
            public = directory / path.parent.name / path.name
            if not public.is_symlink() or public.resolve() != path.resolve():
                raise ValueError(f'書目見證連結錯誤：{public}')
            continue
        if chapter.get('record_type') != 'marked_chapter':
            continue
        if chapter['work_id'] != 'w-shiji':
            other_chapters.append((path, chapter))
        elif path.stem.isdigit():
            chapters[int(path.stem)] = (path, chapter)
        else:
            number = int(chapter['book_id'].removeprefix('b-shiji-'))
            excerpts.setdefault(number, []).append((path, chapter))
    table_index = json.loads((root / 'data/historical-tables/index.json').read_text())
    table_numbers = {int(t['id'].split('-')[-1]) for t in table_index['tables'] if re.fullmatch(r'shiji-\d{3}', t['id'])}
    result, entries = {}, []
    for item in contents['chapters']:
        number = item['number']
        category = next(c for c in CATEGORIES if c[0] <= number <= c[1])
        entry = {**item, 'category': category[2], 'category_label': category[3]}
        if number in chapters:
            path, chapter = chapters[number]
            public = 'data/corpus/shiji/' + path.name
            result[root / public] = path.read_bytes()
            entry.update({'path': public, 'chapter_id': chapter['id'], 'book_id': chapter['book_id'],
                          'paragraph_count': len(chapter['paragraphs']), **reading_counts(chapter),
                          'annotation_status': progress[chapter['id']]['person_status'], 'available': 'marked_text'})
        elif number in table_numbers:
            entry.update({'available': 'table', 'table_id': f'shiji-{number:03d}', 'annotation_status': 'structural_import'})
        else:
            entry.update({'available': 'pending', 'annotation_status': 'not_imported'})
        for path, chapter in excerpts.get(number, []):
            public = 'data/corpus/shiji/' + path.name
            result[root / public] = path.read_bytes()
            excerpt = {'number': number, 'category': category[2], 'title': chapter['title'],
                       'chapter_id': chapter['id'], 'book_id': chapter['book_id'], 'path': public,
                       'available': 'marked_text', 'text_scope': chapter['source'].get('text_scope', 'chapter'),
                       'scope_note': chapter['source']['extent'], 'paragraph_count': len(chapter['paragraphs']),
                       'annotation_status': progress[chapter['id']]['person_status'], **reading_counts(chapter)}
            entry.setdefault('excerpts', []).append(excerpt)
            if entry['available'] == 'pending':
                entry.update(excerpt, title=item['title'], available='excerpt')
        entries.append(entry)
    index = {'schema_version': 1, 'work_id': 'w-shiji', 'title': '史記', 'author': '司馬遷',
             'categories': [{'id': c[2], 'label': c[3], 'expected_chapters': c[1] - c[0] + 1} for c in CATEGORIES],
             'chapters': entries, 'contents_source': contents['source'],
             'policy': '已匯入標註文本不表示逐項審訂完成；未匯入篇目仍列目，不補造正文。'}
    result[directory / 'index.json'] = (json.dumps(index, ensure_ascii=False, indent=2) + '\n').encode()
    # Work-specific catalogs retain native chapter IDs. The established Shiji
    # reader (including its tables) remains its own specialized entry point.
    works = json.loads((root / 'registry/works.json').read_text())['works']
    directory_works = json.loads((directory / 'chapter-directory.json').read_text())['works']
    display_titles = {w['work_id']: w['title'] for w in directory_works}
    navigation_work_ids = {w['work_id'] for w in directory_works if w.get('books')}
    manifest = [{'id':'w-shiji','title':'史記','author':'司馬遷',
                 'reader_kind':'shiji','catalog_path':'data/corpus/index.json'}]
    for work in works:
        if work['id'] == 'w-shiji':
            continue
        selected = []
        slug = work['id'].removeprefix('w-')
        assert re.fullmatch('[a-z0-9-]+', slug)
        books = {book['id']:book for book in work['books']}
        for path,chapter in other_chapters:
            if chapter['work_id'] != work['id']:
                continue
            slug = work['id'].removeprefix('w-')
            assert re.fullmatch('[a-z0-9-]+', slug)
            public = f'data/corpus/{slug}/{path.name}'
            result[root / public] = path.read_bytes()
            book = books[chapter['book_id']]
            selected.append({'number':book['number'],'book_id':book['id'],'book_title':book['title'],
                'work_id':work['id'],'work_title':work['title'],'chapter_id':chapter['id'],
                'title':chapter['title'],'path':public,'available':'marked_text',
                'text_scope':chapter['source'].get('text_scope','chapter'),
                'scope_note':chapter['source']['extent'],'paragraph_count':len(chapter['paragraphs']), **reading_counts(chapter),
                'annotation_status':progress[chapter['id']]['person_status']})
        for item in table_index['tables']:
            table = json.loads((root / item['path']).read_text())
            source = table['source']
            if source['work_id'] != work['id']:
                continue
            book = books[source['book_id']]
            selected.append({'number':book['number'], 'book_id':book['id'], 'book_title':book['title'],
                'work_id':work['id'], 'work_title':work['title'], 'chapter_id':source['chapter_id'],
                'title':table['title'], 'available':'table', 'table_id':table['id'],
                'text_scope':source.get('text_scope','table'), 'scope_note':source.get('extent',source['note']),
                'annotation_status':source['review_status']})
        selected.sort(key=lambda c:(c['number'],c['chapter_id']))
        if not selected and work['id'] not in navigation_work_ids:
            continue
        path = f'data/corpus/{slug}/index.json'
        other = {'schema_version':1,'work_id':work['id'],'title':work['title'],'author':work.get('author'),
                 'chapters':selected,'policy':('只列已實錄卷篇；部分傳文不代表整卷或全書完成。' if selected else '僅有卷篇導航占位；正文尚未收錄，不代表開始正文覆核。')}
        result[root / path] = (json.dumps(other,ensure_ascii=False,indent=2)+'\n').encode()
        manifest.append({'id':work['id'],'title':work['title'],'author':work.get('author'),
                         'reader_kind':'corpus','catalog_path':path})
    for entry in manifest:
        entry['display_title'] = display_titles.get(entry['id']) or entry['title']
        entry['reading_unit_count'] = len(json.loads(result[root / entry['catalog_path']])['chapters'])
    provenance_path = root / 'registry/work-provenance.json'
    provenance_link = {}
    if provenance_path.exists():
        try:
            from scripts.work_provenance import validate as validate_provenance
        except ModuleNotFoundError:
            from work_provenance import validate as validate_provenance
        provenance = validate_provenance(json.loads(provenance_path.read_text()), root)
        result[directory / 'work-provenance.json'] = (json.dumps(provenance, ensure_ascii=False, indent=2)+'\n').encode()
        provenance_link['work_provenance_path'] = 'data/corpus/work-provenance.json'
    result[directory / 'works.json'] = (json.dumps({'schema_version':1,'works':manifest, **provenance_link},ensure_ascii=False,indent=2)+'\n').encode()
    people = json.loads((root / 'registry/persons.json').read_text())['persons']
    summaries = {p['id']: {'id': p['id'], 'label': p['label'], 'status': p['status'],
                          'historicity': p.get('historicity'), 'identity_note': p.get('identity_note'),
                          'aliases': list(dict.fromkeys(a['surface'] for a in p['aliases']))[:8],
                          'review': p.get('review'), 'human_reviewed': False} for p in people}
    result[directory / 'persons.json'] = (json.dumps(summaries, ensure_ascii=False, separators=(',', ':')) + '\n').encode()
    try:
        from .work_title_index import outputs as work_title_outputs
    except ImportError:
        from work_title_index import outputs as work_title_outputs
    result.update(work_title_outputs(root))
    try:
        from .person_directory import outputs as person_directory_outputs
    except ImportError:
        from person_directory import outputs as person_directory_outputs
    result.update(person_directory_outputs(root))
    return result


def run(check=False, root=None):
    generated = outputs(root)
    # Include working book links in the first HTTP response, using the same
    # manifest, discovery groups and translations as the published reader.
    site = ROOT if root is None else Path(root)
    if (site / 'source-evidence/excavated-inscriptions/inventory.json').exists():
        try:
            from .excavation_inventory import inventory_page
        except ImportError:
            from excavation_inventory import inventory_page
        generated[site / 'inscriptions.html'] = inventory_page(site)
    home = site / 'index.html'
    if home.exists():
        import subprocess
        page = home.read_text()
        start = '<!-- published book catalogue -->'
        end = '<!-- end published book catalogue -->'
        if start in page:
            before, rest = page.split(start)
            _, after = rest.split(end)
            cards = subprocess.check_output(
                ['node', str(site / 'scripts/render_home_catalog.mjs')],
                input=generated[site / 'data/corpus/works.json'],
            ).decode()
            page = before + start + '\n' + cards + '\n' + end + after
            # Ship the small, ordered homepage styles with its book links.
            # A stylesheet with relative resources keeps its original base URL.
            styles = []
            for name in ('style', 'library', 'person-navigation', 'context', 'i18n',
                         'reading-layout', 'collection', 'dated-reader', 'places',
                         'home', 'discovery', 'public-reading'):
                path = f'assets/{name}.css'
                css = (site / path).read_text()
                if re.search(r'url\s*\(|@import|</style', css, re.I):
                    styles.append(f'<link rel="stylesheet" href="{path}">')
                else:
                    styles.append(f'<style data-source="{path}">\n{css}\n</style>')
            language = (site / 'assets/locale-init.js').read_text()
            for label, value in [('initial styles', '\n'.join(styles)),
                                 ('initial language', f'<script>{language}</script>')]:
                first, last = f'<!-- {label} -->', f'<!-- end {label} -->'
                prefix, block = page.split(first)
                _, suffix = block.split(last)
                page = prefix + first + '\n' + value + '\n' + last + suffix
            generated[home] = page.encode()
    for path, data in generated.items():
        if check:
            assert path.exists() and path.read_bytes() == data, '閱讀器匯出不同步：' + str(path)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    print('閱讀分類及正文匯出' + ('同步檢查' if check else '') + '：', len(generated), '檔')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    run(parser.parse_args().check)
