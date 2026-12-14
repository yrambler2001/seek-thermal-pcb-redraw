"""Load the decision files of a board into plain Python data (board units), resolve names, and list problems.

Nothing is decided or corrected here: every value is taken as written. Problems (unknown fields, unknown
names, duplicates, non-45-degree segments, ...) are collected in `Design.problems` for draw.py to report.
"""
from __future__ import annotations

import math
import re
from pathlib import Path

import fa
import paths

# allowed fields per kind of entry: (required, optional)
FIELDS = {
    "outline": ({"id", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "note"}),
    # mpn / manufacturer / datasheet / description (schematic stage, 2026-12-04): the part's fields, written onto its
    # footprint (hidden, Fab layer) so KiCad's schematic parity finds the same fields as on the schematic symbol;
    # replacement_mpn / replacement_manufacturer (RP, 2026-12-07): a second source, the same way
    "part": ({"ref", "fp", "side", "at", "rot"}, {"value", "mpn", "manufacturer", "replacement_mpn",
                                                  "replacement_manufacturer", "datasheet", "description", "note",
                                                  "dnp", "ref_text", "value_text", "model", "mask", "mask_pads"}),
    "footprint": ({"name", "type", "pads"}, {"note", "graphics", "description", "mask", "model", "teardrops"}),
    # the footprint's 3D model (3D view only): KiCad's library ("${KICAD10_3DMODEL_DIR}/...") or models/<file>
    # (the board folder's models/, a manufacturer's model); offset in board units (or "0.1mm"), rotate in degrees
    "model": ({"file"}, {"offset", "rotate", "scale", "source", "note"}),
    "pad": ({"num", "shape", "at", "size"}, {"rot", "r", "layers", "drill", "note", "mask", "paste",
                                             "zone", "pts", "plated", "sizes", "chamfer", "corners"}),
    "fpgraphic": ({"layer", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "fill", "text", "at", "size", "thick",
                                      "rot", "note"}),
    "net": ({"net", "pads"}, {"note"}),
    # pour_gap: the pours of its own net keep this gap from the track (one same-net physical_clearance rule per
    # segment, written by draw.py; the original's bare channels along some of its own-net tracks); one value, or a
    # list with one value (or null) per segment: a segment into a pad with spokes cuts them within gap + w/2
    "track": ({"id", "net", "w", "path"}, {"note", "pour_gap"}),
    "via": ({"id", "at", "drill", "dia"}, {"net", "span", "note", "tent", "dia_inner", "dia_layers"}),
    "zone": ({"id", "layer", "pts"}, {"net", "priority", "clearance", "min_width", "connect", "thermal_gap",
                                       "thermal_spoke", "keepout", "note", "island", "layers", "name", "holes",
                                       "smoothing", "smooth_r"}),
    # how a pad / via joins the pours of one copper layer (zones step); KiCad's own thermal or explicit spokes
    "join": ({"id", "at", "join"}, {"layer", "layers", "gap", "spoke_w", "spokes", "angle", "disc", "round", "cross",
                                     "note"}),
    # one pad's / via's own teardrop class (overrides board.yaml's / its footprint's class for that item only)
    "tdrop": ({"id", "at", "teardrop"}, {"note"}),
    # custom DRC / fill rules -> <board>.kicad_dru (the fill is done by kicad-cli, so the rules shape the fill too)
    "rule": ({"id", "constraint"}, {"min", "max", "opt", "layer", "condition", "severity", "note"}),
    # a DRC finding accepted as the original has it (step 8): KiCad's exclusion of that one item's marker
    "exclusion": ({"id", "check", "item"}, {"zone", "note"}),
    # holes (kind poly only; the sensor boards' step 7): islands inside the polygon, each a point list as a zone hole
    # (points, pad / via names, {arc: ...}); e.g. a mask window with masked islands in it (KiCad stores the shape
    # fractured: one outline joined to its holes by zero-width bridges, as its own Gerber regions)
    "graphic": ({"id", "layer", "kind"}, {"pts", "c", "r", "a0", "a1", "w", "fill", "text", "at", "size", "thick",
                                          "rot", "mirror", "justify", "note", "holes"}),
    # where a part's designator (its KiCad reference text) is printed (step 7); hide: true = not printed
    "label": ({"ref"}, {"at", "rot", "size", "thick", "hide", "justify", "layer", "mirror", "note"}),
}
# a part's fields (parts.yaml key -> KiCad field name), the same on the footprint (draw.py / kicad_build.py) and on the
# schematic symbol (tools/sch.py): KiCad's schematic parity compares every symbol field with the footprint's.
# Datasheet / Description are KiCad's built-in fields (on every footprint and symbol, empty unless written); MPN /
# Manufacturer / Replacement MPN / Replacement Manufacturer (a second source, RP 2026-12-07) are user fields, written
# only where the part has the key. The order is rename.py --parts' key order too.
PART_FIELDS = [("mpn", "MPN"), ("manufacturer", "Manufacturer"), ("replacement_mpn", "Replacement MPN"),
               ("replacement_manufacturer", "Replacement Manufacturer"), ("datasheet", "Datasheet"),
               ("description", "Description")]
