"""Bind the family clauses and abbreviated year in 竇誕's transcribed epitaph."""
import hashlib

CHAPTER = 'c-epitaph-doudan-excerpts'
SOURCE = 's-epitaph-doudan-excerpts-qwt061'
DIGEST = '4ee55f9af3738f51c7c343af498f7701ea0f6ca2a7d0a6f9d608a6c6356da0fe'


def _passage(chapter):
    p, = chapter['paragraphs']
    assert chapter['id'] == CHAPTER and chapter['source_id'] == SOURCE
    assert p['id'] == CHAPTER + ':p001'
    assert hashlib.sha256(p['text'].encode()).hexdigest() == DIGEST
    return p


def death_year_valid(date, chapters):
    try:
        p = _passage(chapters[CHAPTER])
        e, = date['evidence']
        ref, = date['references']
        m = date['regnal_year_mapping']
        # The second month qualifies the illness. The eighth dates the joint burial.
        return (e['chapter_id'] == CHAPTER and e['source_id'] == SOURCE
                and e['paragraph_id'] == p['id'] and e['person_mention_id'] == p['mentions'][0]['id']
                and date['original_quote'] == e['quote'] == p['text']
                and '廿二年二月寝疾，薨於辅兴里第，春秋六十八' in p['text']
                and date['source_expression'] == '廿二年'
                and m['source_number'] == '廿二' and m['regnal_year'] == 22
                and m['source_era_name'] == '贞观' and m['era_name'] == '貞觀'
                and (m['start_ce_year'], m['end_ce_year']) == (627, 649)
                and date['year'] == date['era_year'] == 648 and m['reference_index'] == 0
                and ref['scope'] == 'modern_era_year_equivalence_only'
                and ref['url'] == 'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'
                and ref['quote'] == '貞觀'
                and ref['columns'] == dict(dynasty='唐', era_name='貞觀', first_year='627', last_year='649'))
    except (KeyError, ValueError, TypeError, IndexError, AssertionError):
        return False


def validate_household(chapter, records, binding):
    p = _passage(chapter)
    assert binding == dict(kind='doudan_household', source_id=SOURCE,
                           paragraph_id=p['id'], paragraph_sha256=DIGEST)
    marks = p['mentions']
    assert [(m['surface'], m['start']) for m in marks] == [
        ('公讳诞', 0), ('善', 88), ('荣定', 116), ('抗', 173), ('襄阳公主', 1492)]
    dan, shan, rong, kang, princess = [m['person_id'] for m in marks]
    assert len({dan, shan, rong, kang, princess}) == 5
    by_kind = {r['record_type']: r for r in records}
    assert len(records) == len(by_kind) == 4
    family = by_kind['person_assertion_set']['assertions']
    assert len(family) == 3
    assert {(r['predicate'], r['subject_person_id'], r['object_person_id'],
             r['qualifiers']['source_term']) for r in family} == {
        ('father', dan, kang, '父抗'), ('father', kang, rong, '祖荣定'),
        ('father', rong, shan, '曾祖善')}
    addr, = by_kind['person_address_assertion_set']['assertions']
    assert addr['person_id'] == dan and addr['place']['source_name'] == '扶风平陵'
    death, = by_kind['person_life_event_assertion_set']['events']
    assert death['person_id'] == dan and death['event_type'] == 'death'
    assert death['date_expression'] == '廿二年' and death['source_term'] == '薨'
    assert death_year_valid(death['normalized_date'], {CHAPTER: chapter})
    age, = chapter['annotation']['age_assertions']
    assert age['person_id'] == dan and age['value'] == 68 and age['source_term'] == '春秋六十八'
    assert age['age_context']['life_event_id'] == death['id']
    assert age['birth_year_derivation']['year'] == 581
    for row in family + [addr, death, age]:
        e, = row['evidence']
        assert e['quote'] == p['text'] and e['paragraph_id'] == p['id']
        assert e['source_id'] == SOURCE
    name, = by_kind['person_name_component_set']['records']
    assert (name['person_id'], name['surname'], name['ming']) == (dan, '竇', '誕')
    assert name['aliases'] == [{'value': '光大', 'type': 'zi'}]
    assert name['quote'] == p['text'] and name['person_mention_ids'] == [marks[0]['id']]
