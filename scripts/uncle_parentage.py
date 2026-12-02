"""由具名父、叔父及叔父之父作可撤回組裝，不另造原文父子。"""


def _continued_child_list_parentage_valid(connection, nf, nu, uf, chapters):
    """Accept a complete received child list followed by that child's own biography.

    The assertions remain source evidence; only the parent's inferred placement
    uses this bridge. A section heading can cover a source-line gap but cannot
    supply any kinship. The original same-paragraph branch below is unchanged.
    """
    import re
    try:
        from .biographical_kinship import received_paragraphs_contiguous
    except ImportError:
        from biographical_kinship import received_paragraphs_contiguous
    context = nf.get('context', {})
    ids = context.get('paragraph_ids')
    evidence = nf.get('evidence', [])
    if (context.get('kind') != 'adjacent_paragraphs'
            or context.get('status') != 'contextual_provisional'
            or context.get('human_reviewed') is not False or not context.get('rationale')
            or nf.get('qualifiers', {}).get('context_kind') != 'biographical_child_continuation'
            or not isinstance(ids, list) or len(ids) != 2 or len(set(ids)) != 2
            or len(evidence) != 2 or ids != [e.get('paragraph_id') for e in evidence]
            or nf.get('qualifiers', {}).get('parent_paragraph_id') != ids[0]
            or len(nu.get('evidence', [])) != 1):
        return False
    first, last = evidence
    ue = nu['evidence'][0]
    cid = first.get('chapter_id')
    chapter = chapters.get(cid, {})
    if (not chapter or last.get('chapter_id') != cid or ue.get('chapter_id') != cid
            or first.get('source_id') != chapter.get('source_id')
            or last.get('source_id') != chapter.get('source_id')
            or ue.get('source_id') != chapter.get('source_id')):
        return False
    paras = chapter.get('paragraphs', [])
    order = [p.get('id') for p in paras]
    byid = {p.get('id'): p for p in paras}
    upid = ue.get('paragraph_id')
    if (any(pid not in byid for pid in ids + [upid])
            or order[order.index(ids[0]):order.index(upid) + 1] != ids + [upid]):
        return False
    selected = [byid[pid] for pid in ids + [upid]]
    for p, e in zip(selected, evidence + [ue]):
        pos = p.get('source_position', {})
        if (p.get('text_layer') != 'received_chapter' or e.get('quote') != p.get('text')
                or pos.get('editorial_excerpt_boundary') is not True
                or type(pos.get('first_line')) is not int
                or type(pos.get('last_line')) is not int
                or pos['first_line'] > pos['last_line']
                or pos.get('revision_id') != chapter.get('source', {}).get('revision_id')):
            return False
    if not all(received_paragraphs_contiguous(chapter, a, b)
               for a, b in zip(selected, selected[1:])):
        return False
    parent, listing, introduction = selected
    parent_anchor = next((m for m in parent.get('mentions', [])
                          if m.get('kind') == 'person' and m.get('start') == 0
                          and m.get('person_id') == nf.get('object_person_id')), None)
    if (not parent_anchor or parent_anchor.get('surface') != parent['text'][:parent_anchor.get('end', 0)]
            or not re.match(re.escape(parent_anchor['surface']) + '[，,]?字', parent['text'])):
        return False
    match = re.match(r'(?P<number>[一二三四五六七八九十])子[：:](?P<names>[^。]+)。', listing['text'])
    numbers = {char: i + 1 for i, char in enumerate('一二三四五六七八九十')}
    if (not match or nf.get('qualifiers', {}).get('source_term') != match['number'] + '子'):
        return False
    names = match['names'].split('、')
    if len(names) != numbers[match['number']] or any(not name for name in names):
        return False
    cursor = match.start('names')
    children = []
    for name in names:
        marker = next((m for m in listing.get('mentions', [])
                       if m.get('kind') == 'person' and m.get('start') == cursor
                       and m.get('end') == cursor + len(name) and m.get('surface') == name), None)
        if not marker or listing['text'][marker['start']:marker['end']] != name:
            return False
        children.append(marker)
        cursor += len(name) + 1
    if len({m.get('person_id') for m in children}) != len(children):
        return False
    child = next((m for m in children if m.get('person_id') == nf.get('subject_person_id')), None)
    opening = next((m for m in introduction.get('mentions', [])
                    if m.get('kind') == 'person' and m.get('start') == 0
                    and m.get('person_id') == nf.get('subject_person_id')), None)
    if (not child or not opening or opening.get('surface') != child['surface']
            or introduction['text'][:opening.get('end', 0)] != child['surface']
            or not re.match(re.escape(child['surface']) + '[，,]?字', introduction['text'])):
        return False
    # All actual assertion evidence must be referenced. In particular, neither
    # half of the father/child list may be discarded to manufacture three refs.
    proof = {a['id']: a for a in [nf, nu, uf]}
    refs = connection.get('references')
    keys = ('chapter_id', 'paragraph_id', 'source_id', 'quote')
    expected = [(a['id'],) + tuple(e.get(k) for k in keys)
                for a in [nf, nu, uf] for e in a.get('evidence', [])]
    if (not isinstance(refs, list) or any(not isinstance(r, dict) for r in refs)
            or len(refs) != len(expected)):
        return False
    actual = [(r.get('assertion_id'),) + tuple(r.get(k) for k in keys) for r in refs]
    if len(set(actual)) != len(actual) or set(actual) != set(expected):
        return False
    for ref in refs:
        assertion = proof.get(ref.get('assertion_id'))
        source = chapters.get(ref.get('chapter_id'), {})
        p = next((p for p in source.get('paragraphs', []) if p.get('id') == ref.get('paragraph_id')), None)
        if (not assertion or not p or p.get('text_layer') != 'received_chapter'
                or ref.get('quote') != p.get('text') or not ref.get('scope')
                or ref.get('source_id') != source.get('source_id')
                or ref.get('url') not in [source.get('source', {}).get('url'), source.get('source', {}).get('permalink')]):
            return False
        if any(key in ref for key in ('quote_start', 'quote_end')) and (
                type(ref.get('quote_start')) is not int or type(ref.get('quote_end')) is not int
                or ref['quote_start'] != 0 or ref['quote_end'] != len(p['text'])):
            return False
        persons = {m.get('person_id') for m in p.get('mentions', []) if m.get('kind') == 'person'}
        if assertion is not nf and not {assertion['subject_person_id'], assertion['object_person_id']}.issubset(persons):
            return False
        if assertion is nu and not any(m.get('kind') == 'person' and m.get('person_id') == nu['object_person_id']
                                       and p['text'][max(0, m['start'] - 2):m['start']] == '叔父'
                                       for m in p.get('mentions', [])):
            return False
    return True


