"""measure.py -- report-only measurements on the layer photos. It never changes the design.

Coordinates are board coordinates (units from decisions/frame.yaml, x right, y down) unless --px is given,
in which case they are photo pixels. Every answer is printed in board units, mm and mil (and px).
Edges are taken where the brightness crosses a threshold: by default Otsu's threshold of the pixels around
the measured spot (printed, with the two brightness levels, so the result can be judged); --thr fixes it.

  measure.py A width   LAYER X Y [--angle DEG]    copper (or gap, --dark) width across a line through X,Y;
                                                   without --angle the direction of the narrowest cut is used
  measure.py A cut     LAYER X Y --angle DEG      one profile through X,Y in direction DEG (+-len, default 20 mil):
                                                   every copper plateau crossed (gap with --dark): centre, width,
                                                   x+y and x-y of the centre (for diagonal runs)
  measure.py A circle  LAYER X Y [--rmax R]       circles fitted to the 1st, 2nd, ... edge met along rays
                                                   from X,Y (drill, ring, clearance ...): centre + radius
  measure.py A rect    LAYER X Y [--hint W,H]     pad/blob at X,Y: 4 sides, centre, size, corner radius;
                                                   with --hint: median of 9 profiles per side (robust to traces)
  measure.py A edges   LAYER X1 Y1 X2 Y2          every edge crossing along a segment
  measure.py A edgeline LAYER X1 Y1 X2 Y2 --angle DEG   edge points sampled along a segment (profiles in
                                                   direction DEG, +-len), with a straight-line fit
                                                   (--step, --pick near|first|last, --rising up|down)
  measure.py A holes   LAYER X1 Y1 X2 Y2          dark round blobs (drill holes) in a box: centre, diameter
                                                   (--dmin, --dmax)
  measure.py A pads    LAYER X1 Y1 X2 Y2          lands in a box after removing traces by an opening of
                                                   radius --open: centre, size, fill, corner radius
  measure.py A level   LAYER X Y [--r R]          brightness statistics in a disc
  measure.py A fit     POINTS.yaml                fit px -> nominal transform (similarity + affine) and residuals
Batch: several --at X,Y options instead of X Y run the same measurement at each point.
"""
from __future__ import annotations

import argparse
import math
import sys
import warnings

import numpy as np

warnings.filterwarnings("ignore", message="Mean of empty slice")

import fa


def get_args():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("cmd", choices=["width", "cut", "circle", "rect", "edges", "edgeline", "holes", "pads", "level", "fit"])
    ap.add_argument("--open", default=None, help="pads: opening radius (default 4 mil; traces < 2x removed)")
    ap.add_argument("--res", default=20, help="pads: resampling, px per board unit (default 20)")
    ap.add_argument("--amin", default=None, help="pads: smallest blob area (board units^2)")
    ap.add_argument("--hint", default=None, help="rect: approximate land size W,H (profile-based measurement)")
    ap.add_argument("--dmin", default=None, help="holes: smallest diameter (default 4 mil)")
    ap.add_argument("--dmax", default=None, help="holes: largest diameter (default 14 mil)")
    ap.add_argument("--step", default=None, help="edgeline: spacing of the edge samples (default 5 mil)")
    ap.add_argument("--pick", choices=["near", "first", "last"], default="near",
                    help="edgeline: which crossing of each profile (default: nearest to the line)")
    ap.add_argument("--rising", choices=["up", "down"], help="edgeline: only dark->light (up) or light->dark (down)")
    ap.add_argument("rest", nargs="*", help="layer and coordinates (or POINTS.yaml for fit)")
    ap.add_argument("--px", action="store_true", help="coordinates in photo pixels (before the frame exists)")
    ap.add_argument("--at", action="append", default=[], help="X,Y (repeatable) instead of X Y")
    ap.add_argument("--angle", type=float, help="profile direction in degrees (0 = +x, 90 = +y i.e. down)")
    ap.add_argument("--len", default=None, help="half length of the search (default 40 mil)")
    ap.add_argument("--rmax", default=None, help="max ray length for circle (default 30 mil)")
    ap.add_argument("--r", default=None, help="disc radius for level (default 5 mil)")
    ap.add_argument("--a0", type=float, help="circle: cast rays only from this angle (deg, 0 = +x, 90 = +y down)")
    ap.add_argument("--a1", type=float, help="circle: ... to this angle (e.g. a board corner arc)")
    ap.add_argument("--thr", type=float, help="fixed brightness threshold (0..255)")
    ap.add_argument("--ch", default="gray", help="channel: gray (default), r, g, b, h, s, v")
    ap.add_argument("--band", type=float, default=2.0, help="half width (px) of the band averaged across a profile")
    ap.add_argument("--dark", action="store_true", help="width: measure a dark feature (gap) instead of light copper")
    ap.add_argument("--quiet", action="store_true", help="one line per result")
    return ap.parse_intermixed_args()


