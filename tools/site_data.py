"""site_data.py [--boards LIST] [--no-pairs] [--out DIR] [--tag TAG] [--assets FILE] [--jobs N] [--check]
              [--only STEPS] [--mask-colours FILE]
-- the data folder of the project site (docs/SITE.md, phase A): everything the React app in site/ bakes in.

Reads only: the built boards and pairs (tools/paths.py: the output tree, or PCB_OUTPUT_ROOT = an extracted release
zip, which has the same layout), and from the repository pcb/<B>/decisions/{frame,board}.yaml, pcb/<B>/inputs.yaml,
photo/<B>/*.avif + photos.yaml, schematic_common/pairs/*.yaml, site/content/boards.yaml. KiCad runs on a scratch COPY
of each project (DIR/_tmp/<B>/, removed afterwards): nothing is written beside a built board. Writes DIR (default
work/site/data, git-ignored):

  index.json                         the release, the boards, the pairs, the licences
  boards/<B>/board.json              facts, the photo frame, layers, photos, renders, files, downloads
  boards/<B>/parts.json              footprints with their fields and pins (pin names from the schematic netlist)
  boards/<B>/geometry.json, art.json KiCad's geometry (tools/site_geometry.py in KiCad's Python; phase B uses it)
  boards/<B>/layers/<L>.svg          kicad-cli's SVG per layer (page mode = KiCad mm) with the viewBox set to the photo
                                     frame's box and the drill holes cut by an SVG mask
  boards/<B>/photos/<id>/preview_<N>.avif   the photos RECTIFIED onto the board grid (docs/SITE.md section 7:
                                     tools/fa.py's frame + registration field; 8 px per mil, 40 mil margin), long side N;
                                     the photo area only (never the published AVIF's caption strip below it)
  boards/<B>/model.glb               kicad-cli's GLB (copper, mask, silk, parts; asset.copyright set, export date
                                     dropped); site/scripts/glb.mjs compresses it (meshopt) before the app build
  boards/<B>/render/{top,bottom,iso,thumb}.avif   kicad-cli pcb render (stackup colours, transparent)
  boards/<B>/skin/                   the 3D board faces (docs/SITE.md sections 22 / 30): the old look's painted colour,
                                     roughness / metalness and height maps (<S>_color_<N>.avif, _orm, _height), and the
                                     looks' class maps <S>_cls_{2048,4096}.webp (lossless) + palettes in _skin.json
  boards/<B>/render/thumb_photo.avif the top photo in thumb.avif's exact pixel box, cut to the outline (the home tile
                                     until the 3D-render shots exist)
  boards/<B>/render3d/               NOT made here: the Overview / home images of the site's own 3D viewer (docs/SITE.md
                                     section 35; `npm run shots` in site/ + tools/site_shots.py, after this tool and
                                     `npm run glb`); board.json / index.json take them when present
  boards/<B>/schematic/<B>_schematic.pdf   a copy
  boards/<B>/boardview/boardview.json, <B>.brd, <B>.d356   the Boardview tab's data from tools/boardview.py's reading of
                                     the board + the raw boardview files (tools/site_boardview.py; docs/SITE.md, "React
                                     Boardview")
  boards/<B>/schematic/sheet_<n>.svg, schematic.json   the sheets (kicad-cli) and their symbols, wires, labels, texts,
                                     sheet blocks (docs/SITE.md sections 25, 31); pairs/<S>+<M>/schematic/ the same
  pairs/<S>+<M>/pair.json, <S>_<M>_schematic.pdf   the pair map's join table with both boards' nets, the pair PDF

--only STEPS   comma list of geometry, parts, svg, glb, render, photos, thumb, skin, schematic, boardview, files (default all;
               schematic also does the pairs' schematics; thumb also runs after render or photos); index.json and the
               boards' board.json are always rewritten from what is in DIR
--check        the data checks (any problem -> exit 1): the SVG viewBoxes equal the frame; the origin equals
               board.yaml kicad_origin; the zone fills have the .kicad_pcb's polygon / point counts per layer; every pad
               position equals the board's IPC-D-356 (boardview/<B>.d356) within 3 um (its resolution: 0.1 mil); the copper artwork lies on the
               rectified F.Cu / B.Cu photo (edge phase correlation, |median shift| < 1 mil); the schematic (every
               symbol a part, every net cross-probed, every sheet block opening a sheet, inside its sheet); the boardview
               JSON holds every part, pin and net of the board's .brd (tools/site_boardview.py); no personal data in any
               file (tools/publish_export.py's rules); the size budget (600 MB); the home thumb: KiCad's render of
               the bare board in thumb.avif vs the outline drawn at the recorded board box, IoU >= 0.97; no viewer
               photo shows the published photos' caption strip (where the strip would map: black in the top tile
               level and preview_2048; the strip-free source box recorded in _photos.json); a board with the 3D-render
               shots (render3d/): tools/site_shots.py's checks (sizes, transparent background, the whole model in
               frame, the default look, the home photo on the render's board: IoU, box edges)
--mask-colours FILE  a PREVIEW of proposed solder-mask colours (work/site/mask_colours.yaml: {board: {F: '#RRGGBB',
               B: ...}}): written into the scratch copy's stackup before the GLB / render export only; the board files
               are not touched (docs/SITE.md section 19: the orchestrator applies them to board.yaml later)
--assets FILE  the release's assets as `gh release view TAG --json assets` prints them (CI); without it the download
               links follow the release.yml naming (docs/SITE.md section 20) and are marked "not released yet"
"""
from __future__ import annotations

import argparse
import concurrent.futures as cf
import datetime
import hashlib
import io
import json
import math
import os
import re
import shutil
import struct
import subprocess
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path

import cv2
import numpy as np
import yaml
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fa  # noqa: E402
import paths  # noqa: E402
import sexpr  # noqa: E402
from owner import OWNER  # noqa: E402

Image.MAX_IMAGE_PIXELS = None
ROOT = paths.ROOT
KCLI = str(paths.KICAD_CLI)
KPY = str(paths.KICAD_PY)
REPO = "seek-thermal-pcb-redraw"
# No URL holding the owner's name is written into the data: tools/publish_export.py's leak rules (reused by --check)
# allow that name only as a plain word, never inside a path. The app composes github.com/<owner>/<repo>/... links.
YEAR = "2026"
BOARDS = ["Mosaic_PCB604_REV_B", "Compact_PN_297_REV_2", "Compact_Pro_PN_714_REV_D", "Nano_PCB5070_REV_8",
          "S206_32FPS", "S206_8FPS", "S304_18FPS", "S304_9FPS", "S304_Nano_27FPS"]
S_PX_PER_MIL = 8.0          # the rectified photo grid
MARGIN_MIL = 40.0           # = tools/publish_photos.py MARGIN_MIL
MIL_MM = 0.0254
PREVIEWS = (1024, 2048)        # + the tile pyramid (phase B); the 4096 preview of phase A is gone
TILE = 512
Q_TILE = 50                     # the owner's answer 3
Q_PREVIEW = 55              # AVIF quality of the previews (the tiles of phase B: q50, the owner's answer 3)
Q_RENDER = 60
BUDGET_MB = 600
STEPS = ("geometry", "parts", "svg", "glb", "render", "photos", "thumb", "skin", "schematic", "boardview", "files")
NON_CU = ["F.Mask", "B.Mask", "F.SilkS", "B.SilkS", "F.Paste", "B.Paste", "F.Fab", "B.Fab", "Edge.Cuts"]
# the app's layer colours (KiCad's default theme, slightly lifted for a dark background)
COLOURS = {"F.Cu": "#c83434", "In1.Cu": "#7fc87f", "In2.Cu": "#ce7d2c", "In3.Cu": "#4fcbcb", "In4.Cu": "#db628b",
           "B.Cu": "#4d7fc4", "F.Mask": "#d864ff", "B.Mask": "#02ffee", "F.SilkS": "#f2eda1", "B.SilkS": "#e8b2a7",
           "F.Paste": "#b4a0a0", "B.Paste": "#00c2c2", "F.Fab": "#afafaf", "B.Fab": "#5868c8", "Edge.Cuts": "#d0d2cd"}
CREDIT = f"Photo: {OWNER}, CC BY-SA 4.0, aligned to the board"
COPYRIGHT_GLB = (f"{YEAR} {OWNER}, CERN-OHL-S-2.0 (seek-thermal-pcb-redraw); standard part models from the KiCad "
                 f"library (CC-BY-SA-4.0 with the KiCad libraries exception)")
ALIGN_MAX_MIL = 1.0


def log(*a):
    print(*a, flush=True)


def run(args, cwd=None, timeout=900):
    r = subprocess.run([str(x) for x in args], cwd=cwd, capture_output=True, text=True, timeout=timeout)
    if r.returncode:
        raise RuntimeError(f"{' '.join(map(str, args[:4]))} ... failed ({r.returncode}): {(r.stderr or r.stdout)[-800:]}")
    return r.stdout


def natkey(s):
    return tuple((0, int(t)) if t.isdigit() else (1, t) for t in re.split(r"(\d+)", str(s)) if t != "")


def slug(s: str) -> str:
    """A path segment of the published data: letters, digits, '.', '_', '-' only. NOT '+' (the pairs' and the X-ray
    photos' ids have one): a static server that decodes the path with decodeURI (Vite's preview, the v1.0.0 Pages run)
    leaves %2B alone and finds no file; '+' becomes '-'."""
    return re.sub(r"[^A-Za-z0-9._-]+", "_", s.replace("+", "-")).strip("_")


def rel_url(p: Path, out: Path) -> str:
    return p.relative_to(out).as_posix()


def write_json(p: Path, obj, pretty=False):
    p.parent.mkdir(parents=True, exist_ok=True)
    txt = json.dumps(obj, indent=1 if pretty else None, separators=None if pretty else (",", ":"), ensure_ascii=False)
    p.write_text(txt + "\n", encoding="utf-8", newline="\n")


# ------------------------------------------------------------------------------------------------- the scratch copy
COPY_SUFFIX = {".kicad_pcb", ".kicad_pro", ".kicad_sch", ".kicad_sym", ".kicad_dru"}


def scratch_copy(B: str, tmp: Path, mask: dict | None) -> Path:
    """The board's KiCad project (no variants, no fab, no review pages) in tmp/<B>/; the mask colour preview if any."""
    src = paths.board_out(B)
    dst = tmp / B
    if dst.exists():
        shutil.rmtree(dst)
    dst.mkdir(parents=True)
    for f in src.iterdir():
        if f.is_file() and (f.suffix in COPY_SUFFIX or f.name in ("fp-lib-table", "sym-lib-table")):
            shutil.copy2(f, dst / f.name)
        elif f.is_dir() and (f.suffix == ".pretty" or f.name == "3dmodels"):
            shutil.copytree(f, dst / f.name)
    if mask and mask.get(B):
        pcb = dst / f"{B}.kicad_pcb"
        t = pcb.read_text(encoding="utf-8")
        for side in ("F", "B"):
            c = mask[B].get(side)
            if c:
                t, n = re.subn(r'(\(layer "%s\.Mask"\s*\(type "[^"]*"\)\s*\(color )"[^"]*"' % side,
                               lambda m: f'{m.group(1)}"{c}"', t, count=1)
                if n != 1:
                    raise RuntimeError(f"{B}: no stackup colour of {side}.Mask to preview")
        pcb.write_text(t, encoding="utf-8", newline="\n")
    return dst


# ------------------------------------------------------------------------------------------------- geometry / parts
def step_geometry(B: str, proj: Path, bout: Path) -> dict:
    bout.mkdir(parents=True, exist_ok=True)
    out = run([KPY, ROOT / "tools" / "site_geometry.py", proj / f"{B}.kicad_pcb", bout])
    st = json.loads(out.strip().splitlines()[-1])
    # the parts' outlines for Layers (docs/SITE.md section 41): the Boardview's part bodies, into geometry.json
    gf = bout / "geometry.json"
    geo = json.loads(gf.read_text(encoding="utf-8"))
    st["part_outlines"] = add_part_outlines(B, geo)
    write_json(gf, geo)
    write_json(bout / "_geometry_stats.json", st, pretty=True)
    return st


def part_outlines(B: str, geo: dict) -> dict:
    """ref -> (polylines, kind) of each part the Boardview draws, by the Boardview's rule for its part bodies (docs/SITE.md
    sections 38, 41): tools/boardview.py's reading of the built board (site_boardview.model: every footprint with copper
    pads except fiducials), its body = the footprint's Fab graphics, else its courtyard (boardview.fp_body); a part with
    neither: the Boardview's own fallback, the box of its pads (each pad's centre +- half its diagonal) and body = its
    `bb` (kind "box"). Polylines flat [x0, y0, x1, y1, ...] in board-frame micrometres (geometry.json's units)."""
    import site_boardview
    M = site_boardview.model(B)
    ox, oy = geo["origin_kicad_mm"]

    def um(pl):
        return [v for x, y in pl for v in (int(round((x - ox) * 1000)), int(round((y - oy) * 1000)))]
    res = {}
    for p in M["parts"]:
        if p["body"]:
            res[p["ref"]] = ([um(pl) for pl in p["body"]], "body", p["side"])
        else:
            x0, y0, x1, y1 = p["bb"]
            res[p["ref"]] = ([um([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)])], "box", p["side"])
    return res


def add_part_outlines(B: str, geo: dict) -> dict:
    """geometry.json footprints[].body (polylines, see part_outlines) and body_kind ("body": Fab / courtyard; "box": the
    pads' box) for every footprint the Boardview draws; the counts."""
    po = part_outlines(B, geo)
    n = {"body": 0, "box": 0, "none": 0}
    for f in geo["footprints"]:
        f.pop("body", None)
        f.pop("body_kind", None)
        o = po.get(f["ref"])
        if o and ("B" if o[2] == "B" else "F") == f["side"]:
            f["body"], f["body_kind"] = o[0], o[1]
            n[o[1]] += 1
        else:
            n["none"] += 1
    return n


def netlist(B: str, proj: Path) -> dict:
    """(ref, pin) -> {name, type, net} from kicad-cli's kicadxml netlist of the scratch copy."""
    xml = proj / "_netlist.xml"
    run([KCLI, "sch", "export", "netlist", "--format", "kicadxml", "-o", xml, proj / f"{B}.kicad_sch"])
    root = ET.parse(xml).getroot()
    pins, sheets = {}, {}
    for comp in root.iter("comp"):
        sp = comp.find("sheetpath")
        if sp is not None:
            sheets[comp.get("ref")] = sp.get("names")
    for net in root.iter("net"):
        for node in net.iter("node"):
            # kicadxml's pinfunction is "<pin name>_<pin number>" ("D+_1", "~{OE}_8"): the name alone
            name, num = node.get("pinfunction") or "", node.get("pin") or ""
            if num and name.endswith("_" + num) and len(name) > len(num) + 1:
                name = name[:-len(num) - 1]
            pins[(node.get("ref"), num)] = {"name": name, "type": node.get("pintype") or "", "net": net.get("name")}
    return {"pins": pins, "sheets": sheets}


def step_parts(B: str, proj: Path, bout: Path):
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    nl = netlist(B, proj)
    parts = []
    for f in geo["footprints"]:
        pins = []
        for i in f["pads"]:
            p = geo["pads"][i]
            s = nl["pins"].get((f["ref"], p["num"]), {})
            pin = {"num": p["num"], "net": geo["nets"][p["net"]]}
            if s.get("name") and s["name"] != p["num"]:
                pin["name"] = s["name"]
            if s.get("net") and s["net"] != pin["net"]:
                pin["sch_net"] = s["net"]
            if s.get("type"):
                pin["type"] = s["type"]
            pins.append(pin)
        pins.sort(key=lambda q: natkey(q["num"]))
        seen, uniq = set(), []
        for q in pins:              # one row per pin number (a pad split in parts: the same pin)
            if q["num"] not in seen:
                seen.add(q["num"])
                uniq.append(q)
        part = {"ref": f["ref"], "value": f["value"], "side": f["side"], "fp": f["fp"], "dnp": f["dnp"],
                "bom": f.get("bom", True), "at_um": f["at"], "rot": f["rot"], "bbox_um": f["bbox"],
                "sheet": nl["sheets"].get(f["ref"], ""), "pins": uniq}
        for k, n in (("MPN", "mpn"), ("Manufacturer", "manufacturer"), ("Replacement MPN", "replacement_mpn"),
                     ("Replacement Manufacturer", "replacement_manufacturer"), ("Description", "description"),
                     ("Datasheet", "datasheet")):
            if f.get(k):
                part[n] = f[k]
        parts.append(part)
    parts.sort(key=lambda q: natkey(q["ref"]))
    write_json(bout / "parts.json", {"board": B, "parts": parts})


