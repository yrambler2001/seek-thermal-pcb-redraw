"""site_shots.py --data DIR --frames DIR [--boards LIST] [--check] [--check-only]
-- the Python half of the Overview / home images made by the site's own 3D viewer in each board's default look
(docs/SITE.md section 35). The browser half, site/scripts/shots.mjs (`npm run shots` in site/), draws the frames and
runs this after it. Reads and writes the site DATA folder only (no KiCad, no output tree, no repository board files),
so it runs in pages.yml's web job as it runs here.

Per board, from <frames>/<B>/{top,bottom,iso,top_bare,bottom_bare,iso_bare}.png + frames.json (the frames are ~2x the
published size, framed by the BOARD: the board and the parts over it; a part past the outline, Nano's USB-C plug, runs
off the frame's edge (frames.json `cut`); the board's outline box in each ortho frame is analytic: the shot camera's
projection of the board box; the cameras turned by the board's site turn, board.json `turn`, docs/SITE.md section 39):
  boards/<B>/render3d/{top,bottom,iso}.avif   cropped to their alpha (+ 1 % of the frame) within the board's extents
                                              (+ the same 1 %: `fit_px`), Lanczos to at most 1200 px
  boards/<B>/render3d/thumb.avif              the top frame at at most 480 px (the home tile)
  boards/<B>/render3d/thumb_photo.avif        the board's top photo in thumb.avif's exact board box, cut to the outline
                                              (site_data.thumb_photo: the KiCad thumb's resampler)
  boards/<B>/render3d/thumb_bottom.avif       the home tile's back (docs/SITE.md section 40): the bottom frame (seen from
                                              below, mirrored) resampled so its board box lands on thumb.avif's board
                                              box, in thumb.avif's size (one Lanczos from the 2x frame): the board stays
                                              in place, only its look changes
  boards/<B>/render3d/thumb_photo_bottom.avif the bottom photo (B.Mask) mirrored to "seen from below", in that box
  boards/<B>/render3d/_shots.json             the look, the renderer, the crops, the board box in top / thumb, checks
  boards/<B>/render3d/_bare_thumb.png         the bare board's alpha (parts hidden, the same camera) in thumb's pixels:
                                              what the check compares the photo and the camera mapping with
  boards/<B>/render3d/_bare_thumb_bottom.png  the same for the back (the bare bottom frame, thumb_bottom's resampling)
  boards/<B>/render3d/_iso_bare.png           the bare board's alpha in the angled frame, cropped / sized as iso.avif:
                                              the angled camera's check against KiCad's camera (below)
then board.json (`shots`, `shot_frames`, `shot_look`: site_data.shot_fields) and index.json (the tile:
site_data.tile_fields) take them. Files starting with "_" are never published (the build and the artifacts skip them).
--check        site_data.check_shots on every board (the same check site_data.py --check runs on a board with shots)
               + index.json's tiles use them + the ANGLED shot = KiCad's angled render's camera (docs/SITE.md section
               37): (a) iso.avif against KiCad's render/iso.avif, both with their parts: the silhouettes (alpha >= 0.85:
               KiCad's floor shadow left out; holes filled) after a similarity fit (one scale + a shift; KiCad's cut to
               our frame where ours cuts a part), IoU >= ANGLED_IOU_MIN and mean boundary distance <= ANGLED_BD_MAX px;
               (b) _iso_bare.png against the board outline projected with KiCad's camera (kicad-cli --rotate -40,0,30 =
               Rx(-40) Ry(0) Rz(30) on KiCad's 3D frame, orthographic), the same fit and limits. Computed here only
               (the slow part, ~2-3 s a board) and stored in _shots.json `angled`; any problem -> exit 1
--check-only   the check without processing
"""
from __future__ import annotations

import argparse
import json
import math
import sys
import time
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import site_data as sd  # noqa: E402

VIEWS = ("top", "bottom", "iso")
PAD = 0.01                      # the crop's margin around the model's alpha, of the frame's long side
# the angled shot against KiCad's (docs/SITE.md section 37; measured on all nine boards: IoU 0.9963-0.9988, mean
# boundary 0.15-0.33 px; the angled shot before, the 3D tab's 35 degree perspective: IoU 0.909-0.954, 7-16 px)
ANGLED_IOU_MIN, ANGLED_BD_MAX = 0.99, 1.0
ANGLED_SOLID = 0.85             # alpha that counts as the model (KiCad's floor shadow reaches ~0.8)
KICAD_ISO_ROTATE = (-40.0, 0.0, 30.0)   # site_data.step_render's iso job: kicad-cli pcb render --rotate -40,0,30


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


