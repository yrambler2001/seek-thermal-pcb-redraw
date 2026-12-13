"""Shared helpers for the pcb_faithful tools (run in the project .venv).

Nothing here decides anything about the design. It loads the inputs and the
decision files, converts between photo pixels and board coordinates (using the
transform written in decisions/frame.yaml) and samples the photos.
"""
from __future__ import annotations

import math
import re
import sys
from functools import lru_cache
from pathlib import Path

import cv2
import numpy as np
import yaml

import paths  # noqa: E402  (tools/ is on sys.path: every tool runs from there)

ROOT = Path(__file__).resolve().parents[1]
MM_PER = {"mm": 1.0, "mil": 0.0254, "um": 0.001, "in": 25.4}
# KiCad's own 3D model library (footprint `model: {file: "${KICAD10_3DMODEL_DIR}/..."}`) and its path variable
KICAD_3D_VAR = "${KICAD10_3DMODEL_DIR}"
KICAD_3D_DIR = paths.KICAD_DIR / "share" / "kicad" / "3dmodels"


def model_path(board_dir: Path, file: str) -> Path:
    """A footprint model's file on disk: KiCad's library (KICAD_3D_VAR/...) or the board's own models/ folder."""
    if file.startswith(KICAD_3D_VAR):
        return KICAD_3D_DIR / file[len(KICAD_3D_VAR):].lstrip("/\\")
    return board_dir / file


def die(msg: str) -> None:
    print("ERROR:", msg, file=sys.stderr)
    sys.exit(2)


