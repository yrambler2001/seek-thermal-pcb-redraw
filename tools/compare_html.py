"""compare_html.py -- a local HTML page comparing two versions of the drawings over their own photos (report-only).

  compare_html.py --prev out/prev_73d4fe7 [--out out/compare] [--res 4] [--boards A D]

For every board and photo layer, both trees (the previous one, e.g. a `git archive` of an older commit built in its own
folder, and this project) are rendered into the same board frame (mil, the outline box + 15 mil, `--res` px per mil):
  prev / curr : that tree's photo of the layer (through ITS frame.yaml + field) with its drawing outlined over it
                (copper: the drawn copper's outline, cyan; mask photos: openings orange, silk light blue; outline yellow)
  diff drawings: the drawings filled, prev red, curr cyan, both grey, over the dimmed current photo
  diff photos  : prev photo in red, curr photo in cyan (grey where they agree): how the photo content moved in the frame
`out/compare/index.html` shows them like the photo-repair transfer page: the diff by default, hold LEFT = prev, hold
RIGHT = curr (keys P / C), drag, wheel, double-click = fit. Open it from disk. Images are not for git (out/ is ignored).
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


PAGE = r"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Drawing compare</title>
<style>
:root { --bg:#0e0f11; --panel:#17191c; --panel2:#1f2226; --line:#2b2f35; --fg:#e9e9e6; --muted:#9b9d98;
  --prev:#ff5a5a; --curr:#3fe0ff; --acc:#ffd166; }
* { box-sizing: border-box; } html, body { height: 100%; }
body { margin:0; background:var(--bg); color:var(--fg); overflow:hidden; font:13px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;
  display:grid; grid-template-rows:auto 1fr; }
header { display:flex; flex-wrap:wrap; gap:8px 16px; align-items:center; padding:8px 12px; background:var(--panel); border-bottom:1px solid var(--line); }
header h1 { font-size:14px; font-weight:650; margin:0 6px 0 0; }
select { background:var(--panel2); color:var(--fg); border:1px solid var(--line); border-radius:6px; padding:4px 8px; font:inherit; }
.help { color:var(--muted); margin-left:auto; } .help b { color:var(--fg); font-weight:600; }
.lg { color:var(--muted); } .sw { display:inline-block; width:10px; height:10px; border-radius:2px; margin:0 3px 0 8px; vertical-align:-1px; }
#view { position:relative; overflow:hidden; background:#000; cursor:crosshair; touch-action:none; }
#stage { position:absolute; left:0; top:0; transform-origin:0 0; will-change:transform; }
#stage img { position:absolute; left:0; top:0; user-select:none; -webkit-user-drag:none; pointer-events:none; }
#stage.px img { image-rendering:pixelated; }
#badge { position:absolute; left:10px; top:10px; padding:4px 10px; border-radius:6px; font-weight:650; background:rgba(14,15,17,.85);
  border:1px solid var(--line); pointer-events:none; color:var(--acc); }
#badge.prev { color:var(--prev); } #badge.curr { color:var(--curr); }
#status { position:absolute; left:10px; bottom:10px; padding:3px 8px; border-radius:6px; color:var(--muted); background:rgba(14,15,17,.8);
  font-variant-numeric:tabular-nums; pointer-events:none; }
#loading { position:absolute; inset:0; display:grid; place-items:center; color:var(--muted); background:rgba(0,0,0,.55); font-size:15px; pointer-events:none; }
#loading[hidden] { display:none; }
</style></head>
<body>
<header>
  <h1>Drawing: before vs after the v3 reshape</h1>
  <select id="layer" aria-label="Board and layer"></select>
  <select id="diff" aria-label="Diff"><option value="d">diff: drawings</option><option value="p">diff: photos</option></select>
  <span class="lg" id="legend"></span>
  <span class="help"><b>hold left</b> = before (old drawing on old photo) · <b>hold right</b> = after (new drawing on v3 photo) · drag · wheel · dbl-click = fit · keys <b>P</b> / <b>C</b>, <b>D</b> = diff type, <b>0</b></span>
</header>
<main id="view">
  <div id="stage">
    <img id="img-d" alt="" decoding="async"><img id="img-p" alt="" decoding="async">
    <img id="img-prev" alt="" decoding="async"><img id="img-curr" alt="" decoding="async">
  </div>
  <div id="badge">DIFF</div><div id="status"></div><div id="loading">loading layer…</div>
</main>
<script>
const DATA = __DATA__;
const $ = id => document.getElementById(id);
const view = $('view'), stage = $('stage'), badge = $('badge'), statusEl = $('status'), loading = $('loading');
const img = { d: $('img-d'), p: $('img-p'), prev: $('img-prev'), curr: $('img-curr') };
let L = null, s = 1, tx = 0, ty = 0, mode = 'diff', drag = null, keyMode = null;
const LEG = { d: '<span class="sw" style="background:#ff2828"></span>before only<span class="sw" style="background:#00e6ff"></span>after only<span class="sw" style="background:#cdcdcd"></span>both',
              p: '<span class="sw" style="background:#ff4040"></span>before photo<span class="sw" style="background:#00ffff"></span>v3 photo<span class="sw" style="background:#bbb"></span>agree' };
function apply() {
  stage.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`; stage.classList.toggle('px', s >= 2);
  statusEl.textContent = `${L ? L.name : ''} · zoom ${(s * 100).toFixed(s < 0.1 ? 1 : 0)}%` + (statusEl.dataset.xy || '');
}
function fitScale() { const r = view.getBoundingClientRect(); return Math.min(r.width / L.w, r.height / L.h) * 0.98; }
function fit() { const r = view.getBoundingClientRect(); s = fitScale(); tx = (r.width - L.w * s) / 2; ty = (r.height - L.h * s) / 2; apply(); }
function zoomAt(mx, my, ns) { ns = Math.max(fitScale() * 0.5, Math.min(12, ns)); tx = mx - (mx - tx) * ns / s; ty = my - (my - ty) * ns / s; s = ns; apply(); }
function setMode(m) {
  mode = m; const dt = $('diff').value;
  img.d.style.opacity = m === 'diff' && dt === 'd' ? 1 : 0.004;
  img.p.style.opacity = m === 'diff' && dt === 'p' ? 1 : 0.004;
  img.prev.style.opacity = m === 'prev' ? 1 : 0.004;
  img.curr.style.opacity = m === 'curr' ? 1 : 0.004;
  badge.className = m === 'diff' ? '' : m;
  badge.textContent = m === 'prev' ? 'BEFORE: old drawing on the old (v2) photo' : m === 'curr' ? 'AFTER: reshaped drawing on the v3 photo'
    : (dt === 'd' ? 'DIFF: drawings (red before, cyan after)' : 'DIFF: photos in the board frame (red before, cyan v3)');
  $('legend').innerHTML = LEG[dt];
}
function modeFromButtons(b) { return keyMode || ((b & 1) ? 'prev' : (b & 2) ? 'curr' : 'diff'); }
async function loadLayer(i) {
  const keep = L && L.w === DATA[i].w && L.h === DATA[i].h; L = DATA[i]; loading.hidden = false;
  img.d.src = L.diffd; img.p.src = L.diffp; img.prev.src = L.prev; img.curr.src = L.curr;
  for (const k in img) { img[k].width = L.w; img[k].height = L.h; }
  if (!keep) fit(); else apply(); setMode('diff');
  try { await Promise.all(Object.values(img).map(x => x.decode())); }
  catch (e) { loading.textContent = 'could not load the layer images (open this page from disk, next to its images)'; return; }
  loading.hidden = true; try { localStorage.setItem('cmp-layer', L.name); } catch (e) {}
}
view.addEventListener('contextmenu', e => e.preventDefault());
view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, tx, ty }; setMode(modeFromButtons(e.buttons)); e.preventDefault(); });
view.addEventListener('pointermove', e => {
  const r = view.getBoundingClientRect(); const lx = (e.clientX - r.left - tx) / s, ly = (e.clientY - r.top - ty) / s;
  statusEl.dataset.xy = (L && lx >= 0 && ly >= 0 && lx < L.w && ly < L.h) ? ` · x ${(lx / L.res + L.x0).toFixed(1)}, y ${(ly / L.res + L.y0).toFixed(1)} mil` : '';
  if (drag && e.buttons) { tx = drag.tx + e.clientX - drag.x; ty = drag.ty + e.clientY - drag.y; }
  if (drag) { const m = modeFromButtons(e.buttons); if (m !== mode) setMode(m); } apply();
});
const release = e => { if (!e.buttons) { drag = null; setMode(modeFromButtons(0)); } else setMode(modeFromButtons(e.buttons)); };
view.addEventListener('pointerup', release); view.addEventListener('pointercancel', release);
view.addEventListener('lostpointercapture', () => { drag = null; setMode(modeFromButtons(0)); });
view.addEventListener('wheel', e => { e.preventDefault(); const r = view.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, s * Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
view.addEventListener('dblclick', fit);
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'SELECT') return; const k = e.key.toLowerCase();
  if (k === 'p' || k === 'c') { keyMode = k === 'p' ? 'prev' : 'curr'; setMode(keyMode); }
  else if (k === 'd') { $('diff').value = $('diff').value === 'd' ? 'p' : 'd'; setMode(mode); }
  else if (k === '0') fit();
  else if (k === '+' || k === '=' || k === '-') { const r = view.getBoundingClientRect(); zoomAt(r.width / 2, r.height / 2, s * (k === '-' ? 0.8 : 1.25)); }
});
window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (k === 'p' || k === 'c') { keyMode = null; setMode('diff'); } });
window.addEventListener('blur', () => { keyMode = null; drag = null; setMode('diff'); });
window.addEventListener('resize', () => L && fit());
$('diff').onchange = () => setMode(mode);
$('layer').onchange = e => loadLayer(+e.target.value);
DATA.forEach((l, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${l.name} (drawings differ on ${l.differ_pct}% of the drawn area)`; $('layer').appendChild(o); });
let start = 0; try { const k = localStorage.getItem('cmp-layer'); const i = DATA.findIndex(l => l.name === k); if (i >= 0) start = i; } catch (e) {}
$('layer').value = start; loadLayer(start);
</script></body></html>
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prev", help="root of the previous tree (built: its work/<B>/readback.json exists)")
    ap.add_argument("--out", default=str(HERE.parents[1] / "out" / "compare"))
    ap.add_argument("--res", type=float, default=4.0)
    ap.add_argument("--boards", nargs="+", default=["A", "D"])
    ap.add_argument("--render", nargs=8, metavar=("ROOT", "BOARD", "X0", "Y0", "X1", "Y1", "OUTDIR", "TAG"),
                    help=argparse.SUPPRESS)
    a = ap.parse_args()
    if a.render:
        root, board, x0, y0, x1, y1, outdir, tag = a.render
        render_tree(Path(root), board, (float(x0), float(y0), float(x1), float(y1)), a.res, Path(outdir), tag)
        return
    proj = HERE.parents[1]
    prev = Path(a.prev).resolve()
    out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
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
    (out / "index.html").write_text(PAGE.replace("__DATA__", json.dumps(data)), encoding="utf-8")
    print(f"written {out / 'index.html'}")


if __name__ == "__main__":
    main()
