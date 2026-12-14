// Phase B's Layers viewer (docs/SITE.md section 4): deck.gl (WebGL2) in an orthographic view. Two stacked canvases:
// below, the active layer's photo from its tile pyramid; above, KiCad's layers drawn from geometry.json (copper: every
// pad, track, via and zone fill with its net, pickable) and art.json (mask / silk / paste: KiCad's own merged
// polygons). Hover -> what is under the pointer; click -> its net (highlighted on every copper layer) or its part; search
// by part / net. Rotation, flips and the side through one model matrix (src/viewxf.ts), so drawing, photo and picking
// stay together. The swipe line clips the drawing canvas (CSS), the pointer handling is the page's own.
// URL state: l, m, o, x, side, rot, fh, fv, z, cx, cy (as phase A), show (more drawn layers, comma list), net, part,
// pin, outl=0 (no part outlines).
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Deck, OrthographicView, COORDINATE_SYSTEM, type Layer, type PickingInfo } from "@deck.gl/core";
import { BitmapLayer, PathLayer, ScatterplotLayer, SolidPolygonLayer } from "@deck.gl/layers";
import type { BoardMeta, Part, SiteIndex } from "../types";
import { DATA, loadJson } from "../data";
import { boardHref, setQuery } from "../router";
import { buildBoard, partBox, ringXY, type Board, type DotItem, type Geometry, type PathItem, type PolyItem, type XY } from "../geom";
import { entriesOf } from "./LayerView";
import { fitZoom, linear, orientOf, panBy, toBoard, toScreen, zoomAt, type View } from "../viewxf";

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

