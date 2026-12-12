"""samecopper.py BEFORE AFTER [--nets MAP.yaml] [--refs MAP.yaml] [--tol T] [--limit N] -- are two builds' copper and
drawings IDENTICAL? (report-only; schematic stage 2026-12-04: a renamed board must come out with the same geometry)

BEFORE / AFTER: build folders holding readback.json (and drc.json): work/<B> (the shared build), work/<B>/drafts/<NAME>
(draw.py --work NAME) or work/<B>/variants/<NAME>. Compared item by item (board units, tolerance --tol, default
1e-6 = the readback's rounding):
  pads       per (ref, number, place): copper per layer, mask openings, drill, layers / flashed layers, angle, net
  tracks     per id / segment: ends, width, layer, outline, net
  vias       per id: place, pad per layer, drill, span, flashed layers, mask openings, net
  zones      per (id, layer, piece): outline, net, filled or not (relief keep-outs too)
  fills      per (zone id, layer), teardrops per layer: the filled AREAS (kicad-cli's fill is not bit-identical from
             run to run): the largest distance between the two fills' edges must be within --fill-tol
  graphics   board graphics / outline per (id, layer, piece); footprint graphics and courtyards per (ref, layer, n)
  labels     designators: layer, place, angle, size, stroke, mirror, glyph outlines (a renamed PRINTED ref changes
             its glyphs: reported)
  footprints place, angle, side, library footprint (a part's own variant <land type>__<ref> follows the ref map),
             3D models
Names of BEFORE go through the maps first (nets OLD -> NEW; refs OLD -> NEW, rename.py's map files), so a renamed
board compares equal when only the names changed. Value / field / symbol-link changes are listed apart (not
geometry). The two DRC reports (drc.json) are compared too: counts per type and the markers' places.
Exit code 0 = identical, 1 = differences.
"""
from __future__ import annotations

import argparse
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import fa
from rename import load_map


def norm(rb, nmap, rmap):
    """readback.json -> {kind: {key: payload}} with BEFORE's names mapped (nets, refs)."""
    N = lambda n: nmap.get(n, n) if n else n
    R = lambda r: rmap.get(r, r)

    def gid(i):  # graphic ids naming a pad: 'mask xy REF.NUM', 'mask trim REF.NUM'
        m = re.fullmatch(r"(mask xy |mask trim )([^.]+)(\..*)", i or "")
        return f"{m.group(1)}{R(m.group(2))}{m.group(3)}" if m else i

    out = defaultdict(dict)
    seen = Counter()
    for it in rb["items"]:
        k = it["kind"]
        p = {a: b for a, b in it.items() if a not in ("kind", "id", "ref", "flashed")}  # flashed: flashing()
        if "net" in p:
            p["net"] = N(p["net"])
        if k == "pad":
            key = (R(it["ref"]), it["pad"], round(it["at"][0], 4), round(it["at"][1], 4))
        elif k == "label":
            key = R(it["ref"])
        elif k == "footprint":
            key = R(it["ref"])
            if p["fp"].endswith("__" + it["ref"]):  # the part's own library variant <land type>__<ref>
                p["fp"] = p["fp"][:-len(it["ref"])] + R(it["ref"])
            p = {a: b for a, b in p.items() if a not in ("value", "fields", "fields_shown", "path", "sheetname",
                                                         "sheetfile")}
        elif k in ("graphic", "court", "edge") and not it.get("id"):
            base = (R(it.get("ref", "")), k, it.get("layer"))
            seen[base] += 1
            key = base + (seen[base],)
        elif k in ("graphic", "edge"):
            base = (gid(it["id"]), k, it.get("layer"))
            seen[base] += 1
            key = base + (seen[base],)
        elif k == "zone":  # the fill is compared as an area (fills()): kicad-cli's fill is not bit-identical run to run
            base = (it.get("id"), it.get("layer"))
            seen[base] += 1
            key = base + (seen[base],)
            p["filled"] = len(p.get("filled") or []) > 0
        else:  # track, via
            key = it.get("id")
        if key in out[k]:
            key = (key, "#2")
        out[k][key] = p
    return out


