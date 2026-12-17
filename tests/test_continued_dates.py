"""Dates must stay attached to the correct witness and individual."""
import copy
import json
import unittest
from pathlib import Path

from scripts.continued_dates import valid
from scripts.continued_epitaphs import validate_household


CORPUS = Path(__file__).resolve().parents[1] / 'corpus'


def data(name):
    return json.loads((CORPUS / (name + '.json')).read_text(encoding='utf-8'))


class ContinuedDates(unittest.TestCase):
    def test_annal_actor_and_date(self):
        stem = 'jinshu/004-continued'
        chapter = data(stem)
        chapters = {chapter['id']: chapter}
        first, second = data(stem + '-life-events')['events']
        for event in (first, second):
            self.assertTrue(valid(event['normalized_date'], event, chapters))
            self.assertEqual(event['date_expression'], '四月癸巳')
            self.assertEqual(event['normalized_date']['year'], 300)
        changed = copy.deepcopy(first)
        changed['person_id'] = second['person_id']
        self.assertFalse(valid(changed['normalized_date'], changed, chapters))
        changed = copy.deepcopy(first)
        changed['date_expression'] = '四月辛卯'
        self.assertFalse(valid(changed['normalized_date'], changed, chapters))

    def test_parallel_annal_is_required(self):
        stem = 'jinshu/034-continued'
        chapters = {c['id']: c for c in (data(stem), data('jinshu/003-continued'))}
        event, = data(stem + '-life-events')['events']
        self.assertTrue(valid(event['normalized_date'], event, chapters))
        chapters.pop('c-jinshu-003-continued')
        self.assertFalse(valid(event['normalized_date'], event, chapters))

    def test_burial_does_not_date_death(self):
        for slug, death, burial in [('litiao', 564, 565), ('douluxian', 610, 613)]:
            stem = 'epitaph-' + slug + '/excerpts'
            chapter = data(stem)
            facts = [data(stem + suffix) for suffix in ('-assertions', '-addresses', '-life-events', '-names')]
            binding = chapter['annotation']['epitaph_fact_binding']
            validate_household(chapter, facts, binding)
            event, = facts[2]['events']
            self.assertEqual(event['normalized_date']['year'], death)
            event['normalized_date']['year'] = burial
            with self.assertRaises(AssertionError):
                validate_household(chapter, facts, binding)
