"""Check Northern Dynasties, Sui and Tang epitaph excerpts against fixed transcriptions."""

from hashlib import sha256


def validate_tang_wives(c, records, binding):
    """Bind kin, ages and dates to the two transcriptions, independent of person IDs."""
    wang = c['id'] == 'c-epitaph-wangzhangsun-excerpts'
    slug = 'wangzhangsun' if wang else 'peishouer'
    assert c['id'] == f'c-epitaph-{slug}-excerpts'
    assert c['source_id'] == f's-epitaph-{slug}-excerpts-study'
    if wang:
        digest = 'b3e6e664d650e9211c93cb26e331d86791e3b05881bca937ef9a0b23c9731639'
        document = '9c9d1388286bec78a5110abe15724a59447304ba16230209485688fbdec56291'
        offsets = [7, 56, 98, 116, 154, 472]
        links = [('father', 3, 2, '曾祖敞'), ('father', 4, 3, '祖義[常?]'),
                 ('father', 1, 4, '父朝散大夫'), ('spouse', 1, 0, '王美暢夫人故長孫氏'),
                 ('mother', 5, 1, '子昕等')]
        names, places = {1: None}, {1: '河南郡', 0: '太原'}
    else:
        digest = '4df29dcbd7dd5bda81f4a05816ba5b93876af7df1a2e12989b26fac95475cfab'
        document = 'b1445bef084e2c5fd32d1e34b1201aee11ec6e3afaca91e444276d90f2adbea9'
        offsets = [14, 31, 50, 66, 85]
        links = [('father', 3, 2, '讓之之曾孫'), ('father', 4, 3, '掞之孫'),
                 ('father', 1, 4, '恭道之長女'), ('spouse', 1, 0, '臨都公韋府君夫人裴氏')]
        names, places = {1: '首兒', 3: '掞', 4: '恭道'}, {1: '河東聞喜'}
    p, = c['paragraphs']
    assert p['id'] == c['id'] + ':p001' and p['text_layer'] == 'epitaph_as_modernly_transcribed'
    assert sha256(p['text'].encode()).hexdigest() == digest
    assert binding == dict(kind='tang_wives', source_id=c['source_id'],
                           paragraph_id=p['id'], paragraph_sha256=digest)
    witness = c['source']['transcription_witness']
    assert witness['original_stone_or_rubbing_image_verified'] is False
    assert witness['document_sha256'] == document
    marks = p['mentions']
    assert [m['start'] for m in marks] == offsets
    ids = [m['person_id'] for m in marks]
    assert len(set(ids)) == len(offsets)
    sets = {r['record_type']: r for r in records}
    assert len(sets) == len(records) == 3 + wang
    assertions = sets['person_assertion_set']['assertions']
    assert len(assertions) == len(links)
    for kind, a, b, term in links:
        row, = [r for r in assertions if r['qualifiers']['source_term'] == term]
        e, = row['evidence']
        assert (row['predicate'], row['subject_person_id'], row['object_person_id']) == (kind, ids[a], ids[b])
        assert (e['subject_person_mention_id'], e['object_person_mention_id']) == (marks[a]['id'], marks[b]['id'])
        assert e['quote'] == p['text'] and e['relationship_anchor']['surface'] == term
        order = row['qualifiers'].get('birth_order', {})
        if term == '恭道之長女':
            assert order['scope'] == 'daughters_of_parent' and order['ordinal'] == 1
        else:
            assert not order
    for expected, key, field, kind in [(names, 'person_name_component_set', 'ming', 'records'),
                                       (places, 'person_address_assertion_set', 'source_term', 'assertions')]:
        rows = sets[key][kind]
        assert len(rows) == len(expected)
        assert {r['person_id']: r[field] for r in rows} == {ids[i]: value for i, value in expected.items()}
    ages = c['annotation'].get('age_assertions', [])
    assert len(ages) == int(wang)
    if wang:
        events = sets['person_life_event_assertion_set']['events']
        assert len(events) == 2
        for i, term, date, year in [(0, '奠楹俄及', '聖曆元年', 698), (1, '薨', '大足元年六[月]廿六日', 701)]:
            event, = [r for r in events if r['person_id'] == ids[i]]
            assert (event['source_term'], event['date_expression'], event['normalized_date']['year']) == (term, date, year)
        age, = ages
        assert age['person_id'] == ids[1] and age['source_term'] == '春秋五十有四'
        assert age['value'] == 54 and age['age_context']['life_event_id'] == event['id']
        assert age['birth_year_derivation']['year'] == 648


