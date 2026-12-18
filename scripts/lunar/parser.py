"""Chronological scan. A date mention is not itself a verified event."""

from dataclasses import dataclass, replace
import re
from scripts.chinese_civil_years import numeral
from .sources import heading_year
from .chronology import switches, regime, EXCLUDED
from .tables import CYCLE, following, resolve

GZ = "(?:" + "|".join(CYCLE) + ")"
N = "[一二三四五六七八九十]"
MONTH = r"(?<![數餘逾凡歷積近每至今凡百千])(?:閏(?:正|十(?:有?[一二])?|[一二三四五六七八九])?|後九|後十二|正|十(?:有?[一二])?|[一二三四五六七八九臘冬腊]|[子丑寅卯辰巳午未申酉戌亥])月(?!餘|之久|之間|有餘)"
VARIANT = r"(?P<variant>（[甲乙丙丁戊己庚辛壬癸]）〔[甲乙丙丁戊己庚辛壬癸]〕[子丑寅卯辰巳午未申酉戌亥])"
DAY = rf"{VARIANT}|(?P<gz>{GZ})(?P<phase>[朔晦])?|(?P<invalid>[甲乙丙丁戊己庚辛壬癸][末已戍]|已[丑卯巳未酉亥])|(?P<num>初{N}日?|(?:[二三]?十|廿)[一二三四五六七八九]?日|[一二三四五六七八九]日)|(?P<edge>朔|晦)|(?P<relative>明日|翌日|越日|次日|翼日|是日)"
TOKEN = re.compile(rf"(?P<month>〔[春夏秋冬]?{MONTH}〕|{MONTH})|{DAY}")
ORD = r"(元|十有[一二三四五六七八九]|[一二三四五六七八九十]{1,3})年"
REGNAL = re.compile(
    r"^(?:漢高祖|漢|秦始皇|秦二世|孝[文景惠]皇帝|高祖|高后|漢王|始皇帝|始皇|二世皇帝|二世)?([前中後]?)"
    + ORD
)
BOUNDARY = "。，、；：！？　！）〉」』”"
# Calendar of the annalistic frame. The reported actor may belong to a rival state.
FRAMES = [
    (-206, "秦"),
    (8, "西漢"),
    (22, "新"),
    (24, "西漢"),
    (219, "東漢"),
    (265, "曹魏"),
    (316, "西晉"),
    (419, "東晉"),
    (478, "劉宋"),
    (501, "南齊"),
    (556, "南梁"),
    (588, "陳"),
    (617, "隋"),
    (689, "唐"),
    (704, "武周"),
    (906, "唐"),
    (922, "後梁"),
    (935, "後唐"),
    (946, "後晉"),
    (950, "後漢"),
    (960, "後周"),
]
TRANSITIONS = {
    23: ("新", "西漢"),
    25: ("西漢", "東漢"),
    220: ("東漢", "曹魏"),
    265: ("曹魏", "西晉"),
    420: ("東晉", "劉宋"),
    479: ("劉宋", "南齊"),
    502: ("南齊", "南梁"),
    557: ("南梁", "陳"),
    589: ("陳", "隋"),
    618: ("隋", "唐"),
    690: ("唐", "武周"),
    705: ("武周", "唐"),
    907: ("唐", "後梁"),
    923: ("後梁", "後唐"),
    936: ("後唐", "後晉"),
    947: ("後晉", "後漢"),
    951: ("後漢", "後周"),
}


def frames(year):
    if year is None or year < -219:
        return ()
    return TRANSITIONS.get(year, (next(p for end, p in FRAMES if year <= end),))


def mask(text):
    out, depth = [], 0
    for c in text:
        if c == "〈":
            depth += 1
        out.append(" " if depth else c)
        if c == "〉" and depth:
            depth -= 1
    return "".join(out)


@dataclass
class Context:
    year: int = None
    year_ref: tuple = None
    polity: str = None
    era: str = None
    period: str = ""
    ruler: int = None
    month: int = None
    leap: bool = False
    month_ref: tuple = None
    last: int = None
    last_ref: str = None
    conflict: bool = False
    year_note: str = None

    def reset_month(self):
        self.month = self.month_ref = self.last = self.last_ref = None
        self.leap = False

    def setyear(self, y, pid, s, polity=None, era=None):
        self.year, self.year_ref, self.polity, self.era = y, (pid, s), polity, era
        self.conflict = False
        self.year_note = None
        self.reset_month()


