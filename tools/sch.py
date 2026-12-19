"""Schematic writer: draws a board's KiCad 10 schematic EXACTLY as its schematic decision files say.

    sch.py <B> [--work NAME] [--force]     draw <B>: the board folder (tools/paths.py board_out; orchestrator only) or
           [--pcb-dir DIR]                 work/<B>/schematic/<NAME>/ (with a copy of the PCB project, so ERC / parity /
                                           netlist checks run there; from the board folder, or --pcb-dir: a private PCB
                                           build, work/<B>/drafts/<NAME>)
    sch.py <B> --pins REF[,REF] [--work]   print the placed pins of REF (sheet, unit, pin, x / y in mil, direction, net)
    sch.py --names <B> [--work NAME]       KiCad's net names of the drawn schematic vs nets.yaml -> rename map
    sch.py --pair <S>+<M> [--work NAME] a combined pair project in work/pairs/<S>_<M>/ (--work: work/pairs/NAME/;
                                           both boards as sub-sheets under an A3 overview; schematic_common/pairs/)
    sch.py --lib [--out DIR] [--gallery]   only build + check the family symbol library (schematic_common/symbols);
                                           --gallery: all units on one sheet + PDF, for symbol reviews

Agents decide every element (docs/DRAFTING.md "Schematic decision files"); this tool never moves anything. It refuses
(lists the errors, writes nothing unless --force in a --work build): diagonal or off-grid wires, a wire end on
nothing, a wire passing over a pin, overlapping collinear wires, a wire end naming a pin that is not placed on that
sheet, a label / no-connect flag not on a wire or pin, a symbol whose pins do not match its land's pads, hierarchical
labels without a sheet pin (and back), unknown refs / units / fields. It only adds what follows mechanically: wires
split at T-joins, junction dots where 3+ ends meet, field places when not given (beside the body, as KiCad's autoplace
would), #PWR / #FLG references, deterministic UUIDs (tools/sch_ids.py), the parts' fields from the PCB decisions,
the intersheet references beside global labels ("[2,5]": KiCad's place; the project file's schematic.drawing
setting that shows them is merged into <B>.kicad_pro, every other key kept), the MPN (order code) shown under the
Value (one unit of a multi-unit part) and a replacement part's MPN under it, printed with its field name
("Replacement MPN: ..."; same unit), pad maps (`padmaps:`: a part's lands drawn from its footprint as sheet
graphics in one KiCad group, as seen from the part's side), tables (`tables:`: a shared table file
schematic_common/tables/<name>.yaml drawn in its own dashed block frame as a grid of sheet lines with its cells and
legend as ordinary sheet texts, one KiCad group; column widths from the measured text widths; `own:` = the row drawn
bold and boxed).

Coordinates on sheets / templates: mil (KiCad's 50 mil = 1.27 mm grid), x right, y down, page origin top-left; a value
may carry its unit as a string ("12.7mm"). Symbol files (schematic_common/symbols/*.yaml): mm (the common contract).
"""
from __future__ import annotations

import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paths  # noqa: E402
import sch_ids  # noqa: E402
from owner import OWNER  # noqa: E402  (the title blocks' company: the published attribution)
from sexpr import S, Sym, dump, find, find_all, parse  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
KICAD = paths.KICAD_DIR
STOCK = paths.KICAD_SHARE / "symbols"
CLI = str(paths.KICAD_CLI)
SCH_VERSION = 20260306        # what eeschema 10.0 writes
LIB_VERSION = 20251024        # KiCad 10's symbol libraries
FAMILY = "family"
SYMBOL_DIR = ROOT / "schematic_common" / "symbols"
TEMPLATE_DIR = ROOT / "schematic_common" / "templates"
TEMPLATE_DIRS = [TEMPLATE_DIR]        # + --template-dir (tests)
TABLE_DIR = ROOT / "schematic_common" / "tables"      # `tables:` (D1, 2026-12-19): one file per shared table
GRID = 1.27                   # mm: 50 mil, KiCad's connection grid
PIN_PITCH = 2.54
PIN_LEN = 2.54
TEXT = 1.27                   # default text size (mm)
CW = 1.19                     # advance of one 1.27 mm character of KiCad 10 stroke font (mm; measured: A-Z0-9)
PIN_TYPES = {"input", "output", "bidirectional", "tri_state", "passive", "free", "unspecified", "power_in",
             "power_out", "open_collector", "open_emitter", "no_connect"}
PIN_SHAPES = {"line", "inverted", "clock", "inverted_clock", "input_low", "clock_low", "output_low",
              "edge_clock_high", "non_logic"}
LABEL_SHAPES = {"input", "output", "bidirectional", "tri_state", "passive"}
PAPER = {"A5": (210, 148), "A4": (297, 210), "A3": (420, 297), "A2": (594, 420), "A1": (841, 594), "A0": (1189, 841),
         "A": (279.4, 215.9), "B": (431.8, 279.4), "C": (558.8, 431.8)}
FRAME_MARGIN = 10.0           # mm: KiCad's default page frame
TITLE_BLOCK = (110.0, 34.0)   # mm: KiCad's default title block (bottom-right, inside the frame): keep it clear
# its text lines (title, comments 1-4, company) start 1 mm inside its left edge and must end before its right edge,
# 107 mm on (kicad-cli's SVG: x 300.989 -> 407.989 on A3): TB_FIT keeps 1.5 mm free (the bold italic title's slant
# and stroke); comments 5-9 are not drawn
TB_CELL, TB_FIT, TB_COMMENTS = 107.0, 1.5, 4
DIRS = {"right": (1, 0), "up": (0, -1), "left": (-1, 0), "down": (0, 1)}
DIR_ANGLE = {(1, 0): 0, (0, -1): 90, (-1, 0): 180, (0, 1): 270}   # screen angle, counter-clockwise
SUPPLY_GENERIC, GROUND_GENERIC = "power:VCC", "power:GND"
PART_FIELDS = (("mpn", "MPN"), ("manufacturer", "Manufacturer"), ("replacement_mpn", "Replacement MPN"),
               ("replacement_manufacturer", "Replacement Manufacturer"))   # = decisions.PART_FIELDS' user fields
# shown fields printed with their name ("Replacement MPN: BLA2ABD121SN4D", KiCad's "Show name"): a second source must
# never read as a second main part (RP, 2026-12-07)
SHOW_NAME = {"Replacement MPN"}
ORDER_CODES = ("MPN", "Replacement MPN")      # shown on ONE unit of a multi-unit part (the same unit)
# P3 (sensor board plug) <-> J3 (main board receptacle): the user's table (docs/SENSORS.md "The board-to-board connector")
MATE = {"sensor": "P3", "main": "J3"}


def mate_pin(n: str):
    """P3 pin -> J3 pin: even n <-> 26 - n, odd n <-> 24 - n; MP (P3's tabs) mates with nothing."""
    if not str(n).isdigit():
        return None
    n = int(n)
    return str(26 - n if n % 2 == 0 else 24 - n)


# ======================================================================================================== helpers
class Problems:
    def __init__(self):
        self.errors, self.warnings, self.info = [], [], []

    def err(self, where, msg):
        self.errors.append(f"{where}: {msg}")

    def warn(self, where, msg):
        self.warnings.append(f"{where}: {msg}")


def r4(v):
    return round(float(v) + 0.0, 4)


def K(p):
    """Coordinate key (0.01 mm) for comparing points."""
    return (round(p[0] * 100), round(p[1] * 100))


def on_grid(v):
    q = v / GRID
    return abs(q - round(q)) < 1e-4


def length(v, where, P):
    """A sheet coordinate: a number = mil, or a string with a unit ("12.7mm", "500mil") -> mm."""
    if isinstance(v, bool) or v is None:
        P.err(where, f"bad coordinate {v!r}")
        return 0.0
    if isinstance(v, (int, float)):
        return r4(v * 0.0254)
    m = re.fullmatch(r"\s*(-?[0-9.]+)\s*(mm|mil)\s*", str(v))
    if not m:
        P.err(where, f"bad coordinate {v!r} (a number in mil, or '12.7mm')")
        return 0.0
    return r4(float(m.group(1)) * (1.0 if m.group(2) == "mm" else 0.0254))


def mil(mm):
    v = mm / 0.0254
    return int(round(v)) if abs(v - round(v)) < 1e-3 else round(v, 2)


def text_w(s, size=TEXT):
    s = re.sub(r"[~_^]\{([^}]*)\}", r"\1", str(s))   # overbar / sub / superscript markup
    if s == "~":                                       # KiCad's empty pin name
        return 0.0
    return len(s) * CW * size / TEXT


# KiCad 10 stroke font advance per character / text size (measured from kicad-cli's SVG export by agent tc, the
# table of tools/schcheck.py); a string's width = size x sum + 0.0254 per character + 0.2032
ADV = {' ': 0.7419, '!': 0.4562, '"': 0.7419, '#': 0.98, '$': 0.9324, '%': 1.1228, '&': 1.2181, "'": 0.4562,
       '(': 0.6467, ')': 0.6467, '*': 0.7419, '+': 1.2181, ',': 0.4562, '-': 1.2181, '.': 0.4562, '/': 1.0276,
       '0': 0.9324, '1': 0.9324, '2': 0.9324, '3': 0.9324, '4': 0.9324, '5': 0.9324, '6': 0.9324, '7': 0.9324,
       '8': 0.9324, '9': 0.9324, ':': 0.4562, ';': 0.4562, '<': 1.2181, '=': 1.2181, '>': 1.2181, '?': 0.8372,
       '@': 1.2657, 'A': 0.8372, 'B': 0.98, 'C': 0.98, 'D': 0.98, 'E': 0.8847, 'F': 0.8372, 'G': 0.98, 'H': 1.0276,
       'I': 0.4562, 'J': 0.7419, 'K': 0.98, 'L': 0.7895, 'M': 1.1228, 'N': 1.0276, 'O': 1.0276, 'P': 0.98,
       'Q': 1.0276, 'R': 0.98, 'S': 0.9324, 'T': 0.7419, 'U': 1.0276, 'V': 0.8372, 'W': 1.1228, 'X': 0.9324,
       'Y': 0.8372, 'Z': 0.9324, '[': 0.6467, '\\': 0.6467, ']': 0.6467, '^': 0.5514, '_': 0.7419, '`': 0.3609,
       'a': 0.8847, 'b': 0.8847, 'c': 0.8372, 'd': 0.8847, 'e': 0.8372, 'f': 0.5514, 'g': 0.8847, 'h': 0.8847,
       'i': 0.4562, 'j': 0.4562, 'k': 0.7895, 'l': 0.5038, 'm': 1.3133, 'n': 0.8847, 'o': 0.8847, 'p': 0.8847,
       'q': 0.8847, 'r': 0.5991, 's': 0.7895, 't': 0.5514, 'u': 0.8847, 'v': 0.7419, 'w': 1.0276, 'x': 0.7895,
       'y': 0.7419, 'z': 0.7895, '{': 0.6467, '|': 0.9324, '}': 0.6467, '~': 0.6943, '°': 0.7419,
       '±': 1.2181, '²': 0.7419, '³': 0.7419, 'µ': 1.0276, 'Ω': 1.1228}
LABEL_SIZE_RATIO = 0.375      # KiCad 10 defaults (project schematic.drawing label_size_ratio / text_offset_ratio)
TEXT_OFFSET_RATIO = 0.15
LABEL_ARROWS = {"input": 1, "output": 1, "bidirectional": 2, "tri_state": 2, "passive": 0}


def kicad_text_w(s, size=TEXT):
    """A string's width as KiCad 10 draws it (the measured advance table)."""
    prev, s = None, str(s)
    while prev != s:
        prev, s = s, re.sub(r"[~_^]\{([^{}]*)\}", r"\1", s)
    if not s:
        return 0.0
    return max(size * sum(ADV.get(c, 0.93) for c in ln) + 0.0254 * len(ln) + 0.2032 for ln in s.split("\n"))


def global_label_len(text, size, shape):
    """A global label's flag outline along its direction, from the connection point (mm; as tools/schcheck.py's
    measured label box: text + 2 x margin + pen + one half-height point per arrow end)."""
    m = LABEL_SIZE_RATIO * size
    return kicad_text_w(text, size) + 2 * m + 0.178 + LABEL_ARROWS.get(shape, 0) * (size / 2 + m)


def intersheet_ref_at(at, ang, text, size, shape):
    """Where KiCad 10's autoplace puts a global label's Intersheetrefs field: on the label's axis, past the flag's
    far end by 2 x the text offset + the pen; horizontal text for 0 / 180, vertical for 90 / 270; justified away
    from the label. -> (x, y, field angle, justify). Checked against KiCad's own placement (kicad-cli autoplaces
    the root sheet's labels at load): schematic/reviews/tool_tx.md."""
    off = global_label_len(text, size, shape) + 2 * round(TEXT_OFFSET_RATIO * size, 4) + 0.1524
    d = {0: (1, 0), 90: (0, -1), 180: (-1, 0), 270: (0, 1)}[ang]
    return (r4(at[0] + d[0] * off), r4(at[1] + d[1] * off), 0 if ang in (0, 180) else 90,
            "left" if ang in (0, 90) else "right")


def load_yaml(p: Path, P: Problems, where=None):
    try:
        with open(p, encoding="utf-8") as f:
            return yaml.safe_load(f)
    except Exception as ex:  # noqa: BLE001  (report, never fix)
        P.err(where or rel(p), f"not readable as YAML ({str(ex).splitlines()[0]})")
        return None


def rel(p: Path) -> str:
    try:
        return Path(p).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return str(p)


def check_keys(e: dict, req: set, opt: set, where: str, P: Problems):
    miss = req - set(e)
    extra = set(e) - req - opt
    if miss:
        P.err(where, f"missing {', '.join(sorted(miss))}")
    if extra:
        P.err(where, f"unknown field(s) {', '.join(sorted(extra))}")


# =================================================================================================== library symbols
class Pin:
    __slots__ = ("num", "nums", "name", "etype", "shape", "x", "y", "angle", "length", "unit", "hidden")

    def __init__(self, num, nums, name, etype, shape, x, y, angle, length_, unit, hidden):
        self.num, self.nums, self.name, self.etype, self.shape = num, nums, name, etype, shape
        self.x, self.y, self.angle, self.length, self.unit, self.hidden = x, y, angle, length_, unit, hidden


def expand_pin_number(s: str):
    """KiCad 10's stacked pin number "[2,5,8-11]" -> ["2", "5", "8", "9", "10", "11"]; a plain number -> [it]."""
    s = str(s)
    if not (s.startswith("[") and s.endswith("]")):
        return [s]
    out = []
    for part in s[1:-1].split(","):
        part = part.strip()
        m = re.fullmatch(r"([A-Za-z]*)(\d+)-\1(\d+)", part)
        if m:
            out += [f"{m.group(1)}{i}" for i in range(int(m.group(2)), int(m.group(3)) + 1)]
        elif part:
            out.append(part)
    return out


class LibSym:
    """One library symbol as embedded in a schematic's lib_symbols (name "Lib:Name")."""

    def __init__(self, lib_id: str, sx: list):
        self.lib_id, self.sx = lib_id, sx
        self.power = find(sx, "power") is not None
        base = lib_id.split(":", 1)[1]
        self.pins: list[Pin] = []
        self.units: set[int] = set()
        self.unit_names: dict[int, str] = {}
        self.gfx: dict[int, list] = {}     # unit -> [(x0, y0, x1, y1)] graphics boxes (lib coords, y up)
        self.fields = {p[1]: p for p in find_all(sx, "property")}
        for u in find_all(sx, "symbol"):
            m = re.fullmatch(re.escape(base) + r"_(\d+)_(\d+)", str(u[1]))
            if not m:
                continue
            unit, style = int(m.group(1)), int(m.group(2))
            if style not in (0, 1):
                continue
            if unit:
                self.units.add(unit)
            un = find(u, "unit_name")
            if un is not None and unit:
                self.unit_names[unit] = str(un[1])
            for g in u[2:]:
                if not isinstance(g, list) or not g:
                    continue
                if g[0] == "pin":
                    at, ln = find(g, "at"), find(g, "length")
                    hide = find(g, "hide")
                    hidden = (hide is not None and (len(hide) < 2 or str(hide[1]) == "yes")) or Sym("hide") in g
                    num = str(find(g, "number")[1])
                    self.pins.append(Pin(num, expand_pin_number(num), str(find(g, "name")[1]), str(g[1]), str(g[2]),
                                         float(at[1]), float(at[2]), float(at[3]) if len(at) > 3 else 0.0,
                                         float(ln[1]) if ln else 0.0, unit, hidden))
                else:
                    b = gfx_box(g)
                    if b:
                        self.gfx.setdefault(unit, []).append(b)
        if not self.units:
            self.units = {1}
        self.pad_pins = {}                 # pad number -> Pin
        for p in self.pins:
            for n in p.nums:
                self.pad_pins.setdefault(n, p)

    def unit_pins(self, unit):
        return [p for p in self.pins if p.unit in (0, unit)]

    def box(self, unit, pins=True):
        """Lib-coordinate bounding box (y up) of a unit's graphics (+ pins)."""
        bs = list(self.gfx.get(0, [])) + list(self.gfx.get(unit, []))
        if pins:
            for p in self.unit_pins(unit):
                a = math.radians(p.angle)
                bs.append((min(p.x, p.x + p.length * math.cos(a)), min(p.y, p.y + p.length * math.sin(a)),
                           max(p.x, p.x + p.length * math.cos(a)), max(p.y, p.y + p.length * math.sin(a))))
        if not bs:
            return (-1.27, -1.27, 1.27, 1.27)
        return (min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs))


def gfx_box(g):
    try:
        if g[0] == "rectangle":
            s, e = find(g, "start"), find(g, "end")
            return (min(float(s[1]), float(e[1])), min(float(s[2]), float(e[2])),
                    max(float(s[1]), float(e[1])), max(float(s[2]), float(e[2])))
        if g[0] in ("polyline", "bezier"):
            pts = [(float(p[1]), float(p[2])) for p in find(g, "pts")[1:]]
            return (min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts))
        if g[0] == "circle":
            c, r = find(g, "center"), float(find(g, "radius")[1])
            return (float(c[1]) - r, float(c[2]) - r, float(c[1]) + r, float(c[2]) + r)
        if g[0] == "arc":
            pts = [(float(find(g, k)[1]), float(find(g, k)[2])) for k in ("start", "mid", "end")]
            return (min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts))
    except (TypeError, IndexError, ValueError):
        return None
    return None


_stock_cache: dict = {}


def stock_file(libname):
    if libname not in _stock_cache:
        p = STOCK / f"{libname}.kicad_sym"
        _stock_cache[libname] = parse(p.read_text(encoding="utf-8")) if p.is_file() else None
    return _stock_cache[libname]


def stock_symbol(lib_id: str):
    """Embedded copy of a stock symbol "Lib:Name" (a derived symbol `extends` is flattened, as KiCad does)."""
    libname, name = lib_id.split(":", 1)
    lib = stock_file(libname)
    if lib is None:
        return None
    s = next((c for c in find_all(lib, "symbol") if c[1] == name), None)
    if s is None:
        return None
    ext = find(s, "extends")
    if ext is None:
        out = list(s)
        out[1] = lib_id
        return out
    parent = stock_symbol(f"{libname}:{ext[1]}")
    if parent is None:
        return None
    pname = str(ext[1])
    out = [Sym("symbol"), lib_id]
    child_props = {p[1]: p for p in find_all(s, "property")}
    for c in parent[2:]:
        if isinstance(c, list) and c and c[0] == "property" and c[1] in child_props:
            out.append(child_props.pop(c[1]))
        elif isinstance(c, list) and c and c[0] == "symbol":
            cc = list(c)
            cc[1] = name + str(cc[1])[len(pname):]
            out.append(cc)
        else:
            out.append(c)
    idx = next(i for i, c in enumerate(out) if isinstance(c, list) and c and c[0] == "symbol")
    for p in child_props.values():
        out.insert(idx, p)
        idx += 1
    for c in s[2:]:
        if isinstance(c, list) and c and c[0] in ("exclude_from_sim", "in_bom", "on_board", "in_pos_files",
                                                    "pin_names", "pin_numbers", "power"):
            for i, o in enumerate(out):
                if isinstance(o, list) and o and o[0] == c[0]:
                    out[i] = c
    return out


# ------------------------------------------------------------------------------------------- family symbols from YAML
def eff(size=TEXT, justify=None, hide=False, bold=False):
    f = S("font", S("size", size, size))
    if bold:
        f.append(S("bold", Sym("yes")))
    e = S("effects", f)
    if justify:
        e.append(S("justify", *[Sym(j) for j in justify.split()]))
    if hide:
        e.append(S("hide", Sym("yes")))
    return e


def prop(name, value, at=(0, 0), angle=0, hide=False, justify=None, size=TEXT):
    return S("property", name, str(value), S("at", r4(at[0]), r4(at[1]), angle), S("show_name", Sym("no")),
             S("do_not_autoplace", Sym("no")), *([S("hide", Sym("yes"))] if hide else []),
             eff(size, justify))


def ceil_to(v, step):
    return math.ceil(round(v / step, 6)) * step


GFX_KINDS = ("rect", "polyline", "circle", "arc")
GFX_FILLS = ("none", "outline", "background")


def graphic_item(g, where: str, P: Problems):
    """One `graphics:` item of a family symbol unit (mm, y up, origin = the symbol's anchor) -> KiCad s-expression:
    {rect: [[x0, y0], [x1, y1]]} | {polyline: [[x, y], ...]} | {circle: [x, y], r: R} | {arc: [start, mid, end]},
    each with optional width (mm, 0 = KiCad's default line) and fill (none | outline | background)."""
    if not isinstance(g, dict):
        P.err(where, "not a mapping")
        return None
    kinds = [k for k in GFX_KINDS if k in g]
    if len(kinds) != 1:
        P.err(where, f"one of {', '.join(GFX_KINDS)} per item")
        return None
    k = kinds[0]
    check_keys(g, {k} | ({"r"} if k == "circle" else set()), {"width", "fill", "note"}, where, P)
    width, fill = g.get("width", 0), str(g.get("fill", "none"))
    if not isinstance(width, (int, float)) or width < 0:
        P.err(where, f"width {width!r}: mm, 0 or more")
        width = 0
    if fill not in GFX_FILLS:
        P.err(where, f"fill {fill!r}: {', '.join(GFX_FILLS)}")
        fill = "none"

    def pt(v):
        if isinstance(v, list) and len(v) == 2 and all(isinstance(c, (int, float)) for c in v):
            return r4(v[0]), r4(v[1])
        P.err(where, f"point {v!r}: [x, y] in mm")
        return None
    v = g[k]
    pts = [pt(q) for q in v] if k != "circle" and isinstance(v, list) else ([pt(v)] if k == "circle" else [])
    need = {"rect": (2, 2), "polyline": (2, 10 ** 6), "arc": (3, 3), "circle": (1, 1)}[k]
    if not need[0] <= len(pts) <= need[1]:
        P.err(where, f"{k}: {need[0]}{'' if need[0] == need[1] else ' or more'} point(s)")
        return None
    if any(q is None for q in pts):
        return None
    if len(set(pts)) < len(pts) and k in ("rect", "arc"):
        P.err(where, f"{k}: the points must differ")
        return None
    tail = [S("stroke", S("width", width), S("type", Sym("default"))), S("fill", S("type", Sym(fill)))]
    if k == "rect":
        return S("rectangle", S("start", *pts[0]), S("end", *pts[1]), *tail)
    if k == "polyline":
        return S("polyline", S("pts", *[S("xy", *q) for q in pts]), *tail)
    if k == "arc":
        return S("arc", S("start", *pts[0]), S("mid", *pts[1]), S("end", *pts[2]), *tail)
    r = g.get("r")
    if not isinstance(r, (int, float)) or r <= 0:
        P.err(where, f"r {r!r}: mm, more than 0")
        return None
    return S("circle", S("center", *pts[0]), S("radius", r4(r)), *tail)


