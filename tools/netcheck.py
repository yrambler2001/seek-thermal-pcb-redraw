"""netcheck.py -- bookkeeping for the netlist readings (report-only; it decides nothing).

  netcheck.py <B> DIR            check one team's per-layer readings and merge them into nets
  netcheck.py <B> DIR1 DIR2      ... and compare two teams, layer by layer and net by net
  netcheck.py <B> DIR --layer L  check one layer's file only (completeness, names, duplicates)
  netcheck.py <B> DIR --layer L --part NAME --x X0 X1
                                 check one part of a layer read in parts (L.NAME.yaml; completeness for the
                                 objects whose centre x lies in [X0, X1))

A reading folder holds one file per copper layer (F.Cu.yaml, In1.Cu.yaml, ... B.Cu.yaml). Each file lists what
the copper of that layer joins, as read on the photo by an agent:

  - {group: F12, members: [U2.C3, VU017, R8.1], note: "...", doubt: "..."}   # joined by copper on this layer
  - {isolated: [VU003, VU004, C8.2], note: "..."}    # on this layer: joined to nothing else

Members are pad names (REF.NUM) and via ids, as drawn (work/<B>/readback.json). On each layer every pad and via
that has copper on that layer (pads by their KiCad layers, vias by their span) must appear exactly once.
Merging: one object (a via, a plated hole) is the same on every layer, so groups that share a member are joined.
That is the only rule applied; the readings themselves are the agents' decisions.

A layer may be read in parts by several readers (board Compact_Pro_PN_714_REV_D's B.Cu: B.Cu.west.yaml + B.Cu.east.yaml, used when
B.Cu.yaml does not exist). Each part lists the objects of its own area exactly once; a group whose copper crosses
into another part's area names the first objects it reaches there under `ext: [...]` (not counted as listed).
The parts' groups that share a member or an ext name are joined into one group of the layer; an ext name that the
other part lists as isolated is reported.

Copper layers on which no drawn object has copper (the sensor boards' provisional 2-layer builds) are skipped.

The sensor boards' inner layers have no photos; the user's numbers photo says which vias join there (the same number =
one inner connection, per photo). A reading folder may then hold `Numbers.yaml`, the user's numbers as transcribed:

  - {number: 7, members: [V003, V017, TH1.1], note: "...", doubt: "..."}   # the same number on these objects
  - {unnumbered: [V001, V002], note: "..."}                               # vias with no number

Every via appears exactly once (under a number or unnumbered); pads and holes appear only where a number sits on them.
A number on one object only is a group of one. The numbered groups join like a layer's groups (they are the inner
joins); two readings' numbers are compared like a layer, and by label (which number each object carries).
"""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

import fa

COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]


def objects(board, work=None):
    """name -> set of copper layers, from the drawn board (work/<B>/readback.json, or draw.py --work NAME's)."""
    rb = json.loads((fa.work_dir(board, work) / "readback.json").read_text(encoding="utf-8"))
    obj = defaultdict(set)
    for it in rb["items"]:
        if it["kind"] == "pad":
            name = f"{it['ref']}.{it['pad']}" if it.get("pad") not in (None, "") else None
            if name:
                obj[name] |= {l for l in it["layers"] if l in COPPER}
            if name and it.get("at"):
                POS[name] = tuple(it["at"])
        elif it["kind"] == "via":
            obj[str(it["id"])] |= {l for l in it.get("layers", COPPER) if l in COPPER}
            VIAS.add(str(it["id"]))
            if it.get("at"):
                POS[str(it["id"])] = tuple(it["at"])
    return obj


