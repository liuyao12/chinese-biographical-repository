"""以固定表格核查親屬、姓名與稱號紀年；不重建或改寫原表。"""
import json
import re
from pathlib import Path


def calendar_rule_attested(reference, rule, word):
    quote = reference.get('quote', '')
    if reference.get('scope') != 'received_calendar_rule' or not isinstance(quote, str):
        return False
    if word in quote:
        return True
    # The received calendar chapter describes Qin's tenth month and Han's
    # continuation directly; it need not use the later gloss's word 建亥.
    commit = reference.get('source_commit', '')
    return (rule == 'han_tenth_month_before_taichu'
            and '以十月' in quote and '故襲秦正朔' in quote
            and reference.get('text_layer') == 'received_text_with_page_markers'
            and re.fullmatch('[0-9a-f]{40}', commit) is not None
            and commit in reference.get('url', '')
            and re.fullmatch('[0-9a-f]{40}', reference.get('source_blob', '')) is not None
            and reference.get('image_verified') is False)


def load_tables(root):
    root = Path(root)
    index = root / 'data/historical-tables/index.json'
    if not index.exists():
        return {}
    tables = {}
    directory = index.parent.resolve()
    for item in json.loads(index.read_text())['tables']:
        path = (root / item['path']).resolve()
        if path.parent != directory or path.name != item['id'] + '.json':
            raise ValueError('表格證據路徑與索引不符')
        table = json.loads(path.read_text())
        if table['id'] != item['id'] or table['id'] in tables:
            raise ValueError('表格證據ID與索引不符或重複')
        tables[table['id']] = table
    return tables


def table_cell(table, cell_id):
    return next((cell for fragment in table['fragments']
                 for row in fragment['rows'] for cell in row['cells']
                 if cell['id'] == cell_id), None)


def table_evidence_errors(evidence, tables, subject, object_id, predicate=None):
    if evidence.get('relationship_layout') == 'tang_genealogy_columns':
        if __package__:
            from .tang_genealogy import genealogy_errors
        else:
            from tang_genealogy import genealogy_errors
        return genealogy_errors(evidence, tables, subject, object_id, predicate)
    if evidence.get('relationship_layout') == 'founder_generation_column':
        return founder_generation_errors(evidence, tables, subject, object_id, predicate)
    if evidence.get('relationship_layout') == 'named_founder_with_parent_label':
        return named_founder_parent_errors(evidence, tables, subject, object_id, predicate)
    if 'subject_table_cell_id' in evidence or 'relationship_layout' in evidence:
        return first_holder_parent_errors(evidence, tables, subject, object_id, predicate)
    table = tables.get(evidence.get('table_id'))
    if not table:
        return ['親屬表格證據不存在']
    source = table['source']
    errors = []
    if (evidence.get('kind') != 'table_cell' or 'paragraph_id' in evidence
            or any(evidence.get(key) != source.get(source_key)
                   for key, source_key in [('work_id', 'work_id'), ('book_id', 'book_id'),
                                           ('chapter_id', 'chapter_id'), ('source_id', 'id'),
                                           ('source_revision', 'revision')])):
        errors.append('親屬表格證據來源或固定修訂不符')
    cell = table_cell(table, evidence.get('table_cell_id'))
    if not cell or not evidence.get('quote') or evidence['quote'] != cell['text']:
        return errors + ['親屬表格引句須完整對應原格']
    mentions = {m['id']: m for m in cell.get('person_mentions', [])}
    for key, pid in [('subject_mention_id', subject), ('object_mention_id', object_id)]:
        mention = mentions.get(evidence.get(key))
        if (not mention or mention.get('person_id') != pid
                or not isinstance(mention.get('start'), int) or not isinstance(mention.get('end'), int)
                or not 0 <= mention['start'] < mention['end'] <= len(cell['text'])
                or cell['text'][mention['start']:mention['end']] != mention.get('surface')):
            errors.append('親屬表格端點須有相符的逐人錨點')
            break
    return errors


