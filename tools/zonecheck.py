"""zonecheck.py BOARD LAYER [--work NAME] [--box X0 Y0 X1 Y1] [--thr T] [--tol MIL] [--min-area A] [--png OUT]
-- report-only: where the drawn copper of one layer and the photo's copper differ.

Drawn copper = the board read back (draw.py, or --work NAME): zone fills, tracks, lands, via rings where the via
is flashed on the layer, graphics on the layer (copper text). Photo copper = the layer photo (registration applied, as view.py / measure.py) above a
brightness threshold (Otsu over the box, or --thr), corrected by the layer's reading offset (step 5a: copper reads
0.5 mil narrower on F.Cu, 0.4 wider on B.Cu, 0.5 wider on the inner layers; --offset to change). Around every
drill hole (vias, H1) a disc of d 10 mil is not compared (barrels and holes look different on every layer).

Both differences are cleaned of slivers thinner than --tol (morphological opening; default 1 mil: edge noise and
the 0.3-0.6 mil photo registration) and listed as blobs, largest first:
  MISSING  photo copper that is not drawn (e.g. a pour finger or neck not outlined, a gap drawn too wide)
  EXTRA    drawn copper over bare laminate on the photo (e.g. a fill where the photo has a gap / pocket)
with centre, bounding box, area (mil^2) and thickness (twice the largest inscribed radius). Nothing is decided
or changed: every listed spot is to be looked at with view.py and measured with measure.py.
"""
from __future__ import annotations

import argparse
import json
import math

import cv2
import numpy as np
from shapely.geometry import LineString
from shapely.ops import polygonize, unary_union

import fa