def parent_through_paternal_uncle_valid(member, rows, assertions, chapters):
    c = member.get('parent_connection')
    if (not isinstance(c, dict) or c.get('type') != 'parent_through_paternal_uncle'
            or c.get('status') != 'contextual_provisional' or c.get('human_reviewed') is not False
            or not c.get('rationale') or member.get('source_assertion_id') is not None):
        return False
    nephew = rows.get(c.get('nephew_person_id'))
    uncle = rows.get(c.get('uncle_person_id'))
    parent = rows.get(member.get('parent_person_id'))
    nf = assertions.get(c.get('nephew_father_assertion_id'))
    nu = assertions.get(c.get('nephew_uncle_assertion_id'))
    uf = assertions.get(c.get('uncle_father_assertion_id'))
    if not all([nephew, uncle, parent, nf, nu, uf]):
        return False
    own, child, brother, father = [set(row['source_person_ids']) for row in [member, nephew, uncle, parent]]
    sets = [own, child, brother, father]
    if any(a.intersection(b) for i, a in enumerate(sets) for b in sets[i + 1:]):
        return False
    if (any(a.get('status') != 'source_attested' for a in [nf, nu, uf])
            or nf.get('predicate') != 'father' or uf.get('predicate') != 'father'
            or nu.get('predicate') != 'paternal_uncle'
            or nf.get('subject_person_id') not in child or nf.get('object_person_id') not in own
            or nu.get('subject_person_id') != nf.get('subject_person_id') or nu.get('object_person_id') not in brother
            or uf.get('subject_person_id') not in brother or uf.get('object_person_id') not in father
            or any(a.get('qualifiers', {}).get('lineage') != 'paternal' for a in [nf, nu, uf])
            or nu.get('qualifiers', {}).get('source_term') != '叔父'
            or nephew.get('parent_person_id') != member.get('person_id')
            or nephew.get('source_assertion_id') != nf['id']
            or uncle.get('parent_person_id') != member.get('parent_person_id')
            or uncle.get('source_assertion_id') != uf['id']):
        return False
    if any(a.get('predicate') == 'father' and a.get('subject_person_id') in own
           and a.get('object_person_id') not in father for a in assertions.values()):
        return False
    same_passage = any(e.get('paragraph_id') == f.get('paragraph_id')
                       and e.get('chapter_id') == f.get('chapter_id')
                       and e.get('quote') == f.get('quote')
                       for e in nf['evidence'] for f in nu['evidence'])
    if not same_passage:
        cursor = member.get('parent_person_id')
        visited = {member.get('person_id')}
        while cursor is not None:
            if cursor in visited:
                return False
            visited.add(cursor)
            cursor = rows.get(cursor, {}).get('parent_person_id')
        return _continued_child_list_parentage_valid(c, nf, nu, uf, chapters)
    refs = c.get('references')
    proof = {a['id']: a for a in [nf, nu, uf]}
    if (not isinstance(refs, list) or len(refs) != 3 or any(not isinstance(x, dict) for x in refs)
            or {ref.get('assertion_id') for ref in refs} != set(proof)):
        return False
    for ref in refs:
        a = proof[ref['assertion_id']]
        chapter = chapters.get(ref.get('chapter_id'), {})
        p = next((p for p in chapter.get('paragraphs', []) if p['id'] == ref.get('paragraph_id')), None)
        if (not p or p.get('text_layer') != 'received_chapter' or ref.get('quote') != p.get('text')
                or not ref.get('scope') or ref.get('source_id') != chapter.get('source_id')
                or ref.get('url') not in [chapter.get('source', {}).get('url'), chapter.get('source', {}).get('permalink')]
                or not any(all(e.get(k) == ref.get(k) for k in ['chapter_id', 'paragraph_id', 'source_id', 'quote'])
                           for e in a.get('evidence', []))):
            return False
        person_ids = {m.get('person_id') for m in p.get('mentions', []) if m.get('kind') == 'person'}
        if not {a['subject_person_id'], a['object_person_id']}.issubset(person_ids):
            return False
        if a is nu and not any(m.get('person_id') == nu['object_person_id'] and m.get('kind') == 'person'
                               and p['text'][max(0, m['start'] - 2):m['start']] == '叔父'
                               for m in p['mentions']):
            return False
    # Father's identity and paternal uncle must be read from the same passage.
    return any(e.get('paragraph_id') == f.get('paragraph_id') and e.get('chapter_id') == f.get('chapter_id')
               and e.get('quote') == f.get('quote') for e in nf['evidence'] for f in nu['evidence'])


