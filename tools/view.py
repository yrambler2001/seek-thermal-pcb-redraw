"""view.py -- a photo crop with a coordinate grid and the current drawing over it (for deciding and checking).

  view.py A LAYER X Y W [H]   crop centred on X,Y (board units, see decisions/frame.yaml), W x H units
      --px            X Y W H in photo pixels (no frame needed; the grid is then in px)
      --zoom Z        output pixels per board unit (default: about 1400 px wide)
      --grid G        grid step in board units (default: chosen from the crop size); every 5th line labelled
      --overlay L     drawing layers to show: 'auto' (the photo's own layer + drills + outline, default),
                      'none', 'all', or a comma list such as F.Cu,Edge.Cuts
      --fill          fill the drawn copper (translucent) instead of outlines only: every copper item of a shown
                      copper layer (zone fills, pads, tracks, via pads where flashed) in ONE colour, so the fill shows
                      the true copper (a pad or via under a relief keep-out is not shown cut); outlines per kind; copper
                      graphics (drawn lines on a copper layer) stay 1-px outlines (review spr finding 4)
      --labels        write pad names / net names / ids next to the drawn items
      --mark X,Y[,TEXT]  extra cross at a point (repeatable)
      --out PATH      output file (default <work>/views/<layer>_<x>_<y>_<w>.png)
      --work NAME     use the private build of draw.py --work NAME (work/<board>/drafts/NAME)
The drawing comes from work/<board>/readback.json, which draw.py writes by reading the generated KiCad board
back with KiCad's own Python: the overlay shows what is in the .kicad_pcb, not what the decision files say.
"""
from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

import cv2
import numpy as np

import fa

COL = {  # BGR
    "pad": (255, 0, 255), "track": (0, 200, 255), "trackc": (0, 120, 255), "via": (255, 255, 0),
    "drill": (0, 0, 255), "zone": (0, 255, 0), "edge": (0, 255, 255), "hole": (0, 0, 255),
    "graphic": (255, 128, 0), "court": (128, 128, 255), "mark": (0, 0, 255), "grid": (60, 60, 255),
    "grid5": (0, 0, 255), "text": (255, 255, 255), "keepout": (200, 60, 255),
    "mask": (0, 140, 255), "silk": (255, 160, 0),
}


def args():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("layer")
    ap.add_argument("x", type=float)
    ap.add_argument("y", type=float)
    ap.add_argument("w", type=float)
    ap.add_argument("h", type=float, nargs="?")
    ap.add_argument("--px", action="store_true")
    ap.add_argument("--zoom", type=float)
    ap.add_argument("--grid", type=float)
    ap.add_argument("--overlay", default="auto")
    ap.add_argument("--fill", action="store_true")
    ap.add_argument("--labels", action="store_true")
    ap.add_argument("--mark", action="append", default=[])
    ap.add_argument("--out")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--variant", metavar="NAME", help="a fab variant's build (draw.py --variant NAME)")
    ap.add_argument("--no-fab-shift", action="store_true",
                    help="on a mask photo, draw mask openings / silk at their design positions (default: moved by "
                         "the fab's measured registration, frame.yaml fab_shift, so they sit on the printed ones)")
    return ap.parse_args()


def nice_grid(span):
    for g in (0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000):
        if span / g <= 40:
            return g
    return 1000


