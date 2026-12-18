"""Account for every non-overlapping sexagenary pair in the locked blocks."""

from collections import Counter, defaultdict
import re
from .parser import GZ, mask
from .sources import heading_year

CYCLE_TERM = re.compile(GZ)


def audit(key, blocks, records):
    accounted = defaultdict(set)
    for a in records:
        match = CYCLE_TERM.search(a["original"])
        if match:
            pos = a["quote_span"][0] + match.start()
            accounted[a["paragraph_id"]].add(pos)
    counts = Counter()
    exceptions = []
    for pid, _, text, _ in blocks:
        body = mask(text)
        heading = (
            key.startswith("zizhi")
            and len(text) < 70
            and heading_year(text) is not None
        )
        for match in CYCLE_TERM.finditer(text):
            i = match.start()
            if i in accounted[pid]:
                accounted[pid].remove(i)
                status = "ledger"
            elif body[i] == " ":
                status = "annotation"
            elif heading:
                status = "annual_heading"
            else:
                left, right = body[:i], body[match.end() :]
                if left.endswith(
                    ("歲在", "歲次", "歲實", "年在", "今茲")
                ) or right.startswith(("年", "歲", "之年", "終入宋年", "始係西晉")):
                    status = "year_context"
                elif left.endswith(
                    ("建元", "改元", "年號", "《", "蒲")
                ) or right.startswith(("制。", "土斷", "兵」")):
                    status = "name_context"
                else:
                    status = "needs_review"
                exceptions.append([pid, i, match[0], status])
            counts[status] += 1
    if any(accounted.values()):
        raise ValueError(("sexagenary offset not found", key))
    return dict(counts=counts, exceptions=exceptions)
