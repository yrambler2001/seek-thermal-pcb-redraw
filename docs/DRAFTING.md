# docs/DRAFTING.md -- rules for drafter, reader and reviewer agents

> "The half boards" / "the halves" = S206_8FPS and S304_9FPS; "the full boards" / "the full pair" = S206_32FPS and
> S304_18FPS.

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

You are helping redraw PCB **board Mosaic_PCB604_REV_B** in KiCad 10 from photos of its ground-down layers. Read this file
completely before you start. **Board Nano_PCB5070_REV_8** uses the same rules: when your brief names board Nano_PCB5070_REV_8, every `Mosaic_PCB604_REV_B` in
the commands and paths below reads `Nano_PCB5070_REV_8` (`tools\view.py Nano_PCB5070_REV_8 ...`, `pcb/Nano_PCB5070_REV_8/decisions/...`, `work\Nano_PCB5070_REV_8\views\<your-id>\`),
and `pcb/Nano_PCB5070_REV_8/README.md` has that board's background and measurements. Your brief (the task message) says what your job is, which area or layer, and
which single file you write. `docs/METHOD.md` has the background, the measurements so far and the decision-file field
reference ("Decision file fields").

## The principle

Every element of the design is a decision made by an agent from photo evidence and written into a decision file
(`pcb/Mosaic_PCB604_REV_B/decisions/...`), one entry per element, with a `note:` that gives the evidence. Scripts only draw
(`draw.py`), show (`view.py`, `items.py`) and measure (`measure.py`); they never decide or correct anything.
So: **you decide, and you write down why.** When you cannot decide, say so in your report. Never guess silently,
and never round a value to make it look nice.

## Roles

| Role | Sees | Writes |
|---|---|---|
| Drafter | photos, tools, the decision files | only the file named in the brief, plus a short report |
| Reader (netlist) | photos, tools, the drawing (parts, vias); not the other readers' files | only its own reading file |
| Reviewer | photos and the drawing only (`view.py`, `items.py`, `measure.py`); **not** the decision files' notes, not the drafter's report | only its review in `pcb/Mosaic_PCB604_REV_B/reviews/` |

The orchestrator (the main session) writes the briefs, checks drafts, resolves disagreements, redraws, runs DRC
and commits. **Agents never run git, never run `draw.py` unless the brief says so, and then only as
`draw.py Mosaic_PCB604_REV_B --work <your-id>`** (a private build; plain runs would overwrite the shared `output/` and `work/` files),
and never edit files other than their own.

## Board, units, coordinates

- Units: **mil** (1 mil = 0.0254 mm). A value may carry its own unit as a string: `"0.8mm"`.
- Board coordinates: origin = top-left corner of the outline (645 x 725 mil, corner radius 80), **x right, y
  down**, as seen **from the top**. Bottom-side layers (In1 .. B.Cu photos) are used mirrored, so they are also
  in top view: one (x, y) is the same place on every layer.
- KiCad shows the same numbers relative to its grid origin (page (4000, 4000) mil).
- 6 copper layers, top to bottom: F.Cu, In1.Cu, In2.Cu, In3.Cu, In4.Cu, B.Cu. Board 1.2 mm thick.
- Parts: 49 placed (`pcb/Mosaic_PCB604_REV_B/decisions/parts.yaml`); a pad is named `REF.NUM` (e.g. `U2.C3`, `J1.4`, `C8.1`).
  BGA U2 balls are named by row letter + column (A1 .. K10, no I).

## Photos (read-only inputs)

| Layer name in the tools | Photo | What it shows |
|---|---|---|
| F.Cu | 4TopNoMask | top copper, mask removed |
| In1.Cu | 8BottomMinus4Internal | inner layer 1 |
| In2.Cu | 7BottomMinus3Internal | inner layer 2: **see-through dielectric**, read by brightness, many scratches |
| In3.Cu | 6BottomMinus2Internal | inner layer 3 |
| In4.Cu | 5BottomMinus1Internal | inner layer 4 |
| B.Cu | 3BottomNoMask | bottom copper, mask removed |
| F.Mask | 1Top | top with mask and silk (copper shows silver inside mask openings) |
| B.Mask | 2Bottom | bottom with mask and silk |
| F.Notes / B.Notes | the user's photos with red notes | designators, values, pin-1 marks |

On every copper photo **copper is light** (whitish, on In3 beige-pink, with grinding marks) and **laminate is
dark** green-grey. On In2 copper of the deeper layers shows through faintly as brownish / pinkish bands: only
the clearly light areas are In2 copper. On In3 the via holes often do not show (the barrel looks light-grey).
When in doubt, compare with a nearby known copper area (`measure.py level`). Never modify, copy into git, or
re-save the photos.

**Photo registration**: the layer photos are not perfectly aligned to each other (up to ~3 mil before
correction). `frame.yaml` holds a measured correction per layer (fitted on the 151 vias, residual 0.3-0.6 mil);
`view.py` and `measure.py` apply it automatically, so (x, y) means the same design point on every layer. The
mask photos F.Mask / B.Mask are corrected too (step 7: fitted on the via holes and the via rings seen through
the mask, residual 0.4 / 0.65 mil), so a mask opening and its land are compared directly; what remains between
them is the fab's own mask registration. The notes photos (F.Notes, B.Notes) are not corrected (~1-3 mil off):
use them only to read texts and marks, never for positions or sizes.

The photos are the user's **final** repaired set. `pcb/Mosaic_PCB604_REV_B/inputs.yaml` also lists `LAYER@preview` (the older preview
photos, same geometry): use those only when a brief asks for a before / after comparison; otherwise always use
the plain layer names of the table above.

**Vias** (step 4a, drawn, no nets yet): 151 through vias, ids `VU001`..`VU083` (y < 362.5) and `VL001`..
`VL068`, all one type (ring d 16.5, finished hole 6.3). Ten of them sit inside the J1 pads. On In1 / In4
(planes) a via is either joined to the plane (solid, no gap) or sits in a dark anti-pad of d ~26.4 with no pad.
On In2 / In3 a via has a pad (d ~17, often with a teardrop or thermal spokes in a pour) only where copper
connects to it; unconnected vias show only the plated barrel (d ~8.7).

## Tools (run from the project root `pcb_faithful\`)

Python: `.venv\Scripts\python.exe` (PowerShell) or `.venv/Scripts/python.exe` (Bash).

- **view** (X Y = the crop's centre): `tools\view.py Mosaic_PCB604_REV_B LAYER X Y W [H] --zoom Z --overlay auto|none|all|L1,L2 [--fill] [--labels]
  [--grid G] [--mark X,Y,TEXT] --out work\Mosaic_PCB604_REV_B\views\<your-id>\<name>.png` -> a PNG crop with a coordinate grid
  (labels in mil) and the current drawing over it; open the PNG with your file-reading tool to see it.
  **Always use `--out` under your own folder** `work\Mosaic_PCB604_REV_B\views\<your-id>\` (several agents run at once).
  Good sizes: 100-150 mil crops at `--zoom 5`-`6`; BGA and fine pitch 50-80 mil at `--zoom 10`-`12`.
  `--overlay none` shows the bare photo; `--labels` writes pad / via / net names on the drawing.
- **items**: `tools\items.py Mosaic_PCB604_REV_B X0 Y0 X1 Y1 [--kind pad,via,track,zone,edge,graphic,footprint] [--layer L]` ->
  what the drawn board has in a box (positions, sizes, nets), without notes.
- **private build** (only when your brief says so): `tools\draw.py Mosaic_PCB604_REV_B --work <your-id> [--drc]` draws the board
  from all decision files (yours included) into `work\Mosaic_PCB604_REV_B\drafts\<your-id>\` only; then pass `--work <your-id>` to
  `view.py` and `items.py` to see your own drawing. Never run `draw.py` without `--work`.
- **trackcheck** (report-only): `tools\trackcheck.py Mosaic_PCB604_REV_B LAYER --work <your-id> [--box X0 Y0 X1 Y1]` -> which
  groups of the agreed netlist reading (`pcb\Mosaic_PCB604_REV_B\netlist\team1\<LAYER>.yaml`) the drawn copper of that layer joins:
  `joined`, `open` (in several pieces), `not drawn yet`, `EXTRA JOIN` (drawn copper joins different groups:
  a mistake) and `loose` (copper touching no pad / via).
- **zonecheck** (report-only, zones step): `tools\zonecheck.py Mosaic_PCB604_REV_B LAYER [--work <your-id>] [--box X0 Y0 X1 Y1]
  [--thr T] [--tol 1] [--png work\Mosaic_PCB604_REV_B\views\<your-id>\<name>.png]` -> the spots where the drawn copper of the
  layer (fills, tracks, lands, flashed via rings) and the photo's copper differ: `MISSING` (photo copper not
  drawn) and `EXTRA` (drawn copper over bare laminate), with centre, box, area and thickness, largest first;
  differences thinner than `--tol` (edge noise, registration) and the drill holes (d 10 around each) are not
  compared. Teardrop flares at lands / vias show as small MISSING slivers (KiCad adds teardrops later). The
  picture shows the photo grey, MISSING red, EXTRA blue, the drawn outline green. Look at every listed spot
  with `view.py` and measure it: the tool decides nothing.
- **maskcheck** (report-only, step 7): `tools\maskcheck.py Mosaic_PCB604_REV_B F|B [--work <your-id>] [--box X0 Y0 X1 Y1]
  [--tol 1.5] [--png work\Mosaic_PCB604_REV_B\views\<your-id>\<name>.png]` -> where the drawn mask openings / silkscreen of one
  side differ from the mask photo (F = F.Mask photo, B = B.Mask photo): `WHITE` (not mask on the photo --
  opening finish, bare laminate inside an opening, or silk ink -- that is neither a drawn opening nor drawn silk;
  `cu` = share on drawn copper), `OPEN+` (drawn opening where the photo has mask), `SILK+` (drawn silk where the
  photo has mask), with centre, box, area and thickness. The fab's measured mask / silk shifts (step 7) are
  applied to the drawing before comparing; via discs (d 20) are not compared. Bright reflections along copper
  edges under the mask also read white: look at every spot with `view.py`; the tool decides nothing.
- **measure** (report-only): `tools\measure.py Mosaic_PCB604_REV_B COMMAND LAYER ...`
  - `width LAYER X Y [--angle DEG] [--dark] [--len L]`: copper (or gap) width across a line.
  - `cut LAYER X Y --angle DEG [--len L] [--dark]` (DEG = the direction of the profile line, across the trace):
    one profile through a point: every copper plateau (gap with `--dark`) it crosses, with centre, width, x+y and
    x-y.
  - `circle LAYER X Y [--rmax R]`: circles met along rays from a point (drill, ring, anti-pad): centre + radius.
  - `rect LAYER X Y --hint W,H`: a land's 4 sides, centre and size (median of 9 profiles per side).
  - `edges LAYER X1 Y1 X2 Y2`: every edge crossing along a segment.
  - `edgeline LAYER X1 Y1 X2 Y2 --angle DEG`: an edge sampled along a segment, with a line fit.
  - `holes LAYER X1 Y1 X2 Y2 [--dmin D --dmax D]`: dark round blobs (drill holes) in a box.
  - `pads LAYER X1 Y1 X2 Y2 [--open R]`: lands in a box with traces removed by an opening.
  - `level LAYER X Y [--r R]`: brightness statistics (useful on In2).
  - `--at X,Y` (repeatable) runs one measurement at several points.
  Edges are taken at Otsu's threshold of the surroundings (the 50 % point between copper and laminate); the
  threshold and both brightness levels are printed so you can judge the result.

## Evidence rules (learned in steps 2-3)

1. **Measure, do not estimate by eye.** Eye estimates on the crops were off by up to 4 mil. Every number you
   write comes from `measure.py` (state which command and layer in the note), or is marked as an estimate.
2. **Copper photos give positions and sizes.** The mask photos (F.Mask, B.Mask) show the silver copper *inside*
   a mask opening, not the green mask edge: the real openings are ~1-2 mil per side larger than the lands. Use
   mask photos only for the mask and the silkscreen.
3. **Scratches are not copper.** Grinding scratches are thin straight lines at random angles crossing everything
   (traces, pads and laminate alike). Real traces have constant width, parallel edges, 45-degree / orthogonal
   bends, and end at pads, vias or pours. Where a scratch cuts a trace, the trace continues on the other side.
4. **Planes and pours**: a via passing through a plane either joins it (copper reaches the via ring; solid or
   with thermal spokes) or is isolated by a dark ring (anti-pad). Look at each one; do not assume.
5. **Lands hidden in pours or with traces on them** take the size of the same land type where it is free; their
   position comes from the free edges.
6. Measurement uncertainty is ~0.3-0.5 mil on clean edges. Differences below that are noise: do not "fix" them.
7. **In2 is see-through**: copper of the layers below can show faintly. Read In2 by brightness (`level`), compare
   with a known In2 copper spot nearby, and mark uncertain spots as such.
8. Note doubtful places (scratch over a junction, possible bridge, broken-looking trace) with coordinates in your
   report, even if you made a decision. The orchestrator and the reviewer look at them again.
9. **A cut must reach both edges.** A `measure.py` reading flagged "runs past the end of the cut" is not a width: it is
   the cut's length minus where it started (board Compact_PN_297_REV_2's step-6a relief survey read 11.08 for a gap of 10.2 this way, 15 of
   16 readings flagged). Lengthen the cut until both edges are inside it, or measure radially (`edges` along rays).

## Writing decision / reading files

- YAML, **one line per element** (flow mapping), comments with `#` allowed. Field names: docs/METHOD.md "Decision file
  fields". Coordinates in mil, `[x, y]`. Track ends may name a pad (`U2.C3`) or a via id.
- Ids are unique across the whole board: use the id prefix your brief gives you.
- Every entry has a `note:` with the evidence (command, layer, numbers), unless the brief says otherwise.
- Per-drafter files: `pcb/Mosaic_PCB604_REV_B/decisions/vias/<area>.yaml`, `pcb/Mosaic_PCB604_REV_B/decisions/tracks/<layer>/<area>.yaml`,
  `pcb/Mosaic_PCB604_REV_B/decisions/zones/<area>.yaml`, `pcb/Mosaic_PCB604_REV_B/decisions/graphics/<area>.yaml` are all loaded together with the plain
  `vias.yaml` / `tracks/<layer>.yaml` / ... files. Write only the file named in your brief.
- Generated folders `output/` and `work/` are overwritten by every redraw: never put decisions there.

## Reviews

- Reviewers check an area against the photos with `view.py` (overlay on), `items.py` and `measure.py`.
- Each finding: place (x, y, layer), what the photo shows, the measured numbers (command), what the drawing has,
  and a suggested change; classify as **wrong** (measured difference above noise or a misread connection),
  **doubtful** (cannot be decided from the photos) or **ok**. Also list what you checked and found right.
- Write the review to `pcb/Mosaic_PCB604_REV_B/reviews/<name given in the brief>.md`.

## Your final report (your last message)

Short: the file you wrote, how many entries, the doubtful places with coordinates, and anything you could not
decide. The orchestrator reads it; the user may too, so plain language.

## Readers: visual reading only (the user's choice for step 4b)

Connectivity is read **by eye** on `view.py` crops. Do not write or run scripts that extract connectivity or
copper regions (thresholding + connected components, flood fill, region growing, contour tracing), not even as
a first draft or a cross-check: two readings made with such a script share its mistakes, which defeats the two
independent readings. `measure.py` (single measurements at chosen spots) and small scripts that only batch
`measure.py`-style measurements at points you chose are fine.

## Drafting tracks (step 5; the user's choices 2026-11-22)

Only plain traces of constant width are tracks. Pours, wide areas and odd-shaped necks are **not** drawn in step
5: list each one in your report (place, which pads / vias it joins) for the zones step.

- **Entry:** `- {id: <PREFIX>001, net: NET, w: W, path: [END, CORNER, ..., END], note: "..."}` in the file your
  brief names (`pcb/Mosaic_PCB604_REV_B/decisions/tracks/<layer>/<area>.yaml`; the layer comes from the folder). One entry per
  continuous trace between two ends; a branch is its own entry ending on the trunk.
- **`tracks/<layer>/user.yaml`** holds tracks the user drew in KiCad (`tools/kicad_import.py`): they are the user's
  decisions. Keep them as they are; if one cannot stay (a DRC error, a net clash), report it, do not re-route it.
- **Net:** the net of the pads / vias it joins (`items.py` shows them; `pcb/Mosaic_PCB604_REV_B/decisions/nets.yaml`). `draw.py` reports
  a track whose end names a pad or via of another net.
- **Ends:** a trace that ends in a pad or via names it (`U2.C3`, `VU017`: exactly its centre) when the trace's
  axis passes within ~1 mil of that centre (the last segment then aims at the centre; the measured axis is not
  followed for that last bit). But never shift a run longer than ~10 mil by more than ~0.5 mil to make it pass
  through a centre: keep the run on its measured axis and join the centre with a short stub inside the land
  (orchestrator, after the F.Cu reviews). Otherwise it ends inside the land on the trace's axis, at the axis point nearest
  the centre. On a **round land** (BGA ball, via ring) whose centre the axis passes far off (more than ~1/3 of its
  radius), that point lies near the rim and the track's round end overhangs the land: end the run where it meets the
  land (its flare on the photo) and join the centre with a short stub, at 0 / 45 / 90 degrees where possible
  (orchestrator, board Nano_PCB5070_REV_8 F.Cu reviews). **On inner layers KiCad joins a track to a via only where the track end touches the via's hole**
  (the via has a pad there only because a track joins it): the end must lie within drill / 2 + w / 2 (= 4.6 mil
  for a thin track) of the via centre. If the axis passes farther off, add a short last segment, inside the
  land, to the via (name it). On F.Cu / B.Cu and SMD lands the end only has to lie inside the land.
  A branch ends on a point of the trunk's centreline (use the trunk's own coordinates).
