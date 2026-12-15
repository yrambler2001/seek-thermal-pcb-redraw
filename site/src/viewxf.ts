// The 2D viewers' view transform (Layers, Schematic, Boardview): board
// millimetres -> screen pixels = C + z * F * R(rot) * S * (p - c), with S = diag(-1, 1) for the bottom view (the board
// seen from below: a mirror in BOARD space), R the rotation (degrees, clockwise on screen) and F = diag(fh, fv) the
// user's flips in SCREEN space, after the rotation (so "flip left-right" always mirrors the picture left-right, at any
// rotation). C = the viewport centre, c = the view centre. Every hit test goes through the exact inverse (toBoard).
import { t } from "./i18n";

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

/** The board's default rotation in the site's 2D views (docs/SITE.md section 39): board.json `turn` = degrees
 *  COUNTER-clockwise seen from the top (S304_Nano_27FPS: 90, the other boards 0), as this transform's clockwise `rot`:
 *  the top view (360 - turn), the bottom view `turn` (the same physical turn seen from below goes the other way: the
 *  bottom view = the top view mirrored left-right on screen, as the 3D tab's bottom view). */
export function defaultRot(turn: number | undefined, bottom: boolean): number {
  const t = ((Math.round(turn ?? 0) % 360) + 360) % 360;
  return bottom ? t : (360 - t) % 360;
}

export type Oriented = Orient & { flipH: boolean; flipV: boolean; bottom: boolean; def: number; explicit: boolean };

/** rot / fh / fv / side of a URL query (+ the booleans, for buttons). `rot`, `fh` and `fv` are ABSOLUTE (relative to
 *  the board as drawn in KiCad, as every link made before section 39 meant them); a link with none of the three gets
 *  the board's default orientation (`turn`: defaultRot), with any of them it is taken as it stands (a missing rot = 0).
 *  `def` = the default rotation for this side, `explicit` = the link names the orientation. */
export function orientOf(q: URLSearchParams, turn = 0): Oriented {
  const bottom = q.get("side") === "bottom";
  const def = defaultRot(turn, bottom);
  const explicit = q.has("rot") || q.has("fh") || q.has("fv");
  const r = explicit ? Number(q.get("rot") ?? 0) : def;
  const rot = Number.isFinite(r) ? ((Math.round(r) % 360) + 360) % 360 : 0;
  const flipH = q.get("fh") === "1", flipV = q.get("fv") === "1";
  return { rot, sd: bottom ? -1 : 1, fh: flipH ? -1 : 1, fv: flipV ? -1 : 1, flipH, flipV, bottom, def, explicit };
}

/** The URL changes for a new orientation (rot, flips) on the current side: nothing written when it is the board's
 *  default (no flips, rot = def); otherwise rot is always written (0 too: a board whose default is not 0), with the
 *  flips. Keeps the meaning of orientOf above. */
export function orientQuery(o: { rot: number; flipH: boolean; flipV: boolean; def: number }): Record<string, string | null> {
  const rot = ((Math.round(o.rot) % 360) + 360) % 360;
  if (!o.flipH && !o.flipV && rot === o.def) return { rot: null, fh: null, fv: null };
  return { rot: String(rot), fh: o.flipH ? "1" : null, fv: o.flipV ? "1" : null };
}

/** The orientation buttons / keys of a 2D viewer on top of orientOf / orientQuery: rotate, flip, reset (`set` =
 *  router.setQuery). `transformed`: the view differs from the board's default (what reset goes back to). */
export function orientActions(o: Oriented, set: (q: Record<string, string | null>, replace?: boolean) => void) {
  return {
    transformed: o.rot !== o.def || o.flipH || o.flipV,
    rotateTo: (rot: number, replace = false) => set(orientQuery({ ...o, rot }), replace),
    rotateBy: (d: number) => set(orientQuery({ ...o, rot: o.rot + d })),
    flipH: () => set(orientQuery({ ...o, flipH: !o.flipH })),
    flipV: () => set(orientQuery({ ...o, flipV: !o.flipV })),
    reset: () => set({ rot: null, fh: null, fv: null }),
  };
}

/** The viewers' info line after "top view" / "bottom view": " · rotated 90° flipped left-right" (rot relative to the
 *  board as drawn; "as drawn in KiCad" for 0 on a turned board) when the view is not the board's default; " · turned
 *  90° as the site shows this board" (the turn counter-clockwise from the top) at a turned board's default; "" else.
 *  In the language in use (viewer:info.*): call it while rendering. */
export function orientNote(o: Oriented, turn?: number): string {
  if (o.rot !== o.def || o.flipH || o.flipV)
    return ` · ${o.rot ? t("viewer:info.rotated", { deg: o.rot }) : o.def ? t("viewer:info.asDrawn") : ""}` +
      `${o.flipH ? " " + t("viewer:info.flippedH") : ""}${o.flipV ? " " + t("viewer:info.flippedV") : ""}`;
  const deg = ((Math.round(turn ?? 0) % 360) + 360) % 360;
  return deg ? ` · ${t("viewer:info.turned", { deg })}` : "";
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
