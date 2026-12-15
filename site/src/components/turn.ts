// Free rotation for the 3D views (docs/SITE.md section 30): TurnControls and the clickable axis legend (AxisGizmo).
//
// Why our own controls: three's OrbitControls clamps the polar angle (the "wall" after one flip) and keeps the world
// up axis it saw when it was made, so a camera "up" changed later (our top / bottom views use -Z) made a straight
// horizontal drag wander (the figure-8 drift). TrackballControls has no clamp but turns by the pointer's path on a
// virtual ball (rolls the view when dragged in circles) and keeps its own damping. Here a drag turns the CAMERA about
// its own axes: drag right = the board turns about the screen's vertical axis, drag up = about the screen's horizontal
// axis, at any orientation (no pole, no clamp, no snapping, no damping, so no drift). Right-drag / middle-drag /
// shift-drag / two fingers pan; wheel / pinch zoom. The camera's quaternion is the state; its "up" is kept in step.
import * as THREE from "three";
import { t } from "../i18n";

type Ev = { start: object; change: object; end: object };

/** A board's site turn (board.json `turn`: degrees COUNTER-clockwise seen from the top, docs/SITE.md section 39) as
 *  the turn of the CAMERA RIG about the board's normal (world +Y): the rig turns the other way, so in the top view the
 *  board shows turned counter-clockwise (90: the top view's "up" -Z becomes +X, KiCad's x; the right edge at the top). */
export function turnQuat(turnDeg: number): THREE.Quaternion {
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -THREE.MathUtils.degToRad(turnDeg));
}

export class TurnControls extends THREE.EventDispatcher<Ev> {
  readonly target = new THREE.Vector3();
  enabled = true;
  minDistance = 0.5;
  maxDistance = 5000;
  /** radians per view height dragged */
  rotateSpeed = Math.PI * 1.15;
  /** the picture's scale against the camera's own projection (a view offset: Model3D's phone sheet), so a pan still
   *  moves the board with the pointer */
  viewScale = 1;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly el: HTMLElement;
  private readonly pointers = new Map<number, { x: number; y: number }>();
  private mode: "rotate" | "pan" | null = null;
  private pinch = 0;
  private anim: { t0: number; ms: number; q0: THREE.Quaternion; q1: THREE.Quaternion; tg0: THREE.Vector3; tg1: THREE.Vector3; d0: number; d1: number } | null = null;
  private wheelTimer = 0;
  private readonly off: () => void;

