"""Distinguish a source's lifetime age from an explicitly linked death age."""

def birth_year_derivation_valid(age, events):
    derivation = age.get('birth_year_derivation')
    context = age.get('age_context')
    if (not isinstance(derivation, dict) or not isinstance(context, dict)
            or context.get('kind') != 'at_death' or not age_context_valid(age, events)
            or context['life_event_id'] != derivation.get('death_event_id')):
        return False
    event = events[context['life_event_id']]
    death = event.get('chinese_civil_year') or event.get('normalized_date') or {}
    age_years, death_year = age.get('value'), death.get('year')
    return (derivation.get('kind') == 'inclusive_chinese_year_count'
            and derivation.get('status') == 'editorial_derivation'
            and derivation.get('calendar') == death.get('calendar') == 'chinese_civil'
            and derivation.get('year_numbering') == death.get('year_numbering') == 'astronomical'
            and death.get('precision') == 'year'
            and age.get('status') == 'source_attested' and age.get('unit') == 'source_age_years'
            and age.get('reporting_status') != 'qualified_report'
            and not age.get('bounds') and not age.get('approximation')
            and type(age_years) is int and age_years > 0 and type(death_year) is int
            and type(derivation.get('year')) is int and derivation['year'] == death_year - age_years + 1
            and age.get('birth_year') is None and bool(derivation.get('rationale')))

def age_context_valid(age, events):
    context = age.get('age_context')
    if context is None:
        return True
    if not isinstance(context, dict):
        return False
    if context.get('kind') == 'during_life':
        return set(context) == {'kind'}
    if context.get('kind') != 'at_death' or set(context) != {'kind', 'life_event_id'}:
        return False
    event = events.get(context.get('life_event_id'))
    if (not isinstance(event, dict) or event.get('event_type') != 'death'
            or event.get('status') != 'source_attested'
            or event.get('person_id') != age.get('person_id')):
        return False
    def scope(evidence):
        return tuple(evidence.get(key) for key in ('source_id', 'chapter_id', 'paragraph_id', 'quote'))
    # Each age quote must attest this same death; other death witnesses need not repeat the age.
    age_scopes = {scope(e) for e in age.get('evidence', [])}
    death_scopes = {scope(e) for e in event.get('evidence', [])}
    return (bool(age_scopes) and age_scopes <= death_scopes
            and all(all(isinstance(value, str) and value for value in row) for row in age_scopes))
