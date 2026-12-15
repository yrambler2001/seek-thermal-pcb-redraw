// Phase B's Layers viewer (docs/SITE.md section 4): deck.gl (WebGL2) in an orthographic view. Two stacked canvases:
// below, the active layer's photo from its tile pyramid; above, KiCad's layers drawn from geometry.json (copper: every
// pad, track, via and zone fill with its net, pickable) and art.json (mask / silk / paste / fab: KiCad's own merged
// polygons; loaded only when one of those layers is drawn). Hover -> what is under the pointer; click -> its net
// (highlighted on every copper layer) or its part; search by part / net. Rotation, flips and the side through one
// model matrix (src/viewxf.ts), so drawing, photo and picking stay together. The swipe line clips the drawing canvas
// (CSS), the pointer handling is the page's own.
// URL state: l, m, o, x, side, rot, fh, fv, z, cx, cy (as phase A), show (more drawn layers, comma list), net, part,
// pin, outl=1 (the part outlines; off by default, docs/SITE.md section 41). The side panels collapse (src/components/Panels.tsx, kinds layers-left / -right) and
// the viewer goes full screen (src/components/Fullscreen.tsx; F), docs/SITE.md section 29.
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Deck, OrthographicView, COORDINATE_SYSTEM, type Layer, type PickingInfo } from "@deck.gl/core";
import { BitmapLayer, PathLayer, PolygonLayer, ScatterplotLayer, SolidPolygonLayer } from "@deck.gl/layers";
import type { BoardMeta, Part, SiteIndex } from "../types";
import { DATA, loadJson, photoCredit } from "../data";
import { boardHref, setQuery } from "../router";
import { buildArt, buildBoard, partBox, ringXY, type Board, type DotItem, type Geometry, type PathItem, type PolyItem, type XY } from "../geom";
import { entriesOf, GROUP_LABEL, MODE_LABEL, type Group } from "./LayerView";
import { pinName } from "../pinname";
import { fitZoom, linear, orientActions, orientNote, orientOf, panBy, toBoard, toScreen, zoomAt, type View } from "../viewxf";
import { PanelFold, usePanel } from "./Panels";
import { FullscreenButton, useFullscreen } from "./Fullscreen";
import { formatNumber, listComma, t, useT } from "../i18n";

type Mode = "photo" | "render" | "both";
type RGBA = [number, number, number, number];
const CART = COORDINATE_SYSTEM.CARTESIAN;

