// The 2D viewers' view transform (Layers, Schematic, and the Boardview's own copy in tools/boardview_page.html): board
// millimetres -> screen pixels = C + z * F * R(rot) * S * (p - c), with S = diag(-1, 1) for the bottom view (the board
// seen from below: a mirror in BOARD space), R the rotation (degrees, clockwise on screen) and F = diag(fh, fv) the
// user's flips in SCREEN space, after the rotation (so "flip left-right" always mirrors the picture left-right, at any
// rotation). C = the viewport centre, c = the view centre. Every hit test goes through the exact inverse (toBoard).
export interface Orient {
  rot: number; // degrees, clockwise on screen
  sd: 1 | -1; // -1: the bottom view
  fh: 1 | -1; // -1: flipped left-right (screen)
  fv: 1 | -1; // -1: flipped up-down (screen)
}

export interface View extends Orient {
  z: number; // screen px per mm
  cx: number; // the view centre, mm (the viewer's own frame)
  cy: number;
}

export const IDENTITY: Orient = { rot: 0, sd: 1, fh: 1, fv: 1 };

/** rot / fh / fv / side of a URL query (+ the booleans, for buttons). */
export function orientOf(q: URLSearchParams): Orient & { flipH: boolean; flipV: boolean; bottom: boolean } {
  const r = Number(q.get("rot") ?? 0);
  const rot = Number.isFinite(r) ? ((Math.round(r) % 360) + 360) % 360 : 0;
  const flipH = q.get("fh") === "1", flipV = q.get("fv") === "1", bottom = q.get("side") === "bottom";
  return { rot, sd: bottom ? -1 : 1, fh: flipH ? -1 : 1, fv: flipV ? -1 : 1, flipH, flipV, bottom };
}

/** The 2 x 2 part of the transform without the zoom: [a, b, c, d] for (x, y) -> (a x + c y, b x + d y). */
export function linear(o: Orient): [number, number, number, number] {
  const t = (o.rot * Math.PI) / 180, cs = Math.cos(t), sn = Math.sin(t);
  // F * R * S = diag(fh, fv) * [[cs, -sn], [sn, cs]] * diag(sd, 1)
  return [o.fh * cs * o.sd, o.fv * sn * o.sd, -o.fh * sn, o.fv * cs];
}

export function toScreen(v: View, vw: number, vh: number, x: number, y: number): [number, number] {
  const [a, b, c, d] = linear(v);
  const dx = x - v.cx, dy = y - v.cy;
  return [vw / 2 + v.z * (a * dx + c * dy), vh / 2 + v.z * (b * dx + d * dy)];
}

export function toBoard(v: View, vw: number, vh: number, X: number, Y: number): [number, number] {
  const [a, b, c, d] = linear(v);
  const det = a * d - b * c;
  const sx = (X - vw / 2) / v.z, sy = (Y - vh / 2) / v.z;
  return [v.cx + (d * sx - c * sy) / det, v.cy + (-b * sx + a * sy) / det];
}

/** The zoom at which a w x h box fits the viewport in this orientation. */
export function fitZoom(o: Orient, vw: number, vh: number, w: number, h: number, margin = 0.96): number {
  const t = (o.rot * Math.PI) / 180, cs = Math.abs(Math.cos(t)), sn = Math.abs(Math.sin(t));
  return Math.min(vw / (cs * w + sn * h), vh / (sn * w + cs * h)) * margin;
}

/** Zoom by `k` keeping the board point under the screen point (X, Y) in place. */
export function zoomAt(v: View, vw: number, vh: number, k: number, X: number, Y: number, zmin: number, zmax: number): View {
  const p = toBoard(v, vw, vh, X, Y);
  const z = Math.min(zmax, Math.max(zmin, v.z * k));
  const n = { ...v, z };
  const q = toBoard(n, vw, vh, X, Y);
  return { ...n, cx: n.cx + p[0] - q[0], cy: n.cy + p[1] - q[1] };
}

/** Pan by a screen delta. */
export function panBy(v: View, dX: number, dY: number): View {
  const [a, b, c, d] = linear(v);
  const det = a * d - b * c;
  const sx = dX / v.z, sy = dY / v.z;
  return { ...v, cx: v.cx - (d * sx - c * sy) / det, cy: v.cy - (-b * sx + a * sy) / det };
}

/** The CSS matrix() that puts an element whose local px are (board mm * z) where toScreen says. */
export function cssMatrix(v: View, vw: number, vh: number): string {
  const [a, b, c, d] = linear(v);
  const e = vw / 2 - v.z * (a * v.cx + c * v.cy), f = vh / 2 - v.z * (b * v.cx + d * v.cy);
  return `matrix(${a},${b},${c},${d},${e},${f})`;
}
