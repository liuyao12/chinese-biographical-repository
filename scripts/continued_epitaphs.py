"""Check Northern Dynasties, Sui and Tang epitaph excerpts against fixed transcriptions."""

from hashlib import sha256


# The offsets index the cited text.  They survive changes to a family's person IDs.
_READINGS = {
    'litiao': {
        'sha': '25ee75440c8fd9057e0421439b7e75b4a72cdf0d0e8bf3dad0bcd8319f69a21d',
        'anchors': (('標', 2), ('贵', 24), ('永', 37)),
        'father': ((0, 2, '父永'), (2, 1, '祖贵')),
        'origins': {'河南洛阳', '辽东襄平县'},
        'death': ('保定四年闰十二月十九日', '薨', 564, '六十一', 61),
        'clause': '以保定四年闰十二月十九日，遘疾薨于延州，春秋年六十一。',
    },
    'douluxian': {
        'sha': 'f9e47fcf3bae74116037de93545f70d94a71e8fa6f75c5d751d1069f948d2cd7',
        'anchors': (('賢', 2), ('長', 74), ('寧', 95), ('勣', 141)),
        # The grandfather is the adoptive father of 勣. The two links here do not
        # cross the adoption. The birth father 永恩 is attested in 周書卷十九.
        'father': ((0, 3, '父勣'), (2, 1, '曾祖長')),
        'origins': {'昌黎大棘城'},
        'death': ('大業六年四月三日', '薨逝', 610, '四十三', 43),
        'clause': '大業六年四月三日奄然薨逝，時年四十三。',
    },
}


def validate_household(c, rs, b):
    slug, = [key for key in _READINGS if c['id'] == f'c-epitaph-{key}-excerpts']
    reading = _READINGS[slug]
    p, = c['paragraphs']
    assert c['source_id'] == f's-epitaph-{slug}-excerpts-study'
    assert p['id'] == c['id'] + ':p001'
    assert p['text_layer'] == 'epitaph_as_modernly_transcribed'
    assert sha256(p['text'].encode()).hexdigest() == reading['sha']
    assert b == dict(kind='continued_epitaph', source_id=c['source_id'],
                     paragraph_id=p['id'], paragraph_sha256=reading['sha'])
    marks = p['mentions']
    assert tuple((m['surface'], m['start']) for m in marks) == reading['anchors']
    assert len({m['person_id'] for m in marks}) == len(marks)
    for m in marks:
        assert m['kind'] == 'person' and m['surface'] == p['text'][m['start']:m['end']]
        assert m['id'] == p['id'] + ':m%04d' % m['start']
    subject = marks[0]['person_id']
    types = {r['record_type']: r for r in rs}
    required = {'person_assertion_set', 'person_address_assertion_set',
                'person_life_event_assertion_set'}
    assert len(types) == len(rs)
    assert set(types) - {'person_name_component_set'} == required

    def evidence(row, child=0, parent=None):
        e, = row['evidence']
        assert e['paragraph_id'] == p['id'] and e['quote'] == p['text']
        assert e['chapter_id'] == c['id']
        assert all(e[k] == c[k] for k in ('source_id', 'book_id', 'work_id'))
        if parent is None:
            assert e['person_mention_id'] == marks[child]['id']
        else:
            assert e['subject_person_mention_id'] == marks[child]['id']
            assert e['object_person_mention_id'] == marks[parent]['id']

    family = types['person_assertion_set']['assertions']
    terms = {term: (i, j) for i, j, term in reading['father']}
    for row in family:
        i, j = terms.pop(row['qualifiers']['source_term'])
        assert row['predicate'] == 'father'
        assert row['subject_person_id'] == marks[i]['person_id']
        assert row['object_person_id'] == marks[j]['person_id']
        evidence(row, i, j)
    assert not terms

    places = types['person_address_assertion_set']['assertions']
    assert len(places) == len(reading['origins'])
    assert {r['place']['source_name'] for r in places} == reading['origins']
    for r in places:
        assert r['person_id'] == subject
        evidence(r)

    # The following dates of burial cannot supply either date of death.
    date, term, year, number, years = reading['death']
    assert reading['clause'] in p['text']
    event, = types['person_life_event_assertion_set']['events']
    assert event['person_id'] == subject and event['event_type'] == 'death'
    assert event['source_term'] == term and event['date_expression'] == date
    assert event['normalized_date']['year'] == year
    evidence(event)
    age, = c['annotation']['age_assertions']
    assert age['person_id'] == subject
    assert age['source_number'] == number and age['value'] == years
    assert age['source_term'] in reading['clause'] and age['source_term'].endswith(number)
    assert age['age_context'] == {'kind': 'at_death', 'life_event_id': event['id']}
    assert age['birth_year'] is None
    assert age['birth_year_derivation']['year'] == year - years + 1
    assert age['birth_year_derivation']['death_event_id'] == event['id']
    evidence(age)
    for name in types.get('person_name_component_set', {}).get('records', []):
        assert name['paragraph_id'] == p['id'] and name['quote'] == p['text']
        mark, = [m for m in marks if m['person_id'] == name['person_id']]
        assert name['person_mention_ids'] == [mark['id']]


