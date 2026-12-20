"""Secondary reports about printed tables, not purported transcriptions of those books."""

from .tables import ganzhi

CASES = [
    (
        "陳垣《二十史朔閏表》",
        -203,
        "西漢",
        10,
        "乙巳",
        "黃一農〈漢初百年朔閏研究〉頁三討論十月歲首，轉述高祖三年十月應查前一欄。原表待核。",
        "https://www11.ihp.sinica.edu.tw/storage/w2_file/3104mavMmUd.pdf#page=3",
    ),
    (
        "方詩銘、方小芬《中國史曆日和中西曆日對照表》",
        -226,
        "秦",
        4,
        "丙戌",
        "濟南大學文學院〈秦簡文學文獻箋注〉「語書」條稱該表與秦王政二十年四月丙戌朔相合。早於 DDBC 本包。",
        "https://wen.ujn.edu.cn/info/1183/18894.htm",
    ),
    (
        "徐錫祺《西周（共和）至西漢曆譜》",
        -212,
        "秦",
        7,
        None,
        "〈岳麓書院秦簡「質日」初步研究〉轉述徐譜與周家臺七月癸亥朔不同，另引張培瑜主張甲子。未把張說填作徐表明文。",
        "https://m.bsm.org.cn/?qinjian%2F5940.html=",
    ),
]


def compare(tables):
    for title, y, p, m, reported, note, url in CASES:
        rows = tables.months[y, p, m, False]
        starts = sorted({ganzhi(r.first) for r in rows})
        result = (
            "outside_table"
            if not starts
            else (
                "reported_difference"
                if reported is None
                else "agreement" if starts == [reported] else "difference"
            )
        )
        yield dict(
            reference=title,
            year=y,
            polity=p,
            month=m,
            reported_first=reported,
            ddbc_first=starts,
            rows=[r.id for r in rows],
            result=result,
            note=note,
            url=url,
            source_scope="secondary_report",
            original_table_checked=False,
        )
