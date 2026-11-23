"""Load the decision files of a board into plain Python data (board units), resolve names, and list problems.

Nothing is decided or corrected here: every value is taken as written. Problems (unknown fields, unknown
names, duplicates, non-45-degree segments, ...) are collected in `Design.problems` for draw.py to report.
"""
from __future__ import annotations

import math
from pathlib import Path

import fa

# allowed fields per kind of entry: (required, optional)
FIELDS = {
    "outline": ({"id", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "note"}),
    "part": ({"ref", "fp", "side", "at", "rot"}, {"value", "mpn", "note", "dnp", "ref_text", "value_text"}),
    "footprint": ({"name", "type", "pads"}, {"note", "graphics", "description"}),
    "pad": ({"num", "shape", "at", "size"}, {"rot", "r", "layers", "drill", "note", "mask", "paste",
                                             "zone", "pts", "plated", "sizes", "chamfer", "corners"}),
    "fpgraphic": ({"layer", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "fill", "text", "at", "size", "thick",
                                      "rot", "note"}),
    "net": ({"net", "pads"}, {"note"}),
    "track": ({"id", "net", "w", "path"}, {"note"}),
    "via": ({"id", "at", "drill", "dia"}, {"net", "span", "note", "tent"}),
    "zone": ({"id", "layer", "pts"}, {"net", "priority", "clearance", "min_width", "connect", "thermal_gap",
                                       "thermal_spoke", "keepout", "note", "island", "layers", "name"}),
    "graphic": ({"id", "layer", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "fill", "text", "at", "size", "thick",
                                          "rot", "mirror", "justify", "note"}),
}
COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]
PAD_SHAPES = {"rect", "roundrect", "chamfrect", "circle", "oval", "custom"}


