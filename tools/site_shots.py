"""site_shots.py --data DIR --frames DIR [--boards LIST] [--check] [--check-only]
-- the Python half of the Overview / home images made by the site's own 3D viewer in each board's default look
(docs/SITE.md section 35). The browser half, site/scripts/shots.mjs (`npm run shots` in site/), draws the frames and
runs this after it. Reads and writes the site DATA folder only (no KiCad, no output tree, no repository board files),
so it runs in pages.yml's web job as it runs here.

Per board, from <frames>/<B>/{top,bottom,iso,top_bare}.png + frames.json (the frames are ~2x the published size; the
board's outline box in each ortho frame is analytic: the shot camera's projection of the board box):
  boards/<B>/render3d/{top,bottom,iso}.avif   cropped to their alpha (+ 1 % of the frame), Lanczos to at most 1200 px
  boards/<B>/render3d/thumb.avif              the top frame at at most 480 px (the home tile)
  boards/<B>/render3d/thumb_photo.avif        the board's top photo in thumb.avif's exact board box, cut to the outline
                                              (site_data.thumb_photo: the KiCad thumb's resampler)
  boards/<B>/render3d/_shots.json             the look, the renderer, the crops, the board box in top / thumb, checks
  boards/<B>/render3d/_bare_thumb.png         the bare board's alpha (parts hidden, the same camera) in thumb's pixels:
                                              what the check compares the photo and the camera mapping with
then board.json (`shots`, `shot_frames`, `shot_look`: site_data.shot_fields) and index.json (the tile:
site_data.tile_fields) take them. Files starting with "_" are never published (the build and the artifacts skip them).
--check        site_data.check_shots on every board (the same check site_data.py --check runs on a board with shots)
               + index.json's tiles use them; any problem -> exit 1
--check-only   the check without processing
"""
from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import site_data as sd  # noqa: E402

VIEWS = ("top", "bottom", "iso")
PAD = 0.01                      # the crop's margin around the model's alpha, of the frame's long side


def fit_size(w: int, h: int, long: int) -> tuple:
    """(w, h) scaled so the long side is at most `long` (never up)."""
    k = min(1.0, long / max(w, h))
    return max(1, round(w * k)), max(1, round(h * k))


def carry(bp, crop, size) -> list:
    """A box in the frame's pixels (edge convention) into the image cropped to `crop` and resized to `size`."""
    cx0, cy0, cx1, cy1 = crop
    sx, sy = size[0] / (cx1 - cx0), size[1] / (cy1 - cy0)
    return [round((bp[0] - cx0) * sx, 3), round((bp[1] - cy0) * sy, 3), round((bp[2] - cx0) * sx, 3),
            round((bp[3] - cy0) * sy, 3)]


def process(B: str, out: Path, frames: Path) -> dict:
    bout = out / "boards" / B
    fd = frames / B
    fj = json.loads((fd / "frames.json").read_text(encoding="utf-8"))
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    d = bout / sd.SHOT_DIR
    d.mkdir(parents=True, exist_ok=True)
    images, top_raw = {}, None
    for k in VIEWS:
        f = fj["views"][k]
        raw = Image.open(fd / f"{k}.png").convert("RGBA")
        if list(raw.size) != [f["w"], f["h"]]:
            raise RuntimeError(f"{B}: {k}.png is {raw.size}, frames.json says {f['w']} x {f['h']}")
        a = np.asarray(raw.getchannel("A"))
        edge = int(max(a[0].max(), a[-1].max(), a[:, 0].max(), a[:, -1].max()))     # the whole model in frame
        crop = sd.alpha_box(raw, pad=round(PAD * max(raw.size)))
        size = fit_size(crop[2] - crop[0], crop[3] - crop[1], sd.SHOT_MAX)
        # Pillow resizes RGBA premultiplied (no dark fringe at the transparent edge)
        im = raw.crop(crop).resize(size, Image.LANCZOS)
        im.save(d / f"{k}.avif", "AVIF", quality=sd.Q_RENDER, speed=6)
        images[k] = {"frame": [f["w"], f["h"]], "crop": list(crop), "size": list(size), "edge_alpha": edge,
                     "camera": f.get("camera")}
        if k == "top":
            top_raw = (raw, crop)
    # the home tile: the top frame straight to <= 480 px (one Lanczos from the 2x frame), the board box carried there
    raw, crop = top_raw
    bp_raw = fj["views"]["top"]["board_px"]
    tsize = fit_size(crop[2] - crop[0], crop[3] - crop[1], sd.SHOT_THUMB)
    raw.crop(crop).resize(tsize, Image.LANCZOS).save(d / "thumb.avif", "AVIF", quality=sd.Q_RENDER, speed=6)
    shot_frames = {"top": {"size": images["top"]["size"], "board_px": carry(bp_raw, crop, images["top"]["size"])},
                   "thumb": {"size": list(tsize), "board_px": carry(bp_raw, crop, tsize)}}
    # the bare board (parts hidden, the same camera), its alpha in the thumb's pixels: the check's reference
    bare = Image.open(fd / "top_bare.png").convert("RGBA")
    if bare.size != raw.size:
        raise RuntimeError(f"{B}: top_bare.png {bare.size} != top.png {raw.size}")
    bare.getchannel("A").crop(crop).resize(tsize, Image.LANCZOS).save(d / "_bare_thumb.png")
    # ... and at the frame's own scale: the camera mapping (analytic) against the drawn silhouette, frame px
    sb = sd.shape_box(sd.solid_coverage(np.asarray(bare.getchannel("A"), np.float32) / 255))
    edge_raw = round(max(abs(a - b) for a, b in zip(sb, bp_raw)), 3)
    ph = sd.thumb_photo(bout, geo, tsize, shot_frames["thumb"]["board_px"], d / "thumb_photo.avif")
    if not ph:
        raise RuntimeError(f"{B}: no top photo (F.Mask preview_2048) in the data for the home tile")
    views = fj["views"]
    sd.write_json(d / "_shots.json", {
        "look": views["top"]["look"], "def": views["top"]["def"], "renderer": views["top"]["renderer"],
        "made": fj.get("made"), "browser": fj.get("browser"), "frames": shot_frames, "images": images,
        "board_px_frame": bp_raw, "bare_box_frame": [round(v, 3) for v in sb], "edge_frame_px": edge_raw,
        "photo": ph}, pretty=True)
    return {"edge_frame_px": edge_raw, "sizes": {k: images[k]["size"] for k in VIEWS} | {"thumb": list(tsize)}}


