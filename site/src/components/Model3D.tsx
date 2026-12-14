// The 3D tab (docs/SITE.md sections 4 / 21): KiCad's GLB (copper, mask, silk, parts) in three.js. The GLB is in KiCad's
// absolute coordinates in metres (X = KiCad x, Z = KiCad y, Y up); the scene is scaled to mm and centred on the board.
// Parts are nodes named by their reference (U7, C26, ...): click one for its row, hide them all with "parts".
// The board's two faces get a SKIN (board.json `skin`, tools/site_data.py step "skin"): "measured" = KiCad's artwork
// painted in the board's measured colours (mask over laminate / over copper, finish, silk) with a roughness / metalness
// and a height map; "photo" = the board's own aligned photos (F.Mask top, B.Mask bottom); "kicad" = KiCad's own
// exported mask / silk meshes. Lighting: an environment map (RoomEnvironment) + key / fill / rim lights, neutral tone
// mapping, so black packages show their form and the glossy mask its highlights.
// URL state: cam = camera position + target in mm ("px,py,pz,tx,ty,tz"), parts=0 hides the parts, skin, part.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson, mb } from "../data";
import { boardHref, setQuery } from "../router";

type View = "top" | "bottom" | "iso";
export type Skin = "measured" | "photo" | "kicad";
const SKINS: [Skin, string][] = [["measured", "measured colours"], ["photo", "photos"], ["kicad", "KiCad"]];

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
  const api = useRef<{ view: (v: View) => void; parts: (on: boolean) => void; skin: (s: Skin) => void; pick: (ref: string | null) => void } | null>(null);
  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const [go, setGo] = useState(!small);
  const [status, setStatus] = useState("");
  const [picked, setPicked] = useState<Part | null>(null);
  const [credit, setCredit] = useState("");
  const partsOn = query.get("parts") !== "0";
  const skin: Skin = (["measured", "photo", "kicad"] as Skin[]).includes(query.get("skin") as Skin) ? (query.get("skin") as Skin) : (m.skin ? "measured" : "kicad");
  const partParam = query.get("part");
  const initialCam = useRef(query.get("cam"));
  const initial = useRef({ skin, part: partParam });
  initial.current = { skin, part: partParam };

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
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.screenSpacePanning = true;
    // lights follow the board's size (set when the model is in)
    const key = new THREE.DirectionalLight(0xfff4e6, 1.6);
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.5);
    const rim = new THREE.DirectionalLight(0xffffff, 0.6);
    // the same key + fill mirrored below the board: the bottom views as bright as the top (site review 2, S9)
    const keyB = new THREE.DirectionalLight(0xfff4e6, 1.6);
    const fillB = new THREE.DirectionalLight(0xdfe8ff, 0.5);
    scene.add(key, fill, rim, keyB, fillB, new THREE.HemisphereLight(0xffffff, 0x404850, 0.25));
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

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    setStatus(`Loading the model (${mb(m.model3d.bytes)})...`);
    let partsByRef = new Map<string, Part>();
    const partsReady = loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`).then((p) => {
      partsByRef = new Map(p.parts.map((x) => [x.ref, x]));
      partsByRef.forEach((_, k) => refs.add(k));
    }).catch(() => undefined);

    const fit = () => (size * 0.5 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * Math.max(1, 1 / camera.aspect) * 1.25;
    const views: Record<View, () => void> = {
      top: () => { camera.up.set(0, 0, -1); camera.position.set(0, fit(), 0.0001); controls.target.set(0, 0, 0); },
      bottom: () => { camera.up.set(0, 0, -1); camera.position.set(0, -fit(), 0.0001); controls.target.set(0, 0, 0); },
      iso: () => {
        camera.up.set(0, 1, 0);
        camera.position.set(0.5, 0.62, 0.75).normalize().multiplyScalar(fit());
        controls.target.set(0, 0, 0);
      },
    };
    let partNodes: THREE.Object3D[] = [];
    const kicadFace: THREE.Object3D[] = [];          // KiCad's own mask / silk meshes
    const skinMeshes: Record<"F" | "B", THREE.Mesh | null> = { F: null, B: null };
    const skinMats: Partial<Record<Skin, Record<"F" | "B", THREE.Material>>> = {};
    const highlight = new THREE.BoxHelper(new THREE.Object3D(), 0xffcc33);
    highlight.visible = false;
    scene.add(highlight);
    let skinReq = 0;
    const setSkin = async (s: Skin) => {
      const req = ++skinReq;
      const useKicad = s === "kicad" || !m.skin;
      if (!useKicad && !skinMats[s]) {
        setStatus(s === "photo" ? "Loading the photos..." : "Loading the board surface...");
        try {
          const mats = await makeSkin(s);
          if (disposed) return;
          skinMats[s] = mats;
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
        if (!useKicad) mesh.material = skinMats[s]![side];
      }
      // only the shown set stays on the GPU
      for (const k of Object.keys(skinMats) as Skin[]) {
        if (k === s) continue;
        for (const mat of Object.values(skinMats[k]!) as THREE.MeshStandardMaterial[]) {
          [mat.map, mat.roughnessMap, mat.bumpMap].forEach((t) => t?.dispose());
          mat.dispose();
        }
        delete skinMats[k];
      }
      setCredit(s === "photo" && !useKicad ? m.photos.find((p) => p.layers.includes("F.Mask"))?.credit ?? "" : "");
    };
    const makeSkin = async (s: Skin): Promise<Record<"F" | "B", THREE.Material>> => {
      const res = {} as Record<"F" | "B", THREE.Material>;
      const big = !small && el.clientWidth * (window.devicePixelRatio || 1) > 1400;
      await Promise.all((["F", "B"] as const).map(async (side) => {
        const sk = m.skin![side];
        if (s === "photo" && sk.photo) {
          const src = (big && sk.photo["4096"]) || sk.photo["2048"] || sk.photo["4096"];
          res[side] = new THREE.MeshStandardMaterial({ map: await tex(src!, true), roughness: 0.6, metalness: 0.0, envMapIntensity: 0.4, side: THREE.DoubleSide });
        } else {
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
    api.current = {
      view: (v) => { views[v](); controls.update(); saveCam(); },
      parts: (on) => partNodes.forEach((n) => (n.visible = on)),
      skin: setSkin,
      pick,
    };
    let camTimer = 0;
    const saveCam = () => {
      window.clearTimeout(camTimer);
      camTimer = window.setTimeout(() => {
        const p = camera.position, t = controls.target;
        setQuery({ cam: [p.x, p.y, p.z, t.x, t.y, t.z].map((v) => v.toFixed(2)).join(",") }, true);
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
      key.position.set(size * 1.6, size * 1.2, -size * 1.4);   // behind / beside: its mirror point is off the board in the top and angled views
      fill.position.set(-size * 1.5, size * 0.9, -size * 0.8);
      rim.position.set(size * 0.3, -size * 1.5, -size * 1.2);
      keyB.position.set(size * 1.6, -size * 1.2, -size * 1.4);
      fillB.position.set(-size * 1.5, -size * 0.9, -size * 0.8);
      // KiCad's GLB export writes its (sRGB) colours as glTF's linear baseColorFactor: read them back as sRGB. The parts'
      // materials come without metalness / roughness (glTF's default: rough metal, which renders black parts as flat
      // black): dark and coloured ones become a semi-glossy plastic, light grey ones a metal.
      const meshDefs = (gltf.parser.json.meshes ?? []) as { name?: string }[];
      const boardMesh = new RegExp("^" + m.id.replace(/[^A-Za-z0-9_]/g, "") + "_(.*)$");
      const seen = new Set<THREE.Material>();
      let faceTop = -Infinity, faceBottom = Infinity;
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
          } else if (bm[1] === "PCB") {
            std.roughness = 0.6;
          }
        }
      });
      if (!partNodes.length) model.traverse((o) => { if (/^[A-Z]+[0-9]+$/.test(o.name)) partNodes.push(o); });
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
      setSkin(initial.current.skin);
      api.current!.parts(query.get("parts") !== "0");
      const cam = initialCam.current?.split(",").map(Number);
      if (cam && cam.length === 6 && cam.every(Number.isFinite)) {
        // the top / bottom views look straight down / up with "up" = -Z (the board's top edge up): keep that
        const flat = Math.hypot(cam[0] - cam[3], cam[2] - cam[5]) < 0.01 * Math.abs(cam[1] - cam[4]);
        camera.up.set(0, flat ? 0 : 1, flat ? -1 : 0);
        camera.position.set(cam[0], cam[1], cam[2]);
        controls.target.set(cam[3], cam[4], cam[5]);
      } else views.iso();
      controls.update();
      if (initial.current.part) pick(initial.current.part);
      setStatus("");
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
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / Math.max(1, el.clientHeight);
      camera.updateProjectionMatrix();
    });
    ro.observe(el);
    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });
    return () => {
      disposed = true;
      ro.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();              // release the WebGL context on leaving (site review 3, S1)
      pmrem.dispose();
      el.removeChild(renderer.domElement);
      api.current = null;
    };
    // the model is loaded once per board; camera / parts / skin changes go through api
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, m.id]);

  useEffect(() => { api.current?.parts(partsOn); }, [partsOn]);
  useEffect(() => { api.current?.skin(skin); }, [skin]);

  if (!m.model3d) return <p>No 3D model in this build.</p>;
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
            {SKINS.map(([k, label]) => (
              <button key={k} className={skin === k ? "on" : ""} aria-pressed={skin === k}
                      onClick={() => setQuery({ skin: k === "measured" ? null : k })}>{label}</button>
            ))}
          </div>
        )}
        <label><input type="checkbox" checked={partsOn} onChange={(e) => setQuery({ parts: e.target.checked ? null : "0" })} /> parts</label>
        <span className="muted small">Drag = rotate, right-drag / two fingers = pan, wheel / pinch = zoom; click a part.</span>
      </div>
      <div className="m3d-view" ref={host} role="img" aria-label={`3D model of ${m.id}`}>
        {!go && (
          <div className="m3d-gate">
            <button onClick={() => setGo(true)}>Load the 3D model ({mb(m.model3d.bytes + (m.skin ? 500_000 : 0))})</button>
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
      </div>
      <p className="small muted">
        KiCad's own 3D export: the board, its copper and the parts' models (standard parts from the KiCad library; the
        sensor die, shutter and connectors are the author's own models). Board surface: "measured colours" paints
        KiCad's artwork in the colours measured on the photos (the mask over bare board and over copper, the finish, the
        silkscreen); "photos" puts the aligned photos of the original on it; "KiCad" shows KiCad's own mask and silk.
      </p>
    </div>
  );
}
