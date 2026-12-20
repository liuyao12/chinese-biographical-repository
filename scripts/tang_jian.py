"""Bind the four generations and the distinct death and burial dates of 唐儉."""
import hashlib

CHAPTER = 'c-epitaph-tangjian-excerpts'
SOURCE = 's-epitaph-tangjian-excerpts-tang656'
DIGEST = 'c96b7c63a8fb2e6962526428c36c29b9a02b7bfdaef1ab5e7a8743a911dfb887'


def validate_household(chapter, records, binding):
    assert chapter['id'] == CHAPTER and chapter['source_id'] == SOURCE
    p, = chapter['paragraphs']
    text = p['text']
    assert p['id'] == CHAPTER + ':p001'
    assert hashlib.sha256(text.encode()).hexdigest() == DIGEST
    assert binding == dict(kind='tangjian_household', source_id=SOURCE,
                           paragraph_id=p['id'], paragraph_sha256=DIGEST)
    marks = p['mentions']
    assert [(m['surface'], m['start']) for m in marks] == [
        ('俭', 2), ('岳', 112), ('灵芝', 123), ('邕', 150), ('鉴', 178)]
    assert p['text_layer'] == 'epitaph_as_modernly_transcribed'
    for m in marks:
        assert m['kind'] == 'person' and m['surface'] == text[m['start']:m['end']]
    subject, yue, lingzhi, yong, father = [m['person_id'] for m in marks]
    mid = {m['person_id']: m['id'] for m in marks}
    assert len(mid) == len(set(mid.values())) == 5
    by_kind = {r['record_type']: r for r in records}
    assert len(records) == len(by_kind) == 4

    def proof(row):
        e, = row['evidence']
        assert e['chapter_id'] == CHAPTER and e['source_id'] == SOURCE
        assert e['paragraph_id'] == p['id'] and e['quote'] == text
        return e

    family = by_kind['person_assertion_set']['assertions']
    expected = {subject: (father, '父鉴'), father: (yong, '祖邕'),
                yong: (lingzhi, '曾祖灵芝'), lingzhi: (yue, '高祖岳')}
    assert len(family) == len(expected) and {r['subject_person_id'] for r in family} == set(expected)
    for row in family:
        child = row['subject_person_id']
        parent, term = expected[child]
        assert row['predicate'] == 'father' and row['object_person_id'] == parent
        assert row['qualifiers']['source_term'] == term
        e = proof(row)
        assert e['subject_person_mention_id'] == mid[child]
        assert e['object_person_mention_id'] == mid[parent]
        offset = text.index(term)
        assert e['relationship_anchor'] == dict(paragraph_id=p['id'], start=offset,
                                                end=offset + len(term), surface=term)

    addr, = by_kind['person_address_assertion_set']['assertions']
    assert addr['place']['source_name'] == '太原晋阳'
    death, = by_kind['person_life_event_assertion_set']['events']
    age, = chapter['annotation']['age_assertions']
    for row in (addr, death, age):
        assert row['person_id'] == subject and proof(row)['person_mention_id'] == mid[subject]
    # The subsequent 十一月二十四日 dates the burial at 昭陵.
    assert death['event_type'] == 'death' and death['source_term'] == '薨'
    assert death['date_expression'] == '显庆元年十月三日'
    assert death['source_anchor'] == dict(paragraph_id=p['id'], start=829, end=830, surface='薨')
    date = death['normalized_date']
    assert date['year'] == date['era_year'] == 656
    assert date['source_expression'] == '显庆元年' and date['original_quote'] == text
    assert proof(date)['person_mention_id'] == mid[subject]
    regnal = date['regnal_year_mapping']
    assert regnal['kind'] == 'ce_regnal_era_span'
    assert (regnal['era_name'], regnal['source_era_name']) == ('顯慶', '显庆')
    assert (regnal['source_number'], regnal['regnal_year']) == ('元', 1)
    assert (regnal['start_ce_year'], regnal['end_ce_year']) == (656, 661)
    assert age['value'] == 78 and age['source_term'] == '春秋七十八'
    assert age['source_number'] == '七十八' and age['birth_year'] is None
    assert age['age_context']['life_event_id'] == death['id']
    birth = age['birth_year_derivation']
    assert birth['kind'] == 'inclusive_chinese_year_count' and birth['year'] == 579
    assert birth['death_event_id'] == death['id']

    names = by_kind['person_name_component_set']['records']
    main, = [n for n in names if n['person_id'] == subject]
    assert (main['surname'], main['ming']) == ('唐', '儉')
    assert main['aliases'] == [{'value': '茂约', 'type': 'zi'}]
    for n in names:
        assert n['quote'] == text and n['paragraph_id'] == p['id']
        assert n['person_mention_ids'] == [mid[n['person_id']]]
