"""sch_review_html.py -- a local HTML review page of one board's schematic, every sheet, with comments (report-only).

  sch_review_html.py <B> [--work NAME | --dir PATH] [--out DIR] [--questions FILE] [--findings FILE | --no-findings]
                     [--inline]

Finds <B>.kicad_sch like tools/schcheck.py (the board folder, work/<B>/schematic/<NAME>/ with --work, PATH with --dir),
exports every sheet with `kicad-cli sch export svg` (on a scratch copy: nothing is written beside the schematic) and
writes <out>/index.html + one sheet_<n>.js per sheet (the SVG; loaded when its tab is first opened). Default out:
<board folder>/schematic review/ (the user's page; a pair's: <pair folder>/schematic review/; tools/paths.py
review_sch_out), <work folder>/review/ with --work, <PATH>/review/ with --dir (outside output/). The page opens
from disk (relative paths only). --inline puts the sheets into index.html itself (one file to pass on; slower to open).

On the page: a tab per sheet (or PgUp / PgDn, [ / ]); drag = pan, wheel = zoom, double-click / 0 = fit;
MIDDLE click = a comment pinned at that point (sheet, x / y in KiCad's sheet mm, text); "comment mode" + left click
does the same on a touchpad; the list on the right, "Copy all comments (JSON)" ({build, comments: [{n, sheet, x, y,
units: mm, text}]}). Comments are kept in the browser's localStorage PER PAGE: the key is the board + the page's
store ("shared" for the user's page, else the build name), so a rebuild of the same page keeps them.
Question pins: --questions FILE, default work/<B>/schematic/review_questions.json if it exists:
[{id, sheet, text, pts: [{x, y, label}]}] (sheet = the sheet path, "/" for the root; x / y in mm); a click opens a
reply (a comment tied to that question). Check findings: schcheck.py's lint findings (schcheck.json of the same
schematic's report folder, or --findings FILE) as small orange marks, toggled with "check findings"."""
from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import tempfile
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import paths  # noqa: E402
import schcheck as sc  # noqa: E402

