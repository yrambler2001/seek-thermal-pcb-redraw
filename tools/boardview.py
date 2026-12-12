"""boardview.py BOARD [BOARD ...] [--check] -- a boardview of a built board (<board folder>/<B>.kicad_pcb, tools/paths.py),
for repair work.

Writes <board folder>/boardview/:
  <B>.brd             the classic boardview text format ("str_length / var_data / Format / Parts / Pins / Nails", plain
                      text, mils, Y up, origin at the board's lower left corner): opens in OpenBoardView, FlexBV and
                      other boardview viewers. Parts: every footprint with copper pads except fiducials; pins: their
                      copper pads in pad-number order; nails: the TP<n> test points (probe = n); a pad without a net
                      gets the net name "UNCONNECTED_NC" (OpenBoardView shows it as not connected).
  <B>_boardview.html  a self-contained viewer (any browser, no install): top / bottom, real pad shapes, part bodies,
                      vias; click a pad or via -> its net on both sides; click a part -> its value, order code, pins.
--out DIR  write into DIR/<B>/ instead (private runs; the built board is still read from the board folder).
--check  reads each .brd back by OpenBoardView's rules for this format (headers, counts, part side / type codes,
         end_of_pins, pin -> part) and compares every pin with KiCad's own IPC-D-356 export of the same board
         (<B>.d356 beside the .brd): same pins, same nets, positions within 1 mil. The independent check of the geometry.
Nothing here decides: parts, pads, nets, outlines are the built board's (build it first with draw.py).
"""
from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
from pathlib import Path

import paths
import sexpr

ROOT = Path(__file__).resolve().parent.parent
KCLI = Path(r"C:\Program Files\KiCad\10.0\bin\kicad-cli.exe")
MIL = 0.0254  # mm
NC_NET = "UNCONNECTED_NC"
BOARDS = ["Mosaic_PCB604_REV_B", "Compact_PN_297_REV_2", "Compact_Pro_PN_714_REV_D", "Nano_PCB5070_REV_8", "S206_32FPS", "S206_8FPS", "S304_18FPS", "S304_Nano_27FPS",
          "S304_9FPS"]


def die(msg):
    sys.exit(f"boardview: {msg}")


def natkey(s):
    return tuple((0, int(t)) if t.isdigit() else (1, t) for t in re.split(r"(\d+)", str(s)) if t != "")


def f(v):
    return float(v)


def items(x, key):
    return [i for i in x[1:] if isinstance(i, list) and i and i[0] == key]


def first(x, key):
    for i in x[1:]:
        if isinstance(i, list) and i and i[0] == key:
            return i
    return None


def prop(fp, name):
    for i in items(fp, "property"):
        if len(i) > 2 and i[1] == name:
            return str(i[2])
    return ""


def rot(x, y, a):
    """KiCad's rotation (Y down, angle in degrees, positive = counter-clockwise as seen)."""
    if not a:
        return x, y
    c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
    return x * c + y * s, -x * s + y * c


def arc_pts(p0, pm, p1, step_deg=6.0):
    """Points of the arc start -> mid -> end (circle through the three points)."""
    (ax, ay), (bx, by), (cx, cy) = p0, pm, p1
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-12:
        return [p0, p1]
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    r = math.hypot(ax - ux, ay - uy)
    a0 = math.atan2(ay - uy, ax - ux)
    am = math.atan2(by - uy, bx - ux)
    a1 = math.atan2(cy - uy, cx - ux)
    sw = (a1 - a0) % (2 * math.pi)
    if (am - a0) % (2 * math.pi) > sw:  # the mid point is not on the ccw way: go the other way
        sw -= 2 * math.pi
    n = max(2, int(abs(math.degrees(sw)) / step_deg) + 1)
    return [(ux + r * math.cos(a0 + sw * i / n), uy + r * math.sin(a0 + sw * i / n)) for i in range(n + 1)]


def circle_pts(c, r, n=32):
    return [(c[0] + r * math.cos(2 * math.pi * i / n), c[1] + r * math.sin(2 * math.pi * i / n)) for i in range(n + 1)]


def as_ccw(pl):
    """The polyline with a positive shoelace area in file numbers (the turning sense of canvas rect / arc), so the
    viewer's nonzero fill unites a custom pad's primitives with its anchor instead of cutting the overlap out."""
    a = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pl, pl[1:] + pl[:1]))
    return pl[::-1] if a < 0 else pl