class Design:
    def __init__(self, board: str):
        self.b = fa.Board(board)
        self.dir = self.b.dir / "decisions"
        self.problems: list[str] = []
        self.info: list[str] = []
        self.L = self.b.length
        self.board = self._map("board.yaml") or {}
        self.outline = self._list("outline.yaml", "outline")
        self.footprints = self._footprints()
        self.parts = self._list("parts.yaml", "part")
        self.nets = self._list("nets.yaml", "net")
        # per-drafter files: KIND.yaml and/or KIND/<area>.yaml (each drafter writes its own file)
        self.vias = self._multi("vias", "via")
        self.zones = self._multi("zones", "zone")
        self.graphics = self._multi("graphics", "graphic")
        # tracks: tracks/<layer>.yaml and/or tracks/<layer>/<area>.yaml; the layer comes from the file / folder name
        self.tracks = []
        tdir = self.dir / "tracks"
        if tdir.is_dir():
            files = [(f.stem, f) for f in sorted(tdir.glob("*.yaml"))]
            files += [(d.name, f) for d in sorted(tdir.iterdir()) if d.is_dir() for f in sorted(d.glob("*.yaml"))]
            for d in sorted(tdir.iterdir()):
                if d.is_dir() and d.name not in COPPER:
                    self.problems.append(f"tracks/{d.name}/: folder name is not a copper layer ({', '.join(COPPER)})")
            for layer, f in files:
                rel = f.relative_to(self.dir).as_posix()
                if layer not in COPPER:
                    if f.parent == tdir:
                        self.problems.append(f"{rel}: file name is not a copper layer ({', '.join(COPPER)})")
                    continue
                for e in self._list(rel, "track"):
                    e["layer"] = layer
                    self.tracks.append(e)
        self._check_ids()
        self.pad_index = self._place_pads()
        self.pad_net = self._nets()
        self.via_index = {v["id"]: v for v in self.vias}
        self._resolve_tracks()

    # ---- loading -----------------------------------------------------------
    def _map(self, rel):
        p = self.dir / rel
        if not p.exists():
            return None
        return fa.load_yaml(p)

    def _list(self, rel, kind):
        p = self.dir / rel
        if not p.exists():
            return []
        try:
            data = fa.load_yaml(p) or []
        except Exception as ex:  # e.g. another drafter's file half written: report it, draw the rest
            self.problems.append(f"{rel}: not readable as YAML, skipped ({str(ex).splitlines()[0]})")
            return []
        if not isinstance(data, list):
            self.problems.append(f"{rel}: expected a list of entries")
            return []
        out = []
        for i, e in enumerate(data):
            where = f"{rel} entry {i + 1} ({e.get('id', e.get('ref', e.get('net', '?'))) if isinstance(e, dict) else e})"
            if not isinstance(e, dict):
                self.problems.append(f"{where}: not a mapping")
                continue
            self._fields(e, kind, where)
            e["_where"] = where
            out.append(e)
        return out

    def _multi(self, base, kind):
        """KIND.yaml plus every KIND/*.yaml, in file-name order."""
        out = self._list(f"{base}.yaml", kind)
        d = self.dir / base
        if d.is_dir():
            for f in sorted(d.glob("*.yaml")):
                out += self._list(f"{base}/{f.name}", kind)
        return out

    def _fields(self, e, kind, where):
        req, opt = FIELDS[kind]
        miss = req - set(e)
        extra = set(e) - req - opt - {"_where"}
        if miss:
            self.problems.append(f"{where}: missing {', '.join(sorted(miss))}")
        if extra:
            self.problems.append(f"{where}: unknown field(s) {', '.join(sorted(extra))}")

    def _footprints(self):
        out = {}
        d = self.dir / "footprints"
        if not d.is_dir():
            return out
        for f in sorted(d.glob("*.yaml")):
            fp = fa.load_yaml(f)
            where = f"footprints/{f.name}"
            self._fields(fp, "footprint", where)
            if fp.get("name") != f.stem:
                self.problems.append(f"{where}: name {fp.get('name')!r} differs from the file name")
            if fp.get("type") not in ("smd", "tht", "other"):
                self.problems.append(f"{where}: type must be smd, tht or other")
            nums = {}
            for i, pd in enumerate(fp.get("pads", [])):
                pw = f"{where} pad entry {i + 1} ({pd.get('num')})"
                self._fields(pd, "pad", pw)
                if pd.get("shape") not in PAD_SHAPES:
                    self.problems.append(f"{pw}: shape must be one of {', '.join(sorted(PAD_SHAPES))}")
                if pd.get("shape") == "roundrect" and "r" not in pd:
                    self.problems.append(f"{pw}: roundrect needs r (corner radius)")
                if pd.get("shape") == "chamfrect" and ("chamfer" not in pd or not pd.get("corners")):
                    self.problems.append(f"{pw}: chamfrect needs chamfer (leg length) and corners [tl, tr, bl, br]")
                nums.setdefault(str(pd.get("num")), 0)
                nums[str(pd.get("num"))] += 1
            for n, c in nums.items():
                if c > 1:
                    self.info.append(f"{where}: pad number {n} used by {c} pads (they share one net)")
            for i, g in enumerate(fp.get("graphics", []) or []):
                self._fields(g, "fpgraphic", f"{where} graphic entry {i + 1}")
            out[fp.get("name", f.stem)] = fp
        return out

    def _check_ids(self):
        seen = {}
        for kind, items, key in (("outline", self.outline, "id"), ("part", self.parts, "ref"),
                                 ("track", self.tracks, "id"), ("via", self.vias, "id"),
                                 ("zone", self.zones, "id"), ("graphic", self.graphics, "id"),
                                 ("net", self.nets, "net")):
            for e in items:
                k = (kind if kind == "net" else "id", str(e.get(key)))
                if k in seen:
                    self.problems.append(f"duplicate {key} {e.get(key)!r}: {seen[k]} and {e['_where']}")
                seen[k] = e["_where"]

    # ---- geometry ------------------------------------------------------------
    def pt(self, v, where):
        try:
            return (self.L(v[0]), self.L(v[1]))
        except Exception:
            self.problems.append(f"{where}: bad point {v!r}")
            return (0.0, 0.0)

    @staticmethod
    def place(local, at, rot, side):
        """Footprint-local point -> board point (KiCad's convention: bottom = mirror y, then rotate CCW)."""
        x, y = local
        if side == "bottom":
            y = -y
        t = math.radians(rot)
        c, s = math.cos(t), math.sin(t)
        return (at[0] + x * c + y * s, at[1] - x * s + y * c)

    def _place_pads(self):
        idx = {}
        for p in self.parts:
            fp = self.footprints.get(p.get("fp"))
            if fp is None:
                self.problems.append(f"{p['_where']}: unknown footprint {p.get('fp')!r}")
                continue
            if p.get("side") not in ("top", "bottom"):
                self.problems.append(f"{p['_where']}: side must be top or bottom")
            at = self.pt(p.get("at", (0, 0)), p["_where"])
            p["_at"] = at
            for pd in fp.get("pads", []):
                key = f"{p['ref']}.{pd.get('num')}"
                pos = self.place(self.pt(pd["at"], key), at, float(p.get("rot", 0)), p.get("side"))
                idx.setdefault(key, []).append(pos)
        return idx

    def _nets(self):
        pad_net = {}
        for n in self.nets:
            for pk in n.get("pads", []) or []:
                pk = str(pk)
                if pk not in self.pad_index:
                    self.problems.append(f"{n['_where']}: pad {pk} does not exist")
                    continue
                if pk in pad_net and pad_net[pk] != n["net"]:
                    self.problems.append(f"pad {pk} is in two nets: {pad_net[pk]} and {n['net']}")
                pad_net[pk] = n["net"]
        return pad_net

    def resolve(self, ref, where):
        """A path point: [x, y] or 'REF.PAD' (pad centre) or a via id (via centre)."""
        if isinstance(ref, (list, tuple)):
            return self.pt(ref, where), None
        s = str(ref)
        if s in self.via_index:
            v = self.via_index[s]
            return self.pt(v["at"], v["_where"]), ("via", s, v.get("net"))
        if s in self.pad_index:
            poss = self.pad_index[s]
            if len(poss) > 1:
                self.problems.append(f"{where}: {s} names {len(poss)} pads (same number); give coordinates")
            return poss[0], ("pad", s, self.pad_net.get(s))
        self.problems.append(f"{where}: unknown point name {s!r}")
        return (0.0, 0.0), None

    def _resolve_tracks(self):
        nets = {n["net"] for n in self.nets}
        for t in self.tracks:
            where = t["_where"]
            pts = []
            for q in t.get("path", []) or []:
                xy, named = self.resolve(q, where)
                pts.append(xy)
                if named and named[2] is not None and named[2] != t.get("net"):
                    self.problems.append(f"{where}: ends on {named[0]} {named[1]} of net {named[2]}, "
                                         f"track net is {t.get('net')}")
            t["_pts"] = pts
            if len(pts) < 2:
                self.problems.append(f"{where}: path needs at least 2 points")
            for k in range(len(pts) - 1):
                (x1, y1), (x2, y2) = pts[k], pts[k + 1]
                L = math.hypot(x2 - x1, y2 - y1)
                if L < 1e-9:
                    self.problems.append(f"{where}: segment {k + 1} has zero length")
                    continue
                ang = math.degrees(math.atan2(y2 - y1, x2 - x1)) % 45
                off = min(ang, 45 - ang)
                if off > 0.02:
                    self.info.append(f"{where}: segment {k + 1} is {off:.3f} deg off 45-degree directions "
                                     f"(length {L:.3f} {self.b.units})")
                elif off > 1e-6:  # rounding of written coordinates (e.g. corners next to metric-pitch BGA balls)
                    self._tiny_off45 = getattr(self, "_tiny_off45", 0) + 1
            if t.get("net") not in nets:
                self.problems.append(f"{where}: net {t.get('net')!r} is not in nets.yaml")
        if getattr(self, "_tiny_off45", 0):
            self.info.append(f"{self._tiny_off45} track segments are 0.000001-0.02 deg off 45-degree directions "
                             f"(rounding of the written coordinates; not listed one by one)")
        no_net = [str(v["id"]) for v in self.vias if v.get("net") is None]
        if no_net:
            self.info.append(f"{len(no_net)} vias have no net yet (drawn without one): {', '.join(no_net[:8])}"
                             f"{' ...' if len(no_net) > 8 else ''}")
        for v in self.vias:
            if v.get("net") is not None and v.get("net") not in nets:
                self.problems.append(f"{v['_where']}: net {v.get('net')!r} is not in nets.yaml")
        for z in self.zones:
            if z.get("net") is not None and z.get("net") not in nets:
                self.problems.append(f"{z['_where']}: net {z.get('net')!r} is not in nets.yaml")
