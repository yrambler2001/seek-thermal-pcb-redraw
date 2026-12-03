"""gerbcheck.py BOARD [--set NAME] [--finish F] -- report-only check of the fab files (step 9), read with gerbonara
(an independent Gerber / Excellon reader, not KiCad).

  1. fab files vs the design (the KiCad board as read back by draw.py; a variant's own build for a variant set):
     every copper layer (zonecheck.py --gerber), mask openings and silk of both sides (maskcheck.py --gerber), the
     outline (Edge.Cuts strokes), the drill hits (position, diameter, plated) and the paste (inside the copper
     lands; none on the lands decided without paste). Expected: no difference beyond edge pixels.
  2. fab files vs the layer photos: the same checkers' MISSING / EXTRA (copper) and WHITE / OPEN+ / SILK+ (mask,
     silk) blobs, with pictures in work/<B>/views/gerbcheck/<set>/ for the reviewers.
Nothing is decided or changed.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from shapely.geometry import LineString
from shapely.ops import polygonize, unary_union

import fa
import gerber

TOOLS = Path(__file__).resolve().parent
COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--set", default="faithful")
    ap.add_argument("--finish", help="which finish folder (default: the set's first; the Gerbers are the same)")
    ap.add_argument("--top", type=int, default=25)
    a = ap.parse_args()
    b = fa.Board(a.board)
    F = fa.load_yaml(b.dir / "decisions" / "fab.yaml")
    s = next((x for x in F["sets"] if x["name"] == a.set), None)
    if s is None:
        fa.die(f"no set {a.set!r} in fab.yaml")
    fin = a.finish or s["finishes"][0]
    gdir = fa.ROOT / "out" / a.board / "fab" / a.set / f"{a.board}_{a.set}_{fin}"
    if not gdir.is_dir():
        fa.die(f"no fab folder {gdir}: run fab.py first")
    var = s.get("variant")
    rbdir = fa.work_dir(a.board) / "variants" / var if var else fa.work_dir(a.board)
    views = fa.work_dir(a.board) / "views" / "gerbcheck" / a.set
    views.mkdir(parents=True, exist_ok=True)
    vargs = ["--variant", var] if var else []
    print(f"fab files {gdir.relative_to(fa.ROOT)} (read with gerbonara) vs the design ({rbdir.relative_to(fa.ROOT)}"
          f"/readback.json) and the photos; pictures in {views.relative_to(fa.ROOT)}")
    summary = []
    n_cu = int((fa.load_yaml(b.dir / "decisions" / "board.yaml") or {}).get("copper_layers", 6))
    copper = ["F.Cu"] + [f"In{i}.Cu" for i in range(1, n_cu - 1)] + ["B.Cu"]  # the board's own (4 on the sensor boards)
    for L in copper:
        png = views / f"{L.replace('.', '_')}.png"
        r = subprocess.run([sys.executable, str(TOOLS / "zonecheck.py"), a.board, L, "--gerber", str(gdir), "--png",
                            str(png), "--top", str(a.top)] + vargs, capture_output=True, text=True)
        (views / f"{L.replace('.', '_')}.txt").write_text(r.stdout + r.stderr, encoding="utf-8")
        g = re.search(r"gerber .* vs the design: .*", r.stdout)
        sm = re.search(r"summary: .*", r.stdout)
        summary.append(f"{L:7s} {g.group(0) if g else r.stderr.strip()[-200:]}\n        {sm.group(0) if sm else ''}")
    for S in ("F", "B"):
        png = views / f"{S}_Mask.png"
        r = subprocess.run([sys.executable, str(TOOLS / "maskcheck.py"), a.board, S, "--gerber", str(gdir), "--png",
                            str(png), "--top", str(a.top)] + vargs, capture_output=True, text=True)
        (views / f"{S}_Mask.txt").write_text(r.stdout + r.stderr, encoding="utf-8")
        g = re.search(r"gerber .* vs the design: .*", r.stdout)
        sm = re.search(r"summary: .*", r.stdout)
        summary.append(f"{S}.Mask/Silk {g.group(0) if g else r.stderr.strip()[-200:]}\n        {sm.group(0) if sm else ''}")
    print("\n".join(summary))

    rb = json.loads((rbdir / "readback.json").read_text(encoding="utf-8"))
    # outline
    edges = [it for it in rb["items"] if it["kind"] == "edge" and len(it["poly"]) >= 2]
    # the outline's extents from its strokes (board D's arc pieces need not meet exactly, so no polygon is needed)
    board = unary_union([LineString(it["poly"]) for it in edges])
    x0, y0, x1, y1 = board.bounds
    m = 10
    x0, y0, x1, y1 = x0 - m, y0 - m, x1 + m, y1 + m
    res = 0.25
    W, H = int(math.ceil((x1 - x0) / res)), int(math.ceil((y1 - y0) / res))
    cv = gerber.Canvas(b, x0, y0, res, W, H)
    ge = cv.gerber(gerber.find(gdir, "Edge.Cuts"))
    de = np.zeros((H, W), np.uint8)

    def px(pts):
        q = (np.asarray(pts, float) - [x0, y0]) / res - 0.5
        return np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)
    for it in edges:
        g = LineString(it["poly"]).buffer(it.get("w", 0) / 2, 16)
        cv2.fillPoly(de, [px(list(g.exterior.coords))], 255, cv2.LINE_8, shift=4)
    raw = ((ge > 0) != (de > 0)).astype(np.uint8)
    op = cv2.morphologyEx(raw, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    print(f"Edge.Cuts: {raw.sum() * res * res:.1f} mil^2 differ (edge pixels), {op.sum() * res * res:.1f} after "
          f"removing slivers thinner than {3 * res:.2f}; outline {board.bounds[2] - board.bounds[0]:.3f} x "
          f"{board.bounds[3] - board.bounds[1]:.3f} {b.units}")
    # drills
    hits = gerber.drills(gdir, b)
    want = [(it["at"][0], it["at"][1], it["drill"], True) for it in rb["items"] if it["kind"] == "via"]
    want += [(it["at"][0], it["at"][1], max(it["drill"]) if isinstance(it["drill"], list) else it["drill"],
              it.get("attrib") == "pth") for it in rb["items"] if it["kind"] == "pad" and it.get("drill")]
    used, worst, bad = set(), 0.0, []
    for x, y, d, pl in want:
        j = min((k for k in range(len(hits)) if k not in used), key=lambda k: math.hypot(hits[k][0] - x, hits[k][1] - y),
                default=None)
        if j is None:
            bad.append(f"hole at ({x:.2f}, {y:.2f}) d {d:g}: no drill hit")
            continue
        used.add(j)
        dist = math.hypot(hits[j][0] - x, hits[j][1] - y)
        worst = max(worst, dist)
        if dist > 0.05 or abs(hits[j][2] - d) > 0.05 or hits[j][3] != pl:
            bad.append(f"hole at ({x:.2f}, {y:.2f}) d {d:g} {'PTH' if pl else 'NPTH'}: drill hit "
                       f"({hits[j][0]:.2f}, {hits[j][1]:.2f}) d {hits[j][2]:.3f} {'PTH' if hits[j][3] else 'NPTH'}")
    extra = len(hits) - len(used)
    print(f"drills: {len(hits)} hits, {len(want)} holes in the design; largest position difference {worst:.4f} "
          f"{b.units}; {len(bad)} mismatches, {extra} extra hits")
    for x in bad[:20]:
        print("  DRILL", x)
    # paste: inside the copper lands of its side; lands without paste decided (pad layers) get none
    for side in ("F", "B"):
        gp_ = cv.gerber(gerber.find(gdir, f"{side}.Paste"))
        gc = cv.gerber(gerber.find(gdir, f"{side}.Cu"))
        out = ((gp_ > 0) & (gc == 0)).sum() * res * res
        nolp = [it for it in rb["items"] if it["kind"] == "pad" and f"{side}.Cu" in it.get("polys_by_layer", {})
                and f"{side}.Paste" not in it.get("layers", []) and it.get("attrib") == "smd"]
        on_no = 0.0
        for it in nolp:
            mk = np.zeros((H, W), np.uint8)
            for pl in it["polys_by_layer"][f"{side}.Cu"]:
                cv2.fillPoly(mk, [px(pl)], 255, cv2.LINE_8, shift=4)
            on_no += ((mk > 0) & (gp_ > 0)).sum() * res * res
        n, _, _, _ = cv2.connectedComponentsWithStats((gp_ > 0).astype(np.uint8))
        print(f"{side}.Paste: {n - 1} apertures; {out:.1f} mil^2 outside the {side}.Cu file's copper; "
              f"{len(nolp)} lands without paste ({', '.join(sorted({it['ref'] for it in nolp}))}): "
              f"{on_no:.1f} mil^2 paste on them")


if __name__ == "__main__":
    main()
