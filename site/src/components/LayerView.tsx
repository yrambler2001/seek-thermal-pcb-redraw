// Phase A's Layers tab (docs/SITE.md section 4): one layer at a time, the photo (rectified preview) and KiCad's SVG of
// the layer in one pan / zoom box. Both cover exactly the frame's box (board outline + 40 mil, board.json frame.box_mm),
// so they line up with no per-image transform. Photo / render / both, render opacity, a swipe line, top / bottom.
// URL state: l (layer), m (photo|render|both), o (opacity %), x (swipe split 0..1; absent = off), side, z (px per mm),
// cx / cy (the view centre in board mm, origin = the outline's top-left).
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BoardMeta, LayerInfo, SiteIndex } from "../types";
import { dataUrl } from "../data";
import { setQuery } from "../router";

type Mode = "photo" | "render" | "both";
const GROUPS: [string, (l: LayerInfo) => boolean][] = [
  ["Copper", (l) => l.kind === "copper"],
  ["Solder mask", (l) => l.kind === "mask"],
  ["Silkscreen", (l) => l.kind === "silk"],
  ["X-ray renders", (l) => l.kind === "xray"],
  ["Drawing only", (l) => ["paste", "fab", "edge"].includes(l.kind)],
];

function num(q: URLSearchParams, k: string): number | null {
  const v = q.get(k);
  if (v === null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export default function LayerView({ m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const layers = m.layers;
  const lid = query.get("l") ?? "F.Cu";
  const layer = layers.find((l) => l.id === lid) ?? layers[0];
  const photo = layer.photo ? m.photos.find((p) => p.id === layer.photo) : undefined;
  const canPhoto = !!photo;
  const canRender = !!layer.svg;
  let mode = (query.get("m") as Mode) ?? "both";
  if (mode === "photo" && !canPhoto) mode = canRender ? "render" : "photo";
  if (mode === "render" && !canRender) mode = "photo";
  if (mode === "both" && (!canPhoto || !canRender)) mode = canPhoto ? "photo" : "render";
  const opacity = Math.min(100, Math.max(0, num(query, "o") ?? 60));
  const split = num(query, "x");
  const swipe = split !== null && canPhoto && canRender;
  const flip = query.get("side") === "bottom";

  const [bx, by, bw, bh] = m.frame.box_mm;
  const marginMm = (m.frame.margin_mil * 25.4) / 1000;
  void bx;
  void by;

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
  const fitZ = Math.min(vp.w / bw, vp.h / bh) * 0.96;
  const maxZ = 400;

  // camera: local state, written to the URL with a delay (replace: no history entry per move)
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

  const s = flip ? -1 : 1;
  const zoomAt = useCallback((factor: number, sx: number, sy: number) => {
    const z1 = Math.min(maxZ, Math.max(fitZ * 0.5, c.z * factor));
    const u = c.cu + (s * (sx - vp.w / 2)) / c.z;
    const v = c.cv + (sy - vp.h / 2) / c.z;
    moveTo({ z: z1, cu: u - (s * (sx - vp.w / 2)) / z1, cv: v - (sy - vp.h / 2) / z1 });
  }, [c, s, vp, fitZ, moveTo]);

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
      moveTo({ z: c.z, cu: c.cu - (s * (e.clientX - prev.x)) / c.z, cv: c.cv - (e.clientY - prev.y) / c.z });
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
    } else if (p.size === 2) {
      const other = [...p.entries()].find(([k]) => k !== e.pointerId)![1];
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y);
      const d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (d0 > 0) zoomAt(d1 / d0, (e.clientX + other.x) / 2 - rect.left, (e.clientY + other.y) / 2 - rect.top);
    }
  };
  const onUp = (e: React.PointerEvent) => {
    ptrs.current.delete(e.pointerId);
  };
  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [zoomAt]);
  const onKey = (e: React.KeyboardEvent) => {
    const step = 60 / c.z;
    const k = e.key;
    if (k === "ArrowLeft") moveTo({ ...c, cu: c.cu - s * step });
    else if (k === "ArrowRight") moveTo({ ...c, cu: c.cu + s * step });
    else if (k === "ArrowUp") moveTo({ ...c, cv: c.cv - step });
    else if (k === "ArrowDown") moveTo({ ...c, cv: c.cv + step });
    else if (k === "+" || k === "=") zoomAt(1.4, vp.w / 2, vp.h / 2);
    else if (k === "-") zoomAt(1 / 1.4, vp.w / 2, vp.h / 2);
    else if (k === "0") moveTo(null);
    else if (k === "f" || k === "F") setQuery({ side: flip ? null : "bottom" });
    else if (k === "[" || k === "]") {
      const i = layers.indexOf(layer) + (k === "]" ? 1 : -1);
      if (i >= 0 && i < layers.length) setQuery({ l: layers[i].id });
    } else return;
    e.preventDefault();
  };

  // the stage (the frame's box at the current zoom)
  const W = bw * c.z, H = bh * c.z;
  const left = flip ? vp.w / 2 - (bw - c.cu) * c.z : vp.w / 2 - c.cu * c.z;
  const top = vp.h / 2 - c.cv * c.z;
  const dpr = window.devicePixelRatio || 1;
  const big = photo && W * dpr > 2300 ? photo.previews["4096"] : undefined;
  const base = photo?.previews["2048"] ?? photo?.previews["1024"];
  const splitPx = (split ?? 0.5) * vp.w;
  const clipPx = Math.max(0, splitPx - left);
  const clip = swipe ? (flip ? `inset(0 ${clipPx}px 0 0)` : `inset(0 0 0 ${clipPx}px)`) : undefined;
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
    layer.kind === "xray" || (photo?.xray && layer.kind === "copper")
      ? "The sensor boards' inner layers could not be photographed: their photo is an X-ray of the whole board (every layer at once; copper bright). The inner copper was read from it."
      : layer.side === "inner"
        ? "Inner layers were photographed after grinding the board down. The copper artwork lines up; the drilled holes sit ~2-3 mil off the drawn vias on these photos (the fab's inner-layer offset of the original board)."
        : layer.side === "B"
          ? "All photos are stored in top view: a bottom layer appears mirrored. Use \"bottom\" to see it as from below."
          : "";

  return (
    <div className="lv">
      <aside className="lv-panel" aria-label="Layers and display">
        {GROUPS.map(([name, f]) => {
          const ls = layers.filter(f);
          if (!ls.length) return null;
          return (
            <fieldset key={name}>
              <legend>{name}</legend>
              <div className="lv-layers">
                {ls.map((l) => (
                  <button key={l.id} className={l.id === layer.id ? "on" : ""} aria-pressed={l.id === layer.id}
                          onClick={() => setQuery({ l: l.id })} title={`${l.photo ? "photo" : ""}${l.photo && l.svg ? " + " : ""}${l.svg ? "KiCad drawing" : ""}`}>
                    <span className="sw" style={{ background: l.color }} aria-hidden="true" />
                    {l.id}
                    <span className="avail" aria-hidden="true">{l.photo ? "P" : ""}{l.svg ? "R" : ""}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          );
        })}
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
            <button className={!flip ? "on" : ""} aria-pressed={!flip} onClick={() => setQuery({ side: null })}>top</button>
            <button className={flip ? "on" : ""} aria-pressed={flip} onClick={() => setQuery({ side: "bottom" })}>bottom</button>
          </div>
          <div className="seg">
            <button onClick={() => zoomAt(1.4, vp.w / 2, vp.h / 2)} aria-label="Zoom in">+</button>
            <button onClick={() => zoomAt(1 / 1.4, vp.w / 2, vp.h / 2)} aria-label="Zoom out">-</button>
            <button onClick={() => moveTo(null)}>fit</button>
          </div>
        </fieldset>
        {help && <p className="small muted">{help}</p>}
        <p className="small muted keys">Drag = pan, wheel / pinch = zoom, keys: arrows, + / -, 0 fit, F flip, [ ] layer.</p>
      </aside>
      <div className="lv-view" ref={view} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={onUp} onKeyDown={onKey} onDoubleClick={(e) => {
             const r = view.current!.getBoundingClientRect();
             zoomAt(2, e.clientX - r.left, e.clientY - r.top);
           }}
           aria-label={`${m.id} ${layer.id}: ${mode === "both" ? "photo and KiCad drawing" : mode === "render" ? "KiCad drawing" : "photo"}`}
           role="img">
        <div className={`lv-stage${mode === "render" ? " dark" : ""}`}
             style={{ left, top, width: W, height: H, transform: flip ? "scaleX(-1)" : undefined }}>
          {showPhoto && base && <img className="lv-photo" src={dataUrl(base.src)} alt="" draggable={false} />}
          {showPhoto && big && <img className="lv-photo" src={dataUrl(big.src)} alt="" draggable={false} />}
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
          {flip ? "bottom view (mirrored)" : "top view"} &middot; {layer.id}
          {showPhoto && photo && <> &middot; {photo.credit}</>}
        </div>
      </div>
    </div>
  );
}