# ------------------------------------------------------------------------------------------------- frame and SVG
def frame_of(geo: dict) -> dict:
    w_mil, h_mil = geo["size"][0] / 25.4, geo["size"][1] / 25.4
    W = math.ceil((w_mil + 2 * MARGIN_MIL) * S_PX_PER_MIL)
    H = math.ceil((h_mil + 2 * MARGIN_MIL) * S_PX_PER_MIL)
    ox, oy = geo["origin_kicad_mm"]
    vb = [ox - MARGIN_MIL * MIL_MM, oy - MARGIN_MIL * MIL_MM, W / S_PX_PER_MIL * MIL_MM, H / S_PX_PER_MIL * MIL_MM]
    return {"origin_kicad_mm": [ox, oy], "size_um": geo["size"], "px_per_mil": S_PX_PER_MIL, "margin_mil": MARGIN_MIL,
            "grid_px": [W, H], "box_mm": [round(v, 6) for v in vb]}


GROUP_WHITE = re.compile(r'<g style="fill:#FFFFFF;[^"]*">(.*?)</g>', re.S)


def normalise_svg(txt: str, vb: list) -> str:
    """kicad-cli's page-mode SVG -> the frame's viewBox, the drill holes (white filled shapes) as an SVG mask that
    cuts them out (so CSS mask-image / alpha sees holes), no title / date."""
    holes = "".join(m.group(1) for m in GROUP_WHITE.finditer(txt))
    body_start = txt.index(">", txt.index("<svg")) + 1
    body = GROUP_WHITE.sub("", txt[body_start:txt.rindex("</svg>")])
    body = re.sub(r"<title>.*?</title>\s*", "", body, flags=re.S)
    body = re.sub(r"<desc>Image generated by PCBNEW </desc>\s*", "", body)
    x, y, w, h = vb
    head = (f'<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="{w:.4f}mm" height="{h:.4f}mm" '
            f'viewBox="{x:.4f} {y:.4f} {w:.4f} {h:.4f}">\n')
    if holes.strip():
        mask = (f'<defs><mask id="drill" maskUnits="userSpaceOnUse" x="{x:.4f}" y="{y:.4f}" width="{w:.4f}" '
                f'height="{h:.4f}"><rect x="{x:.4f}" y="{y:.4f}" width="{w:.4f}" height="{h:.4f}" fill="#fff"/>'
                f'<g fill="#000" stroke="none">{holes}</g></mask></defs>\n<g mask="url(#drill)">{body}</g>\n')
    else:
        mask = body
    return head + mask + "</svg>\n"


def step_svg(B: str, proj: Path, bout: Path, geo: dict):
    fr = frame_of(geo)
    d = bout / "layers"
    d.mkdir(parents=True, exist_ok=True)
    raw = proj / "_svg"
    raw.mkdir(exist_ok=True)
    layers = geo["copper"] + NON_CU

    def one(L):
        f = raw / f"{L}.svg"
        run([KCLI, "pcb", "export", "svg", "--mode-single", "--page-size-mode", "0", "--exclude-drawing-sheet",
             "--drill-shape-opt", "2", "-l", L, "-o", f, proj / f"{B}.kicad_pcb"])
        (d / f"{L}.svg").write_text(normalise_svg(f.read_text(encoding="utf-8"), fr["box_mm"]), encoding="utf-8",
                                    newline="\n")

    with cf.ThreadPoolExecutor(4) as ex:
        list(ex.map(one, layers))


# ------------------------------------------------------------------------------------------------- GLB / renders
def glb_patch(src: Path, dst: Path):
    """asset.copyright set, the export date and the scratch file name dropped (reproducible files)."""
    b = src.read_bytes()
    magic, ver, _ = struct.unpack("<4sII", b[:12])
    jl, jt = struct.unpack("<I4s", b[12:20])
    js = json.loads(b[20:20 + jl])
    rest = b[20 + jl:]
    a = js.setdefault("asset", {})
    a["copyright"] = COPYRIGHT_GLB
    ex = a.get("extras") or {}
    for k in ("generated_at", "source_pcb_file", "pcb_name"):
        ex.pop(k, None)
    a["extras"] = ex
    jb = json.dumps(js, separators=(",", ":")).encode("utf-8")
    jb += b" " * (-len(jb) % 4)
    total = 12 + 8 + len(jb) + len(rest)
    dst.write_bytes(struct.pack("<4sII", magic, ver, total) + struct.pack("<I4s", len(jb), jt) + jb + rest)


def step_glb(B: str, proj: Path, bout: Path):
    f = proj / "_model.glb"
    run([KCLI, "pcb", "export", "glb", "-f", "--include-tracks", "--include-pads", "--include-zones",
         "--include-silkscreen", "--include-soldermask", "-o", f, proj / f"{B}.kicad_pcb"])
    glb_patch(f, bout / "model.glb")


def alpha_box(im: Image.Image, pad=12) -> tuple:
    """The box of im's visible pixels (alpha > 8) plus `pad`, within the image."""
    bb = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not bb:
        return (0, 0, im.width, im.height)
    x0, y0, x1, y1 = bb
    return (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))


THUMB_IOU_MIN = 0.97


def left_edge(cov: np.ndarray) -> float:
    """The leftmost edge of a shape in `cov` (coverage 0..1, rows x columns; edge convention: pixel i spans [i, i+1)):
    per row x_ref minus the coverage summed left of x_ref (x_ref = 2 px past the row's first full pixel: exact for a
    straight anti-aliased edge); the minimum over the rows = the straight part of the side."""
    best = None
    for row in cov:
        full = np.flatnonzero(row >= 0.99)
        if len(full):
            x_ref = min(len(row), int(full[0]) + 2)
            e = x_ref - float(row[:x_ref].sum())
            best = e if best is None else min(best, e)
    return best


def shape_box(cov: np.ndarray) -> list:
    """[left, top, right, bottom] of the shape in `cov`, sub-pixel (left_edge on each side)."""
    H, W = cov.shape
    return [left_edge(cov), left_edge(cov.T), W - left_edge(cov[:, ::-1]), H - left_edge(cov.T[:, ::-1])]


def outline_coverage(outline: list, size: tuple, box: list, mm: tuple, ss: int = 8) -> np.ndarray:
    """The board outline (geometry.json, um) drawn into a size = (W, H) image whose board box (edge convention) is
    `box` = [x0, y0, x1, y1] px for the board's mm = (w, h): coverage 0..255, 8 x 8 supersampled."""
    W, H = size
    kx, ky = (box[2] - box[0]) / mm[0], (box[3] - box[1]) / mm[1]
    SH = 4
    im = np.zeros((H * ss, W * ss), np.uint8)
    for poly in outline:
        rings = []
        for r in poly:
            a = np.asarray(r, float).reshape(-1, 2) / 1000.0
            uv = np.stack([(box[0] + a[:, 0] * kx) * ss - 0.5, (box[1] + a[:, 1] * ky) * ss - 0.5], 1)
            rings.append(np.round(uv * (1 << SH)).astype(np.int32))
        cv2.fillPoly(im, rings, 255, cv2.LINE_8, SH)
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)


# ---- the site's board turn (docs/SITE.md section 39) and the images "seen from below": exact pixel operations
# An image of the board in the site's views = the top view (KiCad's x right, y down), turned `turn` degrees COUNTER-
# clockwise on screen (site/content/boards.yaml `turn`: S304_Nano_27FPS 90, multiples of 90 only), then, for the bottom
# face "seen from below", mirrored left-right (the 3D tab's bottom view and KiCad's: the top view mirrored on screen).
def board_turn(B: str) -> int:
    """The site's turn of board B (site/content/boards.yaml `turn`, degrees counter-clockwise seen from the top)."""
    texts = yaml.safe_load((ROOT / "site" / "content" / "boards.yaml").read_text(encoding="utf-8"))
    t = int(((texts.get("boards") or {}).get(B) or {}).get("turn", 0)) % 360
    if t % 90:
        raise ValueError(f"{B}: boards.yaml turn {t} is not a multiple of 90")
    return t


