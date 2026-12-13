"""kicad_photos.py BOARD [--res R] [--work NAME] -- put the layer photos into the built KiCad board for comparing.

Viewing aid only (not a decision, not part of the design): each photo layer is rendered in board coordinates (top
view, with its registration field from frame.yaml, exactly as view.py / measure.py see it) and placed as a locked
KiCad reference image on its own user layer ("Photo F.Cu" on User.1, ...). The project file gets layer presets that
show one copper / mask / notes layer with its photo. inputs.yaml `kicad_extra_photos` (photo layer: {label, with:
[copper layers]}) adds more photos on User.12 on (lossless PNG), each with a preset "Photo <layer>, <label>" per copper
layer in `with` (the sensor boards: the X-ray renders 2-4). The images live only in the generated board (output/, git-ignored);
Gerbers plot only the layers they name, so the photos never reach the fab.

  --res R   pixels per board unit (default 3 px/mil; the photos have ~8)
"""
import argparse
import base64
import json
import re
import uuid
from pathlib import Path

import cv2
import numpy as np

import fa
import paths

# photo -> KiCad user layer (User.n; KiCad 9+ ids). "F.Silk" is the F.Mask photo moved by the fab's top silk
# registration (frame.yaml fab_shift, step 7), so the printed silk sits on the drawn silk (the user's choice 2026-11-23: silk
# drawn at the design positions, compared on this photo)
PHOTOS = [("F.Cu", 1), ("In1.Cu", 2), ("In2.Cu", 3), ("In3.Cu", 4), ("In4.Cu", 5), ("B.Cu", 6),
          ("F.Mask", 7), ("B.Mask", 8), ("F.Notes", 9), ("B.Notes", 10), ("F.Silk", 11)]
USER_ID = {n: 39 + 2 * (n - 1) for n in range(1, 46)}  # User.1 = 39, User.2 = 41, ... User.45 (KiCad 9+ layer ids)
EXTRA_FROM = 12  # inputs.yaml kicad_extra_photos go on User.12, User.13, ... (the sensor boards' X-ray renders 2-4)
LID = {"F.Cu": 0, "B.Cu": 2, "In1.Cu": 4, "In2.Cu": 6, "In3.Cu": 8, "In4.Cu": 10, "F.Mask": 1, "B.Mask": 3,
       "F.SilkS": 5, "B.SilkS": 7, "Edge.Cuts": 25, "B.CrtYd": 29, "F.CrtYd": 31, "B.Fab": 33, "F.Fab": 35}
RENDER = ["vias", "footprint_text", "footprint_anchors", "ratsnest", "footprints_front", "footprints_back",
          "footprint_values", "footprint_references", "tracks", "drc_errors", "drawing_sheet", "bitmaps", "pads",
          "zones", "drc_warnings", "drc_exclusions", "locked_item_shadows", "conflict_shadows", "shapes",
          "board_outline_area", "ly_points"]  # KiCad 10's names (as in its .kicad_prl visible_items)
NS = uuid.UUID("6f1c2a55-4b0e-4f7e-9a51-3f0d2c7e8a10")  # our images' ids: uuid5(NS, layer) -> replaced on re-runs
MARGIN = 15  # board units around the outline


def render(b: fa.Board, layer: str, box, res: float, shift=(0.0, 0.0)) -> np.ndarray:
    """The photo of `layer` resampled onto the board grid (pixel centres at box[0] + (i + 0.5) / res); with `shift`,
    what the photo shows at p + shift is drawn at p (a print offset taken out)."""
    x0, y0, x1, y1 = box
    W, H = int(round((x1 - x0) * res)), int(round((y1 - y0) * res))
    b.use_layer(layer)
    img = b.photo(layer)
    k = b.px_per_unit / res  # photo px per output px: smooth before sampling (no aliasing of the grinding marks)
    if k > 1.5:
        img = cv2.GaussianBlur(img, (0, 0), 0.45 * k)
    out = np.zeros((H, W, 3), np.uint8)
    xs = x0 + (np.arange(W) + 0.5) / res
    for r0 in range(0, H, 128):
        rows = np.arange(r0, min(H, r0 + 128))
        ys = y0 + (rows + 0.5) / res
        gx, gy = np.meshgrid(xs, ys)
        p = b.to_px(np.stack([gx.ravel() + shift[0], gy.ravel() + shift[1]], 1))
        mx = p[:, 0].reshape(gx.shape).astype(np.float32)
        my = p[:, 1].reshape(gx.shape).astype(np.float32)
        out[rows] = cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
    return out


