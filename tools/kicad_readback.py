"""kicad_readback.py -- read a built board (pcbnew BOARD object) back into board-unit polygons / polylines
for view.py's overlay and draw.py's plan-vs-board comparison. Called by kicad_build.py right after it saved the
board (KiCad 10's standalone Python cannot LoadBoard() a board that contains text: its font code needs the
GUI program object), so the readback is of the very BOARD object that was written to the .kicad_pcb.
"""
import json
import os
import math

import pcbnew as p

MAXERR = p.FromMM(0.001)


def readback(b, idmap, ox, oy, mpu, out_path):
    def U(v):
        return [round((p.ToMM(v.x) - ox) / mpu, 6), round((p.ToMM(v.y) - oy) / mpu, 6)]


    def L(n):
        return round(p.ToMM(n) / mpu, 6)


    def polys(ps):
        out = []
        for i in range(ps.OutlineCount()):
            ch = ps.Outline(i)
            out.append([U(ch.CPoint(j)) for j in range(ch.PointCount())])
        return out


    def shape_line(s):
        """Centre line of a graphic as a polyline (+ closed flag)."""
        k = s.GetShape()
        if k == p.SHAPE_T_SEGMENT:
            return [U(s.GetStart()), U(s.GetEnd())], False
        if k in (p.SHAPE_T_ARC, p.SHAPE_T_CIRCLE):
            c = s.GetCenter()
            r = s.GetRadius()
            if k == p.SHAPE_T_CIRCLE:
                a0, sweep = 0.0, 360.0
            else:
                st = s.GetStart()
                a0 = math.degrees(math.atan2(st.y - c.y, st.x - c.x))
                sweep = s.GetArcAngle().AsDegrees()
                mid = s.GetArcMid()
                # make the sweep direction pass through the mid point
                am = math.degrees(math.atan2(mid.y - c.y, mid.x - c.x))
                if (am - a0) % 360 > 180 and sweep > 0:
                    sweep = -sweep
                elif (am - a0) % 360 < 180 and sweep < 0:
                    sweep = -sweep
            n = max(8, int(abs(sweep) / 3))
            pts = []
            for i in range(n + 1):
                a = math.radians(a0 + sweep * i / n)
                pts.append([round((p.ToMM(c.x) + p.ToMM(r) * math.cos(a) - ox) / mpu, 6),
                            round((p.ToMM(c.y) + p.ToMM(r) * math.sin(a) - oy) / mpu, 6)])
            return pts, k == p.SHAPE_T_CIRCLE
        if k == p.SHAPE_T_RECTANGLE:
            a, e = s.GetStart(), s.GetEnd()
            return [U(a), U(p.VECTOR2I(e.x, a.y)), U(e), U(p.VECTOR2I(a.x, e.y))], True
        if k == p.SHAPE_T_POLY:
            ps = s.GetPolyShape()
            return (polys(ps)[0] if ps.OutlineCount() else []), True
        return [], False


    items = []
    for fp in b.GetFootprints():
        ref = fp.GetReference()
        for pad in fp.Pads():
            lays = [p.LSET.Name(l) for l in pad.GetLayerSet().Seq()]
            cu = [l for l in pad.GetLayerSet().Seq() if p.IsCopperLayer(l)]
            cu = [l for l in cu if pad.FlashLayer(l)]  # copper only where the pad is flashed (removed when unconnected)
            by_layer = {}
            for l in cu:
                ps = p.SHAPE_POLY_SET()
                pad.TransformShapeToPolygon(ps, l, 0, MAXERR, p.ERROR_INSIDE)
                by_layer[p.LSET.Name(l)] = polys(ps)
            d = pad.GetDrillSize()
            mask = {}  # mask openings: the pad grown by its solder mask expansion (as KiCad plots it)
            for l in pad.GetLayerSet().Seq():
                if l in (p.F_Mask, p.B_Mask):
                    ps = p.SHAPE_POLY_SET()
                    pad.TransformShapeToPolygon(ps, l, pad.GetSolderMaskExpansion(l), MAXERR, p.ERROR_INSIDE)
                    mask[p.LSET.Name(l)] = polys(ps)
            items.append({"kind": "pad", "ref": ref, "pad": pad.GetNumber(), "net": pad.GetNetname(),
                          "mask_by_layer": mask,
                          "at": U(pad.GetPosition()), "layers": lays, "flashed": [p.LSET.Name(l) for l in cu],
                          "polys": by_layer[p.LSET.Name(cu[0])] if cu else [], "polys_by_layer": by_layer,
                          "angle": pad.GetOrientationDegrees(),
                          "drill": [L(d.x), L(d.y)] if d.x > 0 else None,
                          "attrib": {p.PAD_ATTRIB_SMD: "smd", p.PAD_ATTRIB_PTH: "pth", p.PAD_ATTRIB_NPTH: "npth",
                                     p.PAD_ATTRIB_CONN: "conn"}.get(pad.GetAttribute(), "?")})
        r = fp.Reference()  # the designator (draw.py labels)
        ps = p.SHAPE_POLY_SET()
        if r.IsVisible():
            r.TransformTextToPolySet(ps, 0, MAXERR, p.ERROR_INSIDE)  # the glyphs (TransformShapeToPolygon gives the box)
            ps.Fracture()  # holes (in 0, 4, 8, R ...) joined to the outline, so filling the outline is right
        sz = r.GetTextSize()
        items.append({"kind": "label", "ref": ref, "layer": p.LSET.Name(r.GetLayer()), "visible": bool(r.IsVisible()),
                      "at": U(r.GetPosition()), "rot": r.GetTextAngleDegrees(), "size": [L(sz.y), L(sz.x)],
                      "thick": L(r.GetTextThickness()), "mirror": bool(r.IsMirrored()), "polys": polys(ps)})
        for g in fp.GraphicalItems():
            if isinstance(g, p.PCB_TEXT):
                ps = p.SHAPE_POLY_SET()
                g.TransformTextToPolySet(ps, 0, MAXERR, p.ERROR_INSIDE)
                ps.Fracture()
                for poly in polys(ps):
                    items.append({"kind": "graphic", "layer": p.LSET.Name(g.GetLayer()), "ref": ref, "poly": poly,
                                  "closed": True, "filled": True})
            if isinstance(g, p.PCB_SHAPE):
                pts, closed = shape_line(g)
                ln = p.LSET.Name(g.GetLayer())
                gid = idmap.get(g.m_Uuid.AsString(), "")
                if gid:  # a decided board graphic held by a footprint (MW1: the mask windows, board Compact_Pro_PN_714_REV_D step 8)
                    items.append({"kind": "graphic", "id": gid, "layer": ln, "poly": pts, "closed": closed,
                                  "w": L(g.GetWidth()), "filled": bool(g.IsSolidFill())})
                    continue
                items.append({"kind": "court" if "CrtYd" in ln else "graphic", "layer": ln, "ref": ref,
                              "poly": pts, "closed": closed, "w": L(g.GetWidth()), "filled": bool(g.IsSolidFill())})
        # the part's fields (not Reference / Value; empty built-in Datasheet / Description left out), which of them are
        # shown, and the schematic link (path, sheet name / file; empty when not linked)
        flds = {f.GetName(): f.GetText() for f in fp.GetFields()
                if f.GetName() not in ("Reference", "Value", "Footprint") and (f.GetText() or f.GetId() == 0)}
        items.append({"kind": "footprint", "ref": ref, "at": U(fp.GetPosition()), "rot": fp.GetOrientationDegrees(),
                      "value": fp.GetValue(), "fields": flds,
                      "fields_shown": [n for f in fp.GetFields() for n in [f.GetName()] if n in flds and f.IsVisible()],
                      "path": fp.GetPath().AsString(), "sheetname": fp.GetSheetname(), "sheetfile": fp.GetSheetfile(),
                      "side": "bottom" if fp.IsFlipped() else "top", "fp": fp.GetFPID().GetLibItemName().wx_str(),
                      "models": [{"file": m.m_Filename, "offset": [m.m_Offset.x, m.m_Offset.y, m.m_Offset.z],
                                  "rotate": [m.m_Rotation.x, m.m_Rotation.y, m.m_Rotation.z],
                                  "scale": [m.m_Scale.x, m.m_Scale.y, m.m_Scale.z]} for m in fp.Models()]})

    for t in b.GetTracks():
        tid = idmap.get(t.m_Uuid.AsString(), "")
        if t.Type() == p.PCB_VIA_T:
            via = p.Cast_to_PCB_VIA(t) if hasattr(p, "Cast_to_PCB_VIA") else t
            top, bot = via.TopLayer(), via.BottomLayer()
            lays = [p.LSET.Name(l) for l in p.LSET.AllCuMask(b.GetCopperLayerCount()).Seq()
                    if via.IsOnLayer(l)]
            flashed = [l for l in lays if via.FlashLayer(getattr(p, l.replace(".", "_")))]
            mask = [n for l, n in ((p.F_Mask, "F.Mask"), (p.B_Mask, "B.Mask")) if via.IsOnLayer(l)]  # not tented
            items.append({"kind": "via", "id": tid, "at": U(via.GetPosition()), "dia": L(via.GetWidth(top)),
                          "drill": L(via.GetDrillValue()), "net": via.GetNetname(), "layers": lays,
                          "flashed": flashed, "span": [p.LSET.Name(top), p.LSET.Name(bot)], "mask": mask,
                          "dia_by_layer": {l: L(via.GetWidth(getattr(p, l.replace(".", "_")))) for l in lays},
                          "mask_dia": L(via.GetWidth(top) + 2 * via.GetSolderMaskExpansion())})
        else:
            ps = p.SHAPE_POLY_SET()
            t.TransformShapeToPolygon(ps, t.GetLayer(), 0, MAXERR, p.ERROR_INSIDE)
            items.append({"kind": "track", "id": tid, "layer": p.LSET.Name(t.GetLayer()), "net": t.GetNetname(),
                          "a": U(t.GetStart()), "b": U(t.GetEnd()), "w": L(t.GetWidth()), "poly": polys(ps)[0]})

    for z in b.Zones():
        zid = idmap.get(z.m_Uuid.AsString(), "")
        for l in z.GetLayerSet().Seq():
            ln = p.LSET.Name(l)
            filled = []
            if not z.GetIsRuleArea() and z.HasFilledPolysForLayer(l):
                fp_ = z.GetFilledPolysList(l)
                filled = polys(fp_)
            items.append({"kind": "zone", "id": zid, "layer": ln, "net": z.GetNetname(),
                          "outline": polys(z.Outline())[0], "filled": filled, "rule_area": z.GetIsRuleArea()})

    for d in b.GetDrawings():
        gid = idmap.get(d.m_Uuid.AsString(), "")
        ln = p.LSET.Name(d.GetLayer())
        if isinstance(d, p.PCB_SHAPE):
            pts, closed = shape_line(d)
            items.append({"kind": "edge" if ln == "Edge.Cuts" else "graphic", "id": gid, "layer": ln,
                          "poly": pts, "closed": closed, "w": L(d.GetWidth()), "filled": bool(d.IsSolidFill())})
        elif isinstance(d, p.PCB_TEXT):
            ps = p.SHAPE_POLY_SET()
            d.TransformTextToPolySet(ps, 0, MAXERR, p.ERROR_INSIDE)  # glyphs, holes joined to the outline
            ps.Fracture()
            for poly in polys(ps):
                items.append({"kind": "graphic", "id": gid, "layer": ln, "poly": poly, "closed": True, "filled": True})

    # the page frame's title block, in draw.py title_block_plan's shape (a key of its own, not an item: samecopper
    # compares the items only)
    tb = b.GetTitleBlock()
    tbv = {"title": tb.GetTitle()}
    for k, v in (("date", tb.GetDate()), ("rev", tb.GetRevision()), ("company", tb.GetCompany())):
        if v:
            tbv[k] = v
    com = [tb.GetComment(i) for i in range(9)]
    while com and not com[-1]:
        com.pop()
    tbv["comments"] = com
    tmp = out_path + ".tmp"  # written whole, then renamed: tools reading it meanwhile never see half a file
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump({"units_per_mm": 1 / mpu, "items": items, "title_block": tbv}, fh)
    os.replace(tmp, out_path)
    return len(items)