def named_founder_parent_errors(evidence, tables, subject, parent, predicate):
    """Read a named founder and an explicit parent in adjacent source cells."""
    table = tables.get(evidence.get('table_id'))
    source = table['source'] if table else {}
    coordinates = {'work_id': 'work_id', 'book_id': 'book_id', 'chapter_id': 'chapter_id',
                   'source_id': 'id', 'source_revision': 'revision'}
    if (not table or evidence.get('kind') != 'table_cell' or predicate != 'father'
            or subject == parent or 'paragraph_id' in evidence
            or any(evidence.get(k) != source.get(v) for k, v in coordinates.items())):
        return ['始封者的父親須引用同一固定表格見證']
    for fragment in table['fragments']:
        header = fragment['source_header']
        if len(header) < 2 or header[0] not in ('號謚名', '號謚姓名') or header[1] != '屬':
            continue
        for row in fragment['rows']:
            if len(row['cells']) < 2:
                continue
            first, second = row['cells'][:2]
            if (first['id'] != evidence.get('subject_table_cell_id')
                    or second['id'] != evidence.get('table_cell_id')):
                continue
            if (first['column'] != 0 or second['column'] != 1
                    or first['text'] != evidence.get('subject_quote')
                    or second['text'] != evidence.get('quote')):
                return ['原列姓名與所屬兩格引句不符']
            child = next((m for m in first['person_mentions']
                          if m['id'] == evidence.get('subject_mention_id')), None)
            father = next((m for m in second['person_mentions']
                           if m['id'] == evidence.get('object_mention_id')), None)
            if (child and father and child['person_id'] == subject and father['person_id'] == parent
                    and 0 < child['start'] < child['end'] == len(first['text'])
                    and first['text'][child['start']:child['end']] == child['surface']
                    and first['text'][child['start'] - 1] in '侯矦'
                    and father['start'] == 0 and father['end'] == len(father['surface'])
                    and second['text'] == father['surface'] + '子。'):
                return []
            return ['始封者姓名及明示父親須各有同人的字位錨點']
    return ['親屬證據須用同列的始封者姓名與所屬兩格']


def table_name_component_errors(name, tables):
    """姓名組件須引用同人的固定年表格及原名錨點。"""
    table = tables.get(name.get('table_id'))
    if not table:
        return ['姓名組件表格不存在']
    source = table['source']
    errors = []
    if ('paragraph_id' in name or name.get('kind') != 'table_cell'
            or any(name.get(key) != source.get(source_key) for key, source_key in
                   [('work_id','work_id'), ('book_id','book_id'), ('chapter_id','chapter_id'),
                    ('source_id','id'), ('source_revision','revision')])):
        errors.append('姓名組件表格來源或固定修訂不符')
    cell = table_cell(table, name.get('table_cell_id'))
    if not cell or not name.get('quote') or name['quote'] != cell['text']:
        return errors + ['姓名組件表格引句須完整對應原格']
    mention = next((m for m in cell.get('person_mentions', [])
                    if m['id'] == name.get('person_mention_id')), None)
    contextual = name.get('surname_basis', {}).get('kind') == 'contextual_surname_from_table_brother'
    spelling = name.get('ming') if contextual else ''.join(name.get(key) or '' for key in ('surname', 'ming'))
    if (not mention or mention.get('person_id') != name.get('person_id')
            or not spelling or mention.get('surface') != spelling
            or type(mention.get('start')) is not int or type(mention.get('end')) is not int
            or not 0 <= mention['start'] < mention['end'] <= len(cell['text'])
            or cell['text'][mention['start']:mention['end']] != spelling):
        errors.append('姓名組件須有同人原名錨點，不得由職爵或他人補名')
    return errors


def validate_sibling_surname(name, names, assertions, root):
    """Bind a supplied surname to a named brother in the same table witness."""
    basis = name['surname_basis']
    seeds = [record for record in names if record.get('id') == basis.get('source_name_record_id')]
    relations = [record for record in assertions if record['id'] == basis.get('assertion_id')]
    message = '年表補姓須有同見證兄弟原格與已錄姓氏'
    if (len(seeds) != 1 or len(relations) != 1 or root is None
            or name.get('kind') != 'table_cell' or name.get('status') != 'contextual_provisional'
            or name.get('human_reviewed') is not False or not name.get('surname')
            or not basis.get('rationale')):
        raise ValueError(message)
    seed, relation = seeds[0], relations[0]
    subject, other = relation['subject_person_id'], relation['object_person_id']
    qualifiers = relation.get('qualifiers', {})
    tables = load_tables(root)
    if ({subject, other} != {name['person_id'], seed['person_id']} or subject == other
            or relation['predicate'] != 'brother' or relation['status'] != 'source_attested'
            or qualifiers.get('shared_father') is False or qualifiers.get('adoptive')
            or qualifiers.get('sworn') or qualifiers.get('same_mother_only')
            or seed.get('surname') != name['surname']
            or seed.get('surname_basis', {}).get('kind') == basis['kind']
            or not any(
                e.get('table_id') == name.get('table_id') and '弟' in e.get('quote', '')
                and not table_evidence_errors(e, tables, subject, other, 'brother')
                for e in relation.get('evidence', []))):
        raise ValueError(message)
    errors = table_name_component_errors(name, tables)
    if errors:
        raise ValueError('；'.join(errors))


