"""site_geometry.py PCB OUT_DIR -- the site's geometry of one built board (runs in KiCad's own Python: pcbnew).

Called by tools/site_data.py (paths.KICAD_PY); reads the .kicad_pcb, writes nothing else than OUT_DIR/geometry.json,
OUT_DIR/art.json and prints a JSON summary (counts, origin, sizes) on stdout. Decides nothing: every shape is KiCad's.

Coordinates: integer micrometres in the BOARD FRAME: x right, y down, origin = the board outline's bounding-box top-left
corner (GetBoardPolygonOutlines().BBox(): the geometry, not GetBoardEdgesBoundingBox(), which adds half the Edge.Cuts
line width). A polygon = [outer ring, hole ring, ...]; a ring = flat [x0, y0, x1, y1, ...]. Net id = index into
`nets` (0 = no net). docs/SITE.md section 5 (the site-data contract) describes every field.

geometry.json: outline, copper layers in stack order, nets, footprints (fields, bbox, courtyard, pads), pads (shape
per copper layer where it differs, drill, flashed layers), tracks, arcs, vias (pad diameter per copper layer: 0 = not
flashed, KiCad 10 padstacks), zones (KiCad's filled polygons per layer exactly as stored).
art.json: KiCad's own merged polygons of each copper / mask / silk / paste layer (ConvertBrdLayerToPolygonalContours):
the layer as KiCad draws it.
"""
import json
import sys
import time

import pcbnew

FIELDS = ["MPN", "Manufacturer", "Replacement MPN", "Replacement Manufacturer", "Description", "Datasheet"]
ART_LAYERS = ["F.Mask", "B.Mask", "F.SilkS", "B.SilkS", "F.Paste", "B.Paste", "F.Fab", "B.Fab"]


