"""Read the pinned DDBC dump as data. Never execute SQL."""

from collections import defaultdict
import csv
from dataclasses import dataclass
import re
import zipfile
from .acquire import CACHE, DDBC_HASH, digest

CYCLE = [
    "甲乙丙丁戊己庚辛壬癸"[i % 10] + "子丑寅卯辰巳午未申酉戌亥"[i % 12]
    for i in range(60)
]


@dataclass(frozen=True)
class Month:
    id: int
    year: int
    polity: str
    ruler: str
    era: str
    regnal: int
    month: int
    label: str
    leap: bool
    first: int
    last: int
    start: int


def read_rows(sql, table):
    for line in re.findall(r"^INSERT INTO `t_" + table + r"` VALUES (.+);$", sql, re.M):
        for row in line[1:-1].split("),("):
            yield next(csv.reader([row], quotechar="'", escapechar="\\"))


def rows():
    path = CACHE / "ddbc.zip"
    if digest(path.read_bytes()) != DDBC_HASH:
        raise ValueError("DDBC hash")
    with zipfile.ZipFile(path) as z:
        sql = z.read("authority_time_chinese/authority_time_chinese.sql").decode()

    def names(table):
        return {
            i: n
            for i, n, k, lang in read_rows(sql, table + "_names")
            if k == "0" and lang == "1"
        }

    ds, rs, es = map(names, ("dynasty", "emperor", "era"))
    rulers = dict(read_rows(sql, "emperor"))
    eras = dict(read_rows(sql, "era"))
    for i, n, m, label, leap, e, first, last, g, start, status, _ in read_rows(
        sql, "month"
    ):
        if status != "S":
            continue
        r = eras[e]
        # Nearest cycle year to the month. The approximation never determines a day.
        approx = 2000 + (int(first) - 2451545) * 400 // 146097
        y = approx + (CYCLE.index(g) + 4 - approx + 30) % 60 - 30
        if abs(y - approx) > 1:
            continue
        yield Month(
            int(i),
            y,
            ds[rulers[r]],
            rs.get(r, ""),
            es.get(e, ""),
            int(n),
            int(m),
            label,
            bool(int(leap)),
            int(first) - int(start) + 1,
            int(last),
            int(start),
        )


def ganzhi(jdn):
    return CYCLE[(jdn + 49) % 60]


class Tables:
    def __init__(self):
        self.months = defaultdict(list)
        self.eras = defaultdict(set)
        self.days = defaultdict(list)
        for row in rows():
            self.months[row.year, row.polity, row.month, row.leap].append(row)
            self.eras[row.era, row.regnal].add((row.polity, row.year))
            self.days[row.polity, row.first + row.start - 1].append(row)


def resolve(rows, cycle=None, number=None, phase=None):
    """Return only a unique valid day. Handle partial intervals at changes of reign."""
    hits = {}
    for row in rows:
        end = row.last - row.first + 1
        if end > 30 or end < row.start:
            continue
        day = number
        if cycle:
            day = (CYCLE.index(cycle) - row.first - 49) % 60 + 1
        elif phase == "朔":
            day = 1
        elif phase == "晦" and end in (29, 30):
            day = end
        if day is None or not row.start <= day <= end:
            continue
        if (
            number
            and day != number
            or phase == "朔"
            and day != 1
            or phase == "晦"
            and (day != end or day < 29)
        ):
            continue
        hits[row.first + day - 1] = (row, day)
    if len(hits) == 1:
        return next(iter(hits.values())), None
    if hits:
        return None, "multiple_matches"
    if not rows:
        return None, "missing_month"
    return None, "day_conflict"


def following(tables, polity, jdn):
    matches = [
        (r, jdn - r.first + 1)
        for k in range(30)
        for r in tables.days[polity, jdn - k]
        if jdn <= r.last and jdn - r.first < 30
    ]
    return matches[0] if len(matches) == 1 else None
