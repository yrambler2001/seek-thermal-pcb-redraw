// Phase C's schematic viewer (docs/SITE.md section 4): KiCad's SVG of each sheet with pan / zoom, sheet tabs, a text
// search, and cross-probing: click a symbol -> the part (and links to it in Layers / 3D); click a pin, wire or label ->
// its net (highlighted on the sheet: wires, pins, labels); a part / net coming from Layers (URL part / net) opens the sheet
// holding it. Data: schematic.json (tools/site_data.py, step schematic). Nets: the URL's `net` is the PCB net name (as in
// Layers); a pin's schematic net is found through parts.json (pins: net = PCB, sch_net when the names differ).
// URL state: sheet (index), part, net, z, cx, cy (sheet mm). The side panels collapse (src/components/Panels.tsx,
// kinds schematic-left / -right) and the viewer goes full screen (src/components/Fullscreen.tsx; F), docs/SITE.md
// section 29. The sheet keeps KiCad's paper look in both colour themes.
// The hierarchy (docs/SITE.md section 31): a sheet block drawn on a sheet opens its sheet (hover: pointer + a blue
// outline; Tab / Enter for the keyboard; the URL's `sheet`, so back / forward work); a sheet pin selects its net; the
// breadcrumb at the top left of the drawing goes up.
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson } from "../data";
import { boardHref, setQuery } from "../router";
import { pinName } from "../pinname";
import { fitZoom, panBy, toBoard, toScreen, zoomAt, cssMatrix, IDENTITY, type View } from "../viewxf";
import { PanelFold, usePanel } from "./Panels";
import { FullscreenButton, useFullscreen } from "./Fullscreen";
import { listComma, t } from "../i18n";

export interface SchData {
  // parent: the sheet whose block opens this one (null on the root)
  sheets: { n: number; path: string; name: string; svg: string; w: number; h: number; parent?: number | null }[];
  symbols: { ref: string; s: number; unit: number; value: string; bbox: [number, number, number, number];
             pins: { num: string; name: string; x: number; y: number; net: string }[] }[];
  wires: { s: number; net: string; pts: [number, number, number, number] }[];
  labels: { s: number; t: string; x: number; y: number; kind: string; net: string }[];
  texts: { s: number; t: string; x: number; y: number; w: number; h: number }[];
  // the sheet blocks drawn on sheet s, each opening sheet n (box in sheet mm, as KiCad's SVG draws it); its sheet pins
  blocks?: SchBlock[];
}
export interface SchBlock { s: number; n: number | null; name: string; file: string; x: number; y: number; w: number; h: number;
  pins: { name: string; x: number; y: number; net: string }[] }

// a block's clickable area: its box plus the sheet name above it and the file name below (KiCad's default places)
const BLOCK_TEXT_MM = 2.6;
function inBlock(b: SchBlock, x: number, y: number, pad: number): boolean {
  return x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - BLOCK_TEXT_MM && y <= b.y + b.h + BLOCK_TEXT_MM;
}

/** The sheets from the root down to sheet n (the sheets' parent, else the path's). */
export function sheetChain(sheets: SchData["sheets"], n: number): SchData["sheets"] {
  const byN = new Map(sheets.map((s) => [s.n, s]));
  const byPath = new Map(sheets.map((s) => [s.path, s]));
  const out: SchData["sheets"] = [];
  let cur = byN.get(n);
  while (cur && !out.includes(cur)) {
    out.unshift(cur);
    const up: SchData["sheets"][number] | undefined = cur.parent !== undefined
      ? (cur.parent === null ? undefined : byN.get(cur.parent))
      : (cur.path === "/" ? undefined : byPath.get(cur.path.replace(/[^/]+\/$/, "")));
    cur = up;
  }
  return out;
}

