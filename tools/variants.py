"""Fab variants: decisions/variants/<name>.yaml (+ part files <name>.<part>.yaml) adapts a copy of the decisions to one
fab's limits (step 9).

The faithful design stays as decided; `draw.py BOARD --variant NAME` loads the decisions, applies the variant's
entries to them in memory (nothing is written back) and builds the variant into <board folder>/<NAME>/
(tools/paths.py variant_out). Each entry is a decision with its note; this module only applies them as written and lists problems (unknown fields, names that
do not exist), like decisions.py.

Fields of a variant file (lengths in board units, or "0.09mm"):
  fab, source, note                  who the variant is for, where its limits come from
  min_track: {value, note}           every track narrower than `value` is drawn at `value`
  via_drill: {value, note}           every via hole smaller than `value` is drilled at `value` (pads unchanged)
  zone_min_width: {value, note}      every zone whose minimum width is below `value` gets `value`
  silk_min_line: {value, note}       silkscreen lines / arcs / rectangles / unfilled circles narrower than `value`
                                     are drawn at `value`; filled polygons narrower than `value` somewhere get an
                                     outline stroke of `value` (the mark grows by value / 2 all round; one already
                                     >= `value` wide everywhere stays as drawn: board Compact_PN_297_REV_2, 2026-12-01); filled circles
                                     smaller than `value` across grow to `value`; texts are not changed
  rules: {key: {value, note}}        board.yaml `rules` values replaced (min_track, clearance, hole_clearance, ...)
  drop_rules: [{rule, note}]         rules.yaml entries left out
  add_rules: [rule entries]          extra custom rules (the fields of rules.yaml entries)
  mask: [{fp, mask, pads?, note}]    a land type's mask expansion (`pads`: those pads' own `mask` instead);
        [{ref, mask, pads?, note}]   or one part's own mask expansion (parts.yaml `mask`; with `pads` only those pads
                                     of that part: parts.yaml `mask_pads`), its land type unchanged
  pads: [{fp, pad, note, <fields>}]  a land type's pad: the given pad fields replaced (pts, size, at, shape, r, ...;
                                     e.g. a land's corner trimmed for the fab's copper-to-edge distance)
  track_paths: [{track, path, note}] a track's path replaced (a nudge for the fab's spacing; same fields as tracks)
  zones: [{zone, note, <fields>}]    a zone's fields replaced (pts, holes, clearance, min_width, thermal_gap,
                                     thermal_spoke, priority, smoothing, smooth_r), applied after zone_min_width
  exclusions: [exclusion entries]    DRC findings accepted in this variant only (the fields of exclusions.yaml)
  graphics: [{id, note, <fields>}]   a board graphic's geometry replaced (pts, c, r, w, a0, a1; e.g. a mask opening
                                     drawn as a graphic, narrowed for the fab's mask bridge); applied after
                                     silk_min_line, so an entry is the shape's final geometry
            [{fp, n, note, <fields>}] the same for a footprint's graphic: the n-th (from 1) of its graphics list
                                     (e.g. a silk mark widened in one direction; board Compact_PN_297_REV_2, 2026-12-01)
            [{id, layer, kind, note, <fields>}] a NEW board graphic (an id no graphics/*.yaml entry has, with every
                                     field of a graphics entry: e.g. a mask opening merging two land openings
                                     where the original prints one; sensor boards, G5 2026-12-03)
  vias: [{via, note, <fields>}]      a via's fields replaced (at, dia, dia_inner, dia_layers: a nudge or a smaller pad
                                     for the fab's hole clearance); tracks that end on a moved via by name follow it
"""
from __future__ import annotations

import fa

TOP = {"fab", "source", "note", "min_track", "via_drill", "zone_min_width", "silk_min_line", "rules", "drop_rules",
       "add_rules", "mask", "pads", "graphics", "track_paths", "vias", "zones", "exclusions"}
ZONE_FIELDS = {"pts", "holes", "clearance", "min_width", "thermal_gap", "thermal_spoke", "priority", "smoothing",
               "smooth_r"}
