"""draw.py BOARD [--drc] [--work NAME] -- turn the decision files into the KiCad project, exactly as written.
(--work NAME: a private build in work/<B>/drafts/NAME, so parallel drafters do not overwrite each other.)

  1. load and check the decision files (tools/decisions.py) -> problems are listed, never fixed
  2. write work/<B>/plan.json (mm, KiCad page coordinates) and <board folder>/<B>.kicad_pro (the board folder:
     tools/paths.py board_out, e.g. output/camera/<model>/<revision>/ or output/sensor/<name>/; rules from board.yaml;
     the other top-level keys of an existing project file are kept, e.g. the schematic settings of tools/sch.py)
  3. KiCad's Python builds <board folder>/<B>.kicad_pcb from the plan (tools/kicad_build.py; every zone gets a fixed UUID,
     uuid5 of the board name + zone id, so KiCad's equal-priority tie-break fills alike on every rebuild;
     --uuid-invert, a test with --work only: every zone UUID inverted = every tie the other way); its title
     block (KiCad's page frame) is the board's schematic root title block, company = the owner (title_block_plan)
  4. KiCad's Python reads the board back (tools/kicad_readback.py) -> work/<B>/readback.json for view.py,
     and every pad / track end / via is compared with the plan (any difference is reported; the title block too,
     in the board object and in the saved file)
  5. zones (if any): kicad-cli fills them with the project's rules (incl. <B>.kicad_dru from rules.yaml) and saves
     the board; the fills are read back from the saved file into readback.json
  6. --drc: kicad-cli DRC on the board, summarised (report in work/<B>/drc.json)
  7. the layer photos as locked images on user layers + layer presets (kicad_photos.py; not with --work /
     --no-photos): a viewing aid for comparing in KiCad, never plotted
Exit code 0 even with problems: they are reported for the agent to decide.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import shutil
import subprocess
import sys
from collections import Counter
from pathlib import Path

import decisions
import fa
import paths

KPY = paths.KICAD_PY        # KiCad's Python (pcbnew): Windows bin\python.exe, Linux the system python3
KCLI = paths.KICAD_CLI
TOOLS = Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--drc", action="store_true")
    ap.add_argument("--keep", action="store_true", help="selftest: keep its build (removed once the readback passes)")
    ap.add_argument("--no-fill", action="store_true", help="do not fill zones while building")
    ap.add_argument("--no-photos", action="store_true",
                    help="do not put the layer photos (user layers, viewing aid) and layer presets into the build")
    ap.add_argument("--work", metavar="NAME",
                    help="private build: everything (plan, board, readback, DRC) goes to work/<B>/drafts/NAME "
                         "instead of work/<B> and the board folder (tools/paths.py board_out); view.py / items.py "
                         "take the same --work NAME")
    ap.add_argument("--variant", metavar="NAME",
                    help="fab variant (step 9): decisions/variants/NAME.yaml applied to the decisions; the build goes "
                         "to <board folder>/NAME/ (tools/paths.py variant_out; work files in work/<B>/variants/NAME); "
                         "photos / presets as the faithful build; "
                         "with --work NAME2 a private build of the variant in work/<B>/drafts/NAME2")
    ap.add_argument("--uuid-invert", action="store_true",
                    help="test aid, with --work only: every zone UUID bit-inverted, so every equal-priority tie goes "
                         "the other way; samecopper against a normal build lists any fill that depends on a tie")
    a = ap.parse_args()
    if a.uuid_invert and not a.work:
        fa.die("--uuid-invert is a test build: use it with --work NAME only")
    D = decisions.Design(a.board)
    if a.variant:
        import variants
        variants.apply(D, a.variant)
    b = D.b
    mpu = b.mm_per_unit
    BD = D.board
    if not BD:
        fa.die("decisions/board.yaml is missing")
    org = [D.L(v) for v in BD["kicad_origin"]]

    def mm(v):
        return D.L(v) * mpu

    def P(xy):  # board units -> KiCad page mm
        return [(org[0] + xy[0]) * mpu, (org[1] + xy[1]) * mpu]

    def Pl(xy):  # footprint-local units -> mm (no origin)
        return [xy[0] * mpu, xy[1] * mpu]

    def graphic_plan(g, conv, where):
        k = g["kind"]
        w = mm(g.get("w", 0))
        out = {"id": g.get("id", ""), "layer": g["layer"], "kind": k, "w": w}
        if k == "line":
            pts = [D.pt(q, where) for q in g.get("pts", [])]
            segs = []
            for i in range(len(pts) - 1):
                segs.append(dict(out, id=f"{out['id']}/{i + 1}" if len(pts) > 2 else out["id"],
                                 a=conv(pts[i]), b=conv(pts[i + 1])))
            if len(pts) < 2:
                D.problems.append(f"{where}: a line needs at least 2 points")
            return segs
        if k in ("arc", "circle"):
            c = D.pt(g["c"], where)
            r = D.L(g["r"])
            if k == "circle":
                return [dict(out, c=conv(c), r=r * mpu, fill=bool(g.get("fill")))]
            a0, a1 = math.radians(float(g["a0"])), math.radians(float(g["a1"]))
            am = (a0 + a1) / 2
            f = lambda a: conv((c[0] + r * math.cos(a), c[1] + r * math.sin(a)))
            return [dict(out, start=f(a0), mid=f(am), end=f(a1))]
        if k == "rect":
            pts = [D.pt(q, where) for q in g["pts"]]
            return [dict(out, a=conv(pts[0]), b=conv(pts[1]), fill=bool(g.get("fill")))]
        if k == "poly":
            return [dict(out, pts=[conv(D.pt(q, where)) for q in g["pts"]], fill=bool(g.get("fill", True)),
                         holes=[[conv(q) for q in h] for h in g.get("_holes") or []])]
        if k == "text":
            sz = g.get("size", [40, 40])
            return [dict(out, text=str(g["text"]), at=conv(D.pt(g["at"], where)), size=[mm(sz[0]), mm(sz[1])],
                         thick=mm(g.get("thick", 6)), rot=float(g.get("rot", 0)), mirror=bool(g.get("mirror")),
                         justify=g.get("justify", "center"))]
        D.problems.append(f"{where}: unknown kind {k!r}")
        return []

    plan = {"board": {"copper_layers": int(BD.get("copper_layers", 6)), "thickness_mm": mm(BD["thickness"]),
                      "origin_mm": P((0, 0)), "via_unconnected": BD.get("via_unconnected_layers"),
                      # solder mask (step 7): board defaults; None = not decided (KiCad's own default stays)
                      "mask_expansion": mm(BD["mask_expansion"]) if BD.get("mask_expansion") is not None else None,
                      "mask_min_web": mm(BD["mask_min_web"]) if BD.get("mask_min_web") is not None else None,
                      "via_tent": BD.get("via_tent"), "teardrops": teardrop_plan(BD.get("teardrops"), mm),
                      # land openings trimmed round tented vias: {F: r, B: r} (board Nano_PCB5070_REV_8 step 7)
                      "mask_via_trim": ({k: mm(v) for k, v in BD["mask_via_trim"].items() if k in ("F", "B")}
                                        if BD.get("mask_via_trim") else None),
                      # plane reliefs with `disc`: how far the relief keep-out overlaps the disc (default 0.5 mil, as
                      # boards Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 were built; board Compact_Pro_PN_714_REV_D: 0, so the copper disc is drawn at its decided diameter)
                      "relief_disc_overlap": (mm(BD["relief_disc_overlap"]) if BD.get("relief_disc_overlap") is not None
                                              else None),
                      # via reliefs (joins): every corner of each gap piece rounded with this radius, per copper layer
                      # (board Compact_Pro_PN_714_REV_D step 8: the original's round-ended gaps); a join's own `round` overrides it
                      "relief_round": {ln: mm(r) for ln, r in (BD.get("relief_round") or {}).items() if r},
                      # every join's spokes kept free of the neighbours' relief keep-outs too (board Compact_PN_297_REV_2 step 6c: VE029's
                      # spokes through C10.2's / C9.2's pad pockets); off by default
                      "relief_spokes_cross": bool(BD.get("relief_spokes_cross")),
                      # pad reliefs drawn by the tool (joins `spokes` on pads): {corners: square|round, round: {LAYER:
                      # r}} (board Compact_Pro_PN_714_REV_D step 8: the original's pad pockets are nearly square with round ends)
                      "relief_pads": {"corners": (BD.get("relief_pads") or {}).get("corners", "round"),
                                      "round": {ln: mm(r) for ln, r in
                                                ((BD.get("relief_pads") or {}).get("round") or {}).items() if r}},
                      # the board's mask graphics in one footprint allowing bridged mask (board Compact_Pro_PN_714_REV_D step 8: the
                      # original's shared windows join lands / traces of different nets)
                      "mask_windows_allow_bridges": bool(BD.get("mask_windows_allow_bridges"))},
            "fp_lib": a.board, "mm_per_unit": mpu, "nets": [], "outline": [], "graphics": [], "footprints": [], "tracks": [],
            "vias": [], "zones": [], "fill_zones": not a.no_fill,
            # the page frame's title block (the board editor, any plot with the frame): title_block_plan
            "title_block": title_block_plan(D, a.board, a.variant),
            # fixed zone UUIDs (kicad_build.py zone_kiid): uuid5 of the board name (a variant: the main board's) + id
            "zone_uuid": {"board": a.board, "invert": a.uuid_invert}}
    plan["nets"] = [n["net"] for n in D.nets]
    for e in D.outline:
        e = dict(e, layer="Edge.Cuts", w=e.get("w", BD.get("outline_width", 2)))
        plan["outline"] += graphic_plan(e, P, e["_where"])
    for e in D.graphics:
        plan["graphics"] += graphic_plan(e, P, e["_where"])
    # per-pad / per-via teardrop classes (teardrops/*.yaml): 'REF.NUM' or via id -> class mapping or False
    td_own = {str(e["at"]): e["teardrop"] for e in D.tdrops}
    # each footprint's link to its schematic symbol (schematic stage): KiCad's "Update PCB from Schematic" then keeps
    # the footprints without re-linking; from tools/sch_ids.py (none yet, or no schematic yet: no links)
    links, link_msg = footprint_links(a.board, [str(pt["ref"]) for pt in D.parts], D.problems)
    print(link_msg)

    # footprints
    for pt in D.parts:
        fp = D.footprints.get(pt.get("fp"))
        if fp is None:
            continue
        pads = []
        for pd in fp["pads"]:
            where = f"{fp['name']} pad {pd.get('num')}"
            size = [D.L(pd["size"][0]), D.L(pd["size"][1])] if isinstance(pd["size"], list) else [D.L(pd["size"])] * 2
            drill = None
            if pd.get("drill") is not None:
                dr = pd["drill"]
                drill = [mm(dr[0]), mm(dr[1])] if isinstance(dr, list) else [mm(dr), mm(dr)]
            if fp["type"] == "smd" and drill is None:
                attrib = "smd"
                layers = pd.get("layers") or ["F.Cu", "F.Mask", "F.Paste"]
            elif drill is not None and pd.get("plated", True):
                attrib = "pth"
                layers = pd.get("layers") or ["*.Cu", "F.Mask", "B.Mask"]
            elif drill is not None:
                attrib = "npth"
                layers = pd.get("layers") or ["*.Cu", "F.Mask", "B.Mask"]
            else:
                attrib = "smd"
                layers = pd.get("layers") or ["F.Cu", "F.Mask", "F.Paste"]
            if "*.Cu" in layers:  # all copper layers (6-layer board)
                layers = [l for l in layers if l != "*.Cu"] + decisions.COPPER
            q = {"num": str(pd["num"]), "shape": pd["shape"], "at": Pl(D.pt(pd["at"], where)),
                 "size": [size[0] * mpu, size[1] * mpu], "rot": float(pd.get("rot", 0)), "attrib": attrib,
                 "layers": layers, "drill": drill}
            if pd["shape"] == "roundrect":
                q["rr_ratio"] = D.L(pd["r"]) / min(size)
                if q["rr_ratio"] > 0.5 + 1e-9:
                    D.problems.append(f"{where}: corner radius larger than half the pad")
            if pd["shape"] == "chamfrect":
                q["chamfer_ratio"] = D.L(pd["chamfer"]) / min(size)
                bits = {"tl": 1, "tr": 2, "bl": 4, "br": 8}
                q["chamfer_corners"] = sum(bits[c] for c in pd["corners"])
                q["rr_ratio"] = D.L(pd["r"]) / min(size) if pd.get("r") is not None else 0.0  # no hidden KiCad default
                if q["chamfer_ratio"] > 0.5 + 1e-9:
                    D.problems.append(f"{where}: chamfer longer than half the pad's short side")
            if pd["shape"] == "custom":
                q["pts"] = [Pl(D.pt(v, where)) for v in pd.get("pts", [])]
            if pd.get("sizes"):  # per-copper-layer sizes (KiCad custom padstack); other layers use `size`
                q["sizes"] = {}
                for ln, sv in pd["sizes"].items():
                    sz = [D.L(sv[0]), D.L(sv[1])] if isinstance(sv, list) else [D.L(sv)] * 2
                    q["sizes"][ln] = [sz[0] * mpu, sz[1] * mpu]
                    if ln not in layers:
                        D.problems.append(f"{where}: sizes names {ln}, which is not one of the pad's layers")
            if pd.get("mask") is not None:
                q["mask"] = mm(pd["mask"])
            # the part's own value for this pad: a number (its mask expansion) or none (no opening of its own: the
            # opening is a mask graphic, e.g. trimmed round a tented via next to the land)
            mp = {str(k): v for k, v in (pt.get("mask_pads") or {}).items()}
            own = (mp[str(pd["num"])] if str(pd["num"]) in mp else  # a pad's own `mask` (land type) wins over the part's [x, y]
                   pt["mask"] if isinstance(pt.get("mask"), list) and pd.get("mask") is None else "-")
            if own is None:
                q["layers"] = [l for l in q["layers"] if not l.endswith(".Mask")]
            elif isinstance(own, list):
                # [mx, my] along the pad's own x / y axes (sensor boards, step 7: e.g. P3's openings longer at the
                # land ends than at its sides): no opening of its own; the build draws it as a mask polygon
                # ("mask xy REF.NUM"): the pad grown by min(mx, my) with round corners, plus the rest along one axis
                q["mask_xy"] = [mm(own[0]), mm(own[1])]
                q["layers"] = [l for l in q["layers"] if not l.endswith(".Mask")]
            elif own != "-":
                q["mask"] = mm(own)
            if pd.get("zone"):
                q["zone"] = pd["zone"]
            tdo = td_own.get(f'{pt["ref"]}.{pd["num"]}', "-")  # the pad's own teardrop class (teardrops/*.yaml)
            if tdo != "-":
                q["teardrops"] = False if tdo is False else teardrop_class(tdo, mm)
            pads.append(q)
        gr = []
        for g in fp.get("graphics", []) or []:
            gr += graphic_plan(g, Pl, f"{fp['name']} graphic")
        pad_nets = {}
        for pk, net in D.pad_net.items():
            r, n = pk.split(".", 1)
            if r == pt["ref"]:
                pad_nets[n] = net
        plan["footprints"].append({"ref": pt["ref"], "fp": pt["fp"], "type": fp["type"], "side": pt["side"],
                                   "at": P(pt["_at"]), "rot": float(pt["rot"]), "value": str(pt.get("value", "")),
                                   "dnp": bool(pt.get("dnp", False)),  # not fitted: KiCad's DNP flag, out of BOM / pos files
                                   # the part's fields (MPN, Manufacturer, Replacement MPN / Manufacturer, Datasheet,
                                   # Description: decisions.PART_FIELDS) and its symbol link
                                   "fields": decisions.part_fields(pt), "link": links.get(str(pt["ref"])),
                                   "pads": pads, "graphics": gr, "pad_nets": pad_nets, "model": model_plan(D, pt if pt.get("model") else fp, mm),
                                   # a part that differs from its land type gets its own library variant: its own
                                   # mask values (<fp>__<ref>) or its own 3D model (<fp>__<model>)
                                   "lib_name": (f'{pt["fp"]}__{pt["ref"]}' if pt.get("mask") is not None or pt.get("mask_pads") else
                                                f'{pt["fp"]}__{Path(str(pt["model"]["file"])).stem}'
                                                if isinstance(pt.get("model"), dict) and pt["model"].get("file") else None),
                                   # the land type's own teardrops (false: none; a mapping: one class for its pads)
                                   "teardrops": (False if fp.get("teardrops") is False else
                                                 teardrop_class(fp.get("teardrops"), mm) if fp.get("teardrops") else None),
                                   # the land type's mask expansion, or the part's own (e.g. one land type on both
                                   # sides with different openings); pads may override it with their own `mask`
                                   "mask": (None if isinstance(pt.get("mask"), list) else  # [x, y]: per pad
                                            mm(pt["mask"]) if pt.get("mask") is not None else
                                            mm(fp["mask"]) if fp.get("mask") is not None else None)})
    for t in D.tracks:
        pts = t["_pts"]
        for i in range(len(pts) - 1):
            plan["tracks"].append({"id": f"{t['id']}/{i + 1}", "layer": t["layer"], "net": t["net"],
                                   "w": mm(t["w"]), "a": P(pts[i]), "b": P(pts[i + 1])})
            pg = t.get("pour_gap")  # the pours of its own net keep this gap (gap_rules): one value, or one per segment
            if isinstance(pg, list):
                if len(pg) != len(pts) - 1:
                    print(f"PROBLEM: track {t['id']}: pour_gap has {len(pg)} values for {len(pts) - 1} segments")
                pg = pg[i] if i < len(pg) else None
            if pg is not None:
                plan["tracks"][-1]["pour_gap"] = mm(pg)
    for v in D.vias:
        span = v.get("span", ["F.Cu", "B.Cu"])
        typ = "through" if span == ["F.Cu", "B.Cu"] else ("blind" if "F.Cu" in span or "B.Cu" in span else "buried")
        tdo = td_own.get(str(v["id"]), "-")  # the via's own teardrop class (teardrops/*.yaml)
        if tdo != "-":
            tdo = False if tdo is False else teardrop_class(tdo, mm)
        plan["vias"].append({"id": v["id"], "at": P(D.pt(v["at"], v["_where"])), "drill": mm(v["drill"]),
                             "teardrops": tdo,
                             "dia": mm(v["dia"]), "span": span, "type": typ, "net": v.get("net"),
                             "tent": v.get("tent"),
                             "dia_inner": mm(v["dia_inner"]) if v.get("dia_inner") is not None else None,
                             "dia_layers": {ln: mm(d) for ln, d in (v.get("dia_layers") or {}).items()} or None})
    # designators: the parts' reference texts (labels/*.yaml); parts without an entry keep it on the Fab layer
    plan["labels"] = []
    side_of = {str(pt["ref"]): pt.get("side") for pt in D.parts}
    for e in D.labels:
        ref = str(e["ref"])
        if ref not in side_of:
            continue
        if e.get("hide"):
            plan["labels"].append({"ref": ref, "hide": True})
            continue
        if e.get("at") is None or e.get("size") is None or e.get("thick") is None:
            continue  # reported by decisions.py
        layer = e.get("layer") or ("B.SilkS" if side_of[ref] == "bottom" else "F.SilkS")
        sz = e["size"]
        plan["labels"].append({"ref": ref, "hide": False, "layer": layer, "at": P(D.pt(e["at"], e["_where"])),
                               "rot": float(e.get("rot", 0)), "size": [mm(sz[0]), mm(sz[1])],
                               "thick": mm(e["thick"]), "justify": e.get("justify", "center"),
                               "mirror": bool(e.get("mirror", layer.startswith("B.")))})
    for z in D.zones:
        layers = z.get("layers") or [z["layer"]]
        q = {"id": z["id"], "layers": layers, "pts": [P(v) for v in z["_pts"]],
             "holes": [[P(v) for v in h] for h in z["_holes"]],
             "net": z.get("net"), "priority": z.get("priority", 0), "connect": z.get("connect", "solid"),
             "keepout": z.get("keepout"), "island": z.get("island", "always"), "name": z.get("name") or z["id"],
             "smoothing": z.get("smoothing")}
        for k in ("clearance", "min_width", "thermal_gap", "thermal_spoke", "smooth_r"):
            if z.get(k) is not None:
                q[k] = mm(z[k])
        plan["zones"].append(q)
    plan["joins"] = []
    for j in D.joins:
        if not j.get("_kind"):
            continue
        q = {"id": j["id"], "kind": j["_kind"], "at": str(j["at"]), "layers": j["_layers"], "join": j["join"],
             "spokes": j["_spokes"], "angle": j.get("angle")}
        if j["_kind"] == "via":
            v = D.via_index[str(j["at"])]
            q["centre"] = P(D.pt(v["at"], v["_where"]))
            q["dia"] = mm(v["dia"])
            q["dia_inner"] = mm(v["dia_inner"]) if v.get("dia_inner") is not None else None
            q["dia_layers"] = {ln: mm(d) for ln, d in (v.get("dia_layers") or {}).items()} or None
            q["disc"] = mm(j["disc"]) if j.get("disc") is not None else None
        if j.get("gap") is not None:  # a list on a pad join: one gap per side [N, E, S, W] (square pockets)
            q["gap"] = [mm(v) for v in j["gap"]] if isinstance(j["gap"], list) else mm(j["gap"])
        if j.get("round") is not None:  # the gap pieces' corner radius (0 = KiCad's sharp sector corners)
            q["round"] = mm(j["round"])
        if j.get("spoke_w") is not None:  # one width for all spokes, or one per spoke
            sw = j["spoke_w"]
            q["spoke_w"] = [mm(v) for v in sw] if isinstance(sw, list) else mm(sw)
        if j.get("_cross"):  # the spokes (indices) kept free of the other joins' relief keep-outs (2026-12-10)
            q["cross"] = j["_cross"]
        plan["joins"].append(q)

    work = fa.work_dir(a.board, a.work)
    out = work if a.work else paths.board_out(a.board)
    if a.variant and not a.work:  # with --work: a drafter's private build of the variant
        fa.work_dir(a.board, a.variant)  # name check
        work = fa.work_dir(a.board) / "variants" / a.variant
        out = paths.variant_out(a.board, a.variant)
    work.mkdir(parents=True, exist_ok=True)
    out.mkdir(parents=True, exist_ok=True)
    if (out / "3dmodels").is_dir():  # only the models in use (no copies left from earlier builds)
        shutil.rmtree(out / "3dmodels")
    missing = set()
    for f in plan["footprints"]:  # the board folder's own models go next to the built board (3dmodels/)
        md = f.get("model")
        if md and md.get("src"):
            if not Path(md["src"]).is_file():  # manufacturer models are not in git (pcb/<board>/models/INDEX.md)
                missing.add(Path(md["src"]).name)
                continue
            (out / "3dmodels").mkdir(exist_ok=True)
            shutil.copyfile(md["src"], out / "3dmodels" / Path(md["src"]).name)
    for n in sorted(missing):
        print(f"NOTE: 3D model {n} not found: the board is built without it (see the board's models/INDEX.md)")
    # KiCad fails without a message when a footprint file's path passes Windows' 260 characters (Windows only)
    longest = max([len(str((out / f"{plan['fp_lib']}.pretty").resolve())) + 1 + len(f.get("lib_name") or f["fp"]) + 10
                   for f in plan["footprints"]] + [0])
    if paths.WINDOWS and longest > 250:
        fa.die(f"the output folder is too deep for KiCad on Windows: footprint paths reach {longest} characters "
               f"(limit ~255): use a shorter project folder or set PCB_OUTPUT_ROOT")
    (work / "plan.json").write_text(json.dumps(plan, indent=1), encoding="utf-8")
    write_project(out / f"{a.board}.kicad_pro", BD, mm)
    write_rules(out / f"{a.board}.kicad_dru", D.rules + gap_rules(plan), mm)
    excl = [{"id": e["id"], "check": e["check"], "item": str(e["item"]), "zone": e.get("zone"),
             "comment": f'{e["id"]}: {e.get("note", "")}'} for e in D.exclusions]

    # report decision problems before building
    print(f"decision files: {len(D.parts)} parts, {len(D.footprints)} footprints, {len(D.nets)} nets, "
          f"{len(D.tracks)} tracks, {len(D.vias)} vias, {len(D.zones)} zones, {len(D.outline)} outline items, "
          f"{len(D.graphics)} graphics, {len(D.labels)} labels")
    for msg in D.problems:
        print("PROBLEM:", msg)
    for msg in D.info:
        print("NOTE:", msg)

    pcb = out / f"{a.board}.kicad_pcb"
    r = subprocess.run([str(KPY), str(TOOLS / "kicad_build.py"), str(work / "plan.json"), str(pcb),
                        str(work / "idmap.json"), str(work / "readback.json")], capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode:
        print(r.stderr)
        fa.die("KiCad build / readback failed")
    if BD.get("stackup"):
        write_stackup(pcb, BD, mm)
    if D.zones and not a.no_fill or a.drc:
        # kicad-cli fills the zones with the project's rules (the custom rules too, which KiCad's standalone
        # Python fill ignores) and saves the board; that fill is what DRC, the Gerbers and the user see
        rep = work / "drc.json"
        rep.unlink(missing_ok=True)
        r = subprocess.run([str(KCLI), "pcb", "drc", "--format", "json", "--units", "mm", "--severity-all",
                            "--refill-zones", "--save-board", "-o", str(rep), str(pcb)], capture_output=True, text=True)
        if not rep.exists():
            print(r.stdout, r.stderr)
            fa.die("kicad-cli fill / DRC failed")
        n = fills_into_readback(pcb, work / "idmap.json", work / "readback.json", P((0, 0)), mpu)
        if D.zones:
            print(f"zone fills: kicad-cli refilled and saved the board; {n} fill pieces read back")
        rb_ = json.loads((work / "readback.json").read_text(encoding="utf-8"))
        ntd = sum(len(it["filled"]) for it in rb_["items"] if it["kind"] == "zone" and it.get("id") == "teardrop")
        if plan["board"]["teardrops"] or ntd:
            print(f"teardrops: {ntd} teardrop fill pieces (kicad-cli, from the pads' / vias' teardrop settings)")
    if excl:  # after the fill: an island's marker sits on its fill outline
        write_exclusions(out / f"{a.board}.kicad_pro", pcb, excl, work)
    nbad = compare(D, json.loads((work / "readback.json").read_text(encoding="utf-8")), links,
                   title=plan["title_block"], pcb=pcb)
    if BD.get("stackup"):  # the stack-up as the saved board has it (after kicad-cli's save)
        got = read_stackup(pcb)
        want = [(l, round(t, 6)) for l, t, *_ in stackup_items(BD, mm)]
        fin = decisions.FINISHES.get(BD.get("finish", "none"))
        wcol = stackup_colour_map(BD, mm)
        if [(l, round(t, 6)) for l, t in got["items"]] != want or got["finish"] != fin or got["colors"] != wcol:
            print(f"READBACK: stack-up in the board {got} differs from board.yaml {want}, finish {fin}, colours {wcol}")
        else:
            print(f"stack-up: {len(want)} layers, {sum(t for l, t in want if not l.endswith('Mask')):.3f} mm "
                  f"(copper + dielectric), finish {got['finish']}, colours as board.yaml "
                  f"({', '.join(f'{k} {v}' for k, v in wcol.items() if not k.startswith('dielectric ') or k == 'dielectric 1')})")
    if a.drc:
        drc(pcb, work, P((0, 0)), mpu)
    if not a.work and not a.no_photos:
        # viewing aid for the user's review (after DRC / readback, which never see them): kicad_photos.py; a
        # variant's build gets the same photos and presets (fab.py strips them from its copies)
        r = subprocess.run([sys.executable, str(TOOLS / "kicad_photos.py"), a.board] +
                           (["--variant", a.variant] if a.variant else []), capture_output=True, text=True)
        print((r.stdout.strip() or r.stderr.strip()).splitlines()[-1])
    if a.board == "selftest" and not a.work and not a.keep:
        # the self-test only checks the tools: its build is removed once it passes (the user, 2026-12-13); the
        # plan / readback / DRC stay in work/selftest; a failing build stays for inspection
        if nbad == 0:
            shutil.rmtree(out)
            print(f"selftest passed (readback 0 differences): its build {out.name}/ removed (--keep keeps it)")
        else:
            print(f"selftest FAILED ({nbad} readback differences): the build stays in {out} for inspection")


def model_plan(D, fp, mm):
    """A footprint's (or a part's own) `model` decision -> KiCad's FP_3DMODEL values (file as KiCad references it,
    offset in mm)."""
    md = fp.get("model")
    if not isinstance(md, dict) or not md.get("file"):
        return None
    f = str(md["file"])
    src = None
    if not f.startswith(fa.KICAD_3D_VAR):  # the board folder's models/: copied to <out>/3dmodels/
        src = str(fa.model_path(D.b.dir, f))
        f = "${KIPRJMOD}/3dmodels/" + Path(f).name
    off = md.get("offset") or [0, 0, 0]
    return {"file": f, "src": src, "offset": [mm(v) for v in off], "rotate": [float(v) for v in (md.get("rotate") or [0, 0, 0])],
            "scale": [float(v) for v in (md.get("scale") or [1, 1, 1])]}


LINK_PATH = re.compile(r"(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})+")


def footprint_links(board, refs, problems):
    """ref -> {path, sheetname, sheetfile} (the footprint's schematic symbol, KiCad's footprint path: the sheet path
    without the root sheet + the symbol's uuid) from tools/sch_ids.py footprint_link(board, ref); a ref it returns None
    for stays unlinked. No sch_ids.py yet: no links. Returns (links, message)."""
    try:
        import sch_ids
    except ImportError:
        return {}, "symbol links: none (no tools/sch_ids.py yet)"
    links = {}
    for r in refs:
        lk = sch_ids.footprint_link(board, r)
        if lk is None:
            continue
        if (not isinstance(lk, dict) or set(lk) != {"path", "sheetname", "sheetfile"}
                or not LINK_PATH.fullmatch(str(lk["path"]))):
            problems.append(f"sch_ids.footprint_link({board!r}, {r!r}) gave {lk!r}: want {{path: /<uuid>[/<uuid>...], "
                            f"sheetname, sheetfile}} (footprint not linked)")
            continue
        links[r] = {k: str(lk[k]) for k in ("path", "sheetname", "sheetfile")}
    msg = (f"symbol links: {len(links)} of {len(refs)} footprints linked to their schematic symbols (tools/sch_ids.py)"
           if links else "symbol links: none (tools/sch_ids.py: no schematic for this board yet)")
    return links, msg


def title_block_plan(D, B, variant=None):
    """The board file's title block (KiCad's page frame: the board editor, any PDF / SVG plot with the frame; the owner,
    2026-12-14): the values of the board's schematic root title block (decisions/schematic/schematic.yaml through
    tools/sch.py title_values, one source: title, date, rev, company = the owner's published name tools/owner.py
    unless schematic.yaml has a `company:`, comments + the original's line), so the PCB's frame reads like the
    schematic's; a variant's build names its variant in one more comment. Without schematic decisions: "<B>" and
    the owner. A line that does not fit (sch.py title_block_problems) is a PROBLEM. -> {title, [date], [rev],
    [company], comments} (kicad_readback.py reads it back in this shape)."""
    import sch  # title_values only
    f = D.dir / "schematic" / "schematic.yaml"
    top = (fa.load_yaml(f) if f.is_file() else None) or {}
    v = sch.title_values(top, top.get("title") or top.get("root_title") or B)
    if variant:
        v["comments"] = (v["comments"] + [f"Fab variant {variant} (decisions/variants/{variant}.yaml)"])[:9]
    for m in sch.title_block_problems(v):   # it must fit KiCad's title block, as every schematic sheet's
        D.problems.append(f"board file: {m}")
    return v


def read_title_block(pcb):
    """The saved board file's title block in title_block_plan's shape (None: the file has none)."""
    text = Path(pcb).read_text(encoding="utf-8")
    k = text.find("\n\t(title_block\n")
    if k < 0:
        return None
    e = text.index("\n\t)\n", k) + 3
    node = sexpr(text[k:e])[0]
    v, com = {}, {}
    for x in node[1:]:
        if x[0] == "comment":
            com[int(x[1])] = x[2]
        elif x[0] in ("title", "date", "rev", "company"):
            v[x[0]] = x[1]
    v["comments"] = [com.get(i, "") for i in range(1, max(com, default=0) + 1)]
    return v


def via_dia(v, ln):
    """A via's decided pad diameter on copper layer ln: dia_layers, else dia_inner on inner layers, else dia."""
    if ln in (v.get("dia_layers") or {}):
        return v["dia_layers"][ln]
    return v["dia"] if ln in ("F.Cu", "B.Cu") or v.get("dia_inner") is None else v["dia_inner"]