- **Coordinates** to 0.1 mil, or 0.01 mil where an exact 45-degree segment from a named pad needs it (BGA balls sit
  on a metric pitch). Segments within 0.02 deg of the 45-degree directions are counted as rounding by `draw.py`.
- **Corners: exact 0 / 45 / 90 degrees** wherever the photo shows that: choose each corner point so every
  segment is exactly horizontal, vertical or diagonal (|dx| = |dy|), on the measured centreline. Another angle
  only where the photo clearly shows one (say so in the note; `draw.py` lists every off-45 segment). Curves
  become short 45-degree steps.
- **Centreline:** measure it, do not guess. Best: `measure.py Mosaic_PCB604_REV_B cut LAYER X Y --angle DEG [--len L]` (one profile
  across the trace(s): each copper plateau's centre, width, and x+y / x-y for diagonals; `--at` repeats it at
  more points); also `edges` (centre = midpoint of the two edges) or `edgeline` along a long run. Note the
  numbers. Coordinates read by eye off a crop can be 2-5 mil off even at high zoom: confirm a position with
  `view.py --mark X,Y` or a cut before you use it.
- **Width:** measure at least 2 spots on straight runs (`measure.py Mosaic_PCB604_REV_B width LAYER X Y --angle DEG`, the angle
  across the trace, **with `--len 10`** or a fixed `--thr` at the mid-level of the printed laminate / copper
  levels: the default +-40 mil search can take in neighbouring copper and give false 1-2 mil readings; `cut`
  gives the width too) and write the values in the note (`w meas 4.2 / 4.4`). `w` is the **width class** from the
  table below that the measurements fit; a real outlier (clearly outside every class, the same along its run)
  keeps its measured width and says so.
- **Visual drafting only:** find and follow traces by eye on `view.py` crops. No scripts that trace copper
  automatically (skeletons, contours, connected components, Hough lines); scripts that only batch `measure.py`
  calls at points you chose are fine.
- **Self-check before reporting:** `draw.py Mosaic_PCB604_REV_B --work <your-id> --drc`: no PROBLEM line for your file; off-45 notes
  only where you meant them; DRC (`work\Mosaic_PCB604_REV_B\drafts\<your-id>\drc.json`): no clearance error or short involving
  your tracks unless the photo shows that gap (then give the measured gap; a centreline shift of up to 0.2 mil,
  below the measurement noise, to keep the 5-mil clearance is fine: note it; never more). `trackcheck.py Mosaic_PCB604_REV_B LAYER --work
  <your-id> --box <your area>`: every group your tracks serve `joined`, no `EXTRA JOIN`, no `loose`; the open
  groups left are pours / areas for the zones step (list them). Check your drawing over the photo with
  `view.py --work <your-id> --overlay auto` along every trace.
- **Ownership:** your brief lists the reading groups you own (ids and members from
  `pcb/Mosaic_PCB604_REV_B/netlist/team1/<layer>.yaml`, whose notes describe each copper path). Draw every plain trace of those groups
  completely, also where it runs outside your area; draw nothing of other groups (other drafters work at the same
  time, so their tracks may appear in your build, or a half-written file of theirs may be reported: ignore it).
  `trackcheck.py ... --groups G1,G2,...` reports just your groups.

**Width classes** (orchestrator, 2026-11-23, from the width survey `pcb/Mosaic_PCB604_REV_B/reviews/step5a_width_survey.md`). Each
layer's photo reads all copper a little wider or narrower (etch, grinding, photo): the same offset shows on the via
rings (decided 16.5; F.Cu reads 16.0, B.Cu 16.9, inner pads ~17). **Design width = raw reading + layer offset:**

| layer | offset | raw thin traces read | raw wide traces read |
|---|---|---|---|
| F.Cu | +0.5 | 2.1 - 2.9 | 7.9 - 8.4 |
| B.Cu | -0.4 | 2.5 - 4.2 | 8.4 - 9.6 (one 7.0 - 7.3) |
| In2.Cu | -0.5 | 2.3 - 4.0 | none seen |
| In3.Cu | -0.5 | 2.7 - 4.5 | none seen |

- **thin: `w: 3`** -- every trace whose raw readings are <= ~4.6 mil (all signal traces).
- **wide: `w: 8.5`** -- traces whose design width (raw + offset) is 8.0 - 9.2.
- **own width** -- a trace clearly outside both (e.g. F.Cu VBUS ~6.5 - 7.2, B.Cu VSSA ~6.8 design): `w` = the
  mean design width of >= 3 spots, to 0.1 mil, with the raw values in the note.
- One local thin or wide spot on a trace (scratch, stain, a grinding band, a flare into a land) does not change
  its class; note it.