def load_team(board, d, obj, out, layers=COPPER, part=None, xr=None):
    """-> {layer: [(group id, set(members), entry)]}, problems printed to out."""
    d = Path(d)
    team = {}
    nprob = 0
    for layer in layers:
        if not any(layer in ls for ls in obj.values()):
            continue
        f = d / f"{layer}.yaml"
        if part:
            files = [d / f"{layer}.{part}.yaml"]
        elif f.exists():
            files = [f]
        else:
            files = sorted(d.glob(f"{layer}.*.yaml"))
        if not files or not all(x.exists() for x in files):
            print(f"  {layer}: file missing ({files[0].name if files else f.name})", file=out)
            nprob += 1
            continue
        data = []
        for ff in files:
            data += [(ff.name, k + 1, e) for k, e in enumerate(fa.load_yaml(ff) or [])]
        groups = []
        seen = {}
        exts = {}
        iso_k = 0
        seen_i = {}
        for i, (fname, k, e) in enumerate(data):
            where = f"{fname} entry {k}"
            if not isinstance(e, dict):
                print(f"  {where}: not a mapping", file=out); nprob += 1
                continue
            ext = []
            if "group" in e:
                gid, mem = str(e["group"]), e.get("members") or []
                ext = e.get("ext") or []
                extra = set(e) - {"group", "members", "ext", "note", "doubt"}
            elif "isolated" in e:
                mem = e.get("isolated") or []
                extra = set(e) - {"isolated", "note", "doubt"}
                gid = None
            else:
                print(f"  {where}: needs 'group' + 'members' or 'isolated'", file=out); nprob += 1
                continue
            if extra:
                print(f"  {where}: unknown field(s) {', '.join(sorted(extra))}", file=out); nprob += 1
            for m in list(mem) + list(ext):
                m = str(m)
                if m not in obj:
                    print(f"  {where}: unknown pad / via {m!r}", file=out); nprob += 1
                    continue
                if layer not in obj[m]:
                    print(f"  {where}: {m} has no copper on {layer}", file=out); nprob += 1
            for m in mem:
                m = str(m)
                if m not in obj:
                    continue
                if m in seen:
                    print(f"  {where}: {m} listed twice on {layer} (also {seen[m]})", file=out); nprob += 1
                seen[m] = where
                seen_i[m] = i
                if xr and m in POS and not (xr[0] <= POS[m][0] < xr[1]):
                    print(f"  {where}: {m} at x {POS[m][0]:.1f} lies outside this part's area "
                          f"[{xr[0]:g}, {xr[1]:g}): name it under ext instead", file=out); nprob += 1
            for m in ext:
                exts.setdefault(str(m), []).append(where)
            mem = {str(m) for m in list(mem) + list(ext) if str(m) in obj}
            if gid is None:
                for m in sorted(mem):
                    iso_k += 1
                    groups.append((f"{layer}:iso{iso_k}", {m}, e))
            else:
                if len(mem) < 2:
                    print(f"  {where}: group {gid} has {len(mem)} member(s); single ones go under 'isolated'",
                          file=out)
                groups.append((f"{layer}:{fname.rsplit('.', 2)[-2] if len(files) > 1 else ''}{gid}", mem, e))
        if len(files) > 1:
            for m, wh in sorted(exts.items()):
                if m in seen and "isolated" in data[seen_i[m]][2]:
                    print(f"  {layer}: {m} is named under ext ({'; '.join(wh)}) but listed as isolated in "
                          f"{seen[m]}", file=out); nprob += 1
                elif m not in seen:
                    print(f"  {layer}: ext name {m} ({'; '.join(wh)}) is listed by no part", file=out); nprob += 1
            # join the parts' groups that share a member or an ext name
            parent = list(range(len(groups)))

            def find(a):
                while parent[a] != a:
                    parent[a] = parent[parent[a]]
                    a = parent[a]
                return a
            owner = {}
            for k, (_, mem, _) in enumerate(groups):
                for m in mem:
                    if m in owner:
                        ra, rb = find(owner[m]), find(k)
                        if ra != rb:
                            parent[rb] = ra
                    else:
                        owner[m] = k
            joined = defaultdict(list)
            for k in range(len(groups)):
                joined[find(k)].append(k)
            groups = [("+".join(groups[k][0] for k in ks), set().union(*(groups[k][1] for k in ks)), groups[ks[0]][2])
                      for ks in joined.values()]
        missing = sorted(m for m, ls in obj.items() if layer in ls and m not in seen
                         and (not xr or (m in POS and xr[0] <= POS[m][0] < xr[1])))
        if missing:
            print(f"  {layer}: {len(missing)} pads / vias with copper here are not listed: "
                  f"{', '.join(missing[:40])}{' ...' if len(missing) > 40 else ''}", file=out)
            nprob += 1
        team[layer] = groups
    return team, nprob