def crop_box(raw: Image.Image, f: dict) -> tuple:
    """The model's alpha box + PAD, within the board's extents + PAD when the frame cuts a part (frames.json fit_px)."""
    pad = round(PAD * max(raw.size))
    x0, y0, x1, y1 = sd.alpha_box(raw, pad=pad)
    fp = f.get("fit_px")
    if fp:
        x0, y0 = max(x0, math.floor(fp[0]) - pad), max(y0, math.floor(fp[1]) - pad)
        x1, y1 = min(x1, math.ceil(fp[2]) + pad), min(y1, math.ceil(fp[3]) + pad)
    return x0, y0, x1, y1


def edge_alpha(a: np.ndarray, cut: dict) -> int:
    """The alpha on the frame's edges where nothing may reach (the sides the frame does not cut on purpose)."""
    sides = {"top": a[0], "bottom": a[-1], "left": a[:, 0], "right": a[:, -1]}
    return int(max([v.max() for k, v in sides.items() if not (cut or {}).get(k)] or [0]))


# ---- the angled camera against KiCad's (docs/SITE.md section 37)
def _rot(axis: str, deg: float) -> np.ndarray:
    a = math.radians(deg)
    c, s_ = math.cos(a), math.sin(a)
    return {"x": np.array([[1, 0, 0], [0, c, -s_], [0, s_, c]]), "y": np.array([[c, 0, s_], [0, 1, 0], [-s_, 0, c]]),
            "z": np.array([[c, -s_, 0], [s_, c, 0], [0, 0, 1]])}[axis]


def kicad_iso_outline(geo: dict, turn: int = 0) -> list:
    """The bare board as KiCad's angled render draws it: the outline (geometry.json) in KiCad's 3D frame (X = x, Y = -y,
    Z out of the top face; centred on the outline's box), view = Rx(ax) Ry(ay) Rz(az) (3d-viewer camera.cpp),
    orthographic: the top and bottom rings and the side (a quad per outline edge). Polygons, screen x, y (y up), mm.
    `turn`: the site's board turn (section 39), added to az as site_data.render_rotate adds it to kicad-cli's."""
    ax, ay, az = KICAD_ISO_ROTATE
    M = _rot("x", ax) @ _rot("y", ay) @ _rot("z", az + turn)
    rings = [np.asarray(p[0], float).reshape(-1, 2) / 1000.0 for p in geo["outline"]]
    allp = np.concatenate(rings)
    c = (allp.min(0) + allp.max(0)) / 2
    t = geo["thickness"] / 1000.0
    out = []
    for r in rings:
        top, bot = ((np.stack([r[:, 0] - c[0], -(r[:, 1] - c[1]), np.full(len(r), z)], 1) @ M.T)[:, :2] for z in (t / 2, -t / 2))
        out += [top, bot]
        n = np.arange(len(r))
        out += list(np.stack([top[n], top[(n + 1) % len(r)], bot[(n + 1) % len(r)], bot[n]], 1))
    return out


def _raster(polys: list, shape: tuple, p, ss: int = 2) -> np.ndarray:
    """Coverage of the union of the polygons at image px u = s x + tx, v = -s y + ty: each polygon filled on its own
    (one fillPoly of overlapping polygons is not their union); the side's quads are convex."""
    s_, tx, ty = p
    H, W = shape
    im = np.zeros((H * ss, W * ss), np.uint8)
    for q in polys:
        pt = np.round(np.stack([(s_ * q[:, 0] + tx) * ss - 0.5, (-s_ * q[:, 1] + ty) * ss - 0.5], 1) * 16).astype(np.int32)
        if len(q) == 4:
            cv2.fillConvexPoly(im, pt, 255, cv2.LINE_8, 4)
        else:
            cv2.fillPoly(im, [pt], 255, cv2.LINE_8, 4)
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def silhouette(a: np.ndarray, solid: float | None = None) -> np.ndarray:
    """Coverage 0..1 of a silhouette from an alpha (0..1): `solid` thresholds it (KiCad's shadow out); the inner holes
    (drills) filled."""
    if solid is not None:
        a = (a >= solid).astype(np.float32)
    m = (a >= 0.5).astype(np.uint8)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    f = np.zeros_like(m)
    cv2.drawContours(f, cnts, -1, 1, -1)
    return np.where(cv2.erode(f, np.ones((3, 3), np.uint8)) > 0, 1.0, a).astype(np.float32)


