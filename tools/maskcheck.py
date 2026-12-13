"""maskcheck.py BOARD SIDE [--work NAME] [--box X0 Y0 X1 Y1] [--smax S] [--slam S] [--hlam H] [--tol MIL] [--png OUT]
-- report-only: where the drawn solder mask openings / silkscreen of one side and the mask photo differ.

SIDE: F (photo F.Mask = 1Top, layers F.Mask / F.SilkS) or B (photo B.Mask, layers B.Mask / B.SilkS).
The mask photo (registration applied, as view.py / measure.py) is split into WHITE = not mask and MASK by colour
(OpenCV HSV, h 0-180), from the step 7 surveys' sample points:
  finish in an opening    S ~5-36 (V ~250)         silk ink               S ~31-47 (V ~250)
  laminate in an opening  h 77-94, S 61-87         mask over copper       h 54-74, S 96-152
  mask over laminate      h ~84, S 167-200         thin / worn mask (Compact_PN_297_REV_2)   h 16-19, S 65-86
WHITE = S <= --smax (55), or S <= --slam (130) with h >= --hlam (75) (bare laminate inside an opening).
A board's own values (another mask colour) come from frame.yaml `maskcheck:` (per mask photo); an optional dark
laminate class there, `dark: {hmax, smax, vmax}` (or --dark HMAX SMAX VMAX), also counts as WHITE: h <= hmax and
S <= smax and V <= vmax (the sensor boards: S206_8FPS's olive bare laminate in its die window, h ~37, S ~105, V ~115).
Drawn (the board read back by draw.py, or --work NAME):
  OPEN = the side's mask openings: lands grown by their mask expansion, untented vias (ring + expansion),
         mask graphics (filled shapes, lines with their width)
  SILK = the side's silkscreen: designators (reference texts), board / footprint texts and lines
Differences, cleaned of slivers thinner than --tol (default 1.5 mil: edge noise, registration, ink spread) and
listed as blobs, largest first:
  WHITE    photo white that is neither a drawn opening nor drawn silk (a missing opening or silk element, or a
           drawn one too small); `cu` = how much of it lies on drawn copper of the side (an opening shows copper
           finish; silk can be anywhere)
  OPEN+    a drawn opening where the photo has mask (opening drawn too large / not on the photo)
  SILK+    drawn silk where the photo has mask (outside drawn openings: the fab clips silk there)
The fab printed the mask and the silk slightly shifted against the copper (step 7 surveys; not drawn, the user's
choice): before comparing, the drawn openings / silk are moved by that shift (--mask-shift / --silk-shift DX DY;
defaults F: mask (+0.1, -1.4), silk (+2.1, -2.5); B: mask (+1.0, -0.6), silk (0, 0): no reference on the bottom).
Around every via (d 20: hole and ring; a tented ring shows through the mask as a cream / khaki disc) and every
plated hole (drill + 4) nothing is compared: look at the vias with view.py.
Nothing is decided or changed: look at every listed spot with view.py and measure it with measure.py.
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


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("side", choices=["F", "B"])
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--box", nargs=4, type=float, metavar=("X0", "Y0", "X1", "Y1"))
    ap.add_argument("--res", type=float, default=0.25, help="grid step in board units (default 0.25 mil)")
    ap.add_argument("--smax", type=float, default=None, help="photo white: HSV saturation at most this (default 55, or frame.yaml maskcheck)")
    ap.add_argument("--slam", type=float, default=None, help="laminate in an opening: S at most this (default 130) ...")
    ap.add_argument("--hlam", type=float, default=None, help="... with hue at least this (default 75; OpenCV 0-180)")
    ap.add_argument("--dark", nargs=3, type=float, metavar=("HMAX", "SMAX", "VMAX"), default=None,
                    help="dark bare laminate in an opening: h <= HMAX and S <= SMAX and V <= VMAX (default off, or "
                         "frame.yaml maskcheck dark)")
    ap.add_argument("--tol", type=float, default=1.5, help="ignore differences thinner than this (mil, default 1.5)")
    ap.add_argument("--min-area", type=float, default=4.0, help="list blobs of at least this area (mil^2)")
    ap.add_argument("--top", type=int, default=40, help="list at most this many blobs per kind")
    ap.add_argument("--mask-shift", nargs=2, type=float, metavar=("DX", "DY"),
                    help="fab mask registration applied to the drawn openings before comparing (default per side)")
    ap.add_argument("--silk-shift", nargs=2, type=float, metavar=("DX", "DY"),
                    help="fab silk registration applied to the drawn silk before comparing (default per side)")
    ap.add_argument("--variant", metavar="NAME", help="a fab variant's build (draw.py --variant NAME): its read back board")
    ap.add_argument("--gerber", metavar="DIR", help="step 9: the fab files in DIR (read with gerbonara) take the place of "
                                                     "the drawn layer; they are first compared with the design (GERBER blobs)")
    ap.add_argument("--png", help="picture: photo grey, WHITE red, OPEN+ blue, SILK+ magenta, drawn outlines")
    a = ap.parse_args()
    S = a.side
    ML, SL, CL = f"{S}.Mask", f"{S}.SilkS", f"{S}.Cu"
    b = fa.Board(a.board)
    b.use_layer(ML)
    # colour classes of this board's mask photo (frame.yaml `maskcheck: {F.Mask: {smax, slam, hlam}, ...}`, from the
    # step 7 surveys' sample points); the options override them
    cls = ((b.frame or {}).get("maskcheck") or {}).get(ML) or {}
    for k, dv in (("smax", 55.0), ("slam", 130.0), ("hlam", 75.0)):
        if getattr(a, k) is None:
            setattr(a, k, float(cls.get(k, dv)))
    if a.dark is None and cls.get("dark"):
        a.dark = [float(cls["dark"][k]) for k in ("hmax", "smax", "vmax")]
    rbdir = fa.work_dir(a.board) / "variants" / a.variant if a.variant else fa.work_dir(a.board, a.work)
    rb = json.loads((rbdir / "readback.json").read_text(encoding="utf-8"))

    ends = []

    def snap(q):  # outline pieces whose ends miss by rounding (arcs) still close the outline
        for e in ends:
            if math.hypot(q[0] - e[0], q[1] - e[1]) < 0.01:
                return e
        ends.append(tuple(q))
        return tuple(q)

    edges = []
    for it in rb["items"]:
        if it["kind"] == "edge" and len(it["poly"]) >= 2:
            pl = [tuple(q) for q in it["poly"]]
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

    def px(poly):
        q = (np.asarray(poly, float) - [x0, y0]) / r - 0.5
        return np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)

    def fillp(img, poly):
        if len(poly) >= 3:
            cv2.fillPoly(img, [px(poly)], 255, cv2.LINE_8, shift=4)

    def disc(img, c, rad):
        q = (np.asarray(c, float) - [x0, y0]) / r - 0.5
        cv2.circle(img, (int(round(q[0] * 16)), int(round(q[1] * 16))), int(round(rad / r * 16)), 255, -1,
                   cv2.LINE_8, shift=4)

    def line(img, pts, w):
        """a polyline of width w (round ends, like KiCad's lines)"""
        if len(pts) >= 2 and w > 0:
            g = LineString(pts).buffer(w / 2, 16)
            for pg in getattr(g, "geoms", [g]):
                if pg.interiors:  # a closed outline: a ring, not the area inside it
                    tmp = np.zeros_like(img)
                    fillp(tmp, list(pg.exterior.coords))
                    for hole in pg.interiors:
                        cv2.fillPoly(tmp, [px(list(hole.coords))], 0, cv2.LINE_8, shift=4)
                    img |= tmp
                else:
                    fillp(img, list(pg.exterior.coords))

    def shape(img, it):
        if it.get("closed") and (it.get("filled") or len(it["poly"]) >= 3 and it.get("filled") is None):
            fillp(img, it["poly"])
        if it.get("w"):
            pts = it["poly"] + ([it["poly"][0]] if it.get("closed") else [])
            line(img, pts, it["w"])

    opened = np.zeros((H, W), np.uint8)
    silk = np.zeros((H, W), np.uint8)
    copper = np.zeros((H, W), np.uint8)
    ignore = np.zeros((H, W), np.uint8)
    inside = np.zeros((H, W), np.uint8)
    if board is not None:
        fillp(inside, list(board.exterior.coords))
    else:
        inside[:] = 255
    n_open = n_silk = 0
    for it in rb["items"]:
        k = it["kind"]
        if k == "pad":
            for pl in (it.get("mask_by_layer") or {}).get(ML, []):
                fillp(opened, pl)
                n_open += 1
            for pl in (it.get("polys_by_layer") or {}).get(CL, []):
                fillp(copper, pl)
            if it.get("drill"):
                d = max(it["drill"]) if isinstance(it["drill"], list) else it["drill"]
                disc(ignore, it["at"], d / 2 + 2)
        elif k == "via":
            if ML in it.get("mask", []):
                disc(opened, it["at"], it["mask_dia"] / 2)
                n_open += 1
            if CL in it.get("flashed", it.get("layers", [])):
                disc(copper, it["at"], (it.get("dia_by_layer") or {}).get(CL, it["dia"]) / 2)
            disc(ignore, it["at"], 10.0)
        elif k == "zone" and it.get("layer") == CL and not it.get("rule_area"):
            for pl in it.get("filled") or []:
                fillp(copper, pl)
        elif k == "track" and it.get("layer") == CL:
            fillp(copper, it["poly"])
        elif k == "graphic" and it.get("layer") == ML:
            shape(opened, it)
            n_open += 1
        elif k == "graphic" and it.get("layer") == SL:
            shape(silk, it)
            n_silk += 1
        elif k == "label" and it.get("visible") and it.get("layer") == SL:
            for pl in it.get("polys", []):
                fillp(silk, pl)
            n_silk += 1

    g_open = g_silk = None
    if a.gerber:  # the fab files (gerbonara, not KiCad): compared with the design, then with the photo in their place
        import gerber
        cvs = gerber.Canvas(b, x0, y0, r, W, H)
        pm, ps = gerber.find(a.gerber, ML), gerber.find(a.gerber, SL)
        gm, gs = cvs.gerber(pm), cvs.gerber(ps)
        kg = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
        raw_o = (((gm > 0) != (opened > 0)) & (inside > 0)).astype(np.uint8)
        # the silk file is clipped at the mask openings (fab.yaml gerber: subtract_mask_from_silk): compared outside them
        raw_s = (((gs > 0) != (silk > 0)) & (inside > 0) & (opened == 0) & (gm == 0)).astype(np.uint8)
        g_open, g_silk = cv2.morphologyEx(raw_o, cv2.MORPH_OPEN, kg), cv2.morphologyEx(raw_s, cv2.MORPH_OPEN, kg)
        print(f"gerber {pm.name} / {ps.name} vs the design: openings {raw_o.sum() * r * r:.1f} / silk "
              f"{raw_s.sum() * r * r:.1f} {b.units}^2 differ (edge pixels included), {g_open.sum() * r * r:.1f} / "
              f"{g_silk.sum() * r * r:.1f} after removing slivers thinner than {3 * r:.2f}")
        opened, silk = gm, gs

    # the fab's mask / silk registration (measured by the step 7 surveys; not part of the design)
    msh = tuple(a.mask_shift) if a.mask_shift else b.fab_shift(ML).get("mask", (0.0, 0.0))
    ssh = tuple(a.silk_shift) if a.silk_shift else b.fab_shift(ML).get("silk", (0.0, 0.0))

    def shifted(m, d):
        if not any(d):
            return m
        M = np.float32([[1, 0, d[0] / r], [0, 1, d[1] / r]])
        return cv2.warpAffine(m, M, (W, H), flags=cv2.INTER_NEAREST)

    opened = shifted(opened, msh)
    silk = shifted(silk, ssh)

    # photo on the same grid (HSV)
    xs = x0 + (np.arange(W) + 0.5) * r
    ys = y0 + (np.arange(H) + 0.5) * r
    chs = {c: b.channel(ML, c) for c in ("h", "s", "v")}
    img = {c: np.empty((H, W), np.float32) for c in chs}
    for i0 in range(0, H, 256):
        yy, xx = np.meshgrid(ys[i0:i0 + 256], xs, indexing="ij")
        p = b.to_px(np.stack([xx.ravel(), yy.ravel()], 1))
        for c, im in chs.items():
            img[c][i0:i0 + 256] = fa.sample(im, p[:, 0], p[:, 1]).reshape(xx.shape)
    valid = (inside > 0) & (ignore == 0) & np.isfinite(img["v"])
    white = (img["s"] <= a.smax) | ((img["s"] <= a.slam) & (img["h"] >= a.hlam))
    if a.dark:
        white |= (img["h"] <= a.dark[0]) & (img["s"] <= a.dark[1]) & (img["v"] <= a.dark[2])

    kt = max(1, int(round(a.tol / r)))
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kt, kt))

    def clean(m):
        return cv2.morphologyEx((m & valid).astype(np.uint8), cv2.MORPH_OPEN, ker)

    w_un = clean(white & (opened == 0) & (silk == 0))
    o_ex = clean((opened > 0) & ~white)
    s_ex = clean((silk > 0) & (opened == 0) & ~white)

    print(f"{a.board} side {S}: box x {x0:.1f}..{x1:.1f} y {y0:.1f}..{y1:.1f}, grid {r} {b.units}; drawn {n_open} "
          f"opening shapes on {ML}, {n_silk} silk items on {SL}; photo white = S <= {a.smax:g} or (S <= {a.slam:g} and h >= {a.hlam:g})"
          f"{f' or (h <= {a.dark[0]:g} and S <= {a.dark[1]:g} and V <= {a.dark[2]:g})' if a.dark else ''} "
          f"({100 * (white & valid).sum() / max(1, valid.sum()):.1f} % of the board); differences thinner than "
          f"{kt * r:.2f} ignored, blobs >= {a.min_area} {b.units}^2 listed; drawn openings moved by "
          f"({msh[0]:+.2f}, {msh[1]:+.2f}), silk by ({ssh[0]:+.2f}, {ssh[1]:+.2f}) (fab registration)")

    def blobs(mask, name, cu=False):
        n, lab, st, cen = cv2.connectedComponentsWithStats(mask, connectivity=8)
        dist = cv2.distanceTransform(mask, cv2.DIST_L2, 5)
        out = []
        for i in range(1, n):
            area = st[i, cv2.CC_STAT_AREA] * r * r
            if area < a.min_area:
                continue
            bx, by, bw, bh = st[i, 0], st[i, 1], st[i, 2], st[i, 3]
            m = lab[by:by + bh, bx:bx + bw] == i
            sub = dist[by:by + bh, bx:bx + bw][m]
            frac = float((copper[by:by + bh, bx:bx + bw][m] > 0).mean()) if cu else None
            out.append((area, x0 + (cen[i][0] + 0.5) * r, y0 + (cen[i][1] + 0.5) * r,
                        x0 + bx * r, y0 + by * r, x0 + (bx + bw) * r, y0 + (by + bh) * r, 2 * float(sub.max()) * r, frac))
        out.sort(key=lambda o: -o[0])
        tot = sum(o[0] for o in out)
        print(f"{name}: {len(out)} blobs, {tot:.0f} {b.units}^2")
        for o in out[:a.top]:
            extra = f"  cu {100 * o[8]:.0f} %" if o[8] is not None else ""
            print(f"  {name:6s} at ({o[1]:.1f}, {o[2]:.1f})  box x {o[3]:.1f}..{o[5]:.1f} y {o[4]:.1f}..{o[6]:.1f}"
                  f"  area {o[0]:.1f}  thick {o[7]:.1f}{extra}")
        if len(out) > a.top:
            print(f"  ... {len(out) - a.top} smaller {name} blobs not listed (--top)")
        return len(out)

    n1 = blobs(w_un, "WHITE", cu=True)
    n2 = blobs(o_ex, "OPEN+")
    n3 = blobs(s_ex, "SILK+")
    gtxt = ""
    if g_open is not None:
        gtxt = f", {blobs(g_open, 'G-OPEN')} G-OPEN / {blobs(g_silk, 'G-SILK')} G-SILK (fab files vs design)"
    print(f"summary: {n1} WHITE, {n2} OPEN+, {n3} SILK+{gtxt} (report only: look at each with view.py, measure with measure.py)")

    if a.png:
        g8 = np.nan_to_num(img["v"], nan=0).clip(0, 255).astype(np.uint8)
        pic = (cv2.cvtColor(g8, cv2.COLOR_GRAY2BGR) * 0.6).astype(np.uint8)
        pic[w_un > 0] = (0, 0, 255)
        pic[o_ex > 0] = (255, 80, 0)
        pic[s_ex > 0] = (255, 0, 255)
        for m, col in ((opened, (0, 140, 255)), (silk, (255, 200, 0))):
            cnt, _ = cv2.findContours((m > 0).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
            cv2.drawContours(pic, cnt, -1, col, 1)
        cv2.imwrite(a.png, pic)
        print(f"picture: {a.png} ({W} x {H} px, {1 / r:.0f} px per {b.units})")


if __name__ == "__main__":
    main()