def table_title_range_errors(value, holding, endpoint, tables, boundary=None):
    """Bind an explicit title event to received table text and a separate year row."""
    errors = []
    event, parallel = value.get('table_event'), value.get('parallel_event')
    if not isinstance(event, dict) or not isinstance(parallel, dict):
        return ['稱號平行跨年紀年須有固定表格事件']
    table = tables.get(event.get('table_id'))
    if not table:
        return ['稱號平行紀年表格不存在']
    source = table['source']
    source_fields = [('work_id', 'work_id'), ('book_id', 'book_id'),
                     ('chapter_id', 'chapter_id'), ('source_id', 'id'),
                     ('source_revision', 'revision')]
    if event.get('kind') != 'table_cell' or any(event.get(k) != source.get(v) for k, v in source_fields):
        errors.append('稱號平行紀年表格來源或固定修訂不符')
    cell = table_cell(table, event.get('table_cell_id'))
    if not cell or not event.get('quote') or event['quote'] != cell['text']:
        return errors + ['稱號平行紀年引句須完整對應原格']
    mention = next((m for m in cell.get('person_mentions', [])
                    if m['id'] == event.get('person_mention_id')), None)
    term = event.get('event_source_term')
    named = (bool(mention) and mention.get('person_id') == holding.get('person_id')
             and type(mention.get('start')) is int and type(mention.get('end')) is int
             and cell['text'][mention['start']:mention['end']] == mention.get('surface')
             and isinstance(term, str) and bool(term) and term in cell['text']
             and any(i <= mention['start'] and mention['end'] <= i + len(term)
                     for i in range(len(cell['text'])) if cell['text'].startswith(term, i)))
    kind, mode, etype = holding.get('kind'), holding.get('mode'), event.get('event_type')
    if boundary is not None and etype != boundary.get('event_type'):
        errors.append('稱號平行事件種類與本文端點不符')
    valid = False
    if named and endpoint == 'start' and etype == mode:
        if kind == 'royal_rank' and mode in ('grant', 'accession'):
            valid = '初王' in term
        elif kind in ('office', 'noble_rank') and mode == 'grant':
            phrase = ('為' if kind == 'office' else '封') + holding['title']
            valid = event.get('title_source_term') == phrase and phrase in term
            if valid:
                # An earlier office in the same cell is not the new office. The
                # named subject must precede this explicit grant, without another
                # marked person becoming the intervening subject.
                occurrences = [i for i in range(len(cell['text']))
                               if cell['text'].startswith(phrase, i)
                               and mention['end'] <= i]
                valid = any(not any(other.get('person_id') != holding['person_id']
                                    and mention['end'] <= other['start'] < i
                                    for other in cell.get('person_mentions', []))
                            for i in occurrences)
        elif kind == 'noble_rank' and mode == 'accession':
            name_cell = table_cell(table, event.get('noble_name_cell_id'))
            valid = (bool(name_cell)
                     and name_cell['id'].rpartition('-c')[0] == cell['id'].rpartition('-c')[0]
                     and name_cell['text'].rstrip('。') + '侯' == holding['title']
                     and '侯' + mention['surface'] + '元年' in term)
    elif named and endpoint == 'end' and kind == 'noble_rank' and etype in ('deposition', 'abolition'):
        name_cell = table_cell(table, event.get('noble_name_cell_id'))
        valid = (bool(name_cell)
                 and name_cell['id'].rpartition('-c')[0] == cell['id'].rpartition('-c')[0]
                 and name_cell['text'].rstrip('。') + '侯' == holding['title']
                 and '侯' + mention['surface'] in term
                 and any(word in term for word in ('國除', '失侯')))
    if not valid:
        errors.append('稱號平行授封事件須有同人原名錨點與明示初王原詞' if kind == 'royal_rank'
                      else '稱號平行事件須有同人錨點及明示授任、嗣侯或失侯原詞')

    def column_for(t, point):
        for fragment in t['fragments']:
            if any(c['id'] == point['id'] for row in fragment['rows'] for c in row['cells']):
                return next((col for i, col in enumerate(fragment.get('columns', []))
                             if i == point.get('column')), None)
        return None

    mapping = event.get('year_mapping')
    if mapping is None:
        year_table = table
        regnal_id, digital_id = event.get('regnal_year_cell_id'), event.get('digital_year_cell_id')
        if event.get('time_axis', 'rows') != 'rows':
            errors.append('按年欄排列表格須有另存紀年對照列')
    elif isinstance(mapping, dict):
        year_table = tables.get(mapping.get('table_id'))
        if not year_table:
            return errors + ['稱號紀年對照表不存在']
        if (event.get('time_axis') != 'columns' or mapping.get('kind') != 'table_year_row'
                or any(mapping.get(k) != year_table['source'].get(v) for k, v in source_fields)):
            errors.append('稱號跨表紀年來源或固定修訂不符')
        regnal_id, digital_id = mapping.get('regnal_year_cell_id'), mapping.get('digital_year_cell_id')
    else:
        return errors + ['稱號紀年對照列格式無效']
    regnal, digital = table_cell(year_table, regnal_id), table_cell(year_table, digital_id)
    if (not regnal or not digital or regnal.get('column') != 1 or digital.get('column') != 0
            or regnal['id'].rpartition('-c')[0] != digital['id'].rpartition('-c')[0]):
        return errors + ['稱號平行紀年須引用同列原年欄及數位對照欄']
    if mapping is None and regnal['id'].rpartition('-c')[0] != cell['id'].rpartition('-c')[0]:
        errors.append('稱號平行紀年須引用事件同列紀年')
    if mapping is not None:
        col = column_for(table, cell)
        anchor = table_cell(year_table, mapping.get('era_anchor_cell_id'))
        year_term = event.get('source_year_term')
        import re
        year_tokens = re.findall(r'(?<![元一二三四五六七八九十百廿卅零〇兩])(?:元|[一二三四五六七八九十百廿卅零〇兩]+)年', cell['text'])
        valid_year = (bool(col) and col.get('kind') == 'source_column'
                      and col.get('id') == event.get('era_column_id')
                      and isinstance(year_term, str) and year_term in year_tokens
                      and isinstance(term, str) and term.startswith(year_term)
                      and bool(anchor) and anchor.get('column') == 1
                      and col['text'] + '元年' in anchor['text'])
        if valid_year:
            label = regnal['text'].rstrip('。')
            valid_year = label == year_term[:-1] or label == col['text'] + year_term
            year_rows = [row for fragment in year_table['fragments'] for row in fragment['rows']]
            ai = next((i for i, row in enumerate(year_rows) if any(c['id'] == anchor['id'] for c in row['cells'])), None)
            yi = next((i for i, row in enumerate(year_rows) if any(c['id'] == regnal['id'] for c in row['cells'])), None)
            valid_year = (valid_year and ai is not None and yi is not None and ai <= yi
                          and not any(c.get('column') == 1 and '元年' in c['text']
                                      for row in year_rows[ai+1:yi+1] for c in row['cells']))
        if not valid_year:
            errors.append('稱號按欄紀年須有相同原年字、事件欄題與對照年號')
        if not any(r.get('url') == source['revision_url']
                   and r.get('table_column_id') == event.get('era_column_id')
                   and col and r.get('quote') == col['text']
                   and r.get('scope') == 'received_regnal_year_attestation'
                   for r in value.get('references', [])):
            errors.append('稱號按欄紀年須引用原年號欄題')
    row = next((row for fragment in year_table['fragments'] for row in fragment['rows']
                if any(c['id'] == digital['id'] for c in row['cells'])), {})
    year = row.get('year') or {}
    latest = value.get('latest', {})
    text = digital['text']
    if (not text.isascii() or not text.isdigit() or year.get('status') != 'digital_editorial_equivalence'
            or year.get('source_cell_id') != digital['id'] or year.get('source_quote') != text
            or year.get('era') not in ('BCE', 'CE') or year.get('value') != int(text)
            or latest.get('era') != year.get('era') or latest.get('era_year') != year.get('value')
            or latest.get('year') != year.get('astronomical_year')):
        errors.append('稱號平行紀年西元對照與範圍端點不符')
    event_url, year_url = source['revision_url'], year_table['source']['revision_url']
    if (parallel.get('reference_url') != event_url
            or parallel.get('reference_year_url', event_url) != year_url
            or parallel.get('reference_event_quote') != cell['text']
            or parallel.get('reference_year_quote') != digital['text']):
        errors.append('稱號平行紀年對讀引句或固定網址不符')
    refs = value.get('references', [])
    for point, url, scope in [(cell, event_url, 'received_parallel_event'),
                              (regnal, year_url, 'received_regnal_year_attestation'),
                              (digital, year_url, 'digital_editorial_regnal_year_equivalence_only')]:
        if not any(ref.get('url') == url and ref.get('table_cell_id') == point['id']
                   and ref.get('quote') == point['text'] and ref.get('scope') == scope for ref in refs):
            errors.append('稱號平行紀年須分列相符表格事件與年欄')
    for ref in refs:
        if ref.get('table_cell_id'):
            ref_table = tables.get(ref.get('table_id', event['table_id']))
            point = table_cell(ref_table, ref['table_cell_id']) if ref_table else None
            if not point or ref.get('url') != ref_table['source']['revision_url'] or ref.get('quote') != point['text']:
                errors.append('稱號平行紀年表格參照不符原格')
        if ref.get('table_column_id'):
            ref_table = tables.get(ref.get('table_id', event['table_id']))
            col = next((col for fragment in ref_table['fragments'] for col in fragment['columns']
                        if col['id'] == ref['table_column_id']), None) if ref_table else None
            if not col or ref.get('url') != ref_table['source']['revision_url'] or ref.get('quote') != col['text']:
                errors.append('稱號紀年原欄題參照不符')
    return errors