def family_symbol(spec: dict, where: str, P: Problems):
    """A family symbol (YAML, the common contract) -> its lib_symbols s-expression named "family:<name>"."""
    check_keys(spec, {"name", "units"}, {"ref", "value", "description", "keywords", "datasheet", "source", "fits",
                                         "note", "pin_names", "pin_numbers", "pin_length"}, where, P)
    pin_len = spec.get("pin_length", PIN_LEN)
    if not isinstance(pin_len, (int, float)) or pin_len <= 0 or abs(pin_len / PIN_PITCH - round(pin_len / PIN_PITCH)) > 1e-6:
        P.err(where, f"pin_length {pin_len!r}: mm, a multiple of 2.54 (2.54 default, 5.08 for 3-character numbers)")
        pin_len = PIN_LEN
    pin_len = float(pin_len)
    name = str(spec.get("name", ""))
    if not re.fullmatch(r"[A-Za-z0-9_.\-]+", name):
        P.err(where, f"bad symbol name {name!r} (letters, digits, _ - .)")
        return None
    units = spec.get("units") or []
    if not isinstance(units, list) or not units:
        P.err(where, "units: a list with at least one unit")
        return None
    seen = {}
    body = []
    first_box = None
    for ui, u in enumerate(units, 1):
        uw = f"{where} unit {ui}"
        if not isinstance(u, dict):
            P.err(uw, "not a mapping")
            continue
        check_keys(u, {"pins"}, {"name", "width", "note", "body", "graphics"}, uw, P)
        body_kind = str(u.get("body", "box"))
        if body_kind not in ("box", "none"):
            P.err(uw, f"body {body_kind!r}: box (default) or none")
            body_kind = "box"
        pins = u.get("pins") or {}
        if not isinstance(pins, dict) or set(pins) - {"left", "right", "top", "bottom"}:
            P.err(uw, "pins: a mapping with left / right / top / bottom lists")
            continue
        sides = {}
        for side in ("left", "right", "top", "bottom"):
            slots = []
            for i, e in enumerate(pins.get(side) or []):
                pw = f"{uw} {side} {i + 1}"
                if not isinstance(e, dict):
                    P.err(pw, "not a mapping")
                    continue
                if "gap" in e:
                    check_keys(e, {"gap"}, set(), pw, P)
                    slots += [None] * int(e["gap"])
                    continue
                check_keys(e, {"num", "name", "type"}, {"shape", "note", "at", "length"}, pw, P)
                pat = plen = None   # explicit connection end [x, y] (mm, y up) / length (mm): else the row layout
                if e.get("at") is not None:
                    a = e["at"]
                    if not (isinstance(a, list) and len(a) == 2 and all(isinstance(v, (int, float)) for v in a)):
                        P.err(pw, f"at {a!r}: [x, y] in mm, the pin's connection end (y up, origin = the anchor)")
                    elif not all(abs(v / GRID - round(v / GRID)) < 1e-6 for v in a):
                        P.err(pw, f"at {a}: not on the 1.27 mm (50 mil) grid")
                    else:
                        pat = (float(a[0]), float(a[1]))
                if e.get("length") is not None:
                    ln_ = e["length"]
                    if not isinstance(ln_, (int, float)) or ln_ <= 0 or abs(ln_ / GRID - round(ln_ / GRID)) > 1e-6:
                        P.err(pw, f"length {ln_!r}: mm, a multiple of 1.27")
                    else:
                        plen = float(ln_)
                nums = [str(x) for x in e["num"]] if isinstance(e.get("num"), list) else [str(e.get("num"))]
                if not nums or any(not n or n == "None" for n in nums):
                    P.err(pw, "num missing")
                    continue
                for n in nums:
                    if n in seen:
                        P.err(pw, f"pin number {n} used twice (also {seen[n]})")
                    seen[n] = pw
                et = str(e.get("type"))
                if et not in PIN_TYPES:
                    P.err(pw, f"type {et!r} is not a KiCad pin type ({', '.join(sorted(PIN_TYPES))})")
                sh = str(e.get("shape", "line"))
                if sh not in PIN_SHAPES:
                    P.err(pw, f"shape {sh!r} unknown ({', '.join(sorted(PIN_SHAPES))})")
                nm = "" if e.get("name") in (None, "~") else str(e.get("name"))   # "~" / "" = no name
                slots.append((nums, nm, et, sh, pat, plen))
            sides[side] = slots
        uname = str(u.get("name", "")) if u.get("name") is not None else ""
        lname = max([text_w(s[1]) for s in sides["left"] if s] + [0])
        rname = max([text_w(s[1]) for s in sides["right"] if s] + [0])
        off = 1.016
        rows = max(len(sides["left"]), len(sides["right"]))
        ntb = max(len(sides["top"]), len(sides["bottom"]))
        w_lr = (lname + off if sides["left"] else 0) + (rname + off if sides["right"] else 0) + PIN_PITCH
        w_need = max(w_lr, (ntb + 1) * PIN_PITCH, (text_w(uname) + 2.54) if uname else 0, 5.08)
        if u.get("width") is not None:
            w = float(u["width"])
            if abs(w / PIN_PITCH - round(w / PIN_PITCH)) > 1e-6:
                P.err(uw, f"width {w} is not a multiple of 2.54")
            rowsw = [(text_w(sides["left"][i][1]) + off if i < len(sides["left"]) and sides["left"][i] else 0) +
                     (text_w(sides["right"][i][1]) + off if i < len(sides["right"]) and sides["right"][i] else 0)
                     for i in range(rows)]
            w_min = max(max(rowsw + [0]) + 1.27, (ntb + 1) * PIN_PITCH)   # a row's names closer than 1.27 touch
            if w + 1e-6 < w_min:
                P.warn(uw, f"width {w} mm: the pin names need ~{w_min:.2f} mm (they may touch)")
        else:
            w = ceil_to(w_need, PIN_PITCH)
        x0 = -math.floor(round(w / 2 / PIN_PITCH, 6)) * PIN_PITCH
        x1 = x0 + w
        layout = unit_layout(sides, x0, w, uname, off)
        h, s0, label_depth, tb_x = layout["h"], layout["s0"], layout["label"], layout["tb_x"]
        top = math.floor(round(h / 2 / PIN_PITCH, 6)) * PIN_PITCH
        bot = top - h
        items = []
        if body_kind == "box":
            items.append(S("rectangle", S("start", r4(x0), r4(top)), S("end", r4(x1), r4(bot)),
                           S("stroke", S("width", 0.254), S("type", Sym("default"))),
                           S("fill", S("type", Sym("background")))))
        if uname:
            items.append(S("text", uname, S("at", r4(x0 + 0.762), r4(top - label_depth), 0), eff(TEXT, "left")))
        graphics = u.get("graphics") or []
        if not isinstance(graphics, list):
            P.err(uw, "graphics: a list of rect / polyline / circle / arc items")
            graphics = []
        for gi, g in enumerate(graphics, 1):
            gx = graphic_item(g, f"{uw} graphics {gi}", P)
            if gx is not None:
                items.append(gx)

        def pin(slot, x, y, ang, ln_):
            nums, nm, et, sh = slot[:4]
            num = nums[0] if len(nums) == 1 else "[" + ",".join(nums) + "]"
            return S("pin", Sym(et), Sym(sh), S("at", r4(x), r4(y), ang), S("length", ln_),
                     S("name", nm, eff()), S("number", num, eff()))
        for side, edge, ang, sgn in (("left", x0, 0, -1), ("right", x1, 180, 1)):
            for i, slot in enumerate(sides[side]):
                if slot:
                    ln_ = slot[5] if slot[5] is not None else pin_len
                    x, y = slot[4] if slot[4] is not None else (edge + sgn * ln_, top - (s0 + i) * PIN_PITCH)
                    items.append(pin(slot, x, y, ang, ln_))
        for side, edge, ang, sgn in (("top", top, 270, 1), ("bottom", bot, 90, -1)):
            for x, slot in tb_x[side]:
                ln_ = slot[5] if slot[5] is not None else pin_len
                px, py = slot[4] if slot[4] is not None else (x, edge + sgn * ln_)
                items.append(pin(slot, px, py, ang, ln_))
        body.append(S("symbol", f"{name}_{ui}_1", *items))
        if first_box is None:
            if body_kind == "box":
                first_box = (x0, top + (pin_len if sides["top"] else 0), bot - (pin_len if sides["bottom"] else 0))
            else:               # no box: the fields' library places from the drawn extent
                ext = LibSym(f"{FAMILY}:{name}", S("symbol", f"{FAMILY}:{name}",
                                                   S("symbol", f"{name}_1_1", *items))).box(1)
                first_box = (ext[0], ext[3], ext[1])
    if first_box is None:
        return None
    x0, ytop, ybot = first_box
    all_unnamed = not any(str(q.get("name", "") or "") not in ("", "~") for u in units if isinstance(u, dict)
                          for side in (u.get("pins") or {}).values() for q in side or [] if isinstance(q, dict)
                          and "num" in q)
    hide_names = spec.get("pin_names") == "hide" or all_unnamed
    head = [S("pin_names", S("offset", 1.016), *([S("hide", Sym("yes"))] if hide_names else []))]
    if spec.get("pin_numbers") == "hide":
        head.insert(0, S("pin_numbers", S("hide", Sym("yes"))))
    return S("symbol", f"{FAMILY}:{name}", *head,
             S("exclude_from_sim", Sym("no")), S("in_bom", Sym("yes")), S("on_board", Sym("yes")),
             S("in_pos_files", Sym("yes")), S("duplicate_pin_numbers_are_jumpers", Sym("no")),
             prop("Reference", spec.get("ref", "U"), (x0, ytop + 1.27), justify="left"),
             prop("Value", spec.get("value", name), (x0, ybot - 1.27), justify="left"),
             prop("Footprint", "", hide=True),
             prop("Datasheet", spec.get("datasheet", "") or "", hide=True),
             prop("Description", spec.get("description", "") or "", hide=True),
             *([S("property", "ki_locked", "", S("at", 0, 0, 0), eff())] if len(body) > 1 else []),
             *([prop("ki_keywords", spec["keywords"], hide=True)] if spec.get("keywords") else []),
             *body, S("embedded_fonts", Sym("no")))


def unit_layout(sides, x0, w, uname, off):
    """Body height and row places of one unit: top / bottom pin names (vertical text from the edge) only push the
    side rows (and the unit label) down / the bottom edge out where their x range meets a side name's x range.
    Depths are measured down from the body's top edge (mm). Returns {h, s0 (first side row slot), label (depth of
    the unit label's centre), tb_x {top|bottom: [(x, slot)]}}."""
    HT = 0.8                                   # half a 1.27 mm text line + clearance
    x1 = x0 + w
    tb_x = {}
    for side in ("top", "bottom"):
        n = len(sides[side])
        start = x0 + round((w - (n - 1) * PIN_PITCH) / 2 / PIN_PITCH) * PIN_PITCH if n else 0
        tb_x[side] = [(start + i * PIN_PITCH, slot) for i, slot in enumerate(sides[side]) if slot]
    # vertical names: (x from, x to, length from their edge)
    vert = {side: [(x - HT, x + HT, off + text_w(sl[1]) + 0.3) for x, sl in tb_x[side] if sl[1]]
            for side in ("top", "bottom")}
    rows = max(len(sides["left"]), len(sides["right"]))
    row_x = []                                 # per row: the x ranges of its names
    for i in range(rows):
        xs = []
        lt = sides["left"][i] if i < len(sides["left"]) else None
        rt = sides["right"][i] if i < len(sides["right"]) else None
        if lt and lt[1]:
            xs.append((x0, x0 + off + text_w(lt[1]) + 0.3))
        if rt and rt[1]:
            xs.append((x1 - off - text_w(rt[1]) - 0.3, x1))
        row_x.append(xs)
    lab_x = (x0, x0 + 0.762 + text_w(uname) + 0.3) if uname else None

    def meets(xa, xb):
        return xa[0] < xb[1] and xb[0] < xa[1]

    def clear_top(xr, depth):                  # a horizontal text centred at `depth` vs the top names
        return all(not meets(xr, (a, b)) or depth - HT >= ln for a, b, ln in vert["top"])
    label = None
    if uname:
        label = 1.27
        while not clear_top(lab_x, label):
            label += PIN_PITCH
    s0 = 1
    while rows and not all(clear_top(xr, (s0 + i) * PIN_PITCH) and
                           (label is None or not meets(xr, lab_x) or (s0 + i) * PIN_PITCH - label >= 2 * HT)
                           for i in range(rows) for xr in row_x[i]):
        s0 += 1
    last = (s0 + rows - 1) * PIN_PITCH if rows else (label + HT if label is not None else 0.0)
    h = max(last + PIN_PITCH, 2 * PIN_PITCH)
    h = ceil_to(h, PIN_PITCH)

    def clear_bottom(h):
        for a, b, ln in vert["bottom"]:
            for i in range(rows):
                for xr in row_x[i]:
                    if meets(xr, (a, b)) and h - (s0 + i) * PIN_PITCH - HT < ln:
                        return False
            if label is not None and meets(lab_x, (a, b)) and h - label - HT < ln:
                return False
            for ta, tb, tl in vert["top"]:          # a top and a bottom name on one line must not meet
                if meets((a, b), (ta, tb)) and tl + ln > h:
                    return False
        return True
    while not clear_bottom(h):
        h += PIN_PITCH
    longest = max([ln for side in vert.values() for a, b, ln in side] + [0])
    h = max(h, ceil_to(longest + 0.5, PIN_PITCH))   # every top / bottom name ends inside the body
    return {"h": h, "s0": s0, "label": label, "tb_x": tb_x}


class Library:
    """The family symbols (schematic_common/symbols/*.yaml) + stock symbols, as LibSym by lib_id."""

    def __init__(self, P: Problems, extra_dirs=()):
        self.P = P
        self.family: dict[str, list] = {}     # name -> s-expression (named family:<name>)
        self.specs: dict[str, dict] = {}
        dirs = [SYMBOL_DIR] + [Path(d) for d in extra_dirs]
        for d in dirs:
            for f in sorted(Path(d).glob("*.yaml")) if Path(d).is_dir() else []:
                spec = load_yaml(f, P)
                if not isinstance(spec, dict):
                    if spec is not None:
                        P.err(rel(f), "not a mapping")
                    continue
                sx = family_symbol(spec, rel(f), P)
                if sx is None:
                    continue
                nm = str(spec["name"])
                if nm in self.family:
                    P.err(rel(f), f"symbol name {nm} defined twice")
                if f.stem != nm:
                    P.warn(rel(f), f"file name differs from the symbol name {nm}")
                self.family[nm] = sx
                self.specs[nm] = spec
        self.cache: dict[str, LibSym] = {}

    def get(self, lib_id: str):
        if lib_id in self.cache:
            return self.cache[lib_id]
        if ":" not in lib_id:
            return None
        lib, name = lib_id.split(":", 1)
        sx = self.family.get(name) if lib == FAMILY else stock_symbol(lib_id)
        if sx is None:
            return None
        ls = LibSym(lib_id, sx)
        self.cache[lib_id] = ls
        return ls

    def write_lib(self, path: Path):
        lib = S("kicad_symbol_lib", S("version", LIB_VERSION), S("generator", "pcb_faithful_sch"),
                S("generator_version", "10.0"))
        for nm in sorted(self.family):
            c = list(self.family[nm])
            c[1] = nm
            lib.append(c)
        path.write_text(dump(lib) + "\n", encoding="utf-8")


# ========================================================================================================= geometry
def xform(lx, ly, at, rot, mirror):
    """Library point (y up) -> sheet point (y down): KiCad turns the symbol counter-clockwise by `rot`, then mirrors
    on screen (mirror y: left <-> right, mirror x: top <-> bottom) -- tested with every rot / mirror pair."""
    x, y = lx, -ly
    c, s = {0: (1, 0), 90: (0, 1), 180: (-1, 0), 270: (0, -1)}[rot]
    x, y = x * c + y * s, -x * s + y * c
    if mirror == "y":
        x = -x
    elif mirror == "x":
        y = -y
    return (r4(at[0] + x), r4(at[1] + y))


def xdir(dx, dy, rot, mirror):
    """A library direction (y up) -> sheet direction (y down)."""
    p = xform(dx, dy, (0, 0), rot, mirror)
    return (int(round(p[0])), int(round(p[1])))


def field_invert(rot, mirror):
    """True when a horizontal field's justification shows flipped on this orientation (KiCad keeps text readable):
    KiCad turns the field's own frame with the symbol (screen, counter-clockwise), then mirrors it; a field of
    angle 0 (90 on a turned symbol) justified left then runs right on rot 0 / 270 and left on rot 90 / 180."""
    return (rot in (90, 180)) != (mirror == "y")


def rect_of(pts):
    return (min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts))


def arc_points(s, m, e, n=24):
    """Points along the arc start -> mid -> end (for its extent); collinear points -> the three themselves."""
    ax, ay, bx, by, cx, cy = s[0], s[1], m[0], m[1], e[0], e[1]
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-12:
        return [s, m, e]
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    r = math.hypot(ax - ux, ay - uy)
    a0, a1, am = (math.atan2(p[1] - uy, p[0] - ux) for p in (s, e, m))
    sweep = (a1 - a0) % (2 * math.pi)
    if (am - a0) % (2 * math.pi) > sweep:      # the mid point lies on the other way round
        sweep -= 2 * math.pi
    return [(ux + r * math.cos(a0 + sweep * i / n), uy + r * math.sin(a0 + sweep * i / n)) for i in range(n + 1)]


# ====================================================================================================== board data
class BoardData:
    """What the schematic takes from the PCB side: parts and their fields, land pads, nets, footprint IDs."""

    def __init__(self, board: str, P: Problems, pcb: Path | None = None):
        import decisions  # the PCB decisions loader (heavier imports; only here)
        self.board = board
        D = decisions.Design(board)
        self.D = D
        for p in D.problems:
            P.warn(f"{board} decisions", p)
        self.parts = {p["ref"]: p for p in D.parts}
        self.pads = {}
        for p in D.parts:
            fp = D.footprints.get(p.get("fp")) or {}
            self.pads[p["ref"]] = {str(q.get("num")) for q in fp.get("pads", [])}
        self.pad_net = dict(D.pad_net)
        self.nets = {n["net"]: [str(x) for x in n.get("pads") or []] for n in D.nets}
        self.fpid = {}
        pcb = pcb or paths.board_out(board) / f"{board}.kicad_pcb"
        if pcb.is_file():
            txt = pcb.read_text(encoding="utf-8")
            for m in re.finditer(r'\(footprint "([^"]+)"(.*?)\(property "Reference" "([^"]+)"', txt, re.S):
                self.fpid[m.group(3)] = m.group(1)
        for p in D.parts:
            if p["ref"] not in self.fpid:
                ln = (f'{p["fp"]}__{p["ref"]}' if p.get("mask") is not None or p.get("mask_pads") else
                      f'{p["fp"]}__{Path(str(p["model"]["file"])).stem}'
                      if isinstance(p.get("model"), dict) and p["model"].get("file") else p["fp"])
                self.fpid[p["ref"]] = f"{board}:{ln}"
                if pcb.is_file():
                    P.warn(p["ref"], f"not in the built PCB {rel(pcb)}: footprint ID taken from the decisions")

    def fields(self, ref):
        """Value, Datasheet, Description, extra fields, dnp of a part (as the PCB build writes them). A part with
        no value stays empty here, but KiCad's netlist then uses the reference as the Value, so parity flags the
        footprint's empty Value (seen on selftest R3): every part needs a value in its decisions."""
        p = self.parts[ref]
        extra = [(nm, str(p[k])) for k, nm in PART_FIELDS if p.get(k) not in (None, "")]
        value = str(p["value"]) if p.get("value") is not None else ""
        return (value, str(p.get("datasheet") or ""), str(p.get("description") or ""), extra,
                bool(p.get("dnp", False)))


# ============================================================================================ schematic decisions
SHEET_KEYS = {"symbols", "wires", "labels", "power", "flags", "nc", "texts", "frames", "padmaps", "tables", "templates",
              "note"}
# `tables:` (agent D1, 2026-12-19): {table: <name> = schematic_common/tables/<name>.yaml, at: [x, y] = its block
# frame's top-left (mil, 50 mil grid), own: <row key> (that row bold and boxed; left out: none), wrap: <mil> (the
# legend's width; default the table file's `wrap`, else no wrap)}. The table file: title (the frame title), header
# (the column titles, bold), rows [{key, cells}], legend [paragraphs], wrap (Drawing._table, docs/DRAFTING.md)
ITEM_KEYS = {
    "symbols": ({"ref", "at"}, {"unit", "rot", "mirror", "fields", "show", "hide", "field_at", "id", "note"}),
    "wires": ({"pts"}, {"id", "note"}),
    "labels": ({"net", "at"}, {"dir", "rot", "kind", "shape", "id", "note", "size"}),
    "power": ({"net", "at"}, {"dir", "rot", "symbol", "style", "id", "note"}),
    "flags": ({"at"}, {"dir", "rot", "id", "note"}),
    "nc": ({"at"}, {"id", "note"}),
    "texts": ({"at", "text"}, {"size", "justify", "rot", "bold", "id", "note"}),
    "frames": ({"at", "size"}, {"title", "id", "note"}),
    "padmaps": ({"ref", "at"}, {"view", "scale", "names", "names_rot", "title", "id", "note"}),
    "tables": ({"table", "at"}, {"own", "wrap", "id", "note"}),
    "templates": ({"template", "at"}, {"refs", "nets", "omit", "turn", "id", "note"}),
}
TOP_KEYS = {"title", "original", "date", "rev", "company", "comments", "detail", "paper", "sheets", "note",
            "root_title"}
SHEETDEF_KEYS = ({"id", "name", "parent", "at", "size"}, {"file", "paper", "pins", "page", "title", "note"})


def norm_items(kind, raw, where, P):
    """A sheet's list of one kind -> list of dicts (a wire may be a bare point list, a nc a bare point)."""
    out = []
    if raw is None:
        return out
    if not isinstance(raw, list):
        P.err(where, f"{kind}: expected a list")
        return out
    for i, e in enumerate(raw):
        w = f"{where} {kind} {i + 1}"
        if kind == "wires" and isinstance(e, list):
            e = {"pts": e}
        elif kind == "nc" and (isinstance(e, (str, list))):
            e = {"at": e}
        if not isinstance(e, dict):
            P.err(w, "not a mapping")
            continue
        req, opt = ITEM_KEYS[kind]
        check_keys(e, req, opt, w, P)
        e = dict(e)
        e["_where"] = w + (f" ({e['id']})" if e.get("id") else (f" ({e['ref']})" if e.get("ref") else ""))
        out.append(e)
    return out


