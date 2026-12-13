"""trackcheck.py -- what the DRAWN copper of one layer joins, compared with a netlist reading (report-only).

  trackcheck.py <B> LAYER [--work NAME] [--reading DIR] [--box X0 Y0 X1 Y1] [--groups G1,G2,...]

The drawn copper is taken from the KiCad board as read back (work/<B>/readback.json, or the private build of
draw.py --work NAME): pads with copper on LAYER, vias, track segments and filled zones on LAYER. Two pieces are
joined when their copper shapes touch or overlap. The result is compared with the reading of the same layer
(default pcb/<B>/netlist/agreed/<LAYER>.yaml where that folder exists (board Compact_Pro_PN_714_REV_D: team 1 with the third readers'
settlements), else pcb/<B>/netlist/team1/<LAYER>.yaml, the agreed netlist reading):

  joined       every member of the reading's group is in one piece of drawn copper
  open         the group's members are in more than one drawn piece (lists the pieces; a member touched by
               no drawn copper at all on this layer is listed alone). Normal for copper still to be drawn,
               e.g. pours left for the zones step.
  not drawn yet  no member of the group is touched by drawn copper (one summary line)
  EXTRA JOIN   drawn copper joins members of different reading groups (or an 'isolated' one): a misdrawn
               track, or a reading to look at again
  loose        drawn tracks that touch no pad and no via on this layer (pieces of copper on their own)

With --box only groups with a member (or loose copper) inside the box are reported; with --groups only the
named reading groups (and drawn pieces touching them). It decides nothing.
"""
from __future__ import annotations

import argparse
import io
import json
from collections import defaultdict

from shapely.geometry import Point, Polygon
from shapely.strtree import STRtree

import fa
import netcheck
import paths

EPS = 1e-3  # board units: shapes closer than this count as touching


