// The 3D board LOOKS (docs/SITE.md section 30): a look = a light rig + a palette + an outline + a few numbers + manual
// colours. The board faces are drawn from a CLASS MAP (tools/site_data.py step skin: R = the copper's signed distance
// field, G = mask opening, B = silk, A = 255 - hole) coloured in the shader, so a palette / contrast / outline change is
// a uniform change (instant). All copper under the mask is ONE class: one colour.
// URL: `look=<code>`, e.g. `L2-P1-E0-s1.00-c0.00-g0.30-w4.0-pl1.60-paE9C577-cmBE7A5B` = rig, palette, outline, light
// strength, contrast, gloss, outline width, parts lightness, then manual colours as `-<key><RRGGBB>` (COLOUR_KEYS).
// Two more numbers are written only when they differ from their default (docs/SITE.md section 37): `fv<deg>` the
// camera's field of view (default 45 degrees, the owner's choice; `fv0` = orthographic, as KiCad's renders) and
// `pg<x.xx>` the parts' gloss (default 0.60, the owner's choice; `pg1.00` = the parts as loaded). Without `look` each
// board shows its DEFAULT (the owner's blue or green setting, by the board's mask colour).
import * as THREE from "three";
import type { BoardMeta, LookPalette } from "../types";
import { t, type MessageKey } from "../i18n";

export type Rig = "L0" | "L1" | "L2" | "L3";
export type Pal = "PB" | "PG" | "P1" | "P2" | "P3";
export interface LookCfg {
  rig: Rig;        // L2 soft matte / L1 unlit board / L3 satin / L0 the old lights (env map)
  pal: Pal;        // PB / PG the site's fixed Blue / Green / P1 the board's measured colours / P2 the owner's references / P3 KiCad-like
  edge: 0 | 1 | 2; // none / thin dark outline round the copper / soft dark halo
  s: number;       // light strength (1 = the palette's colours exactly on a flat face, seen from anywhere)
  c: number;       // copper : bare lightness (L*) ratio; 0 = auto (P1: 1.5, P2 / P3: the palette's own)
  g: number;       // gloss (L2 / L3: the mask's specular strength)
  w: number;       // outline width, mil (soft halo: its reach)
  pl: number;      // parts lightness: the parts' exposure (the board is not tone mapped in L1-L3; L0 compensates)
  fv: number;      // field of view, degrees: 0 = orthographic (as KiCad's renders), else a perspective (default 45)
  pg: number;      // parts gloss: each part's roughness r drawn as r ^ pg (default 0.6; 1 = as loaded, 0 = matte, 3 = glossy)
  col: Partial<Record<ColourKey, string>>;   // manual colours ("#RRGGBB"), both faces; unset = the palette's
}

export const COLOUR_KEYS = ["cu", "ba", "ed", "pa", "si", "sd", "bg", "cm"] as const;
export type ColourKey = (typeof COLOUR_KEYS)[number];
/** The manual colours' names in the Customise drawer (dictionary keys: translated where shown). */
export const COLOUR_NAMES = {
  cu: "model3d:colour.cu", ba: "model3d:colour.ba", ed: "model3d:colour.ed", pa: "model3d:colour.pa", si: "model3d:colour.si",
  sd: "model3d:colour.sd", bg: "model3d:colour.bg", cm: "model3d:colour.cm",
} as const satisfies Record<ColourKey, MessageKey>;
/** The coil winding (enamelled copper wire), a metal: the owner's colour. */
export const CM_AUTO = "#BE7A5B";
/** The board's side (the GLB body) in the site's looks: olive, the same on every board. Not the GLB's own colour:
 *  that is the stack-up's KiCad render colour (board.yaml render_colors.dielectric), chosen for KiCad's lighting
 *  (docs/METHOD.md step 9), so it differs per board and is darker than the edge KiCad draws from it. */
export const SD_AUTO = "#6D744B";