def load_sheet_content(path: Path, where: str, P: Problems):
    data = load_yaml(path, P, where) if path.is_file() else {}
    if data is None:
        data = {}
    if not isinstance(data, dict):
        P.err(where, "expected a mapping (symbols:, wires:, labels:, ...)")
        data = {}
    extra = set(data) - SHEET_KEYS
    if extra:
        P.err(where, f"unknown key(s) {', '.join(sorted(extra))}")
    return {k: norm_items(k, data.get(k), where, P) for k in ITEM_KEYS}


def shift_pt(q, d, refmap, turn=()):
    """A template point moved by d (mm) with its refs mapped: [x, y] or "REF.PIN". A pin of a turned ref (`turn`)
    becomes ["__turn", "REF.PIN"]: that pin's end on the UNTURNED geometry (Drawing.pt)."""
    if isinstance(q, str):
        ref, _, pin = q.partition(".")
        if ref in turn:
            return ["__turn", f"{refmap.get(ref, ref)}.{pin}"]
        return f"{refmap.get(ref, ref)}.{pin}"
    return q if not isinstance(q, list) else ["__mm", q, d]


def expand_templates(content, where, P):
    """Template placements -> plain items (moved, refs / nets mapped, omissions dropped)."""
    for t in content["templates"]:
        tw = t["_where"]
        name = str(t["template"])
        tp = next((d / f"{name}.yaml" for d in TEMPLATE_DIRS if (d / f"{name}.yaml").is_file()),
                  TEMPLATE_DIR / f"{name}.yaml")
        if not tp.is_file():
            P.err(tw, f"template {name}: {rel(tp)} not found")
            continue
        tdata = load_yaml(tp, P) or {}
        if not isinstance(tdata, dict):
            P.err(rel(tp), "not a mapping")
            continue
        extra = set(tdata) - SHEET_KEYS - {"uses", "description"} - {"templates"}
        if extra:
            P.err(rel(tp), f"unknown key(s) {', '.join(sorted(extra))}")
        if tdata.get("templates"):
            P.err(rel(tp), "a template cannot place templates")
        tc = {k: norm_items(k, tdata.get(k), rel(tp), P) for k in ITEM_KEYS if k != "templates"}
        at = t.get("at") or [0, 0]
        if not (isinstance(at, list) and len(at) == 2):
            P.err(tw, "at: [x, y]")
            continue
        d = (length(at[0], tw, P), length(at[1], tw, P))
        if not (on_grid(d[0]) and on_grid(d[1])):
            P.err(tw, f"at {at} is off the 50 mil grid")
        refmap = {str(k): str(v) for k, v in (t.get("refs") or {}).items()}
        netmap = {str(k): str(v) for k, v in (t.get("nets") or {}).items()}
        omit = {str(x) for x in t.get("omit") or []}
        uses = tdata.get("uses") or {}
        trefs = {str(e["ref"]) for e in tc["symbols"] if e.get("ref")}
        for r in refmap:
            if r not in trefs:
                P.err(tw, f"refs: {r} is not a ref of template {name}")
        for r in trefs:
            if r.startswith("T_") and r not in refmap and r not in omit:
                P.err(tw, f"template ref {r} has no board ref (refs:) and is not omitted")
        known_ids = {e.get("id") for k in tc for e in tc[k] if e.get("id")}
        for o in omit:
            if o not in trefs and o not in known_ids:
                P.err(tw, f"omit: {o} is neither a ref nor an item id of template {name}")
        # turn: those refs drawn turned by 180 degrees in place; their REF.PIN points keep the unturned geometry
        traw = t.get("turn") or []
        if not isinstance(traw, list):
            P.err(tw, "turn: a list of template refs")
            traw = []
        turn = {str(x) for x in traw}
        for r in sorted(turn):
            if r not in trefs:
                P.err(tw, f"turn: {r} is not a ref of template {name}")
            elif r in omit:
                P.err(tw, f"turn: {r} is omitted")

        def names_omitted(q):
            return isinstance(q, str) and q.partition(".")[0] in omit

        src = f"{tw} [template {name}]"
        for kind, items in tc.items():
            for e in items:
                if e.get("id") in omit:
                    continue
                e = dict(e)
                e["_where"] = f"{src} {e['_where'].split(' ', 1)[-1]}"
                e["_tpl_uses"] = uses
                if kind == "symbols":
                    if e["ref"] in omit:
                        continue
                    e["_tpl_ref"] = e["ref"]
                    if e["ref"] in turn:
                        r0 = e.get("rot", 0)
                        e["rot"] = (r0 + 180) % 360 if r0 in (0, 90, 180, 270) else r0
                        e["_turn"] = True
                    e["ref"] = refmap.get(e["ref"], e["ref"])
                    e["at"] = shift_pt(e["at"], d, refmap)
                    if isinstance(e.get("field_at"), dict):
                        e["field_at"] = {k: (["__mm", v[:2], d] + list(v[2:]) if isinstance(v, list) else v)
                                         for k, v in e["field_at"].items()}
                elif kind == "wires":
                    pts = e.get("pts") or []
                    if any(names_omitted(q) for q in pts):
                        continue
                    e["pts"] = [shift_pt(q, d, refmap, turn) for q in pts]
                elif kind == "padmaps":           # the map of a template ref's pads: mapped like the symbol
                    if str(e["ref"]) in omit:
                        continue
                    if str(e["ref"]).startswith("T_") and str(e["ref"]) not in refmap:
                        P.err(e["_where"], f"padmaps: template ref {e['ref']} has no board ref (refs:)")
                        continue
                    e["ref"] = refmap.get(str(e["ref"]), str(e["ref"]))
                    e["at"] = shift_pt(e["at"], d, refmap)
                else:
                    if names_omitted(e.get("at")):
                        continue
                    e["at"] = shift_pt(e["at"], d, refmap, turn)
                    if "net" in e:
                        e["net"] = netmap.get(str(e["net"]), str(e["net"]))
                content[kind].append(e)
    content["templates"] = []
    return content


# ================================================================================================= one sheet drawn
class Placed:
    """A placed symbol unit."""

    def __init__(self, ref, unit, ls: LibSym, at, rot, mirror, where):
        self.ref, self.unit, self.ls, self.at, self.rot, self.mirror, self.where = ref, unit, ls, at, rot, mirror, where
        self.pins = {}       # pad number -> (pos, outward dir, Pin)
        for p in ls.unit_pins(unit):
            pos = xform(p.x, p.y, at, rot, mirror)
            a = math.radians(p.angle)
            d = xdir(-math.cos(a), -math.sin(a), rot, mirror)
            for n in p.nums:
                self.pins[n] = (pos, d, p)
        bx = ls.box(unit, pins=True)
        gx = ls.box(unit, pins=False)
        self.bbox = rect_of([xform(x, y, at, rot, mirror) for x in (bx[0], bx[2]) for y in (bx[1], bx[3])])
        self.gbox = rect_of([xform(x, y, at, rot, mirror) for x in (gx[0], gx[2]) for y in (gx[1], gx[3])])
        self.fields = {}     # name -> (x, y, justify) rendered horizontal; or None = hidden at the symbol
        self.uuid = None


class Sheet:
    """One sheet: decisions in, KiCad items out (as data; emitted per project by emit_sheet)."""

    def __init__(self, sid, name, fname, paper, parent, page, title, content_path, where):
        self.id, self.name, self.file, self.paper, self.parent = sid, name, fname, paper, parent
        self.page, self.title, self.content_path, self.where = page, title, content_path, where
        self.placed: list[Placed] = []
        self.wires, self.junctions, self.labels, self.power, self.flags = [], [], [], [], []
        self.ncs, self.texts, self.frames = [], [], []
        self.padmaps = []           # pad maps: sheet graphics + texts (Drawing._padmap)
        self.tables = []            # tables: block frame, grid lines, cell / legend texts (Drawing._table)
        self.children = []          # Sheet symbols on this sheet: dicts (sheet, at, size, pins)
        self.libs: dict[str, LibSym] = {}
        self.hier_labels = {}


