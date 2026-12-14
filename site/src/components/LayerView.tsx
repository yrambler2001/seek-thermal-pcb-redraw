// Phase A's Layers tab (docs/SITE.md section 4): one layer at a time, the photo (rectified preview) and KiCad's SVG of
// the layer in one pan / zoom box. Both cover exactly the frame's box (board outline + 40 mil, board.json frame.box_mm),
// so they line up with no per-image transform. Photo / render / both, render opacity, a swipe line, top / bottom,
// rotation and flips (src/viewxf.ts). Besides KiCad's layers: the X-rays (X-ray 1 = the raw X-ray, the inner layers'
// photo; 2-4 its renders) and every photo on its own.
// URL state: l (layer id, or photo:<slug>), m (photo|render|both), o (opacity %), x (swipe split 0..1; absent = off),
// side, rot (degrees), fh / fv (1 = flipped), z (px per mm), cx / cy (the view centre in board mm, origin = the
// outline's top-left).
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BoardMeta, PhotoInfo, SiteIndex } from "../types";
import { dataUrl } from "../data";
import { setQuery } from "../router";
import { cssMatrix, fitZoom, orientOf, panBy, toBoard, zoomAt, type View } from "../viewxf";
import { PanelFold, usePanel } from "./Panels";
import { FullscreenButton, useFullscreen } from "./Fullscreen";

type Mode = "photo" | "render" | "both";
interface Entry {
  id: string;
  label: string;
  group: string;
  color: string;
  svg?: string;
  photo?: PhotoInfo;
}
const GROUP_ORDER = ["Copper", "Solder mask", "Silkscreen", "X-ray", "Photos", "Drawing only"];

