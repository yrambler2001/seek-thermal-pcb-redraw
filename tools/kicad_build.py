"""kicad_build.py PLAN.json OUT.kicad_pcb IDMAP.json READBACK.json -- run with KiCad's own Python (has pcbnew).

Builds the board exactly as the plan says (the plan is written by draw.py from the decision files; all
values in mm, KiCad page coordinates). No geometry is changed here. Prints a line for anything it cannot draw.
After saving, the same BOARD object is read back into READBACK.json (board units) by kicad_readback.py.
"""
import json
import math
import os
import sys
import uuid
from collections import Counter

import pcbnew as p

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kicad_readback  # noqa: E402

plan = json.load(open(sys.argv[1], encoding="utf-8"))
out_path = sys.argv[2]
idmap_path = sys.argv[3]
readback_path = sys.argv[4]


def set_teardrops(item, c):
    """board.yaml / footprint teardrop class on a pad or via (kicad-cli's fill makes the teardrop zones)."""
    if not c:
        item.SetTeardropsEnabled(False)
        return
    item.SetTeardropsEnabled(True)
    item.SetTeardropBestLengthRatio(c["length_ratio"])
    item.SetTeardropBestWidthRatio(c["width_ratio"])
    item.SetTeardropMaxLength(nm(c["max_length"]))
    item.SetTeardropMaxWidth(nm(c["max_width"]))
    item.SetTeardropCurved(c["curved"])
    item.SetTeardropMaxTrackWidth(c["filter_ratio"])
    item.SetTeardropAllowSpanTwoTracks(c["two_segments"])
    item.SetTeardropPreferZoneConnections(c["prefer_zone"])


def nm(mm):
    """mm -> KiCad nm, rounded (pcbnew.FromMM truncates: 3 mil would become 76199 nm)."""
    return int(round(mm * 1e6))


# Zone UUIDs (2026-12-11, fx3). KiCad breaks a tie between two zones of EQUAL priority by their UUIDs
# (ZONE::HigherPriority: the larger UUID wins the shared gap / the overlap), and a new ZONE() gets a random one, so a
# tie flipped from build to build (S304_Nano_27FPS's PZB_V005 / PZB_V009, review rv-rn F1). Every zone the build makes
# therefore gets a fixed UUID: uuid5 of the board name and the zone's id (a decided zone: "zone/<id>"; a relief
# keep-out: "relief/<join id>/<layer>/<piece>"; a repeated key gets "#<n>" in plan order). Rebuilds fill alike; WHICH
# zone wins a tie is still a hash, so the decisions give every interacting equal-priority pair its own priority
# (docs/DRAFTING.md). The variants use the main board's name: the same UUIDs as the faithful build.
# plan zone_uuid.invert (draw.py --uuid-invert, private builds only): every zone UUID bit-inverted, i.e. every tie
# decided the other way round; samecopper against a normal build lists any fill that still depends on a tie.
ZONE_NS = uuid.UUID("1507eb8b-73a3-479e-ad70-b5334e30c0ef")  # never change (the zone ids of every saved board)
_zone_keys = Counter()


def zone_kiid(key):
    _zone_keys[key] += 1
    if _zone_keys[key] > 1:
        key = f"{key}#{_zone_keys[key]}"
    zu = plan.get("zone_uuid") or {}
    u = uuid.uuid5(ZONE_NS, f"{zu.get('board', '')}/{key}")
    if zu.get("invert"):
        u = uuid.UUID(int=u.int ^ ((1 << 128) - 1))
    return p.KIID(str(u)), str(u)


def set_zone_uuid(zn, key):
    k, s = zone_kiid(key)
    zn.SetUuid(k)  # before BOARD.Add (the board's item cache takes the id then)
    if zn.m_Uuid.AsString() != s:
        errors.append(f"zone {key}: UUID {zn.m_Uuid.AsString()} instead of {s}")


b = p.BOARD()
B = plan["board"]
b.SetCopperLayerCount(int(B["copper_layers"]))
ds = b.GetDesignSettings()
ds.SetBoardThickness(nm(B["thickness_mm"]))
org = p.VECTOR2I(nm(B["origin_mm"][0]), nm(B["origin_mm"][1]))
ds.SetAuxOrigin(org)
ds.SetGridOrigin(org)
# solder mask (step 7): only what board.yaml decides; otherwise KiCad's defaults stay (expansion 0, min web 0,
# vias tented on both sides)
if B.get("mask_expansion") is not None:
    ds.m_SolderMaskExpansion = int(round(B["mask_expansion"] * 1e6))
if B.get("mask_min_web") is not None:
    ds.m_SolderMaskMinWidth = int(round(B["mask_min_web"] * 1e6))
if B.get("via_tent"):
    ds.m_TentViasFront = B["via_tent"] in ("both", "front")
    ds.m_TentViasBack = B["via_tent"] in ("both", "back")
tbv = plan.get("title_block")
if tbv:  # the page frame's title block (draw.py title_block_plan: the schematic root's values, company = the owner)
    tb = p.TITLE_BLOCK()
    tb.SetTitle(tbv["title"])
    tb.SetDate(tbv.get("date", ""))
    tb.SetRevision(tbv.get("rev", ""))
    tb.SetCompany(tbv.get("company", ""))
    for i, c in enumerate(tbv.get("comments") or []):
        tb.SetComment(i, c)
    b.SetTitleBlock(tb)
idmap = {}
errors = []


def V(xy):
    return p.VECTOR2I(nm(xy[0]), nm(xy[1]))


def layer_id(name):
    """Canonical short layer name (F.Cu, In1.Cu, F.SilkS, F.CrtYd, User.1 ...) -> pcbnew layer id."""
    lid = getattr(p, name.replace(".", "_"), None)
    if lid is None:
        lid = b.GetLayerID(name)
    if lid is None or lid < 0:
        errors.append(f"unknown layer {name}")
        return p.UNDEFINED_LAYER
    return lid


nets = {}
for name in plan["nets"]:
    ni = p.NETINFO_ITEM(b, name)
    b.Add(ni)
    nets[name] = ni