class Drawing:
    """A board's whole schematic: loads its decisions, draws every sheet, checks."""

    def __init__(self, board, P: Problems, lib: Library, sch_dir: Path | None = None, pcb: Path | None = None):
        self.board, self.P, self.lib = board, P, lib
        self.dir = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"
        self.B = BoardData(board, P, pcb)
        self.sheets: list[Sheet] = []
        self.symbol_of: dict[str, str] = {}
        self.sym_issues: dict[str, list] = {}     # ref -> [(where, msg)]: errors if the part is placed, else warnings
        self.mpn_unit: dict[str, int] = {}        # multi-unit part -> the unit that shows its MPN (_fields)
        if not (self.dir / "schematic.yaml").is_file():
            P.err(rel(self.dir), "no schematic.yaml (no schematic decisions for this board)")
            return
        self._top()
        self._symbols()
        for sh in self.sheets:
            self._draw(sh)
        self._fields()
        self._check_hierarchy()
        self._check_board()

    # ---------------------------------------------------------------------------------------------- loading
    def _top(self):
        P = self.P
        w = rel(self.dir / "schematic.yaml")
        top = load_yaml(self.dir / "schematic.yaml", P) or {}
        if not isinstance(top, dict):
            P.err(w, "not a mapping")
            top = {}
        extra = set(top) - TOP_KEYS
        if extra:
            P.err(w, f"unknown key(s) {', '.join(sorted(extra))}")
        self.top = top
        paper = str(top.get("paper", "A3"))
        if paper not in PAPER:
            P.err(w, f"paper {paper} unknown ({', '.join(PAPER)})")
        root = Sheet("root", "", f"{self.board}.kicad_sch", paper, None, 1, str(top.get("root_title") or
                     top.get("title") or self.board), self.dir / "sheets" / "root.yaml", w)
        self.sheets.append(root)
        ids = {"root"}
        files = {root.file}
        for i, s in enumerate(top.get("sheets") or []):
            sw = f"{w} sheets {i + 1}"
            if not isinstance(s, dict):
                P.err(sw, "not a mapping")
                continue
            check_keys(s, *SHEETDEF_KEYS, sw, P)
            sid = str(s.get("id", ""))
            if not re.fullmatch(r"[A-Za-z0-9_\-]+", sid) or sid in ids:
                P.err(sw, f"bad or repeated sheet id {sid!r}")
                continue
            ids.add(sid)
            fname = str(s.get("file") or f"{self.board}_{sid}.kicad_sch")
            if fname in files or not fname.endswith(".kicad_sch"):
                P.err(sw, f"file {fname}: repeated or not a .kicad_sch")
            files.add(fname)
            paper = str(s.get("paper", "A3"))
            if paper not in PAPER:
                P.err(sw, f"paper {paper} unknown")
            name = str(s.get("name", sid))
            if "/" in name:
                P.err(sw, "a sheet name cannot contain '/' (KiCad uses it in sheet paths)")
            sh = Sheet(sid, name, fname, paper, str(s.get("parent", "root")), int(s.get("page", i + 2)),
                       str(s.get("title") or f"{top.get('title') or self.board}: {name}"),
                       self.dir / "sheets" / f"{sid}.yaml", sw)
            sh.defn = s
            self.sheets.append(sh)
        for sh in self.sheets:      # every sheet's title block fits KiCad's (the rule: tb_text_w, title_block_problems)
            for msg in title_block_problems(title_values(top, sh.title)):
                P.err(sh.where, msg)
        by = {s.id: s for s in self.sheets}
        for sh in self.sheets[1:]:
            if sh.parent not in by:
                P.err(sh.where, f"parent {sh.parent} is not a sheet")
                sh.parent = "root"
            chain, cur = set(), sh.parent
            while cur != "root" and cur in by and cur not in chain:
                chain.add(cur)
                cur = by[cur].parent
            if cur != "root":
                P.err(sh.where, "parent chain does not reach the root")
        pages = [s.page for s in self.sheets]
        if len(set(pages)) != len(pages):
            P.err(w, f"page numbers repeat: {pages}")
        self.sheets.sort(key=lambda s: s.page)
        self.by_id = {s.id: s for s in self.sheets}

    def _symbols(self):
        P = self.P
        p = self.dir / "symbols.yaml"
        w = rel(p)
        data = load_yaml(p, P) if p.is_file() else None
        if data is None:
            P.err(w, "no symbols.yaml")
            data = []
        if not isinstance(data, list):
            P.err(w, "expected a list of {ref | refs, symbol}")
            data = []
        for i, e in enumerate(data):
            ew = f"{w} entry {i + 1}"
            if not isinstance(e, dict):
                P.err(ew, "not a mapping")
                continue
            check_keys(e, {"symbol"}, {"ref", "refs", "note"}, ew, P)
            refs = [e["ref"]] if "ref" in e else list(e.get("refs") or [])
            if not refs:
                P.err(ew, "ref or refs missing")
            for r in refs:
                r = str(r)
                if r in self.symbol_of:
                    P.err(ew, f"{r} has a symbol already ({self.symbol_of[r]})")
                if r not in self.B.parts:
                    P.err(ew, f"{r} is not a part of {self.board}")
                    continue
                sym = str(e["symbol"])
                self.symbol_of[r] = sym
                if sym == "none":
                    continue
                ls = self.lib.get(sym)
                if ls is None:
                    self.sym_issues.setdefault(r, []).append((ew, f"{r}: symbol {sym} not found (family:<Name> "
                                                                  "from schematic_common/symbols, or a KiCad 10 "
                                                                  "stock lib_id)"))
                    continue
                self._check_pins_vs_land(r, ls, ew)
        for r in self.B.parts:
            if r not in self.symbol_of:
                self.sym_issues.setdefault(r, []).append((w, f"{r}: no symbol decided (symbol: none for a "
                                                             "board-only footprint)"))

    def _check_pins_vs_land(self, ref, ls: LibSym, where):
        pins = set(ls.pad_pins)
        pads = self.B.pads.get(ref, set())
        iss = self.sym_issues.setdefault(ref, [])
        # a pin-less symbol (Mechanical:MountingHole / Fiducial) fits a land whose pads all have no net: KiCad's
        # parity is silent for a pad with no net and no pin (sy3, symbols_sy3.md section 4)
        no_net_land = all(self.B.pad_net.get(f"{ref}.{n}") in (None, "") for n in pads)
        if pins != pads and not (not pins and no_net_land):
            a, b = sorted(pins - pads), sorted(pads - pins)
            iss.append((where, f"{ref}: symbol {ls.lib_id} does not fit the land {self.B.parts[ref].get('fp')}: "
                               + (f"pins without a pad {a}" if a else "") + ("; " if a and b else "")
                               + (f"pads without a pin {b}" if b else "")))
        hidden_pwr = [p.num for p in ls.pins if p.hidden and p.etype == "power_in"]
        if hidden_pwr and not ls.power:
            iss.append((where, f"{ref}: symbol {ls.lib_id} has hidden power-input pins {hidden_pwr} (KiCad joins "
                               "them to a global net by their name): use a family symbol with visible pins"))
        for p in ls.pins:   # stacked pins must be one PCB net
            nets = {self.B.pad_net.get(f"{ref}.{n}") for n in p.nums}
            if len(nets) > 1:
                iss.append((where, f"{ref}: stacked pins {p.nums} are on different PCB nets "
                                   f"{sorted(map(str, nets))}"))

    # ---------------------------------------------------------------------------------------------- drawing
    def pt(self, q, where, sh: Sheet, placed_by_pin, allow_pin=True):
        """[x, y] (mil) or "REF.PIN" -> mm point (None on error)."""
        P = self.P
        if isinstance(q, list) and len(q) == 3 and q[0] == "__mm":     # moved template point
            base = self.pt(q[1], where, sh, placed_by_pin, allow_pin)
            return None if base is None else (r4(base[0] + q[2][0]), r4(base[1] + q[2][1]))
        if isinstance(q, list) and len(q) == 2 and q[0] == "__turn":   # a turned template ref's pin, unturned
            ref, _, num = str(q[1]).partition(".")
            hit = placed_by_pin.get(("__turn", ref, num)) if allow_pin else None
            return hit if hit is not None else self.pt(q[1], where, sh, placed_by_pin, allow_pin)
        if isinstance(q, str):
            if not allow_pin:
                P.err(where, f"{q}: a pin name is not allowed here")
                return None
            ref, _, num = q.partition(".")
            if not num:
                P.err(where, f"{q!r}: a point is [x, y] or REF.PIN")
                return None
            hit = placed_by_pin.get((ref, num))
            if hit is None:
                ls = self.lib.get(self.symbol_of.get(ref, "")) if ref in self.symbol_of else None
                if ls is None or num not in ls.pad_pins:
                    P.err(where, f"{q}: {ref} has no pin {num}" if ls else f"{q}: {ref} has no symbol")
                else:
                    P.err(where, f"{q}: unit {ls.pad_pins[num].unit} of {ref} is not placed on sheet {sh.id}")
                return None
            return hit
        if isinstance(q, list) and len(q) == 2:
            p = (length(q[0], where, P), length(q[1], where, P))
            if not (on_grid(p[0]) and on_grid(p[1])):
                P.err(where, f"point {q} is off the 50 mil grid")
            return p
        P.err(where, f"bad point {q!r}")
        return None

    def _draw(self, sh: Sheet):
        P = self.P
        content = load_sheet_content(sh.content_path, rel(sh.content_path), P) if sh.content_path.is_file() else \
            {k: [] for k in ITEM_KEYS}
        if not sh.content_path.is_file() and sh.id != "root":
            P.warn(rel(sh.content_path), "sheet content file missing (empty sheet)")
        expand_templates(content, rel(sh.content_path), P)
        # symbols ------------------------------------------------------------------------------------------
        placed_by_pin = {}
        for e in content["symbols"]:
            w = e["_where"]
            ref = str(e["ref"])
            sym = self.symbol_of.get(ref)
            if sym is None:
                P.err(w, f"{ref}: not in symbols.yaml" if ref in self.B.parts else f"{ref}: not a part of the board")
                continue
            if sym == "none":
                P.err(w, f"{ref}: symbol none (board-only) cannot be placed")
                continue
            ls = self.lib.get(sym)
            if ls is None:
                continue
            uses = e.get("_tpl_uses") or {}
            tref = e.get("_tpl_ref")
            if tref and tref in uses and str(uses[tref]) != sym:
                P.err(w, f"{ref}: the template was drawn with {uses[tref]}, the board uses {sym} (pins differ)")
            unit = e.get("unit", 1)
            if not isinstance(unit, int) or unit not in ls.units:
                P.err(w, f"{ref}: unit {unit!r} does not exist (units {sorted(ls.units)})")
                continue
            at = self.pt(e["at"], w, sh, {}, allow_pin=False)
            if at is None:
                continue
            rot = e.get("rot", 0)
            if rot not in (0, 90, 180, 270):
                P.err(w, f"rot {rot}: 0, 90, 180 or 270")
                rot = 0
            mirror = e.get("mirror")
            if mirror not in (None, "x", "y"):
                P.err(w, f"mirror {mirror!r}: x or y")
                mirror = None
            pl = Placed(ref, unit, ls, at, rot, mirror, w)
            pl.spec = e
            for n, (pos, d, pin) in pl.pins.items():
                if not (on_grid(pos[0]) and on_grid(pos[1])):
                    P.err(w, f"{ref} pin {n} lands off the 50 mil grid at {mil(pos[0])}, {mil(pos[1])} mil "
                             "(symbol pins are not on the grid relative to its origin)")
                    break
            for n, (pos, d, pin) in pl.pins.items():
                placed_by_pin[(ref, n)] = pos
            if e.get("_turn"):      # template `turn`: only a 2-pin symbol whose two pin ends swap under 180 degrees
                ends = {n: K(pos) for n, (pos, d, pin) in pl.pins.items()}
                swap = {n: K((2 * at[0] - pos[0], 2 * at[1] - pos[1])) for n, (pos, d, pin) in pl.pins.items()}
                if len(ends) != 2 or len(set(ends.values())) != 2 or \
                        any(swap[n] == ends[n] or swap[n] not in ends.values() for n in ends):
                    P.err(w, f"{ref}: turn: {sym} is not a symmetric 2-pin symbol (its pins do not swap under a "
                             "180 degree turn)")
                for n, (pos, d, pin) in pl.pins.items():
                    placed_by_pin[("__turn", ref, n)] = (r4(2 * at[0] - pos[0]), r4(2 * at[1] - pos[1]))
            sh.placed.append(pl)
            sh.libs[sym] = ls
        # power symbols, flags --------------------------------------------------------------------------------
        for kind, items, store in (("power", content["power"], sh.power), ("flags", content["flags"], sh.flags)):
            for e in items:
                w = e["_where"]
                at = self.pt(e["at"], w, sh, placed_by_pin)
                if at is None:
                    continue
                if kind == "power":
                    net = str(e["net"])
                    style = e.get("style")
                    if style is not None and style not in ("ground", "supply"):
                        P.err(w, f"style {style!r}: ground or supply")
                        style = None
                    if style is not None and e.get("symbol"):
                        P.err(w, "style and symbol together: the symbol decides, drop one")
                    lid = str(e.get("symbol") or self.power_symbol_for(net, style))
                else:
                    net, lid = "PWR_FLAG", "power:PWR_FLAG"
                ls = self.lib.get(lid)
                if ls is None or not ls.power:
                    P.err(w, f"{lid} is not a power symbol")
                    continue
                rot = self.dir_rot(e, ls, w)
                store.append({"net": net, "at": at, "rot": rot, "ls": ls, "where": w})
                sh.libs[lid] = ls
        # wires ------------------------------------------------------------------------------------------------
        segs = []
        for e in content["wires"]:
            w = e["_where"]
            pts = [self.pt(q, w, sh, placed_by_pin) for q in e.get("pts") or []]
            if any(p is None for p in pts):
                continue
            if len(pts) < 2:
                P.err(w, "a wire needs 2 or more points")
                continue
            for a, b in zip(pts, pts[1:]):
                if K(a) == K(b):
                    P.err(w, f"zero-length segment at {mil(a[0])}, {mil(a[1])}")
                elif K(a)[0] != K(b)[0] and K(a)[1] != K(b)[1]:
                    P.err(w, f"diagonal segment {mil(a[0])},{mil(a[1])} -> {mil(b[0])},{mil(b[1])} mil")
                else:
                    segs.append((a, b, w))
        # connection points
        pin_pts = {}      # key -> [what]
        for pl in sh.placed:
            for n, (pos, d, pin) in pl.pins.items():
                pin_pts.setdefault(K(pos), set()).add(f"{pl.ref}.{pin.num}")
        pwr_pts = {}
        for q in sh.power + sh.flags:
            pwr_pts.setdefault(K(q["at"]), []).append(q)
        sheetpin_pts = {}
        for c in self.children_of(sh):
            for sp in c["pins"]:
                sheetpin_pts.setdefault(K(sp["at"]), []).append(sp)
        ends = {}
        for a, b, w in segs:
            for p in (a, b):
                ends.setdefault(K(p), []).append(w)

        def inside(p, a, b):
            kp, ka, kb = K(p), K(a), K(b)
            if ka[0] == kb[0] == kp[0]:
                return min(ka[1], kb[1]) < kp[1] < max(ka[1], kb[1])
            if ka[1] == kb[1] == kp[1]:
                return min(ka[0], kb[0]) < kp[0] < max(ka[0], kb[0])
            return False

        # overlapping collinear wires
        for i in range(len(segs)):
            a, b, w = segs[i]
            for j in range(i + 1, len(segs)):
                c, d, w2 = segs[j]
                ka, kb, kc, kd = K(a), K(b), K(c), K(d)
                if ka[0] == kb[0] == kc[0] == kd[0]:
                    lo, hi = max(min(ka[1], kb[1]), min(kc[1], kd[1])), min(max(ka[1], kb[1]), max(kc[1], kd[1]))
                elif ka[1] == kb[1] == kc[1] == kd[1]:
                    lo, hi = max(min(ka[0], kb[0]), min(kc[0], kd[0])), min(max(ka[0], kb[0]), max(kc[0], kd[0]))
                else:
                    continue
                if hi > lo:
                    P.err(w, f"overlaps another wire ({w2}) along {mil(abs(hi - lo) / 100)} mil")
        # pins passing under wires: refused; wire ends / power pins on a wire's middle: T-joins (split)
        cut = {}
        for a, b, w in segs:
            for kp, what in pin_pts.items():
                p = (kp[0] / 100, kp[1] / 100)
                if inside(p, a, b):
                    P.err(w, f"passes over pin {', '.join(sorted(what))} at {mil(p[0])}, {mil(p[1])} mil "
                             "(end the wire on the pin, or route around it)")
            for kp, sps in sheetpin_pts.items():
                p = (kp[0] / 100, kp[1] / 100)
                if inside(p, a, b):
                    P.err(w, f"passes over sheet pin {sps[0]['name']}")
            for kp in list(ends) + list(pwr_pts):
                p = (kp[0] / 100, kp[1] / 100)
                if inside(p, a, b):
                    cut.setdefault((K(a), K(b)), set()).add(kp)
        wires = []
        for a, b, w in segs:
            cs = sorted(cut.get((K(a), K(b)), ()), key=lambda k: abs(k[0] - K(a)[0]) + abs(k[1] - K(a)[1]))
            chain = [a] + [(k[0] / 100, k[1] / 100) for k in cs] + [b]
            for p, q in zip(chain, chain[1:]):
                wires.append((p, q, w))
        sh.wires = wires
        for a, b, w in segs:
            x0, x1 = sorted((a[0], b[0]))
            y0, y1 = sorted((a[1], b[1]))
            for pl in sh.placed:
                g = pl.gbox
                if x0 < g[2] - 0.05 and x1 > g[0] + 0.05 and y0 < g[3] - 0.05 and y1 > g[1] + 0.05:
                    P.warn(w, f"runs across the body of {pl.ref}")
        deg = {}
        for a, b, w in wires:
            for p in (a, b):
                deg[K(p)] = deg.get(K(p), 0) + 1
        for kp, n in sorted(deg.items()):
            total = n + len(pin_pts.get(kp, ())) + len(pwr_pts.get(kp, ())) + len(sheetpin_pts.get(kp, ()))
            if total >= 3:
                sh.junctions.append((kp[0] / 100, kp[1] / 100))
            if n >= 4:
                P.warn(f"{rel(sh.content_path)}", f"4-way wire junction at {mil(kp[0] / 100)}, {mil(kp[1] / 100)} mil")

        def on_wire(p):
            kp = K(p)
            return kp in deg or any(inside(p, a, b) for a, b, w in wires)

        # labels -----------------------------------------------------------------------------------------------
        kinds = {"global": "global_label", "local": "label", "hier": "hierarchical_label"}
        for e in content["labels"]:
            w = e["_where"]
            at = self.pt(e["at"], w, sh, placed_by_pin)
            if at is None:
                continue
            kind = kinds.get(str(e.get("kind", "local")))
            if kind is None:
                P.err(w, f"kind {e.get('kind')!r}: global, local or hier")
                continue
            if kind == "hierarchical_label" and sh.id == "root":
                P.err(w, "a hierarchical label on the root sheet")
            shape = str(e.get("shape", "passive" if kind != "label" else ""))
            if kind != "label" and shape not in LABEL_SHAPES:
                P.err(w, f"shape {shape!r}: {', '.join(sorted(LABEL_SHAPES))}")
            ang = self.label_angle(e, w)
            if not (on_wire(at) or K(at) in pin_pts or K(at) in sheetpin_pts):
                P.err(w, f"label {e['net']} at {mil(at[0])}, {mil(at[1])} mil is not on a wire or a pin")
            size = length(e["size"], w, P) if e.get("size") is not None else TEXT
            net = str(e["net"])
            if not net or re.search(r"\s", net):
                P.err(w, f"label text {net!r}: no spaces")
            sh.labels.append({"net": net, "at": at, "angle": ang, "kind": kind, "shape": shape, "size": size,
                              "where": w})
            if kind == "hierarchical_label":
                sh.hier_labels.setdefault(net, []).append(w)
        # power symbols on a wire / pin
        for q in sh.power + sh.flags:
            if not (on_wire(q["at"]) or K(q["at"]) in pin_pts):
                P.err(q["where"], f"{q['net']} symbol at {mil(q['at'][0])}, {mil(q['at'][1])} mil is not on a wire "
                                  "or a pin")
        # wire ends must land on something
        label_pts = {K(lb["at"]) for lb in sh.labels}
        for kp, n in deg.items():
            if n == 1 and kp not in pin_pts and kp not in pwr_pts and kp not in sheetpin_pts and kp not in label_pts:
                p = (kp[0] / 100, kp[1] / 100)
                if not any(inside(p, a, b) for a, b, w in wires):
                    P.err(ends.get(kp, ["?"])[0], f"wire end at {mil(p[0])}, {mil(p[1])} mil is on nothing (dangling)")
        # no-connect flags
        for e in content["nc"]:
            w = e["_where"]
            at = self.pt(e["at"], w, sh, placed_by_pin)
            if at is None:
                continue
            if K(at) not in pin_pts:
                P.err(w, f"no-connect flag at {mil(at[0])}, {mil(at[1])} mil is not on a pin")
            elif K(at) in deg or K(at) in label_pts or K(at) in pwr_pts:
                P.err(w, "no-connect flag on a pin that has a wire / label / power symbol")
            sh.ncs.append(at)
        # texts, frames -----------------------------------------------------------------------------------------
        for e in content["texts"]:
            w = e["_where"]
            at = self.pt(e["at"], w, sh, placed_by_pin, allow_pin=False)
            if at is None:
                continue
            j = str(e.get("justify", "left"))
            if j not in ("left", "right", "center"):
                P.err(w, "justify: left, right or center")
            rot = e.get("rot", 0)
            if rot not in (0, 90):
                P.err(w, "rot: 0 or 90 (texts read left-to-right or bottom-to-top)")
            size = length(e["size"], w, P) if e.get("size") is not None else TEXT
            sh.texts.append({"text": str(e["text"]), "at": at, "justify": j, "rot": rot, "size": size,
                             "bold": bool(e.get("bold"))})
        for e in content["frames"]:
            w = e["_where"]
            at = self.pt(e["at"], w, sh, placed_by_pin, allow_pin=False)
            sz = e.get("size")
            if at is None or not (isinstance(sz, list) and len(sz) == 2):
                P.err(w, "frame: at [x, y], size [w, h]")
                continue
            size = (length(sz[0], w, P), length(sz[1], w, P))
            sh.frames.append({"at": at, "size": size, "title": str(e.get("title") or "")})
        # fields: placed after every sheet is drawn (Drawing._fields: the MPN of a multi-unit part goes on one unit)
        # pad maps ----------------------------------------------------------------------------------------------
        for e in content["padmaps"]:
            pm = self._padmap(e, sh)
            if pm is not None:
                sh.padmaps.append(pm)
        # tables ------------------------------------------------------------------------------------------------
        for e in content["tables"]:
            tb = self._table(e, sh)
            if tb is not None:
                sh.tables.append(tb)
        # per-pin hints against the PCB nets -----------------------------------------------------------------------
        nc_pts = {K(p) for p in sh.ncs}
        attached = set(deg) | label_pts | set(pwr_pts) | set(sheetpin_pts)
        pin_count = {k: len(v) for k, v in pin_pts.items()}
        for pl in sh.placed:
            done = set()
            for n, (pos, d, pin) in pl.pins.items():
                if pin.num in done:
                    continue
                done.add(pin.num)
                nets = {self.B.pad_net.get(f"{pl.ref}.{x}") for x in pin.nums} - {None}
                kp = K(pos)
                if kp in nc_pts and nets:
                    P.err(pl.where, f"no-connect flag on {pl.ref}.{pin.num}, whose pad is on net {sorted(nets)[0]}")
                elif nets and kp not in attached and pin_count.get(kp, 0) < 2:
                    P.warn(pl.where, f"{pl.ref}.{pin.num} ({sorted(nets)[0]}): nothing attached")
                elif not nets and kp not in nc_pts and kp not in attached and pin_count.get(kp, 0) < 2:
                    P.warn(pl.where, f"{pl.ref}.{pin.num}: no PCB net and no no-connect flag")
        # overlaps, page --------------------------------------------------------------------------------------------
        boxes = [(pl.gbox, f"{pl.ref}" + (f" unit {pl.unit}" if len(pl.ls.units) > 1 else "")) for pl in sh.placed]
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                a, b = boxes[i][0], boxes[j][0]
                if a[0] < b[2] - 0.01 and b[0] < a[2] - 0.01 and a[1] < b[3] - 0.01 and b[1] < a[3] - 0.01:
                    P.warn(rel(sh.content_path), f"symbol bodies overlap: {boxes[i][1]} and {boxes[j][1]}")
        for pm in sh.padmaps:        # a pad map is a drawing: nothing of the circuit on it
            f = pm["frame"]
            for pl in sh.placed:
                g = pl.bbox
                if g[0] < f[2] and f[0] < g[2] and g[1] < f[3] and f[1] < g[3]:
                    P.warn(pm["where"], f"pad map {pm['ref']} overlaps {pl.ref}" +
                           (f" unit {pl.unit}" if len(pl.ls.units) > 1 else ""))
            for a, b, w in wires:
                if min(a[0], b[0]) < f[2] and max(a[0], b[0]) > f[0] and min(a[1], b[1]) < f[3] and \
                        max(a[1], b[1]) > f[1]:
                    P.warn(pm["where"], f"pad map {pm['ref']}: a wire runs across it ({w})")
                    break
            for q in [lb["at"] for lb in sh.labels] + [q["at"] for q in sh.power + sh.flags] + \
                     [t["at"] for t in sh.texts]:
                if f[0] < q[0] < f[2] and f[1] < q[1] < f[3]:
                    P.warn(pm["where"], f"pad map {pm['ref']}: a label / power symbol / text at {mil(q[0])}, "
                                        f"{mil(q[1])} mil lies on it")
                    break
        for tb in sh.tables:         # a table is a block of its own: nothing else in its frame, no frame across it
            f = tb["frame"]

            def hits(b, f=f):
                return b[0] < f[2] and f[0] < b[2] and b[1] < f[3] and f[1] < b[3]
            for pl in sh.placed:
                if hits(pl.bbox):
                    P.warn(tb["where"], f"table {tb['name']} overlaps {pl.ref}" +
                           (f" unit {pl.unit}" if len(pl.ls.units) > 1 else ""))
            for a, b, w in wires:
                if hits((min(a[0], b[0]), min(a[1], b[1]), max(a[0], b[0]), max(a[1], b[1]))):
                    P.warn(tb["where"], f"table {tb['name']}: a wire runs across it ({w})")
                    break
            for q in [lb["at"] for lb in sh.labels] + [q["at"] for q in sh.power + sh.flags] + \
                     [t["at"] for t in sh.texts] + sh.ncs:
                if f[0] <= q[0] <= f[2] and f[1] <= q[1] <= f[3]:
                    P.warn(tb["where"], f"table {tb['name']}: a label / power symbol / text / no-connect flag at "
                                        f"{mil(q[0])}, {mil(q[1])} mil lies on it")
                    break
            for fr in sh.frames:
                b = (fr["at"][0], fr["at"][1], fr["at"][0] + fr["size"][0], fr["at"][1] + fr["size"][1])
                if hits(b):
                    P.warn(tb["where"], f"table {tb['name']} overlaps the frame '{fr['title']}'")
            for o in sh.padmaps + [t for t in sh.tables if t is not tb]:
                if hits(o["frame"]):
                    P.warn(tb["where"], f"table {tb['name']} overlaps " +
                           (f"pad map {o['ref']}" if "ref" in o else f"table {o['name']}"))
        pw, ph = PAPER.get(sh.paper, PAPER["A3"])
        tx, ty = pw - FRAME_MARGIN - TITLE_BLOCK[0], ph - FRAME_MARGIN - TITLE_BLOCK[1]
        for tb in sh.tables:         # a table's frame vs the page frame / title block: its own warning that names the
                                     # table (review R1 N7, FX1 2026-12-19; the other items: the generic check below)
            f = tb["frame"]
            fm = f"[{mil(f[0])}, {mil(f[1])}] - [{mil(f[2])}, {mil(f[3])}] mil"
            if not (FRAME_MARGIN <= f[0] and f[2] <= pw - FRAME_MARGIN and FRAME_MARGIN <= f[1] and
                    f[3] <= ph - FRAME_MARGIN):
                P.warn(tb["where"], f"table {tb['name']}: its frame {fm} leaves the page frame ({sh.paper})")
            elif f[2] > tx and f[3] > ty:
                P.warn(tb["where"], f"table {tb['name']}: its frame {fm} reaches the title block (x > {mil(tx):.0f}, "
                                    f"y > {mil(ty):.0f} mil)")
        pts = [p for a, b, w in wires for p in (a, b)] + [pl.bbox[:2] for pl in sh.placed] + \
              [pl.bbox[2:] for pl in sh.placed] + [lb["at"] for lb in sh.labels] + \
              [p for pm in sh.padmaps for p in (pm["frame"][:2], pm["frame"][2:])]
        for p in pts:
            if not (FRAME_MARGIN <= p[0] <= pw - FRAME_MARGIN and FRAME_MARGIN <= p[1] <= ph - FRAME_MARGIN):
                P.warn(rel(sh.content_path), f"item at {mil(p[0])}, {mil(p[1])} mil is outside the page frame "
                                             f"({sh.paper})")
                break
            if p[0] > tx and p[1] > ty:
                P.warn(rel(sh.content_path), f"item at {mil(p[0])}, {mil(p[1])} mil is on the title block")
                break
        for c in self.children_of(sh):
            sh.children.append(c)

    def children_of(self, sh: Sheet):
        if not hasattr(self, "_children"):
            self._children = {}
            P = self.P
            for c in [x for x in self.sheets if x.id != "root"]:
                s = c.defn
                w = c.where
                at = s.get("at")
                sz = s.get("size")
                if not (isinstance(at, list) and len(at) == 2 and isinstance(sz, list) and len(sz) == 2):
                    P.err(w, "at [x, y] and size [w, h] (the sheet symbol on its parent)")
                    continue
                at = (length(at[0], w, P), length(at[1], w, P))
                size = (length(sz[0], w, P), length(sz[1], w, P))
                if not all(on_grid(v) for v in at + size):
                    P.err(w, "sheet symbol at / size off the 50 mil grid")
                pins = []
                for i, sp in enumerate(s.get("pins") or []):
                    pw = f"{w} pins {i + 1}"
                    if not isinstance(sp, dict):
                        P.err(pw, "not a mapping")
                        continue
                    check_keys(sp, {"name", "at"}, {"shape", "note"}, pw, P)
                    q = sp.get("at")
                    if not (isinstance(q, list) and len(q) == 2):
                        P.err(pw, "at: [x, y] on the sheet symbol's edge")
                        continue
                    p = (length(q[0], pw, P), length(q[1], pw, P))
                    x0, y0, x1, y1 = at[0], at[1], at[0] + size[0], at[1] + size[1]
                    if abs(p[0] - x0) < 1e-6 and y0 < p[1] < y1:
                        side = 180
                    elif abs(p[0] - x1) < 1e-6 and y0 < p[1] < y1:
                        side = 0
                    elif abs(p[1] - y0) < 1e-6 and x0 < p[0] < x1:
                        side = 90
                    elif abs(p[1] - y1) < 1e-6 and x0 < p[0] < x1:
                        side = 270
                    else:
                        P.err(pw, f"sheet pin {sp.get('name')} at {q} is not on the sheet symbol's edge")
                        continue
                    if not (on_grid(p[0]) and on_grid(p[1])):
                        P.err(pw, "sheet pin off the 50 mil grid")
                    shape = str(sp.get("shape", "passive"))
                    if shape not in LABEL_SHAPES:
                        P.err(pw, f"shape {shape!r}: {', '.join(sorted(LABEL_SHAPES))}")
                    pins.append({"name": str(sp.get("name")), "at": p, "side": side, "shape": shape, "where": pw})
                self._children.setdefault(c.parent, []).append({"sheet": c, "at": at, "size": size, "pins": pins})
        return self._children.get(sh.id, [])

    def power_symbol_for(self, net, style=None):
        """The power symbol of a net: ground style for a name holding GND or VSS anywhere (USB0_VSSA, VSSA, VSSIO;
        KiCad's own symbol only for its GND family: GND, GNDA, GNDD ...), else the supply style (KiCad's own
        power:<net> when it has one, else power:VCC); `style: ground | supply` overrides the name rule."""
        u = net.upper()
        own = f"power:{net}" if self.lib.get(f"power:{net}") is not None else None
        if style == "ground" or (style is None and ("GND" in u or "VSS" in u)):
            return own if own and u.startswith("GND") else GROUND_GENERIC
        return own if own and not u.startswith("GND") else SUPPLY_GENERIC

    def dir_rot(self, e, ls: LibSym, w):
        """KiCad rotation of a power symbol / flag from `dir` (where it points) or `rot`."""
        if e.get("rot") is not None:
            if e["rot"] not in (0, 90, 180, 270):
                self.P.err(w, "rot: 0, 90, 180 or 270")
                return 0
            return e["rot"]
        d = e.get("dir", "up")
        if d not in DIRS:
            self.P.err(w, f"dir {d!r}: up, down, left or right")
            return 0
        b = ls.box(1, pins=False)
        base = 90 if (b[1] + b[3]) / 2 >= 0 else 270           # lib y up: graphics above the pin = points up
        return (DIR_ANGLE[DIRS[d]] - base) % 360

    def label_angle(self, e, w):
        if e.get("rot") is not None:
            if e["rot"] not in (0, 90, 180, 270):
                self.P.err(w, "rot: 0, 90, 180 or 270")
                return 0
            return e["rot"]
        d = e.get("dir", "right")
        if d not in DIRS:
            self.P.err(w, f"dir {d!r}: right, left, up or down (where the text runs from the wire end)")
            return 0
        return DIR_ANGLE[DIRS[d]]

    # ---------------------------------------------------------------------------------------------- fields
    def _fields(self):
        """Field places of every placed unit (place_fields). A part with several units shows its MPN (and its
        Replacement MPN) on ONE unit: the unit with `show: [MPN]` (or `show: [Replacement MPN]`), else its lowest
        placed unit (KiCad stores the fields per placed unit, each with its own visibility: shown on every unit, the
        code would print once per unit)."""
        units = {}
        for sh in self.sheets:
            for pl in sh.placed:
                units.setdefault(pl.ref, []).append(pl)
        for ref, pls in units.items():
            if len(pls[0].ls.units) < 2:
                continue
            asked = sorted({pl.unit for pl in pls if set(ORDER_CODES) & {str(x) for x in pl.spec.get("show") or []}})
            if len(asked) > 1:
                self.P.warn(pls[0].where, f"{ref}: show: [MPN] / [Replacement MPN] on units {asked} (the order codes "
                                          f"belong on one unit)")
            self.mpn_unit[ref] = asked[0] if asked else min(pl.unit for pl in pls)
        for sh in self.sheets:
            for pl in sh.placed:
                self.place_fields(pl)   # a turned template ref too: its `fields:` side / field_at as the template says

    def place_fields(self, pl: Placed):
        """Rendered places (horizontal text) of Reference / Value / MPN / Replacement MPN (+ shown fields), beside
        the body. MPN (the order code) is shown by default when the part has an mpn that differs from its Value
        (`hide: [MPN]` opts out, `show: [MPN]` shows it even when equal); Replacement MPN (a second source,
        printed with its name) is shown by default when the part has one (`hide: [Replacement MPN]` opts out), on
        the MPN's unit; a field the part does not have (MPN, Manufacturer, Replacement ...) is never shown. With
        `field_at` for the Value but not the MPN, the MPN goes one line (100 mil) under the Value, the Replacement
        MPN one line under the MPN (each shown field follows the one placed by hand before it)."""
        P = self.P
        e = pl.spec
        w = pl.where
        hide = {str(x) for x in e.get("hide") or []}
        show = [str(x) for x in e.get("show") or []]
        known = {"Reference", "Value", "Footprint", "Datasheet", "Description"} | {nm for _, nm in PART_FIELDS}
        for f in hide | set(show):
            if f not in known:
                P.err(w, f"field {f} unknown ({', '.join(sorted(known))})")
        part = self.B.parts.get(pl.ref) or {}
        have = {nm for k, nm in PART_FIELDS if part.get(k) not in (None, "")}
        code_unit = self.mpn_unit.get(pl.ref, pl.unit) == pl.unit
        mpn = "MPN" in have and str(part.get("mpn")) != str(part.get("value") if part.get("value") is not None
                                                             else "") and code_unit
        alt = "Replacement MPN" in have and code_unit
        vis = ["Reference", "Value"] + (["MPN"] if mpn else []) + (["Replacement MPN"] if alt else [])
        vis += [f for f in show if f not in vis]
        if "MPN" in vis and "Replacement MPN" in vis:        # the second source always on the line under the MPN
            vis.remove("Replacement MPN")
            vis.insert(vis.index("MPN") + 1, "Replacement MPN")
        extra = {nm for _, nm in PART_FIELDS}
        vis = [f for f in vis if f not in hide and (f not in extra or f in have)]
        x0, y0, x1, y1 = pl.bbox
        gx0, gy0, gx1, gy1 = pl.gbox
        side = e.get("fields")
        dirs = {}
        for n, (pos, d, pin) in pl.pins.items():
            dirs.setdefault(d, set()).add(pin.num)
        count = {s: len(dirs.get(v, ())) for s, v in (("right", (1, 0)), ("above", (0, -1)), ("left", (-1, 0)),
                                                       ("below", (0, 1)))}
        npins = len({pin.num for pos, d, pin in pl.pins.values()})
        if side is None:
            if npins == 2 and len(dirs) == 2:
                side = "right" if (0, -1) in dirs else "split"
            elif npins <= 1:
                side = "right"
            else:
                side = min(("right", "above", "left", "below"), key=lambda s: (count[s], ("right", "above", "left",
                                                                                         "below").index(s)))
        if side not in ("right", "left", "above", "below", "split"):
            P.err(w, f"fields: {side!r}: right, left, above, below or split")
            side = "right"
        out = {}
        n = len(vis)
        if side in ("right", "left"):
            cy = round(((y0 + y1) / 2) / GRID) * GRID
            x = ceil_to(x1 + 0.6, GRID) if side == "right" else math.floor(round((x0 - 0.6) / GRID, 6)) * GRID
            for i, f in enumerate(vis):
                out[f] = (r4(x), r4(cy + (i - (n - 1) / 2) * PIN_PITCH), "left" if side == "right" else "right")
        elif side in ("above", "below"):     # boxes: left-aligned with the body; 2-pin parts: centred
            xa, ja = (r4((gx0 + gx1) / 2), "center") if npins <= 2 else (r4(gx0), "left")
            for i, f in enumerate(vis):
                out[f] = (xa, r4(y0 - 1.27 - (n - 1 - i) * PIN_PITCH) if side == "above" else
                          r4(y1 + 1.27 + i * PIN_PITCH), ja)
        else:  # split: reference above, the rest below, centred
            cx = (gx0 + gx1) / 2
            for i, f in enumerate(vis):
                out[f] = (r4(cx), r4(y0 - 1.27) if i == 0 else r4(y1 + 1.27 + (i - 1) * PIN_PITCH), "center")
        fa = {}
        for f, v in (e.get("field_at") or {}).items():
            if f not in known:
                P.err(w, f"field_at: field {f} unknown")
                continue
            if isinstance(v, list) and v and v[0] == "__mm":
                base, d, rest = v[1], v[2], v[3:]
                xy = (length(base[0], w, P) + d[0], length(base[1], w, P) + d[1])
            elif isinstance(v, list) and len(v) in (2, 3):
                xy, rest = (length(v[0], w, P), length(v[1], w, P)), v[2:]
            else:
                P.err(w, f"field_at {f}: [x, y] or [x, y, justify]")
                continue
            j = str(rest[0]) if rest else "left"
            if j not in ("left", "right", "center"):
                P.err(w, f"field_at {f}: justify left, right or center")
                j = "left"
            fa[f] = (r4(xy[0]), r4(xy[1]), j)
            if f in hide:
                P.err(w, f"field {f} is both hidden and placed")
        pinned = None         # a shown field after Reference / Value follows the field placed by hand before it
        for f in vis:
            if f in fa:
                out[f] = pinned = fa[f]
            elif pinned is not None and f not in ("Reference", "Value"):
                out[f] = pinned = (pinned[0], r4(pinned[1] + PIN_PITCH), pinned[2])
            else:
                pinned = None
        for f, v in fa.items():
            out[f] = v
        pl.fields = out

    # ---------------------------------------------------------------------------------------------- pad maps
    def _padmap(self, e, sh: Sheet):
        """A pad map (`padmaps:` item): the physical arrangement of a part's lands, drawn from the board's own
        footprint and the part's rot / side (the geometry of the PCB build, decisions.Design.place) as seen from
        `view` (bottom = the board turned over: top view mirrored left <-> right), scaled by `scale` (sheet mm per
        board mm): every pad's outline, its number inside, its name outside the field (top row above, bottom row
        below; or left / right of a field of 1-2 columns), a pin-1 dot, a title, a frame whose top-left = `at`.
        Sheet graphics and texts only (no symbol: nothing in the BOM / netlist / parity), one KiCad group."""
        P, w = self.P, e["_where"]
        ref = str(e["ref"])
        D = self.B.D
        part = self.B.parts.get(ref)
        if part is None:
            P.err(w, f"padmaps: {ref} is not a part of {self.board}")
            return None
        fp = D.footprints.get(part.get("fp")) or {}
        pads = [pd for pd in fp.get("pads") or [] if isinstance(pd, dict) and pd.get("at") is not None]
        if not pads:
            P.err(w, f"padmaps: {ref}'s land {part.get('fp')} has no pads")
            return None
        at = self.pt(e["at"], w, sh, {}, allow_pin=False)
        if at is None:
            return None
        if not any(pl.ref == ref for pl in sh.placed):
            P.warn(w, f"padmaps: {ref} has no unit on sheet {sh.id} (a pad map goes beside its symbol)")
        side = str(part.get("side", "top"))
        view = str(e.get("view") or side)
        if view not in ("top", "bottom"):
            P.err(w, f"padmaps {ref}: view {view!r}: top or bottom")
            view = side
        L, mpu = D.L, D.b.mm_per_unit
        pat, prot = part.get("_at") or (0.0, 0.0), float(part.get("rot", 0) or 0)
        sx = -1.0 if view == "bottom" else 1.0

        def board_mm(pd, q):          # pad-local point (board units) -> view (mm, x right, y down)
            r = math.radians(float(pd.get("rot", 0) or 0))
            c, s = math.cos(r), math.sin(r)
            x, y = q
            lx, ly = x * c + y * s, -x * s + y * c                     # the pad's own turn (KiCad: CCW)
            b = D.place((L(pd["at"][0]) + lx, L(pd["at"][1]) + ly), pat, prot, side)
            return (sx * b[0] * mpu, b[1] * mpu)

        try:
            centres = [board_mm(pd, (0.0, 0.0)) for pd in pads]
        except (TypeError, ValueError, IndexError) as ex:
            P.err(w, f"padmaps {ref}: pad geometry not readable ({ex})")
            return None
        dist = [math.hypot(a[0] - b[0], a[1] - b[1]) for i, a in enumerate(centres) for b in centres[i + 1:]]
        dist = [d for d in dist if d > 1e-3]
        pitch = min(dist) if dist else None
        scale = e.get("scale")
        if scale is not None and (isinstance(scale, bool) or not isinstance(scale, (int, float)) or scale <= 0):
            P.err(w, f"padmaps {ref}: scale {scale!r}: a number > 0 (sheet mm per board mm)")
            scale = None
        if scale is None:             # pitch >= 300 mil on the sheet: whole multiples
            ref_len = pitch or max(1e-3, max(self._pad_size(pd, L)[0] * mpu for pd in pads))
            scale = float(max(1, math.ceil(7.62 / ref_len - 0.05)))   # 0.05: a pitch measured 49.9 mil stays x 6
        scale = float(scale)
        cx0 = (min(c[0] for c in centres) + max(c[0] for c in centres)) / 2
        cy0 = (min(c[1] for c in centres) + max(c[1] for c in centres)) / 2

        def T(pd, q):                 # pad-local point -> map point (sheet mm, field centre = 0, 0)
            b = board_mm(pd, q)
            return (scale * (b[0] - cx0), scale * (b[1] - cy0))

        # names: names: > the PCB net (no /sheet/ path) > "nc"
        given = e.get("names") or {}
        if not isinstance(given, dict):
            P.err(w, f"padmaps {ref}: names: a mapping {{pad: text}}")
            given = {}
        given = {str(k): str(v) for k, v in given.items()}
        nums = [str(pd["num"]) for pd in pads]
        for k in given:
            if k not in nums:
                P.err(w, f"padmaps {ref}: names: {ref} has no pad {k}")
        names = {}
        for n in nums:
            if n in given:
                names[n] = given[n]
                continue
            net = self.B.pad_net.get(f"{ref}.{n}")
            if net in (None, ""):
                names[n] = "nc"
            elif net.startswith(("Net-(", "unconnected-(")):
                P.err(w, f"padmaps {ref}: pad {n} is on the unlabelled net {net}: give its name in names: {{{n}: ...}}")
                names[n] = "?"
            else:
                names[n] = net.rsplit("/", 1)[-1] if net.startswith("/") else net
        # pads: outlines on the map, their boxes
        gfx, texts, boxes = [], [], []
        pinfo = []
        for pd, n in zip(pads, nums):
            prims = []
            for pr in self._pad_outline(pd, L):
                if pr[0] == "circle":
                    c = T(pd, pr[1])
                    prims.append(("circle", c, pr[2] * mpu * scale))
                elif pr[0] == "arc":
                    prims.append(("arc",) + tuple(T(pd, q) for q in pr[1:]))
                else:
                    prims.append(("poly", [T(pd, q) for q in pr[1]], pr[2]))
            pts = []
            for pr in prims:
                if pr[0] == "circle":
                    pts += [(pr[1][0] - pr[2], pr[1][1] - pr[2]), (pr[1][0] + pr[2], pr[1][1] + pr[2])]
                elif pr[0] == "arc":
                    pts += arc_points(*pr[1:])
                else:
                    pts += pr[1]
            if len(prims) == 1 and prims[0][0] == "poly" and len(prims[0][1]) == 4 and prims[0][2]:
                q = prims[0][1]          # an axis-aligned rectangle -> KiCad's rectangle
                xs, ys = sorted({round(p[0], 4) for p in q}), sorted({round(p[1], 4) for p in q})
                if len(xs) == 2 and len(ys) == 2:
                    prims = [("rect", (xs[0], ys[0]), (xs[1], ys[1]))]
            gfx += prims
            bx = rect_of(pts)
            boxes.append(bx)
            c = T(pd, (0.0, 0.0))
            pinfo.append((n, c, bx))
            texts.append({"text": n, "at": c, "rot": 0, "justify": None})
        # names outside the field: rows (1-2) above / below, else columns (1-2) left / right
        GAP, R1 = 1.27, 0.635
        rows = {}
        for n, c, bx in pinfo:
            rows.setdefault(round(c[1], 2), []).append((n, c, bx))
        cols = {}
        for n, c, bx in pinfo:
            cols.setdefault(round(c[0], 2), []).append((n, c, bx))
        th = TEXT
        nrot = e.get("names_rot")
        if nrot not in (None, 0, 90):
            P.err(w, f"padmaps {ref}: names_rot {nrot!r}: 0 (horizontal) or 90 (reading upwards)")
            nrot = None
        if len(rows) <= 2:
            mode = "rows"
            if nrot is None:          # horizontal when every name fits between its row neighbours
                nrot = 0
                for ys, row in rows.items():
                    xs = sorted(c[0] for _, c, _ in row)
                    sp = min((b - a for a, b in zip(xs, xs[1:])), default=None)
                    if sp is not None and any(kicad_text_w(names[n], th) + GAP > sp for n, _, _ in row):
                        nrot = 90
            ykeys = sorted(rows)
            for k, ys in enumerate(ykeys):
                row = rows[ys]
                above = k == 0
                if above:
                    ya = min(bx[1] for _, _, bx in row) - GAP
                else:
                    ya = max(bx[3] for _, _, bx in row) + GAP
                for n, c, bx in row:
                    tw = kicad_text_w(names[n], th)
                    if nrot == 90:
                        texts.append({"text": names[n], "at": (c[0], ya), "rot": 90,
                                      "justify": "left" if above else "right"})
                        boxes.append((c[0] - th / 2, ya - tw, c[0] + th / 2, ya) if above else
                                     (c[0] - th / 2, ya, c[0] + th / 2, ya + tw))
                    else:
                        texts.append({"text": names[n], "at": (c[0], ya), "rot": 0,
                                      "justify": "bottom" if above else "top"})
                        boxes.append((c[0] - tw / 2, ya - th, c[0] + tw / 2, ya) if above else
                                     (c[0] - tw / 2, ya, c[0] + tw / 2, ya + th))
        elif len(cols) <= 2:
            mode = "cols"
            if nrot == 90:
                P.err(w, f"padmaps {ref}: names_rot 90 only for a field of 1-2 rows (names above / below)")
            xkeys = sorted(cols)
            for k, xs in enumerate(xkeys):
                col = cols[xs]
                right = k == len(xkeys) - 1
                xa = max(bx[2] for _, _, bx in col) + GAP if right else min(bx[0] for _, _, bx in col) - GAP
                for n, c, bx in col:
                    tw = kicad_text_w(names[n], th)
                    texts.append({"text": names[n], "at": (xa, c[1]), "rot": 0, "justify": "left" if right else "right"})
                    boxes.append((xa, c[1] - th / 2, xa + tw, c[1] + th / 2) if right else
                                 (xa - tw, c[1] - th / 2, xa, c[1] + th / 2))
        else:
            P.err(w, f"padmaps {ref}: {len(rows)} rows and {len(cols)} columns of pads: the names fit outside a "
                     "field of 1-2 rows or 1-2 columns only")
            return None
        # pin-1 mark: a dot beside pad 1, away from the field's centre (rows: left / right; columns: above / below)
        n1 = "1" if "1" in nums else sorted(nums, key=lambda s: (len(s), s))[0]
        _, c1, b1 = next(p for p in pinfo if p[0] == n1)
        if mode == "rows":
            d = (1 if c1[0] >= 0 else -1, 0)
        else:
            d = (0, 1 if c1[1] > 0 else -1)
        RD = 0.508                    # the dot: 40 mil across, 25 mil clear of pad 1
        if d[0]:
            dot = (b1[2] + R1 + RD if d[0] > 0 else b1[0] - R1 - RD, c1[1])
        else:
            dot = (c1[0], b1[3] + R1 + RD if d[1] > 0 else b1[1] - R1 - RD)
        gfx.append(("dot", dot, RD))
        boxes.append((dot[0] - RD, dot[1] - RD, dot[0] + RD, dot[1] + RD))
        # title and frame (top-left = at; the content centred under the title, 100 mil margins; size in 100 mil)
        pitch_mm = round(pitch, 2) if pitch else None
        title = e.get("title")
        title_default = title is None
        if title_default:
            title = f"{{ref}} pads, {view} view" + (f", {pitch_mm:g} mm pitch" if pitch_mm else "")
        title = str(title)
        cb = rect_of([(b[0], b[1]) for b in boxes] + [(b[2], b[3]) for b in boxes])
        tw = kicad_text_w(title.replace("{ref}", ref), TEXT)
        W = ceil_to(max(cb[2] - cb[0] + 2 * 2.54, tw + 2 * 1.27), 2.54)
        H = ceil_to(5.08 + cb[3] - cb[1] + 2.54, 2.54)
        ox = at[0] + W / 2 - (cb[0] + cb[2]) / 2
        oy = at[1] + 5.08 - cb[1] + (H - (5.08 + cb[3] - cb[1] + 2.54)) / 2   # the rounding's slack: half above

        def mv(p):
            return (r4(p[0] + ox), r4(p[1] + oy))
        out_g = [("frame", at, (r4(at[0] + W), r4(at[1] + H)))]
        for g in gfx:
            if g[0] == "rect":
                out_g.append(("rect", mv(g[1]), mv(g[2])))
            elif g[0] in ("circle", "dot"):
                out_g.append((g[0], mv(g[1]), r4(g[2])))
            elif g[0] == "arc":
                out_g.append(("arc", mv(g[1]), mv(g[2]), mv(g[3])))
            else:
                out_g.append(("poly", [mv(p) for p in g[1]], g[2]))
        out_t = [{"text": title, "at": (r4(at[0] + 1.27), r4(at[1] + 2.54)), "rot": 0, "justify": "left bottom"}]
        out_t += [dict(t, at=mv(t["at"])) for t in texts]
        frame = (at[0], at[1], r4(at[0] + W), r4(at[1] + H))
        P.info.append(f"{rel(sh.content_path)}: pad map {ref} ({view} view, scale {scale:g}): frame [{mil(frame[0])}, "
                      f"{mil(frame[1])}] - [{mil(frame[2])}, {mil(frame[3])}] mil")
        return {"ref": ref, "where": w, "frame": frame, "gfx": out_g, "texts": out_t, "title_default": title_default}

    # a table's measures (mil): cell padding left / right, row height, the cell text's anchor below the row's top
    # (bottom-justified 50 mil text: caps 59-109 mil down a 150 mil row, descenders inside), the frame's inset (also
    # under the last legend line, as style 7.2), the title's room above the grid, the legend's line pitch (150 mil as
    # the grid's rows: the legend's lines run to 170 characters and wrap, they are no 7.2 notes; D1: the board_id
    # legend's 9 lines fit above the title block only so). The grid's rows run 25 mil off the 50 mil grid so that
    # every text anchor is on it (as `texts:`)
    TB_PAD, TB_ROW, TB_BASE, TB_INSET, TB_TOP, TB_LINE = 50, 150, 125, 200, 275, 150
    TB_OWN_PEN = 0.3048          # mm: the own row's box (the grid: KiCad's default line)
    TB_BOLD = 0.3048             # mm: a bold text is this much wider than kicad_text_w (kicad-cli's SVG textLength,
                                 # measured on the board_id cells, D1 2026-12-19); every cell is sized as if bold, so
                                 # the columns are the same whichever row is the own row

    def _table(self, e, sh: Sheet):
        """A table (`tables:` item) from the shared file schematic_common/tables/<table>.yaml: its own dashed block
        frame (title = the file's `title`, style 1.3) whose top-left = `at`; inside, 275 mil below the frame's top and
        200 mil in, the grid (sheet lines: KiCad's default width) with the header row (bold) and one row per `rows`
        entry; the row whose `key` = `own` bold with a box around it; under the grid the legend, one paragraph per
        line (wrapped at a space where wider than `wrap` mil), 150 mil apart. Column width = the widest text of the
        column (kicad_text_w, the measured KiCad advances, + the bold's extra width) + 50 mil each side, in 50 mil
        steps: no text crosses a grid line, and the columns are the same whichever row is `own`. The cells and the
        legend are ordinary sheet texts (50 mil; the site's search, the lint), all of it one KiCad group
        "Table <name>". Nothing in the BOM, netlist or parity."""
        P, w = self.P, e["_where"]
        name = str(e["table"])
        if not re.fullmatch(r"[A-Za-z0-9_\-]+", name):
            P.err(w, f"table {name!r}: a file name (letters, digits, _ -)")
            return None
        tp = TABLE_DIR / f"{name}.yaml"
        if not tp.is_file():
            P.err(w, f"table {name}: {rel(tp)} not found")
            return None
        spec = load_yaml(tp, P)
        if not isinstance(spec, dict):
            P.err(rel(tp), "expected a mapping (title, header, rows, legend)")
            return None
        check_keys(spec, {"title", "header", "rows"}, {"legend", "wrap", "note"}, rel(tp), P)
        header = spec.get("header")
        if not (isinstance(header, list) and header and all(isinstance(h, (str, int, float)) for h in header)):
            P.err(rel(tp), "header: a list of column titles")
            return None
        header = [str(h) for h in header]
        ncol = len(header)
        rows, keys = [], set()
        for i, r in enumerate(spec.get("rows") or []):
            rw = f"{rel(tp)} rows {i + 1}"
            if not isinstance(r, dict):
                P.err(rw, "not a mapping {key, cells}")
                continue
            check_keys(r, {"key", "cells"}, {"note"}, rw, P)
            cells = r.get("cells")
            if not (isinstance(cells, list) and len(cells) == ncol):
                P.err(rw, f"cells: a list of {ncol} texts (one per header column)")
                continue
            k = str(r.get("key"))
            if k in keys:
                P.err(rw, f"key {k} twice")
            keys.add(k)
            rows.append((k, [str(c) for c in cells]))
        if not rows:
            P.err(rel(tp), "rows: none")
            return None
        legend = spec.get("legend") or []
        if not (isinstance(legend, list) and all(isinstance(x, str) for x in legend)):
            P.err(rel(tp), "legend: a list of paragraphs (texts)")
            legend = []
        own = e.get("own")
        if own is not None and str(own) not in keys:
            P.err(w, f"table {name}: own {own!r} is no row key ({', '.join(k for k, _ in rows)})")
        own = None if own is None else str(own)
        wrap = e.get("wrap", spec.get("wrap"))
        if wrap is not None and (isinstance(wrap, bool) or not isinstance(wrap, (int, float)) or wrap <= 0):
            P.err(w, f"table {name}: wrap {wrap!r}: the legend's width in mil")
            wrap = None
        at = self.pt(e["at"], w, sh, {}, allow_pin=False)       # refuses a point off the 50 mil grid
        if at is None:
            return None
        M = 0.0254                   # mm per mil
        # the legend's lines: each paragraph on one line, or wrapped at a space before `wrap`
        lines = []
        for para in legend:
            words, cur = para.split(), ""
            for wd in words:
                nxt = f"{cur} {wd}" if cur else wd
                if cur and wrap is not None and kicad_text_w(nxt) > wrap * M:
                    lines.append(cur)
                    cur = wd
                else:
                    cur = nxt
            if cur:
                lines.append(cur)
        for ln in lines:
            if wrap is not None and kicad_text_w(ln) > wrap * M:
                P.err(w, f"table {name}: legend word(s) wider than wrap {wrap} mil: {ln[:40]}...")
        # the grid
        texts_of = [[header[c]] + [r[1][c] for r in rows] for c in range(ncol)]
        cw = [ceil_to(max(kicad_text_w(t) for t in col) + self.TB_BOLD + 2 * self.TB_PAD * M, 50 * M)
              for col in texts_of]
        gx = r4(at[0] + self.TB_INSET * M)
        gy = r4(at[1] + self.TB_TOP * M)
        xs = [gx]
        for c in cw:
            xs.append(r4(xs[-1] + c))
        nrow = 1 + len(rows)
        ys = [r4(gy + i * self.TB_ROW * M) for i in range(nrow + 1)]
        gfx = [("line", (xs[0], y), (xs[-1], y)) for y in ys] + [("line", (x, ys[0]), (x, ys[-1])) for x in xs]
        texts = []
        for ri in range(nrow):
            bold = ri == 0 or rows[ri - 1][0] == own
            for c in range(ncol):
                t = header[c] if ri == 0 else rows[ri - 1][1][c]
                if t.strip():
                    texts.append({"text": t, "at": (r4(xs[c] + self.TB_PAD * M), r4(ys[ri] + self.TB_BASE * M)),
                                  "bold": bold})
            if ri and rows[ri - 1][0] == own:
                gfx.append(("own", (xs[0], ys[ri]), (xs[-1], ys[ri + 1])))
        ly = r4(ceil_to(ys[-1] - at[1] + self.TB_LINE * M, 50 * M) + at[1] - self.TB_LINE * M)   # 1st line on the grid
        for i, ln in enumerate(lines):
            texts.append({"text": ln, "at": (gx, r4(ly + (i + 1) * self.TB_LINE * M)), "bold": False})
        # the frame: around the grid and the legend, 200 mil margins, in 100 mil steps
        width = max([xs[-1] - gx] + [kicad_text_w(ln) for ln in lines])
        W = ceil_to(width + 2 * self.TB_INSET * M, 100 * M)
        bottom = (ly + len(lines) * self.TB_LINE * M) if lines else ly
        H = ceil_to(bottom - at[1] + self.TB_INSET * M, 50 * M)
        frame = (at[0], at[1], r4(at[0] + W), r4(at[1] + H))
        P.info.append(f"{rel(sh.content_path)}: table {name} (own {own}): frame [{mil(frame[0])}, {mil(frame[1])}] - "
                      f"[{mil(frame[2])}, {mil(frame[3])}] mil; columns {[mil(c) for c in cw]} mil; "
                      f"{len(lines)} legend line(s)")
        return {"name": name, "where": w, "frame": frame, "title": str(spec.get("title") or ""), "gfx": gfx,
                "texts": texts}

    @staticmethod
    def _pad_size(pd, L):
        sz = pd.get("size")
        if isinstance(sz, list) and len(sz) == 2:
            return (L(sz[0]), L(sz[1]))
        return (L(sz), L(sz))

    def _pad_outline(self, pd, L):
        """A pad's outline in its own frame (board units, y down): [("circle", c, r) | ("arc", start, mid, end) |
        ("poly", [points], closed)] for KiCad's pad shapes (oval = a stadium, roundrect = arcs at the corners)."""
        wv, hv = self._pad_size(pd, L)
        shape = str(pd.get("shape"))
        x, y = wv / 2, hv / 2
        if shape == "circle" or (shape == "oval" and abs(wv - hv) < 1e-9):
            return [("circle", (0.0, 0.0), x)]
        if shape == "oval":
            if wv > hv:
                r, a = y, x - y
                return [("poly", [(-a, -r), (a, -r)], False), ("arc", (a, -r), (x, 0.0), (a, r)),
                        ("poly", [(a, r), (-a, r)], False), ("arc", (-a, r), (-x, 0.0), (-a, -r))]
            r, a = x, y - x
            return [("poly", [(r, -a), (r, a)], False), ("arc", (r, a), (0.0, y), (-r, a)),
                    ("poly", [(-r, a), (-r, -a)], False), ("arc", (-r, -a), (0.0, -y), (r, -a))]
        if shape == "roundrect" and float(L(pd.get("r", 0) or 0)) > 0:
            r = min(float(L(pd["r"])), x, y)
            k = r * (1 - 1 / math.sqrt(2))
            return [("poly", [(-x + r, -y), (x - r, -y)], False), ("arc", (x - r, -y), (x - k, -y + k), (x, -y + r)),
                    ("poly", [(x, -y + r), (x, y - r)], False), ("arc", (x, y - r), (x - k, y - k), (x - r, y)),
                    ("poly", [(x - r, y), (-x + r, y)], False), ("arc", (-x + r, y), (-x + k, y - k), (-x, y - r)),
                    ("poly", [(-x, y - r), (-x, -y + r)], False), ("arc", (-x, -y + r), (-x + k, -y + k), (-x + r, -y))]
        if shape == "chamfrect" and float(L(pd.get("chamfer", 0) or 0)) > 0:
            c = min(float(L(pd["chamfer"])), x, y)
            corners = {str(s) for s in pd.get("corners") or []}
            pts = []
            for cx, cy, nm, d1, d2 in ((-x, -y, "tl", (0, c), (c, 0)), (x, -y, "tr", (-c, 0), (0, c)),
                                       (x, y, "br", (0, -c), (-c, 0)), (-x, y, "bl", (c, 0), (0, -c))):
                pts += [(cx + d1[0], cy + d1[1]), (cx + d2[0], cy + d2[1])] if nm in corners else [(cx, cy)]
            return [("poly", pts, True)]
        if shape == "custom" and pd.get("pts"):
            return [("poly", [(float(L(q[0])), float(L(q[1]))) for q in pd["pts"]], True)]
        return [("poly", [(-x, -y), (x, -y), (x, y), (-x, y)], True)]

    # ---------------------------------------------------------------------------------------------- checks
    def _check_hierarchy(self):
        P = self.P
        for sh in self.sheets:
            for c in sh.children:
                child = c["sheet"]
                names = {sp["name"] for sp in c["pins"]}
                for sp in c["pins"]:
                    if sp["name"] not in child.hier_labels:
                        P.err(sp["where"], f"sheet pin {sp['name']} has no hierarchical label on sheet {child.id}")
                for nm, ws in child.hier_labels.items():
                    if nm not in names:
                        P.err(ws[0], f"hierarchical label {nm} has no sheet pin on {child.id}'s sheet symbol")
            if sh.id != "root" and sh.hier_labels and not any(c["sheet"] is sh for s in self.sheets
                                                                  for c in s.children):
                P.err(sh.where, "has hierarchical labels but no sheet symbol")

    def _check_board(self):
        P = self.P
        placed = {}
        for sh in self.sheets:
            for pl in sh.placed:
                key = (pl.ref, pl.unit)
                if key in placed:
                    P.err(pl.where, f"{pl.ref} unit {pl.unit} placed twice (also {placed[key]})")
                placed[key] = pl.where
        placed_refs = {r for (r, u) in placed}
        for ref, iss in self.sym_issues.items():
            for w, m in iss:
                (P.err if ref in placed_refs else P.warn)(w, m + ("" if ref in placed_refs else " (not placed)"))
        for ref, sym in self.symbol_of.items():
            if sym == "none":
                continue
            ls = self.lib.get(sym)
            if ls is None:
                continue
            got = {u for (r, u) in placed if r == ref}
            if not got:
                P.warn(rel(self.dir), f"{ref} ({sym}) is not placed on any sheet")
            elif got != ls.units:
                P.warn(rel(self.dir), f"{ref}: units {sorted(ls.units - got)} not placed")