// plain names for the Customise drawer (dictionary keys: translated where shown)
export const RIG_ORDER: Rig[] = ["L2", "L1", "L3", "L0"];
export const RIG_NAMES = { L2: "model3d:rig.L2", L1: "model3d:rig.L1", L3: "model3d:rig.L3", L0: "model3d:rig.L0" } as const satisfies Record<Rig, MessageKey>;
export const PAL_NAMES = {
  PB: "model3d:pal.PB", PG: "model3d:pal.PG", P1: "model3d:pal.P1", P2: "model3d:pal.P2", P3: "model3d:pal.P3",
} as const satisfies Record<Pal, MessageKey>;
// the owner's colours (2026-12-14), FIXED: every blue board in the Nano set, every green board in the Compact set,
// both faces, whatever each board measured. The bare laminate in a mask opening without copper (e.g. the big circle
// under the S304_9FPS sensor) as the photos show it: the median there on S304_9FPS (blue) / S206_8FPS (green)
export const FIXED_PALETTES: Record<"PB" | "PG", LookPalette> = {
  PB: { cu: "#005AB0", bare: "#112F56", edge: "#0A1E38", finish: "#E9C577", silk: "#F3F6F8", laminate: "#5D5E36", hole: "#0B0F14" },
  PG: { cu: "#24B96B", bare: "#11775B", edge: "#024B37", finish: "#E9C577", silk: "#F0F0EC", laminate: "#697744", hole: "#141414" },
};
/** The palette of a face: the fixed Blue / Green, or the board's own (board.json skin.palettes). */
export function paletteOf(m: BoardMeta, side: "F" | "B", pal: Pal): LookPalette {
  return pal === "PB" || pal === "PG" ? FIXED_PALETTES[pal] : m.skin!.palettes![side][pal];
}
export const EDGE_NAMES = ["model3d:edge.none", "model3d:edge.thin", "model3d:edge.soft"] as const satisfies readonly MessageKey[];

// fv: the 3D tab's default field of view, 45 degrees (the owner, 2026-12-14); the Overview's angled image stays
// orthographic as KiCad's (Model3D shot). pg: the parts' default gloss 0.60 (the owner, 2026-12-14: a little more matte
// than the parts as loaded, pg 1.00), every board, the shots too
const DEF = { s: 1, c: 0, w: 4, fv: 45, pg: 0.6 };
/** The field of view slider's range (degrees; 0 = orthographic) and the parts gloss slider's. */
export const FV_MAX = 70, FV_STEP = 5, PG_MAX = 3;
/** "orthographic" / "35°" (in the language in use: call it while rendering) */
export const fovName = (fv: number) => (fv > 0 ? `${fv}°` : t("model3d:fov.ortho"));
const DEF_G: Record<Rig, number> = { L0: 0, L1: 0, L2: 0, L3: 0.3 };
// the parts' lightness (exposure) per rig, chosen on renders (work/site/looks/LOOKS.md); L1 also has a front key
export const DEF_PL: Record<Rig, number> = { L0: 1, L1: 1.1, L2: 1.1, L3: 1.05 };
export const P1_CONTRAST = 1.5;   // the references: blue 1.98, green 1.49 (our photos: 1.04-1.70)

// the owner's choice (2026-12-14): soft matte, no outline, gloss 0.30, parts lightness 1.60, the fixed Blue / Green
// palette (pads #E9C577 in both), the coil #BE7A5B (CM_AUTO), the board side and background as they are
export const DEFAULT_LOOK: Record<"blue" | "green", string> = {
  blue: "L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60",
  green: "L2-PG-E0-s1.00-c0.00-g0.30-w4.0-pl1.60",
};

/** The board's mask family: site_data.py's (skin.family), else from its mask colour (Lab hue 200-320 = blue). */
export function boardFamily(m: BoardMeta): "blue" | "green" {
  if (m.skin?.family) return m.skin.family;
  const h = normHex(m.facts?.mask ?? "");
  if (!h) return "green";
  const [, a, b] = hexLab(h);
  const hue = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return hue >= 200 && hue <= 320 ? "blue" : "green";
}
export const defaultLook = (m: BoardMeta) => DEFAULT_LOOK[boardFamily(m)];

