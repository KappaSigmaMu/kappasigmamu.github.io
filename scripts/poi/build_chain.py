#!/usr/bin/env python3
"""Build public/poi-chain.json: continuous Proof-of-Ink Head spine & intake rounds.

Combines:
- public/poi-bulletin.json (Bulletin Chain IPFS CIDs for PoI photos)
- public/poi-anatomy.json (body region placement estimates)
- ../poi-lounge/society.json (founder, head, status, rank, strikes, on-chain display name)
- ../poi-lounge/account-indices.json (Kusama SS58 account indices)
- ../poi-lounge/all-submissions.json & verify/result-*.json (descriptions, parent indices)
- scripts/poi/society-joins.json (on-chain membership joins, produced by society_joins.mjs): every node's
  date, spine order and intake round come from its earliest join block
"""

from __future__ import annotations

import json
import pathlib
import re
from collections import Counter, defaultdict
from datetime import datetime

REPO_ROOT = pathlib.Path(__file__).resolve().parents[2]
LOUNGE_DIR = REPO_ROOT.parent / "poi-lounge"

STOPWORDS = {
    "org", "tak", "the", "and", "for", "not", "are", "but", "all", "can", "had", "her", "was",
    "one", "our", "out", "day", "get", "has", "him", "his", "how", "man", "new", "now", "old",
    "see", "two", "way", "who", "boy", "did", "its", "let", "put", "say", "she", "too", "use",
    "arm", "leg", "ink", "poi", "ksm", "box", "dot", "top", "red", "raw", "vid", "pic", "img",
    "hex", "bar", "art", "tag", "row", "end", "own", "yes", "non", "bad", "big", "bit", "far",
    "few", "low", "off", "per", "pre", "pro", "run", "set", "try", "via", "web", "yet", "hip",
    "rib", "toe", "jaw", "ear", "eye", "lip", "rad", "pen", "fit", "tip", "mix", "sum", "key",
    "map", "log", "uid", "ref", "doc", "pdf", "jpg", "png", "mov", "mp4", "app", "bot", "dev",
    "eth", "btc", "nft", "dao", "sig", "msg", "src", "dst", "url", "uri", "bio", "sub", "pub",
    "pri", "sec", "min", "max", "avg", "num", "val", "str", "int", "arr", "obj", "may", "mar",
    "apr", "jun", "jul", "aug", "sep", "oct", "nov", "dec", "jan", "feb", "sun", "mon", "tue",
    "wed", "thu", "fri", "sat", "etc", "amp", "cut", "fix", "add", "ten", "six", "est", "utc",
    "gmt", "pos", "neg", "nah", "huh", "wow", "lol", "omg", "wtf", "fyi", "evee",
}

TOKEN_RE = re.compile(r"\b[1-9A-HJ-NP-Za-km-z]{3,8}\b")
QUOTED_CODE_RE = re.compile(r"['\"`]([1-9A-HJ-NP-Za-km-z]{4,6})['\"`]")