def load_numbers(d, obj, out):
    """Numbers.yaml -> (groups [(id, set(members), entry)], labels {object: number}, problems); None if no file."""
    f = Path(d) / "Numbers.yaml"
    if not f.exists():
        return None
    groups, labels, seen, nprob = [], {}, {}, 0
    for k, e in enumerate(fa.load_yaml(f) or []):
        where = f"Numbers.yaml entry {k + 1}"
        if not isinstance(e, dict) or ("number" in e) == ("unnumbered" in e):
            print(f"  {where}: needs 'number' + 'members' or 'unnumbered'", file=out); nprob += 1
            continue
        num = str(e["number"]) if "number" in e else None
        mem = (e.get("members") if num is not None else e.get("unnumbered")) or []
        extra = set(e) - ({"number", "members", "note", "doubt"} if num is not None else {"unnumbered", "note", "doubt"})
        if extra:
            print(f"  {where}: unknown field(s) {', '.join(sorted(extra))}", file=out); nprob += 1
        good = set()
        for m in map(str, mem):
            if m not in obj:
                print(f"  {where}: unknown pad / via {m!r}", file=out); nprob += 1
                continue
            if num is None and m not in VIAS:
                print(f"  {where}: {m} is not a via (only vias are listed as unnumbered)", file=out); nprob += 1
            if m in seen:
                print(f"  {where}: {m} listed twice (also {seen[m]})", file=out); nprob += 1
            seen[m] = where
            good.add(m)
            if num is not None:
                labels[m] = num
        if num is not None:
            if any(g[0] == f"N:{num}" for g in groups):
                print(f"  {where}: number {num} listed twice", file=out); nprob += 1
            groups.append((f"N:{num}", good, e))
        else:
            groups += [(f"N:none:{m}", {m}, e) for m in sorted(good)]
    missing = sorted(v for v in VIAS if v in obj and v not in seen)
    if missing:
        print(f"  Numbers: {len(missing)} vias not listed: {', '.join(missing[:40])}{' ...' if len(missing) > 40 else ''}",
              file=out)
        nprob += 1
    return groups, labels, nprob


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
POS: dict = {}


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
    ap.add_argument("--work", help="the drawn objects from the private build of draw.py --work NAME")
    ap.add_argument("--all", action="store_true", help="print every net (default: nets with 2+ pads)")
    ap.add_argument("--layer", help="check only this layer's file (bookkeeping only, no merging)")
    ap.add_argument("--part", help="with --layer: check only the part file LAYER.PART.yaml")
    ap.add_argument("--x", nargs=2, type=float, metavar=("X0", "X1"),
                    help="with --part: that part's area (object centres X0 <= x < X1)")
    a = ap.parse_args()
    obj = objects(a.board, a.work)
    out = sys.stdout
    teams = []
    for d in a.dirs:
        print(f"== reading {d}", file=out)
        team, nprob = load_team(a.board, d, obj, out, [a.layer] if a.layer else COPPER, a.part, a.x)
        if a.layer:
            g = team.get(a.layer, [])
            print(f"  bookkeeping problems: {nprob}; {a.layer}: {sum(1 for x in g if len(x[1]) > 1)} groups, "
                  f"{sum(1 for x in g if len(x[1]) == 1)} single", file=out)
            continue
        labels = {}
        nb = load_numbers(d, obj, out)
        if nb is not None:
            team["Numbers"], labels, np2 = nb
            nprob += np2
            print(f"  Numbers: {sum(1 for g in team['Numbers'] if g[0].startswith('N:') and not g[0].startswith('N:none'))}"
                  f" numbers on {len(labels)} objects; "
                  f"{sum(1 for g in team['Numbers'] if g[0].startswith('N:none'))} vias unnumbered", file=out)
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
        teams.append((d, team, nets, labels))
    if len(teams) == 2:
        (da, ta, na, la), (db, tb, nb, lb) = teams
        print(f"== comparison {da} vs {db}", file=out)
        total = 0
        if la or lb:
            diff = sorted((m for m in set(la) | set(lb) if la.get(m) != lb.get(m)), key=key)
            print(f"  Numbers by label: {len(diff)} objects read differently"
                  + "".join(f"\n    {m}: {Path(da).name} {la.get(m, '-')} / {Path(db).name} {lb.get(m, '-')}"
                            for m in diff), file=out)
            total += len(diff)
        for layer in COPPER + ["Numbers"]:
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