def load_yaml(path: Path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def work_dir(board: str, name: str | None = None) -> Path:
    """The build folder: work/<board>, or a drafter's private one, work/<board>/drafts/<name> (draw.py --work)."""
    if not name:
        return ROOT / "work" / board
    if not re.fullmatch(r"[A-Za-z0-9_-]+", name):
        die(f"--work name {name!r}: use letters, digits, '_' or '-' only")
    return ROOT / "work" / board / "drafts" / name


class Board:
    """One board: its inputs (photos) and its frame (pixel <-> board transform)."""

    def __init__(self, name: str):
        self.name = name
        self.dir = paths.board_dir(name)    # pcb/<board>/ (selftest/ at the root)
        if not self.dir.is_dir():
            die(f"no board folder {self.dir}")
        self.inputs = load_yaml(self.dir / "inputs.yaml")
        frame_path = self.dir / "decisions" / "frame.yaml"
        self.frame = load_yaml(frame_path) if frame_path.exists() else None
        self.units = (self.frame or {}).get("units", "mm")
        self.mm_per_unit = MM_PER[self.units]
        if self.frame:
            f = self.frame
            s = float(f["px_per_mm"]) * self.mm_per_unit  # px per board unit
            th = math.radians(float(f.get("rotation_deg", 0.0)))
            # board (x right, y down, units) -> photo px:  p = A @ b + t
            self.A = s * np.array([[math.cos(th), -math.sin(th)], [math.sin(th), math.cos(th)]])
            self.t = np.array(f["origin_px"], dtype=float)
            self.Ainv = np.linalg.inv(self.A)
            self.px_per_unit = s
            self.A0, self.t0 = self.A.copy(), self.t.copy()
        else:
            self.A = None
            self.A0 = self.t0 = None
        self.layer = None

    # ---- per-layer photo registration (frame.yaml `layers:`) -----------------------------------------
    # A design point b is shown on layer L's photo at px = A0 @ (b + d_L(b)) + t0, where d_L is that layer's
    # registration field (board units): d = c0 + c1 u + c2 v + c3 u^2 + c4 u v + c5 v^2 for x and y,
    # u = (x - centre_x) / scale_x, v = (y - centre_y) / scale_y; with 10 coefficients the field is cubic:
    # ... + c6 u^3 + c7 u^2 v + c8 u v^2 + c9 v^3 (the v3 photo set, 2026-11-26). No entry = no correction.
    def _field(self, layer):
        # a photo layer may borrow another layer's registration (inputs.yaml `registration:`, e.g. LAYER@preview)
        info = (self.inputs.get("layers") or {}).get(layer) or {}
        layer = info.get("registration", layer)
        ent = ((self.frame or {}).get("layers") or {}).get(layer)
        if not ent:
            return None
        return (np.asarray(ent["centre"], float), np.asarray(ent["scale"], float),
                np.asarray(ent["dx"], float), np.asarray(ent["dy"], float))

    def displacement(self, xy, layer=None):
        """Registration field d_L at board points xy (N x 2) -> N x 2 (board units)."""
        xy = np.atleast_2d(np.asarray(xy, dtype=float))
        f = self._field(self.layer if layer is None else layer)
        if f is None:
            return np.zeros_like(xy)
        c, s, cx, cy = f
        u = (xy[:, 0] - c[0]) / s[0]
        v = (xy[:, 1] - c[1]) / s[1]
        return np.stack([field_basis(u, v, len(cx)) @ cx, field_basis(u, v, len(cy)) @ cy], 1)

    def use_layer(self, layer, at=None):
        """Use the photo registration of `layer`. Points are mapped exactly (to_px / to_board); A, t, Ainv become
        the local linear mapping at `at` (board point; default the board centre), used for image warps and
        directions. Tools that look at one layer call this first."""
        if self.A0 is None:
            return
        self.layer = layer
        if self._field(layer) is None:
            self.A, self.t = self.A0.copy(), self.t0.copy()
        else:
            p0 = np.asarray(at if at is not None else self._centre(), dtype=float)
            h = 0.5
            d0 = self.displacement(p0)[0]
            J = np.stack([(self.displacement(p0 + [h, 0])[0] - self.displacement(p0 - [h, 0])[0]) / (2 * h),
                          (self.displacement(p0 + [0, h])[0] - self.displacement(p0 - [0, h])[0]) / (2 * h)], 1)
            M = np.eye(2) + J  # local: b -> b + d0 + J (b - p0)
            self.A = self.A0 @ M
            self.t = self.A0 @ (d0 - J @ p0) + self.t0
        self.Ainv = np.linalg.inv(self.A)

    def _centre(self):
        f = self._field(self.layer)
        return f[0] if f is not None else [0.0, 0.0]

    # ---- the fab's registration of the printed mask / silk (frame.yaml `fab_shift:`) ----------------------
    def fab_shift(self, layer) -> dict:
        """The fab's own registration of the printed mask / silk against the copper on mask photo `layer`
        (frame.yaml `fab_shift: {F.Mask: {mask: [dx, dy], silk: [dx, dy], note}}`, board units; measured by the
        step 7 surveys, not part of the design). maskcheck.py, view.py and kicad_photos.py move the drawn openings /
        silk by it before comparing them with the photo. {} when none is recorded for that layer."""
        e = ((self.frame or {}).get("fab_shift") or {}).get(layer)
        if not e:
            return {}
        return {k: tuple(float(v) for v in e.get(k, (0.0, 0.0))) for k in ("mask", "silk")}

    # ---- units -------------------------------------------------------------
    def length(self, v) -> float:
        """Number (board units) or string with unit suffix ('0.8mm', '4mil') -> board units."""
        if isinstance(v, (int, float)):
            return float(v)
        m = re.fullmatch(r"\s*([-+]?[0-9]*\.?[0-9]+(?:[eE][-+]?\d+)?)\s*(mm|mil|um|in)?\s*", str(v))
        if not m:
            raise ValueError(f"not a length: {v!r}")
        val = float(m.group(1))
        unit = m.group(2) or self.units
        return val * MM_PER[unit] / self.mm_per_unit

    def fmt(self, v_units: float) -> str:
        """Format a board-unit length in units, mm and mil."""
        mm = v_units * self.mm_per_unit
        return f"{v_units:.3f} {self.units} (= {mm:.4f} mm = {mm / 0.0254:.2f} mil)"

    # ---- transforms --------------------------------------------------------
    def need_frame(self):
        if self.A is None:
            die("decisions/frame.yaml is missing: use --px (pixel coordinates) until the frame is decided")

    def to_px(self, xy):
        """Board point(s) -> photo px of the current layer (exact, including its registration field)."""
        self.need_frame()
        xy = np.asarray(xy, dtype=float)
        if self.layer is None or self._field(self.layer) is None:
            return xy @ self.A0.T + self.t0
        q = xy.reshape(-1, 2)
        q = q + self.displacement(q)
        return (q @ self.A0.T + self.t0).reshape(xy.shape)

    def to_board(self, pxy):
        """Photo px of the current layer -> board point(s) (exact inverse of to_px, by iteration)."""
        self.need_frame()
        pxy = np.asarray(pxy, dtype=float)
        q = (pxy - self.t0) @ np.linalg.inv(self.A0).T
        if self.layer is None or self._field(self.layer) is None:
            return q
        flat = q.reshape(-1, 2)
        b = flat.copy()
        for _ in range(8):
            b = flat - self.displacement(b)
        return b.reshape(q.shape)

    # ---- photos ------------------------------------------------------------
    def layer_names(self):
        return list(self.inputs["layers"].keys())

    def photo_path(self, layer: str) -> Path:
        layers = self.inputs["layers"]
        if layer not in layers:
            die(f"unknown photo layer {layer!r}; known: {', '.join(layers)}")
        return (self.dir / layers[layer]["file"]).resolve()

    @lru_cache(maxsize=3)
    def photo(self, layer: str) -> np.ndarray:
        """Colour photo of `layer` in top view (mirrored here if the inputs say so)."""
        info = self.inputs["layers"][layer]
        p = self.photo_path(layer)
        im = cv2.imread(str(p), cv2.IMREAD_COLOR)
        if im is None:
            die(f"cannot read {p}")
        if info.get("mirror"):
            im = np.ascontiguousarray(im[:, ::-1])
        return im

    @lru_cache(maxsize=6)
    def channel(self, layer: str, ch: str = "gray") -> np.ndarray:
        im = self.photo(layer)
        if ch == "gray":
            out = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
        elif ch in "bgr":
            out = im[:, :, "bgr".index(ch)]
        elif ch in ("h", "s", "v"):
            out = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)[:, :, "hsv".index(ch)]
        else:
            die(f"unknown channel {ch}")
        return np.ascontiguousarray(out).astype(np.float32)



