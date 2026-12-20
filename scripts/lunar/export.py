"""Separate independently cited assertions from reversible event groupings."""

from collections import Counter, defaultdict
from datetime import date, timedelta
import re
from .acquire import CACHE, LOCK, digest
from .editorial import READINGS, BIRTHS, ALTERNATIVES
from .sources import dumps, write
from .tables import resolve
from .comparisons import compare
from .actions import actions, collations, match_key
from .review import date_id, review

OUT = LOCK.parent
ERRORS = {
    "day_conflict",
    "invalid_cycle",
    "variant",
    "year_conflict",
    "reverse_order",
    "multiple_matches",
}
FIELDS = (
    "detected",
    "resolved",
    "unresolved",
    "events",
    "duplicates",
    "discrepancies",
    "month_only",
    "extra_actions",
)


def anchor(a):
    return a["key"] + ":" + a["id"].split(":")[-1]


def source_assertion(a, passages):
    pid = a["paragraph_id"]
    start, end = a["quote_span"]
    text = passages[pid]
    date_start, date_end = a.get("date_span", (start, start + len(a["original"])))
    if (
        not 0 <= date_start < date_end <= end <= len(text)
        or not 0 <= start < end
        or text[date_start:date_end] != a["original"]
    ):
        raise ValueError(a["id"])
    if a["year_ref"]:
        ref, term = a["year_ref"]
        if term not in passages[ref]:
            raise ValueError((ref, term))
    if a["month_ref"]:
        ref, pos, term = a["month_ref"]
        if not passages[ref][pos:].startswith(term):
            raise ValueError((ref, pos, term))
    evidence = {
        k: a[k]
        for k in (
            "key",
            "paragraph_id",
            "quote_span",
            "original",
            "year_ref",
            "year_note",
            "month_ref",
            "ddbc",
            "relative_to",
            "reason",
        )
        if a.get(k) is not None
    }
    if "date_span" in a:
        evidence["date_span"] = a["date_span"]
    if not pid.startswith("c-"):
        evidence["quote"] = text[start:end]
    return evidence


def assemble(ledger, passages, counts):
    by_id = {anchor(a): a for a in ledger}
    if len(by_id) != len(ledger):
        raise ValueError("non-unique anchor")
    used = set()
    claims = set()
    events = []

    def event(name, rows, title, desc, category, people, places, note, rank):
        a = rows[0]
        if not a["jdn"] or any(
            r["jdn"] and r["jdn"] != a["jdn"] and not r.get("dissent") for r in rows
        ):
            raise ValueError(name)
        for ref in ALTERNATIVES.get(name, ()):
            alt = by_id[ref]
            if not alt["jdn"] or alt["jdn"] == a["jdn"]:
                raise ValueError((name, ref))
            rows.append(alt)
        evidence = []
        for i, r in enumerate(rows):
            claim = (r["id"], *r["quote_span"])
            if claim in claims or r["id"] in used and "date_span" not in r:
                raise ValueError(claim)
            claims.add(claim)
            if r["id"] in used:
                counts[r["key"]]["extra_actions"] += 1
            used.add(r["id"])
            counts[r["key"]]["duplicates" if i else "events"] += 1
            assertion = source_assertion(r, passages)
            if r["jdn"] and (r["polity"], r["jdn"]) != (a["polity"], a["jdn"]):
                assertion["calendar"] = {
                    k: r[k] for k in ("year", "month", "leap", "day", "polity", "jdn")
                }
            evidence.append(assertion)
        events.append(
            dict(
                id=name,
                year=a["year"],
                month=a["month"],
                day=a["day"],
                leap=a["leap"],
                jdn=a["jdn"],
                polity=a["polity"],
                category=category,
                significance=rank,
                headline=title,
                description=desc,
                people=people,
                places=places,
                uncertainty=note,
                assertions=evidence,
            )
        )

    for name, rows, title, cat, people, places, note in collations(by_id, passages):
        event(name, rows, title, title + "。", cat, people, places, note, 2)
    for name, refs, title, desc, cat, people, places, note in READINGS:
        rows = [by_id[i] for i in refs.split()]
        event(name, rows, title, desc, cat, people.split(), places.split(), note, 2)
    groups = defaultdict(list)
    for a in ledger:
        if not a["jdn"] or a["id"] in used or not a["headline"]:
            continue
        for part in actions(a, passages):
            group = match_key(part)
            if any(r["key"] == part["key"] for r in groups[group]):
                group = (part["id"], part["quote_span"][0])
            groups[group].append(part)
    for rows in groups.values():
        a = rows[0]
        rank = int(
            bool(
                re.search(
                    "帝崩|皇帝位|弒其|稱帝|受禪|大敗|禪位|大疫|地震|大饑|京師戒嚴|陷京師|遷都",
                    a["description"][:28],
                )
            )
        )
        identity = a["id"]
        if a.get("action_index"):
            identity += "#" + str(a["quote_span"][0])
        notes = []
        if len(rows) > 1:
            notes.append("同一表日、紀年政權與相合語句，暫併待核。")
        if any("date_span" in r for r in rows):
            notes.append("同一日期下分列數事。暫依原句所繫之日。")
        event(
            "cal-" + digest(identity.encode())[:20],
            rows,
            a["headline"],
            a["description"],
            a["category"],
            a["people"],
            a["places"],
            "".join(notes) or None,
            rank,
        )
    related = defaultdict(list)
    for e in events:
        for a in e["assertions"]:
            related[date_id(a)].append(e["id"])
    for e in events:
        siblings = {
            k for a in e["assertions"] for k in related[date_id(a)] if k != e["id"]
        }
        if siblings:
            e["same_entry"] = sorted(siblings)
    return events


