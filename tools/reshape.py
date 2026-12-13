"""reshape.py BOARD [--apply] -- move the drawing to a measured photo geometry (decisions/reshape.yaml).

The move itself is a decision (reshape.yaml: the field, how parts / edge shapes follow it, the evidence); this tool
only carries it out on the decision files and reports every change. Without --apply it reports only.

  * d_W(b): the measured content move (cubic field, board units) -- tracks, vias, zone outlines, graphics, labels.
  * Parts move as rigid bodies (their land patterns are exact): by the mean of d_W over their pads (readback);
    points within `blend.core` of a part's pads move with the part, fading to d_W over `blend.band`, so nearby
    vias / tracks keep their gaps to the lands.
  * Zone vertices (and arcs whose both ends are) within `tie_band` of the board outline stay: the outline is kept
    (user) and the pull-back shapes are tied to it.
  * Not changed: outline.yaml, footprints (local coordinates), variant `pads` (local), rules, nets, notes' numbers.
Rewrites only the coordinate values of the keys at / c / path / pts / holes (outside quoted strings), byte for byte
elsewhere. After --apply the reshape.yaml `applied:` line is set; a second apply is refused."""
from __future__ import annotations

import argparse
import json
import math
import re
import sys
from datetime import date
from pathlib import Path

import numpy as np
import yaml
from shapely.geometry import LineString, MultiPoint, Point
from shapely.ops import unary_union
from shapely.strtree import STRtree

import fa

KEYS = ("at", "c", "path", "pts", "holes")
VARIANT_SECTIONS = {"track_paths", "zones", "graphics", "vias"}