def shape(owner, g, layer):
    """PCB_SHAPE from a plan graphic (coordinates already in the owner's frame)."""
    s = p.PCB_SHAPE(owner)
    k = g["kind"]
    if k == "line":
        s.SetShape(p.SHAPE_T_SEGMENT)
        s.SetStart(V(g["a"]))
        s.SetEnd(V(g["b"]))
    elif k == "arc":
        s.SetShape(p.SHAPE_T_ARC)
        s.SetArcGeometry(V(g["start"]), V(g["mid"]), V(g["end"]))
    elif k == "circle":
        s.SetShape(p.SHAPE_T_CIRCLE)
        s.SetCenter(V(g["c"]))
        s.SetEnd(V((g["c"][0] + g["r"], g["c"][1])))
    elif k == "rect":
        s.SetShape(p.SHAPE_T_RECTANGLE)
        s.SetStart(V(g["a"]))
        s.SetEnd(V(g["b"]))
    elif k == "poly":
        s.SetShape(p.SHAPE_T_POLY)
        vv = p.VECTOR_VECTOR2I()
        for q in g["pts"]:
            vv.append(V(q))
        s.SetPolyPoints(vv)
        if g.get("holes"):  # islands inside (graphics holes:): outline minus holes, fractured into one outline
            ps = p.SHAPE_POLY_SET()
            ps.NewOutline()
            for q in g["pts"]:
                ps.Append(V(q).x, V(q).y, 0)
            for h in g["holes"]:
                hi = ps.NewHole(0)
                for q in h:
                    ps.Append(V(q).x, V(q).y, 0, hi)
            ps.Fracture()
            s.SetPolyShape(ps)
    else:
        errors.append(f"unknown graphic kind {k}")
    s.SetLayer(layer_id(layer))
    s.SetWidth(nm(g.get("w", 0)))
    if g.get("fill"):
        s.SetFilled(True)
    return s


HJ = {"left": p.GR_TEXT_H_ALIGN_LEFT, "center": p.GR_TEXT_H_ALIGN_CENTER, "right": p.GR_TEXT_H_ALIGN_RIGHT}


def text_style(t, g):
    """Size ([height, width] in the decisions; KiCad's VECTOR2I is (width, height)), stroke, justification;
    no 'keep upright' (the text is drawn at exactly the decided angle)."""
    t.SetTextSize(p.VECTOR2I(nm(g["size"][1]), nm(g["size"][0])))
    t.SetTextThickness(nm(g["thick"]))
    t.SetHorizJustify(HJ[g.get("justify") or "center"])
    t.SetVertJustify(p.GR_TEXT_V_ALIGN_CENTER)
    t.SetKeepUpright(False)


# ---- outline and board graphics --------------------------------------------------
# board.yaml mask_windows_allow_bridges (board Compact_Pro_PN_714_REV_D step 8): the board's mask graphics (the original's shared windows) go
# into one board-only footprint MW1 that allows bridged solder mask, so KiCad's mask-bridge check skips exactly those
# apertures (a custom rule cannot: KiCad does not apply bridged_mask rules to zones / teardrops); the land openings stay
# checked. The shapes keep their decided ids (the readback reports them as board graphics).
MW = None
for g in plan["outline"] + plan["graphics"]:
    if B.get("mask_windows_allow_bridges") and g["kind"] != "text" and g["layer"] in ("F.Mask", "B.Mask"):
        if MW is None:
            MW = p.FOOTPRINT(b)
            MW.SetReference("MW1")
            MW.SetValue("mask windows")
            for f in (MW.Reference(), MW.Value()):
                f.SetVisible(False)
                f.SetLayer(layer_id("F.Fab"))
            MW.SetPosition(p.VECTOR2I(0, 0))
            MW.SetAllowSolderMaskBridges(True)
            MW.SetBoardOnly(True)
            MW.SetExcludedFromPosFiles(True)
            MW.SetExcludedFromBOM(True)
            b.Add(MW)
        s = shape(MW, g, g["layer"])
        MW.Add(s)
        idmap[s.m_Uuid.AsString()] = g["id"]
        continue
    if g["kind"] == "text":
        t = p.PCB_TEXT(b)
        t.SetText(g["text"])
        t.SetLayer(layer_id(g["layer"]))
        t.SetPosition(V(g["at"]))
        text_style(t, g)
        t.SetTextAngleDegrees(g.get("rot", 0))
        t.SetMirrored(bool(g.get("mirror")))
        b.Add(t)
        idmap[t.m_Uuid.AsString()] = g["id"]
        continue
    s = shape(b, g, g["layer"])
    b.Add(s)
    idmap[s.m_Uuid.AsString()] = g["id"]

# ---- footprints ---------------------------------------------------------------------
SH = {"rect": p.PAD_SHAPE_RECTANGLE, "roundrect": p.PAD_SHAPE_ROUNDRECT, "circle": p.PAD_SHAPE_CIRCLE,
      "chamfrect": p.PAD_SHAPE_CHAMFERED_RECT,
      "oval": p.PAD_SHAPE_OVAL, "custom": p.PAD_SHAPE_CUSTOM}
AT = {"smd": p.PAD_ATTRIB_SMD, "pth": p.PAD_ATTRIB_PTH, "npth": p.PAD_ATTRIB_NPTH, "conn": p.PAD_ATTRIB_CONN}
ZC = {"solid": p.ZONE_CONNECTION_FULL, "thermal": p.ZONE_CONNECTION_THERMAL, "none": p.ZONE_CONNECTION_NONE,
      "inherit": p.ZONE_CONNECTION_INHERITED}

lib_dir = os.path.join(os.path.dirname(os.path.abspath(out_path)), plan["fp_lib"] + ".pretty")
if os.path.isdir(lib_dir):  # regenerated every time from the decisions
    for fn in os.listdir(lib_dir):
        if fn.endswith(".kicad_mod"):
            os.remove(os.path.join(lib_dir, fn))
saved_fps = set()
mask_xy = []  # (pad, [mx, my] mm, size mm, ref, num, mask layer): openings drawn after the placement
with open(os.path.join(os.path.dirname(os.path.abspath(out_path)), "fp-lib-table"), "w", encoding="utf-8") as t:
    t.write('(fp_lib_table\n  (version 7)\n  (lib (name "%s")(type "KiCad")(uri "${KIPRJMOD}/%s.pretty")(options "")'
            '(descr "footprints generated from the decision files"))\n)\n' % (plan["fp_lib"], plan["fp_lib"]))