def _soft_iou(a, b) -> float:
    return float(np.minimum(a, b).sum() / max(1e-9, np.maximum(a, b).sum()))


def _moments(c):
    ys, xs = np.mgrid[0:c.shape[0], 0:c.shape[1]]
    A = float(c.sum())
    return A, float((xs * c).sum() / A), float((ys * c).sum() / A)


def _nelder_mead(f, x0, step, iters=150, tol=1e-8):
    n = len(x0)
    pts = [np.asarray(x0, float)] + [np.asarray(x0, float) + np.eye(n)[i] * step[i] for i in range(n)]
    vals = [f(p) for p in pts]
    for _ in range(iters):
        o = np.argsort(vals)
        pts, vals = [pts[i] for i in o], [vals[i] for i in o]
        if abs(vals[-1] - vals[0]) < tol:
            break
        c = np.mean(pts[:-1], 0)
        xr = c + (c - pts[-1])
        fr = f(xr)
        if fr < vals[0]:
            xe = c + 2 * (c - pts[-1])
            fe = f(xe)
            pts[-1], vals[-1] = (xe, fe) if fe < fr else (xr, fr)
        elif fr < vals[-2]:
            pts[-1], vals[-1] = xr, fr
        else:
            xc = c + 0.5 * (pts[-1] - c)
            fc = f(xc)
            if fc < vals[-1]:
                pts[-1], vals[-1] = xc, fc
            else:
                pts = [pts[0]] + [pts[0] + 0.5 * (q - pts[0]) for q in pts[1:]]
                vals = [vals[0]] + [f(q) for q in pts[1:]]
    i = int(np.argmin(vals))
    return pts[i]