# ========================================================================================================= emission
def emit_field(name, value, xy, just, pl: Placed, hide=False, size=TEXT, show_name=False):
    """A placed symbol's property: rendered horizontal place -> KiCad's stored angle / justification. show_name:
    KiCad prints "<name>: <value>" (SHOW_NAME fields)."""
    ang = 90 if pl.rot in (90, 270) else 0
    j = just
    if j in ("left", "right") and field_invert(pl.rot, pl.mirror):
        j = "right" if j == "left" else "left"
    return S("property", name, str(value), S("at", r4(xy[0]), r4(xy[1]), ang),
             S("show_name", Sym("yes" if show_name else "no")),
             S("do_not_autoplace", Sym("no")), *([S("hide", Sym("yes"))] if hide else []),
             eff(size, None if j == "center" else j))


class Ctx:
    """Emission context: project name, the sheet's instance path, ref prefix, net renames, #PWR counter."""

    def __init__(self, project, ref_prefix="", net_map=None):
        self.project, self.ref_prefix, self.net_map = project, ref_prefix, net_map or {}
        self.pwr = 0
        self.flg = 0
        self.gpages = None          # global label name -> pages holding it (the whole project; global_pages)


def global_pages(dr, net_map, page_off, into):
    """{shown global label name: {project page numbers}} of one drawing, added to `into` (KiCad's intersheet
    references list the other pages holding a global label of the same name; power symbols do not count)."""
    for sh in dr.sheets:
        for lb in sh.labels:
            if lb["kind"] == "global_label":
                into.setdefault(net_map.get(lb["net"], lb["net"]), set()).add(sh.page + page_off)
    return into


