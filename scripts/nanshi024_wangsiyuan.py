"""按固定原始碼位覆核 南史王思遠。"""
from pathlib import Path
import json
import hashlib

CIDS=('c-nanshi-024-wangsiyuan', 'c-jinshu-093-heyu-he-shudu', 'c-songshu-066-heshangzhi-uncle-line', 'c-nanshi-030-hechangyu-father', 'c-nanqishu-043-hechangyu-grandfather')
F='source-evidence/nanshi024-wangsiyuan/frames.json'
FS='3bc85a06aba32d0593e5e508efc453ec84df569689aa8ddf21f31f0ae22097f3'
R='source-evidence/nanshi024-wangsiyuan/reading.json'
RS='fd5dc10b296fba31c7a3aea250a5cba3795dcf5ada1045b11f66396fe76951cb'
PROPOSALS={'tp-nanshi024-wangsiyuan-libulang': ('c-nanshi-024-wangsiyuan:p003', '85eafea4b56038f9dca7d40da09f176e5f3a75305dad42b715c5c7d744b87d7a', 'cda7f2f5da4f48ef4db946b47de4951d43b1563205a400efb1fa42b9570c3d70')}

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
    except (KeyError,ValueError,IndexError,OSError,TypeError):return ['南史王思遠 固定段落或原字不符']

def kin_valid(a,ch,root):return ch['id']in CIDS and not errors(ch,root) and a in frame(ch,root)['kin']
def death_valid(event,e,ch,root):return ch['id']in CIDS and not errors(ch,root) and event in frame(ch,root)['life'] and event['evidence']==[e]
def side_errors(d,ch,root,key):
    if ch['id']not in CIDS:return []
    try:
        k={'assertions':'kin','holdings':'offices','events':'life'}[key]
        if d[key]!=frame(ch,root)[k]:raise ValueError('原證')
        return []
    except (KeyError,TypeError,OSError,ValueError):return ['南史王思遠 的親屬、職序或身後事與所據原句不合']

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
def funeral_award(holding, chapter, events, root):
    if chapter['id'] not in ('c-nanshi-024-wangsiyuan',) or errors(chapter,root):
        return False
    try:
        if holding not in frame(chapter, root)['offices']:
            return False
        field = {'posthumous_grant':'posthumous_basis',
                 'posthumous_naming':'naming_basis',
                 'posthumous_enfeoffment':'enfeoffment_basis'}[holding['mode']]
        basis = holding[field]
        death = events[basis['death_event_id']]
        if death != next(e for e in frame(chapter, root)['life'] if e['id'] == basis['death_event_id']):
            return False
        evidence, = holding['evidence']
        paragraph = next(p for p in chapter['paragraphs'] if p['id']==evidence['paragraph_id'])
        att, = holding['attestations']
        def exact(anchor):
            return (anchor['paragraph_id']==paragraph['id'] and 0<=anchor['start']<anchor['end']<=len(paragraph['text'])
                    and paragraph['text'][anchor['start']:anchor['end']]==anchor['surface'])
        da, ga = basis['death_anchor'], basis['grant_anchor']
        return (holding['person_id']==death['person_id']=='7r6_k52_qji_ABDACABCC' and death['event_type']=='death'
                and death['source_anchor']['paragraph_id']==paragraph['id']
                and exact(da) and exact(ga) and exact(att)
                and da['start']<=death['source_anchor']['start']<death['source_anchor']['end']<=da['end']<=ga['start']
                and ga['start']<=att['start']<att['end']<=ga['end']
                and basis['evidence']==[evidence]==holding['effective_period']['start']['evidence']
                and evidence['quote']==paragraph['text']==basis['source_term']
                and att['surface']==holding['title'] and att['usage']=='posthumous_usage'
                and att['person_mention_id']==basis['recipient_person_mention_id'])
    except (KeyError, IndexError, StopIteration, TypeError, ValueError):
        return False