ROOT = TOOLS.parent
K = 4.0          # page px per sheet mm at zoom 1


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--work", metavar="NAME")
    ap.add_argument("--dir", metavar="PATH")
    ap.add_argument("--out", metavar="DIR")
    ap.add_argument("--questions", metavar="FILE")
    ap.add_argument("--findings", metavar="FILE")
    ap.add_argument("--no-findings", action="store_true")
    ap.add_argument("--inline", action="store_true", help="put the sheets into index.html itself (one file to pass on)")
    a = ap.parse_args()
    if a.work and a.dir:
        sc.die("--work and --dir cannot be combined")
    B = a.board
    a.report = None
    sch, rep, _ = sc.locate(a)
    if a.out:
        out = Path(a.out).resolve()
    elif a.work:
        out = sch.parent / "review"
    elif a.dir:
        out = paths.review_sch_out(B) if paths.is_output(sch) else sch.parent / "review"
    else:
        out = paths.review_sch_out(B)
    std = paths.review_sch_out(B).resolve() if (B in paths.boards() or paths.is_pair(B)) else None
    build = a.work or ("dir " + sc.rel(sch.parent) if a.dir else "shared")
    store = "shared" if out == std else (a.work or re.sub(r"[^A-Za-z0-9_-]+", "_", sc.rel(sch.parent)))
    sheets = sc.load_hierarchy(sch)
    # ---- SVG export on a scratch copy, in the system's temp folder (2026-12-12: no longer <out>/_export: a short path
    # for KiCad's footprint files, MAX_PATH with the long board names of step 2, and no '_' folder in output/)
    out.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix=f"schrev_{B}_"))
    copy = sc.scratch_copy(sch, [s.path for s in sheets], tmp)
    svgdir = tmp / "svg"
    rc, msg = sc.kcli(["sch", "export", "svg", "-o", svgdir, copy])
    svgs = sorted(svgdir.glob("*.svg")) if svgdir.exists() else []
    if not svgs:
        sc.die(f"kicad-cli sch export svg failed (rc {rc}): {msg[-400:]}")
    stem = sch.stem

    def label_of(f):
        if f.stem == stem:
            return "/"
        suf = f.stem[len(stem) + 1:] if f.stem.startswith(stem + "-") else f.stem
        for s in sheets:
            if s.label.strip("/").replace("/", "-") == suf:
                return s.label
        return "/" + suf + "/"

    order = {s.label: i for i, s in enumerate(sheets)}
    entries, inline = [], []
    for f in sorted(svgs, key=lambda f: (order.get(label_of(f), 999), f.name)):
        t = f.read_text(encoding="utf-8")
        m = re.search(r'viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"', t)
        w, h = (float(m.group(3)), float(m.group(4))) if m else (420.0, 297.0)
        t = t[t.index("<svg"):]                                     # drop the XML prolog / doctype
        t = re.sub(r'width="[^"]*mm" height="[^"]*mm"', f'width="{w * K:.0f}" height="{h * K:.0f}"', t, count=1)
        n = len(entries)
        js = f"window.SCH_SVG = window.SCH_SVG || {{}};\nwindow.SCH_SVG[{n}] = " + json.dumps(t) + ";\n"
        if a.inline:
            inline.append(js.replace("</", "<\\/"))
        else:
            (out / f"sheet_{n}.js").write_text(js, encoding="utf-8")
        lab = label_of(f)
        sh = next((s for s in sheets if s.label == lab), None)
        name = f"{stem} (root)" if lab == "/" else lab.strip("/")
        entries.append({"key": lab, "name": name, "file": f"sheet_{n}.js", "w": w, "h": h,
                        "sch_file": sh.path.name if sh else ""})
    for old in out.glob("sheet_*.js"):
        if a.inline or old.name not in {e["file"] for e in entries}:
            old.unlink()
    shutil.rmtree(tmp, ignore_errors=True)
    # ---- questions, findings
    qf = Path(a.questions) if a.questions else ROOT / "work" / B / "schematic" / "review_questions.json"
    questions = json.loads(qf.read_text(encoding="utf-8")) if qf.exists() else []
    findings = []
    if not a.no_findings:
        ff = Path(a.findings) if a.findings else rep / "schcheck.json"
        if ff.exists():
            d = json.loads(ff.read_text(encoding="utf-8"))
            if not a.findings and d.get("schematic") != sc.rel(sch):
                print(f"note: {sc.rel(ff)} is for {d.get('schematic')}: findings not shown")
            else:
                findings = [{k: x[k] for k in ("sheet", "x", "y", "kind", "what", "class")}
                            for x in (d.get("lint") or {}).get("findings", [])]
    data = {"board": B, "build": build, "store": store, "k": K, "schematic": sc.rel(sch), "sheets": entries,
            "questions": questions, "findings": findings}
    (out / "data.json").write_text(json.dumps(data, indent=0), encoding="utf-8")
    page = PAGE.replace("/*__DATA__*/{}", json.dumps(data))
    if inline:
        page = page.replace("<script>\nconst DATA", "<script>\n" + "".join(inline) + "</script>\n<script>\nconst DATA", 1)
    (out / "index.html").write_text(page, encoding="utf-8")
    print(f"{B}: {len(entries)} sheet(s), {len(questions)} question(s), {len(findings)} check finding(s); "
          f"written {sc.rel(out / 'index.html')} (comments stored as '{store}')")