for f in plan["footprints"]:
    fp = p.FOOTPRINT(b)
    fp.SetPosition(p.VECTOR2I(0, 0))
    lib_name = f.get("lib_name") or f["fp"]  # a part with its own 3D model has its own library variant
    fp.SetFPID(p.LIB_ID(plan["fp_lib"], lib_name))
    fp.SetReference(f["ref"])
    fp.SetValue(f.get("value", ""))
    fp.SetAttributes(p.FP_SMD if f["type"] == "smd" else (p.FP_THROUGH_HOLE if f["type"] == "tht" else 0))
    if f.get("dnp"):  # parts.yaml `dnp: true` (a part the original leaves unfitted: lands only)
        fp.SetDNP(True)
        fp.SetExcludedFromBOM(True)
        fp.SetExcludedFromPosFiles(True)
    fp.Reference().SetLayer(p.F_Fab)
    fp.Reference().SetPosition(p.VECTOR2I(0, 0))
    fp.Reference().SetTextSize(p.VECTOR2I(nm(0.3), nm(0.3)))
    fp.Reference().SetTextThickness(nm(0.05))
    fp.Value().SetLayer(p.F_Fab)
    fp.Value().SetVisible(False)
    if f.get("mask") is not None:  # the land type's solder mask expansion (a pad's own `mask` overrides it)
        fp.SetLocalSolderMaskMargin(nm(f["mask"]))
    if f.get("model"):  # 3D model (footprint-local, front side; KiCad flips it with a bottom part)
        md = f["model"]
        m3 = p.FP_3DMODEL()
        m3.m_Filename = md["file"]
        m3.m_Offset = p.VECTOR3D(*md["offset"])
        m3.m_Rotation = p.VECTOR3D(*md["rotate"])
        m3.m_Scale = p.VECTOR3D(*md["scale"])
        fp.Add3DModel(m3)
    for pd in f["pads"]:
        pad = p.PAD(fp)
        pad.SetNumber(str(pd["num"]))
        pad.SetAttribute(AT[pd["attrib"]])
        pad.SetShape(p.F_Cu, SH[pd["shape"]])
        pad.SetSize(p.F_Cu, V(pd["size"]))
        if pd["shape"] == "roundrect":
            pad.SetRoundRectRadiusRatio(p.F_Cu, pd["rr_ratio"])
        if pd["shape"] == "chamfrect":
            pad.SetRoundRectRadiusRatio(p.F_Cu, pd["rr_ratio"])
            pad.SetChamferRectRatio(p.F_Cu, pd["chamfer_ratio"])
            pad.SetChamferPositions(p.F_Cu, pd["chamfer_corners"])
        if pd.get("drill"):
            pad.SetDrillSize(V(pd["drill"]))
            if abs(pd["drill"][0] - pd["drill"][1]) > 1e-9:
                pad.SetDrillShape(p.PAD_DRILL_SHAPE_OBLONG)
        if pd["shape"] == "custom":
            pad.SetAnchorPadShape(p.F_Cu, p.PAD_SHAPE_CIRCLE)
            vv = p.VECTOR_VECTOR2I()
            for q in pd["pts"]:
                vv.append(V(q))
            pad.AddPrimitivePoly(p.F_Cu, vv, 0, True)
        ls = p.LSET()
        for ln in pd["layers"]:
            ls.AddLayer(layer_id(ln))
        pad.SetLayerSet(ls)
        n_cu = sum(1 for ln in pd["layers"] if ln.endswith(".Cu"))
        if pd["attrib"] == "pth" and n_cu < int(B["copper_layers"]):
            # KiCad keeps a plated pad on every copper layer; a decided pad without copper on some inner layer
            # is drawn by removing the pad's copper where nothing connects to it (the readback lists where it
            # is flashed, and draw.py compares that with the decision)
            pad.Padstack().SetUnconnectedLayerMode(p.UNCONNECTED_LAYER_MODE_REMOVE_EXCEPT_START_AND_END)
        if pd["attrib"] == "npth" and 0 < n_cu < int(B["copper_layers"]) and "*.Cu" not in pd["layers"]:
            # G5 (orchestrator, 2026-12-03; survey g5m27): KiCad 10 keeps a through-hole pad on every copper layer
            # (saved as "*.Cu"; "remove unused layers" is saved for plated pads only, and a custom padstack NPTH pad
            # is not plotted at all, tested): an unplated pad's copper would come out on the inner layers too. Such
            # lands are drawn as KiCad's library does (MountingHole_*_Pad_TopOnly): the hole as an unplated pad of
            # the drill's size, the lands as SMD pads of the same number on their own layers (S304_Nano_27FPS H3-H5)
            raise SystemExit(f"{f['ref']} pad {pd['num']}: an unplated pad with copper on some layers only: draw the "
                             f"hole (size = drill, no copper layer) and the lands as SMD pads of the same number")
        if pd.get("sizes"):  # per-copper-layer sizes: KiCad custom padstack, every copper layer set explicitly
            ps = pad.Padstack()
            ps.SetMode(p.PADSTACK.MODE_CUSTOM)
            for ln in pd["layers"]:
                if not ln.endswith(".Cu"):
                    continue
                lid = layer_id(ln)
                ps.SetShape(SH[pd["shape"]], lid)
                ps.SetSize(V(pd["sizes"].get(ln, pd["size"])), lid)
                if pd["shape"] == "roundrect":
                    sz = pd["sizes"].get(ln, pd["size"])
                    ps.SetRoundRectRadiusRatio(pd["rr_ratio"] * min(pd["size"]) / min(sz), lid)
        pad.SetPosition(V(pd["at"]))
        pad.SetOrientationDegrees(pd.get("rot", 0))
        # KiCad's thermal spokes default to 45 deg for pads created as circles (the PAD default shape); the
        # original's spokes are at 0 / 90 deg everywhere (step 6a surveys): spokes along the pad's axes
        # (a join with `angle` may change it)
        pad.SetThermalSpokeAngleDegrees(90)
        if pd.get("mask") is not None:
            pad.SetLocalSolderMaskMargin(nm(pd["mask"]))
        if pd.get("mask_xy"):  # drawn after the placement (a mask polygon), see "mask xy" below
            mask_xy.append((pad, pd["mask_xy"], pd["size"], f["ref"], str(pd["num"]),
                            "B.Mask" if f["side"] == "bottom" else "F.Mask"))
        tdc = f.get("teardrops")
        if tdc is None and B.get("teardrops"):
            tdc = B["teardrops"]["round" if pd["shape"] in ("circle", "oval") else "rect"]
        if "teardrops" in pd:  # the pad's own class (teardrops/*.yaml): a mapping, or False = none
            tdc = pd["teardrops"]
        set_teardrops(pad, tdc)
        if pd.get("zone"):
            pad.SetLocalZoneConnection(ZC[pd["zone"]])
        fp.Add(pad)
    for g in f["graphics"]:
        if g["kind"] == "text":
            t = p.PCB_TEXT(fp)
            t.SetText(g["text"])
            t.SetLayer(layer_id(g["layer"]))
            t.SetPosition(V(g["at"]))
            text_style(t, g)
            t.SetTextAngleDegrees(g.get("rot", 0))
            fp.Add(t)
            continue
        fp.Add(shape(fp, g, g["layer"]))
    if lib_name not in saved_fps:  # library copy: unplaced, top side, as defined in the decision file
        try:
            os.makedirs(lib_dir, exist_ok=True)
            p.PCB_IO_KICAD_SEXPR().FootprintSave(lib_dir, fp)
            saved_fps.add(lib_name)
        except Exception as e:  # report, never fix
            errors.append(f"could not save footprint {f['fp']} to the library: {e}")
    # the part's fields (parts.yaml mpn / manufacturer / replacement_mpn / replacement_manufacturer / datasheet /
    # description: decisions.PART_FIELDS), on the board's footprint only (the
    # library copy is the land type, shared by parts with other fields): hidden, on F.Fab (B.Fab after the flip), as
    # KiCad writes the schematic's fields onto a footprint; Datasheet / Description are KiCad's built-in fields
    for name, text in (f.get("fields") or {}).items():
        if name == "Datasheet":
            fld = fp.GetField(p.FIELD_T_DATASHEET)
        elif name == "Description":
            fld = fp.GetField(p.FIELD_T_DESCRIPTION)
        else:
            fp.SetField(name, text)
            fld = fp.GetField(name)
        fld.SetText(text)
        fld.SetLayer(p.F_Fab)
        fld.SetVisible(False)
    lk = f.get("link")
    if lk:  # the schematic symbol's path (sheet path without the root + symbol uuid), sheet name and file
        fp.SetPath(p.KIID_PATH(lk["path"]))
        fp.SetSheetname(lk["sheetname"])
        fp.SetSheetfile(lk["sheetfile"])
    b.Add(fp)
    if f["side"] == "bottom":
        fp.Flip(fp.GetPosition(), p.FLIP_DIRECTION_LEFT_RIGHT)
    fp.SetPosition(V(f["at"]))
    fp.SetOrientationDegrees(f["rot"])
    for pad in fp.Pads():
        nn = f["pad_nets"].get(pad.GetNumber())
        if nn:
            pad.SetNet(nets[nn])
    idmap[fp.m_Uuid.AsString()] = f["ref"]