# Verified parent overrides and concise archive notes. Parent links marked here were resolved from
# Kusama Society v1 events (society.Inducted headBefore / CandidateSuspended + judgeSuspendedCandidate).
CURATED_NOTES: dict[str, dict[str, object]] = {
    "Dikw9VJqJ4fJFcXuKaSqu3eSwBQM6zC8ja9rdAP3RbfeK1Y": {
        "note": "Society Founder (Genesis block). Initiated the Proof-of-Ink chain with index 4yT7E.",
    },
    "GFgA4KV6Mm2TsHwEYtXfXZCf6QzebuN7c69UJGcRF2vCDTD": {
        "parentId": "HTbdbMAMsFkUVeoMQ6pbH341DgQ1a4MpdCcaBu5N6uShJBq",
        "inkedCode": "4L2pi",
        "expectedCode": "4Lp2i",
        "note": "Inked '4L2pi' (transposed characters for Head 4Lp2i) on the right foot.",
    },
    "EGUE7VyrVLVSoaG43XVrEf3eKcgzJC8p3mFRtPUTMNLhdYs": {
        "parentId": "J9c2fcmRhhNaJAxA8yLMkxap7PEWuYc1UaaTqxunfKscjG3",
        "inkedCode": "KscjG3 / 4hyPz",
        "expectedCode": "4hyPz",
        "note": "Initially inked the address suffix 'KscjG3', then returned the next day to add Head index '4hyPz'.",
    },
    "HTbdbMAMsFkUVeoMQ6pbH341DgQ1a4MpdCcaBu5N6uShJBq": {
        "note": "Canary and parent index '4bviT' were inked mirrored; later became Society Head for 5 candidates.",
    },
    "HyfGd2kYHs8FSyY8RgzaVguJFuFDQkqFX1WJdc42nLi92nn": {
        "parentId": "FA8VcXg8Yzg9RvVrTdhcKk5JLSH1hcwrS9fr7pjFraCRWcm",
        "inkedCode": "5MbM1",
        "expectedCode": "5MbMi",
        "note": "Canary with a floppy disk and '5MbM1' for Head 5MbMi.",
    },
    "FWucepeKeQJPvh8dQwnd3jSeXN5V4MQppysZ7YbGQg5HYvx": {
        "note": "Current Society Head (2026). Inked '46cYW' referencing Head 4GcYW.",
    },
    "DzN3bMAAKKam6DBr9co4r1TBSj5X6Looh3JvNmfegiVrUgy": {
        "parentId": "D5WYdgC7f4W6jGCkQaQ3Lfe5P5F7JvfhYBAX9G6CBToMYe4",
        "inkedCode": "D5WYdgC7f4W6jGCkQaQ3Lfe5P5F7JvfhYBAX9G6CBToMYe4",
        "expectedCode": "D5WYdgC7f4W6jGCkQaQ3Lfe5P5F7JvfhYBAX9G6CBToMYe4",
        "style": "index_text",
        "note": "Suspended as a candidate at block #12,700,800 (2022-05-15), approved by the Founder at block #12,720,164. Full Head address inked on the calf.",
    },
    "E2maNj3d7YZZhpeUwCGGeThD7JX2zk1W8AUQ1Rqb2K9oDBR": {
        "parentId": "F5e8A2i3XZvA5jZTYmwcUiHzVsoTAhJDgMxZEnsFe8dq2VA",
        "inkedCode": "jN5",
        "expectedCode": "jN5",
        "style": "hex_hash",
        "wasHead": True,
        "note": "Inducted at block #3,984,000 and became Society Head. Head jN5 and its hex public key inked on the ribs.",
    },
    "EtommijqrHDFWFvBxP515oUbkXx9vK2qohzrmwpCXbU7Yx2": {
        "parentId": "HkRdC1w5XDvQQadAS2nL58mPRBCLyUCZAAiaV7DUWJgj7P8",
        "style": "dot_binary",
        "note": "Suspended as a candidate at block #10,886,400, approved by the Founder at block #12,567,703 (2022-05-06). Head 5DY4o encoded in dot binary.",
    },
    "FAQB6uujDPidwAzG99H1QLx1fnJfax97mned6eFAZtK1767": {
        "parentId": "EMR5Xpn9TsSviYpgxEPzJ9V9LYS3BZodV77QQR4HtjFUJG7",
        "inkedCode": "5LVPd",
        "expectedCode": "5LvPd",
        "style": "index_text",
        "wasHead": True,
        "note": "Inducted at block #5,136,000 and became Society Head. Inked '5LVPd' on the hip for Head 5LvPd.",
    },
    "FaQi6AhM49SdjBd7oZJftAPE6tt9mrH8AdySztpYUU1B6Vq": {
        "parentId": "FcxNWVy5RESDsErjwyZmPCW6Z8Y3fbfLzmou34YZTrbcraL",
        "style": "radial_barcode",
        "wasHead": True,
        "note": "Inducted at block #3,120,000 under Head xyt and became Society Head. Radial barcode canary on the shoulder.",
    },
    "GL2tM9Q6KL6XxMEWBg5jdjLezP4EzYsh3bqR1pjTmwDY1Mf": {
        "parentId": "F5e8A2i3XZvA5jZTYmwcUiHzVsoTAhJDgMxZEnsFe8dq2VA",
        "inkedCode": "F5e8A2i3XZvA5jZTYmwcUiHzVsoTAhJDgMxZEnsFe8dq2VA",
        "expectedCode": "F5e8A2i3XZvA5jZTYmwcUiHzVsoTAhJDgMxZEnsFe8dq2VA",
        "style": "index_text",
        "note": "Inducted at block #3,984,000 under Head jN5. Full Head address inked on the forearm.",
    },
    "HF717anMCvHUq93dqgQFMzUfbyiB64cKuXnakKAda9wWcac": {
        "parentId": "HkRdC1w5XDvQQadAS2nL58mPRBCLyUCZAAiaV7DUWJgj7P8",
        "style": "radial_barcode",
        "note": "Suspended as a candidate at block #10,180,800 under Head 5DY4o, approved by the Founder at block #12,567,585 (2022-05-06). Radial barcode tattoo.",
    },
    "Hbgxh54N33ApEZrpnYGhhvPJNYWD5LNprZodPVnSHq7QDDh": {
        "parentId": "HNnVpuhqgXRRDL8h4H39EgvvXtVYEtFSPi1XBWHcEW4cEYc",
        "style": "radial_barcode",
        "wasHead": True,
        "note": "Inducted at block #4,512,000 and became Society Head. Black canary with a radial barcode on the ribs.",
    },
    "HhH7NMA7FEkj327ZktSzkthknuQU591tLr1vX8zuc4E4JkB": {
        "parentId": "GRvRXw8jB2H9EGojmmjM4vZCeofuu91W2Zpbtr2QC5f7iLb",
        "inkedCode": "4JTnV",
        "expectedCode": "4JTnV",
        "style": "index_text",
        "note": "Inducted at block #6,480,000 under Head 4JTnV. Inked 4JTnV on the ankle.",
    },
}


