// The board's geometry for the Layers viewer (docs/SITE.md section 5: geometry.json, art.json, parts.json), turned
// into deck.gl-ready lists once per board. World coordinates = the frame's box in mm (board frame mm + the margin), the
// same box as the photo tiles. Net ids index geometry.nets (0 = no net).
import type { Part } from "./types";

type Ring = number[];
type Poly = Ring[];

export interface Geometry {
  units: "um";
  origin_kicad_mm: [number, number];
  size: [number, number];
  copper: string[];
  nets: string[];
  outline: Poly[];
  // body: the part's outline as the Boardview draws it (polylines, flat um; Fab, else courtyard, else the pads' box:
  // body_kind "box"; docs/SITE.md section 41); older data: none (courtyard only)
  footprints: { ref: string; value: string; side: "F" | "B"; bbox: [number, number, number, number]; courtyard?: Poly[];
                body?: Ring[]; body_kind?: "body" | "box"; pads: number[] }[];
  pads: { fp: number; num: string; net: number; layers: string[]; flashed?: string[]; at: [number, number]; poly?: Poly[]; poly_by_layer?: Record<string, Poly[]>; drill?: [number, number] }[];
  tracks: Record<string, number[][]>;
  arcs: Record<string, number[][]>;
  vias: { at: [number, number]; drill: number; net: number; span: [string, string]; d: Record<string, number> }[];
  zones: { layer: string; net: number; polys: Poly[] }[];
}

export type XY = [number, number];
export interface PolyItem { polygon: XY[][]; net: number; kind: "zone" | "pad"; pad?: number; layer: string }
export interface PathItem { path: XY[]; width: number; net: number; kind: "track"; layer: string }
export interface DotItem { position: XY; radius: number; net: number; kind: "via"; via: number; layer: string }
export interface Hole { position: XY; radius: number }

export interface CopperLayer {
  zones: PolyItem[];
  pads: PolyItem[];
  tracks: PathItem[];
  vias: DotItem[];
}

export interface Board {
  geo: Geometry;
  M: number; // the margin, mm
  copper: Record<string, CopperLayer>;
  art: Record<string, { polygon: XY[][] }[]>;
  holes: Hole[];
  outline: XY[][];
  netIndex: Map<string, number>;
  netPads: number[][]; // net -> pad indices
  netVias: number[][];
  netLayers: Set<string>[];
  netBox: ([number, number, number, number] | null)[];
  parts: Map<string, Part>;
  fpByRef: Map<string, number>;
}

export function ringXY(r: Ring, M: number): XY[] {
  return ring(r, M);
}

function ring(r: Ring, M: number): XY[] {
  const out: XY[] = [];
  for (let i = 0; i + 1 < r.length; i += 2) out.push([r[i] / 1000 + M, r[i + 1] / 1000 + M]);
  return out;
}