PAGE = r"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Schematic review</title>
<style>
:root { --bg:#0e0f11; --panel:#17191c; --panel2:#1f2226; --line:#2b2f35; --fg:#e9e9e6; --muted:#9b9d98;
  --acc:#ffd166; --pin:#e8458b; --q:#2f7cf6; --find:#ff8c1a; }
* { box-sizing: border-box; } html, body { height: 100%; }
body { margin:0; background:var(--bg); color:var(--fg); overflow:hidden; font:13px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;
  display:grid; grid-template-rows:auto 1fr; grid-template-columns:1fr 330px; }
header { grid-column:1 / 3; display:flex; flex-wrap:wrap; gap:8px 12px; align-items:center; padding:8px 12px; background:var(--panel); border-bottom:1px solid var(--line); }
header h1 { font-size:14px; font-weight:650; margin:0 4px 0 0; }
button { background:var(--panel2); color:var(--fg); border:1px solid var(--line); border-radius:6px; padding:4px 8px; font:inherit; cursor:pointer; }
button:hover { border-color:#4a515a; } button.on { background:var(--acc); color:#111; border-color:var(--acc); } button.primary { border-color:var(--pin); }
#tabs { display:inline-flex; flex-wrap:wrap; gap:4px; }
label { display:inline-flex; align-items:center; gap:6px; color:var(--muted); cursor:pointer; }
.help { color:var(--muted); }
#view { position:relative; overflow:hidden; background:#3a3b3d; cursor:crosshair; touch-action:none; }
#stage { position:absolute; left:0; top:0; transform-origin:0 0; }
#stage svg { display:block; box-shadow:0 2px 12px rgba(0,0,0,.5); user-select:none; pointer-events:none; }
#badge { position:absolute; left:10px; top:10px; padding:4px 10px; border-radius:6px; font-weight:650; background:rgba(14,15,17,.85);
  border:1px solid var(--line); pointer-events:none; color:var(--acc); }
#status { position:absolute; left:10px; bottom:10px; padding:3px 8px; border-radius:6px; background:rgba(14,15,17,.85); font-variant-numeric:tabular-nums; pointer-events:none; }
#loading { position:absolute; inset:0; display:grid; place-items:center; color:var(--muted); background:rgba(0,0,0,.45); font-size:15px; pointer-events:none; }
#loading[hidden] { display:none; }
#pins { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
.pin { position:absolute; transform:translate(-50%, -50%); min-width:22px; height:22px; padding:0 5px; border-radius:11px; background:var(--pin);
  color:#fff; font:700 11px/22px system-ui; text-align:center; box-shadow:0 0 0 2px #fff, 0 1px 4px #000; pointer-events:auto; cursor:pointer; }
.pin.other { background:#666; opacity:.75; } .pin.empty { background:#888; } .pin.on { box-shadow:0 0 0 3px var(--acc), 0 1px 4px #000; }
.pin.q { background:var(--q); } .pin.q.done { background:#1c9c5a; }
.mark { position:absolute; width:12px; height:12px; transform:translate(-50%, -50%) rotate(45deg); background:var(--find); border:1px solid #fff;
  pointer-events:auto; cursor:help; opacity:.9; } .mark.style { background:#c9a227; width:9px; height:9px; }
#editor { position:absolute; width:320px; background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:8px; display:grid; gap:6px;
  box-shadow:0 6px 24px rgba(0,0,0,.6); z-index:3; }
#editor[hidden] { display:none; }
#editor .hd { display:flex; justify-content:space-between; gap:8px; color:var(--muted); font-size:12px; }
#editor textarea { width:100%; min-height:70px; resize:vertical; background:var(--bg); color:var(--fg); border:1px solid var(--line); border-radius:6px; padding:6px; font:inherit; }
#editor .row2 { display:flex; gap:6px; justify-content:flex-end; }
aside { background:var(--panel); border-left:1px solid var(--line); display:flex; flex-direction:column; min-height:0; }
aside .sec { padding:10px 12px; border-bottom:1px solid var(--line); display:grid; gap:6px; }
aside h3 { font-size:12px; text-transform:uppercase; letter-spacing:.6px; color:var(--muted); margin:0; font-weight:650; }
#clist { overflow:auto; min-height:0; flex:1; }
.crow, .qrow, .frow { display:grid; grid-template-columns:auto 1fr; gap:2px 8px; padding:6px 12px; cursor:pointer; border-bottom:1px solid var(--line); }
.crow:hover, .qrow:hover, .frow:hover { background:var(--panel2); }
.crow .n { grid-row:1 / 3; background:var(--pin); color:#fff; border-radius:11px; min-width:22px; height:22px; font:700 11px/22px system-ui; text-align:center; padding:0 5px; }
.crow .tx { white-space:pre-wrap; } .crow .tx.empty { color:var(--muted); font-style:italic; }
.meta { color:var(--muted); font-size:12px; font-variant-numeric:tabular-nums; }
.qrow { grid-template-columns:1fr; } .qrow .qid { color:#fff; background:var(--q); border-radius:9px; padding:0 6px; font-weight:700; }
.qrow.done .qid { background:#1c9c5a; } .qrow .ans { color:#7fd6a8; white-space:pre-wrap; }
#qlist, #flist { max-height:28vh; overflow:auto; }
.frow { grid-template-columns:1fr; } .frow .k { color:var(--find); font-weight:650; }
.keys { color:var(--muted); font-size:12px; display:grid; gap:2px; } .keys b { color:var(--fg); font-weight:600; }
#toast { position:fixed; bottom:16px; left:50%; transform:translateX(-50%); background:#222; color:#fff; padding:8px 14px; border-radius:8px;
  border:1px solid #444; opacity:0; transition:opacity .2s; pointer-events:none; z-index:9; }
@media (max-width: 800px) { body { grid-template-columns:1fr; grid-template-rows:auto 1fr 34vh; } aside { border-left:0; border-top:1px solid var(--line); } }
</style></head>
<body>
<header>
  <h1 id="title">Schematic review</h1>
  <span id="tabs"></span>
  <button id="cmode" title="for a touchpad: a left click (without dragging) adds a comment">comment mode</button>
  <button id="copy" class="primary">Copy all comments (JSON)</button>
  <button id="clear">Clear comments</button>
  <label id="lfind"><input type="checkbox" id="chk-find"> check findings</label>
  <label><input type="checkbox" id="chk-all"> pins of all sheets</label>
</header>
<main id="view">
  <div id="stage"></div>
  <div id="pins"></div>
  <div id="editor" hidden>
    <div class="hd"><span id="ed-title"></span><span id="ed-xy"></span></div>
    <textarea id="ed-text" placeholder="your comment (Enter = done, Shift+Enter = new line, Esc = close)"></textarea>
    <div class="row2"><button id="ed-del">delete</button><button id="ed-ok" class="on">done</button></div>
  </div>
  <div id="badge"></div><div id="status"></div><div id="loading">loading sheet…</div>
</main>
<aside>
  <div class="sec keys">
    <div><b>middle click</b> = comment here (or "comment mode" + left click)</div>
    <div><b>drag</b> = pan · <b>wheel</b> = zoom · <b>double-click</b> / <b>0</b> = fit</div>
    <div><b>PgUp / PgDn</b> or <b>[ / ]</b> = sheet · <b>1-9</b> = sheet number</div>
  </div>
  <div id="qsec"><div class="sec"><h3 id="qhead">Questions</h3><div class="help">click one (or its blue pin) to answer it</div></div><div id="qlist"></div></div>
  <div id="fsec"><div class="sec"><h3 id="fhead">Check findings</h3><div class="help">from tools/schcheck.py (drawing lint); click to go there</div></div><div id="flist"></div></div>
  <div class="sec"><h3 id="chead">Your comments</h3><div class="help" id="ccount"></div></div>
  <div id="clist"></div>
</aside>
<div id="toast"></div>
<script>
const DATA = /*__DATA__*/{};
const SHEETS = DATA.sheets || [], QS = DATA.questions || [], FINDS = DATA.findings || [], KPX = DATA.k || 4;
const $ = id => document.getElementById(id);
const view = $('view'), stage = $('stage'), badge = $('badge'), statusEl = $('status'), loading = $('loading');
const pinsEl = $('pins'), editor = $('editor');
let S = null, s = 1, tx = 0, ty = 0, drag = null, cmode = false, editing = null;
// comments are kept per PAGE (DATA.store: "shared" for the board's "schematic review" page, else the build): a rebuild keeps them
const KEY = `schreview-${DATA.board}-${(DATA.store || 'shared').replace(/\s+/g, '_')}-comments`;
let comments = [];
try { comments = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { comments = []; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(comments)); } catch (e) {} }
const r2 = v => +v.toFixed(2);
function apply() {
  stage.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
  statusEl.textContent = `zoom ${(s * 100).toFixed(0)}%` + (statusEl.dataset.xy || '');
  drawPins();
}
function fitScale() { const r = view.getBoundingClientRect(); return Math.min(r.width / (S.w * KPX), r.height / (S.h * KPX)) * 0.98; }
function fit() { if (!S) return; const r = view.getBoundingClientRect(); s = fitScale(); tx = (r.width - S.w * KPX * s) / 2; ty = (r.height - S.h * KPX * s) / 2; apply(); }
function zoomAt(mx, my, ns) { ns = Math.max(fitScale() * 0.5, Math.min(40, ns)); tx = mx - (mx - tx) * ns / s; ty = my - (my - ty) * ns / s; s = ns; apply(); }
function loadScript(i) {
  return new Promise((ok, bad) => {
    if (window.SCH_SVG && window.SCH_SVG[i] !== undefined) return ok();
    const el = document.createElement('script'); el.src = SHEETS[i].file; el.onload = () => ok(); el.onerror = () => bad();
    document.head.appendChild(el);
  });
}
async function loadSheet(i, then) {
  const first = !S; S = SHEETS[i]; loading.hidden = false; loading.textContent = 'loading sheet…';
  for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', +b.dataset.i === i);
  badge.textContent = `${S.name}` + (S.sch_file ? ` · ${S.sch_file}` : '');
  try { await loadScript(i); }
  catch (e) { loading.textContent = 'could not load the sheet (open this page from disk, next to its sheet_*.js files)'; return; }
  stage.innerHTML = window.SCH_SVG[i];
  loading.hidden = true;
  if (first || !then) fit(); else apply();
  renderComments(); renderFindings();
  if (then) then();
  try { localStorage.setItem(`schreview-${DATA.board}-sheet`, S.key); } catch (e) {}
}
function stepSheet(d) { const i = (SHEETS.indexOf(S) + d + SHEETS.length) % SHEETS.length; loadSheet(i); }
// ---- comments
function sheetXY(e) { const r = view.getBoundingClientRect(); return [(e.clientX - r.left - tx) / s / KPX, (e.clientY - r.top - ty) / s / KPX]; }
const toPx = (x, y) => [tx + x * KPX * s, ty + y * KPX * s];
function addComment(e) {
  const [x, y] = sheetXY(e);
  if (!S || x < 0 || y < 0 || x > S.w || y > S.h) return;
  const c = { board: DATA.board, sheet: S.key, x: r2(x), y: r2(y), text: '' };
  comments.push(c); save(); renderComments(); openEditor(c);
}
function pinEl(cls, txt, title, x, y, onclick) {
  const r = view.getBoundingClientRect(), [px, py] = toPx(x, y);
  if (px < -30 || py < -30 || px > r.width + 30 || py > r.height + 30) return;
  const p = document.createElement('div'); p.className = cls; p.textContent = txt; p.title = title;
  p.style.left = px + 'px'; p.style.top = py + 'px';
  p.addEventListener('pointerdown', e => e.stopPropagation());
  p.addEventListener('click', e => { e.stopPropagation(); onclick(); });
  pinsEl.appendChild(p);
}
function drawPins() {
  pinsEl.textContent = '';
  if (!S) return;
  const all = $('chk-all').checked;
  if ($('chk-find').checked) FINDS.forEach(f => { if (f.sheet === S.key) pinEl('mark' + (f.class === 'style' ? ' style' : ''), '', `${f.kind}: ${f.what} (${f.x}, ${f.y})`, f.x, f.y, () => toast(`${f.kind}: ${f.what}`)); });
  comments.forEach((c, k) => {
    const mine = c.sheet === S.key; if (!mine && !all) return;
    pinEl('pin' + (mine ? '' : ' other') + (c.text ? '' : ' empty') + (editing === c ? ' on' : ''), k + 1,
          (mine ? '' : `[${c.sheet}] `) + (c.text || '(no text yet)'), c.x, c.y, () => goComment(c));
  });
  QS.forEach(q => {
    const mine = q.sheet === S.key; if (!mine && !all) return;
    const done = comments.some(c => c.q === q.id && c.text.trim());
    for (const pt of q.pts || []) pinEl('pin q' + (mine ? '' : ' other') + (done ? ' done' : ''), q.id + (pt.label || ''), q.text, pt.x, pt.y, () => answer(q, pt));
  });
  if (editing) placeEditor();
}
function answer(q, pt) {
  let c = comments.find(c => c.q === q.id);
  if (!c) { pt = pt || (q.pts || [{ x: 0, y: 0 }])[0]; c = { board: DATA.board, sheet: q.sheet, x: pt.x, y: pt.y, text: '', q: q.id }; comments.push(c); save(); }
  goComment(c);
}
function renderQuestions() {
  const el = $('qlist'); el.textContent = ''; $('qsec').hidden = !QS.length; let n = 0;
  QS.forEach(q => {
    const c = comments.find(c => c.q === q.id && c.text.trim()); if (c) n++;
    const d = document.createElement('div'); d.className = 'qrow' + (c ? ' done' : '');
    d.innerHTML = '<span><span class="qid"></span> <span class="meta"></span></span><span class="qt"></span><span class="ans"></span>';
    d.querySelector('.qid').textContent = q.id; d.querySelector('.meta').textContent = q.sheet + ((q.pts || []).length > 1 ? ` · ${q.pts.length} spots` : '');
    d.querySelector('.qt').textContent = q.text; d.querySelector('.ans').textContent = c ? `your answer: ${c.text}` : '';
    d.onclick = () => answer(q); el.appendChild(d);
  });
  $('qhead').textContent = `Questions (${n} of ${QS.length} answered)`;
}
function renderFindings() {
  const el = $('flist'); el.textContent = ''; $('fsec').hidden = !FINDS.length; $('lfind').hidden = !FINDS.length;
  const here = FINDS.filter(f => S && f.sheet === S.key);
  $('fhead').textContent = `Check findings (${here.length} on this sheet, ${FINDS.length} in all)`;
  if (!$('chk-find').checked) return;
  here.forEach(f => {
    const d = document.createElement('div'); d.className = 'frow';
    d.innerHTML = '<span><span class="k"></span> <span class="meta"></span></span><span class="w"></span>';
    d.querySelector('.k').textContent = f.kind; d.querySelector('.meta').textContent = `${f.x}, ${f.y} mm` + (f.class === 'style' ? ' · style' : '');
    d.querySelector('.w').textContent = f.what;
    d.onclick = () => { const r = view.getBoundingClientRect(); s = Math.max(s, 4 / KPX * 2); tx = r.width / 2 - f.x * KPX * s; ty = r.height / 2 - f.y * KPX * s; apply(); };
    el.appendChild(d);
  });
}
function openEditor(c) {
  editing = c; editor.hidden = false;
  $('ed-title').textContent = c.q ? `answer to ${c.q}` : `comment ${comments.indexOf(c) + 1}`;
  $('ed-xy').textContent = `${c.sheet} · ${c.x}, ${c.y} mm`;
  $('ed-text').value = c.text; drawPins(); placeEditor(); renderComments();
  setTimeout(() => $('ed-text').focus(), 0);
}
function placeEditor() {
  if (!editing || !S || editing.sheet !== S.key) { editor.hidden = true; return; }
  editor.hidden = false;
  const r = view.getBoundingClientRect(), [px, py] = toPx(editing.x, editing.y), w = 320, h = editor.offsetHeight || 150;
  let left = px + 18, top = py + 18;
  if (left + w > r.width - 8) left = px - w - 18;
  if (top + h > r.height - 8) top = py - h - 18;
  editor.style.left = Math.max(8, left) + 'px'; editor.style.top = Math.max(8, top) + 'px';
}
function closeEditor() {
  if (!editing) return;
  const c = editing; editing = null; editor.hidden = true;
  if (!c.text.trim()) { const i = comments.indexOf(c); if (i >= 0) comments.splice(i, 1); save(); }
  drawPins(); renderComments();
}
$('ed-text').addEventListener('input', e => { if (editing) { editing.text = e.target.value; save(); drawPins(); renderComments(); } });
$('ed-text').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); closeEditor(); }
  else if (e.key === 'Escape') { e.preventDefault(); closeEditor(); }
  e.stopPropagation();
});
$('ed-ok').onclick = closeEditor;
$('ed-del').onclick = () => { const c = editing; if (!c) return; c.text = ''; closeEditor(); };
for (const ev of ['pointerdown', 'wheel', 'dblclick', 'contextmenu']) editor.addEventListener(ev, e => e.stopPropagation());
function renderComments() {
  const el = $('clist'); el.textContent = '';
  const n = comments.filter(c => c.text.trim()).length;
  $('ccount').textContent = `${n} comment(s) · kept in this browser (page "${DATA.store}")`;
  $('chead').textContent = `Your comments (${n}, all sheets)`;
  comments.forEach((c, k) => {
    const d = document.createElement('div'); d.className = 'crow';
    d.innerHTML = `<span class="n">${k + 1}</span><span class="tx${c.text ? '' : ' empty'}"></span><span class="meta"></span>`;
    d.querySelector('.tx').textContent = c.text || '(no text yet)';
    d.querySelector('.meta').textContent = (c.q ? `answer to ${c.q} · ` : '') + `${c.sheet} · ${c.x}, ${c.y} mm`;
    d.onclick = () => goComment(c); el.appendChild(d);
  });
  if (!comments.length) el.innerHTML = '<div class="help" style="padding:10px 12px">none yet: middle click on the sheet (or comment mode + left click)</div>';
  renderQuestions();
}
function goComment(c) {
  const i = SHEETS.findIndex(x => x.key === c.sheet);
  const go = () => { const r = view.getBoundingClientRect(); s = Math.max(s, 8 / KPX); tx = r.width / 2 - c.x * KPX * s; ty = r.height / 2 - c.y * KPX * s; apply(); openEditor(c); };
  if (S && S.key === c.sheet) go(); else if (i >= 0) loadSheet(i, go); else toast(`sheet ${c.sheet} is not on this page`);
}
function toast(t) { const el = $('toast'); el.textContent = t; el.style.opacity = 1; clearTimeout(el._t); el._t = setTimeout(() => el.style.opacity = 0, 2200); }
function legacyCopy(t) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); return ok; }
function showBox(t) {
  let d = $('jsonbox');
  if (!d) { d = document.createElement('div'); d.id = 'jsonbox';
    d.style.cssText = 'position:fixed;inset:10% 15%;background:#17191c;border:1px solid #555;border-radius:8px;padding:10px;z-index:9;display:flex;flex-direction:column;gap:6px';
    d.innerHTML = '<b>Copy this (Ctrl+C), then paste it to Claude</b><textarea style="flex:1;font:12px monospace;background:#0e0f11;color:#e9e9e6"></textarea><button>close</button>';
    d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d); }
  const ta = d.querySelector('textarea'); ta.value = t; ta.focus(); ta.select(); }