def main():
    a = args()
    b = fa.Board(a.board)
    h = a.h if a.h is not None else a.w
    x0, y0 = a.x - a.w / 2, a.y - h / 2
    zoom = a.zoom or 1400.0 / a.w
    W, H = int(round(a.w * zoom)), int(round(h * zoom))
    img = b.photo(a.layer)
    # output pixel (i, j) -> user coord (x0 + i/zoom, y0 + j/zoom) -> photo px
    if a.px:
        Mx = np.array([[1 / zoom, 0, x0], [0, 1 / zoom, y0]])
        ppu = 1.0
    else:
        b.need_frame()
        b.use_layer(a.layer, at=(a.x, a.y))  # this layer's photo registration, linearised at the crop centre
        S = np.array([[1 / zoom, 0], [0, 1 / zoom]])
        A2 = b.A @ S
        t2 = b.A @ np.array([x0, y0]) + b.t
        Mx = np.c_[A2, t2]
        ppu = b.px_per_unit
    crop = cv2.warpAffine(img, Mx, (W, H), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP,
                          borderMode=cv2.BORDER_CONSTANT, borderValue=(40, 40, 40))
    lay = crop.copy()

    def U(x, y):  # user coord -> output pixel (float)
        return ((x - x0) * zoom, (y - y0) * zoom)

    def P(pts):
        return np.array([[(x - x0) * zoom * 16, (y - y0) * zoom * 16] for x, y in pts], np.int32)

    # ---- overlay -------------------------------------------------------------
    rb_path = (fa.work_dir(a.board) / "variants" / a.variant if a.variant else fa.work_dir(a.board, a.work)) / "readback.json"
    if a.overlay != "none" and not a.px and rb_path.exists():
        rb = json.loads(rb_path.read_text(encoding="utf-8"))
        if a.overlay == "auto":
            show = {a.layer, "Edge.Cuts"}
            for kl, pl in b.inputs.get("kicad_layer_photo", {}).items():
                if pl == a.layer:
                    show.add(kl)
        elif a.overlay == "all":
            show = None
        else:
            show = set(a.overlay.split(","))
        fab = {} if a.no_fab_shift else b.fab_shift(a.layer)
        draw_overlay(lay, rb, show, P, U, zoom, a, fab)
    out = cv2.addWeighted(lay, 1.0, crop, 0.0, 0)

    # ---- grid -----------------------------------------------------------------
    g = a.grid or nice_grid(max(a.w, h))
    ov = out.copy()
    k0, k1 = math.floor(x0 / g), math.ceil((x0 + a.w) / g)
    for k in range(k0, k1 + 1):
        X = (k * g - x0) * zoom
        major = k % 5 == 0
        cv2.line(ov, (int(round(X)), 0), (int(round(X)), H), COL["grid5" if major else "grid"], 1, cv2.LINE_AA)
    k0, k1 = math.floor(y0 / g), math.ceil((y0 + h) / g)
    for k in range(k0, k1 + 1):
        Y = (k * g - y0) * zoom
        major = k % 5 == 0
        cv2.line(ov, (0, int(round(Y))), (W, int(round(Y))), COL["grid5" if major else "grid"], 1, cv2.LINE_AA)
    out = cv2.addWeighted(ov, 0.55, out, 0.45, 0)
    for mk in a.mark:
        parts = mk.split(",")
        mx, my = float(parts[0]), float(parts[1])
        X, Y = U(mx, my)
        c = (int(round(X)), int(round(Y)))
        cv2.drawMarker(out, c, COL["mark"], cv2.MARKER_CROSS, 25, 1, cv2.LINE_AA)
        if len(parts) > 2:
            cv2.putText(out, parts[2], (c[0] + 6, c[1] - 6), cv2.FONT_HERSHEY_SIMPLEX, 0.5, COL["mark"], 1, cv2.LINE_AA)
    # margins with labels
    M = 60
    canvas = np.full((H + 2 * M, W + 2 * M, 3), 255, np.uint8)
    canvas[M:M + H, M:M + W] = out
    font = cv2.FONT_HERSHEY_SIMPLEX
    dec = max(0, -int(math.floor(math.log10(g))) if g < 1 else 0)
    for k in range(math.floor(x0 / g), math.ceil((x0 + a.w) / g) + 1):
        if k % 5:
            continue
        X = int(round((k * g - x0) * zoom)) + M
        if M <= X <= M + W:
            txt = f"{k * g:.{dec}f}"
            cv2.putText(canvas, txt, (X - 4 * len(txt), M - 8), font, 0.45, (0, 0, 0), 1, cv2.LINE_AA)
            cv2.putText(canvas, txt, (X - 4 * len(txt), M + H + 22), font, 0.45, (0, 0, 0), 1, cv2.LINE_AA)
    for k in range(math.floor(y0 / g), math.ceil((y0 + h) / g) + 1):
        if k % 5:
            continue
        Y = int(round((k * g - y0) * zoom)) + M
        if M <= Y <= M + H:
            txt = f"{k * g:.{dec}f}"
            cv2.putText(canvas, txt, (2, Y + 4), font, 0.4, (0, 0, 0), 1, cv2.LINE_AA)
            cv2.putText(canvas, txt, (M + W + 3, Y + 4), font, 0.4, (0, 0, 0), 1, cv2.LINE_AA)
    unit = "px" if a.px else b.units
    title = (f"{a.board} {a.layer}  centre ({a.x:g}, {a.y:g}) {unit}  {a.w:g} x {h:g} {unit}  grid {g:g} {unit} "
             f"(labels every {5 * g:g})  zoom {zoom:.2f} out-px/{unit}")
    if b.fab_shift(a.layer) and not a.no_fab_shift and a.overlay != "none":
        title += "  [mask / silk overlay moved by the fab shift]"
    cv2.putText(canvas, title, (M, 18), font, 0.5, (0, 0, 0), 1, cv2.LINE_AA)
    if a.out:
        op = Path(a.out)
    else:
        op = fa.work_dir(a.board, a.work) / "views" / f"{a.layer}_{a.x:g}_{a.y:g}_{a.w:g}{'_px' if a.px else ''}.png"
    op.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(op), canvas)
    print(op)


