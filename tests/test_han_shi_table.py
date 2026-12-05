import json
import unittest
from pathlib import Path

from scripts.table_evidence import table_evidence_errors


ROOT = Path(__file__).resolve().parents[1]


class HanShiTableTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        table = json.loads((ROOT / 'data/historical-tables/hanshu-015-shi.json').read_text())
        cls.tables = {table['id']: table}
        records = json.loads((ROOT / 'corpus/hanshu/015-shi-assertions.json').read_text())
        cls.founder, cls.successor = records['assertions']

    def errors(self, assertion, evidence, predicate=None):
        return table_evidence_errors(
            evidence, self.tables, assertion['subject_person_id'],
            assertion['object_person_id'], predicate or assertion['predicate'],
        )

    def test_founder_parent_references_name_and_affiliation_cells(self):
        evidence, = self.founder['evidence']
        self.assertEqual(self.errors(self.founder, evidence), [])
        self.assertTrue(self.errors(self.founder, {
            **evidence, 'subject_mention_id': evidence['object_mention_id'],
        }))
        self.assertTrue(self.errors(self.founder, {
            **evidence, 'source_revision': 'other-revision',
        }))

    def test_younger_brother_is_not_father(self):
        evidence, = self.successor['evidence']
        self.assertEqual(self.errors(self.successor, evidence), [])
        self.assertTrue(self.errors(self.successor, {
            **evidence, 'relationship_layout': 'named_founder_with_parent_label',
        }, 'father'))