# The father's collective list does not identify a mother for all four sons.
_LIU_LI = {
    'liwanshun': (
        '14eedf01a6be72a4b2b06a1a8add467e3738e465d494fe309544dad82c69cee3',
        (15, '李', '婉順', '不娘', 661, '六月六日', '薨'),
        ((15, 'spouse', 2, '刘应道妻'), (15, 'father', 30, '隐太子第二女'),
         (15, 'ancestor', 22, '高祖武皇帝之孙'))),
    'liuyingdao': (
        '928779b7c50d087a9571f47061c556a9cb37924948fad63c79dee2bd7eb28c78',
        (3, '劉', '應道', '玄壽', 680, '七月四日', '奄垂孤放'),
        ((3, 'father', 285, '考樂平府君諱林甫'), (285, 'father', 134, '即府君之大父'),
         (134, 'father', 111, '矜生會'), (111, 'father', 72, '子矜'),
         (72, 'ancestor', 25, '遐六葉孫藻'), (3, 'ancestor', 25, '十代祖遐'),
         (1166, 'mother', 1601, '先妣聞喜縣主'),
         *((pos, 'father', 3, '子獻臣、廣業、友賢、令植等')
           for pos in (1166, 2125, 2128, 2131)))),
}


def validate_liu_li(c, records, binding):
    slug, = (s for s in _LIU_LI if c['id'] == f'c-epitaph-{s}-excerpts')
    digest, (pos, surname, ming, zi, year, date, verb), kin = _LIU_LI[slug]
    p, = c['paragraphs']
    assert p['text_layer'] == 'epitaph_as_modernly_transcribed'
    assert sha256(p['text'].encode()).hexdigest() == digest
    assert c['source_id'] == f's-epitaph-{slug}-excerpts-study'
    assert binding == dict(kind='liu_li_household', source_id=c['source_id'],
                           paragraph_id=p['id'], paragraph_sha256=digest)
    marks = {m['start']: m for m in p['mentions'] if m['kind'] == 'person'}
    subject = marks[pos]['person_id']
    types = {r['record_type']: r for r in records}
    assert len(types) == len(records)
    relations = types['person_assertion_set']['assertions']
    assert len(relations) == len(kin)
    for left, pred, right, term in kin:
        a, = (a for a in relations if a['predicate'] == pred
              and a['subject_person_id'] == marks[left]['person_id']
              and a['object_person_id'] == marks[right]['person_id'])
        q = a['qualifiers']
        assert q['source_term'] == term
        if pred == 'ancestor':
            assert q['generation_distance'] == {15: 2, 72: 6, 3: 10}[left]
        if pred == 'father' and left == 15:
            assert q['birth_order']['scope'] == 'daughters_of_parent'
            assert q['birth_order']['ordinal'] == 2
        e, = a['evidence']
        assert e['paragraph_id'] == p['id'] and e['source_id'] == c['source_id']
        assert e['subject_person_mention_id'] == marks[left]['id']
        assert e['object_person_mention_id'] == marks[right]['id']
        assert e['relationship_anchor']['surface'] == term
    name, = (n for n in types['person_name_component_set']['records'] if n['person_id'] == subject)
    assert (name['surname'], name['ming']) == (surname, ming)
    assert name['aliases'] == [dict(type='zi', value=zi)]
    death, = types['person_life_event_assertion_set']['events']
    assert death['person_id'] == subject and death['event_type'] == 'death'
    assert death['normalized_date']['year'] == year and death['date_expression'] == date
    assert death['source_term'] == verb and p['text'].index(date) < death['source_anchor']['start']
    ages = c['annotation'].get('age_assertions', [])
    if slug == 'liuyingdao':
        age, = ages
        assert age['person_id'] == subject and age['value'] == 68
        address, = types['person_address_assertion_set']['assertions']
        assert address['person_id'] == subject and address['source_term'] == '廣平易陽'
    else:
        # 春秋卅 is incompatible with the chronology of the named father.
        assert not ages and 'person_address_assertion_set' not in types