# ---- land openings wider along one pad axis (parts' mask / mask_pads [mx, my], sensor boards step 7) -----------
# KiCad has one solder mask margin per pad: such a pad gets no opening of its own and a filled mask polygon (id
# "mask xy REF.NUM") takes its place: the pad's own shape grown by (mx - m, my - m) along its axes, then by m = min(mx,
# my) all round (round corners, as KiCad's own margin), on the mask layer of each outer copper layer it is on.
for pad, (mx, my), size, ref, num, _ in mask_xy:
    m = min(mx, my)
    tmp = p.PAD(pad)
    tmp.SetSize(p.F_Cu, V((size[0] + 2 * (mx - m), size[1] + 2 * (my - m))))
    for cname, mname in (("F.Cu", "F.Mask"), ("B.Cu", "B.Mask")):
        clid = layer_id(cname)
        if not pad.IsOnLayer(clid):
            continue
        poly = p.SHAPE_POLY_SET()
        tmp.TransformShapeToPolygon(poly, clid, nm(m), nm(0.0005), p.ERROR_OUTSIDE)
        sh = p.PCB_SHAPE(b)
        sh.SetShape(p.SHAPE_T_POLY)
        sh.SetPolyShape(poly)
        sh.SetFilled(True)
        sh.SetWidth(0)
        sh.SetLayer(layer_id(mname))
        b.Add(sh)
        idmap[sh.m_Uuid.AsString()] = f"mask xy {ref}.{num}"
if mask_xy:
    print(f"mask xy openings: {len(mask_xy)} pads")

# ---- designators (labels/*.yaml): each part's reference text where the photo prints it ---------------
# (after the flip and placement: position and angle are absolute board values; hidden = stays on the Fab layer)
fp_by_ref0 = {fp.GetReference(): fp for fp in b.GetFootprints()}
for lb in plan.get("labels", []):
    fp = fp_by_ref0.get(lb["ref"])
    if fp is None:
        errors.append(f"label {lb['ref']}: no such footprint")
        continue
    if lb["hide"]:
        continue
    r = fp.Reference()
    r.SetLayer(layer_id(lb["layer"]))
    text_style(r, lb)
    r.SetMirrored(bool(lb["mirror"]))
    r.SetTextAngleDegrees(lb["rot"])
    r.SetPosition(V(lb["at"]))
    r.SetVisible(True)

# ---- tracks and vias ------------------------------------------------------------------
for t in plan["tracks"]:
    tr = p.PCB_TRACK(b)
    tr.SetStart(V(t["a"]))
    tr.SetEnd(V(t["b"]))
    tr.SetWidth(nm(t["w"]))
    tr.SetLayer(layer_id(t["layer"]))
    tr.SetNet(nets[t["net"]])
    b.Add(tr)
    idmap[tr.m_Uuid.AsString()] = t["id"]

VIA_UNCONN = {"keep_all": p.UNCONNECTED_LAYER_MODE_KEEP_ALL, "remove_all": p.UNCONNECTED_LAYER_MODE_REMOVE_ALL,
              "remove_except_start_end": p.UNCONNECTED_LAYER_MODE_REMOVE_EXCEPT_START_AND_END}