def fills(rb):
    """(zone id, layer) -> the zone's fill as one shapely area (all its pieces; the teardrops: one per layer)."""
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    pieces = defaultdict(list)
    for it in rb["items"]:
        if it["kind"] == "zone" and it.get("filled"):
            pieces[(it.get("id"), it["layer"])] += [Polygon(q).buffer(0) for q in it["filled"] if len(q) >= 3]
    return {k: unary_union(v) for k, v in pieces.items()}


def flashing(rb, rmap):
    """Where vias / plated pads keep their pad on inner layers, as read back. The build reads it right after KiCad
    Python's own zone fill (before kicad-cli's refill, which the Gerbers use), and that fill is not deterministic: in
    1 of 5 identical S304_9FPS builds 19 GND vias came back without their In1.Cu pad. So it is listed apart; a real
    change there also changes the fills (compared above)."""
    R = lambda r: rmap.get(r, r)
    out = {}
    for it in rb["items"]:
        if it["kind"] == "via":
            out[("via", it.get("id"))] = it.get("flashed")
        elif it["kind"] == "pad" and it.get("attrib") == "pth":
            out[("pad", f"{R(it['ref'])}.{it['pad']}", round(it["at"][0], 4), round(it["at"][1], 4))] = it.get("flashed")
    return out


def info(rb, nmap, rmap):
    """Per footprint (BEFORE's refs mapped): value, fields, symbol link (not geometry)."""
    R = lambda r: rmap.get(r, r)
    return {R(it["ref"]): {a: it.get(a) for a in ("value", "fields", "path", "sheetname", "sheetfile")}
            for it in rb["items"] if it["kind"] == "footprint"}


def diff(a, b, tol, path=""):
    """First difference between two payloads (numbers within tol): (where, what) or None; also the largest number
    difference seen."""
    worst = [0.0]

    def rec(x, y, pth):
        if isinstance(x, bool) or isinstance(y, bool) or x is None or y is None or isinstance(x, str) or isinstance(y, str):
            return None if x == y else (pth, f"{str(x)[:80]} -> {str(y)[:80]}")
        if isinstance(x, (int, float)) and isinstance(y, (int, float)):
            d = abs(x - y)
            worst[0] = max(worst[0], d)
            return None if d <= tol else (pth, f"{x} -> {y} (by {d:.6g})")
        if isinstance(x, dict) and isinstance(y, dict):
            if set(x) != set(y):
                return (pth, f"keys {sorted(set(x) ^ set(y))} only on one side")
            for k in sorted(x):
                r = rec(x[k], y[k], f"{pth}.{k}" if pth else k)
                if r:
                    return r
            return None
        if isinstance(x, list) and isinstance(y, list):
            if len(x) != len(y):
                return (pth, f"{len(x)} items -> {len(y)} items")
            for i, (p, q) in enumerate(zip(x, y)):
                r = rec(p, q, f"{pth}[{i}]")
                if r:
                    return r
            return None
        return None if x == y else (pth, f"{str(x)[:80]} -> {str(y)[:80]}")

    r = rec(a, b, path)
    return r, worst[0]


def place(k, key, p):
    """A readable place for a report line."""
    at = p.get("at") or p.get("a") or (p.get("outline") or [None])[0] or (p.get("poly") or [None])[0]
    pos = f" @({at[0]:.2f}, {at[1]:.2f})" if isinstance(at, list) and len(at) == 2 and not isinstance(at[0], list) else ""
    if k == "pad":
        return f"pad {key[0]}.{key[1]}{pos}"
    if k in ("graphic", "court", "edge", "zone"):
        return f"{k} {' '.join(str(x) for x in key if x not in ('', None))}{pos}"
    return f"{k} {key}{pos}"


