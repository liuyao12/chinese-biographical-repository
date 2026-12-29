"""Dates must stay attached to the correct witness and individual."""
import copy
import json
import unittest
from pathlib import Path

from scripts.continued_dates import death_bound_errors, valid
from scripts.continued_epitaphs import validate_household


CORPUS = Path(__file__).resolve().parents[1] / 'corpus'


def data(name):
    return json.loads((CORPUS / (name + '.json')).read_text(encoding='utf-8'))


class ContinuedDates(unittest.TestCase):
    def test_doulu_deaths_are_witness_specific(self):
        for name, year, age in [('douluqinwang', 709, 86), ('doulu-guifei', 740, 79)]:
            stem = 'epitaph-' + name + '/excerpts'
            chapter = data(stem)
            chapters = {chapter['id']: chapter}
            event, = data(stem + '-life-events')['events']
            nd = event['normalized_date']
            self.assertEqual(year, nd['year'])
            record, = chapter['annotation']['age_assertions']
            self.assertEqual(record['value'], age)
            self.assertEqual(record['age_context']['life_event_id'],event['id'])
            self.assertNotIn('birth_year_derivation',record)
            self.assertTrue(valid(nd, event, chapters))
            self.assertFalse(valid(dict(nd, year=year + 1), event, chapters))

    def test_dugu_tongli_and_wife_have_separate_dates(self):
        stem = 'quantangwen/393-households'
        chapter = data(stem)
        chapters = {chapter['id']: chapter}
        events = data(stem + '-life-events')['events']
        self.assertEqual({(743, '二年七月七日'), (758, '明年歲在戊戌七月二十四日')},
                         {(e['normalized_date']['year'], e['date_expression']) for e in events})
        for event in events:
            self.assertTrue(valid(event['normalized_date'], event, chapters))
        self.assertFalse(valid(events[0]['normalized_date'], events[1], chapters))

    def test_chu_liang_year_depends_on_sons_mourning(self):
        stem = 'jiutangshu/072-continued'
        bio, son = data(stem), data('jiutangshu/080-kinship')
        chapters = {c['id']: c for c in (bio, son)}
        event, = [e for e in data(stem + '-life-events')['events']
                  if e['person_id'] == 'xke_dj3_6ba_AAAAAABAAAA']
        date = event['normalized_date']
        self.assertEqual((647, 'year'), (date['year'], date['precision']))
        self.assertTrue(valid(date, event, chapters))
        row = son['paragraphs'][0]
        row['text'] = row['text'].replace('丁父憂', '丁母憂')
        self.assertFalse(valid(date, event, chapters))

    def test_lu_lady_death_and_prospective_burial(self):
        stem = 'quantangwen/360-kinship'
        chapter = data(stem)
        event, = data(stem + '-life-events')['events']
        date = event['normalized_date']
        self.assertEqual((744, '天寶三載五月五日'), (date['year'], event['date_expression']))
        self.assertTrue(valid(date, event, {chapter['id']: chapter}))
        event['date_expression'] = '三十日庚申'
        self.assertFalse(valid(date, event, {chapter['id']: chapter}))

    def test_cui_shi_death_uses_parallel_year_only(self):
        stem = 'xintangshu/099-boling'
        bio, annal = data(stem), data('zizhitongjian/210-boling')
        chapters = {c['id']: c for c in (bio, annal)}
        event, = data(stem + '-life-events')['events']
        date = event['normalized_date']
        self.assertEqual((713, 'year'), (date['year'], date['precision']))
        self.assertTrue(valid(date, event, chapters))
        annal['paragraphs'][0]['text'] = annal['paragraphs'][0]['text'].replace('開元元年', '開元二年')
        self.assertFalse(valid(date, event, chapters))

    def test_early_death_needs_the_grant_biography_and_parallel_annal(self):
        annal = data('jiutangshu/001-xuanwu')
        bio = data('jiutangshu/064-guanlong')
        executions = data('zizhitongjian/191-xuanwu')
        titles = data('jiutangshu/001-xuanwu-titles')
        chapters = {c['id']: c for c in (annal, bio, executions)}
        bound, = annal['annotation']['death_bounds']
        self.assertEqual([], death_bound_errors(chapters, [titles]))
        for key, value in [('not_before',619), ('not_after',625), ('person_id','other'),
                           ('status','source_event'), ('biography_mention_id','other'),
                           ('lower_event_id',titles['holdings'][0]['id'])]:
            annal['annotation']['death_bounds'] = [dict(bound, **{key:value})]
            self.assertTrue(death_bound_errors(chapters, [titles]), key)
        annal['annotation']['death_bounds'] = [bound]
        executions['paragraphs'][3]['text'] += '承宗'
        self.assertTrue(death_bound_errors(chapters, [titles]))

    def test_xuanwu_execution_applies_only_to_the_named_sons(self):
        stem = 'zizhitongjian/191-xuanwu'
        ch = data(stem)
        chapters = {ch['id']: ch}
        events = data(stem + '-life-events')['events']
        marks = {m['person_id']: m for m in ch['paragraphs'][3]['mentions']}
        self.assertEqual(len(events), 10)
        self.assertEqual({marks[e['person_id']]['surface'] for e in events},
                         set('承道 承德 承訓 承明 承義 承業 承鸞 承獎 承裕 承度'.split()))
        for e in events:
            self.assertTrue(valid(e['normalized_date'], e, chapters))
            self.assertEqual((626, '六月庚申'), (e['normalized_date']['year'], e['date_expression']))
        for index in (0, 1, 2, 4):
            changed = copy.deepcopy(ch)
            changed['paragraphs'][index]['text'] += '甲'
            self.assertFalse(valid(events[0]['normalized_date'], events[0], {ch['id']: changed}))
        for m in marks.values():
            if m['surface'] in ('建成', '元吉'):
                e = copy.deepcopy(events[0])
                e['person_id'] = m['person_id']
                for evidence in (e['evidence'], e['normalized_date']['evidence']):
                    evidence[0]['person_mention_id'] = m['id']
                self.assertFalse(valid(e['normalized_date'], e, chapters))
        jc = data('jiutangshu/064-guanlong')
        early, = [p for p in jc['paragraphs'] if '太原王承宗早卒' in p['text']]
        eldest, = [m['person_id'] for m in early['mentions'] if '承宗' in m['surface']]
        self.assertNotIn(eldest, {e['person_id'] for e in events})

    def test_annal_actor_and_date(self):
        stem = 'jinshu/004-continued'
        chapter = data(stem)
        chapters = {chapter['id']: chapter}
        first, second = data(stem + '-life-events')['events']
        for event in (first, second):
            self.assertTrue(valid(event['normalized_date'], event, chapters))
            self.assertEqual(event['date_expression'], '四月癸巳')
            self.assertEqual(event['normalized_date']['year'], 300)
        changed = copy.deepcopy(first)
        changed['person_id'] = second['person_id']
        self.assertFalse(valid(changed['normalized_date'], changed, chapters))
        changed = copy.deepcopy(first)
        changed['date_expression'] = '四月辛卯'
        self.assertFalse(valid(changed['normalized_date'], changed, chapters))

    def test_parallel_annal_is_required(self):
        stem = 'jinshu/034-continued'
        chapters = {c['id']: c for c in (data(stem), data('jinshu/003-continued'))}
        event, = data(stem + '-life-events')['events']
        self.assertTrue(valid(event['normalized_date'], event, chapters))
        chapters.pop('c-jinshu-003-continued')
        self.assertFalse(valid(event['normalized_date'], event, chapters))

    def test_burial_does_not_date_death(self):
        for slug, death, burial in [('litiao', 564, 565), ('douluxian', 610, 613)]:
            stem = 'epitaph-' + slug + '/excerpts'
            chapter = data(stem)
            facts = [data(stem + suffix) for suffix in ('-assertions', '-addresses', '-life-events', '-names')]
            binding = chapter['annotation']['epitaph_fact_binding']
            validate_household(chapter, facts, binding)
            event, = facts[2]['events']
            self.assertEqual(event['normalized_date']['year'], death)
            event['normalized_date']['year'] = burial
            with self.assertRaises(AssertionError):
                validate_household(chapter, facts, binding)
