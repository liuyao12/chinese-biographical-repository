"""Verify the two endpoints against independent source coordinates."""
from copy import deepcopy
import json
from pathlib import Path
import unittest

from scripts.table_evidence import table_evidence_errors
from scripts.continued_epitaphs import validate_liu_li


ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads(path.read_text())


class TangGenealogyTest(unittest.TestCase):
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
