"""kicad_markers.py BOARD.kicad_pcb OUT.json -- KiCad Python: what draw.py needs to name DRC markers (exclusions).

KiCad keys a marker by 'check|x|y|main uuid|aux uuid' (nm), x / y the marker's position: a dangling via at the via, a
dangling track at its loose end, an isolated fill island at its outline's first point, a starved thermal (zone, pad)
at the pad. This dumps, from the saved (filled) board, every via / track end, every pad (REF.NUM) and every zone's
filled outlines' first points, with their uuids, in nm.
"""
import json
import sys

import pcbnew

b = pcbnew.LoadBoard(sys.argv[1])
out = {"vias": {}, "tracks": {}, "pads": {}, "zones": {}}
for t in b.GetTracks():
    u = t.m_Uuid.AsString()
    if t.Type() == pcbnew.PCB_VIA_T:
        p = t.GetPosition()
        out["vias"][u] = [p.x, p.y]
    else:
        s, e = t.GetStart(), t.GetEnd()
        out["tracks"][u] = [[s.x, s.y], [e.x, e.y]]
for f in b.GetFootprints():
    for p in f.Pads():
        q = p.GetPosition()
        out["pads"][f"{f.GetReference()}.{p.GetNumber()}"] = [p.m_Uuid.AsString(), q.x, q.y]
for z in b.Zones():
    pts = {}
    for l in z.GetLayerSet().Seq():
        if not z.HasFilledPolysForLayer(l):
            continue
        ps = z.GetFilledPolysList(l)
        pts[b.GetLayerName(l)] = [[ps.COutline(i).CPoint(0).x, ps.COutline(i).CPoint(0).y]
                                  for i in range(ps.OutlineCount())]
    out["zones"][z.m_Uuid.AsString()] = {"name": z.GetZoneName(), "first": pts}
json.dump(out, open(sys.argv[2], "w"))
print(f"markers: {len(out['vias'])} vias, {len(out['tracks'])} tracks, {len(out['pads'])} pads, {len(out['zones'])} zones")
