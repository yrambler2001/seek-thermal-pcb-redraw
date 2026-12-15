// Phase C's exploded layer stack (docs/SITE.md section 4): every layer of the board as a plane, from the top mask down
// to the bottom mask, pulled apart with a slider; each plane shows KiCad's layer (copper from geometry.json with every
// net, masks from art.json) or the layer's aligned photo; the vias as columns through the stack. Click a via (or a
// copper plane: the net under the pointer) -> the net is highlighted on every plane.
// URL state (3D tab): stack=1, ex (explode 0..100), sp (photos on the planes: 1 = every layer with one, or a comma
// list of layers), net.
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AxisGizmo, TurnControls, turnQuat } from "./turn";
import type { BoardMeta, Part } from "../types";
import { dataUrl, loadJson } from "../data";
import { setQuery } from "../router";
import { buildBoard, type Board, type Geometry, type XY } from "../geom";
import { entriesOf } from "./LayerView";
import { Fullscreen } from "./Fullscreen";
import { useFitView } from "./fitView";
import { listComma, rich, useT } from "../i18n";

type StackHook = { paints: number; extent?: () => number; camera?: () => { position: number[]; up: number[] } };

// the planes' texture size (long side): 1024 px on phones (their canvas memory)
const PX = typeof window !== "undefined" && Math.min(window.innerWidth, window.innerHeight) < 700 ? 1024 : 2048;

/** The planes, top to bottom. */
function stackOf(b: Board): string[] {
  return ["F.SilkS", "F.Mask", ...b.geo.copper, "B.Mask", "B.SilkS"].filter((L) => b.copper[L] || b.art[L]);
}

function drawLayer(b: Board, m: BoardMeta, L: string, color: string, net: number, photo: HTMLImageElement | null): HTMLCanvasElement {
  const [, , bw, bh] = m.frame.box_mm;
  const k = PX / Math.max(bw, bh);
  const cv = document.createElement("canvas");
  cv.width = Math.round(bw * k);
  cv.height = Math.round(bh * k);
  const g = cv.getContext("2d")!;
  g.setTransform(k, 0, 0, k, 0, 0);
  const ring = (r: XY[]) => { g.moveTo(r[0][0], r[0][1]); for (let i = 1; i < r.length; i++) g.lineTo(r[i][0], r[i][1]); g.closePath(); };
  // the board itself (laminate)
  g.beginPath(); b.outline.forEach(ring);
  g.fillStyle = photo ? "rgba(48, 56, 40, 0.9)" : "rgba(60, 70, 52, 0.30)"; g.fill("evenodd");
  if (photo) {
    g.save(); g.beginPath(); b.outline.forEach(ring); g.clip("evenodd");
    g.drawImage(photo, 0, 0, bw, bh); g.restore();
    if (net <= 0) return cv;
  }
  const paint = (match: (n: number) => boolean, style: string) => {
    const c = b.copper[L];
    if (c) {
      g.fillStyle = style; g.strokeStyle = style; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath();
      for (const z of c.zones) if (match(z.net)) z.polygon.forEach(ring);
      for (const p of c.pads) if (match(p.net)) p.polygon.forEach(ring);
      g.fill("nonzero");
      for (const t of c.tracks) if (match(t.net)) {
        g.lineWidth = t.width; g.beginPath(); g.moveTo(t.path[0][0], t.path[0][1]);
        for (let i = 1; i < t.path.length; i++) g.lineTo(t.path[i][0], t.path[i][1]);
        g.stroke();
      }
      g.beginPath();
      for (const v of c.vias) if (match(v.net)) { g.moveTo(v.position[0] + v.radius, v.position[1]); g.arc(v.position[0], v.position[1], v.radius, 0, 2 * Math.PI); }
      g.fill();
    } else if (b.art[L] && match(-1)) {
      g.fillStyle = style; g.beginPath();
      for (const a of b.art[L]) a.polygon.forEach(ring);
      g.fill("evenodd");
    }
  };
  if (!photo) paint(() => true, net > 0 ? color + "40" : color);
  if (net > 0) {
    // the net: white, with a dark edge so it reads on every layer colour
    g.save(); g.shadowColor = "#000"; g.shadowBlur = 6; paint((n) => n === net, "#ffffff"); g.restore();
  }
  // the holes
  g.fillStyle = "#000"; g.beginPath();
  for (const h of b.holes) { g.moveTo(h.position[0] + h.radius, h.position[1]); g.arc(h.position[0], h.position[1], h.radius, 0, 2 * Math.PI); }
  g.fill();
  return cv;
}

