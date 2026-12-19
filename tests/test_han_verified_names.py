from scripts.name_aliases import names_for_evidence
import unittest

from scripts.person_bundle import bundle, load_catalog


class HanVerifiedNamesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = load_catalog()

    def name(self, person_id):
        records = bundle(person_id, catalog=self.catalog)['name_components']
        return next(record for record in records if record['person_id'] == person_id)

    def test_guangwu_personal_name_and_courtesy_name_are_distinct(self):
        person_id = 'yqp_nlb_p1p_ACAOAAAAA'
        name = self.name(person_id)
        self.assertEqual(self.catalog[0][person_id]['label'], '劉秀')
        self.assertEqual((name['title'], name['surname'], name['ming'], names_for_evidence(name)['zi']),
                         ('光武皇帝', '劉', '秀', '文叔'))
        self.assertIn('劉秀', name['quote'])

    def test_xuandi_retains_previous_name_as_a_sourced_alias(self):
        name = self.name('yqp_nlb_p1p_ACAADAA')
        self.assertEqual(name['ming'], '詢')
        self.assertIn('初名病已', names_for_evidence(name).get('additional_names', []))
        self.assertTrue(any('故名病已' in ref['quote'] for ref in name['references']))

    def test_anonymous_empress_title_does_not_supply_a_given_name(self):
        name = self.name('uoo_3lo_4z0_AAA')
        self.assertEqual((name['surname'], name['ming'], name['title']),
                         ('竇', None, '章德皇后'))
        self.assertIn('諱某', name['quote'])