def image_block(jpg: bytes, layer_name: str, centre_mm, scale: float, uid: str) -> str:
    b64 = base64.b64encode(jpg).decode()
    lines = "\n".join(f'\t\t\t"{b64[i:i + 76]}"' for i in range(0, len(b64), 76))
    return (f'\t(image\n\t\t(at {centre_mm[0]:.6f} {centre_mm[1]:.6f})\n\t\t(layer "{layer_name}")\n'
            f'\t\t(scale {scale:.9f})\n\t\t(locked yes)\n\t\t(uuid "{uid}")\n\t\t(data\n{lines}\n\t\t)\n\t)\n')


# an s-expression token for bracket counting: a "..." string (with \" and \\ escapes; skipped whole) or a bracket
SX_TOKEN = re.compile(r'"[^"\\]*(?:\\.[^"\\]*)*"|[()]', re.S)


def block_end(text: str, start: int) -> int:
    """The index of the ")" that closes the s-expression opening at text[start]; brackets inside "..." strings do
    not count (a "(" in a string would move the end and take the rest of the board with the block). -1: not closed."""
    depth = 0
    for m in SX_TOKEN.finditer(text, start):
        t = m.group(0)
        if t == "(":
            depth += 1
        elif t == ")":
            depth -= 1
            if depth == 0:
                return m.start()
    return -1


def drop_blocks(text: str, uids) -> str:
    """Remove top-level (image ...) blocks carrying one of our ids (a re-run replaces them); string-aware (block_end)."""
    for uid in uids:
        k = text.find(f'(uuid "{uid}")')
        if k < 0:
            continue
        s = text.rfind("\t(image", 0, k)
        j = block_end(text, s + 1)
        if j < 0:
            raise ValueError(f"the (image ...) block with the id {uid} is not closed")
        e = text.find("\n", j)
        e = e + 1 if e >= 0 else len(text)
        text = text[:s] + text[e:]
    return text


def drop_all_images(text: str) -> str:
    """Remove EVERY top-level (image ...) block, whatever its id: the layer photos and the extra (X-ray) renders.
    For copies that must hold no photo (fab.py's Gerber copies, anything published). Brackets inside "..." strings
    do not count (a "(" in a string would move the block's end and drop the rest of the board with it)."""
    out, i = [], 0
    while True:
        s = text.find("\n\t(image", max(i - 1, 0))      # i - 1: the newline that ends the block just dropped
        if s < 0:
            out.append(text[i:])
            return "".join(out)
        s += 1
        j = block_end(text, s + 1)
        if j < 0:
            raise ValueError(f"an (image ...) block at character {s} is not closed")
        out.append(text[i:s])
        e = text.find("\n", j)
        i = e + 1 if e >= 0 else len(text)


def set_user_layers(text: str, names: dict) -> str:
    """The board's (layers ...) table: User.n lines with the photo names (added where missing)."""
    m = re.search(r"\n\t\(layers\n(.*?)\n\t\)\n", text, re.S)
    lines = m.group(1).split("\n")
    keep = [l for l in lines if not re.match(r'\s*\((\d+) "User\.(\d+)"', l)]
    users = {}
    for l in lines:
        u = re.match(r'\s*\((\d+) "User\.(\d+)"', l)
        if u:
            users[int(u.group(2))] = l
    for n, name in names.items():
        users[n] = f'\t\t({USER_ID[n]} "User.{n}" user "{name}")'
    new = keep + [users[n] for n in sorted(users)]
    return text[:m.start(1)] + "\n".join(new) + text[m.end(1):]


