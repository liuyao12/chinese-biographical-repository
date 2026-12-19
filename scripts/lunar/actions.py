"""Partition dated evidence without inventing new day anchors."""

from collections import defaultdict
import re
from .collations import CASES, DATES
from .parser import classify


def fragment(row, start, end):
    pos = row["quote_span"][0]
    if not pos + len(row["original"]) <= start < end:
        raise ValueError((row["id"], start, end))
    return dict(
        row, date_span=[pos, pos + len(row["original"])], quote_span=[start, end]
    )


def collations(index, passages):
    limits = {}
    seen = defaultdict(list)
    for row in reversed(list(index.values())):
        pid = row["paragraph_id"]
        limits[row["id"]] = limits.get(pid, len(passages[pid]))
        limits[pid] = row["quote_span"][0]
    for line in CASES.strip().splitlines():
        name, title, cat, persons, places, note, refs = line.split("|")
        rows = []
        for ref in refs.split():
            alias, _, phrase = ref.lstrip("*").partition("/")
            r = index[DATES.get(alias, alias)]
            if phrase:
                text = passages[r["paragraph_id"]]
                start = r["quote_span"][0] + len(r["original"])
                stop = limits[r["id"]]
                if text.count(phrase, start, stop) != 1:
                    raise ValueError((name, ref, text[start:stop][:80]))
                i = text.index(phrase, start, stop)
                r = fragment(r, i, i + len(phrase))
            a, b = r["quote_span"]
            if any(a < hi and lo < b for lo, hi in seen[r["id"]]):
                raise ValueError(("overlapping readings", name, ref))
            seen[r["id"]].append((a, b))
            if ref.startswith("*"):
                if not r["jdn"] or r["jdn"] == rows[0]["jdn"]:
                    raise ValueError(("expected divergent date", name))
                r = dict(r, dissent=True)
            rows.append(r)
        yield name, rows, title, cat, persons.split(), places.split(), note


# Only independent, affirmative annalistic clauses within a single sentence.
# Do not extend a date across a quotation, explanatory note or new sentence.
ACTION = re.compile(
    r"(?:大赦(?:天下|境內)?|赦天下|改元(?:曰)?[一-鿿]{0,4}|"
    r"(?:立|尊|追尊|冊立|廢)[一-鿿]{1,16}(?:為|爲|曰)(?:皇太后|太皇太后|皇后|皇太子|太子|庶人)|"
    r"封[一-鿿]{2,12}[為爲][一-鿿]{1,6}[王侯公]|"
    r"以[一-鿿]{2,14}[為爲][一-鿿]{0,7}(?:太尉|司徒|司空|尚書令|大將軍|丞相|刺史|太守))"
)
UNSAFE = re.compile(
    r"[「」『』“”〈〉〔〕：？！（）]|上表|請|宜|不得|若|先是|或曰|欲|未遂|將以|將立|議立|謀|擬|詔曰"
)


def actions(row, passages):
    if row["year"] >= 618 or row["key"].startswith(("shiji-", "zizhitongjian-")):
        return [row]
    text = passages[row["paragraph_id"]]
    pos, end = row["quote_span"]
    start = pos + len(row["original"])
    narrative = text[start:end].strip(" ，、。；")
    if (
        not narrative
        or UNSAFE.search(narrative)
        or len(narrative) > 110
        or narrative.startswith("以皇子生")
    ):
        return [row]
    start = text.index(narrative, start, end)
    parts = list(re.finditer("[^，；]+", narrative))
    # Do not discard qualifications or split a sentence with a dependent tail.
    if len(parts) < 2 or not all(ACTION.fullmatch(m[0]) for m in parts[1:]):
        return [row]
    if not re.search(
        "即位|[卽即]皇帝位|踐阼|崩|薨|冠$|立|廢|赦|改元|[為爲]|幸|至|還宮|生$|發喪|尊",
        parts[0][0],
    ):
        return [row]
    result = []
    for i, m in enumerate(parts):
        a = fragment(row, start + m.start(), start + m.end())
        category = "出生" if re.fullmatch("皇子.{0,2}生", m[0]) else classify("", m[0])
        if "皇后" in m[0] or "皇太子" in m[0] or re.search("皇帝位|即位", m[0]):
            category = "政權"
        a.update(
            headline=m[0][:26],
            description=m[0],
            category=category,
            action_index=i,
            action_count=len(parts),
        )
        result.append(a)
    return result


def match_key(row):
    """Key for explicit, bounded, same-calendar statements only."""
    text = re.sub(r"[，。、；「」： ]", "", row["description"])
    day = (row["jdn"], row["polity"])
    if row["year"] < 618 and not row["key"].startswith(("shiji-", "zizhitongjian-")):
        canonical = text.translate(str.maketrans("爲卽於", "為即于"))
        if canonical == "日有蝕之":
            canonical = "日有食之"
        if canonical in ("大赦", "大赦天下", "赦天下"):
            return (*day, "general_amnesty")
        if re.fullmatch(
            r"日有食之|京師地震|(?:帝)?[幸至][一-鿿]{2,8}(?:宮|寺|殿)|[一-鿿]{3,10}(?:王|公|侯)[一-鿿]{1,3}薨|[一-鿿]{2,12}遣使(?:朝貢|來聘|獻方物)",
            canonical,
        ):
            return (*day, canonical)
        if len(canonical) >= 6 and re.search(
            r"太守|刺史|將軍|皇后|皇太子|太尉|地震|大司|太保|丞相|司徒|司空|太傅|尚書|郎中|卒$|薨$|封.+王$",
            canonical,
        ):
            return (*day, canonical)
    if (len(text) >= 10 or text in ("日有食之", "日有蝕之", "京師地震")) and len(
        row["description"]
    ) < 120:
        return (*day, text)
    return row["id"], row["quote_span"][0]
