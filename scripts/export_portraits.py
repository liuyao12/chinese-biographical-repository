"""Build the shared web / Jiāpu profile selection from the image catalogue."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MARK = '// Begin generated portrait selection'
END = '// End generated portrait selection'


def selection(rows):
    result = {}
    for row in rows:
        subjects = ([row] + row.get('others', [])) if row.get('person') else []
        for subject in subjects:
            person = subject['person']
            record = result.setdefault(person, {'sources': []})
            chosen = subject.get('frame')
            if chosen and 'image' in record:
                raise ValueError('Multiple selected portraits for ' + person)
            url = row.get('museum') if row.get('accession') else (
                'https://commons.wikimedia.org/?curid=' + str(row['id']))
            photo = row['kind'] == 'photo'
            date = row.get('date','')
            credit = '晚清攝影' if photo else {
                '明':'明人繪','清':'清人繪','傳唐':'傳唐人繪','宋':'宋人繪','元':'元人繪',
                '十四世紀':'十四世紀','清同治':'清同治','1736':'1736'
            }.get(date,date)
            label = ' · '.join(filter(None, [date if photo else credit,
                row.get('artist'),row['group'],'《'+row['title']+'》', row.get('note')]))
            source = {'url':url,'caption':label}
            if chosen:
                if len(chosen) != 3 or not all(isinstance(n,int) for n in chosen):
                    raise ValueError('Invalid frame')
                record.update(image=row['preview'],credit=credit,frame=chosen)
                record['sources'].insert(0,source)
            else:
                record['sources'].append(source)
    return result


def generated(text, rows):
    head, tail = text.split(MARK,1)
    _, tail = tail.split(END,1)
    by_id = selection(rows)
    entries = ['  ' + json.dumps(k) + ': ' + json.dumps(v,ensure_ascii=False,separators=(',',':'))
               for k,v in sorted(by_id.items())]
    return head + MARK + '\nconst portraits = {\n' + ',\n'.join(entries) + '\n};\n' + END + tail


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args = parser.parse_args()
    module = ROOT/'assets/profile-emblem.js'
    current = module.read_text(encoding='utf8')
    rows = json.loads((ROOT/'data/portraits.json').read_text(encoding='utf8'))
    new = generated(current,rows)
    if args.check:
        if current != new:
            raise SystemExit('Stale portrait selection')
    else:
        module.write_text(new,encoding='utf8')
    print(len(rows),'images;',len(selection(rows)),'profiles;',sum('frame' in r for r in rows),'framed portraits')
