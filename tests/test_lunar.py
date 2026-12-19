"""Provenance and chronology tests, offline even on a shallow CI checkout."""

from collections import Counter, defaultdict
from dataclasses import replace
from datetime import date
import json
from pathlib import Path
from types import SimpleNamespace
import unittest

from scripts.lunar.acquire import CACHE, LOCK, inventory
from scripts.lunar.audit import audit
from scripts.lunar.parser import Context, configure, month_value, scan
from scripts.lunar.sources import heading_year
from scripts.lunar.tables import Month, Tables, ganzhi, resolve
from scripts.lunar.export import source_assertion

ROOT = LOCK.parents[2]


def load(name):
    return json.loads((LOCK.parent / (name + ".json")).read_text(encoding="utf-8"))


class CalendarTest(unittest.TestCase):
    def setUp(self):
        self.r = Month(
            1, 79, "東漢", "章帝", "建初", 4, 11, "十一", False, 1750259, 1750287, 1
        )
        self.t = SimpleNamespace(
            months=defaultdict(list), days=defaultdict(list), eras=defaultdict(set)
        )
        for r in (
            self.r,
            replace(self.r, id=2, month=12, label="十二", first=1750288, last=1750317),
        ):
            self.t.months[r.year, r.polity, r.month, r.leap].append(r)
            self.t.days[r.polity, r.first].append(r)
            self.t.eras[r.era, r.regnal].add((r.polity, r.year))
        configure(self.t)

    def test_calendar_edges(self):
        r = self.r
        self.assertEqual(ganzhi(r.first), "壬子")
        self.assertEqual(resolve([r], "壬戌"), ((r, 11), None))
        self.assertEqual(resolve([r], phase="晦"), ((r, 29), None))
        self.assertEqual(resolve([r], phase="朔"), ((r, 1), None))
        self.assertEqual(resolve([r], "壬戌", phase="朔")[1], "day_conflict")
        self.assertEqual(resolve([r], number=30)[1], "day_conflict")
        self.assertEqual(
            resolve([r, replace(r, first=r.first + 1)], number=2)[1], "multiple_matches"
        )
        self.assertIsNone(resolve([replace(r, last=r.first + 10)], phase="晦")[0])
        self.assertIsNone(resolve([replace(r, start=4)], number=3)[0])

    def test_disputed_stem_does_not_replace_the_month(self):
        blocks = [("p", "p", "建初四年十一月（丙）〔壬〕戌，詔曰。壬子，記事。", [])]
        variant, following = scan("houhanshu-003", blocks, Context(), self.t)
        self.assertEqual(variant["original"], "十一月（丙）〔壬〕戌")
        self.assertEqual(variant["reason"], "variant")
        self.assertIsNone(variant["jdn"])
        self.assertEqual((following["month"], following["day"]), (11, 1))

    def test_scope(self):
        ctx = Context()
        list(
            scan(
                "houhanshu-001上", [("p0", "p", "建初四年十有一月，", [])], ctx, self.t
            )
        )
        r = list(
            scan(
                "houhanshu-001下",
                [("p1", "p", "歲在甲子。壬戌，詔。晦，記。翌日，記。", [])],
                ctx,
                self.t,
            )
        )
        self.assertEqual([x["original"] for x in r], ["壬戌", "晦", "翌日"])
        self.assertEqual([x["day"] for x in r], [11, 29, 1])
        self.assertEqual(r[-1]["month"], 12)
        self.assertEqual(r[-1]["relative_to"], r[1]["id"])
        self.assertEqual(r[0]["year_ref"][0], "p0")

    def test_unresolved_and_variants(self):
        c = Context()
        blocks = [("p", "p", "建初四年十一月乙末，記。壬戌朔，記。歲次辛未年。", [])]
        self.assertEqual(
            [r["reason"] for r in scan("houhanshu-003", blocks, c, self.t)],
            ["invalid_cycle", "day_conflict"],
        )
        self.assertEqual(month_value("後九月", c), (9, True))
        self.assertEqual(month_value("閏月", c), (11, True))
        self.assertEqual(month_value("臘月", Context(year=691)), (-1, False))
        self.assertEqual(heading_year("元壽二年（庚申，公元前一年）"), 0)
        self.assertEqual(heading_year("二年（癸巳，前二〇八年）"), -207)

    def test_numerical_and_offsets(self):
        s = "建初四年十一月初三日，𠮷。"
        (a,) = scan("houhanshu-003", [("p", "p", s, [])], Context(), self.t)
        self.assertEqual(a["day"], 3)
        self.assertEqual(source_assertion(a, {"p": s})["quote"], "十一月初三日，𠮷。")
        with self.assertRaises(ValueError):
            source_assertion(a, {"p": "甲" + s})

    def test_birth_year_and_cycle_audit(self):
        blocks = [
            ("p", "p", "帝以建初四年歲在己卯十一月壬戌夜生。〈甲子〉", []),
            ("q", "p", "壬戌，記事。", []),
        ]
        rows = list(scan("houhanshu-003", blocks, Context(), self.t))
        self.assertEqual(rows[0]["original"], "十一月壬戌")
        self.assertEqual(rows[0]["day"], 11)
        self.assertEqual(rows[1]["reason"], "missing_year")
        self.assertEqual(
            audit("houhanshu-003", blocks, rows)["counts"],
            dict(ledger=2, year_context=1, annotation=1),
        )
        supplied = [("p", "p", "建初四年〔十一月〕壬戌，記事。", [])]
        (row,) = scan("houhanshu-003", supplied, Context(), self.t)
        self.assertEqual(row["reason"], "variant")
        self.assertIsNone(row["jdn"])

    @unittest.skipUnless((CACHE / "ddbc.zip").exists(), "optional pinned archive")
    def test_parallel_regimes(self):
        t = Tables()
        self.assertNotEqual(
            t.months[237, "孫吳", 1, False][0].first,
            t.months[237, "曹魏", 1, False][0].first,
        )
        self.assertEqual(len(t.months[-103, "西漢", 11, False]), 2)
        self.assertEqual(
            resolve(t.months[-103, "西漢", 11, False], phase="朔")[1],
            "multiple_matches",
        )
        self.assertEqual(t.months[265, "西晉", 12, False][0].start, 17)


