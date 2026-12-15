"""Save or verify compact museum and Commons copies outside the source tree."""
import argparse
import hashlib
import json
import re
from pathlib import Path
import shutil
import subprocess
import time
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
MIB = 1024 * 1024


def validate(row):
    if row.get('license') not in ('CC0', 'Public domain'):
        raise ValueError('Unreviewed licence')
    if type(row['id']) is not int or row['id'] <= 0:
        raise ValueError('Invalid source ID')
    if row.get('accession'):
        url = urlsplit(row['preview'])
        if (row['license'] != 'CC0' or url.scheme != 'https' or
                url.netloc != 'openaccess-cdn.clevelandart.org' or not url.path.endswith('_web.jpg')
                or url.query or url.fragment):
            raise ValueError('Unexpected museum resource')
        return
    if not re.fullmatch('[a-f0-9]{40}', row.get('sha1', '')):
        raise ValueError('Invalid Commons checksum')
    for field in ('preview', 'url'):
        url = urlsplit(row[field])
        if (url.scheme != 'https' or url.netloc != 'upload.wikimedia.org'
                or not url.path.startswith('/wikipedia/commons/') or url.query or url.fragment):
            raise ValueError('Unexpected image host or path')


def valid_image(content):
    return ((content.startswith(b'\xff\xd8\xff') and content.endswith(b'\xff\xd9'))
            or (content.startswith(b'\x89PNG\r\n\x1a\n') and b'IEND' in content[-16:]))


def archive(records, dest, verify, limit, reserve):
    dest = dest.resolve()
    if dest == ROOT or ROOT in dest.parents:
        raise ValueError('Choose an archive outside CBR')
    if not verify:
        dest.mkdir(parents=True, exist_ok=True)
    used = sum(f.stat().st_size for f in dest.glob('*') if f.is_file())
    saved = 0
    for row in records:
        validate(row)
        stem = ('cma-' + str(row['id']) if row.get('accession')
                else str(row['id']) + '-' + row['sha1'][:12])
        img = dest / (stem + ('.png' if row['preview'].lower().endswith('.png') else '.jpg'))
        side = dest / (stem + '.json')
        if img.exists() or side.exists():
            entry = json.loads(side.read_text(encoding='utf8'))
            buf = img.read_bytes()
            if (entry['sha256'] != hashlib.sha256(buf).hexdigest() or not valid_image(buf)
                    or any(entry['source'].get(k) != row.get(k) for k in ('id','preview','sha1'))):
                raise ValueError('Changed archive file ' + stem)
            saved += 1
            continue
        if verify:
            print('Missing', stem)
            continue
        budget = min(limit - used, shutil.disk_usage(dest).free - reserve, 3 * MIB)
        if budget < 16384:
            print('Storage limit reached')
            break
        time.sleep(.35 if row.get('accession') else 1)
        response = subprocess.run([
            'curl','-g','--fail','--silent','--show-error','--max-time','35',
            '--max-filesize',str(budget - 8192),'-A',
            'RenWen-Portraits/1.0 (https://github.com/liuyao12/ren-wen)',
            '--',row['preview']],stdout=subprocess.PIPE,stderr=subprocess.PIPE)
        buf = response.stdout
        if response.returncode or len(buf) > budget - 8192 or not valid_image(buf):
            print('Unavailable',stem,response.stderr.decode()[:110],flush=True)
            if b'429' in response.stderr:
                print('Throttled, resume later')
                break
            continue
        if row.get('sha1') and row['preview'] == row['url'] and hashlib.sha1(buf).hexdigest() != row['sha1']:
            print('Upstream image changed',stem)
            continue
        item = dict(source=row,localFile=img.name,bytes=len(buf),sha256=hashlib.sha256(buf).hexdigest())
        with img.open('xb') as stream:
            stream.write(buf)
        with side.open('x',encoding='utf8') as stream:
            json.dump(item,stream,ensure_ascii=False,indent=2)
        used += len(buf) + side.stat().st_size
        saved += 1
        if saved % 25 == 0:
            print(saved,'images',used,'bytes',flush=True)
    print(saved,'of',len(records),'images;',used,'bytes')
    return saved == len(records)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination',type=Path)
    parser.add_argument('--catalog',type=Path,default=ROOT/'data/portraits.json')
    parser.add_argument('--limit-mib',type=int,default=320)
    parser.add_argument('--reserve-mib',type=int,default=1536)
    parser.add_argument('--verify',action='store_true')
    args = parser.parse_args()
    rows = json.loads(args.catalog.read_text(encoding='utf8'))
    ok = archive(rows,args.destination.resolve(),args.verify,args.limit_mib*MIB,args.reserve_mib*MIB)
    raise SystemExit(0 if ok else 1)
