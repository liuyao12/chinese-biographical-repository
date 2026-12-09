"""Distinguish a source's lifetime age from an explicitly linked death age."""
from urllib.parse import urlsplit


def birth_year_estimate_valid(age, events):
    estimate = age.get('birth_year_estimate')
    context = age.get('age_context', {})
    if (not isinstance(estimate, dict) or context.get('kind') != 'at_death'
            or not age_context_valid(age, events) or context.get('life_event_id') != estimate.get('death_event_id')):
        return False
    death = events[context['life_event_id']].get('normalized_date') or {}
    age_years, death_year = age.get('value'), death.get('year')
    ref = estimate.get('reference_url', '')
    try:
        url = urlsplit(ref) if isinstance(ref, str) else None
    except ValueError:
        return False
    return (estimate.get('kind') == 'inclusive_chinese_year_count' and estimate.get('status') == 'editorial_estimate'
            and estimate.get('calendar') == death.get('calendar') == 'chinese_civil'
            and death.get('era') == 'CE' and death.get('precision') == 'year'
            and type(age_years) is int and age_years > 0 and type(death_year) is int
            and type(estimate.get('year')) is int and 0 < estimate['year'] == death_year - age_years + 1
            and age.get('birth_year') is None and bool(estimate.get('rationale'))
            and ('reference_url' not in estimate or (url is not None and url.scheme == 'https' and bool(url.hostname))))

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