def dual_anchor_reign_designation_valid(proof, value, mentions, tables):
    """兩源人物錨點對應帝號；不把國號登記為全書通用別名。"""
    claim = proof.get('reign_designation', {})
    fields = {'kind', 'source_era_name', 'table_era_name', 'person_id',
              'person_mention_id', 'table_person_mention_id', 'source_context_quote',
              'status', 'rationale', 'human_reviewed'}
    source, designation = proof.get('source_era_name'), proof.get('era_name')
    context, original = claim.get('source_context_quote'), value.get('original_quote')
    if (set(claim) != fields or claim.get('kind') != 'same_person_source_and_table_designations'
            or claim.get('source_era_name') != source or claim.get('table_era_name') != designation
            or claim.get('status') != 'editorial_provisional' or claim.get('human_reviewed') is not False
            or not claim.get('rationale') or not isinstance(source, str) or not isinstance(designation, str)
            or not isinstance(context, str) or not context or not isinstance(original, str)
            or context not in original or not isinstance(proof.get('year_source_term'), str)
            or source + proof['year_source_term'] not in context):
        return False
    body = (mentions or {}).get(claim.get('person_mention_id'))
    table = (tables or {}).get(proof.get('table_id'))
    cell = table_cell(table, proof.get('era_anchor_cell_id')) if table else None
    marked = next((m for m in cell.get('person_mentions', [])
                   if m['id'] == claim.get('table_person_mention_id')), None) if cell else None
    if (not body or body[2].get('kind') != 'person' or not marked
            or body[2].get('person_id') != claim.get('person_id')
            or marked.get('person_id') != claim.get('person_id')
            or not isinstance(body[2].get('surface'), str) or body[2]['surface'] not in context
            or type(marked.get('start')) is not int or type(marked.get('end')) is not int
            or marked['start'] != 0 or marked['end'] != len(designation)
            or cell['text'][marked['start']:marked['end']] != marked.get('surface')
            or marked['surface'] != designation or cell['text'].rstrip('。') != designation + '元年'):
        return False
    return any(e.get('chapter_id') == body[0] and e.get('paragraph_id') == body[1]
               and context in e.get('quote', '') for e in value.get('evidence', []))