BUILTIN_FIELDS = {"Datasheet", "Description"}
LABEL_LAYERS = {"F.SilkS", "B.SilkS", "F.Fab", "B.Fab"}
JUSTIFY = {"left", "center", "right"}
TENT = {"both", "none", "front", "back"}
COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]
PAD_SHAPES = {"rect", "roundrect", "chamfrect", "circle", "oval", "custom"}
RULE_LAYERS = COPPER + ["outer", "inner", "F.SilkS", "B.SilkS", "F.Mask", "B.Mask"]
SEVERITY = {"error", "warning", "ignore"}
# checks whose marker the build can name, and what `item` names: via_dangling a via id, track_dangling a track
# segment "ID/N", isolated_copper a zone id, starved_thermal a pad "REF.NUM" with its `zone` id
EXCLUDABLE = {"via_dangling", "track_dangling", "isolated_copper", "starved_thermal", "unconnected_items"}
# surface finishes (board.yaml `finish`, fab.yaml sets) -> KiCad's stack-up names (they go into the Gerber job file)
FINISHES = {"ENIG": "ENIG", "HASL_SnPb": "HAL SnPb", "HASL_leadfree": "HAL lead-free", "OSP": "OSP",
            "ImAg": "Immersion silver", "ImSn": "Immersion tin", "hard_gold": "Hard gold", "none": "None"}
STACK_FIELDS = {"layer", "dielectric", "thickness", "color", "render_color", "material", "er", "loss", "note"}
# board.yaml `render_colors` (KiCad's 3D view / renders only; draw.py stackup_colours) and a colour's form
RENDER_FIELDS = {"dielectric", "silk", "note"}
COLOR_RE = re.compile(r"#[0-9A-Fa-f]{6}(?:[0-9A-Fa-f]{2})?|[A-Za-z][A-Za-z0-9 ,.-]*")
# teardrops (board.yaml `teardrops`: true, or {via, round, rect} classes; a footprint's `teardrops`: false or one class)
TD_FIELDS = {"length_ratio", "width_ratio", "max_length", "max_width", "curved", "filter_ratio", "two_segments",
             "prefer_zone", "note"}
TD_CLASSES = {"via", "round", "rect", "note"}


