"""Acquire rendered witnesses once. A committed manifest pins revisions and text hashes."""

import concurrent.futures
import hashlib
import json
from pathlib import Path
import re
import subprocess
import time
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT.parent / "calendar-cache"
LOCK = ROOT / "data/lunar/sources.json"
DDBC = "https://authority.dila.edu.tw/downloads/authority_time_chinese.2012-02.zip"
DDBC_HASH = "53937ef60dbe8061a2e56aa8ef2feaaa08a1fa4d1a62a117a4b9932046f55530"
BASE = "https://zh.wikisource.org/"
BOOKS = {
    "zizhitongjian": ("資治通鑑", range(1, 295)),
    "shiji": ("史記", range(1, 13)),
    "hanshu": ("漢書", range(1, 13)),
    "houhanshu": ("後漢書", range(1, 11)),
    "sanguozhi": ("三國志", [1, 2, 3, 4, 31, 32, 33, 46, 47, 48]),
    "jinshu": ("晉書", range(1, 11)),
    "songshu": ("宋書", range(1, 11)),
    "nanqishu": ("南齊書", range(1, 9)),
    "liangshu": ("梁書", range(1, 7)),
    "chenshu": ("陳書", range(1, 7)),
    "weishu-weishou": ("魏書", range(1, 13)),
    "beiqishu": ("北齊書", range(1, 9)),
    "zhoushu": ("周書", range(1, 9)),
    "suishu": ("隋書", range(1, 6)),
    "nanshi": ("南史", range(1, 11)),
    "beishi": ("北史", range(1, 13)),
}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def get(path, url):
    if not path.exists():
        tmp = path.with_suffix(".part")
        subprocess.run(
            [
                "curl",
                "--fail",
                "--silent",
                "--show-error",
                "-L",
                "--max-time",
                "50",
                "--retry",
                "3",
                "-A",
                "CBR-calendar/1.0 (https://github.com/liuyao12/chinese-biographical-repository)",
                url,
                "-o",
                str(tmp),
            ],
            check=True,
        )
        tmp.replace(path)
        time.sleep(0.45)
    return path.read_bytes()


def acquire(pair):
    name, title = pair
    lock = json.loads(LOCK.read_text()) if LOCK.exists() else {}
    url = BASE + "wiki/" + quote(title)
    try:
        path = CACHE / (name + ".html")
        if name in lock and not path.exists():
            url = lock[name]["permalink"]
        data = get(path, url)
        rev = re.search(rb'"wgRevisionId":(\d+)', data)
        if not rev or int(rev[1]) == 0:
            raise ValueError("no revision")
        if name in lock and int(rev[1]) != lock[name]["revision_id"]:
            raise ValueError("revision changed")
    except (subprocess.CalledProcessError, ValueError) as exc:
        print(name, exc, flush=True)
        return name


def fetch(pairs):
    CACHE.mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        failed = list(filter(None, pool.map(acquire, pairs)))
    if failed:
        raise SystemExit(failed)


def inventory():
    for book, (title, nums) in BOOKS.items():
        if book == "shiji":
            continue
        width = {
            "houhanshu": 1,
            "songshu": 1,
            "sanguozhi": 2,
            "nanqishu": 1,
            "liangshu": 2,
            "chenshu": 1,
            "weishu-weishou": 1,
            "beiqishu": 1,
            "zhoushu": 2,
            "suishu": 2,
            "nanshi": 2,
        }.get(book, 3)
        for n in nums:
            parts = (
                ["上", "下"]
                if (book == "houhanshu" and n in (1, 10))
                or (book == "weishu-weishou" and n in (4, 7))
                else [""]
            )
            for part in parts:
                prefix = title + (
                    "" if book == "zizhitongjian" else "_(維基文庫點校本)"
                )
                yield f"{book}-{n:03}{part}", f"{prefix}/卷{n:0{width}}{part}"


if __name__ == "__main__":
    CACHE.mkdir(exist_ok=True)
    if digest(get(CACHE / "ddbc.zip", DDBC)) != DDBC_HASH:
        raise ValueError("DDBC archive mismatch")
    fetch(inventory())