def annal_year(ctx, key, pid, s, tag, tables):
    book, vol = key.rsplit("-", 1)
    v = int(vol[:3])
    if book == "zizhitongjian":
        y = heading_year(s) if len(s) < 70 else None
        if y is not None:
            ctx.setyear(y, pid, s)
            ctx.conflict = CYCLE[(y - 4) % 60] not in s
            return True
        return tag.startswith("h") or tag == "pre" and len(s) < 45 and "年" in s
    if book in ("hanshu", "shiji") and v <= (5 if book == "hanshu" else 11):
        if s in ("前元", "中元", "後元"):
            ctx.period = s[0]
            return True
        if key == "shiji-006" and pid.split(":")[-1] >= "p064":
            ctx.setyear(None, pid, "")
            return False
        m = REGNAL.match(s)
        if m:
            idx = v if book == "hanshu" else {6: 0, 8: 1, 9: 3, 10: 4, 11: 5}.get(v)
            if key == "shiji-006" and ctx.ruler == -1:
                idx = -1
            if key == "shiji-009":
                idx = (
                    1
                    if s.startswith("高祖")
                    else 2 if pid.split(":")[-1] <= "p006" else 3
                )
            if s.startswith("孝景皇帝"):
                idx = 5
                ctx.period = ""
            if s.startswith(("二世", "秦二世")):
                idx = -1
            ctx.ruler = idx
            if idx is not None:
                if m[1]:
                    ctx.period = m[1]
                # Astronomical label of regnal year one. Check against DDBC rows.
                base = {-1: -208, 0: -245, 1: -205, 2: -193, 3: -186, 4: -178, 5: -155}[
                    idx
                ]
                if ctx.period == "後" and idx in (4, 5):
                    base = -162 if idx == 4 else -142
                if ctx.period == "中" and idx == 5:
                    base = -148
                n = numeral(m[2].replace("有", ""))
                y = base + n - 1 if n else None
                p = "秦" if idx <= 0 else "西漢"
                ctx.setyear(y, pid, m[0], p)
                ctx.conflict = not any(
                    r.regnal == n for r in tables.months[y, p, 1, False]
                )
        return tag.startswith("h")
    allowed = {
        "hanshu": ["西漢"],
        "houhanshu": ["東漢", "西漢", "新"],
        "sanguozhi": [("曹魏" if v <= 4 else "蜀漢" if v < 46 else "孫吳"), "東漢"],
        "jinshu": ["西晉", "東晉", "曹魏", "東漢"],
        "songshu": ["劉宋", "東晉"],
        "shiji": ["西漢"],
        "nanqishu": ["劉宋", "南齊"],
        "liangshu": ["南齊", "南梁"],
        "chenshu": ["南梁", "陳"],
        "weishu-weishou": ["北魏", "東魏"],
        "beiqishu": ["北魏", "東魏", "北齊"],
        "zhoushu": ["北魏", "西魏", "北周"],
        "suishu": ["北周", "隋"],
        "nanshi": ["東晉", "劉宋", "南齊", "南梁", "陳"],
        "beishi": ["北魏", "東魏", "西魏", "北齊", "北周", "隋"],
    }[book]
    if book == "nanshi":
        allowed = [
            "劉宋" if v <= 3 else "南齊" if v <= 5 else "南梁" if v <= 8 else "陳"
        ]
        if v == 6:
            allowed.append("南齊")
        if v == 9:
            allowed.append("南梁")
        if v == 1:
            allowed.append("東晉")
        if v == 4:
            allowed.append("劉宋")
    if book == "beishi":
        allowed = (
            ["北魏", "東魏", "西魏"]
            if v <= 5
            else ["北齊"] if v <= 8 else ["北周"] if v <= 10 else ["隋"]
        )
        if v == 6:
            allowed.extend(["北魏", "東魏"])
        if v == 9:
            allowed.extend(["北魏", "西魏"])
        if v == 11:
            allowed.append("北周")
    if tag.startswith("h") and s in tables.names:
        ctx.era = s
        ctx.year = None
        ctx.reset_month()
    m = tables.era_re.match(s)
    if m:
        era = m[1] or ctx.era
        n = numeral(m[2].replace("有", ""))
        if not era and not m[1]:
            ctx.setyear(None, pid, m[0])
        elif era:
            pairs = [(p, y) for p, y in tables.eras[era, n] if p in allowed]
            if len(pairs) > 1 and ctx.year is not None:
                near = [pair for pair in pairs if ctx.year <= pair[1] <= ctx.year + 1]
                if len(near) == 1:
                    pairs = near
            p, y = pairs[0] if len(pairs) == 1 else (None, None)
            prior_note = ctx.year_note if not m[1] else None
            ctx.setyear(y, pid, m[0], p, era)
            ctx.year_note = prior_note
    return tag.startswith("h")


