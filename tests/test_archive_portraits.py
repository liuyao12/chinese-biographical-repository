import json
from pathlib import Path
import unittest

from scripts.archive_portraits import ROOT, archive, validate, valid_image
from scripts.export_portraits import selection, generated


class PortraitTest(unittest.TestCase):
    def test_projection(self):
        rows = json.loads((ROOT/'data/portraits.json').read_text(encoding='utf8'))
        for row in rows:
            validate(row)
        src = (ROOT/'assets/profile-emblem.js').read_text(encoding='utf8')
        self.assertEqual(src, generated(src,rows))
        selected = selection(rows)
        self.assertEqual(len(selected['qwt_zhw_3ki_AИ']['sources']), 3)
        self.assertIn('晚清攝影',selected['isp_zt5_brn_A']['credit'])
        with self.assertRaises(ValueError):
            selection([rows[2],rows[2]])

    def test_no_unlicensed_mirrors_or_repository_downloads(self):
        with self.assertRaises(ValueError):
            archive([], ROOT/'data',True,1,0)
        row = {'id':1,'license':'CC0','preview':'https://upload.wikimedia.org.example.com/wikipedia/commons/test.jpg'}
        with self.assertRaises(ValueError):
            validate(row)
        with self.assertRaises(ValueError):
            validate({'id':2,'license':'unknown'})
        self.assertFalse(valid_image(b'<html>not an image</html>'))
        self.assertFalse(valid_image(bytes.fromhex('ffd8ff001234')))
        self.assertTrue(valid_image(bytes.fromhex('ffd8ff001234ffd9')))
