"""叔侄端點依原文角色詞定向；不建立未知父親或改動來源。"""
import re


def _mentions(p, person):
    return [m for m in p.get('mentions', []) if m.get('kind') == 'person'
            and m.get('person_id') == person and type(m.get('start')) is int
            and type(m.get('end')) is int and 0 <= m['start'] < m['end'] <= len(p['text'])
            and p['text'][m['start']:m['end']] == m.get('surface')]


def _biographical_head(p, marks):
    return any(not p['text'][:m['start']].strip()
               and re.match(r'[，,]?(字|者[，,]|立|[^，。；曰]{1,12}人也祖)', p['text'][m['end']:])
               for m in marks)


def _resumed_child_elder_uncle(p, subjects, objects, term):
    """完整子傳的字名開頭與服喪段復見其名，雙重綁定伯父，不能跨轉主體。"""
    t = p['text']
    for head in subjects:
        if head['surface'] in ('其', '我', '吾', '臣', '父', '子', '弟', '兄'):
            continue
        if not t[head['end']:].startswith('字'):
            continue
        prefix = t[:head['start']]
        if prefix and not re.fullmatch(r'子[^曰。；！？「」『』]{1,12}有名於世', prefix):
            continue
        for obj in objects:
            a = obj['start'] - len('伯父')
            if a < head['end'] or t[a:obj['start']] != '伯父':
                continue
            if term != '伯父' + obj['surface'] + '每譬止之':
                continue
            # A named biography child resumes immediately after the uncle's
            # admonition. The nearby mourning clause remains the same subject;
            # another named person or quoted speech invalidates that binding.
            resumed = [m for m in subjects if m['start'] == obj['end'] + len('每譬止之')]
            if not resumed or not t[obj['end']:resumed[0]['start']].startswith('每譬止之'):
                continue
            local = t.rfind('未拜父在', head['end'], a)
            if local < 0:
                continue
            between = t[local:a]
            if not re.fullmatch(r'未拜父在[^曰。；！？「」『』]{1,12}亡成服[^曰。；！？「」『』]{1,16}𦵏畢[^曰。；！？「」『』]{1,20}遂[^曰。；！？「」『』]{1,12}', between):
                continue
            if any(m.get('kind') == 'person' and m.get('person_id') != head.get('person_id')
                   and local <= m.get('start', -1) < a for m in p.get('mentions', [])):
                continue
            return True
    return False


