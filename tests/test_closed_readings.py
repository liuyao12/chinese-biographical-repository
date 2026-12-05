import copy
import unittest

from scripts.closed_readings import report


class ClosedReadingTests(unittest.TestCase):
    def setUp(self):
        self.directory = {'works': [{
            'work_id': 'history', 'title': 'History', 'books': [
                {'book_id': 'first', 'title': 'First', 'citation_title': None},
                {'book_id': 'second', 'title': 'Second', 'citation_title': None},
            ],
        }]}
        self.chapter = {
            'work_id': 'history', 'book_id': 'first', 'source_id': 'witness',
            'source': {'text_scope': 'partial_chapter'},
            'paragraphs': [{'id': 'start'}, {'id': 'end'}],
        }
        self.receipt = {
            'work_id': 'history', 'book_id': 'first', 'source_id': 'witness',
            'chapter_id': 'selected-text', 'unit_id': 'first-biography',
            'kind': 'biography', 'paragraph_ids': ['start', 'end'],
            'focus_person_ids': ['subject'], 'reviewer': 'editor',
            'edition_boundary': 'One biography', 'human_reviewed': False,
            'unresolved': ['Death year unknown in this source.'],
        }

    def test_biography_counts_once_across_witnesses_without_closing_volume(self):
        other = dict(self.chapter, source_id='other')
        receipts = [self.receipt, dict(self.receipt, source_id='other', chapter_id='other-text')]
        inventory = {'work_id': 'history', 'book_id': 'first',
                     'unit_ids': ['first-biography', 'second-biography'],
                     'edition_boundary': 'The complete two-biography inventory.'}
        works = report(self.directory, receipts, {'selected-text': self.chapter, 'other-text': other},
                       biography_inventories=[inventory])['works']
        self.assertEqual(works[0]['closed_percent'], 0)
        self.assertEqual(works[0]['closed_biographies'], 1)
        self.assertEqual(works[0]['units'][0]['closed_biography_percent'], 50)
        self.assertEqual(works[0]['units'][1]['status'], 'untracked')

    def test_full_volume_requires_whole_witness(self):
        receipt = dict(self.receipt, kind='volume', unit_id='first')
        with self.assertRaisesRegex(ValueError, 'requires the full text'):
            report(self.directory, [receipt], {'selected-text': self.chapter})
        chapter = copy.deepcopy(self.chapter)
        chapter['source']['text_scope'] = 'chapter'
        row = report(self.directory, [receipt], {'selected-text': chapter})['works'][0]
        self.assertEqual((row['closed_units'], row['closed_percent']), (1, 50))

    def test_rejects_wrong_paragraph_order(self):
        wrong = dict(self.receipt, paragraph_ids=['end', 'start'])
        with self.assertRaisesRegex(ValueError, 'Non-contiguous'):
            report(self.directory, [wrong], {'selected-text': self.chapter})
