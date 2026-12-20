"""Check 出繼 and 叔父 independently against the marked dynastic histories."""

from hashlib import sha256


# For each witness, bind the subject and object to their first marked names.
# A following offset identifies a second mention in the operative phrase.
# The offsets apply to the complete hashed excerpt, irrespective of CBR rekeys.
_YU = '39247cac95bcb514357e597ecebd0361bdfbe1c9c89c49d38e1bed836106d5f2'
_BRANCH_CASES = {'adoptive_father': {
    'c-beishi-080-eastern:l132': (
        14168425, '0f1c68877c29e3a4319e30e344a2650516f9b8688288717e8bc4f4af353826c8',
        (197, '子熙'), (61, '度'), 189, '度無子，養兄集子子熙為子'),
    'c-weishu-weishou-040-eastern:l56': (
        14167482, 'a9501d3f4883a144d0084927429ed7a636ada945f03fce043c07c466a2b440b6',
        (1151, '子彰'), (772, '昕之'), 1141, '以昕之從兄希道第四子子彰為後'),
    'c-zhoushu-030-northern:l44': (
        14167809, '6c960155b93c583a8ff973fa3ddd7d8a2323a63e89d6e188872d3173e3d84a57',
        (288, '德藏'), (263, '紹宣'), 275, '紹宣無子，仍以紹宣兄孝宣子德藏為嗣'),
    'c-zhoushu-014-northern:l29': (
        14167774, '3b4f29f19bf077846320a916f067ec56b345592d406b640b1fd5c314e59f2db0',
        (302, '仲華'), (3, '勝'), 294, '勝無子，以弟岳子仲華嗣'),
    'c-beishi-038-households:l78': (
        14168335, 'adbdc011c104a511c0081af3957e7ac12d0579abe5b0bfb4278f62c09b116217',
        (1692, '樊'), (330, '讓之', 1696, '讓之'), 1694, '出後讓之'),
    'c-weishu-weishou-031-branches:p009': (
        14167464, 'ee92ddbb7a1d9e58a6fa3f0796cd62a336043abc9f3f6a180cb9ae698c5d0511', (13, '永超'), (45, '于忠'), 13, '永超為子')},
 'paternal_uncle': {'c-zhoushu-042-branches:p002': (
        14167834, '4b0bb1026bd46855de0cfa307d7c4aaf57958c4164c9f167458823e70adbe47b', (0, '霞'), (33, '慶遠'), 31, '世父慶遠'),
    'c-liangshu-009-branches:p001': (
        14167139, '216f64d81262b335c79b46fbff5b326170d156b944ca507bb187f0896dd6912a', (0, '柳慶遠'), (16, '元景'), 14, '伯父元景'),
    'c-nanshi-038-branches:p003': (
        14168160, '43c30a43dae6faee377c7f6aaeb23873c5297fadcc7379c7d327ef34adb2589f', (0, '世隆'), (6, '元景'), 6, '元景弟子'),
    'c-xintangshu-106-branches:p001': (
        14169248, 'b72bd313f591b11055eb17a0a05231cc72f88dc9012db9b4871eec7be2ca2e90', (0, '齊賢'), (15, '應道'), 13, '從父應道')}}

_CASES = {
    'adoptive_father': {
        'jiutangshu-072': (14168892, _YU, (0, '虞世南', 63, '世南'), (51, '寄'), 65, '繼後'),
        'nanshi-056': (14168197, 'bf67bc3b6e0da191626bb28cf9ef33403501a0922293ce59d7e5d75c43044f4b',
                       (0, '纘'), (9, '弘籍'), 5, '出繼'),
        'zhoushu-019': (14167785, 'ea832542af597743567582cb43bf8857808a795d4c2b0424843c6d70cb712950',
                        (12, '勣'), (2, '寧'), 7, '養弟永恩子勣'),
        'suishu-039': (14167965, 'cdbaaa59d2629a6b380dc0d61d522c745aede1b7e20bee79b8a439a76b73ae14',
                       (157, '志甯'), (168, '宣敏'), 164, '出繼叔父宣敏'),
        'zhoushu-015': (14167777, 'c58ea7df4be3c98297187dcac1c7b269ca5d5c3dad367a7323abb6a95b0629d1',
                        (7, '椿'), (0, '㯹'), 4, '以弼子椿嗣'),
        'jinshu-035': (14158634, '94e37a418e1ef099ce75d0633046b78c7f0481eb44210265b11e5c16abbd2021',
                       (71, '該', 151, '該'), (156, '凱'), 151, '該出後從伯凱'),
    },
    'paternal_uncle': {
        'jiutangshu-072': (14168892, _YU, (0, '虞世南'), (51, '寄'), 49, '叔父'),
        'chenshu-034': (14167310, '513cf92283f7ec9541ae4b0285a055c243b6d78d3ab3716f1034aaa2528ea697',
                        (0, '玠'), (15, '隨'), 7, '叔父'),
        'jinshu-035': (14158634, 'd0320296831efdbddb7dbd3552ff53662099af6548125fb027dfc9bf09197bfb',
                       (0, '裴秀'), (47, '徽'), 45, '叔父徽'),
    },
}


