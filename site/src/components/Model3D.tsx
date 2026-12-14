// The 3D tab (docs/SITE.md sections 4 / 21 / 30): KiCad's GLB (copper, mask, silk, parts) in three.js. The GLB is in
// KiCad's absolute coordinates in metres (X = KiCad x, Z = KiCad y, Y up); the scene is scaled to mm and centred on the
// board. Parts are nodes named by their reference (U7, C26, ...): click one for its row, hide them all with "parts".
// The board's two faces get a SURFACE (board.json `skin`, tools/site_data.py step "skin"):
//   "3D render" = a LOOK (./looks.ts, docs/SITE.md section 30): KiCad's artwork as a class map coloured in the shader
//     (one colour for all copper under the mask), a light rig, the parts' lightness, manual colours. Each board shows
//     its DEFAULT look (the owner's blue or green setting, by its mask colour) unless the URL has `look`;
//   "photos" = the board's aligned photos (F.Mask top, B.Mask bottom), unlit: the screen shows the photo's own pixels.
// Without skin data: KiCad's own exported mask / silk meshes (no button). The dev site also keeps the old look
// (`look=current`) for comparison.
// URL state: cam = camera position + target in mm ("px,py,pz,tx,ty,tz"; followed on back / forward / a pasted link),
// parts=0 hides the parts, skin=photo, look, part. The Customise drawer is local state (not in the URL).
import { useEffect, useRef, useState } from "react";
import {
  CM_AUTO, COLOUR_KEYS, COLOUR_NAMES, EDGE_NAMES, PAL_NAMES, RIG_NAMES, RIG_ORDER, contrastInEffect, defaultLook,
  faceMaterial, faceUniforms, loadDataTexture, lookString, normHex, paletteOf, parseLook, resolvePalette, sameLook,
  setFaceUniforms, startOptions, boardFamily, type ColourKey, type LookCfg, type Palette, type Rig,
} from "./looks";
import "../looks.css";
import * as THREE from "three";
import { AxisGizmo, TurnControls } from "./turn";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson, mb } from "../data";
import { boardHref, parseHash, setQuery } from "../router";
import { FullscreenButton, isTyping, useFullscreen } from "./Fullscreen";

type View = "top" | "bottom" | "iso";
/** render = the look; photo = the aligned photos; kicad = KiCad's own meshes (only without skin data) */
export type Skin = "render" | "photo" | "kicad";
const DEV = import.meta.env.DEV;                  // the old look (`look=current`) is kept on the dev site only
// F / B = the faces' colours in use; auto = the F face's colours without the manual ones; side = the GLB board body's
type LookInfo = { F?: Palette; B?: Palette; auto?: Palette; side?: string; coil?: number };
// "apply to every board": the whole look string, kept on this device (localStorage) until switched off or reset
const LOOK_ALL_KEY = "seek-thermal-pcb-redraw:look-all-boards";
const BG_AUTO = "#1B222A";                          // ~ the 3D view's own background (a CSS gradient)
const PAL_KEY: Partial<Record<ColourKey, keyof Palette>> = { cu: "cu", ba: "bare", ed: "edge", pa: "finish", si: "silk" };

let gl: boolean | null = null;                    // probed once, the probe's context released (site review 2, M1)
function hasWebGL(): boolean {
  if (gl === null) {
    try {
      const c = document.createElement("canvas");
      const g = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
      g?.getExtension("WEBGL_lose_context")?.loseContext();
      gl = !!g;
    } catch {
      gl = false;
    }
  }
  return gl;
}

/** The board outline (board frame mm, rings of [x0, y0, x1, y1 ...]) as a flat mesh at height h (metres, model
 *  space), facing +Y (top) or -Y (bottom), with UVs on the frame's box (the photos' / skins' common box). */
function facePlane(m: BoardMeta, h: number, up: boolean): THREE.BufferGeometry {
  const [ox, oy] = m.frame.origin_kicad_mm;
  const [bx, by, bw, bh] = m.frame.box_mm;
  const shapes: THREE.Shape[] = [];
  for (const poly of m.skin!.outline_mm) {
    const pts = (r: number[]) => {
      const out: THREE.Vector2[] = [];
      for (let i = 0; i + 1 < r.length; i += 2) out.push(new THREE.Vector2((ox + r[i]) / 1000, (oy + r[i + 1]) / 1000));
      return out;
    };
    const sh = new THREE.Shape(pts(poly[0]));
    for (const hole of poly.slice(1)) sh.holes.push(new THREE.Path(pts(hole)));
    shapes.push(sh);
  }
  const flat = new THREE.ShapeGeometry(shapes, 24);
  const p = flat.getAttribute("position");
  const n = p.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), z = p.getY(i);
    pos.set([x, h, z], i * 3);
    nor.set([0, up ? 1 : -1, 0], i * 3);
    uv.set([(x * 1000 - bx) / bw, 1 - (z * 1000 - by) / bh], i * 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const idx = Array.from(flat.getIndex()!.array as ArrayLike<number>);
  if (up) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  g.setIndex(idx);
  flat.dispose();
  return g;
}