function hexRgb(h: string): [number, number, number] {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function num(q: URLSearchParams, k: string): number | null {
  const v = q.get(k);
  if (v === null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
const natcmp = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });
// the layers drawn from art.json (tools/site_geometry.py ART_LAYERS); the rest is geometry.json
const ART_KINDS = new Set(["mask", "silk", "paste", "fab"]);

export default function Layers({ m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const [base, setBase] = useState<Board | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let live = true;
    setBase(null);
    Promise.all([
      loadJson<Geometry>(`boards/${m.id}/geometry.json`),
      loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`),
    ]).then(([g, p]) => live && setBase(buildBoard(g, {}, p.parts, m.frame.margin_mil)),
      (e: Error) => live && setErr(e.message));
    return () => { live = false; };
  }, [m]);
  // art.json (~0.6 MB gzip on the camera boards) only once a mask / silk / paste / fab layer is drawn: the default
  // F.Cu view does not use it (site review 2, N1)
  const [artFor, setArtFor] = useState("");
  const [art, setArt] = useState<{ id: string; layers: Record<string, number[][][]> } | null>(null);
  useEffect(() => {
    if (artFor !== m.id) return;
    let live = true;
    loadJson<{ layers: Record<string, number[][][]> }>(`boards/${m.id}/art.json`)
      .then((a) => live && setArt({ id: m.id, layers: a.layers }), (e: Error) => live && setErr(e.message));
    return () => { live = false; };
  }, [artFor, m.id]);
  const artReady = !!art && art.id === m.id;
  const board = useMemo(() => (base && artReady ? { ...base, art: buildArt(art!.layers, base.M) } : base), [base, art, artReady]);
  const wantArt = useCallback(() => setArtFor(m.id), [m.id]);
  if (err) return <p className="error">{err}</p>;
  return <Viewer m={m} query={query} board={board} artReady={artReady} onWantArt={wantArt} />;
}

function Viewer({ m, query, board, artReady, onWantArt }: { m: BoardMeta; query: URLSearchParams; board: Board | null; artReady: boolean;
  onWantArt: () => void }) {
  const { lang } = useT();
  const entries = useMemo(() => entriesOf(m), [m]);
  const artIds = useMemo(() => new Set(m.layers.filter((l) => ART_KINDS.has(l.kind)).map((l) => l.id)), [m]);
  const lid = query.get("l") ?? "F.Cu";
  const layer = entries.find((l) => l.id === lid) ?? entries.find((l) => l.id === lid.replace(/[ +]/g, "-") || l.id === lid.replace(/ /g, "+")) ??
    entries.find((l) => l.photo?.id === lid && l.group === "X-ray") ?? entries[0];
  const photo = layer.photo;
  const canPhoto = !!photo?.tiles;
  const canRender = !!(layer.svg || board?.copper[layer.id] || (board && artIds.has(layer.id))) && layer.group !== "Photos" && layer.group !== "X-ray";
  let mode = (query.get("m") as Mode) ?? "both";
  if (mode === "photo" && !canPhoto) mode = canRender ? "render" : "photo";
  if (mode === "render" && !canRender) mode = "photo";
  if (mode === "both" && (!canPhoto || !canRender)) mode = canPhoto ? "photo" : "render";
  const opacity = Math.min(100, Math.max(0, num(query, "o") ?? 60));
  const split = num(query, "x");
  const swipe = split !== null && canPhoto && canRender;
  // rot / fh / fv absolute; none in the link: the board's default (board.json turn; docs/SITE.md section 39)
  const orient = orientOf(query, m.turn ?? 0);
  const act = orientActions(orient, setQuery);
  const transformed = act.transformed;
  const extra = useMemo(() => (query.get("show") ?? "").split(",").filter((s) => s && s !== layer.id && entries.some((e) => e.id === s)),
    [query, layer.id, entries]);
  // a layer from art.json drawn (the active one, not as a photo only, or a `show` layer): load art.json
  const artDrawn = [...extra, ...(mode !== "photo" && canRender ? [layer.id] : [])].some((id) => artIds.has(id));
  useEffect(() => { if (artDrawn) onWantArt(); }, [artDrawn, onWantArt]);
  const loading = !board || (artDrawn && !artReady);
  // the part outlines (docs/SITE.md section 41): OFF by default (the owner); outl=1 shows them (old outl=0: off)
  const outlines = query.get("outl") === "1";
  const selNetName = query.get("net");
  const selPart = query.get("part");
  const selPin = query.get("pin");
  const selNet = board && selNetName ? board.netIndex.get(selNetName) ?? -1 : -1;

  const [, , bw, bh] = m.frame.box_mm;
  const marginMm = (m.frame.margin_mil * 25.4) / 1000;
  // the whole viewer (panels + view) goes full screen; its panels collapse (page) or are drawers (full screen)
  const box = useRef<HTMLDivElement>(null);
  const fs = useFullscreen(box);
  const [leftOpen, toggleLeft] = usePanel("layers-left", fs.active);
  const [rightOpen, toggleRight] = usePanel("layers-right", fs.active);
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
  const fitZ = fitZoom(orient, vp.w, vp.h, bw, bh);
  const maxZ = 600;

  // camera (as phase A): local state, written to the URL after a pause
  const urlCam = useMemo(() => {
    const z = num(query, "z"), cx = num(query, "cx"), cy = num(query, "cy");
    return z && cx !== null && cy !== null ? { z, cu: cx + marginMm, cv: cy + marginMm } : null;
  }, [query, marginMm]);
  const [cam, setCam] = useState<{ z: number; cu: number; cv: number } | null>(urlCam);
  const lastUrl = useRef("");
  useEffect(() => {
    const key = urlCam ? `${urlCam.z}|${urlCam.cu}|${urlCam.cv}` : "fit";
    if (key !== lastUrl.current) { lastUrl.current = key; setCam(urlCam); }
  }, [urlCam]);
  const c = cam ?? { z: fitZ, cu: bw / 2, cv: bh / 2 };
  const v: View = { z: c.z, cx: c.cu, cy: c.cv, rot: orient.rot, sd: orient.sd, fh: orient.fh, fv: orient.fv };
  const timer = useRef(0);
  const moveTo = useCallback((n: { z: number; cu: number; cv: number } | null) => {
    setCam(n);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const vals = n ? { z: n.z.toFixed(2), cx: (n.cu - marginMm).toFixed(3), cy: (n.cv - marginMm).toFixed(3) } : { z: null, cx: null, cy: null };
      lastUrl.current = n ? `${Number(vals.z)}|${Number(vals.cx) + marginMm}|${Number(vals.cy) + marginMm}` : "fit";
      setQuery(vals, true);
    }, 350);
  }, [marginMm]);
  const setView = (n: View) => moveTo({ z: n.z, cu: n.cx, cv: n.cy });
  const zoom = (k: number, X: number, Y: number) => setView(zoomAt(v, vp.w, vp.h, k, X, Y, fitZ * 0.5, maxZ));
  const fitBoxMm = (b: [number, number, number, number], pad = 1.6) => {
    const w = Math.max(0.5, (b[2] - b[0]) * pad), h = Math.max(0.5, (b[3] - b[1]) * pad);
    moveTo({ z: Math.min(maxZ, fitZoom(orient, vp.w, vp.h, w, h, 1)), cu: (b[0] + b[2]) / 2, cv: (b[1] + b[3]) / 2 });
  };

  // ---- the two decks
  const photoEl = useRef<HTMLDivElement>(null), drawEl = useRef<HTMLDivElement>(null);
  const hlEl = useRef<HTMLDivElement>(null);
  const decks = useRef<{ photo: Deck<OrthographicView>; draw: Deck<OrthographicView>; hl: Deck<OrthographicView> } | null>(null);
  useEffect(() => {
    const mk = (parent: HTMLDivElement, id: string) => new Deck({
      parent, id, views: new OrthographicView({ id: "o", flipY: true }), controller: false,
      viewState: { target: [0, 0, 0], zoom: 0 }, layers: [], useDevicePixels: true,
      style: { position: "absolute", left: "0", top: "0", pointerEvents: "none" },
    });
    const parents = [photoEl.current!, drawEl.current!, hlEl.current!];
    decks.current = { photo: mk(parents[0], "photo"), draw: mk(parents[1], "draw"), hl: mk(parents[2], "hl") };
    return () => {
      // deck.gl's finalize() cannot free a WebGL context: lose each one explicitly, or every visit leaves three behind
      // until the browser drops the oldest (site review 3, S1)
      // (the elements as captured at mount: React clears the refs before this cleanup runs)
      const canvases = parents.flatMap((el) => [...el.querySelectorAll("canvas")]);
      const gls = canvases.map((c) => c.getContext("webgl2"));
      decks.current?.photo.finalize(); decks.current?.draw.finalize(); decks.current?.hl.finalize(); decks.current = null;
      for (const g of gls) g?.getExtension("WEBGL_lose_context")?.loseContext();
      // and take every canvas out: deck.gl 9 creates its device asynchronously and finalize() removes its own canvas
      // only once the device exists. A cleanup before that (React's StrictMode mounts, unmounts and mounts again in
      // dev; a quick leave) left three never-sized 300 x 150 canvases over the view, their contexts lost above: Chrome
      // paints a lost context white with a broken-image icon. The late device gets the lost context: nothing leaks
      for (const c of canvases) c.remove();
    };
  }, []);

  // the model matrix: rotation / flips / side about the box centre; the deck camera looks at the turned centre
  const [a, b, cc, d] = linear(v);
  const c0x = bw / 2, c0y = bh / 2;
  const modelMatrix = useMemo(() => new Float64Array([a, b, 0, 0, cc, d, 0, 0, 0, 0, 1, 0, c0x - a * c0x - cc * c0y, c0y - b * c0x - d * c0y, 0, 1]),
    [a, b, cc, d, c0x, c0y]);
  const target: [number, number, number] = [a * (v.cx - c0x) + cc * (v.cy - c0y) + c0x, b * (v.cx - c0x) + d * (v.cy - c0y) + c0y, 0];
  const viewState = { target, zoom: Math.log2(v.z), minZoom: -20, maxZoom: 30 };

  // ---- photo tiles (the active layer's photo): the level whose pixels are at least the screen's, plus a coarse one below
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  const tileLayers = useMemo(() => {
    if (mode === "render" || !photo?.tiles) return [];
    const t = photo.tiles, T = t.tile, lv = t.levels;
    const corners: XY[] = [[0, 0], [vp.w, 0], [vp.w, vp.h], [0, vp.h]].map(([X, Y]) => toBoard(v, vp.w, vp.h, X, Y) as XY);
    const x0 = Math.min(...corners.map((p) => p[0])), x1 = Math.max(...corners.map((p) => p[0]));
    const y0 = Math.min(...corners.map((p) => p[1])), y1 = Math.max(...corners.map((p) => p[1]));
    let k = lv.findIndex(([w]) => w / bw >= v.z * dpr * 0.9);
    if (k < 0) k = lv.length - 1;
    const kb = Math.min(k, lv.findIndex(([w, h]) => Math.ceil(w / T) * Math.ceil(h / T) >= 4) >= 0 ? lv.findIndex(([w, h]) => Math.ceil(w / T) * Math.ceil(h / T) >= 4) : 0);
    const out: Layer[] = [];
    for (const lev of k === kb ? [k] : [kb, k]) {
      const [W, H] = lv[lev], sx = W / bw, sy = H / bh;
      const i0 = Math.max(0, Math.floor((lev === kb ? 0 : x0) * sx / T)), i1 = Math.min(Math.ceil(W / T) - 1, Math.floor((lev === kb ? bw : x1) * sx / T));
      const j0 = Math.max(0, Math.floor((lev === kb ? 0 : y0) * sy / T)), j1 = Math.min(Math.ceil(H / T) - 1, Math.floor((lev === kb ? bh : y1) * sy / T));
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const url = DATA + t.path.replace("{z}", String(lev)).replace("{x}", String(i)).replace("{y}", String(j))
          .split("/").map((s, n) => (n === 0 ? s : encodeURIComponent(s))).join("/");
        out.push(new BitmapLayer({
          id: `t-${photo.slug}-${lev}-${i}-${j}`, image: url, coordinateSystem: CART, modelMatrix,
          bounds: [(i * T) / sx, Math.min((j + 1) * T, H) / sy, Math.min((i + 1) * T, W) / sx, (j * T) / sy],
          textureParameters: { minFilter: "linear", magFilter: lev === lv.length - 1 ? "nearest" : "linear" },
        }));
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, photo, vp, v.z, v.cx, v.cy, v.rot, v.sd, v.fh, v.fv, modelMatrix, dpr, bw, bh]);

  // ---- drawing layers. Every item is drawn OPAQUE and the drawing canvas gets the KiCad opacity once (CSS), so
  // overlapping pads / tracks / vias / zones read as one layer colour, as in KiCad (site review 2, S2). The selected
  // net, the part outlines and the selection go on a third canvas at full strength. Camera moves change only the
  // decks' viewState: the layer lists below depend on the data and the selection (site review 2, S1).
  const showKey = extra.join(",");
  const drawn = useMemo(() => {
    if (!board) return [];
    const list = [...(showKey ? showKey.split(",") : []), ...(mode !== "photo" && canRender ? [layer.id] : [])];
    // copper in stack order (bottom first), the active layer last
    const cu = board.geo.copper;
    list.sort((p, q) => (p === layer.id ? 1 : q === layer.id ? -1 : (cu.indexOf(q) - cu.indexOf(p))));
    return list;
  }, [board, showKey, mode, canRender, layer.id]);
  const netData = useMemo(() => {
    if (!board || selNet <= 0) return null;
    const f = (x: { net: number }) => x.net === selNet;
    return board.geo.copper.map((L) => {
      const cl = board.copper[L];
      return { L, zones: cl.zones.filter(f), pads: cl.pads.filter(f), tracks: cl.tracks.filter(f), vias: cl.vias.filter(f) };
    });
  }, [board, selNet]);
  const drawLayers = useMemo(() => {
    if (!board) return [];
    const out: Layer[] = [];
    const common = { coordinateSystem: CART, modelMatrix };
    const colourOf = (id: string) => hexRgb(entries.find((e) => e.id === id)?.color ?? "#cccccc");
    for (const L of drawn) {
      let rgb = colourOf(L);
      if (L !== layer.id) rgb = mixTo(rgb, [16, 20, 24], 0.3);         // the extra layers a little darker
      const col: RGBA = [...(selNet > 0 ? mixTo(rgb, [16, 20, 24], 0.62) : rgb), 255] as RGBA;   // a net selected: the rest dimmed
      const pickable = true;
      if (board.copper[L]) {
        const c = board.copper[L];
        out.push(
          new SolidPolygonLayer<PolyItem>({ ...common, id: `z-${L}`, data: c.zones, getPolygon: (o) => o.polygon, getFillColor: col, pickable, updateTriggers: { getFillColor: [col.join()] } }),
          new PathLayer<PathItem>({ ...common, id: `t-${L}`, data: c.tracks, getPath: (o) => o.path, getWidth: (o) => o.width, widthUnits: "common", capRounded: true, jointRounded: true, getColor: col, pickable, updateTriggers: { getColor: [col.join()] } }),
          new SolidPolygonLayer<PolyItem>({ ...common, id: `p-${L}`, data: c.pads, getPolygon: (o) => o.polygon, getFillColor: col, pickable, updateTriggers: { getFillColor: [col.join()] } }),
          new ScatterplotLayer<DotItem>({ ...common, id: `v-${L}`, data: c.vias, getPosition: (o) => o.position, getRadius: (o) => o.radius, radiusUnits: "common", getFillColor: col, pickable, updateTriggers: { getFillColor: [col.join()] } }),
        );
      } else if (board.art[L]) {
        out.push(new SolidPolygonLayer({ ...common, id: `a-${L}`, data: board.art[L], getPolygon: (o: { polygon: XY[][] }) => o.polygon, getFillColor: col, updateTriggers: { getFillColor: [col.join()] } }));
      } else if (L === "Edge.Cuts") {
        out.push(new PathLayer({ ...common, id: "edge", data: board.outline, getPath: (o: XY[]) => o, getWidth: 0.05, widthUnits: "common", getColor: col }));
      }
    }
    // the drill holes over drawn copper
    if (drawn.some((L) => board.copper[L])) {
      out.push(new ScatterplotLayer({ ...common, id: "holes", data: board.holes, getPosition: (o: { position: XY }) => o.position, getRadius: (o: { radius: number }) => o.radius, radiusUnits: "common", getFillColor: [8, 10, 12, 255] }));
    }
    return out;
  }, [board, drawn, layer.id, selNet, modelMatrix, entries]);
  const hlLayers = useMemo(() => {
    if (!board) return [];
    const out: Layer[] = [];
    const common = { coordinateSystem: CART, modelMatrix };
    // the board outline and the parts' outlines (the view's side)
    out.push(new PathLayer({ ...common, id: "outline", data: board.outline, getPath: (o: XY[]) => o, getWidth: 1.2, widthUnits: "pixels", getColor: [208, 210, 205, 200] }));
    if (outlines) {
      // each part's body by the Boardview's rule (geometry.json `body`: Fab, else courtyard, else the pads' box;
      // tools/site_data.py part_outlines), on the view's side; older data: the courtyards
      const side = orient.bottom ? "B" : "F";
      const fps = board.geo.footprints.filter((f) => f.side === side && f.pads.length);
      const lines = fps.some((f) => f.body)
        ? fps.flatMap((f) => (f.body ?? []).map((pl) => ringXY(pl, board.M)))
        : fps.flatMap((f) => (f.courtyard ?? []).map((p) => { const r = ringXY(p[0], board.M); return [...r, r[0]]; }));
      out.push(new PathLayer({ ...common, id: "part-outlines", data: lines, getPath: (o: XY[]) => o, getWidth: 1, widthUnits: "pixels", getColor: [230, 232, 236, 140] }));
    }
    // the selected net on every copper layer: white with a dark edge, at least 2 px wide (site review 2, S7)
    if (netData) {
      const order = [...netData].sort((p, q) => (p.L === layer.id ? 1 : q.L === layer.id ? -1 : 0));
      for (const d of order) {
        const W: RGBA = [255, 255, 255, 255], K: RGBA = [10, 12, 16, 255];
        out.push(
          new PolygonLayer<PolyItem>({ ...common, id: `nz-${d.L}`, data: d.zones, getPolygon: (o) => o.polygon, getFillColor: [255, 255, 255, 200], getLineColor: K, stroked: true, lineWidthUnits: "pixels", getLineWidth: 1 }),
          new PathLayer<PathItem>({ ...common, id: `nk-${d.L}`, data: d.tracks, getPath: (o) => o.path, getWidth: (o) => o.width, widthUnits: "common", widthMinPixels: 4, capRounded: true, jointRounded: true, getColor: K }),
          new PathLayer<PathItem>({ ...common, id: `nt-${d.L}`, data: d.tracks, getPath: (o) => o.path, getWidth: (o) => o.width * 0.7, widthUnits: "common", widthMinPixels: 2, capRounded: true, jointRounded: true, getColor: W }),
          new PolygonLayer<PolyItem>({ ...common, id: `np-${d.L}`, data: d.pads, getPolygon: (o) => o.polygon, getFillColor: W, getLineColor: K, stroked: true, lineWidthUnits: "pixels", getLineWidth: 1 }),
          new ScatterplotLayer<DotItem>({ ...common, id: `nv-${d.L}`, data: d.vias, getPosition: (o) => o.position, getRadius: (o) => o.radius, radiusUnits: "common", radiusMinPixels: 2, getFillColor: W, stroked: true, getLineColor: K, lineWidthUnits: "pixels", getLineWidth: 1 }),
        );
      }
    }
    // the selected part: its pads outlined
    if (selPart && board.fpByRef.has(selPart)) {
      const fi = board.fpByRef.get(selPart)!;
      const rings: XY[][] = [];
      for (const pi of board.geo.footprints[fi].pads) {
        const p = board.geo.pads[pi];
        const polys = p.poly ?? Object.values(p.poly_by_layer ?? {})[0] ?? [];
        for (const poly of polys) rings.push(ringXY(poly[0], board.M));
      }
      out.push(new PathLayer({ ...common, id: "selpart", data: rings, getPath: (o: XY[]) => [...o, o[0]], getWidth: 2, widthUnits: "pixels", getColor: [255, 210, 74, 255] }));
      const bx = partBox(board, selPart);
      if (bx) out.push(new PathLayer({ ...common, id: "selbox", data: [[[bx[0], bx[1]], [bx[2], bx[1]], [bx[2], bx[3]], [bx[0], bx[3]], [bx[0], bx[1]]]], getPath: (o: XY[]) => o, getWidth: 1.5, widthUnits: "pixels", getColor: [255, 210, 74, 200] }));
    }
    return out;
  }, [board, netData, layer.id, selPart, outlines, orient.bottom, modelMatrix]);

  useEffect(() => {
    const dk = decks.current;
    if (!dk) return;
    dk.photo.setProps({ viewState, layers: tileLayers, width: vp.w, height: vp.h });
    dk.draw.setProps({ viewState, layers: drawLayers, width: vp.w, height: vp.h });
    dk.hl.setProps({ viewState, layers: hlLayers, width: vp.w, height: vp.h });
  });

  // ---- pointer: pan / pinch / hover / click
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const downAt = useRef<{ x: number; y: number } | null>(null);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  // the tooltip's text is made on hover: a language switch drops it (the next hover makes it again)
  useEffect(() => setTip(null), [lang]);
  const pick = (X: number, Y: number): PickingInfo | null => decks.current?.draw.pickObject({ x: X, y: Y, radius: 3 }) ?? null;
  const describe = (info: PickingInfo | null): string | null => {
    if (!board || !info?.object) return null;
    const o = info.object as PolyItem | PathItem | DotItem;
    const net = o.net ? board.geo.nets[o.net] : t("viewer:noNet");
    if (o.kind === "pad") {
      const p = board.geo.pads[(o as PolyItem).pad!], fp = board.geo.footprints[p.fp];
      const pin = board.parts.get(fp.ref)?.pins.find((q) => q.num === p.num);
      return `${fp.ref}.${p.num}${pin?.name ? ` (${pinName(pin.name)})` : ""} · ${net} · ${o.layer}`;
    }
    if (o.kind === "via") return t("layers:tip.via", { net });
    if (o.kind === "track") return t("layers:tip.track", { width: formatNumber((o as PathItem).width, 3), net, layer: o.layer });
    return t("layers:tip.zone", { net, layer: o.layer });
  };
  const partAt = (X: number, Y: number, sameSide = false): string | null => {
    if (!board) return null;
    const [x, y] = toBoard(v, vp.w, vp.h, X, Y);
    const side = orient.bottom ? "B" : "F";
    let best: string | null = null, area = Infinity;
    for (const f of board.geo.footprints) {
      if (!f.pads.length || (sameSide && f.side !== side)) continue;
      const [x0, y0, x1, y1] = f.bbox.map((q) => q / 1000 + board.M);
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      const ar = (x1 - x0) * (y1 - y0) * (f.side === side ? 1 : 4);
      if (ar < area) { area = ar; best = f.ref; }
    }
    return best;
  };
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".lv-split")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    downAt.current = { x: e.clientX, y: e.clientY };
  };
  const hoverRaf = useRef(0);
  const onMove = (e: React.PointerEvent) => {
    const rect = host.current!.getBoundingClientRect();
    const X = e.clientX - rect.left, Y = e.clientY - rect.top;
    const p = ptrs.current, prev = p.get(e.pointerId);
    if (!prev) {
      cancelAnimationFrame(hoverRaf.current);
      hoverRaf.current = requestAnimationFrame(() => {
        const t = describe(pick(X, Y)) ?? (partAt(X, Y) ? `${partAt(X, Y)} ${board?.parts.get(partAt(X, Y)!)?.value ?? ""}` : null);
        setTip(t ? { x: X, y: Y, text: t } : null);
      });
      return;
    }
    if (p.size === 1) {
      setView(panBy(v, e.clientX - prev.x, e.clientY - prev.y));
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      setTip(null);
    } else if (p.size === 2) {
      const other = [...p.entries()].find(([k]) => k !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (d0 > 0) zoom(d1 / d0, (e.clientX + other.x) / 2 - rect.left, (e.clientY + other.y) / 2 - rect.top);
    }
  };
  const onUp = (e: React.PointerEvent) => {
    const start = downAt.current;
    ptrs.current.delete(e.pointerId);
    downAt.current = null;
    if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4 || !board) return;
    const rect = host.current!.getBoundingClientRect();
    const X = e.clientX - rect.left, Y = e.clientY - rect.top;
    const info = pick(X, Y);
    const o = info?.object as PolyItem | PathItem | DotItem | undefined;
    if (o) {
      if (o.kind === "pad") {
        const p = board.geo.pads[(o as PolyItem).pad!];
        setQuery({ net: p.net ? board.geo.nets[p.net] : null, part: board.geo.footprints[p.fp].ref, pin: p.num });
      } else if (o.kind === "zone" && partAt(X, Y, true)) {
        // a click on a part's body lands on the pour under it: the part (site review 2, N3)
        setQuery({ part: partAt(X, Y, true), net: null, pin: null });
      } else setQuery({ net: o.net ? board.geo.nets[o.net] : null, part: null, pin: null });
      return;
    }
    const ref = partAt(X, Y);
    setQuery({ part: ref, net: null, pin: null });
  };
  const vRef = useRef({ v, vp, fitZ });
  vRef.current = { v, vp, fitZ };
  // for the smoke tests: where a board point (board frame mm) is on screen (relative to the viewer), what is there
  (window as unknown as { __layers: unknown }).__layers = {
    screenOf: (x: number, y: number) => toScreen(v, vp.w, vp.h, x + marginMm, y + marginMm),
    describeAt: (X: number, Y: number) => describe(pick(X, Y)),
    ready: !loading,
    board: m.id,
    query: query.toString(),
    drawn: drawLayers.map((l) => l.id),
    hl: hlLayers.map((l) => l.id),
    orient: { rot: orient.rot, def: orient.def, explicit: orient.explicit, bottom: orient.bottom, fh: orient.flipH, fv: orient.flipV },
  };
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const { v: cv, vp: cvp, fitZ: fz } = vRef.current;
      const n = zoomAt(cv, cvp.w, cvp.h, Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX - r.left, e.clientY - r.top, fz * 0.5, maxZ);
      moveTo({ z: n.z, cu: n.cx, cv: n.cy });
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [moveTo]);
  const rotateBy = act.rotateBy;
  const search = useRef<HTMLInputElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowLeft") setView(panBy(v, 60, 0));
    else if (k === "ArrowRight") setView(panBy(v, -60, 0));
    else if (k === "ArrowUp") setView(panBy(v, 0, 60));
    else if (k === "ArrowDown") setView(panBy(v, 0, -60));
    else if (k === "+" || k === "=") zoom(1.4, vp.w / 2, vp.h / 2);
    else if (k === "-") zoom(1 / 1.4, vp.w / 2, vp.h / 2);
    else if (k === "0") moveTo(null);
    // the side: Space, as in the boardview page (F is full screen, src/components/Fullscreen.tsx)
    else if (k === " " && e.target === e.currentTarget) setQuery({ side: orient.bottom ? null : "bottom" });
    else if (k === "r") rotateBy(90);
    else if (k === "R") rotateBy(-90);
    else if (k === "h" || k === "H") act.flipH();
    else if (k === "v" || k === "V") act.flipV();
    else if (k === "Escape") { if (fs.active) return; setQuery({ net: null, part: null, pin: null }); }
    else if (k === "/") {
      if (!leftOpen) toggleLeft();
      requestAnimationFrame(() => search.current?.focus());
    }
    else if (k === "[" || k === "]") {
      const i = entries.indexOf(layer) + (k === "]" ? 1 : -1);
      if (i >= 0 && i < entries.length) setQuery({ l: entries[i].id });
    } else return;
    e.preventDefault();
  };

  // ---- search
  const [q, setQ] = useState("");
  const [miss, setMiss] = useState("");
  const options = useMemo(() => board ? [...new Set([...[...board.parts.keys()].sort(natcmp), ...board.geo.nets.filter(Boolean).sort(natcmp),
    ...[...board.parts.values()].flatMap((p) => [p.mpn ?? "", p.value]).filter(Boolean).sort(natcmp)])] : [], [board]);
  const doSearch = (s: string) => {
    setMiss("");
    if (!board || !s.trim()) return;
    const lo = s.trim().toLowerCase();
    const ref = [...board.parts.keys()].find((r) => r.toLowerCase() === lo) ??
      [...board.parts.values()].find((p) => (p.mpn ?? "").toLowerCase() === lo || p.value.toLowerCase() === lo)?.ref;
    if (ref) { setQuery({ part: ref, net: null, pin: null }); const bx = partBox(board, ref); if (bx) fitBoxMm(bx, 4); return; }
    const net = board.geo.nets.find((n) => n.toLowerCase() === lo) ?? board.geo.nets.filter((n) => n.toLowerCase().includes(lo))[0];
    if (net) { setQuery({ net, part: null, pin: null }); const nb = board.netBox[board.netIndex.get(net)!]; if (nb) fitBoxMm(nb, 1.3); return; }
    // MPN / value: also a part of it ("lpc43" -> U2)
    const part = [...board.parts.values()].find((p) => (p.mpn ?? "").toLowerCase().includes(lo) || p.value.toLowerCase().includes(lo));
    if (part) { setQuery({ part: part.ref, net: null, pin: null }); const bx = partBox(board, part.ref); if (bx) fitBoxMm(bx, 4); return; }
    setMiss(s.trim());      // the query: the message is made at render (in the language in use)
  };

  // ---- swipe: the drawing canvas right of the screen line
  const splitPx = (split ?? 0.5) * vp.w;
  const dragSplit = (e: React.PointerEvent) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const r = host.current!.getBoundingClientRect();
    const move = (ev: PointerEvent) => setQuery({ x: Math.min(0.98, Math.max(0.02, (ev.clientX - r.left) / r.width)).toFixed(3) }, true);
    const up = () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };

  const groups = (["Copper", "Solder mask", "Silkscreen", "X-ray", "Photos", "Drawing only"] as Group[])
    .map((g) => [g, entries.filter((e) => e.group === g)] as const).filter(([, ls]) => ls.length);
  const toggleShow = (id: string) => {
    const s = new Set(extra);
    if (s.has(id)) s.delete(id); else s.add(id);
    setQuery({ show: [...s].join(",") || null });
  };
  const help = layer.group === "X-ray" || (photo?.xray && layer.group === "Copper")
    ? t("layers:help.xray")
    : layer.id.startsWith("In") ? t("layers:help.inner") : "";

  return (
    <div className={`lv lvb${leftOpen ? "" : " lc"}${rightOpen ? "" : " rc"}`} ref={box}>
      <aside className="lv-panel pl" aria-label={t("layers:panel.label")}>
        <form className="lv-search" onSubmit={(e) => { e.preventDefault(); doSearch(q); }} role="search">
          <input ref={search} type="search" list="lv-opts" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("layers:search.placeholder")} aria-label={t("viewer:search.label")} />
          <datalist id="lv-opts">{options.slice(0, 3000).map((o) => <option key={o} value={o} />)}</datalist>
        </form>
        {miss && <p className="small error" role="status">{t("layers:search.miss", { board: m.id, query: miss })}</p>}
        {groups.map(([name, ls]) => (
          <fieldset key={name}>
            <legend>{t(GROUP_LABEL[name])}</legend>
            <div className="lv-layers">
              {ls.map((l) => {
                const drawable = !!(board?.copper[l.id] || (board && artIds.has(l.id)) || l.id === "Edge.Cuts");
                return (
                  <div key={l.id} className="lv-row">
                    <button className={l.id === layer.id ? "on" : ""} aria-pressed={l.id === layer.id} onClick={() => setQuery({ l: l.id })}>
                      <span className="sw" style={{ background: l.color }} aria-hidden="true" />{l.label}
                      <span className="avail" aria-hidden="true">{l.photo ? t("layers:avail.photo") : ""}{drawable ? t("layers:avail.render") : ""}</span>
                    </button>
                    {drawable && l.id !== layer.id && (
                      <button className={`eye${extra.includes(l.id) ? " on" : ""}`} aria-pressed={extra.includes(l.id)}
                              aria-label={t("layers:extra.label", { layer: l.label })} title={t("layers:extra.title")} onClick={() => toggleShow(l.id)}>&#x25C9;</button>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend>{t("viewer:show.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:show.label")}>
            {(["photo", "both", "render"] as Mode[]).map((k) => (
              <button key={k} className={mode === k ? "on" : ""} aria-pressed={mode === k}
                      disabled={(k !== "render" && !canPhoto) || (k !== "photo" && !canRender)}
                      onClick={() => setQuery({ m: k === "both" ? null : k })}>{t(MODE_LABEL[k])}</button>
            ))}
          </div>
          <label className="slider">{t("layers:opacity", { pct: opacity })}
            <input type="range" min={0} max={100} value={opacity} disabled={mode !== "both"}
                   onChange={(e) => setQuery({ o: Number(e.target.value) === 60 ? null : e.target.value }, true)} />
          </label>
          <label><input type="checkbox" checked={swipe} disabled={!canPhoto || !canRender}
                        onChange={(e) => setQuery({ x: e.target.checked ? "0.5" : null })} /> {t("layers:swipe.label")}</label>
          <label title={t("layers:outlines.title")}>
            <input type="checkbox" checked={outlines} onChange={(e) => setQuery({ outl: e.target.checked ? "1" : null })} /> {t("layers:outlines.label")}</label>
          <div className="seg" role="group" aria-label={t("viewer:side.label")}>
            <button className={!orient.bottom ? "on" : ""} aria-pressed={!orient.bottom} onClick={() => setQuery({ side: null })}>{t("viewer:side.top")}</button>
            <button className={orient.bottom ? "on" : ""} aria-pressed={orient.bottom} onClick={() => setQuery({ side: "bottom" })}>{t("viewer:side.bottom")}</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>{t("viewer:orient.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:orient.group")}>
            <button onClick={() => rotateBy(-90)} aria-label={t("viewer:orient.ccw")}>&#x27F2; 90</button>
            <button onClick={() => rotateBy(90)} aria-label={t("viewer:orient.cw")}>&#x27F3; 90</button>
            <button className={orient.flipH ? "on" : ""} aria-pressed={orient.flipH} onClick={act.flipH} title={t("viewer:orient.flipH")}>&#x21C6;</button>
            <button className={orient.flipV ? "on" : ""} aria-pressed={orient.flipV} onClick={act.flipV} title={t("viewer:orient.flipV")}>&#x21C5;</button>
          </div>
          <label className="slider">{t("viewer:orient.rotation", { deg: orient.rot })}
            <input type="range" min={0} max={359} value={orient.rot} onChange={(e) => act.rotateTo(Number(e.target.value), true)} />
          </label>
          {/* the zoom group and the reset button (a second row where both do not fit: styles.css .seg-row) */}
          <div className="seg-row">
            <div className="seg">
              <button onClick={() => zoom(1.4, vp.w / 2, vp.h / 2)} aria-label={t("viewer:zoom.in")}>+</button>
              <button onClick={() => zoom(1 / 1.4, vp.w / 2, vp.h / 2)} aria-label={t("viewer:zoom.out")}>-</button>
              <button onClick={() => moveTo(null)}>{t("viewer:zoom.fit")}</button>
            </div>
            <button onClick={act.reset} disabled={!transformed} title={t("viewer:orient.resetTitle")}>{t("viewer:orient.reset")}</button>
          </div>
        </fieldset>
        {help && <p className="small muted">{help}</p>}
        <p className="small muted keys">{t("layers:keys")}</p>
      </aside>
      <PanelFold side="l" name={t("layers:panel.layers")} inSentence={t("layers:panel.layersInSentence")} open={leftOpen} onToggle={toggleLeft} />
      <div className="lv-view" ref={host} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={(e) => { ptrs.current.delete(e.pointerId); downAt.current = null; }}
           onPointerLeave={() => setTip(null)} onKeyDown={onKey}
           onDoubleClick={(e) => { const r = host.current!.getBoundingClientRect(); zoom(2, e.clientX - r.left, e.clientY - r.top); }}
           aria-label={`${m.id} ${layer.label}`} role="application">
        <div ref={photoEl} className="lv-deck" style={{ filter: selNet > 0 && mode !== "photo" ? "brightness(0.55)" : undefined }} />
        <div ref={drawEl} className="lv-deck" style={{ clipPath: swipe ? `inset(0 0 0 ${splitPx}px)` : undefined,
             opacity: mode === "both" && !swipe ? opacity / 100 : 1 }} />
        <div ref={hlEl} className="lv-deck" />
        {loading && <div className="lv-loading">{t("viewer:loading.geometry")}</div>}
        {tip && <div className="lv-tip" style={{ left: tip.x + 14, top: tip.y + 12 }}>{tip.text}</div>}
        {swipe && (
          <div className="lv-split" style={{ left: splitPx }}>
            <button aria-label={t("layers:swipe.handle")} onPointerDown={dragSplit}>&#x2194;</button>
            <span className="lbl l">{t("layers:mode.photo")}</span><span className="lbl r">{t("layers:mode.render")}</span>
          </div>
        )}
        <div className="lv-info">
          {orient.bottom ? t("viewer:info.bottom") : t("viewer:info.top")}
          {orientNote(orient, m.turn)}
          {" "}&middot; {layer.label}
          {mode !== "render" && photo && <> &middot; {photoCredit(photo.credit)}</>}
        </div>
      </div>
      <Selection m={m} board={board} net={selNet} part={selPart} pin={selPin} onFit={fitBoxMm} />
      <PanelFold side="r" name={t("viewer:panel.selection")} inSentence={t("viewer:panel.selectionInSentence")} open={rightOpen} onToggle={toggleRight} />
      <FullscreenButton fs={fs} />
    </div>
  );
}

function mixTo(rgb: [number, number, number], to: [number, number, number], t: number): [number, number, number] {
  return [0, 1, 2].map((i) => Math.round(rgb[i] + (to[i] - rgb[i]) * t)) as [number, number, number];
}

function Selection({ m, board, net, part, pin, onFit }: { m: BoardMeta; board: Board | null; net: number; part: string | null; pin: string | null;
  onFit: (b: [number, number, number, number], pad?: number) => void }) {
  if (!board) return <aside className="lv-sel pr" aria-label={t("viewer:panel.selection")} />;
  const p = part ? board.parts.get(part) : undefined;
  const netName = net > 0 ? board.geo.nets[net] : null;
  const netLink = (n: string) => (
    <button className="linklike" onClick={() => setQuery({ net: n || null, part: null, pin: null })}>{n || t("viewer:noNet")}</button>
  );
  let netBlock = null;
  if (netName) {
    const pins = board.netPads[net].map((i) => {
      const pd = board.geo.pads[i], ref = board.geo.footprints[pd.fp].ref;
      return { ref, num: pd.num, name: board.parts.get(ref)?.pins.find((q) => q.num === pd.num)?.name };
    }).sort((a, b) => natcmp(a.ref, b.ref) || natcmp(a.num, b.num));
    const sch = new Set<string>();
    for (const q of pins) { const s = board.parts.get(q.ref)?.pins.find((x) => x.num === q.num)?.sch_net; if (s) sch.add(s); }
    const layers = board.geo.copper.filter((L) => board.netLayers[net].has(L));
    netBlock = (
      <section>
        <h3>{t("viewer:net.title", { net: netName })}</h3>
        {sch.size > 0 && [...sch].some((x) => x !== netName) && <p className="small muted">{t("layers:net.schNames", { names: listComma([...sch]) })}</p>}
        <p className="small"><a href={boardHref(m.id, "schematic", { net: netName })}>{t("viewer:link.schematic")}</a>{" · "}
          <a href={boardHref(m.id, "3d", { stack: "1", net: netName })}>{t("viewer:link.stack")}</a></p>
        <p className="small">{t("layers:net.summary", {
          pads: t("layers:count.pads", { count: pins.length }), vias: t("layers:count.vias", { count: board.netVias[net].length }),
          layers: listComma(layers) || "-",
        })}{" "}
          {board.netBox[net] && <button className="linklike" onClick={() => onFit(board.netBox[net]!, 1.3)}>{t("viewer:sel.zoomTo")}</button>}</p>
        <ul className="lv-pins">
          {pins.map((q) => (
            <li key={q.ref + "." + q.num}>
              <button className="linklike" onClick={() => setQuery({ part: q.ref, pin: q.num })}>{q.ref}.{q.num}</button>
              {q.name && <span className="muted"> {pinName(q.name)}</span>}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  let partBlock = null;
  if (p) {
    const bx = partBox(board, p.ref);
    partBlock = (
      <section>
        <h3>{p.ref} <span className="muted">{p.value}</span></h3>
        <table className="facts small"><tbody>
          {p.mpn && <tr><th>{t("viewer:part.mpn")}</th><td>{p.mpn}{p.manufacturer ? ` (${p.manufacturer})` : ""}</td></tr>}
          {p.replacement_mpn && <tr><th>{t("viewer:part.replacement")}</th><td>{p.replacement_mpn}{p.replacement_manufacturer ? ` (${p.replacement_manufacturer})` : ""}</td></tr>}
          {p.description && <tr><th>{t("viewer:part.description")}</th><td lang="en">{p.description}</td></tr>}
          <tr><th>{t("viewer:part.side")}</th><td>{p.side === "B" ? t("viewer:side.bottom") : t("viewer:side.top")}{p.dnp ? ` · ${t("viewer:part.notFitted")}` : ""}</td></tr>
          <tr><th>{t("viewer:part.footprint")}</th><td>{p.fp}</td></tr>
        </tbody></table>
        <p className="small">
          {bx && <button className="linklike" onClick={() => onFit(bx, 4)}>{t("viewer:sel.zoomTo")}</button>}{" · "}
          <a href={boardHref(m.id, "3d", { part: p.ref })}>{t("viewer:link.3d")}</a>{" · "}
          <a href={boardHref(m.id, "schematic", { part: p.ref, pin: pin ?? undefined, net: pin && netName ? netName : undefined })}>{t("viewer:link.schematic")}</a>
          {p.datasheet && /^https?:/.test(p.datasheet) && <>{" · "}<a href={p.datasheet} rel="noopener noreferrer">{t("viewer:link.datasheet")}</a></>}
        </p>
        <table className="pins small">
          <thead><tr><th>{t("viewer:pins.pin")}</th><th>{t("viewer:pins.name")}</th><th>{t("viewer:pins.net")}</th></tr></thead>
          <tbody>{p.pins.map((q) => (
            <tr key={q.num} className={q.num === pin ? "sel" : undefined}><td>{q.num}</td><td>{pinName(q.name)}</td><td>{netLink(q.net)}</td></tr>
          ))}</tbody>
        </table>
      </section>
    );
  }
  return (
    <aside className="lv-sel pr" aria-label={t("viewer:panel.selection")} aria-live="polite">
      {!netBlock && !partBlock && <p className="small muted">{t("layers:sel.hint")}</p>}
      {netBlock}
      {partBlock}
      {(netBlock || partBlock) && <p><button onClick={() => setQuery({ net: null, part: null, pin: null })}>{t("viewer:sel.clearEsc")}</button></p>}
    </aside>
  );
}

