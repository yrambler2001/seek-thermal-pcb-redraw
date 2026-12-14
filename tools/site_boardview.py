"""site_boardview.py -- the project site's Boardview data (docs/SITE.md, "React Boardview"): one JSON per board for
the site's Boardview tab (site/src/components/Boardview.tsx, loaded only when the tab opens), and the raw boardview
files for the Downloads tab. Called by tools/site_data.py (step `boardview`; its --check calls check()); not a
command of its own.

Reads the built board with tools/boardview.py's own reading (boardview.load: the parts with their copper pads in
pad-number order, the real pad shapes, the part bodies, the vias, the nets, the Edge.Cuts outline): the same model the
.brd is written from, so the site shows what OpenBoardView / FlexBV show. Writes DIR/boards/<B>/boardview/:

  boardview.json   {format, board, units, origin_brd_mm, files, counts, nets, loops, pad_fields, pads, via_fields,
                   vias, parts}: KiCad millimetres (x right, y down, as in the .kicad_pcb), angles in degrees;
                   pads [part, num, x, y, side, shape, w, h, angle, rratio, poly, net, tht] (side T / B / *; shape
                   KiCad's, custom:<anchor>, or poly = a chamfered pad's outline; poly = custom / chamfered outlines in
                   pad coordinates; net = an index into nets, -1 none); vias [x, y, d, drill, net, side];
                   parts {ref, side, tht, value, mpn, mfr, rmpn, rmfr, desc, fp, dnp, body (Fab, else courtyard
                   polylines), bb (box of the pads and the body)}; origin_brd_mm = the .brd's origin (the outline's
                   lower left corner) in the same coordinates
  <B>.brd, <B>.d356   copies of the board folder's boardview/ (tools/boardview.py; the .d356 = KiCad's IPC-D-356,
                   written by its --check): the files a boardview viewer opens
Anything else in that folder (the viewer page of earlier data) is removed.

check(): the .brd copy read back by OpenBoardView's rules (boardview.read_brd) and equal to the board folder's; every
part, pin and net of the .brd in the JSON: the same parts in the same order and sides, each part's pins with the
.brd's nets, at the .brd's positions within 1 mil (through origin_brd_mm), the same set of pad nets; the counts equal.
"""
from __future__ import annotations

import json
import math
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import boardview  # noqa: E402
import paths  # noqa: E402

FORMAT = "boardview/1"
PAD_FIELDS = ["part", "num", "x", "y", "side", "shape", "w", "h", "a", "rr", "poly", "net", "tht"]
VIA_FIELDS = ["x", "y", "d", "drill", "net", "side"]


def _r(v: float) -> float:
    return round(v, 4)          # 0.1 um


def model(B: str) -> dict:
    """The board's boardview model as the site's JSON (boardview.load + the compact lists of its old viewer page)."""
    M = boardview.load(B)
    netix = {n: i for i, n in enumerate(M["nets"])}
    allx = [p[0] for l in M["loops"] for p in l]
    ally = [p[1] for l in M["loops"] for p in l]
    data = {"format": FORMAT, "board": B,
            "units": "mm, KiCad coordinates (x right, y down), angles in degrees",
            "origin_brd_mm": [round(min(allx), 6), round(max(ally), 6)],
            "files": {"brd": f"{B}.brd", "d356": f"{B}.d356"},
            "counts": {}, "nets": M["nets"],
            "loops": [[[_r(x), _r(y)] for x, y in l] for l in M["loops"]],
            "pad_fields": PAD_FIELDS, "pads": [], "via_fields": VIA_FIELDS, "vias": [], "parts": []}
    for i, pt in enumerate(M["parts"]):
        xs, ys = [], []
        for pd in pt["pads"]:
            r = math.hypot(pd["w"], pd["h"]) / 2
            xs += [pd["x"] - r, pd["x"] + r]
            ys += [pd["y"] - r, pd["y"] + r]
            data["pads"].append([i, pd["num"], _r(pd["x"]), _r(pd["y"]), pd["side"], pd["shape"], _r(pd["w"]), _r(pd["h"]),
                                 _r(pd["a"]), _r(pd["rr"]), pd["poly"], netix.get(pd["net"], -1),
                                 1 if pd["type"] == "thru_hole" else 0])
        for pl in pt["body"]:
            xs += [p[0] for p in pl]
            ys += [p[1] for p in pl]
        data["parts"].append({k: pt[k] for k in ("ref", "side", "tht", "value", "mpn", "mfr", "rmpn", "rmfr", "desc", "fp",
                                                 "dnp")} | {
            "body": [[[_r(x), _r(y)] for x, y in pl] for pl in pt["body"]],
            "bb": [_r(min(xs)), _r(min(ys)), _r(max(xs)), _r(max(ys))]})
    for v in M["vias"]:
        ls = v["layers"]
        side = "*" if ("F.Cu" in ls and "B.Cu" in ls) else "T" if "F.Cu" in ls else "B" if "B.Cu" in ls else "-"
        data["vias"].append([_r(v["x"]), _r(v["y"]), _r(v["d"]), _r(v["drill"]), netix.get(v["net"], -1), side])
    data["counts"] = {"parts": len(data["parts"]), "pins": len(data["pads"]), "nets": len(data["nets"]),
                      "vias": len(data["vias"])}
    return data


