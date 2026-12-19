# Board Nano_PCB5070_REV_8 -- redrawn from its layer photos, every element decided by the agent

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

Same principle, conventions, tools and agent rules as board Mosaic_PCB604_REV_B: `docs/METHOD.md` (principle, conventions,
decision-file fields, tools) and `docs/DRAFTING.md` (rules for drafter / reader / reviewer agents; for board Nano_PCB5070_REV_8 every
`Mosaic_PCB604_REV_B` in its commands and paths reads `Nano_PCB5070_REV_8`). This file holds board Nano_PCB5070_REV_8's inputs, user decisions, measurements,
results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v2-repaired\D\` (the user's final repaired set, written 2026-11-22 by the photo-repair
project from its confirmed fixes; same set as board Mosaic_PCB604_REV_B's). All 5696 x 8256 px, aligned to D_1Top; the bottom-side
files are used from `bottom_flipped\`. Copper looks light, laminate dark. `pcb/Nano_PCB5070_REV_8/inputs.yaml` lists them.

| KiCad layer | Photo |
|---|---|
| F.Cu | 4TopNoMask |
| In1.Cu | 8BottomMinus4Internal |
| In2.Cu | 7BottomMinus3Internal |
| In3.Cu | 6BottomMinus2Internal |
| In4.Cu | 5BottomMinus1Internal |
| B.Cu | 3BottomNoMask |
| F mask / silk | 1Top |
| B mask / silk | 2Bottom |

The user's own files in `uploads\`: `D_1Top_top copy.jpg`, `D_2Bottom_bottom copy.jpg` (designators and pin-1
marks in red; the bottom one as seen from the bottom -> mirrored on loading) and `parts D.txt` (part list).

## User facts and decisions (board Nano_PCB5070_REV_8)

- Board Nano_PCB5070_REV_8 is **0.8 mm** thick (user, 2026-11-23: the plug drawing's t = 0.80; replaces the earlier 0.6 mm).
- From the photo-repair project (user's answer 2026-11-22): the In2 spot **D7-c023 must NOT connect to the GND
  plane** (its repair was reverted to the unjoined version). There, the via listed at photo px (2587, 4047) is a
  false detection: no hole on any Nano_PCB5070_REV_8 layer.
- User's choices for board Nano_PCB5070_REV_8 (2026-11-23):
  - **Footprints: every land type measured fresh on Nano_PCB5070_REV_8's photos** (board Mosaic_PCB604_REV_B's footprints are not used as
    candidates), with the user's red notes and `parts D.txt`.
  - **Net names: board Mosaic_PCB604_REV_B's names where the signal is the same** (same chip pin / function), new names for Nano_PCB5070_REV_8-only
    nets; for the joint Mosaic_PCB604_REV_B + Nano_PCB5070_REV_8 schematic later.
  - **Each step's method is discussed again** with the user before steps 2-9 (board Mosaic_PCB604_REV_B's choices are not carried
    over by default).
- Step 2 (outline and holes), user's choices 2026-11-23 (all as recommended): **measure first, then a round
  grid (round mm or round mil) only where the evidence supports it; where it is ambiguous the user chooses**;
  **origin = the outline's bounding-box top-left** (where the top and left edge lines meet, just outside the
  chamfer; same convention as Mosaic_PCB604_REV_B); **a drafter measures, an independent reviewer checks**, the orchestrator verifies.
- Same method as Mosaic_PCB604_REV_B otherwise: the agent works as orchestrator from the start (drafters and independent reviewers
  for the image-heavy work), compaction checkpoints C1-C7 on demand.

## The board (first look, step 1)

- 6 copper layers like Mosaic_PCB604_REV_B: In1 a plane, In2 / In3 signal layers, In4 a split plane.
- About 16 x 24 mm, 0.8 mm thick. A paddle card: the bottom tongue carries 12 gold fingers on each side (P1, CX60-24S, a USB-C
  plug's paddle card; 0.5 mm pitch measured); the outline has a chamfered top-left corner, a rounded top-right
  corner and notches beside the tongue.
- 53 parts in `parts D.txt`. Shared part numbers with Mosaic_PCB604_REV_B (measured fresh all the same, user's choice): U1 LP5907,
  U2 LPC4330FET100 (10 x 10 BGA, 0.8 mm), U4 TPS62590, U5 W25Q32JV, X1, L2 / L5, R3, J3 DF40C-24DS, the 0402
  passives. New: U3 ECMF02-4CMX8, U6 MFi343S00176 (WLCSP4; the user's ball spec in `parts D.txt`), U7 FSUSB42UMX
  (UMLP10), L8 LQM21PN2R2 (0805), FB1-FB6, P1's fingers.
- P1 = Hirose CX60-24S-UNIT (a USB-C plug that straddles the paddle card's end; the PCB enters the plug's rear by
  1.5 mm). hirose.com refuses automated fetches; the user downloaded its drawing and 3D model (2026-11-23):
  `datasheets/CX60-24S-UNIT/` (index: `datasheets/INDEX.md`) and `pcb/Nano_PCB5070_REV_8/models/Hirose_CX60-24S-UNIT.step` (index:
  `pcb/Nano_PCB5070_REV_8/models/INDEX.md`; not in git). Its "recommended PCB lay out" (mm, +-0.05): paddle 8.70 wide, tip corners
  C0.15 x 0.30, 24 pads 0.30 wide at 0.50 pitch + 4 end pads 0.89, **PCB thickness 0.80** (the user chose it for board
  Nano_PCB5070_REV_8, 2026-11-23, over the earlier 0.6 mm). A recommendation only: the outline and lands are measured on the photos
  and compared with it.
- Markings: top silk "PCB5070 REV8"; bottom silk "2433", "XY-M4" and "94V-0" (the fab's date code / UL marks).

## Measurements and decisions so far

### Step 1 results: inputs and frame (orchestrator, 2026-11-23)

- **Photo checks** (report-only, numbers from a scratch script):
  - `bottom_flipped\` is an exact mirror of `bottom\` on all six bottom photos (mean |difference| 0.00-0.02, max
    2 grey levels: JPEG noise).
  - The photo pipeline's own alignment report (`aligned_canon-v2-repaired\report.json`): each layer fitted on its
    drill holes (51-235 hole pairs) with median residuals 1.8-3.2 px (0.22-0.39 mil), p90 3.5-5.2 px; as on Mosaic_PCB604_REV_B, the
    remaining per-layer misregistration is measured on the vias in step 4a (frame.yaml `layers:`).
  - The note photos: `D_1Top_top copy.jpg` sits exactly on 1Top (shift 0.0, 0.0 px); `D_2Bottom_bottom copy.jpg` is
    6 px narrower (5690 px) and, mirrored, sits 6.8 px (0.8 mil) left of 2Bottom: irrelevant for reading notes.
- **Frame** (`decisions/frame.yaml`): 80 of U2's 100 ball centres (each measured with `measure.py circle`) fit a
  0.8 mm grid with a similarity: **319.059 px/mm (8.104 px/mil), rotation 0.020 deg**, rms 2.18 px (0.27 mil), max
  7.5 px; an affine fit is hardly better (rms 2.01, x/y ratio 1.0015). Cross-check 650 mil away: the 11 narrow
  edge fingers repeat at 0.5004 mm (USB-C: 0.5 mm). The fit points are kept in `pcb/Nano_PCB5070_REV_8/frame_points.yaml`.
  **Origin provisional**: U2's top-left ball on the photo; step 2 moves it to the outline's top-left corner.
- U2's ball lands look larger than Mosaic_PCB604_REV_B's (circle radius median 8.45 mil, d ~16.9, vs Mosaic_PCB604_REV_B's 13.78): measured properly in
  step 3.
- Tools: board Mosaic_PCB604_REV_B's two hard-coded values moved into decision files, so every tool is board-neutral: the fab's
  mask / silk registration (`frame.yaml fab_shift`, was `fa.FAB_SHIFT`) and the original's marking in the fab
  drawing's title block (`fab.yaml marking`). Checked on board Mosaic_PCB604_REV_B: maskcheck / view / kicad_photos output unchanged.

### Step 2 results: outline and holes (2026-11-23)

Drafter o2 (`pcb/Nano_PCB5070_REV_8/reviews/step2_outline_draft_o2.md`), independent reviewer r2 (`pcb/Nano_PCB5070_REV_8/reviews/step2_outline_review_r2.md`,
with the orchestrator's decisions), `pcb/Nano_PCB5070_REV_8/decisions/outline.yaml` (26 elements), `pcb/Nano_PCB5070_REV_8/decisions/frame.yaml` (origin).

- **Outline: 638.5 x 957.9 mil (16.22 x 24.33 mm)**, every edge routed: 45-degree chamfer top-left (legs 104.2;
  lower end r 20, upper end blended r 42), rounded top-right corner r 72, body bottom corners r 68.6 / 63.7 (mostly
  hidden: +-6), body bottom at y 760.6 / 759.6, a stepped notch each side (concave r 19 / 16.5, convex r 9.9 / 8),
  steps 59 mil wide, concave shoulders r 25.5 / 23 into the **tongue: 329.0 mil = 8.36 mm wide** (reviewer 328.6),
  125 long, tip corners r 22 (an estimate: hidden by the photos' cut-out; only In4 shows them).
- **Edge reference:** on the convex edges (top, left, right, tip, chamfer, top-right corner) every photo ends in the
  photo pipeline's black cut-out (abrupt, a convex hull); on F.Mask it follows the mask's bright rim = the top
  face's edge, so those edges are read there (+-1-1.5 mil: each photo's cut differs). Where the background shows
  (notches, steps, shoulders, tongue) the edge is measured directly; drafter and reviewer agree within 0.7 mil.
  The review moved the left edge 1.2 and the chamfer 1.5 mil out and rounded the chamfer's lower end (adopted).
- **Origin:** the bounding-box top-left (user's choice); U2's top-left ball at (183.15, 121.30); U2's centre at
  ~(324.9, 263.0).
- **Holes:** none besides the vias (151 seen by the reviewer); no slots, castellations, mouse bites or tabs.
- **Hirose CX60-24S-UNIT's recommended paddle** (8.70 mm wide, tip corners C0.15 x 0.30) does **not** match: the
  original's tongue is 8.36 mm wide (about 7 mil inside the recommendation on each side) and its tip corners are cut
  deeper. **User (2026-11-23): the tongue as measured** (faithful to the original), not Hirose's paddle.
- **Grid:** neither round mm (0.05 mm: mean residual 0.41 mil vs 0.49 by chance) nor round mil fits better than
  chance; the tongue (8.35-8.36 mm) slightly favours mm. **User (2026-11-23): keep the measured values** (no grid).
- To re-check after step 4a (bottom photos registered: B.Cu is ~0.45 % larger than F.Cu before registration): the
  edges against B.Mask / B.Cu.

### Step 3 method (parts; user's choices 2026-11-23)

- 3a inventory (orchestrator): `parts D.txt` (53 parts) = the red notes: top U2, U3, U7, X1, L2, L5, L8, FB1, FB2,
  FB4, FB6, C1, C4, C6, C8, C9, C10, C13, C20, C21, C22, C26, C27, R2, R24; bottom U1, U4, U5, U6, J3, R1, R3-R9,
  R19, R22, R25, R26, FB3, C2, C3, C5, C12, C14, C19, C23, C24, C25; P1's fingers on both faces. Not in the list: a
  2 x 5 array of large round pads at the right of the top side (named **J1** by the orchestrator, like Mosaic_PCB604_REV_B's
  programming pads). New datasheet: FSUSB42 (onsemi; `datasheets/INDEX.md`).
- 3b drafters by side (user): p3t top (and P1, J1), p3b bottom; every land type measured fresh on Nano_PCB5070_REV_8's photos (F.Cu /
  B.Cu), datasheets only for pin numbering and sense checks; placements in `parts/top.yaml` / `parts/bottom.yaml`
  (draw.py now also reads `parts/<area>.yaml`); the bottom drafter's footprint names end in `_B` (merged with the
  top's where the land type is the same, after the reviews). Bottom parts are placed on the not-yet-registered
  B.Cu photo and re-placed after step 4a's registration (as on Mosaic_PCB604_REV_B).
- P1 pads named after the plug's pins `A1`..`A12` / `B1`..`B12` (user), shell pads `S1`..`S4`.
- 3c one independent reviewer per side (photos + drawing only); the orchestrator re-measures each finding.
- User's answers during step 3 (2026-11-23): **J1 is the same as board Mosaic_PCB604_REV_B's J1** (the 2 x 5 programming pads;
  numbered as Mosaic_PCB604_REV_B's: pairs across the rows, 1 = the squarer top-left pad, 2 top-right, 3 row-2 left ... 10
  bottom-right: the draft already numbers it so); **C4 = the right-hand, C13 = the left-hand cap** of the pair
  below U2 (as drafted); **U3: pin A1 (pin 1) at the bottom-left** in top view (as drafted from the wiring); **U6's
  ball lands on the user's spec, 0.5 x 0.4 mm** (19.69 x 15.75 mil; the photo gave 20.1 x 16.3 on the
  unregistered B.Cu). Orchestrator: J3 (no polarity) numbered with board Mosaic_PCB604_REV_B's J3 convention; U1's thermal-pad gaps
  (4.7-5.3 mil, as the original) become a DRC exception in step 8.

### Step 3 results: parts (2026-11-23)

Drafters p3t (top, `pcb/Nano_PCB5070_REV_8/reviews/step3_top_draft_p3t.md`) and p3b (bottom, `..._bottom_draft_p3b.md`), independent
reviewers r3t / r3b (`..._top_review_r3t.md`, `..._bottom_review_r3b.md`, each with the orchestrator's decisions).
`pcb/Nano_PCB5070_REV_8/decisions/parts/top.yaml` (27: the 25 listed top parts, P1, J1), `parts/bottom.yaml` (27), 17 land types in
`pcb/Nano_PCB5070_REV_8/decisions/footprints/`.

- **54 parts** (53 listed + J1) on **17 land types**, all measured fresh on Nano_PCB5070_REV_8's photos (top on F.Cu, bottom on the
  not-yet-registered B.Cu). Three distinct 0402 land types, used on both sides: `SMD0402_P39` (Compact_Pro_PN_714_REV_D type, pitch 39.5,
  20.05 x 19.9), `SMD0402_P36` (R type, pitch 35.6, 19.8 x 22.4; also caps C4, C13, C22, C5, C12),
  `SMD0402_P34` (the ferrite beads, pitch 33.8, 24.6 x 23.1). U2's ball lands d 16.7 (NXP recommends 0.33 mm =
  13.0: the original's are larger). U3's corner lands L-shaped, U7's pin-1 land longer, J1.1 an octagon.
- **Pin 1** of every IC from the red notes, silk dots, datasheets and the copper (GND / VBUS lands joined to pours,
  data traces); both reviewers agree (U3 also by the user: pin 1 bottom-left).
- **P1:** row A on the bottom face (CC and D+ / D- traces there; the plug has no B6 / B7), A1 at the left in top
  view (A1 under B12); row A drawn as the exact mirror of row B (the bottom photos disagree there by up to ~8 mil);
  S1-S4 the wide end pads; B6 / B7 fingers exist on the original without plug contacts (drawn, bare).
- **Fixed pitches** at the chips' exact values where the unregistered bottom photo reads large: J3 0.4 mm, U5
  1.27 mm, U4 0.65 mm, U6 the user's 0.5 x 0.4 mm.
- **J3** numbered with board Mosaic_PCB604_REV_B's J3 convention, pin 1 where Mosaic_PCB604_REV_B's is (the right end of the lower row in top view).
- Build: readback 0 differences; DRC 8, all the original's own geometry for step 8: U1's thermal-pad gaps (4.7-5.3
  mil, 4) and P1's end pads S1-S4 close to the tongue edge (4; the tongue-tip corners are step 2's estimate).
- **For later steps:** step 4a re-places the bottom parts by the registration field and re-checks P1's row A, J3's
  end lands and the lower-right bottom parts (C2, C14, R5); U5.5 has a via in its land (504.84, 137.02). Step 4: the
  photo routes the plug's D+ to U2's USB0_DM (P1.A6 -> U7.1 -> U7.7 -> U3.2 -> U3.7 -> U2.E3): check it.
  Step 8a: one land-size rule against F.Cu's read-thin effect (sub-mil differences between land types).

### Step 4 method (netlist; user's choices 2026-11-23, all as recommended)

- **4a Via inventory:** two via drafters by halves, `vu` (drill centre y < 350; `pcb/Nano_PCB5070_REV_8/decisions/vias/upper.yaml`, ids
  VU...) and `vl` (y >= 350; `lower.yaml`, VL...): every via with its measured ring centre (F.Cu; B.Cu with a local
  correction where the F.Cu ring is hidden), drill, ring size and span, no nets; then one independent reviewer
  (photos and drawing only) checks completeness and positions.
- **4a Registration:** the copper photos (B.Cu, In1-In4) registered to F.Cu now, a 2nd-order displacement field per
  layer fitted on the via artwork (as on Mosaic_PCB604_REV_B); F.Mask / B.Mask in step 7 (with the fab's mask shift). With it the
  bottom parts are re-placed and P1's row A, J3's end lands and C2 / C14 / R5 re-checked.
- **4b Readings:** two teams, strictly visual (no connectivity-extraction scripts, docs/DRAFTING.md), **5 readers per
  team**: F.Cu, In2, In3, B.Cu, and one for both planes In1 + In4. `netcheck.py` compares them; a third reader, then
  the orchestrator, re-checks every difference and every spot a reader marks as doubtful.
- **Sense check** against the datasheets, then `nets.yaml` with board Mosaic_PCB604_REV_B's net names where the signal is the same.
  Nano_PCB5070_REV_8-specific checks: the USB D+ / D- chain (step 3), In2's D7-c023 must not join GND (user), U5.5's via in its land.

### Step 4a results: vias and photo registration (2026-11-24)

Drafters vu / vl (`pcb/Nano_PCB5070_REV_8/reviews/step4a_vias_upper_draft_vu.md`, `..._lower_draft_vl.md`), independent reviewer r4v
(`..._review_r4v.md`, with the orchestrator's decisions).

- **153 vias** (`pcb/Nano_PCB5070_REV_8/decisions/vias/upper.yaml` VU001-VU074, `lower.yaml` VL001-VL079), all through, **one type: ring d
  15.82, finished hole 5.77** (pooled over all vias: F.Cu ring 15.83 / B.Cu 15.78; hole 5.56 / 5.97; drilled hole ~9.0,
  the barrel's outer edge on the inner layers). Unlike Mosaic_PCB604_REV_B, F.Cu does not read the rings smaller than B.Cu. Position =
  the F.Cu ring centre (128 vias; 25 with the ring hidden on both faces from the F.Cu drill minus the local drill-vs-
  ring offset, 1 from B.Cu). Drill minus ring: F.Cu (+0.59, +1.01), B.Cu (-0.69, +0.31), the same everywhere (the
  fab's artwork-to-drill registration). Specials: VU016 inside U5.5's land; eight vias at J1's pads (seven on necks);
  (290.5, 468.2) is no via (In2 pour copper beside a gap; the user's D7-c023). `board.yaml`: min via 15.5, min hole
  5.5, min annular 4, net class via 15.82 / 5.77 (the build's defaults 16 / 8 would flag every via).
- **Inner layers:** In1 / In4 planes: a via joins through a 4-spoke thermal relief (spokes on the diagonals) or sits
  in an anti-pad d ~23.5-24.2 without a pad; In2 / In3: a pad (d 18.6 / 19.0, larger than the outer rings) only where
  connected, otherwise an anti-pad d ~25 in a pour or the bare barrel. **On every inner layer the artwork sits ~3 mil
  (-x) off the drilled holes** (the fab's inner-layer registration; In1 (-3.1, +0.6), In2 (-3.5, +0.6), In3 (-3.3,
  +1.5), In4 (-2.5, +0.5)).
- **Photo registration** (`frame.yaml: layers`, as on Mosaic_PCB604_REV_B): a degree-2 field per layer fitted on the via artwork
  (B.Cu rings 110, In1 / In4 anti-pads 82 / 106, In2 / In3 pads and anti-pads 67 / 75) against the F.Cu ring centres,
  plus the drill holes with one constant offset per layer: rms 0.28-0.37 mil, leave-one-out 0.35-0.42 (a cubic gains
  0.01-0.05). Before it, B.Cu read up to 1.1 % large at the bottom-right (the bottom parts' "large" pitches in step 3:
  J3 +0.8 %, U4 +0.8 % were this). Review r4v: residuals median 0.20-0.30, p90 0.42-0.59 on every layer, no trend left.
- **Bottom parts re-placed** by it (`parts/bottom.yaml` notes give the old value): shifts 0.1-5.3 mil, largest at the
  bottom-right (C14 (-3.3, -4.2), U1 (-2.9, -3.9), C2 (-2.4, -3.7)); rotation not changed (the field turns <= 0.5 deg
  locally: <= 0.4 mil at a part's ends). Check: free lands re-measure within 0.5 (U1, C2, R5, U4, C23, U5.1, R4,
  C14.1); J3's end lands now within 0.2 in x (step 3's -0.9 / +0.7 was the photo).
- **P1's row A confirmed:** the fingers the drafter had read on the raw B.Cu land on the drawn mirror of row B within
  0.5 once registered (no tilt, no pitch error), and the registered B.Cu re-measures within 0.6 (reviewer: mean x
  -0.15..-0.28); the field is extrapolated there (no via in the tongue) and the fingers confirm it.
- Build: readback 0 differences; DRC without nets: hole clearance / dangling vias / mask bridges (no nets, no tenting
  decision yet), U1's 4 gaps and P1's 4 end pads as in step 3.
- **For later steps:** In1's left column (x < 60) reads +0.5..+1.4 in x (reliefs at the blurred edge, poorly fitted):
  check locally in step 6 before In1's edge is drawn; inner via pads d 18.6 / 19.0 (a via padstack? steps 5 / 6);
  P1's long-pad tips on B.Cu read 0.8-1.6 longer than the top's (step 8, with P1's edge clearance); the outline
  against B.Mask after B.Mask's registration (step 7; B.Cu's background is too grainy for edge cuts).

### Step 4b results: the netlist (2026-11-24)

- **Readings** (`pcb/Nano_PCB5070_REV_8/netlist/`): team 1 and team 2 (five strictly visual readers each: F.Cu, In2, In3, B.Cu, planes
  In1 + In4) agree on F.Cu and all four inner layers; **one difference on B.Cu**: which of VL033 / VL034 / VL036 joins
  J3.8 / J3.6. A third visual reader (`team3/spots.yaml`, seeing neither team's files) and the orchestrator (zoom 11
  crops) read VL033 -> J3.8, VL034 -> J3.6, VL036 only to J3.15: team 1 (team 2 had shifted the three vias by one).
  The third reader also re-read every spot a reader had marked as doubtful (36 answers): all agree with both teams
  (`pcb/Nano_PCB5070_REV_8/reviews/step4_doubt_spots.md`). The user's In2 fact (D7-c023 not joined to GND) is what every In2 reader saw: a
  clean 6-7 mil gap.
- **Structure:** In1 one unbroken plane (GND: 39 vias through 4-spoke reliefs, none solid); In4 split into three
  regions (VDD 15 vias, +2V8 5, VIN_LDO 2) by ~7.5-8 mil gaps; In2 / In3 signal layers with a GND pour, traces between
  vias, small islands; no via-only net.
- **Sense check** (`pcb/Nano_PCB5070_REV_8/reviews/step4_netlist_sense_check.md`, datasheets only): **no reading error, no part mirrored
  or rotated.** The USB path is right: plug D+ (A6) -> U7 pin 2 -> HSD2- (6) -> U3 3 -> 6 -> U2.E1 USB0_DP, D- the
  same way to E2 USB0_DM (U7's own D+ / D- labels used crossed on both sides: harmless). **The step 3 worry was a
  ball misnamed** (E3 is USB0_VBUS, on VBUS; USB0_DM is E2). U7: SEL on VBUS (HSD2 selected), /OE on GND, HSD1 open.
  P1: VBUS on A4 / A9 / B4 / B9; the plug's GND contacts (A1 / A12 / B1 / B12) reach GND through ferrite FB2; CC (A5)
  with R5 5.1k = Rd (a USB-C sink); SBU, VCONN, the SuperSpeed pairs and S1-S4 open. Odd but the original's design (no
  change): U7's VCC / SEL on 5 V VBUS (above its 4.4 V recommended max, below 5.6 V abs max; no VBUS cap); VDD 2.28 V
  and the USB0 analogue supply on 2.8 V (as Mosaic_PCB604_REV_B); 18 pF load caps on a 6 pF crystal (as Mosaic_PCB604_REV_B); C3 across J3_6 / J3_8 (as
  Mosaic_PCB604_REV_B); boot straps need the OTP boot source (as Mosaic_PCB604_REV_B); spare balls F6 / F8 on VDD, F9 / H7 / C9 / G5 / K6 on GND (F6 / F8 /
  F9 / H7 differ from Mosaic_PCB604_REV_B: a board-ID strap?); the plug shell not grounded. **Unlike Mosaic_PCB604_REV_B: J3.14 and U2.E8 (P2_10) are
  unconnected** (orchestrator, photos: J3.14 cut off from the pour above it, U2.E8 a free land) and there is no
  USB0_ID net.
  (2026-12-19, the board-ID check: yes, a board-ID strap, now confirmed. F9 (P6_5) on GND and F8 (P6_9) on VDD give
  model 714; F6 (P6_4) on VDD, G5 (P6_1) and C9 (P6_11) on GND give revision 4; H7 (P6_0, no GPIO) and K6 (CLK2) are
  no ID balls. Confirmed in `docs/FIRMWARE.md` section 3 and shown in the board-ID table on the MCU sheet.)
- **`pcb/Nano_PCB5070_REV_8/decisions/nets.yaml`: 70 nets** (team 1's merged reading; pad sets checked equal to the sense check's table),
  **65 with board Mosaic_PCB604_REV_B's names** (GND, VDD, +2V8, VBUS, VIN, VIN_LDO, USB0_*, XTAL1 / 2, SPIFI_*, JTAG, J3_n, ...), 5 new:
  USB_DP_SW, USB_DM_SW (between U7 and U3), USB_CC, I2C0_SCL, I2C0_SDA (U6, the authentication chip). 39 pads join
  nothing (P1's 14 bare fingers / end pads, J3.14, X1.2 / X1.4, U7.4 / U7.5, 20 U2 balls). Every via has its net in
  `vias/*.yaml` (all 153 join a net).
- DRC with nets (no tracks / zones yet): 326 unconnected and 153 dangling vias (expected), P1's 4 edge clearances,
  and **40 clearance pairs below 5 mil** (2.1-4.9): via rings against BGA balls / lands and 4 via pairs (the original's
  dense layout, as Mosaic_PCB604_REV_B's 5), U1's 3 thermal-pad gaps (4.7), and 3 at U5's lands at 2.1-2.2 where the photo shows 4.5-4.8
  (team 3, B9): U5's land corners are probably rounded, as Mosaic_PCB604_REV_B's U5 (r 5.5, Mosaic_PCB604_REV_B's step 8a). All for step 8 (8a lands).

### Step 5 method (routing; user's choices 2026-11-24, all as recommended)

- **5a Width survey, fresh on Nano_PCB5070_REV_8:** one surveyor measures Nano_PCB5070_REV_8's own photos: 30-50 width spots per routed layer (F.Cu,
  B.Cu, In2, In3), the noise of one reading, the smallest gaps, and the via ring / pad / anti-pad / barrel diameters
  per layer to calibrate each layer's reading offset. The orchestrator groups the widths into Nano_PCB5070_REV_8's width classes
  (board Mosaic_PCB604_REV_B's 3 / 8.5 mil only as a hypothesis to test); a real outlier keeps its own measured width, with a note.
- **Vias: the inner pad size as measured.** Nano_PCB5070_REV_8's inner-layer via pads read d 18.6 (In2) / 19.0 (In3) against the
  outer rings' 15.82, much more than a reading offset (Mosaic_PCB604_REV_B: ~0.5). They are drawn as a KiCad via padstack: outer 15.82,
  inner at the size step 5a measures (offset-corrected); a pad only on the inner layers where something joins the
  via (`via_unconnected_layers`, as on the photos). `draw.py` gets the via padstack field.
- **Trimmed inner via pads (user's choice 2026-11-24, after crops of VL013 / VL016 on In3 and VU016 on In2):** the
  original's inner pads are round 18.2 except beside a close track of another net, where they are cut back flat
  (~1.5-1.7 mil, keeping a ~4-5 mil gap; the fab's CAM pad shaving, most likely). Drawn as: on that layer a smaller
  round via pad (`dia_layers`, sized to the trimmed side, so the gap is the photo's), plus in step 6 a round d 18.2 zone
  of the via's net with its own clearance = the photo's gap, so KiCad's fill trims it as the fab did. The batch-1
  reviewers measure every trimmed side (edge distance and gap).
- **Order: inner first, then F.Cu, then B.Cu** (no separate pilot: the method is proven on Mosaic_PCB604_REV_B). Batch 1: In2 + In3
  (one drafter each); batch 2: F.Cu in 5 areas; batch 3: B.Cu in 4 areas. Every area: a drafter (private build,
  `trackcheck.py` self-check), then one independent reviewer (photos and drawing only); the orchestrator re-measures
  findings, adopts misreads and shifts of ~0.7 mil or more. A commit and a check-in with the user after each batch.
- **Geometry as on Mosaic_PCB604_REV_B:** exact 0 / 45 / 90 corners on the measured centreline, another angle only where the photo
  clearly shows one (noted); only plain constant-width traces are tracks; pours, wide areas and odd-shaped necks are
  listed for step 6 (zones). Rules: docs/DRAFTING.md "Drafting tracks" (Nano_PCB5070_REV_8's width table added after step 5a).

### Step 5a results: width survey, width classes, inner via pads (2026-11-24)

- Survey (`pcb/Nano_PCB5070_REV_8/reviews/step5a_width_survey.md`, agent `wsd`): ~270 width spots (49-52 thin per routed layer), 18
  dogbones / links, 20 noise spots, 49 gaps, circle fits at all 153 vias on all six layers. Orchestrator re-measured 5
  spots and one In3 pad: the same within 0.2 (F.Cu 3.26, B.Cu 9.57, In2 3.69 / 5.38, In3 9.96; VU013 pad 19.09).
- **Offsets** (design = raw + offset): F.Cu 0, B.Cu 0 (rings 15.83 / 15.80 vs the decided 15.82), In2 -0.4, In3 -0.7
  (In3 reads 0.3 wider than In2 on the same via artwork: pads, anti-pads, clearances, barrels; inner vs outer from the
  trace classes, the plated holes say ~0.3 more). One reading scatters +-0.2 along a run; Otsu = mid-level threshold.
- **Decided (orchestrator): thin 3.5, mid 7.4, wide 9.4 mil** (corrected means thin 3.52 / 3.47 / 3.52 / 3.55, mid
  7.44 / 7.33 on F / B only, wide 9.34 / 9.49 / 9.40 / 9.28); own width only In2's VBUS leg VL073-VL078 (raw 5.3-5.6 ->
  5.1, to be confirmed by the drafter). Board Mosaic_PCB604_REV_B's 3 / 8.5 does not fit Nano_PCB5070_REV_8 (thin 0.5 below on every layer, no wide reading
  below 8.7 raw); Mosaic_PCB604_REV_B's method (raw + layer offset) does. Table and neck / link rules in docs/DRAFTING.md "Width classes, board
  Nano_PCB5070_REV_8". `board.yaml`: min_track 3.5, net class track 3.5.
- **Inner via pads: `dia_inner: 18.2` on all 153 vias** (raw medians In2 18.62, In3 18.95 -> 18.22 / 18.25; with the
  hole-based offsets 17.9 / 18.05): a real larger pad, not a reading effect (that would need the inner layers to read
  ~3 mil wider; they read 0.4-0.9). `via_unconnected_layers: remove_except_start_end` (pads only where joined, as on the
  photos). Shared build: readback 0 differences, every via 15.82 outer / 18.2 inner, DRC the same 40 outer clearance
  pairs as step 4.
- For step 6 (survey): In1 / In4 joined vias sit in a relief: copper disc d ~24 (= the anti-pad size), relief ring
  out to d ~39.5-40, four diagonal spokes ~7.8 wide; In2 / In3 pour-to-pad clearance ~7.4 (corrected), anti-pad ~25.4.
- For step 8: the original runs tighter than 5 mil in many places (raw smallest F.Cu 3.36 trace-pad / 4.09 trace-trace,
  B.Cu 3.45 / 3.97, In2 4.05 / 4.15, In3 2.35 VL073's pad to the g12 wide trace, then 3.2).

### Step 5 batch 1 results: In2.Cu and In3.Cu (2026-11-24)

- Drafters t2 / t3 (reports `pcb/Nano_PCB5070_REV_8/reviews/step5_In2.Cu_all_draft_t2.md`, `..._In3.Cu_all_draft_t3.md`):
  `pcb/Nano_PCB5070_REV_8/decisions/tracks/In2.Cu/all.yaml` 18 entries (16 trace groups; VBUS leg VL073-VL078 own width 5.2, the wide part
  9.4; a GND trace T2018 at x ~566 inside the pour group, loose until the zones), `In3.Cu/all.yaml` 15 entries (15
  groups; USB_GND_CONN VL075-VL074 wide 9.4).
- Reviews r2 / r3 (`pcb/Nano_PCB5070_REV_8/reviews/step5_In2.Cu_all_review1.md`, `..._In3.Cu_all_review1.md`, photos and drawing only; ~3100
  cuts): no missing or extra trace, every width class right, paths within +-0.2 (median); adopted after re-measuring:
  In3 W1 (T3002's last leg into VL001 at x 104.5, was 1.2-1.6 off). In2's four jogs (x 210 / 320-325 / VBUS 480) are real
  copper, not stitching seams (neighbours do not step). The survey's "2.35 gap" at VL073 was a light speck: 7.8 design.
- **Trimmed inner via pads** (found by the drafters' DRC: drawn gaps 2.7-3.4 vs photo 3.7-5.1): the user chose (after
  crops) a smaller round pad on that layer + a pad zone in step 6. The reviewers measured every trimmed side: 20 vias
  (In2 11, In3 9) get `dia_layers` 14.0-16.6 (2 x the smallest trimmed edge; edges and photo gaps in each via's note);
  `board.yaml` min_via_dia 14.0. VL058 (In2, -0.75 to a bare barrel) and VL065 (In3, a 0.7 flat with no neighbour) stay
  round.
- Result (shared build): readback 0 differences; trackcheck In2 16 joined, In3 15, 0 extra joins, 1 loose (T2018,
  expected); DRC 25 inner clearance pairs at 4.05-4.95 drawn = the original's tight spacing (photo 3.7-5.1 design), for
  step 8; no via-size errors.

### Step 5 batch 2 results: F.Cu (2026-11-24)

- Five area drafters in parallel (reports `pcb/Nano_PCB5070_REV_8/reviews/step5_F.Cu_<area>_draft_<id>.md`), each owning an explicit list of
  reading groups plus the plain-trace parts of the g01 pour in its area: `pcb/Nano_PCB5070_REV_8/decisions/tracks/F.Cu/bga_w.yaml` (fbw, 37
  entries), `bga_e.yaml` (fbe, 42), `ne.yaml` (fne, 21), `mid.yaml` (fm, 16), `s.yaml` (fs, 19). Dogbones and land-to-via
  links are one segment centre to centre (off 45 where the via is not on a 45-degree line from the ball; the neck axis
  lies on it). Own width: U2's two VDD links E5-E4 / E4-F4 5.2. Island links (C8.2-VU011 etc., J1's lands to their vias,
  C22.1 / C9.1 / C10.1) and the GND cap links (C8.1 / C6.1 / C26.1 / C27.1 / C20.1 to their vias) are solid 10-16 raw:
  wide tracks, so no island zones are needed there.
- Five independent area reviews (`pcb/Nano_PCB5070_REV_8/reviews/step5_F.Cu_<area>_review1.md`, photos and drawing only, ~2900 cuts): no
  missing or extra trace, every width class right, paths within +-0.5 except: adopted after re-measuring ne W1
  (TFN003's tail into L5.8 turns vertical at x 534.2), mid W1 (TFN004 steps 1.9 mil at (446, 434.7): real, its neighbour
  does not step), bga_w W3 (TFW015's diagonal at VU005 ~1.1 SW); adopted bga_w W1 / W2 / W4 (three ends on round balls
  met far off-centre overhung the photo copper by 0.4-1.7: end where the trace meets the ball + a centre stub;
  docs/DRAFTING.md "Ends" now says so) and bga_e O1 (VDD links one width 5.2). Not changed (at or below noise, or step 8 /
  step 6 matters): listed under "Orchestrator's decisions" in each review.
- **Outer rings cut back** (like the inner pads, smaller): VU008 ~1 mil flat facing P2_6 (photo gap 5.9 vs 4.46 drawn),
  VL068 ~0.6-0.7 facing VIN (5.55 vs 4.79), VL019 0.4-0.6 toward the XTAL traces; most rings read 0.3-0.6 small toward
  a close track; some balls have bumps toward a trace (D10, E9, K10, E1: photo 3.0-3.7 vs 4.4-4.8 drawn). X1's lands have
  rounded corners (r ~7; drawn square: XTAL2 vs X1.2 drawn 3.94, photo 6.67). All for step 8.
- For step 6 (zones): the g01 pour with its thin pieces (strips 2.5-3.8 wide at x ~81.6, between the VDD islands, the
  finger x ~99.4, the diagonal neck (575, 120)-(569, 136), the right-edge strip x 618-628, the line y 243.5 above VU055,
  the strip between the L2 rows y ~493) and its relief spokes (listed in the reviews); g17 (GND area round U3.5 / VL041
  with U3.4's bridge); g05 (U7.8's spoke into the VL057 area: its only link); the floating island x 222.8-258.2, y
  771.8-882.9 (no pad or via); the GND chain of diamonds along x 388 (VL012), drawn for now as dead-end tracks TFE041 /
  TFE042 (pour on the photo: decide in step 6).
- Result (shared build): readback 0 differences; trackcheck F.Cu 105 groups joined, open g01 (pour) / g17 (area), g05
  not drawn (area), 0 extra joins, 0 loose; In2 / In3 unchanged. DRC: 55 F.Cu track clearance pairs drawn 3.94-4.95, the
  original's tight spacing (reviewers measured each: photo gaps 2.8-6.7, smaller where balls / lands read larger,
  larger where rings read small), for step 8; track_dangling 3 (T2018 until the zones, TFE041 / TFE042 dead ends).

### Step 5 batch 3 results: B.Cu (2026-11-24)

- Four area drafters in parallel (reports `pcb/Nano_PCB5070_REV_8/reviews/step5_B.Cu_<area>_draft_<id>.md`), each owning an explicit list of
  reading groups plus the plain-trace parts of the pours in its area: `pcb/Nano_PCB5070_REV_8/decisions/tracks/B.Cu/north.yaml` (bbn, 16
  entries), `west.yaml` (bbw, 41), `mid.yaml` (bbm, 21), `south.yaml` (bbs, 27). Land-to-via links centre to centre (wide
  where solid 9-16 raw: C24.2 / R9.1 / R9.2 / C25.1 / R8.1 / U5.8 to their vias, VU056-R25.1, FB3.1-VL072, C2.2-VL063,
  U1.3-VL070-C14.1, U1.2-VL066-C14.2; mid 7-8: VL053-U4.1, J3.2-VL043, VL064-J3.13, VL065-J3.5, the R3 necks). Own width:
  +2V8 (R7 / R6 / C5 / U6.A2 / VL028) 5.2, the same as F.Cu's VDD links. GND pieces that read as plain traces (thin,
  tighter to their neighbours than pour fill could be) are tracks ending ~3 mil inside the pour: TBW031 / 033-039,
  TBM021 (`loose` until the zones).
- Four independent area reviews (`pcb/Nano_PCB5070_REV_8/reviews/step5_B.Cu_<area>_review1.md`, photos and drawing only, ~3500 cuts): no
  missing or extra trace, every width class right; median offsets 0.09-0.3. Adopted after re-measuring: TBM001 (RESET_N)
  bulges round VU059's ring and has a real hump at x ~244 (found by two reviewers; drawn 25.7 / 37.7 deg as on the
  photo); TBM019 leaves VL036 at ~30 deg; TBW016 horizontal at U4.1's height; TBS014's corner is a 45-deg chamfer;
  TBS013 turns 45 deg into VL076's ring. +2V8 one width 5.2. Kept as drawn for step 6 to decide: TBW032 (the 6.6 GND band
  to VL003, maybe pour fill), TBW040 / TBW041 (maybe relief spokes).
- **Outer rings are cut back flat** beside close other-net tracks on B.Cu too, systematically: 7.0-7.35 from the centre
  instead of 7.91 (south: all 11 such vias), 0.5-1.45 small elsewhere (VU007, VU068, VL007, VL025, VL036, VL029, VU013,
  VL068, VU074, VL003 ...). So photo gaps read 4.7-5.5 where the round rings give 3.8-4.5: most of the trace-to-ring DRC
  errors on F.Cu / B.Cu come from the round rings, not the tracks. Rounded land corners: R25.2 (r ~4), C19.1 (r ~2.5),
  U5 / C3; U5.1's land ~0.5 low; J3.22's land ~1 longer at the bottom. All for step 8 (how to model the ring flats: a
  question for the user there, like the inner pads).
- For step 6 (zones): the pours g01 / g02 / g03 with their thin pieces (the neck from the VU045 / VU046 island down to
  VU061, ~3 wide: the island's only join; the top-band fingers x 210 / 247 / 282; the band y 404-411; the band y ~337-341
  and the finger under R7.2; the trunk x 184-194), g20 / g21 (islands round U5.4 and VU045 / VU046), the relief spokes
  listed in the reviews, the floating islands x 222-258 and x 333-356 (y ~770-884) between the P1 feeds.
- Result (shared build): readback 0 differences; trackcheck B.Cu 67 groups joined, pours g01 / g02 / g03 open, g20 / g21
  not drawn, 0 extra joins, 5 loose (the GND pieces above); F.Cu / In2 / In3 unchanged. DRC: 75 B.Cu track clearance
  pairs drawn 3.33-4.98 (photo gaps measured by the reviewers: trace-trace within ~0.4, trace-ring / land-corner wider on
  the photo), for step 8; track_dangling 16 (the GND pieces, T2018, TFE041 / TFE042).
- **For the zones step:** the 20 pad zones (d 18.2, clearance = the photo gap; VU035's S side faces the GND pour, 4.9);
  In2 pours g01 / g18-g22 (incl. the x+y ~1052 strip; doubtful: the strip at y ~415.9 in VL005's island, the necks at x
  ~467, the pour only 4.5 from VU035's pad); In3 pours g16-g18 and a floating pour strip between J3_20 and J3_16 (r3 D2,
  no via); VU045 is a bare barrel on In2.

### Step 6 method (zones; user's choices 2026-11-24)

- **Order (as recommended): survey, pilot, pours.** 6a: two surveyors measure Nano_PCB5070_REV_8's own pour rules (outer F.Cu / B.Cu,
  inner In1-In4: clearance per object type, anti-pads, reliefs, edge pull-back, narrowest necks, free edges, islands,
  places one rule cannot reproduce; board Mosaic_PCB604_REV_B's values are not used) -> `pcb/Nano_PCB5070_REV_8/reviews/step6a_pour_survey_{outer,inner}.md`;
  the orchestrator decides `pcb/Nano_PCB5070_REV_8/decisions/rules.yaml`. 6b: pilot on the In1 / In4 planes. It settles two build
  questions new on Nano_PCB5070_REV_8: the plane reliefs (a joined via has a copper disc d ~24 inside a relief ring to d ~40 with four
  diagonal spokes ~7.8, step 5a; Mosaic_PCB604_REV_B's plane vias joined solid), and the pad zones' own clearance against the zone-only
  pour rules. 6c: the F.Cu / B.Cu / In2 / In3 pours in parallel, one drafter per layer (the In2 / In3 drafters also
  draw the 20 pad zones), then one independent reviewer per layer. A commit and a check-in after the pilot and after
  the pours.
- **Method as on Mosaic_PCB604_REV_B** (docs/DRAFTING.md "Drafting zones"): outline + measured rules, joins as on the photo, report-only
  `zonecheck.py`.
- **Floating copper islands (user): no-net zones** outlined to the photo, kept although unconnected (island removal
  off): F.Cu / B.Cu x 222-258 and x 333-356 (y ~770-884, between the P1 feeds), the In3 strip between the J3_20 /
  J3_16 traces, and any further island the survey finds.
- **Edge pull-back (user): one value per class** (pours, planes) on every side and corner, from the survey's means, as
  Mosaic_PCB604_REV_B's final drawing; a clearly designed difference found by the survey goes to the user. **Superseded after the survey
  (user 2026-11-24): per segment as measured** (6a results).
- **The step-5 GND tracks (user, after crops `work/Nano_PCB5070_REV_8/views/gnd_tracks/`): per the orchestrator's reading** (corrected by
  the survey's measurements, 6a results: most strips are track-like and stay tracks under the rule below). Pour-fill
  strips (equal gaps on both sides, edges following the clearance cut-outs of other-net items) become zone fill and
  their tracks are removed: TFE041 / TFE042 (F.Cu chain of diamonds along x 388: diamonds between four balls, necks
  between two, every edge ~5.5 from the balls), TBW031, TBW032 (equal 7.7 gaps, width 6.6: no class), TBW033-TBW039.
  TBW040 / TBW041 are thermal spokes (U4.6's N spoke; R1.1's S spoke, which lands on VL059): joins of those pads.
  T2018 (In2: gaps 5.2 / 7.7, unequal: a trace) and TBM021 (its lower edge runs straight along bare laminate, not a
  clearance) stay tracks. Where Nano_PCB5070_REV_8's rule would drop a strip the photo has (a join breaking), the drafter keeps a track
  there with a note; the reviewer checks every piece.
- **Pad zones** (the user's step-5 choice): a round d 18.2 zone of the via's net on each trimmed inner pad's layer, its
  own clearance = the photo's gap (in the via's note), so KiCad's fill trims it as the fab did.

### Step 6a results: Nano_PCB5070_REV_8's pour rules (2026-11-24)

- Two surveyors (`pcb/Nano_PCB5070_REV_8/reviews/step6a_pour_survey_outer.md` `dzo`, `_inner.md` `dzi`; ~700 measurements at chosen points,
  board Mosaic_PCB604_REV_B's files not opened). Orchestrator re-measured 3 spots (TBW036 gaps 5.49 / 6.33, TFE041 neck 5.69 / 5.59,
  TBW032 7.66 / 7.43: identical).
- **Decided (orchestrator), `pcb/Nano_PCB5070_REV_8/decisions/rules.yaml`** (custom rules, zones only): F.Cu / B.Cu pour to lands / balls /
  fingers / tracks **7.7**, to via rings **8.8**; In2 / In3 pour to via pads **7.45**, to tracks **7.3**, un-padded vias
  anti-pad d 25.45 (hole clearance **9.85**); In1 / In4 anti-pads d 24.4 (hole clearance **9.3**). Drawn per element
  (not rules): F.Cu / B.Cu pad reliefs gap **9.0**, spokes **6.0** at 0 / 90 deg (1-4 per pad, missing where blocked:
  survey lists); GND vias in the pours **solid** (VL059 spokes on F.Cu / B.Cu); **plane reliefs** In1 / In4: copper
  disc d **23.5** centred on the via, relief gap **8.45** (ring d 40.4), four spokes **7.35** at exactly 45 / 135 / 225 /
  315 deg (exceptions per via in the survey); In4 split gap **8.5** (0 / 45 / 90 pieces, one 45-deg chamfer legs ~9 at
  (506, 310.6)); minimum widths pours 2.5 (narrowest fill 2.6-2.7), planes 2.5 (webs 5.2-5.6). In1 / In4 reading offset
  -0.5 (provisional; In1 may read 0.3 wider than In4).
- **The step-5 GND strips: the survey overturned the orchestrator's crop reading.** The pour keeps 7.6-7.9 from
  other-net copper everywhere; TBW031, TBW033-TBW039, TBM021, the necks of TFE041 / TFE042, the B.Cu top-band fingers x
  247 / 282, the strip on U1.1's top, and on F.Cu the right-edge strip (VU029 4.0), the diagonal neck (572, 128), the
  line above VU055 and the J1.2-J1.5 strips are 2.7-4.0 wide with only 4.0-6.3 gaps on both sides: thin GND traces
  with the original's track spacing, joined by the pour. By the user's rule (a strip the zone rules cannot make stays /
  becomes a track) they are tracks; the pour fill makes TBW032 (7.4-7.7 gaps), the B.Cu trunk x 184-194, the TFE041 /
  TFE042 diamonds (7.2-8.5 to the balls) and the F.Cu cap-column / C9 / C10 / L2 strips. The F.Cu right-edge strip and
  diagonal neck are the F.Cu top-right GND corner's only joins: tracks are needed there. In2: both R4 necks (3.6-4.9
  wide, 5.3-6.2 gaps) are track-like too.
- **Edge pull-back (user 2026-11-24, after the survey): per segment as measured**, not one value per class: the same
  segments differ on every layer of a class (pours: top / left / right 9.4-11.0, chamfer 13.4-13.8, notch sides 11.5-11.8
  / 14.1-14.3, steps 12.1-13.0, tongue left 8.7-9.2 / right 11.1-11.6; shoulder corners the pour's own fillets r 14-16;
  planes 16.9 on the body sides, chamfer 20.1-22.3, tongue ~20.5). Traced per segment, straight pieces parallel to the
  outline, own arcs where the copper's arcs are not concentric with the outline's.
- **Outline re-check (user's choice: re-check, adopt if the edge shows it):** the top-right corner stays r 72 (the
  copper arcs share a centre (562.4, 75.8) as with a tangent r 76 corner, but 15 F.Mask edge points fit the drawn r 72
  within rms 0.66 and lie 1-2 outside r 76); **the tongue dent is real and now drawn** (`outline.yaml` E_dent_l /
  E_dent_r): the board edge itself steps in on both sides between y 884 and 908 (F.Cu left 3.5, right ~2, In4 right ~3)
  -> a shallow arc 3.0 deep on each side (r 25.5), symmetric.
- **Tools (orchestrator, tested):** via joins take `disc` (the relief starts at the zone's copper disc, d 23.5, not at
  the via pad: test build on VU001 In1 matches the photo); KiCad 10 applies a zone's own `clearance` only where no
  custom rule matches (the pour rules win: tested 7.3 vs 4.0), and **a later custom rule wins**: a pad zone's clearance
  goes into `rules.yaml` after the pour rules as `A.Name == '<zone id>'` (tested: 4.0 then applies; `A.NetName` works
  too, `A.Zone_Name` does not). The pour-to-pad-zone gap needs its own rule (zone-zone; for the In2 / In3 drafters).

### Step 6b results: the plane pilot In1 / In4 (2026-11-24)

- Drafter `dzp` (`pcb/Nano_PCB5070_REV_8/reviews/step6_planes_draft_dzp.md`): `pcb/Nano_PCB5070_REV_8/decisions/zones/planes.yaml` (ZP01 In1 GND; ZP02-ZP04 In4 VDD /
  +2V8 / VIN_LDO, `min_width` 2.5), `joins/planes.yaml` (JP001-JP061: In1 39, In4 22 joined vias; all `spokes`, disc 23.5,
  gap 8.45; 51 standard (4 diagonal spokes 7.35), exceptions as on the photo: VU038 / VU061 / VU073 / VU052 a spoke
  missing, VU074 two spokes, VL007 three narrower spokes, VU057 / VU058 and VL059 / VL061 solid copper between the pair
  (the last pair missed by the survey)). Edges traced per outline segment (the user's choice), each corner the copper's
  own arc (In1 / In4 top-right r 56.9 / 60.5 about their own centres; In1's tongue dent its own ~4-deep arc; In4's right
  tongue side no dent). In4 split: 21 straight pieces (0 / 45 / 90) + the 45-degree chamfer (legs 9.06), gap 7.93 raw
  (n 119) -> 8.5 drawn. In1's left column reads +0.68 in x (local photo registration): applied to its left edge.
- Independent review `rdp` (`pcb/Nano_PCB5070_REV_8/reviews/step6_planes_review1.md`, photos and drawing only): **every via joined / isolated
  as on the photo on both layers**; edges within ~0.5 except the findings. Adopted after re-measuring (the drafter
  re-measured and applied each): W1 In4's left edge bends in (up to ~4 at y 228-366, a round r 77.75 into the chamfer:
  traced), W2 In1's left edge top (y < 235) traced, W3 VU061's In1 relief, W4 the VL066 / VL070 neck (a zone hole on each
  layer), W5 the split narrower left of the T (upper edge 679.1 for x 143.5-160.6), W6 In4's right edge below VL031 (two
  steps). Not changed: D1-D4 (registration, scratches, VU074's SE spoke ~1.45 narrower).
- Tools on the way: `disc` for via joins; zonecheck: Nano_PCB5070_REV_8's reading offsets and outline end points snapped within 0.01 (Nano_PCB5070_REV_8's
  ends missed by ~0.001); the tongue-dent arcs got exact angles.
- Result (shared build): readback 0 differences; trackcheck In1 1 / 1, In4 3 / 3 joined, 0 open / extra / loose; DRC 500
  (clearance 467 as before, edge 4 = P1's end pads, track_dangling 16, via_dangling 54 -> 13), nothing on a zone; zonecheck
  In4 rest <= 19 mil^2 (~1.5 thick), In1's largest blobs are the light band along the board edge inside the pull-back (the
  review: photo effect, no copper texture).
- For 6c: rules can also live in `pcb/Nano_PCB5070_REV_8/decisions/rules/<file>.yaml`, loaded after `rules.yaml` in file-name order (later
  rules win in KiCad): the In2 / In3 drafters own `rules/in2.yaml` / `rules/in3.yaml` for their pad zones.

### Step 6c results: the pours on F.Cu / B.Cu / In2 / In3 (drafts, 2026-11-24)

- Four drafters in parallel (reports `pcb/Nano_PCB5070_REV_8/reviews/step6_<layer>_pours_draft_<id>.md`): F.Cu `dzf` (zones/fcu.yaml 3, joins 39,
  tracks/F.Cu/gnd6.yaml 14, rules/fcu.yaml 1), B.Cu `dzb` (zones 6, joins 11, gnd6 20, rules 2; TBW032 / TBW040 / TBW041
  deleted: TBW032 now pour fill, the other two U4.6 / R1.1 spoke joins), In2 `dz2` (zones 19: the pour, the floating
  island, 17 pad zones; rules 20; gnd6 6), In3 `dz3` (zones 20: the pour, 2 floating islands (one new: x 328-372, y
  338-450, missed by the survey and both readings), 17 pad zones; rules 18; gnd6 4). Pull-back per segment (survey
  confirmed within ~0.4; bends traced); corners the copper's own arcs; pad reliefs 9.0 / 6.0 with per-pad spoke lists;
  closed rings where the photo shows bare laminate round a GND via (F.Cu BGA field, B.Cu VU003 / VU024 / VL043).
- **Trimmed GND-via pads** (found by dz2 / dz3: GND vias the pours now join show their trimmed inner pads): 14 vias get
  `dia_layers` (orchestrator, from the drafters' radial cuts: In2 VU001 14.6, VU027 15.6, VU038 15.0, VU061 15.5, VL009 15.2,
  VL043 15.5; In3 VL005 14.6, VL007 16.3, VL012 15.9, VL052 15.0, VL059 15.4, VU065 16.1, VU067 15.4, VU073 14.9) plus GND pad
  zones with named rules, as the user chose for trimmed pads in step 5. With them the drafts' pad-to-track errors (2.65-3.5)
  are gone; the inner pairs left are 4.05-4.95 (the original's spacing, step 8).
- `join: none` on a pad keeps the fill touching it (same net, no rule applies): the drafters use `join: spokes` with no
  spokes and a gap for a closed relief ring (the documented mechanism; no tool change).
- Shared build (commit 3572383): readback 0 differences; **DRC 0 unconnected**; trackcheck F.Cu 108, In1 1, In2 22, In3 18,
  In4 3, B.Cu 72 groups joined, 0 open, 0 extra joins (loose = the floating islands only); no DRC error on a zone; clearance
  467 -> 494 (the GND vias' inner pads now present, the new GND strips: the original's tight spacing, step 8);
  starved_thermal 2 (J3.17 / J3.24: one spoke each, as on the photo); isolated_copper 6 (the no-net islands).
- **Four independent reviews** (`pcb/Nano_PCB5070_REV_8/reviews/step6_<layer>_pours_review1.md`, photos and drawing only): **connectivity right on
  every layer**; edges within ~0.5 everywhere. Adopted after re-measuring (the drafters re-measured and applied each):
  F.Cu W1-W3 (U3.8's relief pockets box-shaped (outer edge 262.4 / 261.0, drawn 258.7): U3.8 / U3.4 solid with traced holes;
  the A4 notch line); B.Cu W1 (U5.4's relief pocket closes at y ~151, drawn 156.35), W2 (U1.5 has no spoke: a 9.6 gap on
  the photo; joined only through its neck to U1.2), W4 (the straight pour edge above U4.4-U4.6), W5 (slivers by VL066), W6
  / W7 (TBM021 extended to x 369.5; TBW015's corner chamfered); In2 W1 / W2 (two necks as GND tracks TGI2007 / TGI2008), W3
  (the tongue tip's pour corner r 4.5); In3 W1 (two bare gaps between via clearances: zone holes). Not changed: fill tips /
  overshoots <= ~2.5 (zoom-level), and **strips below the board's 3.5 minimum track width** (In2 right of VL022 2.2-2.9, In3
  two necks 2.3-2.95, B.Cu under R4.2 2.4-2.9; none joins anything): noted.
- **The tongue tip's corners (orchestrator, 2026-11-24):** the outline keeps step 2's r 22: on In3 the photo's own edge
  against the black cut-out follows the drawn r 22 arc within ~1 mil (crop `work/Nano_PCB5070_REV_8/views/orch/tip_corner.png`). The
  original's pours have a nearly square corner there, ~5 from the board edge on the diagonal (sides 8-10), so KiCad's
  7.87 board-edge clearance rounds the fill off by a few mil^2 (In2 9.9 mil^2): a step-8 item (edge clearance), like P1's
  end pads.
- Result (shared build, commit f59ed13): readback 0 differences; **DRC 0 unconnected**; trackcheck F.Cu 108, In1 1, In2 22,
  In3 18, In4 3, B.Cu 72 joined, 0 open, 0 extra joins (loose: the 5 floating islands only); no DRC error on a zone;
  clearance 494 (the original's tight spacing: step 8), starved_thermal 2 (J3.17 / J3.24: one spoke each, as on the
  photo), isolated_copper 6 (the islands), track_dangling 4 (dead ends on the photo), copper_edge 4 (P1's end pads).
- For step 8 (from the 6c reviews): P1.S4's drawn land runs past the photo (x 162.9 / y 946 vs 167 / 938.9), P1.S3 / S1 / S2
  bottoms; U2.H1's neck (~2 NE); U3.8 / U3.1 / U3.4 lands narrower / offset; U4.7's land corner near (110, 695), U4.6 right,
  U5.5 right end, R3 land ends, FB3.2 left, C25.2 right; the FB3.1 -> VL072 VIN link a broad neck (track / teardrop);
  T2007/6's last ~8 before VL056 bends ~2.5 (scratch); the step-5 trace-to-via joints at VL048 / VL022 / VL062 / VL019
  1.5-3 off (In3); VU026's ring ~1.5 off its hole.

### Step 7 method (silkscreen and mask; user's choices 2026-11-24, all as recommended)

The user looked at crops of the two mask photos first (top vias, bottom fab marks).

- **Order (like Mosaic_PCB604_REV_B, plus a survey check-in):** the orchestrator registers the F.Mask / B.Mask photos on the vias
  (`frame.yaml layers:`). Then one survey per side, from the photos only: mask openings per land type, which vias are
  open, special openings, silk inventory, text and line sizes, the fab's mask / silk shift. **Check-in with the user
  on the surveys' findings (crops) before the drafting.** Then one drafter per side in parallel (mask and silk of
  that side), independent reviewers, and the `maskcheck.py` compare.
- **Mask openings:** **per land type, centred** (as on Mosaic_PCB604_REV_B). Each land type gets its own measured expansion; the fab's
  mask misregistration is measured (`frame.yaml fab_shift`) but not drawn. Special openings as the photo shows: the
  finger field is one shared opening (on both sides the mask stops in a straight line above P1's fingers).
- **Vias: as the photo shows.** On the top the vias in U2's ball field look covered (dark, holes filled), the others
  show copper-coloured rings (openings?). The top survey classes every via, covered or open, and measures the
  openings; unclear ones go to the user on crops after the survey. The bottom gets the same treatment (it looks all
  covered).
- **Silk (like Mosaic_PCB604_REV_B):** KiCad's stroke font at measured sizes (drawn = printed ink minus the printing spread; KiCad
  caps a stroke at 25 % of the text size). Designators are the parts' own reference texts (`labels/<area>.yaml`;
  `hide: true` where none is printed). Part marks (body outlines, pin-1 dots) are footprint graphics. The user's
  notes photos help to read worn text. The top text "PCB5070 REV8" is the designer's: silk.
- **The bottom's fab marks** ("2433", likely a date code; "XY-M4" with a triangle; "94V-0" with the UL recognition
  logo): **drawn as the photo shows on B.Fab, not printed.** They belong to the original fab's UL file and
  production; a new fab adds its own UL mark and date code, and the step 9 fab notes say where.

### Step 7a results (2026-11-25)

- **Mask photo registration** (orchestrator, `frame.yaml layers: F.Mask / B.Mask`): degree-2 fields fitted on the
  vias seen on each mask photo. Each fit uses the drill holes (at that side's copper hole-to-ring offset from step 4a)
  and the via rings (open copper rings or rings seen through the mask).
  - F.Mask: 93 holes + 45 rings, rms 0.35, leave-one-out 0.37; the photo was nearly aligned already (field <= 1.9).
  - B.Mask: 105 holes + 24 rings, rms 0.50, leave-one-out 0.52. The field (B.Cu's own plus the mask photo's) reaches
    ~4 mil inside the board.
  - **Check on the lands seen in their openings** (the silver finish is the copper itself, so the fab's mask shift
    does not enter): F.Mask 169 lands at median (+0.02, -0.06) from the drawn lands, rms 0.52. B.Mask 107 lands at
    median (-0.10, +0.02), rms 0.62 (2.46 without the field). P1's fingers in the tongue, where no via is, are within
    0.5. A free hole offset fits the vias slightly better but puts the lands (-0.25, -0.55) off, so it was not taken.
- **Surveys** (`pcb/Nano_PCB5070_REV_8/reviews/step7a_survey_top.md` by `dmt`, `step7a_survey_bottom.md` by `dmb`, photos only). Every
  land has its own opening; no shared openings, no mask-defined lands except U1; the mask runs to the board edge.
  - **P1's fingers have separate openings** with webs of 2.3-3.6 between them, not one shared window (corrects the
    method's first impression). The openings run ~3.1 above and ~3.3-3.7 below the short fingers, and a mask strip
    covers the tongue tip below them. The long pads' openings (S1-S4, A1 / A12, B1 / B12) run out to the tip, and S1-S4's
    also out over the tongue's sides.
  - On the bottom, land openings next to a covered via are trimmed round it (13 lands, e.g. C24.2 round VU004).
  - Silk: top designators ink ~32 tall, stroke ~5.0; bottom ~27.6, stroke ~5.9 (both in the original's own rounded
    font). Top board text "PCB5070" / "REV8" (two lines, ink ~35). Marks: the U2 body outline, U2's pin-1 dot, a
    large pin-1 blob at U7 (top); U6's body box, U5's pin-1 dot (bottom). J1 has no designator; P1's is printed on
    the bottom although P1 is a top part. The bottom's fab marks were measured for B.Fab.
- **The user looked at crops (2026-11-25) and decided:**
  - **The vias are tented on both sides** (`board.yaml via_tent: both`; five at their own lands open on the top, below). A photo of another sample of this board with
    intact mask (`uploads\aligned\pcb4\front` / `back`, 2026-10-14) shows every via covered. So the copper-coloured top
    rings (58), VU035's part opening and VU005's bare half are mask defects of the delayered sample.
  - **Land openings that reach onto a covered via are trimmed round it** (the user, after an explanation; asked about
    18 places, the 13 the survey found and the 5 KiCad flags as other-net mask bridges: U5.3 / U5.6 / U5.7 vs VU025 /
    VU035 / VU038, X1.4 vs VL001 / VL002). Checked afterwards on 1Top / 2Bottom and the intact pcb4 photos: it is the
    original fab's rule on **both sides** (U2.G5's opening has a bite round VU061, J1.7's round VL044, the C8-C27 column
    round their vias), so it is drawn as a rule (`board.yaml mask_via_trim`, new tool feature): every land opening is
    cut back by a circle round each tented via, radius **8.1 on the top, 8.7 on the bottom** (where the silver starts
    round the covered vias: medians of 37 / 24 profiles, ring r 7.91). **55 lands** are trimmed (the build lists them).
    Exceptions as the photos show: a via in its land (VU016 in U5.5) is inside the land's opening; five vias at their
    own lands are **open on the top** (VU065 C22.2, VU073 C9.2, VL007 C10.2, VL036 L2.1, VL041 U3.5: the land's opening
    bulges round the via on 1Top and pcb4; vias.yaml `tent: back`), their bulge r ~8.5 = ring + the board's
    `mask_expansion` 0.6 (which applies to nothing else). KiCad's DRC grows mask graphics by that 0.6 and reports one
    false bridge (X1.4 vs VL002); the Gerber plots the trimmed openings exactly (checked).
  - **FB3's designator is "FB3"**, printed normally (the survey read an "L": a via sits in the F). The pcb4 back photo
    shows it right-reading from the bottom.
  - **FB6 is renamed FB5** (the printed designator, clear on the pcb4 front photo; on 1Top the last character is lost
    round VL028; the user's part list said FB6). Decision files, nets, joins, tracks and the step-4 readings updated.
  - **The blob next to U7 is a silk pin-1 dot** (U7's footprint).
- **Orchestrator's decisions** (from the surveys):
  - **Mask expansion per land type and side** (one value per type, x / y mean; footprint `mask:`, part `mask:` where
    one land type sits on both sides): top 0402 P39 3.0, P36 2.75, P34 2.9 (FB1 FB2 FB4 FB5), L2 / L5 2.7, X1 3.0, L8
    3.0, U3 2.8, U7 2.0, J1 3.15 (J1.1 2.6), **U2 1.68** (round openings d 20.16 = 0.512 mm); bottom P39 2.35, P36
    2.5, FB3 2.2, U5 2.35, R3 2.2, U4 pins 2.05, U4's exposed pad 1.75 (its land shortened to 63.5: the copper runs
    on into the pour, the opening is 67 x 43.5), J3 2.0, U6 1.4, **U1 -1.6 (pins) / -1.3 (diamond): mask-defined**
    (the silver is smaller than the copper on every side). P1's fingers: pad-level x expansion (row B 2.0, row A
    1.65); their y extents and the long pads' runs to the edge as mask graphics. The top openings are ~0.6 larger
    than the bottom ones on the same 0402 types, and ~0.5 taller than wide on most types (KiCad has one value per
    pad: the mean is drawn). `tools/draw.py`: a part's own `mask` overrides its footprint's (new).
  - **Fab registration** (`frame.yaml fab_shift`, not drawn): mask top (+0.35, -0.35), bottom (-0.57, -0.21); silk
    top (-1.7, +1.8) from the U2 body outline's centre (x uncertain +-1.5: the outline is 351.4 x 353.5, not
    square), bottom (-0.36, +0.6) from U6's box. Both sides' silk positions are corrected by it (Mosaic_PCB604_REV_B: top only, the
    bottom had no reference).
  - **Text classes** (KiCad stroke font; ink = h + t, drawn = ink - 0.5; t <= 25 % of h): top designators h 27, t 4.5;
    bottom designators h 21.75, t 5.4 (R9 smaller: h ~13.4, t 3.35); top board text h ~29.5, t ~5; widths per text
    from the printed string length (the original's letters advance differently from KiCad's). Lines: U2 outline w 5
    (measured size, not 9.0 mm), U6 box w 5.4; dots d = ink - 0.5 (U2 ~9.5, U7 ~19, U5 ~10.9).
  - **The bottom's fab marks on B.Fab** (the user's choice): "2433", "XY-M4" + the filled triangle and dot, "94V-0"
    + the UL logo (filled outline), mirrored, measured by the survey.
  - `maskcheck.py` colour classes per mask photo from `frame.yaml maskcheck:` (new; Nano_PCB5070_REV_8: white = S <= 75, or S <= 98
    with h >= 75; Mosaic_PCB604_REV_B keeps 55 / 130 / 75).
- **Step 7b drafts** (2026-11-25; reports `pcb/Nano_PCB5070_REV_8/reviews/step7_top_draft_d7t.md` / `step7_bottom_draft_d7b.md`):
  - Top (`d7t`): `labels/top.yaml` 26 (J1 hidden; C26 / C27 / C13 rot 270, C4 / C1 / C22 / C9 / C10 rot 90, read on pcb4);
    `graphics/silk_top.yaml` "PCB5070" / "REV8" (h 26.5, t 6: the printed height is 33.0-33.5, not the survey's 35)
    and a short vertical line below C13 (printed on both samples; maybe U3's pin-1 bar); `graphics/mask_top.yaml`
    P1's row-B finger openings; U2's outline (351.7 x 353.4, w 5, centred) and pin-1 dot (d 12.45), U7's pin-1 dot (d
    19.8). Ink measured on the blue channel (the grey one catches only the bright rims).
  - Bottom (`d7b`): `labels/bottom.yaml` 28 (with P1 on B.SilkS; R25 / R7 rot 90, U4 / FB3 rot 270; R9 h 13.1);
    `graphics/mask_bottom.yaml` P1's row-A finger openings (S1 / S2 / A1 / A12 out to the edge and sides);
    `graphics/fab_bottom.yaml` the fab's marks on B.Fab; U6's box (w 5.4, centred within 0.05) and U5's dot (d 10.9).
  - Every drawn text is fitted to its printed ink box (position and length; KiCad's letter shapes differ).
  - Shared build: readback 0 differences, DRC 0 unconnected; new: text_height 55 (KiCad's 0.8 mm default vs the
    original's ~0.55-0.69 mm: step 8, as on Mosaic_PCB604_REV_B), silk_overlap 2. maskcheck top WHITE 27.6k / OPEN+ 1.7k / SILK+ 4.6k mil^2,
    bottom 39.6k (7.8k of it the B.Fab marks) / 1.0k / 3.1k.
- **Step 7c reviews** (`pcb/Nano_PCB5070_REV_8/reviews/step7_top_review1.md` by `r7t`, `step7_bottom_review1.md` by `r7b`, photos and drawing
  only): every designator present with the right string, side, direction and mirroring; the land openings within ~0.5
  of their types; **the trims right everywhere** (40+ places on the top, 22 trimmed lands and 5 near-misses on the
  bottom: the photo trims where the drawing does and nowhere else); P1's finger openings right. Adopted after
  re-measuring (the drafters re-measured and applied each):
  - Top W1: the five open vias at their lands have openings **smaller than the ring** (silver ends at r ~5.6; pcb4 r
    5-6): `board.yaml mask_expansion` -2.3 (only they use it), was 0.6. With it KiCad's false mask bridge is gone too.
  - Top W2: R2 1.3 lower (its bottom had been taken at VL027's ring). New: **a heart-shaped mask opening** over the GND
    pour at the top edge (~297-306, 11-24), identical on pcb4: a designed opening (GMT15; removed at the user's
    step-8 review, 2026-11-25).
  - Bottom W1: R9 is ~0.74 of the others (ink ~20.5; its faint ink had been read at the 190 level): h 16, t 4. W2: C12's
    left end (a trace's shine had been taken for the 2's hook). W3: **U6's pin-1 triangle** (in its box's A1 corner, on
    both samples). W4: **U5.3's opening runs out onto its trace** (finish on both samples): GMB15.
  - Not changed: C3.1's stub (open on pcb4, but Nano_PCB5070_REV_8's own photo shows mask there: doubtful), R5's height (normal on
    pcb4), J1's opening scatter, font spacing, worn texts, U1's pins (-1.2 vs -1.6, within the noise).
- **Result (step 7 done):** readback 0 differences; DRC 0 unconnected; 567 items: the step 6 ones (clearance 494,
  copper_edge 4, starved_thermal 2, isolated_copper 6, track_dangling 4) plus text_height 55 (KiCad's 0.8 mm default
  vs the original's ~0.55-0.69 mm) and silk_overlap 2: step 8. maskcheck top WHITE 27.5k / OPEN+ 1.7k / SILK+ 4.6k
  mil^2, bottom 39.6k (7.8k the B.Fab marks) / 1.0k / 3.1k: ink spread, letter shapes, shine, stains, mask defects.
- Reading aid: the pcb4 photos show the silk intact (U3 and L5 legible, the rotated 0402 labels' directions). They
  are not registered (~3.16 px/mil): front px ~ (138 + 3.16 x, 99 + 3.16 y); back (as seen from the bottom) px ~
  (2176 - 3.16 x, 99 + 3.16 y), +-10 mil. Texts only, like the notes photos.

### Step 8 method (DRC to zero; user's choices 2026-11-25)

- Start: DRC 567 items, 0 unconnected: clearance 494 (against KiCad's default 5 mil: Nano_PCB5070_REV_8 had no clearance rule; closest
  drawn trace-to-trace 4.15, 268 below 4.5, 26 below 0.1 mm, every one at a via ring or a land corner: U5 / X1 corners,
  U2 balls, rings the original cuts back flat), text_height 55, isolated_copper 6, copper_edge 4 (P1's end pads),
  track_dangling 4, starved_thermal 2, silk_overlap 2.
- **Clearance 0.1 mm (3.94 mil), the original's** (user; Mosaic_PCB604_REV_B has 5 mil): the board's net class clearance. The spots below
  it are fixed by the land and ring corrections first, then by moves of <= ~0.65 mil each (as on Mosaic_PCB604_REV_B); a spot that needs
  more goes to the user.
- **Ring flats as the inner pads** (user: the step-5 choice, now on F.Cu / B.Cu): a via whose outer ring the original
  cuts back flat beside close copper gets a smaller round ring on that layer (`dia_layers`, 2 x the smallest flat edge)
  plus a pad zone of its net (d 15.82) with its own clearance = the photo gap, so the fill makes the flat.
- **Board-edge clearance 5 mil, the original's smallest** (user): P1's end pads sit 5.4-7.4 from the tongue's edge, the
  pours at the tongue tip ~5 on the diagonal; the fill then follows the drawn outlines there.
- **Lands first** (as Mosaic_PCB604_REV_B): every flagged land re-measured (a drafter, then an independent reviewer): the lists in
  "Step 5 batch 2 / 3", "Step 6c" and "Step 7c" results.
- **Silk text rule as Mosaic_PCB604_REV_B** (user): the board's minimum text height and stroke at the original's smallest sizes (R9: h
  16, t 4); the texts stay as printed.
- **Documented exceptions** for what the original has (as Mosaic_PCB604_REV_B): the 6 no-net islands, the 4 dead ends, J3.17 / J3.24's
  single spokes, the 2 silk overlaps as printed (C13's designator vs the line below it, U6's vs its box).
- **The three thin GND strips drawn** (user): In2 right of VL022 (2.2-2.9 wide), In3's two necks (2.3-2.95), B.Cu under
  R4.2 (2.4-2.9): GND tracks of their measured width with a documented track-width exception (min_track 3.5).
- **Teardrops fitted to Nano_PCB5070_REV_8's own flares** (user, as Mosaic_PCB604_REV_B's step 9) and **3D models as on Mosaic_PCB604_REV_B** (user: KiCad's exact model, else
  the manufacturer's; Mosaic_PCB604_REV_B's models reused where Nano_PCB5070_REV_8 has the same part): in step 8, before the user's look.
- Order (orchestrator): 8a rules and exceptions (orchestrator: clearance, edge, hole-to-hole and text from the drawn
  minimums, exclusions), so the drafts see only the real findings; 8b lands, ring flats and the thin strips (two drafters
  in parallel, then two independent reviewers); 8c the remaining clearance spots; 8d teardrops and 3D models; then DRC
  at zero and the user's own review in KiCad.

### Step 8a results: rules and exceptions (orchestrator, 2026-11-25)

- **Rules** (`board.yaml rules`, from the drawn minimums: a DRC test build with large limits plus the zone outlines
  measured against the board outline): clearance **0.1 mm** (net class too); `edge_clearance` **4** (the closest drawn
  copper is In3's pour at the tongue tip's left corner, 4.03; In2 6.09 there. The user chose "5 mil, the original's
  smallest" on my estimate of ~5; the measured smallest is 4.03, so 4); `hole_to_hole` **13** (VU057 / VU058 13.32);
  `hole_clearance` **7.5** (VU038's In2 pad zone vs VU035's hole 7.79); text **16 / 4** (R9; fab note: silk strokes
  0.10-0.15 mm). Edge and hole clearance stay provisional until 8b: P1.S1 / S4 come 3.58 from the tip's left arc (lands
  the 6c reviews found drawn past the photo), and U5's square-drawn corners come 7.1-7.24 from via holes.
- **Exceptions:** `exclusions.yaml` EXD01-EXD12 cover the 6 no-net islands (isolated_copper), the 4 GND dead ends
  (track_dangling) and J3.17 / J3.24's single spokes (starved_thermal). `rules.yaml` has `silk_C13_line` (the line
  below C13 hangs from its "3") and `silk_U6_box` (U6's letters merge with its box), both severity ignore.
- **Tools:** an exclusion can now name a track segment, a zone, or a pad with its zone. `tools/kicad_markers.py`
  reads the uuids and marker positions from the filled board, and the exclusions are written after the fill. KiCad 10
  keys a starved-thermal marker with its layer as a 6th field (found by testing key variants on the built board). Mosaic_PCB604_REV_B's
  build is unchanged: DRC 0 with its 2 exclusions.
- **Result:** DRC 567 -> **32**, 0 unconnected, 12 excluded as decided, readback 0 differences, trackcheck unchanged
  (F.Cu 108, In1 1, In2 22, In3 18, In4 3, B.Cu 72 joined; loose only the islands). The text_height and silk_overlap
  findings are gone. Left, all at lands or via rings, for 8b:
  - clearance 24 (2.08-3.91): U5.3 / U5.6 / U5.7 / U5.8, X1.4, R3.5, U2's C4 / C5 / G6 / E5 / J9 / J5 / E3 balls, J3.22,
    L2.2, R6.2, C19.1, U3.4 and C23.1, against vias and traces;
  - copper_edge 2 (P1.S1 / S4);
  - hole_clearance 3 pairs (U5.3 / U5.6 / U5.7 vs via holes, 7.1-7.24).

### Step 8b drafts: lands, ring flats, thin strips (2026-11-25)

Three drafters in parallel, each on its own files (reports `pcb/Nano_PCB5070_REV_8/reviews/step8b_lands_draft_la8.md`,
`step8b_rings_draft_rf8.md`, `step8b_strips_draft_sg8.md`, with addenda after the orchestrator's follow-ups).

- **Lands (`la8`):**
  - Etch baseline: a square-drawn land reads r ~2.7 on its diagonal on both faces.
  - No reading offset for lands: F.Cu does not read them thin, and B.Cu reads them as drawn (offset 0).
  - **U5:** pins 2-8 roundrect r 4.5 (pin 1 square, as on Mosaic_PCB604_REV_B); columns 216.0 apart (was 216.74, measured on the
    unregistered photo in step 3); U5.1 0.5 lower; U5.5 32.47 x 16.97.
  - **X1:** X1.1 / X1.2 / X1.4 roundrect r 6.7; the squarer land, the one the original marks, is our X1.3 (a question
    for the user).
  - **P1:** the long pads' tips are longer than drawn (row A 947.35, row B 946.45), so the rows are no longer exact
    mirrors at the tips.
  - **U4 and U3:** U4's rows 0.55 nearer the exposed pad each (+-41.33, with stubs on TBW016 / TBW023); U4.7's bottom
    edge 696.44, its opening kept where the photo has it (mask graphic GMB16); U3.5's top end +0.68.
  - TBN013 gets a stub into U5.2.
  - Checked, not changed: R3, the U2 balls, J3.22, L2.2, R6.2, C19.1, C23.1, C3, R25.2, the U3 lands, U4.6, FB3, C25.
- **Ring flats (`rf8`):** 188 candidate via layers measured by radial rays; **flats drawn on 67 via layers** (F.Cu 30,
  B.Cu 37), each with `dia_layers` = 2 x the flat's distance (13.1-15.0) and a pad zone `PZF_` / `PZB_` (d 15.82) whose
  named rule (RF04-RF41, RB05-RB42) is the photo gap. Zone-to-zone rules RF02 / RB03 keep the pours 8.8 from the signal
  pad zones; RF03 / RB04 set pad zone to pad zone at 3.94. Copper only removed inside the changed rings, nowhere added.
- **Tool (orchestrator):** relief keep-outs now spare the round ring of every other via whose pad is trimmed on that
  layer. A via's own relief starts at its pad zone's edge (no 0.5-mil overlap). This only affects F.Cu / B.Cu: Mosaic_PCB604_REV_B has no
  trimmed vias, and Nano_PCB5070_REV_8 has no joins on In2 / In3. `board.yaml`: min_via_dia 13.1, min_annular 3.65 (VU007 B.Cu).
- **Thin strips (`sg8`):** In2 TGI2009 w 2.1 and B.Cu TGB021 w 2.5, with width exceptions RS01 / RS03 (narrow width
  windows, tested); In3 TGI3005 / TGI3006 at 3.5 / 3.6 (they read 3.0-3.8 design, not 2.3-2.95: the README's step 6
  note had applied In3's offset twice), no exception.
- **Shared build:** readback 0 differences; DRC **8**, 0 unconnected, 12 excluded; trackcheck unchanged (F.Cu 108, In2
  22, In3 18, B.Cu 72 joined).
  - Clearance 6, all 3.61-3.91 and needing at most 0.33 to reach 0.1 mm: VL036 / L2.2, C19.1 / TBM014, C23.1 / TBW015,
    J3.22 / TBS003, R6.2 / TBW010, VU029 / TGF002 (step 8c).
  - Copper_edge 2: P1.S1 / S4 at 2.81 / 3.33 from the tongue tip's left arc (the final edge rule after the reviews).
- Next: two independent reviews (`r8l` lands, `r8r` rings and strips), then 8c.

### Step 8b reviews and step 8c results (2026-11-25): DRC at zero

- **Reviews** (`pcb/Nano_PCB5070_REV_8/reviews/step8b_lands_review_r8l.md`, `step8b_rings_review_r8r.md`, photos and drawing only; each with
  the orchestrator's decisions). The reviewers' etch baseline (r ~2.8) and the changed lands were confirmed; across 77
  flat sectors the rings' edges are off by 0.15 on average (median 0.01), the gaps by 0.18 (median 0.04); the strips
  were confirmed. Adopted after the drafters re-measured:
  - **Lands:** **U3.1's foot corner cut** (~3.85 x 6.3, steeper than 45 degrees: U3's pin-1 mark, as U5.1 / X1.3), drawn
    through the photo's points. **C25 its own land** (`SMD0402_P39_C25`, 18.97 long at pitch 39.16: both lands ~1 mil
    shorter than the type).
  - **Rings:** VL028 F.Cu one straight flat (y 484.80; the pad zone's outline cut straight); VU059 B.Cu a straight
    45-degree cut (x + y 538.55); missed flats VL060 F.Cu and VU016 B.Cu drawn.
  - Not adopted: flats 0.4-1.0 too shallow / deep where the neighbouring ball or track is drawn a little off its photo
    edge (the gaps are right; zoom-level).
- **Step 8c, clearance by the photo** (drafter `la8`; moves 0.04-0.36):
  - Each spot was cleared to >= 3.97, every move onto the trace's measured axis: C19.1 / TBM014, C23.1 / TBW015, J3.22 /
    TBS003, R6.2 / TBW010, VU029 / TGF002, and U5.1 / TBN015 (from U5.1's 8b move).
  - **TBM014** is drawn as two 45-degree pieces with the photo's 0.82 step (x+y 733.66 / 734.48; a single fitted line
    left C19.1 below the rule). VL035's gap is back at the photo's (5.10 drawn, 4.99 photo).
  - **L2.2 / VL036:** the original's own gap is 3.69 (below 0.1 mm); VL036's F.Cu ring has a flat at its photo edge
    7.55 (pad zone rule 3.94), drawn gap 3.94-3.97. Its top opening (it is open on the top) follows the ring: r 5.61 ->
    5.25, inside the photo's scatter (accepted).
  - Test: no pair below 3.97 anywhere.
- **The user's choices (2026-11-25, after crops):**
  - **X1 renumbered like Mosaic_PCB604_REV_B:** the original's squarer, marked land (bottom-right) is pin 1. The part is turned 180
    degrees (rot 270); the pads' shapes and notes follow the lands; X1.1 <-> X1.3 and X1.2 <-> X1.4 are swapped in
    nets.yaml (XTAL1 on X1.1, XTAL2 on X1.3), the tracks, a join note and the two F.Cu netlist readings (each with a
    header note).
  - **Board edge rule stays 4** with a documented exception for P1.S1 / S4 (`rules.yaml edge_P1_S1_S4`, min 2.75: they
    sit 2.81 / 3.33 from the tongue tip's estimated left corner arc).
- **Rules final:** `hole_clearance` **7.75** (the smallest is 7.79, VU038 / VU035; then J3_1 / J3_3 vias 8.10, R3.5 /
  VL007 8.14). Tool: `draw.py --drc` no longer lists excluded findings among the errors.
- **Result:** readback 0 differences; **DRC 0 violations, 0 unconnected**, 12 excluded as decided; trackcheck F.Cu 108,
  In1 1, In2 22, In3 18, In4 3, B.Cu 72 groups joined, 0 open, 0 extra joins (loose only the islands).
- Next: 8d, teardrops fitted to Nano_PCB5070_REV_8's own flares (drafter `td8`) and 3D models as on Mosaic_PCB604_REV_B (drafter `m38`), in parallel;
  then the user's own review in KiCad.

### Step 8d results: teardrops and 3D models (2026-11-25)

- **Teardrops** (drafter `td8`, report `pcb/Nano_PCB5070_REV_8/reviews/step8d_teardrops_draft_td8.md`; the user's choice: fitted to Nano_PCB5070_REV_8's own
  flares, as Mosaic_PCB604_REV_B's step 9). 449 junctions measured (vias on all four signal layers, U2's balls, lands), 54 private builds.
  - Nano_PCB5070_REV_8's flares are small: a thin track is ~2 mil wider half a mil from the edge, back to the track ~2.5-3 mil out.
  - `board.yaml teardrops:` mil caps, curved, `prefer_zone: false`: via 8 x 3.5, round 10.5 x 3.5, rect 9 x 3.5.
  - Footprint classes: the 0402 types land-wide x 2.5 (curved), U4 12.88 x 1.5 (straight, width cap 13), L8 14 x 2.
  - Drawn vs photo: rms 0.5-0.95 per group, where KiCad's defaults gave 3.5-9.7 (a via's default teardrop is the whole
    ring wide).
  - Compromises: KiCad anchors a teardrop on a trimmed via's smaller pad, not on its pad zone; off-centre track ends get
    no one-sided fillet; short 9.4 links are ~1-1.5 narrower. All are zoom-level, listed in the report.
- **3D models** (drafter `m38`, report `pcb/Nano_PCB5070_REV_8/reviews/step8d_3d_models_draft_m38.md`; the user's rule from Mosaic_PCB604_REV_B: KiCad's exact,
  else the manufacturer's, else KiCad's closest). 53 of 54 parts (J1: bare pads, none).
  - KiCad exact: the 0402 C / R / ferrites, each kind its own model; the five capacitors on the resistors' land type
    `SMD0402_P36` (C4, C13, C22, C5, C12) carry a part-own C_0402. Also U2, U5, U4, R3.
  - Mosaic_PCB604_REV_B's local models reused: L2 / L5 (Taiyo Yuden), U3 (ST, Mosaic_PCB604_REV_B's L3) and J3 (Hirose, coloured copy).
  - KiCad's closest, scaled to the datasheet: U1, X1 (its pin-1 corner on the renumbered pad 1), U7 (0.50 mm), U6 (the
    user's size; no public Apple model), L8 (Murata page: 2.0 x 1.25 x 0.9 mm).
  - **P1:** Hirose's CX60-24S-UNIT model (the user's download) as a **coloured copy** (user's OK, as Mosaic_PCB604_REV_B's J3; local only,
    not in git): silver shell, black insulator, gold contacts. Seam side up (row B on top), the tongue tip on the
    model's stop.
  - Looked up by the orchestrator in the user's Chrome, nothing downloaded: L8's height (Murata) and FB1-FB5's size (TDK
    product page 1.00 x 0.50 x 0.50: KiCad's model matches). U7's onsemi model only opens in a third-party viewer:
    skipped (the user allowed it).
- **Result (step 8 drawn; the user's review next):** readback 0 differences; **DRC 0 violations, 0 unconnected**, 12
  excluded as decided; 423 teardrop fill pieces; trackcheck F.Cu 108, In1 1, In2 22, In3 18, In4 3, B.Cu 72 groups
  joined, 0 open, 0 extra joins (loose only the islands).

### Your review in KiCad (step 8, board Nano_PCB5070_REV_8)

- **Opening it:** open `output/camera/Nano PCB5070/Nano PCB5070 REV 8/Nano_PCB5070_REV_8.kicad_pro` in KiCad 10 (PCB Editor). Close KiCad before the agent rebuilds:
  `output/` is regenerated by every `draw.py` run, and a KiCad left open writes its old project settings over the new ones.
  Tell the agent what to change, or which edits you made in KiCad, so they move into the decision files.
- **Photos to compare with:** every layer photo is a locked image on its own user layer, resampled in board coordinates
  with the same registration the tools use, as on Mosaic_PCB604_REV_B:
  - "Photo F.Cu" (User.1), "Photo In1.Cu" .. "Photo B.Cu" (User.2-6);
  - "Photo F.Mask" / "Photo B.Mask" (User.7-8), "Photo F.Notes" / "Photo B.Notes" (User.9-10);
  - "Photo F.Silk" (User.11: F.Mask moved by the fab's top silk offset).
- **Layer presets** (Appearance -> Presets, or Ctrl+Tab): "Layer <layer>" shows a layer alone; "Photo <layer>" shows it
  with its photo; "Board, no photos" shows the design alone. Use View -> Flip Board for the bottom.
- **Inspect -> Design Rules Checker:** tick "Refill all zones before performing DRC" and "Report all errors for each
  track", then Run. Expect 0 errors, 0 warnings, 0 unconnected; "Show exclusions" lists the 12 decided exceptions (EXD01-
  EXD12: islands, dead ends, J3.17 / J3.24's single spokes) with their notes.
- **File -> Board Setup -> Design Rules:**
  - Constraints: clearance 0.1 mm, track 3.5 mil, via 15.82 / 5.77 (minimum ring 13.1, annular 3.65), edge 4, hole to
    hole 13, hole clearance 7.75, silk text 16 / 4 mil.
  - Custom rules: the pour rules (step 6), the pad zones' rules (inner RI / RI3, outer RF / RB: ring flats), the silk
    exceptions (C13's line, U6's box), the thin strips' width rules (RS01 / RS03), P1.S1 / S4's edge rule.
- **Worth a look:**
  - each copper layer alone: the pours, planes and reliefs, the ring flats' pad zones, the teardrops;
  - F.Mask / B.Mask: the openings, the trims round tented vias, P1's finger openings;
  - the silkscreen: designators, "PCB5070 / REV8", U2's outline and dot, U6's box and triangle;
  - B.Fab: the fab marks (not printed);
  - parts' values / MPNs (footprint properties), X1's pin 1 (renumbered: the square bottom-right land);
  - View -> 3D Viewer (models: P1's coloured plug, J3, L2 / L5, U3).

### The user's step-8 review (2026-11-25): findings and what was done

The user's findings in KiCad (verbatim where quoted), and the decisions:
1. "make test pads golden": J1's ten lands have no solder paste (layers F.Cu + F.Mask), as Mosaic_PCB604_REV_B's J1 (the user's
   2026-11-23 choice there): KiCad's 3D view shows them in the copper finish (gold), as the photos do.
2. "remove mask chip on the top of the pcb" (at (296.97, 12.01) = GMT15's first point): the heart-shaped opening over
   the GND pour below the top edge is not drawn any more (mask_top.yaml keeps a comment line).
3. "J3_10 on In3 has a wire in a different location compared to the photo", "much closer to the via": T3008's end at
   VL048 re-measured (vertical profiles every 1-4 mil): the NE run stops at (318.75, 616.3), a horizontal at y 616.3
   enters the land's lower left and a 45-deg piece (x+y 942.7, the via's own) fills it, as the photo shows; it had run
   NE into the land's left side at the via's y 609. Crop: work/Nano_PCB5070_REV_8/views/u9/j3_10_fix.png.
4. "layers have a rough edge for example In3 left side - they should have a straight and symmetrical where possible
   edge as it was originally designed by estimating the proper edge" and 5. "usb has nonsymmetrical layers - they
   should be similar and symmetrical across layers if possible": the user chose **one shape, all layers** (2026-11-25):
   the step-6 pull-backs follow the same pattern on every layer (larger at the chamfer, smaller at the bottom flats),
   so one designed shape S (straight lines and true arcs, mirror-symmetric below the top corners) is fitted to the
   outer copper edges of all six layers together, and each layer's pour edge is S set in by the layer's own distance;
   the other traced pour edges become straight lines / arcs at their measured places. Replaces step 6's per-segment
   pull-backs (drafter p9).
6. "edge cuts e.g. 115.4303 mm 121.31294 mm XY is placed over the pcb instead of the pcb edge, it should be
   symmetrical where possible and follow the pcb edge": the notches' corners had been read on the blue mask's end;
   there the mask stops short of the routed edge and leaves a band of bare laminate (2-6 mil). The outline is re-read
   at the board's end (laminate -> background) on both mask photos, mirror-symmetric below the top corners (drafter o9).

Drafts (2026-11-25; reports pcb/Nano_PCB5070_REV_8/reviews/step8r_outline_draft_o9.md, step8r_pours_draft_p9.md; merged build: readback 0
differences, DRC 0 / 0 unconnected (12 excluded), every layer's groups joined as before):
- **Outline (o9):** the edge taken where the board's shadow band on the background starts (F.Mask + B.Mask, F.Cu / B.Cu
  as checks); below the body's sides one mirror shape about x 320.27 (notch / tongue pairs; P1's fingers 319.6). The
  notches' inner corners r 24.38 (were 16.5 / 19 on the mask's end: up to 6.3 further out; the user's point is now at
  x 547.46), flats y 763.88 (were 759.6 / 760.6), body corners r 66.51 (63.7 / 68.6), outer corners r 9.23, steps
  832.82, shoulders r 26.07, tongue 155.77 / 484.77, dents r 12.8, 1.94 deep (were r 25.5, 3.0 deep). Body sides, top,
  chamfer, top-right corner and the tip as before (the body sides' centre 319.25 is ~1 off the axis: not mirrored).
  P1.S2 / S3 now 4.20 / 4.76 from the edge (rule 4), S1 / S4 3.15 / 3.69 (exception 2.75).
- **Pours (p9):** one shape S fitted to 7600 outer-edge readings of all six layers (robust least squares), mirror-
  symmetric about x 319.34 below the top corners; each layer = S set in by d: F.Cu 10.48, B.Cu 10.21, In1 17.17, In2
  10.06, In3 9.94, In4 16.97 (rms 0.6 / 0.6 / 1.2 / 1.1 / 1.0 / 1.8). Larger photo deviations (named in the report):
  the planes' tongue sides (photo ~2.7 further in than S allows: drawn 1.2-2.9 out), In2's left tongue (~5 further
  in), In4's left tongue below the dent, the ragged left sides of In2-In4 (3.5-5.5 at worst), In4's upper-left round.
  Pockets / free edges straightened on line fits of their measured points; the small neck zones ZF03 / ZB04-06 kept.

Review r9 (independent, pcb/Nano_PCB5070_REV_8/reviews/step8r_review_r9.md, with the orchestrator's decisions) and the user's choices:
- **Adopted:** W1, the tongue dents in the outline r 20.5, 3.20 deep, chord y 886-908 (o9 had 1.94 deep); W8, the tip
  at y 959.1 (+1.2, B.Mask). Not adopted: W5 (In3 alone at the two bottom body corners, opposite signs), W6 (the
  layers disagree at the lower chamfer blend; the fitted radius is the compromise).
- **The user's choice on W2 / W3 / W4 / W7** (after difference pictures, work/Nano_PCB5070_REV_8/views/u9/diff_*.png: red = drawn
  copper over bare laminate, blue = photo copper not drawn): "apply shape on 1-4": four exceptions to S, each as its
  photo (p9's addendum): (1) the planes In1 / In4 get their own tongue (one symmetric shape for both: sides x
  157.535 / 481.153 in S terms, shoulders r 8.5, dent 3.6 deep y 882.9-913.1, rounded tip corners r ~4); (2) In4's
  right tongue side straight at x 464.87 (no dent on its photo); (3) In2's left shoulder r 16.75 and upper side at x
  169.95 down to y 905, a step at the photo's angle back to S; (4) In4's left step corner a round r 23.25. Drawn minus
  photo at those places, mean before -> after: In1 left +3.8 -> +1.5, In1 right +1.8 -> -0.4, In4 left +2.5 -> +0.3,
  In2 left +2.4 -> +0.1, In4 step +2.8 -> -0.1. Left as they are: In1's left tip corner (photo r ~9 against the
  shared r ~4: up to 9.7 at the corner, 51 mil^2) and In4's left side below the dent (no return on the photo, 55 mil^2).
- **Then the user (verbatim):** "i see usb part on in1/2/3/4 is different - it should be very similar and
  symmetrical, only might be narrower or wider etc. i see a different cut and different rounding and different edge.
  different edge style is a cut/image editing artifact. In4's step corner should be fixed and symmetrical - not
  round." So (p9's addendum 2, replacing the four exceptions): **one tongue profile on every layer**, a translated copy
  (not an offset of S, whose radii change with d), mirror-symmetric about x 319.344: shoulder fillets r 16.30, dent
  3.81 deep (straight bottom y 887.07-905.14, concave transitions r 17.45 meeting the side at y 876.18 / 916.03), tip
  corners sharp; only each layer's side, step and tip positions differ (half-widths In1 144.58, In4 145.23, In2
  154.80, In3 154.96, F.Cu 154.41, B.Cu 154.52). In4's right dent back, In2's left side symmetric again, In4's step
  corners square. The photo differences the user called artefacts now show as deviations (In2's upper left ~5, In4's
  right side without a dent up to 3.8, In4's left step round, rounder photo tip corners).
- **Then the user:** "pcb corner on 102.6668 mm 104.73944 mm xy needs to be notrounded (check In2 and F.cu photo)"
  (board (42.0, 123.6), VU010 beside the pours' upper-left corner): the copper fills the corner between the left side
  and the chamfer on the F.Cu / In2 photos, where the drawing had S's round (R 53.16, r ~36-43 per layer): now a sharp
  corner on every layer (crop work/Nano_PCB5070_REV_8/views/u9/cl_before_after.png). The chamfer's top end keeps its small round
  (~5 on the pours, as the photos).
- Build (output/camera/Nano PCB5070/Nano PCB5070 REV 8, 2026-11-25): readback 0 differences, DRC 0 / 0 unconnected (12 excluded),
  every layer's groups joined as before.

### Step 9 method (fab outputs; the user's choices 2026-11-25, all as recommended unless said)

- **Sets, finishes, outputs, check: as Mosaic_PCB604_REV_B** (user): three sets, the **faithful** one (the design as decided, with a
  spec sheet) and two adapted to **JLCPCB** / **PCBWay** (`pcb/Nano_PCB5070_REV_8/decisions/variants/jlcpcb.yaml`, `pcbway.yaml`); each in
  ENIG, leaded HASL, lead-free HASL and OSP (one zip each; the Gerbers are the same, the finish is in the job file,
  the notes and the drawing); Gerber X2 + job file, Excellon + drill map, IPC-D-356, position file + BOM (J1 not
  placed; P1 listed), drawing PDF, STEP; fab origin the outline's bounding-box bottom-left (0, 959.1); the original
  fab's marks stay on B.Fab (not plotted). Check: `gerbcheck.py` (gerbonara) and three independent reviewers (outer
  copper g9o, inner copper g9i, mask / silk / outline / drills g9m) on the fab files against the photos.
- **Finish ENIG** (orchestrator): the open via rings at their lands (no solder) are pale gold on 1Top
  (`work/Nano_PCB5070_REV_8/views/s9/fmask_j1.png`); the silver on the lands is solder left from removing the parts. Blue mask, white
  silk. P1's fingers are solder lands for the plug (it straddles the tongue): no hard gold, no bevel.
- **Stack-up** (orchestrator): not measurable on the photos; a nominal symmetric 6-layer 0.8 mm stack (outer 0.5 oz
  base plated to ~1 oz, inner 0.5 oz, FR-4; prepreg 0.08 / core 0.2 / prepreg 0.1 / core 0.2 / prepreg 0.08); the
  fab's own 0.8 mm 6-layer stack is acceptable; no impedance control.
- **Fab limits** (read 2026-11-25): JLCPCB: 0.8 mm listed, copper to routed edge 0.2 mm, multilayer 0.09 / 0.09 mm,
  via 0.15 / 0.25 mm, via hole to copper 0.2 mm, mask bridge 0.10 mm, silk 0.15 mm / text 1.0 mm, no HASL on 6+
  layers. PCBWay: 6 layers under 0.9 mm = its medium class, edge 0.25 mm normal / 0.20 medium, 4 / 4 mil, drill
  0.15 mm, inner hole to copper 8 mil, mask bridge 4 mil green / 4.5 coloured, silk 0.15 / 0.8 mm.
- **Fab-adapted sets** (probe of the faithful design with each fab's limits as DRC rules, 2026-11-25):
  - **4 / 4 mil on both** (user): 3.5-mil tracks to 4, the two thin GND strips to 4, zone minimum 4; widening left
    **41 gaps of 3.65-3.98 mil**: the user chose **"nudge all 41"** (0.02-0.35 mil each).
  - Via holes 0.147 -> 0.15 mm (both fabs' minimum); VU038 / VU035 hole to copper 7.72 mil -> the smallest fix.
  - **P1's end pads S1-S4** sit 0.10-0.14 mm from the tongue-tip corners: the user chose **"trim the pad corners"**
    (to the fab's edge distance, the pads unchanged elsewhere).
  - **PCBWay edge 0.25 mm, its normal class** (user, not the recommended 0.20): five tracks at 0.23-0.24 mm from
    the right edge move inward; the end pads are trimmed to 0.25 mm there.
  - Mask webs (orchestrator, as Mosaic_PCB604_REV_B's "shrink the openings just enough"): webs measured on the faithful Gerbers
    (U7 2.1, P1 2.4 / 2.7, J3 3.0, U6 3.1, FB1/2/4/5 and C4 / C13 3.3, L2 / L5 3.6, U4 3.6 mil) -> openings shrunk
    for >= 4.0 (JLCPCB) / 4.5 mil (PCBWay, blue mask).
  - Connections below 4 mil: plane / pour necks with another path documented as the original's (as Mosaic_PCB604_REV_B); a neck that
    is a track's or pad's only joint widened to 4 mil.
  - Silk texts kept at the original's sizes (as Mosaic_PCB604_REV_B).
  - `variants.py` got the fields `via_drill`, per-part `mask`, `pads` and `vias` for this.

### Step 9 results (2026-11-25)

- **Faithful set** (`output/camera/Nano PCB5070/Nano PCB5070 REV 8/fab/faithful/`, ENIG / HASL_SnPb / HASL_leadfree / OSP): `gerbcheck.py` (gerbonara): the
  fab files equal the design on all six copper layers, both masks / silks, the outline (16.218 x 24.361 mm), the 153
  drill hits (one tool, 0.147 mm) and the paste (none on J1 / P1); B.Mask 6.9 mil^2 in pieces below 4 mil^2. Fixed
  on the way: `gerbcheck.py` took the outline's extents from a polygon (Nano_PCB5070_REV_8's arc pieces do not close one); `fab.py`'s
  corner-radius note only for one-radius outlines, "no part holes" wording.
- **Three independent reviews against the photos** (`pcb/Nano_PCB5070_REV_8/reviews/step9_gerber_g9o.md` outer copper, `_g9i.md` inner
  copper, `_g9m.md` mask / silk / outline / drills / paste, with the orchestrator's decisions):
  - nothing lost in plotting (teardrops, ring flats, reliefs, pours, P1's lands, via pads per layer (612 checks),
    anti-pads, In4's split, the fab marks absent from the silk); differences 2-4.5 mil, cosmetic: relief / clearance
    corners, local pour shapes, one-sided original flares, the via - FB3 neck, R3.6 / R3.7 entries: accepted
    (zoom-only); the pours' outer outline (In2's tongue left side 5.3-6.0 mil further in on the photo, In4's right
    side without a dent, In1 / In4 shoulder corners, In3's lower-right corner, In4's left corners, B.Cu's chamfer
    corners): kept by the user's step-8 choice (one symmetric shape on all layers).
  - adopted: **J1.6 / J1.8** (GND lands in the pour) openings d ~36.7 (mask 0.75; photos 36.2-37.2, the file had
    41.4); **U3.1 / U3.8** openings stop at their feet into the necks (GMT16 / GMT17, mask_pads null), as the photos.
  - kept: openings over necks leaving lands (median 1.4-2 mil, standard land + expansion); the silk over 14 top vias
    whose disc lacks ink (the sample's mask-defect vias, user step 7); no paste on P1 (the fab notes say it is
    soldered by hand / hot bar after reflow); fab note on the thin webs corrected (P1 end pad - finger 0.043 mm,
    U7 0.051, P1 fingers 0.066, J3 0.081).
- **JLCPCB / PCBWay sets** (drafter v9, two rounds, `pcb/Nano_PCB5070_REV_8/reviews/step9_variants_draft_v9.md` / `_v9b.md`; the variant
  files `pcb/Nano_PCB5070_REV_8/decisions/variants/jlcpcb.yaml` / `pcbway.yaml`): both **DRC 0 / 0** against their fab's limits (12
  decided exclusions), readback 0 differences, fab files = their builds (gerbcheck).
  - 4 / 4 mil: 210 tracks widened; **42 track pairs nudged** (0.04-0.38 mil; TBM001's run 0.62 in a corridor 0.56
    short, VU067's B.Cu ring 15.6); every gap >= 4.00.
  - via holes 0.15 mm; VU038's In1 / In3 pads 17.55 (VU035's hole 7.72 -> 8.05 from copper); VL036 F.Cu ring 15.0;
    PCBWay: VL022 B.Cu ring 13.95.
  - **P1's end pads trimmed** for the edge distance (corners along the tip arc plus slivers along the sides):
    JLCPCB 7-46 mil^2 per pad (corners 2.4-4.1 deep, S1 / S4 sides 0.87), PCBWay 65-134 mil^2 (corners 4.4-6.0 deep,
    sides 1.5-2.8, S4's dent edge 1.24); `edge_P1_S1_S4` dropped.
  - PCBWay's 0.25 mm edge: TGB016, TGI2009, TBM003 moved to x 626.627 (9.87 mil from the edge); In2 / In3 lose a
    1.1-mil strip along the tongue's left side (the edge rule clips the pour).
  - **Necks widened to 4 mil** (the user's choice; round 1 had lost ~6,400 mil^2 of pour pieces joined by necks below
    4 mil at the 4-mil zone minimum): ~6,230 mil^2 restored (C19's 2,533 mil^2 piece and C19.1's second spoke, the U5
    area 1,318, the west piece 817, C2 / C14 / C24 / C1 / C6 / C8 / C9 / C10 / C21 strips, In2 / In3 pieces) by easing
    the pour's clearance to the pinching neighbour (per-zone rules, down to >= 6.25 mil, nine of them by 1.0-1.47 mil
    where the other side is a join relief); KiCad's rules are per net and layer, so thin pour bands (<= 1.47 mil wide)
    grow along those nets' items (ZB01 +1,358 mil^2, ZF01 +980, In2 +258, In3 +268); ZB04 / ZB05's fingers widened
    to >= 4.3 (`zones:`), the B.Cu sliver removed (ZB05's top edge flat). Not restored (176 mil^2, five small pieces
    between a relief and the straight edge pull-back / In4's split line).
  - documented exceptions: plane / pour loop necks with another path (In1 3.40-3.74, In4 3.76, In2 3.84, F.Cu ZF03
    3.30-3.83), the C9 / C10 designators touching U2's 0.15 mm outline (0.09 / 0.19 mil).
  - mask webs (orchestrator): openings shrunk just enough, measured exactly on the Gerbers (`webs_exact.py`, opening
    polygons from gerbonara): JLCPCB >= 4.05 mil, PCBWay >= 4.55 (blue = coloured mask); P1's finger openings drawn as
    graphics narrowed too (`graphics:`), the end pads' inner edges, U4.7's graphic GMB16, L2 alone (its L2.1 / L2.2
    web meets the open via VL036's opening).
  - `variants.py` also got `graphics`, `zones` and `exclusions` (variant-only) fields.

### The v3 photos and the reshape (2026-11-26)

Method and both boards' numbers: docs/METHOD.md "The v3 photos and the reshape". Nano_PCB5070_REV_8's photos are now the v3 set
(`aligned_canon-v3-repaired a d\D\`, 5632 x 8320 px); the drawing was moved to it (`decisions/reshape.yaml`):
- Before: our drawing vs v3 after the best similarity F.Cu rms 0.55, max 1.11 mil (v3 0.38 % wider relative to its
  height); inner / bottom layers up to 2.2. v3's BGA grid 320.35 px/mm (circle fits, 77 balls); P1's 0.5 mm fingers
  agree in x within 0.01 %. The v3 inner layers sit ~3 mil off F.Cu as a constant (aligned on the holes: the fab's
  inner-layer offset of step 4a).
- Move: copper 0.08 % smaller (BGA scale), content rms 0.81, max 1.5 mil; outline kept (v3's F.Mask edges in the new
  frame: top +1.6, left +0.8, right 639.2: width 638.4); pull-back vertices within 22 mil of the outline kept; 1410
  exact track segments squared again (corners <= 0.69 mil). frame.yaml: 320.3435 px/mm, rotation 0.1226, cubic
  per-layer fields (v2 fields in git before the reshape commit).
- Faithful build: TBW015's SW run 0.11 further from C23.1 (3.88 -> 3.99); three pad zones the tie band had kept
  (PZB_VL022, PZ3_VL022, PZ3_VU029, 0.8-1.0 off their vias; found by v10) centred on their vias again: DRC 0 / 0,
  readback 0.
- Check on v3: vias F.Cu rms 0.23 (max 0.61), B.Cu rms 0.39 (max 0.89); U2 balls rms 0.31 (max 0.67). Independent
  review rv3d (`reviews/step10_v3_review_rv3d.md`): every layer within ~0.3 rms; vias right of / below U2 +0.45, -0.28
  (with U2, rigid), P1's row 0.3-0.5 % wider on the photo (exact 0.5 mm kept), pour edges along the top 1-2 mil and
  at the right up to 1.6 off (kept with the outline). Observations not changed: P1.S4's step on F.Cu (photo x ~167 vs
  drawn ~163 below y ~910), U1's B.Mask openings 0.5-1 left / ~2 smaller on the photo.
- Variants (drafter v10, `reviews/step10_variants_v10.md`): ~10 nudges of 0.07-0.30 (TBW015 also fixes TBW038's
  dropped tip bulb), P1's end pads re-trimmed (P1 moved (-0.20, -0.38) against the kept tongue: edge 7.895 / 9.864),
  `neck_hole_TDI_In3` 9.85 -> 9.4 (a 3,885 mil^2 piece's neck 3.66 -> 4.11), PCBWay: right-edge tracks back to 9.873
  (VL022 0.739 left with its pad zones, In3 pad 14.9); loop necks as exceptions: In1 GND 2.87 (rule 3.35 -> 2.8),
  In4 +2V8 3.11 (new 3.05), In4 VDD 3.31 (3.7 -> 3.25). The user: "widen 2, keep 2": In1 back to 3.42 (ZP01's
  chamfer corner follows the copper in the variants; rule 3.35 again), the In4 loops stay exceptions; edge pours kept
  uniform. DRC 0 / 0 on both.

## Firmware (the firmware-vs-PCB check, 2026-12-10 / 11)

The full record, with every firmware and every finding: `docs/FIRMWARE.md`. Ids b1-b10 / c1-c3 below are its section 4.

**What runs on Nano_PCB5070_REV_8** (repository `s-f`):
- **Nano 300** 44.27.3.10 (27 Hz) and `nano_300_bootloader`, with S304_Nano_27FPS: the 304 die on the parallel bus
  (SGPIO).
- **Nano 200** 42.32.3.10 and `nano_200_bootloader` (was `nano200_bootloader`), with a 206-die sensor board that is
  not one of our five (b7).
- The Compact Pro builds would also run here (as model 714).

**Straps.**
- P6_5 is on GND and P6_9 on VDD: model **714**, like Compact_Pro_PN_714_REV_D.
- P6_4 is on VDD, P6_1 and P6_11 on GND: revision **4**. The silk "PCB5070 REV8" carries neither number, and the
  3-bit field cannot hold 8. The revision is only reported (b9).
- Nano 200 reads no model strap: its model is fixed at 603, and P6_1 / P6_11 give revision 0.
- Boot: the boot pins give no Table 5 mode, so Nano_PCB5070_REV_8 boots from OTP = SPIFI. K1 / K2 (BOOT1 / BOOT0) run to J3 pins
  that have no copper on S304_Nano_27FPS.

**Nano 300: no conflict.**
- The SPI lines (A10 / J2, A8 / J1, K1, K2) and the B10 - H1 link stay idle.
- E8 (P2_10) is driven high into a free land.
- The MFi reset pulse on G4 goes to an open ball (U6 has no reset).

**Nano 200**, with its own sensor board:
- U2's SSP0 is the slave of an 18-land 206 die through J3's SPI lines.
- The B10 - H1 link `SSP0_SSEL` carries the SCT-made select, and K4 is the SCT's view of ARESET_N. This is why the
  schematic shows Nano_PCB5070_REV_8's SPI labels in the slave view (fx2, b078117).
- Quirks, notes only (the user's answer 2): it drives the buck MODE on K7, which is FRAME here, and never drives
  H6 (b2); it sets CLK2 (K6) to CLKOUT into its GND tie (b1).

**MFi chip.**
- U6 is MFI343S00176 at I2C 0x10: 4 balls, no reset.
- Both firmwares set their `i2c_present` flag only for a 2.0C chip's ID. Whether the MFI343 passes is unknown
  (b10); the user chose to skip the check.
- The flag is one byte of a reply; the USB personality depends only on the chip's ACK.

## Status

| Step | State |
|---|---|
| 1. Setup: inputs, photo checks, frame | **done** (2026-11-23): inputs.yaml, frame fitted on U2's balls (origin provisional), tools board-neutral |
| 2. Outline and holes | **done** (2026-11-23): 638.5 x 957.9 mil, tongue 8.36 mm, no holes; drafted (o2), reviewed (r2), review adopted; user: measured values, measured tongue |
| 3. Parts placed on their pads | **done** (2026-11-23): 54 parts, 17 land types; drafters p3t / p3b, reviews r3t / r3b adopted; DRC 8 (the original's geometry, step 8) |
| 4. Netlist (two independent readings) | **done** (2026-11-24): 153 vias (reviewed), copper photos registered, bottom parts re-placed; 2 teams x 5 visual readers (1 difference, settled by a 3rd reader), spot checks, datasheet sense check (no error); nets.yaml 70 nets (65 with Mosaic_PCB604_REV_B's names) |
| 5. Routing | **done**: method agreed (2026-11-24); 5a width survey done (classes 3.5 / 7.4 / 9.4, inner via pads 18.2); batch 1 In2 + In3 drafted, reviewed, adopted (trimmed inner pads per layer); batch 2 F.Cu (5 areas) and batch 3 B.Cu (4 areas) drafted, reviewed, adopted: **step 5 done** (2026-11-24); next step 6 zones (discuss first) |
| 6. Zones | **done** (2026-11-24): method agreed (survey, pilot, pours; islands as no-net zones; pull-back per segment; GND strips by the photo); 6a rules decided, outline tongue dent added; 6b planes and 6c pours drafted, reviewed, adopted; 0 unconnected, all groups joined |
| 7. Silkscreen and mask | **done** (2026-11-25): mask photos registered; 2 surveys; the user's decisions on crops (vias tented, openings trimmed round tented vias, FB3, FB6 -> FB5, U7 dot); mask expansion per land type and side; 2 drafters, 2 independent reviews adopted; readback 0 differences, DRC 0 unconnected |
| 8. DRC to zero, then the user's review in KiCad | method agreed (2026-11-25: 0.1 mm clearance, ring flats as the inner pads, edge rule at the original's smallest, silk text rule as Mosaic_PCB604_REV_B, exceptions documented, thin strips drawn, teardrops, 3D models); **8a done**: rules and exceptions, DRC 567 -> 32 (all at lands / rings); **8b** lands, ring flats on 70 via layers, thin strips, reviewed and adopted; **8c**: clearance by the photo, X1 renumbered like Mosaic_PCB604_REV_B, P1 edge exception (user); **8d** teardrops fitted to Nano_PCB5070_REV_8, 3D models (53 / 54, P1 coloured copy); **DRC 0, 0 unconnected**; the user's review (2026-11-25): J1 gold, the heart removed, J3_10 at VL048 redrawn; outline at the board's end (o9) and pour edges as one shape (p9), reviewed (r9: dents, tip adopted), one tongue profile on all layers, the pours' upper-left corner sharp (the user); **step 8 done**, DRC 0 / 0 |
| 9. Gerbers and drill files | **done** (2026-11-25): method as Mosaic_PCB604_REV_B (user); three sets (faithful, JLCPCB, PCBWay at 4 / 4 mil) x ENIG / leaded HASL / lead-free HASL / OSP, all outputs; ENIG, 0.8 mm nominal stack-up, blue / white; gerbcheck = design for every set; 3 independent reviews (J1.6 / J1.8, U3.1 / U3.8 openings fixed); variants: 42 nudges, end pads trimmed, necks widened (user), mask webs >= 4.05 / 4.55; DRC 0 / 0 on all three |
| 10. Reshape to the v3 photos | **done** (2026-11-26): see "The v3 photos and the reshape"; DRC 0 / 0 on all three builds; fab files regenerated; the user: edge pours uniform, loop necks "widen 2, keep 2" |

## Next steps

**Resume here (board Nano_PCB5070_REV_8 reshaped to v3, 2026-11-26):** see docs/METHOD.md's resume line (the user's follow-ups done: edge pours uniform, loop necks "widen 2, keep 2"). Then: a schematic for Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 together: discuss the method with the user first.
