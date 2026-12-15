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
import { dataUrl, photoCredit } from "../data";
import { setQuery } from "../router";
import { cssMatrix, fitZoom, orientActions, orientNote, orientOf, panBy, toBoard, zoomAt, type View } from "../viewxf";
import { PanelFold, usePanel } from "./Panels";
import { FullscreenButton, useFullscreen } from "./Fullscreen";
import { useT, type MessageKey } from "../i18n";

type Mode = "photo" | "render" | "both";
interface Entry {
  id: string;
  label: string;
  group: Group;
  color: string;
  svg?: string;
  photo?: PhotoInfo;
}
const GROUP_ORDER = ["Copper", "Solder mask", "Silkscreen", "X-ray", "Photos", "Drawing only"] as const;
/** The panel's groups: their ids (English, used in the code and the tests' structure) and their names on the page. */
export type Group = (typeof GROUP_ORDER)[number];
export const GROUP_LABEL = {
  Copper: "layers:group.copper", "Solder mask": "layers:group.mask", Silkscreen: "layers:group.silk", "X-ray": "layers:group.xray",
  Photos: "layers:group.photos", "Drawing only": "layers:group.drawing",
} as const satisfies Record<Group, MessageKey>;
/** The buttons of "Show" (what the view draws), as the URL's `m` names them. */
export const MODE_LABEL = { photo: "layers:mode.photo", both: "layers:mode.both", render: "layers:mode.render" } as const satisfies Record<Mode, MessageKey>;
/** The raw X-ray's entry: a photo's name beside the X-ray renders' names (X-ray 2 global …, the data's), English in
 *  every language as they are (src/i18n/README.md, "What stays English"). */
const XRAY_RAW = "X-ray 1 raw";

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
    const group: Group = l.kind === "copper" ? "Copper" : l.kind === "mask" ? "Solder mask" : l.kind === "silk" ? "Silkscreen" : "Drawing only";
    out.push({ id: l.id, label: l.id, group, color: l.color, svg: l.svg, photo: l.photo ? byId.get(l.photo) : undefined });
  }
  const xr = m.photos.filter((p) => p.xray);
  xr.sort((a, b) => (a.photo_layer === "XRayRaw" ? -1 : b.photo_layer === "XRayRaw" ? 1 : a.id.localeCompare(b.id)));
  for (const p of xr) {
    const label = p.photo_layer === "XRayRaw" ? XRAY_RAW : p.id;
    out.push({ id: "photo:" + p.slug, label, group: "X-ray", color: "#dddddd", photo: p });
  }
  for (const p of m.photos.filter((q) => !q.xray)) {
    out.push({ id: "photo:" + p.slug, label: p.layers.join(" + "), group: "Photos", color: "#bbbbbb", photo: p });
  }
  // in the panel's order (the [ / ] keys walk it)
  return GROUP_ORDER.flatMap((g) => out.filter((e) => e.group === g));
}

