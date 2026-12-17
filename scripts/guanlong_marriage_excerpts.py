"""Check family claims against the actual subject and relative in each excerpt."""

from collections import Counter


CLAUSES = {
    'runan': [
        ('father', '汝南郡公主', '皇帝', '皇帝之第三女', 3, 'daughters_of_parent'),
    ],
    'changle': [
        ('father', '麗質', '皇帝', '皇帝之第五女', 5, 'daughters_of_parent'),
        ('spouse', '長樂郡公主', '長孫衝', '降殯於宗正少卿、河南長孫衝', None, None),
        ('father', '長孫衝', '無忌', '無忌之長子', 1, 'sons_of_parent'),
    ],
    'duanjianbi': [
        ('father', '公主', '高祖武皇帝', '高祖武皇帝之第四女', 4, 'daughters_of_parent'),
        ('spouse', '纶', '高密大长公主', '尚高密大长公主', None, None),
        ('mother', '夫人', '公主', '锺爱夫人，有兼诸子', None, None),
        ('father', '兰璧', '纶', '父纶', None, None),
        ('grandfather', '兰璧', '文振', '祖文振', None, None),
    ],
    'wenan': [
        ('father', '文安縣主', '巢刺王', '父巢刺王', None, None),
        ('spouse', '文安縣主', '段儼', '降姻于工部尚書駙馬都尉紀公之世子段儼', None, None),
        ('father', '段儼', '紀公', '紀公之世子段儼', None, None),
    ],
}


def validate(chapter, records, binding):
    assert chapter['source']['transcription_witness']['kind'] == 'published_web_inscription_excerpts'
    assert set(binding) == {'kind', 'layout'}
    assert chapter['id'] == 'c-epitaph-' + binding['layout'] + '-excerpts'
    paragraphs = {p['id']: p for p in chapter['paragraphs']}
    by_type = {record['record_type']: record for record in records}
    observed = []
    for claim in by_type['person_assertion_set']['assertions']:
        e, = claim['evidence']
        p = paragraphs[e['paragraph_id']]
        mentions = {m['id']: m for m in p['mentions']}
        subject = mentions[e['subject_person_mention_id']]
        other = mentions[e['object_person_mention_id']]
        assert subject['person_id'] == claim['subject_person_id']
        assert other['person_id'] == claim['object_person_id'] != subject['person_id']
        assert e['quote'] == p['text']
        term = claim['qualifiers']['source_term']
        marker = e['relationship_anchor']
        assert marker['surface'] == term == p['text'][marker['start']:marker['end']]
        order = claim['qualifiers'].get('birth_order', {})
        observed.append((claim['predicate'], subject['surface'], other['surface'], term,
                         order.get('ordinal'), order.get('scope')))
    assert Counter(observed) == Counter(CLAUSES[binding['layout']])
    if binding['layout'] == 'runan':
        # The draft ends at the date and a lacuna. It supplies no death verb.
        assert 'person_life_event_assertion_set' not in by_type
        assert not chapter['annotation'].get('age_assertions')
        (origin,) = by_type['person_address_assertion_set']['assertions']
        assert origin['person_id'] == subject['person_id']
        assert origin['relation'] == 'biographical_origin'
        assert origin['place']['source_name'] == '隴西狄道' and '隴西狄道人' in p['text']
        return
    death, = by_type['person_life_event_assertion_set']['events']
    assert death['event_type'] == 'death'
    age, = chapter['annotation']['age_assertions']
    assert age['person_id'] == death['person_id']
    assert age['age_context']['life_event_id'] == death['id']
