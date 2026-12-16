"""Validate excerpts transcribed from a published inscription on a web page."""

import hashlib
import json
from pathlib import Path


KIND = 'published_web_inscription_excerpts'


def source_errors(chapter, root, works, books):
    try:
        source = chapter['source']
        witness = source['transcription_witness']
        assert witness['kind'] == KIND and witness['reported_transcription_author']
        assert witness['original_stone_or_rubbing_image_verified'] is False
        assert witness['excavation_publication_plate_verified'] is False and source['image_verified'] is False
        assert source['review_status'] == 'text_checked' and chapter['annotation']['human_reviewed'] is False
        assert source['revision_id'] is None and source['license_scope'] == 'classical_inscription_text_only'
        assert source['text_scope'] == 'partial_chapter' and not source.get('image_witnesses')
        assert works[chapter['work_id']]['work_type'] == 'single_epitaph'
        book = books[chapter['book_id']]
        assert book['unit_kind'] == 'editorial_single_text_container' and book['number'] is None
        if 'passage_fingerprints' in witness:
            assert 'capture_path' not in witness
            paragraphs = chapter['paragraphs']
            assert paragraphs and len(paragraphs) == len(witness['passage_fingerprints'])
            for paragraph, fingerprint in zip(paragraphs, witness['passage_fingerprints'], strict=True):
                location = paragraph['witness_locator']
                assert paragraph['text_layer'] == 'epitaph_as_modernly_transcribed'
                assert fingerprint['paragraph_id'] == paragraph['id']
                assert location['locus'] and fingerprint['locus'] == location['locus']
                assert fingerprint['sha256'] == location['selected_text_sha256']
                assert fingerprint['sha256'] == hashlib.sha256(paragraph['text'].encode()).hexdigest()
            return []
        directory = (Path(root) / 'source-evidence').resolve()
        path = (Path(root) / witness['capture_path']).resolve()
        assert path.is_relative_to(directory) and path.suffix == '.json'
        capture = json.loads(path.read_text(encoding='utf-8'))
        assert capture['url'] == source['permalink'] == source['url']
        assert capture['original_plate_examined'] is False and capture['original_stone_examined'] is False
        assert capture['scope'] == 'selected_classical_passages'
        assert capture['inscription_heading'] and capture['reported_source']
        assert capture['provider'] == source['provider'] and capture['accessed_on'] == source['accessed_on']
        assert chapter['paragraphs'] and len(capture['passages']) == len(chapter['paragraphs'])
        for p, excerpt in zip(chapter['paragraphs'], capture['passages']):
            assert p['text_layer'] == 'epitaph_as_modernly_transcribed'
            assert p['text'] == excerpt['text'] and p['witness_locator']['locus'] == excerpt['locator']
            assert p['witness_locator']['selected_text_sha256'] == excerpt['sha256']
            assert hashlib.sha256(p['text'].encode()).hexdigest() == excerpt['sha256']
        return []
    except (KeyError, ValueError, TypeError, OSError, AssertionError):
        return ['墓誌網頁節錄缺實際見證、逐段文字指紋，或誤稱已核圖版']


def facts_valid(chapter, records):
    """The culprit is recorded by the histories; preserve the inscription's lacuna."""
    try:
        head, narrative, family = chapter['paragraphs']
        subject = next(m for m in head['mentions'] if m['surface'] == '混' and m['start'] == 2)
        assert head['text'].startswith('君諱混，字子元，')
        assert '遂乃飲粒不？，聲泣相」繼。' in narrative['text'] and '亡父鴻，字彥鸞' in family['text']
        event_sets = {r['record_type']: r['events'] for r in records if 'events' in r}
        death, = event_sets['person_life_event_assertion_set']
        reburial, = event_sets['person_event_assertion_set']
        for event, typ, expression, month, day in (
            (death, 'death', '元象元年二月五日', 2, '五日'),
            (reburial, 'burial', '其年十一月五日庚申', 11, '五日'),
        ):
            assert event['event_type'] == typ and event['person_id'] == subject['person_id']
            assert event['date_expression'] == expression and event['normalized_date']['year'] == 538
            evidence, = event['evidence']
            assert evidence['paragraph_id'] == narrative['id'] and evidence['person_mention_id'] == subject['id']
            assert evidence['quote'] == narrative['text'] and evidence['context']['paragraph_id'] == head['id']
            parts = event['epitaph_date_parts']
            assert (parts['month'], parts['day']) == (month, 5)
            i = narrative['text'].index(expression)
            month_text = '二月' if month == 2 else '十一月'
            for key, string in (('month_anchor', month_text), ('day_anchor', day)):
                a = parts[key]
                assert a['paragraph_id'] == narrative['id'] and a['surface'] == string
                assert a['start'] == i + expression.index(string) and a['end'] == a['start'] + len(string)
        assert death['source_term'] == '奄至物故' and not death.get('death_agent')
        assert reburial['burial_kind'] == 'reburial' and reburial['burial_action_anchor']['surface'] == '遷窆'
        return True
    except (KeyError, ValueError, TypeError, StopIteration, AssertionError):
        return False


