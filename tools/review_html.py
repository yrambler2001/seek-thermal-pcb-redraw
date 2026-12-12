"""review_html.py -- a local HTML review page of one board's drawing, every layer, with comments (report-only).

  review_html.py <B> [--work NAME | --variant NAME] [--out DIR] [--res 5] [--page-only]

Reads the build's readback (work/<B>/readback.json, or the private build of draw.py --work NAME) and the board's
photos, and renders every layer into the board frame (mil, the outline box + 15 mil, `--res` px per mil):
  drawing : the layer as KiCad draws it (KiCad's default colours on its dark background; drills dark, outline grey);
            "All layers" stacks the six copper layers (F.Cu on top) with the top silk; "B side" B.Cu on top
  photo   : that layer's photo warped into the board frame (fa.py's registration)
  outline : the drawing's outline over the photo (copper cyan, mask openings orange, silk light blue, edge yellow;
            mask / silk moved by the fab's own registration, frame.yaml fab_shift, as view.py / maskcheck.py do)
`<out>/index.html` (the page is tools/review_page.html): pick a layer (PgUp / PgDn), drawing by default, hold LEFT =
photo, hold RIGHT = outline over the photo, keys 1-4 = drawing / outline / photo / blend; drag, wheel, double-click
= fit; MIDDLE click = a comment at that point (board, layer, x / y in mil and in KiCad mm, view, text; kept in the
browser's localStorage, per page: the user's page <board folder>/pcb review/ (tools/paths.py review_pcb_out) keeps them
when it is rebuilt from any build, e.g. `--work NAME --out "<board folder>/pcb review"`; "Copy all comments (JSON)").
Open it from disk. Images are not for git (output/ and work/ are ignored). `--page-only` rewrites index.html from <out>/data.json (after a change to the page or the questions).
Questions (`--questions`, default work/<B>/review_questions.json): blue pins Q1a.. on their layer and a list; a
click opens a reply (a comment tied to that question)."""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

import cv2
import numpy as np

import fa
import paths

HERE = Path(__file__).resolve()
COPPER = ["F.Cu", "In1.Cu", "In2.Cu", "In3.Cu", "In4.Cu", "B.Cu"]
# KiCad 10 "KiCad Default" colours, BGR
COL = {"F.Cu": (52, 52, 200), "In1.Cu": (127, 200, 127), "In2.Cu": (44, 125, 206), "In3.Cu": (203, 203, 79),
       "In4.Cu": (139, 98, 219), "B.Cu": (196, 127, 77), "F.Mask": (255, 100, 216), "B.Mask": (238, 255, 2),
       "F.SilkS": (161, 237, 242), "B.SilkS": (167, 178, 232), "edge": (205, 210, 208), "bg": (35, 16, 0),
       "hole": (20, 20, 20)}