def is_transposition(a: str, b: str) -> bool:
    if len(a) != len(b):
        return False
    diffs = [(i, x, y) for i, (x, y) in enumerate(zip(a, b)) if x != y]
    return (
        len(diffs) == 2
        and diffs[0][0] + 1 == diffs[1][0]
        and diffs[0][1] == diffs[1][2]
        and diffs[0][2] == diffs[1][1]
    )


def short_addr(addr: str) -> str:
    return f"{addr[:4]}…{addr[-4:]}"


def classify_style(text: str) -> str:
    low = text.lower()
    if not text.strip():
        return "unknown"
    if any(w in low for w in ("radial", "barcode", "radiating", "sunburst", "burst", "rays", "dashes")):
        return "radial_barcode"
    if any(w in low for w in ("dot", "halftone", "spiral", "binary", "concentric", "morse")):
        return "dot_binary"
    if "qr" in low:
        return "qr_code"
    if "hex" in low or "0x" in low:
        return "hex_hash"
    if "index" in low or QUOTED_CODE_RE.search(text):
        return "index_text"
    return "canary_only"


def clean_summary(desc: str) -> str:
    cleaned = re.sub(r"\s*\(i\d+[^)]*\)", "", desc)
    cleaned = re.sub(r"\s*i=?\d+[:\s]*", " ", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    if len(cleaned) > 180:
        cleaned = cleaned[:177].rstrip() + "…"
    return cleaned


def main() -> None:
    bulletin = json.loads((REPO_ROOT / "public/poi-bulletin.json").read_text())
    anatomy = json.loads((REPO_ROOT / "public/poi-anatomy.json").read_text())
    soc = json.loads((LOUNGE_DIR / "society.json").read_text())
    subs = json.loads((LOUNGE_DIR / "all-submissions.json").read_text())
    indices = json.loads((LOUNGE_DIR / "account-indices.json").read_text())

    bulletin_images: dict[str, str] = bulletin["images"]
    soc_map = {a["address"]: a for a in soc["accounts"]}
    founder: str = soc["founder"]
    current_head: str = soc["head"]
    anat_regions = anatomy["regions"]
    anat_map = {p["address"]: p for p in anatomy["placements"]}
    joins: dict[str, list[dict]] = json.loads((REPO_ROOT / "scripts/poi/society-joins.json").read_text())

    by_addr: dict[str, list[dict]] = defaultdict(list)
    for s in subs:
        if s.get("address"):
            by_addr[s["address"]].append(s)

    verify_by_addr: dict[str, dict] = {}
    for vf in sorted((LOUNGE_DIR / "verify").glob("result-*.json")):
        d = json.loads(vf.read_text())
        if isinstance(d, list):
            for item in d:
                if item.get("address"):
                    verify_by_addr[item["address"]] = item

    idx_exact: dict[str, set[str]] = defaultdict(set)
    idx_lower: dict[str, set[str]] = defaultdict(set)
    for addr, idxs in indices.items():
        for ix in idxs:
            if ix.lower() in STOPWORDS:
                continue
            idx_exact[ix].add(addr)
            if len(ix) >= 4:
                idx_lower[ix.lower()].add(addr)

    base_addrs = set(bulletin_images.keys()) | {founder}

    first_join = {a: min(js, key=lambda j: (j["at"], j["block"])) for a, js in joins.items() if js}
    # Relay and Asset Hub block numbers are not comparable (v2 moved to Asset Hub in 2025), so joins are
    # ordered by block timestamp; the block breaks ties within one chain. Equal keys = same induction.
    join_key = {a: (j["at"], j["block"]) for a, j in first_join.items()}
    # Step 1: Extract explicit parent Head links directly legible on skin
    explicit_parent: dict[str, dict] = {}

    for addr in sorted(base_addrs):
        if addr == founder:
            continue
        manual = CURATED_NOTES.get(addr, {})
        if "parentId" in manual:
            explicit_parent[addr] = {
                "parentId": manual["parentId"],
                "inkedCode": manual.get("inkedCode"),
                "expectedCode": manual.get("expectedCode"),
                "exact": manual.get("inkedCode") == manual.get("expectedCode"),
                # Parent legible on skin, or only proven by the on-chain headBefore
                "source": "ink" if manual.get("inkedCode") else "chain",
            }
            continue

        items = by_addr.get(addr, [])
        v = verify_by_addr.get(addr)
        own_idxs = set(indices.get(addr, []))
        ordered = sorted(
            items,
            key=lambda x: (0 if x.get("kind") == "finished_tattoo" else 1, x.get("date") or "9999"),
        )
        desc_text = " | ".join(s.get("description") or "" for s in ordered)
        notes_text = " | ".join(s.get("notes") or "" for s in ordered)
        if v:
            desc_text += " | " + (v.get("issues") or "")

        def scan(text: str) -> list[tuple[int, str, str, str, bool]]:
            res: list[tuple[int, str, str, str, bool]] = []
            for tok in TOKEN_RE.findall(text):
                if tok in own_idxs or tok.lower() in STOPWORDS:
                    continue
                if len(tok) == 3 and (tok.islower() or tok.isupper()):
                    if not re.search(rf"(?:index|head|parent|['\"`])\s*{re.escape(tok)}", text, re.I):
                        continue
                if tok in idx_exact:
                    for p in idx_exact[tok]:
                        if p != addr:
                            res.append((0, p, tok, tok, True))
                elif len(tok) >= 5 and tok.lower() in idx_lower:
                    for p in idx_lower[tok.lower()]:
                        if p != addr:
                            canon = next((x for x in indices.get(p, []) if x.lower() == tok.lower()), tok)
                            res.append((1, p, tok, canon, False))
                elif len(tok) == 5 and (any(c.isdigit() for c in tok) or tok.isupper()):
                    for k, ps in idx_exact.items():
                        if len(k) == 5:
                            if is_transposition(tok, k):
                                for p in ps:
                                    if p != addr:
                                        res.append((2, p, tok, k, False))
                            elif sum(c1 != c2 for c1, c2 in zip(tok, k)) == 1:
                                for p in ps:
                                    if p != addr:
                                        res.append((3, p, tok, k, False))
                    tok_5 = tok.replace("S", "5")
                    if tok_5 != tok and tok_5 in idx_exact:
                        for p in idx_exact[tok_5]:
                            if p != addr:
                                res.append((2, p, tok, tok_5, False))
            return res

        found = scan(desc_text) or scan(notes_text)
        if found:
            c_key = join_key.get(addr)

            def rank_candidate(item: tuple[int, str, str, str, bool]) -> tuple[int, int, int]:
                prio, p, _ink, _exp, _exact = item
                p_key = join_key.get(p)
                # A Head must have joined before the member who inked it
                late = 1 if c_key is not None and p_key is not None and p_key >= c_key else 0
                return (late, prio, 0 if p in base_addrs else 1)

            found.sort(key=rank_candidate)
            _, p, inked, expected, is_exact = found[0]
            explicit_parent[addr] = {
                "parentId": p,
                "inkedCode": inked,
                "expectedCode": expected,
                "exact": is_exact,
                "source": "ink",
            }

    # Only proofs with a photo, plus the Founder. Heads inked by members but without a photo
    # (4Dkum, 45243) are left out; their children fall back to round placement below.
    all_node_addrs = base_addrs

    missing_joins = sorted(a for a in all_node_addrs if a not in first_join)
    if missing_joins:
        raise SystemExit(
            "No on-chain Society join in society-joins.json for: " + ", ".join(missing_joins)
            + " (rerun scripts/poi/society_joins.mjs, or drop accounts that never became members)"
        )

    # Inked parents the timeline cannot use: no photo proof, or the chain shows the Head joined no earlier
    unusable_parent: dict[str, str] = {}
    for addr, edge in explicit_parent.items():
        p = edge["parentId"]
        if p not in all_node_addrs:
            unusable_parent[addr] = "has no photo proof"
        elif join_key[p] >= join_key[addr]:
            unusable_parent[addr] = "joined no earlier than this member on-chain"

    explicit_children: dict[str, list[str]] = defaultdict(list)
    for child, edge in explicit_parent.items():
        if child not in unusable_parent:
            explicit_children[edge["parentId"]].append(child)

    def joined_dt(addr: str) -> datetime:
        return datetime.fromisoformat(first_join[addr]["at"])

    # Step 2: Build the continuous chronological Head Spine (Founder -> proven Heads -> Current Head)
    # Any node with explicit children served as a Society Head, plus Founder and Current Head.
    # Also promote chronological round representatives during multi-month stretches without text-index Heads
    # so the timeline spine smoothly advances through every era (e.g. radial-barcode eras in 2021-2023).
    proven_heads = (
        {founder, current_head}
        | set(explicit_children.keys())
        | {a for a, m in CURATED_NOTES.items() if m.get("wasHead")}
    )

    spine_heads_set = set(proven_heads)
    # Fill quiet eras where members joined with radial/dot tattoos by promoting the earliest member of each ~45d wave
    last_head_dt = joined_dt(founder)
    for addr in sorted(all_node_addrs, key=lambda a: (join_key[a], a)):
        dt = joined_dt(addr)
        if addr in spine_heads_set:
            last_head_dt = dt
            continue
        if addr not in explicit_parent and (dt - last_head_dt).days >= 45:
            spine_heads_set.add(addr)
            last_head_dt = dt

    # Order the spine by join from Founder to Current Head
    spine_ordered = sorted(
        spine_heads_set,
        key=lambda a: (0 if a == founder else (2 if a == current_head else 1), join_key[a], a),
    )

    # Assign each spine Head its predecessor along the spine (explicit skin parent if it's on the spine, else previous vertebra)
    spine_index_of = {a: i for i, a in enumerate(spine_ordered)}
    parent_of: dict[str, str] = {}
    link_source_of: dict[str, str] = {}  # 'genesis' | 'ink' | 'chain' | 'round'

    for i, head_id in enumerate(spine_ordered):
        if i == 0:
            link_source_of[head_id] = "genesis"
            continue
        exp = explicit_parent.get(head_id)
        if (
            exp
            and head_id not in unusable_parent
            and exp["parentId"] in spine_index_of
            and spine_index_of[exp["parentId"]] < i
        ):
            parent_of[head_id] = exp["parentId"]
            link_source_of[head_id] = exp["source"]
        else:
            parent_of[head_id] = spine_ordered[i - 1]
            link_source_of[head_id] = "round"

    # Every non-spine node hangs off its inked Head, else the latest spine Head that joined before it
    # (members inducted in the same block were all candidates under the Head before them)
    for addr in sorted(all_node_addrs):
        if addr in spine_index_of:
            continue
        exp = explicit_parent.get(addr)
        if exp and addr not in unusable_parent:
            parent_of[addr] = exp["parentId"]
            link_source_of[addr] = exp["source"]
            continue
        parent_of[addr] = max(
            (h for h in spine_ordered if join_key[h] < join_key[addr]),
            key=lambda h: join_key[h],
            default=founder,
        )
        link_source_of[addr] = "round"

    # Build final children map
    children_map: dict[str, list[str]] = defaultdict(list)
    for child, parent in parent_of.items():
        children_map[parent].append(child)

    # Assemble lean, clean node records
    nodes = []
    for addr in sorted(all_node_addrs):
        soc_entry = soc_map.get(addr)
        rec = (soc_entry or {}).get("record") or {}
        ident = (soc_entry or {}).get("identity") or {}
        display_name = ident.get("display") or None

        is_founder = addr == founder
        is_current_head = addr == current_head
        is_spine = addr in spine_index_of
        was_proven_head = addr in proven_heads
        has_photo = addr in bulletin_images

        if is_founder:
            state = "founder"
        elif is_current_head:
            state = "head"
        elif soc_entry:
            raw = soc_entry.get("status", "former")
            if raw == "member":
                state = "active"
            elif raw == "suspended_member":
                state = "suspended"
            else:
                state = "former"
        else:
            state = "former"

        manual = CURATED_NOTES.get(addr, {})
        items = by_addr.get(addr, [])
        ordered = sorted(
            items,
            key=lambda x: (0 if x.get("kind") == "finished_tattoo" else 1, x.get("date") or "9999"),
        )
        primary_desc = next((s.get("description") for s in ordered if s.get("description")), "")
        full_txt = " ".join((s.get("description") or "") + " " + (s.get("notes") or "") for s in ordered)
        style = "unknown" if not has_photo else classify_style(full_txt)
        if addr in explicit_parent and style in ("canary_only", "unknown"):
            style = "index_text"
        style = str(manual.get("style", style))

        exp = explicit_parent.get(addr)
        inked_code = exp["inkedCode"] if exp else None
        expected_code = exp["expectedCode"] if exp else None

        # Concise, calm note explaining lineage & state
        note = manual.get("note")
        if not note:
            if addr in unusable_parent:
                p_lbl = (indices.get(parent_of[addr]) or [short_addr(parent_of[addr])])[0]
                note = f"Inked Head '{expected_code}', which {unusable_parent[addr]}; placed in the round following Head {p_lbl}."
            elif exp and not exp["exact"]:
                note = f"Inked '{inked_code}' referencing Head '{expected_code}'."
            elif link_source_of.get(addr) == "round":
                p_id = parent_of.get(addr, "")
                p_lbl = (indices.get(p_id) or [short_addr(p_id)])[0]
                if style in ("radial_barcode", "dot_binary", "hex_hash", "qr_code"):
                    note = f"Parent encoded via {style.replace('_', ' ')}; placed in the round following Head {p_lbl}."
                else:
                    note = f"Placed in the intake round following Head {p_lbl} by submission date."
            else:
                note = ""

        anat = anat_map.get(addr)
        body_region = None
        if anat:
            reg_label = anat_regions.get(anat["region"], {}).get("label", anat["region"])
            side = anat.get("side")
            body_region = f"{reg_label} ({side})" if side and side != "center" else reg_label

        own_idxs = indices.get(addr, [])
        p_id = parent_of.get(addr)
        join = first_join[addr]

        nodes.append(
            {
                "id": addr,
                "short": short_addr(addr),
                "index": own_idxs[0] if own_idxs else None,
                "name": display_name,
                "state": state,
                "isFounder": is_founder,
                "isCurrentHead": is_current_head,
                "isSpine": is_spine,
                "spineOrder": spine_index_of.get(addr),
                "wasHead": was_proven_head,
                "hasPhoto": has_photo,
                "cid": bulletin_images.get(addr),
                "date": join["at"][:10],
                "style": style,
                "bodyRegion": body_region,
                "strikes": rec.get("strikes", 0),
                "rank": rec.get("rank", 0),
                "parentId": p_id,
                "linkSource": link_source_of[addr],
                "inkedCode": inked_code,
                "expectedCode": expected_code,
                "joinedBlock": join["block"],
                "joinedChain": join["chain"],
                "joinedAt": join["at"],
                "note": note,
                "summary": clean_summary(primary_desc) if primary_desc else "",
            }
        )

    nodes.sort(key=lambda n: (join_key[n["id"]], n["spineOrder"] if n["spineOrder"] is not None else 9999, n["id"]))

    state_counts = Counter(n["state"] for n in nodes)
    link_counts = Counter(n["linkSource"] for n in nodes)

    output = {
        "founder": founder,
        "currentHead": current_head,
        "gateway": bulletin["gateway"],
        "spine": spine_ordered,
        "stats": {
            "total": len(nodes),
            "spineCount": len(spine_ordered),
            "verifiedInk": link_counts["ink"],
            "verifiedChain": link_counts["chain"],
            "roundLinked": link_counts["round"],
            "states": dict(state_counts),
        },
        "nodes": nodes,
    }

    out_path = REPO_ROOT / "public/poi-chain.json"
    out_path.write_text(json.dumps(output, separators=(",", ":"), ensure_ascii=False))
    print(f"Wrote {out_path} ({out_path.stat().st_size:,} bytes)")
    print(json.dumps(output["stats"], indent=2))


if __name__ == "__main__":
    main()