def main():
    t0 = time.time()
    pcb_path, out_dir = sys.argv[1], sys.argv[2].rstrip("/\\")
    board = pcbnew.LoadBoard(pcb_path)
    ops = pcbnew.SHAPE_POLY_SET()
    board.GetBoardPolygonOutlines(ops, True)
    bb = ops.BBox()
    OX, OY = bb.GetX(), bb.GetY()   # nm

    def P(v):
        return [int(round((v.x - OX) / 1000)), int(round((v.y - OY) / 1000))]

    def chain(ch):
        out = []
        for i in range(ch.PointCount()):
            p = ch.CPoint(i)
            out += [int(round((p.x - OX) / 1000)), int(round((p.y - OY) / 1000))]
        return out

    def polyset(ps):
        res = []
        for i in range(ps.OutlineCount()):
            res.append([chain(ps.Outline(i))] + [chain(ps.Hole(i, h)) for h in range(ps.HoleCount(i))])
        return res

    def npts(polys):
        return sum(len(r) // 2 for p in polys for r in p)

    cu_ids = list(board.GetEnabledLayers().CuStack())
    cu = [board.GetLayerName(l) for l in cu_ids]
    err = board.GetDesignSettings().m_MaxError
    nets, netix = [""], {0: 0}
    for code, ni in sorted(board.GetNetsByNetcode().items()):
        if code:
            netix[code] = len(nets)
            nets.append(ni.GetNetname())

    def N(item):
        return netix.get(item.GetNetCode(), 0)

    fps, pads = [], []
    for fp in board.GetFootprints():
        side = "B" if fp.GetLayer() == pcbnew.B_Cu else "F"
        f = {"ref": fp.GetReference(), "value": fp.GetValue(), "side": side, "at": P(fp.GetPosition()),
             "rot": round(fp.GetOrientationDegrees(), 3), "fp": str(fp.GetFPID().GetLibItemName()),
             "dnp": bool(fp.IsDNP()), "bom": not fp.IsExcludedFromBOM()}
        for k in FIELDS:
            if fp.HasField(k):
                v = fp.GetFieldText(k)
                if v and v != "~":
                    f[k] = v
        fb = fp.GetBoundingBox(False)
        f["bbox"] = P(fb.GetOrigin()) + P(fb.GetEnd())
        fp.BuildCourtyardCaches()
        cy = fp.GetCourtyard(pcbnew.B_CrtYd if side == "B" else pcbnew.F_CrtYd)
        if cy.OutlineCount():
            f["courtyard"] = polyset(cy)
        ix = []
        for pad in fp.Pads():
            ls = pad.GetLayerSet()
            layers = [cu[i] for i, l in enumerate(cu_ids) if ls.Contains(l)]
            rec = {"fp": len(fps), "num": pad.GetNumber(), "net": N(pad), "layers": layers, "at": P(pad.GetPosition()),
                   "type": {pcbnew.PAD_ATTRIB_PTH: "pth", pcbnew.PAD_ATTRIB_NPTH: "npth", pcbnew.PAD_ATTRIB_SMD: "smd",
                            pcbnew.PAD_ATTRIB_CONN: "conn"}.get(pad.GetAttribute(), "?")}
            shapes = {}
            for i, l in enumerate(cu_ids):
                if ls.Contains(l) and pad.FlashLayer(l):
                    ps = pcbnew.SHAPE_POLY_SET()
                    pad.TransformShapeToPolygon(ps, l, 0, err, pcbnew.ERROR_INSIDE)
                    ps.Simplify()
                    shapes[cu[i]] = polyset(ps)
            rec["flashed"] = list(shapes)
            uniq = {json.dumps(v) for v in shapes.values()}
            if len(uniq) == 1:
                rec["poly"] = next(iter(shapes.values()))
            elif shapes:
                rec["poly_by_layer"] = shapes
            if pad.HasHole():
                ds = pad.GetDrillSize()
                rec["drill"] = [int(round(ds.x / 1000)), int(round(ds.y / 1000))]
            ix.append(len(pads))
            pads.append(rec)
        f["pads"] = ix
        fps.append(f)

    tracks = {n: [] for n in cu}
    arcs = {n: [] for n in cu}
    vias = []
    for t in board.GetTracks():
        cls = t.GetClass()
        if cls == "PCB_VIA":
            v = t.Cast()
            top, bot = v.TopLayer(), v.BottomLayer()
            span = cu[cu_ids.index(top):cu_ids.index(bot) + 1]
            d = {}
            for name in span:
                lid = board.GetLayerID(name)
                d[name] = int(round(v.GetWidth(lid) / 1000)) if v.FlashLayer(lid) else 0
            vias.append({"at": P(v.GetPosition()), "drill": int(round(v.GetDrillValue() / 1000)), "net": N(v),
                         "span": [board.GetLayerName(top), board.GetLayerName(bot)], "d": d})
        elif cls == "PCB_ARC":
            a = t.Cast()
            arcs[board.GetLayerName(a.GetLayer())].append(P(a.GetStart()) + P(a.GetMid()) + P(a.GetEnd()) +
                                                          [int(round(a.GetWidth() / 1000)), N(a)])
        else:
            tracks[board.GetLayerName(t.GetLayer())].append(P(t.GetStart()) + P(t.GetEnd()) +
                                                            [int(round(t.GetWidth() / 1000)), N(t)])

    zones, zst = [], {"zones": 0, "rule_areas": 0, "fill_polygons": 0, "fill_points": 0}
    fill_by_layer = {n: [0, 0] for n in cu}
    for z in board.Zones():
        if z.GetIsRuleArea():
            zst["rule_areas"] += 1
            continue
        zst["zones"] += 1
        for l in z.GetLayerSet().Seq():
            if not pcbnew.IsCopperLayer(l):
                continue
            fl = z.GetFilledPolysList(l)
            if fl is None or fl.OutlineCount() == 0:
                continue
            polys = polyset(fl)
            name = board.GetLayerName(l)
            zst["fill_polygons"] += len(polys)
            zst["fill_points"] += npts(polys)
            fill_by_layer[name][0] += len(polys)
            fill_by_layer[name][1] += npts(polys)
            zones.append({"layer": name, "net": N(z), "name": z.GetZoneName(), "prio": z.GetAssignedPriority(),
                          "polys": polys})

    art = {}
    for name in cu + ART_LAYERS:
        ps = pcbnew.SHAPE_POLY_SET()
        board.ConvertBrdLayerToPolygonalContours(board.GetLayerID(name), ps)
        ps.Simplify()
        art[name] = polyset(ps)

    geo = {"units": "um", "origin_kicad_mm": [OX / 1e6, OY / 1e6], "size": [int(round(bb.GetWidth() / 1000)),
           int(round(bb.GetHeight() / 1000))], "thickness": int(round(board.GetDesignSettings().GetBoardThickness() / 1000)),
           "copper": cu, "nets": nets, "outline": polyset(ops), "footprints": fps, "pads": pads, "tracks": tracks,
           "arcs": arcs, "vias": vias, "zones": zones}
    with open(out_dir + "/geometry.json", "w", encoding="utf-8", newline="\n") as fh:
        json.dump(geo, fh, separators=(",", ":"))
    with open(out_dir + "/art.json", "w", encoding="utf-8", newline="\n") as fh:
        json.dump({"units": "um", "layers": art}, fh, separators=(",", ":"))
    print(json.dumps({"time_s": round(time.time() - t0, 2), "origin_kicad_mm": geo["origin_kicad_mm"], "size_um": geo["size"],
                      "thickness_um": geo["thickness"], "copper": cu, "nets": len(nets) - 1, "footprints": len(fps),
                      "pads": len(pads), "tracks": sum(len(v) for v in tracks.values()),
                      "arcs": sum(len(v) for v in arcs.values()), "vias": len(vias), "zones": zst,
                      "fill_by_layer": fill_by_layer, "art_points": {k: npts(v) for k, v in art.items()}}))


if __name__ == "__main__":
    main()