def regnal_reign_designation_valid(proof, value, mentions, tables=None):
    """A source-specific reign designation needs an already resolved person anchor."""
    source = proof.get('source_era_name', proof.get('era_name'))
    table = proof.get('era_name')
    claim = proof.get('reign_designation')
    if not isinstance(source, str) or not source or not isinstance(table, str) or not table:
        return False
    if source == table:
        return claim is None
    if isinstance(claim, dict) and claim.get('kind') == 'same_person_source_and_table_designations':
        return dual_anchor_reign_designation_valid(proof, value, mentions, tables)
    contexts = {('漢', '高皇帝'): ('高帝已定天下', '高帝'),
                ('孝文帝', '孝文'): ('及孝文帝元年', '孝文帝')}
    expected = contexts.get((source, table))
    fields = {'kind', 'source_era_name', 'table_era_name', 'person_id',
              'person_mention_id', 'source_context_quote', 'status',
              'rationale', 'human_reviewed'}
    if (expected is None or not isinstance(claim, dict) or set(claim) != fields
            or claim.get('kind') != 'same_reign_source_designations'
            or claim.get('source_era_name') != source or claim.get('table_era_name') != table
            or claim.get('source_context_quote') != expected[0]
            or claim.get('status') != 'editorial_provisional'
            or claim.get('human_reviewed') is not False or not claim.get('rationale')
            or not isinstance(value.get('original_quote'), str)
            or expected[0] not in value['original_quote']):
        return False
    hit = (mentions or {}).get(claim.get('person_mention_id'))
    if (not hit or hit[2].get('kind') != 'person'
            or hit[2].get('person_id') != claim.get('person_id')
            or hit[2].get('surface') != expected[1]):
        return False
    return any(e.get('chapter_id') == hit[0] and e.get('paragraph_id') == hit[1]
               and expected[0] in e.get('quote', '') for e in value.get('evidence', []))