def orient_img(im: Image.Image, turn: int = 0, mirror: bool = False) -> Image.Image:
    """The top-view image turned counter-clockwise by `turn` (exact: PIL's ROTATE_* are counter-clockwise), then
    mirrored left-right when `mirror` (seen from below)."""
    k = (turn // 90) % 4
    if k:
        im = im.transpose({1: Image.Transpose.ROTATE_90, 2: Image.Transpose.ROTATE_180, 3: Image.Transpose.ROTATE_270}[k])
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if mirror else im


def orient_arr(a: np.ndarray, turn: int = 0, mirror: bool = False) -> np.ndarray:
    """orient_img for an array (rows = y): np.rot90 turns counter-clockwise as displayed."""
    a = np.rot90(a, (turn // 90) % 4)
    return np.ascontiguousarray(a[:, ::-1] if mirror else a)


def unorient_box(size, box, turn: int = 0, mirror: bool = False) -> tuple:
    """(size, box) of an oriented image (box: edge convention [x0, y0, x1, y1]) -> the same in the top-view image it
    was made from by orient_img: the mirror undone, then the turn (one clockwise quarter turn at a time)."""
    (w, h), (x0, y0, x1, y1) = size, box
    if mirror:
        x0, x1 = w - x1, w - x0
    for _ in range((turn // 90) % 4):
        # a clockwise quarter turn of a w x h image: (x, y) -> (h - y, x), size (h, w)
        x0, y0, x1, y1 = h - y1, x0, h - y0, x1
        w, h = h, w
    return (w, h), [x0, y0, x1, y1]


def outline_oriented(outline: list, size: tuple, box: list, mm: tuple, turn: int = 0, mirror: bool = False) -> np.ndarray:
    """outline_coverage for an oriented image (its board box `box` as shown): drawn in the top view, then oriented."""
    s0, b0 = unorient_box(size, box, turn, mirror)
    return orient_arr(outline_coverage(outline, s0, b0, mm), turn, mirror)


def filled(mask: np.ndarray) -> np.ndarray:
    """The mask with its holes filled (the drilled holes of a render; every board outline is one ring)."""
    cnts, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    out = np.zeros(mask.shape, np.uint8)
    cv2.drawContours(out, cnts, -1, 1, -1)
    return out > 0


# kicad-cli pcb render's camera turns for the site's board turn (docs/SITE.md section 39), checked on the images
# (S304_Nano_27FPS, turn 90: the new render against the old one turned by np.rot90, mean |RGB difference| 0.8 / 1.8
# levels for the right direction, 37-39 for the wrong one): `--rotate 0,0,a` turns the top render counter-clockwise on
# screen by a (as section 37 measured) and the bottom render (--side bottom) CLOCKWISE by a, i.e. the same turn about
# the board's normal seen from below: the bottom render stays the top render mirrored left-right, as the 3D tab's
# bottom view and the site's bottom image; -a would turn the bottom render counter-clockwise (the first try)
def render_rotate(view: str, turn: int) -> list:
    """kicad-cli's --rotate arguments of the render job `view` for a board the site turns by `turn` degrees."""
    if view == "iso":
        return ["--rotate", f"-40,0,{30 + turn}"]
    return ["--rotate", f"0,0,{turn}"] if turn else []


def step_render(B: str, proj: Path, bout: Path, geo: dict):
    """top / bottom / iso (kicad-cli pcb render, stack-up colours, transparent), cropped to their alpha. The home
    tile's thumb maps the board exactly (docs/SITE.md sections 6, 7): a basic-quality render of a copy with every 3D
    model hidden (the same camera: kicad-cli centres the board's box; basic and high place it alike) gives the board's
    box in render px; the crop and the resizes carry it into top.avif and thumb.avif -> render/_render.json (+ the
    check: that bare board, cropped and resized the same way, against the outline drawn with the mapping, IoU). The
    site's board turn (boards.yaml `turn`, section 39) turns KiCad's cameras too (render_rotate)."""
    d = bout / "render"
    d.mkdir(parents=True, exist_ok=True)
    turn = board_turn(B)
    jobs = {"top": ["--side", "top", *render_rotate("top", turn), "-w", "1600", "-h", "1600"],
            "bottom": ["--side", "bottom", *render_rotate("bottom", turn), "-w", "1600", "-h", "1600"],
            "iso": ["--side", "top", *render_rotate("iso", turn), "--zoom", "0.8", "-w", "1600", "-h", "1200"]}
    pcb = proj / f"{B}.kicad_pcb"

    def render(f, args, quality="high", src=pcb):
        run([KCLI, "pcb", "render", "--quality", quality, "--use-board-stackup-colors", "--background", "transparent",
             *args, "-o", f, src])
        return Image.open(f).convert("RGBA")

    def one(k):
        raw = render(proj / f"_render_{k}.png", jobs[k])
        box = alpha_box(raw)
        im = raw.crop(box)
        im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(d / f"{k}.avif", "AVIF", quality=Q_RENDER, speed=6)
        info = {"image": list(raw.size), "crop": list(box), "size": list(im.size)}
        if k == "top":
            t = im.copy()
            t.thumbnail((480, 480), Image.LANCZOS)
            t.save(d / "thumb.avif", "AVIF", quality=Q_RENDER, speed=6)
            info["thumb_size"] = list(t.size)
            # the board alone, the same camera
            bare = proj / f"_bare_{B}.kicad_pcb"
            bare.write_text(re.sub(r'(\(model\s+"[^"]*")', r"\1 (hide yes)", pcb.read_text(encoding="utf-8")),
                            encoding="utf-8", newline="\n")
            araw = render(proj / "_render_bare.png", jobs[k], "basic", bare).getchannel("A")
            if araw.size != raw.size:
                raise RuntimeError(f"{B}: the bare render is {araw.size}, the render {raw.size}")
            info["bare_alpha"] = araw
        return k, info

    with cf.ThreadPoolExecutor(3) as ex:
        res = dict(ex.map(one, jobs))
    top = res["top"]
    araw = top.pop("bare_alpha")
    rb = shape_box(np.asarray(araw, np.float32) / 255)           # the board's box in the raw render
    cx0, cy0, cx1, cy1 = top["crop"]
    mm = (geo["size"][0] / 1000, geo["size"][1] / 1000)
    mm_shown = mm[::-1] if turn % 180 else mm                    # the board's mm along the image's x / y

    def carry(size):
        sx, sy = size[0] / (cx1 - cx0), size[1] / (cy1 - cy0)
        return [round((rb[0] - cx0) * sx, 3), round((rb[1] - cy0) * sy, 3), round((rb[2] - cx0) * sx, 3),
                round((rb[3] - cy0) * sy, 3)]
    tsize = top.pop("thumb_size")
    frames = {"top": {"size": top["size"], "board_px": carry(top["size"])},
              "thumb": {"size": tsize, "board_px": carry(tsize)}}
    # the check: the bare board in the thumb (the same crop and resizes) against the outline drawn with the mapping
    tb = frames["thumb"]["board_px"]
    a_t = araw.crop(tuple(top["crop"])).resize(tuple(top["size"]), Image.LANCZOS).resize(tuple(tsize), Image.LANCZOS)
    m_r = filled(np.asarray(a_t) >= 128)
    m_o = outline_oriented(geo["outline"], tsize, tb, mm, turn) >= 128
    iou = float((m_r & m_o).sum() / max(1, (m_r | m_o).sum()))
    kx, ky = (rb[2] - rb[0]) / mm_shown[0], (rb[3] - rb[1]) / mm_shown[1]
    write_json(d / "_render.json", {"renders": res, "turn": turn, "board_px_raw": [round(v, 3) for v in rb],
                                    "px_per_mm_raw": [round(kx, 4), round(ky, 4)], "frames": frames,
                                    "check": {"iou": round(iou, 4), "aspect": round(kx / ky, 5)}}, pretty=True)
    return {"iou": round(iou, 4), "aspect": round(kx / ky, 5)}


def step_thumb(B: str, bout: Path, geo: dict):
    """render/thumb_photo.avif: the board's top photo (the rectified F.Mask photo's 2048 px preview) resampled into
    thumb.avif's exact pixel box (the board box of render/_render.json; Lanczos over a sub-pixel source box), its alpha
    the board outline: on the home page the photo replaces the render on the same outline (the owner, 2026-12-14)."""
    rj = bout / "render" / "_render.json"
    ent = next((e for e in photo_entries(B) if "F.Mask" in e["layers"]), None)
    if not rj.exists() or not ent:
        return None
    rd = json.loads(rj.read_text(encoding="utf-8"))
    th = rd["frames"]["thumb"]
    return thumb_photo(bout, geo, th["size"], th["board_px"], bout / "render" / "thumb_photo.avif", ent,
                       turn=rd.get("turn", 0))


def top_photo(bout: Path, face: str = "F") -> tuple:
    """The board's top (face F) or bottom (face B) photo in the DATA (board.json photos: the one holding F.Mask /
    B.Mask: the face's outer photo) and its 2048 px preview, or (None, None): site_shots.py has no repository photo list
    (pages.yml's web job reads the data only)."""
    meta = json.loads((bout / "board.json").read_text(encoding="utf-8"))
    p = next((p for p in meta.get("photos", []) if f"{face}.Mask" in p["layers"]), None)
    f = bout / "photos" / p["slug"] / "preview_2048.avif" if p else None
    return (p, f) if f and f.exists() else (None, None)


def thumb_photo(bout: Path, geo: dict, size, board_px, dst: Path, ent: dict | None = None, turn: int = 0,
                face: str = "F"):
    """The board's top photo (the rectified F.Mask photo's 2048 px preview) resampled into an image of `size` whose
    board box (edge convention) is `board_px` -- Lanczos over a sub-pixel source box --, its alpha the board outline:
    the home tile's hover photo on the render's own outline. Used for KiCad's thumb (step thumb) and the 3D render's
    (tools/site_shots.py, docs/SITE.md section 35). `ent`: the photos.yaml entry; else the data's own photo list.
    `turn`: the site's board turn (section 39): size / board_px are the turned image's; the photo is made in the top
    view and turned exactly (orient_img). face "B": the bottom photo (B.Mask, stored in top view like every photo)
    mirrored to "seen from below" like the bottom render (the home tile's back, section 40)."""
    if ent is not None:
        f = bout / "photos" / slug("+".join(ent["layers"])) / "preview_2048.avif"
        layers = ent["layers"]
    else:
        p, f = top_photo(bout, face)
        layers = p["layers"] if p else None
    if not layers or not f or not f.exists():
        return None
    mirror = face == "B"
    size_shown = list(size)
    size, board_px = unorient_box(size, board_px, turn, mirror)
    (tw, tht), (x0, y0, x1, y1) = size, board_px
    mm = (geo["size"][0] / 1000, geo["size"][1] / 1000)
    kx, ky = (x1 - x0) / mm[0], (y1 - y0) / mm[1]                # thumb px per mm
    src = Image.open(f).convert("RGB")
    W8, H8 = frame_of(geo)["grid_px"]
    spx, spy = S_PX_PER_MIL * src.width / W8, S_PX_PER_MIL * src.height / H8   # preview px per mil
    # thumb (edge convention) -> board mm -> preview (edge convention: board mil + the margin, times px per mil)
    box = [((0 - x0) / kx / MIL_MM + MARGIN_MIL) * spx, ((0 - y0) / ky / MIL_MM + MARGIN_MIL) * spy,
           ((tw - x0) / kx / MIL_MM + MARGIN_MIL) * spx, ((tht - y0) / ky / MIL_MM + MARGIN_MIL) * spy]
    pad = int(math.ceil(max(0.0, -box[0], -box[1], box[2] - src.width, box[3] - src.height))) + 2
    canvas = Image.new("RGB", (src.width + 2 * pad, src.height + 2 * pad))
    canvas.paste(src, (pad, pad))
    im = canvas.resize((tw, tht), Image.LANCZOS, box=tuple(v + pad for v in box)).convert("RGBA")
    im.putalpha(Image.fromarray(outline_coverage(geo["outline"], (tw, tht), list(board_px), mm)))
    im = orient_img(im, turn, mirror)
    if list(im.size) != size_shown:
        raise RuntimeError(f"{dst.name}: {im.size} != {size_shown}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "AVIF", quality=Q_RENDER, speed=6)
    return {"photo": "+".join(layers), "size": size_shown, "turn": turn, "mirrored": mirror}


# ------------------------------------------------------------------------------------------------- the 3D-render shots
# The Overview / home images made by the site's own 3D viewer in each board's default look (docs/SITE.md section 35):
# site/scripts/shots.mjs (`npm run shots`, the browser half) + tools/site_shots.py (crop, resize, AVIF, the home photo).
# This file owns their place in the data contract: board.json `shots` / `shot_frames` / `shot_look`, index.json's
# tile, and the checks (also run by site_data.py --check when a board has them: never in pages.yml's data job, which
# runs before them).
SHOT_DIR = "render3d"
# thumb_bottom / thumb_photo_bottom: the home tile's back (section 40), in thumb's frame and board box
SHOT_KEYS = ("top", "bottom", "iso", "thumb", "thumb_photo", "thumb_bottom", "thumb_photo_bottom")
SHOT_MAX, SHOT_THUMB = 1200, 480
SHOT_IOU_MIN = 0.995           # the bare board vs the outline at the analytic box, and vs the photo's outline (thumb px)
SHOT_EDGE_MAX_PX = 0.25        # the same, each side of the box (thumb px)
SHOT_LOOK = {"blue": "L2-PB-", "green": "L2-PG-"}    # the default look's rig + palette by mask family (looks.ts)


def shot_fields(bout: Path, out: Path) -> dict:
    """board.json's shot entries: the files present in boards/<B>/render3d/, their board boxes (the _shots.json the
    shots wrote; else the ones board.json already holds), the look they were drawn in; all None without shots."""
    d = bout / SHOT_DIR
    files = {k: rel_url(d / f"{k}.avif", out) for k in SHOT_KEYS if (d / f"{k}.avif").exists()}
    if not files:
        return {"shots": None, "shot_frames": None, "shot_look": None}
    sj = d / "_shots.json"
    if sj.exists():
        s = json.loads(sj.read_text(encoding="utf-8"))
        frames, look = s["frames"], s["look"]
    else:
        old = json.loads((bout / "board.json").read_text(encoding="utf-8")) if (bout / "board.json").exists() else {}
        frames, look = old.get("shot_frames"), old.get("shot_look")
    return {"shots": files, "shot_frames": frames, "shot_look": look}


def tile_fields(m: dict) -> dict:
    """index.json's tile of a board: the 3D render's thumb (section 35) when the board has the shots, else KiCad's
    (section 7); the top photo in the same pixel box (thumb_board_px = the board's box in both images)."""
    sh, fr = m.get("shots") or {}, m.get("shot_frames") or {}
    if sh.get("thumb") and sh.get("thumb_photo") and fr.get("thumb"):
        t = {"thumb": sh["thumb"], "thumb_kind": "3d", "photo_thumb": sh["thumb_photo"],
             "thumb_size": fr["thumb"]["size"], "thumb_board_px": fr["thumb"]["board_px"]}
        # the tile's back (section 40): the bottom render and the bottom photo, seen from below, in the same frame
        if sh.get("thumb_bottom") and sh.get("thumb_photo_bottom"):
            t.update(thumb_bottom=sh["thumb_bottom"], photo_thumb_bottom=sh["thumb_photo_bottom"])
        return t
    out = {"thumb": m["renders"].get("thumb"), "thumb_kind": "kicad",
           # the top photo in the thumb's pixel box (the same board box: thumb_board_px); else the preview
           "photo_thumb": m["renders"].get("thumb_photo") or next(
               (p["previews"]["1024"]["src"] for p in m["photos"] if "F.Mask" in p["layers"] and "1024" in p["previews"]), None)}
    if m.get("render_frames") and m["renders"].get("thumb_photo"):
        out.update(thumb_size=m["render_frames"]["thumb"]["size"], thumb_board_px=m["render_frames"]["thumb"]["board_px"])
    return out


def solid_coverage(a: np.ndarray) -> np.ndarray:
    """A render's alpha (0..1) with its drilled holes filled: the board's own coverage (its anti-aliased outer edge
    kept as it is) for shape_box."""
    c = a.copy()
    c[filled(a >= 0.5) & (a < 0.5)] = 1.0
    return c


def alpha_of(f: Path) -> np.ndarray:
    """An image's coverage 0..1: its alpha, or a grey image itself (an alpha saved alone, e.g. _bare_thumb.png)."""
    with Image.open(f) as im:
        a = im if im.mode == "L" else im.convert("RGBA").getchannel("A")
        return np.asarray(a, np.float32) / 255


def check_shots(B: str, out: Path, problems: list) -> dict | None:
    """The shots of one board, when it has them (None: no render3d/, e.g. pages.yml's data job): every image there,
    the sizes (at most 1200 / 480 px; thumb_photo = thumb = shot_frames.thumb), a transparent background (alpha 0 at
    the corners) and the board with the parts over it in frame (nothing at the frame's edge but a part past the
    outline: the sides `cut` in _shots.json), the board's default look, the site's board turn (section 39: the shots
    made with board.json's `turn`), and the home photo's alignment: the bare board (parts hidden, the same camera)
    against the outline drawn at the analytic board box, and against the photo's own outline, IoU >= SHOT_IOU_MIN and
    each side of the box within SHOT_EDGE_MAX_PX; the same for the tile's BACK (section 40: the bare bottom board in
    thumb_bottom's pixels against the outline seen from below at the FRONT's board box -- the board stays in place --
    and against the bottom photo's outline)."""
    bout = out / "boards" / B
    d = bout / SHOT_DIR
    if not d.exists():
        return None
    n0 = len(problems)
    meta = json.loads((bout / "board.json").read_text(encoding="utf-8"))
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    for k in SHOT_KEYS:
        if not (d / f"{k}.avif").exists():
            problems.append(f"{B}: {SHOT_DIR}/{k}.avif missing (npm run shots)")
    if len(problems) > n0:
        return None
    sh, fr = meta.get("shots") or {}, meta.get("shot_frames") or {}
    if sorted(sh) != sorted(SHOT_KEYS) or not fr.get("thumb") or not fr.get("top"):
        problems.append(f"{B}: board.json has no shots / shot_frames (tools/site_shots.py writes them)")
        return None
    sj = d / "_shots.json"
    if not sj.exists():
        problems.append(f"{B}: {SHOT_DIR}/_shots.json missing (tools/site_shots.py)")
        return None
    s = json.loads(sj.read_text(encoding="utf-8"))
    fam = (meta.get("skin") or {}).get("family")
    if s.get("look") != s.get("def") or not str(s.get("look", "")).startswith(SHOT_LOOK.get(fam, "?")):
        problems.append(f"{B}: the shots' look {s.get('look')} is not the board's default ({s.get('def')}, a {fam} board)")
    turn = int(meta.get("turn") or 0)
    if int(s.get("turn") or 0) != turn:
        problems.append(f"{B}: the shots were made with turn {s.get('turn')}, board.json says {turn} (npm run shots)")
    sizes = {}
    for k in SHOT_KEYS:
        with Image.open(d / f"{k}.avif") as im:
            sizes[k] = list(im.size)
            a = np.asarray(im.convert("RGBA").getchannel("A"))
        lim = SHOT_THUMB if k.startswith("thumb") else SHOT_MAX
        if max(im.size) > lim:
            problems.append(f"{B}: {SHOT_DIR}/{k}.avif is {im.size}, more than {lim} px")
        # the corners transparent, except where the frame cuts a part past the outline on purpose (docs/SITE.md
        # section 37: framed by the board; Nano's USB-C plug runs off the bottom / the angled view's bottom right)
        cut = set((s.get("images") or {}).get({"thumb": "top", "thumb_bottom": "bottom"}.get(k, k), {}).get("cut") or [])
        corners = {("top", "left"): a[0, 0], ("top", "right"): a[0, -1], ("bottom", "left"): a[-1, 0],
                   ("bottom", "right"): a[-1, -1]}
        if not k.startswith("thumb_photo") and max([v for c, v in corners.items() if not cut & set(c)] or [0]) > 8:
            problems.append(f"{B}: {SHOT_DIR}/{k}.avif: no transparent background (alpha at the corners)")
    for k, v in (s.get("images") or {}).items():
        if v.get("edge_alpha", 255) > 8:        # (tools/site_shots.py: the sides not cut on purpose)
            problems.append(f"{B}: the {k} frame cuts the board or a part over it (alpha {v['edge_alpha']} at its edge)")
    if len({str(sizes[k]) for k in ("thumb", "thumb_photo", "thumb_bottom", "thumb_photo_bottom")}) != 1 \
            or sizes["thumb"] != list(fr["thumb"]["size"]):
        problems.append(f"{B}: the four tile images differ in size: {[sizes[k] for k in SHOT_KEYS[3:]]} / shot_frames "
                        f"{fr['thumb']['size']}")
    if sizes["top"] != list(fr["top"]["size"]):
        problems.append(f"{B}: top.avif {sizes['top']} != shot_frames.top {fr['top']['size']}")
    # the alignment, recomputed from the files: the bare board's alpha in the thumb's pixels (_bare_thumb.png)
    tb = fr["thumb"]["board_px"]
    mm = (geo["size"][0] / 1000, geo["size"][1] / 1000)
    size = tuple(fr["thumb"]["size"])
    iou = lambda a, b: float((a & b).sum() / max(1, (a | b).sum()))   # noqa: E731
    res = {}
    # front: thumb + thumb_photo; back (seen from below, mirrored): thumb_bottom + thumb_photo_bottom at the same box
    for face, bare_f, photo_f, mirror in (("front", "_bare_thumb.png", "thumb_photo.avif", False),
                                          ("back", "_bare_thumb_bottom.png", "thumb_photo_bottom.avif", True)):
        bt = d / bare_f
        if not bt.exists():
            problems.append(f"{B}: {SHOT_DIR}/{bare_f} missing (tools/site_shots.py)")
            return None
        bare = alpha_of(bt)
        m_bare = filled(bare >= 0.5)
        m_out = outline_oriented(geo["outline"], size, tb, mm, turn, mirror) >= 128
        photo = alpha_of(d / photo_f)
        sb = shape_box(solid_coverage(bare))
        sp = shape_box(photo)
        r = {"iou_camera": round(iou(m_bare, m_out), 5), "iou_photo": round(iou(m_bare, photo >= 0.5), 5),
             "edge_camera_px": round(max(abs(a - b) for a, b in zip(sb, tb)), 3),
             "edge_photo_px": round(max(abs(a - b) for a, b in zip(sb, sp)), 3)}
        if min(r["iou_camera"], r["iou_photo"]) < SHOT_IOU_MIN or max(r["edge_camera_px"], r["edge_photo_px"]) > SHOT_EDGE_MAX_PX:
            problems.append(f"{B}: the home tile's {face} photo is not on the 3D render's board: {r}")
        res.update(r if face == "front" else {f"{k}_back": v for k, v in r.items()})
    res["sizes"] = sizes
    return res


# ------------------------------------------------------------------------------------------------- photos
def photo_entries(B: str) -> list:
    y = yaml.safe_load((ROOT / "photo" / B / "photos.yaml").read_text(encoding="utf-8"))
    return y["photos"]


def photo_area(entry: dict) -> list:
    """The published AVIF's photo without its caption strip: [0, 0, w, h] in its pixels. tools/publish_photos.py puts
    the strip ("<owner> <year> - <board> - <layers>", caption_strip_px rows) BELOW the crop (crop_px), so the photo is
    the AVIF's top crop_px height rows; the viewers never show the strip (the Layers info line credits the photo)."""
    x0, y0, x1, y1 = entry["crop_px"]
    w, h = x1 - x0, y1 - y0
    if entry.get("size_px") and list(entry["size_px"]) != [w, h + int(entry.get("caption_strip_px", 0))]:
        raise ValueError(f"{entry['files'][0]}: size_px {entry['size_px']} != crop {w} x {h} + strip "
                         f"{entry.get('caption_strip_px')}")
    return [0, 0, w, h]


def photo_px(b: "fa.Board", xs: np.ndarray, ys: np.ndarray, crop) -> np.ndarray:
    """Grid pixel centres (board mil, a meshgrid's axes) -> published AVIF px (x, y planes), as rectify samples."""
    gx, gy = np.meshgrid(xs, ys)
    px = b.to_px(np.stack([gx.ravel(), gy.ravel()], 1) * (MIL_MM / b.mm_per_unit)) - np.asarray(crop, float)
    return px.reshape(len(ys), len(xs), 2)


def rectify(B: str, entry: dict, geo: dict) -> np.ndarray:
    """The photo of `entry` resampled onto the board grid (S px per mil, MARGIN_MIL margin): pixel (i, j) covers board
    mil [i/S - M, (i+1)/S - M); its centre is sampled (bicubic) where tools/fa.py maps that board point on the photo
    (frame + the photo layer's registration field) minus the published crop. Only the photo area is sampled (the
    caption strip below it is cut off first): outside it the grid is black, as beyond the photo's other edges (the
    frame's margin reaches past the photo's bottom on six boards: the strip's top half showed in the Layers tiles)."""
    b = fa.Board(B)
    b.use_layer(entry["photo_layer"])
    src = cv2.cvtColor(np.asarray(Image.open(ROOT / "photo" / B / entry["files"][0]).convert("RGB")), cv2.COLOR_RGB2BGR)
    _, _, pw, ph = photo_area(entry)
    src = np.ascontiguousarray(src[:ph, :pw])
    crop = entry["crop_px"][:2]
    fr = frame_of(geo)
    W, H = fr["grid_px"]
    S, M = S_PX_PER_MIL, MARGIN_MIL
    out = np.zeros((H, W, 3), np.uint8)
    xs = (np.arange(W, dtype=np.float64) + 0.5) / S - M
    for y0 in range(0, H, 512):
        y1 = min(H, y0 + 512)
        px = photo_px(b, xs, (np.arange(y0, y1, dtype=np.float64) + 0.5) / S - M, crop).astype(np.float32)
        out[y0:y1] = cv2.remap(src, px[..., 0], px[..., 1], cv2.INTER_CUBIC,
                               borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
    return out


STRIP_IN_PX = 3            # a grid pixel "shows the strip" when its sample lies this far inside the strip (bicubic: 2)
STRIP_MAX_MEAN = 4.0       # the strip's pixels: background (24, 24, 24), text white; the photo's black: ~0 after AVIF
STRIP_MAX_BRIGHT = 0.001   # share of those pixels above 40 (the text) allowed


def strip_mask(b: "fa.Board", entry: dict, xs: np.ndarray, ys: np.ndarray, k: float = STRIP_IN_PX) -> np.ndarray:
    """True where the grid pixel centre (xs, ys: board mil) samples the published AVIF's caption strip at least k px
    inside it (k < 0: within -k px of it)."""
    _, _, pw, ph = photo_area(entry)
    sh = int(entry.get("caption_strip_px", 0))
    p = photo_px(b, xs, ys, entry["crop_px"][:2])
    return (p[..., 1] >= ph + k) & (p[..., 1] < ph + sh - k) & (p[..., 0] >= k) & (p[..., 0] < pw - k)


def check_photo_strip(B: str, bout: Path, problems: list) -> dict:
    """No viewer photo shows the caption strip: every grid pixel whose sample would fall inside the published AVIF's
    caption strip is black in the top tile level (the Layers tiles) and in preview_2048 (the Overview strip, the 3D
    photo skin, the layer stack's planes, the home thumb), and the photos step recorded the strip-free box."""
    rec = bout / "_photos.json"
    recs = {r["id"]: r for r in json.loads(rec.read_text(encoding="utf-8"))} if rec.exists() else {}
    S, M = S_PX_PER_MIL, MARGIN_MIL
    stats = {}
    for e in photo_entries(B):
        pid = "+".join(e["layers"])
        d = bout / "photos" / slug(pid)
        tj = d / "tiles.json"
        if not tj.exists():
            continue
        if recs.get(pid, {}).get("source_box") != photo_area(e):
            problems.append(f"{B}: {pid}: the photos step did not record the strip-free box {photo_area(e)} "
                            f"(old data: site_data.py --only photos)")
        b = fa.Board(B)
        b.use_layer(e["photo_layer"])
        t = json.loads(tj.read_text(encoding="utf-8"))
        W, H = t["levels"][-1]
        z = len(t["levels"]) - 1
        # which top-level tiles can hold strip pixels (a coarse 8 px pass), then their pixels exactly
        cx = (np.arange(0, W, 8) + 0.5) / S - M
        cy = (np.arange(0, H, 8) + 0.5) / S - M
        coarse = strip_mask(b, e, cx, cy, -8) if e.get("caption_strip_px") else None   # loose: no tile missed
        vals = []
        if coarse is not None and coarse.any():
            ys_, xs_ = np.nonzero(coarse)
            for ty, tx in sorted({(int(y * 8 // TILE), int(x * 8 // TILE)) for y, x in zip(ys_, xs_)}):
                f = d / "tiles" / str(z) / f"{tx}_{ty}.avif"
                im = np.asarray(Image.open(f).convert("RGB"))
                h, w = im.shape[:2]
                mk = strip_mask(b, e, (np.arange(tx * TILE, tx * TILE + w) + 0.5) / S - M,
                                (np.arange(ty * TILE, ty * TILE + h) + 0.5) / S - M)
                vals.append(im[mk].max(1))
        pv = d / "preview_2048.avif"
        pvals = []
        if pv.exists() and coarse is not None and coarse.any():
            im = np.asarray(Image.open(pv).convert("RGB"))
            h, w = im.shape[:2]
            mk = strip_mask(b, e, (np.arange(w) + 0.5) * (W / w) / S - M, (np.arange(h) + 0.5) * (H / h) / S - M)
            mk = cv2.erode(mk.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0     # clear of the Lanczos kernel
            pvals.append(im[mk].max(1))
        for name, vv in (("tiles", vals), ("preview_2048", pvals)):
            v = np.concatenate(vv) if vv else np.zeros(0, np.uint8)
            if not v.size:
                continue
            mean, bright = float(v.mean()), float((v > 40).mean())
            stats[f"{pid} {name}"] = {"px": int(v.size), "mean": round(mean, 2), "bright": round(bright, 5)}
            if mean > STRIP_MAX_MEAN or bright > STRIP_MAX_BRIGHT:
                problems.append(f"{B}: {pid} {name}: the caption strip shows ({v.size} px where the strip maps: mean "
                                f"{mean:.1f}, {100 * bright:.2f} % bright; site_data.py --only photos)")
    return stats


def copper_raster(geo: dict, L: str, S: float) -> np.ndarray:
    """The copper of layer L drawn from geometry.json on a grid of S px per mil with the frame's margin."""
    fr = frame_of(geo)
    k = S / S_PX_PER_MIL
    W, H = int(round(fr["grid_px"][0] * k)), int(round(fr["grid_px"][1] * k))
    SH = 4
    F = S * (1 << SH)

    def P(xs):
        a = np.asarray(xs, float).reshape(-1, 2) / 25.4
        return np.round((a + MARGIN_MIL) * F - 0.5 * (1 << SH)).astype(np.int32)

    im = np.zeros((H, W), np.uint8)
    for z in geo["zones"]:
        if z["layer"] == L:
            for poly in z["polys"]:
                cv2.fillPoly(im, [P(r) for r in poly], 255, cv2.LINE_AA, SH)
    for t in geo["tracks"][L]:
        a, c = P(t[0:2])[0], P(t[2:4])[0]
        cv2.line(im, (int(a[0]), int(a[1])), (int(c[0]), int(c[1])), 255, max(1, int(round(t[4] / 25.4 * S))),
                 cv2.LINE_AA, SH)
    for p in geo["pads"]:
        polys = p.get("poly") if L in p.get("flashed", []) else None
        if L in p.get("flashed", []) and polys is None:
            polys = (p.get("poly_by_layer") or {}).get(L)
        for poly in polys or []:
            cv2.fillPoly(im, [P(r) for r in poly], 255, cv2.LINE_AA, SH)
    for v in geo["vias"]:
        dd = v["d"].get(L, 0)
        if dd:
            c = P(v["at"])[0]
            cv2.circle(im, (int(c[0]), int(c[1])), int(round(dd / 2 / 25.4 * F)), 255, -1, cv2.LINE_AA, SH)
    for v in geo["vias"]:
        c = P(v["at"])[0]
        cv2.circle(im, (int(c[0]), int(c[1])), int(round(v["drill"] / 2 / 25.4 * F)), 0, -1, cv2.LINE_AA, SH)
    return im


def align_shift(geo: dict, L: str, photo_bgr: np.ndarray, S: float = 4.0) -> dict:
    """Edge phase correlation of the copper artwork against the rectified photo in 128 x 128 mil tiles."""
    k = S / S_PX_PER_MIL
    ph = cv2.cvtColor(cv2.resize(photo_bgr, None, fx=k, fy=k, interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    art = copper_raster(geo, L, S)
    h = min(ph.shape[0], art.shape[0])
    w = min(ph.shape[1], art.shape[1])

    def edges(im):
        g = cv2.GaussianBlur(im[:h, :w].astype(np.float32), (0, 0), 1.5)
        return cv2.magnitude(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1))

    ea, ep = edges(art), edges(ph)
    T = int(128 * S)
    win = cv2.createHanningWindow((T, T), cv2.CV_32F)
    sh = []
    for y in range(0, h - T + 1, T):
        for x in range(0, w - T + 1, T):
            a, p = ea[y:y + T, x:x + T], ep[y:y + T, x:x + T]
            if a.std() < 1 or p.std() < 1:
                continue
            (dx, dy), resp = cv2.phaseCorrelate(a, p, win)
            if resp > 0.05 and math.hypot(dx, dy) < 10 * S:
                sh.append((dx / S, dy / S, resp))
    if not sh:
        return {"layer": L, "tiles": 0}
    a = np.array(sh)
    return {"layer": L, "tiles": len(sh), "median_mil": [round(float(np.median(a[:, 0])), 3),
            round(float(np.median(a[:, 1])), 3)], "response": round(float(np.median(a[:, 2])), 3)}


def write_tiles(pil: Image.Image, d: Path) -> dict:
    """The tile pyramid of a rectified photo: level z (0 = the smallest, one tile) .. top (the full grid), each level
    half the size of the next (ceil), cut into TILE px tiles <z>/<x>_<y>.avif (AVIF q50; edge tiles smaller)."""
    levels = [pil]
    while max(levels[-1].size) > TILE:
        w, h = levels[-1].size
        levels.append(levels[-1].resize(((w + 1) // 2, (h + 1) // 2), Image.LANCZOS))
    levels.reverse()
    if (d / "tiles").exists():
        shutil.rmtree(d / "tiles")
    jobs = []
    for z, im in enumerate(levels):
        (d / "tiles" / str(z)).mkdir(parents=True, exist_ok=True)
        for ty in range(0, im.height, TILE):
            for tx in range(0, im.width, TILE):
                jobs.append((im, z, tx, ty))

    def enc(j):
        im, z, tx, ty = j
        tile = im.crop((tx, ty, min(tx + TILE, im.width), min(ty + TILE, im.height)))
        f = d / "tiles" / str(z) / f"{tx // TILE}_{ty // TILE}.avif"
        tile.save(f, "AVIF", quality=Q_TILE, speed=6)
        return f.stat().st_size

    with cf.ThreadPoolExecutor(4) as ex:
        total = sum(ex.map(enc, jobs))
    meta = {"tile": TILE, "levels": [list(im.size) for im in levels], "tiles": len(jobs), "bytes": total}
    write_json(d / "tiles.json", meta)
    return meta


def step_photos(B: str, bout: Path, geo: dict) -> list:
    res, rec = [], []
    for e in photo_entries(B):
        pid = "+".join(e["layers"])
        d = bout / "photos" / slug(pid)
        d.mkdir(parents=True, exist_ok=True)
        img = rectify(B, e, geo)
        rec.append({"id": pid, "source": e["files"][0], "source_box": photo_area(e),
                    "caption_strip_px": e.get("caption_strip_px", 0)})
        pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
        H, W = img.shape[:2]
        for f in d.glob("preview_*.avif"):
            if int(f.stem.split("_")[1]) not in PREVIEWS:
                f.unlink()
        for n in PREVIEWS:
            k = n / max(W, H)
            t = pil.resize((max(1, round(W * k)), max(1, round(H * k))), Image.LANCZOS)
            t.save(d / f"preview_{n}.avif", "AVIF", quality=Q_PREVIEW, speed=6)
        write_tiles(pil, d)
        for L in ("F.Cu", "B.Cu"):
            if L in e["layers"]:
                r = align_shift(geo, L, img)
                r["photo"] = pid
                res.append(r)
    write_json(bout / "_align.json", res, pretty=True)
    write_json(bout / "_photos.json", rec, pretty=True)          # the strip-free source box (--check)
    return res


# ------------------------------------------------------------------------------------------------- 3D skin
# The board's two faces as textures for the 3D view (docs/SITE.md section 21): KiCad's own artwork (art.json: copper,
# mask openings, silk) painted in the board's colours: the mask over bare laminate = board.yaml's measured stack-up
# colour, the mask over copper = its median on the board's own rectified mask photo (copper under the mask reads
# clearly lighter / greener there), the exposed copper = the surface finish, the silkscreen = board.yaml silk_color.
# Plus a roughness / metalness map (glossy mask, metallic finish) and a height map (copper and silk stand above the
# mask). Same box as the photos (the frame's box), so the photo skin and the painted skin share one UV mapping.
SKIN_PX = (2048, 4096)
FINISH_RGB = {"ENIG": (201, 166, 90), "hard_gold": (212, 175, 55), "HASL_SnPb": (198, 198, 192),
              "HASL_leadfree": (198, 198, 192), "ImAg": (208, 208, 208), "ImSn": (200, 200, 196),
              "OSP": (200, 125, 74), "none": (184, 115, 51)}
SILK_RGB = {"white": (240, 240, 236), "yellow": (232, 212, 77), "black": (32, 32, 32)}
LAMINATE_RGB = (142, 138, 92)      # bare FR-4 in a mask opening without copper (the photos' olive laminate)
HOLE_RGB = (20, 20, 20)
# roughness, metalness per class (glTF convention: G = roughness, B = metalness)
MAT = {"mask": (0.46, 0.0), "silk": (0.75, 0.0), "finish": (0.25, 1.0), "laminate": (0.75, 0.0), "hole": (1.0, 0.0)}
HEIGHT = {"mask": 110, "mask_pour": 145, "mask_trace": 170, "finish": 120, "laminate": 40, "silk": 200, "hole": 0}


def hex_rgb(c, default):
    c = str(c or "")
    if re.fullmatch(r"#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?", c):
        return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
    return default


def polys_fill(polys, shape, S, M, value=255, img=None):
    im = np.zeros(shape, np.uint8) if img is None else img
    SH = 4
    F = S * (1 << SH)
    for poly in polys:
        rings = [np.round((np.asarray(r, float).reshape(-1, 2) / 25.4 + M) * F - 0.5 * (1 << SH)).astype(np.int32)
                 for r in poly]
        cv2.fillPoly(im, rings, value, cv2.LINE_8, SH)
    return im


def copper_classes(cu: np.ndarray, S: float):
    """Copper split into POURS (what survives a morphological opening of ~8 mil: wide copper) and TRACES (the rest)."""
    r = max(1, int(round(4 * S)))
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    pour = cv2.morphologyEx(cu.astype(np.uint8) * 255, cv2.MORPH_OPEN, k) > 0
    return cu & ~pour, pour


def over_copper_colours(B: str, bout: Path, geo: dict, art: dict, side: str):
    """The medians of the mask over TRACES and over POURS on the board's own rectified mask photo (its 2048 preview):
    on the photos the traces under the mask read clearly lighter than both the bare mask and the pours (the blue boards
    most: Nano_PCB5070_REV_8 F bare L73, traces L111, pours L84; the site review of checkpoint 1, M1)."""
    ent = next((e for e in photo_entries(B) if f"{side}.Mask" in e["layers"]), None)
    if not ent:
        return None, None
    f = bout / "photos" / slug("+".join(ent["layers"])) / "preview_2048.avif"
    if not f.exists():
        return None, None
    img = np.asarray(Image.open(f).convert("RGB"))
    H, W = img.shape[:2]
    S = S_PX_PER_MIL * W / frame_of(geo)["grid_px"][0]
    M = MARGIN_MIL
    ker = lambda mil: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * max(1, int(round(mil * S))) + 1,) * 2)
    inside = cv2.erode(polys_fill(geo["outline"], (H, W), S, M), ker(20))
    excl = cv2.dilate(polys_fill(art[f"{side}.Mask"], (H, W), S, M) | polys_fill(art[f"{side}.SilkS"], (H, W), S, M), ker(4))
    cu = polys_fill(art["F.Cu" if side == "F" else "B.Cu"], (H, W), S, M) > 0
    trace, pour = copper_classes(cu, S)
    ok = (inside > 0) & (excl == 0)
    out = []
    for m, er in ((trace, 0.6), (pour, 3)):
        mm = cv2.erode(m.astype(np.uint8) * 255, ker(er)) > 0 if er >= 1 else m
        sel = ok & mm
        out.append(tuple(int(v) for v in np.median(img[sel], 0)) if sel.sum() >= 300 else None)
    return out[0], out[1]


# The 3D LOOKS (docs/SITE.md section 30; site/src/components/looks.ts): a CLASS MAP per face that the app colours in
# its shader, so a look's palette, contrast and outline are uniforms. ALL copper of the layer (traces of every width,
# arcs, pours, pads, via rings) is ONE class: one colour (the trace / pour split above stays for the old look only).
# RGBA, lossless WebP (exact), long side 2048 and 4096: R = the copper's signed distance field (128 = the copper edge,
# 16 units per mil, < 128 inside copper, clamped at +-8 mil), G = mask opening coverage, B = silkscreen coverage
# (outside the openings), A = 255 - drill hole coverage (inverted: decoders keep RGB exact where A = 255).
CLS_PX = (2048, 4096)
SDF_UNITS_PER_MIL = 16.0
# the palettes: P2 = the owner's references (k-means on the board area), P3 = the owner's KiCad 3D view. The bare
# laminate in a mask opening without copper (the references show none) as the photos show it: the median under the
# S304_9FPS sensor's big round opening (blue) / S206_8FPS's (green); it was the bare mask's colour, which painted
# that opening like mask (the owner, 2026-12-14)
REF_BLUE = {"bare": "#112F56", "cu": "#005AB0", "finish": "#AB8F33", "laminate": "#5D5E36", "silk": "#F3F6F8",
            "hole": "#0B0F14", "edge": "#0A1E38"}
REF_GREEN = {"bare": "#435C24", "cu": "#648C30", "finish": "#C3B035", "laminate": "#697744", "silk": "#E8E8E8",
             "hole": "#0E120A", "edge": "#2C3D17"}
KICAD_LOOK = {"bare": "#2E5038", "cu": "#3F6144", "finish": "#CFCFC6", "laminate": "#5C5839", "silk": "#E6EBE3",
              "hole": "#141414", "edge": "#1F3826"}


def _hx(c) -> str:
    return "#%02X%02X%02X" % tuple(int(v) for v in c)


def _lab(rgb) -> np.ndarray:
    L = cv2.cvtColor(np.array([[list(rgb)]], np.uint8), cv2.COLOR_RGB2LAB)[0, 0].astype(float)
    return np.array([L[0] * 100 / 255, L[1] - 128, L[2] - 128])


def mask_family(rgb) -> str:
    """'blue' for the blue masks (Lab hue ~270-290), 'green' for the green / teal ones (~150-190); the app's default
    look follows it (looks.ts boardFamily, the same rule)."""
    L = _lab(rgb)
    return "blue" if 200 <= float(np.degrees(np.arctan2(L[2], L[1])) % 360) <= 320 else "green"


def copper_medians(B: str, bout: Path, geo: dict, art: dict, side: str):
    """The medians of the mask over ALL copper (one class) and over no copper on the board's rectified mask photo."""
    ent = next((e for e in photo_entries(B) if f"{side}.Mask" in e["layers"]), None)
    f = bout / "photos" / slug("+".join(ent["layers"])) / "preview_2048.avif" if ent else None
    if not f or not f.exists():
        return None, None
    img = np.asarray(Image.open(f).convert("RGB"))
    H, W = img.shape[:2]
    S = S_PX_PER_MIL * W / frame_of(geo)["grid_px"][0]
    M = MARGIN_MIL
    ker = lambda mil: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * max(1, int(round(mil * S))) + 1,) * 2)
    inside = cv2.erode(polys_fill(geo["outline"], (H, W), S, M), ker(20))
    excl = cv2.dilate(polys_fill(art[f"{side}.Mask"], (H, W), S, M) | polys_fill(art[f"{side}.SilkS"], (H, W), S, M), ker(4))
    cu = polys_fill(art["F.Cu" if side == "F" else "B.Cu"], (H, W), S, M)
    ok = (inside > 0) & (excl == 0)
    med = lambda sel: tuple(int(v) for v in np.median(img[sel], 0)) if sel.sum() >= 300 else None
    return med(ok & (cv2.erode(cu, ker(1.5)) > 0)), med(ok & (cv2.dilate(cu, ker(3)) == 0))


def look_palettes(B: str, bout: Path, geo: dict, art: dict, bare, fin, silk, side: str) -> dict:
    """P1 = the board's own: bare = board.yaml's mask colour, copper = the hue measured over all copper on the board's
    mask photo (the app sets its lightness from the look's contrast), outline = the bare mask at 0.62 x L*."""
    cu_ph, bare_ph = copper_medians(B, bout, geo, art, side)
    L = _lab(bare)
    edge = cv2.cvtColor(np.array([[[L[0] * 0.62 * 255 / 100, L[1] * 0.9 + 128, L[2] * 0.9 + 128]]], np.uint8), cv2.COLOR_LAB2RGB)[0, 0]
    blue = mask_family(bare) == "blue"
    p1 = {"bare": _hx(bare), "cu": _hx(cu_ph or tuple(min(255, int(v * 1.3)) for v in bare)), "finish": _hx(fin),
          "laminate": _hx(LAMINATE_RGB), "silk": _hx(silk), "hole": _hx(HOLE_RGB), "edge": _hx(edge)}
    return {"P1": p1, "P2": dict(REF_BLUE if blue else REF_GREEN), "P3": dict(KICAD_LOOK),
            "measured": {"photo_over_copper": cu_ph and _hx(cu_ph), "photo_no_copper": bare_ph and _hx(bare_ph)}}


def class_maps(B: str, d: Path, geo: dict, art: dict, side: str):
    """The face's class map (see above) at CLS_PX, drawn at 2x the largest and area-averaged (anti-aliased)."""
    fr = frame_of(geo)
    W8, H8 = fr["grid_px"]
    k = max(CLS_PX) / max(W8, H8)
    W, H = 2 * round(W8 * k / 2), 2 * round(H8 * k / 2)    # even: the smaller map is an exact half (no shift)
    W2, H2, S2, M = 2 * W, 2 * H, S_PX_PER_MIL * k * 2, MARGIN_MIL
    cu = polys_fill(art["F.Cu" if side == "F" else "B.Cu"], (H2, W2), S2, M) > 0
    opening = polys_fill(art[f"{side}.Mask"], (H2, W2), S2, M) > 0
    silk = (polys_fill(art[f"{side}.SilkS"], (H2, W2), S2, M) > 0) & ~opening
    holes = np.zeros((H2, W2), np.uint8)
    circles = [(v["at"], v["drill"] / 2) for v in geo["vias"]] + [(p["at"], max(p["drill"]) / 2) for p in geo["pads"] if p.get("drill")]
    for at, r in circles:
        c = (np.array(at) / 25.4 + M) * S2
        cv2.circle(holes, (int(round(c[0] * 16)), int(round(c[1] * 16))), int(round(r / 25.4 * S2 * 16)), 255, -1, cv2.LINE_8, 4)
    u8 = cu.astype(np.uint8)
    sdf = np.where(cu, 0.5 - cv2.distanceTransform(u8, cv2.DIST_L2, 5), cv2.distanceTransform(1 - u8, cv2.DIST_L2, 5) - 0.5)
    sdf = (sdf / S2).astype(np.float32)                     # mil to the copper edge (between the pixel centres)
    area = lambda a, sz: cv2.resize(a.astype(np.float32), sz, interpolation=cv2.INTER_AREA)
    ch = [128 + area(sdf, (W, H)) * SDF_UNITS_PER_MIL, area(opening, (W, H)) * 255, area(silk, (W, H)) * 255,
          255 - area(holes > 0, (W, H)) * 255]
    del cu, opening, silk, holes, sdf, u8
    for n in sorted(CLS_PX, reverse=True):
        if n != max(CLS_PX):
            kk = n / max(W, H)
            ch = [area(c, (round(W * kk), round(H * kk))) for c in ch]
        im = np.dstack(ch).round().clip(0, 255).astype(np.uint8)
        Image.fromarray(im, "RGBA").save(d / f"{side}_cls_{n}.webp", "WEBP", lossless=True, quality=100, method=6, exact=True)


def step_skin(B: str, bout: Path, geo: dict):
    art = json.loads((bout / "art.json").read_text(encoding="utf-8"))["layers"]
    by = yaml.safe_load((paths.board_dir(B) / "decisions" / "board.yaml").read_text(encoding="utf-8"))
    stack = {e.get("layer"): e.get("color") for e in by.get("stackup", []) if e.get("layer")}
    fin = FINISH_RGB.get(by.get("finish", "none"), FINISH_RGB["none"])
    silk = SILK_RGB.get(str(by.get("silk_color", "white")).lower(), SILK_RGB["white"])
    fr = frame_of(geo)
    W8, H8 = fr["grid_px"]
    d = bout / "skin"
    d.mkdir(parents=True, exist_ok=True)
    info = {}
    for side, cu_l in (("F", "F.Cu"), ("B", "B.Cu")):
        lam = hex_rgb(stack.get(f"{side}.Mask"), (30, 110, 70))
        tr_col, po_col = over_copper_colours(B, bout, geo, art, side)
        po_col = po_col or tr_col or tuple(min(255, int(v * 1.25)) for v in lam)
        tr_col = tr_col or po_col
        k = max(SKIN_PX) / max(W8, H8)
        W, H = round(W8 * k), round(H8 * k)
        S = S_PX_PER_MIL * k
        M = MARGIN_MIL
        cu = polys_fill(art[cu_l], (H, W), S, M) > 0
        opening = polys_fill(art[f"{side}.Mask"], (H, W), S, M) > 0
        silk_m = (polys_fill(art[f"{side}.SilkS"], (H, W), S, M) > 0) & ~opening
        holes = np.zeros((H, W), np.uint8)
        for v in geo["vias"]:
            c = ((np.array(v["at"]) / 25.4 + M) * S)
            cv2.circle(holes, (int(round(c[0] * 16)), int(round(c[1] * 16))), int(round(v["drill"] / 2 / 25.4 * S * 16)), 255, -1,
                       cv2.LINE_8, 4)
        for p in geo["pads"]:
            if p.get("drill"):
                c = ((np.array(p["at"]) / 25.4 + M) * S)
                r = max(p["drill"]) / 2 / 25.4 * S
                cv2.circle(holes, (int(round(c[0] * 16)), int(round(c[1] * 16))), int(round(r * 16)), 255, -1, cv2.LINE_8, 4)
        holes = holes > 0
        trace, pour = copper_classes(cu, S)
        cls = {"mask": ~cu & ~opening, "mask_pour": pour & ~opening, "mask_trace": trace & ~opening,
               "finish": cu & opening, "laminate": ~cu & opening, "silk": silk_m, "hole": holes}
        rgb = np.zeros((H, W, 3), np.uint8)
        orm = np.zeros((H, W, 3), np.uint8)
        hgt = np.zeros((H, W), np.uint8)
        colours = {"mask": lam, "mask_pour": po_col, "mask_trace": tr_col, "finish": fin, "laminate": LAMINATE_RGB,
                   "silk": silk, "hole": HOLE_RGB}
        for name in ("mask", "mask_pour", "mask_trace", "finish", "laminate", "silk", "hole"):     # later ones on top
            m = cls[name]
            rgb[m] = colours[name]
            r, me = MAT["mask" if name.startswith("mask") else name]
            orm[m] = (255, int(r * 255), int(me * 255))
            hgt[m] = HEIGHT[name]
        hgt = cv2.GaussianBlur(hgt, (0, 0), max(0.6, S * 0.4))
        files = {}
        for n in SKIN_PX:
            kk = n / max(W, H)
            im = Image.fromarray(rgb).resize((round(W * kk), round(H * kk)), Image.LANCZOS) if kk != 1 else Image.fromarray(rgb)
            f = d / f"{side}_color_{n}.avif"
            im.save(f, "AVIF", quality=70, speed=6)
            files[f"color_{n}"] = f
        kk = min(SKIN_PX) / max(W, H)
        sz = (round(W * kk), round(H * kk))
        Image.fromarray(orm).resize(sz, Image.NEAREST).save(d / f"{side}_orm.avif", "AVIF", quality=85, speed=6)
        Image.fromarray(hgt).resize(sz, Image.BILINEAR).convert("RGB").save(d / f"{side}_height.avif", "AVIF", quality=85, speed=6)
        info[side] = {"mask": "#%02X%02X%02X" % lam, "mask_over_pours": "#%02X%02X%02X" % po_col,
                      "mask_over_traces": "#%02X%02X%02X" % tr_col,
                      "finish": "#%02X%02X%02X" % fin, "silk": "#%02X%02X%02X" % silk}
        # the 3D looks: the class map and the palettes of this face
        class_maps(B, d, geo, art, side)
        info.setdefault("palettes", {})[side] = look_palettes(B, bout, geo, art, lam, fin, silk, side)
    info["family"] = mask_family(hex_rgb(stack.get("F.Mask"), (30, 110, 70)))
    write_json(d / "_skin.json", info, pretty=True)
    return info


# ------------------------------------------------------------------------------------------------- schematic (phase C)
# The schematic sheets as SVG (kicad-cli, the export date dropped) + schematic.json: per sheet its symbols (reference,
# body box, pins with their connection points and nets), its wires and labels with the net each belongs to (connectivity
# on the sheet: wire ends, junctions, pins, labels; the net names from kicad-cli's netlist), its texts (search). Sheet mm,
# y down, the SVG's own viewBox. tools/schcheck.py's reader of the .kicad_sch files places the symbols.
# The hierarchy (docs/SITE.md section 31): `blocks` = the sheet blocks drawn on each sheet (s), each opening sheet n,
# with its box as kicad-cli draws it and its sheet pins; each sheet's `parent` = the sheet whose block opens it.
def _uf_root(parent: dict, a):
    while parent.setdefault(a, a) != a:
        parent[a] = parent[parent[a]]
        a = parent[a]
    return a


def sheet_pin_nets(res: dict, state: dict, key, conflicts: list):
    """The sheet pins' nets. kicad-cli's netlist lists symbol pins only; a sheet pin is on the net of its wire group on
    the sheet drawing it, else on that of the hierarchical label of its name in the sheet it opens. Up the hierarchy
    (deepest sheet first) a pin takes the child's label's net and gives it to its wire group (wires joining two blocks
    only get a net so); then down again, a pin's net reaches the child's labels and their wires. The wire groups
    (state[n]: union-find `parent`, `net` per group root, `ends` = the wire ends) are the ones build_schematic made."""
    hier = {}
    for lb in res["labels"]:
        if lb["kind"] == "hierarchical_label":
            hier.setdefault(lb["s"], {}).setdefault(lb["t"], []).append(lb)
    blocks_of = {}
    for b in res["blocks"]:
        blocks_of.setdefault(b["s"], []).append(b)

    def group(n, x, y):
        k = key((x, y))
        return _uf_root(state[n]["parent"], k) if k in state[n]["ends"] else None

    def refresh(n):              # a group got a net: its wires and labels without one take it
        for w in res["wires"]:
            if w["s"] == n and not w["net"]:
                w["net"] = state[n]["net"].get(group(n, w["pts"][0], w["pts"][1]), "")
        for lb in res["labels"]:
            if lb["s"] == n and not lb["net"]:
                g = group(n, lb["x"], lb["y"])
                lb["net"] = state[n]["net"].get(g, "") if g is not None else ""

    if not any(b["pins"] for b in res["blocks"]):
        return
    for n in sorted(state, key=lambda i: -state[i]["depth"]):            # up
        changed = False
        for b in blocks_of.get(n, []):
            for p in b["pins"]:
                child = sorted({lb["net"] for lb in hier.get(b["n"], {}).get(p["name"], []) if lb["net"]})
                if len(child) > 1:
                    conflicts.append(f"sheet {b['name']}: hierarchical label {p['name']} on nets {child}")
                g = group(n, p["x"], p["y"])
                if g is not None:
                    own = state[n]["net"].get(g)
                    if own and child and own != child[0]:
                        conflicts.append(f"sheet pin {b['name']}.{p['name']}: {own} on its sheet, {child[0]} inside")
                    elif not own and child:
                        state[n]["net"][g] = child[0]
                        changed = True
                    p["net"] = state[n]["net"].get(g, "")
                if not p["net"] and child:
                    p["net"] = child[0]
        if changed:
            refresh(n)
    for n in sorted(state, key=lambda i: state[i]["depth"]):              # down
        for b in blocks_of.get(n, []):
            for p in b["pins"]:
                g = group(n, p["x"], p["y"]) if not p["net"] else None
                if g is not None:
                    p["net"] = state[n]["net"].get(g, "")
            c, changed = b["n"], False
            if c not in state:
                continue
            for p in b["pins"]:
                for lb in hier.get(c, {}).get(p["name"], []) if p["net"] else []:
                    g = group(c, lb["x"], lb["y"])
                    if g is not None and not state[c]["net"].get(g):
                        state[c]["net"][g] = p["net"]
                        changed = True
            if changed:
                refresh(c)


def sch_netlist(root_sch: Path, tmp: Path) -> dict:
    xml = tmp / "_netlist.xml"
    run([KCLI, "sch", "export", "netlist", "--format", "kicadxml", "-o", xml, root_sch])
    pins = {}
    for net in ET.parse(xml).getroot().iter("net"):
        for node in net.iter("node"):
            pins[(node.get("ref"), node.get("pin"))] = net.get("name")
    return pins


def build_schematic(root_sch: Path, out_dir: Path, rel_base: Path, out: Path) -> dict:
    import schcheck as sc
    tmp = out_dir / "_tmp_sch"
    if tmp.exists():
        shutil.rmtree(tmp)
    tmp.mkdir(parents=True)
    # kicad-cli works on a scratch copy of the schematic files (nothing written beside the project)
    for f in root_sch.parent.iterdir():
        if f.is_file() and (f.suffix in (".kicad_sch", ".kicad_pro", ".kicad_sym") or f.name in ("sym-lib-table", "fp-lib-table")):
            shutil.copy2(f, tmp / f.name)
    root = tmp / root_sch.name
    pins_net = sch_netlist(root, tmp)
    svgdir = tmp / "svg"
    run([KCLI, "sch", "export", "svg", "-o", svgdir, root])
    svgs = {f.stem: f for f in svgdir.glob("*.svg")}
    sheets = sc.load_hierarchy(root)
    nets_by_name = set(pins_net.values())
    d = out_dir / "schematic"
    d.mkdir(parents=True, exist_ok=True)
    for f in list(d.glob("sheet_*.svg")) + list(d.glob("schematic.json")):
        f.unlink()
    res = {"sheets": [], "symbols": [], "wires": [], "labels": [], "texts": [], "blocks": []}
    conflicts = []                       # a wire group with two netlist nets: this reader's connectivity is wrong
    # a block's target: the sheet with its path (load_hierarchy reads each file once, under its first path), else the
    # sheet read from its file (a file used by two blocks)
    n_by_label = {sh.label: n for n, sh in enumerate(sheets)}
    n_by_file = {}
    for n, sh in enumerate(sheets):
        n_by_file.setdefault(sh.path, n)
    state = {}                           # n -> the sheet's wire groups, for the sheet pins' nets (after the loop)
    key = lambda p: (round(p[0], 3), round(p[1], 3))
    for n, sh in enumerate(sheets):
        name = "root" if sh.label == "/" else sh.label.strip("/").split("/")[-1]
        # kicad-cli names a sub-sheet's SVG by its whole path: <root>-<sheet>-<sub-sheet>.svg
        f = svgs.get(root.stem if sh.label == "/" else root.stem + "-" + "-".join(sh.label.strip("/").split("/")))
        if f is None:
            continue
        txt = f.read_text(encoding="utf-8")
        txt = re.sub(r"<title>.*?</title>\s*", "", txt, flags=re.S)
        m = re.search(r'viewBox="([^"]+)"', txt)
        w, h = (float(x) for x in m.group(1).split()[2:4]) if m else (420.0, 297.0)
        dst = d / f"sheet_{n}.svg"
        dst.write_text(txt, encoding="utf-8", newline="\n")
        res["sheets"].append({"n": n, "path": sh.label, "name": name if sh.label != "/" else "root", "svg": rel_url(dst, out),
                              "w": w, "h": h})
        # the hidden <text> items of KiCad's SVG: every drawn text at its place (search)
        for tm in re.finditer(r'<text x="([-\d.]+)" y="([-\d.]+)"\s+textLength="([-\d.]+)" font-size="([-\d.]+)"[^>]*>([^<]*)</text>', txt):
            t = tm.group(5).strip()
            if t:
                res["texts"].append({"s": n, "t": t, "x": float(tm.group(1)), "y": float(tm.group(2)), "w": float(tm.group(3)),
                                     "h": float(tm.group(4))})
        # connectivity on this sheet: union-find over points (0.001 mm)
        parent = {}

        def find_(a, parent=parent):
            return _uf_root(parent, a)

        def union(a, b):
            ra, rb = find_(a), find_(b)
            if ra != rb:
                parent[ra] = rb
        ends = set()
        for a, b in sh.wires:
            union(key(a), key(b))
            ends.add(key(a))
            ends.add(key(b))
        # a junction joins the wires passing through it (KiCad: a wire end on another wire's middle needs one)
        for j in sh.junctions:
            jk = key(j)
            for a, b in sh.wires:
                if abs((b[0] - a[0]) * (j[1] - a[1]) - (b[1] - a[1]) * (j[0] - a[0])) < 1e-6 and \
                        min(a[0], b[0]) - 1e-6 <= j[0] <= max(a[0], b[0]) + 1e-6 and min(a[1], b[1]) - 1e-6 <= j[1] <= max(a[1], b[1]) + 1e-6:
                    union(jk, key(a))
        group_net, group_pins = {}, {}
        for sym in sh.symbols:
            if sym["ref"].startswith("#") or sym["lib"] is None or sym["lib"].power:
                continue
            pins, _texts, body = sc.place_symbol(sym)
            plist = []
            for pin in pins:
                net = pins_net.get((sym["ref"], pin["num"]))
                plist.append({"num": pin["num"], "name": pin["name"] if pin["name"] not in ("~", "") else "",
                              "x": round(pin["at"][0], 3), "y": round(pin["at"][1], 3), "net": net or ""})
                if net and key(pin["at"]) in ends:
                    g = find_(key(pin["at"]))
                    group_net.setdefault(g, net)
                    group_pins.setdefault(g, set()).add(net)
            xs = [p["x"] for p in plist] + ([body[0], body[2]] if body else [])
            ys = [p["y"] for p in plist] + ([body[1], body[3]] if body else [])
            if not xs:
                continue
            val = next((fd["text"] for fd in sym["fields"] if fd["name"] == "Value"), "")
            res["symbols"].append({"ref": sym["ref"], "s": n, "unit": sym["unit"], "value": val,
                                   "bbox": [round(min(xs), 3), round(min(ys), 3), round(max(xs), 3), round(max(ys), 3)],
                                   "pins": plist})
        for lb in sh.labels:
            k = key((lb["x"], lb["y"]))
            if k in ends:
                cands = [nn for nn in nets_by_name if nn == lb["text"] or nn.endswith("/" + lb["text"])]
                if len(cands) == 1:
                    g = find_(k)
                    if group_pins.get(g) and cands[0] not in group_pins[g]:
                        conflicts.append(f"{sh.label} label {lb['text']}: {cands[0]} vs the pins' {sorted(group_pins[g])}")
                    group_net.setdefault(g, cands[0])
        for lb in sh.labels:
            k = key((lb["x"], lb["y"]))
            res["labels"].append({"s": n, "t": lb["text"], "x": lb["x"], "y": lb["y"], "kind": lb["kind"],
                                  "net": group_net.get(find_(k), "") if k in ends else ""})
        conflicts += [f"{sh.label} wires joining {sorted(v)}" for v in group_pins.values() if len(v) > 1]
        for a, b in sh.wires:
            res["wires"].append({"s": n, "net": group_net.get(find_(key(a)), ""), "pts": [round(a[0], 3), round(a[1], 3),
                                                                                           round(b[0], 3), round(b[1], 3)]})
        # the sheet blocks drawn here: kicad-cli draws each as <rect x y width height> in these sheet mm
        for b in sh.sheets:
            tgt = n_by_label.get(f"{sh.label}{b['name']}/")
            if tgt is None and b["file"]:
                tgt = n_by_file.get((sh.path.parent / b["file"]).resolve())
            pins = []
            for p in b["pins"]:
                k = key((p["x"], p["y"]))
                pins.append({"name": p["name"], "x": round(p["x"], 3), "y": round(p["y"], 3),
                             "net": group_net.get(find_(k), "") if k in ends else ""})
            res["blocks"].append({"s": n, "n": tgt, "name": b["name"], "file": b["file"], "x": round(b["x"], 3),
                                  "y": round(b["y"], 3), "w": round(b["w"], 3), "h": round(b["h"], 3), "pins": pins})
        state[n] = {"parent": parent, "net": group_net, "ends": ends, "depth": sh.label.count("/")}
    sheet_pin_nets(res, state, key, conflicts)
    by_n = {s["n"]: s for s in res["sheets"]}
    for s in res["sheets"]:
        s["parent"] = None
    for b in res["blocks"]:
        if b["n"] in by_n and by_n[b["n"]]["parent"] is None and b["n"] != b["s"]:
            by_n[b["n"]]["parent"] = b["s"]
    shutil.rmtree(tmp, ignore_errors=True)
    write_json(d / "schematic.json", res)
    st = {"sheets": len(res["sheets"]), "symbols": len(res["symbols"]), "wires": len(res["wires"]),
          "wires_with_net": sum(1 for w in res["wires"] if w["net"]), "blocks": len(res["blocks"]),
          "sheet_pins": sum(len(b["pins"]) for b in res["blocks"]),
          "sheet_pins_with_net": sum(1 for b in res["blocks"] for p in b["pins"] if p["net"]), "conflicts": conflicts}
    write_json(d / "_schematic_stats.json", st, pretty=True)
    return st


def step_schematic(B: str, bout: Path, out: Path) -> dict:
    return build_schematic(paths.board_out(B) / f"{B}.kicad_sch", bout, bout, out)

# ------------------------------------------------------------------------------------------------- files
def step_files(B: str, bout: Path):
    # (the boardview: step boardview, tools/site_boardview.py)
    pdf = paths.review_sch_out(B) / f"{B}_schematic.pdf"
    if not pdf.exists():
        raise RuntimeError(f"{B}: {paths.rel(pdf)} missing")
    (bout / "schematic").mkdir(parents=True, exist_ok=True)
    shutil.copy2(pdf, bout / "schematic" / pdf.name)


# ------------------------------------------------------------------------------------------------- board / pairs / index
def pair_maps() -> dict:
    out = {}
    for f in sorted((ROOT / "schematic_common" / "pairs").glob("*.yaml")):
        out[f.stem] = yaml.safe_load(f.read_text(encoding="utf-8"))
    return out


def downloads(tag: str, assets: dict | None, names: list) -> list:
    """Release assets by name (the app links github.com/<owner>/<repo>/releases/download/<tag>/<name>)."""
    res = []
    for label, name in names:
        a = (assets or {}).get(name)
        item = {"label": label, "name": name}
        if a:
            item["bytes"] = a.get("size")
        elif assets is not None:
            item["missing"] = True
        else:
            item["planned"] = True
        res.append(item)
    return res


def layer_kind(L: str) -> str:
    if L.endswith(".Cu"):
        return "copper"
    return {"Mask": "mask", "SilkS": "silk", "Paste": "paste", "Fab": "fab"}.get(L.split(".")[-1], "edge")


def board_json(B: str, out: Path, texts: dict, maps: dict, tag: str, assets: dict | None) -> dict:
    bout = out / "boards" / B
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    st = json.loads((bout / "_geometry_stats.json").read_text(encoding="utf-8"))
    by = yaml.safe_load((paths.board_dir(B) / "decisions" / "board.yaml").read_text(encoding="utf-8"))
    inputs = yaml.safe_load((paths.board_dir(B) / "inputs.yaml").read_text(encoding="utf-8"))
    shown = inputs.get("kicad_layer_photo") or {}
    lay = yaml.safe_load(paths.LAYOUT_FILE.read_text(encoding="utf-8"))["boards"][B]
    fr = frame_of(geo)
    photos, by_layer = [], {}
    for e in photo_entries(B):
        pid = "+".join(e["layers"])
        d = bout / "photos" / slug(pid)
        prev = {}
        for n in PREVIEWS:
            f = d / f"preview_{n}.avif"
            if f.exists():
                with Image.open(f) as im:
                    prev[str(n)] = {"src": rel_url(f, out), "w": im.width, "h": im.height, "bytes": f.stat().st_size}
        tj = d / "tiles.json"
        tiles = None
        if tj.exists():
            t = json.loads(tj.read_text(encoding="utf-8"))
            tiles = {"path": rel_url(d / "tiles", out) + "/{z}/{x}_{y}.avif", "tile": t["tile"], "levels": t["levels"],
                     "count": t["tiles"], "bytes": t["bytes"]}
        photos.append({"id": pid, "slug": slug(pid), "layers": e["layers"], "photo_layer": e["photo_layer"], "tiles": tiles,
                       "source": f"photo/{B}/{e['files'][0]}", "source_sha256": e["sha256"], "credit": CREDIT,
                       "xray": e["photo_layer"].startswith("XRay"), "previews": prev})
        for L in e["layers"]:
            by_layer[L] = pid
    for L, ph in shown.items():           # silk shows the mask photo (inputs.yaml kicad_layer_photo)
        if L not in by_layer:
            for p in photos:
                if p["photo_layer"] == ph:
                    by_layer[L] = p["id"]
    layers = []
    for L in geo["copper"] + NON_CU:
        f = bout / "layers" / f"{L}.svg"
        side = "F" if L.startswith("F.") else "B" if L.startswith("B.") else "inner" if L.startswith("In") else "board"
        item = {"id": L, "kind": layer_kind(L), "side": side, "color": COLOURS.get(L, "#cccccc")}
        if f.exists():
            item["svg"] = rel_url(f, out)
            item["svg_bytes"] = f.stat().st_size
        if L in by_layer:
            item["photo"] = by_layer[L]
        layers.append(item)
    for p in photos:                       # the X-ray renders: photo-only layers
        if not any(p["id"] == l.get("photo") for l in layers):
            layers.append({"id": p["id"], "kind": "xray", "side": "inner", "color": "#dddddd", "photo": p["id"]})
    used = sorted({m["boards"] and (set(m["boards"]) - {B}).pop() for m in maps.values() if B in (m.get("boards") or {})},
                  key=natkey)
    stack = {s.get("layer"): s.get("color") for s in by.get("stackup", []) if s.get("layer")}
    t = (texts.get("boards") or {}).get(B, {})
    files = {}
    if (bout / "schematic" / "schematic.json").exists():
        files["schematic_json"] = {"src": rel_url(bout / "schematic" / "schematic.json", out),
                                   "bytes": (bout / "schematic" / "schematic.json").stat().st_size}
    f = bout / "schematic" / f"{B}_schematic.pdf"
    if f.exists():
        files["schematic_pdf"] = {"src": rel_url(f, out), "bytes": f.stat().st_size}
    import site_boardview
    files.update(site_boardview.files(bout, out))
    skin = None
    sk = bout / "skin"
    if (sk / "_skin.json").exists():
        colours = json.loads((sk / "_skin.json").read_text(encoding="utf-8"))
        def ph(face):
            p = next((p for p in photos if f"{face}.Mask" in p["layers"]), None)
            return {n: p["previews"][n]["src"] for n in ("2048",) if n in p["previews"]} if p else None
        skin = {side: {"color": {str(n): rel_url(sk / f"{side}_color_{n}.avif", out) for n in SKIN_PX},
                       "orm": rel_url(sk / f"{side}_orm.avif", out), "height": rel_url(sk / f"{side}_height.avif", out),
                       "colours": colours.get(side, {}), "photo": ph(side)} for side in ("F", "B")}
        skin["outline_mm"] = [[[round(v / 1000, 4) for v in r] for r in poly] for poly in geo["outline"]]
        # the 3D looks (docs/SITE.md section 30): the class maps, the palettes, the mask's family (the default look)
        for side in ("F", "B"):
            cls = {str(n): rel_url(sk / f"{side}_cls_{n}.webp", out) for n in CLS_PX if (sk / f"{side}_cls_{n}.webp").exists()}
            skin[side]["cls"] = cls or None
        skin["palettes"] = colours.get("palettes")
        skin["family"] = colours.get("family")
    renders = {k: rel_url(bout / "render" / f"{k}.avif", out) for k in ("top", "bottom", "iso", "thumb", "thumb_photo")
               if (bout / "render" / f"{k}.avif").exists()}
    rj = bout / "render" / "_render.json"          # the board's box in top.avif / thumb.avif (step_render)
    render_frames = json.loads(rj.read_text(encoding="utf-8"))["frames"] if rj.exists() else None
    glb = bout / "model.glb"
    nparts = sum(1 for f in geo["footprints"] if f.get("bom", True) and f["pads"])
    meta = {
        "id": B, "group": paths.group(B), "model": lay["folders"][0], "revision": lay["folders"][-1],
        "title": t.get("title", B), "marking": t.get("marking", ""), "text": t.get("text", ""), "used_with": used,
        # the site's views turn the board (degrees counter-clockwise seen from the top; section 39)
        "turn": board_turn(B),
        "facts": {"size_mm": [round(geo["size"][0] / 1000, 2), round(geo["size"][1] / 1000, 2)],
                  "copper_layers": len(geo["copper"]), "thickness_mm": geo["thickness"] / 1000,
                  "finish": by.get("finish", ""), "mask": stack.get("F.Mask", ""), "silk": by.get("silk_color", ""),
                  "parts": nparts, "footprints": len(geo["footprints"]), "pads": st["pads"], "nets": st["nets"],
                  "vias": st["vias"], "tracks": st["tracks"], "zones": st["zones"]["zones"]},
        "frame": fr, "layers": layers, "photos": photos, "renders": renders, "render_frames": render_frames,
        # the Overview / home images made by the site's own 3D viewer (section 35; tools/site_shots.py), if made
        **shot_fields(bout, out),
        "skin": skin,
        "model3d": {"glb": rel_url(glb, out), "bytes": glb.stat().st_size} if glb.exists() else None,
        "files": files,
        "downloads": downloads(tag, assets, [("This board: KiCad project, fab files, boardview, schematic PDF, photos",
                                              f"{REPO}-{tag}-{B}.zip"),
                                             ("All nine boards and the five pairs", f"{REPO}-{tag}.zip")]),
        "source": {"decisions": f"pcb/{B}", "photos": f"photo/{B}", "readme": f"pcb/{B}/README.md"},
    }
    write_json(bout / "board.json", meta, pretty=True)
    return meta


def pair_json(pid: str, m: dict, out: Path, tag: str, assets: dict | None, do_sch: bool = False) -> dict:
    s, mm = pid.split("+")
    d = out / "pairs" / slug(pid)
    d.mkdir(parents=True, exist_ok=True)
    pads = {}
    for B in (s, mm):
        gp = out / "boards" / B / "geometry.json"
        if gp.exists():
            g = json.loads(gp.read_text(encoding="utf-8"))
            for p in g["pads"]:
                pads[(B, g["footprints"][p["fp"]]["ref"], p["num"])] = g["nets"][p["net"]]
    mate = []
    for mt in m.get("mate") or []:
        ab, aref = mt["a"].split(".", 1)
        bb, bref = mt["b"].split(".", 1)
        rows = []
        for pa, pb in sorted(mt["pins"].items(), key=lambda kv: natkey(kv[0])):
            rows.append({"a_pin": str(pa), "b_pin": str(pb), "a_net": pads.get((ab, aref, str(pa)), ""),
                         "b_net": pads.get((bb, bref, str(pb)), "")})
        mate.append({"a": {"board": ab, "ref": aref}, "b": {"board": bb, "ref": bref}, "pins": rows})
    pdf_src = paths.review_sch_out(pid) / f"{s}_{mm}_schematic.pdf"
    files = {}
    root = paths.pair_out(pid) / f"{s}_{mm}.kicad_sch"
    if do_sch and root.exists():
        build_schematic(root, d, d, out)
    if (d / "schematic" / "schematic.json").exists():
        files["schematic_json"] = {"src": rel_url(d / "schematic" / "schematic.json", out),
                                   "bytes": (d / "schematic" / "schematic.json").stat().st_size}
    if pdf_src.exists():
        shutil.copy2(pdf_src, d / pdf_src.name)
        files["schematic_pdf"] = {"src": rel_url(d / pdf_src.name, out), "bytes": pdf_src.stat().st_size}
    pj = {"id": pid, "slug": slug(pid), "sensor": s, "main": mm, "complete": m.get("complete", ""),
          "split": m.get("split", ""), "notes": m.get("notes") or [], "mate": mate,
          "prefixes": {bn: (bv or {}).get("prefix", "") for bn, bv in (m.get("boards") or {}).items()},
          "contacts": [{"pins": c.get("pins"), "join": c.get("join"), "note": c.get("note", "")}
                       for c in m.get("contacts") or []],
          "files": files,
          "downloads": downloads(tag, assets, [("This pair: the pair schematic project with both boards",
                                                f"{REPO}-{tag}-pair-{s}-{mm}.zip")])}
    write_json(d / "pair.json", pj, pretty=True)
    return pj


# ------------------------------------------------------------------------------------------------- checks
def check_sch_blocks(sch: dict, who: str, problems: list) -> dict:
    """The schematic's sheet blocks (docs/SITE.md section 31): every block opens a sheet of the data, lies inside the
    sheet it is drawn on with its pins on its edge, every sheet but the root is opened by a block, and each sheet's
    `parent` is the sheet of a block opening it."""
    sheets = {s["n"]: s for s in sch["sheets"]}
    blocks = sch.get("blocks")
    if blocks is None:
        problems.append(f"{who}: schematic.json has no blocks (site_data.py --only schematic)")
        return {}
    opened = {}
    for b in blocks:
        tag = f"{who}: sheet block {b['name']!r} on sheet {b['s']}"
        if b["n"] not in sheets:
            problems.append(f"{tag} opens no sheet of the data (n = {b['n']})")
            continue
        opened.setdefault(b["n"], set()).add(b["s"])
        host = sheets.get(b["s"])
        if host is None:
            problems.append(f"{tag}: no such sheet")
            continue
        if not (0 <= b["x"] and 0 <= b["y"] and b["w"] > 0 and b["h"] > 0 and b["x"] + b["w"] <= host["w"]
                and b["y"] + b["h"] <= host["h"]):
            problems.append(f"{tag}: box {b['x']}, {b['y']}, {b['w']} x {b['h']} not inside the sheet "
                            f"({host['w']} x {host['h']})")
        for p in b["pins"]:
            on_edge = (min(abs(p["x"] - b["x"]), abs(p["x"] - b["x"] - b["w"])) < 0.01 and b["y"] - 0.01 <= p["y"] <= b["y"] + b["h"] + 0.01) or \
                      (min(abs(p["y"] - b["y"]), abs(p["y"] - b["y"] - b["h"])) < 0.01 and b["x"] - 0.01 <= p["x"] <= b["x"] + b["w"] + 0.01)
            if not on_edge:
                problems.append(f"{tag}: sheet pin {p['name']} at {p['x']}, {p['y']} not on the block's edge")
    root = [s["n"] for s in sch["sheets"] if s["path"] == "/"]
    for s in sch["sheets"]:
        if s["path"] == "/":
            if s.get("parent") is not None:
                problems.append(f"{who}: the root sheet has a parent")
            continue
        if s["n"] not in opened:
            problems.append(f"{who}: sheet {s['path']} is opened by no block")
        elif s.get("parent") not in opened[s["n"]]:
            problems.append(f"{who}: sheet {s['path']}: parent {s.get('parent')} is not a sheet with its block")
    if len(root) != 1:
        problems.append(f"{who}: {len(root)} root sheets")
    return {"blocks": len(blocks), "sheet_pins": sum(len(b["pins"]) for b in blocks),
            "sheet_pins_with_net": sum(1 for b in blocks for p in b["pins"] if p["net"])}


def check_board(B: str, out: Path, problems: list):
    bout = out / "boards" / B
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    st = json.loads((bout / "_geometry_stats.json").read_text(encoding="utf-8"))
    fr = frame_of(geo)
    by = yaml.safe_load((paths.board_dir(B) / "decisions" / "board.yaml").read_text(encoding="utf-8"))
    ko = by.get("kicad_origin")
    if ko:
        u = fa.MM_PER[(yaml.safe_load((paths.board_dir(B) / "decisions" / "frame.yaml").read_text(encoding="utf-8"))
                       or {}).get("units", "mm")]
        want = [ko[0] * u, ko[1] * u]
        if max(abs(a - b) for a, b in zip(want, geo["origin_kicad_mm"])) > 1e-4:
            problems.append(f"{B}: origin {geo['origin_kicad_mm']} != board.yaml kicad_origin {want} mm")
    # the 3D looks (section 30): both faces' class maps at both sizes, the palettes and the mask family
    meta = json.loads((bout / "board.json").read_text(encoding="utf-8"))
    sk = meta.get("skin") or {}
    if sk:
        for side in ("F", "B"):
            if sorted((sk[side].get("cls") or {}).keys()) != sorted(str(n) for n in CLS_PX):
                problems.append(f"{B}: skin {side}: class maps {sorted((sk[side].get('cls') or {}).keys())}, want {list(CLS_PX)}")
        if not sk.get("palettes") or sk.get("family") not in ("blue", "green"):
            problems.append(f"{B}: skin: no look palettes / mask family")
        # the class maps' openings = KiCad's mask layer (the 2048 map against the layer drawn again at 4x, area
        # averaged; soft IoU of the coverages)
        art = json.loads((bout / "art.json").read_text(encoding="utf-8"))["layers"]
        W8, H8 = fr["grid_px"]
        for side in ("F", "B"):
            f = bout / "skin" / f"{side}_cls_{min(CLS_PX)}.webp"
            if not f.exists():
                continue
            g = np.asarray(Image.open(f))[..., 1].astype(np.float32) / 255
            h, w = g.shape
            S = S_PX_PER_MIL * (max(CLS_PX) / max(W8, H8)) * min(CLS_PX) / max(CLS_PX)
            mk = cv2.resize(polys_fill(art[f"{side}.Mask"], (4 * h, 4 * w), 4 * S, MARGIN_MIL).astype(np.float32) / 255,
                            (w, h), interpolation=cv2.INTER_AREA)
            iou = float(np.minimum(g, mk).sum() / max(1e-9, np.maximum(g, mk).sum()))
            if iou < 0.99:
                problems.append(f"{B}: skin {side}: the class map's mask openings differ from {side}.Mask (IoU {iou:.4f} < 0.99)")
    vb = " ".join(f"{v:.4f}" for v in fr["box_mm"])
    for f in sorted((bout / "layers").glob("*.svg")):
        m = re.search(r'viewBox="([^"]+)"', f.read_text(encoding="utf-8")[:600])
        if not m or m.group(1) != vb:
            problems.append(f"{B}: {f.name} viewBox {m and m.group(1)} != {vb}")
    # zone fills against the file
    x = sexpr.parse(paths.board_out(B).joinpath(f"{B}.kicad_pcb").read_text(encoding="utf-8"))
    per = {}
    for z in x[1:]:
        if isinstance(z, list) and z and z[0] == "zone":
            for it in z[1:]:
                if isinstance(it, list) and it and it[0] == "filled_polygon":
                    lay = str([i for i in it if isinstance(i, list) and i and i[0] == "layer"][0][1])
                    pts = [i for i in it if isinstance(i, list) and i and i[0] == "pts"][0]
                    k = sum(1 for p in pts[1:] if isinstance(p, list) and p and p[0] in ("xy", "arc"))
                    per.setdefault(lay, [0, 0])
                    per[lay][0] += 1
                    per[lay][1] += k
    for L, (n, k) in st["fill_by_layer"].items():
        if (n or k) and per.get(L, [0, 0]) != [n, k]:
            problems.append(f"{B}: {L} fills {n} / {k} points in the data, {per.get(L)} in the file")
    for L in per:
        if L not in st["fill_by_layer"]:
            problems.append(f"{B}: {L} fills in the file, none in the data")
    # pads against KiCad's IPC-D-356 (boardview/<B>.d356, written by boardview.py --check)
    d356 = paths.boardview_out(B) / f"{B}.d356"
    if d356.exists():
        import boardview
        recs = boardview.read_d356(d356)
        ours, nets_of = {}, {}
        for p in geo["pads"]:
            ref = geo["footprints"][p["fp"]]["ref"]
            ours.setdefault((ref, p["num"][:4]), []).append((p["at"][0] / 25.4, p["at"][1] / 25.4))
            nets_of.setdefault((ref, p["num"][:4]), set()).add(geo["nets"][p["net"]])
        pairs = [(r, ours[(r["ref"], r["pin"])]) for r in recs if (r["ref"], r["pin"]) in ours]
        if not pairs:
            problems.append(f"{B}: no pad of the data found in {d356.name}")
        else:
            dx = np.median([r["x"] - c[0][0] for r, c in pairs])
            dy = np.median([r["y"] + c[0][1] for r, c in pairs])        # IPC-D-356: y up
            worst = max(min(math.hypot(r["x"] - cx - dx, r["y"] + cy - dy) for cx, cy in c) for r, c in pairs)
            if worst * 25.4 > 3.0:
                problems.append(f"{B}: a pad {worst * 25.4:.1f} um off its IPC-D-356 position")
            # and the net of every pad (IPC-D-356 upper-cases names; unconnected pads are N/C or unconnected-(...))
            bad_net = 0
            for r, _ in pairs:
                mine = {n.upper() for n in nets_of[(r["ref"], r["pin"])]}
                ipc = r["net"].upper()
                if ipc in mine or (ipc in ("N/C", "") or ipc.startswith("UNCONNECTED")) and mine <= {""}:
                    continue
                if not any(ipc == re.sub(r"\s+", "_", n) for n in mine):
                    bad_net += 1
                    if bad_net <= 5:
                        problems.append(f"{B}: {r['ref']}.{r['pin']} net {sorted(mine)} in the data, {ipc} in IPC-D-356")
            st["d356"] = {"pads": len(pairs), "worst_um": round(worst * 25.4, 3), "net_mismatches": bad_net}
    else:
        problems.append(f"{B}: {paths.rel(d356)} missing (boardview.py --check writes it)")
    import site_boardview
    st["boardview"] = site_boardview.check(B, out, problems)
    # the schematic (docs/SITE.md section 4, phase C acceptance): every symbol is a part of the board and every part
    # with pins a symbol; every PCB net reaches the schematic through a pad's pin (cross-probing both ways); the
    # reader's wire nets agree with kicad-cli's netlist (no wire group joins two nets)
    sj = bout / "schematic" / "schematic.json"
    if sj.exists():
        sch = json.loads(sj.read_text(encoding="utf-8"))
        stj = bout / "schematic" / "_schematic_stats.json"
        for c in (json.loads(stj.read_text(encoding="utf-8")).get("conflicts", []) if stj.exists() else [])[:5]:
            problems.append(f"{B}: schematic: {c}")
        parts = json.loads((bout / "parts.json").read_text(encoding="utf-8"))["parts"]
        sym = {sy["ref"] for sy in sch["symbols"]}
        with_pins = {p["ref"] for p in parts if p["pins"]}
        for r in sorted(sym - {p["ref"] for p in parts}, key=natkey)[:5]:
            problems.append(f"{B}: schematic symbol {r} is no part of the board")
        for r in sorted(with_pins - sym, key=natkey)[:5]:
            problems.append(f"{B}: part {r} has no symbol in the schematic")
        sch_pins = {(sy["ref"], q["num"]) for sy in sch["symbols"] for q in sy["pins"] if q["net"]}
        reach = {q["net"] for p in parts for q in p["pins"] if q["net"] and (p["ref"], q["num"]) in sch_pins}
        pcb_nets = {geo["nets"][pd["net"]] for pd in geo["pads"] if pd["net"]}
        for n in sorted(pcb_nets - reach, key=natkey)[:5]:
            problems.append(f"{B}: PCB net {n} reaches no schematic pin")
        st["schematic"] = {"symbols": len(sym), "parts_with_pins": len(with_pins), "nets": len(pcb_nets),
                           "nets_cross_probed": len(pcb_nets & reach), **check_sch_blocks(sch, B, problems)}
    else:
        problems.append(f"{B}: schematic/schematic.json missing")
    # alignment
    al = bout / "_align.json"
    if al.exists():
        for r in json.loads(al.read_text(encoding="utf-8")):
            if not r.get("tiles"):
                problems.append(f"{B}: {r['layer']} ({r['photo']}): no tile to check the alignment")
            elif r["response"] >= 0.15 and math.hypot(*r["median_mil"]) > ALIGN_MAX_MIL:
                problems.append(f"{B}: {r['layer']} ({r['photo']}) artwork {r['median_mil']} mil off the photo")
    # no viewer photo shows the published photos' caption strip
    st["caption_strip"] = check_photo_strip(B, bout, problems)
    # the Overview / home images of the site's 3D viewer (section 35), when made (npm run shots)
    st["shots"] = check_shots(B, out, problems)
    # the part outlines (section 41): every part the Boardview draws has its outline in geometry.json, equal to the
    # Boardview's rule run again on the built board (within 1 um)
    po, nb = part_outlines(B, geo), 0
    fps = {f["ref"]: f for f in geo["footprints"]}
    for ref, (pls, kind, _) in po.items():
        f = fps.get(ref)
        if not f or f.get("body_kind") != kind or len(f.get("body") or []) != len(pls) or any(
                len(a) != len(b) or max((abs(u - v) for u, v in zip(a, b)), default=0) > 1 for a, b in zip(f["body"], pls)):
            problems.append(f"{B}: {ref}: its part outline in geometry.json is not the Boardview's body (step geometry)")
        nb += 1
    st["part_outlines_checked"] = nb
    # the home tile: the photo thumb in the render thumb's pixel box, the board where the render has it
    rj = bout / "render" / "_render.json"
    if not rj.exists():
        problems.append(f"{B}: render/_render.json missing (step render)")
    else:
        rc = json.loads(rj.read_text(encoding="utf-8"))
        if int(rc.get("turn") or 0) != board_turn(B):
            problems.append(f"{B}: KiCad's renders were made with turn {rc.get('turn', 0)}, boards.yaml says "
                            f"{board_turn(B)} (step render)")
        if rc["check"]["iou"] < THUMB_IOU_MIN or abs(rc["check"]["aspect"] - 1) > 0.01:
            problems.append(f"{B}: the thumb's board box does not fit KiCad's render of the board: {rc['check']}")
        tp, tt = bout / "render" / "thumb_photo.avif", bout / "render" / "thumb.avif"
        if not tp.exists():
            problems.append(f"{B}: render/thumb_photo.avif missing (step thumb)")
        else:
            with Image.open(tp) as a, Image.open(tt) as b:
                if a.size != b.size or list(a.size) != rc["frames"]["thumb"]["size"]:
                    problems.append(f"{B}: thumb_photo.avif {a.size} != thumb.avif {b.size}")
        st["thumb"] = rc["check"]
    write_json(bout / "_geometry_stats.json", st, pretty=True)


def check_pair(p: dict, out: Path, problems: list):
    """A pair page needs its join map: every connector join with pins, both sides' nets found (the v1.0.0 site's pair
    page showed none in CI)."""
    pid = p["id"]
    if not p.get("mate"):
        problems.append(f"pair {pid}: empty join map")
    for mt in p.get("mate") or []:
        if not mt["pins"]:
            problems.append(f"pair {pid}: {mt['a']['ref']} <-> {mt['b']['ref']}: no pins")
        nets = sum(1 for r in mt["pins"] if r["a_net"] and r["b_net"])
        if mt["pins"] and nets < len(mt["pins"]) / 2:
            problems.append(f"pair {pid}: {mt['a']['ref']} <-> {mt['b']['ref']}: only {nets} of {len(mt['pins'])} rows "
                            "with nets on both boards (the boards' geometry.json missing?)")
    if not (out / "pairs" / p["slug"] / "pair.json").exists():
        problems.append(f"pair {pid}: pairs/{p['slug']}/pair.json missing")
    # the join map against the pair project's netlist: both pins of a row on ONE net of the pair schematic
    sj = out / "pairs" / p["slug"] / "schematic" / "schematic.json"
    if not sj.exists():
        problems.append(f"pair {pid}: schematic/schematic.json missing")
        return
    sch = json.loads(sj.read_text(encoding="utf-8"))
    stj = sj.parent / "_schematic_stats.json"
    for c in (json.loads(stj.read_text(encoding="utf-8")).get("conflicts", []) if stj.exists() else [])[:5]:
        problems.append(f"pair {pid}: schematic: {c}")
    check_sch_blocks(sch, f"pair {pid}", problems)
    net = {(sy["ref"], q["num"]): q["net"] for sy in sch["symbols"] for q in sy["pins"]}
    pre = p.get("prefixes") or {}
    apart = {x for c in p.get("contacts") or [] if not c.get("join") for x in c.get("pins") or []}   # the pair map's open contacts
    bad = 0
    for mt in p.get("mate") or []:
        for r in mt["pins"]:
            if f"{mt['a']['ref']}.{r['a_pin']}" in apart or f"{mt['b']['ref']}.{r['b_pin']}" in apart:
                continue
            na = net.get((pre.get(mt["a"]["board"], "") + mt["a"]["ref"], r["a_pin"]))
            nb = net.get((pre.get(mt["b"]["board"], "") + mt["b"]["ref"], r["b_pin"]))
            if not na or na != nb:
                bad += 1
                if bad <= 3:
                    problems.append(f"pair {pid}: {mt['a']['ref']}.{r['a_pin']} <-> {mt['b']['ref']}.{r['b_pin']}: "
                                    f"nets {na!r} / {nb!r} in the pair schematic")


def check_paths(out: Path, problems: list):
    """Every published path is plain (letters, digits, '.', '_', '-', '/'): no '+', spaces or '%', which static
    servers decode differently."""
    bad = [f.relative_to(out).as_posix() for f in out.rglob("*") if f.is_file() and not f.name.startswith("_")
           and "_tmp" not in f.parts and not re.fullmatch(r"[A-Za-z0-9._/{}-]+", f.relative_to(out).as_posix())]
    for b in bad[:5]:
        problems.append(f"a data path with characters a static server may not serve: {b}")
    if len(bad) > 5:
        problems.append(f"... {len(bad) - 5} more such paths")


def check_leaks(out: Path, problems: list):
    import publish_export as pe
    n = 0
    for f in sorted(out.rglob("*")):
        if not f.is_file() or f.parent.name == "_tmp" or "_tmp" in f.parts:
            continue
        data = f.read_bytes()
        n += 1
        mode = pe.buffer_mode(data, f.suffix.lower())
        for what, m in pe.leak_hits(data, mode):
            s = data[max(0, m.start() - 25):m.end() + 25].decode("latin-1")
            problems.append(f"{f.relative_to(out).as_posix()}: {what} near {s!r}")
            break
    return n


def sizes(out: Path) -> dict:
    tot, per = 0, {}
    for f in out.rglob("*"):
        if f.is_file() and "_tmp" not in f.parts:
            k = f.relative_to(out).parts
            key = "/".join(k[:2]) if k[0] in ("boards", "pairs") else k[0]
            per[key] = per.get(key, 0) + f.stat().st_size
            tot += f.stat().st_size
    return {"total": tot, "per": dict(sorted(per.items()))}


# ------------------------------------------------------------------------------------------------- main
def do_board(B: str, out: Path, steps: set, mask: dict | None) -> str:
    t0 = time.time()
    bout = out / "boards" / B
    bout.mkdir(parents=True, exist_ok=True)
    need_proj = steps & {"geometry", "parts", "svg", "glb", "render"}
    proj = scratch_copy(B, out / "_tmp", mask) if need_proj else None
    done = []
    try:
        if "geometry" in steps:
            step_geometry(B, proj, bout)
            done.append("geometry")
        geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
        if "parts" in steps:
            step_parts(B, proj, bout)
            done.append("parts")
        if "svg" in steps:
            step_svg(B, proj, bout, geo)
            done.append("svg")
        if "glb" in steps:
            step_glb(B, proj, bout)
            done.append("glb")
        if "render" in steps:
            r = step_render(B, proj, bout, geo)
            done.append(f"render (thumb board IoU {r['iou']}, aspect {r['aspect']})")
        if "photos" in steps:
            al = step_photos(B, bout, geo)
            done.append("photos " + ", ".join(f"{a['layer']} {a.get('median_mil')}" for a in al))
        if steps & {"render", "photos", "thumb"}:
            done.append(f"thumb photo {step_thumb(B, bout, geo)}")
        if "skin" in steps:
            sk = step_skin(B, bout, geo)
            done.append("skin " + ", ".join(f"{k} mask {v['mask']} / pours {v['mask_over_pours']} / traces {v['mask_over_traces']}"
                                            for k, v in sk.items() if k in ("F", "B")) + f"; look family {sk.get('family')}")
        if "schematic" in steps:
            st = step_schematic(B, bout, out)
            done.append(f"schematic {st['sheets']} sheets, {st['symbols']} symbols, {st['wires_with_net']} / {st['wires']} wires with a net")
        if "boardview" in steps:
            import site_boardview
            done.append(site_boardview.build(B, bout))
        if "files" in steps:
            step_files(B, bout)
            done.append("files")
    finally:
        if proj is not None:
            shutil.rmtree(proj, ignore_errors=True)
    return f"{B}: {'; '.join(done)} ({time.time() - t0:.0f} s)"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--boards", help="comma list (default: the nine boards)")
    ap.add_argument("--no-pairs", action="store_true")
    ap.add_argument("--out", default=str(ROOT / "work" / "site" / "data"))
    ap.add_argument("--tag", default="dev")
    ap.add_argument("--assets", help="gh release view TAG --json assets output (JSON)")
    ap.add_argument("--jobs", type=int, default=max(1, min(4, (os.cpu_count() or 2) // 2)))
    ap.add_argument("--only", help="comma list of steps: " + ", ".join(STEPS))
    ap.add_argument("--check", action="store_true",
                    help="check the data after the steps run; it is not check-only: without --only every step runs first")
    ap.add_argument("--mask-colours", help="YAML of proposed mask colours: a preview in the GLB / renders only")
    a = ap.parse_args()
    out = Path(a.out).resolve()
    if paths.is_output(out) or out == ROOT or ROOT / "output" in out.parents:
        sys.exit("site_data: --out must not be inside the output tree")
    boards = a.boards.split(",") if a.boards else BOARDS
    steps = set(a.only.split(",")) if a.only else set(STEPS)
    if steps - set(STEPS):
        sys.exit(f"site_data: unknown steps {steps - set(STEPS)}")
    mask = yaml.safe_load(Path(a.mask_colours).read_text(encoding="utf-8")) if a.mask_colours else None
    assets = None
    if a.assets:
        assets = {x["name"]: x for x in json.loads(Path(a.assets).read_text(encoding="utf-8")).get("assets", [])}
    out.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    failed = []
    with cf.ProcessPoolExecutor(a.jobs) as ex:
        futs = {ex.submit(do_board, B, out, steps, mask): B for B in boards}
        for fu in cf.as_completed(futs):
            try:
                log(fu.result())
            except Exception as e:  # noqa: BLE001
                failed.append(futs[fu])
                log(f"{futs[fu]}: FAILED: {e}")
    shutil.rmtree(out / "_tmp", ignore_errors=True)
    texts = yaml.safe_load((ROOT / "site" / "content" / "boards.yaml").read_text(encoding="utf-8"))
    maps = pair_maps()
    metas = [board_json(B, out, texts, maps, a.tag, assets) for B in BOARDS if (out / "boards" / B / "geometry.json").exists()]
    pairs = [] if a.no_pairs else [pair_json(pid, m, out, a.tag, assets, "schematic" in steps) for pid, m in maps.items()]
    commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    index = {
        "release": {"tag": a.tag, "commit": commit, "built": datetime.date.today().isoformat(), "kicad": "10.0.8",
                    "repo": REPO, "ref": a.tag if assets is not None else "main", "released": assets is not None,
                    "all_zip": downloads(a.tag, assets, [("Everything", f"{REPO}-{a.tag}.zip")])[0],
                    "site_data_zip": downloads(a.tag, assets, [("Site data", f"site-data-{a.tag}.zip")])[0]},
        "owner": OWNER,
        "boards": [{"id": m["id"], "group": m["group"], "model": m["model"], "revision": m["revision"],
                    "title": m["title"], "marking": m["marking"], "text": m["text"], "used_with": m["used_with"],
                    "copper": m["facts"]["copper_layers"], "size_mm": m["facts"]["size_mm"],
                    "parts": m["facts"]["parts"], "turn": m["turn"],
                    # the tile: the 3D render's thumb (section 35) or KiCad's, the top photo in its pixel box
                    **tile_fields(m)}
                   for m in metas],
        "pairs": [{"id": p["id"], "slug": p["slug"], "sensor": p["sensor"], "main": p["main"],
                   "complete": p["complete"]} for p in pairs],
        "licences": {"hardware": "CERN-OHL-S-2.0", "docs_photos": "CC-BY-SA-4.0", "tools_site": "MIT"},
    }
    write_json(out / "index.json", index, pretty=True)
    problems = []
    if a.check:
        for B in boards:
            if B not in failed:
                try:
                    check_board(B, out, problems)
                except Exception as e:  # noqa: BLE001
                    problems.append(f"{B}: check failed: {e}")
        for p in pairs:
            if p["sensor"] in boards and p["main"] in boards:
                check_pair(p, out, problems)
        if not pairs and not a.no_pairs:
            problems.append("no pair pages")
        check_paths(out, problems)
        n = check_leaks(out, problems)
        log(f"leak scan: {n} files")
    sz = sizes(out)
    write_json(out / "_sizes.json", sz, pretty=True)
    if sz["total"] > BUDGET_MB * 1e6:
        problems.append(f"total {sz['total'] / 1e6:.0f} MB > budget {BUDGET_MB} MB")
    log(f"total {sz['total'] / 1e6:.1f} MB; " + ", ".join(f"{k} {v / 1e6:.1f}" for k, v in sz["per"].items()))
    for p in problems:
        log("PROBLEM:", p)
    log(f"done in {time.time() - t0:.0f} s; failed boards: {failed or 'none'}; problems: {len(problems)}")
    sys.exit(1 if failed or problems else 0)


if __name__ == "__main__":
    main()