def compare(D, rb, links=None, title=None, pcb=None):
    """Every pad / via / track end in the board must be where the decision files put it. title: the planned title
    block (title_block_plan), checked in the readback (the board object kicad_build.py saved) and in the saved file
    pcb (after kicad-cli's fill / save)."""
    tol = 1e-4  # board units
    worst = 0.0
    bad = []
    mm = lambda v: D.L(v) * D.b.mm_per_unit
    for it in rb["items"]:  # 3D models as decided
        if it["kind"] != "footprint":
            continue
        pt = next((q for q in D.parts if q.get("ref") == it["ref"]), None)
        if pt is not None and "fields" in it:  # value, fields (hidden) and symbol link as decided
            if it.get("value") != str(pt.get("value", "")):
                bad.append(f"{it['ref']}: value {it.get('value')!r} in the board, decisions {str(pt.get('value', ''))!r}")
            want_f = decisions.part_fields(pt)
            if it["fields"] != want_f:
                bad.append(f"{it['ref']}: fields {it['fields']} in the board, decisions {want_f}")
            if it.get("fields_shown"):
                bad.append(f"{it['ref']}: fields {', '.join(it['fields_shown'])} shown in the board (decided hidden)")
            want_l = (links or {}).get(str(pt["ref"])) or {"path": "", "sheetname": "", "sheetfile": ""}
            got_l = {k: it.get(k, "") for k in ("path", "sheetname", "sheetfile")}
            if got_l != want_l:
                bad.append(f"{it['ref']}: symbol link {got_l} in the board, {want_l} from tools/sch_ids.py")
        exp = (model_plan(D, pt if pt.get("model") else D.footprints.get(pt["fp"], {}), mm) if pt else None)
        got_m = it.get("models", [])
        if exp is None and got_m:
            bad.append(f"{it['ref']}: has a 3D model, none decided")
        elif exp is not None:
            ok = len(got_m) == 1 and got_m[0]["file"] == exp["file"] and all(
                abs(a - b) < 1e-6 for k in ("offset", "rotate", "scale") for a, b in zip(got_m[0][k], exp[k]))
            if not ok:
                bad.append(f"{it['ref']}: 3D model {got_m} differs from the decision {exp}")
    got = {}
    for it in rb["items"]:
        if it["kind"] == "pad":
            got.setdefault(f"{it['ref']}.{it['pad']}", []).append(it)
    for key, poss in D.pad_index.items():
        items = got.get(key, [])
        if len(items) < len(poss):  # KiCad keeps no number on NPTH pads: add the part's unnumbered pads (G5: an
            # unplated hole with SMD lands of the same number, S304_Nano_27FPS H3-H5)
            items = items + [it for it in got.get(key.split(".", 1)[0] + ".", []) if it["attrib"] == "npth"]
        if len(items) != len(poss):
            bad.append(f"pad {key}: {len(poss)} in decisions, {len(items)} in the board")
            continue
        for pos in poss:
            d = min(math.hypot(pos[0] - it["at"][0], pos[1] - it["at"][1]) for it in items)
            worst = max(worst, d)
            if d > tol:
                bad.append(f"pad {key}: board position differs by {d:.4f} {D.b.units}")
        want_net = D.pad_net.get(key, "")
        for it in items:
            if it["net"] != want_net:
                bad.append(f"pad {key}: net in board {it['net']!r}, decisions {want_net!r}")
    for it in rb["items"]:  # plated pads whose copper KiCad removed on unconnected inner layers
        if it["kind"] == "pad" and it.get("attrib") == "pth" and "flashed" in it:
            dec = [l for l in it["layers"] if l.endswith(".Cu")]
            if set(dec) != set(it["flashed"]):
                print(f"NOTE: pad {it['ref']}.{it['pad']}: copper on {', '.join(it['flashed'])}; decided "
                      f"{', '.join(dec)} (an unconnected layer's pad copper is removed until a zone / track joins it)")
    vias = {it["id"]: it for it in rb["items"] if it["kind"] == "via"}
    for v in D.vias:
        it = vias.get(v["id"])
        if not it:
            bad.append(f"via {v['id']} missing in the board")
            continue
        at = D.pt(v["at"], v["_where"])
        d = math.hypot(at[0] - it["at"][0], at[1] - it["at"][1])
        worst = max(worst, d)
        if d > tol:
            bad.append(f"via {v['id']}: position differs by {d:.4f}")
        for ln, got in (it.get("dia_by_layer") or {}).items():  # pad size per copper layer (via padstack)
            want = D.L(via_dia(v, ln))
            if abs(got - want) > 1e-3:
                bad.append(f"via {v['id']}: pad d {got:.3f} on {ln}, decided {want:.3f}")
    segs = {it["id"]: it for it in rb["items"] if it["kind"] == "track"}
    for t in D.tracks:
        for i in range(len(t["_pts"]) - 1):
            it = segs.get(f"{t['id']}/{i + 1}")
            if not it:
                bad.append(f"track {t['id']} segment {i + 1} missing in the board")
                continue
            for want, have in ((t["_pts"][i], it["a"]), (t["_pts"][i + 1], it["b"])):
                d = math.hypot(want[0] - have[0], want[1] - have[1])
                worst = max(worst, d)
                if d > tol:
                    bad.append(f"track {t['id']}/{i + 1}: end differs by {d:.4f}")
    zb = {}
    for it in rb["items"]:
        if it["kind"] == "zone":
            zb.setdefault((it["id"], it["layer"]), it)
    for z in D.zones:
        for ln in z.get("layers") or [z["layer"]]:
            it = zb.get((z["id"], ln))
            if not it:
                bad.append(f"zone {z['id']} on {ln} missing in the board")
                continue
            want = z["_pts"]
            have = it["outline"]
            if len(have) != len(want):
                bad.append(f"zone {z['id']} on {ln}: {len(want)} outline points in decisions, {len(have)} in the board")
            else:
                d = max(math.hypot(w[0] - h[0], w[1] - h[1]) for w, h in zip(want, have))
                worst = max(worst, d)
                if d > tol:
                    bad.append(f"zone {z['id']} on {ln}: outline differs by {d:.4f}")
            if (it.get("net") or None) != (z.get("net") or None) and not z.get("keepout"):
                bad.append(f"zone {z['id']} on {ln}: net in board {it.get('net')!r}, decisions {z.get('net')!r}")
            if not z.get("keepout") and not it.get("filled"):
                print(f"NOTE: zone {z['id']} on {ln} has no fill")
    # labels (designators): layer, printed or not, position, angle, size, stroke
    lab = {it["ref"]: it for it in rb["items"] if it["kind"] == "label"}
    side_of = {str(pt["ref"]): pt.get("side") for pt in D.parts}
    for e in D.labels:
        ref = str(e["ref"])
        it = lab.get(ref)
        if ref not in side_of:
            continue
        if not it:
            bad.append(f"label {ref}: no reference text in the board")
            continue
        printed = it["visible"] and it["layer"].endswith("SilkS")
        if e.get("hide"):
            if printed:
                bad.append(f"label {ref}: hidden in decisions, printed on {it['layer']} in the board")
            continue
        if e.get("at") is None or e.get("size") is None or e.get("thick") is None:
            continue
        layer = e.get("layer") or ("B.SilkS" if side_of[ref] == "bottom" else "F.SilkS")
        if it["layer"] != layer or not it["visible"]:
            bad.append(f"label {ref}: on {it['layer']} (visible {it['visible']}) in the board, decisions {layer}")
        at = D.pt(e["at"], e["_where"])
        d = math.hypot(at[0] - it["at"][0], at[1] - it["at"][1])
        worst = max(worst, d)
        if d > tol:
            bad.append(f"label {ref}: position differs by {d:.4f}")
        da = (float(e.get("rot", 0)) - it["rot"] + 180) % 360 - 180
        if abs(da) > 0.01:
            bad.append(f"label {ref}: angle {it['rot']:g} in the board, decisions {float(e.get('rot', 0)):g}")
        want = [D.L(e["size"][0]), D.L(e["size"][1]), D.L(e["thick"])]
        have = [it["size"][0], it["size"][1], it["thick"]]
        if max(abs(w - h) for w, h in zip(want, have)) > 1e-3:
            bad.append(f"label {ref}: size / stroke {have} in the board, decisions {want}")
        if bool(e.get("mirror", layer.startswith("B."))) != bool(it["mirror"]):
            bad.append(f"label {ref}: mirrored {it['mirror']} in the board")
    # via tenting: which mask layers have an opening over the via
    tent_def = D.board.get("via_tent", "both")  # KiCad's default: tented on both sides
    open_on = {"both": set(), "none": {"F.Mask", "B.Mask"}, "front": {"B.Mask"}, "back": {"F.Mask"}}
    for v in D.vias:
        it = vias.get(v["id"])
        t = v.get("tent") or tent_def
        if it is not None and t in open_on and set(it.get("mask", [])) != open_on[t]:
            bad.append(f"via {v['id']}: mask openings on {sorted(it.get('mask', []))} in the board, decisions tent {t}")
    # board graphics: every decided id is in the board
    gids = {str(it.get("id", "")) for it in rb["items"] if it["kind"] in ("graphic", "edge")}
    for g in list(D.graphics):
        gid = str(g["id"])
        if gid not in gids and not any(x.startswith(gid + "/") for x in gids):
            bad.append(f"graphic {gid} missing in the board")
    if title is not None:  # the page frame's title block, as planned
        for where, got in (("board object", rb.get("title_block")),
                           ("saved file", read_title_block(pcb) if pcb else title)):
            if got != title:
                bad.append(f"title block in the {where} {got}, planned {title}")
    n_rel = sum(1 for it in rb["items"] if it["kind"] == "zone" and str(it["id"]).startswith("relief "))
    if D.joins:
        print(f"joins: {len(D.joins)} entries; {n_rel} relief keep-out pieces drawn")
    print(f"readback check: {len(bad)} differences (largest position difference {worst:.6f} {D.b.units})")
    for m in bad:
        print("READBACK:", m)
    return len(bad)


