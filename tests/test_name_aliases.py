import unittest

from scripts.name_aliases import migrate_name_aliases, names_for_evidence, validate_alias_entries


class NameAliases(unittest.TestCase):
    def test_migration_preserves_alias_type_and_evidence(self):
        source = {'surname':'王', 'ming':'筠', 'zi':'元禮',
                  'zi_basis':{'anchor':'p1:m0'}, 'additional_names':['一字德柔','異稱'],
                  'quote':'筠字元禮，一字德柔。'}
        migrated = migrate_name_aliases(source)
        self.assertEqual(migrated['aliases'], [
            {'value':'元禮','type':'zi','basis':{'anchor':'p1:m0'}},
            {'value':'德柔','type':'zi','source_form':'一字德柔'},
            {'value':'異稱'},
        ])
        self.assertEqual(migrated['quote'], source['quote'])
        self.assertEqual(names_for_evidence(migrated), source)
        self.assertEqual(migrate_name_aliases(migrated), migrated)
        self.assertIsNone(validate_alias_entries(migrated))

    def test_rejects_mixed_fields_and_inconsistent_display_forms(self):
        with self.assertRaises(ValueError):
            validate_alias_entries({'zi':'元禮','aliases':[{'value':'元禮','type':'zi'}]})
        with self.assertRaises(ValueError):
            validate_alias_entries({'aliases':[{'value':'德柔','type':'hao','source_form':'一字德柔'}]})