def patch_json(out: Path, boards: list):
    """board.json and index.json take the shots (the same fields site_data.py writes when it rebuilds them)."""
    metas = {}
    for B in boards:
        bout = out / "boards" / B
        meta = json.loads((bout / "board.json").read_text(encoding="utf-8"))
        meta.update(sd.shot_fields(bout, out))
        sd.write_json(bout / "board.json", meta, pretty=True)
        metas[B] = meta
    ij = out / "index.json"
    index = json.loads(ij.read_text(encoding="utf-8"))
    for b in index["boards"]:
        if b["id"] in metas:
            for k in ("thumb", "thumb_kind", "photo_thumb", "thumb_size", "thumb_board_px"):
                b.pop(k, None)
            b.update(sd.tile_fields(metas[b["id"]]))
    sd.write_json(ij, index, pretty=True)


def check(out: Path, boards: list) -> list:
    problems, rows = [], []
    index = json.loads((out / "index.json").read_text(encoding="utf-8"))
    tiles = {b["id"]: b for b in index["boards"]}
    for B in boards:
        r = sd.check_shots(B, out, problems)
        if r is None:
            if not any(p.startswith(f"{B}:") for p in problems):
                problems.append(f"{B}: no shots ({sd.SHOT_DIR}/ missing)")
            continue
        meta = json.loads((out / "boards" / B / "board.json").read_text(encoding="utf-8"))
        t = tiles.get(B, {})
        if t.get("thumb_kind") != "3d" or t.get("thumb") != meta["shots"]["thumb"] \
                or t.get("photo_thumb") != meta["shots"]["thumb_photo"]:
            problems.append(f"{B}: index.json's tile is not the 3D render ({t.get('thumb')})")
        s = json.loads((out / "boards" / B / sd.SHOT_DIR / "_shots.json").read_text(encoding="utf-8"))
        rows.append((B, r, s.get("edge_frame_px")))
    if rows:
        sd.log(f"{'board':26} {'IoU camera':>10} {'IoU photo':>10} {'edge cam px':>11} {'edge photo px':>13} {'edge frame px':>13}  sizes")
        for B, r, ef in rows:
            sz = " ".join(f"{k} {'x'.join(map(str, v))}" for k, v in r["sizes"].items())
            sd.log(f"{B:26} {r['iou_camera']:10.5f} {r['iou_photo']:10.5f} {r['edge_camera_px']:11.3f} "
                   f"{r['edge_photo_px']:13.3f} {ef if ef is not None else '?':>13}  {sz}")
    return problems


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data", default=str(sd.ROOT / "work" / "site" / "data"), help="the site data folder")
    ap.add_argument("--frames", default=str(sd.ROOT / "work" / "site" / "shots" / "frames"))
    ap.add_argument("--boards", help="comma list (default: every board with frames)")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--check-only", action="store_true")
    a = ap.parse_args()
    out, frames = Path(a.data).resolve(), Path(a.frames).resolve()
    if a.boards:
        boards = a.boards.split(",")
    elif a.check_only:
        boards = [b["id"] for b in json.loads((out / "index.json").read_text(encoding="utf-8"))["boards"]]
    else:
        boards = sorted(p.name for p in frames.iterdir() if (p / "frames.json").exists())
    t0 = time.time()
    if not a.check_only:
        for B in boards:
            t = time.time()
            r = process(B, out, frames)
            sd.log(f"{B}: {', '.join(f'{k} {v[0]}x{v[1]}' for k, v in r['sizes'].items())}; "
                   f"bare board vs camera box {r['edge_frame_px']} frame px ({time.time() - t:.1f} s)")
        patch_json(out, boards)
    problems = check(out, boards) if a.check or a.check_only else []
    for p in problems:
        sd.log("PROBLEM:", p)
    sd.log(f"site_shots: {len(boards)} boards in {time.time() - t0:.0f} s; problems: {len(problems)}")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