def chamfered(w, h, rr, cr, corners):
    """KiCad's chamfered (round)rect pad as a polygon in pad coordinates (y down): a cut of cr * min(w, h) on the
    named corners, a radius of rr * min(w, h) on the others; positive turning sense like canvas rect."""
    c, r = cr * min(w, h), rr * min(w, h)
    pts = []
    for name, sx, sy, a0 in (("top_left", -1, -1, 180), ("top_right", 1, -1, 270), ("bottom_right", 1, 1, 0),
                             ("bottom_left", -1, 1, 90)):
        cx, cy = sx * w / 2, sy * h / 2
        if name in corners and c > 0:
            A, B = (cx, cy - sy * c), (cx - sx * c, cy)  # the cut's ends on the vertical / the horizontal side
            pts += [A, B] if sx * sy > 0 else [B, A]
        elif r > 0:
            ox, oy = cx - sx * r, cy - sy * r
            pts += [(ox + r * math.cos(math.radians(a0 + 90 * i / 8)), oy + r * math.sin(math.radians(a0 + 90 * i / 8)))
                    for i in range(9)]
        else:
            pts.append((cx, cy))
    return [[round(x, 5), round(y, 5)] for x, y in pts + pts[:1]]


def xy(item, key):
    v = first(item, key)
    return (f(v[1]), f(v[2])) if v else None


