// The Boardview tab (docs/SITE.md, "React Boardview"; the owner, 2026-12-14: a React view of the site, no separate
// page). Data: boards/<B>/boardview/boardview.json (tools/site_boardview.py: tools/boardview.py's own reading of the
// built board, the model the .brd is written from), loaded with this code only when the tab opens. Drawn on one 2D
// canvas (the largest board: ~320 pads, ~150 vias, ~80 parts; Path2D per pad, cached) through the site's view
// transform (src/viewxf.ts: side, rotation, flips), every hit test through its exact inverse.
// What the old boardview page had, all of it: top / bottom (the bottom seen from below, mirrored), the real pad
// shapes, part bodies (Fab, else courtyard), vias; click a pad or via -> its net on both sides (the other side's pads
// as dashed rings); click a part -> value, order code, replacement, description, footprint, pins; search by part or
// net (Enter; several nets -> a list); vias / other side / labels switches; part labels and pin numbers by zoom;
// rotate 90 / flip / free rotation / reset; fit; full screen; the colour key; hover tooltips; keys Space, 0, r / R,
// h / v, F, Esc. Added: pin names (parts.json, when there), MPN / value search, arrows and + / - , / to search,
// pinch zoom and tap on phones, double click zooms, "zoom to it", links to the part / net in the other tabs.
// URL state (src/router.ts, as the other tabs): side, rot, fh, fv (shared with Layers), net, part, pin (a clicked
// pad: net + part + pin), z / cx / cy (Layers' frame: board-frame mm, px per mm), vias=0, other=0, labels=0. Links
// made with the old page's own values (side=B / side=T) open the same side. The side panels collapse
// (src/components/Panels.tsx, kinds boardview-left / boardview-right) and the viewer goes full screen
// (src/components/Fullscreen.tsx; F), docs/SITE.md section 29. The stage stays dark in both themes (the site's
// viewers), the panels follow the theme.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson } from "../data";
import { boardHref, setQuery } from "../router";
import { pinName } from "../pinname";
import { fitZoom, linear, orientOf, panBy, toBoard, toScreen, zoomAt, type Orient, type View } from "../viewxf";
import { PanelFold, usePanel } from "./Panels";
import { FullscreenButton, isTyping, useFullscreen } from "./Fullscreen";
import { listComma, rich, t, useT } from "../i18n";
import "./Boardview.css";

type Side = "T" | "B";
type Box = [number, number, number, number];
// [part, num, x, y, side, shape, w, h, angle, rratio, poly, net, tht] (tools/site_boardview.py PAD_FIELDS)
type PadRow = [number, string, number, number, "T" | "B" | "*", string, number, number, number, number, number[][][], number, number];
// [x, y, d, drill, net, side]
type ViaRow = [number, number, number, number, number, "T" | "B" | "*" | "-"];
interface BvPart {
  ref: string; side: Side; tht: boolean; value: string; mpn: string; mfr: string; rmpn: string; rmfr: string; desc: string;
  fp: string; dnp: boolean; body: number[][][]; bb: Box;
}
export interface BvData {
  format: string; board: string; origin_brd_mm: [number, number]; files: { brd: string; d356: string };
  counts: { parts: number; pins: number; nets: number; vias: number };
  nets: string[]; loops: number[][][]; pads: PadRow[]; vias: ViaRow[]; parts: BvPart[];
}