def field_basis(u: np.ndarray, v: np.ndarray, n: int) -> np.ndarray:
    """Polynomial basis of a registration / reshape field: 6 terms (2nd order) or 10 (3rd order)."""
    cols = [np.ones_like(u), u, v, u * u, u * v, v * v]
    if n == 10:
        cols += [u ** 3, u * u * v, u * v * v, v ** 3]
    elif n != 6:
        raise ValueError(f"a field needs 6 or 10 coefficients, not {n}")
    return np.stack(cols, 1)


def sample(img: np.ndarray, px: np.ndarray, py: np.ndarray) -> np.ndarray:
    """Bilinear sample of a float32 image at pixel coordinates (arrays of the same shape)."""
    mx = np.ascontiguousarray(px, dtype=np.float32).ravel()
    my = np.ascontiguousarray(py, dtype=np.float32).ravel()
    shp = np.shape(px)
    n = mx.size
    W = 4096  # cv2.remap needs maps smaller than 32767 in each direction
    rows = max(1, -(-n // W))
    pad = rows * W - n
    mx = np.pad(mx, (0, pad), constant_values=-1e6).reshape(rows, W)
    my = np.pad(my, (0, pad), constant_values=-1e6).reshape(rows, W)
    out = cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=float("nan"))
    return out.ravel()[:n].reshape(shp)


def otsu(values: np.ndarray) -> float:
    v = values[np.isfinite(values)].astype(np.float32)
    v8 = np.clip(v, 0, 255).astype(np.uint8).reshape(-1, 1)
    t, _ = cv2.threshold(v8, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    return float(t) + 0.5


def crossings(profile: np.ndarray, thr: float):
    """Sub-sample positions where `profile` crosses `thr`; returns list of (index_float, rising)."""
    out = []
    p = profile
    for i in range(len(p) - 1):
        a, b = p[i], p[i + 1]
        if not (np.isfinite(a) and np.isfinite(b)):
            continue
        if (a < thr) != (b < thr):
            f = (thr - a) / (b - a) if b != a else 0.5
            out.append((i + f, b > a))
    return out