def configure(tables):
    tables.names = {era for era, n in tables.eras if era and "（" not in era}
    names = "|".join(sorted(map(re.escape, tables.names), key=lambda s: (-len(s), s)))
    tables.era_re = re.compile(r"^(?:漢|魏|晉|吳|蜀|宋)?(" + names + r")?" + ORD)
    tables.birth_re = re.compile(rf"({names}){ORD}歲[在次]({GZ})(?={MONTH}{GZ}夜?生)")


def month_value(term, ctx):
    label = term[:-1].replace("有", "").lstrip("閏後")
    leap = term.startswith(("閏", "後"))
    if not label:
        return ctx.month, True
    if ctx.year is not None and 690 <= ctx.year <= 700:
        if label == "臘":
            return -1, leap
        if label == "一":
            return -2, leap
    if label in "子丑寅卯辰巳午未申酉戌亥":
        return {"戌": 9, "亥": 10}.get(
            label, "子丑寅卯辰巳午未申酉戌亥".index(label) + 1
        ), leap
    return {"正": 1, "冬": 11, "臘": 12, "腊": 12}.get(label, numeral(label)), leap


def date_candidates(ctx, tables, key):
    polities = (
        regime(key, ctx.year, ctx.month, ctx.polity) if ctx.polity else frames(ctx.year)
    )
    candidates = [
        r for p in polities for r in tables.months[ctx.year, p, ctx.month, ctx.leap]
    ]
    exact = [r for r in candidates if r.era == ctx.era]
    if (
        exact
        and key == "weishu-weishou-011"
        and ctx.year in (531, 532)
        and ctx.era in ("普泰", "中興")
    ):
        return exact
    return candidates


def classify(term, body):
    for category, pattern in [
        ("出生", r"皇[子孫].{0,2}生[，。]|生男，|誕生|生皇子|后生子"),
        ("逝世", r"(?<!山)(?<!地)崩|薨|卒[。，；]|殂|自殺|遇弒|被殺|棄市"),
        ("政權", r"即位|[即卽]皇帝位|稱帝|踐阼|受禪|禪位|改元|立皇|廢帝"),
        ("戰事", r"戰|克[之城]|攻|擊|兵|圍|伐|陷|降|破|寇|反[。，]"),
        ("災異", r"日有[食蝕]|地震|大水|大旱|大疫|星孛|月有食|大火"),
        ("政令", r"詔|赦|令|禁|罷|免|封|為|拜"),
        ("外交", r"遣使|來朝|入貢|和親"),
    ]:
        if category == "出生" and re.search("聲言|聞卿|追尊|所生", body):
            continue
        if re.search(pattern, body):
            return category
    return "紀事"


