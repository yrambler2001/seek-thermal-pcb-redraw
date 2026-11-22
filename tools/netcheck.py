"""netcheck.py -- bookkeeping for the netlist readings (report-only; it decides nothing).

  netcheck.py A DIR              check one team's per-layer readings and merge them into nets
  netcheck.py A DIR1 DIR2        ... and compare two teams, layer by layer and net by net
  netcheck.py A DIR --layer L    check one layer's file only (completeness, names, duplicates)

A reading folder holds one file per copper layer (F.Cu.yaml, In1.Cu.yaml, ... B.Cu.yaml). Each file lists what
the copper of that layer joins, as read on the photo by an agent:

  - {group: F12, members: [U2.C3, VU017, R8.1], note: "...", doubt: "..."}   # joined by copper on this layer
  - {isolated: [VU003, VU004, C8.2], note: "..."}    # on this layer: joined to nothing else

Members are pad names (REF.NUM) and via ids, as drawn (work/<B>/readback.json). On each layer every pad and via
that has copper on that layer (pads by their KiCad layers, vias by their span) must appear exactly once.
Merging: one object (a via, a plated hole) is the same on every layer, so groups that share a member are joined.
That is the only rule applied; the readings themselves are the agents' decisions.
"""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

import fa

COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]


def objects(board):
    """name -> set of copper layers, from the drawn board."""
    rb = json.loads((fa.ROOT / "work" / board / "readback.json").read_text(encoding="utf-8"))
    obj = defaultdict(set)
    for it in rb["items"]:
        if it["kind"] == "pad":
            name = f"{it['ref']}.{it['pad']}" if it.get("pad") not in (None, "") else None
            if name:
                obj[name] |= {l for l in it["layers"] if l in COPPER}
        elif it["kind"] == "via":
            obj[str(it["id"])] |= {l for l in it.get("layers", COPPER) if l in COPPER}
            VIAS.add(str(it["id"]))
    return obj


def load_team(board, d, obj, out, layers=COPPER):
    """-> {layer: [(group id, set(members), entry)]}, problems printed to out."""
    d = Path(d)
    team = {}
    nprob = 0
    for layer in layers:
        f = d / f"{layer}.yaml"
        if not f.exists():
            print(f"  {layer}: file missing ({f.name})", file=out)
            nprob += 1
            continue
        data = fa.load_yaml(f) or []
        groups = []
        seen = {}
        iso_k = 0
        for i, e in enumerate(data):
            where = f"{layer} entry {i + 1}"
            if not isinstance(e, dict):
                print(f"  {where}: not a mapping", file=out); nprob += 1
                continue
            if "group" in e:
                gid, mem = str(e["group"]), e.get("members") or []
                extra = set(e) - {"group", "members", "note", "doubt"}
            elif "isolated" in e:
                mem = e.get("isolated") or []
                extra = set(e) - {"isolated", "note", "doubt"}
                gid = None
            else:
                print(f"  {where}: needs 'group' + 'members' or 'isolated'", file=out); nprob += 1
                continue
            if extra:
                print(f"  {where}: unknown field(s) {', '.join(sorted(extra))}", file=out); nprob += 1
            for m in mem:
                m = str(m)
                if m not in obj:
                    print(f"  {where}: unknown pad / via {m!r}", file=out); nprob += 1
                    continue
                if layer not in obj[m]:
                    print(f"  {where}: {m} has no copper on {layer}", file=out); nprob += 1
                if m in seen:
                    print(f"  {where}: {m} listed twice on {layer} (also {seen[m]})", file=out); nprob += 1
                seen[m] = where
            mem = {str(m) for m in mem if str(m) in obj}
            if gid is None:
                for m in sorted(mem):
                    iso_k += 1
                    groups.append((f"{layer}:iso{iso_k}", {m}, e))
            else:
                if len(mem) < 2:
                    print(f"  {where}: group {gid} has {len(mem)} member(s); single ones go under 'isolated'",
                          file=out)
                groups.append((f"{layer}:{gid}", mem, e))
        missing = sorted(m for m, ls in obj.items() if layer in ls and m not in seen)
        if missing:
            print(f"  {layer}: {len(missing)} pads / vias with copper here are not listed: "
                  f"{', '.join(missing[:40])}{' ...' if len(missing) > 40 else ''}", file=out)
            nprob += 1
        team[layer] = groups
    return team, nprob


