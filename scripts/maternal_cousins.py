"""母系姨表稱謂保存原路徑；不替未名母親或外祖指定身份。"""

import re


def reported_maternal_brothers_valid(assertion, paragraphs):
    qualifiers = assertion['qualifiers']
    relation = qualifiers.get('kinship_structure', {})
    binding = qualifiers['source_clause_binding']
    if (assertion.get('predicate') != 'maternal_cousin'
            or qualifiers.get('source_term') != '從母兄弟'
            or relation.get('lineage') != 'maternal'
            or relation.get('maternal_path') != 'mother_sister_son'
            or relation.get('generation_difference') != 0
            or relation.get('collateral') is not True
            or relation.get('subject_relative_age') != 'unknown'
            or relation.get('distance') is not None
            or relation.get('common_ancestor_person_id') is not None
            or 'relative_birth_order' in qualifiers
            or len(assertion.get('evidence', ())) != 1):
        return False
    evidence, = assertion['evidence']
    hit = paragraphs.get(evidence.get('paragraph_id'))
    if not hit:
        return False
    paragraph = hit[1]
    text = paragraph['text']
    mentions = {mention['id']: mention for mention in paragraph['mentions']}
    subject = mentions.get(evidence.get('subject_person_mention_id'), {})
    father = mentions.get(evidence.get('object_person_mention_id'), {})
    start, end = (binding.get(key) for key in ('start', 'end'))
    if (evidence.get('quote') != text
            or type(start) is not int or type(end) is not int
            or subject.get('kind') != 'person' or father.get('kind') != 'person'
            or subject.get('person_id') != assertion.get('subject_person_id')
            or father.get('person_id') != assertion.get('object_person_id')
            or not 0 <= father['start'] < father['end'] <= start <= subject['start']
            or not subject['start'] < subject['end'] < end <= len(text)):
        return False
    wife = re.match(r'妻([\u3400-\u9fff]{1,2})氏，', text[father['end']:start])
    if not wife or not re.fullmatch(wife[1] + r'(?:氏)?謂其子[\u3400-\u9fff]{1,4}曰：「',
                                    text[start:subject['start']]):
        return False
    return text[subject['end']:end] == '先姑之姊子，與汝父親則從母兄弟'


def maternal_cousin_valid(a, paragraphs):
    kind = a.get('qualifiers', {}).get('source_clause_binding', {}).get('kind')
    if kind == 'wife_reports_maternal_cousins':
        return reported_maternal_brothers_valid(a, paragraphs)
    if kind == 'biography_subject_maternal_aunt_older_cousin':
        try:
            from scripts.song047_collateral_care import valid
        except ImportError:
            from song047_collateral_care import valid
        return valid(a, paragraphs)
    q = a.get('qualifiers', {}); k = q.get('kinship_structure', {})
    term = q.get('source_term')
    if (a.get('predicate') != 'maternal_cousin' or term not in ('姨弟', '從母兄')
            or k.get('lineage') != 'maternal' or k.get('generation_difference') != 0
            or k.get('collateral') is not True or k.get('maternal_path') != 'mother_sister_son'
            or k.get('distance') is not None or k.get('common_ancestor_person_id') is not None
            or k.get('subject_relative_age') != 'younger' or not a.get('evidence')):
        return False
    order = q.get('relative_birth_order', {})
    if (order.get('older_person_id') != a.get('object_person_id')
            or order.get('younger_person_id') != a.get('subject_person_id')
            or order.get('scope') != 'maternal_cousins' or order.get('operator') != 'lt'
            or order.get('older_ordinal') is not None or order.get('younger_ordinal') is not None):
        return False
    for e in a['evidence']:
        hit = paragraphs.get(e.get('paragraph_id'))
        if not hit or not e.get('quote') or e['quote'] not in hit[1]['text']:
            return False
        p = hit[1]; ms = {m['id']: m for m in p['mentions']}
        sub, obj = ms.get(e.get('subject_person_mention_id')), ms.get(e.get('object_person_mention_id'))
        if (not sub or not obj or sub.get('kind') != 'person' or obj.get('kind') != 'person'
                or sub.get('person_id') != a.get('subject_person_id') or obj.get('person_id') != a.get('object_person_id')
                or sub['start'] >= obj['start']):
            return False
        if term == '姨弟':
            if not p['text'][obj['end']:].startswith(term):
                return False
            clause_end = obj['end'] + len(term)
        else:
            if not p['text'][sub['end']:obj['start']].endswith('與' + term):
                return False
            clause_end = obj['end']
        if not any(i <= sub['start'] and clause_end <= i + len(e['quote'])
                   for i in range(len(p['text'])) if p['text'].startswith(e['quote'], i)):
            return False
    return True