def presets(have, extra=()):
    def p(name, layers, active):
        return {"name": name, "activeLayer": LID.get(active, active), "flipBoard": False,
                "layers": [LID[l] if isinstance(l, str) else l for l in layers], "renderLayers": RENDER}
    out = []
    side = {"F.Mask": ["F.Mask", "F.SilkS"], "B.Mask": ["B.Mask", "B.SilkS"], "F.Notes": ["F.Cu", "F.SilkS"],
            "B.Notes": ["B.Cu", "B.SilkS"], "F.Silk": ["F.SilkS", "F.Mask"]}
    # the layers alone (the user, 2026-11-23: the same presets without photos)
    for name, lays in (("F.Cu", ["F.Cu"]), ("In1.Cu", ["In1.Cu"]), ("In2.Cu", ["In2.Cu"]), ("In3.Cu", ["In3.Cu"]),
                       ("In4.Cu", ["In4.Cu"]), ("B.Cu", ["B.Cu"]), ("F.Mask + F.SilkS", ["F.Mask", "F.SilkS"]),
                       ("B.Mask + B.SilkS", ["B.Mask", "B.SilkS"]), ("F.SilkS", ["F.SilkS"]), ("B.SilkS", ["B.SilkS"])):
        out.append(p(f"Layer {name}", lays + ["Edge.Cuts"], lays[0]))
    for layer, n in PHOTOS:
        if layer not in have:
            continue
        lays = side.get(layer, [layer])
        out.append(p(f"Photo {layer}", lays + [USER_ID[n], "Edge.Cuts"], lays[0]))
    for n, label, with_ in extra:  # kicad_extra_photos: one preset per copper layer it is meant for
        for L in with_:
            out.append(p(f"Photo {L}, {label}", [L, USER_ID[n], "Edge.Cuts"], L))
    out.append(p("Board, no photos", ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu", "F.Mask", "B.Mask",
                                      "F.SilkS", "B.SilkS", "Edge.Cuts", "F.CrtYd", "B.CrtYd", "F.Fab", "B.Fab"], "F.Cu"))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--res", type=float, default=3.0)
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--variant", metavar="NAME", help="a fab variant's build: <board folder>/NAME/ (draw.py --variant)")
    a = ap.parse_args()
    b = fa.Board(a.board)
    # photo name -> (photo layer, shift of the print)
    source = {"F.Silk": ("F.Mask", b.fab_shift("F.Mask").get("silk", (0.0, 0.0)))}
    # an inner layer without its own photo takes inputs.yaml kicad_layer_photo's (the sensor boards: the raw X-ray,
    # the user's request 2026-12-03); boards with inner photos (the camera boards) have none mapped, so nothing changes there
    for kl in ("In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu"):
        pl = (b.inputs.get("kicad_layer_photo") or {}).get(kl)
        if pl and pl != kl and kl not in b.layer_names():
            source[kl] = (pl, (0.0, 0.0))
    out_dir = fa.work_dir(a.board, a.work) if a.work else paths.build_out(a.board, a.variant)
    pcb = out_dir / f"{a.board}.kicad_pcb"
    pro = out_dir / f"{a.board}.kicad_pro"
    if not pcb.exists():
        fa.die(f"no built board {pcb}: run draw.py first")
    bd = fa.load_yaml(b.dir / "decisions" / "board.yaml") or {}
    org = [b.length(v) for v in bd.get("kicad_origin", [0, 0])]
    pts = []
    for e in fa.load_yaml(b.dir / "decisions" / "outline.yaml") or []:
        pts += [list(map(b.length, q)) for q in e.get("pts", []) if isinstance(q, (list, tuple))]
        if "c" in e and "r" in e:
            c, r = list(map(b.length, e["c"])), b.length(e["r"])
            pts += [[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]]
    P = np.array(pts)
    box = (P[:, 0].min() - MARGIN, P[:, 1].min() - MARGIN, P[:, 0].max() + MARGIN, P[:, 1].max() + MARGIN)
    cache = fa.work_dir(a.board) / "photos"
    cache.mkdir(parents=True, exist_ok=True)
    deps = [b.dir / "decisions" / "frame.yaml", b.dir / "inputs.yaml"]
    mm = b.mm_per_unit
    scale = (mm / a.res) / (25.4 / 300)  # KiCad sizes an image at 300 px per inch (no density in our JPEGs) x scale
    centre = ((org[0] + (box[0] + box[2]) / 2) * mm, (org[1] + (box[1] + box[3]) / 2) * mm)
    text = pcb.read_text(encoding="utf-8")
    have, names, blocks, uids = [], {}, [], []
    for layer, n in PHOTOS:
        src_layer, shift = source.get(layer, (layer, (0.0, 0.0)))
        if src_layer not in b.layer_names():
            continue
        jp = cache / f"{layer}_r{a.res:g}.jpg"
        src = [b.photo_path(src_layer), Path(fa.__file__)] + deps
        if not jp.exists() or jp.stat().st_mtime < max(p.stat().st_mtime for p in src):
            ok, buf = cv2.imencode(".jpg", render(b, src_layer, box, a.res, shift), [cv2.IMWRITE_JPEG_QUALITY, 90])
            jp.write_bytes(buf.tobytes())
        uid = str(uuid.uuid5(NS, f"{a.board}/{layer}"))
        uids.append(uid)
        names[n] = f"Photo {layer}" if src_layer == layer or layer == "F.Silk" else f"Photo {layer} ({src_layer})"
        blocks.append(image_block(jp.read_bytes(), f"User.{n}", centre, scale, uid))
        have.append(layer)
    # inputs.yaml kicad_extra_photos (photo layer -> {label, with: [copper layers]}): more photos on User.12 on, as
    # lossless PNG (the sensor boards' X-ray renders 2-4: the user, 2026-12-03, "have all four variants")
    extra = []
    for k, (pl, e) in enumerate((b.inputs.get("kicad_extra_photos") or {}).items()):
        n = EXTRA_FROM + k
        if pl not in b.layer_names():
            fa.die(f"kicad_extra_photos: {pl!r} is not a photo layer of inputs.yaml")
        if n > 45:
            fa.die("kicad_extra_photos: more photos than KiCad's user layers (User.45)")
        pp = cache / f"extra_{pl}_r{a.res:g}.png"
        src = [b.photo_path(pl), Path(fa.__file__)] + deps
        if not pp.exists() or pp.stat().st_mtime < max(p.stat().st_mtime for p in src):
            ok, buf = cv2.imencode(".png", render(b, pl, box, a.res), [cv2.IMWRITE_PNG_COMPRESSION, 6])
            pp.write_bytes(buf.tobytes())
        uid = str(uuid.uuid5(NS, f"{a.board}/extra/{pl}"))
        uids.append(uid)
        names[n] = f"{e.get('label', pl)} ({pl})"
        blocks.append(image_block(pp.read_bytes(), f"User.{n}", centre, scale, uid))
        extra.append((n, e.get("label", pl), [L for L in e.get("with", []) if L in LID]))
    text = drop_blocks(text, uids)
    text = set_user_layers(text, names)
    t = text.rstrip()
    if not t.endswith(")"):
        fa.die("unexpected end of the board file")
    text = t[:-1] + "".join(blocks) + ")\n"
    tmp = pcb.with_suffix(".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(pcb)
    if pro.exists():
        proj = json.loads(pro.read_text(encoding="utf-8"))
        proj.setdefault("meta", {})["version"] = 3  # KiCad 9+ layer ids and named render layers in the presets
        proj.setdefault("board", {})["layer_presets"] = presets(have, extra)
        pro.write_text(json.dumps(proj, indent=2), encoding="utf-8")
    size = sum(len(x) for x in blocks) / 1e6
    print(f"photos: {len(have)} layer photos placed on User.1-11"
          f"{f' + {len(extra)} extra on User.{EXTRA_FROM}-{EXTRA_FROM + len(extra) - 1}' if extra else ''} "
          f"({a.res:g} px/{b.units}, box {box[0]:g}..{box[2]:g} x {box[1]:g}..{box[3]:g} {b.units}, {size:.1f} MB in "
          f"the board); {len(presets(have, extra))} layer presets")


if __name__ == "__main__":
    main()
