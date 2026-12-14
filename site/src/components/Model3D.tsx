// The 3D tab (docs/SITE.md section 4): KiCad's GLB (copper, mask, silk, parts) in three.js. The GLB is in KiCad's
// absolute coordinates in metres (X = KiCad x, Z = KiCad y, Y up); the scene is scaled to mm and centred on the board.
// Parts are nodes named by their reference (U7, C26, ...): click one for its row, hide them all with "parts".
// URL state: cam = camera position + target in mm ("px,py,pz,tx,ty,tz"), parts=0 hides the parts.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson, mb } from "../data";
import { setQuery } from "../router";

type View = "top" | "bottom" | "iso";

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Model3D({ m, query }: { m: BoardMeta; query: URLSearchParams }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ view: (v: View) => void; parts: (on: boolean) => void } | null>(null);
  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const [go, setGo] = useState(!small);
  const [status, setStatus] = useState("");
  const [picked, setPicked] = useState<Part | null>(null);
  const partsOn = query.get("parts") !== "0";
  const initialCam = useRef(query.get("cam"));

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
    renderer.toneMapping = THREE.NeutralToneMapping;   // keeps the board's colours (ACES lightens and greys them)
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 0.5));
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(30, 80, 40);
    scene.add(sun);
    const camera = new THREE.PerspectiveCamera(35, el.clientWidth / el.clientHeight, 0.1, 5000);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.screenSpacePanning = true;
    let size = 20;
    const refs = new Set<string>();
    const root = new THREE.Group();
    scene.add(root);

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    setStatus(`Loading the model (${mb(m.model3d.bytes)})...`);
    let partsByRef = new Map<string, Part>();
    loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`).then((p) => {
      partsByRef = new Map(p.parts.map((x) => [x.ref, x]));
      partsByRef.forEach((_, k) => refs.add(k));
    }).catch(() => undefined);

    // the distance at which a board of `size` mm fits the view (both ways), with a margin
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
    api.current = {
      view: (v) => { views[v](); controls.update(); saveCam(); },
      parts: (on) => partNodes.forEach((n) => (n.visible = on)),
    };
    let camTimer = 0;
    const saveCam = () => {
      window.clearTimeout(camTimer);
      camTimer = window.setTimeout(() => {
        const p = camera.position, t = controls.target;
        setQuery({ cam: [p.x, p.y, p.z, t.x, t.y, t.z].map((v) => v.toFixed(1)).join(",") }, true);
      }, 400);
    };
    controls.addEventListener("end", saveCam);

    loader.load(dataUrl(m.model3d.glb), (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      model.scale.setScalar(1000); // metres -> mm
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const c = box.getCenter(new THREE.Vector3());
      model.position.sub(c);
      root.add(model);
      const s = box.getSize(new THREE.Vector3());
      size = Math.max(s.x, s.z);
      // KiCad's GLB export writes the BOARD's stack-up colours (its meshes "<board>_PCB" / "_soldermask" /
      // "_silkscreen" / copper) as they are (sRGB) into the linear baseColorFactor: read those back as sRGB, so the
      // mask shows its measured colour instead of a washed-out one. The parts' own model colours stay as exported.
      const seen = new Set<THREE.Material>();
      const meshDefs = (gltf.parser.json.meshes ?? []) as { name?: string }[];
      const boardMesh = new RegExp("^" + m.id.replace(/[^A-Za-z0-9_]/g, "") + "_");
      const onBoard = (o: THREE.Object3D): boolean => {
        const a = gltf.parser.associations.get(o) as { meshes?: number } | undefined;
        return a?.meshes !== undefined && boardMesh.test(meshDefs[a.meshes]?.name ?? "");
      };
      model.traverse((o) => {
        if (o.name && refs.has(o.name)) partNodes.push(o);
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh || !onBoard(mesh)) return;
        for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
          const std = mat as THREE.MeshStandardMaterial;
          if (seen.has(mat) || !std.color) continue;
          seen.add(mat);
          std.color.convertSRGBToLinear();
        }
      });
      if (!partNodes.length) model.traverse((o) => { if (/^[A-Z]+[0-9]+$/.test(o.name)) partNodes.push(o); });
      partNodes = [...new Set(partNodes)];
      api.current!.parts(query.get("parts") !== "0");
      const cam = initialCam.current?.split(",").map(Number);
      if (cam && cam.length === 6 && cam.every(Number.isFinite)) {
        camera.up.set(0, 1, 0);
        camera.position.set(cam[0], cam[1], cam[2]);
        controls.target.set(cam[3], cam[4], cam[5]);
      } else views.iso();
      controls.update();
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
      setPicked(o ? partsByRef.get(o.name)! : null);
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
      renderer.dispose();
      pmrem.dispose();
      el.removeChild(renderer.domElement);
      api.current = null;
    };
    // the model is loaded once per board; camera / parts changes go through api
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, m.id]);

  useEffect(() => { api.current?.parts(partsOn); }, [partsOn]);

  if (!m.model3d) return <p>No 3D model in this build.</p>;
  return (
    <div className="m3d">
      <div className="m3d-bar">
        <div className="seg" role="group" aria-label="View">
          {(["top", "bottom", "iso"] as View[]).map((v) => (
            <button key={v} onClick={() => api.current?.view(v)} disabled={!go}>{v === "iso" ? "angled" : v}</button>
          ))}
        </div>
        <label><input type="checkbox" checked={partsOn} onChange={(e) => setQuery({ parts: e.target.checked ? null : "0" })} /> parts</label>
        <span className="muted small">Drag = rotate, right-drag / two fingers = pan, wheel / pinch = zoom; click a part.</span>
      </div>
      <div className="m3d-view" ref={host} role="img" aria-label={`3D model of ${m.id}`}>
        {!go && (
          <div className="m3d-gate">
            <button onClick={() => setGo(true)}>Load the 3D model ({mb(m.model3d.bytes)})</button>
          </div>
        )}
        {status && <div className="m3d-status">{status}</div>}
        {picked && (
          <div className="m3d-pick" role="status">
            <button className="close" onClick={() => setPicked(null)} aria-label="Close">&times;</button>
            <strong>{picked.ref}</strong> {picked.value}
            <div className="small">{picked.mpn ?? ""} {picked.manufacturer ? `(${picked.manufacturer})` : ""}</div>
            {picked.description && <div className="small muted">{picked.description}</div>}
          </div>
        )}
      </div>
      <p className="small muted">
        KiCad's own 3D export: copper, solder mask and silkscreen of the outer layers and the parts' models (standard
        parts from the KiCad library; the sensor die, shutter and connectors are the author's own models).
      </p>
    </div>
  );
}
