"""Verify the two endpoints against independent source coordinates."""
from copy import deepcopy
import json
from pathlib import Path
import unittest

from scripts.table_evidence import table_evidence_errors
from scripts.paternal_ids import matches
from scripts.person_bundle import validate_former_given_name
from scripts.continued_epitaphs import validate_liu_li, validate_xiaochuren


ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads(path.read_text())


class TangGenealogyTest(unittest.TestCase):
    def test_lu_zizhang_former_name(self):
        root = ROOT / 'corpus/weishu-weishou'
        chapter = read(root / '040-eastern.json')
        names = read(root / '040-eastern-names.json')['records']
        name, = (n for n in names if n['ming'] == '子彰')
        p, = (p for p in chapter['paragraphs'] if p['id'] == name['paragraph_id'])
        self.assertIn({'type': 'former_ming', 'value': '士沈'}, name['aliases'])
        validate_former_given_name(name, p)
        for surface in ('子彰', '士沈'):
            changed = deepcopy(p)
            start = p['text'].index('子彰，字明遠，本名士沈。')
            mention, = (m for m in changed['mentions'] if m['start'] == p['text'].index(surface, start))
            mention['person_id'] = 'different-person'
            with self.assertRaises(ValueError):
                validate_former_given_name(name, changed)

    def test_named_care_preserves_roles(self):
        from scripts.non_parental_family import non_parental_relation_valid
        for stem in ('houhanshu/004-han-family', 'epitaph-doulu-guifei/excerpts', 'jiutangshu/095-northern'):
            chapter = read(ROOT / 'corpus' / (stem + '.json'))
            ps = {p['id']: (chapter['id'], p) for p in chapter['paragraphs']}
            rows = read(ROOT / 'corpus' / (stem + '-assertions.json'))['assertions']
            care, = [a for a in rows if a['predicate'] == 'raised_by']
            self.assertTrue(non_parental_relation_valid(care, ps))
            self.assertFalse(non_parental_relation_valid(dict(care, predicate='mother'), ps))
            swapped = dict(care, subject_person_id=care['object_person_id'], object_person_id=care['subject_person_id'])
            self.assertFalse(non_parental_relation_valid(swapped, ps))
            ps[care['evidence'][0]['paragraph_id']][1]['text'] += '。'
            self.assertFalse(non_parental_relation_valid(care, ps))

    def test_recorded_adoptions(self):
        from scripts.continued_adoption import valid
        for book, volume in [('zhoushu', '014-northern'), ('zhoushu', '030-northern'),
                             ('weishu-weishou', '040-eastern'), ('beishi', '080-eastern')]:
            stem = ROOT / 'corpus' / book
            chapter = read(stem / f'{volume}.json')
            ps = {p['id']: (chapter['id'], p) for p in chapter['paragraphs']}
            rows = read(stem / f'{volume}-assertions.json')['assertions']
            heir, = [a for a in rows if a['predicate'] == 'adoptive_father']
            child = heir['subject_person_id']
            birth, = [a for a in rows if a['predicate'] == 'father' and a['subject_person_id'] == child]
            self.assertTrue(matches(child, birth['object_person_id']))
            self.assertFalse(matches(child, heir['object_person_id']))
            self.assertTrue(valid(heir, ps, 'adoptive_father'))
            heir['object_person_id'] = birth['object_person_id']
            self.assertFalse(valid(heir, ps, 'adoptive_father'))

    def test_clan_inscriptions(self):
        from scripts.continued_epitaphs import validate_clan_reading
        for name in ('doulukuan', 'douluqinwang', 'doulu-guifei', 'doulu-guifei-lineage',
                     'douhansheng', 'hebaliang', 'cuidoulu', 'lishangdan', 'muliang', 'muziyan',
                     'muyurong', 'muyan-shilue', 'muzuan', 'lushunhua', 'lushilun', 'mushao', 'wei-mu'):
            root = ROOT / 'corpus' / ('epitaph-' + name)
            c = read(root / 'excerpts.json')
            sets = [read(p) for p in root.glob('excerpts-*.json') if p.stem != 'excerpts-titles']
            binding = c['annotation']['epitaph_fact_binding']
            validate_clan_reading(c, sets, binding)
            if name == 'douluqinwang':
                other = deepcopy(sets)
                names, = [s['records'] for s in other if s['record_type'] == 'person_name_component_set']
                names[0]['display_reading']['fields']['ming'] = '欽肅'
                with self.assertRaises(AssertionError):
                    validate_clan_reading(c, other, binding)
            mutated = deepcopy(sets)
            if name in ('mushao', 'wei-mu'):
                events, = [s['events'] for s in mutated if s.get('events')]
                events[0]['normalized_date']['year'] += 1
            else:
                kin, = [s for s in mutated if s['record_type'] == 'person_assertion_set']
                kin['assertions'][0]['qualifiers']['source_term'] = '子'
            with self.assertRaises(AssertionError):
                validate_clan_reading(c, mutated, binding)
            c['paragraphs'][0]['text'] += '。'
            with self.assertRaises(AssertionError):
                validate_clan_reading(c, sets, binding)

    def test_pei_fan_both_fathers(self):
        from scripts.continued_adoption import valid
        stem = ROOT / 'corpus/beishi'
        chapter = read(stem / '038-households.json')
        ps = {p['id']: (chapter['id'], p) for p in chapter['paragraphs']}
        rows = read(stem / '038-households-assertions.json')['assertions']
        heir, = [a for a in rows if a['predicate'] == 'adoptive_father']
        birth, = [a for a in rows if a['predicate'] == 'father'
                  and a['subject_person_id'] == heir['subject_person_id']]
        self.assertTrue(matches(birth['subject_person_id'], birth['object_person_id']))
        self.assertTrue(valid(heir, ps, 'adoptive_father'))
        heir['object_person_id'] = birth['object_person_id']
        self.assertFalse(valid(heir, ps, 'adoptive_father'))

    def test_epitaph_parents_and_dates(self):
        from scripts.continued_epitaphs import validate_tang_wives
        for name in ('peishouer', 'wangzhangsun'):
            root = ROOT / ('corpus/epitaph-' + name)
            c = read(root / 'excerpts.json')
            sets = [read(p) for p in root.glob('excerpts-*.json') if p.stem != 'excerpts-titles']
            binding = c['annotation']['epitaph_fact_binding']
            validate_tang_wives(c, sets, binding)
            if name == 'wangzhangsun':
                events, = [r['events'] for r in sets if 'events' in r]
                death, = [e for e in events if e['source_term'] == '薨']
                death['normalized_date']['year'] = 703  # construction, not death
            else:
                links, = [r['assertions'] for r in sets if r['record_type'] == 'person_assertion_set']
                first, = [a for a in links if a['qualifiers']['source_term'] == '恭道之長女']
                first['qualifiers']['birth_order']['scope'] = 'sons_of_parent'
            with self.assertRaises(AssertionError):
                validate_tang_wives(c, sets, binding)

    def test_chu_and_fang_table_limits(self):
        for book, child, father, unresolved in [
            ('072c', '彥季', '遂良', '璆'), ('071-xia', '琯', '融', '式')
        ]:
            table = read(ROOT / f'data/historical-tables/xintangshu-{book}-families.json')
            people = {m['surface']: m['person_id'] for f in table['fragments'] for row in f['rows']
                      for c in row['cells'] for m in c['person_mentions']}
            rows = read(ROOT / f'corpus/xintangshu/{book}-families-assertions.json')['assertions']
            fathers = {a['subject_person_id']: a['object_person_id'] for a in rows}
            self.assertEqual(fathers[people[child]], people[father])
            self.assertNotIn(people.get(unresolved), fathers)
        self.assertNotEqual(people['諶'], 'a7q_g0f_8vb')

    def test_stele_children_and_day_variants(self):
        corpus = ROOT / 'corpus'
        rows = read(corpus / 'quantangwen/193-kinship-assertions.json')['assertions']
        self.assertFalse(any(a['predicate'] == 'mother' for a in rows))
        self.assertEqual(sum(a['predicate'] == 'father' and '子師' in a['qualifiers']['source_term']
                             for a in rows), 4)
        for book, day in [('jiutangshu/004', '乙酉'), ('xintangshu/003', '甲申'),
                          ('zizhitongjian/199', '甲申')]:
            chapter = read(corpus / (book + '-kinship.json'))
            reading, = chapter['annotation']['execution_day_readings']
            anchor = reading['source_anchor']
            p, = [p for p in chapter['paragraphs'] if p['id'] == anchor['paragraph_id']]
            self.assertTrue(p['text'][anchor['start']:anchor['end']].endswith(day))
        events = read(corpus / 'jiutangshu/004-kinship-life-events.json')['events']
        self.assertEqual({(e['normalized_date']['year'], e['date_expression']) for e in events},
                         {(653, '二月')})

    def test_lu_epitaph_generations(self):
        from scripts.continued_epitaphs import validate_fanyang_lu
        for slug in ('luwan', 'lufu', 'simalu', 'luyoudu'):
            folder = ROOT / ('corpus/epitaph-' + slug)
            chapter = read(folder / 'excerpts.json')
            binding = chapter['annotation']['epitaph_fact_binding']
            records = [read(folder / ('excerpts-' + key + '.json')) for key in
                       ['assertions', 'names'] + ([] if slug == 'lufu' else ['addresses'])]
            validate_fanyang_lu(chapter, records, binding)
            records[0]['assertions'][0]['object_person_id'] = 'wrong-parent'
            with self.assertRaises(AssertionError):
                validate_fanyang_lu(chapter, records, binding)

    def test_cui_di_renamed_without_a_known_year(self):
        folder = ROOT / 'corpus/xintangshu'
        chapter = read(folder / '099-boling.json')
        records = read(folder / '099-boling-names.json')['records']
        name, = [r for r in records if r['ming'] == '澄']
        self.assertIn({'type': 'former_ming', 'value': '滌'}, name['aliases'])
        row, = [p for p in chapter['paragraphs'] if p['id'] == name['paragraph_id']]
        validate_former_given_name(name, row)
        for offset in (0, 3):
            changed = deepcopy(row)
            next(m for m in changed['mentions'] if m['start'] == offset)['person_id'] = 'other'
            with self.assertRaises(ValueError):
                validate_former_given_name(name, changed)

    def test_boling_cui_preserves_distinct_witnesses(self):
        corpus = ROOT / 'corpus'
        table = read(ROOT / 'data/historical-tables/xintangshu-072c-families.json')
        people = {m['surface']: m['person_id'] for f in table['fragments'] for row in f['rows']
                  for c in row['cells'] for m in c['person_mentions']}
        assertions = read(corpus / 'xintangshu/072c-families-assertions.json')['assertions']
        fathers = {a['subject_person_id']: a['object_person_id'] for a in assertions}
        self.assertEqual(people['擢'], fathers[people['液']])
        self.assertEqual(people['泌'], fathers[people['諷']])
        for name in ('論', '涖'):
            self.assertNotIn(people[name], fathers)
        epitaph = read(corpus / 'quantangwen/232-boling.json')
        sons = {m['surface']: m['person_id'] for m in epitaph['paragraphs'][0]['mentions']
                if m['surface'] in ('湜', '泌', '液', '滌')}
        self.assertEqual(4, len(set(sons.values())))
        self.assertNotEqual(people['液'], sons['液'])
        kin = read(corpus / 'quantangwen/232-boling-assertions.json')['assertions']
        self.assertEqual([sons['湜']], [a['subject_person_id'] for a in kin
                          if a['predicate'] == 'mother' and a['subject_person_id'] in sons.values()])
        for book in ('jiutangshu/074-guanlong', 'xintangshu/099-boling'):
            relations = read(corpus / (book + '-assertions.json'))['assertions']
            self.assertEqual([sons['液']], [a['object_person_id'] for a in relations
                             if a['subject_person_id'] == people['論'] and a['predicate'] == 'father'])

    def test_lanling_xiao(self):
        path = ROOT / 'corpus/xintangshu/071-xia-families-assertions.json'
        rows = read(path)['assertions']
        links = {(r['evidence'][0]['subject_quote'].split('，')[0].rstrip('。'),
                  r['evidence'][0]['quote'].split('，')[0]) for r in rows}
        self.assertEqual({a for a, b in links if b == '銳'}, {'守業', '守道', '守規'})
        self.assertIn(('恕', '鉞'), links)
        self.assertFalse({'建', '沔'} & {a for a, b in links})
        for row in rows:
            self.assertTrue(matches(row['subject_person_id'], row['object_person_id']))

    def test_xiaochuren(self):
        folder = ROOT / 'corpus/epitaph-xiaochuren'
        chapter = read(folder / 'excerpts.json')
        records = [read(p) for p in folder.glob('excerpts-*.json') if 'titles' not in p.name]
        binding = chapter['annotation']['epitaph_fact_binding']
        validate_xiaochuren(chapter, records, binding)
        for key in ('mother', 'spouse', 'father'):
            modified = deepcopy(records)
            household, = [r for r in modified if r['record_type'] == 'person_assertion_set']
            rel = next(a for a in household['assertions'] if a['predicate'] == key)
            rel['object_person_id'] = rel['subject_person_id']
            with self.assertRaises((KeyError, AssertionError)):
                validate_xiaochuren(chapter, modified, binding)
        for key, value in [('count', 1), ('surname', '王')]:
            modified = deepcopy(chapter)
            modified['annotation']['collective_marriages'][0][key] = value
            with self.assertRaises(AssertionError):
                validate_xiaochuren(modified, records, binding)

    def test_pairs(self):
        checked = 0
        for path in (ROOT / 'corpus/xintangshu').glob('*-families-assertions.json'):
            for a in read(path)['assertions']:
                e, = a['evidence']
                if e.get('relationship_layout') != 'tang_genealogy_columns':
                    continue
                tid = e['table_id']
                tab = read(ROOT / 'data/historical-tables' / (tid + '.json'))
                child, father = a['subject_person_id'], a['object_person_id']

                def errors(proof, left=child, right=father, predicate='father'):
                    return table_evidence_errors(proof, {tid: tab}, left, right, predicate)

                self.assertEqual([], errors(e))
                self.assertTrue(errors(e, father, child))
                self.assertTrue(errors(e, predicate='ancestor'))
                for key in ('table_cell_id', 'subject_table_cell_id', 'source_id', 'source_revision',
                            'quote', 'subject_quote', 'object_mention_id', 'subject_mention_id'):
                    self.assertTrue(errors({**e, key: e[key] + '1'}), key)
                cell, = (cell for frag in tab['fragments'] for row in frag['rows']
                         for cell in row['cells'] if cell['id'] == e['table_cell_id'])
                cell['column'] += 1
                self.assertTrue(errors(e))
                cell['column'] -= 1
                cell['text'] += '甲'
                self.assertTrue(errors({**e, 'quote': cell['text']}))
                checked += 1
        self.assertGreaterEqual(checked, 33)

    def test_household(self):
        for slug in ('liuyingdao', 'liwanshun'):
            folder = ROOT / 'corpus' / ('epitaph-' + slug)
            chapter = read(folder / 'excerpts.json')
            records = [read(p) for p in folder.glob('excerpts-*.json') if 'titles' not in p.name]
            binding = chapter['annotation']['epitaph_fact_binding']
            validate_liu_li(chapter, records, binding)
            for record in records:
                changed = deepcopy(records)
                rec = changed[records.index(record)]
                if 'events' in rec:
                    rec['events'][0]['normalized_date']['year'] += 1
                elif 'records' in rec:
                    rec['records'][0]['ming'] += '甲'
                elif record['record_type'] == 'person_assertion_set':
                    rels = rec['assertions']
                    if slug == 'liuyingdao':
                        mother, = (a for a in rels if a['predicate'] == 'mother')
                        mother['subject_person_id'] = rels[-1]['subject_person_id']
                    else:
                        rels[1]['qualifiers']['birth_order']['scope'] = 'sons_of_parent'
                else:
                    rec['assertions'][0]['source_term'] += '甲'
                with self.assertRaises((AssertionError, ValueError)):
                    validate_liu_li(chapter, changed, binding)