def validate_chongyun_household(chapter, records, binding):
    """Repeated 次子 does not determine an absolute rank or a birth mother."""
    p, = chapter['paragraphs']
    text = p['text']
    assert chapter['source']['transcription_witness']['kind'] == KIND
    assert binding['source_id'] == chapter['source_id'] and binding['paragraph_id'] == p['id']
    assert binding['paragraph_sha256'] == hashlib.sha256(text.encode()).hexdigest()
    assert binding['paragraph_sha256'] == 'b69d05437f1a31bf368bcbbc3f521114485fdc07a2c742cd53da46440034f330'
    head, courtesy, *others = p['mentions']
    assert head['surface'] == courtesy['surface'] == '崇允'
    assert head['person_id'] == courtesy['person_id'] and courtesy['start'] == 6
    marks = {m['surface']: m for m in [head, *others]}
    assert len(marks) == len(others) + 1 == len({m['person_id'] for m in marks.values()})
    for word, mark in marks.items():
        assert mark['start'] == text.index(word) and mark['end'] == mark['start'] + len(word)
    sets = {r['record_type']: r for r in records}
    assert len(sets) == len(records) == 3
    fathers = {'高祖德充': ('懷昱', '德充'), '曾祖懷昱': ('瓘', '懷昱'),
               '大父瓘': ('緒', '瓘'), '考緒': ('崇允', '緒'),
               '次子因': ('因', '崇允'), '次子固': ('固', '崇允')}
    for row in sets['person_assertion_set']['assertions']:
        child, parent = fathers.pop(row['qualifiers']['source_term'])
        assert row['predicate'] == 'father' and set(row['qualifiers']) == {'lineage', 'source_term'}
        ref, = row['evidence']
        assert ref['paragraph_id'] == p['id'] and ref['quote'] == text
        for role, word in [('subject', child), ('object', parent)]:
            assert row[role + '_person_id'] == marks[word]['person_id']
            assert ref[role + '_person_mention_id'] == marks[word]['id']
    assert not fathers
    names = {'崇允', '德充', '懷昱', '緒', '回', '因', '固'}
    for row in sets['person_name_component_set']['records']:
        word = row['ming']
        names.remove(word)
        assert row['person_id'] == marks[word]['person_id'] and word in row['quote']
        if word == '崇允':
            assert row['aliases'] == [dict(type='zi', value=word)]
            assert row['display_reading']['fields'] == dict(surname='薛')
        else:
            assert 'display_reading' not in row
    assert not names
    death, = sets['person_life_event_assertion_set']['events']
    age, = chapter['annotation']['age_assertions']
    for row in (death, age):
        ref, = row['evidence']
        assert row['person_id'] == head['person_id'] and ref['person_mention_id'] == head['id']
        assert ref['quote'] == text and ref['paragraph_id'] == p['id']
    assert death['event_type'] == 'death' and death['normalized_date']['year'] == 738
    assert death['date_expression'] == '開元廿六年十月五日' and death['source_term'] == '薨'
    parts = death['epitaph_date_parts']
    for key, number, term in [('month', 10, '十月'), ('day', 5, '五日')]:
        i = text.index(term)
        assert parts[key] == number
        assert parts[key + '_anchor'] == dict(paragraph_id=p['id'], start=i, end=i + len(term), surface=term)
    assert age['value'] == 55 and age['source_term'] == '享年五十有五'
    assert age['age_context']['life_event_id'] == death['id']