def drc(pcb, work, org_mm=(0.0, 0.0), mpu=1.0):
    rep = work / "drc.json"
    # --all-track-errors: every clearance pair (without it KiCad reports one error per track segment, and which
    # one varies from run to run; found by drafter la in step 8a)
    r = subprocess.run([str(KCLI), "pcb", "drc", "--format", "json", "--units", "mm", "--severity-all",
                        "--all-track-errors", "--refill-zones", "-o", str(rep), str(pcb)], capture_output=True, text=True)
    if not rep.exists():
        print(r.stdout, r.stderr)
        return
    d = json.loads(rep.read_text(encoding="utf-8"))
    c = Counter()
    ex = [v for v in d.get("violations", []) + d.get("unconnected_items", []) if v.get("excluded")]
    for v in d.get("violations", []):
        if not v.get("excluded"):
            c[(v["severity"], v["type"])] += 1
    print(f"DRC: {sum(c.values())} violations, "
          f"{sum(1 for v in d.get('unconnected_items', []) if not v.get('excluded'))} unconnected"
          f"{f' ({len(ex)} more excluded as decided, exclusions/*.yaml)' if ex else ''}")
    for (sev, typ), n in sorted(c.items()):
        print(f"  {sev:8s} {typ:30s} {n}")
    for v in ex:
        print(f"  excluded {v['type']}: {v.get('comment', '')[:100]}")
    # every error, with positions in board units (drc.json has page mm)
    def bu(pos):
        return f"({(pos['x'] - org_mm[0]) / mpu:.1f}, {(pos['y'] - org_mm[1]) / mpu:.1f})"
    for v in d.get("violations", []):
        if v["severity"] != "error" or v.get("excluded"):  # excluded ones are listed above
            continue
        its = " ; ".join(f"{i['description']} @{bu(i['pos'])}" for i in v.get("items", []))
        print(f"  ERROR {v['type']}: {v['description']} | {its}")


