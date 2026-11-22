# DRAFTING.md -- rules for drafter, reader and reviewer agents

You are helping redraw PCB **board A** in KiCad 10 from photos of its ground-down layers. Read this file
completely before you start. Your brief (the task message) says what your job is, which area or layer, and
which single file you write. `README.md` has the background, the measurements so far and the decision-file field
reference ("Decision file fields").

## The principle

Every element of the design is a decision made by an agent from photo evidence and written into a decision file
(`A/decisions/...`), one entry per element, with a `note:` that gives the evidence. Scripts only draw
(`draw.py`), show (`view.py`, `items.py`) and measure (`measure.py`); they never decide or correct anything.
So: **you decide, and you write down why.** When you cannot decide, say so in your report. Never guess silently,
and never round a value to make it look nice.

## Roles

| Role | Sees | Writes |
|---|---|---|
| Drafter | photos, tools, the decision files | only the file named in the brief, plus a short report |
| Reader (netlist) | photos, tools, the drawing (parts, vias); not the other readers' files | only its own reading file |
| Reviewer | photos and the drawing only (`view.py`, `items.py`, `measure.py`); **not** the decision files' notes, not the drafter's report | only its review in `A/reviews/` |

The orchestrator (the main session) writes the briefs, checks drafts, resolves disagreements, redraws, runs DRC
and commits. **Agents never run git, never run `draw.py` unless the brief says so** (parallel runs would
overwrite each other's `out/` and `work/` files), and never edit files other than their own.

## Board, units, coordinates

- Units: **mil** (1 mil = 0.0254 mm). A value may carry its own unit as a string: `"0.8mm"`.
- Board coordinates: origin = top-left corner of the outline (645 x 725 mil, corner radius 80), **x right, y
  down**, as seen **from the top**. Bottom-side layers (In1 .. B.Cu photos) are used mirrored, so they are also
  in top view: one (x, y) is the same place on every layer.
- KiCad shows the same numbers relative to its grid origin (page (4000, 4000) mil).
- 6 copper layers, top to bottom: F.Cu, In1.Cu, In2.Cu, In3.Cu, In4.Cu, B.Cu. Board 1.2 mm thick.
- Parts: 49 placed (`A/decisions/parts.yaml`); a pad is named `REF.NUM` (e.g. `U2.C3`, `J1.4`, `C8.1`).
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
mask and notes photos (F.Mask, B.Mask, F.Notes, B.Notes) are not corrected yet: expect ~1-2 mil there.

The photos are the user's **final** repaired set. `A/inputs.yaml` also lists `LAYER@preview` (the older preview
photos, same geometry): use those only when a brief asks for a before / after comparison; otherwise always use
the plain layer names of the table above.

**Vias** (step 4a, drawn, no nets yet): 151 through vias, ids `VU001`..`VU083` (y < 362.5) and `VL001`..
`VL068`, all one type (ring d 16.5, finished hole 6.3). Ten of them sit inside the J1 pads. On In1 / In4
(planes) a via is either joined to the plane (solid, no gap) or sits in a dark anti-pad of d ~26.4 with no pad.
On In2 / In3 a via has a pad (d ~17, often with a teardrop or thermal spokes in a pour) only where copper
connects to it; unconnected vias show only the plated barrel (d ~8.7).

## Tools (run from the project root `pcb_faithful\`)

Python: `.venv\Scripts\python.exe` (PowerShell) or `.venv/Scripts/python.exe` (Bash).

- **view**: `tools\view.py A LAYER X Y W [H] --zoom Z --overlay auto|none|all|L1,L2 [--fill] [--labels]
  [--grid G] [--mark X,Y,TEXT] --out work\A\views\<your-id>\<name>.png` -> a PNG crop with a coordinate grid
  (labels in mil) and the current drawing over it; open the PNG with your file-reading tool to see it.
  **Always use `--out` under your own folder** `work\A\views\<your-id>\` (several agents run at once).
  Good sizes: 100-150 mil crops at `--zoom 5`-`6`; BGA and fine pitch 50-80 mil at `--zoom 10`-`12`.
  `--overlay none` shows the bare photo; `--labels` writes pad / via / net names on the drawing.
- **items**: `tools\items.py A X0 Y0 X1 Y1 [--kind pad,via,track,zone,edge,graphic,footprint] [--layer L]` ->
  what the drawn board has in a box (positions, sizes, nets), without notes.
- **measure** (report-only): `tools\measure.py A COMMAND LAYER ...`
  - `width LAYER X Y [--angle DEG] [--dark]`: copper (or gap) width across a line.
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
   a mask opening, not the green mask edge: the real openings are ~1-2 mil per side larger than the lands. The
   mask photos are not registration-corrected yet. Use mask photos only for the mask itself.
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

## Writing decision / reading files

- YAML, **one line per element** (flow mapping), comments with `#` allowed. Field names: README "Decision file
  fields". Coordinates in mil, `[x, y]`. Track ends may name a pad (`U2.C3`) or a via id.
- Ids are unique across the whole board: use the id prefix your brief gives you.
- Every entry has a `note:` with the evidence (command, layer, numbers), unless the brief says otherwise.
- Per-drafter files: `A/decisions/vias/<area>.yaml`, `A/decisions/tracks/<layer>/<area>.yaml`,
  `A/decisions/zones/<area>.yaml`, `A/decisions/graphics/<area>.yaml` are all loaded together with the plain
  `vias.yaml` / `tracks/<layer>.yaml` / ... files. Write only the file named in your brief.
- Generated folders `out/` and `work/` are overwritten by every redraw: never put decisions there.

## Reviews

- Reviewers check an area against the photos with `view.py` (overlay on), `items.py` and `measure.py`.
- Each finding: place (x, y, layer), what the photo shows, the measured numbers (command), what the drawing has,
  and a suggested change; classify as **wrong** (measured difference above noise or a misread connection),
  **doubtful** (cannot be decided from the photos) or **ok**. Also list what you checked and found right.
- Write the review to `A/reviews/<name given in the brief>.md`.

## Your final report (your last message)

Short: the file you wrote, how many entries, the doubtful places with coordinates, and anything you could not
decide. The orchestrator reads it; the user may too, so plain language.

## Readers: visual reading only (the user's choice for step 4b)

Connectivity is read **by eye** on `view.py` crops. Do not write or run scripts that extract connectivity or
copper regions (thresholding + connected components, flood fill, region growing, contour tracing), not even as
a first draft or a cross-check: two readings made with such a script share its mistakes, which defeats the two
independent readings. `measure.py` (single measurements at chosen spots) and small scripts that only batch
`measure.py`-style measurements at points you chose are fine.

## Temporary files

Several agents run at the same time and share the session's scratchpad folder. Put every helper script or
temporary file in a subfolder named after your id (the same id as your view folder), e.g.
`<scratchpad>\vu\ringfit.py`, never directly in the scratchpad root.

## Do not

- touch anything outside `pcb_faithful\` (other projects in `uploads\` belong to other sessions);
- write into `A/decisions/` files other than your own, `README.md`, `DRAFTING.md`, `tools/`;
- run git, `draw.py` (unless the brief says so), or anything that changes the input photos;
- copy images anywhere outside `work\A\views\<your-id>\`.
