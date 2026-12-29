import json
import unittest

from scripts.corpus_overlay import edited_inputs
from scripts.tang_ministers import INDEX, PUBLIC, ROOT, render


class TangMinisterTests(unittest.TestCase):
    def test_export(self):
        self.assertEqual(PUBLIC.read_text(), render())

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
