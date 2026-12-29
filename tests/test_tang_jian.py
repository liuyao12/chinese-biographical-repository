import json
import unittest
from pathlib import Path

from scripts.epitaph_family_facts import errors
from scripts.tang_jian import CHAPTER


class TangJianEpitaph(unittest.TestCase):
    def setUp(self):
        directory = Path(__file__).resolve().parents[1] / 'corpus' / 'epitaph-tangjian'

        def load(suffix=''):
            return json.loads((directory / ('excerpts' + suffix + '.json')).read_text(encoding='utf-8'))

        self.chapter = load()
        self.rows = [load('-' + kind) for kind in ('assertions', 'names', 'addresses', 'life-events')]
        self.assertEqual(self.errors(), [])

    def errors(self):
        return errors({CHAPTER: self.chapter}, self.rows)

    def test_burial_date_cannot_replace_death(self):
        death, = self.rows[-1]['events']
        death['date_expression'] = '其年十一月二十四日'
        self.assertTrue(self.errors())

    def test_reject_ancestral_generation_swap(self):
        a, b = self.rows[0]['assertions'][:2]
        a['object_person_id'], b['object_person_id'] = b['object_person_id'], a['object_person_id']
        self.assertTrue(self.errors())

    def test_reject_exclusive_age_derivation(self):
        age, = self.chapter['annotation']['age_assertions']
        age['birth_year_derivation'] = {'year': 578}
        self.assertTrue(self.errors())