class M:
    """Measurement context: conversion between the user's coordinates and pixels."""

    def __init__(self, a):
        self.a = a
        self.b = fa.Board(a.board)
        self.px_mode = a.px
        if not self.px_mode:
            self.b.need_frame()
        self.ppu = 1.0 if self.px_mode else self.b.px_per_unit  # px per user unit

    def L(self, v, default_mil):
        """Length option -> px."""
        if v is None:
            return default_mil * 0.0254 * self.px_per_mm()
        if self.px_mode:
            # in px mode a bare number is px; suffixed values use the nominal scale if known
            try:
                return float(v)
            except ValueError:
                return self.b.length(v) * self.b.px_per_unit
        return self.b.length(v) * self.ppu

    def px_per_mm(self):
        if self.b.frame:
            return float(self.b.frame["px_per_mm"])
        return 310.0  # rough value, only for default search lengths before the frame exists

    def to_px(self, x, y):
        if self.px_mode:
            return np.array([x, y], float)
        return self.b.to_px([x, y])

    def from_px(self, p):
        if self.px_mode:
            return np.asarray(p, float)
        return self.b.to_board(p)

    def dir_px(self, angle_deg):
        """Unit vector in px of a board direction (board and photo may be rotated)."""
        th = math.radians(angle_deg)
        d = np.array([math.cos(th), math.sin(th)])
        if not self.px_mode:
            d = self.b.A @ d
            d /= np.linalg.norm(d)
        return d

    def pt(self, p):
        q = self.from_px(p)
        if self.px_mode:
            return f"px ({q[0]:.1f}, {q[1]:.1f})"
        return f"({q[0]:.3f}, {q[1]:.3f}) {self.b.units}  [px {p[0]:.1f}, {p[1]:.1f}]"

    def ln(self, n_px):
        if self.px_mode:
            mm = n_px / self.px_per_mm()
            return f"{n_px:.1f} px (~{mm:.4f} mm ~{mm / 0.0254:.2f} mil at nominal scale)"
        return self.b.fmt(n_px / self.ppu) + f" [{n_px:.1f} px]"


def profile(img, p0, d, s0, s1, band, step=0.25):
    """Brightness along p0 + s*d for s in [s0, s1] (px), averaged across a band of +-band px."""
    s = np.arange(s0, s1 + 1e-9, step)
    n = np.array([-d[1], d[0]])
    offs = np.linspace(-band, band, max(1, int(round(2 * band)) + 1)) if band > 0 else np.array([0.0])
    acc = []
    for o in offs:
        px = p0[0] + s * d[0] + o * n[0]
        py = p0[1] + s * d[1] + o * n[1]
        acc.append(fa.sample(img, px, py))
    return s, np.nanmean(np.array(acc), axis=0)


def local_thr(m, img, p, rad_px):
    if m.a.thr is not None:
        thr = m.a.thr
    else:
        r = int(max(8, rad_px))
        x0, y0 = int(p[0]) - r, int(p[1]) - r
        win = img[max(0, y0):y0 + 2 * r + 1, max(0, x0):x0 + 2 * r + 1]
        thr = fa.otsu(win)
    r = int(max(8, rad_px))
    x0, y0 = int(p[0]) - r, int(p[1]) - r
    win = img[max(0, y0):y0 + 2 * r + 1, max(0, x0):x0 + 2 * r + 1]
    lo = float(np.median(win[win < thr])) if (win < thr).any() else float("nan")
    hi = float(np.median(win[win >= thr])) if (win >= thr).any() else float("nan")
    return thr, lo, hi


def width_at(m, img, p, angle, half, band, dark):
    d = m.dir_px(angle)
    s, prof = profile(img, p, d, -half, half, band)
    return s, prof, d


def cut_width(s, prof, thr, dark):
    """Width of the plateau that contains s=0 (light if not dark)."""
    i0 = int(np.argmin(np.abs(s)))
    inside = (prof >= thr) if not dark else (prof < thr)
    if not inside[i0]:
        return None
    cr = fa.crossings(prof, thr)
    left = [c for c in cr if c[0] < i0]
    right = [c for c in cr if c[0] >= i0]
    if not left or not right:
        return None
    step = s[1] - s[0]
    a = s[0] + left[-1][0] * step
    b = s[0] + right[0][0] * step
    return a, b