def draw_overlay(img, rb, show, P, U, zoom, a, fab=None):
    fill = img.copy()
    fab = fab or {}
    msx, msy = fab.get("mask", (0.0, 0.0))
    ssx, ssy = fab.get("silk", (0.0, 0.0))

    def PM(pts):  # mask openings, moved by the fab's mask registration (mask photos)
        return P([(x + msx, y + msy) for x, y in pts])

    def PS(pts):  # silk, moved by the fab's silk registration (mask photos)
        return P([(x + ssx, y + ssy) for x, y in pts])


    def on(layers):
        if show is None:
            return True
        if isinstance(layers, str):
            layers = [layers]
        return any(l in show or (l == "*.Cu" and any(s.endswith(".Cu") for s in show)) for l in layers)

    for it in rb["items"]:
        k = it["kind"]
        if k == "zone" and on(it["layer"]) and it.get("rule_area"):  # keep-out (e.g. a via relief gap)
            cv2.polylines(img, [P(it["outline"])], True, COL["keepout"], 1, cv2.LINE_AA, shift=4)
        elif k == "zone" and on(it["layer"]):
            for poly in it.get("filled", []):
                cv2.polylines(img, [P(poly)], True, COL["zone"], 1, cv2.LINE_AA, shift=4)
                if a.fill:
                    cv2.fillPoly(fill, [P(poly)], COL["zone"], cv2.LINE_AA, shift=4)
            cv2.polylines(img, [P(it["outline"])], True, (0, 160, 0), 1, cv2.LINE_AA, shift=4)
        elif k == "track" and on(it["layer"]):
            cv2.polylines(img, [P(it["poly"])], True, COL["track"], 1, cv2.LINE_AA, shift=4)
            cv2.polylines(img, [P([it["a"], it["b"]])], False, COL["trackc"], 1, cv2.LINE_AA, shift=4)
            if a.fill:  # the true copper: one colour for every copper item (2026-12-10, sp2)
                cv2.fillPoly(fill, [P(it["poly"])], COL["zone"], cv2.LINE_AA, shift=4)
            if a.labels:
                X, Y = U(*((np.array(it["a"]) + np.array(it["b"])) / 2))
                cv2.putText(img, f"{it.get('id', '')} {it.get('net', '')}", (int(X) + 3, int(Y) - 3),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.35, COL["track"], 1, cv2.LINE_AA)
        elif k == "pad" and on(it["layers"]):
            for ml, mpolys in (it.get("mask_by_layer") or {}).items():  # mask openings (on a mask photo)
                if show is not None and ml in show:
                    for poly in mpolys:
                        cv2.polylines(img, [PM(poly)], True, COL["mask"], 1, cv2.LINE_AA, shift=4)
                        if a.fill:
                            cv2.fillPoly(fill, [PM(poly)], COL["mask"], cv2.LINE_AA, shift=4)
            pbl = it.get("polys_by_layer") or {}
            shown = [l for l in pbl if show is None or l in show]
            polys = pbl[shown[0]] if shown else it["polys"]
            for poly in polys:
                cv2.polylines(img, [P(poly)], True, COL["pad"], 1, cv2.LINE_AA, shift=4)
                if a.fill:  # a copper layer's pad: the copper colour (true copper); else (mask views) the pad colour
                    cv2.fillPoly(fill, [P(poly)], COL["zone"] if shown else COL["pad"], cv2.LINE_AA, shift=4)
            if it.get("drill"):
                X, Y = U(*it["at"])
                cv2.ellipse(img, (int(X * 16), int(Y * 16)), (int(it["drill"][0] / 2 * zoom * 16), int(it["drill"][1] / 2 * zoom * 16)),
                            -it.get("angle", 0), 0, 360, COL["drill"], 1, cv2.LINE_AA, shift=4)
            if a.labels:
                X, Y = U(*it["at"])
                cv2.putText(img, f"{it['ref']}.{it['pad']} {it.get('net', '')}", (int(X) - 10, int(Y) + 4),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.35, COL["pad"], 1, cv2.LINE_AA)
        elif k == "via" and (show is None or any(l in show for l in it["layers"] + it.get("mask", []))):
            X, Y = U(*it["at"])
            c = (int(X * 16), int(Y * 16))
            if show is not None and any(l in show for l in it.get("mask", [])):  # mask opening (not tented)
                Xm, Ym = U(it["at"][0] + msx, it["at"][1] + msy)
                cv2.circle(img, (int(Xm * 16), int(Ym * 16)), int(it["mask_dia"] / 2 * zoom * 16), COL["mask"], 1,
                           cv2.LINE_AA, shift=4)
            fl = it.get("flashed", it["layers"])  # copper layers where the via has a pad (others: barrel only)
            if show is None or any(l in show for l in fl):
                dl = it.get("dia_by_layer") or {}  # pad size per copper layer (via padstack): one circle per size shown
                ds = sorted({dl.get(l, it["dia"]) for l in fl if show is None or l in show} or {it["dia"]})
                for d in ds:
                    cv2.circle(img, c, int(d / 2 * zoom * 16), COL["via"], 1, cv2.LINE_AA, shift=4)
                if a.fill:  # the via's pad is copper on its flashed layers (true copper; 2026-12-10, sp2)
                    cv2.circle(fill, c, int(max(ds) / 2 * zoom * 16), COL["zone"], -1, cv2.LINE_AA, shift=4)
            cv2.circle(img, c, int(it["drill"] / 2 * zoom * 16), COL["drill"], 1, cv2.LINE_AA, shift=4)
            if a.labels:
                cv2.putText(img, f"{it.get('id', '')} {it.get('net', '')}", (int(X) + 5, int(Y) - 5),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.35, COL["via"], 1, cv2.LINE_AA)
        elif k in ("edge", "graphic", "court") and on(it["layer"]):
            col = COL["edge"] if k == "edge" else (COL["silk"] if "SilkS" in it["layer"] else
                                                   COL["mask"] if "Mask" in it["layer"] else COL[k])
            PP = PS if "SilkS" in it["layer"] else PM if "Mask" in it["layer"] else P
            if it.get("w") and ("SilkS" in it["layer"] or "Mask" in it["layer"]) and len(it["poly"]) >= 2:
                cv2.polylines(img, [PP(it["poly"])], bool(it.get("closed")), col,  # the line with its width
                              max(1, int(round(it["w"] * zoom))), cv2.LINE_AA, shift=4)
            else:
                cv2.polylines(img, [PP(it["poly"])], bool(it.get("closed")), col, 1, cv2.LINE_AA, shift=4)
            if a.fill and it.get("filled") and ("SilkS" in it["layer"] or "Mask" in it["layer"]
                                                or it["layer"].endswith(".Cu")):  # copper text filled too
                cv2.fillPoly(fill, [PP(it["poly"])], col, cv2.LINE_AA, shift=4)
        elif k == "label" and it.get("visible") and on(it["layer"]):  # a designator (reference text)
            col = COL["silk"] if "SilkS" in it["layer"] else COL["graphic"]
            for poly in it.get("polys", []):
                cv2.polylines(img, [PS(poly)], True, col, 1, cv2.LINE_AA, shift=4)
                if a.fill:
                    cv2.fillPoly(fill, [PS(poly)], col, cv2.LINE_AA, shift=4)
            if a.labels:
                X, Y = U(it["at"][0] + ssx, it["at"][1] + ssy)
                cv2.drawMarker(img, (int(X), int(Y)), col, cv2.MARKER_TILTED_CROSS, 8, 1, cv2.LINE_AA)
        elif k == "hole":
            X, Y = U(*it["at"])
            cv2.circle(img, (int(X * 16), int(Y * 16)), int(it["drill"] / 2 * zoom * 16), COL["hole"], 1, cv2.LINE_AA, shift=4)
    if a.fill:
        cv2.addWeighted(fill, 0.35, img, 0.65, 0, dst=img)


if __name__ == "__main__":
    main()