export default function Model3D({ m, query }: { m: BoardMeta; query: URLSearchParams }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{
    view: (v: View) => void; parts: (on: boolean) => void; skin: (s: Skin) => void; pick: (ref: string | null) => void;
    cam: (v: string | null) => void; look: (v: string | null) => void; project: () => void;
  } | null>(null);
  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const [go, setGo] = useState(!small);
  const [status, setStatus] = useState("");
  const [picked, setPicked] = useState<Part | null>(null);
  const [credit, setCredit] = useState("");
  const [lookInfo, setLookInfo] = useState<LookInfo | null>(null);
  const [drawer, setDrawer] = useState(false);              // closed on every visit; not in the URL
  // phones: the CSS px at the view's bottom covered by the Customise sheet (0 = none, or the side drawer)
  const sheet = useRef(0);
  const fs = useFullscreen(host);
  const partsOn = query.get("parts") !== "0";
  // old links: skin=measured / kicad / render -> the 3D render
  const skin: Skin = !m.skin ? "kicad" : query.get("skin") === "photo" && (m.skin.F.photo || m.skin.B.photo) ? "photo" : "render";
  const partParam = query.get("part");
  const camParam = query.get("cam");
  // the look: the URL's, else the one kept for every board, else the board's default (the old look: dev site only)
  const looksOk = !!(m.skin?.F.cls && m.skin.B.cls && m.skin.palettes);
  const def = looksOk ? defaultLook(m) : null;
  const usable = (v: string | null) => (v === "current" ? DEV : !!v && v !== "default" && !!parseLook(v));
  const urlLook = query.get("look");
  const [lookAll, setLookAll] = useState<string | null>(() => {
    try { return localStorage.getItem(LOOK_ALL_KEY); } catch { return null; }
  });
  const lookParam = !looksOk ? null : usable(urlLook) ? urlLook : usable(lookAll) ? lookAll : def;
  const changed = !!def && !!lookParam && !sameLook(lookParam, def);
  // while "every board" is on, a change made in the drawer is the look kept. A link's own `look` applies to its view
  // only: it never replaces the kept look (site review 5, S4; docs/SITE.md section 30: "used where the URL has none")
  const keepLook = (v: string) => {
    if (lookAll === null || v === lookAll) return;
    try { localStorage.setItem(LOOK_ALL_KEY, v); } catch { /* storage blocked: this page only */ }
    setLookAll(v);
  };
  useEffect(() => {                                 // switched on / off in another tab
    const on = (e: StorageEvent) => { if (e.key === LOOK_ALL_KEY) setLookAll(e.newValue); };
    window.addEventListener("storage", on);
    return () => window.removeEventListener("storage", on);
  }, []);
  const setEveryBoard = (on: boolean) => {
    try {
      if (on && lookParam) localStorage.setItem(LOOK_ALL_KEY, lookParam);
      else localStorage.removeItem(LOOK_ALL_KEY);
    } catch { /* storage blocked: this page only */ }
    // switched off on a board that showed the kept look: this board keeps it (in its URL), the others go back
    if (!on && !usable(urlLook) && lookParam && !sameLook(lookParam, def)) setQuery({ look: lookParam }, true);
    setLookAll(on ? lookParam : null);
  };
  const resetLook = () => {
    if (lookAll !== null) {
      try { localStorage.removeItem(LOOK_ALL_KEY); } catch { /* storage blocked */ }
      setLookAll(null);
    }
    setQuery({ look: null }, true);
  };
  // Esc closes the drawer (the browser's own full screen takes Esc first)
  useEffect(() => {
    if (!drawer) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isTyping(e.target)) setDrawer(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [drawer]);
  // phones (site review 5, S3): the Customise drawer is a bottom sheet over the view's lower 45 %; the board is framed in
  // the free part above it (`project` in the viewer), so a colour change is seen as it is made. On opening, the page
  // scrolls so the whole view is on screen (the view is 100vh - 260px tall): the sheet at the screen's bottom, not below it
  useEffect(() => {
    const el = host.current, d = drawer ? el?.querySelector<HTMLElement>(".lk-drawer") : null;
    const measure = () => {
      let cover = 0;
      if (el && d) {
        const v = el.getBoundingClientRect(), r = d.getBoundingClientRect();
        // a bottom sheet spans the view's width below its top; the side drawer (wider screens) leaves the view as it is
        if (r.left <= v.left + 1 && r.right >= v.right - 1 && r.top > v.top + 1) cover = Math.max(0, v.bottom - r.top);
      }
      if (cover !== sheet.current) {
        sheet.current = cover;
        api.current?.project();
      }
    };
    measure();
    if (!el || !d) return;
    if (sheet.current > 0) {
      const v = el.getBoundingClientRect();
      const by = Math.min(v.bottom - window.innerHeight, v.top);
      if (by > 0) window.scrollBy(0, by);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(d);
    return () => {
      ro.disconnect();
      sheet.current = 0;
      api.current?.project();
    };
  }, [drawer, go]);
  const initial = useRef({ skin, part: partParam, cam: camParam, look: lookParam });
  initial.current = { skin, part: partParam, cam: camParam, look: lookParam };

  useEffect(() => {
    if (!go || !m.model3d || !host.current) return;
    if (!hasWebGL()) {
      setStatus("This browser has no WebGL: the renders on the overview show the board.");
      return;
    }
    const el = host.current;
    let disposed = false;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.85;
    el.appendChild(renderer.domElement);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.8;
    const camera = new THREE.PerspectiveCamera(35, el.clientWidth / el.clientHeight, 0.1, 5000);
    // free rotation (./turn.ts: no polar clamp, no drift), the axis legend bottom left
    const controls = new TurnControls(camera, renderer.domElement);
    // lights follow the board's size (set when the model is in); the "studio" lights of the old look and the L0 rig
    const key = new THREE.DirectionalLight(0xfff4e6, 1.6);
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.5);
    const rim = new THREE.DirectionalLight(0xffffff, 0.6);
    // the same key + fill mirrored below the board: the bottom views as bright as the top (site review 2, S9)
    const keyB = new THREE.DirectionalLight(0xfff4e6, 1.6);
    const fillB = new THREE.DirectionalLight(0xdfe8ff, 0.5);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x404850, 0.25);
    // the looks' lights for the parts: an ambient and a key + fill that FOLLOW THE CAMERA (children of it: from the
    // viewer's upper left and right), and the environment turned with the camera, so the parts are lit the same from
    // every side (top, bottom, front, back, left, right); the board faces take their palette colour (looks.ts)
    const amb = new THREE.AmbientLight(0xffffff, 0);
    const headKey = new THREE.DirectionalLight(0xffffff, 0), headFill = new THREE.DirectionalLight(0xffffff, 0);
    const KEY_DIR = new THREE.Vector3(-0.45, 0.55, 1), FILL_DIR = new THREE.Vector3(0.6, -0.15, 1);
    headKey.position.copy(KEY_DIR);
    headFill.position.copy(FILL_DIR);
    headKey.target.position.set(0, 0, 0);
    headFill.target.position.set(0, 0, 0);
    camera.add(headKey, headKey.target, headFill, headFill.target);
    scene.add(key, fill, rim, keyB, fillB, hemi, amb, camera);
    const ENV_TILT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), THREE.MathUtils.degToRad(90));
    let envFollows = false;
    const envQ = new THREE.Quaternion();
    let size = 20;
    const refs = new Set<string>();
    const root = new THREE.Group();
    scene.add(root);
    const texLoader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    // textures are loaded BEFORE their material is used (three.js draws a missing map black)
    const tex = async (rel: string, srgb: boolean) => {
      const t = await texLoader.loadAsync(dataUrl(rel));
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = maxAniso;
      textures.push(t);
      return t;
    };
    const big = !small && el.clientWidth * (window.devicePixelRatio || 1) > 1400;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    setStatus(`Loading the model (${mb(m.model3d.bytes)})...`);
    let partsByRef = new Map<string, Part>();
    const partsReady = loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`).then((p) => {
      partsByRef = new Map(p.parts.map((x) => [x.ref, x]));
      partsByRef.forEach((_, k) => refs.add(k));
    }).catch(() => undefined);

    // the pivot: the centre of the BOARD (its body: outline x mid-thickness), not of the whole model (Nano's USB plug);
    // the framing still fits the whole model (its box seen from the pivot)
    const centre = new THREE.Vector3();
    let modelBox = new THREE.Box3(new THREE.Vector3(-10, -2, -10), new THREE.Vector3(10, 2, 10));
    let modelShift = new THREE.Vector3();                // world = KiCad mm (x, ., y) - modelShift
    const fit = (aspect = camera.aspect) => {
      const hx = Math.max(Math.abs(modelBox.min.x - centre.x), Math.abs(modelBox.max.x - centre.x));
      const hz = Math.max(Math.abs(modelBox.min.z - centre.z), Math.abs(modelBox.max.z - centre.z));
      const hy = Math.max(Math.abs(modelBox.min.y - centre.y), Math.abs(modelBox.max.y - centre.y));
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      return (Math.max(hx, hz) / t) * Math.max(1, 1 / aspect) * 1.15 + hy;
    };
    // the projection: the canvas fills the view. Under the phone's Customise sheet (site review 5, S3) the picture's
    // centre moves to the free part's centre and the picture is scaled as the fit for the free part's shape scales it
    // (a view offset: the camera itself does not move, so no `cam` change); the whole view again when it closes
    const project = () => {
      const W = Math.max(1, el.clientWidth), H = Math.max(1, el.clientHeight);
      const free = H - Math.min(sheet.current, H);
      camera.aspect = W / H;
      if (sheet.current > 0 && free >= 60) {
        const k = (free / H) * (fit(W / H) / fit(W / free));
        camera.setViewOffset(W * k, H * k, (W * k - W) / 2, (H * k) / 2 - free / 2, W, H);
        controls.viewScale = k;
      } else {
        camera.clearViewOffset();
        controls.viewScale = 1;
      }
      camera.updateProjectionMatrix();
    };
    const VIEW_DIRS: Record<View, [THREE.Vector3, THREE.Vector3]> = {
      top: [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1)],
      bottom: [new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, -1)],
      iso: [new THREE.Vector3(0.5, 0.62, 0.75).normalize(), new THREE.Vector3(0, 1, 0)],
    };
    const views: Record<View, (ms?: number) => void> = Object.fromEntries((["top", "bottom", "iso"] as View[]).map((v) => [v, (ms = 380) => {
      const [dir, up] = VIEW_DIRS[v];
      controls.lookAlong(dir, up, { target: centre, dist: fit(), ms });
    }])) as Record<View, (ms?: number) => void>;
    const gizmo = new AxisGizmo(el, (p) => controls.lookAlong(p.dir, p.up, { target: centre }));
    const place = (v: View) => {                         // at once, without a URL entry (the first view)
      const [dir, up] = VIEW_DIRS[v];
      controls.set(centre.clone().add(dir.clone().multiplyScalar(fit())), centre, up);
    };
    let partNodes: THREE.Object3D[] = [];
    const kicadFace: THREE.Object3D[] = [];          // KiCad's own mask / silk meshes
    const skinMeshes: Record<"F" | "B", THREE.Mesh | null> = { F: null, B: null };
    const skinMats: Partial<Record<"old" | "photo", Record<"F" | "B", THREE.Material>>> = {};
    const highlight = new THREE.BoxHelper(new THREE.Object3D(), 0xffcc33);
    highlight.visible = false;
    scene.add(highlight);

    // ---- the look (null = the old look, dev site only)
    let look: LookCfg | null = null;
    let lookPal: Record<"F" | "B", Palette> | null = null;
    let curSkin: Skin = initial.current.skin;
    let loaded = false;
    const lookCls: Partial<Record<"F" | "B", THREE.Texture>> = {};
    const lookU = { F: faceUniforms("F"), B: faceUniforms("B") };
    const lookMats: Partial<Record<Rig, Record<"F" | "B", THREE.Material>>> = {};
    // the parts' materials as loaded (after the fix-up below), with a kind: "copper" = the coil winding's saturated
    // copper red, "gold" = gold-coloured pins, contacts and the sensor die's bond wires (KiCad gives no metalness, the
    // fix-up made both a glossy orange plastic); the looks render them as metals: the coil in its colour, the gold
    // ones in the pads' finish colour (the same gold)
    type PartKind = "copper" | "gold" | "other";
    const partMats: { mat: THREE.MeshStandardMaterial; color: THREE.Color; roughness: number; metalness: number; kind: PartKind }[] = [];
    const partKind = (c: THREE.Color): PartKind => {
      const h = { h: 0, s: 0, l: 0 };
      c.getHSL(h, THREE.SRGBColorSpace);
      const deg = h.h * 360;
      if ((deg <= 30 || deg >= 345) && h.s >= 0.5 && h.l >= 0.08 && h.l <= 0.5) return "copper";
      if (deg > 30 && deg <= 55 && h.s >= 0.4 && h.l >= 0.25 && h.l <= 0.65) return "gold";
      return "other";
    };
    const bodyMats: { mat: THREE.MeshStandardMaterial; color: THREE.Color }[] = [];   // the board body (its side)
    let sideAuto: string | undefined;
    const LIFT = 0.15;                                   // the lightest "black" of a part in L1-L3 (HSL, sRGB)
    // the state for the tests and the curious: on the view's element
    const mark = () => {
      el.dataset.board = m.id;
      el.dataset.look = look ? lookString(look) : "current";
      el.dataset.family = boardFamily(m);
      el.dataset.pads = lookPal ? lookPal.F.finish : "";
      const g = partMats.find((p) => p.kind === "gold");
      el.dataset.gold = g ? "#" + g.mat.color.getHexString(THREE.SRGBColorSpace).toUpperCase() : "";
      const c = partMats.find((p) => p.kind === "copper");
      el.dataset.coil = c ? "#" + c.mat.color.getHexString(THREE.SRGBColorSpace).toUpperCase() : "";
    };
    const applyRig = (cfg: LookCfg | null) => {
      const rig = cfg?.rig ?? "L0", s = cfg?.s ?? 1;
      const softRig = rig === "L2" || rig === "L3";
      for (const [l, i] of [[key, 1.6], [fill, 0.5], [rim, 0.6], [keyB, 1.6], [fillB, 0.5], [hemi, 0.25]] as [THREE.Light, number][]) {
        l.intensity = softRig ? 0 : i;
      }
      // the camera-following rig (L1-L3): a face turned to the viewer gets ambient + key x cos + fill x cos = pi x
      // strength, as the old soft rig gave the top faces seen from above (so a parts lightness keeps its meaning)
      const head = !!cfg && rig !== "L0";
      envFollows = head;
      if (!head) scene.environmentRotation.set(0, 0, 0);
      const ck = 1 / KEY_DIR.length(), cf = 1 / FILL_DIR.length();
      amb.intensity = head ? 0.58 * Math.PI * s : 0;
      headKey.intensity = head ? (0.4 * Math.PI * s) / ck : 0;
      headFill.intensity = head ? (0.09 * Math.PI * s) / cf : 0;
      for (const l of [key, fill, rim, keyB, fillB, hemi]) if (head) l.intensity = 0;
      // the parts' lightness = their exposure (the board faces are not tone mapped in L1-L3; L0's face undoes it)
      renderer.toneMappingExposure = (rig === "L0" ? 0.85 * s : 1.0) * (cfg?.pl ?? 1);
      scene.environmentIntensity = softRig ? 0.5 : 0.8;
      const gold = cfg && lookPal ? lookPal.F.finish : null;
      for (const p of partMats) {
        p.mat.color.copy(p.color);
        p.mat.roughness = p.roughness;
        p.mat.metalness = p.metalness;
        if (!cfg) continue;
        if (p.kind === "copper") {
          // enamelled copper wire: a warm copper metal, satin rather than mirror (or the manual colour)
          p.mat.color.set(cfg.col.cm ?? CM_AUTO);
          p.mat.metalness = 0.7;
          p.mat.roughness = 0.42;
          continue;
        }
        if (p.kind === "gold") {
          if (gold) p.mat.color.set(gold);          // the same gold as the pads' finish (and its picker)
          p.mat.metalness = 0.8;
          p.mat.roughness = 0.35;
          continue;
        }
        if (rig === "L0") continue;
        const hsl = { h: 0, s: 0, l: 0 };
        p.mat.color.getHSL(hsl, THREE.SRGBColorSpace);
        // lifted blacks stay neutral: a near-black with a faint tint (e.g. #050302) would turn visibly brown
        if (hsl.l < LIFT) p.mat.color.setHSL(hsl.h, Math.min(hsl.s, 0.1), LIFT, THREE.SRGBColorSpace);
      }
      // the manual colours outside the face shader: the board's side (the GLB body) and the background
      for (const b of bodyMats) {
        if (cfg?.col.sd) b.mat.color.set(cfg.col.sd);
        else b.mat.color.copy(b.color);
      }
      scene.background = cfg?.col.bg ? new THREE.Color(cfg.col.bg) : null;
    };
    const resolveLook = (cfg: LookCfg | null) => {
      lookPal = cfg && m.skin?.palettes
        ? { F: resolvePalette(paletteOf(m, "F", cfg.pal), cfg.pal, cfg.c, cfg.col), B: resolvePalette(paletteOf(m, "B", cfg.pal), cfg.pal, cfg.c, cfg.col) }
        : null;
      if (cfg && lookPal) {
        setFaceUniforms(lookU.F, lookPal.F, cfg);
        setFaceUniforms(lookU.B, lookPal.B, cfg);
        setLookInfo({
          F: lookPal.F, B: lookPal.B, auto: resolvePalette(paletteOf(m, "F", cfg.pal), cfg.pal, cfg.c), side: sideAuto,
          coil: partMats.filter((x) => x.kind === "copper").length,
        });
      } else setLookInfo(null);
    };
    const lookSkin = async (cfg: LookCfg): Promise<Record<"F" | "B", THREE.Material>> => {
      await Promise.all((["F", "B"] as const).map(async (side) => {
        const c = m.skin![side].cls!;
        if (!lookCls[side]) textures.push(lookCls[side] = await loadDataTexture(dataUrl((big && c["4096"]) || c["2048"] || c["4096"]), maxAniso));
      }));
      if (!lookMats[cfg.rig]) {
        const r = cfg.rig;
        lookMats[r] = {
          F: faceMaterial(r, lookCls.F!, null, lookU.F, cfg.g, scene.environment),
          B: faceMaterial(r, lookCls.B!, null, lookU.B, cfg.g, scene.environment),
        };
      }
      for (const mat of Object.values(lookMats[cfg.rig]!)) if ((mat as THREE.MeshPhysicalMaterial).isMeshPhysicalMaterial) (mat as THREE.MeshPhysicalMaterial).specularIntensity = cfg.g;
      return lookMats[cfg.rig]!;
    };
    const setLook = (v: string | null) => {
      look = parseLook(v);
      resolveLook(look);
      applyRig(look);
      if (loaded) {
        mark();
        setSkin(curSkin);
      }
    };

    let skinReq = 0;
    const setSkin = async (s: Skin) => {
      curSkin = s;
      // nothing is loaded before the model is in: the GLB callback asks for the surface in use, with the look parsed
      // (site review 5, S1: at mount `look` was still null, so desktop fetched the old look's six AVIFs as well)
      if (!loaded) return;
      const req = ++skinReq;
      // data-ready = the surface SHOWN is loaded: cleared here, set below only by the request that is applied
      delete el.dataset.ready;
      const useKicad = s === "kicad" || !m.skin;
      const useLook = look !== null && s === "render" && !useKicad;
      const set: "old" | "photo" | null = useKicad || useLook ? null : s === "photo" ? "photo" : "old";
      let lookSet: Record<"F" | "B", THREE.Material> | null = null;
      if (useLook) {
        if (!lookCls.F) setStatus("Loading the board surface...");
        try {
          lookSet = await lookSkin(look!);
          if (disposed) return;
        } catch {
          if (req === skinReq) setStatus("Could not load the board surface.");
          return;
        }
        setStatus("");
      } else if (set && !skinMats[set]) {
        setStatus(set === "photo" ? "Loading the photos..." : "Loading the board surface...");
        try {
          const mats = await makeSkin(set);
          if (disposed) return;
          skinMats[set] = mats;
        } catch {
          if (req === skinReq) setStatus("Could not load the board surface.");
          return;
        }
        setStatus("");
      }
      if (req !== skinReq || disposed) return;
      kicadFace.forEach((o) => (o.visible = useKicad));
      for (const side of ["F", "B"] as const) {
        const mesh = skinMeshes[side];
        if (!mesh) continue;
        mesh.visible = !useKicad;
        if (!useKicad) mesh.material = lookSet ? lookSet[side] : skinMats[set!]![side];
      }
      // only the shown set stays on the GPU
      for (const k of Object.keys(skinMats) as ("old" | "photo")[]) {
        if (k === set) continue;
        for (const mat of Object.values(skinMats[k]!) as THREE.MeshStandardMaterial[]) {
          [mat.map, mat.roughnessMap, mat.bumpMap].forEach((t) => t?.dispose());
          mat.dispose();
        }
        delete skinMats[k];
      }
      el.dataset.skin = useKicad ? "kicad" : s;
      el.dataset.ready = "1";
      setCredit(s === "photo" && !useKicad ? m.photos.find((p) => p.layers.includes("F.Mask"))?.credit ?? "" : "");
    };
    const makeSkin = async (s: "old" | "photo"): Promise<Record<"F" | "B", THREE.Material>> => {
      const res = {} as Record<"F" | "B", THREE.Material>;
      await Promise.all((["F", "B"] as const).map(async (side) => {
        const sk = m.skin![side];
        if (s === "photo") {
          // the photo as it is: unlit, not tone mapped, no reflections (sRGB in, sRGB out: the screen shows its pixels)
          const src = sk.photo ? (big && sk.photo["4096"]) || sk.photo["2048"] || sk.photo["4096"] : null;
          res[side] = src
            ? new THREE.MeshBasicMaterial({ map: await tex(src, true), toneMapped: false, side: THREE.DoubleSide })
            : new THREE.MeshBasicMaterial({ color: 0x202020, toneMapped: false, side: THREE.DoubleSide });
        } else {
          // the old look (dev site only): KiCad's artwork painted with two copper colours, glossy, bump mapped
          const [map, orm, bump] = await Promise.all([tex(big ? sk.color["4096"] : sk.color["2048"], true), tex(sk.orm, false), tex(sk.height, false)]);
          res[side] = new THREE.MeshStandardMaterial({
            map, roughnessMap: orm, metalnessMap: orm, roughness: 1, metalness: 1, bumpMap: bump, bumpScale: 1.2,
            envMapIntensity: 0.4, side: THREE.DoubleSide,
          });
        }
      }));
      return res;
    };
    const pick = (ref: string | null) => {
      const node = ref ? partNodes.find((n) => n.name === ref) : undefined;
      if (node) {
        highlight.setFromObject(node);
        highlight.visible = true;
      } else highlight.visible = false;
      setPicked(ref ? partsByRef.get(ref) ?? null : null);
    };
    // the camera from the URL: at load, and on back / forward / a pasted link (site review 2, N4); not when the URL
    // only took the camera's own last position (saveCam). `cam` = position, target (mm), up: 9 numbers; the old
    // 6-number links (no up) take "up" = -Z for a straight top / bottom view (the board's top edge up), else +Y
    let savedCam: string | null = null;
    const applyCam = (v: string | null) => {
      const cam = v?.split(",").map(Number);
      if (cam && (cam.length === 6 || cam.length === 9) && cam.every(Number.isFinite)) {
        const flat = Math.hypot(cam[0] - cam[3], cam[2] - cam[5]) < 0.01 * Math.abs(cam[1] - cam[4]);
        const up = cam.length === 9 ? new THREE.Vector3(cam[6], cam[7], cam[8]) : new THREE.Vector3(0, flat ? 0 : 1, flat ? -1 : 0);
        controls.set(new THREE.Vector3(cam[0], cam[1], cam[2]), new THREE.Vector3(cam[3], cam[4], cam[5]), up.lengthSq() > 0 ? up : new THREE.Vector3(0, 1, 0));
      } else place("iso");
    };
    // for the tests (and dev close-ups): where things are
    let frames = 0;                                     // frames drawn (the tests wait for frames, not for time)
    const toScreen = (p: THREE.Vector3) => {
      const v = p.clone().project(camera), r = renderer.domElement.getBoundingClientRect();
      return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
    };
    (window as unknown as { __m3d?: unknown }).__m3d = {
      ...(DEV ? { THREE, scene, camera, controls } : {}),
      ready: () => loaded && !controls.animating,
      frames: () => frames,
      centreOnScreen: () => toScreen(centre),
      boardCentreKicad: () => [centre.x + modelShift.x, centre.z + modelShift.z],
      targetKicad: () => [controls.target.x + modelShift.x, controls.target.z + modelShift.z],
      cameraState: () => ({ position: camera.position.toArray(), target: controls.target.toArray(), up: camera.up.toArray() }),
      gizmoBalls: () => gizmo.ballsOnPage(),
      // look along an axis as the legend's balls do ("top", "bottom", "front", "back", "left", "right"), instantly
      axisView: (name: string | number[]) => {
        if (Array.isArray(name)) {
          controls.lookAlong(new THREE.Vector3(name[0], name[1], name[2]), new THREE.Vector3(0, 1, 0), { target: centre, ms: 0 });
          return;
        }
        const d: Record<string, [number, number, number, number, number, number]> = {
          top: [0, 1, 0, 0, 0, -1], bottom: [0, -1, 0, 0, 0, -1], front: [0, 0, 1, 0, 1, 0], back: [0, 0, -1, 0, 1, 0],
          right: [1, 0, 0, 0, 1, 0], left: [-1, 0, 0, 0, 1, 0],
        };
        const v = d[name];
        if (v) controls.lookAlong(new THREE.Vector3(v[0], v[1], v[2]), new THREE.Vector3(v[3], v[4], v[5]), { target: centre, ms: 0 });
      },
      palettes: () => lookPal,
      // a point of the top face (KiCad mm) on the screen; all parts in one grey matte (a lighting test without colours)
      screenOfKicad: (x: number, y: number) => {
        const top = skinMeshes.F ? new THREE.Box3().setFromObject(skinMeshes.F).max.y : centre.y;
        return toScreen(new THREE.Vector3(x - modelShift.x, top, y - modelShift.z));
      },
      greyParts: () => {
        const grey = new THREE.MeshStandardMaterial({ color: 0x808080, roughness: 0.6, metalness: 0 });
        for (const n of partNodes) n.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = grey; });
      },
      sideColour: () => (bodyMats[0] ? "#" + bodyMats[0].mat.color.getHexString(THREE.SRGBColorSpace).toUpperCase() : null),
    };
    api.current = {
      view: (v) => views[v](),
      parts: (on) => partNodes.forEach((n) => (n.visible = on)),
      skin: setSkin,
      pick,
      cam: (v) => {
        if (!loaded || v === savedCam) return;
        applyCam(v);
        savedCam = v;
      },
      look: setLook,
      project,
    };
    // the camera goes into the URL 400 ms after a move ends, only while this view is still shown (site review 5, S2: a
    // tab clicked within 0.4 s of a drag / wheel got `cam` in its own URL): the timer is cleared on unmount, and the
    // route is checked when it fires (the route changes before React unmounts the view)
    const onThisView = () => {
      const { route, query: q } = parseHash(window.location.hash);
      return route.page === "board" && route.board === m.id && route.tab === "3d" && q.get("stack") !== "1";
    };
    let camTimer = 0;
    const saveCam = () => {
      window.clearTimeout(camTimer);
      camTimer = window.setTimeout(() => {
        if (disposed || !onThisView()) return;
        const p = camera.position, t = controls.target, u = camera.up;
        savedCam = [p.x, p.y, p.z, t.x, t.y, t.z].map((v) => v.toFixed(2)).concat([u.x, u.y, u.z].map((v) => v.toFixed(3))).join(",");
        setQuery({ cam: savedCam }, true);
      }, 400);
    };
    controls.addEventListener("end", saveCam);

    loader.load(dataUrl(m.model3d.glb), async (gltf) => {
      if (disposed) return;
      await partsReady;
      const model = gltf.scene;
      model.scale.setScalar(1000); // metres -> mm
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const c = box.getCenter(new THREE.Vector3());
      model.position.sub(c);
      root.add(model);
      model.updateMatrixWorld(true);
      const sz = box.getSize(new THREE.Vector3());
      size = Math.max(sz.x, sz.z);
      modelBox = box.clone().translate(c.clone().negate());
      modelShift = c.clone();
      key.position.set(size * 1.6, size * 1.2, -size * 1.4);   // behind / beside: its mirror point is off the board in the top and angled views
      fill.position.set(-size * 1.5, size * 0.9, -size * 0.8);
      rim.position.set(size * 0.3, -size * 1.5, -size * 1.2);
      keyB.position.set(size * 1.6, -size * 1.2, -size * 1.4);
      fillB.position.set(-size * 1.5, -size * 0.9, -size * 0.8);
      // KiCad's GLB export writes its (sRGB) colours as glTF's linear baseColorFactor: read them back as sRGB. The parts'
      // materials come without metalness / roughness (glTF's default: rough metal, which renders black parts as flat
      // black): dark and coloured ones become a semi-glossy plastic, light grey ones a metal (the looks then turn the
      // copper and gold ones into metals: applyRig).
      const meshDefs = (gltf.parser.json.meshes ?? []) as { name?: string }[];
      const boardMesh = new RegExp("^" + m.id.replace(/[^A-Za-z0-9_]/g, "") + "_(.*)$");
      const seen = new Set<THREE.Material>();
      let faceTop = -Infinity, faceBottom = Infinity;
      let pcbMesh: THREE.Object3D | null = null;
      model.traverse((o) => {
        if (o.name && refs.has(o.name)) partNodes.push(o);
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const a = gltf.parser.associations.get(mesh) as { meshes?: number } | undefined;
        const bm = a?.meshes !== undefined ? boardMesh.exec(meshDefs[a.meshes]?.name ?? "") : null;
        if (bm && /^(soldermask|silkscreen)$/.test(bm[1])) {
          kicadFace.push(mesh);
          // in model space (metres): the quantised meshes carry their scale / offset in their node transforms
          const wb = new THREE.Box3().setFromObject(mesh);
          faceTop = Math.max(faceTop, (wb.max.y - model.position.y) / 1000);
          faceBottom = Math.min(faceBottom, (wb.min.y - model.position.y) / 1000);
        }
        for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
          const std = mat as THREE.MeshStandardMaterial;
          if (seen.has(mat) || !std.color) continue;
          seen.add(mat);
          std.color.convertSRGBToLinear();
          if (!bm) {
            const hsl = { h: 0, s: 0, l: 0 };
            std.color.getHSL(hsl);
            if (hsl.l > 0.18 && hsl.s < 0.25) {
              std.metalness = 0.85;
              std.roughness = 0.32;
            } else {
              std.metalness = 0.0;
              std.roughness = hsl.l < 0.05 ? 0.42 : 0.5;
            }
            partMats.push({ mat: std, color: std.color.clone(), roughness: std.roughness, metalness: std.metalness, kind: partKind(std.color) });
          } else if (bm[1] === "PCB") {
            std.roughness = 0.6;
            pcbMesh = mesh;
            bodyMats.push({ mat: std, color: std.color.clone() });
            sideAuto = "#" + std.color.getHexString(THREE.SRGBColorSpace).toUpperCase();
          }
        }
      });
      if (!partNodes.length) model.traverse((o) => { if (/^[A-Z]+[0-9]+$/.test(o.name)) partNodes.push(o); });
      // the pivot: the board body's centre (outline, mid-thickness); without one, the model's
      if (pcbMesh) new THREE.Box3().setFromObject(pcbMesh).getCenter(centre);
      controls.maxDistance = fit() * 6;
      project();
      controls.minDistance = Math.max(0.5, size * 0.02);
      partNodes = [...new Set(partNodes)];
      // the skin planes: just above KiCad's own mask / silk (top), just below (bottom)
      if (m.skin && Number.isFinite(faceTop)) {
        const eps = 0.000003;
        for (const [side, h, up] of [["F", faceTop + eps, true], ["B", faceBottom - eps, false]] as const) {
          const mesh = new THREE.Mesh(facePlane(m, h, up));
          mesh.name = `skin ${side}`;
          mesh.visible = false;             // until its textures are in (setSkin)
          model.add(mesh);
          skinMeshes[side] = mesh;
        }
      }
      loaded = true;
      look = parseLook(initial.current.look);
      resolveLook(look);
      applyRig(look);
      mark();
      setStatus("");                       // before setSkin: its "Loading the board surface..." stays until the maps are in
      setSkin(initial.current.skin);
      api.current!.parts(query.get("parts") !== "0");
      applyCam(initial.current.cam);
      savedCam = initial.current.cam;
      if (initial.current.part) pick(initial.current.part);
    }, undefined, (err) => setStatus(`Could not load the model: ${String(err)}`));

    const ray = new THREE.Raycaster();
    let downAt = { x: 0, y: 0 };
    const onDown = (e: PointerEvent) => { downAt = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 4) return;
      const r = renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
      const hit = ray.intersectObject(root, true).find((h) => h.object.visible);
      let o: THREE.Object3D | null = hit ? hit.object : null;
      while (o && !(o.name && partsByRef.has(o.name))) o = o.parent;
      const ref = o ? o.name : null;
      pick(ref);
      setQuery({ part: ref }, true);
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    // the canvas follows its box (the page, full screen)
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      project();
    });
    ro.observe(el);
    renderer.setAnimationLoop(() => {
      controls.update();
      gizmo.draw(camera);
      // the environment turned with the camera: its bright ceiling up and behind the viewer, from every side
      if (envFollows) scene.environmentRotation.setFromQuaternion(envQ.copy(camera.quaternion).multiply(ENV_TILT));
      renderer.render(scene, camera);
      frames++;
    });
    return () => {
      disposed = true;
      window.clearTimeout(camTimer);
      controls.removeEventListener("end", saveCam);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      ro.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      gizmo.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();              // release the WebGL context on leaving (site review 3, S1)
      pmrem.dispose();
      el.removeChild(renderer.domElement);
      delete el.dataset.ready;
      delete el.dataset.board;
      api.current = null;
    };
    // the model is loaded once per board; camera / parts / skin / look changes go through api
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, m.id]);

  useEffect(() => { api.current?.parts(partsOn); }, [partsOn]);
  useEffect(() => { api.current?.skin(skin); }, [skin]);
  useEffect(() => { api.current?.cam(camParam); }, [camParam]);
  useEffect(() => { api.current?.look(lookParam); }, [lookParam]);

  if (!m.model3d) return <p>No 3D model in this build.</p>;
  const customiseBtn = (cls: string) => (
    <button className={`lk-open ${cls}${drawer ? " on" : ""}`} onClick={() => setDrawer((d) => !d)} aria-expanded={drawer}
            aria-controls="lk-drawer" title={changed ? "Customise the 3D render (changed from this board's default)" : "Customise the 3D render"}>
      <span aria-hidden="true">⚙</span> Customise{changed && <span className="lk-dot" aria-label="(changed)"> •</span>}
    </button>
  );
  return (
    <div className="m3d">
      <div className="m3d-bar">
        <div className="seg" role="group" aria-label="View">
          {(["top", "bottom", "iso"] as View[]).map((v) => (
            <button key={v} onClick={() => api.current?.view(v)} disabled={!go}>{v === "iso" ? "angled" : v}</button>
          ))}
        </div>
        {m.skin && (
          <div className="seg" role="group" aria-label="Board surface">
            {([["render", "3D render"], ["photo", "photos"]] as [Skin, string][]).map(([k, label]) => (
              <button key={k} className={skin === k ? "on" : ""} aria-pressed={skin === k}
                      onClick={() => setQuery({ skin: k === "render" ? null : k })}>{label}</button>
            ))}
          </div>
        )}
        <label><input type="checkbox" checked={partsOn} onChange={(e) => setQuery({ parts: e.target.checked ? null : "0" })} /> parts</label>
        {looksOk && customiseBtn("")}
        <span className="muted small">Drag = rotate, right-drag / two fingers = pan, wheel / pinch = zoom; click a part; F = full screen.</span>
      </div>
      <div className={`m3d-view${drawer ? " lk-has-drawer" : ""}`} ref={host} role="img" aria-label={`3D model of ${m.id}`}>
        {!go && (
          <div className="m3d-gate">
            <button onClick={() => setGo(true)}>Load the 3D model ({mb(m.model3d.bytes + (m.skin ? 900_000 : 0))})</button>
          </div>
        )}
        {status && <div className="m3d-status">{status}</div>}
        {credit && <div className="lv-info">{credit}</div>}
        {picked && (
          <div className="m3d-pick" role="status">
            <button className="close" onClick={() => { api.current?.pick(null); setQuery({ part: null }, true); }} aria-label="Close">&times;</button>
            <strong>{picked.ref}</strong> {picked.value}
            <div className="small">{picked.mpn ?? ""} {picked.manufacturer ? `(${picked.manufacturer})` : ""}</div>
            {picked.description && <div className="small muted">{picked.description}</div>}
            <div className="small">
              <a href={boardHref(m.id, "layers", { part: picked.ref, side: picked.side === "B" ? "bottom" : undefined })}>in Layers</a>{" · "}
              <a href={boardHref(m.id, "schematic", { part: picked.ref })}>in the schematic</a>
            </div>
          </div>
        )}
        {go && <FullscreenButton fs={fs} className="fs-bottom" />}
        {looksOk && fs.active && !drawer && customiseBtn("lk-open-fs")}
        {looksOk && drawer && def && lookParam && (
          <LookDrawer m={m} value={lookParam} def={def} info={lookInfo} skin={skin} onClose={() => setDrawer(false)}
                      everyBoard={lookAll !== null} setEveryBoard={setEveryBoard} keep={keepLook} reset={resetLook} />
        )}
      </div>
      <p className="small muted">
        KiCad's own 3D export: the board, its copper and the parts' models (standard parts from the KiCad library; the
        sensor die, shutter and connectors are the author's own models). "3D render" paints KiCad's artwork on the board
        (each board in its default look; Customise changes the lights and colours); "photos" puts the aligned photos of
        the original on it, as they are.
      </p>
    </div>
  );
}

// ---- the Customise drawer (docs/SITE.md section 30)

/** One manual colour: the native picker, a hex field (paste "#005AB0"), reset to the look's own colour. */
function ColourField({ k, value, manual, autoValue, onSet, onReset, note, isDefault }: {
  k: ColourKey; value: string; manual: boolean; autoValue: string; onSet: (v: string | null) => void; onReset: () => void;
  note?: string; isDefault?: boolean;
}) {
  const [txt, setTxt] = useState(value);
  useEffect(() => setTxt(value), [value]);
  return (
    <div className={"lk-col" + (manual ? " lk-manual" : "")}>
      <span className="lk-col-name">{COLOUR_NAMES[k]}</span>
      <input type="color" aria-label={COLOUR_NAMES[k]} value={value.toLowerCase()} onChange={(e) => onSet(normHex(e.target.value))} />
      <input type="text" aria-label={`${COLOUR_NAMES[k]} (hex)`} value={txt} spellCheck={false} maxLength={7}
             onChange={(e) => { setTxt(e.target.value); const h = normHex(e.target.value); if (h) onSet(h); }}
             onBlur={() => setTxt(value)} />
      {manual
        ? <button className="lk-btn" onClick={onReset} title={`back to ${autoValue}`}>reset</button>
        : <span className="lk-auto" title={note ?? (isDefault ? "this board's default colour" : "the look's own colour")}>{note ?? (isDefault ? "default" : "auto")}</span>}
    </div>
  );
}

function LookDrawer({ m, value, def, info, skin, onClose, everyBoard, setEveryBoard, keep, reset }: {
  m: BoardMeta; value: string; def: string; info: LookInfo | null; skin: Skin; onClose: () => void;
  everyBoard: boolean; setEveryBoard: (on: boolean) => void; keep: (v: string) => void; reset: () => void;
}) {
  const [copied, setCopied] = useState("");
  const copiedTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);
  const cfg = parseLook(value);                     // null = the old look (dev site)
  // a change: into this view's URL, and (with "apply to every board" on) the look kept on this device
  const write = (v: string) => {
    setQuery({ look: sameLook(v, def) && !everyBoard ? null : v }, true);
    if (everyBoard) keep(v);
  };
  const set = (ch: Partial<LookCfg>) => cfg && write(lookString({ ...cfg, ...ch }));
  const setCol = (k: ColourKey, v: string | null) => {
    if (!cfg) return;
    const col = { ...cfg.col };
    if (v) col[k] = v; else delete col[k];
    set({ col });
  };
  const opts = startOptions(def, DEV);
  const dcol = parseLook(def)?.col ?? {};             // the default's own colours (pads, coil) count as "default"
  const startId = opts.find((o) => (o.look === "current" ? value === "current" : sameLook(o.look, value)))?.id ?? "yours";
  const p = info?.F, auto = info?.auto;
  const ratio = p && cfg ? contrastInEffect(p, cfg.col) : null;
  const colourOf = (k: ColourKey): [string, string] => {
    if (!cfg) return ["#808080", "#808080"];
    const own = (a: string) => [cfg.col[k] ?? dcol[k] ?? a, dcol[k] ?? a] as [string, string];
    if (k === "sd") return own(info?.side ?? "#6D744B");
    if (k === "bg") return own(BG_AUTO);
    if (k === "cm") return own(CM_AUTO);
    const pk = PAL_KEY[k]!;
    return [cfg.col[k] ?? (p ? p[pk] : "#808080"), dcol[k] ?? (auto ? auto[pk] : "#808080")];
  };
  const copy = async () => {
    const [path, q] = window.location.hash.slice(1).split("?");
    const sp = new URLSearchParams(q ?? "");
    if (!sameLook(value, def)) sp.set("look", value); else sp.delete("look");
    const qs = sp.toString();
    const text = `${window.location.origin}${window.location.pathname}#${path}${qs ? "?" + qs : ""}`;
    try { await navigator.clipboard.writeText(text); setCopied("link copied"); } catch { setCopied("copy blocked"); }
    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(""), 1500);
  };
  const slider = (k: "s" | "c" | "g" | "pl" | "w", label: string, min: number, max: number, step: number, shown: string, opt: { off?: boolean; title?: string } = {}) => (
    <label className={"lk-slider" + (opt.off ? " lk-off" : "")} title={opt.title}>
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={cfg ? cfg[k] : 0} disabled={opt.off || !cfg}
             onChange={(e) => set({ [k]: Number(e.target.value) })} />
      <code>{shown}</code>
    </label>
  );
  const pick = <T extends string | number>(label: string, v: T, o: [T, string][], on: (v: T) => void) => (
    <label className="lk-field">
      <span>{label}</span>
      <select value={String(v)} disabled={!cfg} onChange={(e) => on(o.find(([k]) => String(k) === e.target.value)![0])}>
        {o.map(([k, n]) => <option key={String(k)} value={String(k)}>{n}</option>)}
      </select>
    </label>
  );
  return (
    <aside className="lk-drawer" id="lk-drawer" aria-label="Customise the 3D render" onPointerDown={(e) => e.stopPropagation()}>
      <div className="lk-head">
        <strong>Customise the 3D render</strong>
        <button className="lk-x" onClick={onClose} aria-label="Close the customise panel" title="Close (Esc)">&times;</button>
      </div>
      <label className="lk-field">
        <span>Start from</span>
        <select aria-label="Start from" value={startId} onChange={(e) => {
          const o = opts.find((x) => x.id === e.target.value);
          if (o) write(o.look);
        }}>
          {startId === "yours" && <option value="yours">Your settings</option>}
          {opts.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
      </label>
      {cfg && (
        <>
          {pick("Lighting", cfg.rig, RIG_ORDER.map((k) => [k, RIG_NAMES[k]]), (rig) => set({ rig }))}
          {pick("Colours", cfg.pal, (Object.keys(PAL_NAMES) as LookCfg["pal"][]).map((k) => [k, PAL_NAMES[k]]), (pal) => set({ pal }))}
          {pick("Outline", cfg.edge, EDGE_NAMES.map((n, i) => [i as 0 | 1 | 2, n]), (edge) => set({ edge }))}
          {slider("s", "Light", 0.5, 1.6, 0.05, cfg.s.toFixed(2))}
          {slider("c", "Contrast", 0, 2.6, 0.05,
            cfg.col.cu ? "off" : cfg.c ? cfg.c.toFixed(2) : `auto ${ratio ? ratio.toFixed(2) : ""}`,
            { off: !!cfg.col.cu, title: cfg.col.cu
              ? "Off: the copper colour is set by hand (Colours below)"
              : "How much lighter the copper under the mask is than the bare mask (0 = auto)" })}
          {slider("g", "Gloss", 0, 1, 0.05, cfg.g.toFixed(2), { off: cfg.rig === "L1" || cfg.rig === "L0", title: "The mask's sheen (soft matte and satin lighting)" })}
          {slider("pl", "Parts lightness", 0.5, 2, 0.05, cfg.pl.toFixed(2), { title: "How bright the parts are next to the board" })}
          {cfg.edge > 0 && slider("w", "Outline width", 0.5, 8, 0.5, `${cfg.w.toFixed(1)} mil`)}
          <details className="lk-colours">
            <summary>Colours</summary>
            {COLOUR_KEYS.map((k) => {
              const [v, a] = colourOf(k);
              return <ColourField key={k} k={k} value={v} manual={!!cfg.col[k] && cfg.col[k] !== dcol[k]} autoValue={a}
                                  isDefault={!!dcol[k] && cfg.col[k] === dcol[k]} onSet={(x) => setCol(k, x)}
                                  onReset={() => setCol(k, dcol[k] ?? null)}
                                  note={k === "cm" && info?.coil === 0 ? "no coil here" : undefined} />;
            })}
          </details>
        </>
      )}
      {skin !== "render" && <p className="lk-muted small">These settings change the "3D render"; the photos are shown as they are.</p>}
      <div className="lk-foot">
        <div className="lk-row">
          <button className="lk-btn" onClick={copy}>copy link</button>
          <button className="lk-btn" onClick={reset} disabled={sameLook(value, def) && !everyBoard}>reset to default</button>
          {copied && <span className="lk-muted">{copied}</span>}
        </div>
        <label className="lk-check" title="Keep this look on this device for every board, until switched off or reset">
          <input type="checkbox" checked={everyBoard} onChange={(e) => setEveryBoard(e.target.checked)} /> apply to every board
        </label>
        <div className="lk-code" title={`This board's default: ${def}`}>look <code>{cfg ? lookString(cfg) : value}</code></div>
        <div className="lk-code">{m.id}: {boardFamily(m) === "blue" ? "a blue board" : "a green board"}</div>
      </div>
    </aside>
  );
}
