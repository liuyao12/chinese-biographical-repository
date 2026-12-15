"""Canonical alternate-name entries and the input view for existing evidence checks."""

TYPED_FIELDS = ('zi', 'hao', 'xiaozhi', 'xiaoming', 'former_ming')
FORM_TYPES = {
    '一字': 'zi', '本字': 'former_zi', '字': 'zi', '號': 'hao',
    '小字': 'xiaozhi', '小名': 'xiaoming', '初名': 'former_ming', '本名': 'former_ming',
}


def migrate_name_aliases(record):
    """Move previous fields into the list while retaining spellings and proof."""
    if 'aliases' in record:
        return record
    result = dict(record)
    aliases = []
    for field in TYPED_FIELDS:
        value = result.pop(field, None)
        if value is None:
            continue
        entry = {'value': value, 'type': field}
        basis = result.pop(field + '_basis', None)
        if basis is not None:
            entry['basis'] = basis
        aliases.append(entry)
    for value in result.pop('additional_names', []):
        prefix = next((p for p in FORM_TYPES if value.startswith(p) and len(value) > len(p)), None)
        if prefix:
            aliases.append({'value':value[len(prefix):], 'type':FORM_TYPES[prefix], 'source_form':value})
        else:
            aliases.append({'value':value})
    if aliases:
        result['aliases'] = aliases
    return result


def validate_value_periods(record):
    """Validate optional use periods against this precise name witness."""
    if 'value_periods' not in record:
        return
    periods = record['value_periods']
    if not isinstance(periods, list) or not periods:
        raise ValueError('姓名有效時段須為非空陣列')
    forms = migrate_name_aliases(record)
    fields = {'surname', 'ming', 'full_name', 'hala', 'mukun', 'title'}
    seen = set()
    for period in periods:
        if not isinstance(period, dict) or set(period) != {
            'id', 'field', 'value', 'from', 'to', 'source_term', 'basis', 'status', 'human_reviewed'
        }:
            raise ValueError('姓名有效時段欄位不全或有未定義欄位')
        if not all(isinstance(period[key], str) and period[key].strip() == period[key] and period[key]
                   for key in ('id', 'field', 'value', 'source_term', 'basis')):
            raise ValueError('姓名時段須有識別碼、原紀年詞與判讀依據')
        field, value = period['field'], period['value']
        if not ((field in fields and record.get(field) == value) or
                (field in {'zi','hao','xiaoming','xiaozhi','former_ming','former_zi'} and
                 any(isinstance(a,dict) and a.get('type') == field and a.get('value') == value
                     for a in forms.get('aliases', [])))):
            raise ValueError('時段不得移給另一欄或未見於本條的姓名')
        start, end = period['from'], period['to']
        if (not any(y is not None for y in (start, end)) or
                any(y is not None and (type(y) is not int or not 0 < abs(y) <= 9999) for y in (start, end)) or
                (start is not None and end is not None and start >= end)):
            raise ValueError('姓名時段須有可用的起訖年，無零年，迄年不含')
        quote = record.get('quote')
        if (not record.get('id') or not record.get('person_id') or not record.get('chapter_id')
                or not record.get('paragraph_id') or not isinstance(quote,str)
                or period['source_term'] not in quote or value not in quote
                or period['status'] != 'editorial_provisional' or type(period['human_reviewed']) is not bool
                or period['id'] in seen):
            raise ValueError('姓名時段須為本條引文可定位的獨立判讀')
        seen.add(period['id'])


def validate_alias_entries(name):
    validate_value_periods(name)
    if 'aliases' not in name:
        return
    entries = name['aliases']
    if any(field in name or field + '_basis' in name for field in TYPED_FIELDS) or 'additional_names' in name:
        raise ValueError('姓名別名須使用統一 aliases 陣列')
    if not isinstance(entries, list):
        raise ValueError('aliases 須為陣列')
    for entry in entries:
        if not isinstance(entry, dict) or not isinstance(entry.get('value'), str) or not entry['value'].strip():
            raise ValueError('別名須有非空字串 value')
        kind = entry.get('type')
        if 'type' in entry and (not isinstance(kind, str) or not kind.strip() or kind != kind.strip()):
            raise ValueError('別名的選用 type 須為非空字串')
        if 'basis' in entry and (kind not in TYPED_FIELDS or not isinstance(entry['basis'], dict)):
            raise ValueError('別名 basis 須對應有原文核驗的類型')
        if 'source_form' in entry:
            form = entry['source_form']
            if not isinstance(form, str) or not any(
                form == prefix + entry['value'] and FORM_TYPES[prefix] == kind for prefix in FORM_TYPES
            ):
                raise ValueError('既錄別名寫法須與所分別名值和類型相合')


def names_for_evidence(name):
    """Present canonical aliases to source-specific validators using their existing vocabulary."""
    if 'aliases' not in name:
        return name
    result = {key:value for key, value in name.items() if key != 'aliases'}
    additional = []
    for entry in name['aliases']:
        kind = entry.get('type')
        if kind in TYPED_FIELDS and kind not in result and 'source_form' not in entry:
            result[kind] = entry['value']
            if 'basis' in entry:
                result[kind + '_basis'] = entry['basis']
        else:
            additional.append(entry.get('source_form', entry['value']))
    result['additional_names'] = additional
    return result