- **BGA dogbone necks and flares** (F.Cu ball to via, ~7 mil long; traces widening where they meet a land): the
  class follows the narrowest reading of the neck: raw <= ~5 mil -> thin, raw ~8 or more -> wide. The extra width
  of a thin neck (raw 3.4 - 4.2 on F.Cu) and the flares at lands are **teardrops**: they are not drawn as tracks
  (KiCad adds teardrops later; `board.yaml teardrops: true`, the user's choice). Note the neck readings.
- **Very short links** (a land joined to an adjacent via or land across a 2 - 5 mil gap: the whole link is flare):
  the same rule, from the narrowest reading: raw <= ~5 -> thin; raw ~7 or more -> wide (8.5), even where the link
  reads 10 - 12 (the rest is teardrop). Between (~5 - 7 raw): thin when neighbours of the same kind are thin, else
  say so in the report. (Orchestrator, 2026-11-23, after the first F.Cu drafts.)

**Width classes, board Nano_PCB5070_REV_8** (orchestrator, 2026-11-24, from Nano_PCB5070_REV_8's own survey `pcb/Nano_PCB5070_REV_8/reviews/step5a_width_survey.md`;
for board Nano_PCB5070_REV_8 they **replace** board Mosaic_PCB604_REV_B's table and numbers above; the rules on local spots, necks, flares /
teardrops and very short links apply with Nano_PCB5070_REV_8's numbers). Offsets from the via artwork: the outer rings read the decided 15.82 on both
faces; In3 reads copper 0.3 wider than In2 (same via artwork); inner vs outer from the trace classes. One reading
scatters +-0.2 along a run. **Design width = raw reading + layer offset** (gaps: raw - offset):

| layer | offset | raw thin | raw mid | raw wide |
|---|---|---|---|---|
| F.Cu | 0 | 3.0 - 4.0 | 7.2 - 7.6 | 8.7 - 9.95 |
| B.Cu | 0 | 2.9 - 4.0 | 7.1 - 7.5 | 9.2 - 10.0 |
| In2.Cu | -0.4 | 3.3 - 4.7 | none seen | 9.25 - 10.2 |
| In3.Cu | -0.7 | 3.7 - 4.9 | none seen | 9.96 - 10.05 |

- **thin: `w: 3.5`** -- every signal trace (design <= ~4.5).
- **mid: `w: 7.4`** -- design 6.8 - 8.0 (survey: F.Cu U2.D1-C4.2, VL072-FB1.1, the FB1.2-U3.1 band; B.Cu C12.2-VL011).
- **wide: `w: 9.4`** -- design 8.6 - 10.3 (supply runs, P1's finger feeds, In2 VBUS from VL078, In3 VL075-VL074).
- **own width** -- clearly outside all three and the same along its run: `w` = the mean design width of >= 3 spots, to
  0.1 mil, raw values in the note (survey: In2 VL073-VL078 leg, raw 5.3 - 5.6 -> 5.1).
- **Dogbone necks and very short links** (the rules above): the class from the narrowest design reading of the neck /
  link: <= ~5.5 thin, ~6.5 - 8.4 mid, >= ~8.5 wide; between thin and mid (~5.5 - 6.5): thin when neighbours of the same
  kind are thin, else say so in the report. Survey: most dogbones thin (3.2 - 5.2); U2.B2-VL010 and U2.G8-VU027 8.8 ->
  wide; U2.B6-VU041 6.0 (ball-to-ring gap 1.6: all flare) -> thin; B.Cu U5.8-VU064 9.2 -> wide, J3.2-VL043 8.1 and
  VL053-U4.1 7.2 -> mid.
- **Inner-layer via pads on Nano_PCB5070_REV_8:** d 18.2 (`dia_inner`, the orchestrator's; the outer rings stay 15.82); a via has a pad
  on In2 / In3 only where a track or zone joins it. A track end joins an inner-layer via only where it touches the
  via's hole: within drill / 2 + w / 2 = 4.6 mil (thin) of the via centre (the "Ends" rule). On the inner photos the
  drilled holes sit ~3 mil right (+x) of the artwork; the drawing follows the artwork (pad / anti-pad centres).

**Width classes, board Compact_Pro_PN_714_REV_D** (orchestrator, 2026-11-27, from Compact_Pro_PN_714_REV_D's own surveys
`pcb/Compact_Pro_PN_714_REV_D/reviews/step5a_width_survey_outer.md` (`wso`) and `_inner.md` (`wsi`); for board Compact_Pro_PN_714_REV_D they
**replace** board Mosaic_PCB604_REV_B's and board Nano_PCB5070_REV_8's tables above; the rules on local spots, necks, flares / teardrops and very
short links apply with Compact_Pro_PN_714_REV_D's numbers). Offsets from the via artwork: the
decided ring 16.25 is the mean of the two faces (F.Cu reads 16.05, B.Cu 16.33); the inner pads are the same artwork
(they read 16.75 In2 / 16.97 In3), so the inner offsets also make the inner thin traces agree (2.93 / 2.93). One reading
scatters +-0.1-0.35 along a run. **Design width = raw reading + layer offset** (gaps: raw - offset):

| layer | offset | raw thin | raw wide |
|---|---|---|---|
| F.Cu | +0.2 | 2.2 - 3.05 (mean 2.65) | none plain: F.Cu's wide copper is pour |
| B.Cu | -0.1 | 2.4 - 3.55 (mean 2.7-2.8) | 8.5 - 9.3 (+2V8, VIN, BUCK_SW, BUCK_FB) |
| In2.Cu | -0.5 | 3.43 +- 0.38 | ~9.3 - 9.7 (i2g12, i2g13) |
| In3.Cu | -0.7 | 3.63 +- 0.40 | ~8.8 - 10 (g06; scratched spots read less) |

- **thin: `w: 3`** -- every signal trace (design <= ~4.5; corrected means F 2.83, B 2.74, In2 2.93, In3 2.93), incl.
  B.Cu's USB0_DM / DP pair (raw 3.07-3.34: design 3.1, thin) and the B.Cu VW025-R1.1 GND trace (raw 2.3-2.8).
- **wide: `w: 9`** -- design ~8 - 10 (corrected means: B.Cu runs 8.78, In2 8.92, In3 8.46; wide minus thin on the
  same layer 5.5-6.2, so 3 / 9 rather than 3 / 8.5).
- **own width** -- clearly outside both and the same along its run: `w` = the mean design width of >= 3 spots, to 0.1
  mil, raw values in the note (survey: B.Cu VBUS L3.1-VE008, raw 4.63-4.97 -> ~4.8).
- **Dogbone necks and very short links** (the rules above): the class from the narrowest design reading: <= ~5.5 thin,
  >= ~8 wide; between: thin when neighbours of the same kind are thin, else say so in the report. Survey: 33 B.Cu
  dogbones thin (raw 4.1-5.6); 8 wide (raw 8.0-9.9: U2.F10-VCW018, E5-VCW017, K5-VCE028 (VDD), G8-VCW020, C8-VCW006,
  J6-VCW028, J3-VCE026 (GND), C2-VCE004 (VSSA)); wide links F.Cu U5.1-VCW036, U5.2-VCW037, U5.3-VCE032, J2.1-VCE014,
  J2.5-VCE015, B.Cu C1.2-VE010; thin L2.7-VW016, VCE023-R3.3, VE011-L3.8.
  Between, decided in step 5 (F.Cu review, 2026-11-27): a link whose whole length is flare (land to ring ~4-8 mil)
  and whose narrowest reading is <= ~6.5 design is thin (teardrops widen it later): C22.2-VCW016 (5.8 design),
  C27.1-VCE001 (5.8); the wide links read >= ~8.7 design all along. A bar of pour clearance-width (centred between
  lands, stopping at a via's pour clearance, e.g. F.Cu (1158-1180, 279.5)) is pour, not a track.
- **Vias on Compact_Pro_PN_714_REV_D:** one pad artwork on every layer: d 16.25 (S, L) / 18.5 (R) on F.Cu / B.Cu and, where joined, on In2 /
  In3 (no `dia_inner`). A via has a pad on In2 / In3 only where a track or zone joins it (the bare barrel elsewhere).
  Board Compact_Pro_PN_714_REV_D has **no trimmed inner pads and no cut-back rings** (both surveys: round within +-0.3). A track end joins an
  inner-layer via only within drill / 2 + w / 2 of its centre (thin): **L / R 5.5, S 4.6** (the "Ends" rule). The
  drilled hole sits ~(-0.8, -0.2) from the artwork: aim at the pad / ring centre.
- **Not tracks on Compact_Pro_PN_714_REV_D (step 6):** In3's wide dead-end run "H2" ((773, 133) - (836, 73.5) - (1046, 73), joins no pad or
  via, no net); the F.Cu / B.Cu pour necks (F.Cu 1.5-2.3 at x ~1158 / (932, 288) / above VE023-VE025, the B.Cu
  bottom-edge strip 2.6 at x 353-390) and the F.Cu bands / strips (g44 band, the N3 band, the g24 strip, the VE029
  strip).

**Width classes, board Compact_PN_297_REV_2** (orchestrator, 2026-12-01, from Compact_PN_297_REV_2's own surveys
`pcb/Compact_PN_297_REV_2/reviews/step5a_width_survey_outer.md` (`wso`) and `_inner.md` (`wsi`); for board Compact_PN_297_REV_2 they **replace** the
tables of boards Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 and Compact_Pro_PN_714_REV_D above; the rules on local spots, necks, flares / teardrops and very short
links apply with Compact_PN_297_REV_2's numbers). Compact_PN_297_REV_2's original is metric: round metric widths where they fit the readings
(the user's choice). Offsets: the outer rings (decided 15.5 N / 17.6 L = the mean of
the faces) read F.Cu 15.65 / 18.05, B.Cu 15.25 / 17.49 -> F.Cu -0.2, B.Cu +0.2; the four inner layers read one physical
size alike (barrels 8.9-9.4, In2 / In3 pads 19.2, plane anti-pads 24.3 / 24.4) -> 0. **Unlike board Compact_Pro_PN_714_REV_D, Compact_PN_297_REV_2's
inner traces are wider than its outer ones** (thin 5.0 vs ~4.2, wide ~10.9 vs ~9.7) and its inner via pads larger than the outer
rings (19.2 vs 15.5: the barrels rule out a reading offset): one class set per layer type. One reading scatters
+-0.1-0.35 along a run (inner layers: grinding streaks across almost every trace: take the median of ~5 cuts 1 mil apart
and join plateaus split by a dark gap < 2 mil; real gaps there are >= 3.5). **Design width = raw reading + layer
offset** (gaps: raw - offset):

| layer | offset | raw thin | raw mid | raw wide |
|---|---|---|---|---|
| F.Cu | -0.2 | 4.30 +- 0.33 (U3's fan-out near U3 4.02) | links 7.9-8.4 (U5.1-3, J2.1 / J2.5, VCE032-U5.4, VE008-J6.1, VE028-J6.5) | none plain (F.Cu's wide copper is pour) |
| B.Cu | +0.2 | 4.11 +- 0.28 | 7.32 +- 0.15 (the CAM_VCC2 / 14 / 16 legs into R2) | 9.48 +- 0.31 (VDD, VIN, BUCK_FB, BUCK_SW, the sensor supply feeds) |
| In2.Cu | 0 | 5.01 +- 0.34 | none | 11.08 +- 0.40 (g10) |
| In3.Cu | 0 | 5.04 +- 0.4 (g01 reads 4.2: streaks / glass) | none | 10.60 +- 0.35 (g12) |

- **Outer (F.Cu, B.Cu): thin `w: 4.33` (0.11 mm)** -- every signal trace (corrected means F 4.10-4.16, B 4.31; USB
  pairs F 4.35 / B 4.13 raw, thin). **mid `w: 7.48` (0.19 mm)** -- B.Cu corrected 7.52 (the R2 legs) and the F.Cu short
  links (corrected 7.7-8.2: all flare, so not wide). **wide `w: 9.84` (0.25 mm)** -- B.Cu corrected 9.68 (wide minus
  thin, offset-free, 5.37 -> 0.11 / 0.25 fits).
- **Inner (In2, In3): thin `w: 5` (0.127 mm)**, **wide `w: 10.83` (0.275 mm)** (In2 g10 11.08 and its S branch to
  VCE013; In3 g12 VCE014-VE028 10.60; g10's W branch to VCE010 is thin).
- **own width** -- clearly outside the classes and the same along its run: `w` = the mean design width of >= 3 spots,
  to 0.1 mil, raw values in the note (survey: B.Cu VBUS L3.1-VE008 ~5.2-5.6 design from 2 spots: measure more). **U3's
  F.Cu fan-out** reads ~0.35 narrower within ~45 mil of U3 (4.02 raw = 3.82 design, the same traces 4.4-5.0 farther on):
  where the photo shows that step on a trace, the part near U3 is `w: 3.94` (0.1 mm, a neck-down at the fine-pitch
  lands) and the rest thin; where no step is visible, thin all along (say which in the note). A short trace that stays
  near U3 all its length and reads like the neck-down (raw ~3.2-4.1) is `w: 3.94` all along (orchestrator, after fw).
  **The same on B.Cu at U2's balls** (orchestrator, after be: H3 -> J1.4 and H2 -> J1.1 read 3.2-3.7 raw from the ball
  to the first bend, ~4.1-4.3 beyond): an escape trace whose part next to U2 reads like that is `w: 3.94` there, thin
  beyond the step; check each escape near and far. **A short trace whose whole length reads nearer 3.94 than 4.33**
  (design <= ~4.1 as the mean of many cuts) is `w: 3.94` all along: B.Cu VCE020 -> U2.J2 (3.4-3.8 raw), the USB pieces
  J1.9 -> VE033 / J1.10 -> VE034 (mean 3.82 raw = 4.02 design; the photo gap 4.7-4.9 design only fits with 3.94)
  (orchestrator, after the B.Cu reviews).
- **Compact_PN_297_REV_2's own widths so far** (orchestrator, after the B.Cu reviews; round metric where it fits): F.Cu SIO3 leg 3.15; F.Cu
  TFC025 island stub 5.5 (pour copper since the user's review 2026-12-01: "a field instead of a wire"); B.Cu VBUS L3.1-VE008 **5.51** (0.14 mm; 25 + 30 cuts, means 5.57 / 5.50 design); B.Cu VIN_LDO
  links U1.3-C14.1 / U1.4-L27.1 / C14.1-L27.1 **6.5** (0.165 mm; straight middles of parallel edges, 23 + 12 cuts, mean
  6.45 design: not a taper, so not thin by the narrowest-reading rule).
- **A ring-height bar between vias that runs on into a pour without an edge is pour, not a link** (B.Cu VE012-VE013 into
  U4's GND pour; orchestrator after rbf).
- **Dogbone necks and very short links (outer)**: the class from the narrowest design reading (the whole neck / link is
  flare): <= ~7.2 thin (B.Cu's 29 thin dogbones 5.3-7.1 design), ~7.3-8.5 mid (the F.Cu links above), >= ~8.6 wide
  (B.Cu's wide dogbones 8.4-9.9 and E5-VCE009 / F10-VCW021 10-11.5: wide); at a band edge decide by the neighbours of
  the same kind and say so. Whole-length flare links C22.2-VCW022 (6.37 raw) and VW033-R1.1 (6.83) are thin. A link
  that tapers from ~6 at one land to ~9 at the other (B.Cu U1.3-C14.1, U1.4-L27.1, C14.1-L27.1) is thin by its narrowest
  reading if its edges are straight flares, else an area for the zones step: say which (B.Cu reviews: those three have
  straight middles of a constant ~6.45 design: own width 6.5, above).
- **Vias on Compact_PN_297_REV_2:** outer rings d 15.5 (N) / 17.6 (L), round (no cut-back rings). **Inner pads `dia_inner` 19.2 (N) / 20.6
  (L)** (In2 / In3; L read on VE016 only), round, no trimmed pads; a via has a pad on In2 / In3 only where a track or
  zone joins it (the bare barrel d ~9 elsewhere; `via_unconnected_layers: remove_except_start_end`). A track end joins
  an inner-layer via only within drill / 2 + w / 2 of its centre: **6.05 (thin 5) / 9.0 (wide)**. The registered photo
  puts the pads on the drawn via centres; aim at the pad / ring centre.
- **Not tracks on Compact_PN_297_REV_2 (step 6; the user's step-5a choices: all faithful pour copper at the photo width, widening in step
  8):** the pour necks and slivers of the surveys
  (F.Cu N2 hairline 1.33 at (1114.4, 239.8), N4-N7 slivers 0.75-2.5, the N3 necks of the big pour; the trace-like
  strips N1 B.Cu x ~186, y 302-372 (~3.6, with side spokes) and N8 F.Cu x ~813, y 60-145 (~3.7)): leave them and list
  them in the report.

**Width classes, sensor boards** (orchestrator, 2026-12-02; the user's answers on the answered page, removed 2026-12-13,
all as recommended; surveys `pcb/sensors_common/reviews/g3_width_survey_ws1.md` (S206_32FPS, S304_18FPS), `_ws2.md`
(S206_8FPS, S304_9FPS), `_ws3.md` (S304_Nano_27FPS)). For each of the five sensor boards they **replace** the tables of
boards Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8, Compact_Pro_PN_714_REV_D and Compact_PN_297_REV_2 above; the rules on local spots, necks, flares / teardrops and very short
links apply with the board's numbers; every `Mosaic_PCB604_REV_B` in a command reads the board's folder name. Three sets, none the
main boards': the sisters S206_32FPS / S304_18FPS share one, S206_8FPS / S304_9FPS another, S304_Nano_27FPS has its own
(closest to its main board Nano_PCB5070_REV_8).

**Reading the photos.** B.Cu is the sanded component side. F.Cu is the sensor side **seen through its mask** on every
board; its bare gold / cream areas (mask openings, the bond lands' window) read like a sanded face. The mask's white rim
(a highlight beside each copper edge) lies **outside** the copper and is not copper: "a trace reads ~1 mil wider through
the mask" is the rim. Each masked photo has its own rule (the surveys' section 1; design = raw + offset, gaps raw -
offset):

| board | B.Cu (sanded) | F.Cu masked traces | F.Cu bare | masked pour edges |
|---|---|---|---|---|
| S206_32FPS (green mask) | +0.09 | Otsu (`measure.py` default) -0.85 | 0 | read ~1.1 into the gap |
| S304_18FPS (blue mask) | 0 | `--thr 95` envelope -2.33 (Otsu finds one highlight only: unusable) | 0 | read ~1.4 into the gap |
| S206_8FPS (green) | +0.25 | the copper core (yellowness r - b at its mid level, the rim excluded) +0.5 | +0.5 | - |
| S304_9FPS (blue) | +0.1 | the midpoint of the two highlight lines at each edge ("pair-mid") -0.2 | 0 | - |
| S304_Nano_27FPS (blue) | 0 | the highlight lines: vertical runs inner pair +0.4 (outer pair -1.3), horizontal runs the pair -0.6 | 0 | - |

The colour-profile methods (S206_8FPS core, S304_9FPS pair-mid, S304_Nano_27FPS lines) are the surveyors' scripts
`work/sensors/g3w/ws2/pw.py` (one profile with a chosen colour expression; see its docstring) and
`work/sensors/g3w/ws3/fmeas.py`; on the masked faces the class of a trace is usually plain from its neighbours (most F
traces are thin): measure where the class is in doubt. Centrelines: the middle of the copper (the two edges, or the
middle of the highlight pairs), not of the rim.

| board | thin | mid | wide / supply | own widths (the user's answers) |
|---|---|---|---|---|
| S206_32FPS | **2.76 (0.07 mm)**, both faces: every signal (B 2.59 raw, F bare 2.85) | - | **8.66 (0.22 mm)** B.Cu: U2's U-trace (B3), the CAM_VCC21 / CAM_VCC2 rails (B5, B7) | the U2 strip C9.1 - V003 - U2.1 (B2) **9.84 (0.25 mm)** |
| S304_18FPS | **2.76 (0.07 mm)**, both faces (B 2.60 raw, F bare 2.96; the fan to L1-L3 reads 0.27 narrower: same class) | - | **8.66 (0.22 mm)** B.Cu: R2.8 -> V058 (B43), U2.4 -> TP6 (B5) | B41 V034 -> R2.6 **6.69 (0.17 mm)**; the U2 strip C9.1 - V005 - U2.1 (B3) **9.84 (0.25 mm)** |
| S206_8FPS | **3 (0.0762 mm)**, both faces (B 2.75 raw, F core 2.49) | **7** (B 6.84 raw: V046 -> R6.2's loop, C9.1 - C10.1 - V045, R2.8's run; F: V036's trace to the die-attach pad) | **9** (B 8.72 raw: U2.4 -> V007's loop, R2.6 - C4.1, R2.7 - C7.1, the B8 strip) | F.Cu supply traces V011 - U5.16 (F2), V012 - U5.14 (F3), V031 - U5.2 (F12) **3.94 (0.1 mm)** (core 3.29 raw) |
| S304_9FPS | **3**, both faces (B 2.95 raw, F pair-mid 3.37, incl. its F supplies) | **7** (R2.8's run x ~65.6) | **9** (V032 - R2.5, V044 - C4.1, U2.4's loop) | CAM_VCC2 X1.1 -> V050 (y 105, the diagonal, x 182.3) **4.72 (0.12 mm)** |
| S304_Nano_27FPS | **3.54 (0.09 mm)**, both faces: every signal incl. FLAG+ / FLAG- (B 3.62 raw) | **4.33 (0.11 mm)**: F.Cu U3.2 - V015 (F2), U3.19 - V019 (F16), U3.21 - V017 (F17); B.Cu CAM_VCC2 C6.2 - C7.2 - V015 | **supply 5.51 (0.14 mm)** B.Cu: R2.5 - C2.1, R2.6 - C5.2 - C4.2 - V019, R2.7 - C6.2 | the +2V8 link V049 - P3.22 **7.48 (0.19 mm)** |

- **No neck-down at any die**: the fans keep their width to the bond lands and widen only in the last few mil into the
  lands (land / teardrop shape: step 6).
- **Short links and dogbones** take the class of their narrowest design reading (as Compact_PN_297_REV_2); a ring-height bar or a link
  that is a broad odd shape is an area for step 6.
- **Areas, not tracks** (the user's answers; step 6): S304_Nano_27FPS's +2V8 comb at R2 (bar y ~47-61 + land-width stubs
  to R2.1-R2.4 + V001) and its GND piece C5.1 - V002 - V003 - C4.1; the halves' bars / links joining GND lands to the
  pour and P3's corner-tab T-bars; the full pair's GND strips beside the cap columns (S206_32FPS x ~134.5, 1.5-2.2;
  S304_18FPS x ~130, ~3.2); every pour neck / sliver of the surveys (kept at the photo width, the user's 6a).
- **Track clearance** in each board's `board.yaml` (the drafters' DRC): S206_32FPS 5.0 (the original's smallest track
  gap 6.2; the fan ends 5.7 from the next bond land), S206_8FPS 4.9 (F trace-trace 5.1), S304_18FPS 4.5 (the P3 field
  4.7 / 4.8), S304_9FPS 5.0 (trace - ring 5.7; bond lands 5.3 apart), S304_Nano_27FPS 3.8 (trace-trace 3.94, bond lands
  3.82). A tighter gap is the original's only if the photo shows it: measure and give it (DRAFTING's 0.2-mil rule).
- **Vias**: S206_8FPS's ring is 17.9 since the widths answers (the sister calibration; was 17.4); the others as
  `vias.yaml`. Aim at the ring centre; on F.Cu / B.Cu a track end only has to lie inside the ring or land.
- **Inner layers (In1, In2; supposed)**: the board's thin class unless the X-ray shows another width (S304_Nano_27FPS's
  In1 strips 6 / 14: their X-ray widths); the step-S3b brief gives the rest.

## Drafting zones (step 6; the user's choices 2026-11-23)

The user chose **outline + measured rules**: you draw each pour's / plane's *outer* outline; KiCad cuts the fill
around other-net copper by the measured pour rules. Those rules are already decided (orchestrator, from the
step 6a surveys `pcb/Mosaic_PCB604_REV_B/reviews/step6a_pour_survey_outer.md` / `_inner.md`) in `pcb/Mosaic_PCB604_REV_B/decisions/rules.yaml`: pour to
other-net lands 6.9 (outer layers), to tracks 7.3, to via rings 7.5, to unconnected via holes 12.6 on In2 / In3
(= the same anti-pad d 31.5 as with a pad), 10.2 on In1, 10.4 on In4. Do not write clearance values into zones.

- **Files:** `pcb/Mosaic_PCB604_REV_B/decisions/zones/<your file>.yaml` (zones) and `pcb/Mosaic_PCB604_REV_B/decisions/joins/<your file>.yaml` (joins), names
  and id prefixes from your brief. Entry formats: docs/METHOD.md "Decision file fields" (zones.yaml, joins.yaml).
- **Zone entry:** `- {id: .., layer: L, net: NET, pts: [...], holes: [...], min_width: .., note: ".."}`; also
  `connect` / `thermal_gap` / `thermal_spoke` for pads where your brief says. One zone per connected pour piece
  (or per pour, if its pieces are joined only through the fill); the note lists the pads / vias it is meant to
  join (the reading group) and the measurements behind its outline.
- **Where the outline runs:**
  - Along the **board edge** (pull-back): straight edges **parallel to the outline**, at the measured mean
    pull-back of that side and layer (`measure.py edgeline` at >= 3 spots; the surveys give means). The photo
    shows the pour edges tilted by up to 0.5 deg against the board edge, opposite at top and bottom on every
    layer: photo distortion near the edges, not design (orchestrator's decision). Corner arcs: centred on the
    outline's corner centres (80, 80), (565, 80), (80, 645), (565, 645), radius = 80 - measured pull-back there
    (`{arc: [cx, cy, r, a0, a1]}`); where the arc and the two sides' pull-backs differ by more than ~0.3 mil,
    join them with short straight pieces.
  - Along **free edges** (the pour ends in bare laminate with no other-net item causing it), **slots and
    splits** between pours of different nets: trace them on the photo, corners at 0 / 45 / 90 degrees where the
    photo shows that (as for tracks), points on the measured edges (`cut --dark`, `edges`, `edgeline`).
  - Where the pour meets **other-net copper** (lands, tracks, vias): the rules make the gap. Let the outline run
    over / through that item (e.g. along the item's centre or past it), never closer to it than the photo's pour
    edge would allow on its other side. Never let a zone overlap another zone of a different net on the same
    layer (KiCad would then fill by priority).
  - **Pockets** of bare laminate inside a pour with no item causing them: `holes` (traced), or a notch.
- **Joins** (the user's choice: as on the photo): look at every pad and via of the zone's net inside it.
  - Vias that join **solid** (copper right up to the ring / barrel): no entry (vias join solid by default).
  - Vias with **thermal spokes**: `{id, at: VIA, layer: L, join: spokes, gap: G, spoke_w: W, spokes: [N, E, ...],
    note}` with the spokes the photo shows (0 / 90 deg: N, E, S, W). Values from the surveys unless your
    measurement differs clearly: via relief gap 9.6, spoke width 6.4 (outer and inner layers). Measure a spoke's
    width across the middle of the relief gap: spokes flare where they meet the pour and the ring. A spoke that
    is clearly narrower or wider than the others: `spoke_w: [w1, w2, ...]`, one width per listed spoke.
  - Vias of the zone's net that sit in a **closed gap** (no spoke; joined only through a track or not at all on
    this layer): `join: none, gap: G` (the ring is drawn as a keep-out).
  - Pads: by default they join as the zone's `connect` says (brief); a pad with other spokes than KiCad's
    four at 0 / 90 deg: `join: spokes` (one entry per pad and layer).
- **min_width:** from your brief (layer's narrowest necks: planes 2, pours 3). Slivers thinner than that vanish
  in the fill (they join nothing); necks that carry connectivity must stay (check with `trackcheck`).
- **KiCad quirks** (found by the drafters): two zones of the **same** net that touch or overlap are a DRC error
  (`zones_intersect`) unless their `priority` differs; give them different priorities or keep ~1 mil apart where
  the gap lies inside a clearance anyway. H1 has copper on an inner layer only where a zone outline contains
  its centre (its pad's unconnected copper is removed): run the outline over the pad's centre.
  **A split band between two zones of different nets** (board Compact_PN_297_REV_2's In4, step 6b, drafter zp4): do not run both
  outlines on the band's centreline: KiCad fills the higher-priority zone up to its own outline and cuts back only
  the other one (by the zone-to-zone clearance), so the band comes out off-centre by half its width. Run each zone's
  outline on its own band edge (centreline +- half the band width): where the band is the zone-to-zone rule's width,
  the two outlines are exactly that rule apart and the result does not depend on priority.
  **Two zones of different nets with the SAME priority that come within the clearance of each other** (or two
  same-net zones of the same priority that overlap): KiCad gives the gap / overlap to the zone with the larger
  UUID. The build fixes every zone's UUID (uuid5 of board + zone id, 2026-12-11), so the result repeats, but the
  winner is a hash, not a decision: give the zone that should win one priority more than its partner (check that
  it does not then tie with a neighbour at that priority). Check: `draw.py <board> --work <id>` and
  `draw.py <board> --work <id>2 --uuid-invert` (every tie the other way), then `samecopper.py` of the two: every fill
  that differs depends on a tie and needs a priority (fx3, `schematic/reviews/fill_determinism_fx3.md`).
- **Channels along a pour's own-net tracks** (board Compact_PN_297_REV_2's B.Cu, the user's choice C4a-2a): where the photo's pour
  keeps a gap from a track of its own net (bare channels on both sides), give the track `pour_gap: G` (all segments)
  or `pour_gap: [G1, G2, null, ...]` (one value or null per segment): draw.py writes one same-net zone-to-track
  `physical_clearance` rule per segment, which KiCad's fill keeps. Measure G across the channel (design = raw -
  the layer's offset). A segment that runs into a pad with spokes cuts them within G + w/2 of the segment: leave
  that segment `null` (its neighbour's round end still closes the channel). Check `trackcheck` afterwards: a track
  that joined the pour only by touching it needs a join elsewhere (spokes, its via) or no gap.
- **Necks and bridges** that are not plain traces (a land joined to a via by a broad neck, U1.4-U1.3 on B.Cu):
  small zones of their net outlined to their photo shape.
- **Visual drafting only:** outlines are traced by you from measurements at points you chose; no scripts that
  extract the copper outline from the photo (thresholding + contours etc.). Scripts that only do arithmetic on
  your own measured points (e.g. offsetting a slot centreline by half its width, arc points) are fine.
- **Self-check before reporting:** `draw.py Mosaic_PCB604_REV_B --work <your-id> --drc` (no PROBLEM line for your files; the zones
  are filled by kicad-cli; `NOTE: zone .. has no fill` means your outline is wrong); `zonecheck.py Mosaic_PCB604_REV_B LAYER --work
  <your-id> [--box ...] --png work\Mosaic_PCB604_REV_B\views\<your-id>\zc_<layer>.png`: look at every MISSING / EXTRA blob larger
  than a few mil^2 and either fix the outline / joins or say why it stays (teardrop slivers at lands and vias,
  scratches, stains, the rounded clearance corners at lands); `trackcheck.py Mosaic_PCB604_REV_B LAYER --work <your-id>`: every
  group of your layer `joined`, no `EXTRA JOIN`, no `loose`; DRC: no new error involving your zones; then look
  over every zone with `view.py --work <your-id> --overlay auto --fill`.

## Drafting mask and silkscreen (step 7; the user's choices 2026-11-23)

Decided already (orchestrator, from the surveys `pcb/Mosaic_PCB604_REV_B/reviews/step7a_survey_top.md` / `_bottom.md`; do not change):
- **Land openings**: each land type's mask expansion (`mask:` in `footprints/*.yaml`; 2.0 for every type, U2 2.57,
  J2 signal lands 2.5, U4's EP 0; L3 1.4 in step 7c, back to 2.0 in step 8a; U1's diamond 0 in step 9), centred on the lands. **Vias tented** on both sides (`board.yaml via_tent`).
- **Fab registration** (measured; not drawn): the mask sits (+0.1, -1.4) from the copper on the top, (+1.0, -0.6)
  on the bottom; the **top silk** sits (+2.1, -2.5) from the copper (the U2 body outline, 9.0 mm, is centred on U2
  by design). The bottom silk has no reference: taken as printed.
- **Text classes** (KiCad stroke font; the ink spreads ~0.5 mil, so drawn = printed ink - 0.5):
  - top designators: `size: [14, 14], thick: 3.5` (printed ink height ~18.0, stroke ~4.6);
  - bottom designators: `size: [17, 18], thick: 4.25` (printed ink height ~21.8, stroke ~5.0), mirrored (default);
  - top board text: `size: [16, W], thick: 4` (3.45 where W < 16) (ink height ~20.5, stroke ~6); W per line to
    match the line's printed length (the original's font spaces differ from KiCad's); text (the user,
    2026-11-23): "PCB604" / "Rev B" / "15 Mar 2016", left-aligned.
  - **KiCad draws a stroke of at most 25 % of the text's smaller size** (`decisions.py` reports a thicker one):
    the original's strokes are bolder than that, so the classes keep the printed height with the largest stroke
    KiCad allows (step 7c review).
- **Lines**: the U2 body outline `w: 5` (ink 5.2-6.4), its side at the board's bottom `w: 6.8` (printed ~7.3).
  **Pin-1 dots**: filled circles, d = printed ink d - 0.5.

**KiCad's stroke font** (calibrated; t <= 0.25 x min(h, w)): for `size: [h, w]`, `thick: t`: the ink of a capital / digit is h + t tall;
characters advance 0.952 w; a string of n characters is about (n - 1) x 0.952 w + 0.571 w + t long; with
`justify: center` (default) the ink is centred on `at` horizontally (within ~0.6) and its centre sits 0.046 h
**above** `at` (so `at` = printed ink-box centre + (0, 0.046 h) for unrotated text). `rot` = 0 for all texts
on board Mosaic_PCB604_REV_B.

- **Files** (names and id prefixes from your brief):
  - `pcb/Mosaic_PCB604_REV_B/decisions/labels/<side>.yaml`: **one entry per part of your side**, printed or not:
    `- {ref: C21, at: [x, y], size: [13.5, 13.5], thick: 4, note: "ink box x .. / y .. (command); ..."}`;
    no printed designator: `- {ref: H1, hide: true, note: "..."}`.
  - `pcb/Mosaic_PCB604_REV_B/decisions/graphics/silk_<side>.yaml`: silk that belongs to no part (board text), `layer: F.SilkS` /
    `B.SilkS`, `kind: text`, `justify: left` where the line starts at a measured left edge.
  - `pcb/Mosaic_PCB604_REV_B/decisions/graphics/mask_<side>.yaml`: openings that are not land openings (filled `poly` / `circle` on
    F.Mask / B.Mask, `fill: true`), e.g. an opening running from a land over a neck onto a via. A window with
    masked islands inside it (the sensor boards): one `poly` with `holes: [[...], ...]` (each hole a point list as a
    zone hole: points, pad / via names, `{arc: [cx, cy, r, a0, a1]}`); KiCad stores it fractured (one outline joined
    to its holes by zero-width bridges), which every tool reads as the window minus the islands.
  - Part marks (body outlines, pin-1 dots) go into **the part's footprint file** (`graphics:` list, layer
    **F.SilkS** even for bottom parts: footprints are defined in top / component view and KiCad flips them), in
    footprint-local coordinates: `tools\fplocal.py Mosaic_PCB604_REV_B REF X Y` converts a board point (it prints a round-trip
    check). Only the footprints named in your brief; add entries, change nothing else there.
- **Positions**: measure the printed ink box (left / right / top / bottom edges of the whole string: `edges`,
  `cut`, `--thr` ~190-200 on the grey photo, confirm on a crop with `--mark`); on the **top** side subtract the
  silk registration: design = photo - (2.1, -2.5) = photo + (-2.1, +2.5). Mask graphics: subtract that side's
  mask registration the same way.
- **Worn / illegible designators**: place them on the ink blob where the user's notes photo puts that part's
  label (F.Notes / B.Notes show the user's red labels; texts only). Say in the note which ones are doubtful.
- **Self-check**: `draw.py Mosaic_PCB604_REV_B --work <your-id>` (no PROBLEM line for your files, readback 0 differences),
  `maskcheck.py Mosaic_PCB604_REV_B F|B --work <your-id>` (whole side and `--box` around each text: little WHITE / SILK+ left
  beyond ink spread; the listed spots looked at with `view.py --work <your-id> --overlay auto`), `view.py` crops of
  every text / mark with the overlay.

## Temporary files

Several agents run at the same time and share the session's scratchpad folder. Put every helper script or
temporary file in a subfolder named after your id (the same id as your view folder), e.g.
`<scratchpad>\vu\ringfit.py`, never directly in the scratchpad root.

## Do not

- touch anything outside `pcb_faithful\` (other projects in `uploads\` belong to other sessions);
- write into `pcb/Mosaic_PCB604_REV_B/decisions/` files other than your own, `docs/METHOD.md`, `docs/DRAFTING.md`, `tools/`;
- run git, `draw.py` (unless the brief says so, and then only with `--work <your-id>`), or anything that changes
  the input photos;
- copy images anywhere outside `work\Mosaic_PCB604_REV_B\views\<your-id>\`.

## Schematic decision files (`tools/sch.py`; agent tw, 2026-12-04)

The schematic follows the same principle as the PCB: **agents decide every element** in YAML, `tools/sch.py` draws
exactly that (it never moves anything), checks and reviewers verify. Background: `docs/SCHEMATIC.md`; KiCad facts:
`schematic/reviews/probe.md`, `schematic/reviews/tool_tw.md`.

### Where the decisions live

| File | Who writes it | What |
|---|---|---|
| `schematic_common/symbols/<Name>.yaml` | symbol agents | one family symbol each (format: "Symbol files" below; mm); `tools/sch.py --lib` builds them into the KiCad library `family` (lib_id `family:<Name>`) and checks them |
| `schematic_common/templates/<name>.yaml` | template agents | a circuit drawn once in local coordinates with generic refs (`T_C1`), placed by sheets |
| `schematic_common/tables/<name>.yaml` | the table's author | a table shared by several boards' sheets (title, header, rows, legend; `tables:` below): one edit corrects every copy |
| `pcb/<board>/decisions/schematic/schematic.yaml` | orchestrator | title block, root paper, the sheet tree (sub-sheets, their sheet symbols and pins) |
| `pcb/<board>/decisions/schematic/symbols.yaml` | orchestrator / symbol agents | the symbol of every part |
| `pcb/<board>/decisions/schematic/sheets/<id>.yaml` | one drafter per sheet | everything placed on that sheet (`root.yaml` = the root sheet) |

Part fields are NOT written here: Value, MPN, Manufacturer, Replacement MPN, Replacement Manufacturer, Datasheet,
Description and DNP come from the board's `parts.yaml` / `parts/*.yaml` (`value`, `mpn`, `manufacturer`,
`replacement_mpn`, `replacement_manufacturer`, `datasheet`, `description`, `dnp`; the two `replacement_` keys = a
second source, RP 2026-12-07: optional, written like MPN / Manufacturer onto the symbol AND the footprint (hidden on
F.Fab; the part's properties in the PCB editor), so parity finds the same fields (KiCad flags a symbol field the
footprint lacks: `footprint_symbol_field_mismatch`; rebuild the PCB with the parts change, and check a `--work`
schematic against that PCB: `sch.py <board> --work N --pcb-dir work/<board>/drafts/N`); in the standard BOM as two columns,
not in the JLCPCB BOM); the Footprint field is the built PCB's footprint ID (`output/<board folder>/<board>.kicad_pcb`). Every part
needs a `value` (for an empty one KiCad's netlist takes the ref, and parity then flags the footprint).

### Symbol files (`schematic_common/symbols/<Name>.yaml`, mm)

The common contract of the schematic briefs, as `tools/sch.py` reads it:

```yaml
name: TPS62590DRV            # symbol name in the library `family` (letters, digits, _ - .)
ref: U                       # reference prefix
value: TPS62590DRV           # default Value (a placed part's Value comes from the board's parts files)
description: "..."           # keywords, datasheet (the maker's URL), source (where every pin comes from),
keywords: "..."              # fits (which land numbering it matches): texts
pin_length: 2.54             # optional, mm, a multiple of 2.54 (default 2.54); 5.08 where pin numbers have 3
                             # characters (BGA balls G10, A10 ...), so they clear the body outline
pin_names: hide              # optional: hide all pin names (also automatic when no pin has a name)
pin_numbers: hide            # optional
units:                       # one entry = one KiCad unit (A, B, C ...)
  - name: "Power"            # optional: drawn as a text in the body's top-left corner
    width: 15.24             # optional, a multiple of 2.54 (else sized from the pin names)
    pins:                    # left / right: top to bottom; top / bottom: left to right
      left:
        - {num: "5", name: VIN, type: power_in}       # type: KiCad's electrical type; shape: optional (line ...)
        - {gap: 1}                                    # empty pin slot(s)
      right: [...]
      top: [...]
      bottom:
        - {num: ["6", "7"], name: GND, type: power_in}   # stacked: one pin numbered [6,7] (KiCad 10), both pads
```
- The body height is sized by the tool: side pins on the 2.54 mm grid from one slot below the top edge; a top /
  bottom pin name (vertical text) pushes the side rows down / the bottom edge out only where its x meets a side
  pin's name (and the unit label); every top / bottom name ends inside the body. Top / bottom pins are centred.
- A symbol with more than one unit is written with KiCad's "units not interchangeable" flag (`ki_locked`). Units
  carry no KiCad `unit_name`: KiCad 10 would then show the reference as `U2Power` instead of `U2A`.
- `tools/sch.py --lib --gallery` builds and checks every symbol file and draws all units on one sheet + PDF; `--lib`
  prints each unit's drawn body `[x0, y0, x1, y1]` (mm, y up), the frame for a unit's `graphics`.

**Graphics and symbols without a box** (agent tx; example `XRCGB24M.yaml`, a crystal drawn as KiCad's
`Device:Crystal_GND24`). Coordinates in mm, **y up**, origin = the symbol's anchor (KiCad's symbol editor and
`.kicad_sym` files; the box's corners: `--lib`):

```yaml
units:
  - body: none               # optional: box (default: the sized rectangle) | none (only the graphics below)
    graphics:                # optional, drawn in the unit (with a box: over it); width mm (0 = KiCad's default
                             # line), fill: none (default) | outline (solid, the line colour) | background (body colour)
      - {rect: [[-1.143, 2.54], [1.143, -2.54]], width: 0.3048}          # two corners
      - {polyline: [[-2.032, -1.27], [-2.032, 1.27]], width: 0.508}      # 2 or more points
      - {circle: [0, 0], r: 1.27, fill: outline}                         # centre + radius
      - {arc: [[-2.54, 0], [0, 2.54], [2.54, 0]]}                        # start, a point on the arc, end
    pins:
      left:
        - {num: "1", name: "", type: passive, at: [-5.08, 0], length: 2.54}
```
- A pin may carry `at: [x, y]` (its connection end, mm, y up, on the 1.27 mm grid) and `length` (mm, a multiple
  of 1.27); its side still says which way it points (a `left` pin's body end is to the right of `at`). Without
  `at` a pin takes its row place as above (also with `body: none`: then `width` and the rows set where the pins
  end, as if there were a box); without `length` it has the symbol's `pin_length`.
- A symbol with graphics is checked like the others (pins against the land); the drawn extent (graphics and pins)
  is what field places and the overlap warnings use.

### Coordinates

- **mil**, KiCad's page: origin = the page's top-left corner, **x right, y down**. Every connection point (symbol
  `at`, wire points, labels, power symbols, sheet pins) on the **50 mil grid** (KiCad's connection grid). A value may
  carry its unit: `"12.7mm"`.
- Pages: A4 = 11693 x 8268 mil, A3 = 16535 x 11693 mil. Keep 400 mil inside the page edge (the frame) and keep the
  title block (bottom-right, about 4330 x 1340 mil inside the frame) clear: the tool warns.
- A point is `[x, y]` or **`REF.PIN`** = that pin's end (the unit holding the pin must be placed on the same sheet).
  `tools/sch.py <board> --work <id> --pins U4,R19` prints every placed pin: sheet, unit, name, `[x, y]`, the way it
  points out of the body, the PCB net.
- Angles: `rot` 0 / 90 / 180 / 270 = KiCad's (counter-clockwise); `mirror: x` (top <-> bottom) or `mirror: y`
  (left <-> right), applied after the rotation, as KiCad does. `dir: up | down | left | right` = which way a power
  symbol points or a label's text runs from its connection point.

### `schematic.yaml`

```yaml
title: "Compact_Pro_PN_714_REV_D: main board"   # title block title: the board name and a short role (sub-sheets: "<title>: <sheet name>", or their own title)
original: {name: "XYZ-C", rev: "1.2", date: "2019"}   # what the original prints (a comment line in the title block)
date: "2026-12-04"
rev: "1"
# company: left out = the owner's published name (tools/owner.py OWNER, 2026-12-14); "" = none
comments: ["Redrawn from photos 2026"]        # title block comment lines (KiCad shows 4, the original's line included)
detail: ["On-board sensor"]                    # comment lines after the original's: what a short title leaves out
# every title-block line must fit its cell (sch.py title_block_problems, an error otherwise: 105.5 mm, measured
# with kicad-cli's own text widths); sub-sheet titles "<title>: <sheet name>" too
# the board file (<board>.kicad_pcb, tools/draw.py) gets the root sheet's title block too (+ "Fab variant <v>")
paper: A3                                      # the root sheet <board>.kicad_sch (content: sheets/root.yaml)
sheets:                                        # sub-sheets: one file <board>_<id>.kicad_sch each (or `file:`)
  - {id: supply, name: "Power supply", parent: root, page: 2, paper: A3,
     at: [12000, 2000], size: [2000, 1500],    # the sheet symbol on its parent sheet
     pins: [{name: VIN, at: [12000, 2400], shape: input}]}   # a sheet pin on the symbol's edge; its name =
                                               # a hierarchical label (kind: hier) on that sheet, and back
```

### `symbols.yaml`

```yaml
- {ref: U2, symbol: "family:LPC4330FET100"}
- {refs: [R1, R19, R24], symbol: "Device:R"}  # KiCad 10 stock lib_id (copied into the file, `extends` flattened)
- {ref: MW1, symbol: none, note: "board-only mask windows footprint"}
```
The tool checks each symbol against the part's land: every pad number exactly once (stacked pins count each
number), no hidden power-input pins (KiCad would join them by name), stacked pins on one PCB net. These are errors
for placed parts, warnings for parts not placed yet.

### `sheets/<id>.yaml`

```yaml
symbols:
  - {ref: U4, at: [5200, 3300]}                         # unit 1 (default)
  - {ref: U2, unit: 3, at: [3000, 4000], rot: 0, mirror: y}
  - {ref: R19, at: [6600, 3300], rot: 180, fields: left}  # fields: right | left | above | below | split
  - {ref: C23, at: [6900, 3300], hide: [MPN]}           # shown: Reference, Value, MPN (when the part has one)
  - {ref: L8, at: [6000, 3000], rot: 270, field_at: {Reference: [5900, 2800], Value: [5900, 2900, left]}}
                                                        # MPN not given: one line (100 mil) under the Value
  - {ref: L2, at: [3800, 3100], rot: 90, mirror: x, field_at: {Reference: [3600, 2450], Value: [3600, 2550],
     MPN: [3600, 2650], "Replacement MPN": [3600, 2750]}}  # a second source: 4th line (Mosaic_PCB604_REV_B's camera sheet, left-aligned)
wires:                                                  # polylines, orthogonal segments only
  - [U4.1, L8.2]
  - [U4.3, [5700, 3200], [5700, 3600], [6600, 3600]]
  - {pts: [C23.1, [6900, 3700], [6600, 3700]], id: w_ff}   # mapping form (id: for templates' omit)
labels:
  - {net: BUCK_MODE, at: [4400, 3300], dir: left, kind: global, shape: input}  # kind: global | local | hier
power:
  - {net: GND, at: [5200, 3900], dir: down}             # the symbol is picked by net: ground style for a name
                                                        # holding GND or VSS anywhere (USB0_VSSA, VSSA, VSSIO:
                                                        # power:GND with the name; KiCad's own only for GND, GNDA
                                                        # ...), else KiCad's power:<net> if it has one, else
                                                        # power:VCC with the name
  - {net: VIN_LDO, at: [4000, 2200], dir: up, symbol: "power:VCC"}   # symbol: a fixed one
  - {net: AGND_X, at: [4400, 2200], dir: down, style: supply}        # style: ground | supply overrides the name
                                                                     # rule (not together with symbol:)
flags:
  - {at: [3600, 3000], dir: down}                       # PWR_FLAG (ERC: a power net with no power output)
nc: [U2.A9, U2.B10]                                     # no-connect flags (on a pin end; the pad must have no net)
texts:
  - {at: [5600, 4700], text: "VDD = 0.6 V x (1 + R19 / R24) = 2.28 V", size: 50, justify: left}
frames:
  - {at: [1900, 2100], size: [6000, 2800], title: "Buck VIN -> VDD"}   # dashed block box, title inside top-left
padmaps:                                                # a part's lands as the board has them (pad map, 6.11)
  - {ref: J1, at: [10500, 1000]}                        # at = the map frame's top-left; optional (defaults below):
                                                        # view: bottom | top, scale: 6, names: {9: "D+"},
                                                        # names_rot: 0 | 90, title: "...", id: (templates' omit)
tables:                                                 # a shared table in a block frame of its own (Tables below)
  - {table: board_id, at: [5800, 7200], own: Mosaic_PCB604_REV_B}  # schematic_common/tables/board_id.yaml; at = the
                                                        # frame's top-left (50 mil grid); own = the row key drawn bold
                                                        # and boxed (optional); wrap: the legend's width in mil
                                                        # (optional; default the table file's `wrap`, else no wrap)
templates:
  - {template: buck, at: [1900, 2100], refs: {T_U1: U4, T_C1: C1, T_R2: R19}, nets: {VOUT: VDD}, omit: [T_C4, w_extra],
     turn: [T_C1, T_R2]}                                # 2-pin parts whose pads run the other way on this board
```
- **Fields**: Reference, Value and **MPN** (the order code, from the parts files) are shown, the rest hidden (agent
  tx2, the user's review of Compact_Pro_PN_714_REV_D 2026-12-04: "order codes on the schematic for all parts"). MPN only for a part that
  has an `mpn` differing from its `value` (equal texts print once; `show: [MPN]` prints both); `hide: [MPN]` opts a
  symbol out; a field the part does not have (MPN, Manufacturer) is never shown. A multi-unit part (U2) shows its
  MPN on ONE unit: the unit with `show: [MPN]`, else its lowest placed unit (KiCad keeps each unit's field
  visibility: the code would print once per unit; tested: U2A shows it, U2B-U2G do not). Not given: the tool
  places the fields beside the body as KiCad's autoplace would, in the order Reference, Value, MPN (2-pin parts:
  right of a vertical part, three lines centred on the body; reference above / value and MPN below a horizontal
  one; boxes: the side with the fewest pins, left-aligned, MPN nearest the body). `field_at` = the text's anchor on
  the page (mil), always horizontal, justified left (default), right or center; KiCad's stored angle /
  justification is worked out for the symbol's orientation. With `field_at` for the Value but none for the MPN,
  the MPN goes one line (100 mil) under the Value, same justification; `field_at: {MPN: [...]}` places it alone.
- **Replacement part** (a second source: `replacement_mpn` / `replacement_manufacturer` in the parts files, RP
  2026-12-07): **Replacement MPN** is shown, printed WITH its field name (KiCad's "Show name"):
  `Replacement MPN: BLA2ABD121SN4D`, so it never reads as a second main part, while the field's value (BOM,
  footprint, parity) stays the bare code; one line (100 mil) under the MPN (or where the MPN would be when the MPN
  is not shown), same justification, on the MPN's unit of a multi-unit part (`show: [Replacement MPN]` picks the
  unit like `show: [MPN]`); `hide: [Replacement MPN]` opts out; `field_at: {"Replacement MPN": [x, y, justify]}`
  places it alone (quote the key: it holds a space). Replacement Manufacturer stays hidden like Manufacturer. The
  line is long (17 characters of name + the code: 1410 mil for a 14-character code, centred: 705 mil each side): a
  drafter checks the room (lint) and moves the block by `field_at` where a wire, label, pin number or body is
  nearer. A template's ref cannot take another `field_at` per board: omit it and place the part on the template's
  point with its own (Mosaic_PCB604_REV_B's camera sheet: T_L2).
- **Pad maps** (`padmaps:`; also in a template, its `ref` mapped like the template's refs, dropped with an omitted
  ref or by `id`): the part's lands drawn from the board's own footprint (`pcb/<board>/decisions/footprints/` or the shared
  folder) with the part's `at` / `rot` / `side` (the PCB build's geometry, `decisions.Design.place`), as seen from
  `view` (default the part's side; `bottom` = the board turned over, the top view mirrored left <-> right, as a
  pogo fixture sees the lands): every pad's outline (circle, oval, rect, roundrect, chamfrect, custom) at its true
  place and shape, its number inside, its name outside the field (1-2 rows: top row above, bottom row below; else
  1-2 columns: left / right; more rows AND columns are refused), a pin-1 dot beside pad 1 (away from the field), a
  title (default "J1 pads, bottom view, 1.27 mm pitch"), a solid frame whose top-left = `at` (mil, 50 mil grid;
  size: the tool's, in 100 mil steps, printed as an `info` line). `scale` = sheet mm per board mm (default the
  whole number that makes the pitch >= 300 mil: 6 for 1.27 mm). `names`: `{pad: text}` overrides; default the
  pad's PCB net (`nets.yaml`) without its `/<sheet>/` path, `nc` for a pad without a net; a pad on an unlabelled
  `Net-(...)` net is refused until `names:` gives it. `names_rot`: 0 (horizontal) or 90 (reading upwards); default
  horizontal when every name fits between its row neighbours, else 90 (J1's names). Sheet graphics and texts only
  (no symbol: nothing in the BOM, netlist or parity), held in one KiCad group "Pad map J1" (moved as one item in
  the editor); the tool warns when a symbol, wire, label or text lies on the map, the lint finds it as
  `*_over_drawing`.
- **Tables** (`tables:`; agent D1, 2026-12-19: the board-identification table on the four camera boards' MCU sheets).
  The content lives in ONE file `schematic_common/tables/<name>.yaml`, shared by every sheet that places it, so a
  correction is one edit:
  ```yaml
  title: "Board identification: U2 balls the firmware reads at boot"   # the block frame's title
  header: ["Board (silk)", "P6_5 (F9)", ...]            # the column titles (drawn bold)
  rows:                                                 # one row per entry, in this order; cells = one text per column
    - {key: Mosaic_PCB604_REV_B, cells: ["Mosaic PCB604 Rev B", "1 open", ...]}
  wrap: 7800                                            # optional: the legend's width (mil); a wider paragraph wraps
  legend: ["Read with U2's internal pull-ups ...", ...] # paragraphs under the grid, one line each (or wrapped)
  ```
  Drawn (tools/sch.py `Drawing._table`): a dashed block frame (style 1.3, the title 60 mil bold) whose top-left = `at`;
  275 mil under its top and 200 mil in, the grid of thin sheet lines (KiCad's default width): a 150 mil row per
  header / row, column width = the column's widest text as KiCad draws it in bold (`kicad_text_w` + 0.3048 mm, measured)
  + 50 mil each side, in 50 mil steps, so no text crosses a grid line and the columns do not depend on `own`; the
  header row bold; the `own` row bold with a 0.3 mm box around it; the legend under the grid (left with the grid),
  its lines 150 mil apart like the grid's rows (a table legend's lines are long and wrap: not the one-line notes of
  7.2), the frame 200 mil around everything (width in 100 mil steps). Cells and legend are ordinary sheet texts
  (50 mil, anchors on the 50 mil grid: the grid's rows run 25 mil off it), so the site's schematic search
  (`tools/site_data.py`, kicad-cli's SVG texts) and the lint see them; frame, title, lines and texts are one KiCad
  group "Table <name>" (moved as one item; the lint treats it as a drawing: no other text, wire, symbol or block frame
  on it, its own texts checked like any text). Nothing in the BOM, netlist or parity. The tool prints the frame and
  the column widths as an `info` line and warns when a symbol, wire, label, power symbol, text, no-connect flag,
  block frame, pad map or other table lies in the frame, or the frame reaches the title block / page frame.
- **Wires**: the tool splits a wire where another wire ends (or a power symbol / flag sits) on its middle and puts a
  junction dot where 3 or more ends meet (wire ends, pins, sheet pins, power pins); it warns at 4 wire ends in one
  point and at a wire running across a symbol body.
- **Labels**: a label sits on a wire (end or middle) or on a pin end. Hierarchical labels only on sub-sheets, each
  with a sheet pin of the same name.
- **Templates** (`schematic_common/templates/<name>.yaml`): the same keys as a sheet (no `templates`), in local
  coordinates, plus `uses: {T_U1: "family:TPS62590DRV", ...}` (the symbol each ref was drawn with; the board must use
  the same) and `description`. A placement moves everything by `at` (50 mil grid), renames refs (`refs`; a `T_` ref
  must be mapped or omitted; other refs stay as written), renames label / power nets (`nets`), and `omit` drops a
  ref (its symbol and every wire / label / flag on its pins) or any item by its `id`. `turn: [T_C1, ...]` draws
  those refs turned by 180 degrees in place (same origin, `rot` + 180), for a board whose pads of that part are
  numbered the other way round: everything in the template that names their pins (`T_C1.1` in wires, labels,
  power, flags, nc) still means the UNTURNED pin 1's place, so every wire stays where it is and now ends on pin 2.
  Only for a symmetric 2-pin symbol (`Device:R`, `C`, `L`, `FerriteBead` ...: the two pin ends swap under the turn;
  refused for any other symbol, a ref not in the template, an omitted ref). A turned ref may be mapped to another
  ref of the same symbol (`refs: {T_L1: FB1}`). Fields: a `fields:` side / `field_at` as the template says; else
  the tool's default for the turned part (the same side; a body that is not symmetric, `Device:L`'s arcs, can move
  them by a fraction of the grid, clear of the body).

### What the tool refuses (nothing is written; `--force` writes a `--work` build anyway)

Diagonal or zero-length segments; points off the 50 mil grid (also a pin landing off it); a wire end on nothing;
a wire passing over a pin or a sheet pin (end it on the pin); two collinear wires overlapping; `REF.PIN` naming a
missing pin or a unit not on that sheet; a label / power symbol / flag not on a wire or pin; a no-connect flag on a
wired pin or on a pin whose pad has a PCB net; a symbol that does not fit its land; a unit placed twice; sheet pins
and hierarchical labels that do not pair up; unknown keys, refs, units, fields; a pad map of a part that is not on
the board, with a bad `view` / `scale` / `names_rot`, a `names` key that is not a pad, a pad on an unlabelled net
without `names`, a field of more than 2 rows and 2 columns; a table file that is missing or malformed (a row whose
cells do not match the header, a key twice), an `own` that is no row key, a table `at` off the grid. Warnings
(written anyway): parts or units not placed, a pin with a PCB net and nothing attached, a pin without net and without
a no-connect flag, overlapping symbol bodies, items off the page frame or on the title block, a pad map whose part has
no unit on its sheet or that lies on a symbol, wire, label or text, a table with anything else in its frame.

### Net names (KiCad 10.0.8, tested)

| Net drawn with | KiCad's net name |
|---|---|
| a global label or a power symbol | `NAME` |
| a local label | `/<sheet path>/NAME` (`/NAME` on the root sheet; `/Power supply/NAME` on that sub-sheet) |
| hierarchical label + sheet pin, no other label | `/<child sheet path>/NAME` |
| no label | `Net-(<REF>-<pin name>)`, or `Net-(<REF>-Pad<N>)` for unnamed pins: the alphabetically first pin |
| one unconnected pin | `unconnected-(<REF>-<pin name>-Pad<N>)` (`<REF>-Pad<N>` for unnamed pins; a multi-unit part: REF + unit letter) |

Several names on one net (ERC warns `multiple_net_names`): global label > power symbol > local label >
hierarchical label; equal kinds: the alphabetically first; across the hierarchy at equal kind the higher sheet's
name wins. KiCad 10 has no setting that drops the sheet path of local labels. Drafters label nets as a designer
would (global labels / power symbols for nets that leave a sheet or the board, local labels inside a sheet, short
obvious nets may stay unnamed); `tools/sch.py --names <board> --work <id>` then lists KiCad's name of every PCB net
(`net_names.yaml`, PCB name -> KiCad name) for the PCB rename.

**Intersheet references** are on: the writer merges KiCad's setting into `<board>.kicad_pro` (and the pair project), so
beside every global label KiCad prints the other pages holding that name, `[2,5]` (nothing when no other page has
it); keep about 250 mil free past each global label's end for it, 70 mil more per extra page
(`schematic/reviews/tool_tx.md`).

### Commands

```
.venv\Scripts\python.exe tools\sch.py <board> --work <id>        draw into work/<board>/schematic/<id>/ (+ a PCB project copy)
.venv\Scripts\python.exe tools\sch.py <board> --work <id> --pcb-dir work\<board>\drafts\<id>
                                                                the PCB project copied from a private draw.py --work
                                                                build (part fields changed since output/<board folder>: parity)
.venv\Scripts\python.exe tools\sch.py <board> --work <id> --pins U4  placed pins of U4 (mil)
.venv\Scripts\python.exe tools\sch.py --names <board> --work <id>  KiCad's net names vs nets.yaml -> net_names.yaml
.venv\Scripts\python.exe tools\sch.py --lib --gallery             check the family symbols; all units on one sheet + PDF
.venv\Scripts\python.exe tools\sch.py --pair S304_9FPS+Mosaic_PCB604_REV_B combined pair project in work/pairs/S304_9FPS_Mosaic_PCB604_REV_B/
                                                                (--work NAME: work/pairs/NAME/; --publish: output/pairs/S304 9FPS + Mosaic PCB604 REV B/)
```
Only the orchestrator runs `sch.py <board>` without `--work` (it writes `output/<board folder>/`). Checks of a drawn schematic:
`tools/schcheck.py` (ERC, parity with the PCB, netlist vs nets.yaml, drawing lint).

**Pair projects**: both boards' sheets under one root (board root = a sub-sheet), refs prefixed `S_` (sensor board)
and `Mosaic_` / `Nano_` (the role map's `prefix`); nets cross P3 <-> J3 by equal **global** names (global label or
power symbol on both boards). A global name on both boards that is not joined through a mated P3 / J3 pin pair is
prefixed per board (`S_VIN`, `Mosaic_VIN`). Mated pins whose two sides carry different nets are listed in the role
map's `contacts` (phase 3, agent tq): joined on the pair root by a global label pair (the copper joins them: e.g.
S304_18FPS's grounded P3 SPI pins put Mosaic_PCB604_REV_B's MOSI / SCLK / SCT_NSS / MISO on GND) or listed as open (S304_Nano_27FPS's
P3.12 vs Nano_PCB5070_REV_8's J3.14, no net);
an unlisted mated pair not joined by name is a problem. The sensor board's PWR_FLAGs on nets the pair joins with the
main board are left out of the pair (one flag per net). Role-map format: the header of
`schematic_common/pairs/S304_9FPS+Mosaic_PCB604_REV_B.yaml`; checks: `tools/schcheck.py --pair <pair>` (vs its own two boards and vs
the complete board Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D; ERC minus both boards' accepted lists and the map's `erc` list).

## Schematic style (agent sg, 2026-12-04)

How a senior designer draws these schematics ("natural production ready", the user). Drafters follow these rules
sheet by sheet, reviewers check against the rule numbers, `tools/schcheck.py` enforces the marked ones:
**[lint]** = its drawing lint, **[tool]** = `tools/sch.py` refuses or warns, **[ERC]** / **[parity]** = KiCad's
checks; everything else is checked by reviewers on the 150 dpi PNG at 100 % (only what shows at 1x).
Units: mil, the page's top-left = (0, 0), y down (as "Schematic decision files"). The rules were tried on a sample
(board Mosaic_PCB604_REV_B's overview + Power sheet, 26 parts: lint 0, its 11 nets pad for pad equal to the PCB): decisions in
`work/schematic/sg/Mosaic_PCB604_REV_B_sch/`, pictures `work/schematic/sg/Mosaic_PCB604_REV_B_power_sample-1.png` / `-2.png`.

### 1. Pages, blocks, sheets

1. **Paper**: A3 landscape for every sheet of Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8; A4 landscape for every sheet of the five sensor boards
   (the user's 4a). No sheet of one board on another size. If blocks do not fit at the spacing of section 2, a
   block moves to another sheet (1.6); spacing is never squeezed.
2. **Frame and title block**: KiCad's default (zones 1-8 / A-F on A3, 1-6 / A-D on A4; reviewers point at places
   as "Power B3"). Everything stays 300 mil inside the inner border (x, y >= 700 mil) and off the title block: A3
   x > 11800 and y > 9950, A4 x > 6950 and y > 6500 **[tool warns]**. Title block: `schematic.yaml` (title
   "<board>: <short role>", the original's name / rev / date, "Redrawn from photos, 2026", `detail:` lines for
   what the title leaves out; company: the owner's published name from `tools/owner.py`, the tool's default);
   sub-sheets "<title>: <sheet name>" (the tool's default). Every line fits the title block (`sch.py` refuses a
   wider one; KiCad shows comments 1-4). The board file and the PDFs carry it too (`tools/draw.py`,
   `tools/owner.py pdf-author`).
3. **Blocks**: one function per block, each in a dashed frame (`frames:`) with a title "<function>: <in> -> <out>
   (<main ref>)", e.g. "Buck converter: VBUS -> VDD 2.28 V (U4)". Frames 300 mil apart, never overlapping;
   200 mil between a frame line and anything inside. Blocks sit in reading order, left -> right then top -> bottom,
   the source first (input connector, supply); free space goes to the right / bottom, not between blocks.
4. **Between blocks of one sheet**: a wire only when the blocks are side by side and the wire runs straight across
   the gap (main signal path, at most 4 wires); otherwise a power symbol (supplies) or a pair of labels (5.1).
5. **Overview** (the root sheet, page 1): frame "Sheets" with one sheet symbol per sub-sheet in page order, left
   -> right (A3: 2000 x 1000 mil at x = 1000 + 2500 k, y 1700; A4: 2000 x 900 at x = 1000 + 2300 k), **no sheet
   pins** (sheets join by global labels and power symbols); frame "Board" with the notes of 7.3; frame
   "Mechanical" with the holes, fiducials and contact lands (6.10).
6. **Sheet names and order**: the family plan (section 9) on every board, same names, same order (the user's 4a);
   a board without a block leaves its sheet out, the order of the rest stays. Sheet ids = the name in lower case
   (`power`, `mcu`, `usb`, `camera`; `connector`, `sensor`, `flash`). One block never spans two sheets.

### 2. Placement and orientation

1. **Flow**: signals and power run left -> right (source left, load right). A regulator stands on one horizontal
   "rail line": input rail, part, output rail. Connectors at the sheet side their signals come from (the USB
   connector left on USB; J3 right on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's Camera sheet; P3 left on a sensor board).
2. **Supplies up, ground down**: supply rails above the parts, ground below; supply symbols point up, GND / VSS
   symbols point down, never sideways.
3. **Grid**: symbol origins on the 100 mil grid (the stock and family pins are on 100 mil, so pin ends are too);
   wires, labels, power symbols on 100 mil, 50 mil only where a pin forces it **[tool, lint: 50 mil]**.
4. **Spacing** (the minimum; more is fine):

   | Between | Minimum |
   |---|---|
   | shunt parts in a row (caps to GND, pull-ups) | 1000-1300 mil when the parts print order codes (2.7; Compact_Pro_PN_714_REV_D's rows: 1300); 500 mil only for parts without a code |
   | a series part and the next tap or pin | 200 mil of wire on each side |
   | two T-joins on one wire | 200 mil (100 only inside a comb, 3.8) |
   | parallel wires | 100 mil (a bus), 200 mil between wires of different blocks |
   | an IC body and the next part | 300 mil |
   | a text and another text, body, wire or symbol | 100 mil clear (the lint finds only overlaps: the sample's C1 value touched the BUCK_MODE label with 0 mil) |
   | power symbols side by side | 300 mil (their texts) |

5. **Orientation**: 2-pin parts to a rail or GND (decoupling, pull-up / -down, shunt) **vertical**; parts in a
   signal or supply path (series R, bead, inductor) **horizontal**. Only `rot` 0 / 180 (vertical) or 90 / 270
   (horizontal); turn a non-polarized part by 180 so the pin on the rail / input side points that way: the pad
   numbers are the PCB's (parity checks every pad), the drawing turns the symbol, it never swaps nets. No mirror on
   2-pin parts and ICs; a connector may take `mirror: y` so its pins face the circuit.
6. **Polarized parts** (none of 2 pins on these boards so far): anode / + toward the higher potential (top or
   left). Transistors: emitter / source toward its rail (Compact_PN_297_REV_2's Q1: emitter up to CAM_VBIAS, base + collector down to
   GND).
7. **Fields**: Reference, Value and MPN (the order code) shown, the rest hidden (the tool's default, the user's
   review of Compact_Pro_PN_714_REV_D 2026-12-04; MPN only where the part has one that differs from its Value, on one unit of U2; TP:
   Value hidden too, `hide: [Value]`). Vertical 2-pin part: right of the body, Reference over Value over MPN
   (`fields: left` if the right is busy); horizontal 2-pin part: Reference above, Value and MPN below, centred
   (default `split`; `fields: above` when a wire runs within 250 mil below); IC / connector: above the body,
   left-aligned, MPN nearest the body (the default picks the side with no pins). A `field_at` for Reference / Value
   takes the MPN one line under the Value. A part with a replacement (second source) prints a fourth line under
   the MPN, `Replacement MPN: <code>` ("Replacement part" under `sheets/<id>.yaml`; about 1400 mil: where a
   centred line meets a wire, the block goes left-aligned on the part's pin ends, Mosaic_PCB604_REV_B's L2 / L5). Never on a body,
   wire or text **[lint]**, never turned (all horizontal)
   **[lint]**, 50 mil like every text (7.1). Values are the field convention's (`100nF`, `237k`, `2.2uH`,
   `LPC4330`), the codes the maker's (`GRM155R71C104KA88D`, 18 characters = 880 mil): leave room for 20 characters
   (about 1000 mil) beside every passive. A 500 mil shunt row does not hold a code (hence 2.4's 1000-1300 mil): the codes of
   neighbours overlap (Compact_Pro_PN_714_REV_D's decoupling rows, lint `text_overlap`, tool_tx2.md).

### 3. Wires

1. **Wires everywhere a person draws them**: inside a block every connection is a wire; labels only as in 5.1.
2. Orthogonal, on the grid **[tool]**; at most 3 bends per wire; a wire that needs more goes around the block, or
   the net takes a label pair.
3. **No 4-way joins** **[lint four_way]**: move the 4th arm 200 mil along the wire (the sample's divider node: FB
   joins the R19-R24 wire at one point, the feed-forward cap C23 200 mil lower).
4. **Junction dots** where 3 things meet (wire ends, pins): the tool places them; a wire end or a pin on the middle
   of a wire needs one **[lint t_no_junction]**; no dot where only 2 meet **[lint style]**.
5. No wire over a pin (end it on the pin) **[tool]**, through a body **[lint wire_over_body]**, through a text
   **[lint text_over_wire]**. Crossings without a dot: at most one per net in a block, never at a pin end.
6. **Stubs**: a label, tap or power symbol sits >= 100 mil from an IC or connector pin end (200 typical): the pin
   number is drawn beside the pin end (the sample: U4's stacked "[6,7]" ran into a GND symbol placed on the pin).
   On a 2-pin part's pin end a power symbol may sit directly (the caps' GND in the sample).
7. **Rails**: a supply rail is one horizontal wire; parts hang from it with T-joins (shunt parts below it,
   feeding pins above or below), each tap its own vertical stub.
8. **Combs**: adjacent pins of one part on the same supply (100 mil pitch, e.g. U2's VDDREG / VDDIO, VSSIO balls)
   each take a stub to one bus wire 200-500 mil away; one power symbol at the bus end (sample frame 3).
9. **Buses**: no KiCad bus objects; the lines of a bus run as parallel wires 100 mil apart, in pin order, and bend
   together. Same-order pins (U2's SPIFI unit and the flash, sy1) are placed face to face so the wires run straight.

### 4. Power symbols and power flags

1. **Every supply and ground net is named by power symbols** (the net is the symbol's value): `GND`, `VBUS`,
   `VIN`, `VIN_A`, `VDD`, `+2V8`, `VDDA`, `VSSA`, `USB0_VDDA3V3`, `USB0_VSSA`, `CAM_VCC<n>`,
   `CAM_VBIAS`, `FLASH_VCC`, `+2V8_CAM` (the net convention's R5 list). KiCad's own symbol when it exists
   (`power:GND`, `VBUS`, `VDD`, `+2V8`, `VDDA`), else the tool's VCC / GND style; every name containing `GND` or
   `VSS` (VSSA, USB0_VSSA) is drawn in the GND style (tx, 2026-12-04; `style:` overrides).
2. **Where**: a rail is named where it is made (regulator output, bead output) at the rail's end or on a 200 mil
   stub up from it; a block takes a rail by a power symbol at its input wire end; a part far from the rail
   (> 1000 mil, or the wire would cross others) takes its own power symbol. **Never a long wire to a distant
   rail.** Never two power symbols on one point, never one on a wire's middle (on a wire end or stub).
3. **GND under every part that needs it**: one GND symbol directly under each shunt part's lower pin and under
   each IC ground pin (on a stub, 3.6). No shared ground wire between separate parts (each part reads alone, fewer
   dots); a comb (3.8) only for adjacent pins of one part.
4. **Connector supply pins** (GND, `VIN_A` at J3.4 / P3.22, Nano_PCB5070_REV_8's `+2V8` there, the mounting tabs on GND) take
   power symbols, not global labels (a power symbol is global too: pair projects join by it).
5. **PWR_FLAG** **[ERC]**: one on every power net that no power-output pin drives. KiCad's power symbols are power
   inputs, so this includes nets fed from a connector (VBUS: the sample's ERC error) and nets behind a bead,
   inductor or resistor (VIN, VIN_A, VDD, VDDA, VSSA, USB0_VDDA3V3, USB0_VSSA, CAM_VCC<n>) and GND; never one on
   a net with a power-output pin (+2V8 of U1 OUT, the buck's SW: KiCad reports an error). The flags of the rails
   that live on the frame's sheet sit in one frame "ERC power flags" (main boards: Power sheet, at the bottom of the page;
   sensor boards: Power, S304_Nano_27FPS: Connector): per net a 200 mil vertical wire, supply symbol on top pointing
   up with the flag below pointing down, or for a ground the flag on top and the GND symbol below; 700 mil apart,
   in power-tree order. A rail made on ANOTHER sheet (Compact_Pro_PN_714_REV_D: USB0_VDDA3V3 / USB0_VSSA after L6 / L7 in `usb_phy`,
   CAM_VCC<n> after R2 in `die23`) takes its flag where it is made, on a 200 mil stub pointing away from the
   circuit: KiCad's ERC reports a frame power symbol whose sheet has nothing else on that net as "pin not
   connected" (pilot Compact_Pro_PN_714_REV_D, 2026-12-04). Reason: the flags are an ERC device, not circuit.

### 5. Labels and net names (the label policy: the user's question 13, written for **a**)

1. **[13b changes this paragraph]** **Which nets get a label.** Power symbols for supplies (4.1). **Global label**:
   a signal that leaves the sheet (one per sheet where the net enters a block), and every used signal pin of the
   board-to-board connector (J3 on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8, P3 on the sensor boards: the pair projects join the two boards by these
   names). **Local label**: inside one sheet only where a name helps: a label pair between two blocks that are not
   side by side (2.4 / 1.4), a net a note or test refers to by name, a fan-out where wires would cross. Also
   every bus or interface line a reader looks for by name (pilot Compact_Pro_PN_714_REV_D: the SPIFI lines, the camera bus at the die,
   USB0_DP / DM / ID), so KiCad does not name them after a long pin name (`Net-(U2C-P3_8/SPIFI_CS)`). **No label**
   on short obvious nets drawn as one wire inside a block (a switch node, a feedback node, crystal pins, the middle
   of a series part). With KiCad 10, local labels name the net `/<sheet>/NAME` and unlabelled nets `Net-(REF-PIN)`;
   `tools/sch.py --names` lists them and the PCB nets are renamed to KiCad's names.
   *Under 13 b this paragraph reads:* every net that has a PCB name carries a power symbol or a global label (no
   local labels, no named net left unlabelled); a short obvious net gets one global label (shape passive) on a
   200 mil stub at its node (BUCK_FB at the divider, BUCK_SW after L8), the PCB names stay as they are.
2. **Placement**: at the end of a stub (3.6), never on a pin end **[lint label_not_on_wire]**; the text runs away
   from the wire (`dir: left` at a left wire end); horizontal, or on a vertical wire end reading bottom to top
   (`dir: up`); the labels of one IC side or connector row end in one column (same x).
3. **Shape** (global labels): as seen from this sheet's circuit: `input` (comes in), `output` (goes out),
   `bidirectional`, `passive` (analog, both ways unclear); e.g. BUCK_MODE is `input` on Power, `output` on MCU.
4. **Text = the PCB's net name** after the phase-0 renames (`schematic/reviews/naming_nets.md`) **[parity]**.

### 6. Parts

1. **Decoupling**: one cap per supply pin group, drawn beside that group on its supply wire, GND symbol under each;
   in a row the largest value farthest from the pins, the smallest nearest; order by the ball group each cap
   serves on the PCB where it is known. Bulk caps at the regulator output, input caps at the regulator input.
   Values readable (2.4).
2. **Regulators** as the datasheet's typical application: input cap left of the IC, inductor and output cap right,
   the feedback divider vertical right of the IC with the feed-forward cap beside the top resistor, EN / MODE on the
   left; an EN tied to the input is a wire to the input rail; a formula note (7.2) under the divider.
3. **Crystal**: horizontal between XTAL1 and XTAL2, a load cap vertical under each end, GND under each.
4. **Pull-ups / pull-downs**: vertical above (supply on top) or below (GND under) the signal wire, tapped from it.
   Resistor and bead arrays (`Device:R_Pack04`, `L_Pack04`: one 8-pin body): placed in the line of the 4 signals,
   the supply side (pull-up arrays) to one power symbol by a comb.
5. **U2 (LPC4330, 7 units)**: A Power -> Power sheet (block "MCU supply pins"); B System -> MCU (clock, reset,
   debug); C SPIFI -> MCU (block "SPI flash", face to face with U5); D USB -> USB; E Sensor -> Camera; F Shutter ->
   Camera; G GPIO -> MCU (straps, unused balls). Each unit once, `rot` 0, beside its circuit. A board signal that
   lands in another unit (Compact_PN_297_REV_2: CP_RST and BUCK_MODE in unit E; Compact_Pro_PN_714_REV_D: CP_RST in unit G) leaves with a
   global label. Balls of one net in one unit (Compact_Pro_PN_714_REV_D's FRAME on J4 / J7 / K7) are joined by short wires at the unit, one label.
6. **Connectors**: the symbol's pin order is the part's (`Conn_02x12_Odd_Even`: odd left, even right, 1 at the
   top); the signal name at each pin by a label on a 200 mil stub, labels in one column; supply pins by power
   symbols (4.4); unused pins (no PCB net) a no-connect flag.
7. **Unused pins**: a no-connect flag on every pin without a PCB net **[tool warns, lint]**; a pin the PCB ties to a
   rail (U2's unused ADC / RTC / GPIO balls, straps) gets the rail's power symbol on a stub and one note per group
   ("Unused, tied to GND as built"). ERC items that are the board's design (U2 GPIO balls on a rail) go to
   `erc_accepted.yaml` with a note; the drawing is not bent to silence them.
8. **DNP**: drawn in place like a fitted part; KiCad's DNP cross comes from the part's `dnp` (no extra text). An
   unknown value says so in the Value (`?MHz`, `DNP`: the field convention).
9. **Test points** (`Connector:TestPoint`): on a 200 mil stub from the net they test, near the source (TP7 at the
   buck output), the circle away from the circuit; Reference shown, Value hidden.
10. **Mechanical**: holes and fiducials in the overview's "Mechanical" frame (a hole with a GND pad: GND symbol
    under it); Compact_PN_297_REV_2's single GND contact lands J3-J5, J7-J9 there too, each with GND. TH1 / TH2 (shutter terminals)
    are circuit: on the shutter block with the note "Off board: shutter coil between TH1 (FLAG-) and TH2 (FLAG+)".
    MW1 (mask windows) has no symbol (`symbol: none`).
11. **Pad fields: a pad map beside the symbol** (agent tx2; the user's review of Compact_Pro_PN_714_REV_D: "the jtag/usb pads ...
    maybe a correct way is to have a boardview"). A field of bare lands for pogo pins or a programming clip (J1 on the
    four main boards:
    debug TCK / TMS / TDI / TDO / RESET and USB VBUS / D+ / D- / GND, no fitted part) keeps its electrical symbol
    (`Conn_01x10`, wired like a connector, 6.6) and gets a **pad map** beside it (`padmaps:`, the decision files
    section): the lands as the board has them, seen from the side the fixture touches (J1 on Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D: bottom
    view; on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8: top view, J1 sits on the top side there), each pad numbered, the signal name outside the field, a
    pin-1 dot, the title "J1 pads, bottom view, 1.27 mm pitch". It is drawn by the tool from the footprint (never
    by hand) and is not a symbol (no BOM line, nothing in the netlist). Place: in the block of its symbol (J1's
    "Reset and debug" frame), right of or below the symbol, 200 mil from the frame line and 300 mil from the
    circuit; nothing of the circuit on it **[tool warns, lint `*_over_drawing`]**, no block frame line through it
    **[lint `drawing_over_frame`]**. Its size depends on the names (J1 with vertical names: about 1700 x 2000 mil):
    the block frame grows for it (1.3: blocks never squeezed).

### 7. Texts and notes

1. **Sizes**: 50 mil for everything (fields, pin texts, labels, notes); frame titles 60 mil bold (the tool's). No
   other sizes, no italic.
2. **Notes**: one line each (<= 100 characters), left-justified, inside the frame of the block they explain, along
   its bottom (lines 200 mil apart, the last 200 mil above the frame line). Kinds, by their start:
   - a derived value as a formula with the numbers: "VDD = 0.6 V x (1 + R19 / R24) = 0.6 x (1 + 665k / 237k) =
     2.28 V";
   - a function the drawing cannot show, from the datasheet only: "R1 holds MODE low (power save) until U2 drives
     BUCK_MODE high (forced PWM)";
   - "As built: ..." a fact of the original that looks odd and is kept (VBAT open; USB0_VDDA3V3 from +2V8, below
     the datasheet's 3.0 V; CLK2 on GND);
   - "Inferred: ..." a join not seen in the photos (S2 3a: "Inferred: lands 18 / 20 to GND, not visible");
   - "Off board: ..." what is outside the PCB (the shutter coil).
   No history, no sources (they stay in the decision file's `note:`).
3. **Overview notes** (frame "Board"): what the board is and which board it mates through J3 / P3; the power tree,
   one line per rail ("VIN -> L27 -> VIN_A -> U1 LDO -> +2V8: flash U5, USB PHY"); the net legend (power symbols
   = supplies, global labels = between sheets / at J3, wires inside); U2's unit map.
4. **Tables** (agent D1, 2026-12-19): facts that compare boards (the board-identification table: which strap balls
   each camera board ties, what the firmware reads) are a table, not note lines: `tables:` (the decision files
   section) with the content in one shared file `schematic_common/tables/<name>.yaml`, never copied per board (the
   copies would drift). Drawn by the tool, never by hand: a block of its own (dashed frame, title, 300 mil from
   other blocks, in free page space; an existing block moves only when nothing else fits, and never a net), 50 mil
   text like every note (7.1), a thin grid, the header row bold, the board's own row bold and boxed (`own:`), the
   legend under the grid in normal text, 150 mil apart like the rows (its lines run past 7.2's 100 characters and
   wrap). The legend's lines may be re-wrapped to fit, the words stay. Where a table names balls / pins, a short tag
   ("ID model") may stand beside the pin end, wire end or no-connect flag of each ball drawn on that sheet: an
   ordinary 50 mil text on the ball's row (anchor 50 mil under the row); left out where it would clutter (another
   text within a few mil, a wire or bus in its way).

### 8. Templates (`schematic_common/templates/`)

A template is one block, frame included, drawn once by the pilot board (Compact_Pro_PN_714_REV_D; the 18-land die from Compact_PN_297_REV_2) in
local coordinates and placed on every board that has the block (`templates:` with `refs`, `nets`, `omit`); a board's
deltas are `omit` + its own items beside the placement. The plan implies:

| Template | Block (sheet) | Boards | Deltas to expect |
|---|---|---|---|
| `buck_tps62590` | L1 / FB1, C1, U4, L8, C6, R1, R19, R24, C23, TP on VDD / VIN (Power) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | Nano_PCB5070_REV_8: FB1; TP7 Mosaic_PCB604_REV_B / Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D, TP8 Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D (omit) |
| `ldo_main` | L27 / FB3, C14, U1 (EN = IN), output cap(s), TP on +2V8 (Power) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | out cap C2 / C7 (Compact_PN_297_REV_2); Compact_Pro_PN_714_REV_D adds C7 22uF; TP9 Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D |
| `mcu_power` | U2 unit A, VDD comb, the decoupling row, R25 / C12 / R26, VBAT no-connect (Power) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | - (C18 is U6's bypass cap: `auth_mfi337`, rv2-2) |
| `mcu_system` | U2 unit B, X1 + C20 / C21, C19, R3 pull-ups, J1 pad field (MCU) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | R3's supply side on pins 1-4 (Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8) or 5-8 (Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D): two R3 places |
| `mcu_gpio` | U2 unit G: boot / ISP straps to VDD, unused balls to GND, no-connects; the B10 - H1 link (P2_9 / CTOUT_3 -> P1_0) with the global label `SSP0_SSEL`, shape passive (MCU) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | the tie-offs differ per board (`symbols_sy1.md` 4): the template holds the common ones; Compact_Pro_PN_714_REV_D omits the link (id `boot3_p1_0`: no-connects on B10 / H1); the label since fix fx1 (2026-12-10) |
| `spi_flash` | U2 unit C, U5, C22 (MCU) | Mosaic_PCB604_REV_B, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 (Compact_PN_297_REV_2: same layout with `S25FL032P`) | a template fixes the symbol: Compact_PN_297_REV_2 copies the layout |
| `usb_fpc` | J2, L3, L4 (USB) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D | Compact_PN_297_REV_2 adds J6 beside J2; `usb_phy` sits at + [4900, 0] (the wires end on U2's pins) |
| `usb_phy` | U2 unit D, L6 / L7 / C13, R22, the USB0_VDDA3V3 / USB0_VSSA flags (USB) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | Nano_PCB5070_REV_8: FB4 / FB5 for L6 / L7 |
| `auth_mfi337` | U6, R10 / R11, C18 (U6's bypass), CP_RST (USB) | Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D | C18 DNP on Compact_Pro_PN_714_REV_D |
| `shutter` | U2 unit F, R8 / R9, the cap across FLAG+ / FLAG-, TH1 / TH2 (Camera) | Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 | Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8: TH1 / TH2 omitted, FLAG+ / FLAG- global labels as at J3 |
| `b2b_main` | U2 unit E, L2 / L5 arrays, R2 / R4, J3 with its labels (Camera) | Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 | J3.4 VIN_A (Mosaic_PCB604_REV_B) / +2V8 (Nano_PCB5070_REV_8); J3.14 FPA_EN only on Mosaic_PCB604_REV_B |
| `die18` | 18-land die, R2 rail array, 2u2 + 1n per rail, test-land TP (Camera / Sensor) | Compact_PN_297_REV_2, S206_32FPS, S206_8FPS | Compact_PN_297_REV_2: Q1 / R28 / C28 bias, rail TPs; 206: R3 series array; half: X1, inferred GND |
| `die23` | 23-land die, R2, rail caps, TP on land 4 (Camera / Sensor) | Compact_Pro_PN_714_REV_D, S304_18FPS, S304_9FPS, S304_Nano_27FPS | 304: L1-L3 (27: U1, U2, L3) + R1; S304_9FPS one cap per rail; 27 no TP |
| `sensor_ldo` | U2 LP5907, C3 in, out cap, R5 EN pull-down on FPA_EN (Power) | S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS | out cap C9 / C8 |
| `p3_plug` | P3 with a label per used pin, TH1 / TH2 (Connector) | all five | the SPI shapes (MOSI / SCLK input, MISO output) are the flash view (S304_9FPS); 206: odd row open, and p4 / p6 / p14 omitted and redrawn on the same points with the die-master shapes (S206_32FPS MOSI / SCLK output, MISO input; S206_8FPS bidirectional: die and flash; fix fx1, 2026-12-10); S304_18FPS: GND on 4 / 6 / 10 / 14 + TP1-TP18; 27: +2V8 on 22, SPI pins open (template shapes) |
| `sensor_flash` | U3 flash, U4 OR gate, R6 / R7, FLASH_VCC caps (Flash) | S206_8FPS, S304_9FPS | R6's net differs |
| `mclk_osc` | X1 oscillator, C11, R1 (DNP) (Sensor) | S206_8FPS, S304_9FPS | - |

Nano_PCB5070_REV_8's USB (P1 USB-C, U7, U3, R5, FB2, FB4 / FB5, C4 / C13) and Nano_PCB5070_REV_8's U6 (MFI343, R6 / R7, C5) are Nano_PCB5070_REV_8's own
blocks.

Pilot Compact_Pro_PN_714_REV_D (2026-12-04) made these templates (`schematic/reviews/c_dp.md`, `c_dm.md`, `c_du.md`, `c_dc.md`):
Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's camera block = `cam_mcu` (U2 unit E, L2 / L5, the series resistors) + J3 as the board's own items (no
`b2b_main`); `die23` and `cam_mcu` carry no frame (the board's frame holds both); J1 on the four main boards is drawn
as one column
(`Connector_Generic:Conn_01x10`, a pad field) with its pad map beside it (6.11); a part numbered the other way round on a board takes the placement's
`turn:` (8-pin arrays: omit + the board's own symbol).

### 9. The family sheet plan

**Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8** (A3, five pages):

| Page | Sheet | Blocks | Mosaic_PCB604_REV_B | Compact_PN_297_REV_2 | Compact_Pro_PN_714_REV_D | Nano_PCB5070_REV_8 |
|---|---|---|---|---|---|---|
| 1 | Overview | Sheets; Board (notes); Mechanical | H1 | H1-H13, FID1-6, J3-J5, J7-J9 | H1-H5, FID1-6 | notes only |
| 2 | Power | Buck; LDO; MCU supply pins (U2 A); ERC power flags | L1, C1, U4, L8, C6, R1, R19, R24, C23, TP7; L27, C14, U1, C2; C8-C10, C24-C27, R25, R26, C12 | + TP8; C7 for C2; TP9 | + TP8; C2 + C7; TP9 | FB1, FB3; no TPs |
| 3 | MCU | Clock; Reset and debug (U2 B, C19, R3, J1); Straps and unused (U2 G); SPI flash (U2 C, U5, C22) | X1, C20, C21, C19, R3, J1, U5, C22 | as Mosaic_PCB604_REV_B (U5 = S25FL032P) | as Mosaic_PCB604_REV_B; CP_RST label at G4 | as Mosaic_PCB604_REV_B |
| 4 | USB | Connector + ESD; USB PHY (U2 D, L6, L7, C13, R22); Authentication | J2, L3, L4 (no auth) | + J6; U6, R10, R11, C18 | U6, R10, R11, C18 (DNP) | P1, U7, U3, R5, FB2, FB4, FB5, C4, C13; U6 MFI343, R6, R7, C5 |
| 5 | Camera | Camera bus (U2 E + J3 or the die); Shutter (U2 F) | J3, L2, L5, R2, R4; R8, R9, C3 | die U3, R2, C3-C5, C15-C17, TP1-TP4, Q1, R28, C28; R8, R9, C11, TH1, TH2 | L2, L5, R4, R5, die U3, R2, C3-C5, C15-C17, TP1-TP5; R8, R9, C11, TH1, TH2 | as Mosaic_PCB604_REV_B |

**Sensor boards** (A4; four or five pages, S304_Nano_27FPS three):

| Page | Sheet | S206_32FPS | S206_8FPS | S304_18FPS | S304_9FPS | S304_Nano_27FPS |
|---|---|---|---|---|---|---|
| 1 | Overview | H1-H3 | H1, H2 | H1-H3 | H1, H2 | H3-H5 |
| 2 | Connector | P3, TH1, TH2, J1 (DNP FPC) | P3, TH1, TH2 | P3, TH1, TH2, TP1-TP18 | P3, TH1, TH2 | P3, TH1, TH2, ERC flags |
| 3 | Power | U2, C3, C9, R5, ERC flags | U2, C3, C8, R5, flags | U2, C3, C9, R5, flags | U2, C3, C8, R5, flags | - (no LDO) |
| 4 (3) | Sensor | U3, R2, R3, C1, C2, C4-C7 | U5, R2, R3, C1, C2, C4-C7, X1, C11, R1 (DNP), TP1 | U3, R2, L1-L3, R1, C1, C2, C4-C7 | U5, R2, L1-L3, R1 (DNP), C1, C2, C4, C5, X1, C11, TP1 | U3, R2, U1, U2, L3, R1, C1, C2, C4-C7 |
| 5 | Flash | - | U3, U4, R6, R7, C9, C10, C13 | - | U3, U4, R6, R7, C10, C13 | - |

**Pair projects** (`sch.py --pair`): the pair root is an overview with the two boards' sheet symbols and the mating
note (P3 even n <-> J3 26 - n, odd n <-> J3 24 - n); each board's own sheets follow unchanged.