def cmd_width(m, layer, p):
    a = m.a
    img = m.b.channel(layer, a.ch)
    half = m.L(a.len, 40)
    thr, lo, hi = local_thr(m, img, p, half)
    if a.angle is not None:
        angles = [a.angle]
    else:
        coarse = []
        for ang in np.arange(0, 180, 2.0):
            s, prof, d = width_at(m, img, p, ang, half, a.band, a.dark)
            ab = cut_width(s, prof, thr, a.dark)
            if ab:
                coarse.append((ab[1] - ab[0], ang))
        if not coarse:
            print(f"width {layer} at {m.pt(p)}: the point is not on {'a dark' if a.dark else 'a light'} feature "
                  f"(thr {thr:.1f}, levels {lo:.0f}/{hi:.0f}) or no edge within the search length")
            return
        w0, ang0 = min(coarse)
        angles = list(np.arange(ang0 - 2, ang0 + 2.01, 0.25))
    best = None
    for ang in angles:
        s, prof, d = width_at(m, img, p, ang, half, a.band, a.dark)
        ab = cut_width(s, prof, thr, a.dark)
        if ab and (best is None or ab[1] - ab[0] < best[0]):
            best = (ab[1] - ab[0], ang, ab, d, prof, s)
    if best is None:
        print(f"width {layer} at {m.pt(p)}: no plateau (thr {thr:.1f})")
        return
    w, ang, (sa, sb), d, prof, s = best
    c = p + d * (sa + sb) / 2
    e1 = p + d * sa
    e2 = p + d * sb
    trk = (ang + 90) % 180
    if a.quiet:
        print(f"width {layer} {m.pt(p)}: {m.ln(w)} centre {m.pt(c)} cut {ang:.2f} deg (feature runs {trk:.2f} deg)")
        return
    print(f"width on {layer} through {m.pt(p)}")
    print(f"  threshold {thr:.1f} (levels dark {lo:.0f} / light {hi:.0f}, channel {a.ch})")
    print(f"  cut direction {ang:.2f} deg -> feature runs at {trk:.2f} deg")
    print(f"  width   {m.ln(w)}")
    print(f"  centre  {m.pt(c)}")
    print(f"  edges   {m.pt(e1)}  and  {m.pt(e2)}")


def cmd_cut(m, layer, p):
    """One profile through p in direction --angle (+-len, default 20 mil): every light plateau (copper; dark with
    --dark) it crosses, with its centre, width and the centre's x+y / x-y (constant along a diagonal run)."""
    a = m.a
    if a.angle is None:
        fa.die("cut needs --angle (the direction of the profile, across the traces)")
    img = m.b.channel(layer, a.ch)
    half = m.L(a.len, 20)
    thr, lo, hi = local_thr(m, img, p, half)
    d = m.dir_px(a.angle)
    s, prof = profile(img, p, d, -half, half, a.band)
    inside = (prof >= thr) if not a.dark else (prof < thr)
    cr = fa.crossings(prof, thr)
    step = s[1] - s[0]
    edges = [s[0] + i * step for i, _ in cr]
    print(f"cut on {layer} through {m.pt(p)} at {a.angle:g} deg, +-{m.ln(half)}; threshold {thr:.1f} "
          f"(levels {lo:.0f}/{hi:.0f}); {'dark' if a.dark else 'light'} plateaus:")
    bounds = [s[0]] + edges + [s[-1]]
    k = 0
    for i in range(len(bounds) - 1):
        sa, sb = bounds[i], bounds[i + 1]
        mid = int(round(((sa + sb) / 2 - s[0]) / step))
        if not inside[min(max(mid, 0), len(inside) - 1)]:
            continue
        open_end = (i == 0) or (i == len(bounds) - 2)
        c = m.from_px(p + d * (sa + sb) / 2)
        w = sb - sa
        k += 1
        tag = "  (runs past the end of the cut: not a full width)" if open_end else ""
        if m.px_mode:
            print(f"  {k}: centre {m.pt(p + d * (sa + sb) / 2)}  width {m.ln(w)}{tag}")
        else:
            print(f"  {k}: centre ({c[0]:.2f}, {c[1]:.2f})  x+y {c[0] + c[1]:.2f}  x-y {c[0] - c[1]:.2f}  "
                  f"width {w / m.ppu:.2f} {m.b.units}{tag}")
    if not k:
        print("  none")


def ray_crossings(m, img, c, rmax, band, thr, nrays=72):
    out = []
    a0 = m.a.a0 if m.a.a0 is not None else 0.0
    a1 = m.a.a1 if m.a.a1 is not None else 360.0
    full = m.a.a0 is None and m.a.a1 is None
    for k in range(nrays):
        th = math.radians(a0 + (a1 - a0) * k / (nrays if full else nrays - 1))
        d = np.array([math.cos(th), math.sin(th)])
        s, prof = profile(img, c, d, 0, rmax, band)
        cr = fa.crossings(prof, thr)
        step = s[1] - s[0]
        out.append((d, [(s[0] + i * step, rising) for i, rising in cr]))
    return out


