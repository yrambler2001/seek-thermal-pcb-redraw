# pcb_faithful -- boards Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 redrawn from their layer photos, every element decided by the agent

> 2026-12-12: `out/` became `output/` (the user's layout; schematic/output_layout.yaml, tools/paths.py).
> `<board folder>` = `output/camera/<model>/<revision>/` for the four camera boards (e.g.
> `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/`) or `output/sensor/<board>/` (e.g. `output/sensor/S206 32FPS/`);
> inside it the KiCad project, `fab/<set>/<set> <finish>/`, `boardview/`, `schematic review/`, `pcb review/`, and
> the variant builds `jlcpcb/`, `pcbway/`; pairs in `output/pairs/<sensor> + <main>/`; the user's drawing copies in
> `output/user/<board> draw/` (the rest removed 2026-12-13). Folder names have spaces (quote them in commands), file names
> are unchanged. Folders that no longer exist (old trees, old comparison pages) keep their old out/ paths.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths and board names of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

Goal: a production-ready, faithful KiCad 10 design of PCB **board Mosaic_PCB604_REV_B** (6 copper layers, outline, holes, mask,
silkscreen, footprints; KiCad project + Gerber and drill files), redrawn from the photos of its ground-down layers.
**Board Mosaic_PCB604_REV_B is complete** (steps 1-9). **Board Nano_PCB5070_REV_8** follows with the same method and tools (started 2026-11-23):
its inputs, user decisions, measurements, status and next steps are in **`pcb/Nano_PCB5070_REV_8/README.md`**; this file keeps the
principle, conventions, decision-file fields and tools (shared by both boards) and board Mosaic_PCB604_REV_B's own record. Every
tool takes the board as its first argument (`draw.py Nano_PCB5070_REV_8`, `view.py Nano_PCB5070_REV_8 ...`). **Board Compact_Pro_PN_714_REV_D** (started
2026-11-26, same method; the user's order: Compact_Pro_PN_714_REV_D, then Compact_PN_297_REV_2, then the schematic): **`pcb/Compact_Pro_PN_714_REV_D/README.md`**.

## The principle (the user's, non-negotiable)

**The agent decides every element of the design**: outline, holes, each part's position and rotation, the
netlist, every track path and width, vias, zone outlines, silkscreen, mask. **Scripts make no decisions.**

- **Decision files** (`pcb/Mosaic_PCB604_REV_B/decisions/`): every decision is written down, one entry per element, with a short
  `note:` giving the photo evidence. Fine-tuning a place = editing its entry.
- **Draw script** (`tools/draw.py`): turns the decision files into KiCad exactly as written -- no snapping, no
  auto-fixing. It reports anything odd (unknown names, a pad in two nets, off-45-degree segments, a track
  ending on a pad of another net, ...) instead of resolving it.
- **View tool** (`tools/view.py`): photo crop with a coordinate grid and the current drawing over it -- for
  deciding and for checking.
- **Measure tool** (`tools/measure.py`, report-only, approved by the user): answers questions with numbers
  (copper width across a line, a via / ring centre, a pad's sides, edge positions). It never changes the design.
- **Validation by agents**: each area is checked by an independent reviewer agent that sees only the photos and
  the drawing (view / measure / items tools), not the drafter's notes. The netlist is read independently twice
  (DRC cannot catch a misread connection). Then KiCad DRC down to zero, then the user's own review in KiCad
  with the photos under the board as locked reference images on user layers.

The earlier automated project (`uploads\pcb_redesign`) is ignored completely (its netlist, positions,
measurements, outputs); everything here comes from the photos and the user's own files.

## Conventions (agreed with the user 2026-11-22)

| Item | Convention |
|---|---|
| Units | **mil** in all decision files. A value may carry its own unit as a string: `"0.8mm"`, `"31.5mil"`. |
| Axes | x right, **y down** (KiCad's own axes); origin = **top-left corner of the outline** (set in step 2). |
| KiCad page | board (0, 0) sits at page (4000, 4000) mil = (101.6, 101.6) mm (`board.yaml: kicad_origin`); KiCad's grid origin and aux origin are put there, so KiCad shows the same numbers relative to the grid origin. |
| File format | YAML, **one line per element** (flow mapping), `note:` with the photo evidence; comments allowed. |
| Track ends | a path point is `[x, y]`, or a pad name `REF.NUM` (exactly that pad's centre), or a via id (its centre). |
| Angles | degrees; KiCad's sense (positive = counter-clockwise on screen). Arc angles `a0`, `a1`: 0 = +x, 90 = +y (down); the arc runs from a0 to a1. |
| Footprints | defined as seen from the top (`footprints/<name>.yaml`); a part with `side: bottom` is flipped the KiCad way: footprint-local y is mirrored, then the part is rotated by `rot` (= the orientation KiCad shows). |
| Generated files | `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/` (KiCad project) and `work/Mosaic_PCB604_REV_B/` (plan, readback, views) are regenerated by `draw.py` -- **never edit them by hand** (a redraw overwrites them). Changes go into the decision files. |

## Layout

```
pcb/                     the boards' source folders (since 2026-12-13): pcb/<board>/ (inputs, decisions, netlist,
                         reviews, models; one per board) and pcb/sensors_common/; generated files go to output/
                         and work/<board>/ (tools/paths.py: board_dir, board_out)
docs/                    the docs: docs/METHOD.md (this file), docs/DRAFTING.md, docs/SCHEMATIC.md,
                         docs/SENSORS.md, docs/FIRMWARE.md; the root's own README: the short public overview
pcb/Nano_PCB5070_REV_8/      board Nano_PCB5070_REV_8, same layout as pcb/Mosaic_PCB604_REV_B/ (pcb/Nano_PCB5070_REV_8/README.md: its inputs, decisions, results, status)
pcb/Compact_Pro_PN_714_REV_D/ board Compact_Pro_PN_714_REV_D, same layout (pcb/Compact_Pro_PN_714_REV_D/README.md; started 2026-11-26)
pcb/Compact_PN_297_REV_2/    board Compact_PN_297_REV_2, same layout (pcb/Compact_PN_297_REV_2/README.md; started 2026-11-30)
docs/SENSORS.md               the five sensor boards (started 2026-12-01): shared inputs, the user's decisions, method, status,
                         checkpoints S1a-S5; one folder each, same layout: pcb/S206_32FPS/ pcb/S206_8FPS/ pcb/S304_18FPS/ pcb/S304_9FPS/ pcb/S304_Nano_27FPS/
docs/SCHEMATIC.md             the schematic for all nine boards (started 2026-12-04): method research, the user's
                         answers, status; agent reports in schematic/reviews/
pcb/Mosaic_PCB604_REV_B/inputs.yaml photos per layer (read-only inputs; relative paths into ..\aligned_canon-v2-repaired-preview)
pcb/Mosaic_PCB604_REV_B/decisions/frame.yaml photo pixel <-> board mapping (units, scale, rotation, origin)
pcb/Mosaic_PCB604_REV_B/decisions/board.yaml stackup, thickness, rules, net class, KiCad origin
pcb/Mosaic_PCB604_REV_B/decisions/outline.yaml Edge.Cuts: lines / arcs / circles
pcb/Mosaic_PCB604_REV_B/decisions/footprints/<name>.yaml land patterns (pads, courtyard, fab, silk)
                         (board.yaml `footprint_dirs: [<folder>]` adds shared folders, paths from pcb/ (tools/paths.py
                         PCB_ROOT): the sensor boards' `footprint_dirs: [sensors_common/footprints]` = the folder
                         pcb/sensors_common/footprints/; a board's own file of the same name wins)
pcb/Mosaic_PCB604_REV_B/decisions/parts.yaml placed parts (also parts/<area>.yaml, one file per drafter)
pcb/Mosaic_PCB604_REV_B/decisions/nets.yaml netlist (net -> pads)
pcb/Mosaic_PCB604_REV_B/decisions/tracks/<layer>.yaml tracks per copper layer (F.Cu, In1.Cu .. In4.Cu, B.Cu);
                         also tracks/<layer>/<area>.yaml (one file per drafter; layer = folder name)
pcb/Mosaic_PCB604_REV_B/decisions/vias.yaml vias (also vias/<area>.yaml)
pcb/Mosaic_PCB604_REV_B/decisions/zones.yaml copper zones and keep-outs (also zones/<area>.yaml)
pcb/Mosaic_PCB604_REV_B/decisions/graphics.yaml silkscreen / mask / other drawings and texts (also graphics/<area>.yaml)
pcb/Mosaic_PCB604_REV_B/decisions/labels/<area>.yaml designators: where each part's reference text is printed (step 7)
pcb/Mosaic_PCB604_REV_B/decisions/exclusions.yaml DRC findings accepted as the original has them (step 8)
pcb/Mosaic_PCB604_REV_B/decisions/fab.yaml fab output sets, finishes, Gerber / drill / assembly options, fab notes (step 9)
pcb/Mosaic_PCB604_REV_B/decisions/variants/<name>.yaml a fab variant: the decisions adapted to one fab's limits (step 9)
output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/<set>/  fab outputs (fab.py): one folder + zip per finish, assembly/, STEP (git-ignored)
output/camera/Mosaic PCB604/Mosaic PCB604 REV B/<variant>/  a variant's KiCad project (draw.py --variant; git-ignored)
pcb/Mosaic_PCB604_REV_B/reviews/ reviewer reports (text)
docs/DRAFTING.md              rules for drafter / reader / reviewer agents (tools, evidence rules, file rules)
selftest/                a small fake board exercising every decision kind (tool test; photos only as background)
tools/                   fa.py (shared), measure.py, view.py, items.py, draw.py, decisions.py, kicad_build.py, kicad_readback.py,
                         netcheck.py, trackcheck.py, zonecheck.py, maskcheck.py (report-only checks),
                         kicad_photos.py (the layer photos + layer presets in the built board, viewing aid; an inner
                         layer without a photo takes inputs.yaml kicad_layer_photo's: the sensor boards' raw X-ray;
                         inputs.yaml kicad_extra_photos: more photos on User.12 on, e.g. the X-ray renders 2-4),
                         sensor_inputs.py (the sensor boards' extra inputs: phone photos, X-rays, the raw X-ray and
                         its renders XRayEq / XRayEqDetail / XRayDetail),
                         kicad_import.py (tracks the user drew in a copy output/user/<board> draw/ -> decisions
                         tracks/<layer>/user.yaml; --make-copy, compare, --write)
output/camera/Mosaic PCB604/Mosaic PCB604 REV B/  generated KiCad project (git-ignored, regenerate with draw.py)
work/Mosaic_PCB604_REV_B/ generated plan / readback / views / DRC report (git-ignored)
```

### Decision file fields (units: mil unless suffixed)

- **frame.yaml**: `units`, `px_per_mm`, `rotation_deg`, `origin_px` (photo px of board (0, 0)), `note`; `layers`
  (per-layer photo registration, step 4a / 7; `dx` / `dy` with 6 coefficients = 2nd order, 10 = cubic as on the v3
  set); `fab_shift` (`{F.Mask|B.Mask: {mask: [dx, dy], silk: [dx, dy],
  note}}`: the fab's own registration of the printed mask / silk against the copper on that mask photo, step 7;
  not part of the design; maskcheck / view / kicad_photos move the drawn openings / silk by it); `maskcheck`
  (`{F.Mask|B.Mask: {smax, slam, hlam}}`: maskcheck.py's colour classes for that mask photo, default 55 / 130 / 75).
- **reshape.yaml** (2026-11-26): `field` (`centre`, `scale`, `dx`, `dy`: the cubic content move d_W), `blend`
  (`core`, `band`: how points near parts follow the parts' rigid moves), `tie_band` (zone vertices this close to the
  outline stay), `applied` (set by `reshape.py --apply`); comments hold the evidence.
- **board.yaml**: `kicad_origin`, `copper_layers`, `thickness`, `outline_width`, `teardrops`, `rules`
  {clearance, min_track, min_via_dia, min_hole, min_annular, edge_clearance, hole_to_hole, hole_clearance,
  mask_to_copper, silk_clearance, min_text_height, min_text_thick (silk texts), blind_buried, microvias},
  `netclass_default` {clearance, track, via_dia, via_drill},
  solder mask (step 7): `mask_expansion` (the board default, used by vias and by pads without their own `mask`),
  `mask_min_web` (KiCad's minimum mask web: openings closer than this merge), `via_tent` (both | none | front |
  back: the sides where the mask covers the vias; KiCad's default both), `mask_via_trim` (`{F: r, B: r, note}`:
  every land opening is cut back by a circle of radius r round each tented via next to it, as the original's fab
  does (board Nano_PCB5070_REV_8); a via whose centre lies on the land is skipped; the build draws each trimmed opening as a mask
  polygon `mask trim REF.NUM`, takes the land's own opening away and gives the part its own library variant
  `<land type>__<ref>`; it prints the list). Not written = KiCad's default stays.
  Zones (step 6): `relief_disc_overlap` (mil): how far a plane relief's keep-out overlaps the copper disc of a
  join with `disc`; default 0.5 (boards Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 were built so: their discs come out 1 mil smaller in diameter
  than written); board Compact_Pro_PN_714_REV_D sets 0 (the disc is drawn at its decided diameter; found by Compact_Pro_PN_714_REV_D's step-6b
  re-review).
  Step 9: `stackup` (top to bottom: `{layer: F.Mask | <copper> | B.Mask, thickness, color, render_color}` and
  `{dielectric: core | prepreg, thickness, material, er, loss}`; copper + dielectric must add up to `thickness`; a
  mask `color` is the REAL board's colour: a KiCad colour name (Green, Blue, ...) or a measured `"#RRGGBB"` (since
  2026-12-14 every board's is measured from its photos, docs/SITE.md section 19), written as KiCad's custom stack-up
  colour `#RRGGBBD4` (the default mask opacity, 0.83, as KiCad's named mask colours; draw.py `mask_color`); a mask
  `render_color` (`"#RRGGBBAA"`, KiCad's 3D view only) is what the board file's stack-up gets instead, and fab.py
  puts the `color` back into its fab copies (the Gerber job file and the fab sets' STEP print it; the Gerbers never
  carry a colour): "Render colours" under step 9 below), `render_colors` (`{dielectric, silk, note}`: the board
  material (every dielectric) and the silkscreen in the board file's stack-up, render only; without it "FR4 natural"
  and `silk_color`; `"#RRGGBB"` is written opaque, `"#RRGGBBAA"` as it is), `silk_color` (the real ink), `finish`
  (ENIG | HASL_SnPb | HASL_leadfree | OSP | ImAg | ImSn | hard_gold | none): written into the board's stack-up
  (Board Setup > Physical Stackup; the Gerber job file takes the finish and, in the fab copies, the colours from
  there) and checked after KiCad's save (thicknesses, finish and colours);
  `rules.min_connection` (KiCad's minimum copper connection width, DRC only).
  `teardrops`: `true` (KiCad's default sizes) or `{via, round (circle / oval pads), rect (other pads), note}`, each
  `{length_ratio, width_ratio, max_length, max_width, curved, filter_ratio, two_segments, prefer_zone, note}` or
  `false`: set on every via / pad by the build; kicad-cli's zone fill then makes KiCad's teardrop zones (read back
  as zone `teardrop`). A footprint's own `teardrops` (`false` or one class) overrides the class for its pads.
  **teardrops.yaml** (and `teardrops/<area>.yaml`): `{id, at (REF.NUM or via id), teardrop (a class mapping, as
  above, or false), note}`: one pad's / via's own class, overriding board.yaml's and its footprint's (KiCad keeps
  teardrop settings per pad / via; a class given here is complete: KiCad's defaults fill the fields it leaves out).
- **outline.yaml**: `{id, kind: line, pts: [[x,y],...]}` (polyline), `{id, kind: arc, c: [x,y], r, a0, a1}`,
  `{id, kind: circle, c, r}`; optional `w`, `note`.
- **footprints/NAME.yaml**: `name`, `type` (smd | tht | other), `pads`: `{num, shape (rect | roundrect | circle |
  oval | custom), at, size ([w,h] or d), sizes ({copper layer: size} overrides), r (roundrect corner radius), rot,
  drill (d or [w,h]), plated (default true), layers (default by type; "*.Cu" = all copper), mask (mask expansion), zone (solid | thermal | none),
  pts (custom polygon), note}`, `graphics`: `{layer, kind (line | rect | circle | arc | poly | text), pts, c, r,
  a0, a1, w, fill, text, at, size, thick}`, `model` (3D view only): `{file, offset [x, y, z] (board units or "0.1mm"),
  rotate [x, y, z] (degrees), scale, source, note}`; `file` is KiCad's library (`${KICAD10_3DMODEL_DIR}/...`) or
  `models/<name>.step` (the board folder's `models/`: manufacturers' models, not in git, listed in
  `models/INDEX.md`; copied next to the built board as `3dmodels/`).
- **parts.yaml**: `{ref, fp, side (top | bottom), at, rot, value, mpn, manufacturer, datasheet, description, model,
  note}`. The part's fields (schematic stage, 2026-12-04): `value` (KiCad's Value), `mpn` (the order code),
  `manufacturer`, `datasheet` (the maker's URL), `description` (plain text, ratings / package): one line of text
  each, optional. The build writes them onto the part's footprint as KiCad does with a schematic's fields (hidden,
  on F.Fab / B.Fab): `MPN` / `Manufacturer` as fields of their own (only where the part has the key), `Datasheet` /
  `Description` into KiCad's built-in fields; KiCad's schematic parity compares every symbol field with the
  footprint's (`decisions.PART_FIELDS` is the shared name list). The footprint also gets its schematic symbol's
  link (path, sheet name / file) from `tools/sch_ids.py` once the board has a schematic. A part's own `model`
  (same fields as the footprint's) overrides its footprint's (e.g. C / R / L parts on one 0402 land type); the
  build gives such a part its own library variant `<footprint>__<model>`. A part's own `mask` (mask expansion)
  overrides its footprint's (board Nano_PCB5070_REV_8: one 0402 land type on both sides with different openings); `mask_pads:
  {NUM: expansion | null}` sets one pad's value for this part only, `null` = the pad gets no opening of its own (its
  opening is a mask graphic, e.g. trimmed round a covered via next to the land). Both also take `[x, y]` (sensor
  boards, 2026-12-03): an opening grown x along the pad's own x axis and y along its y axis (KiCad has one margin
  per pad, so such a pad has no opening of its own and the build draws it as a mask polygon `mask xy REF.NUM`: the
  pad grown by min(x, y) with round corners plus the rest along one axis); a pad's own `mask` in its land type wins
  over the part's `[x, y]`.
- **nets.yaml**: `{net, pads: [REF.NUM, ...], note}`.
- **tracks/LAYER.yaml**: `{id, net, w, path: [point, ...], note}` -- each consecutive pair is one segment.
- **vias.yaml**: `{id, at, drill, dia, net, span: [F.Cu, B.Cu] (default through), tent (both | none | front |
  back; default board.yaml via_tent), dia_inner, note}`. A via's opening = ring + 2 x the board's `mask_expansion`
  (KiCad 10 does not save a per-via mask margin). `dia_inner` (optional): the via's pad diameter on every inner
  layer (KiCad via padstack "front / inner / back"; `dia` stays on F.Cu / B.Cu); `dia_layers` (optional):
  `{LAYER: d, ...}` per-layer exceptions (KiCad custom padstack; e.g. a smaller pad where the original's inner pad
  is trimmed beside a close track). The readback lists each layer's size (`dia_by_layer`), and the checks / views
  use the layer's own size.
- **zones.yaml** (and `zones/<area>.yaml`): `{id, layer (or layers), net, pts, holes, priority, clearance,
  min_width, connect (solid | thermal | none: how pads join by default), thermal_gap, thermal_spoke, island
  (always | never), smoothing (chamfer | fillet), smooth_r, keepout: [tracks, vias, pads, copper, footprints],
  name, note}`. `pts` / each of `holes` (bare pockets inside the outline): points `[x, y]`, pad / via names, or
  `{arc: [cx, cy, r, a0, a1]}` (degrees, 0 = +x, 90 = +y down; drawn as straight pieces, sagitta <= 0.05 mil).
  `priority` (default 0): KiCad's zone priority: where two zones meet, the higher one fills up to its outline and
  the lower one keeps its clearance from it (same net: gives up the overlap). Two zones of EQUAL priority that meet
  are decided by KiCad's tie-break, the larger zone UUID; the build gives every zone a fixed UUID (uuid5 of the
  board name and the zone id; 2026-12-11, `schematic/reviews/fill_determinism_fx3.md`), so rebuilds fill alike, but
  which zone wins is then a hash: every pair whose fill depends on it gets its own priority (the winner one higher;
  docs/DRAFTING.md "KiCad quirks"; `draw.py --uuid-invert` finds such pairs).
- **joins.yaml** (and `joins/<area>.yaml`): how a pad or via joins the pours of a layer: `{id, at (via id or
  REF.NUM), layer (or layers), join (solid | thermal | spokes | none), gap, spoke_w (one width, or a list with
  one width per spoke for join: spokes), spokes, angle, disc, note}`. `disc` (vias, board Nano_PCB5070_REV_8's plane reliefs):
  the relief gap starts at a copper disc of this diameter round the via (the zone's own fill) instead of at the
  via's pad.
  `thermal` (pads only): KiCad's own relief with these gap / spoke width / spoke angle overrides. `spokes`: the
  item joins solid and the relief gap between the listed spokes (angles, or N / NE / E / SE / S / SW / W / NW;
  N = up) is drawn as fill keep-outs named `relief <id>` (KiCad 10 joins vias to zones solid only, so via spokes
  can only be drawn this way). `none` on a via: a closed ring of width `gap`. No entry: pads follow the zone's
  `connect`, vias join solid. `cross` (join: spokes; 2026-12-10, sensor boards, the user's "fix it"): `true` or a
  list of the join's spokes (e.g. `[S]`): those spokes, clipped to this join's own relief, are taken out of the
  OTHER joins' relief keep-outs on its layers, so a neighbour's gap stops at the spoke where the photo shows the
  spoke crossing it whole (board.yaml `relief_spokes_cross` does this for every join of a board; `cross` for one
  join's named spokes; a keep-out the spoke does not overlap is left exactly as drawn). With `round` the spoke's
  rounded roots go with it (the gap corners the rounding gives back within `round` of the spoke, away from the
  relief's outer edge; round 2 of the same day: S304_18FPS's cap column).
- **rules.yaml**: custom rules -> `<board>.kicad_dru`: `{id, constraint (KiCad name, e.g. hole_clearance,
  clearance, silk_clearance), min, opt, max, layer (copper, outer / inner, F.SilkS / B.SilkS, F.Mask / B.Mask),
  condition (KiCad expression), severity (error | warning | ignore: KiCad's severity for what the rule matches; a
  rule with a severity needs no values), note}`. The zones are filled by kicad-cli (`draw.py`), so these rules
  shape the fill as well as the DRC (KiCad's standalone Python fill ignores them). Condition names that work in
  KiCad 10: `A.memberOfFootprint('REF')`, `A.Type == 'Zone' | 'Pad' | 'Track' | 'Via' | 'Graphic'` (a board-level
  drawing).
- **exclusions.yaml** (step 8): `{id, check, item, zone, note}`: a DRC finding accepted as the original has it.
  `check` / `item`: `via_dangling` / a via id, `track_dangling` / a track segment `ID/N`, `isolated_copper` / a zone
  id, `starved_thermal` / a pad `REF.NUM` with `zone` (the zone id), `unconnected_items` / a pad `REF.NUM` (or a
  track / via id) that KiCad pairs in its "missing connection" (the track segments ending on the pad's centre
  count; S206_8FPS's land 15). `draw.py` writes it into the project as KiCad's
  exclusion of that one marker (the id and note as its comment). The key holds the item's KiCad id and the marker's
  position, so it is made from the saved, filled board each build (`tools/kicad_markers.py`); `draw.py --drc`
  lists excluded findings apart.
- **graphics.yaml**: `{id, layer, kind (line | arc | circle | rect | poly | text), pts, c, r, a0, a1, w, fill,
  text, at, size [h, w], thick, rot, mirror, justify (left | center | right), note}`. Texts use KiCad's stroke
  font: `size` = [height, width] of a character (KiCad's text size), `thick` = stroke width; the ink of a capital
  is height + thick tall; vertically centred on `at`; drawn at exactly `rot` (no "keep upright").
  Mask openings that are not lands: filled `poly` / `circle` / `rect` on F.Mask / B.Mask.
- **fab.yaml** (step 9): `sets` (`{name, variant, finishes, assembly (jlcpcb: JLCPCB's CPL / BOM columns), note}`),
  `layers` (the Gerber layers; never the User photo layers), `origin` (`{at, note}`: the fab files' (0, 0) in board
  units), `gerber` {x2, netlist_attributes, subtract_mask_from_silk, precision}, `drill` {units, zeros, oval,
  separate_pth_npth, map}, `assembly` {units, not_placed}, `step`, `finish_text` (finish -> words), `notes`
  (per set; `{finish}` is replaced), `marking` (`{text, rev, note}`: the original's own marking, for the
  drawing's title block).
- **variants/NAME.yaml** (step 9): `fab`, `source`, `note`, and what changes, each `{value, note}` or a list of
  entries with notes: `min_track` (narrower tracks drawn at it), `zone_min_width`, `silk_min_line` (silk lines /
  arcs / unfilled shapes widened; filled polygons get an outline stroke; texts unchanged), `rules` (board.yaml
  rules replaced), `drop_rules` ({rule, note}), `add_rules` (rules.yaml entries), `mask` ({fp, mask, pads?, note}
  or {ref, mask, note}: one part's own value), `track_paths` ({track, path, note}: a track's path replaced in the
  variant, e.g. a nudge for the fab's spacing); added for board Nano_PCB5070_REV_8: `via_drill` (smaller via holes drilled at it),
  `pads` ({fp, pad, note, pts / size / at / shape ...}: a land's geometry replaced, e.g. a corner trimmed for the
  fab's edge distance), `vias` ({via, note, at / dia / dia_inner / dia_layers}: a via moved or a pad made smaller;
  tracks ending on a moved via follow it), `graphics` ({id, note, pts / c / r / w ...}: a board graphic's geometry,
  e.g. a mask opening drawn as a graphic narrowed for the fab's mask bridge), `zones` ({zone, note, pts / holes /
  clearance / min_width / thermal_gap ...}, applied after `zone_min_width`), `exclusions` (DRC findings accepted in
  that variant only).
  `draw.py Mosaic_PCB604_REV_B --variant NAME` applies it to the loaded decisions in memory (nothing is written back) and builds
  `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/NAME/`. **Part files** `variants/NAME.<part>.yaml` (board Compact_Pro_PN_714_REV_D, 2026-11-30) are joined with the main file
  (list fields joined in file order, `rules` merged, other fields only in the main file), so that drafters working
  in parallel each keep their own entries; a part's `mask` entry may name `pads` (that part's `mask_pads` only).
- **labels/<area>.yaml** (step 7): `{ref, at, rot, size [h, w], thick, justify, layer (default the part's side:
  F.SilkS / B.SilkS), mirror (default true on B.*), hide, note}`: the part's own KiCad reference text, placed where
  the photo prints the designator (absolute position and angle as seen from the top; it stays linked to the
  part). `hide: true` = the original prints no designator: the reference stays on the Fab layer (not printed).

## Tools (run with the project venv: `.venv\Scripts\python.exe tools\<tool>.py ...`)

- `measure.py Mosaic_PCB604_REV_B width|cut|circle|rect|level LAYER X Y ...`, `edges|edgeline|holes LAYER X1 Y1 X2 Y2` (`--px` = photo
  pixels, `--at=X,Y` repeatable, `--thr`, `--angle`, `--dark`, `--band`; circle `--rmax --a0 --a1` (ray angle range,
  e.g. one board corner); edgeline samples an edge along a segment and fits a line (`--step --len --pick
  --rising`); holes lists dark round blobs in a box (`--dmin --dmax`); `fit POINTS.yaml` fits a px -> nominal
  transform). Prints board units, mm, mil, px, and the threshold and brightness levels used. Edges are where the
  brightness crosses Otsu's threshold of the surroundings (the 50 % point between copper and laminate); against
  the black photo background use `--thr 50`.
- `view.py Mosaic_PCB604_REV_B LAYER X Y W [H]` (`--overlay auto|none|all|L1,L2`, `--fill`, `--labels`, `--grid`, `--zoom`,
  `--mark X,Y[,text]`): writes `work/Mosaic_PCB604_REV_B/views/*.png`. Photo layers: F.Cu, In1.Cu .. In4.Cu, B.Cu, F.Mask (1Top),
  B.Mask (2Bottom), F.Notes / B.Notes (the user's red notes). The overlay is the KiCad board read back. On the
  mask photos `--overlay auto` shows that side's mask openings (orange: lands grown by their mask expansion,
  untented vias, mask graphics) and silkscreen (light blue: designators, lines, texts).
- `items.py Mosaic_PCB604_REV_B X0 Y0 X1 Y1 [--kind ...]`: what the board contains in a box (geometry and nets, no notes).
- `netcheck.py Mosaic_PCB604_REV_B DIR [DIR2]`: bookkeeping of the netlist readings (step 4b): completeness per layer, merge into
  nets through shared vias / plated holes, comparison of two teams. Report-only.
  A layer may be read in parts (board Compact_Pro_PN_714_REV_D's B.Cu: `B.Cu.west.yaml` + `B.Cu.east.yaml`, groups crossing the part
  line name the other part's objects under `ext:`); `--layer L --part NAME --x X0 X1` checks one part.
- `trackcheck.py Mosaic_PCB604_REV_B LAYER [--work NAME] [--box X0 Y0 X1 Y1]`: what the drawn copper of a layer joins, compared with
  the agreed reading (`pcb/Mosaic_PCB604_REV_B/netlist/team1`): joined / open groups, extra joins, loose copper. Report-only.
- `draw.py Mosaic_PCB604_REV_B [--drc]`: decisions -> `work/Mosaic_PCB604_REV_B/plan.json` -> `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/Mosaic_PCB604_REV_B.kicad_pro` + `Mosaic_PCB604_REV_B.kicad_dru` + `Mosaic_PCB604_REV_B.kicad_pcb`
  (KiCad's Python) -> readback (`work/Mosaic_PCB604_REV_B/readback.json`) -> zones: kicad-cli fills them with the project's rules
  and saves the board, the fills are read back from the file -> plan-vs-board check (pads, vias, track ends,
  zone outlines; the parts' value, fields and symbol links) -> optional DRC (`kicad-cli`, report `work/Mosaic_PCB604_REV_B/drc.json`).
  Zone UUIDs are fixed (`kicad_build.py` `zone_kiid`: uuid5 of the board name and `zone/<id>`, relief keep-outs
  `relief/<join>/<layer>/<piece>`; a variant uses its main board's name), so KiCad's equal-priority tie-break
  (larger UUID wins) and the fill come out the same on every rebuild; the other items' UUIDs stay random (they only
  set the order of the saved file / the plot: rv-rn F3). `--uuid-invert` (test aid, with `--work` only): every zone
  UUID bit-inverted, so every equal-priority tie goes the other way; `samecopper.py` of a normal and an inverted
  private build lists every fill that depends on a tie (none, since fx3 2026-12-11: such pairs get a priority).
- `zonecheck.py Mosaic_PCB604_REV_B LAYER [--work NAME] [--box ...] [--png FILE]` (zones step, report-only; the user's choice):
  where the drawn copper and the photo's copper differ (MISSING / EXTRA blobs with place and size).
  `--work NAME` builds privately into `work/Mosaic_PCB604_REV_B/drafts/NAME` (for parallel drafters; `view.py` / `items.py` take the
  same `--work NAME`).
- `maskcheck.py Mosaic_PCB604_REV_B F|B [--work NAME] [--box ...] [--vmin V] [--smax S] [--tol 1.5] [--png FILE]` (step 7,
  report-only, the user's choice): where the drawn mask openings / silkscreen of one side and the mask photo
  differ. The photo is split into white (opening finish or silk ink: HSV V >= 200 and S <= 80, from the step 7
  colour survey) and mask; lists `WHITE` (photo white that is neither a drawn opening nor drawn silk, with the
  share on drawn copper), `OPEN+` (drawn opening where the photo has mask), `SILK+` (drawn silk on photo mask).
- `draw.py Mosaic_PCB604_REV_B --variant NAME [--drc] [--work X]` (step 9; with `--work X` a drafter's private build of the variant in
  `work/Mosaic_PCB604_REV_B/drafts/X`): the fab variant `decisions/variants/NAME.yaml` (+ its part files) applied to the
  decisions, built into `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/NAME/` (work files `work/Mosaic_PCB604_REV_B/variants/NAME/`), with the same photo layers and layer
  presets as `output/camera/Mosaic PCB604/Mosaic PCB604 REV B` (`kicad_photos.py --variant NAME`; fab.py strips the photos from its copies).
- `fab.py Mosaic_PCB604_REV_B [--set NAME] [--no-step]` (step 9): the fab outputs of `fab.yaml` from the built boards (refuses a board
  older than its decision files) into `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/<set>/`: per finish a folder with Gerber X2 + job file, Excellon
  drill files + map, IPC-D-356 netlist, `fab_notes.txt` and a drawing PDF (outline with dimensions, notes,
  stack-up; drill map; page 1 plotted at the largest scale that keeps it inside the frame and clear of the title
  block, no two of its texts overlapping, checked in kicad-cli's own plot: `drawing_layout`), and its zip; `assembly/` (position file and BOM: one line per value + MPN + manufacturer +
  description + land type, 2026-12-04; JLCPCB's CPL / BOM for `assembly: jlcpcb`); the board as STEP with its 3D
  models. Works on a copy per finish (photos stripped, the stack-up's measured colours instead of the render
  colours, finish, fab origin, title block).
- `gerbcheck.py Mosaic_PCB604_REV_B [--set NAME]` (step 9, report-only): the fab files read with **gerbonara** (an independent
  Gerber / Excellon reader in the venv, not KiCad) and compared with the design (every copper layer, mask openings,
  silk, outline, drill hits, paste) and with the photos (`zonecheck.py` / `maskcheck.py --gerber DIR`, which put
  the fab file in place of the drawn layer; pictures and blob lists in `work/Mosaic_PCB604_REV_B/views/gerbcheck/<set>/`).
  `tools/gerber.py` is the shared reader / rasteriser.
- `zonecheck.py` / `maskcheck.py` also take `--variant NAME` (a variant's build) and `--gerber DIR` (above).
- `boardview.py [BOARD ...] [--check] [--out DIR]` (2026-12-11, the user: "create a boardview"; default: all nine
  boards): a boardview of each built board for repair work, in `output/<board folder>/boardview/`: `<board>.brd` (the classic plain-text
  boardview format, "str_length / var_data / Format / Parts / Pins / Nails", mils, Y up, origin at the board's lower
  left corner: OpenBoardView, FlexBV ...; parts = footprints with copper pads except fiducials, pins in pad-number
  order, nails = the TP<n> test points with probe n, a pad with no net = `UNCONNECTED_NC`, which OpenBoardView shows as
  not connected), the raw file for OpenBoardView, FlexBV and other boardview viewers. No viewer page of its own any
  more (the owner, 2026-12-14: "no downloadable boardview html, only raw boardview file to be viewed by a common
  viewer"): the project site's Boardview tab views the board online (`site/src/components/Boardview.tsx`; its data
  from `tools/site_boardview.py`, which uses this tool's reading of the board: top / bottom seen from below, the real
  pad shapes, part bodies (Fab, else courtyard), vias; click a pad or via -> its net on both sides, a part -> value,
  order code, replacement, pins; search by part, net or MPN; docs/SITE.md, "React Boardview"). `--check` reads the
  .brd back by OpenBoardView's rules and compares every pin with KiCad's IPC-D-356 export of the same board
  (`<board>.d356` beside the .brd; same pins and nets, position within 1 mil = the format's grid). Report-only:
  nothing is decided here; run it after a rebuild.
- `reshape.py Mosaic_PCB604_REV_B [--apply]` (2026-11-26): carries out `decisions/reshape.yaml` (the measured move to another photo
  geometry) on every decision file's coordinates (`at`, `c`, `path`, `pts`, `holes`, outside quoted strings; byte for
  byte elsewhere; not the outline, footprints, variant `pads`, rules). Parts rigid, nearby points blended to them,
  zone vertices near the outline kept. Reports first; `--apply` once (it sets `applied:` and refuses a second run).
  `reshape.py Mosaic_PCB604_REV_B --square EXACT.json [--apply]`: restores the exact 0/45/90 track segments afterwards (EXACT.json:
  per path which segments were exact before, from the pre-reshape commit).
- `compare_html.py --prev out/prev_73d4fe7` (report-only, the user 2026-11-26): `output/compare/index.html`, a local page
  like the photo-repair transfer page: per board and photo layer the coloured diff (drawings: before red, after cyan,
  both grey; or photos in the board frame), hold left = the previous drawing on its own (v2) photo, hold right = the
  current drawing on the v3 photo; drag / wheel / double-click = fit, keys P / C / D. Both trees rendered at 4 px/mil
  into the same board frame, each by its own tools (frame / fields). Open the file from disk (~140 MB of images).
  Comments: MIDDLE click (or "comment mode" + left click) = a pin with text; "Copy all comments (JSON)" gives
  `[{board, layer, x, y, units: mil, view, text}]` to paste to Claude (kept in the browser). The page template is
  `tools/compare_page.html`; `--page-only` rewrites index.html from `output/compare/data.json` without rendering.
  Since the 2026-12-10 rename it cannot compare against `out/prev_73d4fe7` (that tree's boards have their earlier names, the
  tool looks for the same board name in both trees; `schematic/reviews/fw_pins/rename_plan.md` P11).
- `review_html.py Compact_Pro_PN_714_REV_D [--work NAME | --variant NAME]` (report-only, the user 2026-11-30): `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcb review/index.html` (or
  `<work>/review/` for a private build, `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/NAME/pcb review/` for a fab variant; comments are kept per build), a local review page of one board's drawing, every layer: All layers (top), F.Cu .. B.Cu,
  F.Mask + F.SilkS, B.Mask + B.SilkS, B side. Each layer as KiCad draws it (default colours), its photo in the board
  frame, the outline over the photo, or a blend (keys 1-4; hold left = photo, hold right = outline; PgUp / PgDn =
  layer; drag / wheel / double-click = fit). Comments as on the compare page: MIDDLE click = a pin with text; "Copy
  all comments (JSON)" gives `{build, comments: [{n, board, layer, x, y, units: mil, kicad_mm, view, text}]}`. 5
  px/mil (~50 MB of images). The page template is `tools/review_page.html`; `--page-only` rewrites index.html from
  data.json.
- `rename.py Compact_PN_297_REV_2 --nets MAP.yaml [--refs MAP.yaml] [--parts MAP.yaml] [--dry-run] [--diff FILE] [--dir COPY]`
  (schematic stage, 2026-12-04): renames nets / refs in ALL of a board's decision files, in place (only the changed
  values' characters; quotes, line ends, comments, the one-line style stay; notes keep their history), exact tokens
  only, at the places that hold such names (listed in its doc string); anything else naming an old name is reported,
  not changed; a PRINTED ref only with `OLD: {ref: NEW, printed: true}`. `--parts`: part fields set / added / removed
  (`[{ref, value, mpn, manufacturer, datasheet, description}]`, null = remove). Every changed line is listed; each
  file must read back as planned, else it is left. The schematic stage's maps (`schematic/rename/<board>_nets.yaml`
  etc.) were removed on 2026-12-14 once applied (git history keeps them); a new map can live anywhere.
- `samecopper.py BEFORE AFTER [--nets MAP.yaml] [--refs MAP.yaml]` (report-only): two builds' `readback.json` (e.g.
  `work/<board>/drafts/X`) compared item by item for identical geometry (pads, tracks, vias, zones, fills as areas within
  `--fill-tol` 0.005 mm since kicad-cli's fill differs slightly from run to run, mask / silk / fab graphics, outline,
  holes, designators, footprints), BEFORE's names through the maps; values / fields / symbol links listed apart; the
  two DRC reports compared. Exit 0 = identical.
- Self-test: `draw.py selftest --drc` must report `readback check: 0 differences`.

KiCad notes: KiCad 10's standalone Python cannot `LoadBoard()` a board containing text (font code asserts on the
missing GUI program object), so the readback runs inside the build process on the BOARD object just saved.
NPTH pads lose their number in KiCad (compared by position instead). Per-layer pad sizes (`sizes:`) become a
KiCad custom padstack. The build also writes the footprints to `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/Mosaic_PCB604_REV_B.pretty` + `fp-lib-table` (library
copies are saved with `PCB_IO_KICAD_SEXPR().FootprintSave`; `pcbnew.FootprintSave` does not work standalone).
Step 7: KiCad's text size is (width, height) while the decisions write [height, width] (the build converts; until
step 7 every text was square). A footprint field's `SetTextAngleDegrees` is the absolute angle on the board.
The readback's mask opening of a land is KiCad's own shape grown by the expansion (rounded corners on a
rectangle); step 9 checked it against the plotted Gerbers: equal, except that **KiCad 10 plots a custom-padstack
pad's mask opening at the bare pad size** (no footprint, board or pad margin; tested on a one-pad board), so H1's
decided openings are drawn as mask shapes in its footprint (board Compact_PN_297_REV_2: TH1's top opening, a per-face oval padstack, as
the board graphic GMT08; step 9's gerbcheck found it).

## Inputs

**Since 2026-11-26: the v3 set `..\aligned_canon-v3-repaired a d\A\` (5696 x 6272 px) and the drawing reshaped to it
(section "The v3 photos and the reshape").** Steps 1-9 used:
Photos: `..\aligned_canon-v2-repaired\A\` = the user's **final** repaired set (2026-11-22). Steps 1-4a were measured
on the preview set `..\aligned_canon-v2-repaired-preview\A\`: identical geometry (zero shift on every layer); the
content differs only in small repaired spots on F.Cu, B.Cu, In1, In3, In4 (audit: `pcb/Mosaic_PCB604_REV_B/reviews/step4_final_photos_audit.md`);
the preview files stay viewable as `LAYER@preview`. All 5632 x 6272 px, aligned to 1Top; the bottom-side files are used from `bottom_flipped\`
(checked: exact mirror of `bottom\`, mirrored silk text confirms top view). Copper looks light, laminate dark.

| KiCad layer | Photo |
|---|---|
| F.Cu | 4TopNoMask |
| In1.Cu | 8BottomMinus4Internal |
| In2.Cu | 7BottomMinus3Internal (see-through dielectric; read by brightness; many scratches) |
| In3.Cu | 6BottomMinus2Internal |
| In4.Cu | 5BottomMinus1Internal |
| B.Cu | 3BottomNoMask |
| F mask / silk | 1Top |
| B mask / silk | 2Bottom |

The user's own files in `uploads\`: `A_1Top_top copy.jpg`, `A_2Bottom_bottom copy.jpg` (designators, values,
pin-1 marks in red; the bottom one as seen from the bottom -> mirrored on loading; both sit ~2-7 px off the
aligned set, irrelevant for reading notes) and `parts A.txt` (part list).

## User facts and decisions

- Board Mosaic_PCB604_REV_B 1.2 mm thick (board Nano_PCB5070_REV_8: 0.8 mm, user 2026-11-23, see pcb/Nano_PCB5070_REV_8/README.md). CPU U2 = LPC4330FET100, 10 x 10 BGA, 0.8 mm pitch.
- U1 = LP5907SNX-2.8/NOPB. J1 = the user's own non-standard pad layout (JTAG/USB); no library part.
- Clearance 5 mil (approved). Teardrops on. Ground pours follow the original's areas. Vias and pads join pours
  as on the photo: thermal spokes where the photo shows them, solid where it is solid (user, 2026-11-23; this
  replaces the earlier note "vias join pours solid", which the photos contradict on F.Cu / B.Cu / In2 / In3).
- Hypothesis to verify: drawn in mils (650 x 725 mil board, 4/8 mil tracks, 8/16 mil vias).
- Conventions above (units mil, top-left / y down, one-line YAML, named track ends): user's choice 2026-11-22.
- The user wants to be consulted ("discuss/consult") before larger steps.

## Measurements and decisions so far

- **Frame** (`frame.yaml`): 73 of the 100 BGA pad centres (F.Cu) fit a 0.8 mm grid with a similarity:
  **319.238 px/mm (8.109 px/mil), rotation 0.116 deg**, rms 2.66 px (0.33 mil); an affine fit is no better (x/y
  ratio 0.9991). J1's pad holes 400 mil away from the BGA repeat at 50.0 mil, so the scale holds across the board.
- **Origin** (step 2): top-left corner of the 645 x 725 outline; the BGA centre is then at exactly
  **(328, 225) mil**. (First draft: 640 wide with the BGA at (325, 225) and the hole near (95, 480) -- the "round
  numbers" argument faded once the hole's design position turned out to be its pad centre, see H1.) Other parts
  are not on a coarse grid (e.g. the C8/C6/C26/C27 column pitch 36-39 mil; vias scattered mod 5 mil).
- **Outline** (`outline.yaml`): **645 x 725 mil, corner radius 80 mil**, centred on the copper.
  - Top / bottom edges are routed and straight (rms 0.07 / 0.05 mil); the F.Mask and B.Mask photos put them
    3.3 mil apart (edge bevel) -> mean y -0.3 and 725.4; reviewer 725.6-725.8 on four layers.
  - The side edges are break-off edges: 7 mouse-bite holes per side (~18 mil, pitch ~27.5, y ~279-444, centred
    on the edge lines), and the edges look sanded (they bow out 5-9 mil at mid height on both mask photos; not
    photo distortion). Mouse bites are panel features: not drawn.
  - Width: physical >= 642 almost everywhere (sanding only removes material), equal plane / pour pull-back on all
    four sides -> 643.6-644.8, mouse-bite rows ~644 apart. My first draft said 640 (pull-back taken from the top
    edge only); the reviewer disagreed with numbers; the user chose **645** from the three options
    (645 / 650 / 640). Centre x = pour / plane centre.
  - Corner radius: In4 plane corner arc r 62.7 (rms 0.4 px) + 17-20 pull-back; reviewer: plane arcs 61.1-62.9 on
    5 layers, physical corners average 79.4 -> 80.
  - Copper pull-back from the edge is not one global value (zones step): ~20 on the In1 / In4 planes, ~17 on
    F.Cu, ~15 on B.Cu; bottom 2-6 mil larger than top on F.Cu / In4 / In1.
- **Mounting hole H1** (`parts.yaml`, `footprints/MH_PTH_91_139.yaml`): plated, at its **pad centre (97.25,
  480.9)** (the drill sits 1.4 mil off: drill wander); finished hole 91; pads per layer as measured (custom
  padstack): F.Cu 139, B.Cu 141, In1 104 (106 until the step 6 pilot), In2 140, In3 139 (141 until the In3 pour review), **no pad on In4** (plane cleared to d ~114).
  Connections (thermal spokes ~7-12 wide: F.Cu 0 deg, B.Cu and In2 0 / 270 deg, In3 270 deg, In1 relief with 4
  spokes at 45 deg, gap ~9) and the net (presumably the In1 plane's, GND) come with the netlist / zones.
- No other non-via holes, slots, cut-outs or castellations (reviewer scanned 12-200 mil holes on six layers).
- Vias: drill ~7.3 mil visible, ring ~16.7 mil (one sample) -- consistent with 8/16 mil. (Step 2 read the vias
  on top as not tented; corrected by the step 7 surveys: the rings show *through* the mask, cream against the
  silver of real openings, with no laminate band and with silk printed over some: tented on both sides.)
- J1 (step 3 preview): 2 x 5 SMD oval pads, 50 mil pitch, columns x ~543 / 593, rows y ~385 .. 585, each with a
  via in the pad; the top-left pad is squarer (pin 1, also the user's red dot); right-column pads in rows 3 and 4
  have thermal spokes to the top GND pour.

### Step 3 method (parts)

- Inventory: the user's red notes (`F.Notes`, `B.Notes`) + `parts A.txt`; every land checked on the photo.
- Lands: `measure.py rect --hint W,H` (median of 9 profiles per side from the land centre outwards) on the copper
  photo, the mask photo as a cross-check. CORRECTION (step-3 reviews): `rect` on the mask photo measures the
  silver copper inside the opening, not the green mask edge; the real openings are ~1-2 mil per side larger than
  the lands (top) and the B.Mask photo sits 1-2.4 mil off B.Cu around x 50-160 (step 4a: it was mostly the B.Cu
  photo that was off; see "Photo registration"). So copper is the evidence for
  positions; land ends that continue as traces cannot be read from the mask silver (it overstates them by the
  expansion); `pads` (opened blobs) for fill / corner
  radius; full-width `edges` profiles where a land holds a via hole (J1). Lands hidden in pours or with via necks
  take the size of the same land type where free (user's rule); their position comes from the free / inner edges.
- One footprint per land type (`footprints/*.yaml`), numbered per datasheet (pending checks are noted in each file);
  pin 1 orientation from the user's marks. Two-terminal parts: pad 1 at -x; horizontal rot 0, vertical rot 270.
- Bottom parts: footprint defined in component view (as on its datasheet), `side: bottom`, KiCad flip.
- Pin-1 / numbering checks against datasheets: J2, L3, X1, U4, U5, U1, J3 (research running; step 4 confirms
  with the connectivity).
- Datasheet facts (`datasheets/INDEX.md`, research agent 2026-11-22) used for numbering:
  - U1 LP5907 (DQN): 1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad (diamond); the 0.65 mm pitch runs along a pad pair,
    pin 4 faces pin 1 -> on the board 1 / 2 share the top row; corner lands chamfered toward the diamond
    (measured: land a's copper ends 5.5 mil before the diamond along the diagonal).
  - U4 TPS62590 (DRV): 1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND, 7 EP (GND), counter-clockwise from the top.
  - U5 W25Q32JV: 1 /CS, 2 DO, 3 /WP, 4 GND, 5 DI, 6 CLK, 7 /HOLD, 8 VCC (counter-clockwise); the package has a
    3.4 x 4.3 mm centre pad (not connected inside); the original board has no centre land -> none drawn.
  - L3 ECMF02-4CMX8: ST gives no numbers; dot side VBUS, D-, D+, ID; other side GND, D-, D+, GND (flow-through).
    ST's land has L-shaped corner pads; the original's are plain rectangles (drawn as measured).
  - X1 XRCGB: crystal on one diagonal (1, 3), the other diagonal not connected; ST/Murata land pitch 1.35 x 1.0 mm,
    the original 1.40 x 1.0 (drawn as measured).
  - J2 Amphenol 59453 (5-contact 0.5 mm FPC, ZIF): contact 1 leftmost seen from the component side with the tails
    at the rear -> pin 1 at -x as drawn; datasheet land 1.4 mm long, the original's copper lands 34 mil (checked
    along each land: 10.7-11.9 wide from y 595 to 575, narrowing to a 6-8 mil trace by 558-565).
  - J3 DF40C: Hirose gives no numbering (no polarity): odd / even rows by convention, pin 1 at the user's mark.
  - U2 LPC4330 TFBGA100: NXP land 0.33 mm (resist 0.48); the original's pads measure 0.35 mm (drawn as measured).
- U1 / J3 drawn (pad shape `chamfrect` added; corner rounding of chamfered pads explicit, 0 unless `r`).
- Measurement uncertainty: ~0.3-0.5 mil on free edges (BGA fit rms 0.33); F/B mask vs copper registration up to
  ~1.5 mil locally (copper preferred for positions).

### Step 3 review outcome (2026-11-22)

- Bottom upper: no disagreement (72 lands within 0.9 mil).
- Top upper: X1 pads 2-4 rounded (r 5; pad 1 square = pin-1 mark) -> adopted; C21 / C10 x +0.45 / +0.5 (aligned with
  neighbours) -> adopted; U2 A1 "larger land" = a wide trace neck (checked) -> no change; mask openings ~+2 mil.
- Top lower: L3 lands 0.2 x 0.6 mm with L-shaped corner lands (3 x 5 mil feet at the inner ends), centre y 468.8
  (re-measured inner ends 459.2-460.8 / 477.3-477.9) -> adopted; J1.1 corner r 6 -> adopted; L2 top-row lands may
  be ~1 mil longer (traces on the outer ends, not decidable) -> no change; 0402 lands 18.3 x 18.6 on top vs 19.3 x
  19.4 on the bottom -> 19 x 19 kept for all.
- Bottom lower: C23 y 507.55 (copper; the first value came from the shifted mask photo) -> adopted; U4 EP 54 x 30
  with an 8-mil chamfer at the pin-1 corner (tinned area only: it sits in a pour) -> adopted; U1 diamond corners
  r 3.5 -> adopted; C2 lands ~20.4 tall, J3 inner ends up to ~1 mil long, TP7 d 19.3 -> within noise, no change.
- R3 footprint renamed ARRAY4R_8P_P0.4mm (+ body outline).

### Step 4a results: vias and photo registration (2026-11-22)

- **Vias** (`pcb/Mosaic_PCB604_REV_B/decisions/vias/upper.yaml` VU001-VU083, `lower.yaml` VL001-VL068): 151, all through, one type.
  Position = ring centre on F.Cu (18 lower vias whose F.Cu ring is hidden: B.Cu ring with a local photo
  correction; re-measured with the registration below, all within 0.5 mil -> kept). Ten sit inside the J1 pads.
  - Ring: F.Cu median 16.0 / B.Cu 16.9-17.0 (F.Cu reads every edge ~0.5 smaller; also the 0402 lands) ->
    **dia 16.5** (mean of the outer layers, the step-3 land rule). Finished hole 6.2-6.3, drilled hole (plating
    outer edge on the inner layers) 8.5-8.8 -> **drill 6.3** (finished size, as H1). `board.yaml`: min_hole 6,
    net class via 16.5 / 6.3. The 8/16 mil hypothesis fits the drilled hole and the ring.
  - The drill sits (+0.8, -1.05) from the F.Cu ring and (+0.7, -0.4) from the B.Cu ring everywhere: the fab's
    artwork-to-drill registration (real, not a photo error).
  - Inner layers: In1 / In4 planes: vias joined solid or in anti-pads d ~26.4 without a pad; In2 / In3: a pad
    (d ~17, teardrops, thermal spokes in pours) only where connected -> unused inner via pads removed (via
    setting for the routing step).
- **Photo registration** (`frame.yaml: layers`): the same drill holes / via artwork sit up to ~3 mil apart
  between the layer photos (both via drafters reported it). Per layer a 2nd-order displacement field fitted on
  via artwork vs the F.Cu ring centres (B.Cu rings 137, In4 anti-pads 71, In1 anti-pads 35 + holes 61, In2 pads 26
  + holes 33, In3 pads 29): residual 0.32 / 0.32 / 0.60 / 0.46 / 0.43 mil (affine fits left 0.6-1.4).
  `view.py` / `measure.py` apply it (exact point mapping, local linear warp for crops). F.Cu = reference.
  Not done yet: F.Mask, B.Mask, notes (step 7).
  - **Bottom parts re-placed** by it (`parts.yaml` notes give the old value): shifts 0.1-2.8 mil, largest at
    the bottom-left (U4 (+1.1, -2.5), L27 (+1.2, -2.8)). Check: U4's EP now agrees with the B.Mask photo
    (which step 3 had blamed); sample lands (C3, L27, TP7, U4) re-measure within 0.1-0.4 mil of the drawing.
  - The step-3 top parts and H1 came from F.Cu: unchanged.

- **Via review** (`pcb/Mosaic_PCB604_REV_B/reviews/step4a_vias_upper_review1.md`, `..._lower_review1.md`, independent, photos + drawing
  only): 0 missing, 0 extra, no blind / buried; F.Cu rings within 0.15-0.2 mil of the drawing, B.Cu within 0.6
  (two at 0.6-0.7: noise); 16.5 / 6.3 fair as one value (both: F.Cu 15.9-16.1 vs B.Cu 16.9 is etch / photo).
  Adopted after re-measuring: VL009 -> (31.2, 410.45) (F.Cu copper ground away; B.Cu ring + In4 anti-pad),
  VL068 y -> 680.5. Not adopted (below noise): VL011 / VL031 0.2-0.4, the J1 vias as a group y +0.4.
  For the tracks step: on B.Cu VU003 / VU007 / VU008 join the 0402 land above them by a broad copper neck (short
  stubs needed); VU064 (U2.E4), VL014 (L3.8), VL067 (C2.2) rings overlap their pads (same net).

- **Final photo set audit** (`pcb/Mosaic_PCB604_REV_B/reviews/step4_final_photos_audit.md`, 20 changed boxes): no decision changes; drawn
  items within 0.27 mil on both sets; no copper connected or cut by the repairs; edge pull-back unchanged (In3
  right edge 16.7-17.0, top-left 16.3-18.3, B.Cu bottom 16.1-16.8). Notes for later: In3 pour at (63-97, 31-47) has
  a brown stain that is copper (not a gap); In1 anti-pads of VU047 / VL040 have stains beside them -> measure them
  with a fixed threshold ~140-150 (or on `In1.Cu@preview`) in the zones step.

### Step 4 method (netlist; user's choices 2026-11-22)

- **4a Via inventory** first: two via drafters (y < 362.5 / y >= 362.5) list every via with its measured ring
  centre, drill, ring size and span, without a net (`pcb/Mosaic_PCB604_REV_B/decisions/vias/upper.yaml`, `lower.yaml`; ids VU... /
  VL...); vias are then drawn and labelled, an independent reviewer checks completeness and positions.
- **4b Two independent readings, both visual** (the user chose plain visual reading over a flood-fill aid). Each
  team has one reader per copper layer; a reader lists which pads and vias the copper of its layer joins
  (`pcb/Mosaic_PCB604_REV_B/netlist/team<N>/<layer>.yaml`: `{group, members, note, doubt}` and `{isolated: [...]}` entries) and never
  sees the other team's files.
- `tools/netcheck.py Mosaic_PCB604_REV_B DIR [DIR2]` (report-only bookkeeping): every pad and via with copper on a layer must be
  listed exactly once on that layer; groups sharing a via / plated hole are merged into nets (the only rule
  applied); two teams are compared layer by layer and net by net. Every disagreement is re-checked on the photo
  by the orchestrator before `nets.yaml` (net names, pads) and the vias' nets are written.

### Step 4b results: the netlist (2026-11-22)

- **Readings** (`pcb/Mosaic_PCB604_REV_B/netlist/`): team 1 and team 2 (one reader per layer each) agree on every layer and every merged
  net: 67 nets of 2+ pads, 22 unconnected pads, no via without a pad. Most of those readers used region-extraction
  scripts as a draft or check (against the user's visual-only choice; now forbidden in docs/DRAFTING.md), so the user
  chose a **third, strictly visual reading** of F.Cu / In2 / In3 / B.Cu (team 3): identical on F.Cu, In2, In3; on
  B.Cu one difference -- the end of R9.2's top-edge trace at (518-524, 26-33): it bends into C3.2, 6.8 mil clear
  of the top-right pour (orchestrator, view + `measure.py width --dark`); team 3 had read it into the pour.
- **Checks**: 16 doubtful spots re-checked by eye (`pcb/Mosaic_PCB604_REV_B/reviews/step4_doubt_spots.md`): all agree. Datasheet sense
  check (`pcb/Mosaic_PCB604_REV_B/reviews/step4_netlist_sense_check.md`): no reading error, no part mirrored / rotated; ~40 independent
  pin-function matches; 8 odd items that are the original's design (USB0 supply pins on 2.8 V; boot pins P2_8 high
  and P2_9 high -> needs OTP boot source; CLK2 K6 on GND; C3 across J3_6 / J3_8; P2_9-P1_0 joined; 4 unused GPIOs
  on GND; J3 pins shared by 2-3 balls).
- **`pcb/Mosaic_PCB604_REV_B/decisions/nets.yaml`**: 67 nets named after the sense check (GND, VDD = buck output 2.28 V, +2V8, VBUS, VIN,
  VIN_LDO, XTAL1/2, USB0_*, SPIFI_*, JTAG, J3_n, ...); every via has its net in `vias/*.yaml`.
- Pin numbering confirmed by connectivity: X1 crystal on 1 / 3; L3 flow-through (2 <-> 7, 3 <-> 6, VBUS on the dot
  pin); J2 micro-USB order; U1 / U4 / U5 pins as their datasheets.
- DRC with nets (no tracks / zones yet): 314 unconnected and 151 dangling vias (expected) and **5 clearance errors
  of the original's tight spots** (4.35-4.9 mil < 5): VU vias at U5.6 (U0_RXD 4.9, P2_2 4.76), J3.1 / J3.3 vs the J3_3
  / J3_5 vias (4.8 / 4.5), VL014 (GND) vs L3.7 (4.35). For step 8 (local rule or a measured size correction), as
  are the B.Cu top-edge trace's 2.7-3.8 mil gaps to C25 / R8 / C3.1 (spot check 13).

### Step 5 method (routing; user's choices 2026-11-22)

- **Widths: width classes.** Drafters measure every track (`measure.py width`, at least 2 spots on straight runs;
  the values go in the note). The orchestrator groups the measurements board-wide into the few widths the original
  used (first a width survey, step 5a: `pcb/Mosaic_PCB604_REV_B/reviews/step5a_width_survey.md`), as was done for the one via size. Each
  track gets its class width; a real outlier (clearly above the measurement noise, the same along its run) keeps
  its own measured width, with a note.
- **Corners: exact 0 / 45 / 90 degrees** wherever the photo shows that, with the corner points on the measured
  centreline. Another angle only where the photo clearly shows one (noted). Curved traces become short 45-degree
  steps. (KiCad tracks are straight segments; `draw.py` reports any segment off the 45-degree directions.)
- **Order: pilot, then layer by layer.** First In3 alone (small: 22 copper groups), drafted and reviewed end to
  end, to settle the brief and the review method. Then F.Cu (111 groups), B.Cu (68) and In2 (19), one layer at a
  time with its areas drafted in parallel; a commit and a check-in with the user after each layer (checkpoint C3).
  In1 / In4 are planes: zones only (step 6).
- **Tracks vs zones: only plain traces in step 5.** Step 5 draws only traces of constant width. Pours, wide areas
  and odd-shaped necks (such as the B.Cu necks joining VU003 / VU007 / VU008 to their lands) are left for step 6 as
  zone polygons outlined to their photo shape; the drafters list each one they leave.
- **Flow per area:** a drafter writes `pcb/Mosaic_PCB604_REV_B/decisions/tracks/<layer>/<area>.yaml` (rules in `docs/DRAFTING.md`, "Drafting
  tracks"), builds privately (`draw.py Mosaic_PCB604_REV_B --work <id>`) and checks itself with `trackcheck.py` (every traced group of
  its area joined, no extra joins, no loose copper). The orchestrator redraws the whole board, checks the draw
  problems, readback, DRC (no new clearance errors or shorts) and `trackcheck.py` for the layer, then an
  independent reviewer (photos and drawing only) checks the area; findings are re-measured before adopting.
- **Tools:** `draw.py Mosaic_PCB604_REV_B --work NAME` (private build in `work/Mosaic_PCB604_REV_B/drafts/NAME`; `view.py` / `items.py --work NAME`
  show it); `trackcheck.py Mosaic_PCB604_REV_B LAYER [--work NAME] [--box X0 Y0 X1 Y1]` (report-only: which reading groups the drawn
  copper joins, open ones, extra joins, loose copper; the agreed reading `pcb/Mosaic_PCB604_REV_B/netlist/team1` is the reference).

### Step 5a results: width survey and width classes (2026-11-23)

- Survey (`pcb/Mosaic_PCB604_REV_B/reviews/step5a_width_survey.md`, agent `ws`): 29-48 spots per routed layer, noise runs, smallest
  gaps. Orchestrator re-measured 4 spots: identical (2.44 / 8.25 / 3.26 / 2.97).
- Two groups only: thin (raw F.Cu 2.46 +- 0.22, B.Cu 3.25 +- 0.31, In2 3.15 +- 0.37, In3 3.58 +- 0.48) and wide (F.Cu
  8.15 +- 0.22; B.Cu 7.2-9.6), nothing between 4.6 and 5.9. The per-layer difference of the thin group equals the
  via rings' (F.Cu 16.0 / B.Cu 16.9 / inner ~17 for the decided 16.5): a reading offset per layer, not a design
  width. Fixed vs Otsu threshold: <= 0.06 mil; one reading scatters +-0.2-0.3 (outer) / +-0.4 (inner).
- **Decided (orchestrator): thin 3 mil, wide 8.5 mil; design width = raw reading + layer offset (F.Cu +0.5, B.Cu
  -0.4, inner -0.5); traces clearly outside both keep their own design width** (rules and table in docs/DRAFTING.md).
  Corrected thin means 2.96 / 2.85 / 2.65 / 3.08; F.Cu wide - thin = 5.69 (offset-free) fits 3 / 8.5 (5.5) or
  0.075 / 0.22 mm (5.7); 4 / 8 mil (the old hypothesis) does not. Mil vs metric cannot be told; the board's
  other sizes are round mils (645 x 725, r 80), so mils. `board.yaml`: min_track 3, net class track 3.
- For the user / step 8: the original is a **3-mil-line design**, and some of its gaps are below the 5-mil
  clearance: B.Cu top-edge trace vs R8.1 / C3.1 2.3-2.5 (photo; rough land edges, maybe 0.5-1 more) and vs C25
  3.7, B.Cu g22 vs U5.4 3.8, In2 3.8-4.7, In3 4.2, B.Cu g41 / g42 4.7. The fab must make 3-mil lines.
- Land corners: at U5.6 / J3.1 / J3.3 / L3.7 the photo gaps (5.05-7.3) are larger than the drawn ones (4.35-4.9):
  the photo lands have rounded corners (relevant for the 5 DRC clearance errors in step 8).
- Open for F.Cu: the BGA dogbone necks (~7 mil long) read 3.4-4.2 raw (narrow ones) and 8.5-8.7 (wide ones).

### Step 5 pilot results: In3.Cu (2026-11-23)

- Drafter `t3`: `pcb/Mosaic_PCB604_REV_B/decisions/tracks/In3.Cu/all.yaml`, 16 traces T3001-T3016 (reading groups g07-g22), all thin
  (`w: 3`; raw 2.3-4.5), every segment exactly 0 / 45 / 90 degrees, centrelines from measured cuts. Six ends sit
  inside the via land off its centre (1.3-5.9 mil, as on the photo). Left for zones: pours P1 / P3-P7 (g01-g06),
  islands at VU006, VU045, VU059, VU073, VL030, VL042, the VU081 piece and the right-edge pour finger (x ~621-628).
- Review 1 (`pcb/Mosaic_PCB604_REV_B/reviews/step5_In3_review1.md`, agent `r3`, photos and drawing only; 593 cuts over all 129
  segments): no missing or extra trace, every width class right, 2 wrong, 2 doubtful. Adopted: **W1** (T3008 gets a
  last 45-degree segment to VU037's centre, inside the land: KiCad joins an inner-layer end only where it touches
  the via hole). Not adopted: **W2** (J3_8 run at y 603: the east 25 mil read 0.5-0.9 south; zoom-only, the
  same photo slope as the other bottom-edge runs, the run is on VL043's centre), D1 / D2 (photo band / via
  alignment, as the reviewer suggested). The photo band at y ~447-470 (centres shift <= 0.7 mil) is not corrected.
- Build fixes found by the pilot: mm -> nm rounding (3 mil had become 76199 nm); vias have inner-layer pads only
  where something joins them (`board.yaml via_unconnected_layers: remove_except_start_end`, as on the photos).
  Tools: `measure.py cut`; docs/DRAFTING.md lessons (ends, `--len 10`, `--mark`, 0.1 mil, <= 0.2 mil clearance shifts).
- Result: `trackcheck` In3 16 of 16 traced groups joined, 0 extra joins, 0 loose; DRC 6 clearance errors (the 5
  known tight spots + T3007 SPIFI_MOSI vs VU028 4.95 mil, photo gap ~4.7: faithful, for step 8), 0 dangling tracks.

### Step 5 results: F.Cu (2026-11-23)

- Five area drafters in parallel (user's choice), each owning an explicit list of reading groups (ownership = the
  area holding most of the group's pads / vias): `pcb/Mosaic_PCB604_REV_B/decisions/tracks/F.Cu/bga_w.yaml` (fbw, 28 entries),
  `bga_e.yaml` (fbe, 29), `nw.yaml` (fnw, 25 + 4), `e.yaml` (fe, 12 + 2), `s.yaml` (fs, 29). Own widths: VIN
  F10 L1.2-VL068 6.4, BUCK_SW F25 strip 6.9 (raw means + 0.5). BGA dogbones: thin + teardrops, wide where they read
  ~8.5; very short pad-to-via links classed by their narrowest reading (docs/DRAFTING.md).
- Five independent area reviews (`pcb/Mosaic_PCB604_REV_B/reviews/step5_F.Cu_<area>_review1.md`, photos and drawing only, ~1600 cuts in
  all): no missing or extra trace anywhere, every width class right. Adopted after re-measuring:
  - e W1 / W2 and nw D1: six GND pad-to-via links inside pour groups F01 / F02 (C9.2-VU070, C10.2-VU077,
    VU012-C8.1, VU020-C6.1, VU031-C26.1, VU048-C27.1) are solid 13-14.5 raw links on the photo, not only pour
    spokes: added as wide tracks TFR013-014, TFN026-029 (orchestrator entries).
  - bga_w W1: TFS015's D3 diagonal moved onto the measured axis (was ~0.8-1 mil off to pass the ball centre), with a
    1-mil stub inside the land; docs/DRAFTING.md now says never to shift a run > ~10 mil by more than ~0.5 to hit a centre.
  - s W1: the USB pair's jogs into J2.2 / J2.3 start at y 561.0 (photo ~560; were 563.7, up to 1.8 mil off).
  - Not adopted (zoom-only, 0.52-0.63 mil, at the noise limit): bga_e W1-W4, s W2 / W3. Doubtful and ok notes kept
    in the reviews (pour shapes for the zones step; photo tilt of the long top run).
- Result: readback 0 differences; trackcheck F.Cu 106 groups joined, 5 open = pours (F01 F02 F03 F05 F15), 0 extra
  joins, 0 loose; In3 unchanged (16 joined). DRC 10 clearance errors at 8 spots, all photo-true tight spots of the
  original (reviewers measured): the 5 known + T3007 / VU028 (In3) + F70 / F71 J3_8 / J3_6 4.76 (photo ~4.73
  design) + F40 USB0_DM vs U2.D1 4.70 (photo ~4.44 design; vs E1 photo ~4.1). VL014 / L3.7 4.35 comes from the drawn
  land's square corner (photo 6.5 design toward the corner): rounding the L3 land corners is for step 8.

### Step 5 results: B.Cu and In2 (2026-11-23)

- Drafted at the same time (user's choice): B.Cu in four areas (`pcb/Mosaic_PCB604_REV_B/decisions/tracks/B.Cu/north.yaml` fbn 8 entries,
  `middle.yaml` fbm 29, `sw.yaml` fbs 23, `se.yaml` fbr 18) and In2 (`pcb/Mosaic_PCB604_REV_B/decisions/tracks/In2.Cu/all.yaml` fi2, 15).
  Own widths on B.Cu: VIN U4.5-U4.4-L27.2 and VIN_LDO L27.1-VL058 6.6, VSSA (g14) 6.6, VDDA link R25.2-C12.2 6.2.
- Five independent reviews (`pcb/Mosaic_PCB604_REV_B/reviews/step5_B.Cu_<area>_review1.md`, `step5_In2.Cu_all_review1.md`; ~1700 cuts):
  no missing or extra trace, every width class right. Adopted after re-measuring:
  - B.Cu sw W1 = se W1 (found by both): TBR002's short diagonal out of VL032 moved onto the measured axis x+y 865.2
    (was 2.5-3.5 off), starting inside the ring 2.5 mil off the via centre.
  - B.Cu middle: TBM020's first diagonal 0.1 mil away from VU071 (photo gap ~5.3 design; the via ring sits ~0.35 off
    the drawn centre), which removes that DRC error.
  - In2 W1: T2007's long run is one 0.55-degree segment (the photo centreline climbs 1.4 mil over 155 mil while the
    neighbouring via pads sit on their centres, so it is the trace); In2 W2: T2006 level at 633.95, then a 2.6-degree
    segment to its west corner. Both are the "another angle only where the photo clearly shows one" case.
  - Not adopted: B.Cu north D1 / D2 and sw D1 / D2 (broad necks and spokes: zones, as the user chose for VU003 /
    VU007 / VU008; the drawn L27.2-VL068 short link stays), In2 D1 (faint copper), 0.5-0.7 mil photo-tilt readings.
- **For the zones step (must be drawn there):** the B.Cu U1.4-U1.3 bridge (VIN_LDO, y 679-686; U1.4 has no other
  copper on B.Cu); the land-to-via necks along the B.Cu top row (C24.2-VU003, R8.1-VU007, R8.2-VU008, R9.1-VU004,
  C25.2-VU006, C25.1-VU011 (VDD)) and VU045's neck; every pour group the trackchecks list as open / not drawn; the
  reviews list each pour with the pads / vias it touches (some marked unsure: re-check when outlining).
- Result: readback 0 differences; trackcheck B.Cu 58 groups joined, In2 15, F.Cu 106, In3 16; all others are pour
  groups; 0 extra joins, 0 loose on every layer. DRC 21 clearance errors, all photo-true tight spots of the original
  or drawn lands with square corners where the photo's are rounded (U5.3, U5.6, R3.8, J3.1, J3.3, L3.7): step 8.

### Step 6 method (zones; user's choices 2026-11-23)

- **Pour shapes: outline + measured rules.** A drafter traces each pour's / plane's *outer* outline on the photo
  (edge pull-back, borders to bare laminate, the In4 slots, splits between nets). KiCad cuts the fill around
  other-net copper with clearance and thermal values measured on the photo. Where the photo's gap differs from
  the rule, the drafter shapes the outline or adds a small keep-out (noted). Necks and bridges that are not plain
  traces (B.Cu top-row land-to-via necks, U1.4-U1.3) are small zones outlined to their photo shape.
- **Vias and pads join as on the photo**: thermal spokes (measured gap / spoke width, the photo's directions)
  where the photo shows them, solid where it is solid (the In1 / In4 planes). A via with fewer spokes than KiCad
  would make gets its connection set explicitly (noted); a 1-spoke join is a "starved thermal" note for step 8.
- **Order: survey, pilot, parallel.** 6a: two surveyors (outer F.Cu / B.Cu, inner In1-In4) measure the original's
  pour rules (clearance per object type, anti-pads, thermal gap / spokes, edge pull-back, narrowest necks, corner
  style, places one rule cannot reproduce) -> `pcb/Mosaic_PCB604_REV_B/reviews/step6a_pour_survey_{outer,inner}.md`; the orchestrator
  decides the values. 6b: pilot on the In1 / In4 planes (settles the zone build and the review). 6c: the F.Cu,
  B.Cu, In2, In3 pours in parallel, then independent reviewers.
- **Fill check (report-only):** `tools/zonecheck.py` lists the spots where KiCad's fill and the photo's copper
  differ (position, size); drafters and reviewers judge each spot by eye and measure. It decides nothing (the user
  chose it over visual-only checking for zones).

### Step 6a results: the original's pour rules (2026-11-23)

- Two surveyors (`pcb/Mosaic_PCB604_REV_B/reviews/step6a_pour_survey_outer.md`, `_inner.md`; ~350 measurements at chosen points, values
  corrected by the layer reading offsets; orchestrator re-measured 2 spots: identical). Every pour on F.Cu / B.Cu
  / In2 / In3 is GND, all fills solid, no islands.
- **Decided (orchestrator), `pcb/Mosaic_PCB604_REV_B/decisions/rules.yaml`** (custom rules, zones only, so the routed copper keeps its
  5-mil clearance; the fill is done by kicad-cli with them -- tested):
  - pour to other-net lands **6.9** (F.Cu 6.83, B.Cu 6.96; J1 ovals 7.24), to tracks **7.3** (7.2-7.4 on all four
    signal layers), to via rings **7.5** (anti-pad d 31.6 on F.Cu / B.Cu);
  - In2 / In3: vias without a pad there get the same d 31.5 cut-out -> hole clearance **12.6** for zones;
  - planes: anti-pads d 26.7 (In1) / 27.1 (In4) -> hole clearance **10.2 / 10.4** (inner offset provisional).
  - Reliefs: via gap **9.6** (9.5-9.7 on every layer), pad gap **9.1**, spoke width **6.4** (6.3-6.6), spokes at
    0 / 90 deg only (H1 on In1: 4 spokes at 45 deg, ~9.7 wide). Plane vias (In1 / In4) join solid.
  - Zone minimum width: planes **2** (In1 keeps 2.4-3.0 necks; In4's 0.7-1.8 slivers between anti-pads join
    nothing and vanish), pours **3** (narrowest 3.2-3.9).
  - Pull-back: traced per side and layer, drawn **parallel to the outline** (planes ~18.5 top / ~20.5 sides /
    ~22 bottom; pours 14-18). Both surveys saw the pour edges tilted (top -0.2..-0.35 deg, bottom +0.4..+0.6) on
    every layer; the board edge itself tilts +0.25 deg at the bottom on both mask photos: photo distortion near
    the top / bottom edges, not the design. Corner arcs concentric with the outline's (r ~58-63).
- Accepted differences (KiCad cannot draw them with one rule; zoom-level): the cut-outs around lands have square
  corners on the photo (rounded r ~2-3), KiCad's are round (r = clearance): the pour comes ~1.5-2 mil closer at
  land corners; the B.Cu top-row fingers sit 5.8-6.4 from their lands (rule 6.9); 7 In2 spots where the pour runs
  3.8-5.9 from a track (rule 7.3; no connectivity change seen).
- For the drafters (item 8 of both surveys): free edges and areas without pour, single-spoke joins (C9.2, C10.2,
  C21.2, H1, VL028 on F.Cu; the B.Cu top-right pour on one VU056 spoke), missing spokes (VL013 W, VL052 N, VU056
  W, H1 S / NE), GND vias in closed gaps (F.Cu VU054 / VU056 / VU077 / VU057), merged reliefs at x ~45 on In2 / In3,
  the B.Cu pocket at VL005 / VL008, H1 on In1 (ring d ~104 on the photo vs the drawn 106: to re-check), H1 on In4
  (no pad, anti-pad d 114.9), the In4 slots (6.4, 45-degree bends, square ends).

### Step 6b results: the plane pilot In1 / In4 (2026-11-23)

- Drafter `zp`: `pcb/Mosaic_PCB604_REV_B/decisions/zones/planes.yaml` (ZP01 In1 GND; ZP02-ZP04 In4 VDD / +2V8 / VIN_LDO, slots 6.35 from
  105 cuts with exact 0 / 45 / 90-degree centrelines; ZP02 hole d 114.8 around H1), `joins/planes.yaml` (JP01: H1
  on In1, 4 spokes at 45 deg, gap 9.47, spoke 9.37). Pull-back per side 18.6-22.1, corner arcs 57.4-61.7.
- Build problems found by the pilot (fixed in the tools): KiCad's `ZONE()` starts with a 0.5 mm clearance (the In4
  slots came out ~26 wide): zones now have no clearance of their own unless decided; KiCad keeps a plated pad on
  every copper layer (H1 got a d 139 pad on In4 cutting VL035 off): a plated pad decided without some inner layer
  now has its copper removed where unconnected (`NOTE: pad ...` lists where it has copper). Custom rules win over
  a zone's own clearance (tested), so the pour rules were never affected.
- H1 In1 pad 106 -> **104** (pilot 104.1, inner survey ~104: independent).
- Review (`pcb/Mosaic_PCB604_REV_B/reviews/step6_planes_review1.md`, `rzp`, photos and drawing only): all 151 vias on both layers joined /
  isolated as on the photo, In4 vias in the right regions; slots 6.38 (90 cuts) vs 6.35, centreline -0.04;
  anti-pads 26.73 (55) / 27.04 (64) vs 26.7 / 27.1; H1 In4 cut-out r 57.37 vs 57.35; edges within ~0.4 apart from
  the accepted tilt. Adopted: **W1** In4 +2V8 tongue between VU070 / VU077 ends at x 621.3, not at the pull-back
  (notch; the drafter had marked it doubtful; re-measured 620.5-621.4 raw). Not adopted: W2 (H1 In1 spokes: the
  orchestrator's 9 cuts across the relief gap give 10.0 raw = 9.5, drawn 9.37; the review's wider readings were in
  the flare), D1 (In1 right-edge bend, photo), D2 (In1 anti-pads up to 1.2 off the via centres: registration).
- Result: trackcheck In1 1 / 1, In4 3 / 3 groups joined, 0 extra joins; DRC only the 19 known clearance spots; 57 ->
  10 dangling vias.

### Step 6c results: the pours on F.Cu / B.Cu / In2 / In3 (2026-11-23)

- Four drafters in parallel, one per layer (`pcb/Mosaic_PCB604_REV_B/decisions/zones/{fcu,bcu,in2,in3}.yaml`, `joins/...`): F.Cu `zf` 7
  zones / 35 joins, B.Cu `zb` 16 / 41 (incl. the U1.4-U1.3 bridge and six land-to-via necks as small solid zones),
  In2 `z2` 6 / 32, In3 `z3` 13 / 34; plus `zx` (`zones/fcu_extra.yaml`): the GND area at L1 / J2 (ZX01, read as
  VBUS in the brief: measured as GND, gaps to L1.1 and the VBUS track) and the GND piece on VL009 that grinding
  removed from the F.Cu photo (ZX02, read from the copper under the mask on F.Mask); orchestrator `zones/orch.yaml`
  ZO01 (L3.8-VL014 flare).
- Build / method changes on the way: pads' KiCad thermal spokes at 0 / 90 deg (KiCad gave pads created as circles
  45 deg); `spoke_w` may list one width per spoke; same-net zones that touch need different priorities (or ~1 mil
  apart inside a clearance); H1 has inner-layer copper only where a zone outline covers its centre; readback
  written atomically. Pours with photo necks of 2.85-3.4: `min_width` 2.5 (ZF01, ZF05, Z3N03, Z3N05).
- Four independent reviews (`pcb/Mosaic_PCB604_REV_B/reviews/step6_<layer>_pours_review1.md`, photos and drawing only): **connectivity
  right on every layer** (every GND via / pad joined or isolated as on the photo, every spoke set the photo's, all
  other-net items isolated); gaps match the rules (e.g. In2: tracks 7.29 vs 7.3, anti-pads 31.62 vs 31.5).
  Adopted after re-measuring:
  - In2 W1: VL009 relief gap 7.7 (and its N spoke 3.7 from the drafter's cuts).
  - In3 W1: H1 In3 pad 141 -> **139** (11 radial cuts, r 69.45 corrected); W2 / W3: bottom corner arcs tangent to
    the sides (r 63.0 / 61.96).
  - B.Cu W1-W5, W7, W8, D2 (drafter re-measured each and confirmed): traced holes / edges above L27.1, the C2
    finger, the U4.7 border strip (VL048 / VL049 joined solid with traced relief pockets), C19.2's thin S spoke,
    six free edges, the R9.1 neck edge, the bottom-right corner, the pocket "waists" at R19 / C23 / C12 / R25 / R26.
  - F.Cu W3: the L3.8-VL014 flare (ZO01).
  - Not adopted (zoom-level, no connectivity change; the no-over-polishing rule): KiCad's sharp fill tips where two
    round cut-outs meet (2-5 mil past the photo's blunt ends, all layers), off-centre anti-pads (registration /
    drill wander), corner-arc shapes of 1-2 mil (photo distortion), the In2 VL035 tongue, the F.Cu ZF04 foot.
- Result: readback 0 differences; trackcheck F.Cu 111, B.Cu 68, In2 19, In3 22, In1 1, In4 3 groups joined, 0 open,
  0 extra joins, 0 loose; **DRC 0 unconnected**, no error involving a zone; the remaining clearance errors are the
  17 known track / land / via spots of the original (step 8).
- For step 8: those 17 spots (incl. VL052's In2 ring 4.75 from T2007, a registration-level difference); U2.A1's land
  reads ~2.3 mil larger than the other balls; several J3 / U5 / U4 lands are drawn 1-2 mil longer than the photo's
  (B.Cu review); one-spoke joins (drawn as keep-outs, so KiCad reports no starved thermal); the minimum widths
  2 / 2.5 (fab capability).

### Step 7 method (silkscreen and mask; user's choices 2026-11-23)

- **Order**: register the F.Mask / B.Mask photos to the copper, a survey per side (mask expansion per land
  type, via tenting, other openings, silk inventory, text and line sizes), then one drafter per side in parallel
  (mask + silk of its side), independent reviewers, a report-only compare tool for the mask openings.
- **Mask openings**: each land type's own expansion (measured), centred on the lands; the photo's mask-to-copper
  offsets are the fab's misregistration (like the photo distortion in step 6). Via tenting and special openings
  (H1, others) as the photo shows.
- **Silkscreen text**: KiCad's stroke font; height, stroke width, position, rotation and mirroring measured from the
  photo (the blobby ink is printing spread). The user's notes photos (F.Notes / B.Notes) help to read worn
  designators (texts only; they sit a few pixels off).
- **Designators**: the parts' own reference texts (`labels/<area>.yaml`), placed where the photo prints them;
  parts with no printed designator: `hide: true`.
- **Registration** (orchestrator, `frame.yaml` F.Mask / B.Mask): 2nd-order fields fitted on the vias seen on the
  mask photos: drill holes (at the hole offset of that side's copper photo from step 4a) and via rings seen
  through the mask, both kinds agree; F.Mask 70 vias (many holes plugged or ragged on 1Top), rms 0.42 (leave-one-out
  0.45), largest correction (-1.9, +3.2) at the bottom-left; B.Mask 139 vias, rms 0.65 (leave-one-out 0.67). Check:
  VL048's ring now measures 0.2 mil from its design position on F.Mask.

### Step 7a results: mask and silk surveys, decisions (2026-11-23)

- Surveys (`pcb/Mosaic_PCB604_REV_B/reviews/step7a_survey_top.md` / `_bottom.md`, photos only): every land opening has the land's
  shape; no mask-defined lands, no shared openings; narrowest webs 3.5 (J2) / 2.8 (J3, worn area); mask to the
  board edge (no pull-back); no other openings, fiducials or bare copper areas.
- **Mask expansion per land type** (orchestrator; footprint-level `mask:`, the user's choice "per land type,
  centred"): one value, **2.0**, fits every type within the ~0.5 noise (0402 1.95 top / 2.15 bottom, X1 1.92,
  L2 / L5 2.07 / 2.11, J1 2.08, L1 / L4 2.15, U4 pins 2.0, TP7 2.0, J3 1.67 / 1.98, R3 1.7, U5 1.49 / 1.91, U1
  ~2.1, L3 ~1.65, L8 1.54 / 2.09; H1 openings 143-144 / 144.5 = pads + ~2) except: **U2 2.57** (round openings
  d 18.84 = 0.48 mm, NXP's recommended resist opening; n 90), **J2 signal lands 2.5** (2.49, n 5; the 3.5 webs
  confirm), **U4 EP 0** (the opening is the pad with its chamfer). KiCad has one expansion per pad, so L8's
  x / y difference is not drawn.
- **Vias tented** on both sides, all 151 (`board.yaml via_tent: both`). The photo shows two odd spots: on the top
  U2.E4's opening runs over its neck onto VU064's right half; on the bottom VL066 / VL067 have bright rings. The
  user looked at the crops and chose (2026-11-23): **treat them as mask defects, tented like the rest** (no extra
  openings). No plugged or filled holes.
- **Fab registration** (not drawn): the mask openings sit (+0.1, -1.4) from the copper on the top and (+1.0, -0.6)
  on the bottom; the top silk sits (+2.1, -2.5) (the U2 body outline, 9.0 x 9.0 mm, is centred on U2 by design).
  Top silk positions are corrected by it (orchestrator, the same reasoning as the user's mask choice); the bottom
  silk has no reference and is taken as printed. `maskcheck.py` applies these shifts before comparing.
- **Silk** (KiCad stroke font; drawn = printed ink - ~0.5 spread; calibration in DRAFTING):
  - top: 25 designators (H1 none), one class **[13.5, 13.5] / 4** (ink height ~18.0, stroke ~4.6, string lengths
    fitted); U2 body outline **w 5** (ink 5.2-6.4) and pin-1 dots at U2 / L3 / J1 (ink d 7.2-7.4); the board
    text in the lower right, smeared, three lines: **"PCB604" / "Rev B" / "15 Mar 2016"** (the user, 2026-11-23),
    class [15, W] / 5.5 (ink height ~21, stroke ~6), W per line to the printed length;
  - bottom: 20 designators (J3, C2, C14, none), one class **[17, 18] / 4.5** (ink height ~21.8, stroke ~5.0),
    mirrored; pin-1 dots at U1 / U4 / U5; no outlines, no board text;
  - silk never inside a land opening; it is printed over tented via rings (the drill removes the ink at the
    hole).
- Part marks (body outline, pin-1 dots) are footprint graphics (they move with the part, like the designators);
  `tools/fplocal.py` converts board points to footprint-local coordinates.
- `maskcheck.py` colour classes (from the surveys' sample points): finish / silk S <= 55; bare laminate inside an
  opening h 77-94, S 61-87 (teal, low saturation); mask over copper h 54-74, S 96-152; mask over laminate S
  167-200; thin / worn mask (bottom right pour) h 16-19. With the expansions drawn, OPEN+ is down to L3 / L8 (top)
  and U5 x / U1 (bottom) slivers of ~0.5 mil class differences.
- For step 8: the L2 lands may be ~1 longer inwards (copper ends 0.3-0.8 past the drawn ones; survey top 6.6);
  U1's right-hand lands may sit 1-1.5 off and U5's land columns ~0.8 farther apart (survey bottom 6.4 / 6.5);
  J1.1's land may be narrower than drawn (its opening has the oval lands' size); KiCad DRC silk text height
  (KiCad's default minimum 0.8 mm vs the original's ~0.34-0.43 mm).

### Step 7b/7c results: drafting and reviews (2026-11-23)

- Two drafters in parallel (`dst` top, `dsb` bottom): `labels/top.yaml` (26: 25 printed, H1 hidden),
  `labels/bottom.yaml` (23 printed: J3 / C2 / C14 are faint worn remnants in the bottom-edge band, under the
  user's red labels; the survey had missed them), `graphics/silk_top.yaml` (board text "PCB604" / "Rev B" /
  "15 Mar 2016"; the printed blob above L7, which the user's notes mark with a red dot), `graphics/mask_top.yaml`
  empty; part marks in the footprints: U2 body outline, pin-1 dots at U2 / L3 / J1 / U1 / U4 / U5 (U1 / U4 as
  traced blobs).
- The user looked at crops of the odd mask spots (U2.E4 / VU064, VL066 / VL067) and chose **all vias tented**.
- Tool fixes on the way: texts read back as glyph outlines (they were boxes); maskcheck drew closed outlines
  filled; view.py moves the mask / silk overlay by the fab shift (`fa.FAB_SHIFT`, `--no-fab-shift`).
- Reviews (`pcb/Mosaic_PCB604_REV_B/reviews/step7_top_review1.md`, `step7_bottom_review1.md`, photos and drawing only): every
  designator present with the right string and side, all within ~1 mil of the print except smeared ones; marks,
  board text placement, land openings by type within +-0.7 mil. Adopted after re-measuring:
  - **KiCad caps a text stroke at 25 % of its size** (top W1): the decided 4 / 4.5 / 5.5 strokes were drawn as
    3.375 / 4.25 / 3.5-3.75. Classes now top [14, 14] / 3.5, bottom [17, 18] / 4.25, board text [16, W] / 4
    (3.45 on line 3); `decisions.py` reports a stroke above the cap.
  - U2 outline: its side at the board's bottom is printed ~7.3 wide (6.4-8.0 at five spots, also where no copper
    is under it) vs ~5.2-6.0 elsewhere: drawn as four lines, that side w 6.8 (top W2).
  - L3 openings: own expansion **1.4** (survey ~1.65, review ~1.15) (top W4).
  - C2 designator 1.5 lower (bottom W1; re-measured: the worn print's top edge 695.2 vs ~694 drawn).
  - Not adopted: L8's left opening edges (top W3: the average expansion ~1.8 is within the noise of 2.0; the
    one-sided difference is the fab's local mask shift), L3's corner-tab openings (zoom-level), J3 ~1 mil (worn),
    U4 lower lands (thin mask), the X1 smear (not ink of X1), L5 (smeared around VU018).
  - The fab's mask shift varies over the board (bottom review: ~(-0.2, 0) at the lower right vs (+1.0, -0.6)):
    maskcheck shows 1.5-2 mil slivers there although the openings are right.
- Result: readback 0 differences; DRC 0 unconnected; DRC silk warnings as on the original (designators touching
  the U2 outline, C13's "3" reaching C13.1's opening, cut off there on the print) plus 51 text-height warnings
  (KiCad's 0.8 mm default minimum vs the original's ~0.45-0.55 mm ink): for step 8. maskcheck top: OPEN+ 101 mil^2,
  SILK+ 291 mil^2 (letter-shape differences); bottom: OPEN+ 420, SILK+ 698 (worn designators, font).

### Step 8 method (DRC to zero; user's choices 2026-11-23)

- Start: DRC 80 items, 0 unconnected: 18 copper clearance errors (16 at 4.35-4.95 mil, U5.3 vs SPIFI_SIO3 2.8,
  C3.1 vs the J3_8 top-edge trace 4.4 where the photo reads ~2.5), 51 silk text heights, 8 silk overlaps + 1 silk
  over copper (as printed on the original), 2 dangling vias (near J1).
- **Lands first: re-measure every flagged land** (8a, a drafter, then an independent reviewer): L2 length, U1's
  right lands, U5 column spacing, J1.1 width, U2.A1 size, J3 / U4 / U5 land lengths, square vs rounded corners at
  U5 / R3 / J3 / L3 (the lists in "Step 6c results" / "Step 7a results"). Several clearance errors sit on them.
- **Copper clearance: fix the drawing, then 5 mil.** After the land corrections, each remaining tight spot is
  moved by the <= ~0.65 mil it needs to reach the 5-mil clearance (about the photo's measurement noise), each move a
  decision entry with its note. A spot that needs a clearly larger move goes back to the user.
- **Silk text: the board rule set to the original's sizes** (minimum text height / thickness), texts stay as
  printed. Note for the fab order: silk strokes ~0.09 mm, below some fabs' 0.1-0.15 mm minimum.
- **Silk overlaps as printed: documented exceptions** (custom DRC rules for exactly those items, each with its photo
  note): the designators touching the U2 outline, C13's "3" in C13.1's opening (the fab clips silk at openings).
- Then DRC at zero (checkpoint C6) and the user's own review in KiCad.

### Step 8a results: lands re-measured (2026-11-23)

- Drafter `la` (`pcb/Mosaic_PCB604_REV_B/reviews/step8a_land_remeasure.md`). **Etch baseline**: square-drawn lands read r ~3 along the
  45-degree diagonal (B.Cu 0402 2.92, 32 corners; F.Cu 3.16, 64 corners), so a land type is rounded by design
  only when clearly rounder than that.
- Changed: **U5** pins 2-8 `roundrect` r 5.5 (24 corners mean 5.27-5.49), pin 1 square (r ~2.3: the original marks
  pin 1 by a different land shape, as at X1.1 / J1.1); columns +-107.8 -> +-108.24 (orchestrator re-measured: 216.4
  apart vs 216.48 drawn). **U4** pin rows +-41.5 -> +-40.74 (B.Mask openings 81.15 apart support it). **J3** lands
  28.4 -> 27.35 long (free ends 0.4-0.55 inside the drawn ones). **J1.1** width 19.5 -> 18.4 (the oval lands'
  width). TBS006 gets a 0.76 stub inside U4.3 (keeps its measured axis).
- Unchanged (within the noise): R3 / L3 corners (3.69 / 3.95, not alike from land to land; L3.7's flagged corner
  is where a trace leaves the land, photo gap to VL014 ~7.0 raw), L2 (inner ends +0.48), U1 (free edges within
  0.25), U2.A1 (a normal ball with an irregular copper bulge; its mask opening has the other balls' size), C14.2 /
  C2.2 / C23.1. Doubtful (for the review): C14 ~0.7 right of its drawn place, C2's lands 0.7-1.1 taller.
- Not applied: the B.Cu reading offset (raw copper ~0.4 wider, step 5a) on bottom-only lands (~0.2 per side, below
  the noise per land; the 0402 type is shared by both sides).
- Independent review (`pcb/Mosaic_PCB604_REV_B/reviews/step8a_land_review1.md`, `rl`, photos and drawing only): U5 (sizes, columns
  216.4, r ~5.4, U5.1 square), J3, U4, L2 / L5, J1, the U1 diamond and the etch-only corners confirmed. Adopted after
  re-measuring:
  - **U2.A1 d 16.6** (W1; the drafter had read a bulge): F.Cu cuts through A1 16.63 / 15.83 raw vs B1 13.37 / 13.33;
    pad-level `mask: 1.12` keeps its opening at the other balls' d 18.84 (as the photo shows).
  - **L3 lands 6.7 wide** (W2; orchestrator cuts 6.17-6.97 raw on the middle lands; J2 / L2 / L5 read their drawn
    widths on the same photo), feet's outer edges kept; **L3.1's foot to x 273.65** (W3); **L3 mask back to 2.0**
    (the step 7 openings, 1.4 on 8-wide lands, are ~2.0 on 6.7-wide ones). Left: the openings around the four feet
    reach ~3 past the photo's (68 mil^2, zoom-level, as accepted in step 7).
  - **C2 x 489.26 -> 488.5** (W6; lands' clean left edge 478.98 vs 479.76) and **C14 x 590.13 -> 590.7** (la ~0.7, rl
    ~0.5, orchestrator +0.59 on the free land's right edge).
  - Not adopted: U1's inner land ends (W4: the photo's inner ends reach ~0.9 nearer the centre pad, the chamfer
    lines match; drawing it needs custom pad polygons, KiCad's chamfer is at its maximum; no electrical change,
    below 1x); R3 width (W5: 11.65 raw = ~11.25 with the B.Cu reading offset, drawn 11.0); J3.1's short inner end
    (D1, keep the uniform type), C2's ~0.8 taller lands (D3), L3.5's foot 0.7 (D4), A1's centre (D5, row reads high).
- Clearance errors gone: U5.3 (2.76), U5.6 vs P2_2 / U0_RXD, J3.1, J3.3 (4.98, inside KiCad's tolerance). DRC
  now runs with `--all-track-errors` (KiCad otherwise reports one error per track segment, varying from run to
  run): 23 clearance pairs at 11 spots, all 4.29-4.95 mil -> step 8c.

### Step 8b results: rules and accepted findings (orchestrator, 2026-11-23)

- **Silk text rule** (`board.yaml rules`): `min_text_height: 14` (the smallest decided height, top designators),
  `min_text_thick: 3.45` (board text line 3): the 51 text-height warnings are gone. Fab note: silk strokes
  3.45-4.25 mil (0.088-0.108 mm).
- **Silk overlaps as printed** (`rules.yaml`, `severity: ignore` for exactly these pairs; checked on the bare F.Mask
  photo, ink continuous): U2's designator vs its outline corner; L5 / C22 / C9 / C10 / J1 designators vs the
  outline's right side; L7's designator vs the blob above it; C13's "3" in C13.1's opening.
- **VL010 / VL011** (`exclusions.yaml`, KiCad DRC exclusions): through vias joined on F.Cu only (both netlist
  readings: isolated on every other layer), as on the original; KiCad's via_dangling warning excluded with a note.
- **Rules no longer provisional**: `edge_clearance: 15` (drawn copper >= 15.8 from the outline), `hole_to_hole: 15`
  (closest drills 15.3 apart edge to edge).
- **Zone minimum widths stay 2 (planes) / 2.5 (four pours)**: a test fill with 3 everywhere changes no connection
  but removes the original's ~3-mil necks (ZF05 -21 % area, Z3N05 -8 %; planes -30..-65 mil^2). The necks read
  2.4-3.4 on the photos, the board's 3-mil feature size.
- Tools: `rules.yaml` takes `severity` and silk / mask layers; new decision kind `exclusions.yaml`; `draw.py --drc`
  lists excluded findings apart. Self-test extended (readback 0 differences).

### Step 8c results: copper clearance (2026-11-23), DRC at zero

- Drafter `cl` (`pcb/Mosaic_PCB604_REV_B/reviews/step8c_clearance.md`): 9 of the 12 spots to >= 5.05 mil by moves of 0.1-0.72 mil, each
  in its entry's note with the photo numbers: vias VL031 (0.42), VL014 (0.72; orchestrator re-measured: 0.54 from
  the mean of its F.Cu / B.Cu / In3 ring centres), VL063 (0.21); runs T3006, TBM013 (TDI), TFW019, TBM001,
  TBN005, T2007, TBM018 (0.1-0.57). No new pair below 5.05 anywhere.
- The three spots no noise-level move clears (the user looked at crops and chose documented exceptions,
  2026-11-23; `rules.yaml` `tight_*`, each for exactly its track and lands): USB0_DM between U2.D1 / E1 (4.51 /
  4.70; photo 4.1-5.2), the J3_8 B.Cu top-edge run vs C25 / R8 / C3 (4.29-4.73; photo 3.1-4.7), TMS_SWDIO vs R3.8's
  square-drawn corner (4.33; photo ~5.9 at the etch-rounded corner). Tested: the `B.Pad_Number` condition narrows
  the rule (with another pad number the errors come back).
- **Result (checkpoint C6)**: `draw.py Mosaic_PCB604_REV_B --drc` (all track errors): **0 violations, 0 unconnected**, 2 decided
  exclusions (VL010 / VL011); readback 0 differences; trackcheck F.Cu 111, In1 1, In2 19, In3 22, In4 3, B.Cu 68
  groups joined, 0 open, 0 extra joins, 0 loose; maskcheck top OPEN+ 128 mil^2 (L3's feet), SILK+ 291; bottom
  OPEN+ 191 (was 420), SILK+ 698. Self-test readback 0 differences.
- For the fab order (step 9): 3-mil tracks, gaps down to 4.25 mil at the three exception spots (5 mil elsewhere),
  zone necks down to ~2.4-3 mil, silk strokes 0.088-0.108 mm, vias 16.5 / 6.3 mil (6-layer, 1.2 mm).

### Step 8d: the user's first look in KiCad (2026-11-23)

- **U2 outline one width** (user: a silkscreen outline has one line width): its board-bottom side w 6.8 -> 5 like
  the others; the wider print there is ink spread.
- **U2's pin-1 mark is the large dot above L7** (user; it was board graphic GST04, "purpose unknown"): now a
  filled dot d 11.7 in U2's footprint at the printed blob's centre (corrected by the silk registration); **the
  small dot near U2's outline corner is X1's pin-1 mark** (user; step 7 had it as U2's): moved into X1's
  footprint. The silk exception `silk_L7_blob` now names U2's dot.
- **Top silk stays at the design positions** (user's choice): the original's whole top print is offset (+2.1,
  -2.5) from the copper (its U2 outline too). For comparing, a 2nd top photo "Photo F.Silk" (User.11) is the
  F.Mask photo moved by that offset, so the printed silk sits on the drawn silk (checked: U2, L7, C13, the dots).
- **Presets without photos** (user): "Layer F.Cu" .. "Layer B.Cu", "Layer F.Mask + F.SilkS", "Layer B.Mask +
  B.SilkS", "Layer F.SilkS", "Layer B.SilkS"; with photos "Photo <layer>" (incl. "Photo F.Silk"); "Board, no
  photos".
- **Zone outlines symmetric** (user's screenshot: a step where a pour's corner arc met the straight side; then the
  user: all corners one radius, symmetric): every board-edge outline is the board outline shrunk by one edge
  distance d, its corners arcs on the board's corner centres with r = 80 - d: **pours (F.Cu, B.Cu, In2, In3) d
  17.08, r 62.92; planes (In1, In4) d 20.40, r 59.60** (layer means 16.74-17.34 / 20.35-20.44 agree within 0.6,
  so one design value each). The per-side differences of step 6 (~18.5 / 20.5 / 22) are the photo's distortion
  near the edges; the sides now differ from the photo by 1.5-3 mil (4-5 at known ragged / chipped spots).
  Drafter `zc`, `pcb/Mosaic_PCB604_REV_B/reviews/step8_zone_corners.md`; no connection changed.
- **3D models** (user's choice: KiCad's exact models, else the manufacturer's; `pcb/Mosaic_PCB604_REV_B/reviews/step8_3d_models.md`,
  drafter `m3`): 45 of 49 parts. KiCad exact: the 0402 C / R / L parts (each kind its own model), L8, U2, U5, U4;
  manufacturer: J3 (Hirose DF40C, `pcb/Mosaic_PCB604_REV_B/models/`, not in git: Hirose allows personal, non-commercial use only);
  KiCad's closest where the maker offers its model only through login portals or not at all: U1, X1 / L1 / L4 /
  R3 (scaled to the datasheet sizes). None: J1, TP7, H1 (no component). Then (the user's downloads, SamacSys
  packages of the makers' models): **J2** Amphenol 59453 (coloured copy: black housing, gold contacts, as
  Amphenol's page), **L3** ST ECMF02-4CMX8 (real 2.5 x 1.2 x 0.5 body); **L2 / L5** KiCad's concave 4 x 0402 array
  replaced by the user's Taiyo Yuden BK20104M121-T model (dark body, silver electrodes); **J3** a coloured copy of
  Hirose's model (black housing, gold contacts; the user's decision despite Hirose's no-modification terms, local
  only, not in git). The user's DF40C-24DS-0.4V(51) zip is the 1.5 mm stacking version (J3 is DF40C(2.0), 1.95
  mm high): not used. **J1 and TP7 without solder paste** (user: contacts golden; test / programming lands).

### Your review in KiCad (step 8, after C6)

- Open `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/Mosaic_PCB604_REV_B.kicad_pro` in KiCad 10 (PCB Editor). `output/` is regenerated by every `draw.py` run, so changes made
  there would be lost: tell the agent what to change (or say which edits you made, and they are moved into the
  decision files). **Close KiCad before `draw.py` / `kicad_photos.py` run**: KiCad saves its project settings when
  it closes, so a KiCad opened before a rebuild writes its old settings (e.g. no layer presets) over the new
  ones (seen 2026-11-23); KiCad's own settings code keeps the presets as written (tested by a load / save).
- **Photos to compare with** (the user's request, 2026-11-23): every layer photo is in the board as a locked image on
  its own user layer, "Photo F.Cu" (User.1), "Photo In1.Cu" .. "Photo B.Cu" (User.2-6), "Photo F.Mask" / "Photo
  B.Mask" (User.7-8), "Photo F.Notes" / "Photo B.Notes" (User.9-10), "Photo F.Silk" (User.11: F.Mask moved by
  the original's print offset, for comparing the silkscreen). They are resampled in board coordinates with
  the same registration the measuring tools use (top view: the bottom photos are mirrored, as KiCad draws the
  bottom layers), 3 px/mil, so they sit on the drawn copper. **Layer presets** (Appearance panel -> Presets, or
  Ctrl+Tab): "Layer <layer>" shows a layer alone (no photo), "Photo <layer>" that layer, its photo and the
  outline (masks with their silkscreen, notes with copper + silk); "Board, no photos" shows the design alone
  (KiCad's own "All Layers" would stack all the photos).
  Comparing: toggle the copper layer's eye in the Layers tab, or set the opacity of Images / Tracks / Pads / Zones
  in the Objects tab, or use sketch (outline) mode for tracks / pads / zones (left toolbar); View -> Flip Board
  for reading the bottom. On the mask photos the printed silk sits (+2.1, -2.5) mil off on the top (the fab's
  registration, step 7). The photos are never plotted (Gerbers name their layers) and not in git (`output/`, `work/`).
- **Inspect -> Design Rules Checker**: tick "Refill all zones before performing DRC" and "Report all errors for each
  track", Run: 0 errors / 0 warnings / 0 unconnected; "Show exclusions" lists VL010 / VL011 with their notes.
- **File -> Board Setup -> Design Rules**: Constraints (clearance 5 mil, track 3, via 16.5 / 6.3, edge 15, hole to
  hole 15, silk text 14 / 3.45 mil) and Custom Rules (pour rules from step 6, the silk exceptions, the `tight_*`
  spots).
- Worth a look: each copper layer alone (the pours / planes and their reliefs), F.Mask / B.Mask openings, the
  silkscreen (designators, U2 outline, board text "PCB604 / Rev B / 15 Mar 2016"), parts' values / MPNs
  (Footprint properties), View -> 3D Viewer (board, mask, silk; parts have no 3D models).

### Step 9 method (fab outputs; user's choices 2026-11-23)

- **Two geometry sets** (user): the **faithful** set (the design as decided, with a fab spec sheet: the original's
  3-mil tracks, 4.25-mil gaps at 3 places, 0.16 mm vias, 0.09 mm silk strokes need an advanced / fine-line
  service) and a set adapted to **JLCPCB** (`decisions/variants/jlcpcb.yaml`, from JLCPCB's capabilities page read
  2026-11-23: multilayer 0.09 mm track / space, via hole >= 0.15 mm, via hole to copper 0.2 mm, mask bridge 0.1 mm,
  silk line 0.15 mm / text 1 mm, no HASL on 6+ layers).
- **Finishes** (user): leaded HASL, lead-free HASL and ENIG, one zip each for the faithful set; the JLCPCB set ENIG
  only (JLCPCB: no HASL on 6+ layer boards). The Gerbers are the same; the finish is in the job file, the notes
  and the drawing.
- **Outputs** (user: all extras): Gerber X2 + job file, Excellon + drill map, IPC-D-356 netlist, position file +
  BOM, a fab drawing PDF, the board as STEP with its models. Fab origin (orchestrator): the outline's bottom-left
  corner (positive coordinates); silk clipped at the mask openings (as fabs do); never the User photo layers.
- **Stack-up** (orchestrator): not measurable from the photos; a nominal symmetric 6-layer 1.2 mm stack (outer
  1 oz finished from 0.5 oz base, inner 0.5 oz, FR-4), green mask, white silk; no impedance control.
- **JLCPCB set** (probe of the faithful build with JLCPCB's limits as DRC rules: 199 track-width errors (all 3-mil
  tracks), pour necks down to 1.97 mil, 51 texts below their minimum; no hole / edge findings): 3-mil tracks ->
  0.09 mm (152 tracks; narrowest gap left 0.1026 mm = 4.04 mil), zone minimum width 0.09 mm, the three `tight_*`
  exceptions replaced by a 0.09 mm track clearance rule, JLCPCB's limits as the board rules (hole clearance 0.2 mm,
  min connection 0.09 mm, ...); silk (user): outlines / filled marks to 0.15 mm, texts kept; mask (user: shrink
  the openings just enough): J3 1.8, R3 1.6, U1 0.7, J2 signal lands 2.45, every web >= 0.1 mm. DRC 0 with
  JLCPCB's rules, 0 unconnected.
- **Check** (user: independent render + agents): `gerbcheck.py` (gerbonara) fab files vs design and vs photos;
  three independent reviewers (outer copper, inner copper, mask / silk) on the Gerber-vs-photo differences.

### Step 9 results (2026-11-23)

- **Independent Gerber check** (`gerbcheck.py`, gerbonara): the fab files of both sets equal their designs on all
  six copper layers, both masks and silks, the outline, the 152 drill hits and the paste (no difference beyond
  edge pixels). It found one KiCad problem: **H1's mask openings were plotted without their margin** (KiCad 10
  ignores the mask margin of a custom-padstack pad when plotting; tested on a one-pad board): the decided
  openings (d 143 / 145) are now drawn as mask shapes in H1's footprint; C13's designator grazes that opening by
  0.4 mil (`silk_C13_H1`, a documented silk exception).
- **Three independent reviews of the fab files against the photos** (`pcb/Mosaic_PCB604_REV_B/reviews/step9_gerber_g9o.md` outer copper,
  `..._g9i.md` inner copper, `..._g9m.md` mask / silk / outline / drill map):
  - copper: no real finding on any layer; one doubtful In2 track (J3_1 at (621.3, 530.5), 2.0-2.9 on the photo,
    kept at 3 = the fab minimum); the pour edges at the top / bottom board edges sit 2-3.5 mil off the original's
    on every layer (the one symmetric setback the user chose in step 8d; the vias match, no layer shift).
  - **the board had no teardrops**, although the user decided them at the start (the track drafters left the
    flares to KiCad): the build never enabled them on the pads / vias. Now it does (`board.yaml teardrops`), and
    kicad-cli's fill makes them. Drafter `td` measured the original's flares at 156 junctions (vias, U2's balls,
    rect lands; F.Cu, B.Cu, In2, In3) and fitted KiCad's settings over ~100 private builds
    (`pcb/Mosaic_PCB604_REV_B/reviews/step9_teardrops.md`): via 0.45 / 0.7 curved (11.55 wide at the ring, 7.4 long), round 0.4 / 0.95
    curved, rect max 8 wide / 4 long curved, own classes for the 0402 lands (0.3 / 1.0), U4 (straight), L1 / L4,
    L8; rms drawn - photo 0.5-0.9 mil per group (KiCad's defaults: 3-8 too large). Known compromise: 14 thin-track
    0402 junctions get the 0402 class's larger flare (5-8 mil wider near the land; 31 of 47 0402 junctions carry
    wide tracks). 450 teardrops; the photo comparison's MISSING copper fell from 158 / 65 / 45 blobs (F.Cu / In3 /
    B.Cu) to 74 / 43 / 20.
  - mask: **U1's diamond opening** was 2 mil too large (webs 1.47 against the original's 3.3-3.7, re-measured with
    HSV profiles): pad 5 `mask: 0`, web 3.5 mil. Doubtful, kept: U2 E5-E4's VDD strap looks bare on the photo (lost
    mask or solder from removing U2; the identical strap next to it is covered). Silk: all 48 designators within 2
    mil of the print; outline and drill map as decided.
- **JLCPCB set**: the teardrops made one pad-to-pour joint visible to the 0.09 mm connection check (U1.4 / ZB10,
  0.0846 mm, the original's 1 x 3.3-mil overlap): a documented variant rule `jlc_U1_4_neck`.
- **JLCPCB set at 4 / 4 mil** (user, 2026-11-23, "to be safe"): `variants/jlcpcb.yaml` now draws the PCBWay set's
  copper (4-mil tracks and pour minimum, the same three nudges and documented joints, mask webs >= 4 mil) with
  JLCPCB's other limits (hole clearance 0.2 mm, CPL / BOM columns). The 0.09 mm version is in git history.
- **Finishes** (user, 2026-11-23, later): OSP added to all three sets; the JLCPCB set also gets leaded / lead-free
  HASL 'as if JLCPCB would support it' (its page says no HASL on 6+ layers: check before ordering those). Every
  set: ENIG, HASL_SnPb, HASL_leadfree, OSP (one zip each; the Gerbers are the same, the finish is in the job
  file, the notes and the drawing).
- **PCBWay set** (user, 2026-11-23: a separate variant; PCBWay's capabilities pages read the same day: standard
  4 / 4 mil, drill 0.15 mm (< 0.2 mm extra charge), inner hole to copper 8 mil, mask bridge 4 mil, silk 0.15 mm /
  0.8 mm, HASL and ENIG on 6 layers): `decisions/variants/pcbway.yaml`: 3-mil tracks -> 4 mil, zone minimum 4 mil,
  silk lines 0.15 mm (texts kept, as for JLCPCB), mask webs >= 4 mil (J3 1.75, R3 1.6, U1 1.4, J2 2.4); the probe
  left 4 gaps of 3.79-3.91 mil -> **the user chose to nudge**: TBN001 (J3_8 past R8 / C3) up 0.25 mil, TBM005
  (TMS_SWDIO past R3.8) 0.21 mil and the parallel RESET_N diagonal (TBM001) 0.15 mil (variant `track_paths`; the
  corridor was 0.11 mil short of 4 / 4 / 4); three original 3.2-3.8 mil copper joints as documented rules. DRC 0
  against PCBWay's limits; finishes ENIG / leaded / lead-free HASL (user); fab files = design (gerbcheck).
- **Final state**: faithful build DRC 0 (2 decided exclusions), JLCPCB / PCBWay builds DRC 0 against their rules, readback
  0 differences, self-test 0; fab outputs in `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/faithful/`,
  `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/jlcpcb/`, `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/pcbway/` (each ENIG, HASL_SnPb, HASL_leadfree, OSP), each with Gerbers + job file, drill + map, IPC-D-356, notes, drawing PDF, zip;
  assembly files and STEP per set.

### Render colours (all nine boards, 2026-12-14)

KiCad's raytraced 3D view (`kicad-cli pcb render --use-board-stackup-colors`, the 3D viewer's raytracing, the site's
KiCad renders) blends the stack-up colours: with the measured mask colours at the default opacity the masks came out
much lighter than the photos (Nano_PCB5070_REV_8's bare mask `#517DA5` for the measured `#2F5B84`) and the traces under
the mask showed only faintly. So each board file's stack-up carries
**render colours**, solved so that KiCad's render shows a chosen look, while the real colours stay in the decisions
and in the fab data.

- **Where they live**: `pcb/<board>/decisions/board.yaml`: each mask entry keeps its measured `color` (the real
  board's colour; `tools/site_data.py` and docs/SITE.md section 19 read it) and has a `render_color`; the board-level
  `render_colors` gives the board material (`dielectric`: every dielectric layer; KiCad mixes them into one body
  colour) and the silkscreen (`silk`). `tools/draw.py` (`stackup_colours`) writes the render colours into the board
  file's stack-up (also the `jlcpcb` / `pcbway` variants: same board.yaml) and its readback compares the saved
  colours; `tools/fab.py` puts the measured ones back into its fab copies (`set_stackup_colours`), so the Gerber job
  files and the fab sets' STEP print the real colours as before (the board file's own 3D exports carry the render
  colours). The fab notes / drawing name the colours in words (decisions/fab.yaml): unchanged.
- **The owner's decision** (2026-12-14, from the ladders of trace-vs-bare contrast steps rendered for Compact_Pro /
  Nano): "for all green pcbs use something like b1 step 7 / for all blue use a step 5". Green (Mosaic_PCB604_REV_B,
  Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, S206_32FPS, S206_8FPS): the bare mask (over laminate) renders at
  the site palette's green `#11775B` on both faces, the traces (mask over copper) 7 L* (CIELAB) lighter, the silk at
  the palette's `#F0F0EC`. Blue (Nano_PCB5070_REV_8, S304_18FPS, S304_9FPS, S304_Nano_27FPS): the bare mask renders
  at the board's own measured colour per face, the traces 5 L* lighter, the silk White. The board material: olive
  (edge `#6D744B`, the site's) where it reaches the step, else the board whose edge is within dE2000 3 of the
  nearest-to-olive edge and keeps the traces' natural colour (a dark olive / green edge).
- **KiCad's blending** (fitted on 36 calibration renders, rms 0.8 levels; flat areas, linear light per channel,
  lin = sRGB -> linear): T = clamp(g (1 - 1.05 a^3) + (1 - a)^3, 0, 1) is the mask's transparency (a = mask alpha,
  g = the mask colour's mean / 255; KiCad takes it from the **F.Mask for both faces**); bare = (1 - T) min(1, K lin(M))
  + T min(1, K lin(D) + 0.0042), trace = (1 - T) min(1, K lin(M)) + T Ucu, K = 1.7935, Ucu = (0.996, 0.436, 0.144) (the
  covered copper, fixed; the finish colours only exposed pads); the side (angled view) = 0.703 lin(D) + (0.0052,
  0.0040, 0.0033); silk = min(1, 1.72 lin(S) + 0.150). So trace - bare = T (Ucu - body) on both faces: the face with
  the darker bare gets the larger L* step.
- **Solving** (closed form): T from the luminance step on the bare target, M per face from its bare target, the alpha
  for that T by bisection, the board material by a search over all sRGB colours (steps of 3) under the edge rule; the
  integers as KiCad stores them (alpha floor / ceil, M re-solved). Blue boards: the top's aim moved until the MEAN of
  the two faces' steps is 5 (KiCad's one transparency gives the two faces different L* steps; both equally far from 5).
  Green: one solution for all five (the bare target is the same): F / B `#015A48BB`, board `#245D24FF`, silk
  `#ADADAAFF`.
- **Acceptance** (each board and face, in a real render with the site's step_render settings: `--quality high
  --use-board-stackup-colors`, top / bottom 1600 px; classes from difference renders, the parts and their shadows
  masked): bare within dE2000 1.5 of its target, trace - bare L* within +-0.7 of the step. Met on the first solve,
  every board and face (render vs model: -0.02..+0.18 L*):

  | Board | F.Mask / B.Mask | board / edge | top: bare dE, dL* | bottom: bare dE, dL* |
  |---|---|---|---|---|
  | green (five boards) | #015A48BB / #015A48BB | #245D24FF / #245022 | 0.00, +7.01 | 0.00, +7.01 |
  | Nano_PCB5070_REV_8 | #0A3F68D4 / #023E67D4 | #66662AFF / #585826 | 0.41, +5.09 | 0.60, +5.13 |
  | S304_18FPS | #09385EDE / #013258DE | #575A2AFF / #4C4E26 | 0.16, +4.91 | 0.40, +5.40 |
  | S304_9FPS | #002D5CDA / #09345EDA | #5A5D21FF / #4E5020 | 0.35, +5.40 | 0.48, +4.91 |
  | S304_Nano_27FPS | #154976DD / #013B68DD | #5D601EFF / #51531D | 0.16, +4.45 | 0.16, +5.63 |

  (S304_Nano_27FPS: its faces' bare colours differ by ~6 L*, so its two steps differ by 1.18: +-0.59 is the best
  possible.) The rebuild and the fab-output comparison: `schematic/reviews/kicad_render_colours_check.md`.
- **Re-solving** (a new measured colour, another look): the model above gives the stack-up values directly; check them
  in renders of a copy of the built board (`kicad-cli pcb render` as above, stack-up colours edited in the copy),
  measure bare / trace medians per face (the classes: pixels that change with the mask colour, of those the ones
  that change with the board colour = bare, the others = trace), and correct the aim by the measured offset if a
  face misses; then write `render_color` / `render_colors` and rebuild. The working scripts of 2026-12-14 (model,
  solver, class renders, measurement) are kept outside the repository (git-ignored `work/kicad_colours/`).

## The v3 photos and the reshape (boards Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8, 2026-11-26)

The user found the v2 photos "badly curved" and delivered re-aligned images for Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8:
`..\aligned_canon-v3-repaired a d\` (same repaired content; layers aligned on the drill holes; canvas Mosaic_PCB604_REV_B 5696 x 6272,
Nano_PCB5070_REV_8 5632 x 8320). Both boards' inputs now point there.
- **Check** (scratch scripts `s10/align_v3.py`, `partscale.py`, `bgacircle.py`, `edgecheck.py`): dense phase correlation
  (160-px windows every 20 mil) of every v2 layer photo, placed by our registration, against its v3 photo. The content
  is the same: after a smooth 2nd / 3rd-order map the two agree to 0.02-0.05 mil rms on every layer. Our drawing (= v2)
  vs v3 after the best similarity: Mosaic_PCB604_REV_B F.Cu rms 0.72, max 2.09 mil (a slight twist: the top-right / bottom-left
  corners); Nano_PCB5070_REV_8 F.Cu rms 0.55, max 1.11 (v3 0.38 % wider relative to its height); other layers up to 2.7 (Mosaic_PCB604_REV_B) / 2.2 (Nano_PCB5070_REV_8).
  v3 is far better registered layer to layer (v2 needed fields of up to 6-10 mil); its routed edges are more nearly
  parallel (Nano_PCB5070_REV_8's sides 0.02 deg vs 0.09); its BGA grid is 0.22-0.25 % wider than tall (v2 0.08-0.14 %). Exact pitches:
  Nano_PCB5070_REV_8's 0.5 mm USB-C fingers give the same x scale as the BGA on both sets.
- **User's choices** (question dialogs): reshape the drawing to v3; the BGA's 0.8 mm grid sets the scale (step 1's
  principle: Mosaic_PCB604_REV_B's copper grows 0.15 %, Nano_PCB5070_REV_8's shrinks 0.08 %); the designed outlines stay (v3's routed edges agree: Mosaic_PCB604_REV_B height
  724.9 vs 725, Nano_PCB5070_REV_8 width 638.4 vs 638.5); checks = scripts + DRC + one independent reviewer per board.
- **Method** (`pcb/<board>/decisions/reshape.yaml`, carried out by `tools/reshape.py`): the content move d_W = v2 -> v3 (cubic
  fit of the dense pairs, rms 0.02 mil) -> the v3 BGA frame -> minus the outline's best rigid placement. Parts move as
  rigid bodies (mean of d_W over their pads; exact land patterns); points inside a part's land area move with it,
  others blend from nearby parts to d_W by inverse-square distance (40 mil); zone vertices within 22 mil of the
  outline stay with it (pull-back shapes). Coordinates in notes keep the old readings. Then every track segment that
  was exactly 0/45/90 before (taken from the pre-reshape commit) got its direction back (`reshape.py --square`:
  least-squares, named ends fixed; corners moved <= 0.88 mil, along their legs); TFN001 (Mosaic_PCB604_REV_B) by hand.
  Content moved rms 0.8, max 2.2 (Mosaic_PCB604_REV_B) / 1.5 (Nano_PCB5070_REV_8) mil.
- **Photo registration** (`frame.yaml`): the reshaped drawing maps to v3's F.Cu by a similarity exactly (Mosaic_PCB604_REV_B 320.9034,
  Nano_PCB5070_REV_8 320.3435 px/mm); per-layer fields are now cubic (10 coefficients, `fa.field_basis`) from the dense pairs (fit
  rms <= 0.05, max <= 0.3 mil); the notes / preview photos (old canvas) carry the old frame through the reshape.
  fab_shift and maskcheck unchanged.
- **Faithful builds**: 4 small clearance spots fixed after the move (Mosaic_PCB604_REV_B: VL052, VL033, VL042 moved 0.11-0.32;
  Nano_PCB5070_REV_8: TBW015's SW run 0.11): DRC 0 violations, 0 unconnected on both; readback 0.
- **The previous version** (for comparison, the user 2026-11-26): git tag `pre-v3-reshape` (= 73d4fe7, step 9 done,
  v2 photos). Built into `out/prev_73d4fe7/` (git-ignored): `git archive pre-v3-reshape | tar -x -C out/prev_73d4fe7`,
  photo paths in its two boards' `inputs.yaml` made absolute (the copy sits deeper), their `models` folders copied in
  (from `pcb/Mosaic_PCB604_REV_B/models` / `pcb/Nano_PCB5070_REV_8/models`), then from that folder `../../.venv/Scripts/python.exe tools/draw.py <board> --drc`
  for each -> `out/prev_73d4fe7/out/<board>/<board>.kicad_pro` (the old tree keeps the board names of its day).
- **Direct check on v3** (`s10/verify_v3.py`: circle fits on the v3 photos vs the drawing): Mosaic_PCB604_REV_B vias F.Cu rms 0.49
  (140 rings; 3 vias-in-J1-pads read the oval land, not the ring), B.Cu rms 0.43 (max 0.93), U2 balls rms 0.40
  (max 0.87); Nano_PCB5070_REV_8 vias F.Cu rms 0.23 (max 0.61), B.Cu rms 0.39 (max 0.89), U2 balls rms 0.31 (max 0.67).
- **Independent reviews** (`pcb/Mosaic_PCB604_REV_B/reviews/step10_v3_review_rv3a.md`, `pcb/Nano_PCB5070_REV_8/reviews/step10_v3_review_rv3d.md`, photos +
  drawing only): both boards sit on v3 within ~0.3 mil rms on every layer. Groups of vias near U2 / J1 / J3 at
  0.45-0.95 (the rigid parts: v3's BGA grid is 0.22 % wider than tall; Nano_PCB5070_REV_8's P1 row reads 0.3-0.5 % wider than its exact
  0.5 mm pitch); Mosaic_PCB604_REV_B's inner via features in the left part 0.5-1.8 (In2 / In3 off in opposite x: the inner photos'
  registration, as in v2). The pour edges kept with the outline read 1-2.7 mil off the photo along the TOP edge on both
  boards (the copper moved up ~1.5-2 there), up to 1.6 at Nano_PCB5070_REV_8's right edge: the consequence of keeping the outline. The user
  (with crops): keep them uniform.
- **Fab variants** (drafter v10, `pcb/Nano_PCB5070_REV_8/reviews/step10_variants_v10.md`): the step-9 tuning (to ~0.03 mil) re-done: Nano_PCB5070_REV_8 ~10
  nudges of 0.07-0.30, P1's end pads re-trimmed (P1 moved (-0.20, -0.38) against the kept tongue), one In3 hole
  clearance eased 9.85 -> 9.4, PCBWay's right-edge tracks back to 9.873 from the edge (VL022 0.739 left, its pad zones
  with it); four loop necks kept as exceptions (Nano_PCB5070_REV_8 In1 GND 2.87, Nano_PCB5070_REV_8 In4 +2V8 3.11, Nano_PCB5070_REV_8 In4 VDD 3.31 PCBWay, Mosaic_PCB604_REV_B F.Cu GND
  3.78); the user (with crops): "widen 2, keep 2": Nano_PCB5070_REV_8 In1 3.42 (ZP01's chamfer corner follows the copper in the
  variants), Mosaic_PCB604_REV_B F.Cu 4.13 (J3_8 via clearance 7.15); Nano_PCB5070_REV_8's In4 loops stay exceptions (3.05 / 3.25). A reshape bug found by
  v10 and fixed: three pad zones near Nano_PCB5070_REV_8's right edge (full circles) had been
  kept by the tie band (0.8-1.0 off their vias); `reshape.py` no longer ties full circles.
- **Pour pieces** (the user found Mosaic_PCB604_REV_B F.Cu (520, 350) without its GND fill): the reshape had squared TFW006's 300-mil
  vertical to x 507.314; with VU076 the ZF01 band between them narrowed 2.75 -> 2.39 (< min width 2.5) and the band
  left of the via dropped. TFW006's vertical -> x 507.0 (the v3 photo: 507.03 mean): 2.71, filled again. A check of
  every copper layer, fills before vs after beyond 2.6 mil: nothing else lost or added in copper (Nano_PCB5070_REV_8 F.Cu (379, 279):
  a fill fragment inside a BGA land; Mosaic_PCB604_REV_B B.Cu (19, 554): v2's thin bar where the photo has no copper, now as the photo;
  Nano_PCB5070_REV_8 In3 (498, 560): the pour now runs along the GND track TGI3001, inside the track's own copper).
- **The user's comments on the compare page** (2026-11-26): Nano_PCB5070_REV_8 In1 "humps" at x ~51, y 143 / 181 / 219 (and five
  more on Nano_PCB5070_REV_8 In4): where two vias' plane reliefs merge, the fill between the two spokes ended in a rounded tip inside
  the hole, where the photo shows the gap -> fill keep-outs over the tips, traced from the photo's dark part
  (`pcb/Nano_PCB5070_REV_8/decisions/zones/relief_humps.yaml`; the copper wedges between the spokes stay). Mosaic_PCB604_REV_B B.Cu (18.8, 555.3): the pour's
  gap round TP7.1 is 6.6 on the photo (six rays) against pour_pad's 6.9 -> rule `pour_TP7` 6.7; the GND tip there
  fills from y ~560.5 as the photo's copper.
- **Edge pours** (drafter es, measured on v3 per layer and side; the user chose its recommendation): Mosaic_PCB604_REV_B's top edge
  out 2.0 on every layer (photo +1.9..+2.6 on all six; pull-backs 17.08 -> 15.08 / 20.40 -> 18.40, top arcs slide);
  Nano_PCB5070_REV_8's top in 1.2 and both body sides out 0.5 on every layer (arcs slide, blends refitted, tongue / notches / tip /
  chamfer kept). One change for all layers keeps one shape per board (per-layer fits would copy photo quirks).
- **State**: all six builds (Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 x faithful / jlcpcb / pcbway) DRC 0 violations, 0 unconnected, readback 0.
  The previous version stays buildable (tag `pre-v3-reshape`, below).

## Firmware (board Mosaic_PCB604_REV_B; the firmware-vs-PCB check, 2026-12-10 / 11)

The full record, with every firmware and every finding: `docs/FIRMWARE.md`. Ids b1-b10 / c1-c3 below are its section 4.

**What runs on Mosaic_PCB604_REV_B.** Its own builds (repository `s-f`):

| Firmware | Sensor board | Sensor, clock | Quirks |
|---|---|---|---|
| 8.108.1.19 (+ bootloader) | S206_8FPS (or S206_32FPS) | 206 die over SPI, 60 MHz | b1, b2 |
| 3.8.1.24 | S206_32FPS (the user) | 206 die over SPI, 60 MHz, 8 Hz | b1, b2 |
| FF 2.27.1.33 (+ bootloader) | S304_18FPS? 27 Hz needs the die on Mosaic_PCB604_REV_B's MCLK; the user is not sure | 304 die, parallel bus, 72 MHz | b5 if S304_18FPS |
| 10.9.1.31 (+ bootloader) | S304_9FPS (or S304_18FPS) | 304 die, 48 MHz | b5 if S304_18FPS |
| 4.218.1.15 | S304_18FPS (~18 Hz) or S304_9FPS (~9) | 304 die, 48 MHz | none |
| 10.109.1.15 | S304_9FPS | 304 die, 48 MHz | b5 if S304_18FPS |
| 3.10.1.25 (+ bootloader) | S304_18FPS (the user) | 304 die, 48 MHz, 8.84 Hz | none |

Through the 603 branch Mosaic_PCB604_REV_B also runs the later Compact builds (1.3.0.8, FF 4.16.1.7, 4.8.1.x, XR 4.8.2.1) with
S206_32FPS, and the Compact Pro builds with an S304 board.

**Straps.**
- P6_5 is open, P6_9 is on GND, and P1_0 - P2_9 are linked (`SSP0_SSEL`): model **603**.
- P6_4, P6_1 and P6_11 are on GND: revision **0**.
- The silk says "PCB604 Rev B". The firmware knows no 604 and has its own revision numbers (b8, b9).
- 603 selects plain USB; Mosaic_PCB604_REV_B has no MFi chip.
- Boot: the boot pins give no Table 5 mode, so Mosaic_PCB604_REV_B boots from OTP = SPIFI. K1 / K2 (BOOT1 / BOOT0) run to J3, and
  S304_18FPS grounds them: harmless once the OTP is set.
- Sensor detection: only the 8.108.1.19 bootloader reads the sensor board (its flash and DATA0 pick the boot image).

**Quirks** (original design, no copper change):
- The 206 builds drive the buck MODE on K7, which is Mosaic_PCB604_REV_B's FRAME (open on the 206 boards), and never drive H6, the
  real MODE ball (b2). They also set CLK2 (K6) to CLKOUT into its GND tie (b1). Both are notes only (the user's
  answer 2).
- S304_18FPS grounds P3.4 / 6 / 10 / 14. The flash-probing builds (2.27.1.33, 10.9.1.31, 10.109.1.15) would drive A10
  high into that ground at every boot. S304_18FPS runs 3.10.1.25, which never touches those pins: resolved (b5).
- After the 603 loop test, P1_0 stays an output driving low until reset (harmless).
- 1.3.0.8's SPIFI driver knows only Spansion flash; U5 is a Winbond W25Q32JV.

**Fixed in our schematic after the check** (copper: no error, rv3):
- The J3 / U2 SPI labels are `bidirectional`: Mosaic_PCB604_REV_B is the die's SPI slave in the 206 builds and the flash's SPI
  master in the probing builds (fx1, c22b1a7).
- The B10 - H1 link is named `SSP0_SSEL` (fx1).

## Status

Board Mosaic_PCB604_REV_B below; board Nano_PCB5070_REV_8: `pcb/Nano_PCB5070_REV_8/README.md`; board Compact_Pro_PN_714_REV_D: `pcb/Compact_Pro_PN_714_REV_D/README.md` (steps 1-9 done 2026-11-30, checkpoint C7: fab sets faithful / JLCPCB / PCBWay); board Compact_PN_297_REV_2: `pcb/Compact_PN_297_REV_2/README.md` (steps 1-9 done 2026-12-01, checkpoint C7: fab sets faithful / JLCPCB / PCBWay x 4 finishes, DRC 0 / 0, gerbcheck equal); **the five sensor boards**: `docs/SENSORS.md` (started 2026-12-01, the user's order: the sensor boards first, all five together, then the schematic for all nine boards; **steps 1-9 done 2026-12-03, stop S5**: fab sets faithful / JLCPCB / PCBWay x 4 finishes, DRC 0 / 0, gerbcheck equal); **the schematic for all nine boards**: `docs/SCHEMATIC.md` (started 2026-12-04: method research done, the method page waits for the user).

| Step | State |
|---|---|
| 1. Setup: README, conventions, draw / view / measure tools | done (conventions OK'd by the user 2026-11-22) |
| 2. Outline and holes | done: 645 x 725, r 80 (width: user's choice from the evidence); H1 per-layer pads; reviewed (pcb/Mosaic_PCB604_REV_B/reviews/step2_outline_holes_review1.md, findings verified and adopted); DRC 0 |
| 3. Parts placed on their pads | **done**: 49 parts, 16 land types; 4 independent area reviews (pcb/Mosaic_PCB604_REV_B/reviews/step3_*), every finding re-measured before adopting; DRC 0 |
| 4. Netlist (two independent readings) | **done**: 151 vias (reviewed), photo registration, final photo set audited; netlist from 2 teams + a third visual reading of 4 layers + spot and datasheet checks; nets.yaml 67 nets |
| 5. Routing, layer by layer, area by area | **done**: In3 (pilot), F.Cu (5 areas), B.Cu (4 areas), In2; 15 independent reviews; widths 3 / 8.5 mil classes + 5 own widths; all traced groups joined, 0 extra joins |
| 6. Zones | **done**: method (outline + measured rules, joins as on the photo, survey / pilot / parallel); pour rules surveyed and decided; planes (pilot) + pours on 4 layers drafted, 5 independent reviews processed; all groups joined, 0 unconnected, no zone DRC error |
| 7. Silkscreen and mask | **done**: method (register, survey, parallel drafters); mask expansion per land type (2.0 class, U2 2.57, J2 2.5, L3 1.4, U4 EP 0), all vias tented; designators as reference texts, part marks, board text; 2 surveys, 2 independent reviews processed ("Step 7a/7b/7c results") |
| 8. DRC to zero, then the user's review in KiCad | **done**: lands re-measured and reviewed (8a), silk text rule, silk / via / tight-spot exceptions as decided by the user, 9 clearance spots moved <= 0.72 mil (8c); 0 violations, 0 unconnected; the user's first KiCad findings done (8d) |
| 9. Gerbers and drill files | **done (C7)**: two sets (faithful in 3 finishes, JLCPCB-adapted in ENIG), all outputs; stack-up; independent Gerber check (gerbonara) = design; 3 reviews vs photos; fixes: H1 / U1 mask openings, teardrops (fitted to the original's flares) |
| 10. Reshape to the v3 photos (Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8, 2026-11-26) | **done**: v2 -> v3 measured (smooth: Mosaic_PCB604_REV_B twist max 2.1, Nano_PCB5070_REV_8 stretch max 1.1), the user's choices (BGA scale, outline kept, scripts + 1 reviewer per board); drawing moved, tracks squared, photo frame / cubic fields on v3; 2 independent reviews (~0.3 mil rms); variants re-tuned (v10); DRC 0 / 0 on all 6 builds; fab files regenerated; the user: edge pours kept uniform, loop necks "widen 2, keep 2" |

## Compaction checkpoints (user, 2026-11-22)

At each checkpoint the agent stops and asks the user to run a manual context compaction, then waits. It does
not start the next piece of work until the user says the compaction is done, or says to continue without one.
Before asking, the agent:
- commits everything, with the README current: decisions, measurements, status, open questions, next steps;
- writes a one-line **"Resume here"** entry under Next steps;
- updates the memory note.

| # | Checkpoint |
|---|---|
| C1 | Step 3 done: U1 / J3 placed, area reviews applied, committed (before the netlist) |
| C2 | Step 4 done: both independent netlist readings reconciled, nets.yaml committed |
| C3 | Step 5: after each copper layer's routing is reviewed and committed (up to 6 checkpoints; two thin inner layers may share one) |
| C4 | Step 6 done: zones drawn, reviewed, DRC on zones clean |
| C5 | Step 7 done: silkscreen and mask |
| C6 | Step 8: DRC at zero, before the user's own KiCad review |
| C7 | Step 9 done: Gerbers / drill files written and checked (before board Nano_PCB5070_REV_8) |

**After C1 the agent works as an orchestrator** (user's OK, 2026-11-22). Drafter agents do the image-heavy
measuring and write decision entries with evidence notes. Each drafter writes its own file, so parallel agents
never collide. Independent reviewer agents check every area. The orchestrator writes the briefs, verifies drafts
(mostly text checks: draw problems, readback, DRC, comparing the two netlist readings), resolves disagreements and
stays accountable for every accepted decision.
- First task after C1: `docs/DRAFTING.md` (conventions, tools, file formats, evidence rules for every agent) and
  per-drafter track files in `draw.py`.
- Order: netlist, then vias for the whole board, then tracks layer by layer.
- C2-C7 become on-demand: at each one the orchestrator reports roughly how full its context is, and the user
  decides whether to compact.

Datasheets (manufacturer PDFs) are kept in `datasheets/<part>/` with `datasheets/INDEX.md` (pinout / land pages).
The PDFs are not in git; the index is.

There is also a checkpoint whenever a session gets long in the middle of a step: only right after a committed
sub-step (one area, one layer), never with uncommitted findings or reviewer results held only in context.

## Process checklist for every board (orchestrator; written 2026-11-27 after board Compact_Pro_PN_714_REV_D started without it)

Read this at a board's start and again before each step. Board Compact_Pro_PN_714_REV_D began from memory notes and Nano_PCB5070_REV_8's README only, and
missed the compaction plan and the agent-size rule below; this list is the fix.

1. **At the board's start**, re-read: this README's "The principle", "Conventions", "Layout", "Decision file fields",
   "Compaction checkpoints", this checklist; `docs/DRAFTING.md`; the previous board's README ("User decisions", the step
   methods and lessons); the user's feedback notes (agent decides / scripts draw, small agent batches, review pages
   with comments and crops, marks are hints, no over-polishing, compaction checkpoints, always commit).
2. **The board's README** gets, from the start: inputs, the user's decisions, a **C1-C7 compaction checkpoint table**,
   a status table and a "Resume here" line.
3. **Every step's method is discussed with the user first** (Nano_PCB5070_REV_8, Compact_Pro_PN_714_REV_D); research and surveys go to AGENTS, not to my own
   measuring loops (user 2026-11-26: "you should run agent to research").
4. **Agents in small batches**: ~5 items per agent (2-3 when large), in waves; all agents on **Opus** (the user,
   2026-11-27: "use opus, not sonnet"; replaces the earlier Sonnet suggestion for fixers); checking by
   separate REVIEWER agents (photos + drawing only, never the drafter's notes), also in small groups; I do not
   re-render or re-verify single fixes myself, I route the reviewer's verdict to a fixer and its result to a
   re-review (the user, 2026-11-26). Board Compact_Pro_PN_714_REV_D's step-3 drafters (22-28 parts each, ~350-430k tokens, 140-200 tool
   calls) were too big: split such work by area AND by part count.
5. **Questions to the user always come with crops**; at checkpoints, a review page with the drawing over the photos
   and located comments (`tools/compare_html.py`, middle-click comments -> JSON).
6. **Builds**: agents only `draw.py <board> --work <id>`; a plain `draw.py <board>` only when no agent drafts or reviews on the
   shared build, and with KiCad closed.
7. **Commit at every working state**; at each checkpoint: commit, README current (status, open questions, "Resume
   here"), memory note, then ask the user to compact. Agent reports are saved in `pcb/<board>/reviews/` before anything
   else.
8. **No downloads, terms or accounts** without the user's OK; datasheets the user supplies go into `datasheets/`
   with an `INDEX.md` line.

## Open questions (user)

None open. Answered 2026-11-22:
- C20 / C21 / C23: values from the part list, 18 / 18 / 22 pF C0G (not the photo note's 4 pF). C8 follows the list
  too: 0.1 uF (parts.yaml had 4.7 uF without a recorded source).
- R1 / R24: 237k (U4 output 0.6 x (1 + 665k / 237k) = 2.28 V).
- L1 / L4: TDK MPZ1608S121ATAH0 (120 R, 0603; the user updated `parts A.txt`).
- C2 / C14: common ratings -> 2.2 uF 10 V X5R 0402 / 1 uF 16 V X5R 0402 (Murata GRM155R61A225KE95D /
  GRM155R61C105KA12D as common parts).
- R3: common part -> Panasonic EXB-18V103JX (4 x 10k isolated, 1.4 x 0.6 mm, 0.4 mm pitch; fits the lands).
- Separately routed ground groups (near J3 / L5 and C9 / C10 / C22): the netlist joins them all to the one GND net
  through the planes; the pour shapes follow the original in the zones step.
- Earlier: outline centred on the copper, width 645; J1 numbered in pairs across: 1 top-left (squared pad),
  2 top-right, 3 row-2 left ... 10 bottom-right.

## Next steps

**Resume here (2026-11-26): boards Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 reshaped to the v3 photos** (section "The v3 photos and the reshape"; previous version = tag `pre-v3-reshape`, built in `out/prev_73d4fe7/`). All six builds DRC 0 / 0, fab outputs regenerated in `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/fab/`, `output/camera/Nano PCB5070/Nano PCB5070 REV 8/fab/` (faithful / jlcpcb / pcbway x ENIG / HASL_SnPb / HASL_leadfree / OSP). The user's word on the follow-ups: edge pours kept uniform (1-2.7 mil off v3 along the top), loop necks "widen 2, keep 2". Rebuild a board: `draw.py <board> --drc`, `draw.py <board> --variant jlcpcb|pcbway --drc`, `fab.py <board>`, `gerbcheck.py <board> --set faithful|jlcpcb|pcbway` (KiCad closed). Then: the schematic (PCB -> schematic, agents and checks) for Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 together (user, 2026-11-23): discuss the method with the user first.