def emit_symbol(pl: Placed, ctx: Ctx, inst_path, B: BoardData, board):
    value, ds, descr, extra, dnp = B.fields(pl.ref)
    ref = ctx.ref_prefix + pl.ref
    u = sch_ids.symbol_uuid(board, pl.ref, pl.unit)
    item = S("symbol", S("lib_id", pl.ls.lib_id), S("at", pl.at[0], pl.at[1], pl.rot))
    if pl.mirror:
        item.append(S("mirror", Sym(pl.mirror)))
    item += [S("unit", pl.unit), S("body_style", 1), S("exclude_from_sim", Sym("no")),
             S("in_bom", Sym("no" if dnp else "yes")), S("on_board", Sym("yes")),
             S("in_pos_files", Sym("no" if dnp else "yes")), S("dnp", Sym("yes" if dnp else "no")), S("uuid", u)]
    vals = {"Reference": ref, "Value": value, "Footprint": B.fpid.get(pl.ref, ""), "Datasheet": ds,
            "Description": descr}
    vals.update(dict(extra))
    for name in ["Reference", "Value", "Footprint", "Datasheet", "Description"] + [nm for nm, _ in extra]:
        f = pl.fields.get(name)
        sn = name in SHOW_NAME          # also where hidden: shown later in KiCad, it still reads with its name
        if f:
            item.append(emit_field(name, vals[name], f[:2], f[2], pl, show_name=sn))
        else:
            item.append(emit_field(name, vals[name], pl.at, "left", pl, hide=True, show_name=sn))
    done = set()
    for n, (pos, d, pin) in pl.pins.items():
        if pin.num in done:
            continue
        done.add(pin.num)
        item.append(S("pin", pin.num, S("uuid", sch_ids.uid(f"{u}/pin/{pin.num}"))))
    item.append(S("instances", S("project", ctx.project, S("path", inst_path, S("reference", ref),
                                                               S("unit", pl.unit)))))
    return item


def emit_power(q, ctx: Ctx, inst_path, key, flag=False):
    ls: LibSym = q["ls"]
    if flag:
        ctx.flg += 1
        ref = f"#FLG{ctx.flg:04d}"
        value = "PWR_FLAG"
    else:
        ctx.pwr += 1
        ref = f"#PWR{ctx.pwr:04d}"
        value = ctx.net_map.get(q["net"], q["net"])
    at, rot = q["at"], q["rot"]
    pl = Placed(ref, 1, ls, at, rot, None, q["where"])
    vf = ls.fields.get("Value")
    vat = find(vf, "at") if vf else None
    lv = (float(vat[1]), float(vat[2])) if vat else (0.0, 3.81)
    vp = xform(lv[0], lv[1], at, rot, None)
    d = (vp[0] - at[0], vp[1] - at[1])
    if abs(d[0]) > abs(d[1]):                     # pointing sideways: text beyond the tip, justified away
        just = "left" if d[0] > 0 else "right"
        vp = (r4(at[0] + (abs(d[0]) - 0.635) * (1 if d[0] > 0 else -1)), at[1])
    else:
        just = "center"
    u = sch_ids.uid(key)
    item = S("symbol", S("lib_id", ls.lib_id), S("at", at[0], at[1], rot), S("unit", 1), S("body_style", 1),
             S("exclude_from_sim", Sym("no")), S("in_bom", Sym("yes")), S("on_board", Sym("yes")),
             S("in_pos_files", Sym("yes")), S("dnp", Sym("no")), S("uuid", u),
             emit_field("Reference", ref, at, "center", pl, hide=True),
             emit_field("Value", value, vp, just, pl),
             emit_field("Footprint", "", at, "center", pl, hide=True),
             emit_field("Datasheet", "", at, "center", pl, hide=True),
             emit_field("Description", "", at, "center", pl, hide=True))
    for p in ls.pins:
        item.append(S("pin", p.num, S("uuid", sch_ids.uid(f"{u}/pin/{p.num}"))))
    item.append(S("instances", S("project", ctx.project, S("path", inst_path, S("reference", ref),
                                                               S("unit", 1)))))
    return item


def emit_label(lb, ctx: Ctx, key):
    name = ctx.net_map.get(lb["net"], lb["net"]) if lb["kind"] == "global_label" else lb["net"]
    at, ang, size = lb["at"], lb["angle"], lb["size"]
    u = sch_ids.uid(key)
    if lb["kind"] == "label":
        j = "left bottom" if ang in (0, 90) else "right bottom"
        return S("label", name, S("at", at[0], at[1], ang), S("fields_autoplaced", Sym("yes")), eff(size, j),
                 S("uuid", u))
    j = "left" if ang in (0, 90) else "right"
    it = S(lb["kind"], name, S("shape", Sym(lb["shape"])), S("at", at[0], at[1], ang),
           S("fields_autoplaced", Sym("yes")), eff(size, j), S("uuid", u))
    if lb["kind"] == "global_label":
        # shown by the project setting (SCH_DRAWING, written by write_project), not by this field's hide flag;
        # a name on no other page gets an empty field (KiCad would draw "[]"), when ISR_BLANK_LONE
        fx, fy, fa, fj = intersheet_ref_at(at, ang, name, size, lb["shape"])
        lone = ISR_BLANK_LONE and ctx.gpages is not None and len(ctx.gpages.get(name, ())) < 2
        it.append(S("property", "Intersheetrefs", "" if lone else "${INTERSHEET_REFS}", S("at", fx, fy, fa),
                    eff(size, fj, hide=True)))
    return it


def sheet_items(dr: Drawing, sh: Sheet, ctx: Ctx, inst_path: str, child_paths: dict, board: str):
    """Every item of one sheet (no header)."""
    B = dr.B
    items = []
    for pl in sh.placed:
        items.append(emit_symbol(pl, ctx, inst_path, B, board))
    for i, q in enumerate(sh.power):
        items.append(emit_power(q, ctx, inst_path, f"{board}/{sh.id}/power/{i}/{K(q['at'])}"))
    for i, q in enumerate(sh.flags):
        items.append(emit_power(q, ctx, inst_path, f"{board}/{sh.id}/flag/{i}/{K(q['at'])}", flag=True))
    for i, (a, b, w) in enumerate(sh.wires):
        items.append(S("wire", S("pts", S("xy", a[0], a[1]), S("xy", b[0], b[1])),
                       S("stroke", S("width", 0), S("type", Sym("default"))),
                       S("uuid", sch_ids.uid(f"{board}/{sh.id}/wire/{i}/{K(a)}/{K(b)}"))))
    for p in sh.junctions:
        items.append(S("junction", S("at", p[0], p[1]), S("diameter", 0), S("color", 0, 0, 0, 0),
                       S("uuid", sch_ids.uid(f"{board}/{sh.id}/junction/{K(p)}"))))
    for p in sh.ncs:
        items.append(S("no_connect", S("at", p[0], p[1]), S("uuid", sch_ids.uid(f"{board}/{sh.id}/nc/{K(p)}"))))
    for i, lb in enumerate(sh.labels):
        items.append(emit_label(lb, ctx, f"{board}/{sh.id}/label/{i}/{lb['net']}/{K(lb['at'])}"))
    for i, t in enumerate(sh.texts):
        j = {"left": "left bottom", "right": "right bottom", "center": "bottom"}[t["justify"]]
        items.append(S("text", t["text"], S("exclude_from_sim", Sym("no")), S("at", t["at"][0], t["at"][1], t["rot"]),
                       eff(t["size"], j, bold=t["bold"]), S("uuid", sch_ids.uid(f"{board}/{sh.id}/text/{i}"))))
    for i, f in enumerate(sh.frames):
        (x, y), (w, h) = f["at"], f["size"]
        items.append(S("rectangle", S("start", x, y), S("end", r4(x + w), r4(y + h)),
                       S("stroke", S("width", 0.254), S("type", Sym("dash"))), S("fill", S("type", Sym("none"))),
                       S("uuid", sch_ids.uid(f"{board}/{sh.id}/frame/{i}"))))
        if f["title"]:
            items.append(S("text", f["title"], S("exclude_from_sim", Sym("no")), S("at", r4(x + 1.27), r4(y + 2.54), 0),
                           eff(1.524, "left bottom", bold=True),
                           S("uuid", sch_ids.uid(f"{board}/{sh.id}/frame/{i}/title"))))
    for i, pm in enumerate(sh.padmaps):
        items += padmap_items(pm, ctx, f"{board}/{sh.id}/padmap/{i}/{pm['ref']}")
    for i, tb in enumerate(sh.tables):
        items += table_items(tb, f"{board}/{sh.id}/table/{i}/{tb['name']}")
    for c in sh.children:
        items.append(emit_sheet_symbol(c, ctx, inst_path, child_paths[c["sheet"].id][1], child_paths[c["sheet"].id][0]))
    return items


def padmap_items(pm, ctx: Ctx, key):
    """A pad map's sheet graphics and texts + one KiCad group holding them ("Pad map J1": moved as one item)."""
    items, members = [], []

    def stroke(wd=0):
        return S("stroke", S("width", wd), S("type", Sym("default")))

    def fill(kind="none"):
        return S("fill", S("type", Sym(kind)))
    for i, g in enumerate(pm["gfx"]):
        u = sch_ids.uid(f"{key}/g/{i}")
        if g[0] in ("frame", "rect"):
            it = S("rectangle", S("start", g[1][0], g[1][1]), S("end", g[2][0], g[2][1]),
                   S("stroke", S("width", 0), S("type", Sym("solid"))) if g[0] == "frame" else stroke(0.254), fill())
        elif g[0] in ("circle", "dot"):
            it = S("circle", S("center", g[1][0], g[1][1]), S("radius", g[2]), stroke(0 if g[0] == "dot" else 0.254),
                   fill("outline" if g[0] == "dot" else "none"))
        elif g[0] == "arc":
            it = S("arc", S("start", *g[1]), S("mid", *g[2]), S("end", *g[3]), stroke(0.254), fill())
        else:
            pts = list(g[1]) + ([g[1][0]] if g[2] else [])
            it = S("polyline", S("pts", *[S("xy", p[0], p[1]) for p in pts]), stroke(0.254), fill())
        it.append(S("uuid", u))
        items.append(it)
        members.append(u)
    ref = ctx.ref_prefix + pm["ref"]
    for i, t in enumerate(pm["texts"]):
        u = sch_ids.uid(f"{key}/t/{i}")
        txt = t["text"].replace("{ref}", ref) if (i == 0 and pm["title_default"]) else t["text"]
        items.append(S("text", txt, S("exclude_from_sim", Sym("no")), S("at", t["at"][0], t["at"][1], t["rot"]),
                       eff(TEXT, t["justify"]), S("uuid", u)))
        members.append(u)
    items.append(S("group", f"Pad map {ref}", S("uuid", sch_ids.uid(f"{key}/group")), S("members", *members)))
    return items


def table_items(tb, key):
    """A table's block frame (dashed, bold title: as `frames:`), grid lines, the own row's box and its cell / legend
    texts (ordinary sheet texts, 50 mil, left-justified) + one KiCad group holding them all ("Table <name>")."""
    items, members = [], []
    (x0, y0, x1, y1) = tb["frame"]
    u = sch_ids.uid(f"{key}/frame")
    items.append(S("rectangle", S("start", x0, y0), S("end", x1, y1), S("stroke", S("width", 0.254), S("type", Sym("dash"))),
                   S("fill", S("type", Sym("none"))), S("uuid", u)))
    members.append(u)
    if tb["title"]:
        u = sch_ids.uid(f"{key}/title")
        items.append(S("text", tb["title"], S("exclude_from_sim", Sym("no")), S("at", r4(x0 + 1.27), r4(y0 + 2.54), 0),
                       eff(1.524, "left bottom", bold=True), S("uuid", u)))
        members.append(u)
    for i, g in enumerate(tb["gfx"]):
        u = sch_ids.uid(f"{key}/g/{i}")
        if g[0] == "own":
            it = S("rectangle", S("start", *g[1]), S("end", *g[2]),
                   S("stroke", S("width", Drawing.TB_OWN_PEN), S("type", Sym("solid"))), S("fill", S("type", Sym("none"))))
        else:
            it = S("polyline", S("pts", S("xy", *g[1]), S("xy", *g[2])),
                   S("stroke", S("width", 0), S("type", Sym("solid"))), S("fill", S("type", Sym("none"))))
        it.append(S("uuid", u))
        items.append(it)
        members.append(u)
    for i, t in enumerate(tb["texts"]):
        u = sch_ids.uid(f"{key}/t/{i}")
        items.append(S("text", t["text"], S("exclude_from_sim", Sym("no")), S("at", t["at"][0], t["at"][1], 0),
                       eff(TEXT, "left bottom", bold=t["bold"]), S("uuid", u)))
        members.append(u)
    items.append(S("group", f"Table {tb['name']}", S("uuid", sch_ids.uid(f"{key}/group")), S("members", *members)))
    return items


def emit_sheet_symbol(c, ctx: Ctx, inst_path, page, suuid, name=None, fname=None):
    s = c["sheet"]
    (x, y), (w, h) = c["at"], c["size"]
    it = S("sheet", S("at", x, y), S("size", w, h), S("exclude_from_sim", Sym("no")), S("in_bom", Sym("yes")),
           S("on_board", Sym("yes")), S("dnp", Sym("no")), S("fields_autoplaced", Sym("yes")),
           S("stroke", S("width", 0.1524), S("type", Sym("solid"))), S("fill", S("color", 0, 0, 0, 0.0)),
           S("uuid", suuid),
           S("property", "Sheetname", name or s.name, S("at", x, r4(y - 0.7116), 0), S("show_name", Sym("no")),
             S("do_not_autoplace", Sym("no")), eff(TEXT, "left bottom")),
           S("property", "Sheetfile", fname or s.file, S("at", x, r4(y + h + 0.5884), 0), S("show_name", Sym("no")),
             S("do_not_autoplace", Sym("no")), eff(TEXT, "left top", hide=False)))
    for sp in c["pins"]:
        j = {180: "left", 0: "right", 90: "right", 270: "left"}[sp["side"]]
        it.append(S("pin", sp["name"], Sym(sp["shape"]), S("at", sp["at"][0], sp["at"][1], sp["side"]),
                    S("uuid", sch_ids.uid(f"{suuid}/pin/{sp['name']}")), eff(TEXT, j)))
    it.append(S("instances", S("project", ctx.project, S("path", inst_path, S("page", str(page))))))
    return it


def title_values(t: dict, title: str) -> dict:
    """A title block's values from a schematic.yaml top (or a pair root's): {title, date, rev, company, comments}.
    company: the owner's published name (tools/owner.py OWNER; the owner's decision 2026-12-13, attribution in the
    title blocks, and request 2026-12-14) unless schematic.yaml has a `company:` (an empty one leaves it out);
    comments: schematic.yaml's, the original's line, then `detail:` (a line or a list: what a short title leaves
    out, e.g. "Sensor on J3"), at most 9 (KiCad's). tools/draw.py gives the board file (.kicad_pcb) the same values
    (its root sheet's), so the PCB's page frame reads like the schematic's. title_block_problems() checks the fit."""
    v = {"title": str(title)}
    for k in ("date", "rev"):
        if t.get(k):
            v[k] = str(t[k])
    company = t.get("company", OWNER)
    if company:
        v["company"] = str(company)
    comments = [str(c) for c in (t.get("comments") or [])]
    o = t.get("original") or {}
    if o:
        bits = [f"Original: {o.get('name', '')}".strip()]
        if o.get("rev"):
            bits.append(f"rev {o['rev']}")
        if o.get("date"):
            bits.append(str(o["date"]))
        comments.append(" ".join(bits))
    det = t.get("detail") or []
    comments += [str(x) for x in ([det] if isinstance(det, str) else det)]
    v["comments"] = comments[:9]
    return v


def tb_text_w(s: str, title: bool = False) -> float:
    """A title-block line's width (mm) as kicad-cli draws it: the title row "Title: <title>" (2 mm, bold) or a
    comment / company line (1.5 mm). Fitted to kicad-cli's own text lengths in its SVG export of the 92 sheets
    (2026-12-14): the title row exact to 0.001 mm, the 1.5 mm lines to 0.5 mm (ADV's rule)."""
    if title:
        s = "Title: " + s
        return 2.0 * sum(ADV.get(c, 1.0) for c in s) + 0.04 * len(s) + 0.8
    return 1.5 * sum(ADV.get(c, 1.0) for c in s) + 0.0254 * len(s) + 0.2032


def title_block_problems(v: dict) -> list:
    """What does not fit KiCad's default title block (title_values' result): a line wider than its cell (TB_CELL less
    TB_FIT), a comment past the 4th (not drawn). The rule for titles: the board name first and a short role; the
    rest in `detail:` comment lines (2026-12-14). Used by tools/sch.py (every sheet, the pair roots), tools/draw.py
    (the board file) and tools/fab.py (the fab drawing)."""
    lim = TB_CELL - TB_FIT
    out = []
    w = tb_text_w(v["title"], True)
    if w > lim:
        out.append(f"title block: the title {v['title']!r} is {w:.1f} mm wide, its cell holds {lim:.1f} mm: shorten "
                   f"it (the board name and a short role; the rest as a `detail:` comment line)")
    for i, c in enumerate(v.get("comments") or [], 1):
        if i > TB_COMMENTS:
            out.append(f"title block: comment {i} {c!r} is not drawn (KiCad's default title block shows comments "
                       f"1-{TB_COMMENTS})")
        elif tb_text_w(c) > lim:
            out.append(f"title block: comment {i} {c!r} is {tb_text_w(c):.1f} mm wide, the cell holds {lim:.1f} mm")
    if v.get("company") and tb_text_w(v["company"]) > lim:
        out.append(f"title block: the company {v['company']!r} is wider than the cell ({lim:.1f} mm)")
    return out


