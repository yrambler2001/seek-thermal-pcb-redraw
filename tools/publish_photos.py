"""publish_photos.py [--boards LIST] [--layers LIST] [--quality Q] [--dry-run]
-- the boards' photos for the repo: photo/<board>/<KiCad layer>.avif (+ photos.yaml), from the read-only photo sets.

For each KiCad layer (F.Cu, In1.Cu ... In4.Cu, B.Cu, F.Mask, B.Mask) the photo KiCad shows on it (inputs.yaml
`kicad_layer_photo:`; on the sensor boards In1.Cu / In2.Cu = the raw X-ray, XRayRaw), and each extra photo KiCad
shows on its own user layer (inputs.yaml `kicad_extra_photos:`, the sensor boards' X-ray renders 2-4, named by their
KiCad label: "X-ray 2 global", "X-ray 3 global + detail", "X-ray 4 detail") is
  - cropped to the board outline's bounding box + MARGIN_MIL (the outline from work/<B>/plan.json), in top view
    (a file marked `mirror: true` is mirrored first, as fa.Board.photo does; the *_flipped files already are);
  - given a caption strip BELOW the photo (the photo's own pixels are untouched): "yrambler2001 2026 · board · layers";
  - saved as AVIF (default quality 85, the repo copy; tools/publish_export.py makes the smaller release copies)
    with EXIF Artist / Copyright = the owner and a description naming the board and the layers;
  - named after its KiCad layer (F.Cu.avif, In1.Cu.avif, ..., B.Mask.avif). A photo used for two layers (the sensor
    boards' F.Cu = F.Mask, In1.Cu = In2.Cu) is written under both names with identical bytes (git stores it once).
photos.yaml records per file: the layers, the photo layer (its file is in the board's inputs.yaml), mirrored, the
crop box in the source photo's top-view pixels, the caption strip height, px per mil, quality and sha256 -- so a tool can map board
coordinates onto the published photo (the frame's photo px minus the crop box's top-left corner).
The owner's choices (2026-12-13): main layers + all four X-ray renders, named after KiCad's layers, AVIF q85 in the repo, in a root
folder photo/ beside pcb/ (the board sources).
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import sys
from pathlib import Path

import cv2
import numpy as np
import yaml
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
import fa  # noqa: E402
import paths  # noqa: E402

from owner import OWNER  # noqa: E402  (the owner's GitHub name, published attribution: the one source, owner.py)
YEAR = "2026"
MAIN = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu", "F.Mask", "B.Mask"]   # KiCad layers
OUT_ROOT = paths.ROOT / "photo"
MARGIN_MIL = 40
STRIP_FRAC = 0.022              # caption strip height as a share of the photo height (min 40 px)


def outline_bbox_mil(board: str):
    plan = json.loads((fa.work_dir(board) / "plan.json").read_text(encoding="utf-8"))
    pts = [v for it in plan["outline"] for v in it.values()
           if isinstance(v, list) and len(v) == 2 and all(isinstance(c, (int, float)) for c in v)]
    a = (np.array(pts, float) - 101.6) / 0.0254          # KiCad page mm -> board mil (outline top-left = 0, 0)
    return a.min(0), a.max(0)


def crop_box(b: fa.Board, layer: str, lo, hi, shape):
    b.use_layer(layer)
    px = b.to_px(np.array([[lo[0], lo[1]], [hi[0], lo[1]], [hi[0], hi[1]], [lo[0], hi[1]]]))
    h, w = shape[:2]
    x0, y0 = np.maximum(np.floor(px.min(0)).astype(int), 0)
    x1, y1 = np.minimum(np.ceil(px.max(0)).astype(int), [w, h])
    return int(x0), int(y0), int(x1), int(y1)


def captioned(img: Image.Image, text: str) -> tuple[Image.Image, int]:
    w, h = img.size
    sh = max(40, round(h * STRIP_FRAC))
    out = Image.new("RGB", (w, h + sh), (24, 24, 24))
    out.paste(img, (0, 0))
    font = ImageFont.load_default(size=int(sh * 0.6))
    ImageDraw.Draw(out).text((int(sh * 0.4), h + sh // 2), text, fill=(255, 255, 255), font=font, anchor="lm")
    return out, sh


def exif_bytes(desc: str) -> bytes:
    ex = Image.Exif()
    ex[0x010E] = desc                       # ImageDescription
    ex[0x013B] = OWNER                      # Artist
    ex[0x8298] = f"{OWNER} {YEAR}"          # Copyright
    ex[0x0131] = "pcb_faithful tools/publish_photos.py"
    return ex.tobytes()


def board_photos(bname: str, layers: list[str], quality: int, dry: bool, extras: bool = True) -> list[dict]:
    b = fa.Board(bname)
    known = b.inputs.get("layers") or {}
    shown = b.inputs.get("kicad_layer_photo") or {}
    lo, hi = outline_bbox_mil(bname)
    lo, hi = lo - MARGIN_MIL, hi + MARGIN_MIL
    by_src: dict[Path, tuple[str, list[str]]] = {}            # source file -> (photo layer, KiCad layers)
    pairs = [(L, shown.get(L, L)) for L in layers]
    if extras:                                               # KiCad's extra photo layers, by their label
        pairs += [(e.get("label", ph), ph) for ph, e in (b.inputs.get("kicad_extra_photos") or {}).items()]
    for L, ph in pairs:
        if ph in known and b.photo_path(ph).exists():
            by_src.setdefault(b.photo_path(ph), (ph, []))[1].append(L)
    out_dir = OUT_ROOT / bname
    entries = []
    for src, (ph, names) in by_src.items():
        im = b.photo(ph)                                    # top view
        box = crop_box(b, ph, lo, hi, im.shape)
        x0, y0, x1, y1 = box
        pil = Image.fromarray(cv2.cvtColor(im[y0:y1, x0:x1], cv2.COLOR_BGR2RGB))
        cap, sh = captioned(pil, f"{OWNER} {YEAR}  ·  {bname}  ·  {' / '.join(names)}")
        desc = (f"{bname} {' / '.join(names)}: photo of the original board, cropped to the outline + {MARGIN_MIL} mil, "
                f"top view")
        buf = io.BytesIO()
        cap.save(buf, "AVIF", quality=quality, speed=6, exif=exif_bytes(desc))
        data = buf.getvalue()
        e = {"layers": names, "files": [f"{n}.avif" for n in names], "photo_layer": ph,
             "mirrored": bool(known[ph].get("mirror")), "crop_px": list(box), "caption_strip_px": sh,
             "size_px": [cap.size[0], cap.size[1]], "px_per_mil": round(float(b.px_per_unit) / b.mm_per_unit * 0.0254, 4)
             if b.px_per_unit else None, "quality": quality, "bytes": len(data),
             "sha256": hashlib.sha256(data).hexdigest()}
        entries.append(e)
        print(f"{bname:26s} {' / '.join(names):16s} crop {x1 - x0}x{y1 - y0} + strip {sh} -> {len(data) / 1e6:.2f} MB")
        if not dry:
            out_dir.mkdir(parents=True, exist_ok=True)
            for n in names:
                (out_dir / f"{n}.avif").write_bytes(data)
    if not dry and entries:
        head = (f"# {bname}: the published photos (tools/publish_photos.py). Board point -> photo px: the board's frame "
                f"(decisions/frame.yaml with the photo layer's registration) gives the source px; minus crop_px[0:2]; "
                f"the caption strip lies below the photo.\n")
        (out_dir / "photos.yaml").write_text(head + yaml.safe_dump({"photos": entries}, sort_keys=False, width=120),
                                             encoding="utf-8")
    return entries


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("--boards", help="comma list (default all nine)")
    ap.add_argument("--layers", help="comma list of KiCad layers (default F.Cu, In1.Cu .. In4.Cu, B.Cu, F.Mask, B.Mask)")
    ap.add_argument("--quality", type=int, default=85)
    ap.add_argument("--dry-run", action="store_true", help="encode and report sizes, write nothing")
    a = ap.parse_args()
    boards = a.boards.split(",") if a.boards else [b for b in paths.boards() if b != "selftest"]
    layers = a.layers.split(",") if a.layers else MAIN
    tot = 0
    for bn in boards:
        tot += sum(e["bytes"] * len(e["files"]) for e in board_photos(bn, layers, a.quality, a.dry_run, not a.layers))
    print(f"total {tot / 1e6:.1f} MB (files; git stores identical files once)")


if __name__ == "__main__":
    main()