LINE = {"cu": (255, 255, 0), "mask": (0, 140, 255), "silk": (255, 170, 60), "edge": (0, 230, 255)}  # BGR
PAGE = HERE.parent / "review_page.html"
MM0 = 101.6  # KiCad page position of board (0, 0), mm


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--work", metavar="NAME", help="private build of draw.py --work NAME")
    ap.add_argument("--variant", metavar="NAME", help="a fab variant's build (draw.py --variant NAME): page in "
                    "<board folder>/NAME/pcb review/")
    ap.add_argument("--out", help="output folder (default <board folder>/pcb review/, or <work>/review with --work)")
    ap.add_argument("--res", type=float, default=5.0, help="px per board unit (default 5)")
    ap.add_argument("--page-only", action="store_true", help="only rewrite index.html from OUT/data.json")
    ap.add_argument("--questions", help="JSON list of questions shown as pins: [{id, layer, text, pts: [{x, y, "
                    "label}]}] (default work/<B>/review_questions.json if it exists)")
    a = ap.parse_args()
    B = a.board
    if a.variant and a.work:
        fa.die("--variant and --work cannot be combined")
    wd = fa.work_dir(B) / "variants" / a.variant if a.variant else fa.work_dir(B, a.work)
    out = Path(a.out) if a.out else (wd / "review" if a.work else paths.review_pcb_out(B, a.variant))
    out = out.resolve(); out.mkdir(parents=True, exist_ok=True)
    # the comments' storage key follows the page (its folder), not the build: the user's page (pcb review) keeps its
    # comments when it is rebuilt from a private build (the user, 2026-12-01: "can you keep them this time"); the
    # page also merges comments stored under the build's key (an earlier page of this folder built with --work)
    std = paths.review_pcb_out(B).resolve()
    build = a.work or (f"variant {a.variant}" if a.variant else "shared")
    store = "shared" if out == std else build
    page = PAGE.read_text(encoding="utf-8")
    qf = Path(a.questions) if a.questions else fa.work_dir(B) / "review_questions.json"
    questions = json.loads(qf.read_text(encoding="utf-8")) if qf.exists() else []
    if a.page_only:
        data = json.loads((out / "data.json").read_text(encoding="utf-8"))
        data["questions"] = questions
        if out == std:
            data["store"] = "shared"
        (out / "index.html").write_text(page.replace("/*__DATA__*/{}", json.dumps(data)), encoding="utf-8")
        print(f"written {out / 'index.html'} (page only)")
        return

    rb = json.loads((wd / "readback.json").read_text(encoding="utf-8"))["items"]
    b = fa.Board(B)
    res = a.res
    E = np.vstack([np.asarray(e["poly"], float) for e in rb if e["kind"] == "edge"])
    x0, y0 = math.floor(E[:, 0].min()) - 15, math.floor(E[:, 1].min()) - 15
    x1, y1 = math.ceil(E[:, 0].max()) + 15, math.ceil(E[:, 1].max()) + 15
    W, H = int(round((x1 - x0) * res)), int(round((y1 - y0) * res))
    T = lambda pts: np.round((np.asarray(pts, float) - [x0, y0]) * res * 4).astype(np.int32)  # 2 fractional bits

    def fill(m, poly, shift=(0.0, 0.0), seal=False):
        if poly is None or len(poly) < 3:
            return
        p = T(np.asarray(poly, float) + shift)
        cv2.fillPoly(m, [p], 255, lineType=cv2.LINE_8, shift=2)
        if seal:  # zone fills are fractured (zero-width slits): draw the outline too, so no slit shows as a cut
            cv2.polylines(m, [p], True, 255, 1, cv2.LINE_8, shift=2)

    def disc(m, c, d, shift=(0.0, 0.0), val=255):
        p = T([np.asarray(c, float) + shift])[0]
        cv2.circle(m, (int(p[0]), int(p[1])), max(1, int(round(d / 2 * res * 4))), val, -1, shift=2)

    def stroke(m, pts, w, closed, shift=(0.0, 0.0)):
        p = np.asarray(pts, float) + shift
        if closed:
            p = np.vstack([p, p[:1]])
        t = max(1, int(round(w * res)))
        q = T(p)
        for i in range(len(q) - 1):
            cv2.line(m, tuple(map(int, q[i])), tuple(map(int, q[i + 1])), 255, t, cv2.LINE_8, shift=2)
        for c in p:
            disc(m, c, w)

    def graphic(m, it, shift=(0.0, 0.0)):
        if it.get("filled") or not it.get("w"):
            fill(m, it.get("poly"), shift)
        else:
            stroke(m, it["poly"], float(it["w"]), bool(it.get("closed")), shift)

    print(f"{B}: frame x {x0}..{x1}, y {y0}..{y1} mil, {W} x {H} px", flush=True)
    # ---- masks ----
    cu = {L: np.zeros((H, W), np.uint8) for L in COPPER}
    holes = np.zeros((H, W), np.uint8)
    edge = np.zeros((H, W), np.uint8)
    fsm = {s: b.fab_shift(f"{s}.Mask") for s in "FB"}
    maskd = {s: np.zeros((H, W), np.uint8) for s in "FB"}   # openings, design position
    masks = {s: np.zeros((H, W), np.uint8) for s in "FB"}   # openings, moved by the fab's registration
    silkd = {s: np.zeros((H, W), np.uint8) for s in "FB"}
    silks = {s: np.zeros((H, W), np.uint8) for s in "FB"}
    for it in rb:
        k = it["kind"]
        if k == "zone" and it.get("layer") in cu and it.get("filled"):
            for pl in it["filled"]:
                fill(cu[it["layer"]], pl, seal=True)
        elif k == "track" and it.get("layer") in cu and it.get("poly"):
            fill(cu[it["layer"]], it["poly"])
        elif k == "pad":
            pbl = it.get("polys_by_layer") if isinstance(it.get("polys_by_layer"), dict) else {}
            for L in it.get("flashed") or []:
                if L in cu:
                    for pl in (pbl.get(L) or it.get("polys") or []):
                        fill(cu[L], pl)
            for s in "FB":
                for pl in (it.get("mask_by_layer") or {}).get(f"{s}.Mask", []):
                    fill(maskd[s], pl); fill(masks[s], pl, fsm[s].get("mask", (0, 0)))
            d = it.get("drill")
            if d:
                dd = d if isinstance(d, (int, float)) else min(d)
                disc(holes, it["at"], float(dd))
        elif k == "via":
            for L in it.get("flashed") or []:
                if L in cu:
                    disc(cu[L], it["at"], (it.get("dia_by_layer") or {}).get(L, it["dia"]))
            disc(holes, it["at"], float(it["drill"]))
            for s in "FB":
                if f"{s}.Mask" in (it.get("mask") or []):
                    dm = float(it.get("mask_dia") or it["dia"])
                    disc(maskd[s], it["at"], dm); disc(masks[s], it["at"], dm, fsm[s].get("mask", (0, 0)))
        elif k == "graphic":
            L = it.get("layer")
            if L in cu:
                graphic(cu[L], it)
            elif L in ("F.Mask", "B.Mask"):
                s = L[0]; graphic(maskd[s], it); graphic(masks[s], it, fsm[s].get("mask", (0, 0)))
            elif L in ("F.SilkS", "B.SilkS"):
                s = L[0]; graphic(silkd[s], it); graphic(silks[s], it, fsm[s].get("silk", (0, 0)))
        elif k == "label" and it.get("layer") in ("F.SilkS", "B.SilkS"):
            if str(it.get("visible")) == "False":
                continue
            s = it["layer"][0]
            for pl in (it.get("polys") or []):
                fill(silkd[s], pl); fill(silks[s], pl, fsm[s].get("silk", (0, 0)))
        elif k == "edge":
            cv2.polylines(edge, [T(it["poly"])], False, 255, max(1, int(round(res * 0.6))), cv2.LINE_8, shift=2)
    print("  masks done", flush=True)

    # ---- photos ----
    def warp(L):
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
        return cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0))

    def paint(img, m, col, alpha=1.0):
        sel = m > 0
        if alpha >= 1:
            img[sel] = col
        else:
            img[sel] = (img[sel] * (1 - alpha) + np.array(col, float) * alpha).astype(np.uint8)

    def finish(img):
        img[holes > 0] = COL["hole"]
        img[edge > 0] = COL["edge"]
        return img

    def outline(m):  # contours of masks, drawn on a transparent BGRA layer
        lay = np.zeros((H, W, 4), np.uint8)
        for mm, c in m:
            cs, _ = cv2.findContours(mm, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
            cv2.drawContours(lay, cs, -1, (*c, 255), 2, cv2.LINE_8)
        es, _ = cv2.findContours(edge, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        cv2.drawContours(lay, es, -1, (*LINE["edge"], 255), 2, cv2.LINE_8)
        return lay

    bg = lambda: np.full((H, W, 3), COL["bg"], np.uint8)
    entries = []

    def emit(key, name, draw, photo_layer, lines):
        stem = key.replace(".", "_").replace(" ", "_")
        cv2.imwrite(str(out / f"{stem}_draw.png"), draw, [cv2.IMWRITE_PNG_COMPRESSION, 6])
        cv2.imwrite(str(out / f"{stem}_line.png"), lines, [cv2.IMWRITE_PNG_COMPRESSION, 6])
        pf = out / f"photo_{photo_layer.replace('.', '_')}.jpg"
        if not pf.exists():
            cv2.imwrite(str(pf), warp(photo_layer), [cv2.IMWRITE_JPEG_QUALITY, 88])
        entries.append({"key": key, "name": name, "photo_layer": photo_layer, "draw": f"{stem}_draw.png",
                        "line": f"{stem}_line.png", "photo": pf.name})
        print(f"  {name}: written (photo {photo_layer})", flush=True)

    # photos are re-warped on every full run (a changed frame.yaml would otherwise be missed)
    for f in out.glob("photo_*.jpg"):
        f.unlink()

    # boards without the notes photos or inner-layer photos (the sensor boards): the nearest photo layer instead; an
    # inner copper layer with neither a photo nor drawn copper (a 2-layer board) is left out
    have = set(b.layer_names())
    pick = lambda *ls: next((x for x in ls if x in have), None)
    img = bg()
    for L in reversed(COPPER):
        paint(img, cu[L], COL[L], 0.75 if L != "B.Cu" else 1.0)
    paint(img, silkd["F"], COL["F.SilkS"])
    emit("All layers", "All layers (top view, F.Cu on top + F.SilkS)", finish(img),
         pick("F.Notes", "F.Mask", "F.Cu"), outline([(cu["F.Cu"], LINE["cu"]), (silks["F"], LINE["silk"])]))
    for L in COPPER:
        pl = pick(L, (b.inputs.get("kicad_layer_photo") or {}).get(L), "XRay")  # the sensor boards: the raw X-ray
        if pl is None or (L not in have and not cu[L].any()):
            continue
        img = bg(); paint(img, cu[L], COL[L])
        emit(L, L, finish(img), pl, outline([(cu[L], LINE["cu"])]))
    for s in "FB":
        img = bg()
        paint(img, cu[f"{s}.Cu"], tuple(int(c * 0.35) for c in COL[f"{s}.Cu"]))
        paint(img, maskd[s], COL[f"{s}.Mask"])
        paint(img, silkd[s], COL[f"{s}.SilkS"])
        emit(f"{s}.Mask", f"{s}.Mask + {s}.SilkS (openings, silk; {s}.Cu dimmed)", finish(img), f"{s}.Mask",
             outline([(masks[s], LINE["mask"]), (silks[s], LINE["silk"])]))
    img = bg()
    for L in COPPER:
        paint(img, cu[L], COL[L], 0.75 if L != "F.Cu" else 1.0)
    paint(img, silkd["B"], COL["B.SilkS"])
    emit("B side", "B side (B.Cu on top + B.SilkS; seen from the top, not flipped)", finish(img),
         pick("B.Notes", "B.Mask@Parts", "B.Mask", "B.Cu"), outline([(cu["B.Cu"], LINE["cu"]), (silks["B"], LINE["silk"])]))

    data = {"board": B, "build": build, "store": store, "w": W, "h": H, "res": res, "x0": x0, "y0": y0, "mm0": MM0,
            "mil_mm": 0.0254, "layers": entries, "questions": questions}
    (out / "data.json").write_text(json.dumps(data, indent=0), encoding="utf-8")
    (out / "index.html").write_text(page.replace("/*__DATA__*/{}", json.dumps(data)), encoding="utf-8")
    print(f"written {out / 'index.html'}")


if __name__ == "__main__":
    main()
