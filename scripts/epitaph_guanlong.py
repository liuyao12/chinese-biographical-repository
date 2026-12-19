"""Validate the source-bound role sequences of two recorded epitaph layouts."""
import hashlib
import re


def validate(chapter, records, binding):
    assert set(binding) == {'kind', 'source_id', 'paragraphs'}
    assert binding['source_id'] == chapter['source_id']
    assert chapter['source']['image_verified'] is False
    assert isinstance(chapter['source']['revision_id'], int)
    paragraphs = {p['id']: p for p in chapter['paragraphs']}
    proofs = {}

    def proof(section, roles):
        assert set(section) == {'paragraph_id', 'sha256', 'roles'}
        paragraph = paragraphs[section['paragraph_id']]
        assert paragraph['text_layer'] == 'epitaph_as_modernly_transcribed'
        text = paragraph['text']
        assert hashlib.sha256(text.encode()).hexdigest() == section['sha256']
        mentions = {m['id']: m for m in paragraph['mentions']}
        assert set(section['roles']) == set(roles)
        positions = {key: mentions[mention] for key, mention in section['roles'].items()}
        for mark in positions.values():
            assert mark['kind'] == 'person' and mark['person_id']
            assert mark['surface'] == text[mark['start']:mark['end']]
        proofs[paragraph['id']] = (paragraph, positions)
        return paragraph, positions

    def words(mark, expected_start, expected_text):
        assert (mark['start'], mark['end'], mark['surface']) == (
            expected_start, expected_start + len(expected_text), expected_text
        )

    def relationships(paragraph, positions, clauses):
        assertions = [a for record in records if record['record_type'] == 'person_assertion_set'
                      for a in record['assertions']]
        assert len(assertions) == len(clauses)
        subject = positions['subject']
        for claim in assertions:
            role, start, surface = clauses.pop(claim['predicate'])
            relative = positions[role]
            assert subject['person_id'] != relative['person_id']
            assert claim['subject_person_id'] == subject['person_id']
            assert claim['object_person_id'] == relative['person_id']
            assert claim['qualifiers']['source_term'] == surface
            assert claim['status'] == 'source_attested' and claim['human_reviewed'] is False
            evidence, = claim['evidence']
            assert evidence['paragraph_id'] == paragraph['id'] and evidence['quote'] == paragraph['text']
            assert evidence['subject_person_mention_id'] == subject['id']
            assert evidence['object_person_mention_id'] == relative['id']
            assert evidence['relationship_anchor'] == {
                'paragraph_id': paragraph['id'], 'start': start, 'end': start + len(surface), 'surface': surface
            }

    def name_assertion(paragraph, position, surname, given, title):
        names = [n for record in records if record['record_type'] == 'person_name_component_set'
                 for n in record['records']]
        name, = names
        assert name['surname'] == surname and name['ming'] == given and name['title'] == title
        assert name['person_id'] == position['person_id'] and name['human_reviewed'] is False
        assert name['paragraph_id'] == paragraph['id'] and name['quote'] == paragraph['text']
        assert name['person_mention_ids'] == [position['id']]

    kinds = {'person_name_component_set', 'person_assertion_set'}
    if binding['kind'] == 'epitaph_named_three_ancestor_clauses':
        kinds.add('person_address_assertion_set')
    assert all(record['record_type'] in kinds for record in records)
    if binding['kind'] == 'epitaph_named_three_ancestor_clauses':
        lineage, designation = binding['paragraphs']
        paragraph, positions = proof(lineage, ('subject', 'father', 'grandfather', 'great_grandfather'))
        text = paragraph['text']
        origin = re.match(r'(?P<head>婕妤姓(?P<surname>[^，。]{1,3}))，(?P<place>[^，。]+)人也，', text)
        assert origin
        words(positions['subject'], 0, origin['head'])
        address, = [a for record in records if record['record_type'] == 'person_address_assertion_set'
                    for a in record['assertions']]
        assert address['person_id'] == positions['subject']['person_id']
        assert address['relation'] == 'biographical_origin' and address['status'] == 'source_attested'
        assert address['place']['source_name'] == address['source_term'] == origin['place']
        evidence, = address['evidence']
        assert evidence['paragraph_id'] == paragraph['id'] and evidence['quote'] == text
        assert evidence['person_mention_id'] == positions['subject']['id']
        assert len({mark['person_id'] for mark in positions.values()}) == 4
        expected = {}
        end = origin.end()
        for role, label in [('great_grandfather', '曾祖'), ('grandfather', '祖'), ('father', '父')]:
            matches = list(re.finditer(r'(?<=。)' + label + r'(?P<name>[^，。]{1,3})，', text[end:]))
            match, = matches
            words(positions[role], end + match.start('name'), match['name'])
            expected[role] = (role, end + match.start(), label + match['name'])
            end += match.end()
        relationships(paragraph, positions, expected)
        paragraph, ranks = proof(designation, ('subject',))
        words(ranks['subject'], 0, '婕妤')
        assert paragraph['text'].startswith('婕妤，') and ranks['subject']['person_id'] == positions['subject']['person_id']
        name_assertion(paragraph, ranks['subject'], origin['surname'], None, '婕妤')
    else:
        source, = binding['paragraphs']
        paragraph, positions = proof(source, ('subject', 'father', 'grandfather', 'great_grandfather'))
        text = paragraph['text']
        hit = re.fullmatch(
            r'公主諱(?P<subject>[^，。]{1,3})，字[^，。]+，[^，。]+之玄孫，'
            r'(?P<great_grandfather>[^，。]+)之曾孫，(?P<grandfather>[^，。]+)之孫，'
            r'(?P<father>皇上)之第[一二三四五六七八九十]+女也。', text
        )
        assert hit and len({mark['person_id'] for mark in positions.values()}) == 4
        for role, mark in positions.items():
            words(mark, hit.start(role), hit[role])
        clauses = {
            'father': ('father', hit.start('father'), text[hit.start('father'):-1]),
            'grandfather': ('grandfather', hit.start('grandfather'), hit['grandfather'] + '之孫'),
            'great_grandfather': ('great_grandfather', hit.start('great_grandfather'), hit['great_grandfather'] + '之曾孫'),
        }
        relationships(paragraph, positions, clauses)
        name_assertion(paragraph, positions['subject'], '李', hit['subject'], None)