def part_fields(pt: dict) -> dict:
    """A part's fields as KiCad field name -> text (PART_FIELDS; only the keys the part has, empty ones left out)."""
    out = {}
    for k, name in PART_FIELDS:
        v = pt.get(k)
        if v is not None and str(v) != "":
            out[name] = str(v)
    return out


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
        self.parts = self._multi("parts", "part")  # parts.yaml and/or parts/<area>.yaml (board Nano_PCB5070_REV_8 step 3: one per drafter)
        self.nets = self._list("nets.yaml", "net")
        # per-drafter files: KIND.yaml and/or KIND/<area>.yaml (each drafter writes its own file)
        self.vias = self._multi("vias", "via")
        self.zones = self._multi("zones", "zone")
        self.graphics = self._multi("graphics", "graphic")
        self.joins = self._multi("joins", "join")
        self.rules = self._multi("rules", "rule")
        self.labels = self._multi("labels", "label")
        self.exclusions = self._multi("exclusions", "exclusion")
        self.tdrops = self._multi("teardrops", "tdrop")  # per-pad / per-via teardrop classes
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
        for pt in self.parts:  # a part's own 3D model (overrides its footprint's; e.g. C vs R on one 0402 land type)
            md = pt.get("model")
            if md is not None:
                if not isinstance(md, dict):
                    self.problems.append(f"{pt['_where']}: model must be a mapping {{file, offset, rotate, scale, ...}}")
                else:
                    self._fields(md, "model", f"{pt['_where']} model")
                    if md.get("file") and not fa.model_path(self.b.dir, str(md["file"])).is_file():
                        self.problems.append(f"{pt['_where']} model: file {md['file']} not found")
        def xy(v):  # [mx, my]: a land opening wider along the pad's own x / y axis than the other (sensor boards)
            return (isinstance(v, list) and len(v) == 2 and all(isinstance(q, (int, float)) for q in v))
        for pt in self.parts:  # a part's own mask expansion (overrides its footprint's)
            if pt.get("mask") is not None and not isinstance(pt["mask"], (int, float)) and not xy(pt["mask"]):
                self.problems.append(f"{pt['_where']}: mask must be a number (mask expansion per side) or [x, y]")
            mp = pt.get("mask_pads")
            if mp is not None:
                fpd = self.footprints.get(pt.get("fp")) or {}
                nums = {str(q.get("num")) for q in fpd.get("pads", [])}
                if not isinstance(mp, dict):
                    self.problems.append(f"{pt['_where']}: mask_pads must be a mapping {{pad: expansion | null}}")
                else:
                    for k, v in mp.items():
                        if str(k) not in nums:
                            self.problems.append(f"{pt['_where']}: mask_pads names pad {k}, which {pt.get('fp')} does not have")
                        elif v is not None and not isinstance(v, (int, float)) and not xy(v):
                            self.problems.append(f"{pt['_where']}: mask_pads {k} must be a number, [x, y] or null")
        for pt in self.parts:  # the part's fields (PART_FIELDS) and value: one line of text each
            for k in ["value"] + [k for k, _ in PART_FIELDS]:
                v = pt.get(k)
                if v is not None and (isinstance(v, (dict, list, bool)) or "\n" in str(v)):
                    self.problems.append(f"{pt['_where']}: {k} must be one line of text")
        self._check_ids()
        self.pad_index = self._place_pads()
        self.pad_net = self._nets()
        self.via_index = {v["id"]: v for v in self.vias}
        self._resolve_tracks()
        self._check_zones()
        self._check_graphic_holes()
        self._check_joins()
        self._check_rules()
        self._check_labels()
        self._check_mask()
        self._check_exclusions()
        self._check_stackup()
        self._check_teardrops()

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
        """The board's footprints/*.yaml, plus shared folders named in board.yaml `footprint_dirs` (paths relative to
        pcb/, tools/paths.py PCB_ROOT, e.g. the sensor boards' `footprint_dirs: [sensors_common/footprints]`). A
        board's own file wins over a shared one of the same name."""
        out = {}
        sources = []
        for rel in self.board.get("footprint_dirs") or []:
            sd = paths.PCB_ROOT / str(rel)    # beside the board folders (was the project root until 2026-12-13)
            if not sd.is_dir():
                self.problems.append(f"board.yaml footprint_dirs: no folder {rel}")
                continue
            sources += [(f, f"{rel}/{f.name}") for f in sorted(sd.glob("*.yaml"))]
        d = self.dir / "footprints"
        if d.is_dir():
            own = sorted(d.glob("*.yaml"))
            shared = {f.stem for f, _ in sources}
            for f in own:
                if f.stem in shared:
                    self.info.append(f"footprints/{f.name}: the board's own file replaces the shared one")
            sources = [(f, w) for f, w in sources if f.stem not in {g.stem for g in own}]
            sources += [(f, f"footprints/{f.name}") for f in own]
        for f, where in sources:
            fp = fa.load_yaml(f)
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
            md = fp.get("model")
            if md is not None:
                if not isinstance(md, dict):
                    self.problems.append(f"{where}: model must be a mapping {{file, offset, rotate, scale, ...}}")
                else:
                    self._fields(md, "model", f"{where} model")
                    if md.get("file") and not fa.model_path(self.b.dir, str(md["file"])).is_file():
                        self.problems.append(f"{where} model: file {md['file']} not found")
                    for k in ("offset", "rotate", "scale"):
                        if md.get(k) is not None and (not isinstance(md[k], list) or len(md[k]) != 3):
                            self.problems.append(f"{where} model: {k} must be [x, y, z]")
            out[fp.get("name", f.stem)] = fp
        return out

    def _check_ids(self):
        seen = {}
        for kind, items, key in (("outline", self.outline, "id"), ("part", self.parts, "ref"),
                                 ("track", self.tracks, "id"), ("via", self.vias, "id"),
                                 ("zone", self.zones, "id"), ("graphic", self.graphics, "id"),
                                 ("join", self.joins, "id"), ("rule", self.rules, "id"),
                                 ("exclusion", self.exclusions, "id"), ("tdrop", self.tdrops, "id"),
                                 ("net", self.nets, "net"), ("label", self.labels, "ref")):
            for e in items:
                k = (kind if kind in ("net", "label") else "id", str(e.get(key)))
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


    # ---- zones, joins, rules (step 6) ---------------------------------------------------------------
    def poly_pts(self, items, where, chord=0.05):
        """Zone outline / hole points: [x, y], a pad / via name (its centre) or {arc: [cx, cy, r, a0, a1]}
        (degrees, 0 = +x, 90 = +y i.e. down; from a0 to a1, either direction), drawn as straight pieces whose
        sagitta is at most `chord` board units (KiCad zone outlines are polygons)."""
        out = []
        for q in items or []:
            if isinstance(q, dict) and set(q) == {"arc"}:
                try:
                    a = q["arc"]
                    cx, cy, r = self.L(a[0]), self.L(a[1]), self.L(a[2])
                    a0, a1 = float(a[3]), float(a[4])
                except Exception:
                    self.problems.append(f"{where}: bad arc {q!r} (want {{arc: [cx, cy, r, a0, a1]}})")
                    continue
                step = 2 * math.degrees(math.acos(1 - chord / r)) if r > chord else 90.0
                n = max(1, math.ceil(abs(a1 - a0) / step))
                for i in range(n + 1):
                    t = math.radians(a0 + (a1 - a0) * i / n)
                    out.append((cx + r * math.cos(t), cy + r * math.sin(t)))
            else:
                xy, _ = self.resolve(q, where)
                out.append(xy)
        # a polygon closes itself: drop repeated points (e.g. a full-circle arc ends where it began)
        clean = []
        for xy in out:
            if not clean or math.hypot(xy[0] - clean[-1][0], xy[1] - clean[-1][1]) > 1e-6:
                clean.append(xy)
        if len(clean) > 2 and math.hypot(clean[0][0] - clean[-1][0], clean[0][1] - clean[-1][1]) <= 1e-6:
            clean.pop()
        return clean

    def _check_zones(self):
        for z in self.zones:
            where = z["_where"]
            for ln in z.get("layers") or [z.get("layer")]:
                if ln not in COPPER:
                    self.problems.append(f"{where}: layer {ln!r} is not a copper layer")
            z["_pts"] = self.poly_pts(z.get("pts"), where)
            if len(z["_pts"]) < 3:
                self.problems.append(f"{where}: outline needs at least 3 points")
            z["_holes"] = [self.poly_pts(h, where) for h in (z.get("holes") or [])]
            for h in z["_holes"]:
                if len(h) < 3:
                    self.problems.append(f"{where}: a hole needs at least 3 points")
            if z.get("connect", "solid") not in ("solid", "thermal", "none"):
                self.problems.append(f"{where}: connect must be solid, thermal or none")
            if z.get("smoothing") not in (None, "chamfer", "fillet"):
                self.problems.append(f"{where}: smoothing must be chamfer or fillet")

    def _check_graphic_holes(self):
        for g in self.graphics:
            if g.get("holes") is None:
                continue
            where = g["_where"]
            if g.get("kind") != "poly" or g.get("fill") is False:
                self.problems.append(f"{where}: holes only go with a filled poly")
                continue
            g["_holes"] = [self.poly_pts(h, where) for h in (g.get("holes") or [])]
            for h in g["_holes"]:
                if len(h) < 3:
                    self.problems.append(f"{where}: a hole needs at least 3 points")

    COMPASS = {"E": 0, "SE": 45, "S": 90, "SW": 135, "W": 180, "NW": 225, "N": 270, "NE": 315}

    def _check_joins(self):
        seen = {}
        for j in self.joins:
            where = j["_where"]
            at = str(j.get("at"))
            if at in self.via_index:
                j["_kind"] = "via"
            elif at in self.pad_index:
                j["_kind"] = "pad"
            else:
                self.problems.append(f"{where}: at {at!r} is neither a via id nor a pad (REF.NUM)")
                j["_kind"] = None
            layers = j.get("layers") or ([j["layer"]] if j.get("layer") else [])
            if not layers:
                self.problems.append(f"{where}: give layer (or layers)")
            for ln in layers:
                if ln not in COPPER:
                    self.problems.append(f"{where}: layer {ln!r} is not a copper layer")
                k = (at, ln)
                if k in seen:
                    self.problems.append(f"{where}: {at} on {ln} has a join already ({seen[k]})")
                seen[k] = where
            j["_layers"] = layers
            kind = j.get("join")
            ok = {"via": ("solid", "spokes", "none"),
                  "pad": ("solid", "thermal", "spokes", "none")}.get(j["_kind"], ("solid", "thermal", "spokes", "none"))
            if kind not in ok:
                self.problems.append(f"{where}: join {kind!r} not possible for a {j['_kind']} (use {', '.join(ok)};"
                                     f" KiCad joins vias to zones solid only, so via spokes are drawn as fill keep-outs)")
            angs = []
            for sp in j.get("spokes") or []:
                if isinstance(sp, str) and sp.upper() in self.COMPASS:
                    angs.append(float(self.COMPASS[sp.upper()]))
                else:
                    try:
                        angs.append(float(sp) % 360)
                    except Exception:
                        self.problems.append(f"{where}: spoke {sp!r} is not an angle or N/NE/E/SE/S/SW/W/NW")
            j["_spokes"] = angs
            if kind == "spokes":
                if j.get("gap") is None:
                    self.problems.append(f"{where}: join spokes needs gap")
            if isinstance(j.get("gap"), list) and (j["_kind"] != "pad" or kind != "spokes" or len(j["gap"]) != 4
                                                   or not all(isinstance(v, (int, float)) and v > 0 for v in j["gap"])):
                self.problems.append(f"{where}: a gap list is one gap per side [N, E, S, W] of a pad joined by spokes")
                if angs and j.get("spoke_w") is None:
                    self.problems.append(f"{where}: join spokes needs spoke_w")
                if isinstance(j.get("spoke_w"), list) and len(j["spoke_w"]) != len(angs):
                    self.problems.append(f"{where}: spoke_w list needs one width per spoke ({len(angs)})")
            if kind == "none" and j["_kind"] == "via" and j.get("gap") is None:
                self.problems.append(f"{where}: join none on a via needs gap (the drawn clearance ring)")
            if kind != "spokes" and isinstance(j.get("spoke_w"), list):
                self.problems.append(f"{where}: a spoke_w list (one width per spoke) only goes with join: spokes")
            if kind != "spokes" and j.get("spokes"):
                self.problems.append(f"{where}: spokes are only used with join: spokes")
            # disc (board Nano_PCB5070_REV_8's plane reliefs): a copper disc of the zone round the via, larger than its pad; the
            # relief gap starts at the disc's edge instead of the pad's (the disc itself is the zone's solid fill)
            if j.get("disc") is not None:
                if j["_kind"] != "via" or kind not in ("spokes", "none"):
                    self.problems.append(f"{where}: disc only goes with a via joined by spokes or none")
                elif not isinstance(j["disc"], (int, float)) or j["disc"] <= 0:
                    self.problems.append(f"{where}: disc must be a positive diameter")
            # round (board Compact_Pro_PN_714_REV_D step 8): the relief gap pieces' corner radius (0 = KiCad's sharp sector corners)
            if j.get("round") is not None:
                if kind not in ("spokes", "none") or j["_kind"] != "via" and kind != "spokes":
                    self.problems.append(f"{where}: round only goes with a relief drawn by the tool (join spokes, or none on a via)")
                elif not isinstance(j["round"], (int, float)) or j["round"] < 0:
                    self.problems.append(f"{where}: round must be a radius >= 0")
            # cross (sensor boards, 2026-12-10, the user's "fix it"; board.yaml relief_spokes_cross for one join): the
            # listed spokes of this join (true = all of them), each clipped to this join's own relief, are kept free of
            # the OTHER joins' relief keep-outs on its layers (a neighbour's gap stops at the spoke, as the photo shows)
            j["_cross"] = []
            if j.get("cross") is not None:
                cr = j["cross"]
                if kind != "spokes" or not angs:
                    self.problems.append(f"{where}: cross only goes with join: spokes (the spokes it keeps whole)")
                elif cr is True:
                    j["_cross"] = list(range(len(angs)))
                elif isinstance(cr, list) and cr:
                    for sp in cr:
                        if isinstance(sp, str) and sp.upper() in self.COMPASS:
                            a = float(self.COMPASS[sp.upper()])
                        elif isinstance(sp, (int, float)) and not isinstance(sp, bool):
                            a = float(sp) % 360
                        else:
                            self.problems.append(f"{where}: cross item {sp!r} is not an angle or N/NE/E/SE/S/SW/W/NW")
                            continue
                        hit = [i for i, b in enumerate(angs) if abs((a - b + 180) % 360 - 180) < 1e-6]
                        if not hit:
                            self.problems.append(f"{where}: cross item {sp!r} is not one of the join's spokes")
                        j["_cross"] += [i for i in hit if i not in j["_cross"]]
                else:
                    self.problems.append(f"{where}: cross is true or a list of the join's spokes (e.g. [S])")

    def _check_labels(self):
        parts = {p["ref"]: p for p in self.parts}
        for e in self.labels:
            where = e["_where"]
            p = parts.get(str(e.get("ref")))
            if p is None:
                self.problems.append(f"{where}: no part {e.get('ref')!r}")
                continue
            if e.get("hide"):
                continue
            for k in ("at", "size", "thick"):
                if e.get(k) is None:
                    self.problems.append(f"{where}: a printed designator needs {k} (or hide: true)")
            if e.get("size") is not None and not (isinstance(e["size"], list) and len(e["size"]) == 2):
                self.problems.append(f"{where}: size must be [height, width]")
            if e.get("layer") is not None and e["layer"] not in LABEL_LAYERS:
                self.problems.append(f"{where}: layer must be one of {', '.join(sorted(LABEL_LAYERS))}")
            if e.get("justify", "center") not in JUSTIFY:
                self.problems.append(f"{where}: justify must be left, center or right")
        for e in self.labels + [g for g in self.graphics if g.get("kind") == "text"]:
            self._check_stroke(e)
        missing = sorted(set(parts) - {str(e.get("ref")) for e in self.labels})
        if self.labels and missing:
            self.info.append(f"{len(missing)} part(s) without a label entry (reference stays on the Fab layer): "
                             + " ".join(missing))

    def _check_exclusions(self):
        for e in self.exclusions:
            where = e["_where"]
            if e.get("check") not in EXCLUDABLE:
                self.problems.append(f"{where}: check must be one of {', '.join(sorted(EXCLUDABLE))} "
                                     f"(the build can name only these markers)")
                continue
            c, it = e["check"], str(e.get("item"))
            zids = {str(z.get("id")) for z in self.zones}
            if c == "via_dangling" and it not in {str(v.get("id")) for v in self.vias}:
                self.problems.append(f"{where}: item {it!r} is not a via id")
            elif c == "track_dangling" and (it.count("/") != 1 or it.split("/")[0] not in
                                            {str(t.get("id")) for t in self.tracks}):
                self.problems.append(f"{where}: item {it!r} is not a track segment 'ID/N'")
            elif c == "isolated_copper" and it not in zids:
                self.problems.append(f"{where}: item {it!r} is not a zone id")
            elif c == "starved_thermal" and (it.count(".") != 1 or it.split(".")[0] not in
                                             {str(q.get("ref")) for q in self.parts} or str(e.get("zone")) not in zids):
                self.problems.append(f"{where}: starved_thermal needs item 'REF.NUM' (a pad) and zone (a zone id)")
            elif c == "unconnected_items" and not (
                    (it.count(".") == 1 and it.split(".")[0] in {str(q.get("ref")) for q in self.parts})
                    or it.split("/")[0] in {str(t.get("id")) for t in self.tracks}
                    or it in {str(v.get("id")) for v in self.vias}):
                self.problems.append(f"{where}: unconnected_items needs item 'REF.NUM' (a pad), a track id or a via id "
                                     f"(one of the two items KiCad pairs)")

    def _check_stroke(self, e):
        """KiCad draws a text's stroke at most 25 % of its smaller size: a thicker decided stroke would not be drawn
        as written (found by the step 7 top review)."""
        if e.get("hide") or e.get("size") is None or e.get("thick") is None:
            return
        try:
            cap = 0.25 * min(self.L(e["size"][0]), self.L(e["size"][1]))
            if self.L(e["thick"]) > cap + 1e-6:
                self.problems.append(f"{e['_where']}: thick {e['thick']} is more than KiCad's 25 % of the text size "
                                     f"(it would be drawn {cap:.3f}): choose a larger size or a thinner stroke")
        except Exception:
            pass

    def _check_mask(self):
        for v in self.vias:
            if v.get("tent") is not None and v["tent"] not in TENT:
                self.problems.append(f"{v['_where']}: tent must be one of {', '.join(sorted(TENT))}")
        bt = self.board.get("via_tent")
        if bt is not None and bt not in TENT:
            self.problems.append(f"board.yaml: via_tent must be one of {', '.join(sorted(TENT))}")
        mt = self.board.get("mask_via_trim")
        if mt is not None and (not isinstance(mt, dict) or not set(mt) - {"note"} <= {"F", "B"} or
                               any(not isinstance(mt[k], (int, float)) or mt[k] <= 0 for k in mt if k != "note")):
            self.problems.append("board.yaml: mask_via_trim must be {F: radius, B: radius, note} (positive numbers)")

    def _check_teardrops(self):
        td = self.board.get("teardrops")
        if isinstance(td, dict):
            for k, v in td.items():
                if k not in TD_CLASSES:
                    self.problems.append(f"board.yaml teardrops: unknown class {k!r} ({', '.join(sorted(TD_CLASSES))})")
                elif k != "note" and v is not False:
                    if not isinstance(v, dict) or set(v) - TD_FIELDS:
                        self.problems.append(f"board.yaml teardrops.{k}: false or a mapping of {', '.join(sorted(TD_FIELDS))}")
        elif td not in (None, True, False):
            self.problems.append("board.yaml teardrops: true / false or a mapping {via, round, rect}")
        for name, fp in self.footprints.items():
            v = fp.get("teardrops")
            if v is not None and v is not False and (not isinstance(v, dict) or set(v) - TD_FIELDS):
                self.problems.append(f"footprints/{name}.yaml teardrops: false or a mapping of {', '.join(sorted(TD_FIELDS))}")
        seen = {}
        for e in self.tdrops:
            at = str(e.get("at"))
            if at not in self.via_index and at not in self.pad_index:
                self.problems.append(f"{e['_where']}: at {at!r} is neither a via id nor a pad (REF.NUM)")
            if at in seen:
                self.problems.append(f"{e['_where']}: {at} has a teardrop entry already ({seen[at]})")
            seen[at] = e["_where"]
            v = e.get("teardrop")
            if v is not False and (not isinstance(v, dict) or set(v) - TD_FIELDS):
                self.problems.append(f"{e['_where']}: teardrop must be false or a mapping of {', '.join(sorted(TD_FIELDS))}")

    def _check_stackup(self):
        """board.yaml `stackup` (top to bottom) and `finish`: every copper layer in order, thicknesses add up."""
        st = self.board.get("stackup")
        fin = self.board.get("finish")
        if fin is not None and fin not in FINISHES:
            self.problems.append(f"board.yaml: finish {fin!r} is not one of {', '.join(FINISHES)}")
        rc = self.board.get("render_colors")
        if rc is not None:
            if not isinstance(rc, dict) or set(rc) - RENDER_FIELDS:
                self.problems.append(f"board.yaml: render_colors must be a mapping of {', '.join(sorted(RENDER_FIELDS))}")
            else:
                for k in ("dielectric", "silk"):
                    if rc.get(k) is not None and not COLOR_RE.fullmatch(str(rc[k])):
                        self.problems.append(f"board.yaml: render_colors {k} {rc[k]!r} is not #RRGGBB, #RRGGBBAA or "
                                             f"a KiCad colour name")
        if st is None:
            return
        if not isinstance(st, list):
            self.problems.append("board.yaml: stackup must be a list (top to bottom)")
            return
        cu, total = [], 0.0
        for i, e in enumerate(st):
            where = f"board.yaml stackup entry {i + 1}"
            if not isinstance(e, dict) or ("layer" in e) == ("dielectric" in e) or "thickness" not in e:
                self.problems.append(f"{where}: give layer or dielectric, and thickness")
                continue
            extra = set(e) - STACK_FIELDS
            if extra:
                self.problems.append(f"{where}: unknown field(s) {', '.join(sorted(extra))}")
            if "render_color" in e and e.get("layer") not in ("F.Mask", "B.Mask"):
                self.problems.append(f"{where}: render_color is for the F.Mask / B.Mask entries only")
            for k in ("color", "render_color"):
                if e.get(k) is not None and not COLOR_RE.fullmatch(str(e[k])):
                    self.problems.append(f"{where}: {k} {e[k]!r} is not #RRGGBB, #RRGGBBAA or a KiCad colour name")
            t = self.L(e["thickness"]) * self.b.mm_per_unit
            if "dielectric" in e:
                if e["dielectric"] not in ("core", "prepreg"):
                    self.problems.append(f"{where}: dielectric must be core or prepreg")
                total += t
            elif e["layer"] in COPPER:
                cu.append(e["layer"])
                total += t
            elif e["layer"] not in ("F.Mask", "B.Mask"):
                self.problems.append(f"{where}: layer {e['layer']!r} (copper or mask layers only)")
        n = int(self.board.get("copper_layers", 6))
        want = ["F.Cu"] + [f"In{k}.Cu" for k in range(1, n - 1)] + ["B.Cu"]
        if cu != want:
            self.problems.append(f"board.yaml stackup: copper layers {cu}, expected {want} top to bottom")
        th = self.L(self.board["thickness"]) * self.b.mm_per_unit if self.board.get("thickness") else None
        if th is not None and abs(total - th) > 0.001:
            self.problems.append(f"board.yaml stackup: copper + dielectric = {total:.4f} mm, thickness {th:.4f} mm")

    def _check_rules(self):
        for r in self.rules:
            where = r["_where"]
            if not any(r.get(k) is not None for k in ("min", "max", "opt")) and r.get("severity") is None:
                self.problems.append(f"{where}: give min, max or opt (or a severity)")
            if r.get("severity") is not None and r["severity"] not in SEVERITY:
                self.problems.append(f"{where}: severity must be one of {', '.join(sorted(SEVERITY))}")
            if r.get("layer") is not None and r["layer"] not in RULE_LAYERS:
                self.problems.append(f"{where}: layer {r['layer']!r} is not one of {', '.join(RULE_LAYERS)}")