def title_block(dr: Drawing, sh: Sheet):
    v = title_values(dr.top, sh.title)
    tb = S("title_block", S("title", v["title"]))
    for k in ("date", "rev", "company"):        # KiCad's order
        if v.get(k):
            tb.append(S(k, v[k]))
    for i, c in enumerate(v["comments"], 1):
        tb.append(S("comment", i, c))
    return tb


def sheet_file(dr: Drawing, sh: Sheet, file_uuid: str, items: list, root: bool, libs: dict):
    t = S("kicad_sch", S("version", SCH_VERSION), S("generator", "eeschema"), S("generator_version", "10.0"),
          S("uuid", file_uuid), S("paper", sh.paper), title_block(dr, sh),
          S("lib_symbols", *[libs[k].sx for k in sorted(libs)]))
    t += items
    if root:
        t.append(S("sheet_instances", S("path", "/", S("page", "1"))))
    t.append(S("embedded_fonts", Sym("no")))
    return dump(t) + "\n"


def board_files(dr: Drawing, project: str, ctx: Ctx, root_inst: str | None = None, root_as_child=None):
    """{file name: text} of a board's sheets. root_inst: the instance path of the board's root sheet (default
    "/<root uuid>"); root_as_child: (page offset) when the board is a sub-sheet of a pair project."""
    board = dr.board
    out = {}
    paths = {}            # sheet id -> instance path
    ruuid = sch_ids.root_uuid(board)
    paths["root"] = root_inst or f"/{ruuid}"
    page_off = root_as_child or 0
    if ctx.gpages is None:          # a board project (write_pair sets the pair's own)
        ctx.gpages = global_pages(dr, ctx.net_map, page_off, {})
    def path_of(sid):
        if sid in paths:
            return paths[sid]
        s = dr.by_id[sid]
        paths[sid] = f"{path_of(s.parent)}/{sch_ids.sheet_uuid(board, sid)}"
        return paths[sid]
    for sh in dr.sheets:
        inst = path_of(sh.id)
        child_paths = {c["sheet"].id: (sch_ids.sheet_uuid(board, c["sheet"].id), c["sheet"].page + page_off)
                       for c in sh.children}
        items = sheet_items(dr, sh, ctx, inst, child_paths, board)
        libs = dict(sh.libs)
        file_uuid = ruuid if sh.id == "root" else sch_ids.uid(f"{board}/sheetfile/{sh.id}")
        out[sh.file] = sheet_file(dr, sh, file_uuid, items, root=(sh.id == "root" and root_as_child is None),
                                  libs=libs)
    return out


# KiCad 10 project settings merged into every project this tool writes (<B>.kicad_pro, the pair project): intersheet
# references beside each global label, full form "[2,5]" = the OTHER pages holding the net (agent tx, 2026-12-04;
# without `intersheets_ref_show` KiCad hides them whatever the label's field says; prefix / suffix default to "")
SCH_DRAWING = {"intersheets_ref_show": True, "intersheets_ref_short": False, "intersheets_ref_own_page": False,
               "intersheets_ref_prefix": "[", "intersheets_ref_suffix": "]"}
ISR_BLANK_LONE = True         # a global label whose name is on no other page: no reference (else KiCad draws "[]")


def merge_sch_settings(pro: dict) -> dict:
    """SCH_DRAWING into a project's JSON (schematic.drawing); every other key is kept."""
    sch = pro.setdefault("schematic", {})
    if not isinstance(sch, dict):
        sys.exit("project file: 'schematic' is not an object")
    drawing = sch.setdefault("drawing", {})
    if not isinstance(drawing, dict):
        sys.exit("project file: 'schematic.drawing' is not an object")
    drawing.update(SCH_DRAWING)
    return pro


def write_project(path: Path):
    """Merge SCH_DRAWING into the project file `path` (created when missing; an existing file keeps every other
    key). Refuses a file that is not a JSON object rather than overwrite it."""
    pro = {}
    if path.is_file():
        txt = path.read_text(encoding="utf-8-sig")
        if txt.strip():
            try:
                pro = json.loads(txt)
            except ValueError as ex:
                sys.exit(f"{rel(path)}: not valid JSON ({ex}); not changed")
        if not isinstance(pro, dict):
            sys.exit(f"{rel(path)}: not a JSON object; not changed")
    new = json.dumps(merge_sch_settings(pro), indent=2, ensure_ascii=False) + "\n"
    if not path.is_file() or path.read_text(encoding="utf-8-sig") != new:
        tmp = path.with_name(path.name + ".tmp")
        tmp.write_text(new, encoding="utf-8")
        tmp.replace(path)


def sym_lib_table():
    return ('(sym_lib_table\n  (version 7)\n  (lib (name "family")(type "KiCad")(uri "${KIPRJMOD}/family.kicad_sym")'
            '(options "")(descr "pcb_faithful family symbols (generated by tools/sch.py from '
            'schematic_common/symbols)"))\n)\n')


# ============================================================================================================= CLI
def report(P: Problems, title):
    print(f"== {title}: {len(P.errors)} error(s), {len(P.warnings)} warning(s)")
    for e in P.errors:
        print("  ERROR", e)
    for w in P.warnings[:200]:
        print("  warn ", w)
    if len(P.warnings) > 200:
        print(f"  ... {len(P.warnings) - 200} more warnings")
    for i in P.info:
        print("  info ", i)


def out_dir(board, work):
    if work:
        if not re.fullmatch(r"[A-Za-z0-9_\-]+", work):
            sys.exit("--work NAME: letters, digits, _ or - only")
        return ROOT / "work" / board / "schematic" / work
    return paths.board_out(board)


def copy_pcb_project(board, d: Path, src: Path | None = None):
    """The PCB project beside a --work schematic (parity / netlist checks run there): the board folder or --pcb-dir."""
    src = src or paths.board_out(board)
    for nm in (f"{board}.kicad_pcb", f"{board}.kicad_pro", f"{board}.kicad_dru", "fp-lib-table"):
        if (src / nm).is_file():
            shutil.copy2(src / nm, d / nm)
    if (src / f"{board}.pretty").is_dir():
        if (d / f"{board}.pretty").exists():
            shutil.rmtree(d / f"{board}.pretty")
        shutil.copytree(src / f"{board}.pretty", d / f"{board}.pretty")


def cmd_board(a):
    P = Problems()
    lib = Library(P, a.symbol_dir or ())
    sch_dir = Path(a.sch_dir) if a.sch_dir else None
    d = out_dir(a.board, a.work)
    pcb_src = Path(a.pcb_dir) if a.pcb_dir else None
    if pcb_src is not None and (not a.work or not (pcb_src / f"{a.board}.kicad_pcb").is_file()):
        sys.exit(f"--pcb-dir: a --work build only, and a folder holding {a.board}.kicad_pcb (e.g. work/{a.board}/drafts/NAME)")
    pcb = (pcb_src or paths.board_out(a.board)) / f"{a.board}.kicad_pcb"
    dr = Drawing(a.board, P, lib, sch_dir, pcb)
    if a.pins:
        for sh in dr.sheets:
            for pl in sh.placed:
                if pl.ref in a.pins.split(","):
                    for n, (pos, dd, pin) in sorted(pl.pins.items(), key=lambda kv: (kv[1][0][1], kv[1][0][0])):
                        net = dr.B.pad_net.get(f"{pl.ref}.{n}", "-")
                        side = {(1, 0): "right", (-1, 0): "left", (0, -1): "up", (0, 1): "down"}[dd]
                        print(f"{sh.id:10} {pl.ref}.{n:5} unit {pl.unit} {pin.name:16} at [{mil(pos[0])}, "
                              f"{mil(pos[1])}] out {side:5} net {net}")
        return 0
    report(P, f"{a.board} schematic ({rel(dr.dir)})")
    if P.errors and not (a.force and a.work):
        print("NOT WRITTEN (errors above; --force writes a --work build anyway)")
        return 1
    d.mkdir(parents=True, exist_ok=True)
    if a.work:
        copy_pcb_project(a.board, d, pcb_src)
    ctx = Ctx(a.board)
    files = board_files(dr, a.board, ctx)
    for old in d.glob(f"{a.board}*.kicad_sch"):
        if old.name not in files:
            old.unlink()
    for nm, txt in files.items():
        (d / nm).write_text(txt, encoding="utf-8")
    lib.write_lib(d / "family.kicad_sym")
    (d / "sym-lib-table").write_text(sym_lib_table(), encoding="utf-8")
    write_project(d / f"{a.board}.kicad_pro")      # the PCB build's project (or its copy) + SCH_DRAWING
    n = sum(len(sh.placed) for sh in dr.sheets)
    print(f"wrote {rel(d)}: {len(files)} sheet file(s), {n} symbol units, "
          f"{sum(len(sh.wires) for sh in dr.sheets)} wires, {sum(len(sh.junctions) for sh in dr.sheets)} junctions, "
          f"{ctx.pwr} power symbols, {len(lib.family)} family symbols")
    return 1 if P.errors else 0


def kicad_netlist(sch: Path, out: Path):
    r = subprocess.run([CLI, "sch", "export", "netlist", "--format", "kicadxml", "-o", str(out), str(sch)],
                       capture_output=True, text=True)
    if r.returncode != 0 or not out.is_file():
        sys.exit(f"kicad-cli netlist export failed: {r.stdout} {r.stderr}")
    t = ET.parse(out).getroot()
    nets = {}
    for n in t.iter("net"):
        nets[n.get("name")] = sorted(f"{x.get('ref')}.{x.get('pin')}" for x in n.iter("node"))
    return nets


def cmd_names(a):
    """KiCad's net names (from its own netlist export) vs the PCB's nets.yaml -> rename map PCB name -> KiCad name."""
    P = Problems()
    board = a.board
    d = out_dir(board, a.work)
    sch = d / f"{board}.kicad_sch"
    if not sch.is_file():
        sys.exit(f"{rel(sch)} not found (draw it first)")
    wd = d if a.work else ROOT / "work" / board / "schematic"     # never write into output/
    wd.mkdir(parents=True, exist_ok=True)
    nets = kicad_netlist(sch, wd / f"{board}_names.xml")
    B = BoardData(board, Problems())
    where = {}
    for name, pads in nets.items():
        for pk in pads:
            where[pk] = name
    mapping, notes = {}, []
    for pcb_name, pads in sorted(B.nets.items()):
        got = {where.get(p) for p in pads}
        if None in got:
            notes.append(f"{pcb_name}: pads {sorted(p for p in pads if p not in where)} not in the schematic")
            got.discard(None)
        if len(got) > 1:
            notes.append(f"{pcb_name}: split over KiCad nets {sorted(got)}")
            continue
        if not got:
            continue
        kn = got.pop()
        extra = sorted(set(nets[kn]) - set(pads))
        if extra:
            notes.append(f"{pcb_name}: KiCad net {kn} also holds {extra}")
            continue
        if kn.startswith("unconnected-("):
            notes.append(f"{pcb_name}: one pad and no label in the schematic (KiCad: {kn}); give it a label")
            continue
        if kn.startswith("Net-("):
            # KiCad stores a "/" of a pin name escaped in an automatic net name (Net-(U2E-P1_1{slash}BOOT0)); the
            # netlist export shows it unescaped; the PCB must hold the stored form, else the parity check flags it
            # (orchestrator, phase 2: Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's P1_1/BOOT0 stub)
            kn = "Net-(" + kn[5:].replace("/", "{slash}")
        if kn != pcb_name:
            mapping[pcb_name] = kn
    for kn, pads in sorted(nets.items()):
        loose = [p for p in pads if p not in B.pad_net]
        if loose and (len(pads) > 1 or not kn.startswith("unconnected-(")):
            notes.append(f"KiCad net {kn} holds pads with no PCB net: {loose}")
    unnamed = sorted(v for v in mapping.values() if v.startswith("Net-("))
    out = wd / "net_names.yaml"
    lines = [f"# {board}: PCB net name -> KiCad's name in the drawn schematic ({rel(sch)}); tools/sch.py --names",
             "# KiCad's rules: global label / power symbol = NAME; local label = /<sheet path>/NAME; no label = "
             "Net-(REF-PadN)"]
    lines += [f"# PROBLEM {n}" for n in notes]
    lines += [f'"{k}": "{v}"' for k, v in mapping.items()]
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"== {board} names: {len(mapping)} PCB nets get KiCad's name ({len(unnamed)} unnamed Net-(...)), "
          f"{len(notes)} problem(s); map {rel(out)}")
    for n in notes:
        print("  PROBLEM", n)
    for k, v in mapping.items():
        print(f"  {k} -> {v}")
    return 1 if notes else 0


def pair_folder(pair, work=None, publish=False):
    """The pair project's folder and file stem. Stem = the pair name with '+' -> '_' (S304_9FPS+Mosaic_PCB604_REV_B -> S304_9FPS_Mosaic_PCB604_REV_B:
    S304_9FPS_Mosaic_PCB604_REV_B.kicad_pro / .kicad_sch); folder work/pairs/<stem>/ (--work NAME: work/pairs/<NAME>/; --publish:
    the pair folder, tools/paths.py pair_out: output/pairs/<S> + <M>/). tools/schcheck.py --pair finds the project by
    the same rule (agent tq, phase 3)."""
    stem = pair.replace("+", "_")
    if publish:
        return paths.pair_out(pair), stem
    if work:
        if not re.fullmatch(r"[A-Za-z0-9_\-]+", work):
            sys.exit("--work NAME: letters, digits, _ or - only")
        return ROOT / "work" / "pairs" / work, stem
    return ROOT / "work" / "pairs" / stem, stem


PAIR_MAP_KEYS = {"pair", "complete", "title", "split", "notes", "boards", "mate", "contacts", "roles", "through",
                 "extra", "absent", "known", "erc", "note"}


def pair_global_name(n):
    """A net name that a global label on the pair root can join: KiCad's name of a global label / power symbol net
    (not a local '/sheet/NAME', not an automatic Net-(..) / unconnected-(..) name)."""
    return bool(n) and not n.startswith(("/", "Net-(", "unconnected-("))


def pair_ref_groups(v):
    """A role map's extra / absent value: a list of refs, or of {refs: [...], note: "..."} groups -> [(refs, note)]."""
    out = []
    for g in v or []:
        if isinstance(g, dict):
            out.append(([str(r) for r in g.get("refs") or []], str(g.get("note") or "")))
        else:
            out.append(([str(g)], ""))
    return out


def pair_wrap(head, words, width=100):
    """Lines of at most `width` characters: head + words joined by ', ' (continuation lines indented)."""
    lines, cur = [], head
    for i, w in enumerate(words):
        piece = w + ("," if i < len(words) - 1 else "")
        if len(cur) + 1 + len(piece) > width and cur.strip():
            lines.append(cur)
            cur = "    " + piece
        else:
            cur = f"{cur} {piece}" if cur else piece
    lines.append(cur)
    return lines


PAIR_DIFF_COL = 5300           # mil: the overview's "Differences" columns (pair_root: x 900 and 900 + 5300)
PAIR_DIFF_WRAP = 5150          # mil: a known note wider than this is wrapped (the column less a gap)


def pair_wrap_width(s, limit=PAIR_DIFF_WRAP, indent="    "):
    """A note as lines no wider than `limit` mil (KiCad 10 stroke font, kicad_text_w), words kept whole, continuation
    lines indented (pair_root keeps them in the note's column). A note that fits stays one line (agent cr1, 2026-12-12:
    the camera rename's long board names; every note fitted before, so the overview of the old names is unchanged)."""
    def w(x):
        return kicad_text_w(x) / 0.0254
    if w(s) <= limit:
        return [s]
    lines, cur = [], ""
    for word in s.split(" "):
        cand = f"{cur} {word}" if cur else word
        if cur.strip() and w(cand) > limit:
            lines.append(cur)
            cur = indent + word
        else:
            cur = cand
    lines.append(cur)
    return lines


def pair_drop_flags(dr, joined, net_map):
    """In the pair project only (the board's Drawing in memory; its own project is not touched): leave out the
    sensor board's PWR_FLAGs on nets the pair joins with the main board through P3 / J3 (GND, VIN_A, Nano_PCB5070_REV_8's +2V8): the
    main board drives or flags those nets, and two flags (or a flag and Nano_PCB5070_REV_8's LDO output) on one net are a KiCad ERC
    error (review rv10-8). A flag on its own 200 mil stub (a wire to one power symbol, style 4.5) goes with its wire
    and power symbol; a frame left with nothing inside (the 'ERC power flags' frame) goes too.
    -> [(sheet name, net)] left out."""
    out = []
    for sh in dr.sheets:
        if not sh.flags:
            continue
        pins = {K(pos) for pl in sh.placed for (pos, _d, _p) in pl.pins.values()}
        labels = {K(lb["at"]) for lb in sh.labels}
        adj = {}
        for i, (a, b, _w) in enumerate(sh.wires):
            adj.setdefault(K(a), []).append(i)
            adj.setdefault(K(b), []).append(i)
        pw_at = {}
        for j, q in enumerate(sh.power):
            pw_at.setdefault(K(q["at"]), []).append(j)
        fl_at = {K(q["at"]) for q in sh.flags}
        keep, drop_w, drop_p, dropped_pts = [], set(), set(), []
        for q in sh.flags:
            pts, ws, stack = set(), set(), [K(q["at"])]
            while stack:
                p = stack.pop()
                if p in pts:
                    continue
                pts.add(p)
                for i in adj.get(p, []):
                    if i not in ws:
                        ws.add(i)
                        stack += [K(sh.wires[i][0]), K(sh.wires[i][1])]
            nets = {net_map.get(sh.power[j]["net"], sh.power[j]["net"]) for p in pts for j in pw_at.get(p, [])}
            if len(nets) != 1 or next(iter(nets)) not in joined:
                keep.append(q)
                continue
            out.append((sh.name, next(iter(nets))))
            dropped_pts.append(q["at"])
            if not (pts & pins) and not (pts & labels) and len(ws) <= 1 and len(pts & fl_at) == 1:
                drop_w |= ws
                drop_p |= {j for p in pts for j in pw_at.get(p, [])}
                dropped_pts += [sh.wires[i][k] for i in ws for k in (0, 1)]
        if len(keep) == len(sh.flags):
            continue
        sh.flags = keep
        sh.wires = [w for i, w in enumerate(sh.wires) if i not in drop_w]
        sh.power = [q for j, q in enumerate(sh.power) if j not in drop_p]

        def inside(p, f):
            return f["at"][0] <= p[0] <= f["at"][0] + f["size"][0] and f["at"][1] <= p[1] <= f["at"][1] + f["size"][1]
        rest = [q["at"] for q in sh.flags + sh.power] + [p for w in sh.wires for p in w[:2]] + \
            [pl.at for pl in sh.placed] + [lb["at"] for lb in sh.labels] + [t["at"] for t in sh.texts]
        sh.frames = [f for f in sh.frames if not any(inside(p, f) for p in dropped_pts)
                     or any(inside(p, f) for p in rest)]
    return out


def cmd_pair(a):
    """Two boards (sensor + main) as sub-sheets of one root; refs prefixed; nets joined by equal global names.
    The role map schematic_common/pairs/<pair>.yaml (tools/schcheck.py --pair) gives the prefixes, the mated pin
    table, the contacts whose two sides carry different nets (`contacts`: joined on the pair root by a global label
    pair, as the copper does, or listed as open), the overview's notes and the known differences it lists."""
    boards = a.pair.split("+")
    if len(boards) != 2:
        sys.exit("--pair SENSOR+MAIN, e.g. S304_9FPS+Mosaic_PCB604_REV_B")
    P = Problems()
    lib = Library(P, a.symbol_dir or ())
    dirs = dict(x.split("=", 1) for x in (a.sch_dirs or []))
    drs = [Drawing(b, P, lib, Path(dirs[b]) if b in dirs else None) for b in boards]
    sensor = next((b for b in boards if b.startswith("S")), boards[0])
    main = next(b for b in boards if b != sensor)
    prefixes = {b: ("S" if b.startswith("S") else b) + "_" for b in boards}
    if len(set(prefixes.values())) != 2:
        prefixes = {b: f"{b}_" for b in boards}
    # the mated pins: the pair's role map when it names them, else the family rule (P3 even n <-> J3 26 - n, odd n
    # <-> J3 24 - n)
    pm = ROOT / "schematic_common" / "pairs" / f"{a.pair}.yaml"
    mate_pairs = [(f"{sensor}.{MATE['sensor']}.{n}", f"{main}.{MATE['main']}.{mate_pin(n)}")
                  for n in map(str, range(1, 25))]
    spec = {}
    if pm.is_file():
        spec = load_yaml(pm, P) or {}
        if not isinstance(spec, dict):
            P.err(rel(pm), "not a mapping")
            spec = {}
        for k in sorted(set(spec) - PAIR_MAP_KEYS):
            P.err(rel(pm), f"unknown key {k}")
        for b, v in (spec.get("boards") or {}).items():
            if b in prefixes and isinstance(v, dict) and v.get("prefix"):
                prefixes[b] = str(v["prefix"])
        if spec.get("mate"):
            mate_pairs = [(f"{m['a']}.{x}", f"{m['b']}.{y}") for m in spec["mate"]
                          for x, y in (m.get("pins") or {}).items()]
        print(f"   prefixes, mated pins and contacts from {rel(pm)}")
    else:
        P.warn(rel(pm), "no role map: the family mating rule, no contacts, a bare overview")
    mate_of = {x: y for x, y in mate_pairs}
    # contacts: mated pin pairs whose sides carry different nets on the boards, as decided in the map
    contacts = {}
    for i, c in enumerate(spec.get("contacts") or []):
        w = f"{rel(pm)} contacts {i + 1}"
        if not isinstance(c, dict) or set(c) - {"pins", "join", "note"} or not isinstance(c.get("pins"), list) \
                or len(c["pins"]) != 2 or not isinstance(c.get("join"), bool):
            P.err(w, "expected {pins: [P3.n, J3.m], join: true | false, note: ...}")
            continue
        x, y = f"{sensor}.{c['pins'][0]}", f"{main}.{c['pins'][1]}"
        if mate_of.get(x) != y:
            P.err(w, f"{c['pins'][0]} and {c['pins'][1]} are not a mated pin pair")
            continue
        contacts[(x, y)] = c
    report(P, f"pair {a.pair}")
    if P.errors:
        print("NOT WRITTEN (errors above)")
        return 1
    d, stem = pair_folder(a.pair, a.work, a.publish)
    d.mkdir(parents=True, exist_ok=True)

    def pref(pin):              # "S304_9FPS.P3.4" -> "S_P3.4"
        b, ref, n = pin.split(".", 2)
        return f"{prefixes[b]}{ref}.{n}"
    info = {"pair": a.pair, "stem": stem, "sensor": sensor, "main": main, "spec": spec, "prefixes": prefixes,
            "rows": None, "joins": [], "collisions": []}
    net_maps = {b: {} for b in boards}
    for attempt in range(2):
        files = write_pair(d, stem, drs, prefixes, net_maps, lib, info)
        nets = kicad_netlist(d / f"{stem}.kicad_sch", d / f"{stem}.xml")
        # the mated pads (prefixed refs) and which net each is in
        where = {pk: nm for nm, pads in nets.items() for pk in pads}
        mates = {pref(x): pref(y) for x, y in mate_pairs}
        # nets holding pads of both boards without a mated pair inside: a name collision -> prefix both sides
        coll = []
        for nm, pads in nets.items():
            sides = {next((b for b in boards if p.startswith(prefixes[b])), None) for p in pads}
            if len(sides) == 2 and not any(where.get(s) == nm and where.get(m) == nm for s, m in mates.items()):
                coll.append(nm)
        if not coll or attempt == 1:
            break
        for nm in coll:
            for b in boards:
                net_maps[b][nm] = f"{prefixes[b]}{nm}"
        info["collisions"] += coll
        print(f"   name collisions (same global name on both boards, not through {MATE['sensor']} <-> "
              f"{MATE['main']}): {coll} -> prefixed per board")
    # the mating table as the boards name the nets, and the contacts to join on the root
    rows, problems = [], []
    for x, y in mate_pairs:
        nx, ny = where.get(pref(x)), where.get(pref(y))
        c = contacts.get((x, y))
        if nx is not None and nx == ny:
            st = "name"
            if c:
                problems.append(f"contacts {x.split('.', 1)[1]} / {y.split('.', 1)[1]}: already joined by name "
                                f"({nx}); remove the entry")
        elif c is None:
            st = "NOT JOINED"
            problems.append(f"{pref(x)} ({nx}) and {pref(y)} ({ny}) are not joined (no `contacts` entry)")
        elif c["join"]:
            st = "contact"
            if not (pair_global_name(nx) and pair_global_name(ny)):
                problems.append(f"contacts {x.split('.', 1)[1]} / {y.split('.', 1)[1]}: join needs global names on "
                                f"both sides ({nx} / {ny}): set join: false")
                st = "NOT JOINED"
            else:
                info["joins"].append((nx, ny, x.split(".", 1)[1], y.split(".", 1)[1], c.get("note", ""), True))
        else:
            st = "open"
            info["joins"].append((nx, ny, x.split(".", 1)[1], y.split(".", 1)[1], c.get("note", ""), False))
        rows.append((x.split(".", 1)[1], nx, y.split(".", 1)[1], ny, st))
    info["rows"] = rows
    # the sensor board's PWR_FLAGs on nets joined with the main board: left out in the pair (pair_drop_flags)
    joined = {nm for nm, pads in nets.items()
              if {next((b for b in boards if p.startswith(prefixes[b])), None) for p in pads} >= set(boards)}
    info["flags_dropped"] = pair_drop_flags(next(dr for dr in drs if dr.board == sensor), joined, net_maps[sensor])
    if info["flags_dropped"]:
        print(f"   {sensor}'s PWR_FLAGs left out (nets joined with {main}): "
              + ", ".join(f"{n} ({s})" for s, n in info["flags_dropped"]))
    files = write_pair(d, stem, drs, prefixes, net_maps, lib, info)
    problems += info.get("title_problems") or []      # the pair root's title block (title_block_problems)
    for old in d.glob("*.kicad_sch"):          # sheet files of an earlier build that this one does not write
        if old.name not in files:
            old.unlink()
    nets = kicad_netlist(d / f"{stem}.kicad_sch", d / f"{stem}.xml")
    where = {pk: nm for nm, pads in nets.items() for pk in pads}
    n_name = n_join = n_open = 0
    for x, y in mate_pairs:
        c = contacts.get((x, y))
        joined = where.get(pref(x)) is not None and where.get(pref(x)) == where.get(pref(y))
        if c and c["join"] and not joined:
            problems.append(f"contact {pref(x)} <-> {pref(y)}: drawn on the root but not joined in the netlist")
        elif c and not c["join"] and joined:
            problems.append(f"contact {pref(x)} <-> {pref(y)}: marked open but joined")
        n_name += joined and not c
        n_join += bool(joined and c)
        n_open += bool(c and not c["join"])
    print(f"wrote {rel(d)}: {len(files)} files; {len(mates)} mated pin pairs: {n_name} joined by name, "
          f"{n_join} contacts joined on the root, {n_open} open (listed); {len(problems)} problem(s)")
    for nx, ny, px, py, note, jn in info["joins"]:
        print(f"  {'JOIN' if jn else 'OPEN'} {prefixes[sensor]}{px} ({nx}) <-> {prefixes[main]}{py} ({ny}): {note}")
    for p in problems:
        print("  PROBLEM", p)
    return 1 if problems else 0