function num(q: URLSearchParams, k: string): number | null {
  const v = q.get(k);
  if (v === null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** KiCad's layers (with their photo), the X-rays and every photo by itself. */
export function entriesOf(m: BoardMeta): Entry[] {
  const byId = new Map(m.photos.map((p) => [p.id, p]));
  const out: Entry[] = [];
  for (const l of m.layers) {
    if (l.kind === "xray") continue; // listed from the photos below
    const group = l.kind === "copper" ? "Copper" : l.kind === "mask" ? "Solder mask" : l.kind === "silk" ? "Silkscreen" : "Drawing only";
    out.push({ id: l.id, label: l.id, group, color: l.color, svg: l.svg, photo: l.photo ? byId.get(l.photo) : undefined });
  }
  const xr = m.photos.filter((p) => p.xray);
  xr.sort((a, b) => (a.photo_layer === "XRayRaw" ? -1 : b.photo_layer === "XRayRaw" ? 1 : a.id.localeCompare(b.id)));
  for (const p of xr) {
    const label = p.photo_layer === "XRayRaw" ? "X-ray 1 raw" : p.id;
    out.push({ id: "photo:" + p.slug, label, group: "X-ray", color: "#dddddd", photo: p });
  }
  for (const p of m.photos.filter((q) => !q.xray)) {
    out.push({ id: "photo:" + p.slug, label: p.layers.join(" + "), group: "Photos", color: "#bbbbbb", photo: p });
  }
  // in the panel's order (the [ / ] keys walk it)
  return GROUP_ORDER.flatMap((g) => out.filter((e) => e.group === g));
}

export default function LayerView({ m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const entries = useMemo(() => entriesOf(m), [m]);
  const lid = query.get("l") ?? "F.Cu";
  // older links named an X-ray render by its label ("X-ray 2 global"): the same photo entry
  const layer = entries.find((l) => l.id === lid) ?? entries.find((l) => l.id === lid.replace(/[ +]/g, "-") || l.id === lid.replace(/ /g, "+")) ??
    entries.find((l) => l.photo?.id === lid && l.group === "X-ray") ?? entries[0];
  const photo = layer.photo;
  const canPhoto = !!photo;
  const canRender = !!layer.svg;
  let mode = (query.get("m") as Mode) ?? "both";
  if (mode === "photo" && !canPhoto) mode = canRender ? "render" : "photo";
  if (mode === "render" && !canRender) mode = "photo";
  if (mode === "both" && (!canPhoto || !canRender)) mode = canPhoto ? "photo" : "render";
  const opacity = Math.min(100, Math.max(0, num(query, "o") ?? 60));
  const split = num(query, "x");
  const swipe = split !== null && canPhoto && canRender;
  const orient = orientOf(query);
  const transformed = orient.rot !== 0 || orient.flipH || orient.flipV;

  const [, , bw, bh] = m.frame.box_mm;
  const marginMm = (m.frame.margin_mil * 25.4) / 1000;

  // the whole viewer goes full screen; its panel collapses (page) or is a drawer (full screen); docs/SITE.md section 29
  const box = useRef<HTMLDivElement>(null);
  const fs = useFullscreen(box);
  const [leftOpen, toggleLeft] = usePanel("layers-left", fs.active);

  // the viewport size
  const view = useRef<HTMLDivElement>(null);
  const [vp, setVp] = useState({ w: 800, h: 600 });
  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setVp({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setVp({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const fitZ = fitZoom(orient, vp.w, vp.h, bw, bh);
  const maxZ = 400;

  // camera (z, centre in box mm): local state, written to the URL with a delay (replace: no history entry per move)
  const urlCam = useMemo(() => {
    const z = num(query, "z"), cx = num(query, "cx"), cy = num(query, "cy");
    return z && cx !== null && cy !== null ? { z, cu: cx + marginMm, cv: cy + marginMm } : null;
  }, [query, marginMm]);
  const [cam, setCam] = useState<{ z: number; cu: number; cv: number } | null>(urlCam);
  const lastUrl = useRef<string>("");
  useEffect(() => {
    const key = urlCam ? `${urlCam.z}|${urlCam.cu}|${urlCam.cv}` : "fit";
    if (key !== lastUrl.current) {
      lastUrl.current = key;
      setCam(urlCam);
    }
  }, [urlCam]);
  const c = cam ?? { z: fitZ, cu: bw / 2, cv: bh / 2 };
  const v: View = { z: c.z, cx: c.cu, cy: c.cv, rot: orient.rot, sd: orient.sd, fh: orient.fh, fv: orient.fv };
  const timer = useRef<number>(0);
  const moveTo = useCallback((n: { z: number; cu: number; cv: number } | null) => {
    setCam(n);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const vals = n
        ? { z: n.z.toFixed(2), cx: (n.cu - marginMm).toFixed(3), cy: (n.cv - marginMm).toFixed(3) }
        : { z: null, cx: null, cy: null };
      lastUrl.current = n ? `${Number(vals.z)}|${Number(vals.cx) + marginMm}|${Number(vals.cy) + marginMm}` : "fit";
      setQuery(vals, true);
    }, 350);
  }, [marginMm]);
  const setView = (n: View) => moveTo({ z: n.z, cu: n.cx, cv: n.cy });
  const zoom = (k: number, X: number, Y: number) => setView(zoomAt(v, vp.w, vp.h, k, X, Y, fitZ * 0.5, maxZ));

  // pointers: one = pan, two = pinch
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".lv-split")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent) => {
    const p = ptrs.current;
    const prev = p.get(e.pointerId);
    if (!prev) return;
    const rect = view.current!.getBoundingClientRect();
    if (p.size === 1) {
      setView(panBy(v, e.clientX - prev.x, e.clientY - prev.y));
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
    } else if (p.size === 2) {
      const other = [...p.entries()].find(([k]) => k !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y);
      const d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (d0 > 0) zoom(d1 / d0, (e.clientX + other.x) / 2 - rect.left, (e.clientY + other.y) / 2 - rect.top);
    }
  };
  const onUp = (e: React.PointerEvent) => {
    ptrs.current.delete(e.pointerId);
  };
  const vRef = useRef({ v, vp, fitZ });
  vRef.current = { v, vp, fitZ };
  useEffect(() => {
    const el = view.current;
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
  const rotateBy = (d: number) => setQuery({ rot: ((orient.rot + d) % 360 + 360) % 360 || null });
  const resetOrient = () => setQuery({ rot: null, fh: null, fv: null });
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowLeft") setView(panBy(v, 60, 0));
    else if (k === "ArrowRight") setView(panBy(v, -60, 0));
    else if (k === "ArrowUp") setView(panBy(v, 0, 60));
    else if (k === "ArrowDown") setView(panBy(v, 0, -60));
    else if (k === "+" || k === "=") zoom(1.4, vp.w / 2, vp.h / 2);
    else if (k === "-") zoom(1 / 1.4, vp.w / 2, vp.h / 2);
    else if (k === "0") moveTo(null);
    // the side: Space, as in the boardview page (F is full screen)
    else if (k === " " && e.target === e.currentTarget) setQuery({ side: orient.bottom ? null : "bottom" });
    else if (k === "r") rotateBy(90);
    else if (k === "R") rotateBy(-90);
    else if (k === "h" || k === "H") setQuery({ fh: orient.flipH ? null : "1" });
    else if (k === "v" || k === "V") setQuery({ fv: orient.flipV ? null : "1" });
    else if (k === "[" || k === "]") {
      const i = entries.indexOf(layer) + (k === "]" ? 1 : -1);
      if (i >= 0 && i < entries.length) setQuery({ l: entries[i].id });
    } else return;
    e.preventDefault();
  };

  // the stage: the frame's box at the current zoom, placed by one CSS matrix (rotation and flips included)
  const W = bw * c.z, H = bh * c.z;
  const dpr = window.devicePixelRatio || 1;
  const big = photo && Math.max(W, H) * dpr > 2300 ? photo.previews["4096"] : undefined;
  const base = photo?.previews["2048"] ?? photo?.previews["1024"];
  const splitPx = (split ?? 0.5) * vp.w;
  // swipe: the drawing shows right of the screen line; the half-plane mapped into the stage's own px
  let clip: string | undefined;
  if (swipe) {
    const far = 4 * (vp.w + vp.h);
    const pts = [[splitPx, -far], [far, -far], [far, far], [splitPx, far]].map(([X, Y]) => {
      const [x, y] = toBoard(v, vp.w, vp.h, X, Y);
      return `${(x * c.z).toFixed(1)}px ${(y * c.z).toFixed(1)}px`;
    });
    clip = `polygon(${pts.join(",")})`;
  }
  const showPhoto = mode !== "render" && photo;
  const showRender = mode !== "photo" && layer.svg;

  // the swipe handle
  const dragSplit = (e: React.PointerEvent) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const r = view.current!.getBoundingClientRect();
    const move = (ev: PointerEvent) => setQuery({ x: Math.min(0.98, Math.max(0.02, (ev.clientX - r.left) / r.width)).toFixed(3) }, true);
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };

  const help =
    layer.group === "X-ray" || (photo?.xray && layer.group === "Copper")
      ? "The sensor boards' inner layers could not be photographed: their photo is an X-ray of the whole board (every layer at once). X-ray 1 is the raw image (the inner layers' photo; copper and vias dark), 2-4 are its renders (2: one global contrast curve, copper dark; 3: with the local detail added; 4: the local detail alone, copper lighter than its surroundings). The inner copper was read from them."
      : layer.group === "Photos"
        ? "One photo of the original by itself, aligned to the board (no KiCad drawing). Photos are stored in top view: bottom-side photos appear mirrored; use \"bottom\" to see them as from below."
        : layer.id.startsWith("In")
          ? "Inner layers were photographed after grinding the board down. The copper artwork lines up; the drilled holes sit ~2-3 mil off the drawn vias on these photos (the fab's inner-layer offset of the original board)."
          : layer.id.startsWith("B.")
            ? "All photos are stored in top view: a bottom layer appears mirrored. Use \"bottom\" to see it as from below."
            : "";
  const groups = GROUP_ORDER.map((g) => [g, entries.filter((e) => e.group === g)] as const).filter(([, ls]) => ls.length);

  return (
    <div className={`lv${leftOpen ? "" : " lc"}`} ref={box}>
      <aside className="lv-panel pl" aria-label="Layers and display">
        {groups.map(([name, ls]) => (
          <fieldset key={name}>
            <legend>{name}</legend>
            <div className="lv-layers">
              {ls.map((l) => (
                <button key={l.id} className={l.id === layer.id ? "on" : ""} aria-pressed={l.id === layer.id}
                        onClick={() => setQuery({ l: l.id })} title={`${l.photo ? "photo" : ""}${l.photo && l.svg ? " + " : ""}${l.svg ? "KiCad drawing" : ""}`}>
                  <span className="sw" style={{ background: l.color }} aria-hidden="true" />
                  {l.label}
                  <span className="avail" aria-hidden="true">{l.photo ? "P" : ""}{l.svg ? "R" : ""}</span>
                </button>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend>Show</legend>
          <div className="seg" role="group" aria-label="Show">
            {(["photo", "both", "render"] as Mode[]).map((k) => (
              <button key={k} className={mode === k ? "on" : ""} aria-pressed={mode === k}
                      disabled={(k !== "render" && !canPhoto) || (k !== "photo" && !canRender)}
                      onClick={() => setQuery({ m: k === "both" ? null : k })}>
                {k === "render" ? "KiCad" : k === "both" ? "both" : "photo"}
              </button>
            ))}
          </div>
          <label className="slider">KiCad opacity {opacity}%
            <input type="range" min={0} max={100} value={opacity} disabled={mode !== "both"}
                   onChange={(e) => setQuery({ o: Number(e.target.value) === 60 ? null : e.target.value }, true)} />
          </label>
          <label><input type="checkbox" checked={swipe} disabled={!canPhoto || !canRender}
                        onChange={(e) => setQuery({ x: e.target.checked ? "0.5" : null, m: e.target.checked ? null : query.get("m") })} /> swipe (photo | KiCad)</label>
          <div className="seg" role="group" aria-label="Side">
            <button className={!orient.bottom ? "on" : ""} aria-pressed={!orient.bottom} onClick={() => setQuery({ side: null })}>top</button>
            <button className={orient.bottom ? "on" : ""} aria-pressed={orient.bottom} onClick={() => setQuery({ side: "bottom" })}>bottom</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>Orientation</legend>
          <div className="seg" role="group" aria-label="Rotate and flip">
            <button onClick={() => rotateBy(-90)} aria-label="Rotate 90 degrees counter-clockwise" title="rotate left (R)">&#x27F2; 90</button>
            <button onClick={() => rotateBy(90)} aria-label="Rotate 90 degrees clockwise" title="rotate right (r)">&#x27F3; 90</button>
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
            <button onClick={resetOrient} disabled={!transformed} title="no rotation, no flips">reset</button>
          </div>
        </fieldset>
        {help && <p className="small muted">{help}</p>}
        <p className="small muted keys">Drag = pan, wheel / pinch = zoom, keys: arrows, + / -, 0 fit, Space side, r / R rotate, h / v flip, [ ] layer, F full screen.</p>
      </aside>
      <PanelFold side="l" name="Layers" open={leftOpen} onToggle={toggleLeft} />
      <div className="lv-view" ref={view} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={onUp} onKeyDown={onKey} onDoubleClick={(e) => {
             const r = view.current!.getBoundingClientRect();
             zoom(2, e.clientX - r.left, e.clientY - r.top);
           }}
           aria-label={`${m.id} ${layer.label}: ${mode === "both" ? "photo and KiCad drawing" : mode === "render" ? "KiCad drawing" : "photo"}`}
           role="img">
        <div className={`lv-stage${mode === "render" ? " dark" : ""}`}
             style={{ width: W, height: H, transform: cssMatrix(v, vp.w, vp.h) }}>
          {showPhoto && base && <img key={base.src} className="lv-photo" src={dataUrl(base.src)} alt="" draggable={false} />}
          {showPhoto && big && <img key={big.src} className="lv-photo" src={dataUrl(big.src)} alt="" draggable={false} />}
          {showRender && (
            <div className="lv-render"
                 style={{
                   background: layer.color,
                   opacity: mode === "both" ? opacity / 100 : 1,
                   WebkitMaskImage: `url("${dataUrl(layer.svg!)}")`,
                   maskImage: `url("${dataUrl(layer.svg!)}")`,
                   clipPath: clip,
                 }} />
          )}
        </div>
        {swipe && (
          <div className="lv-split" style={{ left: splitPx }}>
            <button aria-label="Swipe line: drag" onPointerDown={dragSplit}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.stopPropagation();
                        setQuery({ x: Math.min(0.98, Math.max(0.02, (split ?? 0.5) + (e.key === "ArrowLeft" ? -0.02 : 0.02))).toFixed(3) }, true);
                      }
                    }}>&#x2194;</button>
            <span className="lbl l">photo</span><span className="lbl r">KiCad</span>
          </div>
        )}
        <div className="lv-info">
          {orient.bottom ? "bottom view (mirrored)" : "top view"}
          {transformed && <> &middot; {orient.rot ? `rotated ${orient.rot}°` : ""}{orient.flipH ? " flipped left-right" : ""}{orient.flipV ? " flipped up-down" : ""}</>}
          {" "}&middot; {layer.label}
          {showPhoto && photo && <> &middot; {photo.credit}</>}
        </div>
      </div>
      <FullscreenButton fs={fs} />
    </div>
  );
}