// the stage's colours (as the old page: the board's colours do not change with the theme)
const C = {
  board: "#0f3321", edge: "#9fd8ae", padT: "#d1a84b", padB: "#5d9be0", gnd: "#7d828c", nc: "#4a4e55", sel: "#ff47d6",
  via: "#a7b0ba", ghost: "#8b94a3", acc: "#ffd24a", body: "#c9ced6",
};
const PAD = 30;            // the fit's margin, px
const ZMAX = 2000;         // px per mm
const natcmp = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });
/** A side's word (a part's side row, the flip button), in the language in use. */
const sideName = (s: Side) => (s === "T" ? t("viewer:side.top") : t("viewer:side.bottom"));
function num(q: URLSearchParams, k: string): number | null {
  const v = q.get(k);
  if (v === null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

// ------------------------------------------------------------------------------------------------ the board model
interface Model {
  d: BvData;
  board: Path2D;                // the outline loops (even-odd)
  padPath: Path2D[];            // world (KiCad mm) paths
  bodyPath: Path2D[];
  bb: Box;                      // the outline's box
  netPads: number[][];
  netVias: number[][];
  partPads: number[][];
  netBox: (Box | null)[];
  refIx: Map<string, number>;
  netIx: Map<string, number>;
  gnd: number;
}

function padLocal(p: PadRow): Path2D {
  const [, , , , , shape, w, h, , rr, poly] = p;
  const path = new Path2D();
  const anchor = shape.startsWith("custom") ? shape.slice(7) : shape;
  if (anchor === "poly") { /* a chamfered pad: its outline is the polygon below */ }
  else if (anchor === "circle") path.arc(0, 0, w / 2, 0, 2 * Math.PI);
  else if (anchor === "oval" || anchor === "roundrect") {
    const r = anchor === "oval" ? Math.min(w, h) / 2 : rr * Math.min(w, h);
    if (path.roundRect) path.roundRect(-w / 2, -h / 2, w, h, r); else path.rect(-w / 2, -h / 2, w, h);
  } else path.rect(-w / 2, -h / 2, w, h);
  for (const pl of poly ?? []) {
    path.moveTo(pl[0][0], pl[0][1]);
    for (let i = 1; i < pl.length; i++) path.lineTo(pl[i][0], pl[i][1]);
    path.closePath();
  }
  return path;
}

function grow(b: Box, x0: number, y0: number, x1: number, y1: number): Box {
  return [Math.min(b[0], x0), Math.min(b[1], y0), Math.max(b[2], x1), Math.max(b[3], y1)];
}

function buildModel(d: BvData): Model {
  const board = new Path2D();
  let bb: Box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const l of d.loops) {
    board.moveTo(l[0][0], l[0][1]);
    for (const [x, y] of l) { board.lineTo(x, y); bb = grow(bb, x, y, x, y); }
    board.closePath();
  }
  const padPath = d.pads.map((p) => {
    const w = new Path2D();
    w.addPath(padLocal(p), new DOMMatrix().translateSelf(p[2], p[3]).rotateSelf(-p[8]));
    return w;
  });
  const bodyPath = d.parts.map((pt) => {
    const b = new Path2D();
    if (pt.body.length) for (const pl of pt.body) { b.moveTo(pl[0][0], pl[0][1]); for (const [x, y] of pl) b.lineTo(x, y); }
    else b.rect(pt.bb[0], pt.bb[1], pt.bb[2] - pt.bb[0], pt.bb[3] - pt.bb[1]);
    return b;
  });
  const netPads: number[][] = d.nets.map(() => []), netVias: number[][] = d.nets.map(() => []);
  const partPads: number[][] = d.parts.map(() => []);
  const netBox: (Box | null)[] = d.nets.map(() => null);
  const at = (n: number, x0: number, y0: number, x1: number, y1: number) => {
    netBox[n] = grow(netBox[n] ?? [Infinity, Infinity, -Infinity, -Infinity], x0, y0, x1, y1);
  };
  d.pads.forEach((p, i) => {
    partPads[p[0]].push(i);
    if (p[11] >= 0) {
      netPads[p[11]].push(i);
      const r = Math.hypot(p[6], p[7]) / 2;
      at(p[11], p[2] - r, p[3] - r, p[2] + r, p[3] + r);
    }
  });
  d.vias.forEach((v, i) => {
    if (v[4] >= 0) { netVias[v[4]].push(i); at(v[4], v[0] - v[2] / 2, v[1] - v[2] / 2, v[0] + v[2] / 2, v[1] + v[2] / 2); }
  });
  return {
    d, board, padPath, bodyPath, bb, netPads, netVias, partPads, netBox,
    refIx: new Map(d.parts.map((p, i) => [p.ref, i])), netIx: new Map(d.nets.map((n, i) => [n, i])), gnd: d.nets.indexOf("GND"),
  };
}

// ------------------------------------------------------------------------------------------------ drawing
interface DrawState {
  v: View; vw: number; vh: number; dpr: number; side: Side;
  selNet: number; selPart: number; selPad: number; hov: Hit | null;
  showVias: boolean; ghost: boolean; labels: boolean;
}
type Hit = { k: "pad" | "via" | "part"; i: number };

const vis = (s: string, side: Side) => s === "*" || s === side;

function draw(ctx: CanvasRenderingContext2D, M: Model, s: DrawState) {
  const { v, vw, vh, dpr, side } = s;
  const P = M.d.pads, V = M.d.vias, PT = M.d.parts;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const [a, b, c, d] = linear(v), k = v.z * dpr;
  ctx.setTransform(a * k, b * k, c * k, d * k, (vw / 2 - v.z * (a * v.cx + c * v.cy)) * dpr, (vh / 2 - v.z * (b * v.cx + d * v.cy)) * dpr);
  const px = 1 / v.z;
  ctx.lineJoin = "round";
  // the board
  ctx.fillStyle = C.board;
  ctx.fill(M.board, "evenodd");
  ctx.lineWidth = 1.5 * px;
  ctx.strokeStyle = C.edge;
  ctx.stroke(M.board);
  const net = s.selNet;
  // the other side, faint
  if (s.ghost) {
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = px;
    ctx.strokeStyle = C.ghost;
    PT.forEach((pt, i) => { if (pt.side !== side) ctx.stroke(M.bodyPath[i]); });
    P.forEach((p, i) => {
      if (vis(p[4], side)) return;
      ctx.fillStyle = net >= 0 && p[11] === net ? C.sel : C.ghost;
      ctx.fill(M.padPath[i]);
    });
    ctx.globalAlpha = 1;
  }
  // the selected net's pads on the other side: dashed rings, so they are not missed (also with "other side" off)
  if (net >= 0) {
    ctx.lineWidth = 2 * px;
    ctx.strokeStyle = C.sel;
    ctx.setLineDash([3 * px, 2 * px]);
    for (const i of M.netPads[net]) if (!vis(P[i][4], side)) ctx.stroke(M.padPath[i]);
    ctx.setLineDash([]);
  }
  // vias (through: both sides; a blind one on its side)
  if (s.showVias) {
    for (const vv of V) {
      if (!vis(vv[5], side)) continue;
      const on = net >= 0 && vv[4] === net;
      ctx.beginPath();
      ctx.arc(vv[0], vv[1], vv[2] / 2, 0, 2 * Math.PI);
      ctx.fillStyle = on ? C.sel : C.via;
      ctx.globalAlpha = on ? 1 : 0.45;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(vv[0], vv[1], vv[3] / 2, 0, 2 * Math.PI);
      ctx.fillStyle = "#000";
      ctx.fill();
    }
  }
  // this side: bodies, pads
  PT.forEach((pt, i) => {
    if (pt.side !== side) return;
    const on = i === s.selPart;
    ctx.lineWidth = px * (on ? 2.2 : 1);
    ctx.strokeStyle = on ? C.acc : C.body;
    ctx.stroke(M.bodyPath[i]);
  });
  P.forEach((p, i) => {
    if (!vis(p[4], side)) return;
    ctx.fillStyle = net >= 0 && p[11] === net ? C.sel : p[11] < 0 ? C.nc : p[11] === M.gnd ? C.gnd : side === "T" ? C.padT : C.padB;
    ctx.fill(M.padPath[i]);
    if (p[12]) {
      ctx.beginPath();
      ctx.arc(p[2], p[3], Math.min(p[6], p[7]) * 0.22, 0, 2 * Math.PI);
      ctx.fillStyle = "#000";
      ctx.fill();
    }
    if (p[0] === s.selPart) {
      ctx.lineWidth = 1.5 * px;
      ctx.strokeStyle = C.acc;
      ctx.stroke(M.padPath[i]);
    }
  });
  // the clicked pad (part + pin in the URL) and the pad under the pointer
  for (const [i, col] of [[s.selPad, C.acc], [s.hov?.k === "pad" ? s.hov.i : -1, "#fff"]] as [number, string][]) {
    if (i < 0) continue;
    ctx.lineWidth = 2 * px;
    ctx.strokeStyle = col;
    if (!vis(P[i][4], side)) ctx.setLineDash([3 * px, 2 * px]);
    ctx.stroke(M.padPath[i]);
    ctx.setLineDash([]);
  }
  if (s.hov?.k === "via") {
    const vv = V[s.hov.i];
    ctx.beginPath();
    ctx.arc(vv[0], vv[1], vv[2] / 2, 0, 2 * Math.PI);
    ctx.lineWidth = 2 * px;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
  }
  // text in screen space (never mirrored)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!s.labels) return;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const S = (x: number, y: number) => toScreen(v, vw, vh, x, y);
  PT.forEach((pt, i) => {
    if (pt.side !== side) return;
    const [x0, y0, x1, y1] = pt.bb, q = [S(x0, y0), S(x1, y0), S(x1, y1), S(x0, y1)];
    const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]);
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (Math.max(...xs) < 0 || Math.min(...xs) > vw || Math.max(...ys) < 0 || Math.min(...ys) > vh) return;
    const vert = h > w * 1.4, len = Math.max(pt.ref.length, 2);
    const fs = Math.min(26, ((vert ? h : w) / len) * 1.25, (vert ? w : h) * 0.55);
    if (fs < 7) return;
    ctx.save();
    ctx.translate(...S((x0 + x1) / 2, (y0 + y1) / 2));
    if (vert) ctx.rotate(-Math.PI / 2);
    ctx.font = `600 ${fs}px system-ui,sans-serif`;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#000a";
    ctx.strokeText(pt.ref, 0, 0);
    ctx.fillStyle = i === s.selPart ? C.acc : "#fff";
    ctx.fillText(pt.ref, 0, 0);
    ctx.restore();
  });
  // pin numbers once the pads are big enough
  ctx.fillStyle = "#000";
  for (const p of P) {
    if (!vis(p[4], side)) continue;
    const dd = Math.min(p[6], p[7]) * v.z;
    if (dd < 16) continue;
    const [X, Y] = S(p[2], p[3]);
    if (X < -20 || X > vw + 20 || Y < -20 || Y > vh + 20) continue;
    ctx.font = `${Math.min(dd * 0.42, 14 + dd * 0.05)}px system-ui,sans-serif`;
    ctx.fillText(p[1], X, Y);
  }
}