def birthdays(tables, sources):
    for key, y, p, m, d, original, person, book, quote, url, note, secondary in BIRTHS:
        (row, day), _ = resolve(tables.months[y, p, m, False], number=d)
        sources[key] = dict(
            book=book,
            title=book,
            permalink=url,
            comparison=secondary,
            license_url=(
                "https://creativecommons.org/licenses/by-sa/4.0/"
                if key != "hu"
                else None
            ),
        )
        yield dict(
            id="birth-" + key,
            year=y,
            month=m,
            leap=False,
            day=d,
            jdn=row.first + d - 1,
            polity=p,
            category="出生",
            headline=person + "誕辰",
            description=person + "生於" + row.era + str(row.regnal) + "年。",
            people=[person],
            places=["上海"] if key == "hu" else [],
            significance=2,
            uncertainty=note,
            assertions=[dict(key=key, original=original, quote=quote, ddbc=row.id)],
        )


def editorial(events):
    # HKO 2026-12-09 and 2027-01-08 were month starts. Include the anchor plus 40 successors.
    days = []
    for offset in range(41):
        m, d = (11, 11 + offset) if offset < 20 else (12, offset - 19)
        matches = [
            e for e in events if not e["leap"] and e["month"] == m and e["day"] == d
        ]
        matches.sort(key=lambda e: (-e["significance"], e["year"] >= 618, e["jdn"]))
        leads = [e["id"] for e in matches if e["significance"] == 2]
        pick = {0: "changan-316", 2: "birth-wang", 6: "birth-hu", 38: "birth-su"}.get(
            offset, leads[0] if leads else None
        )
        if pick not in leads:
            raise ValueError(("missing editorial selection", m, d))
        review = {
            1: ["王安石生辰另說，見次日異文，勿重複刊發。"],
            6: ["北齊紀文繫梁元帝即位於今日，見十一月十二異文，勿重複刊發。"],
        }
        days.append(
            dict(
                publish_on=str(date(2026, 12, 19) + timedelta(days=offset)),
                month=m,
                day=d,
                primary=pick,
                leads=leads,
                candidates=[e["id"] for e in matches],
                review=review.get(offset, []),
            )
        )
    return dict(
        series="歷史上的今天",
        zone="Asia/Shanghai",
        human_reviewed=False,
        sources=["sources.json", "supplements.json"],
        records="month-{month}.json",
        days=days,
    )