export default function LayerView({ m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const { t } = useT();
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
  // rot / fh / fv absolute; none in the link: the board's default (board.json turn; docs/SITE.md section 39)
  const orient = orientOf(query, m.turn ?? 0);
  const act = orientActions(orient, setQuery);
  const transformed = act.transformed;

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
  const rotateBy = act.rotateBy;
  const resetOrient = act.reset;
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
    else if (k === "h" || k === "H") act.flipH();
    else if (k === "v" || k === "V") act.flipV();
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

  const bottomWord = t("viewer:side.bottom");
  const help =
    layer.group === "X-ray" || (photo?.xray && layer.group === "Copper")
      ? t("layers:fallback.help.xray")
      : layer.group === "Photos"
        ? t("layers:fallback.help.photos", { bottom: bottomWord })
        : layer.id.startsWith("In")
          ? t("layers:fallback.help.inner")
          : layer.id.startsWith("B.")
            ? t("layers:fallback.help.bottom", { bottom: bottomWord })
            : "";
  const groups = GROUP_ORDER.map((g) => [g, entries.filter((e) => e.group === g)] as const).filter(([, ls]) => ls.length);
  const has = (l: Entry) => (l.photo && l.svg ? t("layers:what.photoPlusDrawing") : l.photo ? t("layers:what.photo") : l.svg ? t("layers:what.drawing") : "");

  return (
    <div className={`lv${leftOpen ? "" : " lc"}`} ref={box}>
      <aside className="lv-panel pl" aria-label={t("layers:panel.label")}>
        {groups.map(([name, ls]) => (
          <fieldset key={name}>
            <legend>{t(GROUP_LABEL[name])}</legend>
            <div className="lv-layers">
              {ls.map((l) => (
                <button key={l.id} className={l.id === layer.id ? "on" : ""} aria-pressed={l.id === layer.id}
                        onClick={() => setQuery({ l: l.id })} title={has(l)}>
                  <span className="sw" style={{ background: l.color }} aria-hidden="true" />
                  {l.label}
                  <span className="avail" aria-hidden="true">{l.photo ? t("layers:avail.photo") : ""}{l.svg ? t("layers:avail.render") : ""}</span>
                </button>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend>{t("viewer:show.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:show.label")}>
            {(["photo", "both", "render"] as Mode[]).map((k) => (
              <button key={k} className={mode === k ? "on" : ""} aria-pressed={mode === k}
                      disabled={(k !== "render" && !canPhoto) || (k !== "photo" && !canRender)}
                      onClick={() => setQuery({ m: k === "both" ? null : k })}>
                {t(MODE_LABEL[k])}
              </button>
            ))}
          </div>
          <label className="slider">{t("layers:opacity", { pct: opacity })}
            <input type="range" min={0} max={100} value={opacity} disabled={mode !== "both"}
                   onChange={(e) => setQuery({ o: Number(e.target.value) === 60 ? null : e.target.value }, true)} />
          </label>
          <label><input type="checkbox" checked={swipe} disabled={!canPhoto || !canRender}
                        onChange={(e) => setQuery({ x: e.target.checked ? "0.5" : null, m: e.target.checked ? null : query.get("m") })} /> {t("layers:swipe.label")}</label>
          <div className="seg" role="group" aria-label={t("viewer:side.label")}>
            <button className={!orient.bottom ? "on" : ""} aria-pressed={!orient.bottom} onClick={() => setQuery({ side: null })}>{t("viewer:side.top")}</button>
            <button className={orient.bottom ? "on" : ""} aria-pressed={orient.bottom} onClick={() => setQuery({ side: "bottom" })}>{bottomWord}</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>{t("viewer:orient.label")}</legend>
          <div className="seg" role="group" aria-label={t("viewer:orient.group")}>
            <button onClick={() => rotateBy(-90)} aria-label={t("viewer:orient.ccw")} title={t("layers:fallback.rotateLeft")}>&#x27F2; 90</button>
            <button onClick={() => rotateBy(90)} aria-label={t("viewer:orient.cw")} title={t("layers:fallback.rotateRight")}>&#x27F3; 90</button>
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
            <button onClick={resetOrient} disabled={!transformed} title={t("viewer:orient.resetTitle")}>{t("viewer:orient.reset")}</button>
          </div>
        </fieldset>
        {help && <p className="small muted">{help}</p>}
        <p className="small muted keys">{t("layers:fallback.keys")}</p>
      </aside>
      <PanelFold side="l" name={t("layers:panel.layers")} inSentence={t("layers:panel.layersInSentence")} open={leftOpen} onToggle={toggleLeft} />
      <div className="lv-view" ref={view} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
           onPointerCancel={onUp} onKeyDown={onKey} onDoubleClick={(e) => {
             const r = view.current!.getBoundingClientRect();
             zoom(2, e.clientX - r.left, e.clientY - r.top);
           }}
           aria-label={t("layers:fallback.view", { board: m.id, layer: layer.label,
             what: t(mode === "both" ? "layers:what.photoAndDrawing" : mode === "render" ? "layers:what.drawing" : "layers:what.photo") })}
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
            <button aria-label={t("layers:swipe.handle")} onPointerDown={dragSplit}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.stopPropagation();
                        setQuery({ x: Math.min(0.98, Math.max(0.02, (split ?? 0.5) + (e.key === "ArrowLeft" ? -0.02 : 0.02))).toFixed(3) }, true);
                      }
                    }}>&#x2194;</button>
            <span className="lbl l">{t("layers:mode.photo")}</span><span className="lbl r">{t("layers:mode.render")}</span>
          </div>
        )}
        <div className="lv-info">
          {orient.bottom ? t("viewer:info.bottom") : t("viewer:info.top")}
          {orientNote(orient, m.turn)}
          {" "}&middot; {layer.label}
          {showPhoto && photo && <> &middot; {photoCredit(photo.credit)}</>}
        </div>
      </div>
      <FullscreenButton fs={fs} />
    </div>
  );
}
