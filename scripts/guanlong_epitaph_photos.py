"""Bind the first Guanlong image transcriptions to their local clause roles."""
from hashlib import sha256


def validate(chapter, records, binding):
    paragraph, = chapter['paragraphs']
    text = paragraph['text']
    source = chapter['source']
    plate, = source['image_witnesses']
    assert source['transcription_witness']['kind'] == 'inscription_image_full_text'
    assert binding['image_sha256'] == plate['sha256']
    assert binding['paragraph_sha256'] == sha256(text.encode()).hexdigest()
    mentions = {row['id']: row for row in paragraph['mentions']}
    head = mentions[binding['head_mention_id']]
    assert head['kind'] == 'person' and text[head['start'] - 1] == '諱'
    person = head['person_id']

    def validate_evidence(e):
        assert e['quote'] == text and e['paragraph_id'] == paragraph['id']
        assert e['chapter_id'] == chapter['id']
        assert all(e[key] == chapter[key] for key in ('source_id', 'work_id', 'book_id'))

    by_kind = {row['record_type']: row for row in records}
    death, = by_kind['person_life_event_assertion_set']['events']
    burial, = by_kind['person_event_assertion_set']['events']
    for row, kind, term in ((death, 'death', '薨'), (burial, 'burial', '葬')):
        assert row['person_id'] == person and row['event_type'] == kind
        assert term in row['source_term'] and row['date_expression'] in text
        e, = row['evidence']
        validate_evidence(e)
        assert e['person_mention_id'] == head['id']
    assert death['source_anchor']['start'] < burial['source_anchor']['start']

    relations = by_kind.get('person_assertion_set', {}).get('assertions', [])
    names = by_kind.get('person_name_component_set', {}).get('records', [])
    if source['transcription_witness']['image_kind'] == 'published_rubbing':
        assert not relations and not names
        assert '王諱' + head['surface'] in text
        return

    assert '公姓獨孤，諱' + head['surface'] in text
    wife, *children = relations
    assert len(children) == 3
    expected_names = [(person, head['surface'], '期彌頭')]
    for relation, term, alias in zip([wife, *children],
                                    ['妻', '長息', '第二息', '第三息'],
                                    [None, '弩引', '拔臣', '毗賀周'], strict=True):
        e, = relation['evidence']
        validate_evidence(e)
        husband = term == '妻'
        local = mentions[e['object_person_mention_id'] if husband else e['subject_person_mention_id']]
        assert local['kind'] == 'person' and local['person_id'] != person
        assert relation['predicate'] == ('spouse' if husband else 'father')
        assert e['subject_person_mention_id' if husband else 'object_person_mention_id'] == head['id']
        assert text[local['start'] - len(term):local['start']] == term
        assert relation['qualifiers']['source_term'] == term + local['surface']
        assert 'birth_order' not in relation['qualifiers']
        if alias:
            assert text[local['end']:].startswith('，字' + alias)
            expected_names.append((local['person_id'], local['surface'], alias))
    assert len({pid for pid, _, _ in expected_names}) == len(expected_names)
    assert len(names) == len(expected_names)
    for row, (pid, name, alias) in zip(names, expected_names, strict=True):
        assert row['person_id'] == pid and row['surname'] == '獨孤' and row['ming'] == name
        assert row['aliases'] == [{'type': 'zi', 'value': alias}]
        assert row['paragraph_id'] == paragraph['id'] and row['quote'] == text