# 韓濤 pp. 89–90. Positions refer to the transcription, independent of CBR numbering.
# A repeated name after 字 belongs to the same subject. Each kin term has its own endpoints.
_LU = {
    'luwan': ('ee4f24acbd00991047a01f210d9c3c43a88979812ddb7bfb734bb6f8c9803979',
        (3, 19, 30, 40, 54), ((2, 1, '高祖恺'), (3, 2, '曾祖玄成'), (4, 3, '祖元懿'), (0, 4, '公之长女')),
        {0: '婉', 2: '玄成', 3: '元懿', 4: '謙'}, '姝妹', '范阳'),
    'lufu': ('fd662ada61a22915fa9942838403f0f85c6504385772702d1fc7e51abfd5bd10',
        (2, 5, 26, 45, 53, 66, 75, 87), ((4, 3, '生卫州刺史少儒'), (5, 4, '生朝散大夫、晋州司士初庆'),
        (6, 5, '生宋州砀山丞混'), (0, 6, '生公'), (7, 0, '有子一人曰穆'), (0, 2, '五代祖兵礼吏尚书、容城侯恺')),
        {0: '甫', 4: '少儒', 5: '初慶', 7: '穆'}, '甫', None),
    'simalu': ('046edbcc33c5a7952e690a186a30af7833e6f2a8a73e475b1d55553c06968ada',
        (0, 13, 34, 54), ((3, 2, '祖少儒'), (0, 3, '父贞庆')), {3: '貞慶'}, None, '范阳'),
    'luyoudu': ('44b55f17e2c9b776de064f05bf5f26b46a48b0a46cc34c537bac48d806955bdf',
        (2, 6, 49, 60), ((3, 2, '义丘之孙'), (0, 3, '习训之仲子')),
        {0: '友度', 2: '義丘', 3: '習訓'}, '友度', '范阳'),
}


def validate_fanyang_lu(c, records, binding):
    slug, = [key for key in _LU if c['id'] == f'c-epitaph-{key}-excerpts']
    digest, positions, links, names, zi, place = _LU[slug]
    p, = c['paragraphs']
    assert c['source_id'] == f's-epitaph-{slug}-excerpts-study'
    assert p['id'] == c['id'] + ':p001' and p['text_layer'] == 'epitaph_as_modernly_transcribed'
    assert sha256(p['text'].encode()).hexdigest() == digest
    assert binding == dict(kind='fanyang_lu_household', source_id=c['source_id'],
                           paragraph_id=p['id'], paragraph_sha256=digest)
    witness = c['source']['transcription_witness']
    assert witness['original_stone_or_rubbing_image_verified'] is False
    assert witness['pdf_sha256'] == 'b433218892f137747a48567a29beab33d8fbbccc7db6b075f9bd8dbfcd5820da'
    marks = p['mentions']
    assert tuple(m['start'] for m in marks) == positions
    ids = [m['person_id'] for m in marks]
    repeated = slug in ('lufu', 'luyoudu')
    assert (ids[0] == ids[1]) == repeated and len(set(ids)) == len(ids) - repeated
    sets = {r['record_type']: r for r in records}
    assert len(sets) == len(records) == 2 + bool(place)
    assertions = sets['person_assertion_set']['assertions']
    assert len(assertions) == len(links)
    for child, parent, term in links:
        a, = [r for r in assertions if r['qualifiers']['source_term'] == term]
        e, = a['evidence']
        assert (a['subject_person_id'], a['object_person_id']) == (ids[child], ids[parent])
        assert e['subject_person_mention_id'] == marks[child]['id']
        assert e['object_person_mention_id'] == marks[parent]['id']
        assert e['quote'] == p['text'] and e['relationship_anchor']['surface'] == term
        if term.startswith('五代祖'):
            assert a['predicate'] == 'ancestor' and a['qualifiers']['generation_distance'] == 5
        else:
            assert a['predicate'] == 'father'
        order = a['qualifiers'].get('birth_order', {})
        assert order.get('ordinal') == {'公之长女': 1, '习训之仲子': 2}.get(term)
    rows = sets['person_name_component_set']['records']
    assert len(rows) == len(names)
    for index, expected in names.items():
        row, = [r for r in rows if r['person_id'] == ids[index]]
        assert row['ming'] == expected and marks[index]['id'] in row['person_mention_ids']
        assert row.get('aliases', []) == ([dict(type='zi', value=zi)] if index == 0 else [])
    if place:
        address, = sets['person_address_assertion_set']['assertions']
        assert address['person_id'] == ids[0] and address['source_term'] == place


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
