"""Offline pilot reconciliation. Consume sanitized evidence, never contact a service."""
import json
import sys
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

EASTERN = ZoneInfo("America/New_York")
TIERS = {"Silver", "Gold", "Platinum", "Diamond"}
FUNNEL = {"visit", "registered", "return", "club_visit", "signal", "bingo", "entered",
          "marketing_opt_in", "unsubscribed", "marketing_sent", "welcome"}
PAYMENTS = {"paid", "access", "tier_tag", "refund_requested", "refunded", "revoked"}
DRAW = {"entered", "winner", "claimed", "shipped"}


def audit(events):
    counts, flags = Counter(), Counter()
    seen, registered, sources = {}, {}, Counter()
    days, welcomes, consent = set(), set(), set()
    orders, stages = defaultdict(dict), defaultdict(set)
    rows = []
    for line, event in enumerate(events, 1):
        kind = event["event"]
        when = datetime.fromisoformat(event["at"].replace("Z", "+00:00"))
        if (not when.tzinfo or kind not in FUNNEL | PAYMENTS | DRAW or
                not all(event.get(k) for k in ("id", "member")) or
                set(event) - {"id","event","at","member","source","tier","order","cents","draw"}):
            raise ValueError(f"Invalid pilot event at line {line}")
        if event["id"] in seen:
            if seen[event["id"]] != event:
                raise ValueError(f"Conflicting event ID at line {line}")
            continue
        seen[event["id"]] = event
        rows.append((when.astimezone(EASTERN), event))
    for when, e in sorted(rows, key=lambda pair: pair[0].timestamp()):
        kind, user = e["event"], e["member"]
        if kind in PAYMENTS:
            tier, ref = e.get("tier"), e.get("order")
            if not ref or tier not in TIERS:
                raise ValueError("Use verified Club membership orders only")
            record = orders[ref]
            if record.setdefault("owner", (user,tier)) != (user,tier):
                flags["account_or_tier_conflict"] += 1
                continue
            if kind in record:
                flags["duplicate_" + kind] += 1
                continue
            record[kind] = True
            if kind in ("paid","refunded"):
                cents = e.get("cents")
                if type(cents) is not int or cents <= 0:
                    raise ValueError("Expected positive USD cents")
                record[kind] = cents
                counts[kind + "_cents"] += cents
        if kind in DRAW:
            if not e.get("draw"):
                raise ValueError("Drawing reference required")
            state = stages[user, e["draw"]]
            if kind in state:
                continue  # count distinct entrants, not tickets
            required = {"winner":"entered", "claimed":"winner", "shipped":"claimed"}.get(kind)
            if required and required not in state:
                flags["missing_prior_" + required] += 1
            state.add(kind)
        if kind == "registered":
            if user in registered:
                continue
            registered[user] = when.date()
            src = e.get("source")
            sources[src if src in ("facebook","club","plant_room_reset","direct") else "unknown"] += 1
        elif kind == "return" and user in registered and when.date() == registered[user] + timedelta(days=7):
            days.add(user)
        elif kind == "marketing_opt_in":
            consent.add(user)
        elif kind == "unsubscribed":
            consent.discard(user)
        elif kind == "marketing_sent" and user not in consent:
            flags["missing_current_consent"] += 1
        elif kind == "welcome":
            if user in welcomes:
                flags["duplicate_welcome"] += 1
            welcomes.add(user)
        counts[kind] += 1
    for record in orders.values():
        if "paid" not in record:
            flags["missing_receipt"] += 1
        elif record.get("refunded",0) >= record["paid"]:
            if not record.get("revoked"):
                flags["review_refunded_access"] += 1
        else:
            for key in ("access","tier_tag"):
                if not record.get(key):
                    flags["missing_" + key] += 1
    for state in stages.values():
        if "winner" in state and "shipped" not in state:
            flags["open_fulfillment"] += 1
    return dict(counts=counts, sources=sources, day7_returners=len(days), review=flags)


if __name__ == "__main__":
    print(json.dumps(audit(json.loads(s) for s in sys.stdin if s.strip()), indent=2))
