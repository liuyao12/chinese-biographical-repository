import copy
import json
import unittest
from pathlib import Path

from scripts.chuji_parentage import chuji_parentage_valid
from scripts.dou_dan import death_year_valid, validate_household
from scripts.person_bundle import validate_former_given_name

ROOT = Path(__file__).resolve().parents[1]


def data(name):
    return json.loads((ROOT / 'corpus' / (name + '.json')).read_text())


class ClanLinks(unittest.TestCase):
    def test_illness_and_burial_are_not_the_death_date(self):
        stem = 'epitaph-doudan/excerpts'
        c = data(stem)
        binding = c['annotation']['epitaph_fact_binding']
        rows = [data(stem + '-' + kind) for kind in ('life-events', 'names', 'addresses', 'assertions')]
        validate_household(c, rows, binding)
        death, = rows[0]['events']
        bad_date = copy.deepcopy(death['normalized_date'])
        bad_date['year'] = bad_date['era_year'] = 647
        self.assertFalse(death_year_valid(bad_date, {c['id']: c}))
        for month in ['二月', '八月']:
            death['date_expression'] = '廿二年' + month
            with self.assertRaises(AssertionError):
                validate_household(c, rows, binding)

    def test_adoption_requires_a_separate_birth_father(self):
        stem = 'suishu/066-clans'
        c = data(stem)
        paragraphs = {p['id']: (c['id'], p) for p in c['paragraphs']}
        links = data(stem + '-assertions')['assertions']
        adoption, = (r for r in links if r['predicate'] == 'adoptive_father')
        self.assertTrue(chuji_parentage_valid(adoption, paragraphs, links))
        q = adoption['qualifiers']
        for key in ['biological_father_assertion_id', 'paternal_uncle_assertion_id']:
            reduced = [r for r in links if r['id'] != q[key]]
            self.assertFalse(chuji_parentage_valid(adoption, paragraphs, reduced))
        q['source_term'] = '叔父子貞'
        self.assertFalse(chuji_parentage_valid(adoption, paragraphs, links))

    def test_both_names_must_refer_to_cheng(self):
        c = data('jiutangshu/068-clans')
        p = next(p for p in c['paragraphs'] if p['text'].startswith('程知節'))
        head = p['mentions'][0]
        name = dict(person_id=head['person_id'], surname='程', ming='知節', former_ming='咬金',
                    quote=p['text'], paragraph_id=p['id'])
        validate_former_given_name(name, p)
        next(m for m in p['mentions'] if m['surface'] == '咬金')['person_id'] = 'unrelated'
        with self.assertRaises(ValueError):
            validate_former_given_name(name, p)