def write_project(path, BD, mm):
    R = BD.get("rules", {})
    NC = BD.get("netclass_default", {})

    def g(dct, k, default):
        return mm(dct[k]) if k in dct else default

    proj = {
        "board": {"design_settings": {
            "defaults": {"board_outline_line_width": g(BD, "outline_width", 0.05)},
            "rules": {
                "min_clearance": g(R, "clearance", 0.127),
                "min_connection": g(R, "min_connection", 0.0),  # copper connection width (necks), DRC only
                "min_track_width": g(R, "min_track", 0.1016),
                "min_via_diameter": g(R, "min_via_dia", 0.4064),
                "min_through_hole_diameter": g(R, "min_hole", 0.2032),
                "min_via_annular_width": g(R, "min_annular", 0.1016),
                "min_copper_edge_clearance": g(R, "edge_clearance", 0.2),
                "min_hole_to_hole": g(R, "hole_to_hole", 0.25),
                "min_hole_clearance": g(R, "hole_clearance", 0.127),
                "min_silk_clearance": g(R, "silk_clearance", 0.0),
                "min_text_height": g(R, "min_text_height", 0.8),
                "min_text_thickness": g(R, "min_text_thick", 0.08),
                "solder_mask_to_copper_clearance": g(R, "mask_to_copper", 0.0),
                "allow_blind_buried_vias": bool(R.get("blind_buried", False)),
                "allow_microvias": bool(R.get("microvias", False)),
                "max_error": 0.001,
            },
            "teardrop_options": [{"td_onpthpad": bool(BD.get("teardrops")), "td_onsmdpad": bool(BD.get("teardrops")),
                                  "td_onvia": bool(BD.get("teardrops")), "td_ontrackend": False,
                                  "td_onroundshapesonly": False}],
            # the same sizes for KiCad's own teardrop tool (the build sets them on every pad / via)
            "teardrop_parameters": teardrop_project(teardrop_plan(BD.get("teardrops"), mm)),
        }},
        "meta": {"filename": path.name, "version": 1},
        "net_settings": {"classes": [{
            "name": "Default", "priority": 2147483647,
            "clearance": g(NC, "clearance", 0.127), "track_width": g(NC, "track", 0.1016),
            "via_diameter": g(NC, "via_dia", 0.4064), "via_drill": g(NC, "via_drill", 0.2032),
            "microvia_diameter": g(NC, "via_dia", 0.4064), "microvia_drill": g(NC, "via_drill", 0.2032),
            "diff_pair_gap": 0.127, "diff_pair_via_gap": 0.127, "diff_pair_width": 0.1016,
            "wire_width": 6, "bus_width": 12, "line_style": 0,
            "pcb_color": "rgba(0, 0, 0, 0.000)", "schematic_color": "rgba(0, 0, 0, 0.000)"}],
            "meta": {"version": 4}, "net_colors": None, "netclass_assignments": None, "netclass_patterns": []},
    }
    # merge: the keys above are the PCB build's (written fresh); every other top-level key of an existing project
    # file is kept, e.g. `schematic` (tools/sch.py's intersheet reference settings), `erc`, `text_variables`
    old = {}
    if path.is_file():
        try:
            old = json.loads(path.read_text(encoding="utf-8-sig"))
        except ValueError:
            print(f"NOTE: {path.name} was not valid JSON: written from scratch")
    if isinstance(old, dict):
        proj.update({k: v for k, v in old.items() if k not in proj})
    path.write_text(json.dumps(proj, indent=2), encoding="utf-8")