def _direction(p, subjects, objects, term):
    t = p['text']
    # The nephew is the named subject throughout the escape and pardon. The
    # passive clause then names his uncle immediately after the kin term.
    for nephew in subjects:
        if nephew['start'] != 0:
            continue
        for uncle in objects:
            lead = t[nephew['end']:uncle['start']]
            tail = t[uncle['end']:]
            if (re.fullmatch(r'後謀反，事發逃竄，會赦免[。，]尋為其叔', lead)
                    and tail == '所殺。' and term == '叔' + uncle['surface']):
                return True
    if _resumed_child_elder_uncle(p, subjects, objects, term):
        return True
    # A paragraph resumes its named subject, gives descriptive clauses, then
    # directly coordinates 與叔父某. No other marked person or quoted speech
    # may intervene; the named uncle must immediately follow the literal role.
    for role in ('叔父', '伯父', '季父'):
        for hit in re.finditer(role, t):
            a, b = hit.span()
            for subject in subjects:
                if subject['start'] != 0 or subject['surface'] in ('其', '我', '吾', '臣', '父', '子', '弟', '兄'):
                    continue
                between = t[subject['end']:a]
                if not re.fullmatch(r'[^。；！？「」『』]{0,80}與', between):
                    continue
                if any(m.get('kind') == 'person' and m.get('person_id') != subject.get('person_id')
                       and subject['end'] <= m.get('start', -1) < a for m in p.get('mentions', [])):
                    continue
                for obj in objects:
                    if obj['start'] == b and term == role + obj['surface'] and obj['surface'] not in ('其', '我', '吾', '臣'):
                        return True
    # Explicit child + uncle role + named uncle, allowing transmitted rank/title
    # words between the role and the already marked uncle name.
    for role in ('叔父', '伯父', '季父', '叔'):
        for hit in re.finditer(role, t):
            a, b = hit.span()
            for obj in objects:
                name_start = obj['start'] + len(role) if obj['start'] == a and obj['surface'].startswith(role) else obj['start']
                if name_start < b or name_start - b > 16:
                    continue
                gap = t[b:name_start]
                if any(c in gap for c in '，。；：、曰云也') or '兄子' in gap:
                    continue
                if role not in term or not (term in t[max(0, a-len(term)):obj['end']] or term == role):
                    continue
                # A local named child (not the nearest arbitrary marked person),
                # the biography's attested opening, or explicit 其季父 scope.
                for subject in subjects:
                    between = t[subject['end']:a]
                    if subject['end'] <= a and (
                            between in ('', '之', '謂', '隨', '初繼', '出繼', '之郡以其', '三年，以其')
                            or re.fullmatch(r'年[一二三四五六七八九十百]+疑之謂', between)
                            or _biographical_head(p, (subject,))
                            or (role == '季父' and between.endswith('其')
                                and _biographical_head(p, subjects))
                            or (role == '季父' and re.fullmatch(r'大父行[^，。；]+[，,]生捕', between))):
                        return True
    # Copular inverse order: uncle ... child 季父也 / uncle child 叔.
    for s in subjects:
        for o in objects:
            tail = t[s['end']:]
            if o['end'] <= s['start'] and t[o['end']:s['start']] in ('', '者，', '者,'):
                if tail.startswith(('季父也', '叔父也', '叔')) and any(r in term for r in ('季父', '叔')):
                    return True
    try:
        from scripts.inverse_paternal_uncle import inverse_uncle_direction
    except ImportError:
        from inverse_paternal_uncle import inverse_uncle_direction
    if inverse_uncle_direction(p, subjects, objects, term):
        return True
    # A named speaker explicitly says "child之叔父". Bind the uncle to the
    # speaker before 曰 and to 我, rather than an unrelated earlier name.
    for s in subjects:
        if t[s['end']:].startswith('之叔父') and s['surface'] + '之叔父' == term:
            for o in objects:
                segment = t[o['end']:s['start']]
                if o['end'] < s['start'] and re.fullmatch(r'戒[^曰]{1,12}曰：[『「]我[^』」]+', segment):
                    return True
    # Brother's child lists: the child is in the actual role/list span. The
    # uncle is explicit immediately before it, the biography subject, or the
    # source's first-person speaker (not an arbitrary same-paragraph person).
    for hit in re.finditer(r'兄子|弟子|昆弟子', t):
        a, b = hit.span()
        if hit[0] not in term and not (hit[0] == '兄子' and term == '兄子'):
            continue
        # Named/courtesy paired lists have their own literal boundary; do not
        # let an unrelated later child occurrence satisfy a role.
        end = b
        while end < len(t) and t[end] not in '，。；其並為母於在等':
            end += 1
        for s in subjects:
            contained = (a <= s['start'] < end or s['start'] <= a < s['end'])
            if not contained:
                continue
            for o in objects:
                named_son_between = any(
                    child.get('kind') == 'person' and child['start'] == o['end'] + 2
                    and child['end'] + 1 == a and child['person_id'] not in (s['person_id'], o['person_id'])
                    for child in p['mentions'])
                if (hit[0] == '兄子' and s['start'] == b and term == t[a:s['end']]
                        and o['start'] > 0 and t[o['start']-1:o['start']] in ('唯', '惟')
                        and t[o['end']:o['end']+2] == '與子' and t[a-1:a] == '、'
                        and named_son_between):
                    return True
            for o in objects:
                if (o['end'] == a or (s['start'] == a - len(o['surface']) and s['surface'].startswith(o['surface'] + hit[0]))
                        or (o['end'] < a and t[o['end']:a] in ('乃使', '為'))
                        or (o['end'] < a and t[o['end']:a] == '以'
                            and term == t[o['start']:s['end']] and s['start'] == b
                            and t[s['end']:].startswith('為') and hit[0] == '兄子')
                        or (_biographical_head(p, objects) and o['start'] == 0)
                        or (o['surface'] in ('其', '臣', '吾', '我') and o['end'] < a
                            and (o['surface'] == '其' and '其為兄子及子作名字' in t[:a]
                                 or o['surface'] == '臣' and '臣' in t[:a] and '云：「' not in t[o['end']:a]))):
                    return True
                if (hit[0] == '弟子' and s['start'] == b
                        and o['end'] + 2 < a and t[o['end']] == '弟' and t[a - 1] == '及'
                        and term == t[o['start']:s['end']]):
                    brother = t[o['end'] + 1:a - 1]
                    if (re.fullmatch(r'[^，。；：、曰云也]{1,12}', brother)
                            and any(m.get('kind') == 'person' and m.get('surface') == brother
                                    and m.get('start') == o['end'] + 1 and m.get('end') == a - 1
                                    and m.get('person_id') not in (None, s['person_id'], o['person_id'])
                                    for m in p['mentions'])):
                        return True
            # Third-person biography with an earlier explicitly named subject
            # resumes after a quotation; require the named uncle before and
            # after the child, and an explicit personal-name opening sentence.
            for o in objects:
                if (o['end'] < a and o['surface'] not in ('其', '臣', '吾', '我')
                        and t.startswith('兄') and any(x['start'] > s['end'] for x in objects)
                        and t[o['end']:a].endswith('太守')):
                    return True
    # "uncle 弟子也" names the uncle before a biographical child opening.
    for o in objects:
        if t[o['end']:].startswith('弟子也') and '弟子也' in term and _biographical_head(p, subjects):
            return True
    return False


