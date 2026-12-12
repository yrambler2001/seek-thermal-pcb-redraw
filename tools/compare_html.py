"""compare_html.py -- a local HTML page comparing two versions of the drawings over their own photos (report-only).

  compare_html.py --prev PREV_TREE [--out DIR] [--res 4] [--boards Mosaic_PCB604_REV_B Nano_PCB5070_REV_8]   (default DIR: output/compare,
                                                                                tools/paths.py compare_out)

For every board and photo layer, both trees (the previous one, e.g. a `git archive` of an older commit built in its own
folder, and this project) are rendered into the same board frame (mil, the outline box + 15 mil, `--res` px per mil):
  prev / curr : that tree's photo of the layer (through ITS frame.yaml + field) with its drawing outlined over it
                (copper: the drawn copper's outline, cyan; mask photos: openings orange, silk light blue; outline yellow)
  diff drawings: the drawings filled, prev red, curr cyan, both grey, over the dimmed current photo
  diff photos  : prev photo in red, curr photo in cyan (grey where they agree): how the photo content moved in the frame
`<DIR>/index.html` shows them like the photo-repair transfer page: the diff by default, hold LEFT = prev, hold
RIGHT = curr (keys P / C), drag, wheel, double-click = fit; MIDDLE click = a comment at that point (pins, a list,
"Copy all comments (JSON)": board, layer, x / y in mil, view, text; kept in the browser's localStorage; "comment mode"
for a touchpad: a left click adds one). The page is tools/compare_page.html. Open it from disk. Images are not for git.
`--page-only` rewrites only index.html from <DIR>/data.json (after a change to the page).
Each tree is rendered by a subprocess that imports that tree's own tools (its fa.py reads its own frame / inputs)."""
from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np

LAYERS = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu", "F.Mask", "B.Mask"]
HERE = Path(__file__).resolve()