MASK_ALPHA = "D4"   # KiCad's default solder-mask opacity (212 / 255 = 0.83, as its named mask colours)
BOARD_COLOR = "FR4 natural"   # the dielectrics' colour without board.yaml render_colors (KiCad's default)


def mask_color(c) -> str:
    """A board.yaml mask `color`: a KiCad colour name (Green, Blue, ...) as it is, or a measured `#RRGGBB` as KiCad's
    custom stack-up colour `#RRGGBBAA` with the default mask opacity (`#RRGGBBAA` given = taken as it is)."""
    c = str(c)
    import re
    if re.fullmatch(r"#[0-9A-Fa-f]{6}", c):
        return c.upper() + MASK_ALPHA
    return c.upper() if re.fullmatch(r"#[0-9A-Fa-f]{8}", c) else c


def opaque_color(c) -> str:
    """A board.yaml `render_colors` dielectric / silk colour: a KiCad colour name as it is, `#RRGGBB` opaque
    (`#RRGGBBFF`), `#RRGGBBAA` as it is."""
    c = str(c)
    import re
    if re.fullmatch(r"#[0-9A-Fa-f]{6}", c):
        return c.upper() + "FF"
    return c.upper() if re.fullmatch(r"#[0-9A-Fa-f]{8}", c) else c