def export(sources, passages, ledger, tables):
    counts = {k: Counter({f: 0 for f in FIELDS}) for k in sources}
    anomalies = []
    for a in ledger:
        c = counts[a["key"]]
        c["detected"] += 1
        c["resolved" if a["jdn"] else "unresolved"] += 1
        if a["reason"] == "month_only":
            c["month_only"] += 1
        if a["reason"] in ERRORS:
            c["discrepancies"] += 1
        if not a["jdn"]:
            source_assertion(a, passages)
            anomalies.append(
                {
                    k: a[k]
                    for k in (
                        "key",
                        "id",
                        "original",
                        "year",
                        "month",
                        "leap",
                        "reason",
                        "ddbc",
                        "year_ref",
                        "year_note",
                        "month_ref",
                        "quote_span",
                    )
                }
            )
    events = assemble(ledger, passages, counts)
    discrepancies = [a for a in anomalies if a["reason"] in ERRORS]
    for e in events:
        for a in e["assertions"]:
            alternate = a.get("calendar")
            if alternate and alternate["jdn"] != e["jdn"]:
                counts[a["key"]]["discrepancies"] += 1
                discrepancies.append(
                    dict(
                        reason="different_witness_day",
                        event=e["id"],
                        key=a["key"],
                        paragraph_id=a["paragraph_id"],
                        date_span=a.get("date_span"),
                        quote_span=a["quote_span"],
                        original=a["original"],
                        ddbc=a["ddbc"],
                        adopted_jdn=e["jdn"],
                        **alternate,
                    )
                )
    supplements = {}
    events.extend(birthdays(tables, supplements))
    for e in events:
        e["status"] = "editorial_provisional"
        e["human_reviewed"] = False
    # Python's stable sort preserves the order of the editorial readings and
    # of the source clauses where no finer chronological order is asserted.
    events.sort(key=lambda e: e["jdn"])
    if len({e["id"] for e in events}) != len(events):
        raise ValueError("duplicate event")
    totals = Counter()
    books = defaultdict(Counter)
    for k, c in counts.items():
        books[sources[k]["book"]].update(c)
        totals.update(c)
    months = sorted({e["month"] for e in events})
    hist = Counter((e["month"], e["leap"], e["day"]) for e in events)
    coverage = {
        ("L" if leap else "") + str(m): [hist[m, leap, d] for d in range(1, 31)]
        for m in months
        for leap in (False, True)
    }
    stats = dict(
        totals=totals,
        books=books,
        chapters=counts,
        supplements=len(supplements),
        coverage=coverage,
        unresolved=Counter(a["reason"] for a in anomalies),
        characters=sum(i["characters"] for i in sources.values()),
    )

    def save(name, data):
        write(OUT / name, dumps(data) + "\n")

    save("coverage.json", stats)
    save("review.json", review(ledger, events))
    save("comparisons.json", list(compare(tables)))
    save("supplements.json", supplements)
    save("discrepancies.json", discrepancies)
    schedule = editorial(events)
    save("lookahead.json", schedule)
    selections = {e["id"]: e for e in events if e["significance"] == 2}
    for d in schedule["days"]:
        d["leads"] = [selections[k] for k in d["leads"]]
    # This local hand-off can be read without a CBR server. Passage references
    # still point to the pinned witnesses. Do not mutate the public assertions.
    selected_keys = {
        a["key"] for d in schedule["days"] for e in d["leads"] for a in e["assertions"]
    }
    schedule["sources"] = {
        k: v for k, v in {**sources, **supplements}.items() if k in selected_keys
    }
    schedule["passages"] = {
        a["paragraph_id"]: passages[a["paragraph_id"]]
        for d in schedule["days"]
        for e in d["leads"]
        for a in e["assertions"]
        if "quote" not in a
    }
    write(CACHE / "xiaohongshu.json", dumps(schedule) + "\n")
    for m in months:
        write(
            OUT / f"month-{m}.json",
            "[\n" + ",\n".join(dumps(e) for e in events if e["month"] == m) + "\n]\n",
        )
    save(
        "index.json",
        [
            [
                e[k]
                for k in ("month", "day", "leap", "polity", "category", "significance")
            ]
            + [[a["key"].rsplit("-", 1)[0] for a in e["assertions"]]]
            for e in events
        ],
    )
    write(CACHE / "unresolved.jsonl", "".join(dumps(a) + "\n" for a in anomalies))
    write(CACHE / "events.jsonl", "".join(dumps(e) + "\n" for e in events))
    print(totals, len(events))