OFFSET = {"F.Cu": 0.5, "B.Cu": -0.4, "In1.Cu": -0.5, "In2.Cu": -0.5, "In3.Cu": -0.5, "In4.Cu": -0.5}
# per board where it differs from Mosaic_PCB604_REV_B's (board Nano_PCB5070_REV_8, step 5a: F / B 0, In2 -0.4, In3 -0.7; In1 / In4 -0.5 (step 6a));
# board Compact_Pro_PN_714_REV_D, step 5a: F +0.2, B -0.1, In2 -0.5, In3 -0.7, In1 / In4 0 (+-0.3)
OFFSET_BOARD = {"Nano_PCB5070_REV_8": {"F.Cu": 0.0, "B.Cu": 0.0, "In1.Cu": -0.5, "In2.Cu": -0.4, "In3.Cu": -0.7, "In4.Cu": -0.5},
                "Compact_Pro_PN_714_REV_D": {"F.Cu": 0.2, "B.Cu": -0.1, "In1.Cu": 0.0, "In2.Cu": -0.5, "In3.Cu": -0.7, "In4.Cu": 0.0},
                "Compact_PN_297_REV_2": {"F.Cu": -0.2, "B.Cu": 0.2, "In1.Cu": 0.0, "In2.Cu": 0.0, "In3.Cu": 0.0, "In4.Cu": 0.0}}  # Compact_PN_297_REV_2 step 5a


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("layer")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--box", nargs=4, type=float, metavar=("X0", "Y0", "X1", "Y1"))
    ap.add_argument("--res", type=float, default=0.25, help="grid step in board units (default 0.25 mil)")
    ap.add_argument("--thr", type=float, help="photo brightness threshold (default: Otsu over the box)")
    ap.add_argument("--offset", type=float, help="reading offset (design width - raw width); default per layer")
    ap.add_argument("--tol", type=float, default=1.0, help="ignore differences thinner than this (mil, default 1)")
    ap.add_argument("--min-area", type=float, default=4.0, help="list blobs of at least this area (mil^2)")
    ap.add_argument("--top", type=int, default=40, help="list at most this many blobs per kind")
    ap.add_argument("--variant", metavar="NAME", help="a fab variant's build (draw.py --variant NAME): its read back board")
    ap.add_argument("--gerber", metavar="DIR", help="step 9: the fab files in DIR (read with gerbonara) take the place of "
                                                     "the drawn layer; they are first compared with the design (GERBER blobs)")
    ap.add_argument("--png", help="write a picture: photo grey, MISSING red, EXTRA blue, drawn outline green")
    a = ap.parse_args()
    L = a.layer
    b = fa.Board(a.board)
    b.use_layer(L)
    rbdir = fa.work_dir(a.board) / "variants" / a.variant if a.variant else fa.work_dir(a.board, a.work)
    rb = json.loads((rbdir / "readback.json").read_text(encoding="utf-8"))

    # board outline (Edge.Cuts) -> inside mask
    # snap outline end points that lie within 0.01 of each other (written coordinates and arc angles are rounded:
    # board Nano_PCB5070_REV_8's ends miss by ~0.001-0.002), else polygonize finds no closed outline
    ends = []

    def snap(p):
        for q in ends:
            if math.hypot(p[0] - q[0], p[1] - q[1]) < 0.01:
                return q
        ends.append(tuple(p))
        return tuple(p)

    edges = []
    for it in rb["items"]:
        if it["kind"] == "edge" and len(it["poly"]) >= 2:
            pl = [tuple(p) for p in it["poly"]]
            pl[0], pl[-1] = snap(pl[0]), snap(pl[-1])
            edges.append(LineString(pl))
    polys = list(polygonize(unary_union(edges)))
    board = max(polys, key=lambda g: g.area) if polys else None
    if a.box:
        x0, y0, x1, y1 = a.box
    elif board is not None:
        x0, y0, x1, y1 = board.bounds
    else:
        fa.die("no board outline in the readback: give --box")
    r = a.res
    W, H = int(math.ceil((x1 - x0) / r)), int(math.ceil((y1 - y0) / r))

    def px(poly):  # board units -> raster coordinates (fixed point, 4 fractional bits)
        q = (np.asarray(poly, float) - [x0, y0]) / r - 0.5
        return np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)

    def fillp(img, poly):
        if len(poly) >= 3:
            cv2.fillPoly(img, [px(poly)], 255, cv2.LINE_8, shift=4)

    def disc(img, c, rad):
        q = (np.asarray(c, float) - [x0, y0]) / r - 0.5
        cv2.circle(img, (int(round(q[0] * 16)), int(round(q[1] * 16))), int(round(rad / r * 16)), 255, -1,
                   cv2.LINE_8, shift=4)

    drawn = np.zeros((H, W), np.uint8)
    ignore = np.zeros((H, W), np.uint8)
    inside = np.zeros((H, W), np.uint8)
    if board is not None:
        fillp(inside, list(board.exterior.coords))
        for g in polys:  # NPTH cut-outs inside the outline (none on Mosaic_PCB604_REV_B) are not board
            if g is not board and board.contains(g):
                cv2.fillPoly(inside, [px(list(g.exterior.coords))], 0, cv2.LINE_8, shift=4)
    else:
        inside[:] = 255
    n_items = 0
    for it in rb["items"]:
        k = it["kind"]
        if k == "zone" and it.get("layer") == L and not it.get("rule_area"):
            for pl in it.get("filled") or []:
                fillp(drawn, pl)
                n_items += 1
        elif k == "track" and it.get("layer") == L:
            fillp(drawn, it["poly"])
            n_items += 1
        elif k == "graphic" and it.get("layer") == L and len(it.get("poly") or []) >= 2:  # copper text / shapes
            if it.get("filled") and it.get("closed"):
                fillp(drawn, it["poly"])  # texts: the glyphs, holes joined to the outline (Fracture)
            elif it.get("w"):
                cv2.polylines(drawn, [px(it["poly"])], bool(it.get("closed")), 255,
                              max(1, int(round(it["w"] / r))), cv2.LINE_8, shift=4)
            n_items += 1
        elif k == "pad":
            for pl in (it.get("polys_by_layer") or {}).get(L, []):
                fillp(drawn, pl)
                n_items += 1
            if it.get("attrib") in ("pth", "npth") and it.get("drill"):
                d = it["drill"] if isinstance(it["drill"], (int, float)) else max(it["drill"])
                disc(ignore, it["at"], d / 2 + 2)
        elif k == "via" and L in it.get("layers", []):
            if L in it.get("flashed", it["layers"]):
                disc(drawn, it["at"], (it.get("dia_by_layer") or {}).get(L, it["dia"]) / 2)
                n_items += 1
            disc(ignore, it["at"], 5.0)

    gdiff = None
    if a.gerber:  # the fab file (gerbonara, not KiCad): compared with the design, then with the photo in its place
        import gerber
        gpath = gerber.find(a.gerber, L)
        gr = gerber.Canvas(b, x0, y0, r, W, H).gerber(gpath)
        raw = (((gr > 0) != (drawn > 0)) & (inside > 0)).astype(np.uint8)
        gdiff = cv2.morphologyEx(raw, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
        print(f"gerber {gpath.name} vs the design: {raw.sum() * r * r:.1f} {b.units}^2 differ (edge pixels included), "
              f"{gdiff.sum() * r * r:.1f} after removing slivers thinner than {3 * r:.2f}")
        drawn = gr

    # photo grey on the same grid
    xs = x0 + (np.arange(W) + 0.5) * r
    ys = y0 + (np.arange(H) + 0.5) * r
    gray = b.channel(L, "gray")
    grey = np.empty((H, W), np.float32)
    for i0 in range(0, H, 256):  # in bands (memory)
        yy, xx = np.meshgrid(ys[i0:i0 + 256], xs, indexing="ij")
        p = b.to_px(np.stack([xx.ravel(), yy.ravel()], 1))
        grey[i0:i0 + 256] = fa.sample(gray, p[:, 0], p[:, 1]).reshape(xx.shape)
    sel = (inside > 0) & np.isfinite(grey)
    thr = a.thr if a.thr is not None else fa.otsu(grey[sel])
    photo = ((grey > thr) & sel).astype(np.uint8) * 255
    off = a.offset if a.offset is not None else OFFSET_BOARD.get(a.board, OFFSET).get(L, 0.0)
    k_off = int(round(abs(off) / 2 / r))
    if k_off:
        ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k_off + 1, 2 * k_off + 1))
        photo = cv2.dilate(photo, ker) if off > 0 else cv2.erode(photo, ker)

    valid = (inside > 0) & (ignore == 0) & np.isfinite(grey)
    missing = ((photo > 0) & (drawn == 0) & valid).astype(np.uint8)
    extra = ((drawn > 0) & (photo == 0) & valid).astype(np.uint8)
    kt = max(1, int(round(a.tol / r)))
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kt, kt))
    missing_o = cv2.morphologyEx(missing, cv2.MORPH_OPEN, ker)
    extra_o = cv2.morphologyEx(extra, cv2.MORPH_OPEN, ker)

    print(f"{a.board} {L}: box x {x0:.1f}..{x1:.1f} y {y0:.1f}..{y1:.1f}, grid {r} {b.units}; drawn {n_items} copper "
          f"shapes; photo threshold {thr:.1f} ({'given' if a.thr is not None else 'Otsu'}), reading offset {off:+.2f} "
          f"(photo copper {'grown' if off > 0 else 'shrunk'} by {k_off * r:.2f}); differences thinner than "
          f"{kt * r:.2f} ignored, blobs >= {a.min_area} {b.units}^2 listed")

    def blobs(mask, name):
        n, lab, st, cen = cv2.connectedComponentsWithStats(mask, connectivity=8)
        dist = cv2.distanceTransform(mask, cv2.DIST_L2, 5)
        out = []
        for i in range(1, n):
            area = st[i, cv2.CC_STAT_AREA] * r * r
            if area < a.min_area:
                continue
            bx, by, bw, bh = st[i, 0], st[i, 1], st[i, 2], st[i, 3]
            sub = dist[by:by + bh, bx:bx + bw][lab[by:by + bh, bx:bx + bw] == i]
            out.append((area, x0 + (cen[i][0] + 0.5) * r, y0 + (cen[i][1] + 0.5) * r,
                        x0 + bx * r, y0 + by * r, x0 + (bx + bw) * r, y0 + (by + bh) * r, 2 * float(sub.max()) * r))
        out.sort(reverse=True)
        tot = sum(o[0] for o in out)
        print(f"{name}: {len(out)} blobs, {tot:.0f} {b.units}^2")
        for o in out[:a.top]:
            print(f"  {name:7s} at ({o[1]:.1f}, {o[2]:.1f})  box x {o[3]:.1f}..{o[5]:.1f} y {o[4]:.1f}..{o[6]:.1f}"
                  f"  area {o[0]:.1f}  thick {o[7]:.1f}")
        if len(out) > a.top:
            print(f"  ... {len(out) - a.top} smaller {name} blobs not listed (--top)")
        return len(out)

    nm_ = blobs(missing_o, "MISSING")
    ne_ = blobs(extra_o, "EXTRA")
    ng_ = blobs(gdiff, "GERBER") if gdiff is not None else None
    print(f"summary: {nm_} MISSING, {ne_} EXTRA{f', {ng_} GERBER (fab file vs design)' if ng_ is not None else ''} "
          f"(report only: look at each with view.py, measure with measure.py)")

    if a.png:
        g8 = np.nan_to_num(grey, nan=0).clip(0, 255).astype(np.uint8)
        img = cv2.cvtColor(g8, cv2.COLOR_GRAY2BGR)
        img = (img * 0.6).astype(np.uint8)
        img[missing_o > 0] = (0, 0, 255)
        img[extra_o > 0] = (255, 80, 0)
        cnt, _ = cv2.findContours((drawn > 0).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        cv2.drawContours(img, cnt, -1, (0, 200, 0), 1)
        cv2.imwrite(a.png, img)
        print(f"picture: {a.png} ({W} x {H} px, {1 / r:.0f} px per {b.units})")


if __name__ == "__main__":
    main()