export default function Stack3D({ m, query }: { m: BoardMeta; query: URLSearchParams }) {
  const host = useRef<HTMLDivElement>(null);
  useFitView(host);                                  // desktop: the view ends inside the window (fitView.ts)
  const { t, lang } = useT();
  const [board, setBoard] = useState<Board | null>(null);
  // the status line: the loading line until the data is in (said in the language in use), then an error's message or
  // nothing
  const [status, setStatus] = useState<string | null>(null);
  const statusText = status ?? (board ? "" : t("viewer:loading.geometry"));
  const ex = Math.min(100, Math.max(0, Number(query.get("ex") ?? 60)));
  const sp = query.get("sp") ?? "";
  const entriesP = useMemo(() => entriesOf(m), [m]);
  const withPhoto = useMemo(() => board ? stackOf(board).filter((L) => entriesP.find((e) => e.id === L)?.photo) : [], [board, entriesP]);
  const photoSet = sp === "1" ? withPhoto : sp.split(",").filter((L) => withPhoto.includes(L));
  const photosKey = photoSet.join(",");
  const togglePhoto = (L: string) => {
    const s2 = new Set(photoSet);
    if (s2.has(L)) s2.delete(L); else s2.add(L);
    setQuery({ sp: s2.size === 0 ? null : s2.size === withPhoto.length ? "1" : withPhoto.filter((x) => s2.has(x)).join(",") });
  };
  const netName = query.get("net");
  const net = board && netName ? board.netIndex.get(netName) ?? -1 : -1;
  const entries = useMemo(() => entriesOf(m), [m]);
  useEffect(() => {
    let live = true;
    Promise.all([
      loadJson<Geometry>(`boards/${m.id}/geometry.json`),
      loadJson<{ layers: Record<string, number[][][]> }>(`boards/${m.id}/art.json`),
      loadJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`),
    ]).then(([g, a, p]) => { if (live) { setBoard(buildBoard(g, a.layers, p.parts, m.frame.margin_mil)); setStatus(""); } },
      (e: Error) => live && setStatus(String(e.message)));
    return () => { live = false; };
  }, [m]);

  // the slider only MOVES the planes (cheap); the textures are drawn again only when the net or the photos change
  // (site review 3, M1)
  const api = useRef<{ move: (ex: number) => void; paint: (net: number, photos: string) => void; relabel: () => void } | null>(null);
  const exRef = useRef(ex);
  exRef.current = ex;
  useEffect(() => {
    if (!board || !host.current) return;
    const el = host.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(30, 80, 40);
    scene.add(sun);
    const camera = new THREE.PerspectiveCamera(35, el.clientWidth / el.clientHeight, 0.1, 5000);
    // free rotation and the axis legend (./turn.ts, docs/SITE.md section 30)
    const controls = new TurnControls(camera, renderer.domElement);
    // the board's site turn (board.json `turn`; docs/SITE.md section 39): the camera rig turns about the normal, as in
    // the 3D model view (the opening view and the legend's top / bottom balls)
    const qTurn = turnQuat(m.turn ?? 0);
    const gizmo = new AxisGizmo(el, (p) => controls.lookAlong(p.dir, p.up.clone().applyQuaternion(qTurn), { target: new THREE.Vector3() }));
    const [, , bw, bh] = m.frame.box_mm;
    const size = Math.max(bw, bh);
    const layers = stackOf(board);
    // the camera fits the whole stack (its bounding sphere at the current spread), portrait viewers by their width
    const fitDist = (exv: number) => {
      const H = (layers.length - 1) * (0.06 + size * 0.11 * (exv / 100));
      const r = 0.5 * Math.hypot(bw, bh, H);
      const vf = (camera.fov * Math.PI) / 360, hf = Math.atan(Math.tan(vf) * camera.aspect);
      return (r / Math.sin(Math.min(vf, hf))) * 1.05;
    };
    let fitD = fitDist(exRef.current);
    const clip = (d: number) => { camera.near = d / 100; camera.far = d * 20; camera.updateProjectionMatrix(); };
    controls.set(new THREE.Vector3(0.55, 0.85, 1.05).normalize().applyQuaternion(qTurn).multiplyScalar(fitD), new THREE.Vector3(), new THREE.Vector3(0, 1, 0));
    clip(fitD);
    // a new spread (the slider) or viewer shape: the camera's distance scales with the fit, so the whole stack stays in
    // view at every slider position (and the user's own zoom / turn is kept); only the camera moves, nothing is drawn
    // again (site review 4, N2; review 3, M1)
    const refit = (exv: number) => {
      const d = fitDist(exv);
      if (Math.abs(d - fitD) < 1e-9) return;
      const off = camera.position.clone().sub(controls.target).multiplyScalar(d / fitD);
      camera.position.copy(controls.target).add(off);
      fitD = d;
      clip(off.length());
    };
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    // one plane per layer: the frame's box, centred, y = its place in the stack
    const planes: { L: string; mesh: THREE.Mesh; tex: THREE.CanvasTexture | null }[] = layers.map((L) => {
      const geo = new THREE.PlaneGeometry(bw, bh);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshStandardMaterial({ transparent: true, side: THREE.DoubleSide, roughness: 0.7, metalness: 0, depthWrite: false });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.name = L;
      scene.add(mesh);
      return { L, mesh, tex: null };
    });
    // the vias: columns through the copper planes
    const vg = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
    const vm = new THREE.MeshStandardMaterial({ color: 0xd2a84a, metalness: 0.6, roughness: 0.35 });
    const vias = new THREE.InstancedMesh(vg, vm, board.geo.vias.length);
    scene.add(vias);
    const photoImgs = new Map<string, HTMLImageElement>();
    const photoOf = (L: string) => entries.find((e) => e.id === L)?.photo;
    const loadPhoto = (L: string) => new Promise<HTMLImageElement | null>((res) => {
      const p = photoOf(L);
      const src = p?.previews["2048"]?.src ?? p?.previews["1024"]?.src;
      if (!src) return res(null);
      if (photoImgs.has(src)) return res(photoImgs.get(src)!);
      const img = new Image();
      img.onload = () => { photoImgs.set(src, img); res(img); };
      img.onerror = () => res(null);
      img.src = dataUrl(src);
    });
    let gap = 1;
    let curNet = 0;
    const place = (exv: number) => {
      gap = 0.06 + (size * 0.11) * (exv / 100);
      const n = layers.length;
      planes.forEach((p, i) => p.mesh.position.set(0, ((n - 1) / 2 - i) * gap, 0));
      // via columns between the planes of their span
      const top = (L: string) => planes.find((p) => p.L === L)!.mesh.position.y;
      const mtx = new THREE.Matrix4();
      board.geo.vias.forEach((v, i) => {
        const y0 = top(v.span[0]), y1 = top(v.span[1]);
        const [x, z] = [v.at[0] / 1000 + board.M - bw / 2, v.at[1] / 1000 + board.M - bh / 2];
        const r = v.drill / 2000 * 1.6;
        // with a net selected only its vias stand (thicker)
        const k = curNet > 0 ? (v.net === curNet ? 1.6 : 0) : 1;
        mtx.compose(new THREE.Vector3(x, (y0 + y1) / 2, z), new THREE.Quaternion(), new THREE.Vector3(r * k || 1e-6, k ? Math.max(0.001, Math.abs(y0 - y1)) : 1e-6, r * k || 1e-6));
        vias.setMatrixAt(i, mtx);
      });
      vias.instanceMatrix.needsUpdate = true;
    };
    let gen = 0;
    const hook = ((window as unknown as { __stack?: StackHook }).__stack ??= { paints: 0 });  // the smoke tests
    // how far out the planes' corners are on screen (1 = the canvas edge)
    // the camera (the tests: the opening view turned with the board, docs/SITE.md section 39)
    hook.camera = () => ({ position: camera.position.toArray(), up: camera.up.toArray() });
    hook.extent = () => {
      camera.updateMatrixWorld();
      const p = new THREE.Vector3();
      let mx = 0;
      for (const q of planes) for (const sx of [-0.5, 0.5]) for (const sz of [-0.5, 0.5]) {
        p.set(sx * bw, q.mesh.position.y, sz * bh).project(camera);
        mx = Math.max(mx, Math.abs(p.x), Math.abs(p.y));
      }
      return mx;
    };
    const paint = async (netv: number, ph: string) => {
      hook.paints++;
      const set = new Set(ph ? ph.split(",") : []);
      const my = ++gen;
      for (const p of planes) {
        const col = entries.find((e) => e.id === p.L)?.color ?? "#cccccc";
        const img = set.has(p.L) ? await loadPhoto(p.L) : null;
        if (my !== gen) return;
        const cv = drawLayer(board, m, p.L, col, netv, img);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = maxAniso;
        const mat = p.mesh.material as THREE.MeshStandardMaterial;
        p.tex?.dispose();
        p.tex = t;
        mat.map = t;
        mat.needsUpdate = true;
      }
      const sel = new THREE.Color(0xff47d6), base = new THREE.Color(0xd2a84a);
      board.geo.vias.forEach((v, i) => vias.setColorAt(i, netv > 0 && v.net === netv ? sel : base));
      if (vias.instanceColor) vias.instanceColor.needsUpdate = true;
    };
    api.current = {
      move: (exv) => { place(exv); refit(exv); },
      paint: (netv, ph) => { curNet = netv; place(exRef.current); paint(netv, ph); },
      relabel: () => gizmo.label(),
    };
    // click: a via -> its net; a copper plane -> the net of what is under the pointer there
    const ray = new THREE.Raycaster();
    let downAt = { x: 0, y: 0 };
    const onDown = (e: PointerEvent) => { downAt = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 4) return;
      const r = renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
      const hv = ray.intersectObject(vias)[0];
      if (hv && hv.instanceId !== undefined) {
        const v = board.geo.vias[hv.instanceId];
        setQuery({ net: v.net ? board.geo.nets[v.net] : null }, true);
        return;
      }
      for (const h of ray.intersectObjects(planes.map((p) => p.mesh))) {
        const L = h.object.name, c = board.copper[L];
        if (!c) continue;
        const x = h.point.x + bw / 2, y = h.point.z + bh / 2;
        const inPoly = (poly: XY[][]) => {
          let ins = false;
          for (const rr of poly) for (let i = 0, j = rr.length - 1; i < rr.length; j = i++) {
            const [xi, yi] = rr[i], [xj, yj] = rr[j];
            if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
          }
          return ins;
        };
        const hit = c.pads.find((p) => inPoly(p.polygon)) ?? c.tracks.find((t) => {
          for (let i = 0; i + 1 < t.path.length; i++) {
            const [x0, y0] = t.path[i], [x1, y1] = t.path[i + 1], dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy;
            const u = L2 ? Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / L2)) : 0;
            if (Math.hypot(x0 + u * dx - x, y0 + u * dy - y) <= t.width / 2) return true;
          }
          return false;
        }) ?? c.zones.find((z) => inPoly(z.polygon));
        if (hit) { setQuery({ net: hit.net ? board.geo.nets[hit.net] : null }, true); return; }
      }
      setQuery({ net: null }, true);
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / Math.max(1, el.clientHeight);
      camera.updateProjectionMatrix();
      refit(exRef.current);
    });
    ro.observe(el);
    renderer.setAnimationLoop(() => { controls.update(); gizmo.draw(camera); renderer.render(scene, camera); });
    return () => {
      gen++;
      ro.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      gizmo.dispose();
      planes.forEach((p) => { p.tex?.dispose(); (p.mesh.material as THREE.Material).dispose(); p.mesh.geometry.dispose(); });
      vg.dispose(); vm.dispose();
      renderer.dispose();
      renderer.forceContextLoss();              // the WebGL context released now, not when the browser runs out (review 3, S1)
      el.removeChild(renderer.domElement);
      api.current = null;
      delete hook.extent;
      delete hook.camera;
    };
  }, [board, m, entries]);

  useEffect(() => { api.current?.move(ex); }, [ex, board]);
  useEffect(() => { api.current?.paint(net, photosKey); }, [net, photosKey, board]);
  // the axis legend's name and tooltip (a canvas made outside React) in the language in use
  useEffect(() => { api.current?.relabel(); }, [lang]);

  return (
    <div className="m3d">
      <div className="m3d-bar">
        <label className="slider-inline">{t("stack3d:pullApart")}
          <input type="range" min={0} max={100} value={ex} onChange={(e) => setQuery({ ex: e.target.value }, true)} />
        </label>
        <label><input type="checkbox" checked={photoSet.length > 0 && photoSet.length === withPhoto.length}
                      onChange={(e) => setQuery({ sp: e.target.checked ? "1" : null })} /> {t("stack3d:photos")}</label>
        {withPhoto.length > 0 && (
          <span className="seg small wrap" role="group" aria-label={t("stack3d:photos.group")}>
            {withPhoto.map((L) => (
              <button key={L} className={photoSet.includes(L) ? "on" : ""} aria-pressed={photoSet.includes(L)} onClick={() => togglePhoto(L)}
                      title={t("stack3d:photos.title", { layer: L })}>{L}</button>
            ))}
          </span>
        )}
        {netName && <span className="small">{rich("stack3d:net", { slots: { net: () => <strong>{netName}</strong> } })}{" "}
          <button className="linklike" onClick={() => setQuery({ net: null }, true)}>{t("viewer:sel.clear")}</button></span>}
        <span className="muted small">{t("stack3d:order", { layers: board ? listComma(stackOf(board)) : "" })}</span>
      </div>
      <div className="m3d-view" ref={host} role="img" aria-label={t("stack3d:label", { board: m.id })}>
        {statusText && <div className="m3d-status">{statusText}</div>}
        <Fullscreen target={host} className="fs-bottom" />
      </div>
    </div>
  );
}
