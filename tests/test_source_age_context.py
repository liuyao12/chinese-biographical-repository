# coding: utf-8
import copy
import json
import unittest
from pathlib import Path
from scripts.age_context import age_context_valid, birth_year_derivation_valid

ROOT = Path(__file__).resolve().parents[1]

class SourceAgeContext(unittest.TestCase):
    def setUp(self):
        self.chapter = json.loads((ROOT / 'corpus/jinshu/076-wangbiaozhi.json').read_text())
        self.ages = {a['value']: a for a in self.chapter['annotation']['age_assertions']}
        self.events = {e['id']: e for e in json.loads((ROOT / 'corpus/jinshu/076-wangbiaozhi-life-events.json').read_text())['events']}

    def test_twenty_is_lifetime_age_and_seventy_three_links_actual_death(self):
        self.assertEqual(self.ages[20]['age_context'], {'kind': 'during_life'})
        age = self.ages[73]
        self.assertTrue(age_context_valid(age, self.events))
        self.assertEqual(self.events[age['age_context']['life_event_id']]['normalized_date']['year'], 377)
        self.assertIsNone(age['birth_year'])

    def test_lifetime_age_cannot_be_attached_to_a_later_death_paragraph(self):
        age = copy.deepcopy(self.ages[20])
        age['age_context'] = copy.deepcopy(self.ages[73]['age_context'])
        self.assertFalse(age_context_valid(age, self.events))

    def test_another_person_or_changed_quote_cannot_supply_death_age(self):
        age = copy.deepcopy(self.ages[73])
        age['person_id'] = 'other-person'
        self.assertFalse(age_context_valid(age, self.events))
        age = copy.deepcopy(self.ages[73])
        age['evidence'][0]['quote'] = '別段報齡'
        self.assertFalse(age_context_valid(age, self.events))

    def test_missing_event_and_birth_event_are_not_death_anchors(self):
        age = copy.deepcopy(self.ages[73])
        self.assertFalse(age_context_valid(age, {}))
        events = copy.deepcopy(self.events)
        events[age['age_context']['life_event_id']]['event_type'] = 'birth'
        self.assertFalse(age_context_valid(age, events))
        self.assertFalse(age_context_valid(dict(age_context={'kind': 'during_life', 'life_event_id': 'x'}), events))

    def test_over_ten_is_open_bound_and_cannot_supply_a_birth_year(self):
        age = self.ages[None]
        self.assertEqual(age['source_term'], '年出十歲')
        self.assertEqual(age['bounds'], {'lower': 10, 'lower_inclusive': False, 'upper': None, 'upper_inclusive': None})
        self.assertIsNone(age['birth_year'])
        self.assertNotIn('normalized_date', age)

    def test_epitaph_derivation_uses_the_linked_chinese_civil_death_year(self):
        for slug, year in [('changle', 621), ('duanjianbi', 617), ('wenan', 623)]:
            with self.subTest(inscription=slug):
                prefix = ROOT / f'corpus/epitaph-{slug}'
                chapter = json.loads((prefix / 'excerpts.json').read_text())
                age, = chapter['annotation']['age_assertions']
                death, = json.loads((prefix / 'excerpts-life-events.json').read_text())['events']
                events = {death['id']: death}
                self.assertEqual(age['birth_year_derivation']['year'], year)
                self.assertIsNone(age['birth_year'])
                self.assertTrue(birth_year_derivation_valid(age, events))
                malformed = copy.deepcopy(age)
                malformed['birth_year_derivation']['year'] -= 1
                self.assertFalse(birth_year_derivation_valid(malformed, events))
                self.assertFalse(birth_year_derivation_valid(dict(age, reporting_status='qualified_report'), events))
                unrelated = dict(death, person_id='other')
                self.assertFalse(birth_year_derivation_valid(age, {death['id']: unrelated}))
                gregorian = dict(death, normalized_date=dict(death['normalized_date'], calendar='gregorian'))
                self.assertFalse(birth_year_derivation_valid(age, {death['id']: gregorian}))
                gregorian['chinese_civil_year'] = death['normalized_date']
                self.assertTrue(birth_year_derivation_valid(age, {death['id']: gregorian}))

    def test_derivation_across_the_bce_ce_boundary(self):
        path = ROOT / 'corpus/epitaph-changle'
        age, = json.loads((path / 'excerpts.json').read_text())['annotation']['age_assertions']
        death, = json.loads((path / 'excerpts-life-events.json').read_text())['events']
        death['normalized_date'].update(era='CE', era_year=1, year=1)
        age['value'] = 2
        age['birth_year_derivation']['year'] = 0  # 1 BCE in astronomical numbering.
        self.assertTrue(birth_year_derivation_valid(age, {death['id']: death}))

if __name__ == '__main__':
    unittest.main()