def fit_circle(pts):
    pts = np.asarray(pts, float)
    x, y = pts[:, 0], pts[:, 1]
    A = np.c_[2 * x, 2 * y, np.ones_like(x)]
    b = x * x + y * y
    sol, *_ = np.linalg.lstsq(A, b, rcond=None)
    cx, cy = sol[0], sol[1]
    r = math.sqrt(max(sol[2] + cx * cx + cy * cy, 0))
    res = np.hypot(x - cx, y - cy) - r
    return np.array([cx, cy]), r, res


def robust_circle(pts):
    pts = np.asarray(pts, float)
    keep = np.ones(len(pts), bool)
    for _ in range(4):
        if keep.sum() < 5:
            return None
        c, r, res = fit_circle(pts[keep])
        allres = np.hypot(pts[:, 0] - c[0], pts[:, 1] - c[1]) - r
        mad = np.median(np.abs(allres[keep] - np.median(allres[keep]))) + 0.3
        keep = np.abs(allres) < 3.5 * mad + 0.5
    c, r, res = fit_circle(pts[keep])
    return c, r, float(np.sqrt(np.mean(res ** 2))), int(keep.sum()), len(pts)


def cmd_circle(m, layer, p):
    a = m.a
    img = m.b.channel(layer, a.ch)
    rmax = m.L(a.rmax, 30)
    thr, lo, hi = local_thr(m, img, p, rmax)
    c = np.array(p, float)
    results = []
    for it in range(3):  # re-centre on the first circle and cast again
        rays = ray_crossings(m, img, c, rmax, 1.0, thr)
        results = []
        for k in range(4):
            pts, rising = [], []
            for d, cr in rays:
                if len(cr) > k:
                    pts.append(c + d * cr[k][0])
                    rising.append(cr[k][1])
            if len(pts) < 0.5 * len(rays):
                break
            rc = robust_circle(pts)
            if rc is None:
                break
            kind = "dark->light" if np.mean(rising) > 0.5 else "light->dark"
            results.append((k + 1, kind) + rc)
        if not results:
            break
        newc = results[0][2]
        if np.hypot(*(newc - c)) < 0.2:
            break
        c = newc
    centre_level = float(fa.sample(img, np.array([c[0]]), np.array([c[1]]))[0])
    if not results:
        print(f"circle {layer} at {m.pt(p)}: no consistent edge (thr {thr:.1f})")
        return
    if a.quiet:
        k, kind, cc, r, rms, n, nt = results[0]
        extra = "; ".join(f"edge{k2} r {m.ln(r2)}" for k2, _, _, r2, _, _, _ in results[1:])
        print(f"circle {layer} {m.pt(p)}: centre {m.pt(cc)} r1 {m.ln(r)} rms {rms:.1f}px n {n}/{nt}; {extra}")
        return
    print(f"circle on {layer} from {m.pt(p)}; threshold {thr:.1f} (levels dark {lo:.0f} / light {hi:.0f}); "
          f"centre brightness {centre_level:.0f}")
    for k, kind, cc, r, rms, n, nt in results:
        print(f"  edge {k} ({kind}): centre {m.pt(cc)}")
        print(f"      radius {m.ln(r)}  diameter {m.ln(2 * r)}  rms {rms:.2f} px  rays {n}/{nt}")


def rect_hint(m, layer, p):
    """Land of about --hint W,H at p: 4 sides from the median of 9 profiles per side (from the land's middle
    outwards, across the central 70 % of the side), re-centred twice. A trace on a side only spoils the
    profiles that hit it (median); a side merged with a pour shows as 'no edge' or a large spread."""
    a = m.a
    img = m.b.channel(layer, a.ch)
    W, H = (m.b.length(v) for v in a.hint.split(","))
    thr, lo, hi = local_thr(m, img, p, max(W, H) * m.ppu)
    c = m.from_px(p)
    sides = {}
    for it in range(3):
        sides = {}
        for name, ang, along, half_other, half_own in (("left", 180, "y", H, W), ("right", 0, "y", H, W),
                                                       ("top", 270, "x", W, H), ("bottom", 90, "x", W, H)):
            vals = []
            for f in np.linspace(-0.35, 0.35, 9):
                st = np.array([c[0], c[1] + f * half_other]) if along == "y" else np.array([c[0] + f * half_other, c[1]])
                sp = m.to_px(*st)
                d = m.dir_px(ang)
                s, prof = profile(img, sp, d, 0, (0.5 + 0.6) * half_own * m.ppu, a.band)
                cr = [q for q in fa.crossings(prof, thr) if q[1] == (a.dark is True)]
                if cr:
                    e = sp + d * (s[0] + cr[0][0] * (s[1] - s[0]))
                    vals.append(m.from_px(e)[0 if along == "y" else 1])
            sides[name] = (float(np.median(vals)), float(np.ptp(vals)), len(vals)) if vals else (float("nan"),) * 2 + (0,)
        L, R, T, B = (sides[k][0] for k in ("left", "right", "top", "bottom"))
        nc = np.array([(L + R) / 2 if np.isfinite(L + R) else c[0], (T + B) / 2 if np.isfinite(T + B) else c[1]])
        if np.hypot(*(nc - c)) < 0.02:
            break
        c = nc
    u = m.b.units
    if a.quiet:
        sp_ = max(sides[k][1] for k in sides)
        print(f"rect {layer} {m.pt(p).split('[')[0]}-> centre ({c[0]:.2f}, {c[1]:.2f}) size {R - L:.2f} x {B - T:.2f} "
              f"(L {L:.2f} R {R:.2f} T {T:.2f} B {B:.2f}; max spread {sp_:.2f}; n "
              f"{'/'.join(str(sides[k][2]) for k in ('left', 'right', 'top', 'bottom'))})")
        return
    print(f"rect on {layer} at {m.pt(p)} (hint {W:g} x {H:g}): threshold {thr:.1f} (levels {lo:.0f}/{hi:.0f})")
    for k in ("left", "right", "top", "bottom"):
        print(f"  {k:6s} {sides[k][0]:9.3f} {u}  (spread {sides[k][1]:.3f}, {sides[k][2]}/9 profiles)")
    print(f"  centre ({c[0]:.3f}, {c[1]:.3f}) {u}   size {R - L:.3f} x {B - T:.3f} {u}")


