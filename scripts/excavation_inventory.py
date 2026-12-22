"""Resolve excavated-text snippets against their canonical chapter."""
import json
from html import escape
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


def witness_errors(chapter, root):
    inventory = json.loads((Path(root) / 'source-evidence/excavated-inscriptions/inventory.json').read_text())
    source = chapter['source']
    wid = source['transcription_witness']['inventory_id']
    rows = [row for row in inventory['witnesses'] if row['id'] == wid]
    if len(rows) != 1:
        return [f'出土文字見證識別碼不唯一：{wid}']
    row = rows[0]
    if (row['chapter_id'] != chapter['id'] or row['text_sha256'] != chapter['text_sha256']
            or row['report'] not in inventory['reports'] or source['image_verified'] is not False):
        return [f'出土文字來源或指紋不符：{wid}']
    paragraphs = {p['id']: p['text'] for p in chapter['paragraphs']}
    for snippet in row['snippets']:
        text = paragraphs.get(snippet['paragraph_id'], '')
        start, end = snippet['start'], snippet['end']
        route = parse_qs(urlsplit(snippet['reader_url']).fragment)
        if (any(snippet[k] != chapter[k] for k in ('work_id', 'book_id', 'source_id'))
                or snippet['chapter_id'] != chapter['id']
                or route != {'work': [chapter['work_id']], 'chapter': [chapter['id']], 'passage': [snippet['paragraph_id']]}
                or not 0 <= start < end <= len(text) or text[start:end] != snippet['quote']):
            return [f'出土文字引文定位不符：{wid}']
    return []


def inventory_page(root):
    data = json.loads((root / 'source-evidence/excavated-inscriptions/inventory.json').read_text())
    html = ['<!doctype html><html lang="zh-Hant"><meta charset="utf-8">',
            '<link rel="stylesheet" href="assets/reading-marks.css">',
            '<script type="module" src="assets/reading-marks.js"></script>',
            '<meta name="viewport" content="width=device-width,initial-scale=1">',
            '<title>出土銘刻目錄 · 人文</title><link rel="stylesheet" href="assets/style.css">',
            '<style>main{max-width:54rem;margin:auto;padding:2rem 1rem;line-height:1.8}section{border-top:1px solid var(--line);margin:2rem 0}li{margin:.5rem 0}h1,h2{font-family:serif}</style>',
            '<main class="inscription-inventory"><nav><a href="./">人文</a>　／　<a href="./?section=records">碑誌與單篇</a>　／　<a href="./?section=epitaphs">墓誌</a></nav><h1>出土銘刻目錄</h1>']
    def citation(record):
        return escape(f"{record['author']}，〈{record['title']}〉，《{record['publication']}》，{record['year']}年。")

    for key, report in data['reports'].items():
        html.append(f"<section><h2>{escape(report['title'])}</h2><p>{citation(report)}</p><ul>")
        for row in data['witnesses']:
            if row['report'] != key:
                continue
            html.append(f'<li id="{escape(row["id"])}"><strong>{escape(row["title"])}</strong>'
                        f'（{escape(row["period"])}，{escape(row["locus"])}）')
            if row['status'] == 'catalogued':
                html.append(' · 已登目，錄文待核')
            else:
                chapter = json.loads((root / row['path']).read_text())
                problems = witness_errors(chapter, root)
                if problems:
                    raise ValueError(problems)
                first = row['snippets'][0]
                href = urlsplit(first['reader_url']).fragment.split('&passage=')[0]
                edition = chapter['source']
                html.append(f' · <a href="reader.html#{escape(href)}">讀全文</a> · '
                            f'<a href="{escape(edition["permalink"])}">錄文出處</a>'
                            f'<p>{escape(edition["edition"])}</p><ul>')
                for snippet in row['snippets']:
                    url = 'reader.html#' + urlsplit(snippet['reader_url']).fragment
                    html.append(f'<li><a href="{escape(url)}">{escape(snippet["quote"])}</a></li>')
                html.append('</ul>')
            for aid in row['articles']:
                html.append('<p>' + citation(data['articles'][aid]) + '</p>')
            html.append('</li>')
        html.append('</ul></section>')
    return ('\n'.join(html) + '\n</main></html>\n').encode()
