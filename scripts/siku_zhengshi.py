"""Import fixed Wikisource wikitext. Usage: python3 scripts/siku_zhengshi.py RAW_DIR [--check]."""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PINS = {
    45: (13500207, '8e4d94b2cc3da29ff72a2fbaac19a6e93f7190b0abfdb3e20b5984d4d60f088a'),
    46: (13500209, '4fe7fe108f1b7eb990c31656271c315e4e77c0903dc378687d4d02900cc497e4'),
}
# Explicit catalogue concordance. No substring matching against secondary titles.
HISTORIES = dict(zip(
    '史記 漢書 後漢書 三國志 晉書 宋書 南齊書 梁書 陳書 魏書 北齊書 周書 隋書 南史 北史 舊唐書 新唐書 舊五代史 新五代史記 宋史 遼史 金史 元史 明史'.split(),
    'shiji hanshu houhanshu sanguozhi jinshu songshu nanqishu liangshu chenshu weishu-weishou beiqishu zhoushu suishu nanshi beishi jiutangshu xintangshu jiuwudaishi xinwudaishi songshi liaoshi jinshi yuanshi mingshi'.split()))
WORK = 'siku-zongmu'
WIKI = 'https://zh.wikisource.org/w/index.php?oldid='


def transcribe(line):
    """Keep displayed glyphs. Upstream editorial layers never assert a CBR identity."""
    line = re.sub(r'-\{([^{}]+)\}-', r'\1', line).replace("'''", '')
    line = re.sub(r'\[\[([^\[\]]+)\]\]', lambda m: m[1].split('|')[-1], line)
    notes = []
    marks = []
    text = ''
    # Process nested templates outwards. Sentinel tags are local to the parser.
    def tag(m):
        name, *parts = m[1].split('|')
        if name == '*':
            return '〈' + parts[0] + '〉'
        if name == '校' and len(parts) == 2:
            return parts[0] + '<variant>' + parts[1] + '</variant>'
        if name in ('WavyBookMark', 'ProperNoun', 'YL') and len(parts) == 1:
            return '<' + name + '>' + parts[0] + '</' + name + '>'
        raise ValueError(m[0])

    while '{{' in line:
        line, count = re.subn(r'\{\{([^{}]+)\}\}', tag, line)
        if not count:
            raise ValueError(line)
    stack = []
    for piece in re.split(r'(<ref>.*?</ref>|<variant>.*?</variant>|</?\w+>)', line):
        if piece.startswith(('<ref>', '<variant>')):
            kind = piece[1:piece.index('>')]
            notes.append(dict(offset=len(text), kind=kind, text=piece.split('>')[1].split('<')[0]))
        elif piece.startswith('</'):
            start, name = stack.pop()
            assert piece == '</' + name + '>'
            marks.append(dict(start=start, end=len(text), kind=name))
        elif piece.startswith('<'):
            stack.append((len(text), piece[1:-1]))
        else:
            text += piece
    if stack or re.search(r'[{}\[\]|<>]', text):
        raise ValueError(text[:100])
    return dict(text=text, marks=marks, notes=notes)


def import_volume(number, raw):
    revision, digest = PINS[number]
    if hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError('Unexpected source for ' + str(revision))
    source = raw.decode('utf-8')
    slug = f'{WORK}-{number:03}'
    cid = 'c-' + slug + '-zhe'
    entries, paragraphs = [], []
    group = '著錄'
    ordinal = 0
    for line in source.split('<onlyinclude>')[1].split('</onlyinclude>')[0].splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith('=='):
            label = transcribe(line.strip('=').strip())['text']
            if line.startswith('==='):
                ordinal += 1
                title, extent = label.split('•', 1)
                title = title.strip('《》')
                juan, _, copy = extent.partition('〈')
                entry = dict(id=f'{cid}:e{ordinal:02}', kind='notice', title=title,
                             extent=juan, copy=copy.rstrip('〉'), group=group, paragraph_ids=[])
                if title in HISTORIES:
                    entry['target_work_id'] = 'w-' + HISTORIES[title]
            else:
                if label == '正史類存目':
                    group = '存目'
                entry = dict(id=cid + (':preface' if label == '史部總敘' else f':s{ordinal:02}'), kind='heading', title=label,
                             group=group if label != '史部總敘' else None, paragraph_ids=[])
            entries.append(entry)
            continue
        if line.startswith('──右'):
            entry = dict(id=f'{cid}:end{ordinal:02}', kind='closing', group=group,
                         title=group + '類末', paragraph_ids=[])
            entries.append(entry)
        pid = f'{cid}:p{len(paragraphs)+1:03}'
        # Upstream marks are witness data, separate from CBR entity mentions.
        paragraphs.append(dict(id=pid, mentions=[], **transcribe(line)))
        entry['paragraph_ids'].append(pid)
    assert ordinal == {45: 23, 46: 22}[number]
    return dict(record_type='bibliographic_chapter', schema_version=1, id=cid, work_id='w-'+WORK,
                book_id='b-'+slug, title=re.search(r'\|section = (.+)', source)[1],
                source=dict(id='ws-'+str(revision), revision=revision, permalink=WIKI+str(revision),
                            edition='欽定四庫全書總目（浙本）', raw_sha256=digest,
                            rights='維基文庫該版貢獻者 · CC BY-SA 4.0',
                            license_url='https://creativecommons.org/licenses/by-sa/4.0/',
                            normalization='保留原字及標點，拆分標題、卷數、藏本與類末案語。維基文庫標記按顯示字轉錄，校字第二參數與腳註另存。'),
                image_verified=False, human_reviewed=False,
                contribution=dict(agent='Codex', model=None, scope='卷篇結構、書目與二十四史對應。未作人物判定。'),
                text_sha256=hashlib.sha256('\n\n'.join(p['text'] for p in paragraphs).encode()).hexdigest(),
                annotation={}, entries=entries, paragraphs=paragraphs)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('raw_dir', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for number, (rev, _) in PINS.items():
        record = import_volume(number, (args.raw_dir / f'tiyao-{rev}.txt').read_bytes())
        path = ROOT / 'corpus' / WORK / f'{number:03}.json'
        output = json.dumps(record, ensure_ascii=False, indent=2) + '\n'
        if args.check:
            assert path.read_text() == output, path
        else:
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_text(output)
        print(path, record['text_sha256'])
