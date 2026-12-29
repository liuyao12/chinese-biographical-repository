import json
import unittest

from scripts.corpus_overlay import edited_inputs
from scripts.tang_ministers import INDEX, NOTES, PUBLIC, ROOT, render, parallel_readings


class TangMinisterTests(unittest.TestCase):
    def test_separate_accounts(self):
        rows = json.loads(INDEX.read_text())['rows']
        parallel_readings(rows)
        by_name = {r['name']:r for r in rows}
        self.assertIn('道茂', by_name['孫茂道']['studies']['X'])
        self.assertIn('茂道', by_name['孫茂道']['studies']['J'])
        self.assertNotIn('J', by_name['陸希聲']['studies'])
        self.assertNotEqual(by_name['蘇檢']['studies'], by_name['韋貽範']['studies'])
        by_name['孫茂道']['X'] = ['missing', []]
        with self.assertRaises(ValueError):
            parallel_readings(rows)

    def test_export(self):
        self.assertEqual(PUBLIC.read_text(), render())

    def test_missing_witness_note(self):
        rows = json.loads(INDEX.read_text())['rows']
        parallel_readings(rows)
        source = NOTES.read_text(encoding='utf-8')
        for name, witness in [('陸贄', 'J'), ('蕭寘', 'X')]:
            note = next(r for r in rows if r['name'] == name)['studies'][witness]
            with self.subTest(name=name), edited_inputs(ROOT):
                with open(NOTES, 'w', encoding='utf-8') as f:
                    f.write(source.replace(note, '', 1))
                with self.assertRaises(ValueError):
                    parallel_readings(rows)
            self.assertEqual(NOTES.read_text(encoding='utf-8'), source)
            parallel_readings(rows)

    def test_reject_dangling_citations(self):
        original = INDEX.read_bytes()
        for key in ('cell', 'paragraph', 'span', 'volume'):
            with self.subTest(key=key), edited_inputs(ROOT):
                data = json.loads(original)
                first = data['rows'][0]
                if key == 'cell':
                    first['cells'][0][1] += '-invalid'
                elif key == 'paragraph':
                    first['passages']['X'][0][4] += '-invalid'
                elif key == 'span':
                    first['X'][1][0][1] = 0
                else:
                    del data['volumes']['J51']
                with open(INDEX, 'w', encoding='utf-8') as f:
                    json.dump(data, f)
                with self.assertRaises(ValueError):
                    render()
            self.assertEqual(INDEX.read_bytes(), original)