def merge(team, obj):
    parent = {m: m for m in obj}

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    for layer, groups in team.items():
        for _, mem, _ in groups:
            mem = list(mem)
            for m in mem[1:]:
                ra, rb = find(mem[0]), find(m)
                if ra != rb:
                    parent[rb] = ra
    nets = defaultdict(set)
    for m in obj:
        nets[find(m)].add(m)
    return list(nets.values())


VIAS: set[str] = set()


def key(m):
    return (m in VIAS, m)


def show(mem, n=60):
    s = sorted(mem, key=key)
    return ", ".join(s[:n]) + (f" ... (+{len(s) - n})" if len(s) > n else "")


def partition_diff(pa, pb):
    """Sets of pa that are split in pb: [(set_a, [parts in b])]."""
    where_b = {}
    for i, s in enumerate(pb):
        for m in s:
            where_b[m] = i
    out = []
    for s in pa:
        parts = defaultdict(set)
        for m in s:
            parts[where_b.get(m, -1)].add(m)
        if len(parts) > 1:
            out.append((s, list(parts.values())))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("dirs", nargs="+")
    ap.add_argument("--all", action="store_true", help="print every net (default: nets with 2+ pads)")
    ap.add_argument("--layer", help="check only this layer's file (bookkeeping only, no merging)")
    a = ap.parse_args()
    obj = objects(a.board)
    out = sys.stdout
    teams = []
    for d in a.dirs:
        print(f"== reading {d}", file=out)
        team, nprob = load_team(a.board, d, obj, out, [a.layer] if a.layer else COPPER)
        if a.layer:
            g = team.get(a.layer, [])
            print(f"  bookkeeping problems: {nprob}; {a.layer}: {sum(1 for x in g if len(x[1]) > 1)} groups, "
                  f"{sum(1 for x in g if len(x[1]) == 1)} single", file=out)
            continue
        print(f"  bookkeeping problems: {nprob}", file=out)
        nets = merge(team, obj)
        pads_only = [n for n in nets if any(not key(m)[0] for m in n)]
        multi = [n for n in nets if sum(1 for m in n if not key(m)[0]) >= 2]
        print(f"  merged: {len(nets)} connected sets; {len(multi)} join 2+ pads; "
              f"{len(pads_only) - len(multi)} pads alone; {len(nets) - len(pads_only)} sets of vias only", file=out)
        for n in sorted(nets, key=lambda s: (-len(s), show(s, 3))):
            npads = sum(1 for m in n if not key(m)[0])
            if a.all or npads >= 2:
                print(f"  [{npads} pads, {len(n) - npads} vias] {show(n)}", file=out)
        teams.append((d, team, nets))
    if len(teams) == 2:
        (da, ta, na), (db, tb, nb) = teams
        print(f"== comparison {da} vs {db}", file=out)
        total = 0
        for layer in COPPER:
            if layer not in ta or layer not in tb:
                continue
            pa = [g[1] for g in ta[layer]]
            pb = [g[1] for g in tb[layer]]
            d1 = partition_diff(pa, pb)
            d2 = partition_diff(pb, pa)
            if not d1 and not d2:
                print(f"  {layer}: same", file=out)
                continue
            print(f"  {layer}: {len(d1)} groups of {Path(da).name} split by {Path(db).name}, "
                  f"{len(d2)} the other way", file=out)
            for s, parts in d1:
                print(f"    {Path(da).name} joins: " + "  |  ".join(f"[{show(p, 12)}]" for p in parts), file=out)
            for s, parts in d2:
                print(f"    {Path(db).name} joins: " + "  |  ".join(f"[{show(p, 12)}]" for p in parts), file=out)
            total += len(d1) + len(d2)
        d1, d2 = partition_diff(na, nb), partition_diff(nb, na)
        print(f"  merged nets: {len(d1)} nets of {Path(da).name} split by {Path(db).name}, {len(d2)} the other way",
              file=out)
        print(f"  layer differences in total: {total}", file=out)


if __name__ == "__main__":
    main()