def scan(key, blocks, ctx, tables):
    distance = 0
    frame = ctx
    readings = (
        switches(key, blocks) if any(p.startswith("ws-") for p, *_ in blocks) else {}
    )
    for pid, tag, text, mentions in blocks:
        ctx = frame
        if key.startswith("beiqishu-") and text.startswith(
            "全文以中華書局、一九七二年"
        ):
            # Modern printer's date in the edition credit, retained in the witness.
            continue
        s = mask(text)
        stripped = re.sub(r"^[0-9０-９]+[、.．　 ]*", "", s).strip()
        heading = annal_year(
            ctx, key, pid, text if key.startswith("zizhi") else stripped, tag, tables
        )
        pending = list(readings.get(pid, ()))

        def apply_readings(position):
            while pending and pending[0][0] <= position:
                _, term, year, polity, era, note = pending.pop(0)
                # An in-year accession does not erase a preceding explicit
                # month. In the Southern History one transition omits the
                # intervening tenth month; leave its following days unplaced.
                if ctx.year == year and key != "nanshi-009":
                    ctx.year_ref = (pid, term)
                    ctx.polity, ctx.era = polity, era
                else:
                    ctx.setyear(year, pid, term, polity, era)
                ctx.year_note = note

        apply_readings(0)
        if heading:
            continue
        # A biographical opening may date a birth under an earlier dynasty.
        # Keep this frame local to the passage and check the explicit year cycle.
        birth = tables.birth_re.search(s)
        if birth and "「" not in s[: birth.start()]:
            era, n, cycle = birth.groups()
            pairs = tables.eras[era, numeral(n.replace("有", ""))]
            ctx = Context()
            if len(pairs) == 1:
                polity, year = next(iter(pairs))
                ctx.setyear(year, pid, birth[0], polity, era)
                ctx.conflict = CYCLE[(year - 4) % 60] != cycle
        tokens = []
        for m in TOKEN.finditer(s):
            a, b = m.span()
            excluded = EXCLUDED.get(f"{pid}@{a}")
            if excluded:
                if excluded[0] != text[a:b]:
                    raise ValueError((pid, a, excluded))
                continue
            left = s[:a].rstrip()
            right = s[b:].lstrip()
            boundary = (
                not left or left[-1] in BOUNDARY + "月年春夏秋冬" or left.isdigit()
            )
            if m["month"]:
                if birth and a == birth.end():
                    boundary = True
                if m[0][0] in "子丑寅卯辰巳午未申酉戌亥" and ctx.year not in (761, 762):
                    continue
                if right.startswith(
                    ("餘", "之間", "而", "乃", "不", "矣", "始", "以來", "有餘")
                ):
                    continue
                if not boundary and not re.search(
                    r"(?:是歲|是年|至|其|是|及|在|於|于|年)[，、]?$", left
                ):
                    continue
            elif m["gz"] or m["invalid"]:
                if left.endswith("自") and re.match(rf"(?:不食)?至[于於]?{GZ}", right):
                    boundary = True
                if re.search(r"〔[春夏秋冬]?[^〕]{1,4}月〕$", left):
                    boundary = True
                if right.startswith(
                    ("年", "歲", "月", "時", "旬", "日生人")
                ) or left.endswith(("歲在", "歲次", "太歲", "年在", "歲星在", "年號", "甲子曆", "日名")):
                    continue
                if not boundary and not left.endswith(
                    (
                        "〔",
                        "（",
                        "(",
                        "至",
                        "以",
                        "於",
                        "于",
                        "越",
                        "後",
                        "及",
                        "逮",
                        "在",
                        "日",
                        "朔",
                    )
                ):
                    continue
            elif not boundary or (
                m["edge"] and right and right[0] not in "，。、；日晦朔"
            ):
                continue
            elif m["num"] and not (
                left.endswith("月")
                or re.search(r"月[，、]$", left)
                or m[0].startswith("初")
            ):
                continue
            tokens.append(m)
        for j, m in enumerate(tokens):
            a, b = m.span()
            apply_readings(a)
            if (
                key == "houhanshu-006"
                and pid.endswith(":b0006.0")
                and m["month"]
                and s[:a].endswith("收還延光三年")
            ):
                # The old edict is quoted inside a later order to withdraw it.
                # The next paragraph continues in December of the fourth year.
                ctx = replace(frame)
                ctx.setyear(124, pid, "延光三年", "東漢", "延光")
                ctx.year_note = "收還舊詔，九月丁酉指上年廢太子之日，非本年奏請之日。"
            term = m[0]
            before = s[:a]
            quoted = before.rfind("「") > before.rfind("」")
            nxt = tokens[j + 1] if j + 1 < len(tokens) else None
            end = nxt.start() if nxt else len(s)
            gap = s[b:end]
            if key.startswith("shiji-") and not quoted:
                prev = tokens[j - 1].end() if j else 0
                for yr in re.finditer(
                    r"。((?:孝惠)?(?:元|[一二三四五六七八九十]{1,3})年)(?=[春夏秋冬，正一二三四五六七八九十])",
                    s[prev : a + 1],
                ):
                    if key == "shiji-009":
                        idx = 2 if pid.endswith(("p004", "p005")) else 3
                        n = numeral(yr[1].replace("孝惠", "")[:-1])
                        if n and n <= 8:
                            ctx.setyear(
                                (-194 if idx == 2 else -187) + n, pid, yr[1], "西漢"
                            )
                    elif key == "shiji-006" and pid.split(":")[-1] < "p064":
                        annal_year(ctx, key, pid, yr[1], tag, tables)
            if m["month"]:
                if quoted:
                    continue
                label = re.sub(r"^〔[春夏秋冬]?(?=.+月)", "", term).rstrip("〕")
                month, leap = month_value(label, ctx)
                ctx.reset_month()
                ctx.month, ctx.leap, ctx.month_ref = month, leap, (pid, a, term)
                if nxt and not nxt["month"] and not gap.strip(" ，、"):
                    continue
            elif ctx.month_ref and ctx.month_ref[0] == pid:
                pos = ctx.month_ref[1]
                if not text[pos + len(ctx.month_ref[2]) : a].strip(" ，、"):
                    a = pos
            evidence = text[a:b]
            reason, match = None, None
            rows = date_candidates(ctx, tables, key)
            parent = None
            if m["relative"] and re.search("或今日[^。]{0,10}$", before):
                reason = "hypothetical_example"
            elif m["relative"] and re.search("若|將必|聞卿|必有", s[b : b + 5]):
                reason = "possible_prediction"
            elif m["variant"] or m["gz"] and before.endswith(("〔", "（", "(")):
                reason = "variant"
            elif quoted:
                reason = "embedded_speech"
            elif m["invalid"]:
                reason = "invalid_cycle"
            elif m["month"]:
                reason = "month_only"
            elif ctx.year is None:
                reason = "missing_year"
            elif ctx.year < -219:
                reason = "outside_table"
            elif ctx.conflict:
                reason = "year_conflict"
            elif ctx.month_ref and ctx.month_ref[2].startswith("〔"):
                reason = "variant"
            elif m["relative"]:
                parent = ctx.last_ref
                if ctx.last is not None and distance + a <= 200 and ctx.last_ref:
                    delta = 0 if m[0] == "是日" else 1
                    match = following(tables, ctx.last[0], ctx.last[1] + delta)
                if not match:
                    reason = "relative_anchor"
            elif ctx.month is None:
                reason = "missing_month"
            else:
                number = (
                    numeral(term.strip("初日").replace("廿", "二十"))
                    if m["num"]
                    else None
                )
                match, reason = resolve(rows, m["gz"], number, m["edge"] or m["phase"])
                if match and ctx.last and match[0].first + match[1] - 1 < ctx.last[1]:
                    reason = "reverse_order"
                    match = None
            row, day = match or (None, None)
            jdn = row.first + day - 1 if row else None
            aid = f"{pid}@{a}"
            if not quoted:
                ctx.last = (row.polity, jdn) if row else None
                ctx.last_ref = aid if row else None
                distance = -b
            # A date's immediate narrative is a proposal. Keep the full span for re-reading.
            interval = m["gz"] and nxt and nxt["gz"] and before.endswith("自")
            if interval and gap in ("不食至于", "不食至於"):
                end = nxt.end()
            end = min(
                end, next((i + 1 for i in range(b, end) if s[i] in "。！？"), end)
            )
            if end < len(s) and s[end] in "」』" and s[end - 1] in "。！？":
                end += 1
            body = re.sub(r" +", "", s[b:end].strip(" ，、。；"))
            if interval and body == "至":
                body = ""
            cat = classify(term, gap[: end - b])
            yield dict(
                id=aid,
                key=key,
                paragraph_id=pid,
                quote_span=[a, end],
                original=evidence,
                year_ref=ctx.year_ref,
                year_note=ctx.year_note,
                month_ref=ctx.month_ref,
                relative_to=parent,
                year=row.year if row else ctx.year,
                month=row.month if row else ctx.month,
                leap=row.leap if row else ctx.leap,
                day=day,
                jdn=jdn,
                polity=row.polity if row else ctx.polity,
                reason=reason,
                ddbc=row.id if row else [r.id for r in rows],
                category=cat,
                people=[
                    p["person_id"]
                    for p in mentions
                    if p.get("person_id") and b <= p["start"] < end
                ],
                places=[],
                headline=body[:26],
                description=body[:120],
                human_reviewed=False,
            )
        apply_readings(len(text))
        distance += len(text)
