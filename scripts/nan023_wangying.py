"""按固定原始碼位覆核 南史王瑩與王實兩傳。"""
from pathlib import Path
import json
import hashlib

CIDS=('c-nanshi-023-wangying-shi', 'c-nanqishu-008-suijun-baorong-context', 'c-liangshu-029-huili-xiangzhou-context', 'c-wenxiantongkao-258-linhuai-wangying', 'c-liangshu-016-wangliang-family-clauses')
F='source-evidence/nan023-wangying/frames.json'
FS='e6bdaed6906ea01777993b0035e65bf828137c2a089f5b6713185793b9730a1e'
R='source-evidence/nan023-wangying/reading.json'
RS='faf4301f0eb6ed6f1a7875a31823679df12eb0de2e68ca10e7bfecc3e9c22057'
PROPOSALS={'tp-nan023-wangying-pushe': ('c-nanshi-023-wangying-shi:p003', '52264c33ebbd00500353b779b6e8583255fd34dafeceabe5a015047dfe663574', '5ddf4869e0ce30dc3139f2874c076bfc78d9da23f3444aac9976d4603e5cd7c7')}

def h(x):return hashlib.sha256(x.encode()).hexdigest()
def hd(v):return h(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
def source(root,relative,digest):
    root=Path(root).resolve();p=root/relative
    if p!=p.resolve() or not p.is_relative_to(root):raise ValueError('來源路徑')
    s=p.read_text()
    if h(s)!=digest:raise ValueError('校本指紋')
    return s

def frame(ch,root):return json.loads(source(root,F,FS))[ch['id']]

def errors(ch,root):
    if ch['id']not in CIDS:return []
    try:
        if ch['id']=='c-liangshu-016-wangliang-family-clauses' and len(ch['paragraphs'])>1:
            if hd(ch) != 'fe3ad258bd4d99314079f380fde5af73f82accdbcba161d5fa8c5d21866fac43':raise ValueError('卷十六王亮全傳及原有首段')
            ch = dict(ch, paragraphs=ch['paragraphs'][:1], annotation={'status': 'reviewed', 'person_reference_occurrences': [], 'narrative_readings': [], 'reviewer': 'Codex（AI 代理）', 'human_reviewed': False, 'model': None}, text_sha256='8affacf07609a85440ceed6cdfb09cb6866abdcc13472f6319e0af5dee27f57c')
        u=frame(ch,root);s=ch['source'];ps=ch['paragraphs'];raw=source(root,u['source_path'],u['raw_sha256']);ls=raw.splitlines(keepends=True)
        if (ch['source_id'],s['raw_path'],s['raw_file_sha256'],s['revision_id'],s['image_verified'])!=(u['source_id'],u['source_path'],u['raw_sha256'],u['revision_id'],False):raise ValueError('底本')
        if hd([p['source_position']for p in ps])!=u['positions_sha256']:raise ValueError('段落選取')
        for i,p in enumerate(ps,1):
            pos=p['source_position'];ix=pos['raw_character_offsets'];n=pos['first_line'];base=sum(map(len,ls[:n-1]));
            if p['id']!=u['paragraph_ids'][i-1] or n!=pos['last_line'] or pos['raw_start']!=base+pos['line_start'] or pos['raw_end']!=base+pos['line_end'] or hd(ix)!=pos['projection_sha256'] or ix!=sorted(set(ix)) or ''.join(raw[v]for v in ix)!=p['text']:raise ValueError('原字')
        if h('\n\n'.join(p['text']for p in ps))!=u['body_sha256'] or ch['text_sha256']!=u['body_sha256'] or hd(ch['annotation'])!=u['annotation_sha256'] or hd([p['mentions']for p in ps])!=u['mentions_sha256']:raise ValueError('姓名、引語及官次')
        for v in json.loads(source(root,R,RS))['comparisons']:
            l=source(root,v['fixed_path'],v['sha256']).splitlines()[v['source_line']-1]
            if l[v['start']:v['end']]!=v['quote']:raise ValueError('旁證')
        return []
    except (KeyError,ValueError,IndexError,OSError,TypeError):return ['南史王瑩與王實兩傳 固定段落或原字不符']

def kin_valid(a,ch,root):return ch['id']in CIDS and not errors(ch,root) and a in frame(ch,root)['kin']
def death_valid(event,e,ch,root):return ch['id']in CIDS and not errors(ch,root) and event in frame(ch,root)['life'] and event['evidence']==[e]
def side_errors(d,ch,root,key):
    if ch['id']not in CIDS:return []
    try:
        k={'assertions':'kin','holdings':'offices','events':'life'}[key]
        if ch['id']=='c-liangshu-016-wangliang-family-clauses' and len(ch['paragraphs'])>1 and key=='holdings':
            original=frame(ch,root)[k]
            if hd(d) != '7e7ba60da2ca20b07b77f39fff69b45238db35d649accf05d01e085ca5eee54d' or d[key][:len(original)]!=original:raise ValueError('王亮官職及傳首舊證')
            return []
        if d[key]!=frame(ch,root)[k]:raise ValueError('原證')
        return []
    except (KeyError,TypeError,OSError,ValueError):return ['南史王瑩與王實兩傳 的親屬、職序或身後事與所據原句不合']

def proposal_valid(q,ch):
    try:
        pid,body,record=PROPOSALS[q['id']];p,=[p for p in ch['paragraphs']if p['id']==pid]
        if ch['id']not in CIDS or h(p['text'])!=body or hd(q)!=record:return False
        for f in ('appointment_anchor','role_anchor','non_assumption_anchor'):
            a=q[f]
            if a['paragraph_id']!=pid or p['text'][a['start']:a['end']]!=a['surface']:return False
        e,=q['evidence'];m,=[m for m in p['mentions']if m['id']==q['person_mention_id']]
        return m['person_id']==q['person_id'] and m['kind']=='person' and e['quote']==p['text'] and q['title']==q['role_anchor']['surface'] and q['outcome']=='not_assumed'
    except (KeyError,TypeError,IndexError,ValueError):return False
