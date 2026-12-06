"""Verify the two explicit lineage-heir clauses in the Qing princely biographies."""

import re


def named_qing_heir_valid(assertion, paragraphs, assertions):
    qualifiers = assertion.get('qualifiers', {})
    term = qualifiers.get('source_term')
    if (assertion.get('predicate') != 'adoptive_father'
            or assertion.get('status') != 'source_attested'
            or qualifiers.get('modern_legal_status') != 'not_inferred'
            or not isinstance(term, str)):
        return False
    try:
        evidence, = assertion['evidence']
        chapter, paragraph = paragraphs[evidence['paragraph_id']]
        anchor = evidence['relationship_anchor']
        text = paragraph['text']
        mentions = {mention['id']: mention for mention in paragraph['mentions'] if mention['kind'] == 'person'}
        subject = mentions[evidence['subject_person_mention_id']]
        relative = mentions[evidence['object_person_mention_id']]
        start, end = anchor['start'], anchor['end']
        bound = chapter == evidence['chapter_id'] and text == evidence['quote'] and text[start:end] == term == anchor['surface']
        for role, person_id in ((subject, assertion['subject_person_id']), (relative, assertion['object_person_id'])):
            bound = bound and role['person_id'] == person_id and start <= role['start'] < role['end'] <= end
        if not bound or subject['person_id'] == relative['person_id']:
            return False
        if evidence['book_id'] == 'b-qingshigao-215':
            # The source specifies a lineage heir without naming the birth father.
            return (subject['start'] == start and relative['end'] == end - 2
                    and term == f"{subject['surface']}，奉恩將軍{relative['surface']}嗣子")
        if evidence['book_id'] != 'b-qingshigao-221':
            return False
        clause = re.fullmatch(r'以(?P<father>[^，。]+)子(?P<child>[^，。]+)為(?P<heir>[^，。]+)後', term)
        if not clause or subject['start'] != start + clause.start('child') or relative['start'] != start + clause.start('heir'):
            return False
        # Preserve the biological father in a separate assertion for the same clause.
        for relation in assertions:
            if (relation.get('predicate') != 'father' or relation.get('status') != 'source_attested'
                    or relation.get('subject_person_id') != subject['person_id']
                    or relation.get('object_person_id') in (subject['person_id'], relative['person_id'])):
                continue
            for proof in relation.get('evidence', []):
                parent = mentions.get(proof.get('object_person_mention_id'), {})
                if (proof.get('paragraph_id') == paragraph['id'] and proof.get('quote') == text
                        and proof.get('subject_person_mention_id') == subject['id']
                        and parent.get('person_id') == relation['object_person_id']
                        and parent.get('start') == start + clause.start('father')
                        and parent.get('surface') == clause['father']):
                    return True
        return False
    except (KeyError, TypeError, ValueError):
        return False