  constructor(camera: THREE.PerspectiveCamera, el: HTMLElement) {
    super();
    this.camera = camera;
    this.el = el;
    el.style.touchAction = "none";
    const down = (e: PointerEvent) => this.onDown(e), move = (e: PointerEvent) => this.onMove(e), up = (e: PointerEvent) => this.onUp(e);
    const wheel = (e: WheelEvent) => this.onWheel(e), menu = (e: Event) => e.preventDefault();
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("contextmenu", menu);
    this.off = () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("contextmenu", menu);
    };
  }

  /** Remove the listeners and the pending wheel "end" (site review 5, S2: it fired after the view was gone). */
  dispose() {
    this.off();
    window.clearTimeout(this.wheelTimer);
    this.pointers.clear();
    this.mode = null;
    this.anim = null;
  }

  get distance() { return this.camera.position.distanceTo(this.target); }

  /** Place the camera at once: position, target, up (the view direction from position to target). */
  set(position: THREE.Vector3, target: THREE.Vector3, up: THREE.Vector3) {
    this.anim = null;
    this.target.copy(target);
    this.camera.position.copy(position);
    this.camera.up.copy(up).normalize();
    this.camera.lookAt(this.target);
    this.camera.up.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    this.camera.updateMatrixWorld();
  }

  /** Turn the camera smoothly to look at `target` from direction `dir` (target -> camera) with `up`, at `dist`. */
  lookAlong(dir: THREE.Vector3, up: THREE.Vector3, opts: { target?: THREE.Vector3; dist?: number; ms?: number } = {}) {
    const m = new THREE.Matrix4().lookAt(dir.clone().normalize(), new THREE.Vector3(), up.clone().normalize());
    const q1 = new THREE.Quaternion().setFromRotationMatrix(m);
    const ms = opts.ms ?? 380;
    this.anim = {
      t0: performance.now(), ms, q0: this.camera.quaternion.clone(), q1, tg0: this.target.clone(),
      tg1: (opts.target ?? this.target).clone(), d0: this.distance, d1: opts.dist ?? this.distance,
    };
    if (ms <= 0) this.update();
    this.dispatchEvent({ type: "start" });
  }

  get animating() { return this.anim !== null; }

  /** Call once per frame: runs the animation; true while the camera moves. */
  update(): boolean {
    const a = this.anim;
    if (!a) return false;
    const t = a.ms <= 0 ? 1 : Math.min(1, (performance.now() - a.t0) / a.ms);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;      // ease in-out
    const q = a.q0.clone().slerp(a.q1, e);
    this.target.lerpVectors(a.tg0, a.tg1, e);
    const d = a.d0 + (a.d1 - a.d0) * e;
    this.camera.quaternion.copy(q);
    this.camera.position.copy(this.target).add(new THREE.Vector3(0, 0, 1).applyQuaternion(q).multiplyScalar(d));
    this.camera.up.set(0, 1, 0).applyQuaternion(q);
    this.camera.updateMatrixWorld();
    this.dispatchEvent({ type: "change" });
    if (t >= 1) {
      this.anim = null;
      this.dispatchEvent({ type: "end" });
    }
    return true;
  }

  /** Turn by a pointer movement in CSS px (drag right = about the screen's vertical axis). */
  rotate(dx: number, dy: number) {
    const k = this.rotateSpeed / Math.max(1, this.el.clientHeight);
    const cam = this.camera;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    const q = new THREE.Quaternion().setFromAxisAngle(up, -dx * k)
      .multiply(new THREE.Quaternion().setFromAxisAngle(right, -dy * k));
    const offset = cam.position.clone().sub(this.target).applyQuaternion(q);
    cam.quaternion.premultiply(q).normalize();
    cam.position.copy(this.target).add(offset);
    cam.up.set(0, 1, 0).applyQuaternion(cam.quaternion);
    cam.updateMatrixWorld();
    this.dispatchEvent({ type: "change" });
  }

  /** Move the camera and the target with the pointer (screen space, the board follows the pointer). */
  pan(dx: number, dy: number) {
    const cam = this.camera;
    const s = (2 * this.distance * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) / Math.max(1, this.el.clientHeight * this.viewScale);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion).multiplyScalar(-dx * s);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion).multiplyScalar(dy * s);
    const d = right.add(up);
    cam.position.add(d);
    this.target.add(d);
    cam.updateMatrixWorld();
    this.dispatchEvent({ type: "change" });
  }

  /** Zoom: the distance to the target times f. */
  dolly(f: number) {
    const cam = this.camera;
    const d = THREE.MathUtils.clamp(this.distance * f, this.minDistance, this.maxDistance);
    const dir = cam.position.clone().sub(this.target).normalize();
    cam.position.copy(this.target).add(dir.multiplyScalar(d));
    cam.updateMatrixWorld();
    this.dispatchEvent({ type: "change" });
  }

  private onDown(e: PointerEvent) {
    if (!this.enabled) return;
    this.anim = null;
    try { this.el.setPointerCapture(e.pointerId); } catch { /* not capturable */ }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 1) {
      this.mode = e.pointerType === "mouse" && (e.button === 2 || e.button === 1 || e.shiftKey) ? "pan" : "rotate";
      this.dispatchEvent({ type: "start" });
    } else {
      this.mode = "pan";
      this.pinch = this.spread();
    }
  }

  private spread() {
    const p = [...this.pointers.values()];
    return p.length < 2 ? 0 : Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
  }

  private mid() {
    const p = [...this.pointers.values()];
    return { x: p.reduce((s, q) => s + q.x, 0) / p.length, y: p.reduce((s, q) => s + q.y, 0) / p.length };
  }

  private onMove(e: PointerEvent) {
    const prev = this.pointers.get(e.pointerId);
    if (!this.enabled || !prev || !this.mode) return;
    if (this.pointers.size === 1) {
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      prev.x = e.clientX;
      prev.y = e.clientY;
      if (this.mode === "rotate") this.rotate(dx, dy);
      else this.pan(dx, dy);
      return;
    }
    const m0 = this.mid();
    prev.x = e.clientX;
    prev.y = e.clientY;
    const m1 = this.mid();
    this.pan(m1.x - m0.x, m1.y - m0.y);
    const s = this.spread();
    if (this.pinch > 0 && s > 0) this.dolly(this.pinch / s);
    this.pinch = s;
  }

  private onUp(e: PointerEvent) {
    if (!this.pointers.delete(e.pointerId)) return;
    if (this.pointers.size === 1) {          // two fingers -> one: go on turning from here
      this.mode = "rotate";
      this.pinch = 0;
      return;
    }
    if (this.pointers.size === 0 && this.mode) {
      this.mode = null;
      this.dispatchEvent({ type: "end" });
    }
  }

  private onWheel(e: WheelEvent) {
    if (!this.enabled) return;
    e.preventDefault();
    const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
    this.dolly(Math.exp(THREE.MathUtils.clamp(px, -200, 200) * 0.0015));
    window.clearTimeout(this.wheelTimer);
    this.wheelTimer = window.setTimeout(() => this.dispatchEvent({ type: "end" }), 150);
  }
}

