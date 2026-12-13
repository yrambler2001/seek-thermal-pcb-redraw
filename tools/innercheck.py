"""innercheck.py -- what the DRAWN inner copper joins, compared with the user's numbered vias (report-only).

  innercheck.py <B> [--work NAME] [--skip N[,N...]] [--extra V1+V2[,V3+V4...]]

Boards without inner photos (the sensor boards) get their inner layers from the user's numbers
(pcb/<B>/netlist/agreed/Numbers.yaml: vias / plated pads with the same number are joined inside the board). This tool takes
the drawn copper of every inner layer (In1.Cu ... from the KiCad board as read back: work/<B>/readback.json, or the
private build of draw.py --work NAME): tracks, filled zones, the vias (one object through all layers: a via joins its
copper on every inner layer) and the plated pads (their inner pads, or their plated barrel where a pad has no inner
copper, as KiCad joins them). Two pieces on the same layer are
joined when their shapes touch. Then, per number:

  joined        every member of the number is in one piece of drawn inner copper
  open          the members are in more than one piece (listed)
  single        a number with one member (nothing to join)
  skipped       a number named with --skip (e.g. the ground plane's number, drawn as a plane in step 6)
  EXTRA JOIN    drawn inner copper joins members of different numbers, or an unnumbered via / pad, unless the pair is
                allowed with --extra (an inferred join the user decided, e.g. S206_8FPS's V006 to CAM_VCC2: --extra
                V006+V031)
  loose         inner tracks that touch no via and no pad (copper on its own)
  same-net      unnumbered vias / pads of the same net as the piece's numbered members (e.g. the GND plane on the
                grid vias the user did not number): listed, not an extra join

It decides nothing.
"""
from __future__ import annotations

import argparse
import json
from collections import defaultdict

import yaml
from shapely.geometry import Point, Polygon
from shapely.strtree import STRtree

import fa
import paths

EPS = 1e-3