VT = {"through": p.VIATYPE_THROUGH, "blind": p.VIATYPE_BLIND, "buried": p.VIATYPE_BURIED, "micro": p.VIATYPE_MICROVIA}
for v in plan["vias"]:
    via = p.PCB_VIA(b)
    set_teardrops(via, v["teardrops"] if v.get("teardrops", "-") != "-" else (B.get("teardrops") or {}).get("via"))
    via.SetViaType(VT[v["type"]])
    via.SetPosition(V(v["at"]))
    via.SetLayerPair(layer_id(v["span"][0]), layer_id(v["span"][1]))
    via.SetWidth(nm(v["dia"]))
    if v.get("dia_layers"):  # via padstack, one size per copper layer (custom): dia_layers, else dia_inner / dia
        ps = via.Padstack()
        ps.SetMode(p.PADSTACK.MODE_CUSTOM)
        for i in range(int(B["copper_layers"])):
            ln = "F.Cu" if i == 0 else ("B.Cu" if i == int(B["copper_layers"]) - 1 else f"In{i}.Cu")
            d = v["dia_layers"].get(ln, v["dia"] if ln in ("F.Cu", "B.Cu") or v.get("dia_inner") is None else v["dia_inner"])
            ps.SetSize(V((d, d)), layer_id(ln))
    elif v.get("dia_inner") is not None:  # via padstack: one size on F.Cu / B.Cu, another on every inner layer
        ps = via.Padstack()
        ps.SetMode(p.PADSTACK.MODE_FRONT_INNER_BACK)
        for lid, d in ((p.F_Cu, v["dia"]), (p.B_Cu, v["dia"]), (p.PADSTACK.INNER_LAYERS, v["dia_inner"])):
            ps.SetSize(V((d, d)), lid)  # (PCB_VIA.SetWidth(w, layer) is mis-bound in KiCad 10's Python)
    via.SetDrill(nm(v["drill"]))
    if v.get("net"):
        via.SetNet(nets[v["net"]])
    if B.get("via_unconnected"):  # board.yaml via_unconnected_layers: which unconnected copper layers keep a pad
        via.Padstack().SetUnconnectedLayerMode(VIA_UNCONN[B["via_unconnected"]])
    if v.get("tent"):  # this via's own tenting (both / none / front / back); otherwise the board's
        via.SetFrontTentingMode(p.TENTING_MODE_TENTED if v["tent"] in ("both", "front") else p.TENTING_MODE_NOT_TENTED)
        via.SetBackTentingMode(p.TENTING_MODE_TENTED if v["tent"] in ("both", "back") else p.TENTING_MODE_NOT_TENTED)
    b.Add(via)
    idmap[via.m_Uuid.AsString()] = v["id"]

# ---- zones ------------------------------------------------------------------------------
for z in plan["zones"]:
    zn = p.ZONE(b)
    set_zone_uuid(zn, f"zone/{z['id']}")
    ls = p.LSET()
    for ln in z["layers"]:
        ls.AddLayer(layer_id(ln))
    zn.SetLayerSet(ls)
    zn.Outline().NewOutline()
    for q in z["pts"]:
        zn.AppendCorner(V(q), -1)
    for h in z.get("holes") or []:  # bare pockets inside the outline (zones.yaml holes:)
        hi = zn.Outline().NewHole(0)
        for q in h:
            zn.Outline().Append(nm(q[0]), nm(q[1]), 0, hi)
    if z.get("smoothing"):
        zn.SetCornerSmoothingType({"chamfer": p.ZONE_SETTINGS.CORNER_SMOOTHING_CHAMFER,
                                   "fillet": p.ZONE_SETTINGS.CORNER_SMOOTHING_FILLET}[z["smoothing"]])
        zn.SetCornerRadius(nm(z.get("smooth_r", 0)))
    if z.get("name"):
        zn.SetZoneName(z["name"])
    if z.get("keepout"):
        ko = set(z["keepout"])
        zn.SetIsRuleArea(True)
        zn.SetDoNotAllowTracks("tracks" in ko)
        zn.SetDoNotAllowVias("vias" in ko)
        zn.SetDoNotAllowPads("pads" in ko)
        zn.SetDoNotAllowZoneFills("copper" in ko)
        zn.SetDoNotAllowFootprints("footprints" in ko)
    else:
        if z.get("net"):
            zn.SetNet(nets[z["net"]])
        zn.SetAssignedPriority(int(z.get("priority", 0)))
        # KiCad's ZONE() starts with a 0.5 mm local clearance; without a decided value the zone has none of its
        # own (0): the custom rules (rules.yaml) and the net class clearance apply (found by the plane pilot)
        zn.SetLocalClearance(nm(z["clearance"]) if z.get("clearance") is not None else 0)
        if z.get("min_width") is not None:
            zn.SetMinThickness(nm(z["min_width"]))
        zn.SetPadConnection(ZC[z.get("connect", "solid")])
        if z.get("thermal_gap") is not None:
            zn.SetThermalReliefGap(nm(z["thermal_gap"]))
        if z.get("thermal_spoke") is not None:
            zn.SetThermalReliefSpokeWidth(nm(z["thermal_spoke"]))
        zn.SetIslandRemovalMode({"always": p.ISLAND_REMOVAL_MODE_ALWAYS, "never": p.ISLAND_REMOVAL_MODE_NEVER}
                                [z.get("island", "always")])
    b.Add(zn)
    idmap[zn.m_Uuid.AsString()] = z["id"]

# ---- joins: how pads / vias join the pours (joins.yaml) -------------------------------------
# thermal (pads): KiCad's own relief with these gap / spoke width / spoke angle overrides; solid / none: the pad's
# zone connection. spokes (pads and vias): the item joins solid and the relief gap between the written spokes is
# drawn as fill keep-outs on that layer (KiCad 10 joins vias to zones solid only); none on a via: a full ring.
MAXERR = nm(0.0005)
fp_by_ref = {fp.GetReference(): fp for fp in b.GetFootprints()}


def circle_poly(c, r):
    ps = p.SHAPE_POLY_SET()
    ps.NewOutline()
    n = max(36, int(2 * math.pi * r / 20000))  # <= ~20 um chords
    for i in range(n):
        a = 2 * math.pi * i / n
        ps.Append(int(round(c[0] + r * math.cos(a))), int(round(c[1] + r * math.sin(a))))
    return ps


def rect_poly(c, ang, length, w):
    ux, uy = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    vx, vy = -uy, ux
    ps = p.SHAPE_POLY_SET()
    ps.NewOutline()
    for t, q in ((0, -1), (length, -1), (length, 1), (0, 1)):
        ps.Append(int(round(c[0] + ux * t + vx * q * w / 2)), int(round(c[1] + uy * t + vy * q * w / 2)))
    return ps