// ---- the axis legend: KiCad's colours (X red, Y green, Z blue; a labelled ball at each positive end, a plain one at
// the negative end), turning with the camera; a click on a ball looks along that axis. KiCad's axes in the scene:
// X = +x, Y = -z (KiCad's y points down the board), Z = +y (out of the top face).
export type AxisPick = { axis: "X" | "Y" | "Z"; sign: 1 | -1; dir: THREE.Vector3; up: THREE.Vector3; name: string };
const AXES: { axis: "X" | "Y" | "Z"; v: THREE.Vector3; col: string; dim: string }[] = [
  { axis: "X", v: new THREE.Vector3(1, 0, 0), col: "#e5484d", dim: "#8f2b2e" },
  { axis: "Y", v: new THREE.Vector3(0, 0, -1), col: "#46b34a", dim: "#2b6e2d" },
  { axis: "Z", v: new THREE.Vector3(0, 1, 0), col: "#3e6fe8", dim: "#26448f" },
];
const VIEW_NAMES: Record<string, string> = { "Z1": "top", "Z-1": "bottom", "Y-1": "front", "Y1": "back", "X1": "right", "X-1": "left" };

export class AxisGizmo {
  readonly canvas: HTMLCanvasElement;
  private readonly size: number;
  private last = "";
  private balls: { x: number; y: number; r: number; pick: AxisPick }[] = [];

  constructor(parent: HTMLElement, onPick: (p: AxisPick) => void, size = 84) {
    this.size = size;
    const c = document.createElement("canvas");
    c.className = "axis-gizmo";
    c.width = c.height = Math.round(size * Math.min(2, window.devicePixelRatio || 1));
    c.style.width = c.style.height = `${size}px`;
    c.setAttribute("role", "group");
    c.addEventListener("pointerdown", (e) => e.stopPropagation());
    c.addEventListener("click", (e) => {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const hit = this.ballAt(x, y);
      if (hit) onPick(hit);
    });
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.cursor = this.ballAt(e.clientX - r.left, e.clientY - r.top) ? "pointer" : "default";
    });
    parent.appendChild(c);
    this.canvas = c;
    this.label();
  }

  /** The legend's name for screen readers and its tooltip (model3d:axes.*) in the language in use: set here, and again
   *  by the viewers after a language switch (an effect with `lang` in its deps). The balls' letters are KiCad's axes. */
  label() {
    this.canvas.setAttribute("aria-label", t("model3d:axes.label"));
    this.canvas.title = t("model3d:axes.title");
  }

  /** The ball under a point (CSS px in the legend), front ones first. */
  ballAt(x: number, y: number): AxisPick | null {
    let best: { d: number; pick: AxisPick } | null = null;
    for (const b of this.balls) {
      const d = Math.hypot(b.x - x, b.y - y);
      if (d <= b.r + 2 && (!best || d < best.d)) best = { d, pick: b.pick };
    }
    return best?.pick ?? null;
  }

  /** Where the balls are now (CSS px in the page), for the tests. */
  ballsOnPage(): Record<string, [number, number]> {
    const r = this.canvas.getBoundingClientRect();
    return Object.fromEntries(this.balls.map((b) => [`${b.pick.axis}${b.pick.sign > 0 ? "+" : "-"}`, [r.left + b.x, r.top + b.y]]));
  }

  draw(camera: THREE.Camera) {
    const q = camera.quaternion;
    const key = `${q.x.toFixed(4)},${q.y.toFixed(4)},${q.z.toFixed(4)},${q.w.toFixed(4)}`;
    if (key === this.last) return;
    this.last = key;
    const inv = q.clone().invert();
    const s = this.size, cx = s / 2, cy = s / 2, R = s * 0.34;
    const items: { x: number; y: number; z: number; r: number; col: string; label: string; pos: boolean; pick: AxisPick }[] = [];
    for (const a of AXES) {
      for (const sign of [1, -1] as const) {
        const v = a.v.clone().multiplyScalar(sign).applyQuaternion(inv);
        const dir = a.v.clone().multiplyScalar(sign);
        const up = a.axis === "Z" ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
        items.push({
          x: cx + v.x * R, y: cy - v.y * R, z: v.z, r: sign > 0 ? s * 0.11 : s * 0.085, col: sign > 0 ? a.col : a.dim,
          label: sign > 0 ? a.axis : "", pos: sign > 0, pick: { axis: a.axis, sign, dir, up, name: VIEW_NAMES[`${a.axis}${sign}`] },
        });
      }
    }
    const ctx = this.canvas.getContext("2d")!;
    const k = this.canvas.width / s;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, s, s);
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.arc(cx, cy, s / 2 - 1, 0, Math.PI * 2);
    ctx.fill();
    items.sort((p, q2) => p.z - q2.z);                       // far ones first
    for (const it of items) {
      if (it.pos) {
        ctx.strokeStyle = it.col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(it.x, it.y);
        ctx.stroke();
      }
      ctx.globalAlpha = it.z < -0.2 ? 0.75 : 1;
      ctx.fillStyle = it.pos ? "rgba(0, 0, 0, 0.35)" : it.col;
      ctx.beginPath();
      ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
      ctx.fill();
      if (it.pos) {
        ctx.strokeStyle = it.col;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${Math.round(s * 0.13)}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(it.label, it.x, it.y + 0.5);
      }
      ctx.globalAlpha = 1;
    }
    this.balls = items.slice().reverse().map((it) => ({ x: it.x, y: it.y, r: it.r, pick: it.pick }));
  }

  dispose() { this.canvas.remove(); }
}