def cmd_rect(m, layer, p):
    import cv2
    a = m.a
    if a.hint:
        return rect_hint(m, layer, p)
    img = m.b.channel(layer, a.ch)
    half = m.L(a.len, 60)
    thr, lo, hi = local_thr(m, img, p, half)
    r = int(half)
    x0, y0 = int(p[0]) - r, int(p[1]) - r
    win = img[y0:y0 + 2 * r + 1, x0:x0 + 2 * r + 1]
    light = float(fa.sample(img, np.array([p[0]]), np.array([p[1]]))[0]) >= thr
    mask = ((win >= thr) if light else (win < thr)).astype(np.uint8)
    n, lab = cv2.connectedComponents(mask, connectivity=4)
    l0 = lab[int(p[1]) - y0, int(p[0]) - x0]
    if l0 == 0:
        print("rect: start point not inside a blob")
        return
    blob = (lab == l0)
    ys, xs = np.nonzero(blob)
    touches = xs.min() == 0 or ys.min() == 0 or xs.max() == blob.shape[1] - 1 or ys.max() == blob.shape[0] - 1
    pts_px = np.c_[xs + x0, ys + y0].astype(float)
    q = m.from_px(pts_px)
    # sides refined with profiles across the middle half of the blob, in board axes
    xmin, xmax, ymin, ymax = q[:, 0].min(), q[:, 0].max(), q[:, 1].min(), q[:, 1].max()
    cx, cy = (xmin + xmax) / 2, (ymin + ymax) / 2
    sides = {}
    span = 2 * half
    for name, ang, along in (("left", 180, "y"), ("right", 0, "y"), ("top", 270, "x"), ("bottom", 90, "x")):
        vals = []
        lo_, hi_ = (ymin, ymax) if along == "y" else (xmin, xmax)
        for f in np.linspace(0.3, 0.7, 7):
            t = lo_ + f * (hi_ - lo_)
            start = np.array([cx, t]) if along == "y" else np.array([t, cy])
            sp = m.to_px(*start)
            d = m.dir_px(ang)
            s, prof = profile(img, sp, d, 0, span, a.band)
            cr = fa.crossings(prof, thr)
            if cr:
                step = s[1] - s[0]
                e = sp + d * (s[0] + cr[0][0] * step)
                vals.append(m.from_px(e)[0 if along == "y" else 1])
        sides[name] = (float(np.median(vals)), float(np.ptp(vals))) if vals else (float("nan"), float("nan"))
    L, R, T, B = sides["left"][0], sides["right"][0], sides["top"][0], sides["bottom"][0]
    area_u = blob.sum() / (m.ppu ** 2)
    rect_area = (R - L) * (B - T)
    deficit = max(rect_area - area_u, 0)
    rcorner = math.sqrt(deficit / (4 - math.pi))
    u = "px" if m.px_mode else m.b.units
    print(f"rect on {layer} at {m.pt(p)}: {'light' if light else 'dark'} blob, threshold {thr:.1f} "
          f"(levels {lo:.0f}/{hi:.0f}){'  WARNING: blob reaches the search window edge (use --len)' if touches else ''}")
    for k in ("left", "right", "top", "bottom"):
        print(f"  {k:6s} {sides[k][0]:9.3f} {u}  (spread {sides[k][1]:.3f})")
    w, h = R - L, B - T
    cpx = m.to_px((L + R) / 2, (T + B) / 2)
    print(f"  centre {m.pt(cpx)}")
    print(f"  size   {m.ln(w * m.ppu)}  x  {m.ln(h * m.ppu)}")
    print(f"  corner radius from area deficit ~ {m.ln(rcorner * m.ppu)}")


