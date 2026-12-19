"""按已採用的父系逐代檢查人物 ID。只產生計畫，不修改檔案。"""
import argparse
from collections import defaultdict
import json
from pathlib import Path

try:
    from .person_ids import FAMILY, SUFFIX_CHARS
    from .retired_person_ids import retired_person_ids
except ImportError:
    from person_ids import FAMILY, SUFFIX_CHARS
    from retired_person_ids import retired_person_ids


def prefix(parent):
    return parent + ('_' if len(parent) == 11 else '')


def matches(child, parent):
    start = prefix(parent)
    return child.startswith(start) and len(child) == len(start) + 1 and child[-1] in SUFFIX_CHARS


def father_links(assertions, decisions, chapters):
    excluded = {aid for d in decisions for aid in d['excluded_assertion_ids']}
    excluded.update(aid for chapter in chapters
                    for group in chapter.get('annotation', {}).get('unresolved_relation_identity_groups', [])
                    for aid in group['assertion_ids'])
    options = defaultdict(dict)
    for row in sorted(assertions, key=lambda a: a['id']):
        q = row.get('qualifiers', {})
        if (row['predicate'] != 'father' or row.get('status') != 'source_attested'
                or row['id'] in excluded or q.get('adopted_for_family_tree') is False
                or q.get('lineage') == 'maternal'):
            continue
        options[row['subject_person_id']].setdefault(row['object_person_id'], row)
    return ({i: next(iter(rows.values())) for i, rows in options.items() if len(rows) == 1},
            {i: sorted(rows) for i, rows in options.items() if len(rows) > 1})


def plan(people, links, assemblies=(), reserved=(), retired=()):
    """Keep existing slots first, then allocate whole subtrees in stable order."""
    people = set(people)
    members = {m['person_id']: m for a in assemblies for m in a['members']}
    assembled = {i: m['person_id'] for m in members.values() for i in m['source_person_ids']}
    if len(set(assembled.values())) != len(assembled):
        raise ValueError('同一組裝人物有多筆來源，須另核身份')
    nodes = set(members) | people
    if any(not FAMILY.fullmatch(i) for i in nodes):
        raise ValueError('無效人物 ID')
    parent = {}
    for child, row in links.items():
        father = row['object_person_id']
        if child not in people or father not in people:
            raise ValueError('父子端點未登記 ' + child)
        child = assembled.get(child, child)
        parent[child] = assembled.get(father, father)
    # An existing path may pass through unnamed ancestors. Preserve its stars.
    children = defaultdict(list)
    roots = []
    for i in sorted(nodes - {k for k, v in assembled.items() if k != v}):
        previous = i[:-1].rstrip('*').rstrip('_') if len(i) > 11 else None
        anchor = parent.get(i, assembled.get(previous, previous))
        if anchor is None or anchor not in nodes and i not in parent:
            roots.append(i)
        else:
            tail = i[len(prefix(previous)):] if previous else ''
            if i in parent and not matches(i, anchor):
                tail = ''
            children[anchor].append((i, tail))
    forbidden = set(retired)
    taken = nodes | set(reserved) | forbidden
    # A prefix of an existing ID is reserved even if the intermediate is absent.
    blocked = {i[:n] for i in taken for n in range(11, len(i) + 1)}
    result = {}
    def visit(old, new):
        if old in result:
            raise ValueError('父系環路 ' + old)
        result[old] = new
        for child, tail in sorted(children[old], key=lambda e: (not e[1], e[0])):
            start = prefix(new)
            if tail and start + tail == child:
                target = child
            else:
                stem = start + tail[:-1]
                for char in dict.fromkeys(tail[-1:] + SUFFIX_CHARS):
                    target = stem + char
                    if target not in blocked and not any(target[:n] in forbidden for n in range(11, len(target)+1)):
                        break
                else:
                    raise ValueError('無可用後綴 ' + new)
                blocked.update(target[:n] for n in range(11, len(target) + 1))
            visit(child, target)
    for root in roots:
        visit(root, root)
    for source, public in assembled.items():
        if public in result:
            result[source] = result[public]
    if nodes - result.keys():
        raise ValueError('父系環路或祖先未定 ' + ', '.join(sorted(nodes - result.keys())))
    if len({result[k] for k in people}) != len(people) or forbidden.intersection(result.values()):
        raise ValueError('人物 ID 重用')
    for child, row in links.items():
        if not matches(result[child], result[row['object_person_id']]):
            raise ValueError('父子路徑未接合 ' + child)
    return {k: v for k, v in result.items() if k != v}


def evidence_ref(assertion):
    e = assertion['evidence'][0]
    return dict(kind='assertion_evidence', assertion_id=assertion['id'], index=0,
                **{k: e[k] for k in ('chapter_id', 'paragraph_id', 'table_id', 'table_cell_id') if k in e})


def path_for(assertion):
    return dict(connection='father', generation_distance=1, status='contextual_provisional',
                human_reviewed=False, parent_person_id=assertion['object_person_id'],
                source_assertion_id=assertion['id'], evidence=[evidence_ref(assertion)],
                interpretation_note='依所引父子陳述接合父系。保留原來源的時代、傳說性與異說，分支字元不表示排行。')


def resolve_path(person_id, path, index, paragraphs):
    refs = path.get('evidence', [])
    if not any(e.get('kind') == 'assertion_evidence' for e in refs):
        return path
    assertion = index.get(path.get('source_assertion_id'))
    if (not assertion or assertion['subject_person_id'] != person_id
            or assertion['object_person_id'] != path.get('parent_person_id')
            or assertion['predicate'] != 'father' or path.get('connection') != 'father'
            or assertion.get('status') != 'source_attested' or not assertion.get('evidence')
            or refs != [evidence_ref(assertion)]):
        raise ValueError('家族路徑所據父子陳述或段落、表格原格不符 ' + person_id)
    evidence = assertion['evidence'][0]
    if evidence.get('kind') != 'table_cell':
        paragraph = paragraphs.get(evidence.get('paragraph_id'))
        if not paragraph or not evidence.get('quote') or evidence['quote'] not in paragraph[1]['text']:
            raise ValueError('父子陳述引文不在所據段落 ' + person_id)
        # Validate the full paragraph, without storing a second copy in the registry.
        evidence = dict(evidence, quote=paragraph[1]['text'])
    return dict(path, evidence=[evidence])


def audit(root):
    def read(name):
        return json.loads((root / name).read_bytes())
    people = {p['id'] for p in read('registry/persons.json')['persons']}
    assemblies = read('registry/family-assemblies.json')['assemblies']
    candidates = {p['id'] for p in read('data/historical-tables/person-candidates.json')['persons']}
    records = [json.loads(p.read_bytes()) for p in sorted((root / 'corpus').glob('*/*.json'))]
    links, disputed = father_links(
        (a for r in records if r.get('record_type') == 'person_assertion_set' for a in r['assertions']),
        (d for r in records if r.get('record_type') == 'family_tree_decision_set' for d in r['decisions']),
        (r for r in records if r.get('record_type') == 'marked_chapter'))
    mapping = plan(people, links, assemblies, candidates, retired_person_ids(root))
    return {'registered': len(people), 'direct': len(links), 'disputed': disputed,
            'changes': dict(sorted(mapping.items()))}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
    report = audit(parser.parse_args().root)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    raise SystemExit(int(bool(report['changes'])))
