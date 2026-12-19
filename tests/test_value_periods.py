import unittest
from scripts.name_aliases import validate_alias_entries, migrate_name_aliases


class ValuePeriods(unittest.TestCase):
    def setUp(self):
        self.record = dict(id='r', person_id='p', chapter_id='c', paragraph_id='c:p001',
                           quote='元年更名乙，字丙', ming='乙', zi='丙')
        self.period = dict(id='r-start', field='ming', value='乙', source_term='元年',
                           basis='測試紀年', status='editorial_provisional',
                           human_reviewed=False, **{'from': -1, 'to': 1})

    def test_migration_preserves_independent_intervals_and_unknown_bounds(self):
        alias = dict(self.period, id='alias', field='zi', value='丙', to=None)
        earlier = dict(self.period, id='earlier', **{'from': None, 'to': -5})
        record = dict(self.record, value_periods=[self.period, alias, earlier])
        validate_alias_entries(record)
        migrated = migrate_name_aliases(record)
        validate_alias_entries(migrated)
        self.assertEqual(migrated['value_periods'], record['value_periods'])

    def test_rejects_another_value_unsupported_date_or_impossible_period(self):
        for update in [{'value':'丙'}, {'field':'surname'}, {'field':'zi'}, {'source_term':'二年'},
                       {'from':True}, {'from':0}, {'to':-1}, {'from':None,'to':None},
                       {'basis':''}, {'id':''}, {'human_reviewed':'false'}]:
            with self.subTest(update=update), self.assertRaises(ValueError):
                validate_alias_entries(dict(self.record,value_periods=[dict(self.period,**update)]))
        with self.assertRaises(ValueError):
            validate_alias_entries(dict(self.record,value_periods=[self.period,self.period]))