GRAPHIC_FIELDS = {"pts", "c", "r", "w", "a0", "a1"}
VIA_FIELDS = {"at", "dia", "dia_inner", "dia_layers"}
PAD_FIELDS = {"shape", "at", "size", "rot", "r", "pts", "chamfer", "corners"}
SILK = {"F.SilkS", "B.SilkS"}


def load(D, name: str) -> dict:
    """variants/<name>.yaml, plus its part files variants/<name>.<part>.yaml (sorted; so that separate drafters can
    each keep their own entries): list fields are joined in file order, `rules` mappings merged (a key given twice is
    an error), the other fields only in the main file."""
    f = D.dir / "variants" / f"{name}.yaml"
    if not f.is_file():
        fa.die(f"no variant file {f}")
    V = fa.load_yaml(f) or {}
    if not isinstance(V, dict):
        fa.die(f"{f}: a variant file is a mapping")
    for pf in sorted(f.parent.glob(f"{name}.*.yaml")):
        P = fa.load_yaml(pf) or {}
        if not isinstance(P, dict):
            fa.die(f"{pf}: a variant part file is a mapping")
        for k, v in P.items():
            if isinstance(v, list):
                if not isinstance(V.get(k, []), list):
                    fa.die(f"{pf.name}: {k} is a list here but not in {f.name}")
                V[k] = list(V.get(k) or []) + v
            elif k == "rules" and isinstance(v, dict):
                R = dict(V.get("rules") or {})
                for rk, rv in v.items():
                    if rk in R:
                        fa.die(f"{pf.name}: rules.{rk} is already given in another variant file")
                    R[rk] = rv
                V["rules"] = R
            else:
                fa.die(f"{pf.name}: field {k!r} belongs in {f.name} (part files hold lists and rules only)")
    return V