def _resumed_subject_follows_uncle(assertion, paragraphs, binding):
    evidence = assertion.get('evidence', [])
    if assertion.get('predicate') != 'paternal_uncle' or len(evidence) != 1:
        return False
    current = evidence[0]
    hit = paragraphs.get(current.get('paragraph_id'))
    prior = paragraphs.get(binding.get('previous_paragraph_id'))
    if not hit or not prior or hit[0] != prior[0] or hit[0] != current.get('chapter_id'):
        return False
    paragraph, previous = hit[1], prior[1]
    text = paragraph['text']
    position = paragraph['source_position']
    previous_position = previous['source_position']
    if (position.get('first_line') != previous_position.get('last_line', 0) + 2
            or position.get('revision_id') != previous_position.get('revision_id')
            or current.get('quote') != text):
        return False
    subject = assertion.get('subject_person_id')
    relative = assertion.get('object_person_id')
    prior_marks = _mentions(previous, subject)
    if subject == relative or not prior_marks or prior_marks[0]['start'] != 0:
        return False
    children = _mentions(paragraph, subject)
    uncles = _mentions(paragraph, relative)
    for uncle in uncles:
        role = '叔父' + uncle['surface']
        if (uncle['id'] == current.get('object_person_mention_id')
                and uncle['start'] == len('後隨叔父')
                and assertion['qualifiers'].get('source_term') == role
                and text[:uncle['end'] + 3] == '後隨' + role + '歸晉，'
                and any(m['id'] == current.get('subject_person_mention_id')
                        and m['surface'] in prior_marks[0]['surface']
                        and m['start'] > uncle['end'] for m in children)):
            return True
    return False