def cmd_edges(m, layer, p1, p2):
    a = m.a
    img = m.b.channel(layer, a.ch)
    d = p2 - p1
    L = float(np.hypot(*d))
    d = d / L
    thr, lo, hi = local_thr(m, img, (p1 + p2) / 2, L / 2)
    s, prof = profile(img, p1, d, 0, L, a.band)
    cr = fa.crossings(prof, thr)
    step = s[1] - s[0]
    print(f"edges on {layer} from {m.pt(p1)} to {m.pt(p2)}; threshold {thr:.1f} (levels {lo:.0f}/{hi:.0f})")
    prev = None
    for i, rising in cr:
        sp = s[0] + i * step
        e = p1 + d * sp
        gap = f"  (+{m.ln(sp - prev)} from previous)" if prev is not None else ""
        print(f"  {'dark->light' if rising else 'light->dark'} at {m.pt(e)}  s={m.ln(sp)}{gap}")
        prev = sp


def cmd_edgeline(m, layer, p0, p1):
    """Edge points along p0->p1: at every --step, a profile in direction --angle (+-len) gives the crossing
    nearest to the line (or the first / last with --pick); a straight line is fitted to them."""
    a = m.a
    img = m.b.channel(layer, a.ch)
    if a.angle is None:
        fa.die("edgeline needs --angle (profile direction, deg)")
    d = m.dir_px(a.angle)
    half = m.L(a.len, 15)
    step = m.L(a.step, 5)
    seg = p1 - p0
    Ls = float(np.hypot(*seg))
    n = max(2, int(Ls // step) + 1)
    thr = a.thr if a.thr is not None else local_thr(m, img, (p0 + p1) / 2, max(half, 20))[0]
    pts, rows = [], []
    for k in range(n):
        c = p0 + seg * (k / (n - 1))
        s, prof = profile(img, c, d, -half, half, a.band)
        cr = fa.crossings(prof, thr)
        if a.rising is not None:
            cr = [q for q in cr if q[1] == (a.rising == "up")]
        if not cr:
            rows.append((m.from_px(c), None))
            continue
        st = s[1] - s[0]
        pos = [s[0] + i * st for i, _ in cr]
        if a.pick == "first":
            sp = pos[0]
        elif a.pick == "last":
            sp = pos[-1]
        else:
            sp = min(pos, key=abs)
        e = c + d * sp
        pts.append(m.from_px(e))
        rows.append((m.from_px(c), m.from_px(e)))
    u = "px" if m.px_mode else m.b.units
    print(f"edgeline on {layer}: {len(pts)}/{n} edge points, threshold {thr:.1f}, profile dir {a.angle:g} deg")
    if len(pts) >= 2:
        P = np.array(pts)
        keep = np.ones(len(P), bool)
        for _ in range(3):
            q = P[keep]
            cen = q.mean(0)
            _, _, vt = np.linalg.svd(q - cen)
            dirv = vt[0]
            nrm = np.array([-dirv[1], dirv[0]])
            res = (P - cen) @ nrm
            mad = np.median(np.abs(res[keep])) + 1e-6
            keep = np.abs(res) < max(4 * mad, 0.3 if not m.px_mode else 2)
        ang = math.degrees(math.atan2(dirv[1], dirv[0]))
        print(f"  line fit ({keep.sum()} points, {len(P) - keep.sum()} outliers > {max(4 * mad, 0.3):.2f}): "
              f"through ({cen[0]:.3f}, {cen[1]:.3f}) {u}, direction {ang:.3f} deg, rms {np.sqrt(np.mean(res[keep] ** 2)):.3f} {u}")
    if a.quiet:
        return
    for c, e in rows:
        if e is None:
            print(f"  at ({c[0]:.2f}, {c[1]:.2f}): no edge")
        else:
            print(f"  at ({c[0]:.2f}, {c[1]:.2f}): edge ({e[0]:.3f}, {e[1]:.3f})")


def cmd_holes(m, layer, p0, p1):
    """Dark round blobs (drill holes) inside the box p0-p1: centre (refined by a circle fit of the first
    dark->light edge) and diameter. Only lists what the photo shows; deciding what they are is the agent's job."""
    import cv2
    a = m.a
    img = m.b.channel(layer, a.ch)
    x0, x1 = sorted([int(p0[0]), int(p1[0])])
    y0, y1 = sorted([int(p0[1]), int(p1[1])])
    win = img[y0:y1, x0:x1]
    thr = a.thr if a.thr is not None else fa.otsu(win)
    dmin = m.L(a.dmin, 4)
    dmax = m.L(a.dmax, 14)
    mask = (win < thr).astype(np.uint8)
    n, lab, stats, cents = cv2.connectedComponentsWithStats(mask, connectivity=8)
    found = []
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        deq = 2 * math.sqrt(area / math.pi)
        if not (dmin <= deq <= dmax) or max(w, h) > 1.6 * min(w, h) or area < 0.6 * w * h * math.pi / 4:
            continue
        c = np.array([cents[i][0] + x0, cents[i][1] + y0])
        rays = ray_crossings(m, img, c, deq, 1.0, thr, nrays=48)
        pts = [c + d * cr[0][0] for d, cr in rays if cr and cr[0][1]]
        rc = robust_circle(pts) if len(pts) >= 12 else None
        if rc:
            c, r, rms, k, kt = rc
            found.append((c, 2 * r, rms))
        else:
            found.append((c, deq, float("nan")))
    found.sort(key=lambda f: (round(m.from_px(f[0])[1] / 2), m.from_px(f[0])[0]))
    print(f"holes on {layer} in box: {len(found)} dark round blobs {m.ln(dmin)} .. {m.ln(dmax)} (thr {thr:.1f})")
    for c, d, rms in found:
        q = m.from_px(c)
        print(f"  ({q[0]:9.3f}, {q[1]:9.3f})  d {d / m.ppu:6.2f} {'px' if m.px_mode else m.b.units}  rms {rms:.1f}px")


def cmd_pads(m, layer, p0, p1):
    """Light (or --dark) lands in a box: the box is resampled into the board frame at --res px per unit,
    thresholded, and opened with a disc of radius --open (removes traces narrower than 2*open but keeps the
    lands' straight sides exactly); each remaining blob is listed with its bbox centre and size (board units),
    fill ratio (rect ~1.0, oval/circle ~0.79) and corner radius from the area deficit. Lands merged with a pour
    come out as one big blob (flagged): they cannot be measured on that photo."""
    import cv2
    a = m.a
    if m.px_mode:
        fa.die("pads works in board coordinates (needs the frame)")
    img = m.b.channel(layer, a.ch)
    q0, q1 = m.from_px(p0), m.from_px(p1)
    x0, x1 = sorted([q0[0], q1[0]])
    y0, y1 = sorted([q0[1], q1[1]])
    res = float(a.res)
    W, H = int(round((x1 - x0) * res)), int(round((y1 - y0) * res))
    S = np.array([[1 / res, 0], [0, 1 / res]])
    A2 = m.b.A @ S
    t2 = m.b.A @ np.array([x0, y0]) + m.b.t
    crop = cv2.warpAffine(img, np.c_[A2, t2], (W, H), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP,
                          borderMode=cv2.BORDER_REPLICATE)
    thr = a.thr if a.thr is not None else fa.otsu(crop)
    mask = ((crop < thr) if a.dark else (crop >= thr)).astype(np.uint8)
    r_open = m.b.length(a.open) if a.open is not None else 4.0
    k = int(round(r_open * res))
    if k > 0:
        ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, ker)
    n, lab, stats, cents = cv2.connectedComponentsWithStats(mask, connectivity=4)
    amin = m.b.length(a.amin) if a.amin is not None else (2 * r_open + 1) ** 2
    rows = []
    for i in range(1, n):
        bx, by, bw, bh, area = stats[i]
        au = area / res ** 2
        if au < amin:
            continue
        edge = bx == 0 or by == 0 or bx + bw == W or by + bh == H
        w, h = bw / res, bh / res
        cx, cy = x0 + (bx + bw / 2) / res, y0 + (by + bh / 2) / res
        fill = au / (w * h)
        rc = math.sqrt(max(w * h - au, 0) / (4 - math.pi))
        rows.append((cy, cx, w, h, fill, rc, edge, au))
    rows.sort(key=lambda r: (round(r[0] / 5), r[1]))
    u = m.b.units
    print(f"pads on {layer} in ({x0:.1f},{y0:.1f})-({x1:.1f},{y1:.1f}) {u}: {len(rows)} blobs; threshold {thr:.1f} "
          f"({'dark' if a.dark else 'light'}), opening radius {r_open:g} {u} (traces < {2 * r_open:g} wide removed), "
          f"{res:g} px/{u}")
    for cy, cx, w, h, fill, rc, edge, au in rows:
        flag = "  TOUCHES BOX EDGE" if edge else ""
        big = "  (large: merged with a pour?)" if au > 2500 else ""
        print(f"  centre ({cx:8.2f}, {cy:8.2f})  size {w:6.2f} x {h:6.2f}  fill {fill:4.2f}  corner r ~{rc:4.1f}{flag}{big}")


def cmd_level(m, layer, p):
    img = m.b.channel(layer, m.a.ch)
    r = m.L(m.a.r, 5)
    ri = int(math.ceil(r))
    yy, xx = np.mgrid[-ri:ri + 1, -ri:ri + 1]
    msk = xx ** 2 + yy ** 2 <= r * r
    v = fa.sample(img, (p[0] + xx[msk]).astype(float), (p[1] + yy[msk]).astype(float))
    v = v[np.isfinite(v)]
    print(f"level on {layer} at {m.pt(p)} r {m.ln(r)}: mean {v.mean():.1f} median {np.median(v):.1f} "
          f"p10 {np.percentile(v, 10):.1f} p90 {np.percentile(v, 90):.1f}")


def cmd_fit(path):
    """POINTS.yaml: list of {px: [x, y], nom: [x, y]} (nom in any consistent unit)."""
    pts = fa.load_yaml(path)
    P = np.array([q["px"] for q in pts], float)
    N = np.array([q["nom"] for q in pts], float)
    n = len(P)
    # similarity px = s R nom + t
    A = []
    b = []
    for (x, y), (u, v) in zip(N, P):
        A.append([x, -y, 1, 0]); b.append(u)
        A.append([y, x, 0, 1]); b.append(v)
    sol, *_ = np.linalg.lstsq(np.array(A), np.array(b), rcond=None)
    a_, b_, tx, ty = sol
    s = math.hypot(a_, b_)
    th = math.degrees(math.atan2(b_, a_))
    pred = np.c_[a_ * N[:, 0] - b_ * N[:, 1] + tx, b_ * N[:, 0] + a_ * N[:, 1] + ty]
    res = np.hypot(*(pred - P).T)
    print(f"similarity from {n} points: scale {s:.5f} px per nominal unit, rotation {th:.4f} deg, "
          f"nominal origin at px ({tx:.2f}, {ty:.2f})")
    print(f"  residuals px: rms {np.sqrt(np.mean(res ** 2)):.2f}  max {res.max():.2f}  "
          f"(worst: {', '.join(str(i) for i in np.argsort(-res)[:5])})")
    # affine
    Aa = np.c_[N, np.ones(n)]
    solx, *_ = np.linalg.lstsq(Aa, P[:, 0], rcond=None)
    soly, *_ = np.linalg.lstsq(Aa, P[:, 1], rcond=None)
    pa = np.c_[Aa @ solx, Aa @ soly]
    ra = np.hypot(*(pa - P).T)
    sx = math.hypot(solx[0], soly[0])
    sy = math.hypot(solx[1], soly[1])
    shear = math.degrees(math.atan2(solx[1], soly[1]) + math.atan2(soly[0], solx[0]))
    print(f"affine: scale x {sx:.5f} y {sy:.5f} (ratio {sy / sx:.5f}), axes skew {shear:.4f} deg; "
          f"residual rms {np.sqrt(np.mean(ra ** 2)):.2f} max {ra.max():.2f}")
    for i, (q, r) in enumerate(zip(pts, res)):
        print(f"  [{i}] {q.get('name', '')} residual {r:.2f} px  ({(pred[i] - P[i])[0]:+.2f}, {(pred[i] - P[i])[1]:+.2f})")


def main():
    a = get_args()
    if a.cmd == "fit":
        cmd_fit(a.rest[0])
        return
    m = M(a)
    layer = a.rest[0]
    nums = [float(v) for v in a.rest[1:]]
    if a.cmd in ("edges", "edgeline", "holes", "pads"):
        if len(nums) != 4:
            fa.die(f"{a.cmd} needs X1 Y1 X2 Y2")
        if not m.px_mode:  # this layer's photo registration (frame.yaml `layers:`), linearised at the box centre
            m.b.use_layer(layer, at=((nums[0] + nums[2]) / 2, (nums[1] + nums[3]) / 2))
        fn = {"edges": cmd_edges, "edgeline": cmd_edgeline, "holes": cmd_holes, "pads": cmd_pads}[a.cmd]
        fn(m, layer, m.to_px(nums[0], nums[1]), m.to_px(nums[2], nums[3]))
        return
    pts = [tuple(float(v) for v in s.split(",")) for s in a.at]
    if len(nums) == 2:
        pts.insert(0, (nums[0], nums[1]))
    if not pts:
        fa.die("give X Y or --at X,Y")
    fn = {"width": cmd_width, "cut": cmd_cut, "circle": cmd_circle, "rect": cmd_rect, "level": cmd_level}[a.cmd]
    for x, y in pts:
        if not m.px_mode:  # this layer's photo registration, linearised at the point
            m.b.use_layer(layer, at=(x, y))
        fn(m, layer, m.to_px(x, y))


if __name__ == "__main__":
    main()