def stackup_colours(BD, render=True) -> dict:
    """The stack-up's colours: {"F.Mask", "B.Mask", "dielectric", "silk"} (None: no colour written).
    render=True (the board files: KiCad's 3D view, kicad-cli renders, GLB): a mask's `render_color` and board.yaml
    `render_colors` {dielectric, silk} where given (docs/METHOD.md step 9, "Render colours": solved so that KiCad's
    raytraced render shows the chosen look), else the values below. render=False (fab.py's fab copies: the Gerber job
    file and the STEP print them): the measured mask `color` (mask_color), BOARD_COLOR and `silk_color`."""
    rc = (BD.get("render_colors") or {}) if render else {}
    out = {}
    for e in BD.get("stackup") or []:
        if e.get("layer") in ("F.Mask", "B.Mask"):
            c = (e.get("render_color") if render else None) or e.get("color")
            out[e["layer"]] = mask_color(c) if c else None
    out["dielectric"] = opaque_color(rc["dielectric"]) if rc.get("dielectric") else BOARD_COLOR
    s = rc.get("silk") or BD.get("silk_color")
    out["silk"] = opaque_color(s) if s else None
    return out


def stackup_items(BD, mm, render=True):
    """board.yaml `stackup` -> [(KiCad layer name, thickness mm, type, extra s-expression lines)], top to bottom;
    the colours: stackup_colours(BD, render)."""
    out, nd = [], 0
    side = {"F.Mask": "Top Solder Mask", "B.Mask": "Bottom Solder Mask"}
    col = stackup_colours(BD, render)
    for e in BD["stackup"]:
        t = mm(e["thickness"])
        if "dielectric" in e:
            nd += 1
            ex = [f'(color "{col["dielectric"]}")', f'(thickness {t:.6g})', f'(material "{e.get("material", "FR4")}")',
                  f'(epsilon_r {float(e.get("er", 4.5)):g})', f'(loss_tangent {float(e.get("loss", 0.02)):g})']
            out.append((f"dielectric {nd}", t, e["dielectric"], ex))
        elif e["layer"] in side:
            ex = ([f'(color "{col[e["layer"]]}")'] if col.get(e["layer"]) else []) + [f"(thickness {t:.6g})"]
            out.append((e["layer"], t, side[e["layer"]], ex))
        else:
            out.append((e["layer"], t, "copper", [f"(thickness {t:.6g})"]))
    return out