def paired_nephews_valid(assertion, paragraphs):
    """俱 relates two explicitly named subjects to the one maternal uncle in the clause."""
    qualifiers = assertion['qualifiers']
    if (qualifiers.get('source_clause_binding', {}).get('kind') != 'paired_named_nephews_of_named_uncle'
            or assertion['predicate'] != 'maternal_uncle' or qualifiers.get('generation_difference') != -1
            or qualifiers.get('lineage') != 'maternal' or qualifiers.get('mother_person_id') is not None):
        return False
    readings = {
        ('c-nanqishu-032-wangyanzhi', 'line085'): ('，', '俱宋領軍劉湛外甥'),
        ('c-nanshi-024-wang-family', 'line047'): ('', '俱宋領軍將軍劉湛外甥'),
        ('c-nanshi-024-yanzhi-ruantao-wyd', 'p003'): ('', '俱宋領軍將軍劉湛外甥'),
    }
    for evidence in assertion.get('evidence', []):
        hit = paragraphs.get(evidence.get('paragraph_id'))
        if not hit:
            return False
        chapter_id, p = hit
        suffix = p['id'].removeprefix(chapter_id + ':')
        reading = readings.get((chapter_id, suffix))
        if not reading:
            return False
        separator, term = reading
        clause = '延之與金紫光祿大夫阮韜' + separator + term
        if (not p['text'].startswith(clause) or evidence['quote'] != p['text']
                or qualifiers.get('source_term') != term or evidence.get('chapter_id') != chapter_id):
            return False
        names = {m['start']: m for m in p['mentions'] if m.get('kind') == 'person'}
        people = [names.get(clause.index(term)) for term in ('延之', '阮韜', '劉湛')]
        if not all(people) or [m['surface'] for m in people] != ['延之', '阮韜', '劉湛']:
            return False
        first, second, uncle = people
        if (qualifiers['source_clause_binding']['pair_ids'] != [first['person_id'], second['person_id']]
                or assertion['object_person_id'] != uncle['person_id'] or evidence['object_person_mention_id'] != uncle['id']
                or (assertion['subject_person_id'], evidence['subject_person_mention_id']) not in
                [(m['person_id'], m['id']) for m in (first, second)]):
            return False
    return bool(assertion.get('evidence'))