def paternal_uncle_direction_valid(assertion, paragraphs):
    binding = assertion.get('qualifiers', {}).get('source_clause_binding', {})
    if binding.get('kind') == 'resumed_subject_follows_uncle':
        return _resumed_subject_follows_uncle(assertion, paragraphs, binding)
    if assertion.get('id') == 'a-liang027-yinggong-uncle':
        try:
            from scripts.chenshu023_shenjunli import named
        except ImportError:
            from chenshu023_shenjunli import named
        try:
            e, = assertion['evidence']
            chapter, p = paragraphs[e['paragraph_id']]
            clause = '襄遣迎寧爲盟主，遣黯及兄子映公'
            nephew, uncle = 'ecp_1f6_47o', 'd5x_77n_qxq_A'
            return (chapter == e['chapter_id'] == 'c-liangshu-027-luxiang-complete'
                    and e['source_id'] == 's-liangshu-027-luxiang-complete-ws1511478'
                    and e['paragraph_id'] == p['id'] == chapter + ':p004'
                    and p['source_position']['revision_id'] == 1511478 and e['quote'] == p['text']
                    and assertion['predicate'] == 'paternal_uncle' and assertion['qualifiers']['lineage'] == 'paternal'
                    and assertion['qualifiers']['source_term'] == clause
                    and (assertion['subject_person_id'], assertion['object_person_id']) == (nephew, uncle)
                    and named(p, e, 'subject_person_mention_id', nephew, clause, '映公')
                    and named(p, e, 'object_person_mention_id', uncle, clause, '襄'))
        except (KeyError, TypeError, ValueError):
            return False
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'jin076_yufei_brothers_son':
        try: from scripts.jin076_yufei_uncle import valid
        except ImportError: from jin076_yufei_uncle import valid
        return valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'huanwen_shiqian_fangtou':
        try: from scripts.jin098_shiqian_uncle import valid
        except ImportError: from jin098_shiqian_uncle import valid
        return valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'jin098_shi_sends_fu':
        try: from scripts.jin098_shu_relatives import sent_uncle_valid
        except ImportError: from jin098_shu_relatives import sent_uncle_valid
        return sent_uncle_valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_kin_term_type') == 'resumed_subject_named_shifu':
        try: from scripts.received_paternal_reports import elder_uncle_valid
        except ImportError: from received_paternal_reports import elder_uncle_valid
        return elder_uncle_valid(assertion, paragraphs)
    if assertion.get('qualifiers',{}).get('reading_basis',{}).get('kind')=='wenqiao_situ_younger_brother_son':
        try:from scripts.wenqiao_family_sources import situ_valid
        except ImportError:from wenqiao_family_sources import situ_valid
        return situ_valid(assertion,paragraphs)
    if assertion.get('qualifiers', {}).get('reading_basis', {}).get('kind') == 'jin067_contemporaneous_nephews':
        try: from scripts.jin067_relatives import valid
        except ImportError: from jin067_relatives import valid
        return valid(assertion, paragraphs)
    evidence = assertion.get('evidence', [])
    if (len(evidence) == 1 and evidence[0].get('chapter_id') in
            ('c-jinshu-096-xiedaoyun', 'c-jinshu-096-xiedaoyun-wyd')
            and assertion.get('qualifiers', {}).get('source_term') == '叔父安'):
        try: from scripts.jin096_xiedaoyun import uncle_valid
        except ImportError: from jin096_xiedaoyun import uncle_valid
        return uncle_valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'adjacent_named_nephew_paternal_uncle':
        try: from scripts.adjacent_named_uncle import valid as adjacent_named_uncle_valid
        except ImportError: from adjacent_named_uncle import valid as adjacent_named_uncle_valid
        return adjacent_named_uncle_valid(assertion, paragraphs)

    if assertion.get('qualifiers',{}).get('source_clause_binding',{}).get('kind') == 'jin098_xi_with_uncle_mi':
        try: from scripts.jin098_huan_gifts import uncle as huan_uncle_valid
        except ImportError: from jin098_huan_gifts import uncle as huan_uncle_valid
        return huan_uncle_valid(assertion,paragraphs)

    if assertion.get('id') == 'a-w076-jizhi-bin':
        try:
            from scripts.jin076_bin import jizhi_uncle_valid
        except ImportError:
            from jin076_bin import jizhi_uncle_valid
        return jizhi_uncle_valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'shishuo_zhenzhi_seventh_uncle':
        try:
            from scripts.jin080_family import named_uncle_valid
        except ImportError:
            from jin080_family import named_uncle_valid
        return named_uncle_valid(assertion, paragraphs)
    if assertion.get('id') in ('a-jin079-xuan-wan', 'a-jin079-xuan-shi'):
        try:
            from scripts.jin079_shang_xuan import kin_valid as checked
        except ImportError:
            from jin079_shang_xuan import kin_valid as checked
        return checked(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'nanshi021_wang_family_introduction':
        try: from scripts.nanshi021_received_uncles import valid
        except ImportError: from nanshi021_received_uncles import valid
        return valid(assertion, paragraphs)
    if 'source_uncle_ordinal' in assertion.get('qualifiers', {}):
        try:from scripts.fixed_wikisource_units import ordinal_uncle_valid
        except ImportError:from fixed_wikisource_units import ordinal_uncle_valid
        return ordinal_uncle_valid(assertion, paragraphs)
    if assertion.get('qualifiers', {}).get('source_clause_binding', {}).get('kind') == 'biography_head_named_uncle_xiongzi':
        try:
            from scripts.song059_kinship import inverse_xiongzi_valid
        except ImportError:
            from song059_kinship import inverse_xiongzi_valid
        return inverse_xiongzi_valid(assertion, paragraphs)
    if assertion.get('predicate') != 'paternal_uncle' or not assertion.get('evidence'):
        return False
    for e in assertion['evidence']:
        hit = paragraphs.get(e.get('paragraph_id'))
        if not hit or hit[0] != e.get('chapter_id'):
            return False
        p = hit[1]; term = assertion.get('qualifiers', {}).get('source_term')
        quote = e.get('quote')
        if not isinstance(term, str) or not term or term not in p['text'] or not quote or quote not in p['text']:
            return False
        subjects = _mentions(p, assertion.get('subject_person_id'))
        objects = _mentions(p, assertion.get('object_person_id'))
        # References may intentionally select the first full-name occurrence;
        # the same canonical person's local name is valid grammatical evidence.
        for role, marks in (('subject', subjects), ('object', objects)):
            ref = e.get(role + '_person_mention_id')
            if ref is not None and not any(m['id'] == ref for m in marks):
                return False
        if (not subjects or not objects or assertion['subject_person_id'] == assertion['object_person_id']
                or not _direction(p, subjects, objects, term)):
            return False
    return True
