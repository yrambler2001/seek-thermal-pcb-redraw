"""gerber.py -- the fab files (step 9) read with gerbonara, a Gerber / Excellon reader that is not KiCad, and drawn
on the board-unit raster the checkers use (zonecheck.py / maskcheck.py --gerber DIR, gerbcheck.py).

Coordinates: the fab files are in mm from the fab origin (decisions/fab.yaml `origin`, x right, y up); board units
are mil from the outline's top-left, y down: x_b = ox + x / mpu, y_b = oy - y / mpu. Every primitive is drawn in file
order with its polarity (dark = 255, clear = 0), arcs approximated to 0.05 um. Nothing is decided here.
"""
from __future__ import annotations

import math
import warnings
from pathlib import Path

import cv2
import numpy as np

import fa

warnings.filterwarnings("ignore", category=SyntaxWarning, module="gerbonara")
import gerbonara.graphic_primitives as gp  # noqa: E402
from gerbonara import ExcellonFile, GerberFile  # noqa: E402
from gerbonara.utils import MM  # noqa: E402

# KiCad's file names: <board>-<this>.<ext>
FILES = {"F.Cu": "F_Cu", "In1.Cu": "In1_Cu", "In2.Cu": "In2_Cu", "In3.Cu": "In3_Cu", "In4.Cu": "In4_Cu",
         "B.Cu": "B_Cu", "F.Mask": "F_Mask", "B.Mask": "B_Mask", "F.SilkS": "F_Silkscreen", "B.SilkS": "B_Silkscreen",
         "F.Paste": "F_Paste", "B.Paste": "B_Paste", "Edge.Cuts": "Edge_Cuts"}
ERR_MM = 0.00005


def find(d: Path, layer: str) -> Path:
    hits = [p for p in Path(d).glob(f"*-{FILES[layer]}.*") if p.suffix.lower() not in (".pdf", ".zip")]
    if len(hits) != 1:
        fa.die(f"{d}: expected one Gerber file for {layer}, found {[p.name for p in hits]}")
    return hits[0]


def origin(b: fa.Board):
    """The fab origin in board units (fab.yaml)."""
    F = fa.load_yaml(b.dir / "decisions" / "fab.yaml") or {}
    return [b.length(v) for v in F["origin"]["at"]]


class Canvas:
    """A raster on the checkers' grid: pixel (i, j) centre at (x0 + (i + 0.5) r, y0 + (j + 0.5) r) board units."""

    def __init__(self, b: fa.Board, x0, y0, r, W, H):
        self.x0, self.y0, self.r, self.W, self.H = x0, y0, r, W, H
        self.mpu = b.mm_per_unit
        self.o = origin(b)

    def board(self, x, y):
        return self.o[0] + x / self.mpu, self.o[1] - y / self.mpu

    def px(self, pts_mm):
        q = np.array([self.board(x, y) for x, y in pts_mm], float)
        q = (q - [self.x0, self.y0]) / self.r - 0.5
        return np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)

    def poly(self, img, pts_mm, val):
        if len(pts_mm) >= 3:
            cv2.fillPoly(img, [self.px(pts_mm)], val, cv2.LINE_8, shift=4)

    def disc(self, img, x, y, rad_mm, val):
        c = self.px([(x, y)])[0, 0]
        cv2.circle(img, (int(c[0]), int(c[1])), int(round(rad_mm / self.mpu / self.r * 16)), val, -1, cv2.LINE_8, shift=4)

    def stroke(self, img, pts, w, val):
        """a polyline of width w (mm) with round ends and joints"""
        if w <= 0:
            return
        for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
            L = math.hypot(xb - xa, yb - ya)
            if L > 1e-9:
                nx, ny = -(yb - ya) / L * w / 2, (xb - xa) / L * w / 2
                self.poly(img, [(xa + nx, ya + ny), (xb + nx, yb + ny), (xb - nx, yb - ny), (xa - nx, ya - ny)], val)
        for x, y in pts:
            self.disc(img, x, y, w / 2, val)

    def draw(self, img, p):
        val = 255 if p.polarity_dark else 0
        if isinstance(p, gp.Circle):
            self.disc(img, p.x, p.y, p.r, val)
        elif isinstance(p, gp.Line):
            self.stroke(img, [(p.x1, p.y1), (p.x2, p.y2)], p.width, val)
        elif isinstance(p, gp.Arc):
            pts = [(p.x1, p.y1)] + list(gp.approximate_arc(p.cx, p.cy, p.x1, p.y1, p.x2, p.y2, p.clockwise,
                                                          max_error=ERR_MM))
            self.stroke(img, pts, p.width, val)
        elif isinstance(p, gp.Rectangle):
            c, s = math.cos(p.rotation), math.sin(p.rotation)
            pts = [(p.x + c * dx - s * dy, p.y + s * dx + c * dy)
                   for dx, dy in ((-p.w / 2, -p.h / 2), (p.w / 2, -p.h / 2), (p.w / 2, p.h / 2), (-p.w / 2, p.h / 2))]
            self.poly(img, pts, val)
        elif isinstance(p, gp.ArcPoly):
            self.poly(img, list(p.approximate_arcs(max_error=ERR_MM).outline), val)
        else:
            raise ValueError(f"primitive {type(p).__name__} not handled")

    def gerber(self, path: Path) -> np.ndarray:
        img = np.zeros((self.H, self.W), np.uint8)
        g = GerberFile.open(str(path))
        for obj in g.objects:
            for p in obj.to_primitives(MM):
                self.draw(img, p)
        return img


def drills(d: Path, b: fa.Board):
    """[(x, y, diameter, plated)] in board units from the Excellon files of a fab folder."""
    o, mpu = origin(b), b.mm_per_unit
    out = []
    for p in sorted(Path(d).glob("*.drl")):
        plated = "NPTH" not in p.name.upper()
        e = ExcellonFile.open(str(p))
        for f in e.objects:
            k = 1.0 if f.unit == MM else 25.4
            kd = 1.0 if getattr(f.aperture, "unit", f.unit) == MM else 25.4
            if hasattr(f, "x1"):  # a routed slot (an oval hole, drill `oval: route`): its centre and overall length
                ln = ((f.x2 - f.x1) ** 2 + (f.y2 - f.y1) ** 2) ** 0.5
                out.append((o[0] + (f.x1 + f.x2) / 2 * k / mpu, o[1] - (f.y1 + f.y2) / 2 * k / mpu,
                            (f.aperture.diameter * kd + ln * k) / mpu, plated))
                continue
            out.append((o[0] + f.x * k / mpu, o[1] - f.y * k / mpu, f.aperture.diameter * kd / mpu, plated))
    return out