def apply(D, name: str) -> dict:
    """Apply variant `name` to the loaded decisions D (in place). Returns the variant's data."""
    V = load(D, name)
    where = f"variants/{name}.yaml"
    for k in V:
        if k not in TOP:
            D.problems.append(f"{where}: unknown field {k!r} (allowed: {', '.join(sorted(TOP))})")

    def value(key):
        e = V.get(key)
        if e is None:
            return None
        if not isinstance(e, dict) or "value" not in e or "note" not in e:
            D.problems.append(f"{where}: {key} must be {{value, note}}")
            return None
        return D.L(e["value"])

    moved = 0
    for i, e in enumerate(V.get("vias") or []):
        w = f"{where} vias entry {i + 1}"
        if not isinstance(e, dict) or "via" not in e or "note" not in e:
            D.problems.append(f"{w}: must be {{via, note, <via fields>}}")
            continue
        bad = set(e) - VIA_FIELDS - {"via", "note"}
        if bad:
            D.problems.append(f"{w}: fields {', '.join(sorted(bad))} cannot be replaced (allowed: {', '.join(sorted(VIA_FIELDS))})")
        v = D.via_index.get(str(e["via"]))
        if v is None:
            D.problems.append(f"{w}: no via {e['via']!r}")
            continue
        for k in VIA_FIELDS & set(e):
            v[k] = e[k]
        moved += "at" in e
        D.info.append(f"variant {name}: via {e['via']}: {', '.join(sorted(VIA_FIELDS & set(e)))} replaced")
    if moved:
        D._resolve_tracks()  # tracks that end on a moved via by name follow it
    by_id = {str(t["id"]): t for t in D.tracks}
    for i, e in enumerate(V.get("track_paths") or []):
        w = f"{where} track_paths entry {i + 1}"
        if not isinstance(e, dict) or "track" not in e or "path" not in e or "note" not in e:
            D.problems.append(f"{w}: must be {{track, path, note}}")
            continue
        t = by_id.get(str(e["track"]))
        if t is None:
            D.problems.append(f"{w}: no track {e['track']!r}")
            continue
        pts = []
        for q in e["path"]:
            xy, named = D.resolve(q, w)
            pts.append(xy)
            if named and named[2] is not None and named[2] != t.get("net"):
                D.problems.append(f"{w}: ends on {named[0]} {named[1]} of net {named[2]}, track net is {t.get('net')}")
        t["path"], t["_pts"] = e["path"], pts
        D.info.append(f"variant {name}: track {e['track']} path replaced ({len(pts)} points)")
    v = value("min_track")
    if v is not None:
        n = 0
        for t in D.tracks:
            if D.L(t["w"]) < v - 1e-9:
                t["w"] = v
                n += 1
        D.info.append(f"variant {name}: {n} tracks widened to {v:g} {D.b.units} (min_track)")
    v = value("via_drill")
    if v is not None:
        n = 0
        for via in D.vias:
            if D.L(via["drill"]) < v - 1e-9:
                via["drill"] = v
                n += 1
        D.info.append(f"variant {name}: {n} via holes set to {v:g} {D.b.units} (via_drill)")
    v = value("zone_min_width")
    if v is not None:
        n = 0
        for z in D.zones:
            if not z.get("keepout") and z.get("min_width") is not None and D.L(z["min_width"]) < v - 1e-9:
                z["min_width"] = v
                n += 1
        D.info.append(f"variant {name}: {n} zones' minimum width set to {v:g} {D.b.units} (zone_min_width)")
    v = value("silk_min_line")
    if v is not None:
        n = 0

        def narrower(g, w):
            """True if the filled polygon (with its stroke w) is narrower than v somewhere: an opening by v (shrunk by
            v / 2, grown back by v / 2, mitred joins, so square and other polygon corners come back) does not give it
            back whole (board Compact_PN_297_REV_2 step 9, the user's q3a: filled marks already >= v wide stay as drawn)."""
            from shapely.geometry import Polygon
            pts = [D.pt(q, "silk_min_line") for q in g.get("pts") or []]
            if len(pts) < 3:
                return True
            P = Polygon(pts).buffer(0)
            if w > 0:
                P = P.buffer(w / 2, join_style=2)
            r = v / 2 - 1e-6
            return P.difference(P.buffer(-r, join_style=2).buffer(r, join_style=2)).area > 1e-3

        def widen(g):
            if g.get("layer") not in SILK:
                return 0
            k = g.get("kind")
            w = D.L(g.get("w", 0) or 0)
            if k in ("line", "arc") or (k in ("rect", "circle") and not g.get("fill")):
                if w < v - 1e-9:
                    g["w"] = v
                    return 1
            elif k == "poly" and g.get("fill", True):
                if w < v - 1e-9 and narrower(g, w):  # a filled mark already >= v wide everywhere stays as drawn
                    g["w"] = v
                    return 1
            elif k == "circle" and g.get("fill"):
                if 2 * D.L(g["r"]) + w < v - 1e-9:
                    g["w"] = v - 2 * D.L(g["r"])
                    return 1
            return 0

        for g in D.graphics:
            n += widen(g)
        for fp in D.footprints.values():
            for g in fp.get("graphics", []) or []:
                n += widen(g)
        D.info.append(f"variant {name}: {n} silkscreen shapes widened to {v:g} {D.b.units} (silk_min_line)")
    zby = {str(z.get("id")): z for z in D.zones}
    for i, e in enumerate(V.get("zones") or []):
        w = f"{where} zones entry {i + 1}"
        if not isinstance(e, dict) or "zone" not in e or "note" not in e:
            D.problems.append(f"{w}: must be {{zone, note, <zone fields>}}")
            continue
        bad = set(e) - ZONE_FIELDS - {"zone", "note"}
        if bad:
            D.problems.append(f"{w}: fields {', '.join(sorted(bad))} cannot be replaced (allowed: {', '.join(sorted(ZONE_FIELDS))})")
        z = zby.get(str(e["zone"]))
        if z is None:
            D.problems.append(f"{w}: no zone {e['zone']!r}")
            continue
        for k in ZONE_FIELDS & set(e):
            z[k] = e[k]
        if "pts" in e:
            z["_pts"] = D.poly_pts(z.get("pts"), w)
        if "holes" in e:
            z["_holes"] = [D.poly_pts(h, w) for h in (z.get("holes") or [])]
        D.info.append(f"variant {name}: zone {e['zone']}: {', '.join(sorted(ZONE_FIELDS & set(e)))} replaced")
    have_x = {str(x["id"]) for x in D.exclusions}
    for i, r in enumerate(V.get("exclusions") or []):
        w = f"{where} exclusions entry {i + 1}"
        if not isinstance(r, dict):
            D.problems.append(f"{w}: must be a mapping")
            continue
        D._fields(r, "exclusion", w)
        if str(r.get("id")) in have_x:
            D.problems.append(f"{w}: id {r.get('id')!r} is already in exclusions.yaml")
        D.exclusions.append(dict(r, _where=w))
    if V.get("exclusions"):
        n0 = len(D.problems)
        D._check_exclusions()
        D.problems[n0:] = list(dict.fromkeys(D.problems[n0:]))
    rules = V.get("rules") or {}
    if not isinstance(rules, dict):
        D.problems.append(f"{where}: rules must be a mapping key: {{value, note}}")
        rules = {}
    D.board = dict(D.board)
    D.board["rules"] = dict(D.board.get("rules") or {})
    for k, e in rules.items():
        if not isinstance(e, dict) or "value" not in e or "note" not in e:
            D.problems.append(f"{where}: rules.{k} must be {{value, note}}")
            continue
        D.board["rules"][k] = e["value"]
    have = {str(r["id"]) for r in D.rules}
    drop = set()
    for i, e in enumerate(V.get("drop_rules") or []):
        if not isinstance(e, dict) or "rule" not in e or "note" not in e:
            D.problems.append(f"{where}: drop_rules entry {i + 1} must be {{rule, note}}")
            continue
        if str(e["rule"]) not in have:
            D.problems.append(f"{where}: drop_rules names {e['rule']!r}, which is not in rules.yaml")
        drop.add(str(e["rule"]))
    D.rules = [r for r in D.rules if str(r["id"]) not in drop]
    for i, r in enumerate(V.get("add_rules") or []):
        w = f"{where} add_rules entry {i + 1}"
        if not isinstance(r, dict):
            D.problems.append(f"{w}: must be a mapping")
            continue
        D._fields(r, "rule", w)
        if str(r.get("id")) in have:
            D.problems.append(f"{w}: id {r.get('id')!r} is already in rules.yaml")
        r = dict(r, _where=w)
        D.rules.append(r)
    gby = {str(g.get("id")): g for g in D.graphics}
    for i, e in enumerate(V.get("graphics") or []):
        w = f"{where} graphics entry {i + 1}"
        if not isinstance(e, dict) or "note" not in e or ("id" in e) == ("fp" in e and "n" in e):
            D.problems.append(f"{w}: must be {{id, note, <graphic fields>}} or {{fp, n, note, <graphic fields>}}")
            continue
        if "id" in e and str(e["id"]) not in gby and "layer" in e and "kind" in e:
            # G5 (orchestrator, 2026-12-03; drafter v9pm): a NEW board graphic, with every field of a graphics/*.yaml
            # entry (e.g. a mask opening that merges two land openings where the original prints one)
            g = dict(e)
            D._fields(g, "graphic", w)
            g["_where"] = w
            if g.get("holes") is not None:
                g["_holes"] = [D.poly_pts(h, w) for h in g["holes"]]
            D.graphics.append(g)
            gby[str(e["id"])] = g
            D.info.append(f"variant {name}: graphic {e['id']} added ({e['layer']} {e['kind']})")
            continue
        bad = set(e) - GRAPHIC_FIELDS - {"id", "fp", "n", "note"}
        if bad:
            D.problems.append(f"{w}: fields {', '.join(sorted(bad))} cannot be replaced (allowed: {', '.join(sorted(GRAPHIC_FIELDS))})")
        if "id" in e:
            g, gname = gby.get(str(e["id"])), str(e["id"])
        else:  # a footprint's graphic: its n-th entry (from 1) in the footprint file's graphics list
            gl = (D.footprints.get(e["fp"]) or {}).get("graphics") or []
            gname = f"{e['fp']} graphic {e['n']}"
            g = gl[e["n"] - 1] if isinstance(e["n"], int) and 1 <= e["n"] <= len(gl) else None
        if g is None:
            D.problems.append(f"{w}: no graphic {gname!r}")
            continue
        for k in GRAPHIC_FIELDS & set(e):
            g[k] = e[k]
        D.info.append(f"variant {name}: graphic {gname}: {', '.join(sorted(GRAPHIC_FIELDS & set(e)))} replaced")
    for i, e in enumerate(V.get("pads") or []):
        w = f"{where} pads entry {i + 1}"
        if not isinstance(e, dict) or "fp" not in e or "pad" not in e or "note" not in e:
            D.problems.append(f"{w}: must be {{fp, pad, note, <pad fields>}}")
            continue
        bad = set(e) - PAD_FIELDS - {"fp", "pad", "note"}
        if bad:
            D.problems.append(f"{w}: fields {', '.join(sorted(bad))} cannot be replaced (allowed: {', '.join(sorted(PAD_FIELDS))})")
        fp = D.footprints.get(e["fp"])
        pd = next((q for q in (fp or {}).get("pads", []) if str(q.get("num")) == str(e["pad"])), None)
        if pd is None:
            D.problems.append(f"{w}: no pad {e['fp']}.{e['pad']}")
            continue
        for k in PAD_FIELDS & set(e):
            pd[k] = e[k]
        D.info.append(f"variant {name}: pad {e['fp']}.{e['pad']}: {', '.join(sorted(PAD_FIELDS & set(e)))} replaced")
        if "at" in e:  # G5 (orchestrator, 2026-12-03; drafter v9ze): the pads' board positions (readback check, track
            # ends named by pad) follow a moved pad: the index was made before the variant was applied
            D.pad_index = D._place_pads()
    parts = {str(p["ref"]): p for p in D.parts}
    for i, e in enumerate(V.get("mask") or []):
        w = f"{where} mask entry {i + 1}"
        if isinstance(e, dict) and "ref" in e and "fp" not in e:
            if "mask" not in e or "note" not in e:
                D.problems.append(f"{w}: a part's entry must be {{ref, mask, pads?, note}}")
            elif str(e["ref"]) not in parts:
                D.problems.append(f"{w}: no part {e['ref']!r}")
            elif e.get("pads") is None:
                parts[str(e["ref"])]["mask"] = e["mask"]
            else:  # only those pads of this one part (parts.yaml `mask_pads`), its other pads and land type unchanged
                pt = parts[str(e["ref"])]
                nums = {str(q.get("num")) for q in (D.footprints.get(pt["fp"]) or {}).get("pads", [])}
                bad = sorted({str(x) for x in e["pads"]} - nums)
                if bad:
                    D.problems.append(f"{w}: {pt['fp']} (part {e['ref']}) has no pad(s) {', '.join(bad)}")
                else:
                    mp = dict(pt.get("mask_pads") or {})
                    mp.update({str(x): e["mask"] for x in e["pads"]})
                    pt["mask_pads"] = mp
            continue
        if not isinstance(e, dict) or "fp" not in e or "mask" not in e or "note" not in e:
            D.problems.append(f"{w}: must be {{fp, mask, pads?, note}} or {{ref, mask, note}}")
            continue
        fp = D.footprints.get(e["fp"])
        if fp is None:
            D.problems.append(f"{w}: no footprint {e['fp']!r}")
            continue
        if e.get("pads") is None:
            fp["mask"] = e["mask"]
            for pt in D.parts:  # the variant's value replaces the parts' own values too
                if pt["fp"] == e["fp"]:
                    pt.pop("mask", None)
        else:
            nums = {str(p) for p in e["pads"]}
            got = set()
            for pd in fp["pads"]:
                if str(pd.get("num")) in nums:
                    pd["mask"] = e["mask"]
                    got.add(str(pd.get("num")))
            if got != nums:
                D.problems.append(f"{w}: {e['fp']} has no pad(s) {', '.join(sorted(nums - got))}")
    return V