function num(q: URLSearchParams, k: string): number | null {
  const v = q.get(k);
  if (v === null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** The schematic viewer for a board (boardId set: parts.json for the PCB names, links to Layers / 3D) or a pair
 *  (refs prefixed per board, `refBoard` maps a prefixed ref back to its board and own ref). */
export default function Schematic({ src, query, m, refBoard, pdf }: {
  src: string; query: URLSearchParams; m?: BoardMeta; pdf?: string;
  refBoard?: (ref: string) => { board: string; ref: string } | null;
}) {
  const [data, setData] = useState<SchData | null>(null);
  const [parts, setParts] = useState<Map<string, Part> | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    loadJson<SchData>(src).then(setData, (e: Error) => setErr(e.message));
    if (m) loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`).then((p) => setParts(new Map(p.parts.map((x) => [x.ref, x]))), () => undefined);
  }, [src, m]);
  if (err) return <p className="error">{err}</p>;
  if (!data) return <p className="muted">{t("common:loadingSchematic")}</p>;
  return <SchView data={data} parts={parts} query={query} m={m} refBoard={refBoard} pdf={pdf} />;
}

function SchView({ data, parts, query, m, refBoard, pdf }: { data: SchData; parts: Map<string, Part> | null; query: URLSearchParams;
  m?: BoardMeta; refBoard?: (ref: string) => { board: string; ref: string } | null; pdf?: string }) {
  const selPart = query.get("part");
  const netParam = query.get("net");
  // the schematic nets of the selection: from the URL's PCB net through parts.json, or a schematic net name itself
  const schNets = useMemo(() => {
    const out = new Set<string>();
    if (!netParam) return out;
    if (parts) {
      const pins = new Set<string>();
      for (const p of parts.values()) for (const q of p.pins) if (q.net === netParam) pins.add(`${p.ref}\u0000${q.num}`);
      for (const sy of data.symbols) for (const q of sy.pins) if (pins.has(`${sy.ref}\u0000${q.num}`) && q.net) out.add(q.net);
    }
    if (!out.size) out.add(netParam);
    return out;
  }, [netParam, parts, data]);
  const selPinQ = query.get("pin");
  const sheetOf = useCallback((): number => {
    if (selPart) {
      // a part drawn as several units (the MCU: 7 units on 4 sheets): the unit holding the selected pin
      const units = data.symbols.filter((s) => s.ref === selPart);
      const sy = units.find((s) => selPinQ && s.pins.some((q) => q.num === selPinQ)) ?? units[0];
      if (sy) return sy.s;
    }
    if (schNets.size) {
      const count = new Map<number, number>();
      for (const sy of data.symbols) for (const q of sy.pins) if (schNets.has(q.net)) count.set(sy.s, (count.get(sy.s) ?? 0) + 1);
      for (const w of data.wires) if (schNets.has(w.net)) count.set(w.s, (count.get(w.s) ?? 0) + 1);
      const best = [...count.entries()].sort((a, b) => b[1] - a[1])[0];
      if (best) return best[0];
    }
    return 0;
  }, [data, selPart, selPinQ, schNets]);
  const sheetIdx = num(query, "sheet") ?? sheetOf();
  const sheet = data.sheets.find((s) => s.n === sheetIdx) ?? data.sheets[0];

  // the whole viewer (panels + sheet) goes full screen; its panels collapse (page) or are drawers (full screen)
  const box = useRef<HTMLDivElement>(null);
  const fs = useFullscreen(box);
  const [leftOpen, toggleLeft] = usePanel("schematic-left", fs.active);
  const [rightOpen, toggleRight] = usePanel("schematic-right", fs.active);
  const host = useRef<HTMLDivElement>(null);
  const [vp, setVp] = useState({ w: 800, h: 600 });
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setVp({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setVp({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const o = IDENTITY;
  const fitZ = fitZoom(o, vp.w, vp.h, sheet.w, sheet.h, 0.98);
  const urlCam = useMemo(() => {
    const z = num(query, "z"), cx = num(query, "cx"), cy = num(query, "cy");
    return z && cx !== null && cy !== null ? { z, cx, cy } : null;
  }, [query]);
  const [cam, setCam] = useState<{ z: number; cx: number; cy: number } | null>(urlCam);
  const lastKey = useRef("");
  useEffect(() => {
    const k = urlCam ? `${urlCam.z}|${urlCam.cx}|${urlCam.cy}` : `fit${sheet.n}`;
    if (k !== lastKey.current) { lastKey.current = k; setCam(urlCam); }
  }, [urlCam, sheet.n]);
  // a selected part coming in (from Layers / 3D): zoom to it once
  const zoomedFor = useRef("");
  useEffect(() => {
    if (!selPart || urlCam || zoomedFor.current === selPart) return;
    const here = data.symbols.filter((s) => s.ref === selPart && s.s === sheet.n);
    const sy = here.find((s) => selPinQ && s.pins.some((q) => q.num === selPinQ)) ?? here[0];
    if (!sy) return;
    zoomedFor.current = selPart;
    const [x0, y0, x1, y1] = sy.bbox;
    const w = Math.max(20, (x1 - x0) * 3), h = Math.max(15, (y1 - y0) * 3);
    setCam({ z: fitZoom(o, vp.w, vp.h, w, h, 1), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selPart, sheet.n, vp.w, vp.h]);
  const c = cam ?? { z: fitZ, cx: sheet.w / 2, cy: sheet.h / 2 };
  const v: View = { ...o, z: c.z, cx: c.cx, cy: c.cy };
  const timer = useRef(0);
  const moveTo = useCallback((n: { z: number; cx: number; cy: number } | null) => {
    setCam(n);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const vals = n ? { z: n.z.toFixed(2), cx: n.cx.toFixed(2), cy: n.cy.toFixed(2) } : { z: null, cx: null, cy: null };
      lastKey.current = n ? `${Number(vals.z)}|${Number(vals.cx)}|${Number(vals.cy)}` : `fit${sheet.n}`;
      setQuery(vals, true);
    }, 350);
  }, [sheet.n]);
  const setView = (n: View) => moveTo({ z: n.z, cx: n.cx, cy: n.cy });
  const zoom = (k: number, X: number, Y: number) => setView(zoomAt(v, vp.w, vp.h, k, X, Y, fitZ * 0.5, 30));

  // pointer: pan / pinch; click = a pin, a wire, a label or a symbol under the pointer
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const downAt = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    downAt.current = { x: e.clientX, y: e.clientY };
  };
  // the hierarchy: the blocks on this sheet (each opens a sheet), their sheet pins
  const blocks = useMemo(() => (data.blocks ?? []).filter((b) => b.s === sheet.n && b.n !== null && data.sheets.some((s) => s.n === b.n)),
    [data, sheet.n]);
  // a camera write still pending from the last zoom / pan belongs to the old sheet: drop it (site review 6, S1)
  const openSheet = (n: number) => { window.clearTimeout(timer.current); setQuery({ sheet: n, z: null, cx: null, cy: null }); };
  const sheetPinAt = (x: number, y: number, tol: number) => {
    for (const b of blocks) for (const q of b.pins) if (Math.hypot(q.x - x, q.y - y) <= tol) return { b, q };
    return null;
  };
  const blockAt = (x: number, y: number, tol: number) => blocks.find((b) => inBlock(b, x, y, tol)) ?? null;
  // hover (a mouse over the sheet, no button down): a block -> pointer + outline; a sheet pin -> pointer
  const [hover, setHover] = useState("");
  const [focusB, setFocusB] = useState(-1);
  useEffect(() => { setHover(""); setFocusB(-1); }, [sheet.n]);
  // a block reached with Tab: brought into view if it is off screen
  const focusBlock = (i: number) => {
    setFocusB(i);
    const b = blocks[i];
    const [X0, Y0] = toScreen(v, vp.w, vp.h, b.x, b.y), [X1, Y1] = toScreen(v, vp.w, vp.h, b.x + b.w, b.y + b.h);
    if (Math.min(X0, X1) < 0 || Math.max(X0, X1) > vp.w || Math.min(Y0, Y1) < 0 || Math.max(Y0, Y1) > vp.h)
      moveTo({ z: v.z, cx: b.x + b.w / 2, cy: b.y + b.h / 2 });
  };
  const onMove = (e: React.PointerEvent) => {
    const p = ptrs.current, prev = p.get(e.pointerId);
    if (!prev) {
      if (e.pointerType === "touch") return;
      const rect = host.current!.getBoundingClientRect();
      const [x, y] = toBoard(v, vp.w, vp.h, e.clientX - rect.left, e.clientY - rect.top);
      const tol = Math.max(0.6, 6 / v.z);
      const sp = sheetPinAt(x, y, tol);
      const b = sp ? null : blockAt(x, y, tol / 2);
      setHover(sp ? `p:${blocks.indexOf(sp.b)}:${sp.b.pins.indexOf(sp.q)}` : b ? `b:${blocks.indexOf(b)}` : "");
      return;
    }
    const rect = host.current!.getBoundingClientRect();
    if (p.size === 1) { setView(panBy(v, e.clientX - prev.x, e.clientY - prev.y)); p.set(e.pointerId, { x: e.clientX, y: e.clientY }); }
    else if (p.size === 2) {
      const other = [...p.entries()].find(([k]) => k !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (d0 > 0) zoom(d1 / d0, (e.clientX + other.x) / 2 - rect.left, (e.clientY + other.y) / 2 - rect.top);
    }
  };
  const pcbNetOf = (ref: string, pin: string, schNet: string): string => {
    const q = parts?.get(ref)?.pins.find((x) => x.num === pin);
    return q?.net || schNet;
  };
  const onUp = (e: React.PointerEvent) => {
    const start = downAt.current;
    ptrs.current.delete(e.pointerId);
    downAt.current = null;
    if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) return;
    const rect = host.current!.getBoundingClientRect();
    const [x, y] = toBoard(v, vp.w, vp.h, e.clientX - rect.left, e.clientY - rect.top);
    const tol = Math.max(0.6, 6 / v.z);
    // a sheet pin (on a block's edge): its net
    const sp = sheetPinAt(x, y, tol);
    if (sp) { setQuery({ sheet: sheet.n, net: sp.q.net ? netForSch(sp.q.net) : null, part: null, pin: null }); return; }
    // a pin end
    for (const sy of data.symbols) {
      if (sy.s !== sheet.n) continue;
      for (const q of sy.pins) if (Math.hypot(q.x - x, q.y - y) <= tol && q.net) {
        setQuery({ sheet: sheet.n, part: sy.ref, net: pcbNetOf(sy.ref, q.num, q.net), pin: q.num }); return;
      }
    }
    // a wire or a label
    for (const w of data.wires) {
      if (w.s !== sheet.n || !w.net) continue;
      const [x0, y0, x1, y1] = w.pts, dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy;
      const t = L ? Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / L)) : 0;
      if (Math.hypot(x0 + t * dx - x, y0 + t * dy - y) <= tol) { setQuery({ sheet: sheet.n, net: netForSch(w.net), part: null, pin: null }); return; }
    }
    for (const lb of data.labels) if (lb.s === sheet.n && lb.net && Math.hypot(lb.x - x, lb.y - y) <= tol * 3) { setQuery({ sheet: sheet.n, net: netForSch(lb.net), part: null, pin: null }); return; }
    // a sheet block (its box, its name, its file name): open its sheet
    const blk = blockAt(x, y, tol / 2);
    if (blk) { openSheet(blk.n!); return; }
    // a symbol body (the smallest)
    let best: string | null = null, area = Infinity;
    for (const sy of data.symbols) {
      if (sy.s !== sheet.n) continue;
      const [x0, y0, x1, y1] = sy.bbox;
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && (x1 - x0) * (y1 - y0) < area) { area = (x1 - x0) * (y1 - y0); best = sy.ref; }
    }
    setQuery({ sheet: sheet.n, part: best, net: null, pin: null });
  };
  // a schematic net -> the PCB net of one of its pins (so Layers understands the link)
  const netForSch = (sn: string): string => {
    for (const sy of data.symbols) for (const q of sy.pins) if (q.net === sn) return pcbNetOf(sy.ref, q.num, sn);
    return sn;
  };
  const vRef = useRef({ v, vp, fitZ });
  vRef.current = { v, vp, fitZ };
  // for the smoke tests: a sheet point (mm) on screen, relative to the viewer
  (window as unknown as { __sch: unknown }).__sch = { screenOf: (x: number, y: number) => toScreen(v, vp.w, vp.h, x, y), sheet: sheet.n };
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const { v: cv, vp: cvp, fitZ: fz } = vRef.current;
      const n = zoomAt(cv, cvp.w, cvp.h, Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX - r.left, e.clientY - r.top, fz * 0.5, 30);
      moveTo({ z: n.z, cx: n.cx, cy: n.cy });
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [moveTo]);

  // search: the sheets' texts (references, values, labels, pin names ...)
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<SchData["texts"]>([]);
  const [miss, setMiss] = useState("");
  const doSearch = () => {
    const lo = q.trim().toLowerCase();
    setMiss("");
    if (!lo) { setHits([]); return; }
    const sy = data.symbols.find((s) => s.ref.toLowerCase() === lo);
    if (sy) { setQuery({ sheet: sy.s, part: sy.ref, net: null, pin: null, z: null, cx: null, cy: null }); zoomedFor.current = ""; setHits([]); return; }
    const found = data.texts.filter((t) => t.t.toLowerCase().includes(lo)).slice(0, 60);
    setHits(found);
    if (!found.length) setMiss(q.trim());      // the query: the message is made at render (in the language in use)
  };
  const goText = (t: SchData["texts"][number]) => {
    const z = fitZoom(o, vp.w, vp.h, 60, 40, 1);
    setQuery({ sheet: t.s, z: z.toFixed(2), cx: (t.x + t.w / 2).toFixed(2), cy: t.y.toFixed(2) });
  };

  const W = sheet.w * c.z, H = sheet.h * c.z;
  const symbols = data.symbols.filter((s) => s.s === sheet.n);
  const selSym = symbols.filter((s) => s.ref === selPart);
  const netWires = data.wires.filter((w) => w.s === sheet.n && schNets.has(w.net));
  const netPins = symbols.flatMap((s) => s.pins.filter((p) => schNets.has(p.net)));
  const netLabels = data.labels.filter((l) => l.s === sheet.n && schNets.has(l.net));
  const sheetsWithNet = new Set<number>();
  if (schNets.size) {
    for (const w of data.wires) if (schNets.has(w.net)) sheetsWithNet.add(w.s);
    for (const sy of data.symbols) if (sy.pins.some((p) => schNets.has(p.net))) sheetsWithNet.add(sy.s);
    for (const b of data.blocks ?? []) if (b.pins.some((p) => schNets.has(p.net))) sheetsWithNet.add(b.s);
  }
  const netSheetPins = blocks.flatMap((b) => b.pins.filter((p) => schNets.has(p.net)));
  // the blocks leading to the selected net (it is on their sheet or below)
  const below = (n: number, depth = 0): boolean => sheetsWithNet.has(n) ||
    (depth < 16 && (data.blocks ?? []).some((b) => b.s === n && b.n !== null && b.n !== n && below(b.n, depth + 1)));
  const netBlocks = schNets.size ? blocks.filter((b) => below(b.n!)) : [];
  const chain = sheetChain(data.sheets, sheet.n);
  const hotB = hover.startsWith("b:") ? blocks[Number(hover.slice(2))] : focusB >= 0 ? blocks[focusB] : undefined;
  const hotP = hover.startsWith("p:") ? (() => { const [, i, j] = hover.split(":"); return blocks[Number(i)]?.pins[Number(j)]; })() : undefined;
  const sw = (px: number, min: number) => Math.max(min, px / c.z);
  const part = selPart ? parts?.get(selPart) : undefined;
  const rb = selPart && refBoard ? refBoard(selPart) : null;
  // a sheet's name; the top sheet (KiCad's "/", the data's "root") in the language in use
  const sheetName = (s: { path: string; name: string }) => (s.path === "/" ? t("schematic:root") : s.name);

  return (
    <div className={`sch${leftOpen ? "" : " lc"}${rightOpen ? "" : " rc"}`} ref={box}>
      <aside className="lv-panel pl" aria-label={t("schematic:panel.label")}>
        <form className="lv-search" role="search" onSubmit={(e) => { e.preventDefault(); doSearch(); }}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("schematic:search.placeholder")} aria-label={t("schematic:search.label")} />
        </form>
        {miss && <p className="small error" role="status">{t("schematic:search.miss", { query: miss })}</p>}
        {hits.length > 0 && (
          <ul className="sch-hits small">{hits.map((hit, i) => (
            <li key={i}><button className="linklike" onClick={() => goText(hit)}>{hit.t}</button> <span className="muted">{(() => { const sh = data.sheets.find((s) => s.n === hit.s); return sh ? sheetName(sh) : undefined; })()}</span></li>
          ))}</ul>
        )}
        <fieldset>
          <legend>{t("schematic:panel.sheets")}</legend>
          <div className="lv-layers">
            {data.sheets.map((s) => (
              // the hierarchy as a tree: indented by depth, the sheet's own name (its path in the title)
              <button key={s.n} className={s.n === sheet.n ? "on" : ""} aria-pressed={s.n === sheet.n} title={s.path}
                      style={{ paddingLeft: 6 + 12 * (sheetChain(data.sheets, s.n).length - 1) }}
                      onClick={() => openSheet(s.n)}>
                {sheetName(s)}
                {sheetsWithNet.has(s.n) && <span className="avail" title={t("schematic:sheet.hasNet")}>&#x25CF;</span>}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="seg">
          <button onClick={() => zoom(1.4, vp.w / 2, vp.h / 2)} aria-label={t("viewer:zoom.in")}>+</button>
          <button onClick={() => zoom(1 / 1.4, vp.w / 2, vp.h / 2)} aria-label={t("viewer:zoom.out")}>-</button>
          <button onClick={() => moveTo(null)}>{t("viewer:zoom.fit")}</button>
        </div>
        {pdf && <p className="small"><a href={dataUrl(pdf)} target="_blank" rel="noopener">{t("schematic:pdf")}</a></p>}
        <p className="small muted keys">{t("schematic:keys")}</p>
      </aside>
      <PanelFold side="l" name={t("schematic:panel.sheets")} inSentence={t("schematic:panel.sheetsInSentence")} open={leftOpen} onToggle={toggleLeft} />
      <div className={`lv-view sch-view${hotB || hotP ? " sch-hot" : ""}`} ref={host} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={(e) => { ptrs.current.delete(e.pointerId); downAt.current = null; }} onPointerLeave={() => setHover("")}
           onScroll={(e) => { e.currentTarget.scrollTop = 0; e.currentTarget.scrollLeft = 0; }} role="application"
           aria-label={t("schematic:sheet.label", { sheet: sheetName(sheet) })}>
        <div className="lv-stage sch-stage" style={{ width: W, height: H, transform: cssMatrix(v, vp.w, vp.h) }}>
          <img src={dataUrl(sheet.svg)} alt={t("schematic:sheet.label", { sheet: sheetName(sheet) })} draggable={false} />
          <svg viewBox={`0 0 ${sheet.w} ${sheet.h}`} className="sch-over">
            {netBlocks.map((b) => <rect key={`n${b.n}`} x={b.x} y={b.y} width={b.w} height={b.h} className="sch-netblock" style={{ strokeWidth: sw(2, 0.3), strokeDasharray: `${sw(6, 1)} ${sw(4, 0.7)}` }} />)}
            {netWires.map((w, i) => <line key={i} x1={w.pts[0]} y1={w.pts[1]} x2={w.pts[2]} y2={w.pts[3]} className="sch-net" style={{ strokeWidth: Math.max(0.45, 3 / c.z) }} />)}
            {netPins.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={Math.max(0.9, 4 / c.z)} className="sch-pin" />)}
            {netSheetPins.map((p, i) => <circle key={`sp${i}`} cx={p.x} cy={p.y} r={Math.max(0.9, 4 / c.z)} className="sch-pin" />)}
            {netLabels.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={Math.max(1.6, 6 / c.z)} className="sch-pin" />)}
            {selSym.map((s) => <rect key={s.unit} x={s.bbox[0] - 1} y={s.bbox[1] - 1} width={s.bbox[2] - s.bbox[0] + 2} height={s.bbox[3] - s.bbox[1] + 2} className="sch-sel" />)}
            {/* the blocks: invisible until hovered / focused; focusable (Tab, then Enter or Space opens the sheet) */}
            {blocks.map((b, i) => (
              <rect key={`b${b.n}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={sw(3, 0.4)}
                    className={`sch-block${b === hotB ? " on" : ""}`} style={{ strokeWidth: sw(2.5, 0.35) }}
                    tabIndex={0} role="link" aria-label={t("schematic:block.open", { sheet: b.name })}
                    onFocus={() => focusBlock(i)} onBlur={() => setFocusB(-1)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSheet(b.n!); } }} />
            ))}
            {hotP && <circle cx={hotP.x} cy={hotP.y} r={sw(7, 1.2)} className="sch-block on" style={{ strokeWidth: sw(2, 0.3) }} />}
          </svg>
        </div>
        {chain.length > 1 && (
          <nav className="sch-crumbs" aria-label={t("schematic:crumbs")} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}
               onPointerMove={(e) => { e.stopPropagation(); setHover(""); }}>
            {chain.map((s, i) => (
              <span key={s.n}>
                {i > 0 && <span className="sep" aria-hidden="true">&rsaquo;</span>}
                {i < chain.length - 1
                  ? <button className="linklike" onClick={() => openSheet(s.n)}>{sheetName(s)}</button>
                  : <span aria-current="page">{sheetName(s)}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="lv-info">{hotB ? t("schematic:info.block", { sheet: hotB.name })
          : hotP ? <>{t("schematic:info.sheetPin", { pin: hotP.name })}{hotP.net ? <> &middot; {hotP.net}</> : null}</>
          : t("schematic:info.sheet", { sheet: sheet.path === "/" ? t("schematic:root") : sheet.path,
            count: t("schematic:count.sheets", { count: data.sheets.length }) })}</div>
      </div>
      <aside className="lv-sel pr" aria-label={t("viewer:panel.selection")} aria-live="polite">
        {!selPart && !netParam && <p className="small muted">{t("schematic:hint")}</p>}
        {netParam && (
          <section>
            <h3>{t("viewer:net.title", { net: netParam })}</h3>
            {[...schNets].some((n) => n !== netParam) && <p className="small muted">{t("schematic:net.schNames", { names: listComma([...schNets]) })}</p>}
            <p className="small">{(() => {
              const wires = t("schematic:count.wires", { count: netWires.length }), pins = t("schematic:count.pins", { count: netPins.length });
              return sheetsWithNet.size > 0
                ? t("schematic:net.hereAndSheets", { wires, pins,
                  sheets: listComma([...sheetsWithNet].map((n) => { const sh = data.sheets.find((s) => s.n === n); return sh ? sheetName(sh) : ""; })) })
                : t("schematic:net.here", { wires, pins });
            })()}</p>
            {m && <p className="small"><a href={boardHref(m.id, "layers", { net: netParam })}>{t("viewer:link.layers")}</a>{" · "}
              <a href={boardHref(m.id, "3d", { stack: "1", net: netParam })}>{t("viewer:link.stack")}</a></p>}
          </section>
        )}
        {selPart && (
          <section>
            <h3>{selPart} <span className="muted">{part?.value ?? symbols.find((s) => s.ref === selPart)?.value ?? ""}</span></h3>
            {part && <table className="facts small"><tbody>
              {part.mpn && <tr><th>{t("viewer:part.mpn")}</th><td>{part.mpn}{part.manufacturer ? ` (${part.manufacturer})` : ""}</td></tr>}
              {part.replacement_mpn && <tr><th>{t("viewer:part.replacement")}</th><td>{part.replacement_mpn}</td></tr>}
              {part.description && <tr><th>{t("viewer:part.description")}</th><td lang="en">{part.description}</td></tr>}
            </tbody></table>}
            <p className="small">
              {m && <><a href={boardHref(m.id, "layers", { part: selPart })}>{t("viewer:link.layers")}</a>{" · "}<a href={boardHref(m.id, "3d", { part: selPart })}>{t("viewer:link.3d")}</a></>}
              {rb && <><a href={boardHref(rb.board, "layers", { part: rb.ref })}>{t("schematic:pair.inLayers", { ref: rb.ref, board: rb.board })}</a>{" · "}
                <a href={boardHref(rb.board, "schematic", { part: rb.ref })}>{t("schematic:pair.ownSchematic")}</a></>}
            </p>
            <table className="pins small"><thead><tr><th>{t("viewer:pins.pin")}</th><th>{t("viewer:pins.name")}</th><th>{t("viewer:pins.net")}</th></tr></thead><tbody>
              {(symbols.find((s) => s.ref === selPart && selPinQ && s.pins.some((x) => x.num === selPinQ)) ?? symbols.find((s) => s.ref === selPart) ??
                data.symbols.find((s) => s.ref === selPart))?.pins.map((p) => (
                <tr key={p.num + p.x}><td>{p.num}</td><td>{pinName(p.name)}</td>
                  <td><button className="linklike" onClick={() => setQuery({ sheet: sheet.n, net: pcbNetOf(selPart, p.num, p.net) || null, pin: p.num })}>{p.net || "-"}</button></td></tr>
              ))}
            </tbody></table>
          </section>
        )}
        {(selPart || netParam) && <p><button onClick={() => setQuery({ sheet: sheet.n, net: null, part: null, pin: null })}>{t("viewer:sel.clear")}</button></p>}
      </aside>
      <PanelFold side="r" name={t("viewer:panel.selection")} inSentence={t("viewer:panel.selectionInSentence")} open={rightOpen} onToggle={toggleRight} />
      <FullscreenButton fs={fs} />
    </div>
  );
}