$('copy').onclick = () => {
  closeEditor();
  const out = comments.filter(c => c.text.trim()).map((c, k) => ({ n: k + 1, board: c.board, sheet: c.sheet, x: c.x, y: c.y, units: 'mm',
    text: c.text, ...(c.q ? { answer_to: c.q } : {}) }));
  const t = JSON.stringify({ build: DATA.build, schematic: DATA.schematic, comments: out }, null, 1);
  const done = () => toast('Copied ' + out.length + ' comment(s)');
  const fallback = () => { if (legacyCopy(t)) done(); else showBox(t); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
};
$('clear').onclick = () => { if (confirm('Delete all comments on this page (all sheets)?')) { editing = null; editor.hidden = true; comments = []; save(); drawPins(); renderComments(); } };
$('cmode').onclick = () => { cmode = !cmode; $('cmode').classList.toggle('on', cmode); };
$('chk-all').onchange = drawPins;
$('chk-find').onchange = () => { drawPins(); renderFindings(); try { localStorage.setItem('schreview-findings', $('chk-find').checked ? '1' : '0'); } catch (e) {} };
// ---- mouse / keys
view.addEventListener('contextmenu', e => e.preventDefault());
view.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
view.addEventListener('auxclick', e => { if (e.button === 1) e.preventDefault(); });
view.addEventListener('pointerdown', e => {
  if (e.button === 1) { e.preventDefault(); addComment(e); return; }
  view.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, tx, ty, moved: false, button: e.button }; e.preventDefault();
});
view.addEventListener('pointermove', e => {
  if (S) { const [x, y] = sheetXY(e); statusEl.dataset.xy = (x >= 0 && y >= 0 && x <= S.w && y <= S.h) ? ` · x ${x.toFixed(2)}, y ${y.toFixed(2)} mm` : ''; }
  if (drag && (e.buttons & 3)) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4) drag.moved = true; tx = drag.tx + e.clientX - drag.x; ty = drag.ty + e.clientY - drag.y; }
  apply();
});
const release = e => {
  if (drag && cmode && drag.button === 0 && !drag.moved && e.type === 'pointerup') { drag = null; addComment(e); return; }
  if (!(e.buttons & 3)) drag = null;
};
view.addEventListener('pointerup', release); view.addEventListener('pointercancel', release);
view.addEventListener('lostpointercapture', () => { drag = null; });
view.addEventListener('wheel', e => { e.preventDefault(); const r = view.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, s * Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
view.addEventListener('dblclick', () => { if (!cmode) fit(); });
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return; const k = e.key.toLowerCase();
  if (k === 'pageup' || k === '[') { e.preventDefault(); stepSheet(-1); }
  else if (k === 'pagedown' || k === ']') { e.preventDefault(); stepSheet(1); }
  else if (k === '0') fit();
  else if (/^[1-9]$/.test(k) && +k <= SHEETS.length) loadSheet(+k - 1);
  else if (k === '+' || k === '=' || k === '-') { const r = view.getBoundingClientRect(); zoomAt(r.width / 2, r.height / 2, s * (k === '-' ? 0.8 : 1.25)); }
});
window.addEventListener('resize', () => S && fit());
if (!SHEETS.length) { loading.textContent = 'No sheets: build this page with tools/sch_review_html.py.'; }
else {
  document.title = `Schematic ${DATA.board} review`;
  $('title').textContent = `Schematic ${DATA.board}` + (DATA.build !== 'shared' ? ` (build ${DATA.build})` : '');
  SHEETS.forEach((x, i) => { const b = document.createElement('button'); b.dataset.i = i; b.textContent = `${i + 1} ${x.name}`; b.title = x.key; b.onclick = () => loadSheet(i); $('tabs').appendChild(b); });
  try { $('chk-find').checked = localStorage.getItem('schreview-findings') !== '0'; } catch (e) { $('chk-find').checked = true; }
  let start = 0; try { const k = localStorage.getItem(`schreview-${DATA.board}-sheet`); const i = SHEETS.findIndex(x => x.key === k); if (i >= 0) start = i; } catch (e) {}
  renderComments(); loadSheet(start);
}
</script></body></html>
"""

if __name__ == "__main__":
    main()
