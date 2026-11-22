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

ROOT = Path(__file__).resolve().parents[1]
MM_PER = {"mm": 1.0, "mil": 0.0254, "um": 0.001, "in": 25.4}


def die(msg: str) -> None:
    print("ERROR:", msg, file=sys.stderr)
    sys.exit(2)


def load_yaml(path: Path):
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


class Board:
    """One board: its inputs (photos) and its frame (pixel <-> board transform)."""

    def __init__(self, name: str):
        self.name = name
        self.dir = ROOT / name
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
        else:
            self.A = None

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
        self.need_frame()
        xy = np.asarray(xy, dtype=float)
        return xy @ self.A.T + self.t

    def to_board(self, pxy):
        self.need_frame()
        pxy = np.asarray(pxy, dtype=float)
        return (pxy - self.t) @ self.Ainv.T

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