def table_regnal_range_errors(value, expression, tables, mentions=None):
    """Validate a cited year row; it is not a parallel person-event assertion."""
    if value.get('basis') == 'calendar_reform_transition_year':
        try:
            from .calendar_reform import transition_table_errors
        except ImportError:
            from calendar_reform import transition_table_errors
        return transition_table_errors(value, tables)
    proof = value.get('regnal_year_table')
    if proof is None:
        return []
    if not isinstance(proof, dict):
        return ['紀年原年列綁定須為物件']
    table = tables.get(proof.get('table_id'))
    if not table:
        return ['紀年原年列所據表格不存在']
    source = table['source']; errors = []
    fields = [('work_id','work_id'),('book_id','book_id'),('chapter_id','chapter_id'),
              ('source_id','id'),('source_revision','revision')]
    if proof.get('kind') != 'table_year_row' or any(proof.get(k) != source.get(v) for k,v in fields):
        errors.append('紀年原年列來源或固定修訂不符')
    regnal = table_cell(table, proof.get('regnal_year_cell_id'))
    digital = table_cell(table, proof.get('digital_year_cell_id'))
    anchor = table_cell(table, proof.get('era_anchor_cell_id'))
    if (not regnal or not digital or not anchor or regnal.get('column') != 1
            or anchor.get('column') != 1 or digital.get('column') != 0
            or regnal['id'].rpartition('-c')[0] != digital['id'].rpartition('-c')[0]):
        return errors + ['紀年原年列須有同列原紀年及數位年格']
    era_name, term = proof.get('era_name'), proof.get('year_source_term')
    source_era_name = proof.get('source_era_name', era_name)
    if not regnal_reign_designation_valid(proof, value, mentions, tables):
        errors.append('紀年帝號異稱須有同篇已辨人物錨點及限定語境，不得任意替換年號')
    label = regnal['text'].rstrip('。'); epoch = anchor['text'].rstrip('。')
    season = proof.get('season_source_term')
    year_span = proof.get('regnal_year_span')
    label_matches = (label == term[:-1] or label.endswith(era_name + term)) if isinstance(term, str) and isinstance(era_name, str) else False
    if year_span is not None:
        # A Han-year cell can append an unrelated event. Bind only the leading
        # year numeral, keeping the whole received cell in references.
        label_matches = (isinstance(year_span, dict) and set(year_span) == {'start', 'end', 'surface'}
                         and year_span.get('start') == 0 and type(year_span.get('start')) is int
                         and type(year_span.get('end')) is int and isinstance(term, str)
                         and 0 < year_span['end'] < len(regnal['text'])
                         and regnal['text'][:year_span['end']] == year_span.get('surface') == term[:-1]
                         and regnal['text'][year_span['end']] == '。')
    valid = (isinstance(era_name,str) and bool(era_name) and isinstance(term,str)
             and bool(term) and term.endswith('年') and isinstance(source_era_name,str)
             and (season is None or season == '冬') and expression == source_era_name+term+(season or '')
             and epoch.endswith(era_name+'元年')
             and label_matches)
    rows = [r for f in table['fragments'] for r in f['rows']]
    ai = next((i for i,r in enumerate(rows) if any(c['id']==anchor['id'] for c in r['cells'])),None)
    yi = next((i for i,r in enumerate(rows) if any(c['id']==regnal['id'] for c in r['cells'])),None)
    valid = (valid and ai is not None and yi is not None and ai <= yi
             and not any(c.get('column')==1 and '元年' in c['text']
                         for r in rows[ai+1:yi+1] for c in r['cells']))
    if not valid:
        errors.append('紀年原年字、年號起點或原日期表述不符')
    row = rows[yi] if yi is not None else {}; year = row.get('year') or {}
    text = digital['text']; original_year = year.get('astronomical_year')
    if (not text.isascii() or not text.isdigit() or year.get('status')!='digital_editorial_equivalence'
            or year.get('source_cell_id')!=digital['id'] or year.get('source_quote')!=text
            or year.get('era')!='BCE' or year.get('value')!=int(text)
            or type(original_year) is not int or original_year!=1-int(text)):
        errors.append('紀年數位對照須匹配表內原年列元資料')
    refs = value.get('references',[])
    rule = proof.get('calendar_rule')
    rules = {'han_tenth_month_before_taichu':(-1,0,'建亥'),
             'han_first_month_after_taichu':(0,1,'以正月為歲首')}
    if rule not in rules:
        errors.append('紀年歲首規則未知')
    elif type(original_year) is int:
        a,b,word = rules[rule]
        valid_epoch = (year.get('value',0)>104 if rule=='han_tenth_month_before_taichu'
                       else 0<year.get('value',0)<104)
        if (not valid_epoch or value.get('earliest',{}).get('year')!=original_year+a
                or value.get('latest',{}).get('year')!=original_year+b
                or not any(calendar_rule_attested(r, rule, word)
                           for r in refs)):
            errors.append('紀年範圍須依太初前後實際歲首及其引文換算')
    for point,scope in [(regnal,'received_regnal_year_attestation'),
                        (anchor,'received_regnal_year_attestation'),
                        (digital,'digital_editorial_regnal_year_equivalence_only')]:
        if not any(r.get('table_id')==table['id'] and r.get('table_cell_id')==point['id']
                   and r.get('scope')==scope and r.get('quote')==point['text']
                   and r.get('url')==source['revision_url'] for r in refs):
            errors.append('紀年範圍須分列年號起點、原年字與數位年格')
    return errors


