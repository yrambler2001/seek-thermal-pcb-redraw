// A small 2D view of one board for the pair page (docs/SITE.md section 4, phase C): the copper layer on the connector's
// side (seen from that side: the bottom mirrored; turned as the site turns the board, docs/SITE.md section 39), every
// pad, the connector's pads in colour, the selected pin and its net's copper on that layer highlighted. Click a
// connector pad -> onPick(pin). Canvas 2D; the view fits the board or the connector (toggle).
import { useEffect, useMemo, useRef, useState } from "react";
import type { BoardMeta, Part } from "../types";
import { loadJson } from "../data";
import { boardHref } from "../router";
import { buildBoard, partBox, ringXY, type Board, type Geometry, type XY } from "../geom";
import { defaultRot, fitZoom, toBoard, toScreen, type View } from "../viewxf";
import { useT } from "../i18n";

export default function BoardMini({ m, conn, pin, onPick }: { m: BoardMeta; conn: string; pin: string | null; onPick: (pin: string) => void }) {
  // (the canvas draws the pads' numbers only: no words to redraw on a language switch)
  const { t } = useT();
  const [board, setBoard] = useState<Board | null>(null);
  const [close, setClose] = useState(true);
  useEffect(() => {
    let live = true;
    // copper only: no art.json (site review 3, N6)
    Promise.all([
      loadJson<Geometry>(`boards/${m.id}/geometry.json`),
      loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`),
    ]).then(([g, p]) => live && setBoard(buildBoard(g, {}, p.parts, m.frame.margin_mil)), () => undefined);
    return () => { live = false; };
  }, [m]);
  const cv = useRef<HTMLCanvasElement>(null);
  // 0 until measured: a guessed width drawn before the first measure could widen the grid column (site review 6, S2)
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = cv.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const info = useMemo(() => {
    if (!board) return null;
    const fi = board.fpByRef.get(conn);
    if (fi === undefined) return null;
    const fp = board.geo.footprints[fi];
    const L = fp.side === "B" ? "B.Cu" : "F.Cu";
    const pads = fp.pads.map((i) => ({ i, pad: board.geo.pads[i] }));
    return { fp, L, pads, box: partBox(board, conn)! };
  }, [board, conn]);
  const view = useMemo((): View | null => {
    if (!board || !info) return null;
    const [, , bw, bh] = m.frame.box_mm;
    // the board's default orientation of the site's views (board.json turn; docs/SITE.md section 39), on its side
    const o = { rot: defaultRot(m.turn, info.fp.side === "B"), sd: info.fp.side === "B" ? -1 as const : 1 as const, fh: 1 as const, fv: 1 as const };
    if (close) {
      const [x0, y0, x1, y1] = info.box;
      const w = (x1 - x0) * 1.6 + 1, h = (y1 - y0) * 1.6 + 1;
      return { ...o, z: fitZoom(o, size.w, size.h, w, h, 1), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
    }
    return { ...o, z: fitZoom(o, size.w, size.h, bw, bh), cx: bw / 2, cy: bh / 2 };
  }, [board, info, close, size, m]);
  const selPad = info && pin ? info.pads.find((p) => p.pad.num === pin) : undefined;
  const selNet = selPad?.pad.net ?? 0;
  const netName = board && selNet ? board.geo.nets[selNet] : "";
  useEffect(() => {
    const c = cv.current;
    if (!c || !board || !info || !view || !size.w || !size.h) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = size.w * dpr; c.height = size.h * dpr;
    c.style.width = size.w + "px"; c.style.height = size.h + "px";
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = "#0d1418"; g.fillRect(0, 0, size.w, size.h);
    const P = (p: XY) => toScreen(view, size.w, size.h, p[0], p[1]);
    const ring = (r: XY[]) => { const a = P(r[0]); g.moveTo(a[0], a[1]); for (let i = 1; i < r.length; i++) { const q = P(r[i]); g.lineTo(q[0], q[1]); } g.closePath(); };
    g.beginPath(); board.outline.forEach(ring); g.fillStyle = "#1f2b22"; g.fill("evenodd");
    g.strokeStyle = "#9aa3a0"; g.lineWidth = 1; g.stroke();
    const cl = board.copper[info.L];
    const fill = (match: (n: number) => boolean, style: string) => {
      g.fillStyle = style; g.strokeStyle = style; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath(); cl.zones.filter((z) => match(z.net)).forEach((z) => z.polygon.forEach(ring)); g.fill("nonzero");
      g.beginPath(); cl.pads.filter((p) => match(p.net)).forEach((p) => p.polygon.forEach(ring)); g.fill("nonzero");
      for (const t of cl.tracks) if (match(t.net)) {
        g.lineWidth = Math.max(1, t.width * view.z); g.beginPath();
        const a = P(t.path[0]); g.moveTo(a[0], a[1]);
        for (let i = 1; i < t.path.length; i++) { const q = P(t.path[i]); g.lineTo(q[0], q[1]); }
        g.stroke();
      }
      g.beginPath();
      for (const v of cl.vias) if (match(v.net)) { const q = P(v.position); g.moveTo(q[0] + v.radius * view.z, q[1]); g.arc(q[0], q[1], v.radius * view.z, 0, 2 * Math.PI); }
      g.fill();
    };
    fill(() => true, selNet ? "#6b4a3555" : "#b0703f");
    if (selNet) fill((n) => n === selNet, "#ffd34a");
    // the connector's pads, numbered when there is room
    for (const { pad } of info.pads) {
      const polys = pad.poly ?? pad.poly_by_layer?.[info.L] ?? Object.values(pad.poly_by_layer ?? {})[0] ?? [];
      g.beginPath();
      for (const poly of polys) ring(ringXY(poly[0], board.M));
      g.fillStyle = pad.num === pin ? "#ff47d6" : "#e8c070";
      g.fill();
      if (pad.num === pin) { g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); }
    }
    if (view.z > 25) {
      g.fillStyle = "#111"; g.font = `${Math.min(12, view.z * 0.35)}px system-ui`; g.textAlign = "center"; g.textBaseline = "middle";
      for (const { pad } of info.pads) { const q = P([pad.at[0] / 1000 + board.M, pad.at[1] / 1000 + board.M]); g.fillText(pad.num, q[0], q[1]); }
    }
    // the holes
    g.fillStyle = "#000"; g.beginPath();
    for (const h of board.holes) { const q = P(h.position); g.moveTo(q[0] + h.radius * view.z, q[1]); g.arc(q[0], q[1], h.radius * view.z, 0, 2 * Math.PI); }
    g.fill();
  }, [board, info, view, size, pin, selNet]);
  const click = (e: React.MouseEvent) => {
    if (!board || !info || !view) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const [x, y] = toBoard(view, size.w, size.h, e.clientX - r.left, e.clientY - r.top);
    let best: string | null = null, d = Infinity;
    for (const { pad } of info.pads) {
      const dd = Math.hypot(pad.at[0] / 1000 + board.M - x, pad.at[1] / 1000 + board.M - y);
      if (dd < d) { d = dd; best = pad.num; }
    }
    if (best && d < 0.8) onPick(best);
  };
  return (
    <div className="mini">
      <div className="mini-bar small">
        <strong>{m.id}</strong> {conn} <span className="muted">{info?.fp.side === "B" ? t("boardMini:side.below", { layer: info.L }) : `(${info?.L ?? ""})`}</span>
        <button className="linklike" onClick={() => setClose(!close)}>{close ? t("boardMini:fit.board") : t("boardMini:fit.connector")}</button>
        {/* the board itself at the joined pin (site review 3, S5) */}
        <a href={boardHref(m.id, "layers", { part: conn, pin: pin ?? undefined, net: netName || undefined, l: info?.L,
                                             side: info?.fp.side === "B" ? "bottom" : undefined })}>{t("viewer:link.layers")}</a>
        <a href={boardHref(m.id, "schematic", { part: conn, pin: pin ?? undefined, net: netName || undefined })}>{t("viewer:link.schematic")}</a>
      </div>
      <div className="mini-view">
        <canvas ref={cv} onClick={click} aria-label={pin ? t("boardMini:canvas.pin", { board: m.id, conn, pin }) : `${m.id}: ${conn}`} role="img"
                data-rot={view?.rot ?? 0} />
        {!board && <div className="m3d-status">{t("common:loading")}</div>}
      </div>
      {selPad && <p className="small">{conn}.{pin}: <strong>{board!.geo.nets[selNet] || t("common:noNet")}</strong></p>}
    </div>
  );
}