let hitCtx: CanvasRenderingContext2D | null = null;
function hitTest(M: Model, s: DrawState, X: number, Y: number): Hit | null {
  hitCtx ??= document.createElement("canvas").getContext("2d");
  const [x, y] = toBoard(s.v, s.vw, s.vh, X, Y), slop = 3 / s.v.z;
  const P = M.d.pads, V = M.d.vias;
  for (let i = P.length - 1; i >= 0; i--) if (vis(P[i][4], s.side) && hitCtx!.isPointInPath(M.padPath[i], x, y)) return { k: "pad", i };
  if (s.showVias) for (let i = V.length - 1; i >= 0; i--)
    if (vis(V[i][5], s.side) && Math.hypot(x - V[i][0], y - V[i][1]) <= V[i][2] / 2 + slop) return { k: "via", i };
  let best = -1, area = Infinity;
  M.d.parts.forEach((pt, i) => {
    if (pt.side !== s.side) return;
    const [x0, y0, x1, y1] = pt.bb;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && (x1 - x0) * (y1 - y0) < area) { area = (x1 - x0) * (y1 - y0); best = i; }
  });
  return best >= 0 ? { k: "part", i: best } : null;
}

// ------------------------------------------------------------------------------------------------ the tab
export default function Boardview({ m, query }: { m: BoardMeta; query: URLSearchParams }) {
  const f = m.files.boardview_json;
  const [model, setModel] = useState<Model | null>(null);
  const [parts, setParts] = useState<Map<string, Part> | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (!f) return;
    let live = true;
    loadJson<BvData>(f.src).then((d) => live && setModel(buildModel(d)), (e: Error) => live && setErr(e.message));
    // the pin names (optional: the boardview works without them)
    loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`).then((p) => live && setParts(new Map(p.parts.map((x) => [x.ref, x]))),
      () => undefined);
    return () => { live = false; };
  }, [f, m.id]);
  if (!f) return <p>{t("boardview:noData")}</p>;
  if (err) return <p className="error">{err}</p>;
  if (!model) return <p className="muted">{t("board:loading.boardview")}</p>;
  return <BvView key={m.id} m={m} M={model} parts={parts} query={query} />;
}

type Found = { kind: "list"; q: string; nets: number[] } | { kind: "none"; q: string } | null;

function BvView({ m, M, parts, query }: { m: BoardMeta; M: Model; parts: Map<string, Part> | null; query: URLSearchParams }) {
  const { lang } = useT();
  const d = M.d;
  // ---- the URL state
  const sideQ = query.get("side");
  const o0 = orientOf(query);
  const bottom = sideQ === "bottom" || sideQ === "B";
  const orient: Orient & { flipH: boolean; flipV: boolean; bottom: boolean } = { ...o0, sd: bottom ? -1 : 1, bottom };
  const side: Side = bottom ? "B" : "T";
  const transformed = orient.rot !== 0 || orient.flipH || orient.flipV;
  // links made with the old boardview page's own side values (side=B / side=T): the site's
  useEffect(() => {
    if (sideQ === "B" || sideQ === "T") setQuery({ side: sideQ === "B" ? "bottom" : null }, true);
  }, [sideQ]);
  const showVias = query.get("vias") !== "0", ghost = query.get("other") !== "0", labels = query.get("labels") !== "0";
  const netQ = query.get("net"), partQ = query.get("part"), pinQ = query.get("pin");
  const selNet = netQ !== null ? M.netIx.get(netQ) ?? -1 : -1;
  const selPartIx = partQ !== null ? M.refIx.get(partQ) ?? -1 : -1;
  const selPad = selPartIx >= 0 && pinQ !== null ? M.partPads[selPartIx].find((i) => d.pads[i][1] === pinQ) ?? -1 : -1;
  // a clicked pad shows its net; the part is highlighted when it is the selection itself (no net)
  const partShown = selNet >= 0 ? -1 : selPartIx;
  const [ox, oy] = m.frame.origin_kicad_mm;

  // ---- the viewer box, panels, full screen
  const box = useRef<HTMLDivElement>(null);
  const fs = useFullscreen(box);
  const [leftOpen, toggleLeft] = usePanel("boardview-left", fs.active);
  const [rightOpen, toggleRight] = usePanel("boardview-right", fs.active);
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const tipEl = useRef<HTMLDivElement>(null);
  const vp = useRef({ w: 800, h: 600, dpr: 1 });

  // ---- the camera: local (a ref: pan / zoom only redraw), written to the URL after a pause (Layers' frame)
  const urlKey = `${query.get("z")}|${query.get("cx")}|${query.get("cy")}`;
  const urlCam = useMemo(() => {
    const z = num(query, "z"), cx = num(query, "cx"), cy = num(query, "cy");
    return z && z > 0 && cx !== null && cy !== null ? { z, cx: cx + ox, cy: cy + oy } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKey, ox, oy]);
  const cam = useRef<{ z: number; cx: number; cy: number } | null>(urlCam);
  const lastUrl = useRef(urlKey);
  const timer = useRef(0);
  const st = useRef<DrawState | null>(null);
  const hov = useRef<Hit | null>(null);
  const fitOf = (o: Orient, b: Box = M.bb) => {
    const w = Math.max(vp.current.w - 2 * PAD, 40), h = Math.max(vp.current.h - 2 * PAD, 40);
    return { z: Math.min(ZMAX, fitZoom(o, w, h, Math.max(b[2] - b[0], 1e-3), Math.max(b[3] - b[1], 1e-3), 1)), cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2 };
  };
  const viewNow = (): View => {
    const c = cam.current ?? fitOf(orient);
    return { z: c.z, cx: c.cx, cy: c.cy, rot: orient.rot, sd: orient.sd, fh: orient.fh, fv: orient.fv };
  };
  // the state the canvas draws (refreshed every render; pan / zoom / hover change the refs only)
  const frame = useRef(0), draws = useRef(0);
  const paint = useCallback(() => {
    frame.current = 0;
    const c = cv.current, s = st.current;
    if (!c || !s) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    draw(ctx, M, { ...s, v: viewNowRef.current(), hov: hov.current });
    draws.current++;
  }, [M]);
  const viewNowRef = useRef(viewNow);
  viewNowRef.current = viewNow;
  const redraw = useCallback(() => { if (!frame.current) frame.current = requestAnimationFrame(paint); }, [paint]);
  // ---- size: the canvas follows its box (and the fit, until the user moves the view)
  useEffect(() => {
    const el = host.current, c = cv.current;
    if (!el || !c) return;
    const size = () => {
      const dpr = window.devicePixelRatio || 1, w = el.clientWidth, h = el.clientHeight;
      vp.current = { w, h, dpr };
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      if (st.current) { st.current.vw = w; st.current.vh = h; st.current.dpr = dpr; }
      cancelAnimationFrame(frame.current);
      paint();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    window.addEventListener("resize", size);
    size();
    return () => { ro.disconnect(); window.removeEventListener("resize", size); };
  }, [paint]);

  st.current = { v: viewNow(), vw: vp.current.w, vh: vp.current.h, dpr: vp.current.dpr, side, selNet, selPart: partShown, selPad, hov: hov.current,
    showVias, ghost, labels };
  useEffect(() => { redraw(); });
  useEffect(() => () => { cancelAnimationFrame(frame.current); window.clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (urlKey !== lastUrl.current) { lastUrl.current = urlKey; cam.current = urlCam; redraw(); }
  }, [urlKey, urlCam, redraw]);

  const moveTo = useCallback((n: { z: number; cx: number; cy: number } | null) => {
    cam.current = n;
    redraw();
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const vals = n ? { z: n.z.toFixed(2), cx: (n.cx - ox).toFixed(3), cy: (n.cy - oy).toFixed(3) } : { z: null, cx: null, cy: null };
      lastUrl.current = n ? `${vals.z}|${vals.cx}|${vals.cy}` : "null|null|null";
      setQuery(vals, true);
    }, 350);
  }, [redraw, ox, oy]);
  const setView = (n: View) => moveTo({ z: n.z, cx: n.cx, cy: n.cy });
  const zoom = (k: number, X: number, Y: number) => {
    const v = viewNow();
    setView(zoomAt(v, vp.current.w, vp.current.h, k, X, Y, fitOf(orient).z * 0.25, ZMAX));
  };
  // a camera for a box (the selection), written with the selection itself (one history entry)
  const camFor = (b: Box, o: Orient, k: number) => {
    const g = Math.max(b[2] - b[0], b[3] - b[1]) * k + 1;
    const n = fitOf(o, [b[0] - g, b[1] - g, b[2] + g, b[3] + g]);
    window.clearTimeout(timer.current);
    cam.current = n;
    const vals = { z: n.z.toFixed(2), cx: (n.cx - ox).toFixed(3), cy: (n.cy - oy).toFixed(3) };
    lastUrl.current = `${vals.z}|${vals.cx}|${vals.cy}`;
    return vals;
  };
  const goPart = (i: number) => {
    const pt = d.parts[i], o = { ...orient, sd: (pt.side === "B" ? -1 : 1) as 1 | -1 };
    setFound(null);
    setQuery({ part: pt.ref, net: null, pin: null, side: pt.side === "B" ? "bottom" : null, ...camFor(pt.bb, o, 1.5) });
  };
  const zoomTo = (b: Box, g = 0.3) => setQuery(camFor(b, orient, g), true);
  // a part coming in by the URL with no camera (a link, the Layers tab): zoom to it when the tab opens, on its side
  // unless the link names one (a part clicked here keeps the view, as the old page did)
  useEffect(() => {
    if (selPartIx < 0 || urlCam) return;
    const pt = d.parts[selPartIx];
    const sd = sideQ === null && pt.side === "B" ? -1 : orient.sd;
    const vals = camFor(pt.bb, { ...orient, sd }, 1.5);
    setQuery({ ...vals, side: sd === -1 ? "bottom" : sideQ === "T" ? null : sideQ }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- selection
  const [found, setFound] = useState<Found>(null);
  const select = (h: Hit | null) => {
    setFound(null);
    if (!h) { setQuery({ net: null, part: null, pin: null }); return; }
    if (h.k === "pad") {
      const p = d.pads[h.i];
      setQuery({ net: p[11] >= 0 ? d.nets[p[11]] : null, part: d.parts[p[0]].ref, pin: p[1] });
    } else if (h.k === "via") setQuery({ net: d.vias[h.i][4] >= 0 ? d.nets[d.vias[h.i][4]] : null, part: null, pin: null });
    else setQuery({ part: d.parts[h.i].ref, net: null, pin: null });
  };
  const pickNet = (n: number) => { setFound(null); setQuery({ net: d.nets[n], part: null, pin: null }); };
  const clear = () => { setFound(null); setQuery({ net: null, part: null, pin: null }); };
  const pinNameOf = (ref: string, n: string) => pinName(parts?.get(ref)?.pins.find((q) => q.num === n)?.name);
  const describe = (h: Hit | null): string => {
    if (!h) return "";
    if (h.k === "pad") {
      const p = d.pads[h.i], ref = d.parts[p[0]].ref, nm = pinNameOf(ref, p[1]);
      return `${ref}.${p[1]}${nm ? ` (${nm})` : ""}  ${p[11] >= 0 ? d.nets[p[11]] : t("viewer:noNet")}`;
    }
    if (h.k === "via") return t("boardview:tip.via", { net: d.vias[h.i][4] >= 0 ? d.nets[d.vias[h.i][4]] : t("viewer:noNet") });
    const pt = d.parts[h.i];
    return `${pt.ref}  ${pt.value || ""}`;
  };
  const hitAt = (X: number, Y: number) => (st.current ? hitTest(M, { ...st.current, v: viewNow() }, X, Y) : null);

  // ---- pointer: pan (drag), pinch, click / tap, hover
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gest = useRef<{ x: number; y: number; moved: boolean; multi: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const local = (e: { clientX: number; clientY: number }) => {
    const r = host.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const tip = (text: string, X = 0, Y = 0) => {
    const t = tipEl.current;
    if (!t) return;
    if (!text) { t.style.display = "none"; return; }
    t.textContent = text;
    t.style.display = "block";
    t.style.left = `${Math.min(X + 14, Math.max(0, vp.current.w - t.offsetWidth - 4))}px`;
    t.style.top = `${Y + 14 + 24 > vp.current.h ? Y - 30 : Y + 14}px`;
  };
  const hoverRaf = useRef(0);
  // the tooltip's text is made on hover: a language switch hides it (the next hover makes it again)
  useEffect(() => tip(""), [lang]);   // eslint-disable-line react-hooks/exhaustive-deps
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* a synthetic pointer (tests) */ }
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.current.size === 1) gest.current = { x: e.clientX, y: e.clientY, moved: false, multi: false };
    else if (gest.current) gest.current.multi = true;
    tip("");
  };
  const onMove = (e: React.PointerEvent) => {
    const [X, Y] = local(e);
    const p = ptrs.current, prev = p.get(e.pointerId);
    if (!prev) {
      if (e.pointerType === "touch") return;
      cancelAnimationFrame(hoverRaf.current);
      hoverRaf.current = requestAnimationFrame(() => {
        const h = hitAt(X, Y);
        const show = h && h.k !== "part" ? h : null;
        if ((show?.k ?? "") + (show?.i ?? "") !== (hov.current?.k ?? "") + (hov.current?.i ?? "")) { hov.current = show; redraw(); }
        tip(describe(h), X, Y);
      });
      return;
    }
    const g = gest.current;
    if (p.size === 1 && g) {
      if (!g.moved && Math.abs(e.clientX - g.x) + Math.abs(e.clientY - g.y) > 3) {
        g.moved = true;
        setDragging(true);
        setView(panBy(viewNow(), e.clientX - g.x, e.clientY - g.y));
      } else if (g.moved) setView(panBy(viewNow(), e.clientX - prev.x, e.clientY - prev.y));
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
    } else if (p.size === 2) {
      const other = [...p.entries()].find(([k]) => k !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      const r = host.current!.getBoundingClientRect();
      const mx0 = (prev.x + other.x) / 2, my0 = (prev.y + other.y) / 2, mx1 = (e.clientX + other.x) / 2, my1 = (e.clientY + other.y) / 2;
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      let v = panBy(viewNow(), mx1 - mx0, my1 - my0);
      if (d0 > 0) v = zoomAt(v, vp.current.w, vp.current.h, d1 / d0, mx1 - r.left, my1 - r.top, fitOf(orient).z * 0.25, ZMAX);
      setView(v);
    }
  };
  const onUp = (e: React.PointerEvent) => {
    const had = ptrs.current.delete(e.pointerId);
    const g = gest.current;
    if (ptrs.current.size === 0) { gest.current = null; setDragging(false); }
    if (!had || !g || g.moved || g.multi || ptrs.current.size) return;
    const [X, Y] = local(e);
    select(hitAt(X, Y));
  };
  // the wheel zooms at the pointer (not the page's scroll)
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomRef.current(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);

  // ---- orientation, side, switches
  const setSide = (s: Side) => setQuery({ side: s === "B" ? "bottom" : null });
  const rotateBy = (dd: number) => setQuery({ rot: ((orient.rot + dd) % 360 + 360) % 360 || null });
  const flipH = () => setQuery({ fh: orient.flipH ? null : "1" });
  const flipV = () => setQuery({ fv: orient.flipV ? null : "1" });
  const fit = () => moveTo(null);

  // ---- keys: the tab is the page (as the old page's keys), wherever the focus is (the tab link just clicked, the
  // view, a panel); never while typing, never with Ctrl / Alt / Cmd; Space and the arrows not on a control that uses
  // them (a button, a checkbox, the slider)
  const search = useRef<HTMLInputElement>(null);
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => undefined);
  keyRef.current = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
    const t = e.target as HTMLElement | null, tag = t?.tagName ?? "";
    const control = ["BUTTON", "INPUT", "SELECT", "SUMMARY"].includes(tag) || t?.getAttribute?.("role") === "button";
    const free = !control;
    const k = e.key, { w, h } = vp.current;
    if (k === " ") { if (!free) return; setSide(side === "T" ? "B" : "T"); }
    else if (k === "0") fit();
    else if (k === "r") rotateBy(90);
    else if (k === "R") rotateBy(-90);
    else if (k === "h" || k === "H") flipH();
    else if (k === "v" || k === "V") flipV();
    else if (k === "+" || k === "=") zoom(1.4, w / 2, h / 2);
    else if (k === "-") zoom(1 / 1.4, w / 2, h / 2);
    else if (k === "ArrowLeft" && free) setView(panBy(viewNow(), 60, 0));
    else if (k === "ArrowRight" && free) setView(panBy(viewNow(), -60, 0));
    else if (k === "ArrowUp" && free) setView(panBy(viewNow(), 0, 60));
    else if (k === "ArrowDown" && free) setView(panBy(viewNow(), 0, -60));
    else if (k === "Escape") { if (fs.active) return; clear(); }
    else if (k === "/") { if (!leftOpen) toggleLeft(); requestAnimationFrame(() => search.current?.focus({ preventScroll: true })); }
    else return;
    e.preventDefault();
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  // ---- search: a part (ref), a net (exact; else the nets holding the text: one -> it, several -> a list), an MPN / value
  const [q, setQ] = useState("");
  const options = useMemo(() => [...new Set([...d.parts.map((p) => p.ref).sort(natcmp), ...[...d.nets].sort(natcmp),
    ...d.parts.flatMap((p) => [p.mpn, p.value]).filter(Boolean).sort(natcmp)])], [d]);
  const doSearch = (s: string) => {
    const t = s.trim(), lo = t.toLowerCase();
    if (!t) return;
    const i = d.parts.findIndex((p) => p.ref.toLowerCase() === lo);
    if (i >= 0) { goPart(i); return; }
    let n = d.nets.findIndex((x) => x.toLowerCase() === lo);
    if (n < 0) {
      const ms = d.nets.map((x, k) => [x, k] as const).filter(([x]) => x.toLowerCase().includes(lo)).map(([, k]) => k);
      if (ms.length === 1) n = ms[0];
      else if (ms.length) { setFound({ kind: "list", q: t, nets: ms }); if (!rightOpen) toggleRight(); return; }
    }
    if (n >= 0) { pickNet(n); return; }
    const pi = d.parts.findIndex((p) => p.mpn.toLowerCase() === lo || p.value.toLowerCase() === lo);
    const pj = pi >= 0 ? pi : d.parts.findIndex((p) => p.mpn.toLowerCase().includes(lo) || p.value.toLowerCase().includes(lo));
    if (pj >= 0) { goPart(pj); return; }
    setFound({ kind: "none", q: t });
    if (!rightOpen) toggleRight();
  };

  // ---- for the tests: where a board point (KiCad mm) / a pad is on screen (relative to the view), what is there
  (window as unknown as { __bv: unknown }).__bv = {
    board: m.id,
    screenOf: (x: number, y: number) => toScreen(viewNow(), vp.current.w, vp.current.h, x, y),
    padAt: (ref: string, pin: string) => {
      const i = M.refIx.get(ref);
      const k = i === undefined ? undefined : M.partPads[i].find((j) => d.pads[j][1] === pin);
      return k === undefined ? null : toScreen(viewNow(), vp.current.w, vp.current.h, d.pads[k][2], d.pads[k][3]);
    },
    describeAt: (X: number, Y: number) => describe(hitAt(X, Y)),
    view: () => viewNow(),
    draws: () => draws.current,
  };

  const files = (["boardview_brd", "boardview_d356"] as const).map((k) => m.files[k]).filter(Boolean) as { src: string; bytes: number }[];
  return (
    <div className={`lv lvb bv${leftOpen ? "" : " lc"}${rightOpen ? "" : " rc"}`} ref={box}>
      <aside className="lv-panel pl" aria-label={t("boardview:panel.label")}>
        <form className="lv-search" role="search" onSubmit={(e) => { e.preventDefault(); doSearch(q); }}>
          <input ref={search} type="search" list="bv-opts" value={q} onChange={(e) => setQ(e.target.value)}
                 placeholder={t("boardview:search.placeholder")} aria-label={t("viewer:search.label")} />
          <datalist id="bv-opts">{options.map((x) => <option key={x} value={x} />)}</datalist>
        </form>
        <fieldset>
          <legend>{t("viewer:side.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:side.label")}>
            <button className={side === "T" ? "on" : ""} aria-pressed={side === "T"} onClick={() => setSide("T")}>{t("viewer:side.top")}</button>
            <button className={side === "B" ? "on" : ""} aria-pressed={side === "B"} onClick={() => setSide("B")}>{t("viewer:side.bottom")}</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>{t("viewer:show.label")}</legend>
          <label className="bv-check"><input type="checkbox" checked={showVias} onChange={(e) => setQuery({ vias: e.target.checked ? null : "0" })} /> {t("boardview:show.vias")}</label>
          <label className="bv-check"><input type="checkbox" checked={ghost} onChange={(e) => setQuery({ other: e.target.checked ? null : "0" })} /> {t("boardview:show.other")}</label>
          <label className="bv-check"><input type="checkbox" checked={labels} onChange={(e) => setQuery({ labels: e.target.checked ? null : "0" })} /> {t("boardview:show.labels")}</label>
        </fieldset>
        <fieldset>
          <legend>{t("viewer:orient.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:orient.group")}>
            <button onClick={() => rotateBy(-90)} aria-label={t("viewer:orient.ccw")} title={t("boardview:orient.ccwTitle")}>&#x27F2; 90</button>
            <button onClick={() => rotateBy(90)} aria-label={t("viewer:orient.cw")} title={t("boardview:orient.cwTitle")}>&#x27F3; 90</button>
            <button className={orient.flipH ? "on" : ""} aria-pressed={orient.flipH} onClick={flipH} aria-label={t("boardview:orient.flipH")} title={t("viewer:orient.flipH")}>&#x21C6;</button>
            <button className={orient.flipV ? "on" : ""} aria-pressed={orient.flipV} onClick={flipV} aria-label={t("boardview:orient.flipV")} title={t("viewer:orient.flipV")}>&#x21C5;</button>
          </div>
          <label className="slider">{t("viewer:orient.rotation", { deg: orient.rot })}
            <input type="range" min={0} max={359} value={orient.rot} aria-label={t("boardview:orient.rotationLabel")}
                   onChange={(e) => setQuery({ rot: Number(e.target.value) || null }, true)} />
          </label>
          {/* the zoom group and the reset button (a second row where both do not fit: styles.css .seg-row) */}
          <div className="seg-row">
            <div className="seg">
              <button onClick={() => zoom(1.4, vp.current.w / 2, vp.current.h / 2)} aria-label={t("viewer:zoom.in")}>+</button>
              <button onClick={() => zoom(1 / 1.4, vp.current.w / 2, vp.current.h / 2)} aria-label={t("viewer:zoom.out")}>-</button>
              <button onClick={fit} title={t("boardview:zoom.fitTitle")}>{t("viewer:zoom.fit")}</button>
            </div>
            <button onClick={() => setQuery({ rot: null, fh: null, fv: null })} disabled={!transformed}>{t("viewer:orient.reset")}</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>{t("boardview:key.label")}</legend>
          <ul className="bv-key small">
            <li><span style={{ background: C.padT }} />{t("boardview:key.padTop")}</li>
            <li><span style={{ background: C.padB }} />{t("boardview:key.padBottom")}</li>
            <li><span style={{ background: C.gnd }} />GND</li>
            <li><span style={{ background: C.nc }} />{t("boardview:key.noNet")}</li>
            <li><span style={{ background: C.sel }} />{t("boardview:key.selNet")}</li>
            <li><span style={{ background: C.acc }} />{t("boardview:key.selPart")}</li>
          </ul>
        </fieldset>
        {files.length > 0 && (
          <fieldset>
            <legend>{t("boardview:files.label")}</legend>
            <p className="small bv-files">
              {files.map((x, i) => <span key={x.src}>{i > 0 && " · "}<a href={dataUrl(x.src)} download>{x.src.split("/").pop()}</a></span>)}
              <br /><span className="muted">{rich("boardview:files.text")}</span>
            </p>
          </fieldset>
        )}
        <p className="small muted keys">{t("boardview:keys")}</p>
      </aside>
      <PanelFold side="l" name={t("boardview:panel.view")} inSentence={t("boardview:panel.viewInSentence")} open={leftOpen} onToggle={toggleLeft} />
      <div className={`lv-view bv-view${dragging ? " drag" : ""}`} ref={host} tabIndex={0} role="application"
           aria-label={t(side === "T" ? "boardview:view.top" : "boardview:view.bottom", { board: m.id })} data-board={m.id} data-side={side} data-ready="1"
           onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={(e) => { ptrs.current.delete(e.pointerId); if (!ptrs.current.size) { gest.current = null; setDragging(false); } }}
           onPointerLeave={() => { tip(""); if (hov.current) { hov.current = null; redraw(); } }}
           onDoubleClick={(e) => { const [X, Y] = local(e); zoom(2, X, Y); }}>
        <canvas ref={cv} className="bv-cv" aria-hidden="true" />
        <button type="button" className="bv-flip" onClick={() => setSide(side === "T" ? "B" : "T")}
                aria-label={t(side === "T" ? "boardview:flip.toBottom" : "boardview:flip.toTop")}
                title={t(side === "T" ? "boardview:flip.toBottomTitle" : "boardview:flip.toTopTitle")}>
          &#x21C4; {sideName(side === "T" ? "B" : "T")}
        </button>
        <div ref={tipEl} className="lv-tip" style={{ display: "none" }} />
        <div className="lv-info">
          {side === "B" ? t("boardview:info.bottom") : t("viewer:info.top")}
          {transformed && <> &middot; {orient.rot ? t("viewer:info.rotated", { deg: orient.rot }) : ""}{orient.flipH ? " " + t("viewer:info.flippedH") : ""}{orient.flipV ? " " + t("viewer:info.flippedV") : ""}</>}
          {" "}&middot; {t("boardview:info.source")}
        </div>
      </div>
      <Info m={m} M={M} parts={parts} net={selNet} part={selPartIx} pin={pinQ} found={found} netQ={netQ} partQ={partQ}
            goPart={goPart} pickNet={pickNet} zoomTo={zoomTo} clear={clear} />
      <PanelFold side="r" name={t("boardview:panel.info")} inSentence={t("boardview:panel.infoInSentence")} open={rightOpen} onToggle={toggleRight} />
      <FullscreenButton fs={fs} />
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ the info panel
function Info({ m, M, parts, net, part, pin, found, netQ, partQ, goPart, pickNet, zoomTo, clear }: {
  m: BoardMeta; M: Model; parts: Map<string, Part> | null; net: number; part: number; pin: string | null; found: Found;
  netQ: string | null; partQ: string | null;
  goPart: (i: number) => void; pickNet: (n: number) => void; zoomTo: (b: Box, g?: number) => void; clear: () => void;
}) {
  const d = M.d;
  const netLink = (n: number) => (n < 0 ? <span className="muted">{t("viewer:noNet")}</span>
    : <button className="linklike" onClick={() => pickNet(n)}>{d.nets[n]}</button>);
  const partLink = (i: number) => <button className="linklike" onClick={() => goPart(i)}>{d.parts[i].ref}</button>;
  let body;
  if (found?.kind === "list") {
    body = (
      <section>
        <h3>{t("boardview:found.title", { query: found.q })}</h3>
        <ul className="bv-list">{found.nets.map((n) => <li key={n}>{netLink(n)}</li>)}</ul>
      </section>
    );
  } else if (found?.kind === "none") {
    body = <section><h3>{t("boardview:found.none")}</h3><p className="small muted">{t("boardview:found.noneText", { board: m.id, query: found.q })}</p></section>;
  } else if (net >= 0) {
    const pads = M.netPads[net];
    const groups = new Map<number, string[]>();
    for (const k of pads) { const p = d.pads[k]; if (!groups.has(p[0])) groups.set(p[0], []); groups.get(p[0])!.push(p[1]); }
    const order = [...groups.keys()].sort((a, b) => natcmp(d.parts[a].ref, d.parts[b].ref));
    const clicked = part >= 0 && pin !== null ? `${d.parts[part].ref}.${pin}` : null;
    const clickedName = clicked ? pinName(parts?.get(d.parts[part].ref)?.pins.find((q) => q.num === pin)?.name) : "";
    body = (
      <section>
        <h3>{d.nets[net]}</h3>
        {clicked && <p className="small">{clickedName
          ? rich("boardview:net.clickedName", { params: { pad: clicked, name: clickedName }, slots: { part: () => partLink(part) } })
          : rich("boardview:net.clicked", { params: { pad: clicked }, slots: { part: () => partLink(part) } })}</p>}
        <p className="small muted">{t("boardview:net.counts", {
          pads: t("boardview:net.pads", { count: pads.length }), vias: t("boardview:net.vias", { count: M.netVias[net].length }),
        })}</p>
        <p className="small">
          {M.netBox[net] && <button className="linklike" onClick={() => zoomTo(M.netBox[net]!, 0.15)}>{t("viewer:sel.zoomTo")}</button>}{" · "}
          <a href={boardHref(m.id, "layers", { net: d.nets[net] })}>{t("viewer:link.layers")}</a>{" · "}
          <a href={boardHref(m.id, "schematic", { net: d.nets[net] })}>{t("viewer:link.schematic")}</a>
        </p>
        <table className="bv-net small"><tbody>
          {order.map((pi) => {
            const pins = groups.get(pi)!.sort(natcmp);
            return (
              <tr key={pi}>
                <td>{partLink(pi)} <span className="muted">{d.parts[pi].side === "T" ? t("boardview:side.topShort") : t("boardview:side.bottomShort")}</span></td>
                <td>{listComma(pins.slice(0, 40))}{pins.length > 40 ? " …" : ""}</td>
              </tr>
            );
          })}
        </tbody></table>
      </section>
    );
  } else if (part >= 0) {
    const pt = d.parts[part], sp = parts?.get(pt.ref);
    // (the description: the maker's / KiCad's words, English in every language)
    const row = (k: string, v: string, lang?: string) => (v ? <tr><th>{k}</th><td lang={lang}>{v}</td></tr> : null);
    body = (
      <section>
        <h3>{pt.ref}{pt.dnp && <span className="muted"> {t("boardview:part.dnp")}</span>}</h3>
        <table className="facts small"><tbody>
          {row(t("boardview:part.value"), pt.value)}
          {row(t("boardview:part.orderCode"), pt.mpn && (pt.mfr ? pt.mfr + " " : "") + pt.mpn)}
          {row(t("viewer:part.replacement"), pt.rmpn && (pt.rmfr ? pt.rmfr + " " : "") + pt.rmpn)}
          {row(t("viewer:part.description"), pt.desc, "en")}
          {row(t("viewer:part.footprint"), pt.fp)}
          {row(t("viewer:part.side"), pt.tht ? t("boardview:part.sideTht", { side: sideName(pt.side) }) : sideName(pt.side))}
        </tbody></table>
        <p className="small">
          <button className="linklike" onClick={() => zoomTo(pt.bb, 1.5)}>{t("viewer:sel.zoomTo")}</button>{" · "}
          <a href={boardHref(m.id, "layers", { part: pt.ref })}>{t("viewer:link.layers")}</a>{" · "}
          <a href={boardHref(m.id, "3d", { part: pt.ref })}>{t("viewer:link.3d")}</a>{" · "}
          <a href={boardHref(m.id, "schematic", { part: pt.ref })}>{t("viewer:link.schematic")}</a>
          {sp?.datasheet && /^https?:/.test(sp.datasheet) && <>{" · "}<a href={sp.datasheet} rel="noopener noreferrer">{t("viewer:link.datasheet")}</a></>}
        </p>
        <h3 className="bv-h4">{t("boardview:part.pins")}</h3>
        <table className="pins small bv-pins">
          <thead><tr><th>{t("viewer:pins.pin")}</th>{sp && <th>{t("viewer:pins.name")}</th>}<th>{t("viewer:pins.net")}</th></tr></thead>
          <tbody>{M.partPads[part].map((k) => {
            const p = d.pads[k];
            return (
              <tr key={k} className={p[1] === pin ? "sel" : undefined}>
                <td>{p[1]}</td>{sp && <td>{pinName(sp.pins.find((x) => x.num === p[1])?.name)}</td>}<td>{netLink(p[11])}</td>
              </tr>
            );
          })}</tbody>
        </table>
      </section>
    );
  } else {
    body = (
      <section>
        <h3>{m.id}</h3>
        {(netQ || partQ) && <p className="small error" role="status">{netQ ? t("boardview:notHere.net", { net: netQ }) : t("boardview:notHere.part", { part: partQ ?? "" })}</p>}
        <p className="small muted">{t("boardview:hint")}</p>
        <p className="small muted">{t("boardview:summary", {
          parts: t("common:count.parts", { count: d.counts.parts }), pads: t("common:count.pads", { count: d.counts.pins }),
          nets: t("boardview:count.nets", { count: d.counts.nets }), vias: t("boardview:count.vias", { count: d.counts.vias }),
        })}</p>
      </section>
    );
  }
  return (
    <aside className="lv-sel pr bv-info" aria-label={t("boardview:panel.infoLabel")} aria-live="polite">
      {body}
      {(net >= 0 || part >= 0 || found) && <p><button onClick={clear}>{t("viewer:sel.clearEsc")}</button></p>}
    </aside>
  );
}
