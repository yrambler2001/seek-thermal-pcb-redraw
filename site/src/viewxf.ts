// The 2D viewers' view transform (Layers, and the Boardview's own copy in tools/boardview_page.html): board millimetres
// -> screen pixels = C + z * R(rot) * F * (p - c), with F = diag(fx, fy): fx = -1 for the bottom view and / or a
// horizontal flip, fy = -1 for a vertical flip; C = the viewport centre, c = the view centre. Rotation, flips and the
// side are independent; hit tests go through the exact inverse (toBoard).
export interface Orient {
  rot: number; // degrees, clockwise on screen
  fx: 1 | -1;
  fy: 1 | -1;
}

export interface View extends Orient {
  z: number; // screen px per mm
  cx: number; // the view centre, mm (the viewer's own frame)
  cy: number;
}

/** rot / fh / fv / side of a URL query. */
export function orientOf(q: URLSearchParams): Orient & { fh: boolean; fv: boolean; bottom: boolean } {
  const r = Number(q.get("rot") ?? 0);
  const rot = Number.isFinite(r) ? ((Math.round(r) % 360) + 360) % 360 : 0;
  const fh = q.get("fh") === "1", fv = q.get("fv") === "1", bottom = q.get("side") === "bottom";
  return { rot, fx: (fh !== bottom ? -1 : 1) as 1 | -1, fy: (fv ? -1 : 1) as 1 | -1, fh, fv, bottom };
}

/** The 2 x 2 part of the transform without the zoom: [a, b, c, d] for (x, y) -> (a x + c y, b x + d y). */
export function linear(o: Orient): [number, number, number, number] {
  const t = (o.rot * Math.PI) / 180, cs = Math.cos(t), sn = Math.sin(t);
  return [cs * o.fx, sn * o.fx, -sn * o.fy, cs * o.fy];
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