def build(B: str, bout: Path) -> str:
    """Writes bout/boardview/ (bout = DIR/boards/<B>); returns the log line."""
    src = paths.boardview_out(B)
    raw = [src / f"{B}.brd", src / f"{B}.d356"]
    for f in raw:
        if not f.exists():
            raise RuntimeError(f"{B}: {paths.rel(f)} missing (tools/boardview.py {B} --check writes it)")
    d = bout / "boardview"
    d.mkdir(parents=True, exist_ok=True)
    data = model(B)
    keep = {"boardview.json"} | {f.name for f in raw}
    for f in d.iterdir():
        if f.is_file() and f.name not in keep:
            f.unlink()          # the viewer page of earlier data (<B>_boardview.html) and the like
    for f in raw:
        shutil.copyfile(f, d / f.name)
    txt = json.dumps(data, separators=(",", ":"), ensure_ascii=False)
    (d / "boardview.json").write_text(txt + "\n", encoding="utf-8", newline="\n")
    c = data["counts"]
    return (f"boardview {c['parts']} parts, {c['pins']} pins, {c['nets']} nets, {c['vias']} vias "
            f"({len(txt.encode('utf-8')) / 1e3:.0f} kB)")


def files(bout: Path, out: Path) -> dict:
    """board.json `files` entries of the boardview data (those that exist)."""
    B = bout.name
    res = {}
    for k, name in (("boardview_json", "boardview.json"), ("boardview_brd", f"{B}.brd"), ("boardview_d356", f"{B}.d356")):
        f = bout / "boardview" / name
        if f.exists():
            res[k] = {"src": f.relative_to(out).as_posix(), "bytes": f.stat().st_size}
    return res


def check(B: str, out: Path, problems: list) -> dict:
    """The JSON against the .brd (module docstring); appends to problems, returns the counts for the stats."""
    d = out / "boards" / B / "boardview"
    j, brd, d356 = d / "boardview.json", d / f"{B}.brd", d / f"{B}.d356"
    miss = [f.name for f in (j, brd, d356) if not f.exists()]
    if miss:
        problems.append(f"{B}: boardview/{', '.join(miss)} missing (site_data.py --only boardview)")
        return {}
    data = json.loads(j.read_text(encoding="utf-8"))
    n0 = len(problems)
    bad = lambda msg: problems.append(f"{B}: boardview: {msg}")  # noqa: E731
    if data.get("format") != FORMAT or data.get("board") != B:
        bad(f"format {data.get('format')} / board {data.get('board')}, want {FORMAT} / {B}")
    src = paths.boardview_out(B) / f"{B}.brd"
    if src.exists() and src.read_bytes() != brd.read_bytes():
        bad(f"{B}.brd differs from the built board's {paths.rel(src)} (site_data.py --only boardview)")
    rb, errs = boardview.read_brd(brd)
    for e in errs[:5]:
        bad(f"{B}.brd: {e}")
    parts, pads, nets, vias = data["parts"], data["pads"], data["nets"], data["vias"]
    by_part = [[] for _ in parts]
    for pd in pads:
        if not (0 <= pd[0] < len(parts)):
            bad(f"pad {pd[1]} of no part ({pd[0]})")
            continue
        by_part[pd[0]].append(pd)
        if not (-1 <= pd[11] < len(nets)):
            bad(f"{parts[pd[0]]['ref']}.{pd[1]}: net index {pd[11]} outside the {len(nets)} nets")
    for v in vias:
        if not (-1 <= v[4] < len(nets)):
            bad(f"via at {v[0]}, {v[1]}: net index {v[4]} outside the nets")
    if len(parts) != len(rb["parts"]) or len(pads) != len(rb["pins"]):
        bad(f"{len(parts)} parts / {len(pads)} pins in the JSON, {len(rb['parts'])} / {len(rb['pins'])} in the .brd")
    ox, oy = data["origin_brd_mm"]
    prev, wrong, worst = 0, 0, 0.0
    for k, (pt, rp) in enumerate(zip(parts, rb["parts"])):
        mine, theirs = by_part[k], rb["pins"][prev:rp["end"]]
        prev = rp["end"]
        if pt["ref"] != rp["ref"] or pt["side"] != rp["side"] or len(mine) != len(theirs):
            bad(f"part {k + 1}: {pt['ref']} ({pt['side']}, {len(mine)} pins) in the JSON, {rp['ref']} ({rp['side']}, "
                f"{len(theirs)} pins) in the .brd")
            continue
        for pd, q in zip(mine, theirs):
            net = nets[pd[11]] if pd[11] >= 0 else ""
            x, y = (pd[2] - ox) / boardview.MIL, (oy - pd[3]) / boardview.MIL
            e = math.hypot(x - q["x"], y - q["y"])
            worst = max(worst, e)
            if boardview.brd_net(net) != q["net"] or e > 1.0:
                wrong += 1
                if wrong <= 5:
                    bad(f"{pt['ref']}.{pd[1]}: net {boardview.brd_net(net)} at ({x:.1f}, {y:.1f}) mil in the JSON, "
                        f"{q['net']} at ({q['x']}, {q['y']}) in the .brd")
    brd_nets = {q["net"] for q in rb["pins"]} - {boardview.NC_NET}
    json_nets = {boardview.brd_net(nets[pd[11]]) for pd in pads if pd[11] >= 0}
    for n in sorted(brd_nets ^ json_nets, key=boardview.natkey)[:5]:
        bad(f"net {n} only in the {'.brd' if n in brd_nets else 'JSON'}")
    want = {"parts": len(parts), "pins": len(pads), "nets": len(nets), "vias": len(vias)}
    if data.get("counts") != want:
        bad(f"counts {data.get('counts')} != the lists' {want}")
    return {"parts": len(rb["parts"]), "pins": len(rb["pins"]), "pad_nets": len(brd_nets), "nets": len(nets),
            "vias": len(vias), "worst_mil": round(worst, 3), "json_bytes": j.stat().st_size,
            "problems": len(problems) - n0}
