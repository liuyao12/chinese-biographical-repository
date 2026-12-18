"""Compare the phase-one reader to the current source anchors, without copying passages."""

from collections import Counter, defaultdict
import json
import subprocess
from .sources import ROOT
from .chronology import EXCLUDED

BASELINE = "a9733ca1893065a41ffb2976cf99cac28cf2f7f2"


def previous(name):
    data = subprocess.check_output(
        ["git", "show", f"{BASELINE}:data/lunar/{name}.json"], cwd=ROOT
    )
    return json.loads(data)


def date_id(a):
    return a["paragraph_id"] + "@" + str(a.get("date_span", a["quote_span"])[0])


def review(ledger, events):
    current = {a["id"]: a for a in ledger}
    links = defaultdict(set)
    multiples = []
    for e in events:
        books = set()
        for a in e["assertions"]:
            if "paragraph_id" not in a:
                continue
            links[date_id(a)].add(e["id"])
            books.add(a["key"].rsplit("-", 1)[0])
        if len(books) > 1:
            multiples.append(e["id"])
    original = {}
    changed_ids = {}
    for m in [-2, -1, *range(1, 13)]:
        for e in previous(f"month-{m}"):
            targets = set()
            for a in e["assertions"]:
                if "paragraph_id" not in a:
                    continue
                key = date_id(a)
                targets.update(links[key])
                if "reason" not in a:
                    original[key] = a.get("calendar", e)["jdn"]
            if any("paragraph_id" in a for a in e["assertions"]) and targets != {
                e["id"]
            }:
                changed_ids[e["id"]] = sorted(targets)
    old_issues = {a["id"]: a for a in previous("discrepancies") if "id" in a}
    changes = []
    for key in sorted(original.keys() | old_issues.keys()):
        if key in EXCLUDED:
            continue
        row = current[key]
        old = old_issues.get(key, {})
        before = original.get(key)
        if before == row["jdn"] and old.get("reason") == row["reason"]:
            continue
        changes.append(
            dict(
                anchor=key,
                key=row["key"],
                original=row["original"],
                before_jdn=before,
                before_reason=old.get("reason"),
                before_year=old.get("year"),
                after_jdn=row["jdn"],
                after_reason=row["reason"],
                year=row["year"],
                year_ref=row["year_ref"],
                month_ref=row["month_ref"],
                ddbc=row["ddbc"],
                reading=row.get("year_note"),
                events=sorted(links[key]),
            )
        )
    resolved = [k for k in old_issues if k in current and current[k]["jdn"]]
    return dict(
        baseline=BASELINE,
        excluded={
            k: dict(original=t, reading=note, before_jdn=original.get(k))
            for k, (t, note) in EXCLUDED.items()
        },
        human_reviewed=False,
        model_version=None,
        prior_discrepancies_resolved=len(resolved),
        prior_reasons=Counter(old_issues[k]["reason"] for k in resolved),
        changed_unique_days=sum(
            bool(r["before_jdn"] and r["after_jdn"]) for r in changes
        ),
        changes=changes,
        split_anchors={k: sorted(v) for k, v in links.items() if len(v) > 1},
        multiple_books=multiples,
        prior_event_targets=changed_ids,
    )
