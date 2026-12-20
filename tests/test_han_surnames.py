import unittest
from pathlib import Path

from scripts.person_bundle import bundle, load_catalog
from scripts.table_evidence import validate_sibling_surname


ROOT = Path(__file__).resolve().parents[1]


class HanSurnamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = load_catalog(ROOT)

    def name(self, person_id):
        return next(
            record for record in bundle(person_id, catalog=self.catalog)['name_components']
            if record.get('id', '').startswith('nc-han-surname-')
        )

    def test_patronymic_and_birth_clan_are_structured(self):
        parent = self.name('yqp_nlb_p1p_ACAOAAAA')
        self.assertEqual((parent['surname'], parent['ming']), ('劉', '欽'))
        self.assertTrue(any(ref.get('assertion_id') for ref in parent['references']))
        consort = self.name('j6o_yei_mtu')
        self.assertEqual((consort['surname'], consort['ming'], consort['title']),
                         ('賈', None, '貴人'))

    def test_table_brother_uses_its_own_name_and_verified_surname(self):
        name = self.name('wmi_5k6_add')
        self.assertEqual((name['surname'], name['ming']), ('劉', '霸'))
        names = [self.name('yqp_nlb_p1p_ABFAAAAABA')]
        relations = [record for group in self.catalog[1]
                     if group.get('record_type') == 'person_assertion_set'
                     for record in group['assertions']]
        modified = {**name, 'surname': '王'}
        with self.assertRaises(ValueError):
            validate_sibling_surname(modified, names, relations, ROOT)
