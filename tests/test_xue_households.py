import copy
import json
from pathlib import Path
import unittest

from scripts.epitaph_family_facts import errors
from scripts.person_bundle import validate_courtesy_name

ROOT = Path(__file__).resolve().parents[1]


def household(key):
    files = (ROOT / 'corpus' / ('epitaph-xue' + key)).glob('*.json')
    docs = [json.loads(f.read_text(encoding='utf8')) for f in files]
    doc, = [d for d in docs if d['record_type'] == 'marked_chapter']
    return {doc['id']: doc}, docs


class XueHouseholds(unittest.TestCase):
    def test_two_anchors_for_the_same_name(self):
        for key in ('chongjian', 'chongyun'):
            chapters, docs = household(key)
            self.assertEqual(errors(chapters, docs), [])
            p = copy.deepcopy(next(iter(chapters.values()))['paragraphs'][0])
            names, = [d['records'] for d in docs if d['record_type'] == 'person_name_component_set']
            name, = [n for n in names if n.get('aliases')]
            validate_courtesy_name(name, p)
            p['mentions'].pop(1)
            with self.assertRaises(ValueError):
                validate_courtesy_name(name, p)

    def test_spouses_cannot_exchange_deaths_or_burial_year(self):
        chapters, docs = household('chongjian')
        deaths, = [d['events'] for d in docs if d['record_type'] == 'person_life_event_assertion_set']
        deaths[1]['person_id'] = deaths[0]['person_id']
        self.assertTrue(errors(chapters, docs))
        chapters, docs = household('chongjian')
        events, = [d['events'] for d in docs if d['record_type'] == 'person_event_assertion_set']
        events[0]['normalized_date']['year'] = 724
        self.assertTrue(errors(chapters, docs))

    def test_repeated_ci_does_not_specify_absolute_rank(self):
        chapters, docs = household('chongyun')
        relations, = [d['assertions'] for d in docs if d['record_type'] == 'person_assertion_set']
        relations[-1]['qualifiers']['birth_order'] = 2
        self.assertTrue(errors(chapters, docs))