/** "current" / "" -> null (the old look: dev site only); otherwise the parsed look (unknown parts -> defaults). */
export function parseLook(v: string | null): LookCfg | null {
  if (!v || v === "current") return null;
  const p = v.split("-");
  const rig = (["L0", "L1", "L2", "L3"].includes(p[0]) ? p[0] : "L2") as Rig;
  const pal = (["PB", "PG", "P1", "P2", "P3"].includes(p[1]) ? p[1] : "P1") as Pal;
  const e = Number((p[2] ?? "E0").slice(1));
  const cfg: LookCfg = {
    rig, pal, edge: (e === 1 || e === 2 ? e : 0), s: DEF.s, c: DEF.c, g: DEF_G[rig], w: DEF.w, pl: DEF_PL[rig], fv: DEF.fv,
    pg: DEF.pg, col: {},
  };
  for (const t of p.slice(3)) {
    const pm = /^pl(\d+(?:\.\d+)?)$/.exec(t);
    if (pm) {
      cfg.pl = Math.min(2.5, Math.max(0.4, Number(pm[1])));
      continue;
    }
    const fm = /^fv(\d+(?:\.\d+)?)$/.exec(t);
    if (fm) {
      cfg.fv = Math.min(FV_MAX, Math.max(0, Math.round(Number(fm[1]))));
      continue;
    }
    const gm = /^pg(\d+(?:\.\d+)?)$/.exec(t);
    if (gm) {
      cfg.pg = Math.min(PG_MAX, Math.max(0, Number(gm[1])));
      continue;
    }
    const mc = /^(cu|ba|ed|pa|si|sd|bg|cm)([0-9a-fA-F]{6})$/.exec(t);
    if (mc) {
      cfg.col[mc[1] as ColourKey] = "#" + mc[2].toUpperCase();
      continue;
    }
    const k = t[0], n = Number(t.slice(1));
    if (!Number.isFinite(n)) continue;
    if (k === "s") cfg.s = Math.min(3, Math.max(0.2, n));
    else if (k === "c") cfg.c = Math.min(4, Math.max(0, n));
    else if (k === "g") cfg.g = Math.min(1, Math.max(0, n));
    else if (k === "w") cfg.w = Math.min(8, Math.max(0.5, n));
  }
  return cfg;
}

export function lookString(c: LookCfg, full = true): string {
  const base = `${c.rig}-${c.pal}-E${c.edge}`;
  const cols = COLOUR_KEYS.filter((k) => c.col[k]).map((k) => `-${k}${c.col[k]!.slice(1).toUpperCase()}`).join("");
  const pl = full || Math.abs(c.pl - DEF_PL[c.rig]) > 1e-6 ? `-pl${c.pl.toFixed(2)}` : "";
  // the field of view and the parts gloss only when not their default: the default looks' codes stay as they were
  const fv = c.fv !== DEF.fv ? `-fv${Math.round(c.fv)}` : "";
  const pg = Math.abs(c.pg - DEF.pg) > 1e-6 ? `-pg${c.pg.toFixed(2)}` : "";
  if (!full && c.s === DEF.s && c.c === DEF.c && c.g === DEF_G[c.rig] && c.w === DEF.w) return base + pl + fv + pg + cols;
  return `${base}-s${c.s.toFixed(2)}-c${c.c.toFixed(2)}-g${c.g.toFixed(2)}-w${c.w.toFixed(1)}${pl}${fv}${pg}${cols}`;
}

/** Two look strings that draw the same (normalised). */
export function sameLook(a: string | null, b: string | null): boolean {
  const x = parseLook(a), y = parseLook(b);
  return x && y ? lookString(x) === lookString(y) : a === b;
}

