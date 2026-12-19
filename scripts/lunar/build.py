"""Build proposal ledgers, per-chapter checkpoints and the public reading projection."""

import argparse
from collections import Counter
from dataclasses import asdict
import json
from pathlib import Path
from .acquire import CACHE, LOCK, DDBC_HASH, digest
from .sources import witnesses, write, dumps
from .parser import scan, Context, configure
from .audit import audit
from .tables import Tables

OUT = LOCK.parent
CHECK = CACHE / "checkpoints"


def checkpoint(key, info, blocks, ctx, tables, version):
    path = CHECK / (key + ".json")
    signature = digest(dumps([version, info, asdict(ctx)]).encode())
    if path.exists():
        saved = json.loads(path.read_text())
        if saved["input"] == signature and saved["hash"] == digest(
            dumps(saved["payload"]).encode()
        ):
            data = saved["payload"]
            return data["records"], Context(**data["end"])
    records = list(scan(key, blocks, ctx, tables))
    data = dict(records=records, end=asdict(ctx))
    write(
        path,
        dumps(dict(input=signature, payload=data, hash=digest(dumps(data).encode()))),
    )
    return records, ctx


def run(extend=False):
    CHECK.mkdir(exist_ok=True)
    OUT.mkdir(exist_ok=True, parents=True)
    tables = Tables()
    configure(tables)
    sources, passages, ledger = {}, {}, []
    package = Path(__file__).parent
    components = [
        package / name
        for name in ("tables.py", "sources.py", "parser.py", "chronology.py")
    ] + [package.parent / "chinese_civil_years.py"]
    version = DDBC_HASH + digest(b"".join(p.read_bytes() for p in components))
    ctx = Context()
    audits = {}
    for key, info, blocks in witnesses(extend):
        if (
            not key.startswith("zizhi")
            and key != "houhanshu-001下"
            and key not in ("songshu-002", "songshu-003")
        ):
            ctx = Context()
        passages.update({p: s for p, tag, s, ms in blocks})
        sources[key] = info
        records, ctx = checkpoint(key, info, blocks, ctx, tables, version)
        audits[key] = audit(key, blocks, records)
        ledger.extend(records)
    write(CACHE / "ledger.jsonl", "".join(dumps(a) + "\n" for a in ledger))
    write(
        CACHE / "window.jsonl",
        "".join(
            dumps(a) + "\n"
            for a in ledger
            if a["jdn"]
            and not a["leap"]
            and (
                a["month"] == 11
                and a["day"] >= 11
                or a["month"] == 12
                and a["day"] <= 21
            )
        ),
    )
    print(
        len(sources), len(passages), len(ledger), Counter(a["reason"] for a in ledger)
    )
    for book in dict.fromkeys(i["book"] for i in sources.values()):
        subset = [a for a in ledger if sources[a["key"]]["book"] == book]
        print(book, len(subset), Counter(a["reason"] for a in subset))
    if extend:
        if LOCK.exists() and not set(json.loads(LOCK.read_text())).issubset(sources):
            raise ValueError("Refusing to discard pinned sources")
        write(LOCK, json.dumps(sources, ensure_ascii=False, indent=1) + "\n")
    from .export import export

    export(sources, passages, ledger, tables)
    totals = Counter()
    for result in audits.values():
        totals.update(result["counts"])
    write(OUT / "sexagenary.json", dumps(dict(totals=totals, chapters=audits)) + "\n")
    return sources, passages, ledger


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument(
        "--extend",
        action="store_true",
        help="admit new keys while verifying every locked witness",
    )
    run(cli.parse_args().extend)