def _named(a, evidence, paragraph, role, offsets):
    person = a[role + '_person_id']
    for pos, surface in zip(offsets[::2], offsets[1::2]):
        mention, = (m for m in paragraph['mentions'] if m['kind'] == 'person' and m['start'] == pos)
        if (not person or mention['person_id'] != person
                or mention['end'] != pos + len(surface)
                or paragraph['text'][pos:mention['end']] != surface
                or mention['surface'] != surface
                or (pos == offsets[0] and mention['id'] != evidence[role + '_person_mention_id'])):
            return False
    return True


# 養 and 以爲己子 establish care. No transfer of the biological lineage is implied.
_CARE = {
    'c-houhanshu-004-han-family:line011-c000': (
        's-houhanshu-004-han-family-ws2457366', 'e30bccb1cdf4634d5e08dfb03ac35e6465118671699c6474efb3f1df1022fa9e',
        (0, '孝和皇帝'), (20, '竇皇后'), 29, '竇后養帝以爲己子'),
    'c-epitaph-doulu-guifei-excerpts:p001': (
        's-epitaph-doulu-guifei-excerpts-study', '7aee0d29dbb02b37d20ca775782c9c76a13b578daa5f7df9faa1fff46dc3f672',
        (324, '惠庄太子'), (26, '豆卢氏'), 320, '敕令妃养惠庄太子为己子'),
    'c-jiutangshu-095-northern:l36': (
        's-jiutangshu-095-northern-ws14168945', '897fab87ddf7e20641ec8eb1a01cf32d8a75bb14087c92aea0f0f9edafad63c1',
        (318, '珣'), (4, '捴'), 313, '初養讓帝子珣'),
}


def care_valid(a, paragraphs):
    try:
        e, = a['evidence']
        chapter, p = paragraphs[e['paragraph_id']]
        source, digest, child, senior, pos, term = _CARE[p['id']]
        layer = 'epitaph_as_modernly_transcribed' if source.endswith('-study') else 'received_chapter'
        return (a['predicate'] == 'raised_by' and a['status'] == 'source_attested'
                and a['qualifiers'] == dict(source_term=term, care_basis='named_child_care')
                and e['chapter_id'] == chapter == p['id'].split(':')[0]
                and e['source_id'] == source and e['paragraph_id'] == p['id']
                and p['text_layer'] == layer and e['quote'] == p['text']
                and sha256(p['text'].encode()).hexdigest() == digest
                and e['relationship_anchor'] == dict(paragraph_id=p['id'], start=pos,
                                                      end=pos + len(term), surface=term)
                and p['text'].startswith(term, pos) and a['subject_person_id'] != a['object_person_id']
                and _named(a, e, p, 'subject', child)
                and _named(a, e, p, 'object', senior))
    except (AttributeError, KeyError, TypeError, ValueError):
        return False


def valid(a, paragraphs, predicate):
    """Reject a swapped role, a different edition, or a changed reading of the passage."""
    try:
        e, = a['evidence']
        chapter, p = paragraphs[e['paragraph_id']]
        book = e['book_id'][2:]
        group = chapter.rsplit('-', 1)[-1]
        revision, digest, child, senior, pos, term = (_BRANCH_CASES[predicate][p['id']]
            if group in ('branches', 'households', 'northern', 'eastern') else _CASES[predicate][book])
        if predicate == 'adoptive_father':
            qualifiers = dict(source_term=term, adoption_basis='continued_named_heir',
                              modern_legal_status='not_inferred')
        else:
            qualifiers = dict(source_term=term, lineage='paternal', generation_difference=-1)
        anchor = dict(paragraph_id=p['id'], start=pos, end=pos + len(term), surface=term)
        return (a['predicate'] == predicate and a['status'] == 'source_attested'
                and a['qualifiers'] == qualifiers
                and e['book_id'] == 'b-' + book and e['work_id'] == 'w-' + book.rsplit('-', 1)[0]
                and e['chapter_id'] == chapter == 'c-' + book + '-' + group
                and e['source_id'] == f's-{book}-{group}-ws{revision}'
                and e['paragraph_id'] == p['id'] and p['id'].startswith(chapter + ':')
                and p['text_layer'] == 'received_chapter' and e['quote'] == p['text']
                and sha256(p['text'].encode()).hexdigest() == digest
                and e['relationship_anchor'] == anchor and p['text'].startswith(term, pos)
                and a['subject_person_id'] != a['object_person_id']
                and _named(a, e, p, 'subject', child)
                and _named(a, e, p, 'object', senior))
    except (AttributeError, KeyError, TypeError, ValueError):
        return False