def nmw(w):
    """spoke width(s) mm -> nm: one number, or a list with one width per spoke"""
    return [nm(v) for v in w] if isinstance(w, list) else nm(w or 0)


def round_ring(v, ln):
    """A via's round copper on layer ln: its pad there, or, where dia_layers trims the pad, the pad zone of the via's
    net that restores the round ring (board Nano_PCB5070_REV_8: d = dia on F.Cu / B.Cu, dia_inner inside), in mm."""
    if ln in ("F.Cu", "B.Cu") or v.get("dia_inner") is None:
        return v["dia"]
    return v["dia_inner"]


PAD_ZONES = {(ln, str(z["id"]).split("_", 1)[1]) for z in plan["zones"] if str(z["id"]).startswith("PZ") and "_" in str(z["id"])
             for ln in z["layers"]}
# board.yaml relief_spokes_cross (board Compact_PN_297_REV_2 step 6c, drafter zbe: VE029's N / S spokes run through C10.2's / C9.2's square
# pad pockets): each join's spokes, clipped to its own relief's extent, are taken out of EVERY relief keep-out on that
# layer, not only its own, so a neighbour's gap piece cannot cut a spoke the photo shows. Off by default (boards Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D /
# Nano_PCB5070_REV_8 are built without it).
SPOKE_MASKS = {}  # layer -> [(join id, spoke strip clipped to its relief)]
PENDING_RELIEFS = []  # (join id, layer, keep-out polygon set) when relief_spokes_cross is on (or a join's cross)
# a join's own `cross` (sensor boards, 2026-12-10, the user's "fix it"): relief_spokes_cross for the listed spokes of
# that one join (e.g. S304_18FPS C6.2's S spoke through V059's relief): those spokes, clipped to their own relief, are
# taken out of the other joins' keep-outs on that layer; keep-outs they do not overlap are left exactly as drawn
JOIN_CROSS = any(j.get("cross") for j in plan.get("joins", []))


def relief(jid, layer, shape, centre, gap, spokes, spoke_w, overlap=nm(0.0127), own=None, rnd=0, square=False,
           grow=None, cross=()):
    """Fill keep-outs = (shape grown by gap) - (shape shrunk by `overlap`, default 0.5 mil, so they overlap the land)
    - spoke strips - the round rings of the other vias whose pad on this layer is trimmed (dia_layers) and restored by
    a pad zone (PZ.._<via id>, board Nano_PCB5070_REV_8): a keep-out (which stops every zone's fill) must not cut that ring, as it never
    cut a via's pad. rnd > 0 (board Compact_Pro_PN_714_REV_D step 8, `relief_round` / a join's `round`): every corner of each gap piece rounded
    with that radius (a morphological opening: the gap pieces get round ends instead of KiCad's sharp sector corners;
    at most 0.48 x the gap, so a piece never vanishes). square (board Compact_Pro_PN_714_REV_D step 8, pads: board.yaml relief_pads.corners
    square): the shape is grown with square corners (KiCad's own pad relief, and the default here, grow it with round
    corners r = gap; the original's pad pockets are nearly square, their corners then rounded by `rnd`)."""
    if isinstance(gap, (list, tuple)):  # per side [N, E, S, W] (board Compact_Pro_PN_714_REV_D step 8, square pad pockets): the land's
        bb = (grow if grow is not None else shape).BBox()  # (or grow's) bounding rectangle grown side by side
        gn, ge, gs, gw = gap
        ring = p.SHAPE_POLY_SET()
        ring.NewOutline()
        for x, y in ((bb.GetLeft() - gw, bb.GetTop() - gn), (bb.GetRight() + ge, bb.GetTop() - gn),
                     (bb.GetRight() + ge, bb.GetBottom() + gs), (bb.GetLeft() - gw, bb.GetBottom() + gs)):
            ring.Append(int(x), int(y))
        gap = min(gap)  # for the rounding cap below
    else:
        ring = (grow if grow is not None else shape).CloneDropTriangulation()  # grow: an outline grown instead (pads)
        ring.Inflate(gap, p.CORNER_STRATEGY_ALLOW_ACUTE_CORNERS if square else p.CORNER_STRATEGY_ROUND_ALL_CORNERS,
                     MAXERR)
    inner = shape.CloneDropTriangulation()
    if overlap:
        inner.Deflate(overlap, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)  # overlap the land
    ring.BooleanSubtract(inner)
    for v in plan["vias"]:
        if v["id"] != own and layer in (v.get("dia_layers") or {}) and (layer, v["id"]) in PAD_ZONES:
            ring.BooleanSubtract(circle_poly((nm(v["at"][0]), nm(v["at"][1])), nm(round_ring(v, layer)) / 2))
    bb = ring.BBox()
    reach = int(math.hypot(bb.GetWidth(), bb.GetHeight()))
    widths = spoke_w if isinstance(spoke_w, list) else [spoke_w] * len(spokes)
    hull = ring.CloneDropTriangulation()  # the relief's outer extent (for the spoke masks below)
    hull.BooleanAdd(inner)
    r = min(int(rnd), int(gap * 0.48)) if rnd else 0
    own_cross = []  # a join's own `cross` spokes (their masks are made after the rounding below)
    for i, (a, w) in enumerate(zip(spokes, widths)):
        st = rect_poly(centre, a, reach, w)
        ring.BooleanSubtract(st)
        if B.get("relief_spokes_cross"):
            st.BooleanIntersection(hull)  # the spoke's own crossing of its gap, kept free of the neighbours' keep-outs
            SPOKE_MASKS.setdefault(layer, []).append((jid, st))
        elif i in cross:
            own_cross.append(st)
    if rnd:
        ring.Deflate(r, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)
        ring.Inflate(r, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)
    for st in own_cross:  # the spoke as this relief draws it: its strip in the relief, and (round) its rounded roots
        m = st.CloneDropTriangulation()  # (the gap corners the rounding gave back beside the spoke, away from the
        m.BooleanIntersection(hull)      # relief's outer edge, where a neighbouring pocket may carry on; 2026-12-10)
        if r:
            f = st.CloneDropTriangulation()
            f.Inflate(r, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)
            core = hull.CloneDropTriangulation()
            core.Deflate(r, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)
            f.BooleanIntersection(core)
            f.BooleanSubtract(ring)
            m.BooleanAdd(f)
        SPOKE_MASKS.setdefault(layer, []).append((jid, m))
    if B.get("relief_spokes_cross") or JOIN_CROSS:  # zones made after every join's spokes are known (relief_zones below)
        PENDING_RELIEFS.append((jid, layer, ring))
        return
    relief_zones(jid, layer, ring)