def drc_summary(d):
    if d is None:
        return None
    c = Counter()
    marks = Counter()
    for v in d.get("violations", []):
        c[(v["severity"], v["type"], bool(v.get("excluded")))] += 1
        marks[(v["type"], tuple(sorted((round(i["pos"]["x"], 4), round(i["pos"]["y"], 4))
                                       for i in v.get("items", []) if "pos" in i)))] += 1
    unc = sum(1 for v in d.get("unconnected_items", []) if not v.get("excluded"))
    return c, marks, unc


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("before")
    ap.add_argument("after")
    ap.add_argument("--nets", metavar="MAP.yaml", help="net renames {OLD: NEW} applied to BEFORE")
    ap.add_argument("--refs", metavar="MAP.yaml", help="ref renames {OLD: NEW} applied to BEFORE")
    ap.add_argument("--tol", type=float, default=1e-6, help="board units (default 1e-6)")
    ap.add_argument("--fill-tol", type=float, default=0.005,
                    help="zone fills: largest edge distance accepted, mm (default 0.005: kicad-cli's fill of the very "
                         "same board differs from run to run by up to 0.0033 mm, board Mosaic_PCB604_REV_B's ZP03 on In4.Cu, and by "
                         "~0.002 mm on teardrops)")
    ap.add_argument("--limit", type=int, default=30, help="differences listed per kind (default 30)")
    a = ap.parse_args()
    dirs = [Path(x) if Path(x).is_absolute() else fa.ROOT / x for x in (a.before, a.after)]
    rbs = []
    for d in dirs:
        if not (d / "readback.json").exists():
            fa.die(f"no readback.json in {d}")
        rbs.append(json.loads((d / "readback.json").read_text(encoding="utf-8")))
    nmap = {o: n for o, (n, _) in load_map(a.nets, "net").items()} if a.nets else {}
    rmap = {o: n for o, (n, _) in load_map(a.refs, "ref").items()} if a.refs else {}
    A, B = norm(rbs[0], nmap, rmap), norm(rbs[1], {}, {})
    print(f"before {dirs[0].relative_to(fa.ROOT) if dirs[0].is_relative_to(fa.ROOT) else dirs[0]}, after "
          f"{dirs[1].relative_to(fa.ROOT) if dirs[1].is_relative_to(fa.ROOT) else dirs[1]}; maps: {len(nmap)} nets, "
          f"{len(rmap)} refs; tolerance {a.tol:g}")
    n_diff = 0
    worst = 0.0
    fab_text = []  # renamed refs whose designator stays on the Fab layer (not printed): its text follows the rename
    for ref in sorted(set(rmap.values()) & set(A.get("label", {})) & set(B.get("label", {}))):
        pa, pb = A["label"][ref], B["label"][ref]
        if pa["layer"].endswith(".Fab") and pb["layer"].endswith(".Fab"):
            fab_text.append(ref)
            pa["polys"] = pb["polys"]
    for k in sorted(set(A) | set(B)):
        ka, kb = A.get(k, {}), B.get(k, {})
        lines = []
        for key in sorted(set(ka) - set(kb), key=str):
            lines.append(f"only before: {place(k, key, ka[key])}")
        for key in sorted(set(kb) - set(ka), key=str):
            lines.append(f"only after: {place(k, key, kb[key])}")
        for key in sorted(set(ka) & set(kb), key=str):
            r, w = diff(ka[key], kb[key], a.tol)
            worst = max(worst, w)
            if r:
                lines.append(f"{place(k, key, ka[key])}: {r[0]}: {r[1]}")
        n_diff += len(lines)
        print(f"{k:10s} {len(ka):6d} before, {len(kb):6d} after: "
              + ("identical" if not lines else f"{len(lines)} DIFFERENCES"))
        for ln in lines[:a.limit]:
            print("   ", ln)
        if len(lines) > a.limit:
            print(f"    ... {len(lines) - a.limit} more")
    # zone fills (kicad-cli's fill, teardrops included) as areas: the largest distance between the two outlines
    upm = rbs[0].get("units_per_mm", 1.0)
    ftol = a.fill_tol * upm
    fa_, fb_ = fills(rbs[0]), fills(rbs[1])
    lines, fworst = [], 0.0
    for key in sorted(set(fa_) | set(fb_), key=str):
        if key not in fa_ or key not in fb_:
            lines.append(f"zone {key[0]} {key[1]}: filled {'before' if key in fa_ else 'after'} only")
            continue
        P, Q = fa_[key], fb_[key]
        if P.symmetric_difference(Q).area == 0:
            continue
        h = P.boundary.hausdorff_distance(Q.boundary)
        fworst = max(fworst, h)
        if h > ftol:
            c = P.symmetric_difference(Q).centroid
            lines.append(f"zone {key[0]} {key[1]} fill: edges up to {h:.4g} apart (area {P.symmetric_difference(Q).area:.4g}, "
                         f"near ({c.x:.1f}, {c.y:.1f}))")
    n_diff += len(lines)
    print(f"fills      {len(fa_):6d} before, {len(fb_):6d} after: "
          + (f"identical within {a.fill_tol:g} mm (largest edge distance {fworst:.3g} board units)" if not lines
             else f"{len(lines)} DIFFERENCES"))
    for ln in lines[:a.limit]:
        print("   ", ln)
    if fab_text:
        print(f"not printed: the Fab-layer designator text of {', '.join(fab_text)} follows the ref rename")
    fl_a, fl_b = flashing(rbs[0], rmap), flashing(rbs[1], {})
    fl = [f"{' '.join(map(str, k[:2]))}: {fl_a[k]} -> {fl_b[k]}" for k in sorted(set(fl_a) & set(fl_b), key=str)
          if sorted(fl_a[k] or []) != sorted(fl_b[k] or [])]
    if fl:
        print(f"note: inner-layer pad flashing as read back differs on {len(fl)} vias / pads (read after KiCad "
              f"Python's own fill, which is not deterministic; not counted: a real change shows in the fills)")
        for ln in fl[:a.limit]:
            print("   ", ln)
    # not geometry: values, fields, symbol links
    ia, ib = info(rbs[0], nmap, rmap), info(rbs[1], {}, {})
    other = [f"{r}: {ia[r]} -> {ib[r]}" for r in sorted(set(ia) & set(ib)) if ia[r] != ib[r]]
    if other:
        print(f"not geometry (value / fields / symbol link): {len(other)} footprints differ")
        for ln in other[:a.limit]:
            print("   ", ln)
    # DRC
    ds = []
    for d in dirs:
        f = d / "drc.json"
        ds.append(drc_summary(json.loads(f.read_text(encoding="utf-8"))) if f.exists() else None)
    if None in ds:
        print("DRC: " + ("no drc.json in " + ", ".join(str(d.name) for d, s in zip(dirs, ds) if s is None)))
    else:
        (ca, ma, ua), (cb, mb, ub) = ds
        same = ca == cb and ma == mb and ua == ub
        print(f"DRC: before {sum(ca.values())} markers ({sum(v for (s, t, e), v in ca.items() if not e)} not excluded), "
              f"{ua} unconnected; after {sum(cb.values())} ({sum(v for (s, t, e), v in cb.items() if not e)}), {ub}: "
              + ("identical (types, counts, places)" if same else "DIFFERENT"))
        if not same:
            n_diff += 1
            for key in sorted(set(ca) | set(cb)):
                if ca[key] != cb[key]:
                    print(f"    {key[0]} {key[1]}{' (excluded)' if key[2] else ''}: {ca[key]} -> {cb[key]}")
            for key in sorted(set(ma) | set(mb), key=str):
                if ma[key] != mb[key]:
                    print(f"    marker {key[0]} at {key[1]}: {ma[key]} before, {mb[key]} after")
    print(f"RESULT: {'IDENTICAL' if not n_diff else f'{n_diff} differences'} (largest number difference "
          f"{worst:.3g} board units)")
    raise SystemExit(1 if n_diff else 0)


if __name__ == "__main__":
    main()
