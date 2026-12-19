import copy
import json
import unittest
from pathlib import Path

from scripts.chuji_parentage import chuji_parentage_valid
from scripts.directed_uncle_roles import paternal_uncle_direction_valid


ROOT = Path(__file__).resolve().parents[1] / 'corpus'


def cases():
    for stem in ('jiutangshu/072', 'nanshi/056', 'zhoushu/019', 'suishu/039',
                 'zhoushu/015', 'jinshu/035', 'chenshu/034'):
        c = json.loads((ROOT / (stem + '-continued.json')).read_text())
        index = {p['id']: (c['id'], p) for p in c['paragraphs']}
        rows = json.loads((ROOT / (stem + '-continued-assertions.json')).read_text())['assertions']
        for a in rows:
            if a['predicate'] == 'adoptive_father':
                yield a, index, lambda item, paragraphs: chuji_parentage_valid(item, paragraphs, rows)
            elif a['predicate'] == 'paternal_uncle':
                yield a, index, paternal_uncle_direction_valid


class ContinuedAdoptionTest(unittest.TestCase):
    def test_declared_relationship_and_witness(self):
        count = 0
        for a, index, validate in cases():
            count += 1
            with self.subTest(assertion=a['id']):
                self.assertTrue(validate(a, index))
                for field in ('source_id', 'chapter_id', 'subject_person_mention_id', 'object_person_mention_id'):
                    wrong = copy.deepcopy(a)
                    wrong['evidence'][0][field] += '-other'
                    self.assertFalse(validate(wrong, index), field)
                wrong = copy.deepcopy(a)
                wrong['evidence'][0]['relationship_anchor']['start'] += 1
                self.assertFalse(validate(wrong, index))
                wrong = copy.deepcopy(a)
                wrong['qualifiers']['source_term'] = '父'
                self.assertFalse(validate(wrong, index))
                wrong = copy.deepcopy(a)
                e = wrong['evidence'][0]
                wrong['subject_person_id'], wrong['object_person_id'] = a['object_person_id'], a['subject_person_id']
                e['subject_person_mention_id'], e['object_person_mention_id'] = (
                    e['object_person_mention_id'], e['subject_person_mention_id'])
                self.assertFalse(validate(wrong, index))
        self.assertEqual(count, 9)

    def test_rekey_and_context(self):
        for a, index, validate in cases():
            with self.subTest(assertion=a['id']):
                moved, data = copy.deepcopy((a, index))
                evidence, = moved['evidence']
                _, paragraph = data[evidence['paragraph_id']]
                for role in ['subject', 'object']:
                    key = role + '_person_id'
                    for m in paragraph['mentions']:
                        if m.get('person_id') == moved[key]:
                            m['person_id'] = role + '-new-id'
                    moved[key] = role + '-new-id'
                self.assertTrue(validate(moved, data))
                # A changed passage is invalid even when the quote and anchors agree.
                paragraph['text'] += '。'
                evidence['quote'] = paragraph['text']
                self.assertFalse(validate(moved, data))