def relief_zones(jid, layer, ring):
    """The fill keep-out zones (rule areas) of one relief's gap pieces."""
    ring.Simplify()
    for i in range(ring.OutlineCount()):
        zn = p.ZONE(b)
        set_zone_uuid(zn, f"relief/{jid}/{layer}/{i}")
        # (ZONE.SetOutline takes ownership of a raw pointer: Python would free it -> crash; fill Outline() instead)
        zn.Outline().AddOutline(ring.Outline(i))
        for h in range(ring.HoleCount(i)):
            zn.Outline().AddHole(ring.Hole(i, h))
        zn.SetLayer(layer_id(layer))
        zn.SetIsRuleArea(True)
        zn.SetDoNotAllowZoneFills(True)
        zn.SetDoNotAllowTracks(False)
        zn.SetDoNotAllowVias(False)
        zn.SetDoNotAllowPads(False)
        zn.SetDoNotAllowFootprints(False)
        zn.SetZoneName(f"relief {jid}")
        b.Add(zn)
        idmap[zn.m_Uuid.AsString()] = f"relief {jid}"


for j in plan.get("joins", []):
    if j["kind"] == "pad":
        ref, num = j["at"].split(".", 1)
        fp = fp_by_ref.get(ref)
        pads = [pd for pd in (fp.Pads() if fp else []) if pd.GetNumber() == num]
        if not pads:
            errors.append(f"join {j['id']}: pad {j['at']} not found")
            continue
        for pd in pads:
            if j["join"] == "thermal":
                pd.SetLocalZoneConnection(p.ZONE_CONNECTION_THERMAL)
                if j.get("gap") is not None:
                    pd.SetThermalGap(nm(j["gap"]))  # SetLocalThermalGapOverride does not take an int in Python
                if j.get("spoke_w") is not None:
                    pd.SetLocalThermalSpokeWidthOverride(nm(j["spoke_w"]))
                if j.get("angle") is not None:
                    pd.SetThermalSpokeAngleDegrees(float(j["angle"]))
            elif j["join"] == "none":
                pd.SetLocalZoneConnection(p.ZONE_CONNECTION_NONE)
            else:  # solid, spokes
                pd.SetLocalZoneConnection(p.ZONE_CONNECTION_FULL)
            if j["join"] == "spokes":
                for ln in j["layers"]:
                    shp = p.SHAPE_POLY_SET()
                    pd.TransformShapeToPolygon(shp, layer_id(ln), 0, MAXERR, p.ERROR_INSIDE)
                    c = pd.GetPosition()
                    rp = B.get("relief_pads") or {}  # board.yaml relief_pads: {corners: square, round: {LAYER: r}}
                    grow = None
                    if (rp.get("corners") == "square" and abs(pd.GetOrientationDegrees()) % 90 < 1e-6
                            and pd.GetShape(layer_id(ln)) in (p.PAD_SHAPE_ROUNDRECT, p.PAD_SHAPE_CHAMFERED_RECT)):
                        # square pockets round a rounded / chamfered land grow from its bounding rectangle (board Compact_Pro_PN_714_REV_D
                        # step 8, U5.4: the original's pocket corners are square there too; drafter pr8c's suggestion)
                        bb = shp.BBox()  # the pocket grows from it; its inner edge still follows the land
                        grow = p.SHAPE_POLY_SET()
                        grow.NewOutline()
                        for x, y in ((bb.GetLeft(), bb.GetTop()), (bb.GetRight(), bb.GetTop()),
                                     (bb.GetRight(), bb.GetBottom()), (bb.GetLeft(), bb.GetBottom())):
                            grow.Append(int(x), int(y))
                    rnd = j.get("round")
                    if rnd is None:
                        rnd = (rp.get("round") or {}).get(ln)
                    g = [nm(v) for v in j["gap"]] if isinstance(j["gap"], list) else nm(j["gap"])  # list: N, E, S, W
                    relief(j["id"], ln, shp, (c.x, c.y), g, j["spokes"], nmw(j.get("spoke_w")),
                           rnd=nm(rnd) if rnd else 0, square=rp.get("corners") == "square", grow=grow,
                           cross=j.get("cross") or ())
    else:
        if j["join"] == "solid":
            continue
        c = (nm(j["centre"][0]), nm(j["centre"][1]))
        for ln in j["layers"]:
            # disc: the relief starts at a copper disc of the zone larger than the via's pad (board Nano_PCB5070_REV_8's planes); a
            # pad trimmed by dia_layers has a pad zone restoring its round ring: the relief starts at that ring's
            # edge, without the 0.5-mil overlap (which would cut the pad zone); else at the via's pad, overlapped
            ov = nm(0.0127)
            if j.get("disc"):
                d = j["disc"]
                if B.get("relief_disc_overlap") is not None:  # board.yaml relief_disc_overlap (board Compact_Pro_PN_714_REV_D: 0)
                    ov = nm(B["relief_disc_overlap"])
            elif ln in (j.get("dia_layers") or {}):
                d, ov = round_ring(j, ln), 0
            else:
                d = round_ring(j, ln)
            rnd = j.get("round")  # a join's own corner radius, else the board's per layer (relief_round), else none
            if rnd is None:
                rnd = (B.get("relief_round") or {}).get(ln)
            relief(j["id"], ln, circle_poly(c, nm(d) / 2), c, nm(j["gap"]),
                   j["spokes"] if j["join"] == "spokes" else [], nmw(j.get("spoke_w")), overlap=ov, own=j["at"],
                   rnd=nm(rnd) if rnd else 0, cross=j.get("cross") or ())

for jid, ln, ring in PENDING_RELIEFS:  # relief_spokes_cross: the other joins' spokes on this layer cut the keep-out too
    for oid, st in SPOKE_MASKS.get(ln, []):
        if oid != jid:
            if not B.get("relief_spokes_cross"):  # a join's own cross: only a keep-out the spoke overlaps is changed
                ov = ring.CloneDropTriangulation()
                ov.BooleanIntersection(st)
                if not ov.OutlineCount() or ov.Area() <= 0:
                    continue
            ring.BooleanSubtract(st)
    relief_zones(jid, ln, ring)

