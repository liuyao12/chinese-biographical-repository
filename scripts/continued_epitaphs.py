"""Check the two Northern Dynasties and Sui epitaph excerpts against fixed transcriptions."""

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