def fmt(v: float, moved: bool) -> str:
    s = f"{v:.3f}" if moved else f"{v:.6f}"
    s = s.rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Reshape:
    def __init__(self, board: str):
        self.b = fa.Board(board)
        self.dir = self.b.dir / "decisions"
        self.cfg_path = self.dir / "reshape.yaml"
        self.cfg = fa.load_yaml(self.cfg_path)
        f = self.cfg["field"]
        self.cen = np.asarray(f["centre"], float)
        self.scl = np.asarray(f["scale"], float)
        self.cx = np.asarray(f["dx"], float)
        self.cy = np.asarray(f["dy"], float)
        self.tie = float(self.cfg.get("tie_band", 0))
        bl = self.cfg.get("blend") or {}
        self.core = float(bl.get("core", 5))
        self.band = float(bl.get("band", 40))
        rb = json.load(open(fa.work_dir(board) / "readback.json", encoding="utf-8"))
        self.items = rb["items"]
        self.outline = unary_union([LineString(e["poly"]) for e in self.items if e["kind"] == "edge"])
        # parts: rigid moves and their core regions
        pads = {}
        for i in self.items:
            if i["kind"] == "pad":
                pads.setdefault(i["ref"], []).append(i)
        self.parts = {}
        for ref, pl in pads.items():
            at = np.array([p["at"] for p in pl], float)
            move = self.dW(at).mean(0)
            geo = []
            for p in pl:
                for poly in p.get("polys") or []:
                    if len(poly) > 2:
                        geo.extend(poly)
            core = MultiPoint(geo or at.tolist()).convex_hull.buffer(self.core)
            self.parts[ref] = (move, core, len(pl))
        self.refs = list(self.parts)
        self.tree = STRtree([self.parts[r][1] for r in self.refs])
        self.stats = {}

    # ---- the move -----------------------------------------------------------------------------------
    def dW(self, xy):
        xy = np.atleast_2d(np.asarray(xy, float))
        u = (xy[:, 0] - self.cen[0]) / self.scl[0]
        v = (xy[:, 1] - self.cen[1]) / self.scl[1]
        return np.stack([fa.field_basis(u, v, len(self.cx)) @ self.cx, fa.field_basis(u, v, len(self.cy)) @ self.cy], 1)

    def move(self, p, zone=False):
        """Displacement of a design point (board units)."""
        if zone and self.tie > 0 and self.outline.distance(Point(p)) <= self.tie:
            return np.zeros(2), "tied"
        # inside a part's core: that part's rigid move (several overlapping cores: their mean); outside: inverse-
        # square-distance weights of the parts within `band` (w = 1/d^2 - 1/band^2) against d_W with weight 1/band^2
        P = Point(p)
        inside, ws, ms = [], [], []
        for k in self.tree.query(P.buffer(self.band)):
            mv, core, n = self.parts[self.refs[int(k)]]
            d = core.distance(P)
            if d <= 0:
                inside.append(mv)
            elif d < self.band:
                ws.append(1.0 / (d * d) - 1.0 / self.band ** 2); ms.append(mv)
        if inside:
            return np.mean(inside, 0), "part"
        dw = self.dW(p)[0]
        if not ws:
            return dw, "field"
        w0 = 1.0 / self.band ** 2
        ws = np.array(ws); ms = np.array(ms)
        return ((ws[:, None] * ms).sum(0) + w0 * dw) / (ws.sum() + w0), "blend"

    # ---- value rewriting ------------------------------------------------------------------------------
    def _pt(self, v, zone, file, part=None):
        if part is not None:
            d, how = self.parts[part][0], "rigid part"
        else:
            d, how = self.move(v, zone)
        st = self.stats.setdefault(file, {"n": 0, "max": 0.0, "kinds": {}})
        st["n"] += 1
        st["max"] = max(st["max"], float(np.hypot(*d)))
        st["kinds"][how] = st["kinds"].get(how, 0) + 1
        moved = bool(np.any(np.abs(d) > 0))
        return [fmt(v[0] + d[0], moved), fmt(v[1] + d[1], moved)] if moved else [fmt(v[0], False), fmt(v[1], False)]

    def _arc(self, a, zone, file):
        cx, cy, r, a0, a1 = [float(x) for x in a]
        # a full circle is a pad zone round a via / land: it follows its item, never the outline (fixed after Nano_PCB5070_REV_8's
        # PZB_VL022 / PZ3_VL022 / PZ3_VU029 had been kept by the tie band, 2026-11-26)
        if zone and self.tie > 0 and abs(a1 - a0) < 359.999:
            ends = [(cx + r * math.cos(math.radians(t)), cy + r * math.sin(math.radians(t))) for t in (a0, a1)]
            if all(self.outline.distance(Point(e)) <= self.tie for e in ends):
                st = self.stats.setdefault(file, {"n": 0, "max": 0.0, "kinds": {}})
                st["n"] += 1
                st["kinds"]["tied arc"] = st["kinds"].get("tied arc", 0) + 1
                return "{arc: [" + ", ".join(fmt(x, False) for x in (cx, cy, r, a0, a1)) + "]}"
        c = self._pt((cx, cy), False, file)
        return "{arc: [" + ", ".join([c[0], c[1]] + [fmt(x, False) for x in (r, a0, a1)]) + "]}"

    def _ser(self, v, zone, file, part=None):
        if isinstance(v, list) and len(v) == 2 and all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in v):
            return "[" + ", ".join(self._pt(v, zone, file, part)) + "]"
        if isinstance(v, list):
            return "[" + ", ".join(self._ser(x, zone, file) for x in v) + "]"
        if isinstance(v, dict) and set(v) == {"arc"}:
            return self._arc(v["arc"], zone, file)
        if isinstance(v, str):
            return v
        raise ValueError(f"unexpected value {v!r}")

    @staticmethod
    def _spans(line):
        """(key, value_start, value_end) of coordinate keys outside quoted strings."""
        out, i, n, ins = [], 0, len(line), False
        while i < n:
            ch = line[i]
            if ins:
                if ch == "\\":
                    i += 2; continue
                if ch == '"':
                    ins = False
                i += 1; continue
            if ch == '"':
                ins = True; i += 1; continue
            if ch == "#" and (i == 0 or line[i - 1] in " \t"):
                break
            m = re.match(r"(at|c|path|pts|holes): ", line[i:])
            if m and i > 0 and (line[i - 1] == "{" or line[i - 2:i] == ", "):
                j = i + m.end()
                if j < n and line[j] == "[":
                    depth, k = 0, j
                    while k < n:
                        if line[k] == "[":
                            depth += 1
                        elif line[k] == "]":
                            depth -= 1
                            if depth == 0:
                                break
                        k += 1
                    out.append((m.group(1), j, k + 1))
                    i = k + 1; continue
            i += 1
        return out

    def rewrite_line(self, line, file, zone_file, part_key):
        spans = self._spans(line)
        if not spans:
            return line
        part = None
        if part_key:
            m = re.search(r"\{ref: ([^,}]+)", line)
            part = m.group(1).strip() if m else None
            if part not in self.parts:
                part = None
        res, last = [], 0
        for key, a, z in spans:
            val = yaml.safe_load(line[a:z])
            zone = zone_file and key in ("pts", "holes")
            if part_key and key == "at" and part is not None:
                new = self._ser(val, False, file, part)
            else:
                new = self._ser(val, zone, file)
            res.append(line[last:a]); res.append(new); last = z
        res.append(line[last:])
        return "".join(res)

    def files(self):
        d = self.dir
        out = []
        for p in sorted(d.rglob("*.yaml")):
            rel = p.relative_to(d).as_posix()
            top = rel.split("/")[0]
            if rel in ("outline.yaml", "frame.yaml", "reshape.yaml", "board.yaml", "rules.yaml", "nets.yaml",
                       "exclusions.yaml", "fab.yaml") or top in ("footprints", "rules"):
                continue
            out.append((p, rel))
        return out

    def run(self, apply):
        changed = {}
        for p, rel in self.files():
            text = p.read_bytes().decode("utf-8")
            lines = text.splitlines(keepends=True)
            zone_file = rel.startswith("zones/")
            part_file = rel == "parts.yaml" or rel.startswith("parts/")
            variant = rel.startswith("variants/")
            section = None
            out = []
            for ln in lines:
                m = re.match(r"([a-z_]+):", ln)
                if variant and m:
                    section = m.group(1)
                if variant and section not in VARIANT_SECTIONS:
                    out.append(ln); continue
                z = zone_file or (variant and section == "zones")
                out.append(self.rewrite_line(ln, rel, z, part_file))
            new = "".join(out)
            if new != text:
                changed[p] = new
        for rel, st in self.stats.items():
            kinds = ", ".join(f"{k} {v}" for k, v in sorted(st["kinds"].items()))
            print(f"  {rel:34s} points {st['n']:5d}  max move {st['max']:5.2f}  ({kinds})")
        mv = sorted(((float(np.hypot(*m)), r, m) for r, (m, c, n) in self.parts.items()), reverse=True)
        print("  parts (rigid): " + ", ".join(f"{r} ({m[0]:+.2f},{m[1]:+.2f})" for _, r, m in mv[:8]) + " ...")
        print(f"  {len(changed)} files would change" if not apply else f"  {len(changed)} files changed")
        if apply:
            for p, new in changed.items():
                p.write_bytes(new.encode("utf-8"))
            txt = self.cfg_path.read_bytes().decode("utf-8")
            txt = re.sub(r"^applied: null", f"applied: \"{date.today().isoformat()} (tools/reshape.py --apply; "
                         f"{len(changed)} files)\"", txt, count=1, flags=re.M)
            self.cfg_path.write_bytes(txt.encode("utf-8"))