export default function Layers({ m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const [board, setBoard] = useState<Board | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let live = true;
    setBoard(null);
    Promise.all([
      loadJson<Geometry>(`boards/${m.id}/geometry.json`),
      loadJson<{ layers: Record<string, number[][][]> }>(`boards/${m.id}/art.json`),
      loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`),
    ]).then(([g, a, p]) => live && setBoard(buildBoard(g, a.layers, p.parts, m.frame.margin_mil)),
      (e: Error) => live && setErr(e.message));
    return () => { live = false; };
  }, [m]);
  if (err) return <p className="error">{err}</p>;
  return <Viewer m={m} query={query} board={board} />;
}

function Viewer({ m, query, board }: { m: BoardMeta; query: URLSearchParams; board: Board | null }) {
  const entries = useMemo(() => entriesOf(m), [m]);
  const lid = query.get("l") ?? "F.Cu";
  const layer = entries.find((l) => l.id === lid) ?? entries.find((l) => l.id === lid.replace(/[ +]/g, "-") || l.id === lid.replace(/ /g, "+")) ??
    entries.find((l) => l.photo?.id === lid && l.group === "X-ray") ?? entries[0];
  const photo = layer.photo;
  const canPhoto = !!photo?.tiles;
  const canRender = !!(layer.svg || board?.copper[layer.id] || board?.art[layer.id]) && layer.group !== "Photos" && layer.group !== "X-ray";
  let mode = (query.get("m") as Mode) ?? "both";
  if (mode === "photo" && !canPhoto) mode = canRender ? "render" : "photo";
  if (mode === "render" && !canRender) mode = "photo";
  if (mode === "both" && (!canPhoto || !canRender)) mode = canPhoto ? "photo" : "render";
  const opacity = Math.min(100, Math.max(0, num(query, "o") ?? 60));
  const split = num(query, "x");
  const swipe = split !== null && canPhoto && canRender;
  const orient = orientOf(query);
  const transformed = orient.rot !== 0 || orient.flipH || orient.flipV;
  const extra = (query.get("show") ?? "").split(",").filter((s) => s && s !== layer.id && entries.some((e) => e.id === s));
  const outlines = query.get("outl") !== "0";
  const selNetName = query.get("net");
  const selPart = query.get("part");
  const selPin = query.get("pin");
  const selNet = board && selNetName ? board.netIndex.get(selNetName) ?? -1 : -1;

  const [, , bw, bh] = m.frame.box_mm;
  const marginMm = (m.frame.margin_mil * 25.4) / 1000;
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
  const decks = useRef<{ photo: Deck<OrthographicView>; draw: Deck<OrthographicView> } | null>(null);
  useEffect(() => {
    const mk = (parent: HTMLDivElement, id: string) => new Deck({
      parent, id, views: new OrthographicView({ id: "o", flipY: true }), controller: false,
      viewState: { target: [0, 0, 0], zoom: 0 }, layers: [], useDevicePixels: true,
      style: { position: "absolute", left: "0", top: "0", pointerEvents: "none" },
    });
    decks.current = { photo: mk(photoEl.current!, "photo"), draw: mk(drawEl.current!, "draw") };
    return () => { decks.current?.photo.finalize(); decks.current?.draw.finalize(); decks.current = null; };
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

  // ---- drawing layers
  const drawn = useMemo(() => {
    if (!board) return [];
    const list = [...extra, ...(mode !== "photo" && canRender ? [layer.id] : [])];
    // copper in stack order (bottom first), the active layer last
    const cu = board.geo.copper;
    list.sort((p, q) => (p === layer.id ? 1 : q === layer.id ? -1 : (cu.indexOf(q) - cu.indexOf(p))));
    return list;
  }, [board, extra, mode, canRender, layer.id]);
  const drawLayers = useMemo(() => {
    if (!board) return [];
    const out: Layer[] = [];
    const common = { coordinateSystem: CART, modelMatrix };
    const colourOf = (id: string) => hexRgb(entries.find((e) => e.id === id)?.color ?? "#cccccc");
    const alphaBase = (id: string) => (id === layer.id ? (mode === "both" ? opacity / 100 : 1) : 0.55);
    const itemFill = (rgb: [number, number, number], al: number) => (o: { net: number }): RGBA =>
      selNet > 0 ? (o.net === selNet ? [...mix(rgb, 0.45), 255] as RGBA : [...rgb, Math.round(al * 255 * 0.35)] as RGBA) : [...rgb, Math.round(al * 255)] as RGBA;
    const copperLayers = (L: string, data: { zones: PolyItem[]; pads: PolyItem[]; tracks: PathItem[]; vias: DotItem[] }, fill: (o: { net: number }) => RGBA, pickable: boolean, idp: string) => [
      new SolidPolygonLayer<PolyItem>({ ...common, id: `${idp}z-${L}`, data: data.zones, getPolygon: (o) => o.polygon, getFillColor: fill, pickable, updateTriggers: { getFillColor: [selNet, opacity, mode] } }),
      new PathLayer<PathItem>({ ...common, id: `${idp}t-${L}`, data: data.tracks, getPath: (o) => o.path, getWidth: (o) => o.width, widthUnits: "common", capRounded: true, jointRounded: true, getColor: fill, pickable, updateTriggers: { getColor: [selNet, opacity, mode] } }),
      new SolidPolygonLayer<PolyItem>({ ...common, id: `${idp}p-${L}`, data: data.pads, getPolygon: (o) => o.polygon, getFillColor: fill, pickable, updateTriggers: { getFillColor: [selNet, opacity, mode] } }),
      new ScatterplotLayer<DotItem>({ ...common, id: `${idp}v-${L}`, data: data.vias, getPosition: (o) => o.position, getRadius: (o) => o.radius, radiusUnits: "common", getFillColor: fill, pickable, updateTriggers: { getFillColor: [selNet, opacity, mode] } }),
    ];
    // the selected net on the copper layers that are not drawn: its own copper, in each layer's colour
    if (selNet > 0) {
      for (const L of [...board.geo.copper].reverse()) {
        if (drawn.includes(L)) continue;
        const cl = board.copper[L];
        const f = (x: { net: number }) => x.net === selNet;
        const data = { zones: cl.zones.filter(f), pads: cl.pads.filter(f), tracks: cl.tracks.filter(f), vias: cl.vias.filter(f) };
        if (!data.zones.length && !data.pads.length && !data.tracks.length && !data.vias.length) continue;
        const rgb = colourOf(L);
        out.push(...copperLayers(L, data, () => [...rgb, 150] as RGBA, false, "n"));
      }
    }
    for (const L of drawn) {
      const rgb = colourOf(L);
      const al = alphaBase(L);
      if (board.copper[L]) {
        out.push(...copperLayers(L, board.copper[L], itemFill(rgb, al), true, ""));
      } else if (board.art[L]) {
        out.push(new SolidPolygonLayer({ ...common, id: `a-${L}`, data: board.art[L], getPolygon: (o: { polygon: XY[][] }) => o.polygon, getFillColor: [...rgb, Math.round(al * 255)] as RGBA }));
      } else if (L === "Edge.Cuts") {
        out.push(new PathLayer({ ...common, id: "edge", data: board.outline, getPath: (o: XY[]) => o, getWidth: 0.05, widthUnits: "common", getColor: [...rgb, 255] as RGBA }));
      }
    }
    // the drill holes over drawn copper
    if (drawn.some((L) => board.copper[L])) {
      out.push(new ScatterplotLayer({ ...common, id: "holes", data: board.holes, getPosition: (o: { position: XY }) => o.position, getRadius: (o: { radius: number }) => o.radius, radiusUnits: "common", getFillColor: [8, 10, 12, 255] }));
    }
    // the board outline and the parts' outlines (the view's side)
    out.push(new PathLayer({ ...common, id: "outline", data: board.outline, getPath: (o: XY[]) => o, getWidth: 1.2, widthUnits: "pixels", getColor: [208, 210, 205, 200] }));
    if (outlines) {
      const side = orient.bottom ? "B" : "F";
      const cy = board.geo.footprints.filter((f) => f.side === side && f.pads.length).flatMap((f) => (f.courtyard ?? []).map((p) => ringXY(p[0], board.M)));
      out.push(new PathLayer({ ...common, id: "courtyards", data: cy, getPath: (o: XY[]) => [...o, o[0]], getWidth: 1, widthUnits: "pixels", getColor: [230, 232, 236, 110] }));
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
  }, [board, drawn, layer.id, mode, opacity, selNet, selPart, outlines, orient.bottom, modelMatrix, entries]);

  useEffect(() => {
    const dk = decks.current;
    if (!dk) return;
    dk.photo.setProps({ viewState, layers: tileLayers, width: vp.w, height: vp.h });
    dk.draw.setProps({ viewState, layers: drawLayers, width: vp.w, height: vp.h });
  });

  // ---- pointer: pan / pinch / hover / click
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const downAt = useRef<{ x: number; y: number } | null>(null);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const pick = (X: number, Y: number): PickingInfo | null => decks.current?.draw.pickObject({ x: X, y: Y, radius: 3 }) ?? null;
  const describe = (info: PickingInfo | null): string | null => {
    if (!board || !info?.object) return null;
    const o = info.object as PolyItem | PathItem | DotItem;
    const net = o.net ? board.geo.nets[o.net] : "(no net)";
    if (o.kind === "pad") {
      const p = board.geo.pads[(o as PolyItem).pad!], fp = board.geo.footprints[p.fp];
      const pin = board.parts.get(fp.ref)?.pins.find((q) => q.num === p.num);
      return `${fp.ref}.${p.num}${pin?.name ? ` (${pin.name})` : ""} · ${net} · ${o.layer}`;
    }
    if (o.kind === "via") return `via · ${net}`;
    if (o.kind === "track") return `track ${((o as PathItem).width).toFixed(3)} mm · ${net} · ${o.layer}`;
    return `zone · ${net} · ${o.layer}`;
  };
  const partAt = (X: number, Y: number): string | null => {
    if (!board) return null;
    const [x, y] = toBoard(v, vp.w, vp.h, X, Y);
    const side = orient.bottom ? "B" : "F";
    let best: string | null = null, area = Infinity;
    for (const f of board.geo.footprints) {
      if (!f.pads.length) continue;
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
    ready: !!board,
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
  const rotateBy = (dd: number) => setQuery({ rot: ((orient.rot + dd) % 360 + 360) % 360 || null });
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
    else if (k === "f" || k === "F") setQuery({ side: orient.bottom ? null : "bottom" });
    else if (k === "r") rotateBy(90);
    else if (k === "R") rotateBy(-90);
    else if (k === "h" || k === "H") setQuery({ fh: orient.flipH ? null : "1" });
    else if (k === "v" || k === "V") setQuery({ fv: orient.flipV ? null : "1" });
    else if (k === "Escape") setQuery({ net: null, part: null, pin: null });
    else if (k === "/") search.current?.focus();
    else if (k === "[" || k === "]") {
      const i = entries.indexOf(layer) + (k === "]" ? 1 : -1);
      if (i >= 0 && i < entries.length) setQuery({ l: entries[i].id });
    } else return;
    e.preventDefault();
  };

  // ---- search
  const [q, setQ] = useState("");
  const options = useMemo(() => board ? [...board.parts.keys()].sort(natcmp).concat(board.geo.nets.filter(Boolean).sort(natcmp)) : [], [board]);
  const doSearch = (s: string) => {
    if (!board || !s.trim()) return;
    const lo = s.trim().toLowerCase();
    const ref = [...board.parts.keys()].find((r) => r.toLowerCase() === lo) ??
      [...board.parts.values()].find((p) => (p.mpn ?? "").toLowerCase() === lo || p.value.toLowerCase() === lo)?.ref;
    if (ref) { setQuery({ part: ref, net: null, pin: null }); const bx = partBox(board, ref); if (bx) fitBoxMm(bx, 4); return; }
    const net = board.geo.nets.find((n) => n.toLowerCase() === lo) ?? board.geo.nets.filter((n) => n.toLowerCase().includes(lo))[0];
    if (net) { setQuery({ net, part: null, pin: null }); const nb = board.netBox[board.netIndex.get(net)!]; if (nb) fitBoxMm(nb, 1.3); }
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

  const groups = ["Copper", "Solder mask", "Silkscreen", "X-ray", "Photos", "Drawing only"]
    .map((g) => [g, entries.filter((e) => e.group === g)] as const).filter(([, ls]) => ls.length);
  const toggleShow = (id: string) => {
    const s = new Set(extra);
    if (s.has(id)) s.delete(id); else s.add(id);
    setQuery({ show: [...s].join(",") || null });
  };
  const help = layer.group === "X-ray" || (photo?.xray && layer.group === "Copper")
    ? "X-ray 1 is the raw X-ray of the whole board (every layer at once; copper and vias dark), the inner layers' photo; 2-4 are its renders (2 global contrast, copper dark; 3 + local detail; 4 the local detail alone, copper lighter)."
    : layer.id.startsWith("In") ? "Inner-layer photos: the copper artwork lines up; the drilled holes sit ~2-3 mil off the drawn vias (the fab's inner-layer offset of the original)." : "";

  return (
    <div className="lv lvb">
      <aside className="lv-panel" aria-label="Layers and display">
        <form className="lv-search" onSubmit={(e) => { e.preventDefault(); doSearch(q); }} role="search">
          <input ref={search} type="search" list="lv-opts" value={q} onChange={(e) => setQ(e.target.value)} placeholder="part, MPN or net; Enter" aria-label="Search parts and nets" />
          <datalist id="lv-opts">{options.slice(0, 2000).map((o) => <option key={o} value={o} />)}</datalist>
        </form>
        {groups.map(([name, ls]) => (
          <fieldset key={name}>
            <legend>{name}</legend>
            <div className="lv-layers">
              {ls.map((l) => {
                const drawable = !!(board?.copper[l.id] || board?.art[l.id] || l.id === "Edge.Cuts");
                return (
                  <div key={l.id} className="lv-row">
                    <button className={l.id === layer.id ? "on" : ""} aria-pressed={l.id === layer.id} onClick={() => setQuery({ l: l.id })}>
                      <span className="sw" style={{ background: l.color }} aria-hidden="true" />{l.label}
                      <span className="avail" aria-hidden="true">{l.photo ? "P" : ""}{drawable ? "R" : ""}</span>
                    </button>
                    {drawable && l.id !== layer.id && (
                      <button className={`eye${extra.includes(l.id) ? " on" : ""}`} aria-pressed={extra.includes(l.id)}
                              aria-label={`also draw ${l.label}`} title="also draw this layer" onClick={() => toggleShow(l.id)}>&#x25C9;</button>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend>Show</legend>
          <div className="seg" role="group" aria-label="Show">
            {(["photo", "both", "render"] as Mode[]).map((k) => (
              <button key={k} className={mode === k ? "on" : ""} aria-pressed={mode === k}
                      disabled={(k !== "render" && !canPhoto) || (k !== "photo" && !canRender)}
                      onClick={() => setQuery({ m: k === "both" ? null : k })}>{k === "render" ? "KiCad" : k}</button>
            ))}
          </div>
          <label className="slider">KiCad opacity {opacity}%
            <input type="range" min={0} max={100} value={opacity} disabled={mode !== "both"}
                   onChange={(e) => setQuery({ o: Number(e.target.value) === 60 ? null : e.target.value }, true)} />
          </label>
          <label><input type="checkbox" checked={swipe} disabled={!canPhoto || !canRender}
                        onChange={(e) => setQuery({ x: e.target.checked ? "0.5" : null })} /> swipe (photo | KiCad)</label>
          <label><input type="checkbox" checked={outlines} onChange={(e) => setQuery({ outl: e.target.checked ? null : "0" })} /> part outlines</label>
          <div className="seg" role="group" aria-label="Side">
            <button className={!orient.bottom ? "on" : ""} aria-pressed={!orient.bottom} onClick={() => setQuery({ side: null })}>top</button>
            <button className={orient.bottom ? "on" : ""} aria-pressed={orient.bottom} onClick={() => setQuery({ side: "bottom" })}>bottom</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>Orientation</legend>
          <div className="seg" role="group" aria-label="Rotate and flip">
            <button onClick={() => rotateBy(-90)} aria-label="Rotate 90 degrees counter-clockwise">&#x27F2; 90</button>
            <button onClick={() => rotateBy(90)} aria-label="Rotate 90 degrees clockwise">&#x27F3; 90</button>
            <button className={orient.flipH ? "on" : ""} aria-pressed={orient.flipH} onClick={() => setQuery({ fh: orient.flipH ? null : "1" })} title="flip left-right (h)">&#x21C6;</button>
            <button className={orient.flipV ? "on" : ""} aria-pressed={orient.flipV} onClick={() => setQuery({ fv: orient.flipV ? null : "1" })} title="flip up-down (v)">&#x21C5;</button>
          </div>
          <label className="slider">rotation {orient.rot}&deg;
            <input type="range" min={0} max={359} value={orient.rot} onChange={(e) => setQuery({ rot: Number(e.target.value) || null }, true)} />
          </label>
          <div className="seg">
            <button onClick={() => zoom(1.4, vp.w / 2, vp.h / 2)} aria-label="Zoom in">+</button>
            <button onClick={() => zoom(1 / 1.4, vp.w / 2, vp.h / 2)} aria-label="Zoom out">-</button>
            <button onClick={() => moveTo(null)}>fit</button>
            <button onClick={() => setQuery({ rot: null, fh: null, fv: null })} disabled={!transformed}>reset</button>
          </div>
        </fieldset>
        {help && <p className="small muted">{help}</p>}
        <p className="small muted keys">Hover: what is under the pointer; click a pad / track / via / zone: its net on every copper layer; click a part: its pins. Keys: arrows, + / -, 0, F side, r / R, h / v, [ ], / search, Esc.</p>
      </aside>
      <div className="lv-view" ref={host} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={(e) => { ptrs.current.delete(e.pointerId); downAt.current = null; }}
           onPointerLeave={() => setTip(null)} onKeyDown={onKey}
           onDoubleClick={(e) => { const r = host.current!.getBoundingClientRect(); zoom(2, e.clientX - r.left, e.clientY - r.top); }}
           aria-label={`${m.id} ${layer.label}`} role="application">
        <div ref={photoEl} className="lv-deck" />
        <div ref={drawEl} className="lv-deck" style={{ clipPath: swipe ? `inset(0 0 0 ${splitPx}px)` : undefined }} />
        {!board && <div className="lv-loading">Loading the board's geometry...</div>}
        {tip && <div className="lv-tip" style={{ left: tip.x + 14, top: tip.y + 12 }}>{tip.text}</div>}
        {swipe && (
          <div className="lv-split" style={{ left: splitPx }}>
            <button aria-label="Swipe line: drag" onPointerDown={dragSplit}>&#x2194;</button>
            <span className="lbl l">photo</span><span className="lbl r">KiCad</span>
          </div>
        )}
        <div className="lv-info">
          {orient.bottom ? "bottom view (mirrored)" : "top view"}
          {transformed && <> &middot; {orient.rot ? `rotated ${orient.rot}°` : ""}{orient.flipH ? " flipped left-right" : ""}{orient.flipV ? " flipped up-down" : ""}</>}
          {" "}&middot; {layer.label}
          {mode !== "render" && photo && <> &middot; {photo.credit}</>}
        </div>
      </div>
      <Selection m={m} board={board} net={selNet} part={selPart} pin={selPin} onFit={fitBoxMm} />
    </div>
  );
}

function mix(rgb: [number, number, number], t: number): [number, number, number] {
  return [Math.round(rgb[0] + (255 - rgb[0]) * t), Math.round(rgb[1] + (255 - rgb[1]) * t), Math.round(rgb[2] + (255 - rgb[2]) * t)];
}

function Selection({ m, board, net, part, pin, onFit }: { m: BoardMeta; board: Board | null; net: number; part: string | null; pin: string | null;
  onFit: (b: [number, number, number, number], pad?: number) => void }) {
  if (!board) return <aside className="lv-sel" aria-label="Selection" />;
  const p = part ? board.parts.get(part) : undefined;
  const netName = net > 0 ? board.geo.nets[net] : null;
  const netLink = (n: string) => (
    <button className="linklike" onClick={() => setQuery({ net: n || null, part: null, pin: null })}>{n || "(no net)"}</button>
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
        <h3>Net {netName}</h3>
        {sch.size > 0 && <p className="small muted">in the schematic: {[...sch].join(", ")}</p>}
        <p className="small">{pins.length} pads, {board.netVias[net].length} vias; copper on {layers.join(", ") || "-"}.{" "}
          {board.netBox[net] && <button className="linklike" onClick={() => onFit(board.netBox[net]!, 1.3)}>zoom to it</button>}</p>
        <ul className="lv-pins">
          {pins.map((q) => (
            <li key={q.ref + "." + q.num}>
              <button className="linklike" onClick={() => setQuery({ part: q.ref, pin: q.num })}>{q.ref}.{q.num}</button>
              {q.name && <span className="muted"> {q.name}</span>}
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
          {p.mpn && <tr><th>MPN</th><td>{p.mpn}{p.manufacturer ? ` (${p.manufacturer})` : ""}</td></tr>}
          {p.replacement_mpn && <tr><th>replacement</th><td>{p.replacement_mpn}{p.replacement_manufacturer ? ` (${p.replacement_manufacturer})` : ""}</td></tr>}
          {p.description && <tr><th>description</th><td>{p.description}</td></tr>}
          <tr><th>side</th><td>{p.side === "B" ? "bottom" : "top"}{p.dnp ? " · not fitted" : ""}</td></tr>
          <tr><th>footprint</th><td>{p.fp}</td></tr>
        </tbody></table>
        <p className="small">
          {bx && <button className="linklike" onClick={() => onFit(bx, 4)}>zoom to it</button>}{" · "}
          <a href={boardHref(m.id, "3d", { part: p.ref })}>in 3D</a>{" · "}
          <a href={boardHref(m.id, "schematic", { part: p.ref })}>in the schematic</a>
          {p.datasheet && /^https?:/.test(p.datasheet) && <>{" · "}<a href={p.datasheet} rel="noopener noreferrer">datasheet</a></>}
        </p>
        <table className="pins small">
          <thead><tr><th>pin</th><th>name</th><th>net</th></tr></thead>
          <tbody>{p.pins.map((q) => (
            <tr key={q.num} className={q.num === pin ? "sel" : undefined}><td>{q.num}</td><td>{q.name ?? ""}</td><td>{netLink(q.net)}</td></tr>
          ))}</tbody>
        </table>
      </section>
    );
  }
  return (
    <aside className="lv-sel" aria-label="Selection" aria-live="polite">
      {!netBlock && !partBlock && <p className="small muted">Click a pad, track, via or zone for its net, or a part for its pins. Search by part, MPN or net.</p>}
      {netBlock}
      {partBlock}
      {(netBlock || partBlock) && <p><button onClick={() => setQuery({ net: null, part: null, pin: null })}>clear (Esc)</button></p>}
    </aside>
  );
}

