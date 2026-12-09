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


def validate_alias_entries(name):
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
