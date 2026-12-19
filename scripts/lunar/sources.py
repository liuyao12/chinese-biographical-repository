"""Stable Unicode spans in marked CBR chapters and separate Wikisource witnesses."""

import json
from functools import lru_cache
from scripts.quotation_refs import Quotations
import re
import subprocess
from urllib.parse import quote
from .acquire import BASE, BOOKS, CACHE, LOCK, ROOT, digest, inventory

PIN = "08b07191d1c57da54309a4e682c479a9137c8f49"
YEAR = re.compile(
    r"(?:西元|公元|西曆|公曆|(?<=，)(?=前))\s*(前?)\s*([一二三四五六七八九十〇零○Ｏ0-9]+)\s*(?:年|(?=）))"
)
DIGITS = str.maketrans("一二三四五六七八九〇零○Ｏ", "1234567890000")


def heading_year(text):
    m = YEAR.search(text)
    if m:
        n = 10 if m[2] == "十" else int(m[2].translate(DIGITS))
        if n:
            return 1 - n if m[1] else n


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def write(path, data):
    temp = path.with_suffix(".tmp")
    temp.write_text(data, encoding="utf-8")
    temp.replace(path)


@lru_cache(maxsize=1)
def registry():
    works = json.loads(
        subprocess.check_output(["git", "show", PIN + ":registry/works.json"], cwd=ROOT)
    )["works"]
    return {w["id"]: {b["id"] for b in w["books"]} for w in works}


def chapter(key, title):
    book, vol = key.rsplit("-", 1)
    if book == "shiji":
        path = f"corpus/shiji/{vol}.json"
        data = json.loads(
            subprocess.check_output(["git", "show", PIN + ":" + path], cwd=ROOT)
        )
        src = data["source"]
        info = {
            k: src[k]
            for k in ("url", "revision_id", "permalink", "extent", "license_url")
        }
        info.update(
            chapter_id=data["id"],
            book_id=data["book_id"],
            work_id=data["work_id"],
            source_id=data["source_id"],
            path=path,
            commit=PIN,
            title=data["title"],
        )
        catalog = Quotations([(path, data)], None)
        for para in data["paragraphs"]:
            loc = catalog.locus({"paragraph_id": para["id"]})
            if loc[1]["chapter_id"] != info["chapter_id"] or loc[2] != para["text"]:
                raise ValueError(para["id"])
        blocks = [
            (p["id"], "p", p["text"], p.get("mentions", [])) for p in data["paragraphs"]
        ]
    else:
        from lxml import html

        raw = (CACHE / (key + ".html")).read_text()
        revision = int(re.search(r'"wgRevisionId":(\d+)', raw)[1])
        doc = html.fromstring(raw)
        name = doc.xpath("//title")[0].text_content().split(" - ")[0]
        if (
            name.replace(" ", "_").split("/")[-1] != title.split("/")[-1]
            or BOOKS[book][0] not in name
        ):
            raise ValueError((key, name))
        cid = f"ws-{key}-r{revision}"
        book_id = "b-" + key.replace("上", "a").replace("下", "c")
        if book_id not in registry()["w-" + book]:
            book_id = None
        info = dict(
            chapter_id=cid,
            work_id="w-" + book,
            book_id=book_id,
            source_id=cid,
            title=name,
            revision_id=revision,
            url=BASE + "wiki/" + quote(title),
            permalink=BASE + f"w/index.php?oldid={revision}",
            license_url=doc.xpath('//link[@rel="license"]/@href')[0],
        )
        root = doc.get_element_by_id("mw-content-text")
        for el in root.xpath('.//style|.//script|.//sup|.//*[@class="mw-editsection"]'):
            el.drop_tree()
        blocks = []
        for i, el in enumerate(
            root.xpath(".//p|.//pre|.//h2|.//h3|.//h4|.//h5|.//h6|.//dd|.//dt|.//li")
        ):
            if el.xpath(
                "ancestor::table|ancestor::ol[contains(@class,'references')]|ancestor::li|ancestor::dd|ancestor::p"
            ):
                continue
            text = el.text_content().strip()
            if not text or text.startswith(
                ("Public domain", "参阅维基百科", "參閱維基百科")
            ):
                continue
            for j, line in enumerate(text.splitlines()):
                if line.strip():
                    blocks.append((f"{cid}:b{i:04}.{j}", el.tag, line.strip(), []))
        if sum(len(x[2]) for x in blocks) < 800:
            raise ValueError(f"short witness {key}")
    info.update(
        book=BOOKS[book][0],
        volume=vol,
        blocks=len(blocks),
        characters=sum(len(x[2]) for x in blocks),
        sha256=digest(dumps(blocks).encode()),
    )
    return info, blocks


def witnesses(extend=False):
    lock = json.loads(LOCK.read_text()) if LOCK.exists() else {}
    for k, title in [(f"shiji-{n:03}", "") for n in range(1, 13)] + list(inventory()):
        info, blocks = chapter(k, title)
        if (not extend or k in lock) and lock.get(k) != info:
            raise ValueError(f"witness drift {k}")
        yield k, info, blocks