def pair_root(info, ctx: Ctx, ruuid, drs, pages):
    """The pair root (A3, the overview of a pair): frames 'Boards' (the two boards' sheet symbols), 'Pair' (what it
    is, which complete board it splits, how nets join; the map's notes), 'Board-to-board connector' (the mating rule
    and the 24 mated pin pairs with the net each board puts on them), 'Contacts between different nets' (a global
    label pair per contact joined as the copper is; open ones listed) and 'Differences from <complete>' (the map's
    known entries, extra and absent parts; a known note wider than its column is wrapped, pair_wrap_width). -> the
    root's items."""
    spec, stem, sensor, main = info["spec"], info["stem"], info["sensor"], info["main"]
    pre = info["prefixes"]
    comp = str(spec.get("complete") or "?")
    items = []
    used = {}

    def key(s):
        used[s] = used.get(s, 0) + 1
        return sch_ids.uid(f"{stem}/pair-root/{s}/{used[s]}")

    def mm(v):
        return r4(v * 0.0254)

    def text(x, y, s, bold=False):
        items.append(S("text", s, S("exclude_from_sim", Sym("no")), S("at", mm(x), mm(y), 0),
                       eff(TEXT, "left bottom", bold=bold), S("uuid", key(f"text/{x}/{y}"))))

    def frame(x, y, w, h, title):
        items.append(S("rectangle", S("start", mm(x), mm(y)), S("end", mm(x + w), mm(y + h)),
                       S("stroke", S("width", 0.254), S("type", Sym("dash"))), S("fill", S("type", Sym("none"))),
                       S("uuid", key(f"frame/{x}/{y}"))))
        items.append(S("text", title, S("exclude_from_sim", Sym("no")), S("at", r4(mm(x) + 1.27), r4(mm(y) + 2.54), 0),
                       eff(1.524, "left bottom", bold=True), S("uuid", key(f"frame/{x}/{y}/title"))))

    def glabel(name, x, y, ang):
        ctx.net_map = {}
        items.append(emit_label({"kind": "global_label", "net": name, "at": (mm(x), mm(y)), "angle": ang,
                                 "size": TEXT, "shape": "passive"}, ctx, f"{stem}/pair-root/label/{name}/{x}/{y}"))

    # ---- Boards: the two sheet symbols (style 1.5: A3 2000 x 1000 at x = 1000 + 2500 k, y 1700)
    frame(700, 1000, 5400, 2400, "Boards")
    for k, dr in enumerate(drs):
        b = dr.board
        x = 1000 + 2500 * k
        fake = type("S", (), {})()
        fake.name, fake.file = b, f"{b}.kicad_sch"
        c = {"sheet": fake, "at": (mm(x), mm(1700)), "size": (mm(2000), mm(1000)), "pins": []}
        items.append(emit_sheet_symbol(c, ctx, f"/{ruuid}", pages[b][0], sch_ids.uid(f"{stem}/sheet/{b}"),
                                       name=b, fname=f"{b}.kicad_sch"))
        role = "sensor board, P3" if b == sensor else f"main board, {MATE['main']}"
        p0, p1 = pages[b]
        text(x, 3000, f"{role}; refs {pre[b]}*")
        text(x, 3200, f"pages {p0}-{p1}")
    # ---- Pair: what it is
    lines = [f"{sensor} (sensor board, refs {pre[sensor]}) plugs into {main} (main board, refs {pre[main]}) by "
             f"{MATE['sensor']} -> {MATE['main']}."]
    if spec.get("split"):
        lines.append(str(spec["split"]))
    lines += ["Each board's sheets are its own project's, unchanged; only the references carry the board prefix.",
              f"Nets join across {MATE['sensor']} / {MATE['main']} by equal global names (global labels and power "
              "symbols on both boards)."]
    if any(j[5] for j in info["joins"]):
        lines.append("Mated contacts whose two sides carry different nets are joined on this page, as the copper "
                     "is (Contacts).")
    if info.get("flags_dropped"):
        fl = sorted({n for _s, n in info["flags_dropped"]})
        lines.append(f"{sensor}'s PWR_FLAGs on {' / '.join(fl)} (ERC only) are left out here: {main} drives or "
                     "flags these nets.")
    if info["collisions"]:
        lines += pair_wrap("Same name on both boards, not through the connector: prefixed per board:",
                           [f"{pre[sensor]}{n} / {pre[main]}{n}" for n in info["collisions"]])
    lines += [str(s) for s in spec.get("notes") or []]
    frame(6400, 1000, 9400, 2400, f"Pair {sensor} + {main}" + (f": a split variant of board {comp}"
                                                                 if spec.get("complete") else ""))
    for i, s in enumerate(lines[:9]):
        text(6600, 1500 + 200 * i, s)
    # ---- Board-to-board connector: the mating rule and the table (odd P3 pins left, even right)
    rows = info["rows"] or []
    frame(700, 3700, 9100, 3600, f"Board-to-board connector: {MATE['sensor']} ({sensor}) <-> {MATE['main']} ({main})")
    text(900, 4200, f"Mating rule (the user's table, SENSORS.md): {MATE['sensor']} even n <-> {MATE['main']} 26 - n, "
                    f"odd n <-> {MATE['main']} 24 - n.")
    text(900, 4400, "Joined: name = the same global name on both boards; contact = joined on this page; open = not "
                    "joined.")

    def short(n):
        if n is None or n.startswith("unconnected-("):
            return "(no net)"
        return n
    for col, parity in enumerate((1, 0)):
        x0 = 900 + 4500 * col
        y = 4700
        for dx, h in ((0, MATE["sensor"]), (500, sensor), (1600, MATE["main"]), (2100, main), (3200, "joined")):
            text(x0 + dx, y, h, bold=True)
        sel = [r for r in rows if r[0].split(".")[-1].isdigit() and int(r[0].split(".")[-1]) % 2 == parity]
        for i, (px, nx, py, ny, st) in enumerate(sel):
            yy = y + 200 * (i + 1)
            for dx, t in ((0, px), (500, short(nx)), (1600, py), (2100, short(ny)), (3200, st)):
                text(x0 + dx, yy, t)
    # ---- Contacts between different nets
    joins = info["joins"]
    frame(10100, 3700, 5700, 600 + 500 * max(1, len(joins)), "Contacts between different nets")
    if not joins:
        text(10300, 4200, "None: every mated pin pair carries one net name on both boards.")
    for i, (nx, ny, px, py, note, jn) in enumerate(joins):
        y = 4300 + 500 * i
        if jn:
            glabel(nx, 11300, y, 180)
            glabel(ny, 12100, y, 0)
            items.append(S("wire", S("pts", S("xy", mm(11300), mm(y)), S("xy", mm(12100), mm(y))),
                           S("stroke", S("width", 0), S("type", Sym("default"))), S("uuid", key(f"wire/{y}"))))
            text(12900, y + 25, f"{pre[sensor]}{px} <-> {pre[main]}{py}")
        else:
            nm = {n: short(n) if short(n).startswith("(") else f"({n})" for n in (nx, ny)}
            text(10300, y + 25, f"{pre[sensor]}{px} {nm[nx]} <-> {pre[main]}{py} {nm[ny]}: open, not joined")
        text(10300, y + 250, note)
    # ---- Differences from the complete board
    # known notes wrapped to the column's width (pair_wrap_width); the extra / absent lists below wrap by characters
    dl = [ln for k in spec.get("known") or [] if k.get("note") for ln in pair_wrap_width(str(k["note"]))]
    for b in (sensor, main):
        for refs, note in pair_ref_groups((spec.get("extra") or {}).get(b)):
            dl += pair_wrap(f"Not on {comp}:", [pre[b] + r for r in refs])
            if note:
                dl[-1] += f": {note}" if len(dl[-1]) + len(note) < 98 else ""
                if not dl[-1].endswith(note):
                    dl.append(f"    {note}")
    for refs, note in pair_ref_groups((spec.get("absent") or {}).get(comp)):
        dl += pair_wrap(f"{comp} parts not in the pair:", refs)
        if note:
            dl[-1] += f": {note}" if len(dl[-1]) + len(note) < 98 else ""
            if not dl[-1].endswith(note):
                dl.append(f"    {note}")
    if spec.get("complete"):
        dl = dl or ["None."]
        rows = len(dl) if len(dl) <= 14 else (len(dl) + 1) // 2      # two columns when long (A3: 16 rows fit)
        while rows < len(dl) and dl[rows].startswith("    "):        # a wrapped item stays in one column
            rows += 1
        if rows > 16:
            print(f"   WARNING: {len(dl)} lines of differences: the frame runs past the page (16 rows x 2 fit)")
        frame(700, 7600, 10800, 500 + 200 * rows, f"Differences from board {comp} (role map schematic_common/pairs/"
                                                  f"{info['pair']}.yaml; tools/schcheck.py --pair)")
        for i, s in enumerate(dl):
            text(900 + PAIR_DIFF_COL * (i // rows), 8100 + 200 * (i % rows), s)
    return items


def write_pair(d: Path, stem: str, drs, prefixes, net_maps, lib: Library, info=None):
    """Write the pair project into d: the pair root <stem>.kicad_sch (A3 overview, pair_root) and each board's
    sheets (its root as a sub-sheet, refs prefixed, nets renamed by net_maps). -> {file name: text}."""
    ruuid = sch_ids.uid(f"{stem}/pair-root")
    files = {}
    ctx = Ctx(stem)
    ctx.gpages, page = {}, 2        # global label pages over both boards (their renamed names, pair pages)
    pages = {}
    for dr in drs:
        global_pages(dr, net_maps[dr.board], page - 1, ctx.gpages)
        pages[dr.board] = (page, page + len(dr.sheets) - 1)
        page += len(dr.sheets)
    for nx, ny, *_r, jn in info["joins"]:        # the root's contact labels: page 1
        if jn:
            ctx.gpages.setdefault(nx, set()).add(1)
            ctx.gpages.setdefault(ny, set()).add(1)
    root_items = pair_root(info, ctx, ruuid, drs, pages)
    for dr in drs:
        b = dr.board
        ctx.ref_prefix, ctx.net_map = prefixes[b], net_maps[b]
        suuid = sch_ids.uid(f"{stem}/sheet/{b}")
        files.update(board_files(dr, stem, ctx, root_inst=f"/{ruuid}/{suuid}", root_as_child=pages[b][0] - 1))
    sensor, main = info["sensor"], info["main"]
    spec = info["spec"]
    comp = spec.get("complete")
    # the title: the two boards (the rule of title_block_problems); which complete board the pair splits is a
    # comment line (2026-12-14: "Pair ...: split variant of board ..." ran 37-54 mm past the title block)
    root_sheet = Sheet("root", "", f"{stem}.kicad_sch", "A3", None, 1,
                       str(spec.get("title") or f"Pair {sensor} + {main}"), None, "")
    tops = {dr.board: dr.top for dr in drs}
    orig = " + ".join(f"{(t.get('original') or {}).get('name', b)}"
                      + (f" rev {t['original']['rev']}" if (t.get("original") or {}).get("rev") else "")
                      for b, t in tops.items())
    fake_dr = type("D", (), {})()
    fake_dr.top = {"date": max(str(t.get("date") or "") for t in tops.values()), "rev": "1", "comments": [
        f"{sensor} (refs {prefixes[sensor]}) + {main} (refs {prefixes[main]}), mated by {MATE['sensor']} <-> "
        f"{MATE['main']}", "Redrawn from photos, 2026 (tools/sch.py --pair)", f"Originals: {orig}"]
        + ([f"Split variant of board {comp}"] if comp else [])}
    info["title_problems"] = title_block_problems(title_values(fake_dr.top, root_sheet.title))
    files[f"{stem}.kicad_sch"] = sheet_file(fake_dr, root_sheet, ruuid, root_items, True, {})
    for nm, txt in files.items():
        (d / nm).write_text(txt, encoding="utf-8")
    lib.write_lib(d / "family.kicad_sym")
    (d / "sym-lib-table").write_text(sym_lib_table(), encoding="utf-8")
    fp = "(fp_lib_table\n  (version 7)\n" + "".join(
        f'  (lib (name "{dr.board}")(type "KiCad")(uri "${{KIPRJMOD}}/'
        f'{Path(os.path.relpath(paths.board_out(dr.board) / (dr.board + ".pretty"), d)).as_posix()}")'
        '(options "")(descr ""))\n' for dr in drs) + ")\n"
    (d / "fp-lib-table").write_text(fp, encoding="utf-8")
    write_project(d / f"{stem}.kicad_pro")
    return files


def cmd_lib(a):
    P = Problems()
    lib = Library(P, a.symbol_dir or ())
    report(P, f"family library ({len(lib.family)} symbols)")
    if a.out:
        d = Path(a.out)
        d.mkdir(parents=True, exist_ok=True)
        lib.write_lib(d / "family.kicad_sym")
        print(f"wrote {d / 'family.kicad_sym'}")
    for nm, spec in sorted(lib.specs.items()):
        ls = lib.get(f"{FAMILY}:{nm}")
        boxes = "; ".join(f"{u}: [{', '.join(f'{v:g}' for v in ls.box(u, pins=False))}]" for u in sorted(ls.units))
        print(f"  {nm}: {len(ls.units)} unit(s), {len(ls.pad_pins)} pads; drawn body per unit "
              f"[x0, y0, x1, y1] mm, y up: {boxes}")
    if a.gallery:
        gallery(lib, Path(a.out) if a.out else ROOT / "work" / "schematic" / "gallery")
    return 1 if P.errors else 0


def gallery(lib: Library, d: Path):
    """Every family symbol unit on one sheet (A2, rows) -> gallery.kicad_sch + .pdf (for symbol reviews)."""
    d.mkdir(parents=True, exist_ok=True)
    items, libs = [], {}
    x, y, row_h, n = 20.32, 30.48, 0.0, 0
    pw = PAPER["A2"][0] - 20
    ruuid = sch_ids.uid("gallery/root")
    for nm in sorted(lib.family):
        ls = lib.get(f"{FAMILY}:{nm}")
        libs[ls.lib_id] = ls
        n += 1
        for u in sorted(ls.units):
            b = ls.box(u)
            w, h = b[2] - b[0], b[3] - b[1]
            if x + w + 25 > pw:
                x, y, row_h = 20.32, y + row_h + 15.24, 0.0
            at = (r4(round((x - b[0]) / GRID) * GRID), r4(round((y + b[3] + 5.08) / GRID) * GRID))
            pl = Placed(f"G{n}", u, ls, at, 0, None, nm)
            pl.fields = {"Reference": (r4(pl.gbox[0]), r4(pl.bbox[1] - 3.81), "left"),
                         "Value": (r4(pl.gbox[0]), r4(pl.bbox[1] - 1.27), "left")}
            u_id = sch_ids.uid(f"gallery/{nm}/{u}")
            it = S("symbol", S("lib_id", ls.lib_id), S("at", at[0], at[1], 0), S("unit", u), S("body_style", 1),
                   S("exclude_from_sim", Sym("no")), S("in_bom", Sym("yes")), S("on_board", Sym("yes")),
                   S("in_pos_files", Sym("yes")), S("dnp", Sym("no")), S("uuid", u_id),
                   emit_field("Reference", f"G{n}", pl.fields["Reference"][:2], "left", pl),
                   emit_field("Value", nm, pl.fields["Value"][:2], "left", pl),
                   emit_field("Footprint", "", at, "left", pl, hide=True),
                   emit_field("Datasheet", "", at, "left", pl, hide=True),
                   emit_field("Description", "", at, "left", pl, hide=True))
            for p in ls.unit_pins(u):
                it.append(S("pin", p.num, S("uuid", sch_ids.uid(f"{u_id}/pin/{p.num}"))))
            it.append(S("instances", S("project", "gallery", S("path", f"/{ruuid}", S("reference", f"G{n}"),
                                                                S("unit", u)))))
            items.append(it)
            x += w + 12.7
            row_h = max(row_h, h + 10.16)
        x += 12.7
    t = S("kicad_sch", S("version", SCH_VERSION), S("generator", "eeschema"), S("generator_version", "10.0"),
          S("uuid", ruuid), S("paper", "A2" if y + row_h < PAPER["A2"][1] - 45 else "A0"), S("title_block", S("title", "family symbol gallery (tools/sch.py)"), S("company", OWNER)),
          S("lib_symbols", *[libs[k].sx for k in sorted(libs)]), *items,
          S("sheet_instances", S("path", "/", S("page", "1"))), S("embedded_fonts", Sym("no")))
    (d / "gallery.kicad_sch").write_text(dump(t) + "\n", encoding="utf-8")
    (d / "gallery.kicad_pro").write_text("{}\n", encoding="utf-8")
    lib.write_lib(d / "family.kicad_sym")
    (d / "sym-lib-table").write_text(sym_lib_table(), encoding="utf-8")
    r = subprocess.run([CLI, "sch", "export", "pdf", "-o", str(d / "gallery.pdf"), str(d / "gallery.kicad_sch")],
                       capture_output=True, text=True)
    print(f"gallery: {rel(d / 'gallery.kicad_sch')} + gallery.pdf ({'ok' if r.returncode == 0 else r.stderr})")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board", nargs="?")
    ap.add_argument("--work", metavar="NAME", help="write to work/<B>/schematic/NAME/ (+ a copy of the PCB project)")
    ap.add_argument("--force", action="store_true", help="--work only: write even with errors (to look at them)")
    ap.add_argument("--pcb-dir", dest="pcb_dir", metavar="DIR",
                    help="--work only: copy the PCB project from this build folder (e.g. work/<B>/drafts/NAME, a "
                         "private draw.py --work build) instead of the board folder, so parity sees part fields "
                         "changed since")
    ap.add_argument("--pins", metavar="REF[,REF]", help="print the placed pins of these refs (mil) and stop")
    ap.add_argument("--names", action="store_true", help="KiCad's net names vs nets.yaml -> net_names.yaml")
    ap.add_argument("--pair", metavar="SENSOR+MAIN", help="combined pair project in work/pairs/<S>_<M>/ (--work NAME: "
                    "work/pairs/NAME/)")
    ap.add_argument("--publish", action="store_true", help="--pair: write to the pair folder in output/pairs/ "
                    "(tools/paths.py pair_out; orchestrator only)")
    ap.add_argument("--lib", action="store_true", help="only build and check the family symbol library")
    ap.add_argument("--out", help="--lib: folder for family.kicad_sym (and the gallery)")
    ap.add_argument("--gallery", action="store_true",
                    help="--lib: every family symbol unit on one sheet + PDF (default work/schematic/gallery/)")
    ap.add_argument("--sch-dir", dest="sch_dir", help="read the schematic decisions from this folder (tests)")
    ap.add_argument("--sch-dirs", dest="sch_dirs", nargs="*", metavar="B=DIR", help="--pair: per-board folders")
    ap.add_argument("--symbol-dir", dest="symbol_dir", action="append",
                    help="an extra folder of symbol YAML files (tests)")
    ap.add_argument("--template-dir", dest="template_dir", action="append",
                    help="an extra folder of template YAML files (tests)")
    a = ap.parse_args()
    for t in a.template_dir or []:
        TEMPLATE_DIRS.append(Path(t))
    if a.lib:
        return cmd_lib(a)
    if a.pair:
        return cmd_pair(a)
    if not a.board:
        ap.error("board missing")
    if a.names:
        return cmd_names(a)
    return cmd_board(a)


if __name__ == "__main__":
    sys.exit(main())