function arcPoints(a: number[], M: number): XY[] {
  // start, mid, end (um) -> polyline
  const [x0, y0, xm, ym, x1, y1] = a;
  const d = 2 * (x0 * (ym - y1) + xm * (y1 - y0) + x1 * (y0 - ym));
  if (Math.abs(d) < 1e-9) return [[x0 / 1000 + M, y0 / 1000 + M], [x1 / 1000 + M, y1 / 1000 + M]];
  const ux = ((x0 * x0 + y0 * y0) * (ym - y1) + (xm * xm + ym * ym) * (y1 - y0) + (x1 * x1 + y1 * y1) * (y0 - ym)) / d;
  const uy = ((x0 * x0 + y0 * y0) * (x1 - xm) + (xm * xm + ym * ym) * (x0 - x1) + (x1 * x1 + y1 * y1) * (xm - x0)) / d;
  const r = Math.hypot(x0 - ux, y0 - uy);
  const a0 = Math.atan2(y0 - uy, x0 - ux), am = Math.atan2(ym - uy, xm - ux), a1 = Math.atan2(y1 - uy, x1 - ux);
  const norm = (v: number) => ((v % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let sw = norm(a1 - a0);
  if (norm(am - a0) > sw) sw -= 2 * Math.PI;
  const n = Math.max(4, Math.ceil(Math.abs(sw) / (Math.PI / 24)));
  const out: XY[] = [];
  for (let i = 0; i <= n; i++) {
    const t = a0 + (sw * i) / n;
    out.push([(ux + r * Math.cos(t)) / 1000 + M, (uy + r * Math.sin(t)) / 1000 + M]);
  }
  return out;
}

export function buildBoard(geo: Geometry, art: Record<string, Poly[]>, parts: Part[], marginMil: number): Board {
  const M = (marginMil * 25.4) / 1000;
  const copper: Record<string, CopperLayer> = {};
  const netLayers = geo.nets.map(() => new Set<string>());
  const netBox: ([number, number, number, number] | null)[] = geo.nets.map(() => null);
  const grow = (net: number, pts: XY[]) => {
    if (!net) return;
    let b = netBox[net];
    for (const [x, y] of pts) {
      if (!b) b = netBox[net] = [x, y, x, y];
      else { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    }
  };
  for (const L of geo.copper) copper[L] = { zones: [], pads: [], tracks: [], vias: [] };
  for (const z of geo.zones) {
    const c = copper[z.layer];
    if (!c) continue;
    for (const p of z.polys) {
      const polygon = p.map((r) => ring(r, M));
      c.zones.push({ polygon, net: z.net, kind: "zone", layer: z.layer });
    }
    if (z.net) netLayers[z.net].add(z.layer);
  }
  const netPads: number[][] = geo.nets.map(() => []);
  geo.pads.forEach((p, i) => {
    if (p.net) netPads[p.net].push(i);
    const flashed = p.flashed ?? p.layers;
    for (const L of flashed) {
      const c = copper[L];
      const polys = p.poly ?? p.poly_by_layer?.[L];
      if (!c || !polys) continue;
      for (const poly of polys) {
        const polygon = poly.map((r) => ring(r, M));
        c.pads.push({ polygon, net: p.net, kind: "pad", pad: i, layer: L });
        grow(p.net, polygon[0]);
      }
      if (p.net) netLayers[p.net].add(L);
    }
  });
  for (const L of geo.copper) {
    for (const t of geo.tracks[L] ?? []) {
      const path: XY[] = [[t[0] / 1000 + M, t[1] / 1000 + M], [t[2] / 1000 + M, t[3] / 1000 + M]];
      copper[L].tracks.push({ path, width: t[4] / 1000, net: t[5], kind: "track", layer: L });
      if (t[5]) netLayers[t[5]].add(L);
      grow(t[5], path);
    }
    for (const a of geo.arcs[L] ?? []) {
      const path = arcPoints(a, M);
      copper[L].tracks.push({ path, width: a[6] / 1000, net: a[7], kind: "track", layer: L });
      if (a[7]) netLayers[a[7]].add(L);
      grow(a[7], path);
    }
  }
  const netVias: number[][] = geo.nets.map(() => []);
  const holes: Hole[] = [];
  geo.vias.forEach((v, i) => {
    const pos: XY = [v.at[0] / 1000 + M, v.at[1] / 1000 + M];
    if (v.net) netVias[v.net].push(i);
    for (const [L, d] of Object.entries(v.d)) {
      if (d > 0 && copper[L]) copper[L].vias.push({ position: pos, radius: d / 2000, net: v.net, kind: "via", via: i, layer: L });
    }
    holes.push({ position: pos, radius: v.drill / 2000 });
    grow(v.net, [pos]);
  });
  for (const p of geo.pads) if (p.drill) holes.push({ position: [p.at[0] / 1000 + M, p.at[1] / 1000 + M], radius: Math.max(...p.drill) / 2000 });
  return {
    geo, M, copper, art: buildArt(art, M), holes, outline: geo.outline.flatMap((p) => p.map((r) => ring(r, M))),
    netIndex: new Map(geo.nets.map((n, i) => [n, i])), netPads, netVias, netLayers, netBox,
    parts: new Map(parts.map((p) => [p.ref, p])), fpByRef: new Map(geo.footprints.map((f, i) => [f.ref, i])),
  };
}

/** art.json's layers (mask / silk / paste / fab polygons) in world mm. */
export function buildArt(art: Record<string, Poly[]>, M: number): Board["art"] {
  const out: Board["art"] = {};
  for (const [L, polys] of Object.entries(art)) out[L] = polys.map((p) => ({ polygon: p.map((r) => ring(r, M)) }));
  return out;
}

/** The footprint box (world mm) of a part. */
export function partBox(b: Board, ref: string): [number, number, number, number] | null {
  const i = b.fpByRef.get(ref);
  if (i === undefined) return null;
  const [x0, y0, x1, y1] = b.geo.footprints[i].bbox;
  return [x0 / 1000 + b.M, y0 / 1000 + b.M, x1 / 1000 + b.M, y1 / 1000 + b.M];
}