def stackup_colour_map(BD, mm, render=True) -> dict:
    """{stack-up layer name (F.SilkS, F.Mask, dielectric 1, ...): colour} as write_stackup writes them."""
    import re
    col = stackup_colours(BD, render)
    out = {"F.SilkS": col["silk"], "B.SilkS": col["silk"]} if col["silk"] else {}
    for name, _t, _typ, ex in stackup_items(BD, mm, render):
        for x in ex:
            m = re.fullmatch(r'\(color "([^"]*)"\)', x)
            if m:
                out[name] = m.group(1)
    return out


def set_stackup_colours(text, colours) -> str:
    """A board file's text with its stack-up colours set to `colours` ({layer name: colour}, stackup_colour_map):
    only the (color ...) line of each named stack-up layer changes, and every named layer must have one (fab.py: the
    fab copies get the measured colours back)."""
    import re
    m = re.search(r"\n\t\t\(stackup\n(.*?)\n\t\t\)\n", text, re.S)
    if not m:
        raise ValueError("no stack-up in the board")
    done = set()

    def one(lm):
        name = lm.group(1)
        if name not in colours:
            return lm.group(0)
        body, n = re.subn(r'\(color "[^"]*"\)', lambda _: f'(color "{colours[name]}")', lm.group(2))
        if n == 1:
            done.add(name)
        return f'(layer "{name}"\n{body}\n\t\t\t)'
    block = re.sub(r'\(layer "([^"]+)"\n(.*?)\n\t\t\t\)', one, m.group(1), flags=re.S)
    if set(colours) - done:
        raise ValueError(f"stack-up layers without one colour line: {sorted(set(colours) - done)}")
    return text[:m.start(1)] + block + text[m.end(1):]