# ------------------------------------------------------------------------------------------------------------
# rendering (runs inside the tree being rendered)
def render_tree(root: Path, board: str, box, res: float, outdir: Path, tag: str):
    sys.path.insert(0, str(root / "tools"))
    import cv2
    import fa
    b = fa.Board(board)
    rb = json.loads((fa.work_dir(board) / "readback.json").read_text(encoding="utf-8"))["items"]
    x0, y0, x1, y1 = box
    W, H = int(round((x1 - x0) * res)), int(round((y1 - y0) * res))
    T = lambda pts: np.round((np.asarray(pts, float) - [x0, y0]) * res * 4).astype(np.int32)  # 2 fractional bits

    def fill(mask, poly, shift=(0.0, 0.0)):
        if poly is not None and len(poly) > 2:
            cv2.fillPoly(mask, [T(np.asarray(poly, float) + shift)], 255, lineType=cv2.LINE_8, shift=2)

    def disc(mask, c, d, shift=(0.0, 0.0)):
        p = T([np.asarray(c, float) + shift])[0]
        cv2.circle(mask, (int(p[0]), int(p[1])), int(round(d / 2 * res * 4)), 255, -1, shift=2)

    for L in LAYERS:
        b.use_layer(L)
        img = b.photo(L)
        mx = np.empty((H, W), np.float32); my = np.empty((H, W), np.float32)
        xs = x0 + (np.arange(W) + 0.5) / res
        for r0 in range(0, H, 128):
            rows = np.arange(r0, min(H, r0 + 128))
            ys = y0 + (rows + 0.5) / res
            g = np.stack(np.meshgrid(xs, ys), -1).reshape(-1, 2)
            p = b.to_px(g).reshape(len(rows), W, 2)
            mx[rows] = p[..., 0]; my[rows] = p[..., 1]
        photo = cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))
        m1 = np.zeros((H, W), np.uint8)  # copper or mask openings
        m2 = np.zeros((H, W), np.uint8)  # silk (mask photos)
        if L.endswith(".Cu"):
            for it in rb:
                k = it["kind"]
                if k == "zone" and it.get("layer") == L and it.get("filled"):
                    for pl in it["filled"]:
                        fill(m1, pl)
                elif k == "pad" and L in (it.get("flashed") or []):
                    pbl = it.get("polys_by_layer")
                    pls = pbl.get(L) if isinstance(pbl, dict) and pbl.get(L) else it.get("polys") or []
                    for pl in pls:
                        fill(m1, pl)
                elif k == "track" and it.get("layer") == L and it.get("poly"):
                    fill(m1, it["poly"])
                elif k == "via" and L in (it.get("flashed") or []):
                    disc(m1, it["at"], (it.get("dia_by_layer") or {}).get(L, it["dia"]))
        else:
            side = L.split(".")[0]
            fs = b.fab_shift(L)
            sm, ss = np.asarray(fs.get("mask", (0, 0))), np.asarray(fs.get("silk", (0, 0)))
            for it in rb:
                k = it["kind"]
                if k == "pad":
                    for pl in (it.get("mask_by_layer") or {}).get(L, []):
                        fill(m1, pl, sm)
                elif k == "via" and L in (it.get("mask") or []):
                    disc(m1, it["at"], float(it.get("mask_dia") or it["dia"]), sm)
                elif k == "graphic" and it.get("layer") == L:
                    fill(m1, it.get("poly"), sm)
                elif k in ("graphic", "label") and it.get("layer") == f"{side}.SilkS":
                    if k == "label" and str(it.get("visible")) == "False":
                        continue
                    for pl in (it.get("polys") or ([it["poly"]] if it.get("poly") else [])):
                        fill(m2, pl, ss)
        view = photo.copy()
        for m, col in ((m1, (255, 255, 0) if L.endswith(".Cu") else (0, 140, 255)), (m2, (255, 170, 60))):
            cs, _ = cv2.findContours(m, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
            cv2.drawContours(view, cs, -1, col, 1, cv2.LINE_8)
        edges = [it for it in rb if it["kind"] == "edge"]
        for e in edges:
            cv2.polylines(view, [T(e["poly"])], False, (0, 230, 255), 1, cv2.LINE_8, shift=2)
        stem = outdir / f"{tag}_{board}_{L}"
        cv2.imwrite(str(stem) + "_view.jpg", view, [cv2.IMWRITE_JPEG_QUALITY, 88])
        cv2.imwrite(str(stem) + "_photo.png", photo)
        cv2.imwrite(str(stem) + "_m1.png", m1)
        cv2.imwrite(str(stem) + "_m2.png", m2)
        print(f"  {tag} {board} {L}: {W} x {H}", flush=True)


# ------------------------------------------------------------------------------------------------------------
def compose(outdir: Path, tmp: Path, board: str, L: str):
    import cv2
    r = lambda tag, kind, flag=cv2.IMREAD_UNCHANGED: cv2.imread(str(tmp / f"{tag}_{board}_{L}_{kind}"), flag)
    pp, cp = r("prev", "photo.png", cv2.IMREAD_COLOR), r("curr", "photo.png", cv2.IMREAD_COLOR)
    P = (r("prev", "m1.png") > 0) | (r("prev", "m2.png") > 0)
    C = (r("curr", "m1.png") > 0) | (r("curr", "m2.png") > 0)
    g = cv2.cvtColor(cp, cv2.COLOR_BGR2GRAY).astype(np.float32)
    base = np.dstack([g, g, g]) * 0.45
    out = base.copy()
    red, cyan, grey = np.array([40, 40, 255.0]), np.array([255, 230, 0.0]), np.array([205, 205, 205.0])
    out[P & C] = base[P & C] * 0.45 + grey * 0.55
    out[P & ~C] = base[P & ~C] * 0.25 + red * 0.75
    out[C & ~P] = base[C & ~P] * 0.25 + cyan * 0.75
    stem = outdir / f"{board}_{L}"
    cv2.imwrite(str(stem) + "_diffd.jpg", np.clip(out, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88])
    gp = cv2.cvtColor(pp, cv2.COLOR_BGR2GRAY); gc = cv2.cvtColor(cp, cv2.COLOR_BGR2GRAY)
    cv2.imwrite(str(stem) + "_diffp.jpg", np.dstack([gc, gc, gp]), [cv2.IMWRITE_JPEG_QUALITY, 88])
    for tag in ("prev", "curr"):
        shutil.move(str(tmp / f"{tag}_{board}_{L}_view.jpg"), str(stem) + f"_{tag}.jpg")
    nP, nC, nb = int(P.sum()), int(C.sum()), int((P ^ C).sum())
    return {"w": int(pp.shape[1]), "h": int(pp.shape[0]), "differ_pct": round(100.0 * nb / max(1, nP, nC), 2)}


PAGE = (HERE.parent / "compare_page.html").read_text(encoding="utf-8")  # the page template (__DATA__)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prev", help="root of the previous tree (built: its work/<B>/readback.json exists)")
    ap.add_argument("--out", help="the page's folder (default output/compare: tools/paths.py compare_out)")
    ap.add_argument("--res", type=float, default=4.0)
    ap.add_argument("--boards", nargs="+", default=["Mosaic_PCB604_REV_B", "Nano_PCB5070_REV_8"])
    ap.add_argument("--page-only", action="store_true", help="only rewrite index.html from OUT/data.json (no rendering)")
    ap.add_argument("--render", nargs=8, metavar=("ROOT", "BOARD", "X0", "Y0", "X1", "Y1", "OUTDIR", "TAG"),
                    help=argparse.SUPPRESS)
    a = ap.parse_args()
    if a.render:
        root, board, x0, y0, x1, y1, outdir, tag = a.render
        render_tree(Path(root), board, (float(x0), float(y0), float(x1), float(y1)), a.res, Path(outdir), tag)
        return
    proj = HERE.parents[1]
    if not a.out:
        import paths
        a.out = str(paths.compare_out())
    out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
    if a.page_only:
        data = json.loads((out / "data.json").read_text(encoding="utf-8"))
        (out / "index.html").write_text(PAGE.replace("/*__DATA__*/[]", json.dumps(data)), encoding="utf-8")
        print(f"written {out / 'index.html'} (page only)")
        return
    prev = Path(a.prev).resolve()
    tmp = out / "_tmp"; tmp.mkdir(exist_ok=True)
    data = []
    for B in a.boards:
        rb = json.loads((proj / "work" / B / "readback.json").read_text(encoding="utf-8"))["items"]
        E = np.vstack([np.asarray(e["poly"], float) for e in rb if e["kind"] == "edge"])
        box = (math.floor(E[:, 0].min()) - 15, math.floor(E[:, 1].min()) - 15, math.ceil(E[:, 0].max()) + 15,
               math.ceil(E[:, 1].max()) + 15)
        for tag, root in (("prev", prev), ("curr", proj)):
            cmd = [sys.executable, str(HERE), "--res", str(a.res), "--render", str(root), B, *map(str, box), str(tmp), tag]
            subprocess.run(cmd, check=True, cwd=str(root))
        for L in LAYERS:
            info = compose(out, tmp, B, L)
            n = f"{B} {L}"
            data.append({"name": n, "w": info["w"], "h": info["h"], "res": a.res, "x0": box[0], "y0": box[1],
                         "differ_pct": info["differ_pct"],
                         **{k: f"{B}_{L}_{k}.jpg" for k in ("diffd", "diffp", "prev", "curr")}})
            print(f"{n}: composed (drawings differ on {info['differ_pct']} % of the drawn area)", flush=True)
    shutil.rmtree(tmp, ignore_errors=True)
    (out / "data.json").write_text(json.dumps(data, indent=0), encoding="utf-8")
    (out / "index.html").write_text(PAGE.replace("/*__DATA__*/[]", json.dumps(data)), encoding="utf-8")
    print(f"written {out / 'index.html'}")


if __name__ == "__main__":
    main()
