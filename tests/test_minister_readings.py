import json
import unittest

from scripts.corpus_overlay import edited_inputs
from scripts.minister_readings import LEDGER, ROOT, export, render


class MinisterReadingsTests(unittest.TestCase):
    def test_readings_keep_scope_and_identity(self):
        self.assertEqual(render(), (ROOT / 'assets/minister-data.js').read_text())
        rows = {s['unit']: s for s in export()['studies']}
        self.assertEqual(rows['gao-jiong']['kind'], 'excerpt')
        self.assertEqual(rows['chen-shuda']['focus_role'], 'father')
        self.assertEqual(rows['dou-wei']['focus_role'], 'subject')
        self.assertIn('林伯', rows['shi-jian']['label'])

    def test_rejects_shifted_ranges_and_swapped_table_cells(self):
        path = ROOT / LEDGER
        original = path.read_bytes()
        for change in ('offset', 'cell'):
            with self.subTest(change=change), edited_inputs(ROOT):
                ledger = json.loads(original)
                studies = {r['unit_id']: r['minister_study'] for r in ledger['readings']
                           if 'minister_study' in r}
                if change == 'offset':
                    studies['dou-wei']['findings'][0]['evidence'][0]['end'] -= 1
                else:
                    for key in ('cell_id', 'table_id'):
                        studies['dou-wei'][key] = studies['pei-ji'][key]
                with open(path, 'w', encoding='utf-8') as private:
                    json.dump(ledger, private, ensure_ascii=False)
                with self.assertRaisesRegex(ValueError, 'dou-wei#origin|families'):
                    export()
            self.assertEqual(path.read_bytes(), original)