def validate_xue_household(chapter, records, binding):
    """Keep the two subjects' dates and the three ancestral clauses distinct."""
    p, = chapter['paragraphs']
    text = p['text']
    assert chapter['source']['transcription_witness']['kind'] == KIND
    assert binding['source_id'] == chapter['source_id'] and binding['paragraph_id'] == p['id']
    assert binding['paragraph_sha256'] == hashlib.sha256(text.encode()).hexdigest()
    assert binding['paragraph_sha256'] == 'cf1c821174d1681185d39361fbd1d89797b4e31c507bf9b02e47cd610749b561'
    first, courtesy, *others = p['mentions']
    assert first['surface'] == courtesy['surface'] == '崇简'
    assert first['person_id'] == courtesy['person_id'] and courtesy['start'] == 6
    marks = {m['surface']: m for m in [first, *others]}
    assert len(marks) == len(p['mentions']) - 1
    assert len({m['person_id'] for m in marks.values()}) == len(marks)
    for word, mark in marks.items():
        assert mark['start'] == text.index(word) and mark['end'] == mark['start'] + len(word)
    sets = {r['record_type']: r for r in records}
    assert len(sets) == len(records) == 5

    def evidence(row, word, other=None):
        ref, = row['evidence']
        assert ref['paragraph_id'] == p['id'] and ref['quote'] == text
        assert row['status'] == 'source_attested'
        if other is None:
            assert row['person_id'] == marks[word]['person_id']
            assert ref['person_mention_id'] == marks[word]['id']
        else:
            for role, value in [('subject', word), ('object', other)]:
                assert row[role + '_person_id'] == marks[value]['person_id']
                assert ref[role + '_person_mention_id'] == marks[value]['id']

    kin = {('father', '曾祖怀昱'): ('瓘', '怀昱'), ('father', '祖瓘'): ('绍', '瓘'),
           ('father', '考绍'): ('崇简', '绍'), ('spouse', '夫人太原武氏'): ('崇简', '武氏'),
           ('father', '故梁宣王三思之女'): ('武氏', '三思')}
    for row in sets['person_assertion_set']['assertions']:
        evidence(row, *kin.pop((row['predicate'], row['qualifiers']['source_term'])))
    assert not kin
    addresses = {'河东汾阴': '崇简', '太原': '武氏'}
    for row in sets['person_address_assertion_set']['assertions']:
        assert row['relation'] == 'biographical_origin' and row['place']['source_name'] == row['source_term']
        evidence(row, addresses.pop(row['source_term']))
    assert not addresses
    names = {'怀昱', '崇简', '三思', '和霑', '武氏'}
    for name in sets['person_name_component_set']['records']:
        word = name['ming'] or '武氏'
        names.remove(word)
        display = {'怀昱': dict(ming='懷昱', surname='薛'), '三思': dict(ming='三思', surname='武'),
                   '崇简': dict(ming='崇簡', zi='崇簡'), '武氏': dict(title='方城縣主')}
        if word in display:
            choice = name['display_reading']
            assert choice['fields'] == display[word] and choice['scope'] == 'this_record'
            assert choice['source_value'] == (name['ming'] or name['title'])
            assert choice['basis'] and choice['human_reviewed'] is False
            assert choice['status'] == 'editorial_provisional'
        else:
            assert 'display_reading' not in name
        assert name['person_id'] == marks[word]['person_id'] and word in name['quote']
        if word == '崇简':
            assert name['aliases'] == [{'type': 'zi', 'value': word}]
        if word == '武氏':
            assert name['surname'] == '武' and name['title'] == '方城县主'
    assert not names
    deaths = {'薨': ('崇简', '九月', '廿三日', 9, 23), '终': ('武氏', '三月', '四日', 3, 4)}
    for row in sets['person_life_event_assertion_set']['events']:
        word, month, day, m, d = deaths.pop(row['source_term'])
        evidence(row, word)
        assert row['event_type'] == 'death' and row['normalized_date']['year'] == 724
        expr = '开元十二年' + month + day
        assert expr == row['date_expression']
        start = text.index(expr + '，' + row['source_term'])
        assert row['source_anchor']['start'] == start + len(expr) + 1
        parts = row['epitaph_date_parts']
        assert (parts['month'], parts['day']) == (m, d)
        for key, value in [('month_anchor', month), ('day_anchor', day)]:
            i = start + expr.index(value)
            assert parts[key] == dict(paragraph_id=p['id'], start=i, end=i + len(value), surface=value)
    assert not deaths
    burial, = sets['person_event_assertion_set']['events']
    evidence(burial, '崇简')
    assert burial['event_type'] == 'burial' and burial['source_term'] == '窆'
    assert burial['date_expression'] == '十四年十一月廿八日'
    assert burial['normalized_date']['year'] == 726
    assert burial['normalized_date']['relative_year_reference']['era_expression'] == '开元十二年'