def square(board, exact_json, apply):
    """Second pass: the point-by-point move tilts track segments by up to ~0.3 deg. Every segment that was exactly
    0/45/90 before the move (EXACT_JSON: per path, from the pre-reshape commit) gets its direction back: the path's
    coordinate points move least-squares as little as possible under 'segment k keeps its 45-degree direction'
    (named ends -- pads, vias -- stay). Base tracks (tracks/**) and variant track_paths."""
    import decisions
    D = decisions.Design(board)
    exact = json.load(open(exact_json, encoding="utf-8"))[board]
    d = D.dir
    files = sorted(d.glob("tracks/**/*.yaml")) + sorted(d.glob("variants/*.yaml"))
    worst, nseg, nfix, unsolved = 0.0, 0, 0, []
    changed = {}
    for p in files:
        rel = p.relative_to(d).as_posix()
        text = p.read_bytes().decode("utf-8")
        lines = text.splitlines(keepends=True)
        out, section = [], None
        for ln in lines:
            m = re.match(r"([a-z_]+):", ln)
            if m:
                section = m.group(1)
            key = None
            if rel.startswith("tracks/"):
                mm = re.match(r"- \{id: ([^,]+),", ln)
                key = f"track:{mm.group(1)}" if mm else None
            elif section == "track_paths":
                mm = re.match(r"\s*- \{track: ([^,]+),", ln)
                key = f"{p.stem}:{mm.group(1)}" if mm else None
            spans = [s for s in Reshape._spans(ln) if s[0] == "path"] if key else []
            if not spans or key not in exact:
                out.append(ln); continue
            _, a0, a1 = spans[0]
            path = yaml.safe_load(ln[a0:a1])
            pts = np.array([D.resolve(q, rel)[0] for q in path], float)
            free = [i for i, q in enumerate(path) if isinstance(q, list)]
            flags = exact[key]
            if len(flags) != len(path) - 1 or not free:
                out.append(ln); continue
            col = {i: k for k, i in enumerate(free)}
            rows, rhs = [], []
            for k, ok in enumerate(flags):
                if not ok:
                    continue
                v = pts[k + 1] - pts[k]
                th = round(math.atan2(v[1], v[0]) / (math.pi / 4)) * math.pi / 4
                n = np.array([-math.sin(th), math.cos(th)])
                row = np.zeros(2 * len(free)); r = 0.0
                for i, sgn in ((k + 1, 1.0), (k, -1.0)):
                    if i in col:
                        row[2 * col[i]:2 * col[i] + 2] += sgn * n
                    else:
                        r -= sgn * float(n @ pts[i])
                rows.append(row); rhs.append(r)
                nseg += 1
            if not rows:
                out.append(ln); continue
            C = np.array(rows); dd = np.array(rhs)
            x0 = pts[free].reshape(-1)
            x = x0 - np.linalg.pinv(C) @ (C @ x0 - dd)
            resid = np.abs(C @ x - dd)
            if resid.max() > 1e-6:
                unsolved.append(f"{key} (residual {resid.max():.4f})")
            mv = np.hypot(*(x - x0).reshape(-1, 2).T)
            worst = max(worst, float(mv.max()))
            nfix += int((mv > 1e-4).sum())
            newp = x.reshape(-1, 2)
            parts = []
            for i, q in enumerate(path):
                if i in col:
                    parts.append("[" + fmt(newp[col[i]][0], True) + ", " + fmt(newp[col[i]][1], True) + "]")
                else:
                    parts.append(str(q))
            out.append(ln[:a0] + "[" + ", ".join(parts) + "]" + ln[a1:])
        new = "".join(out)
        if new != text:
            changed[p] = new
    print(f"square {board}: {nseg} exact segments constrained, {nfix} points moved, largest move {worst:.3f}; "
          f"{len(changed)} files {'changed' if apply else 'would change'}")
    for u in unsolved:
        print(f"  not exactly solvable (a segment between two named ends): {u}")
    if apply:
        for p, new in changed.items():
            p.write_bytes(new.encode("utf-8"))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--square", metavar="EXACT_JSON", help="second pass: restore the exact 45-degree track segments")
    a = ap.parse_args()
    if a.square:
        square(a.board, a.square, a.apply)
        return
    r = Reshape(a.board)
    if a.apply and r.cfg.get("applied"):
        fa.die(f"{r.cfg_path} says applied: {r.cfg['applied']} -- refusing to move the drawing twice")
    print(f"reshape {a.board}: {'APPLY' if a.apply else 'report only'}; tie band {r.tie}, blend core {r.core} / band {r.band}")
    r.run(a.apply)


if __name__ == "__main__":
    main()