def table_person_evidence_errors(evidence, tables, person_id):
    """人物登記可直接引固定原表的逐人錨點，不能偽造正文段落。"""
    table = tables.get(evidence.get('table_id'))
    if not table:
        return ['人物登記表格不存在']
    source = table['source']
    if (evidence.get('kind') != 'table_cell' or 'paragraph_id' in evidence
            or any(evidence.get(k) != source.get(v) for k, v in
                   [('work_id','work_id'), ('book_id','book_id'), ('chapter_id','chapter_id'),
                    ('source_id','id'), ('source_revision','revision')])):
        return ['人物登記表格來源或固定修訂不符']
    cell = table_cell(table, evidence.get('table_cell_id'))
    if not cell or evidence.get('source_quote') != cell['text']:
        return ['人物登記須保留原格全文']
    mention = next((m for m in cell.get('person_mentions', [])
                    if m['id'] == evidence.get('mention_id')), None)
    if (not mention or mention.get('person_id') != person_id
            or type(mention.get('start')) is not int or type(mention.get('end')) is not int
            or not 0 <= mention['start'] < mention['end'] <= len(cell['text'])
            or cell['text'][mention['start']:mention['end']] != mention.get('surface')
            or evidence.get('quote') != mention.get('surface')):
        return ['人物登記須有相符逐人錨點及原稱']
    return []


def first_holder_parent_errors(evidence, tables, subject, parent, predicate):
    """同列原父系欄只連首位持有人；後世承爵不當原王之子。"""
    table = tables.get(evidence.get('table_id'))
    if not table:
        return ['跨格親屬表格不存在']
    source = table['source']
    if (evidence.get('kind') != 'table_cell' or 'paragraph_id' in evidence
            or evidence.get('relationship_layout') != 'first_holder_with_parent_label'
            or predicate != 'father' or any(evidence.get(k) != source.get(v) for k, v in
                [('work_id','work_id'), ('book_id','book_id'), ('chapter_id','chapter_id'),
                 ('source_id','id'), ('source_revision','revision')])):
        return ['跨格父子須有正確關係種類、原表與固定版本']
    parent_cell = table_cell(table, evidence.get('table_cell_id'))
    child_cell = table_cell(table, evidence.get('subject_table_cell_id'))
    if (not parent_cell or not child_cell or parent_cell['column'] != 1 or child_cell['column'] < 2
            or parent_cell['id'].rpartition('-c')[0] != child_cell['id'].rpartition('-c')[0]):
        return ['父系欄與首位姓名須在同列原格']
    if evidence.get('quote') != parent_cell['text'] or evidence.get('subject_quote') != child_cell['text']:
        return ['跨格父子須分別保留兩個原格全文']
    row = next(r for f in table['fragments'] for r in f['rows'] if parent_cell in r['cells'])
    if any(c['text'].strip() for c in row['cells'] if 2 <= c['column'] < child_cell['column']):
        return ['已有前任持有人，不能把後世嗣爵者當原王之子']
    for cell, key, pid in [(parent_cell, 'object_mention_id', parent), (child_cell, 'subject_mention_id', subject)]:
        mention = next((m for m in cell.get('person_mentions', []) if m['id'] == evidence.get(key)), None)
        if (not mention or mention.get('person_id') != pid or type(mention.get('start')) is not int
                or type(mention.get('end')) is not int or not 0 <= mention['start'] < mention['end'] <= len(cell['text'])
                or cell['text'][mention['start']:mention['end']] != mention.get('surface')):
            return ['跨格父子端點須有精確逐人錨點']
        if cell is parent_cell:
            direct_child = mention['start'] == 0 and cell['text'] == mention['surface'] + '子。'
            enfeoffed_child = mention['start'] == 1 and cell['text'] == '以' + mention['surface'] + '子侯。'
            if not (direct_child or enfeoffed_child):
                return ['父系原格須明言該人之子，不得由祖孫或繼位改寫']
        else:
            prefix = cell['text'][:mention['start']]
            if (not prefix.endswith('侯') or not cell['text'][mention['end']:].startswith('元年')
                    or any(other.get('person_id') != subject and other['start'] < mention['start']
                           for other in cell.get('person_mentions', []))
                    or re.search(r'侯[^，。；、]{1,12}元年', prefix)):
                return ['姓名格須明記首位同人侯元年，不得借同格前任或後世承爵']
    return []