def graphic_lines(g):
    """A graphic item (gr_* / fp_*) as polylines in its own coordinates."""
    k = str(g[0])[3:]
    if k == "line":
        return [[xy(g, "start"), xy(g, "end")]]
    if k == "rect":
        (x0, y0), (x1, y1) = xy(g, "start"), xy(g, "end")
        return [[(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]]
    if k == "arc":
        return [arc_pts(xy(g, "start"), xy(g, "mid"), xy(g, "end"))]
    if k == "circle":
        c, e = xy(g, "center"), xy(g, "end")
        return [circle_pts(c, math.hypot(e[0] - c[0], e[1] - c[1]))]
    if k == "poly":
        pts = [(f(p[1]), f(p[2])) for p in items(first(g, "pts"), "xy")]
        return [pts + pts[:1]] if pts else []
    return []


def chain(segs, tol=1e-3):
    """Join open polylines end to end into loops (the board outline)."""
    segs = [list(s) for s in segs if len(s) >= 2]
    loops = []
    while segs:
        cur = segs.pop(0)
        grown = True
        while grown and math.dist(cur[0], cur[-1]) > tol:
            grown = False
            for i, s in enumerate(segs):
                if math.dist(cur[-1], s[0]) <= tol:
                    cur += s[1:]
                elif math.dist(cur[-1], s[-1]) <= tol:
                    cur += s[-2::-1]
                elif math.dist(cur[0], s[-1]) <= tol:
                    cur = s[:-1] + cur
                elif math.dist(cur[0], s[0]) <= tol:
                    cur = s[:0:-1] + cur
                else:
                    continue
                segs.pop(i)
                grown = True
                break
        loops.append(cur)
    return loops


def cu_side(layers):
    ls = [str(x) for x in layers[1:]]
    top = any(x in ("F.Cu", "*.Cu", "F&B.Cu") for x in ls)
    bot = any(x in ("B.Cu", "*.Cu", "F&B.Cu") for x in ls)
    return "*" if (top and bot) else "T" if top else "B" if bot else None


def load(board):
    pcb = paths.board_out(board) / f"{board}.kicad_pcb"
    if not pcb.exists():
        die(f"{paths.rel(pcb)} not found (build the board first)")
    x = sexpr.parse(pcb.read_text(encoding="utf-8"))
    # board outline (Edge.Cuts, board level and inside footprints)
    segs = []
    for g in x[1:]:
        if isinstance(g, list) and g and str(g[0]).startswith("gr_"):
            ly = first(g, "layer")
            if ly and ly[1] == "Edge.Cuts":
                segs += graphic_lines(g)
    parts, pins, nets = [], [], set()
    for fp in items(x, "footprint"):
        ref = prop(fp, "Reference")
        at = first(fp, "at")
        fx, fy, fa = f(at[1]), f(at[2]), (f(at[3]) if len(at) > 3 else 0.0)
        fside = "B" if first(fp, "layer")[1] == "B.Cu" else "T"
        attr = [str(a) for a in (first(fp, "attr") or [])[1:]]

        def W(px, py):
            rx, ry = rot(px, py, fa)
            return (fx + rx, fy + ry)

        for g in fp[1:]:
            if isinstance(g, list) and g and str(g[0]).startswith("fp_"):
                ly = first(g, "layer")
                if ly and ly[1] == "Edge.Cuts":
                    segs += [[W(*p) for p in pl] for pl in graphic_lines(g)]
        pads = []
        for p in items(fp, "pad"):
            ptype, shape = str(p[2]), str(p[3])
            side = cu_side(first(p, "layers"))
            if ptype == "np_thru_hole" or side is None:
                continue  # no copper
            pat = first(p, "at")
            px, py = W(f(pat[1]), f(pat[2]))
            pa = f(pat[3]) if len(pat) > 3 else 0.0
            sz = first(p, "size")
            net = first(p, "net")
            netname = str(net[-1]) if net else ""
            rr = first(p, "roundrect_rratio")
            poly = []
            prim = first(p, "primitives")
            if prim:
                for q in prim[1:]:
                    if isinstance(q, list) and q and q[0] in ("gr_poly", "gr_rect", "gr_circle", "gr_line", "gr_arc"):
                        poly += [[[round(a, 5), round(b, 5)] for a, b in as_ccw(pl)] for pl in graphic_lines(q)]
            ch, cr = first(p, "chamfer"), first(p, "chamfer_ratio")
            if shape == "roundrect" and ch and len(ch) > 1 and cr and f(cr[1]) > 0:
                poly = [chamfered(f(sz[1]), f(sz[2]), f(rr[1]) if rr else 0.0, f(cr[1]), {str(c) for c in ch[1:]})]
                shape = "poly"  # the viewer draws the polygon only
            anchor = first(first(p, "options") or ["options"], "anchor")
            pads.append({"num": str(p[1]), "x": px, "y": py, "a": pa, "side": side, "type": ptype,
                         "shape": shape if shape != "custom" else "custom:" + (str(anchor[1]) if anchor else "circle"),
                         "w": f(sz[1]), "h": f(sz[2]), "rr": f(rr[1]) if rr else 0.0, "poly": poly, "net": netname})
        if not pads:
            continue  # MW1 (mask windows) and the like: nothing to probe
        if ref.startswith("FID") and not any(pd["net"] for pd in pads):
            continue  # fiducials
        pads.sort(key=lambda pd: natkey(pd["num"]))
        # body outline for the viewer: fab layer, else courtyard (in board coordinates)
        body = []
        for want in (("F.Fab", "B.Fab"), ("F.CrtYd", "B.CrtYd")):
            for g in fp[1:]:
                if isinstance(g, list) and g and str(g[0]).startswith("fp_") and str(g[0]) != "fp_text":
                    ly = first(g, "layer")
                    if ly and ly[1] in want:
                        body += [[W(*pt) for pt in pl] for pl in graphic_lines(g)]
            if body:
                break
        part = {"ref": ref, "side": fside, "tht": any(pd["type"] == "thru_hole" for pd in pads),
                "value": prop(fp, "Value"), "mpn": prop(fp, "MPN"), "mfr": prop(fp, "Manufacturer"),
                "rmpn": prop(fp, "Replacement MPN"), "rmfr": prop(fp, "Replacement Manufacturer"),
                "desc": prop(fp, "Description"), "fp": str(fp[1]).split(":")[-1], "dnp": "dnp" in attr,
                "body": body, "pads": pads}
        parts.append(part)
        nets |= {pd["net"] for pd in pads if pd["net"]}
    parts.sort(key=lambda pt: natkey(pt["ref"]))
    vias = []
    for v in items(x, "via"):
        net = first(v, "net")
        vias.append({"x": f(first(v, "at")[1]), "y": f(first(v, "at")[2]), "d": f(first(v, "size")[1]),
                     "drill": f(first(v, "drill")[1]), "net": str(net[-1]) if net else "",
                     "layers": [str(l) for l in first(v, "layers")[1:]]})
        nets.add(vias[-1]["net"])
    nets.discard("")
    loops = chain(segs)
    if not loops:
        die(f"{board}: no board outline on Edge.Cuts")
    return {"board": board, "loops": loops, "parts": parts, "vias": vias, "nets": sorted(nets, key=natkey)}


def brd_net(n):
    if not n:
        return NC_NET
    if re.search(r"\s", n):
        return re.sub(r"\s+", "_", n)
    return n


def write_brd(B, path):
    allx = [p[0] for l in B["loops"] for p in l]
    ally = [p[1] for l in B["loops"] for p in l]
    ox, oy = min(allx), max(ally)

    def M(x, y):
        return round((x - ox) / MIL), round((oy - y) / MIL)

    fmt = []
    for l in B["loops"]:
        pts = [M(*p) for p in l]
        if pts[0] != pts[-1]:
            pts.append(pts[0])
        dedup = [pts[0]] + [q for i, q in enumerate(pts[1:], 1) if q != pts[i - 1]]
        fmt += dedup
    nails = []
    probe_of = {}
    used = set()
    for i, pt in enumerate(B["parts"]):
        m = re.fullmatch(r"TP(\d+)", pt["ref"])
        if m and len(pt["pads"]) == 1:
            n = int(m.group(1))
            if n in used:
                continue
            used.add(n)
            pd = pt["pads"][0]
            probe_of[(i, 0)] = n
            nails.append((n, *M(pd["x"], pd["y"]), 1 if pt["side"] == "T" else 2, brd_net(pd["net"])))
    lines = ["str_length:", "var_data:"]
    npins = sum(len(pt["pads"]) for pt in B["parts"])
    lines.append(f"{len(fmt)} {len(B['parts'])} {npins} {len(nails)}")
    lines.append("Format:")
    lines += [f"{x} {y}" for x, y in fmt]
    lines.append("Parts:")
    end = 0
    for pt in B["parts"]:
        end += len(pt["pads"])
        code = (1 if pt["side"] == "T" else 2) if pt["tht"] else (5 if pt["side"] == "T" else 10)
        lines.append(f"{pt['ref']} {code} {end}")
    lines.append("Pins:")
    for i, pt in enumerate(B["parts"]):
        for j, pd in enumerate(pt["pads"]):
            x, y = M(pd["x"], pd["y"])
            lines.append(f"{x} {y} {probe_of.get((i, j), -99)} {i + 1} {brd_net(pd['net'])}")
    lines.append("Nails:")
    lines += [f"{n} {x} {y} {s} {net}" for n, x, y, s, net in nails]
    path.write_text("\n".join(lines) + "\n", encoding="ascii", newline="\r\n")
    return {"origin": (ox, oy), "parts": len(B["parts"]), "pins": npins, "nails": len(nails), "format": len(fmt)}


def write_html(B, path):
    tpl = (ROOT / "tools" / "boardview_page.html").read_text(encoding="utf-8")
    R = lambda v: round(v, 4)
    netix = {n: i for i, n in enumerate(B["nets"])}
    data = {"board": B["board"], "nets": B["nets"],
            "loops": [[[R(x), R(y)] for x, y in l] for l in B["loops"]], "parts": [], "pads": [], "vias": []}
    for i, pt in enumerate(B["parts"]):
        xs, ys = [], []
        for pd in pt["pads"]:
            r = math.hypot(pd["w"], pd["h"]) / 2
            xs += [pd["x"] - r, pd["x"] + r]
            ys += [pd["y"] - r, pd["y"] + r]
            data["pads"].append([i, pd["num"], R(pd["x"]), R(pd["y"]), pd["side"], pd["shape"], R(pd["w"]),
                                 R(pd["h"]), R(pd["a"]), R(pd["rr"]), pd["poly"], netix.get(pd["net"], -1),
                                 1 if pd["type"] == "thru_hole" else 0])
        for pl in pt["body"]:
            xs += [p[0] for p in pl]
            ys += [p[1] for p in pl]
        data["parts"].append({k: pt[k] for k in ("ref", "side", "value", "mpn", "mfr", "rmpn", "rmfr", "desc", "fp",
                                                    "dnp")} | {
            "body": [[[R(x), R(y)] for x, y in pl] for pl in pt["body"]],
            "bb": [R(min(xs)), R(min(ys)), R(max(xs)), R(max(ys))]})
    for v in B["vias"]:
        ls = v["layers"]
        side = "*" if ("F.Cu" in ls and "B.Cu" in ls) else "T" if "F.Cu" in ls else "B" if "B.Cu" in ls else "-"
        data["vias"].append([R(v["x"]), R(v["y"]), R(v["d"]), R(v["drill"]), netix.get(v["net"], -1), side])
    js = json.dumps(data, separators=(",", ":")).replace("</", "<\\/")  # never ends the script block early
    html = tpl.replace("/*DATA*/null", js).replace("__BOARD__", B["board"])
    path.write_text(html, encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- check


def read_brd(path):
    """The .brd read back the way OpenBoardView's BRDFile reader does (exact header lines, then fields)."""
    blk, out = 0, {"format": [], "parts": [], "pins": [], "nails": []}
    hdr = {"str_length:": 1, "var_data:": 2, "Format:": 3, "format:": 3, "Parts:": 4, "Pins1:": 4, "Pins:": 5,
           "Pins2:": 5, "Nails:": 6}
    errs = []
    for ln in path.read_text(encoding="ascii").splitlines():
        s = ln.strip()
        if not s:
            continue
        if s in hdr:
            blk = hdr[s]
            continue
        t = s.split()
        if blk == 2:
            out["counts"] = [int(v) for v in t[:4]]
        elif blk == 3:
            out["format"].append((int(t[0]), int(t[1])))
        elif blk == 4:
            code = int(t[1])
            side = "T" if (code == 1 or 4 <= code < 8) else "B" if (code == 2 or code >= 8) else "?"
            out["parts"].append({"ref": t[0], "smd": bool(code & 0xC), "side": side, "end": int(t[2])})
        elif blk == 5:
            out["pins"].append({"x": int(t[0]), "y": int(t[1]), "probe": int(t[2]), "part": int(t[3]),
                                "net": t[4] if len(t) > 4 else ""})
            if len(t) != 5:
                errs.append(f"pin line with {len(t)} fields: {s}")
        elif blk == 6:
            out["nails"].append({"probe": int(t[0]), "x": int(t[1]), "y": int(t[2]), "side": int(t[3]), "net": t[4]})
    c = out.get("counts")
    if not c:
        errs.append("no var_data")
    elif c != [len(out["format"]), len(out["parts"]), len(out["pins"]), len(out["nails"])]:
        errs.append(f"var_data {c} != read {[len(out[k]) for k in ('format', 'parts', 'pins', 'nails')]}")
    prev = 0
    for k, pt in enumerate(out["parts"], 1):
        if pt["end"] < prev:
            errs.append(f"end_of_pins goes back at {pt['ref']}")
        mine = [p for p in out["pins"][prev:pt["end"]]]
        if any(p["part"] != k for p in mine):
            errs.append(f"{pt['ref']}: pins {prev}..{pt['end']} not all of part {k}")
        prev = pt["end"]
    if out["parts"] and prev != len(out["pins"]):
        errs.append(f"last end_of_pins {prev} != pins {len(out['pins'])}")
    nail_probes = {n["probe"] for n in out["nails"]}
    for p in out["pins"]:
        if p["probe"] >= 0 and p["probe"] not in nail_probes:
            errs.append(f"pin probe {p['probe']} has no nail")
    return out, errs


def read_d356(path):
    alias, recs = {}, []
    for ln in path.read_text(encoding="latin-1").splitlines():
        m = re.match(r"P  NNAME(\S+)\s+(.*\S)", ln)
        if m:
            alias[m.group(1)] = m.group(2)
            continue
        if ln[:3] in ("317", "327"):
            net = ln[3:17].strip()
            ref = ln[20:26].strip()
            pin = ln[27:31].strip()
            m = re.search(r"A(\d\d)X([+-]\d+)Y([+-]\d+)", ln)
            if not m or not ref or ref == "VIA":
                continue
            recs.append({"net": net, "ref": ref, "pin": pin, "x": int(m.group(2)) / 10.0, "y": int(m.group(3)) / 10.0,
                         "acc": m.group(1)})
    for r in recs:
        r["net"] = alias.get(r["net"], r["net"])
    return recs


def check(board, B, brd_path):
    out, errs = read_brd(brd_path)
    # pins by (ref, pin number) from our model, matched to the .brd lines by order
    keyed = []
    for i, pt in enumerate(B["parts"]):
        for pd in pt["pads"]:
            keyed.append((pt["ref"], pd["num"], pt["side"]))
    if len(keyed) != len(out["pins"]):
        errs.append("pin count differs from the model")
    for k, (pt, rp) in enumerate(zip(B["parts"], out["parts"])):
        if pt["ref"] != rp["ref"] or pt["side"] != rp["side"] or rp["smd"] == pt["tht"]:
            errs.append(f"part {pt['ref']}: read back as {rp}")
    d356 = brd_path.parent / f"{board}.d356"
    d356.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run([str(KCLI), "pcb", "export", "ipcd356", "-o", str(d356),
                        str(paths.board_out(board) / f"{board}.kicad_pcb")], capture_output=True, text=True)
    if r.returncode:
        die(f"kicad-cli ipcd356 failed: {r.stderr}")
    ipc = read_d356(d356)
    by = {}
    for rec in ipc:
        by.setdefault((rec["ref"], rec["pin"]), []).append(rec)
    pairs, missing = [], []
    for (ref, num, side), p in zip(keyed, out["pins"]):
        cands = by.get((ref, num[:4]))
        if not cands:
            missing.append(f"{ref}.{num}")
            continue
        pairs.append((p, cands))
    # offset: brd = ipc + (dx, dy) in mils (both Y up); from the median of the first candidates
    dxs = sorted(p["x"] - c[0]["x"] for p, c in pairs)
    dys = sorted(p["y"] - c[0]["y"] for p, c in pairs)
    dx, dy = dxs[len(dxs) // 2], dys[len(dys) // 2]
    worst, netbad = 0.0, []
    for p, cands in pairs:
        best = min(cands, key=lambda c: math.hypot(p["x"] - c["x"] - dx, p["y"] - c["y"] - dy))
        e = math.hypot(p["x"] - best["x"] - dx, p["y"] - best["y"] - dy)
        worst = max(worst, e)
        if e > 1.0:
            errs.append(f"pin {best['ref']}.{best['pin']} off by {e:.2f} mil")
        inet = best["net"]
        bnet = p["net"]
        # IPC-D-356 upper-cases the net names; its unconnected pads are N/C (or KiCad's unconnected-(...) names)
        same = (bnet.upper() == brd_net(inet).upper()) or (
            bnet == NC_NET and (inet in ("N/C", "") or inet.upper().startswith("UNCONNECTED")))
        if not same:
            netbad.append(f"{best['ref']}.{best['pin']}: brd {bnet} / ipc {inet}")
    ours = {(r_, n_[:4]) for r_, n_, _ in keyed}
    extra = sorted({f"{k[0]}.{k[1]}" for k in by if k not in ours}, key=natkey)
    errs += [f"net differs {s}" for s in netbad]
    errs += [f"not in IPC-D-356: {s}" for s in missing]
    return {"pins": len(out["pins"]), "matched": len(pairs), "worst_mil": round(worst, 3), "ipc_only": extra,
            "errors": errs}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("boards", nargs="*", help="board names (default: all nine)")
    ap.add_argument("--check", action="store_true", help="read the .brd back and compare with KiCad's IPC-D-356")
    ap.add_argument("--out", metavar="DIR", help="write into DIR/<B>/ instead of <board folder>/boardview/ (private runs)")
    a = ap.parse_args()
    bad = 0
    for board in a.boards or BOARDS:
        B = load(board)
        d = (Path(a.out).resolve() / board) if a.out else paths.boardview_out(board)
        d.mkdir(parents=True, exist_ok=True)
        st = write_brd(B, d / f"{board}.brd")
        write_html(B, d / f"{board}_boardview.html")
        line = (f"{board}: parts {st['parts']}, pins {st['pins']}, nails {st['nails']}, nets {len(B['nets'])}, "
                f"vias {len(B['vias'])}, outline points {st['format']} ({len(B['loops'])} loop(s))")
        if a.check:
            c = check(board, B, d / f"{board}.brd")
            line += (f"; check: {c['matched']}/{c['pins']} pins matched to IPC-D-356, worst {c['worst_mil']} mil, "
                     f"{len(c['errors'])} error(s)")
            if c["ipc_only"]:
                line += f"; only in IPC-D-356: {', '.join(c['ipc_only'])}"
            for e in c["errors"][:20]:
                line += f"\n    {e}"
            bad += bool(c["errors"])
        print(line)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