def validate_xiaochuren(c, records, binding):
    """傅圖 01643，史語所釋文頁二至三。附表與誌文分讀。"""
    p, = c['paragraphs']
    digest = '9b9f919903e025ca382d0a6b5a5c620f6f8302d9c36fae8e418bae2415730f45'
    assert c['id'] == 'c-epitaph-xiaochuren-excerpts'
    assert c['source_id'] == 's-epitaph-xiaochuren-excerpts-study'
    assert p['id'] == c['id'] + ':p001'
    assert sha256(p['text'].encode()).hexdigest() == digest
    assert binding == dict(kind='xiaochuren_household', paragraph_id=p['id'],
                           paragraph_sha256=digest, source_id=c['source_id'])
    marks = p['mentions']
    assert [(m['surface'], m['start']) for m in marks] == [
        ('士明', 7), ('處仁', 12), ('濬', 106), ('元', 116), ('符', 125),
        ('王氏', 182), ('守勳', 856), ('守彬', 897), ('一女', 962), ('懷正', 975)]
    ids = [m['person_id'] for m in marks]
    assert len(set(ids)) == len(ids)
    types = {r['record_type']: r for r in records}
    expected = {
        ('father', 3, 2): ('曾祖諱濬', None), ('father', 4, 3): ('祖諱元', None),
        ('father', 1, 4): ('第四子', 4), ('mother', 1, 5): ('母瑯瑘王氏', None),
        ('ancestor', 1, 2): ('曾祖諱濬', 3), ('ancestor', 1, 3): ('祖諱元', 2),
        ('father', 6, 1): ('長曰守勳', 1), ('father', 7, 1): ('少曰守彬', 2),
        ('father', 8, 1): ('一女', None), ('spouse', 8, 9): ('適襄州節度副使康長子懷正', None)}
    assert len(types) == len(records) == 4
    for a in types['person_assertion_set']['assertions']:
        i, j = ids.index(a['subject_person_id']), ids.index(a['object_person_id'])
        term, number = expected.pop((a['predicate'], i, j))
        q = a['qualifiers']
        assert q['source_term'] == term
        if a['predicate'] == 'ancestor':
            assert q['generation_distance'] == number
        else:
            assert q.get('birth_order', {}).get('ordinal') == number
        e, = a['evidence']
        assert e['subject_person_mention_id'] == marks[i]['id']
        assert e['object_person_mention_id'] == marks[j]['id']
        assert e['relationship_anchor']['surface'] == term
    assert not expected
    for r in records:
        for row in r.get('assertions', r.get('events', r.get('records', []))):
            proof, = row.get('evidence', [row])
            assert proof['paragraph_id'] == p['id'] and proof['quote'] == p['text']
    a = c['annotation']
    wives, = a['collective_marriages']
    assert (wives['count'], wives['origin'], wives['surname']) == (3, '清河', '張')
    assert wives['person_id'] == ids[1] and wives['person_mention_id'] == marks[1]['id']
    author = a['author_kinship']
    assert author['author_mention_id'] == marks[0]['id']
    assert author['subject_mention_id'] == marks[1]['id']
    for row, text in [(wives, '公三娶，夫人皆清河張氏'), (author, '從姪前鄉貢進士士明撰')]:
        anchor = row['source_anchor']
        assert anchor['paragraph_id'] == p['id']
        assert p['text'][anchor['start']:anchor['end']] == anchor['surface'] == text
    death, = types['person_life_event_assertion_set']['events']
    age, = a['age_assertions']
    assert death['person_id'] == age['person_id'] == ids[1]
    assert death['event_type'] == 'death' and death['source_term'] == '沒'
    assert death['date_expression'] == '顯德三年二月八日'
    assert death['normalized_date']['year'] == 956 and age['value'] == 54
    assert age['birth_year_derivation']['year'] == 903
    assert {(r['person_id'], r['source_term']) for r in
            types['person_address_assertion_set']['assertions']} == {(ids[1], '蘭陵'), (ids[5], '瑯瑘')}