def founder_generation_errors(evidence,tables,subject,ancestor,predicate):
    table=tables.get(evidence.get('table_id'))
    if not table:return ['原表不存在']
    source=table['source']
    if (evidence.get('kind')!='table_cell' or 'paragraph_id'in evidence
            or evidence.get('relationship_layout')!='founder_generation_column'
            or any(evidence.get(k)!=source.get(v)for k,v in [('work_id','work_id'),('book_id','book_id'),('chapter_id','chapter_id'),('source_id','id'),('source_revision','revision')])):
        return ['世系原表來源、版本或欄式不符']
    parent=child=fragment=None
    for f in table['fragments']:
        for row in f['rows']:
            cells={c['id']:c for c in row['cells']}
            if evidence.get('table_cell_id')in cells and evidence.get('subject_table_cell_id')in cells:
                parent=cells[evidence['table_cell_id']];child=cells[evidence['subject_table_cell_id']];fragment=f
    if not parent or not child or parent['column']!=0:return ['各世代須相對同列始封者原格，不得把前欄嗣侯當父親']
    columns=fragment['columns'];labels={i:c['text']for i,c in enumerate(columns)}
    headers={'子':(1,'father'),'孫':(2,'grandfather'),'曾孫':(3,'great_grandfather'),'玄孫':(4,'ancestor')}
    term=labels.get(child['column']);expected=headers.get(term)
    if not (labels.get(0)=='號謚姓名' and expected and evidence.get('generation_source_term')==term
            and type(evidence.get('generation_distance'))is int and evidence['generation_distance']==expected[0] and predicate==expected[1]):
        return ['子孫欄與親屬謂詞或世代距離不符，不能改祖孫為父子']
    if evidence.get('quote')!=parent['text'] or evidence.get('subject_quote')!=child['text']:return ['兩個原格須分別完整保存']
    def anchor(cell,key,pid):
        m=next((m for m in cell.get('person_mentions',[])if m['id']==evidence.get(key)),None)
        return m if(m and m.get('person_id')==pid and type(m.get('start'))is int and type(m.get('end'))is int and 0<=m['start']<m['end']<=len(cell['text'])and cell['text'][m['start']:m['end']]==m.get('surface'))else None
    p=anchor(parent,'object_mention_id',ancestor);c=anchor(child,'subject_mention_id',subject)
    if not p or not c or subject==ancestor:return ['世系兩端須有同列的實際逐人錨點']
    if term!='玄孫':
        first = re.search(r'[侯矦]([^，。；、]{1,12})嗣', child['text'])
        if (not first or (c['start'],c['end']) != first.span(1)
                or first.group(1) != c['surface']):
            return ['只核原欄首位具名嗣侯，不把同格後世或旁人套入欄題']
    else:
        local=anchor(child,'local_ancestor_mention_id',ancestor)
        if (not local or local['end']>=c['start'] or not child['text'][local['end']:].startswith(term)
                or evidence.get('source_kinship_term')!=local['surface']+term
                or any(z in child['text'][local['end']:c['start']]for z in '。；')
                or not child['text'][c['end']:].startswith('詔復家')):
            return ['玄孫須有本格原祖名、玄孫原詞及本人的復家語境']
    return []


def table_family_path_errors(person_id, path, tables, relations):
    """Bind direct or explicitly gapped native-table paths to the same assertion."""
    assertion = next((a for a in relations if a['id'] == path.get('source_assertion_id')), None)
    connection = path.get('connection')
    distance = path.get('generation_distance')
    ancestor = path.get('parent_person_id') if connection == 'father' else path.get('ancestor_person_id')
    expected = {'father': 1, 'grandfather': 2, 'great_grandfather': 3}.get(connection)
    if (connection not in ('father', 'grandfather', 'great_grandfather', 'ancestor')
            or type(distance) is not int or distance < 1
            or expected is not None and distance != expected
            or not assertion or assertion.get('predicate') != connection
            or assertion.get('subject_person_id') != person_id
            or assertion.get('object_person_id') != ancestor):
        return ['表格父系路徑未對應同一筆明示世代陳述']
    if distance > 1 and (path.get('parent_person_id') is not None
            or path.get('intermediate_person_ids') != [None] * (distance - 1)
            or assertion.get('qualifiers', {}).get('generation_distance') != distance):
        return ['表格闕代須與來源陳述同距離並保持中間世代空值']
    native = [e for e in path.get('evidence', []) if e.get('kind') == 'table_cell']
    if not native:
        return ['表格父系路徑缺原格證據']
    errors = []
    for evidence in native:
        if evidence not in assertion.get('evidence', []):
            errors.append('家族路徑原格證據與來源陳述不符')
        if evidence.get('relationship_layout') == 'founder_generation_column' and evidence.get('generation_distance') != distance:
            errors.append('原欄世代距離與家族路徑不符')
        errors.extend(table_evidence_errors(evidence, tables, person_id, ancestor, connection))
    return errors