def _boundary(a, b, ss: int = 4) -> tuple:
    """Mean and max distance (px of the grid) between the 0.5 boundaries of two coverages, measured at ss x."""
    def edge(c):
        u = cv2.resize(c, (c.shape[1] * ss, c.shape[0] * ss), interpolation=cv2.INTER_LINEAR) >= 0.5
        return u ^ cv2.erode(u.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    ea, eb = edge(a), edge(b)
    da = cv2.distanceTransform((~eb).astype(np.uint8), cv2.DIST_L2, 5)
    db = cv2.distanceTransform((~ea).astype(np.uint8), cv2.DIST_L2, 5)
    d = np.concatenate([da[ea], db[eb]]) / ss
    return round(float(d.mean()), 3), round(float(d.max()), 3)


def _clip(t: np.ndarray, p, shape) -> np.ndarray:
    """t without what lies outside the image of `shape` placed by p (our frame cut a part: Nano's plug)."""
    s_, tx, ty = p
    H, W = shape
    out = t.copy()
    x0, y0 = max(0, int(math.floor(tx))), max(0, int(math.floor(ty)))
    x1, y1 = max(0, int(math.ceil(tx + s_ * W))), max(0, int(math.ceil(ty + s_ * H)))
    out[:, :x0] = 0
    out[:y0, :] = 0
    out[:, x1:] = 0
    out[y1:, :] = 0
    return out


def _warp(c, p, shape):
    s_, tx, ty = p
    return cv2.warpAffine(c, np.array([[s_, 0, tx], [0, s_, ty]], np.float32), (shape[1], shape[0]),
                          flags=cv2.INTER_LINEAR, borderValue=0)


def match_images(kicad: np.ndarray, ours: np.ndarray, clip: bool) -> dict:
    """ours placed on kicad by a similarity (scale + shift): soft IoU and the boundary distance in kicad's px."""
    A1, cx1, cy1 = _moments(kicad)
    A2, cx2, cy2 = _moments(ours)
    s0 = math.sqrt(A1 / A2)
    p = [s0, cx1 - s0 * cx2, cy1 - s0 * cy2]
    t = kicad
    for _ in range(3):                                   # restarted from the best point (and KiCad's re-clipped)
        t = _clip(kicad, p, ours.shape) if clip else kicad
        p = list(_nelder_mead(lambda q: 1 - _soft_iou(t, _warp(ours, q, t.shape)), p, [p[0] * 0.003, 0.5, 0.5]))
    w = _warp(ours, p, t.shape)
    bd = _boundary(t, w)
    return {"iou": round(_soft_iou(t, w), 5), "boundary_mean_px": bd[0], "boundary_max_px": bd[1], "scale": round(p[0], 5)}


def match_outline(ours: np.ndarray, polys: list) -> dict:
    """The projected outline placed on our coverage by a similarity: soft IoU, boundary distance in our px."""
    A, cx, cy = _moments(ours)
    allp = np.concatenate(polys)
    W2, H2 = ours.shape[1] / 2, ours.shape[0] / 2
    s1 = 100 / float(max(allp.max(0) - allp.min(0)))
    s0 = s1 * math.sqrt(A / max(1e-9, float(_raster(polys, ours.shape, (s1, W2, H2), 1).sum())))
    _, mx, my = _moments(_raster(polys, ours.shape, (s0, W2, H2), 1))
    # the simplex restarted from its best point: a single run can stop a pixel off (the IoU of rasterised shapes is
    # a staircase; S206_8FPS's Linux frame: 0.9954 after one run, 0.9986 after a restart)
    p = [s0, W2 + cx - mx, H2 + cy - my]
    for _ in range(3):
        p = list(_nelder_mead(lambda q: 1 - _soft_iou(ours, _raster(polys, ours.shape, q)), p, [p[0] * 0.003, 0.5, 0.5],
                              iters=100))
    m = _raster(polys, ours.shape, p, 4)
    bd = _boundary(ours, m)
    return {"iou": round(_soft_iou(ours, m), 5), "boundary_mean_px": bd[0], "boundary_max_px": bd[1]}


def angled_check(bout: Path, geo: dict, turn: int = 0) -> dict:
    """The angled shot against KiCad's angled render's camera: (a) against KiCad's own render/iso.avif (with parts),
    (b) the bare angled frame against the outline projected with KiCad's camera. None for what is missing."""
    d = bout / sd.SHOT_DIR
    res = {}
    ki = bout / "render" / "iso.avif"
    if ki.exists() and (d / "iso.avif").exists():
        res["kicad_render"] = match_images(silhouette(sd.alpha_of(ki), ANGLED_SOLID),
                                           silhouette(sd.alpha_of(d / "iso.avif"), ANGLED_SOLID), clip=True)
    if (d / "_iso_bare.png").exists():
        res["kicad_camera"] = match_outline(silhouette(sd.alpha_of(d / "_iso_bare.png")), kicad_iso_outline(geo, turn))
    return res


def process(B: str, out: Path, frames: Path) -> dict:
    bout = out / "boards" / B
    fd = frames / B
    fj = json.loads((fd / "frames.json").read_text(encoding="utf-8"))
    geo = json.loads((bout / "geometry.json").read_text(encoding="utf-8"))
    turn = int(json.loads((bout / "board.json").read_text(encoding="utf-8")).get("turn") or 0)
    if any(int(v.get("turn") or 0) != turn for v in fj["views"].values()):
        raise RuntimeError(f"{B}: the frames were drawn with turn {[v.get('turn') for v in fj['views'].values()]}, "
                           f"board.json says {turn} (npm run shots again)")
    d = bout / sd.SHOT_DIR
    d.mkdir(parents=True, exist_ok=True)
    images, top_raw, bottom_raw = {}, None, None
    for k in VIEWS:
        f = fj["views"][k]
        raw = Image.open(fd / f"{k}.png").convert("RGBA")
        if list(raw.size) != [f["w"], f["h"]]:
            raise RuntimeError(f"{B}: {k}.png is {raw.size}, frames.json says {f['w']} x {f['h']}")
        a = np.asarray(raw.getchannel("A"))
        edge = edge_alpha(a, f.get("cut"))              # the board and the parts over it in frame
        crop = crop_box(raw, f)
        size = fit_size(crop[2] - crop[0], crop[3] - crop[1], sd.SHOT_MAX)
        # Pillow resizes RGBA premultiplied (no dark fringe at the transparent edge)
        im = raw.crop(crop).resize(size, Image.LANCZOS)
        im.save(d / f"{k}.avif", "AVIF", quality=sd.Q_RENDER, speed=6)
        images[k] = {"frame": [f["w"], f["h"]], "crop": list(crop), "size": list(size), "edge_alpha": edge,
                     "cut": sorted(k2 for k2, v in (f.get("cut") or {}).items() if v), "camera": f.get("camera")}
        if k == "top":
            top_raw = (raw, crop)
        if k == "bottom":
            bottom_raw = raw
        if k == "iso" and (fd / "iso_bare.png").exists():
            # the bare angled frame's alpha, cropped and sized as iso.avif: the angled camera's check
            bare = Image.open(fd / "iso_bare.png").convert("RGBA")
            if bare.size != raw.size:
                raise RuntimeError(f"{B}: iso_bare.png {bare.size} != iso.png {raw.size}")
            bare.getchannel("A").crop(crop).resize(size, Image.LANCZOS).save(d / "_iso_bare.png")
    # the home tile: the top frame straight to <= 480 px (one Lanczos from the 2x frame), the board box carried there
    raw, crop = top_raw
    bp_raw = fj["views"]["top"]["board_px"]
    tsize = fit_size(crop[2] - crop[0], crop[3] - crop[1], sd.SHOT_THUMB)
    raw.crop(crop).resize(tsize, Image.LANCZOS).save(d / "thumb.avif", "AVIF", quality=sd.Q_RENDER, speed=6)
    shot_frames = {"top": {"size": images["top"]["size"], "board_px": carry(bp_raw, crop, images["top"]["size"])},
                   "thumb": {"size": list(tsize), "board_px": carry(bp_raw, crop, tsize)},
                   # the image sides a part past the outline runs off on purpose (Nano's plug; the thumb = top's)
                   "cut": {k: images[k]["cut"] for k in VIEWS} | {"thumb": images["top"]["cut"]}}
    # the bare board (parts hidden, the same camera), its alpha in the thumb's pixels: the check's reference
    bare = Image.open(fd / "top_bare.png").convert("RGBA")
    if bare.size != raw.size:
        raise RuntimeError(f"{B}: top_bare.png {bare.size} != top.png {raw.size}")
    bare.getchannel("A").crop(crop).resize(tsize, Image.LANCZOS).save(d / "_bare_thumb.png")
    # ... and at the frame's own scale: the camera mapping (analytic) against the drawn silhouette, frame px
    sb = sd.shape_box(sd.solid_coverage(np.asarray(bare.getchannel("A"), np.float32) / 255))
    edge_raw = round(max(abs(a - b) for a, b in zip(sb, bp_raw)), 3)
    tb = shot_frames["thumb"]["board_px"]
    ph = sd.thumb_photo(bout, geo, tsize, tb, d / "thumb_photo.avif", turn=turn)
    if not ph:
        raise RuntimeError(f"{B}: no top photo (F.Mask preview_2048) in the data for the home tile")
    # the tile's back (docs/SITE.md section 40): the bottom frame resampled so that its analytic board box (the bottom
    # face's outline box, seen from below) lands on the FRONT thumb's board box, in the front thumb's size: one Lanczos
    # over a sub-pixel source box (the frames are drawn alike, so this is the front's own crop and scale mirrored, up
    # to rounding); the bare bottom frame the same way (the check's reference)
    bb = fj["views"]["bottom"]["board_px"]
    back_box = back_source_box(bb, tb, tsize)
    resample(bottom_raw, back_box, tsize).save(d / "thumb_bottom.avif", "AVIF", quality=sd.Q_RENDER, speed=6)
    bare_b = Image.open(fd / "bottom_bare.png").convert("RGBA")
    if bare_b.size != bottom_raw.size:
        raise RuntimeError(f"{B}: bottom_bare.png {bare_b.size} != bottom.png {bottom_raw.size}")
    resample(bare_b, back_box, tsize).getchannel("A").save(d / "_bare_thumb_bottom.png")
    ph_b = sd.thumb_photo(bout, geo, tsize, tb, d / "thumb_photo_bottom.avif", turn=turn, face="B")
    if not ph_b:
        raise RuntimeError(f"{B}: no bottom photo (B.Mask preview_2048) in the data for the home tile's back")
    views = fj["views"]
    sd.write_json(d / "_shots.json", {
        "look": views["top"]["look"], "def": views["top"]["def"], "renderer": views["top"]["renderer"],
        "made": fj.get("made"), "browser": fj.get("browser"), "turn": turn, "frames": shot_frames, "images": images,
        "board_px_frame": bp_raw, "bare_box_frame": [round(v, 3) for v in sb], "edge_frame_px": edge_raw,
        "back": {"board_px_frame": bb, "source_box": [round(v, 3) for v in back_box]},
        "photo": ph, "photo_back": ph_b}, pretty=True)              # `angled`: written by the check
    return {"edge_frame_px": edge_raw, "sizes": {k: images[k]["size"] for k in VIEWS} | {"thumb": list(tsize)}}


def back_source_box(bb, tb, tsize) -> list:
    """The box of the bottom frame (frame px, edge convention) that maps onto a tsize image with the frame's board box
    `bb` landing on `tb` (the front thumb's board box)."""
    sx, sy = (tb[2] - tb[0]) / (bb[2] - bb[0]), (tb[3] - tb[1]) / (bb[3] - bb[1])
    return [bb[0] - tb[0] / sx, bb[1] - tb[1] / sy, bb[0] + (tsize[0] - tb[0]) / sx, bb[1] + (tsize[1] - tb[1]) / sy]


def resample(im: Image.Image, box, size) -> Image.Image:
    """im's sub-pixel `box` resampled to `size` (Lanczos; RGBA premultiplied by Pillow); outside im transparent."""
    pad = int(math.ceil(max(0.0, -box[0], -box[1], box[2] - im.width, box[3] - im.height))) + 4
    canvas = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad))
    return canvas.resize(tuple(size), Image.LANCZOS, box=tuple(v + pad for v in box))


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
            for k in ("thumb", "thumb_kind", "photo_thumb", "thumb_size", "thumb_board_px", "thumb_bottom",
                      "photo_thumb_bottom"):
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
                or t.get("photo_thumb") != meta["shots"]["thumb_photo"] \
                or t.get("thumb_bottom") != meta["shots"].get("thumb_bottom") \
                or t.get("photo_thumb_bottom") != meta["shots"].get("thumb_photo_bottom"):
            problems.append(f"{B}: index.json's tile is not the 3D render's four images ({t.get('thumb')})")
        s = json.loads((out / "boards" / B / sd.SHOT_DIR / "_shots.json").read_text(encoding="utf-8"))
        # the angled shot = KiCad's angled camera, recomputed from the files
        geo = json.loads((out / "boards" / B / "geometry.json").read_text(encoding="utf-8"))
        ang = angled_check(out / "boards" / B, geo, int(meta.get("turn") or 0))
        s["angled"] = ang                                # the measured agreement kept with the shots
        sd.write_json(out / "boards" / B / sd.SHOT_DIR / "_shots.json", s, pretty=True)
        if not ang:
            problems.append(f"{B}: no angled check (render/iso.avif and {sd.SHOT_DIR}/_iso_bare.png missing)")
        for k, v in ang.items():
            if v["iou"] < ANGLED_IOU_MIN or v["boundary_mean_px"] > ANGLED_BD_MAX:
                problems.append(f"{B}: the angled shot is not KiCad's angled camera ({k}): {v}")
        rows.append((B, r, s.get("edge_frame_px"), ang))
    if rows:
        sd.log(f"{'board':26} {'IoU camera':>10} {'IoU photo':>10} {'edge cam px':>11} {'edge photo px':>13} {'edge frame px':>13}  sizes")
        for B, r, ef, _ in rows:
            sz = " ".join(f"{k} {'x'.join(map(str, v))}" for k, v in r["sizes"].items() if k in ("top", "bottom", "iso", "thumb"))
            sd.log(f"{B:26} {r['iou_camera']:10.5f} {r['iou_photo']:10.5f} {r['edge_camera_px']:11.3f} "
                   f"{r['edge_photo_px']:13.3f} {ef if ef is not None else '?':>13}  {sz}")
        sd.log(f"{'the tile back (from below)':26} {'IoU camera':>10} {'IoU photo':>10} {'edge cam px':>11} {'edge photo px':>13}"
               "  (the bare bottom board at the FRONT's board box; the bottom photo)")
        for B, r, _, _ in rows:
            sd.log(f"{B:26} {r['iou_camera_back']:10.5f} {r['iou_photo_back']:10.5f} {r['edge_camera_px_back']:11.3f} "
                   f"{r['edge_photo_px_back']:13.3f}")
        sd.log(f"{'angled vs KiCad':26} {'IoU render':>10} {'bd mean':>8} {'bd max':>7}  {'IoU camera':>10} {'bd mean':>8} {'bd max':>7}"
               "  (render: vs KiCad's iso.avif, KiCad px; camera: bare vs the outline with KiCad's camera, our px)")
        for B, _, _, ang in rows:
            kr, kc = ang.get("kicad_render") or {}, ang.get("kicad_camera") or {}
            sd.log(f"{B:26} {kr.get('iou', float('nan')):10.5f} {kr.get('boundary_mean_px', float('nan')):8.3f} "
                   f"{kr.get('boundary_max_px', float('nan')):7.3f}  {kc.get('iou', float('nan')):10.5f} "
                   f"{kc.get('boundary_mean_px', float('nan')):8.3f} {kc.get('boundary_max_px', float('nan')):7.3f}")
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