def explicit_maternal_uncle_valid(assertion, paragraphs):
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'paired_named_nephews_of_named_uncle':
        return paired_nephews_valid(assertion, paragraphs)
    if assertion.get('qualifiers',{}).get('source_clause_binding',{}).get('kind')=='jin067_emperor_yuliang_yuanjiu':
        e,=assertion['evidence']; p=paragraphs[e['paragraph_id']][1]; terms='護軍庾公，帝之元舅';q=assertion['qualifiers']
        return p['text'].count(terms)==1 and e['quote']==p['text'] and q['source_term']=='帝之元舅' and q['lineage']=='maternal' and q['generation_difference']==-1 and q['mother_person_id'] is None
    if assertion.get('qualifiers', {}).get('reading_basis', {}).get('kind') == 'jin067_contemporaneous_nephews':
        try: from scripts.jin067_relatives import valid
        except ImportError: from jin067_relatives import valid
        return valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('reading_basis', {}).get('kind') == 'named_nephew_visits_named_uncle':
        try: from scripts.jin067_heir import verify
        except ImportError: from jin067_heir import verify
        return verify(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_term') == '尚之甥' and assertion.get('id') == 'a-jin079-shang-chu-niece':
        try:
            from scripts.jin079_shang_xuan import kin_valid as checked
        except ImportError:
            from jin079_shang_xuan import kin_valid as checked
        return checked(assertion, paragraphs)
    q = assertion.get('qualifiers', {})
    if (assertion.get('predicate') != 'maternal_uncle' or q.get('lineage') != 'maternal'
            or q.get('generation_difference') != -1 or q.get('mother_person_id') is not None
            or not assertion.get('evidence')):
        return False
    for e in assertion['evidence']:
        hit = paragraphs.get(e.get('paragraph_id'))
        if not hit or not e.get('quote') or e['quote'] not in hit[1].get('text', ''):
            return False
        p = hit[1];mentions = {m['id']: m for m in p.get('mentions', [])}
        subject, obj = mentions.get(e.get('subject_person_mention_id')), mentions.get(e.get('object_person_mention_id'))
        if (not subject or not obj or subject.get('kind') != 'person' or obj.get('kind') != 'person'
                or subject.get('person_id') != assertion.get('subject_person_id')
                or obj.get('person_id') != assertion.get('object_person_id')
                or e.get('chapter_id') != hit[0] or obj['start'] < 0):
            return False
        coordinated_nephews = q.get('coordinated_nephew_mention_ids')
        if coordinated_nephews is not None:
            if (not isinstance(coordinated_nephews, list) or len(coordinated_nephews) != 2
                    or not all(isinstance(mid, str) and mid in mentions for mid in coordinated_nephews)
                    or subject['id'] not in coordinated_nephews
                    or e['quote'] != p['text']):
                return False
            first, second = (mentions[mid] for mid in coordinated_nephews)
            text = p['text']
            term_start, term_end = second['start'] - 1, obj['end'] + len('之甥')
            if (len({first['person_id'], second['person_id'], obj['person_id']}) != 3
                    or any(m['kind'] != 'person' or text[m['start']:m['end']] != m['surface']
                           for m in (first, second, obj))
                    or first['start'] != 0 or not text[first['end']:].startswith('字')
                    or term_start <= first['end'] or text[term_start] != '與'
                    or text[second['end']:obj['start']] != '並尚書'
                    or text[obj['end']:term_end] != '之甥'
                    or text[term_start:term_end] != q.get('source_term')
                    or any(m['kind'] == 'person' and m['person_id'] != first['person_id']
                           and first['end'] <= m['start'] < term_start
                           for m in p['mentions'])):
                return False
            continue
        if q.get('source_term') == '庾公帝之元舅':
            text = p['text']
            if not (hit[0] == 'c-jinshu-065-wangdao-family' and obj['surface'] == '庾公'
                    and subject['surface'] == '帝' and obj['end'] == subject['start']
                    and text[obj['start']:subject['end']+3] == q['source_term']
                    and q['source_term'] in e['quote']):
                return False
            continue
        # Prefix 外甥 alone is lexically ambiguous. This branch requires the
        # same complete paragraph's explicit 舅甥 corroboration and exact pair.
        named_nephew = next((m for m in p.get('mentions', [])
                             if m.get('kind') == 'person'
                             and m.get('person_id') == assertion['subject_person_id']
                             and m.get('start') == obj['end'] + len('外甥')
                             and p['text'][m['start']:m['end']] == m.get('surface')), None)
        named_nephew = named_nephew or subject
        prefix = obj['surface'] + '外甥' + named_nephew['surface']
        prefix_end = named_nephew['end']
        following = p['text'][prefix_end:]
        prefix_nephew = (e.get('quote') == p['text']
            and q.get('source_term') == prefix
            and p['text'][obj['start']:prefix_end] == prefix
            and obj['end'] + len('外甥') == named_nephew['start']
            and (subject['id'] == named_nephew['id']
                 or subject['surface'] == '外甥' and subject['start'] == obj['end']
                 and subject['end'] == named_nephew['start'])
            and '舅甥並典兵' in following
            and not any(mark in following.split('舅甥並典兵')[0] for mark in ('曰', '云', '：', '「', '『'))
            and not any(m.get('kind') == 'person' and prefix_end <= m['start']
                        < prefix_end + following.index('舅甥並典兵')
                        for m in p.get('mentions', []))
            and '舅甥並典兵' in following
            and following.count('舅甥並典兵') == 1
            and '外甥' not in following[:following.index('舅甥並典兵')])
        if prefix_nephew:
            continue
        if subject['start'] >= obj['start'] or obj['start'] < 1:
            return False
        named = (p['text'][obj['start'] - 1:obj['start']] == '舅'
                 and q.get('source_term') == '舅' + obj['surface'])
        unnamed = (obj['surface'] == '舅' and q.get('source_term') == '舅'
                   and q.get('object_name_status') == 'not_recorded')
        place = q.get('intervening_place_name')
        gap_start = obj['start'] - len(place) if isinstance(place, str) else obj['start']
        named_with_place = (isinstance(place, str) and bool(place) and gap_start > 0
                            and q.get('source_term') == '舅' + place + obj['surface']
                            and p['text'][gap_start - 1:obj['start']] == '舅' + place
                            and not any(m.get('kind') == 'person' and m['start'] < obj['start']
                                        and m['end'] > gap_start for m in p.get('mentions', [])))
        # 「綏，玄之外甥」 states the same directed relationship in reverse.
        nephew_end = obj['end'] + len('之外甥')
        printed_sui = (
            hit[0] == 'c-songshu-092-wangzhenzhi-wyd'
            and subject['surface'] == '綏' and obj['surface'] == '𤣥'
            and subject['person_id'] == 'a8f_ec8_e74_AAAAABA'
            and obj['person_id'] == 'u9s_w6j_8mc_AAF'
            and subject['end'] == obj['start']
            and p['text'][subject['start'] - 2:nephew_end + 4] == '愉子綏𤣥之外甥當時貴盛'
            and e['quote'] == p['text'])
        named_nephew_of = (q.get('source_term') == obj['surface'] + '之外甥'
                          and p['text'][obj['end']:nephew_end] == '之外甥'
                          and p['text'][subject['end']:obj['start']] in ('', '，', '、')
                          and (nephew_end == len(p['text'])
                               or p['text'][nephew_end] in '，。；、' or printed_sui))
        binding = q.get('source_clause_binding', {})
        if binding.get('kind') == 'reported_nephew_recommendation':
            text = p['text']
            quote = subject['surface'] + '既有至行，且' + obj['surface'] + '之甥'
            end = obj['end'] + len('之甥')
            if not (binding == dict(kind='reported_nephew_recommendation', quote=quote,
                                    start_codepoint=subject['start'], end_codepoint=end)
                    and e['quote'] == text and q.get('source_term') == obj['surface'] + '之甥'
                    and text[subject['start']:end] == quote and text.count(quote) == 1
                    and text[subject['end']:obj['start']] == '既有至行，且'
                    and text[subject['start'] - 1:subject['start']] == '「'
                    and text[end:end + 1] in ('，', '。')):
                return False
            continue
        coordinated_ids = q.get('coordinated_uncle_mention_ids')
        if coordinated_ids is not None:
            if (not isinstance(coordinated_ids, list) or len(coordinated_ids) < 2
                    or not all(isinstance(mid, str) and mid in mentions for mid in coordinated_ids)
                    or obj['id'] not in coordinated_ids):
                return False
            uncles = [mentions[mid] for mid in coordinated_ids]
            start, end = uncles[0]['start'] - 1, uncles[-1]['end']
            if (start < subject['end']
                    or any(m['kind'] != 'person' or m['person_id'] == subject['person_id']
                           for m in uncles)
                    or len({m['person_id'] for m in uncles}) != len(uncles)
                    or any(p['text'][left['end']:right['start']] != '、' for left, right in zip(uncles, uncles[1:]))
                    or q.get('source_term') != '舅' + '、'.join(m['surface'] for m in uncles)
                    or p['text'][start:end] != q['source_term']
                    or not any(i <= subject['start'] and end <= i + len(e['quote'])
                               for i in range(start + 1) if p['text'].startswith(e['quote'], i))):
                return False
            continue
        if not (named or unnamed or named_with_place or named_nephew_of):
            return False
        if not any(e['quote'] == p['text'][i:i + len(e['quote'])] and i <= subject['start']
                   and obj['end'] <= i + len(e['quote']) for i in range(len(p['text']))):
            return False
    return True