def write_stackup(pcb, BD, mm, finish=None):
    """The stack-up (board.yaml) into the board file's setup, as KiCad writes it (Board Setup > Physical Stackup;
    the Gerber job file takes it from there; the colours: stackup_colours(BD), the render colours where given).
    `finish`: a decisions.FINISHES key (default board.yaml `finish`)."""
    import re
    text = pcb.read_text(encoding="utf-8")
    text = re.sub(r"\n\t\t\(stackup\n.*?\n\t\t\)(?=\n)", "", text, count=1, flags=re.S)
    silk = stackup_colours(BD)["silk"]
    L = ['\t\t(stackup', '\t\t\t(layer "F.SilkS"', '\t\t\t\t(type "Top Silk Screen")']
    L += ([f'\t\t\t\t(color "{silk}")'] if silk else []) + ['\t\t\t)']
    L += ['\t\t\t(layer "F.Paste"', '\t\t\t\t(type "Top Solder Paste")', '\t\t\t)']
    for name, t, typ, ex in stackup_items(BD, mm):
        L += [f'\t\t\t(layer "{name}"', f'\t\t\t\t(type "{typ}")'] + [f"\t\t\t\t{x}" for x in ex] + ["\t\t\t)"]
    L += ['\t\t\t(layer "B.Paste"', '\t\t\t\t(type "Bottom Solder Paste")', '\t\t\t)']
    L += ['\t\t\t(layer "B.SilkS"', '\t\t\t\t(type "Bottom Silk Screen")']
    L += ([f'\t\t\t\t(color "{silk}")'] if silk else []) + ['\t\t\t)']
    fin = decisions.FINISHES[finish or BD.get("finish", "none")]
    L += [f'\t\t\t(copper_finish "{fin}")', "\t\t\t(dielectric_constraints no)", "\t\t)"]
    k = text.index("\n\t(setup\n") + len("\n\t(setup\n")
    text = text[:k] + "\n".join(L) + "\n" + text[k:]
    tmp = pcb.with_suffix(".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(pcb)


def read_stackup(pcb):
    """The board file's stack-up: [(layer, thickness mm)] (silk / paste have none), the finish and the colours
    {layer: colour}."""
    import re
    text = pcb.read_text(encoding="utf-8")
    m = re.search(r"\n\t\t\(stackup\n(.*?)\n\t\t\)\n", text, re.S)
    if not m:
        return {"items": [], "finish": None, "colors": {}}
    items, colors = [], {}
    for lm in re.finditer(r'\(layer "([^"]+)"\n(.*?)\n\t\t\t\)', m.group(1), re.S):
        t = re.search(r"\(thickness ([0-9.eE+-]+)\)", lm.group(2))
        if t:
            items.append((lm.group(1), float(t.group(1))))
        c = re.search(r'\(color "([^"]*)"\)', lm.group(2))
        if c:
            colors[lm.group(1)] = c.group(1)
    f = re.search(r'\(copper_finish "([^"]*)"\)', m.group(1))
    return {"items": items, "finish": f.group(1) if f else None, "colors": colors}


TD_DEFAULT = {"length_ratio": 0.5, "width_ratio": 1.0, "max_length": "1mm", "max_width": "2mm", "curved": False,
              "filter_ratio": 0.9, "two_segments": True, "prefer_zone": True}  # KiCad 10's own defaults


def teardrop_class(c, mm):
    """One teardrop class (board.yaml / footprint `teardrops`) -> plan values (mm); KiCad's defaults fill gaps."""
    c = dict(TD_DEFAULT, **{k: v for k, v in (c or {}).items() if k != "note"})
    return {"length_ratio": float(c["length_ratio"]), "width_ratio": float(c["width_ratio"]),
            "max_length": mm(c["max_length"]), "max_width": mm(c["max_width"]), "curved": bool(c["curved"]),
            "filter_ratio": float(c["filter_ratio"]), "two_segments": bool(c["two_segments"]),
            "prefer_zone": bool(c["prefer_zone"])}


def teardrop_plan(td, mm):
    """board.yaml `teardrops` -> {via, round, rect}: a class each (None = no teardrops there), or None."""
    if not td:
        return None
    if td is True:
        return {k: teardrop_class({}, mm) for k in ("via", "round", "rect")}
    return {k: (None if td.get(k) is False else teardrop_class(td.get(k), mm)) for k in ("via", "round", "rect")}


def teardrop_project(tp):
    out = []
    for name, k in (("td_round_shape", "round"), ("td_rect_shape", "rect"), ("td_track_end", None)):
        c = (tp or {}).get(k) or teardrop_class({}, lambda v: float(str(v)[:-2]) if str(v).endswith("mm") else v)
        out.append({"td_allow_use_two_tracks": c["two_segments"], "td_curve_segcount": 1 if c["curved"] else 0,
                    "td_height_ratio": c["width_ratio"], "td_length_ratio": c["length_ratio"],
                    "td_maxheight": c["max_width"], "td_maxlen": c["max_length"],
                    "td_on_pad_in_zone": not c["prefer_zone"], "td_target_name": name,
                    "td_width_to_size_filter_ratio": c["filter_ratio"]})
    return out


def write_exclusions(pro_path, pcb, excl, work):
    """Decided exclusions (exclusions/*.yaml) -> KiCad's drc_exclusions in the project file. KiCad keys a marker
    'check|x|y|main uuid|aux uuid' (nm), x / y its position: a dangling via at the via, a dangling track at its loose
    end (both ends are written: the other key matches nothing), an isolated fill island at its outline's first point
    (every island of the zone is written), a starved thermal (zone, pad) at the pad, with the layer name as a 6th field
    (KiCad 10; found by testing key variants on the built board). The uuids and positions come from
    the saved, filled board (kicad_markers.py); `draw.py --drc` lists each exclusion KiCad applied."""
    dump = work / "markers.json"
    r = subprocess.run([str(KPY), str(TOOLS / "kicad_markers.py"), str(pcb), str(dump)], capture_output=True, text=True)
    if r.returncode:
        print(r.stdout, r.stderr)
        fa.die("kicad_markers.py failed")
    m = json.loads(dump.read_text(encoding="utf-8"))
    byname = {}
    for u, n in json.loads((work / "idmap.json").read_text(encoding="utf-8")).items():
        byname.setdefault(n, []).append(u)

    def one(name, kind):
        us = [u for u in byname.get(str(name), []) if u in m[kind]]
        return us[0] if len(us) == 1 else None

    nil = "00000000-0000-0000-0000-000000000000"
    padpos = {pu: (px, py) for pu, px, py in m["pads"].values()}
    rep = work / "drc.json"  # the fill run's report (unconnected_items exclusions)
    unc = json.loads(rep.read_text(encoding="utf-8")).get("unconnected_items", []) if rep.exists() else []
    keys = []
    for e in excl:
        c, it, ks = e["check"], e["item"], []
        if c == "via_dangling" and one(it, "vias"):
            u = one(it, "vias")
            ks = [(*m["vias"][u], u, nil)]
        elif c == "track_dangling" and one(it, "tracks"):
            u = one(it, "tracks")
            ks = [(x, y, u, nil) for x, y in m["tracks"][u]]
        elif c == "isolated_copper" and one(it, "zones"):
            u = one(it, "zones")
            ks = [(x, y, u, nil) for pts in m["zones"][u]["first"].values() for x, y in pts]
        elif c == "starved_thermal" and it in m["pads"] and one(e.get("zone"), "zones"):
            pu, px, py = m["pads"][it]
            zu = one(e["zone"], "zones")
            ks = [(px, py, zu, f"{pu}|{ln}") for ln in m["zones"][zu]["first"]]
        elif c == "unconnected_items":
            # KiCad pairs the two nearest items of two unjoined pieces and puts the marker on one item's anchor: the
            # pair comes from the fill run's report (drc.json); every anchor (pad centre, via, track ends, the
            # report's item positions) is written in both orders: the other keys match nothing
            mine = set(byname.get(it, [])) | {u for n, us in byname.items() if n.startswith(it + "/") for u in us}
            if it in m["pads"]:  # a pad: also the track segments ending on its centre (KiCad pairs those)
                pu, px, py = m["pads"][it]
                mine.add(pu)
                mine |= {u for u, ends in m["tracks"].items()
                         if any(abs(x - px) <= 1000 and abs(y - py) <= 1000 for x, y in ends)}
            for v in unc:
                its = v.get("items", [])
                us = [i.get("uuid") for i in its]
                if len(us) != 2 or not mine & set(us):
                    continue
                for a_, b_ in (us, us[::-1]):
                    at = [tuple(m["vias"][a_])] if a_ in m["vias"] else []
                    at += [tuple(p) for p in m["tracks"].get(a_, [])]
                    at += [padpos[a_]] if a_ in padpos else []
                    at += [(round(i["pos"]["x"] * 1e6), round(i["pos"]["y"] * 1e6)) for i in its if "pos" in i]
                    ks += [(x, y, a_, b_) for x, y in dict.fromkeys(at)]
        if not ks:
            print(f"PROBLEM: exclusion {e['id']}: {it} not found in the built board")
        for x, y, u1, u2 in ks:
            keys.append([f"{c}|{x}|{y}|{u1}|{u2}", e["comment"][:300]])
    proj = json.loads(pro_path.read_text(encoding="utf-8"))
    proj["board"]["design_settings"]["drc_exclusions"] = keys
    pro_path.write_text(json.dumps(proj, indent=2), encoding="utf-8")


def gap_rules(plan):
    """Tracks with `pour_gap`: one same-net zone-to-track physical_clearance rule per segment (KiCad's fill keeps a
    same-net physical_clearance; the original keeps its pours off some of its own-net tracks). KiCad's rules cannot
    name a track, so the condition picks the segment by its two ends (either order, 0.001 mm). Values in mm: the
    rule's min is passed through write_rules' mm() as board units, so it is converted back here (via 'mm' strings)."""
    out = []
    for t in plan["tracks"]:
        g = t.get("pour_gap")
        if g is None:
            continue
        e = 0.001

        def at(p, q):
            return (f"B.Start_X > {p[0] - e:.4f}mm && B.Start_X < {p[0] + e:.4f}mm && "
                    f"B.Start_Y > {p[1] - e:.4f}mm && B.Start_Y < {p[1] + e:.4f}mm && "
                    f"B.End_X > {q[0] - e:.4f}mm && B.End_X < {q[0] + e:.4f}mm && "
                    f"B.End_Y > {q[1] - e:.4f}mm && B.End_Y < {q[1] + e:.4f}mm")
        out.append({"id": f"pour_gap {t['id']}", "constraint": "physical_clearance", "min": f"{g:.6f}mm",
                    "layer": t["layer"],
                    "condition": (f"A.Type == 'Zone' && B.Type == 'Track' && A.NetName == B.NetName && "
                                  f"(({at(t['a'], t['b'])}) || ({at(t['b'], t['a'])}))")})
    return out


def write_rules(path, rules, mm):
    """rules.yaml -> KiCad custom rules (.kicad_dru). One rule per entry, exactly as written."""
    if not rules:
        path.unlink(missing_ok=True)
        return
    out = ["(version 1)"]
    for r in rules:
        vals = " ".join(f"({k} {mm(r[k]):.6f}mm)" for k in ("min", "opt", "max") if r.get(k) is not None)
        out.append(f'(rule "{r["id"]}"')
        if r.get("layer"):
            lay = r["layer"] if r["layer"] in ("outer", "inner") else f'"{r["layer"]}"'
            out.append(f'  (layer {lay})')
        if r.get("severity"):
            out.append(f'  (severity {r["severity"]})')
        if r.get("condition"):
            cond = str(r["condition"]).replace('"', "'")
            out.append(f'  (condition "{cond}")')
        out.append(f'  (constraint {r["constraint"]}{" " + vals if vals else ""}))')
    path.write_text("\n".join(out) + "\n", encoding="utf-8")


def sexpr(text):
    """Minimal s-expression reader for .kicad_pcb files: nested lists of str tokens."""
    out, stack, i, n = [], [], 0, len(text)
    cur = out
    while i < n:
        c = text[i]
        if c == "(":
            stack.append(cur)
            new = []
            cur.append(new)
            cur = new
            i += 1
        elif c == ")":
            cur = stack.pop()
            i += 1
        elif c in " \t\r\n":
            i += 1
        elif c == '"':
            j = i + 1
            buf = []
            while text[j] != '"':
                if text[j] == "\\":
                    j += 1
                buf.append(text[j])
                j += 1
            cur.append("".join(buf))
            i = j + 1
        else:
            j = i
            while j < n and text[j] not in ' ()\t\r\n"':
                j += 1
            cur.append(text[i:j])
            i = j
    return out


def fills_into_readback(pcb, idmap_path, rb_path, org_mm, mpu):
    """Replace the zone fills in readback.json by the ones kicad-cli saved in the board file."""
    idmap = json.loads(Path(idmap_path).read_text(encoding="utf-8"))
    rb = json.loads(Path(rb_path).read_text(encoding="utf-8"))
    tree = sexpr(Path(pcb).read_text(encoding="utf-8"))[0]
    fills = {}
    for node in tree:
        if not (isinstance(node, list) and node and node[0] == "zone"):
            continue
        uid = next((x[1] for x in node if isinstance(x, list) and x and x[0] == "uuid"), None)
        zid = idmap.get(uid, "")
        if any(isinstance(x, list) and x and x[0] == "attr" and any(isinstance(y, list) and y and y[0] == "teardrop"
                                                                     for y in x) for x in node):
            zid = "teardrop"  # made by kicad-cli's fill from the pads' / vias' teardrop settings (board.yaml)
        for x in node:
            if isinstance(x, list) and x and x[0] == "filled_polygon":
                ln = next(y[1] for y in x if isinstance(y, list) and y[0] == "layer")
                pts = next(y for y in x if isinstance(y, list) and y[0] == "pts")
                poly = [[round((float(q[1]) - org_mm[0]) / mpu, 6), round((float(q[2]) - org_mm[1]) / mpu, 6)]
                        for q in pts[1:] if isinstance(q, list) and q[0] == "xy"]
                fills.setdefault((zid, ln), []).append(poly)
    n = 0
    rb["items"] = [it for it in rb["items"] if not (it["kind"] == "zone" and it.get("id") == "teardrop")]
    for it in rb["items"]:
        if it["kind"] == "zone" and not it.get("rule_area"):
            it["filled"] = fills.get((it["id"], it["layer"]), [])
            n += len(it["filled"])
    for (zid, ln), pls in fills.items():  # teardrops: one readback zone per layer holding all their fill pieces
        if zid == "teardrop":
            rb["items"].append({"kind": "zone", "id": "teardrop", "layer": ln, "net": None, "filled": pls,
                                "outline": [], "teardrop": True})
            n += len(pls)
    tmp = Path(str(rb_path) + ".tmp")  # whole file, then rename (other agents may be reading it)
    tmp.write_text(json.dumps(rb), encoding="utf-8")
    tmp.replace(rb_path)
    return n


if __name__ == "__main__":
    main()