# ---- land openings trimmed round tented vias (board.yaml mask_via_trim: {F: r, B: r}) ---------------------------
# The original's fab keeps every tented via covered: a land's opening that would reach onto a tented via is cut back
# by a circle of radius r round the via (board Nano_PCB5070_REV_8, step 7). Vias that are not tented on that side trim nothing (e.g.
# a via at its land, opened in vias.yaml), nor does a via whose centre lies on the land (a via in the pad). A
# trimmed land gets no opening of its own; a filled mask polygon (the trimmed opening, id "mask trim REF.NUM")
# takes its place.
MT = (B.get("mask_via_trim") or {})
trims = []
trimmed = {}  # ref -> (footprint, [(pad number, mask layer)])
if MT:
    via_objs = [t for t in b.GetTracks() if isinstance(t, p.PCB_VIA)]
    for side, mname, cname in (("F", "F.Mask", "F.Cu"), ("B", "B.Mask", "B.Cu")):
        if not MT.get(side):
            continue
        rt, mlid, clid = nm(MT[side]), layer_id(mname), layer_id(cname)
        tented = [(v.GetPosition(), v.GetWidth(clid) // 2) for v in via_objs if v.IsTented(mlid)]
        for fp in b.GetFootprints():
            for pd in fp.Pads():
                if not pd.IsOnLayer(mlid) or not pd.IsOnLayer(clid):
                    continue
                margin = pd.GetSolderMaskExpansion(clid)
                cu = p.SHAPE_POLY_SET()
                pd.TransformShapeToPolygon(cu, clid, 0, MAXERR, p.ERROR_INSIDE)
                bb = cu.BBox()
                reach = max(margin, 0) + rt
                near = [(c, rr) for c, rr in tented
                        if bb.GetLeft() - reach < c.x < bb.GetRight() + reach and bb.GetTop() - reach < c.y < bb.GetBottom() + reach]
                if not near:
                    continue
                opening = p.SHAPE_POLY_SET()
                pd.TransformShapeToPolygon(opening, clid, max(margin, 0), MAXERR, p.ERROR_OUTSIDE)
                if margin < 0:
                    opening.Deflate(-margin, p.CORNER_STRATEGY_ROUND_ALL_CORNERS, MAXERR)
                cut = []
                for c, rr in near:
                    if cu.Contains(c):  # a via in the pad: inside the land's own opening, not trimmed
                        continue
                    disc = circle_poly((c.x, c.y), rt)
                    test = opening.CloneDropTriangulation()
                    test.BooleanIntersection(disc)
                    if test.OutlineCount() and test.Area() > nm(0.0005) ** 2:
                        opening.BooleanSubtract(disc)
                        cut.append(c)
                if not cut:
                    continue
                opening.Simplify()
                ls = pd.GetLayerSet()
                ls.RemoveLayer(mlid)
                pd.SetLayerSet(ls)
                s = p.PCB_SHAPE(b)
                s.SetShape(p.SHAPE_T_POLY)
                s.SetPolyShape(opening)
                s.SetFilled(True)
                s.SetWidth(0)
                s.SetLayer(mlid)
                b.Add(s)
                tid = f"mask trim {fp.GetReference()}.{pd.GetNumber()}"
                idmap[s.m_Uuid.AsString()] = tid
                trims.append(f"{fp.GetReference()}.{pd.GetNumber()}({len(cut)})")
                # the pad's place in its footprint (several pads may share a number, e.g. a connector's MP tabs);
                # KiCad reports a flipped footprint's pads with y negated (any rotation): the library copy is top side
                rel = pd.GetFPRelativePosition()
                loc = (rel.x, -rel.y) if fp.IsFlipped() else (rel.x, rel.y)
                trimmed.setdefault(fp.GetReference(), (fp, []))[1].append((pd.GetNumber(), mname, loc))
    print(f"mask trims ({len(trims)} lands, number of vias): " + " ".join(trims))
    # a part with trimmed lands gets its own library variant <land type>__<ref> (the library copy without those
    # lands' openings), so the board's footprint matches its library footprint
    io = p.PCB_IO_KICAD_SEXPR()
    fp_type = {f["ref"]: f["fp"] for f in plan["footprints"]}
    for ref, (fp, nums) in trimmed.items():
        try:
            lib = io.FootprintLoad(lib_dir, str(fp.GetFPID().GetLibItemName()))
            for num, mname, loc in nums:
                # the library pad of that number at that place (1 um tolerance)
                hit = [lp for lp in lib.Pads() if lp.GetNumber() == num and
                       abs(lp.GetPosition().x - lib.GetPosition().x - loc[0]) <= 1000 and
                       abs(lp.GetPosition().y - lib.GetPosition().y - loc[1]) <= 1000]
                if len(hit) != 1:
                    errors.append(f"trimmed footprint {ref}: {len(hit)} library pads {num} at its place, not 1")
                    continue
                lp = hit[0]  # the library copy is top side: a bottom land's B.Mask is F.Mask there
                mlid = layer_id(mname if lib.GetLayer() == fp.GetLayer() else
                                ("B.Mask" if mname == "F.Mask" else "F.Mask"))
                ls = lp.GetLayerSet()
                ls.RemoveLayer(mlid)
                lp.SetLayerSet(ls)
            name = f"{fp_type[ref]}__{ref}"
            lib.SetFPID(p.LIB_ID(plan["fp_lib"], name))
            io.FootprintSave(lib_dir, lib)
            fp.SetFPID(p.LIB_ID(plan["fp_lib"], name))
        except Exception as e:  # report, never fix
            errors.append(f"could not save the trimmed footprint {ref} to the library: {e}")

if plan["zones"] and plan.get("fill_zones", True):
    filler = p.ZONE_FILLER(b)
    filler.Fill(b.Zones())

b.BuildConnectivity()  # needed for the readback of the vias' flashed layers
p.SaveBoard(out_path, b)
json.dump(idmap, open(idmap_path, "w", encoding="utf-8"), indent=0)
o = B["origin_mm"]
n_rb = kicad_readback.readback(b, idmap, o[0], o[1], plan["mm_per_unit"], readback_path)
print(f"readback: {n_rb} items")
for e in errors:
    print("BUILD:", e)
print(f"built {out_path}: {len(plan['footprints'])} footprints, {len(plan['tracks'])} track segments, "
      f"{len(plan['vias'])} vias, {len(plan['zones'])} zones, {len(plan['outline'])} outline items")