/** "Start from" in the drawer: this board's default first, then one change each (those equal to the default left out);
 *  the old look only on the dev site. `name`: a dictionary key (the unlit, satin and colour looks say what the
 *  lighting / colours lists say). */
export type StartName = "model3d:start.default" | "model3d:start.outline" | "model3d:start.orthographic" | "model3d:start.old" |
  (typeof RIG_NAMES)[Rig] | (typeof PAL_NAMES)[Pal];
export function startOptions(def: string, dev: boolean): { id: string; name: StartName; look: string }[] {
  type Opt = { id: string; name: StartName; look: string };
  const b = parseLook(def)!;
  const one = (id: string, name: StartName, ch: Partial<LookCfg>): Opt => ({ id, name, look: lookString({ ...b, ...ch }) });
  const all: Opt[] = [
    { id: "default", name: "model3d:start.default", look: def },
    one("unlit", RIG_NAMES.L1, { rig: "L1" }),
    one("satin", RIG_NAMES.L3, { rig: "L3", g: Math.max(b.g, 0.3) }),
    one("reference", PAL_NAMES.P2, { pal: "P2" }),
    one("measured", PAL_NAMES.P1, { pal: "P1" }),
    one("kicad", PAL_NAMES.P3, { pal: "P3" }),
    one("outline", "model3d:start.outline", { edge: 1 }),
    one("orthographic", "model3d:start.orthographic", { fv: 0 }),
  ];
  const opts = all.filter((o, i) => i === 0 || !sameLook(o.look, def));
  if (dev) opts.push({ id: "current", name: "model3d:start.old", look: "current" });
  return opts;
}

/** "#RRGGBB" / "RRGGBB" -> "#RRGGBB", or null. */
export function normHex(v: string): string | null {
  const h = v.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{6}$/.test(h) ? "#" + h.toUpperCase() : null;
}