def poly(pts):
    p = Polygon(pts)
    return p if p.is_valid else p.buffer(0)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("layer")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--reading", default=None, help="reading folder (default pcb/<B>/netlist/agreed, else team1)")
    ap.add_argument("--box", nargs=4, type=float)
    ap.add_argument("--groups", help="comma list of reading group ids (e.g. F05,F09) to report")
    a = ap.parse_args()
    L = a.layer
    rb = json.loads((fa.work_dir(a.board, a.work) / "readback.json").read_text(encoding="utf-8"))

    names, geoms, where = [], [], {}  # objects: pads / vias by name, tracks / zones by id
    for it in rb["items"]:
        k = it["kind"]
        if k == "pad" and L in (it.get("polys_by_layer") or {}) and it.get("pad") not in (None, ""):
            n = f"{it['ref']}.{it['pad']}"
            for pl in it["polys_by_layer"][L]:
                names.append(n); geoms.append(poly(pl))
            where[n] = it["at"]
        elif k == "via" and L in it.get("layers", []):
            n = str(it["id"])
            dia = (it.get("dia_by_layer") or {}).get(L, it["dia"])  # this layer's pad size (via padstack)
            r = dia / 2 if L in it.get("flashed", it["layers"]) else it["drill"] / 2  # no pad: barrel only
            names.append(n); geoms.append(Point(it["at"]).buffer(r, 32))
            where[n] = it["at"]
        elif k == "track" and it.get("layer") == L:
            n = f"track {it['id']}"
            names.append(n); geoms.append(poly(it["poly"]))
            where[n] = it["a"]
        elif k == "zone" and it.get("layer") == L and not it.get("rule_area"):
            for i, pl in enumerate(it.get("filled") or []):
                n = f"zone {it['id']}#{i + 1}"
                names.append(n); geoms.append(poly(pl))
                where[n] = pl[0]

    parent = list(range(len(names)))

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    tree = STRtree(geoms)
    for i, g in enumerate(geoms):
        for j in tree.query(g.buffer(EPS)):
            j = int(j)
            if j > i and g.distance(geoms[j]) <= EPS:
                parent[find(j)] = find(i)
    # the same pad / via can have several shapes: they are one object
    first = {}
    for i, n in enumerate(names):
        if not n.startswith(("track ", "zone ")):
            if n in first:
                parent[find(i)] = find(first[n])
            else:
                first[n] = i

    pieces = defaultdict(set)
    for i, n in enumerate(names):
        pieces[find(i)].add(n)
    def is_cu(n):  # drawn copper: a track or zone piece
        return n.startswith(("track ", "zone "))

    # a piece is drawn copper when it holds a track / zone, or two pads / vias whose copper overlaps directly
    drawn = [p for p in pieces.values() if any(is_cu(n) for n in p) or len(p) > 1]
    piece_of = {}
    for k, p in enumerate(drawn):
        for n in p:
            if not n.startswith(("track ", "zone ")):
                piece_of[n] = k

    def inbox(n):
        if not a.box:
            return True
        x, y = where.get(n, (1e9, 1e9))
        return a.box[0] <= x <= a.box[2] and a.box[1] <= y <= a.box[3]

    obj = netcheck.objects(a.board, a.work)  # the private build's objects (a board may have no shared readback yet)
    nl = paths.board_dir(a.board) / "netlist"   # pcb/<B>/netlist/ (--reading: a folder relative to the project root)
    rdir = a.reading or paths.rel(nl / "agreed" if (nl / "agreed").is_dir() else nl / "team1")
    buf = io.StringIO()
    team, nprob = netcheck.load_team(a.board, fa.ROOT / rdir, obj, buf, layers=[L])
    if nprob:
        print(f"reading {rdir} has problems on {L}:\n{buf.getvalue()}")
    groups = team.get(L, [])
    group_of = {}
    for gid, mem, _ in groups:
        for m in mem:
            group_of[m] = gid

    n_tr = sum(1 for n in names if n.startswith("track "))
    n_z = sum(1 for n in names if n.startswith("zone "))
    print(f"{a.board} {L}: drawn {n_tr} track segments, {n_z} zone fill pieces; reading {rdir} ({len(groups)} entries)"
          + (f"; box {a.box}" if a.box else ""))
    joined, opened, extra = [], [], []
    want = {g.strip() for g in a.groups.split(",")} if a.groups else None

    def wanted(gid):
        # a layer read in parts names its groups <part><id> (B.Cu.west.yaml g01 -> westg01); groups joined
        # across the parts' line are '+'-joined: any part's id selects the whole group
        return want is None or any(p.split(":", 1)[-1] in want for p in gid.split("+"))

    for gid, mem, _ in groups:
        if not any(inbox(m) for m in mem) or not wanted(gid):
            continue
        ks = defaultdict(set)
        for m in mem:
            ks[piece_of.get(m, f"none:{m}")].add(m)
        if len(mem) > 1:
            (joined if len(ks) == 1 and not str(next(iter(ks))).startswith("none:") else opened).append((gid, mem, ks))
    for k, p in enumerate(drawn):
        mem = {n for n in p if not n.startswith(("track ", "zone "))}
        gs = {group_of.get(m, "?") for m in mem}
        if len(gs) > 1 and any(inbox(m) for m in mem) and (want is None or any(wanted(g) for g in gs)):
            extra.append((k, mem, gs))
    loose = [p for p in drawn if not any(not n.startswith(("track ", "zone ")) for n in p)
             and any(inbox(n) for n in p)]

    for k, mem, gs in extra:
        print(f"EXTRA JOIN: drawn piece joins {netcheck.show(mem)}  (reading groups {', '.join(sorted(gs))})")
    for p in loose:
        ids = sorted(n for n in p)
        x, y = where[ids[0]]
        print(f"loose: {', '.join(ids[:6])}{' ...' if len(ids) > 6 else ''} near ({x:.1f}, {y:.1f}) touches no pad / via")
    untouched = [(gid, mem) for gid, mem, ks in opened if all(str(k).startswith("none:") for k in ks)]
    opened = [o for o in opened if not all(str(k).startswith("none:") for k in o[2])]
    for gid, mem, ks in opened:
        parts = []
        for k, m in sorted(ks.items(), key=lambda kv: str(kv[0])):
            parts.append(("[" if not str(k).startswith("none:") else "(no copper drawn: ") + netcheck.show(m, 20)
                         + ("]" if not str(k).startswith("none:") else ")"))
        print(f"open: {gid} in {len(ks)} pieces: {' + '.join(parts)}")
    if untouched:
        print(f"not drawn yet (no member touched by drawn copper): "
              f"{', '.join(f'{g} ({len(m)})' for g, m in untouched)}")
    print(f"summary: {len(joined)} groups joined, {len(opened)} open, {len(untouched)} not drawn yet, "
          f"{len(extra)} extra joins, {len(loose)} loose")


if __name__ == "__main__":
    main()
