import copy
import json
import unittest
from pathlib import Path

from scripts.epitaph_guanlong import validate


class GuanlongEpitaphTests(unittest.TestCase):
    def load(self, work):
        base = Path(__file__).resolve().parents[1] / 'corpus' / work
        chapter = json.loads((base / 'full.json').read_text())
        records = [json.loads((base / f'full-{kind}.json').read_text())
                   for kind in ('assertions', 'names')]
        return chapter, records, chapter['annotation']['epitaph_fact_binding']

    def test_published_readings(self):
        for work in ('inscription-dengcun-shangguan', 'epitaph-yongtai'):
            with self.subTest(work=work):
                validate(*self.load(work))

    def test_princess_grandfather_cannot_be_reassigned_as_father(self):
        chapter, records, binding = self.load('epitaph-yongtai')
        roles = binding['paragraphs'][0]['roles']
        roles['father'], roles['grandfather'] = roles['grandfather'], roles['father']
        with self.assertRaises(AssertionError):
            validate(chapter, records, binding)

    def test_transcription_cannot_be_promoted_to_stone_verification(self):
        chapter, records, binding = self.load('inscription-dengcun-shangguan')
        chapter = copy.deepcopy(chapter)
        chapter['source']['image_verified'] = True
        with self.assertRaises(AssertionError):
            validate(chapter, records, binding)