// ---- colour: sRGB hex <-> CIE Lab (D65), for the copper's lightness
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const W = [0.95047, 1, 1.08883];
function hexLab(h: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  const xyz = [0.4124 * r + 0.3576 * g + 0.1805 * b, 0.2126 * r + 0.7152 * g + 0.0722 * b, 0.0193 * r + 0.1192 * g + 0.9505 * b];
  const f = xyz.map((v, i) => { const t = v / W[i]; return t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116; });
  return [116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])];
}
function labRgb(L: number, a: number, b: number): number[] {
  const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
  const inv = (t: number) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
  const [x, y, z] = [inv(fx) * W[0], inv(fy) * W[1], inv(fz) * W[2]];
  return [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z];
}
function labHex(L: number, a: number, b: number): string {
  let rgb = labRgb(L, a, b);
  for (let i = 0; i < 40 && rgb.some((v) => v < 0 || v > 1); i++) { a *= 0.94; b *= 0.94; rgb = labRgb(L, a, b); }
  return "#" + rgb.map((v) => Math.round(gam(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
export const lightness = (h: string) => hexLab(h)[0];

export type Palette = LookPalette;

const L_MAX = 68;   // the copper's L* at most: on a light mask the bare mask is darkened instead (the ratio kept)

/** The palette with the look's contrast and manual colours applied. Order (the panel says so too):
 *  1. a manual bare mask replaces the palette's;
 *  2. the copper: a MANUAL copper wins (the contrast is then off); otherwise, with a contrast ratio (the slider, or
 *     P1's 1.5), its L* = bare L* x ratio at the palette copper's hue (P1: chroma grows with it), capped at L* 68 --
 *     the cap darkens the bare mask to keep the ratio only when the bare mask is not manual;
 *  3. the outline: manual, else (P1 or a manual bare mask) the bare mask at 0.62 x L*, else the palette's;
 *  4. pads, silk: manual, else the palette's. */
export function resolvePalette(p: Palette, pal: Pal, c: number, col: LookCfg["col"] = {}): Palette {
  const out: Palette = { ...p, bare: col.ba ?? p.bare };
  const ratio = col.cu ? 0 : c > 0 ? c : pal === "P1" ? P1_CONTRAST : 0;
  if (ratio) {
    const [Lb0, ab, bb] = hexLab(out.bare);
    const [Lc0, ac, bc] = hexLab(p.cu);
    let Lb = Lb0, Lc = Lb0 * ratio;
    if (Lc > L_MAX) { Lc = L_MAX; if (!col.ba) Lb = Math.min(Lb0, L_MAX / ratio); }
    const k = pal === "P1" ? Math.min(2, Math.max(1, Lc / Math.max(1, Lc0))) : 1;
    if (Lb !== Lb0) out.bare = labHex(Lb, ab, bb);
    out.cu = labHex(Lc, ac * k, bc * k);
  }
  if (col.cu) out.cu = col.cu;
  if (col.ed) out.edge = col.ed;
  else if (pal === "P1" || col.ba) { const [L, a, b] = hexLab(out.bare); out.edge = labHex(L * 0.62, a * 0.9, b * 0.9); }
  if (col.pa) out.finish = col.pa;
  if (col.si) out.silk = col.si;
  return out;
}

/** The contrast that is in effect (for the panel): null = off (manual copper), else the copper : bare L* ratio. */
export function contrastInEffect(p: Palette, col: LookCfg["col"]): number | null {
  return col.cu ? null : hexLab(p.cu)[0] / Math.max(1, hexLab(p.bare)[0]);
}

// ---- the board-face material
export type FaceUniforms = Record<string, THREE.IUniform>;

export function faceUniforms(side: "F" | "B" = "F"): FaceUniforms {
  const c = () => ({ value: new THREE.Color() });
  return {
    uBare: c(), uCu: c(), uFin: c(), uLam: c(), uSilk: c(), uHole: c(), uEdge: c(),
    uEdgeMode: { value: 0 }, uEdgeW: { value: 4 }, uGain: { value: 1 },
    // the satin highlight: a fixed light high behind the board, mirrored for the bottom face (world direction)
    uSheenW: { value: new THREE.Vector3(-0.25, side === "F" ? 1.1 : -1.1, -0.9).normalize() }, uSheen: { value: 0 },
  };
}

export function setFaceUniforms(u: FaceUniforms, p: Palette, cfg: LookCfg) {
  const set = (k: string, h: string) => (u[k].value as THREE.Color).set(h);   // sRGB hex -> linear working colour
  set("uBare", p.bare); set("uCu", p.cu); set("uFin", p.finish); set("uLam", p.laminate); set("uSilk", p.silk);
  set("uHole", p.hole); set("uEdge", p.edge);
  u.uEdgeMode.value = cfg.edge;
  u.uEdgeW.value = cfg.w;
  // the faces' colours exact in L1-L3 (x the light strength); L0 (tone mapped board): undo the parts' exposure
  u.uGain.value = cfg.rig === "L0" ? 1 / cfg.pl : cfg.s;
  u.uSheen.value = cfg.rig === "L3" ? 0.55 * cfg.g / 0.3 : 0;
}

const PARS = /* glsl */ `
uniform vec3 uBare, uCu, uFin, uLam, uSilk, uHole, uEdge;
uniform int uEdgeMode;
uniform float uEdgeW, uGain, uSheen;
uniform vec3 uSheenW;
`;
// the class map is the material's `map` (so three sets up vMapUv); it replaces map_fragment
const FRAG = /* glsl */ `
vec4 lkC = texture2D( map, vMapUv );
float lkD = ( lkC.r * 255.0 - 128.0 ) / 16.0;                 // mil to the copper edge, < 0 inside copper
float lkA = max( fwidth( lkD ), 1e-4 ) * 0.6;
float lkCu = 1.0 - smoothstep( -lkA, lkA, lkD );               // ONE copper class: traces, arcs, pours, pads
float lkOp = lkC.g, lkSk = lkC.b, lkHole = 1.0 - lkC.a;
vec3 lkCol = mix( mix( uBare, uCu, lkCu ), mix( uLam, uFin, lkCu ), lkOp );
if ( uEdgeMode == 1 ) {
  float e = ( 1.0 - smoothstep( uEdgeW - lkA, uEdgeW + lkA, lkD ) ) * ( 1.0 - lkCu );
  lkCol = mix( lkCol, uEdge, e );
} else if ( uEdgeMode == 2 ) {
  float t = clamp( 1.0 - lkD / max( uEdgeW * 2.0, 0.5 ), 0.0, 1.0 );
  lkCol = mix( lkCol, uEdge, t * t * 0.9 * ( 1.0 - lkCu ) );
}
lkCol = mix( lkCol, uSilk, lkSk );
lkCol = mix( lkCol, uHole, lkHole );
diffuseColor.rgb *= lkCol * uGain;
`;
// L0 (today's lights): roughness / metalness per class as the current skin's ORM map (glossy mask, metallic finish)
const ROUGH = /* glsl */ `
float roughnessFactor = mix( mix( mix( mix( 0.46, 0.25, lkOp * lkCu ), 0.75, lkOp * ( 1.0 - lkCu ) ), 0.75, lkSk ), 1.0, lkHole );
`;
const METAL = /* glsl */ `
float metalnessFactor = lkOp * lkCu * ( 1.0 - lkSk ) * ( 1.0 - lkHole );
`;

export function faceMaterial(rig: Rig, cls: THREE.Texture, height: THREE.Texture | null, u: FaceUniforms, gloss: number, env: THREE.Texture | null): THREE.Material {
  let mat: THREE.Material;
  if (rig === "L1") mat = new THREE.MeshBasicMaterial({ map: cls, toneMapped: false });
  else if (rig === "L0") {
    mat = new THREE.MeshStandardMaterial({
      map: cls, roughness: 1, metalness: 1, bumpMap: height ?? undefined, bumpScale: 1.2, envMapIntensity: 0.4,
    });
  } else {
    // soft matte / satin: the diffuse is the palette colour itself (the same from every side, whatever the lights:
    // the parts' lights follow the camera), plus the mask's specular (gloss) from those lights; no environment on
    // the mask (an explicit envMap at intensity 0: three r187 would otherwise force scene.environmentIntensity), no
    // bump; satin adds a broad highlight from a fixed light high behind the board (each face its own)
    mat = new THREE.MeshPhysicalMaterial({
      map: cls, roughness: 0.4, metalness: 0, specularIntensity: gloss, envMap: env, envMapIntensity: 0, toneMapped: false,
    });
  }
  mat.side = THREE.DoubleSide;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.fragmentShader = PARS + sh.fragmentShader.replace("#include <map_fragment>", FRAG);
    if (rig === "L0") {
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <roughnessmap_fragment>", ROUGH)
        .replace("#include <metalnessmap_fragment>", METAL);
    } else if (rig !== "L1") {
      sh.fragmentShader = sh.fragmentShader
        .replace("vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;", "vec3 totalDiffuse = diffuseColor.rgb;")
        .replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;", `
          vec3 lkL = normalize( ( viewMatrix * vec4( uSheenW, 0.0 ) ).xyz );
          vec3 lkHv = normalize( lkL + normalize( vViewPosition ) );
          vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular
            + vec3( uSheen * pow( max( dot( normal, lkHv ), 0.0 ), 24.0 ) );`);
    }
  };
  mat.customProgramCacheKey = () => "look-face-" + rig;
  return mat;
}

/** A data texture (class map) decoded exactly: no premultiplied alpha, no colour conversion; flipped like
 *  three's image textures (the face planes' UVs expect that). */
export async function loadDataTexture(url: string, aniso: number): Promise<THREE.Texture> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  const bmp = await createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none", imageOrientation: "flipY" });
  const t = new THREE.Texture(bmp);
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}
