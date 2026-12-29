import json
import unittest

from scripts.corpus_overlay import edited_inputs
from scripts.song_ministers import INDEX, NOTES, PUBLIC, ROOT, export, read, render


class SongMinisterTests(unittest.TestCase):
    def test_roster_and_readings(self):
        data = export()
        self.assertEqual(PUBLIC.read_text(encoding='utf-8'), render(data))
        self.assertEqual(len(data['annual']), 317)
        rows = {r['name']: r for r in data['roster']}
        self.assertEqual(len(rows), 133)
        self.assertEqual({n for n,r in rows.items() if 'study' in r},
                         {'范質', '王溥', '魏仁浦', '趙普'})
        self.assertEqual(rows['王珪']['candidates'], [312])
        self.assertEqual(rows['李綱']['candidates'], [358, 359])
        self.assertEqual(rows['洪適']['attached'], 373)
        self.assertEqual(rows['沈義倫']['lookup'], '沈倫')
        self.assertNotIn(988, rows['呂蒙正']['years'])
        self.assertIn('210:112', rows['呂蒙正']['compare'])
        self.assertEqual({r['name'] for r in data['extra']},
                         {'李庭芝', '陸秀夫', '賈餘慶', '范仲淹'})
        self.assertTrue(all(not r['years'] for r in data['extra']))

    def test_invalid_references(self):
        for field in ('volume', 'source', 'family', 'sequence', 'reference'):
            path = INDEX if field in ('sequence', 'reference') else NOTES
            with self.subTest(field=field), edited_inputs(ROOT):
                record = read(path)
                if field == 'sequence':
                    del record['annual'][3]
                elif field == 'reference':
                    record['extra'][1]['compare'].append('999:1')
                elif field == 'volume':
                    record['studies'][0]['volume'] = 256
                elif field == 'source':
                    record['studies'][0]['sources'].append('absent')
                else:
                    record['studies'][0]['family'][0] = 30
                with open(path, 'w', encoding='utf-8') as stream:
                    json.dump(record, stream)
                with self.assertRaises(ValueError):
                    export()
        self.assertEqual(PUBLIC.read_text(encoding='utf-8'), render(export()))