class ProjectionTest(unittest.TestCase):
    def test_reign_transitions_and_nested_edict(self):
        cases = {
            e["id"]: e
            for m in (1, 4, 5, 6, 8, 9, 12)
            for e in load(f"month-{m}")
            if e["significance"] == 2
        }
        for k, civil, evidence in (
            ("han-demote-124", (124, 9, 7), 3),
            ("han-recall-125", (125, 12, 20), 1),
            ("song-death-479", (479, 5, 18), 5),
            ("song-burial-479", (479, 6, 15), 5),
            ("gao-huan-547", (547, 1, 8), 7),
            ("gao-announce-547", (547, 6, 12), 3),
            ("gao-mourning-550", (550, 1, 11), 4),
        ):
            e = cases[k]
            self.assertEqual((e["year"], e["month"], e["day"]), civil, k)
            self.assertEqual(len(e["assertions"]), evidence, k)
        self.assertEqual(cases["song-death-479"]["polity"], "南齊")
        self.assertEqual(
            cases["qi-recruit-479"]["assertions"][1]["original"], "（辛）〔丁〕未"
        )
        self.assertEqual(cases["qi-recruit-479"]["assertions"][1]["reason"], "variant")
        self.assertEqual(
            cases["qi-recruit-479"]["assertions"][2]["calendar"]["day"], 10
        )
        self.assertEqual(len(cases["qi-crown-479"]["same_entry"]), 11)
        self.assertIn("wei-heir-549", cases["gao-cheng-549"]["same_entry"])
        self.assertEqual(
            [a["calendar"]["day"] for a in cases["gao-rites-547"]["assertions"][2:]],
            [17, 17],
        )
        review = load("review")
        self.assertEqual(
            sum(
                a["before_jdn"] is not None and a["after_jdn"] is not None
                for a in review["changes"]
            ),
            review["changed_unique_days"],
        )
        self.assertEqual(
            sum(bool(a["before_reason"] and a["after_jdn"]) for a in review["changes"]),
            review["prior_discrepancies_resolved"],
        )

    def test_inventory_and_stats(self):
        src = load("sources")
        self.assertEqual(
            set(src),
            {k for k, t in inventory()} | {f"shiji-{i:03}" for i in range(1, 13)},
        )
        self.assertEqual(len([k for k in src if k.startswith("zizhitongjian")]), 294)
        report = load("coverage")
        pairs = load("sexagenary")
        self.assertEqual(set(pairs["chapters"]), set(src))
        self.assertEqual(
            sum((Counter(r["counts"]) for r in pairs["chapters"].values()), Counter()),
            pairs["totals"],
        )
        self.assertEqual(set(report["chapters"]), set(src))
        totals = Counter()
        for k, c in report["chapters"].items():
            self.assertEqual(c["resolved"] + c["unresolved"], c["detected"], k)
            totals.update(c)
        self.assertEqual(dict(totals), report["totals"])
        self.assertEqual(len(load("discrepancies")), totals["discrepancies"])
        for m in range(1, 13):
            self.assertTrue(all(report["coverage"][str(m)]))
        self.assertEqual(load("comparisons")[0]["result"], "difference")

    def test_all_public_records(self):
        src = {**load("sources"), **load("supplements")}
        events = {}
        index = Counter()
        cbr = {}
        for m in [-2, -1, *range(1, 13)]:
            last = 0
            for e in load(f"month-{m}"):
                self.assertGreaterEqual(e["jdn"], last)
                last = e["jdn"]
                self.assertEqual(e["month"], m)
                self.assertFalse(e["human_reviewed"])
                self.assertIn(e["day"], range(1, 31))
                self.assertNotIn(e["id"], events)
                events[e["id"]] = e
                books = []
                for a in e["assertions"]:
                    s = src[a["key"]]
                    books.append(a["key"].rsplit("-", 1)[0])
                    self.assertTrue(s["permalink"].startswith("https://"))
                    if "path" in s:
                        if s["path"] not in cbr:
                            chapter = json.loads(
                                (ROOT / "data" / s["path"]).read_text()
                            )
                            self.assertEqual(
                                chapter["source"]["revision_id"], s["revision_id"]
                            )
                            cbr[s["path"]] = {
                                p["id"]: p["text"] for p in chapter["paragraphs"]
                            }
                        quote = cbr[s["path"]][a["paragraph_id"]][
                            slice(*a["quote_span"])
                        ]
                    else:
                        quote = a["quote"]
                    if "date_span" in a:
                        i, j = a["date_span"]
                        self.assertEqual(j - i, len(a["original"]))
                        self.assertLessEqual(j, a["quote_span"][0])
                        self.assertEqual(
                            len(quote), a["quote_span"][1] - a["quote_span"][0]
                        )
                    else:
                        self.assertIn(a["original"], quote)
                index[
                    m,
                    e["day"],
                    e["leap"],
                    e["polity"],
                    e["category"],
                    e["significance"],
                    tuple(books),
                ] += 1
        self.assertEqual(index, Counter((*r[:-1], tuple(r[-1])) for r in load("index")))
        review = load("review")
        for targets in review["prior_event_targets"].values():
            self.assertTrue(set(targets).issubset(events))
        self.assertEqual(
            sum(len(ids) - 1 for ids in review["split_anchors"].values()),
            load("coverage")["totals"]["extra_actions"],
        )
        for ids in review["split_anchors"].values():
            for k in ids:
                self.assertTrue((set(ids) - {k}).issubset(events[k]["same_entry"]))
        for k in review["multiple_books"]:
            self.assertGreater(
                len({a["key"].rsplit("-", 1)[0] for a in events[k]["assertions"]}), 1
            )
        for k in (
            "zhou-enthrone-557",
            "zhou-altar-557",
            "zhou-court-557",
            "zhou-gong-557",
            "zhou-pardon-557",
        ):
            self.assertEqual(events[k]["jdn"], 1924548)
            self.assertEqual(len(events[k]["assertions"]), 3)
            self.assertEqual(events[k]["assertions"][1]["reason"], "month_only")
        self.assertEqual(
            events["liang-enthrone-555"]["assertions"][-1]["calendar"]["jdn"], 1924073
        )
        self.assertEqual(
            events["liang-era-555"]["assertions"][-1]["calendar"]["jdn"], 1924096
        )
        self.assertEqual(events["chen-command-555"]["day"], 5)
        self.assertEqual(
            events["chen-command-555"]["assertions"][-1]["reason"], "missing_month"
        )
        self.assertEqual(
            events["changan-316"]["assertions"][1]["reason"], "invalid_cycle"
        )
        self.assertEqual(
            events["birth-hu"]["jdn"], date(1891, 12, 17).toordinal() + 1721425
        )
        days = load("lookahead")["days"]
        jiangling = events["jiangling-552"]
        self.assertEqual(jiangling["day"], 12)
        self.assertEqual(
            [
                (a["calendar"]["day"], a["calendar"]["jdn"] - jiangling["jdn"])
                for a in jiangling["assertions"]
                if "calendar" in a
            ],
            [(17, 5), (17, 5)],
        )
        self.assertEqual(
            sum(a.get("event") == jiangling["id"] for a in load("discrepancies")), 2
        )
        self.assertEqual(len(days), 41)
        self.assertEqual(days[-1]["publish_on"], "2027-01-28")
        for i, name in [
            (0, "changan-316"),
            (2, "birth-wang"),
            (6, "birth-hu"),
            (38, "birth-su"),
        ]:
            self.assertIn(name, days[i]["leads"])
        for d in days:
            self.assertIn(d["primary"], d["leads"])
            self.assertTrue(any(events[k]["year"] < 618 for k in d["leads"]))
            self.assertTrue(set(d["leads"]).issubset(d["candidates"]))
            for k in d["candidates"]:
                e = events[k]
                self.assertEqual(
                    (e["month"], e["day"], e["leap"]), (d["month"], d["day"], False)
                )