def poly(pts):
    p = Polygon(pts)
    return p if p.is_valid else p.buffer(0)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--skip", default="", help="numbers not to check (comma list)")
    ap.add_argument("--extra", default="", help="allowed joins between numbers / unnumbered objects: A+B,C+D")
    a = ap.parse_args()
    rb = json.loads((fa.work_dir(a.board, a.work) / "readback.json").read_text(encoding="utf-8"))
    nf = paths.board_dir(a.board) / "netlist" / "agreed" / "Numbers.yaml"
    nums = yaml.safe_load(nf.read_text(encoding="utf-8")) or []
    num_of = {}
    for e in nums:
        if isinstance(e, dict) and "number" in e:
            for m in e.get("members", []):
                num_of[str(m)] = e["number"]
    skip = {int(s) for s in a.skip.split(",") if s.strip()}
    allowed = set()
    for pr in a.extra.split(","):
        if "+" in pr:
            x, y = pr.split("+", 1)
            allowed.add(frozenset((x.strip(), y.strip())))

    layers = sorted({L for it in rb["items"] for L in (it.get("layers") or []) if L.startswith("In")}
                    | {it.get("layer") for it in rb["items"] if str(it.get("layer", "")).startswith("In")})
    names, geoms, lay = [], [], []
    net_of = {}
    for it in rb["items"]:
        k = it["kind"]
        if k == "via":
            net_of[str(it["id"])] = it.get("net") or ""
        elif k == "pad" and it.get("pad") not in (None, ""):
            net_of[f"{it['ref']}.{it['pad']}"] = it.get("net") or ""
        if k == "via":
            for L in layers:
                if L in it.get("layers", []):
                    dia = (it.get("dia_by_layer") or {}).get(L, it["dia"])
                    r = dia / 2 if L in it.get("flashed", it["layers"]) else it["drill"] / 2
                    names.append(str(it["id"])); geoms.append(Point(it["at"]).buffer(r, 32)); lay.append(L)
        elif k == "pad" and it.get("pad") not in (None, ""):
            pbl = it.get("polys_by_layer") or {}
            for L in layers:
                if L in pbl:
                    for pl in pbl[L]:
                        names.append(f"{it['ref']}.{it['pad']}"); geoms.append(poly(pl)); lay.append(L)
                elif it.get("attrib") == "pth" and it.get("drill"):  # a plated hole without an inner pad: its barrel
                    names.append(f"{it['ref']}.{it['pad']}"); lay.append(L)
                    geoms.append(Point(it["at"]).buffer(min(it["drill"]) / 2, 32))
        elif k == "track" and it.get("layer") in layers:
            names.append(f"track {it['id']}"); geoms.append(poly(it["poly"])); lay.append(it["layer"])
        elif k == "zone" and it.get("layer") in layers and not it.get("rule_area"):
            for i, pl in enumerate(it.get("filled") or []):
                names.append(f"zone {it['id']}#{i + 1}"); geoms.append(poly(pl)); lay.append(it["layer"])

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
            if j > i and lay[i] == lay[j] and g.distance(geoms[j]) <= EPS:
                parent[find(j)] = find(i)
    first = {}
    for i, n in enumerate(names):  # a via / pad is one object through all layers
        if not n.startswith(("track ", "zone ")):
            if n in first:
                parent[find(i)] = find(first[n])
            else:
                first[n] = i
    pieces = defaultdict(set)
    for i, n in enumerate(names):
        pieces[find(i)].add(n)
    cu = [p for p in pieces.values() if any(n.startswith(("track ", "zone ")) for n in p)]
    piece_of = {}
    for k, p in enumerate(cu):
        for n in p:
            piece_of[n] = k

    print(f"{a.board}: inner layers {', '.join(layers)}; {sum(1 for n in names if n.startswith('track '))} track "
          f"shapes, {sum(1 for n in names if n.startswith('zone '))} zone pieces; numbers from Numbers.yaml")
    counts = defaultdict(int)
    for e in nums:
        if not (isinstance(e, dict) and "number" in e):
            continue
        n, mem = e["number"], [str(m) for m in e.get("members", [])]
        if n in skip:
            counts["skipped"] += 1
            continue
        if len(mem) < 2:
            counts["single"] += 1
            continue
        ks = {piece_of.get(m, f"none:{m}") for m in mem}
        if len(ks) == 1 and not str(next(iter(ks))).startswith("none:"):
            counts["joined"] += 1
            print(f"joined: {n}: {', '.join(mem)}")
        else:
            counts["open"] += 1
            parts = []
            for k in ks:
                if str(k).startswith("none:"):
                    parts.append(f"({k[5:]}: no inner copper drawn)")
                else:
                    parts.append("[" + ", ".join(sorted(m for m in mem if piece_of.get(m) == k)) + "]")
            print(f"open: {n}: " + " + ".join(parts))
    for pr in sorted(allowed, key=sorted):  # an allowed join is also a required one
        x, y = sorted(pr)
        ok = x in piece_of and piece_of.get(x) == piece_of.get(y)
        counts["joined" if ok else "open"] += 1
        print(f"{'joined' if ok else 'open'}: inferred join {x} + {y}")
    for p in cu:
        objs = sorted(n for n in p if not n.startswith(("track ", "zone ")))
        if not objs:
            counts["loose"] += 1
            print(f"loose: {', '.join(sorted(p))[:200]}")
            continue
        keys = {}
        for o in objs:
            keys.setdefault(num_of.get(o, f"unnumbered {o}"), []).append(o)
        if len(keys) > 1:
            # a pair of objects from different numbers is allowed when --extra names it, or names any two objects
            # of the same two numbers
            bad, same = [], set()
            for x in objs:
                for y in objs:
                    if x < y and num_of.get(x, f"u{x}") != num_of.get(y, f"u{y}"):
                        ok = frozenset((x, y)) in allowed or any(
                            frozenset((u, v)) in allowed for u in objs for v in objs
                            if num_of.get(u, f"u{u}") == num_of.get(x, f"u{x}") and num_of.get(v, f"u{v}") == num_of.get(y, f"u{y}"))
                        if not ok and (x not in num_of or y not in num_of) and net_of.get(x) and \
                                net_of.get(x) == net_of.get(y):
                            same.add(x if x not in num_of else y)  # an unnumbered via / pad of the same net
                            ok = True
                        if not ok:
                            bad.append((x, y))
            if same:
                counts["same-net"] += len(same)
                print(f"same-net: unnumbered {', '.join(sorted(same))} in one piece with number "
                      f"{', '.join(str(k) for k in keys if not str(k).startswith('unnumbered'))} (net {net_of.get(next(iter(same)))})")
            if bad:
                counts["EXTRA JOIN"] += 1
                desc = "; ".join(f"{k}: {', '.join(v)}" for k, v in keys.items())
                print(f"EXTRA JOIN: one piece holds {desc}")
    print("summary: " + ", ".join(f"{counts[k]} {k}" for k in ("joined", "open", "single", "skipped", "EXTRA JOIN", "loose",
                                                             "same-net")))


if __name__ == "__main__":
    main()
