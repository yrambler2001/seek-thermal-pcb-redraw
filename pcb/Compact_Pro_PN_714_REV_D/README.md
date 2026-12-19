# Board Compact_Pro_PN_714_REV_D -- redrawn from its layer photos, every element decided by the agent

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

Same principle, conventions, tools and agent rules as boards Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8: `docs/METHOD.md` (principle,
conventions, decision-file fields, tools) and `docs/DRAFTING.md` (rules for drafter / reader / reviewer agents; for board
Compact_Pro_PN_714_REV_D every `Mosaic_PCB604_REV_B` in its commands and paths reads `Compact_Pro_PN_714_REV_D`). This file holds board Compact_Pro_PN_714_REV_D's
inputs, user decisions, measurements, results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v3-repaired c\C\` (the user's v3 set, 2026-11-26: board Compact_Pro_PN_714_REV_D = pcb2 of the photo
pipeline, layers aligned on the drill holes, the trace-repair project's confirmed fixes applied). All 11904 x 4800
px, aligned to C_1Top; the bottom-side files are used from `bottom_flipped\` (top view). Copper looks light, laminate
light-grey / dark-green. `pcb/Compact_Pro_PN_714_REV_D/inputs.yaml` lists them. Board Compact_Pro_PN_714_REV_D was ground from BOTH faces (Mosaic_PCB604_REV_B
and Nano_PCB5070_REV_8 only from the bottom).

| KiCad layer | Photo |
|---|---|
| F.Cu | 6TopNoMask |
| In1.Cu | 8TopMinus1Internal (first internal layer from the top) |
| In2.Cu | 10TopMinus2Internal (second from the top) |
| In3.Cu | 11BottomMinus2Internal (second from the bottom) |
| In4.Cu | 9BottomMinus1Internal (first from the bottom) |
| B.Cu | 7BottomNoMask |
| F mask / silk | 5Top3NoSensorExtend3 (U3 removed: shows the land under it); also 1Top and 3Top2 (U3 on) as `F.Mask@1Top` / `F.Mask@3Top2` |
| B mask / silk | 2Bottom; also 4Bottom2 as `B.Mask@4Bottom2` |

Provisional choice of the main mask photos; step 7 picks after its survey. Also in that folder (not used as inputs):
`repair\` (the trace-repair project's pages and records: `applied.json`, `candidates.json`; 331 repair candidates on
Compact_Pro_PN_714_REV_D's copper layers, most on In3 / In4), `feedback 26 nov 18 35.txt` (the user's comments on those repairs),
`check\`, and the other boards' folders. Board Compact_PN_297_REV_2 (pcb1) is a DIFFERENT design (other routing), not a second
sample of Compact_Pro_PN_714_REV_D.

Intact-board photos of pcb2 (components already removed, solder on the lands): `uploads\aligned\pcb2\front|back`
(unregistered; a reading aid only, as pcb4 was for Nano_PCB5070_REV_8).

## User facts and decisions (board Compact_Pro_PN_714_REV_D)

- 2026-11-26, after the first look (dialog):
  - **Order: board Compact_Pro_PN_714_REV_D now, then board Compact_PN_297_REV_2 (its photos are not ready yet), then the schematic.**
  - **Each step's method is discussed with the user first** (as for Nano_PCB5070_REV_8), before steps 2-9.
  - **Footprints: every land type measured fresh on Compact_Pro_PN_714_REV_D's photos** (Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's footprints are not used as candidates).
  - **Part values: the user adds `parts C.txt`** in `uploads\` (like `parts A.txt` / `parts D.txt`); needed in step 3.
- Step 2 (outline and holes), user's choices 2026-11-26 after the research r2c (crops `overview_marks_F.Cu.png`,
  `p_leftend.png`, `p_bl.png`):
  - **Bottom-left corner: follow the photos' cut** (every photo ends there in a straight cut-out 10-19 mil inside a
    mirrored top-left arc; not drawn as the mirror).
  - **Measured values everywhere** (no rounding to mm or mil), as on Nano_PCB5070_REV_8.
  - **r2c (the research agent) drafts** `outline.yaml` + mounting holes; **a fresh independent reviewer** re-measures;
    the orchestrator resolves differences > 0.7 mil.
  - Orchestrator (from the evidence, told to the user): origin = bounding-box top-left (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8); edges parallel to the
    axes (photo tilts differ in sign = distortion); bottom edge from the top-side photos, re-checked after step 4a;
    H1-H5 = plated mounting holes (outer rings only, no net) as parts; H6 / H7 (netted THT holes) and the three
    fiducial-like lands in step 3.
- **Board Compact_Pro_PN_714_REV_D is 1.6 mm thick** (user, 2026-11-26).
- The user's red-note photos (2026-11-26): `uploads\C_3Top2_top copy.jpg` (F.Notes) and `uploads\C_4Bottom2_bottom
  copy.jpg` (B.Notes, as seen from the bottom -> mirrored): designators + pin-1 dots (U1, U4, U5, U6, X1, J1, J2);
  both sit exactly on their originals (0.00 px), so they borrow 3Top2's / 4Bottom2's registration.
- Step 3 (parts), user's choices 2026-11-26/27: **R2 = the 0 Ohm 4-resistor array, R3 = the 10 kOhm one** (the user
  corrected `parts C.txt`); **3 drafters** (top p3t; bottom west p3w = left of U2 in top view; bottom east p3e = U2
  and right of it), then one independent reviewer per area; **U3's lands numbered 1..23 from the top of the row in top
  view** by the user's pin list in `parts C.txt` (1 GND, 2 VCC, 3-4 UNK, 5-12 DATA7..0, 13 ARESET_N, 14 FRAME_P,
  15 RW_P, 16 PCLK_P, 17 MCLK_P, 18 GND, 19 VCC, 20 GND, 21 VCC, 22-23 UNK; the user is not sure which end is pin 1);
  **C18 "N/A" = lands drawn, marked DNP**. Orchestrator: the two netted through-holes TH1 / TH2 and the fiducial-like
  lands FID1.. go to the top drafter; J1 (bottom, in the notes, not in the list) to the east drafter.
- **TH1 / TH2 = the shutter coil's terminals** (the user, 2026-11-27, after C1): "near R9 and R8 huge vias are vias
  for external electromagnetic (coil) plastic shutter over a sensor". TH1 (508.6, 55.4) sits by R9, TH2 (468.5,
  369.1) by R8 (both 100 Ohm); the coil itself is off the board. For step 4: name the two nets after the coil
  (the drive path through R8 / R9 to U2 from the reading); for the schematic: an off-board coil on two terminals.
- Same method as Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 otherwise: the agent works as orchestrator (drafters and independent reviewers for the
  image-heavy work), net names = Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's where the signal is the same (same chip pin / function), new names
  otherwise.

## The board (first look, step 1)

- **6 copper layers**: In1 and In4 mostly planes (with relief / antipad patterns), In2 and In3 signals + pours.
- **About 35 x 12 mm** (~1380 x 480 mil): an elongated board with a rounded / chamfered left end on the top view
  (right end on the bottom view), four large plated mounting holes in the corners region plus two more along the
  edges, and small non-plated / plated holes.
- Top: the image sensor **U3** (a large body; a row of ~24 fine lands at ~0.24 mm pitch along its right side and a
  large land under it, seen on F.Cu / 5Top3), U1, a 5-land row at 0.5 mm pitch near L6 (a connector?), L27, C7,
  C12, C14, C26, C27, R22, R25, ...; silk "N27WP", "PN 714", "Rev D", "17 Apr 2017", UL / "94V-0" / "3321" marks.
- Bottom: **U2 = a 10 x 10 BGA at 0.8 mm** (ball lands d ~14.7 mil), U4, U6, X1, T1, L1-L5, TP1-TP8 and many
  0402 parts.

## Measurements and decisions so far

### Step 1 results: inputs and frame (orchestrator, 2026-11-26)

- **Photo checks** (report-only, scratch scripts):
  - `bottom_flipped\` is an exact mirror of `bottom\` on all five bottom photos (mean |difference| 0.005-0.017,
    max 2 grey levels: JPEG noise).
  - The photo pipeline's alignment report (`report.json`, board Compact_Pro_PN_714_REV_D): each layer fitted on its drill holes (78-548
    hole pairs) with median residuals 0.8-2.5 px (0.1-0.3 mil), p90 2.1-4.9 px; the remaining per-layer
    misregistration is measured on the vias in step 4a (frame.yaml `layers:`, cubic fields as on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's v3).
- **Frame** (`decisions/frame.yaml`): U2's ball lands measured on **B.Cu** (U2 is on the bottom of Compact_Pro_PN_714_REV_D; 95 of 100
  circle fits, `pcb/Compact_Pro_PN_714_REV_D/frame_points.yaml`). **The original footprint's lands sit on a 1-mil grid**: 0, 31, 63, 94, 126,
  157, 189, 220, 252, 283 mil from the corner ball, in x and in y (0.8 mm rounded to 1 mil; spacing alternates 31 /
  32 mil). Evidence: against an exact 0.8 mm grid every row's mean residual alternates +2.5 / -2.5..-3.9 px
  (+-0.35 mil) on both B.Cu and B.Mask, while the BGA's via rows are evenly spaced; a scan of all 1-mil rounding
  phases gives this pattern best on both photos (rms 2.70 px vs 3.78 on B.Cu, 2.85 vs 3.87 on B.Mask; the next
  pattern 3.95). **Scale 8.14437 px/mil = 320.645 px/mm, rotation -0.0095 deg** (Mosaic_PCB604_REV_B on v3: 320.90, Nano_PCB5070_REV_8: 320.34);
  affine x/y ratio 0.9970 (the photo's own anisotropy, as on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8). B.Mask alone: 320.567 (-0.02 %).
- **Cross-check on F.Cu**: the five 0.5 mm-pitch top lands near L6 also sit on 1-mil positions (spacings 20 / 20 /
  19 / 20 mil = 0.5 mm rounded); their 79-mil span gives 8.135 px/mil (-0.11 %). **The original was designed on a
  1-mil grid** (to weigh in steps 2-5: positions and sizes may be whole mils).
- **Origin provisional**: U2's top-left ball land (top view) on the photo; step 2 moves it to the outline's top-left
  corner (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 convention).
- Tools work unchanged for Compact_Pro_PN_714_REV_D (`view.py Compact_Pro_PN_714_REV_D ...`, `measure.py Compact_Pro_PN_714_REV_D ...`); U2's ball lands measure d 14.7 mil on B.Cu.

### Step 2 results: outline and holes (2026-11-26)

Research r2c (`pcb/Compact_Pro_PN_714_REV_D/reviews/step2_research_r2c.md`), drafter r2c (`..._outline_draft_r2c.md`), independent reviewer rv2c
(`..._outline_review_rv2c.md`, with the orchestrator's decisions); `pcb/Compact_Pro_PN_714_REV_D/decisions/outline.yaml` (8 segments),
`footprints/MH_PTH_61_97.yaml`, `footprints/MH_PTH_41_57.yaml`, `parts/holes.yaml`, `frame.yaml` (origin).

- **Outline: 1371.84 x 472.01 mil (34.85 x 11.99 mm)**, measured values (user): straight top / right / bottom / left
  edges parallel to the axes; top-left a tangent arc **R 117.1** (In2; the mean of the drafter's and the reviewer's
  independent tangent fits 118.25 / 115.9); **bottom-left a tangent arc R 150.25 = the photos' cut** (user's choice;
  no photo shows a clean board end there: chipped; it lies ~13 inside a mirrored top-left arc); **both right corners
  R 5.9** (user's choice after the review's crop: one radius = the mean of the estimates 6.05 / 5.5 / 6.25, each +-3).
- **Edge reference**: every photo ends in the pipeline's convex-hull cut-out; the real end shows only where background
  shows: top / bottom on the mask photos + In2, left / right / corners on In2 (the only photo with background all
  round). Right / top / bottom confirmed by the review within 0.1-0.4 mil. Left edge = In2's face (board end = the
  start of the dark band, Nano_PCB5070_REV_8's convention); the outer photos' wider dark rim at the left end only = shadow.
- **Origin = the bounding-box top-left** (frame.yaml origin_px (365.787, 628.176); U2's top-left ball land at
  ~(584.0, 57.2)).
- **Holes**: H1-H3 plated 61.4 / pads 97.0, H4-H5 plated 41.0 / pads 56.8, pads on F.Cu / B.Cu only, no net
  (inner layers: clearance rings / keyholes only), position = the F.Cu ring centre (the drills sit ~0.8 off: fab
  drill registration). Not step 2: the two netted through-holes (~(508, 55), ~(467, 369), d ~41) and three round
  lands without holes (fiducials?): step 3.
- **For step 4a**: B.Cu rings sit ~(+0.3, -1.5) from the F.Cu rings while the drills agree; the bottom-side photos
  read the bottom edge 0.5-3.5 lower; re-check the left / bottom edges with the per-layer fields. Step-3 fixers f1 /
  f2 (2026-11-27): top-side spans read ~0.3 % short against their whole-mil values (U3's row 207.33 for 208, a free
  scale fit -0.37 %; U5's rows 216.47, maybe 217; J2's tab span 137.2 for 137): check F.Cu's local scale in 4a.
- **For step 8**: H5's pad is 2.4 mil from the bottom-left cut (DRC copper_edge_clearance, the only DRC item); copper
  pours 4.6-7.0 from it (pull-back 18-20 elsewhere).

### Step 3 results: parts (2026-11-27, checkpoint C1)

Drafters p3t / p3w / p3e (`pcb/Compact_Pro_PN_714_REV_D/reviews/step3_*_draft_*.md`), reviewers r3t / r3w / r3e (`..._review_*.md`), fixers
f1-f5 (`step3_fix_f1..f5.md`), re-reviewers rr1-rr3, refixers f6 / f7, final checks rr4 / rr5
(`step3_rereview_rr1..rr5.md`, `step3_fix_f6.md`, `step3_fix_f7.md`); all agents Opus, <= 5 items each after the
drafts. Decision files: `parts/top.yaml`, `parts/bottom_west.yaml`, `parts/bottom_east.yaml`, `parts/holes.yaml`,
26 footprints.

- **80 parts** (incl. H1-H5, TH1 / TH2, FID1-FID6, TP1-TP5 / TP7-TP9); U2 A1 top-right in top view (wiring,
  confirmed independently); U3 23 lands numbered 1..23 from the top (confirmed by the GND pins' wiring); C18 lands
  with KiCad's DNP flag.
- **Land positions on the whole-mil pattern** (the user's choice): each footprint's land steps are the metric pitch
  rounded to whole mils in the phase the photos show (U2 0 / 31 / 63 ...; U3 0 / 10 / 19 / 29 ... 208; J2 20 / 20 /
  19 / 20, tabs -29 / +108; U6 20 / 20 / 19; L3 19 / 20 / 20; R2 16 / 16 / 15; R3 16 / 16 / 16; L2 20 / 20 / 19 and
  L5 20 / 19 / 20 (each its own footprint); U5 / J1 50; X1 39 x 55; U4 26 / 26, columns 83; L1 / L4 63; 0402s
  SMD0402_P39 / _P40 / _P41). Kept as measured where no whole-mil reading fits: U5's rows 216.6 (maybe 217: the
  photos read ~0.3 % short in y, step 4a), L8's pitch 63.45, land sizes everywhere.
- Shapes from the photo: U1's corner lands custom polygons (measured 45-deg chamfers, columns 12.95 / 11.6 wide),
  its diamond 22.2 at its measured centre; L3's corner bars and middle bars with their own inner ends, L3.8 its own
  outer end, its four feet from B.Cu; X1 pads 2 / 4 by Murata's electrode-side view.
- **TP6** = only its printed label (step 7 silk text, no land; the user); the unlabelled test land at (488.6, 316.6)
  = **TP9** (no printed designator).
- Kept (decided): land corners square (etch rounding ~1.5-3.5; incl. L3.1's foot corner r ~3-4, rr5); the U1.5-U1.2
  copper join = both GND (netlist / zones); the copper under U3 = a GND pour + one mask opening (steps 6 / 7; its
  etched corner marks give U3's body outline in step 7); U4's EP top strip 185.35-186.8 = zones step.
- Build: readback 0, **DRC 2** (U1.5-U1.2 4.83: the GND join above; H5's board edge: step 8).

### Step 4 method (netlist; the user's choices 2026-11-27, all as recommended)

- **4a research first** (Opus agents, report only, `pcb/Compact_Pro_PN_714_REV_D/reviews/step4a_research_*.md`):
  - **r4s, the x / y scale**: the step-3 agents found y reading ~0.3 % short against x (the frame's affine x/y ratio
    0.9970). Measure x and y scale separately on the whole-mil land patterns of both faces, the drill holes and the
    outline, and say whether the difference is one board-wide photo anisotropy or local. **The user chooses
    afterwards** (with the numbers and crops): keep one scale (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8) or correct x / y.
  - **r4v, the via survey**: candidate counts by area, every via checked on all 6 layers (blind / buried possible),
    via types and sizes, vias in lands, TH1 / TH2; it sizes the drafting batches.
  - **Results** (2026-11-27): r4s (`step4a_research_r4s.md`): y reads short against x near U2 / U3 (s_y / s_x ~0.9967
    on B.Cu at U2, ~0.9955 on F.Cu; U3's row 207.13 for 208), but not shown board-wide: the long x baselines land on
    round mm in the current frame (H1-H2 28.51 mm, FID1-FID3 24.00 mm), nothing measurable at x < 300 / > 1000, the
    top photos disagree 0.13 % on U3; B.Cu's artwork is 0.10 % longer in y than F.Cu's (the drills agree; the
    registration absorbs it). **The user chose: keep one scale** (the frame stays a similarity, as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8).
    r4v (`step4a_research_r4v.md`): **137 vias, all through** (F / B blobs pair one to one; every inner-only or
    F/B-only spot checked on six layers), no via in a land, misses ~0; **two drill sizes with one ring** (finished
    hole F 6.4 / B 5.9 vs F 8.4 / B 7.8; inner barrels 8.9 / 10.6; ring F 16.2 / B 16.4) and **3 large-ring vias**
    (18.4) at (1093.1, 210.8), (1093.5, 234.8), (1211.9, 214.0); 9 vias of unclear drill; drill sits (-0.9, -0.06)
    from the F ring; B ring - F ring (+0.27, -1.49). TH2 has a large In2 pad (~62), TH1 small In2 / In3 pads.
- **4a drafting split** (r4v's areas, full-height strips): W x 0-545 (27 vias), CW 545-740 (37), CE 740-997 (35), E
  997-1372 (38); drafters vw / vcw / vce / ve (ids VW / VCW / VCE / VE + 3 digits), then one reviewer per area.
- **4a via inventory** (as Nano_PCB5070_REV_8, sized by the survey): drafters by area, **~30-40 vias each**, ring centre on F.Cu (B.Cu
  with a local correction where hidden), no nets; one independent reviewer per area. Then the per-layer registration
  (cubic fields as on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's v3, fitted on the via artwork against F.Cu), the bottom parts re-placed by it, the left
  / bottom outline edges re-checked; a reviewer checks residuals and sample lands.
- **4b readings**: two independent teams, strictly visual (docs/DRAFTING.md), **6 readers per team**: F.Cu, In2, In3,
  B.Cu west, B.Cu east (U2's fan-out), the planes In1 + In4; `netcheck.py` compares; a third reader re-reads every
  difference and every doubtful spot; then a datasheet sense check (all datasheets on hand; U2 = LPC4330 as on Mosaic_PCB604_REV_B /
  Nano_PCB5070_REV_8).
- **Net names**: Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's names where the signal is the same; the sensor's nets after the user's U3 pin list (DATA0-7,
  PCLK, MCLK, FRAME, RW, ARESET_N); **the shutter coil's nets SHUTTER_A / SHUTTER_B** (TH1 / TH2; which is A fixed by
  the reading).

### Step 4a results: vias and photo registration (2026-11-27)

Research r4s / r4v (above), via drafters vw / vcw / vce / ve (`pcb/Compact_Pro_PN_714_REV_D/reviews/step4a_vias_*_draft_*.md`), reviewers rvw /
rvcw / rvce / rve (`..._review_*.md`), registration rg4 (`step4a_registration_rg4.md`), its review rr4a
(`step4a_registration_review_rr4a.md`, with the orchestrator's decisions); all Opus.

- **137 vias, all through** (`pcb/Compact_Pro_PN_714_REV_D/decisions/vias/west.yaml` VW001-027, `centre_west.yaml` VCW001-037, `centre_east.yaml`
  VCE001-035, `east.yaml` VE001-038), position = the F.Cu ring centre (a few from B.Cu with a local offset). **Three
  types, one ring artwork**: S (32; small drill, finished hole 6.2, inner barrel ~9.0; mostly the U3 side), L (101;
  hole 8.05, barrel ~10.9), ring d 16.25 for both (F 16.14-16.18 / B 16.33-16.42); **R** (4: VW027, VE015-017; ring
  18.5, the L drill). The reviews: none missing, none extra, all positions within 0.41 of the F.Cu rings (median
  0.04-0.06), every type right. Drill vs F ring (-0.79, -0.20) (the fab's drill registration); `board.yaml` min_hole
  5.5.
- **Registration** (`frame.yaml: layers`): fields fitted on the via artwork against the F.Cu ring centres (B.Cu rings,
  In1 / In4 anti-pads, In2 / In3 pads + pour clearances, H / TH rings); degree 2 (padded to 10) for B.Cu, In1, In2,
  In3 (the cubic overfits or runs wild at the ends), cubic for In4. Fit rms 0.27-0.55; the review re-measured
  residuals 0.31-0.46 rms with means <= 0.1 and no trend. Field sizes up to 1.7 (B.Cu: dy -1.70 at the top to -1.14 at
  the bottom, B's artwork ~0.1 % longer in y), 2.7 (In1), 1.4-1.8 (In2-In4).
- **Bottom parts re-placed** by the B.Cu field (53 incl. FID4-6; notes give the old value): a near-uniform move of
  (-0.5..+0.07, +1.31..+1.69). Review: U2's 97 clean balls mean (0.00, -0.03), rms 0.36; rectangular lands mean 0.00 /
  +0.02, sd 0.27 / 0.40; TPs / FIDs within 0.23; U4 x +0.42 (below the noise, kept).
- **Outline kept** (orchestrator): the left end re-read with In2's field could sit ~1.1 further left, but In2's field
  is extrapolated there (no vias at x < 40) and In2's arc / the bottom-left cut still start on the drawn outline; the
  bottom edge reads 0..+1.9 outside on the layers (F.Cu 0..+0.4), within the reading uncertainty. The photos' black
  surround is the pipeline's convex-hull cut-out, not background (edge reading by brightness profiles, not `--thr 50`).
- Build: readback 0; DRC (no nets): 15 hole clearances (lands 0.6-4.9 mil from via holes: the original's tight spots,
  step 8; U4.7 vs VE019 = one copper area on the photo, joined in 4b), U1.5-U1.2 4.83, H5's edge, mask bridges (no
  tenting yet), dangling vias.
- For 4b: VE019 joins U4's thermal pad U4.7 on B.Cu (rve: no gap on the photo); TH2 has a large In2 pad.

### Step 4b results: the netlist readings (2026-11-27)

Readers (`pcb/Compact_Pro_PN_714_REV_D/reviews/step4b_read_n{1,2}_{F,BW,BE,2,3,P}.md`), comparison (`step4b_compare_t1t2.md`), third readers
(`step4b_spots_n3_{F,B,I,X}.md`); all Opus, strictly visual.

- **Two teams, 6 readers each** (F.Cu, B.Cu west / east of x 733 -- `netcheck.py` now merges a layer read in parts,
  `B.Cu.west.yaml` + `B.Cu.east.yaml` with `ext:` names across the line --, In2, In3, the planes In1 + In4), each
  0 bookkeeping problems. **In1, In2, In4 the same; 17 layer differences** (F.Cu 8, In3 2, B.Cu 7).
- **Third readers** (seeing neither team's files) settled every difference and every doubtful spot (30 + 1, all high
  certainty):
  - F.Cu, as team 2: J2.2 -> VE038 -> VE015 and J2.3 -> VE034 -> VE017 (team 1 had them swapped); U1.5 joined to U1.2
    (~10 mil neck, as step 3 saw); the west pour cut from the U5 pour at (661-666, 385); VCE010 isolated; U5.3 - VCE032
    joined.
  - In3, as team 1: VCW014's trace ends at VCE018's pad, not in VCW022's island.
  - B.Cu as team 1 (C3.2 / C15.2 / VW025 in the big pour through a 2.6-mil edge strip; C4.2 / TP2 / VW021 / C16.2 / R2.7
    one group; U2.A6 + VCW004 their own island; VE038 joins J1.10 only), except L3.4 / VE021 -> U2.F1 (as team 2).
  - Confirmed as both teams read: the thin links (F.Cu sliver 1.4-2.0 at (1158, 245-313), arc neck 1.6 at (932, 288);
    B.Cu edge strip 2.6, C5.2-C17.2 2.5, U2.A1-A2 2.6, R10.2-R11.2, R3.5-8); In3's pour passes through VCE001 only; the
    VCW032-VE016 In3 trace continuous (scratches only); the In2 islands closed; the plane vias' spokes.
- **The agreed reading `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/`** = team 1 with those settlements (F.Cu = team 2's file; B.Cu east g43
  split); `trackcheck.py` uses it by default. Merged: **68 nets with 2+ pads, 46 pads alone** (`work/Compact_Pro_PN_714_REV_D/nets_final_all.txt`).
  In1 = one plane (33 vias), In4 = two regions (15 / 5 vias); no via on both planes.
- For step 6 (zones): copper necks of 1.4-2 mil on F.Cu (the sliver, the arc, VE023-025's band) would vanish with a 3-mil
  minimum width.

### Step 4 results: sense checks and the named netlist (2026-11-27, checkpoint C2)

Sense checks sP (power, clocks, reset, boot) and sS (signals) against the datasheets only
(`pcb/Compact_Pro_PN_714_REV_D/reviews/step4_netlist_sense_check_P.md`, `_S.md`), a follow-up spot reader n3_Y (`step4b_spots_n3_Y.md`); Opus.

- **No reading error, no part mirrored or rotated.** U3's pin 1 at the top (the user's numbering) confirmed: DATA0..7
  (pins 12..5) reach U2's SGPIO0..7 in exact bit order through the bead arrays L2 / L5; PCLK through R5 to SGPIO10
  (P1_14), FRAME / RW to SGPIO8 / 9 (each also tied to two more balls, as Mosaic_PCB604_REV_B's J3 groups), MCLK from CLK0 through R4,
  ARESET_N to two GPIOs; reversed, GND / VCC would land on data lines. U3's VCC pins 2 / 19 / 21 each from +2V8 through
  one 0 R line of R2, with 2.2 uF + 1 nF each (R2's 4th line spare: R2.5 open).
- Rails as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8: GND, VBUS, VIN (after L1), VIN_LDO (after L27), VDD = the buck output 2.28 V (R19 665k / R24 237k), +2V8
  (U1 LP5907 output), USB0_VDDA3V3, VDDA, VSSA, USB0_VSSA, USB_GND_CONN; boot straps as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 (P2_8 / P2_7 on VDD; OTP
  boot). U5 flash on the same SPIFI balls as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8; U6 (MFi chip) on I2C0 (E6 / D6, R10 / R11 2k2 to VDD), RST from P1_7;
  J2 = micro-USB order (VBUS, D-, D+, ID, cable GND through L4), L3 pins 1-4 to J2, 5-8 to U2, D+ / D- not swapped; J1 =
  TCK, TMS, TDI, TDO, RESET, GND, VBUS, GND, D+, D- (as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8); R3 = 10k pull-ups (TCK, DBGEN, RESET, TMS).
- **The shutter coil** (TH1 / TH2): an H-bridge of four high-drive pins, D8 (P2_3) direct + H10 (P1_17) through R8 on
  TH2, D9 (P2_4) direct + D10 (P2_5) through R9 on TH1, C11 0.1 uF across the coil, no flyback diode (board Mosaic_PCB604_REV_B has the
  same circuit on J3.6 / J3.8). **SHUTTER_A = TH2, SHUTTER_B = TH1** (A on the lower U2 ball D8; sS's rule, the user's
  names).
- Odd but the original's design (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 the same unless said): C7 22 uF on +2V8 (~31 uF on the LP5907's output, its
  datasheet allows 10; Compact_Pro_PN_714_REV_D only; n3_Y confirmed C7.1 on U1.1's band, C7.2 on GND); CLK2 (K6) on GND; a port-6 board-ID
  strap code (F6 / F8 / F9 / H7: Mosaic_PCB604_REV_B 0011, Compact_Pro_PN_714_REV_D 0101, Nano_PCB5070_REV_8 1100); USB0 analogue supply at 2.8 V; VDD 2.28 V; 18 pF load caps on
  the 6 pF crystal; L27 (30 mA) feeds all of +2V8 incl. the sensor; VBAT open (RTC unused); unlike Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 no P2_9-P1_0
  link. U3.3 / U3.22 / U3.23 open, U3.4 only to TP5; TP3 + TP4 both on U3.2's supply branch (n3_Y: TP4 -> VW010 = U3.2's
  fan-out via; U3.3 has no fan-out, R2.5 isolated).
  (2026-12-19, the board-ID check: the port-6 strap is confirmed, on other balls than read here. F9 (P6_5) and F8
  (P6_9) are the model straps, F6 (P6_4), G5 (P6_1) and C9 (P6_11) the revision bits; H7 (P6_0) has no GPIO and is
  unused. Compact_Pro_PN_714_REV_D: model 714, revision 0. Confirmed in `docs/FIRMWARE.md` section 3 and shown in the
  board-ID table on the MCU sheet.)
- **`pcb/Compact_Pro_PN_714_REV_D/decisions/nets.yaml`: 68 nets** (pads of the agreed reading's sets with 2+ pads), names from the two checks
  (board Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's where the signal is the same; new: CAM_DATA0..7, CAM_ARESET_N / FRAME / RW / PCLK / MCLK, CAM_VCC2 /
  19 / 21 -- the orchestrator chose the CAM_ prefix for sP's SENS_ proposals --, SHUTTER_A / B, CP_RST, P1_14, U3_4);
  46 pads join nothing (no net). Every via has its net in `vias/*.yaml` (all 137 join a net).
- Build with nets: readback 0; DRC 137 dangling vias + 335 unconnected (no tracks / zones yet), **2 clearances of the
  original's tight spots** (via P2_2 vs U5.6 SPIFI_SCK 4.64; via VIN vs C23.2 BUCK_FB 4.79; step 8), H5's edge (step 8);
  the earlier hole-clearance / mask-bridge / U1.5-U1.2 items are gone (same nets).

### Step 5 method (routing; the user's choices 2026-11-27, all as recommended)

Sizes from the agreed reading: In2 13 groups (one pour + 12 traces), In3 14 (one pour + 13), F.Cu 48 (17 of them U3's
fan-out at x 300-450), B.Cu 124 (U2's fan-out; 83 two-member links).

- **5a width survey by two surveyors** (Opus, report only): `wso` F.Cu / B.Cu (widths, noise, gaps, ring diameters per
  via type and the face offsets, cut-back rings as found on Nano_PCB5070_REV_8, the thin necks with crops), `wsi` In2 / In3 widths and
  gaps, via pads / anti-pads / reliefs / barrels on In1-In4 per via type (S / L / R), trimmed pads as on Nano_PCB5070_REV_8, TH1 / TH2's
  inner pads -> `pcb/Compact_Pro_PN_714_REV_D/reviews/step5a_width_survey_outer.md`, `_inner.md`. The orchestrator then decides Compact_Pro_PN_714_REV_D's width classes
  (design = raw + layer offset, Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's classes only as hypotheses), the inner via pads (Nano_PCB5070_REV_8's padstack treatment if
  they read larger than the rings) and writes them into docs/DRAFTING.md ("Width classes, board Compact_Pro_PN_714_REV_D") and `board.yaml`.
- **The thin necks** (F.Cu sliver 1.4-2.0 at x ~1158, the arc neck 1.6 at (932, 288), VE023-025's necks ~2, B.Cu
  edge strip 2.6, VW025-R1.1 2.3): decided by the user **after the survey, with its crops** (drawn at the measured
  width as a track, or as a pour neck in step 6); widening for the fab stays a step-8 question (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8: "widen 2,
  keep 2").
- **Three batches, small areas:** batch 1 In2 + In3 (one drafter each); batch 2 F.Cu in 3 areas (west with U3,
  centre, east), ~16 groups each; batch 3 B.Cu in 6 areas (~20 groups each), two waves of 3. Every drafter owns an
  explicit list of reading groups, builds privately (`draw.py Compact_Pro_PN_714_REV_D --work <id>`), checks itself with `trackcheck.py`.
  A commit and a check-in with the user after each batch (checkpoint C3).
- **Review and fixes (the user's rule 2026-11-26, as step 3):** one independent reviewer per area (photos and drawing
  only, never the drafter's notes); its findings go to **fixer agents (~5 findings each)**, then a re-reviewer checks
  only the changed spots. The orchestrator routes findings and does not re-measure single fixes.
- **Geometry as on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8:** exact 0 / 45 / 90 corners on the measured centreline, another angle only where the photo
  clearly shows one (noted); only plain constant-width traces are tracks; pours, wide areas and odd-shaped necks are
  listed for step 6 (zones). Rules: docs/DRAFTING.md "Drafting tracks" (Compact_Pro_PN_714_REV_D's width table after 5a). All agents Opus.

### Step 5a results: width survey, width classes, via pads, the thin necks (2026-11-27)

Surveyors `wso` (outer) and `wsi` (inner), Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step5a_width_survey_outer.md` -- saved by the
orchestrator, the agent could not write it --, `_inner.md`; ~300k / ~316k tokens, 65-67 tool calls each).

- **Offsets** (to add to a raw reading): F.Cu +0.2, B.Cu -0.1 (the rings: F 16.05 / B 16.33 for the decided 16.25),
  In2 -0.5, In3 -0.7 (the inner pads read 16.75 / 16.97: the same 16.25 artwork; with these offsets the inner thin
  traces agree, 2.93 / 2.93, and In2's anti-pad 31.4 / relief gap 9.6 / pad clearance 7.5 equal board Mosaic_PCB604_REV_B's decided pour
  rules), In1 / In4 0 +- 0.3. One reading scatters +-0.1-0.35 along a run.
- **Decided (orchestrator): thin 3, wide 9 mil** (corrected thin means F 2.83 / B 2.74 / In2 2.93 / In3 2.93; wide B.Cu
  runs 8.78, In2 8.92, In3 8.46; wide minus thin on one layer 5.5-6.2, so 3 / 9 rather than Mosaic_PCB604_REV_B's 3 / 8.5; Nano_PCB5070_REV_8's 3.5 / 7.4 /
  9.4 do not fit). Own width: B.Cu VBUS L3.1-VE008 (~4.8). F.Cu has no plain wide trace (its wide copper is pour). B.Cu
  dogbones: 33 thin, 8 wide (VDD / GND / VSSA). Table and rules: docs/DRAFTING.md "Width classes, board Compact_Pro_PN_714_REV_D". `board.yaml`:
  min_track 3, net class track 3 / via 16.25 / 8.05, `via_unconnected_layers: remove_except_start_end`.
- **Via pads: one artwork on every layer** (16.25 S / L, 18.5 R; no `dia_inner`), on In2 / In3 only where joined (bare
  barrel elsewhere). **No trimmed inner pads and no cut-back rings** (both surveys: round within +-0.3; unlike Nano_PCB5070_REV_8).
  Shared build: readback 0, DRC unchanged (2 tight spots + H5's edge).
- **Smallest gaps** (design): ~4.6 on F.Cu / B.Cu (the USB pairs, U3.8 / U3.9's lands, B.Cu g21 to VCW018), In2 4.96,
  In3 5.11 (VCW031's In3 pad bulges toward g12: 2.95 raw, to check). For step 8.
- **The thin necks (the user's choice 2026-11-27, after the crops `work\Compact_Pro_PN_714_REV_D\views\orch\necks_N1-N4.png`): faithful,
  widening in step 8.** N1 F.Cu sliver x ~1158 (1.47), N2 F.Cu arc at VCE022 (1.58), N3 F.Cu necks above VE023-025
  (1.97-2.27), N4 B.Cu bottom-edge strip (2.64): all GND pour necks; step 6 draws them at the photo width (those pours'
  minimum width below the narrowest neck); whether to widen them for the fab (3 mil) is decided in step 8, as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8.
  N5 (B.Cu VW025-R1.1, 2.3-2.8) is a plain thin GND trace: a 3-mil track.
- For step 6: In3's netless wide dead-end run "H2" ((773, 133) - (836, 73.5) - (1046, 73)) as copper without a net;
  plane reliefs on In1 / In4 with diagonal spokes 5.5 wide and an inner copper ring d 20.3 (L) / 18.6 (S), larger than
  the 16.25 via pad (a per-layer via size or a ~9.4 relief gap); plane anti-pads = finished hole + 19.2; VW027 reads
  like an S via on In1 (anti-pad 25.2) but like L on In4 (check its drill); TH1 / TH2 anti-pads ~57 (planes) / ~75 (In2 /
  In3), TH2's In2 pad 61.8 raw, TH1's In2 / In3 ring = the barrel.

### Step 5 batch 1 results: In2.Cu and In3.Cu (2026-11-27, checkpoint C3)

Drafters t2 / t3, reviewers r2 / r3, fixer f3a, re-reviewer rr3; all Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step5_In2.Cu_all_draft_t2.md`,
`step5_In3.Cu_all_draft_t3.md`, `..._review1.md`, `step5_In3.Cu_fix_f3a.md`, `step5_In3.Cu_rereview_rr3.md`; drafters
~300-315k tokens, reviewers ~260-285k, fixer / re-reviewer ~100k).

- **`pcb/Compact_Pro_PN_714_REV_D/decisions/tracks/In2.Cu/all.yaml`** 12 entries T2001-T2012 (11 trace groups; thin, the wide USB_GND_CONN
  VCE015-VE028 and VIN VE009-VE022 at w 9: their diagonals run ~1 deg off 45 on the photo -- 3 intended off-45 segments,
  the reviewer measured 0.8-1.15 deg on the copper edges); TH2's In2 pad joined by the SHUTTER_A trace's end inside the
  hole radius (an end 25.5 from the centre did not connect). **`In3.Cu/all.yaml`** 17 entries T3001-T3017 (13 groups;
  VBUS g06 wide; chamfered bends where the photo rounds them; T3017 = a GND dead-end finger of the pour, `loose` until
  the zones step).
- Reviews (photos and drawing only; ~470 / ~550 cuts): **In2 0 findings**; **In3 1 wrong** (F1: the GND stub at x
  536.6, missing) -> fixer f3a added T3017 -> re-review rr3: ok on all six points (centre ~0.0, dead end 0.04, 3 mil
  into the pour). Paths within 0.5 of the photo (most 0.3), every class right, every end in its via.
- VCW031's In3 pad bulges toward the CAM_ARESET_N trace (photo 4.5-5.6 design, drawn 5.61): a pad shape a round pad
  cannot show, for step 8.
- Shared build: readback 0; trackcheck In2 11 / In3 13 groups joined, 0 extra joins, loose only T3017; DRC the 3 known
  items (via P2_2 vs U5.6, via VIN vs C23.2, H5's edge) + T3017 dangling.
- For step 6 (zones): In2 pour i2g01 + the island in the DBGEN loop (i2g10: VCE002 solid, VCE016 spokes; the DBGEN trace
  ~5.0 design from VCE002's pad, parts of the pour edge ~5.7 from traces, closer than a 7.3 rule); In3 pour g01 (W / E
  halves joined only through VCE001's spokes; VCW020 by one W neck), islands P_E1 / P_S / P_33, the netless "H2" run; the
  reviews list every GND via's join (spokes, C-reliefs, single necks).

### Step 5 batch 2 results: F.Cu (2026-11-27, checkpoint C3)

Drafters fw / fc / fe (west / centre / east), reviewers rw / rc / re, fixer ff1, re-reviewer rrf; all Opus
(`pcb/Compact_Pro_PN_714_REV_D/reviews/step5_F.Cu_*`; drafters ~285-320k tokens, reviewers ~250-270k, fixer ~150k, re-reviewer ~120k).

- **`pcb/Compact_Pro_PN_714_REV_D/decisions/tracks/F.Cu/west.yaml`** 23 entries TFW001-TFW023 (U3's fan-out, 17 trace groups, thin; the west
  pour's plain traces: U3.1-VW009, U3.20-VW025, the U3.18 / U3.20 bridges ~3 mil into the pour, C22.1-VCW006 thin,
  C25.1-VCW001 wide). **`centre.yaml`** 24 entries TFC001-TFC024 (16 groups; wide links U5.1 / 2 / 3 to their vias,
  C25.2-VCW002-R25.1, VCW016-U5.8; the rest thin). **`east.yaml`** 13 entries TFE001-TFE011, TFE013, TFE014 (JTAG /
  reset runs, the USB pair J2 -> VE015 / VE017, J2.4 -> VE021 thin; wide links J2.1-VCE014, J2.5-VCE015, L27.1-VE022,
  the U1 bands U1.1-VE032-VE035-C7.1 / U1.2-VE033-VE036-C7.2; the large pour's links U5.4-VCE031 wide, C27.1-VCE001
  thin).
- Reviews (~1,200 / ~400 / ~260 cuts): **west 1 wrong** (W1, marginal: TFW005's last diagonal aimed at VW006's centre,
  0.5-0.7 off the photo, its bend 0.7 off), **centre 2 wrong + 1 doubtful** (W1 / W2: the missing GND links
  U5.4-VCE031 and C27.1-VCE001; D1: the class of the ~6-mil links C22.2-VCW016 / C27.1-VCE001), **east 1 wrong** (W1:
  TFE012, a 6.8-wide bar east of the N1 sliver, is pour). The orchestrator applied all; D1 thin (docs/DRAFTING.md: a link
  that is all flare and reads <= ~6.5 design is thin; a bar of pour-clearance width is pour). Fixer ff1 applied the
  four; re-review rrf: all four ok (TFW005's diagonal mean x+y 574.91 vs 574.9, bend 0.08 off; the bar's gaps = the
  pour's clearances; TFE013 narrowest 9.27 design, axis 799.96 vs 800.0; TFE014 5.79 design, axis 38.23 vs 38.3).
- The original's tight spots, kept faithful (for step 8): the USB pair J2 -> VE015 / VE017 (photo 4.4-5.2 design,
  drawn 4.60-4.96: 37 DRC items; both traces on their own centrelines within 0.15, spacing within 0.12), CAM_DATA3 / 4
  at U3.8 / U3.9 (photo 4.20-4.57, drawn 4.53: 3 items); via P2_2 vs U5.6 (photo 4.90-5.06, drawn 4.64: the drawn
  square land corner against the photo's rounded one).
- Shared build: readback 0; trackcheck F.Cu 43 groups joined, 0 extra joins, 0 loose, open only g01 / g02 (pours) and
  g47 (U1.5's neck, zones); DRC 42 clearance (37 USB pair, 3 CAM_DATA3 / 4, the 2 known), H5's edge, 3 dangling (the
  two U3 bridges into the west pour, In3's T3017: all wait for the zones).
- For step 6 (zones): the west pour (spokes of VW014, VCW001, VCW006, VCW020, VCW033, C25.1, C22.1; U3.1's broad N
  neck; VW009's ring top; VW025's E neck); the large pour g02 (19 pieces now, incl. the N1 sliver with its finger to x
  1180.3, the strip x ~1175, the region (1158-1178, 312-345), the NE and south pieces); g44 (P_J with VCE016's neck,
  the arc neck round VCE022, the band x-y 638, the VE027 arm, the finger to (1003, 364)); g46 the VIN_LDO area; g47's
  U1.5-U1.2 neck; g24's strip x 801-808 with its fingers (incl. two 1.5-mil tapering ones); the reviews list each
  pour's joins.

### Step 5 batch 3 results: B.Cu (2026-11-27, checkpoint C3)

Drafters ba / bb / bc / bd / be / bf (far west, mid west, BGA west, BGA east, mid east, far east; two waves: ba / bc /
be, then bb / bd / bf with wave 1 in the build), reviewers rba-rbf by x box (0-470, 470-600, 600-735, 735-900,
900-1100, 1100-1372), fixer fb1, re-reviewer rrb; all Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step5_B.Cu_*`; drafters ~230-380k tokens,
reviewers ~230-320k, fixer ~140k, re-reviewer ~110k).

- **`pcb/Compact_Pro_PN_714_REV_D/decisions/tracks/B.Cu/`**: `far_west.yaml` 41 entries TBA001-TBA041 (the R2 / C2 / C3-C5 / C15-C17 / TP1-TP5
  stack, L5 / L2's left links, R4 / R5 / R1 / TP9; +2V8 VW019-C2.2 wide, C2.2-R2.1 and the R2.4-R2.1 strip at an own
  width 7.4; the west pour's plain traces: the 9-mil GND bands C5.1-C17.1, C16.1-C4.1, C3.2-C15.2, C17.1 / C4.1 ->
  VW009, C15.2 -> VW025, VW014 -> C2.1, the links VCW033-C26.1, VCW035-C24.1 wide, N5 and C19.2-VCE034 thin).
  `mid_west.yaml` 23 TBB001-TBB023 (L5 / L2's right links, the traces into U2's columns 10-8, SHUTTER_A / B by TH1,
  CLK0 R4.2 -> U2.K3; F10-VCW018 wide; three diagonals at the photo's 42.7-43.7 degrees). `bga_west.yaml` 30
  TBC001-TBC030 (U2 columns 9-6: dogbones ball centre -> via centre, 0.2-3.1 degrees off 45 by the whole-mil ball
  grid; wide C8, E5, G8, J6; the X-shaped VDD band E5-E4-F4 wide; C26.2-VCW034 wide). `bga_east.yaml` 30 TBD001-TBD030
  (columns 5-1; wide C2, D5 / D4, J3, K5, C24.2-VCE030; the top-edge pour's thin A-row links, A3-B3, A1 -> VCE001 ->
  C20.1). `mid_east.yaml` 27 TBE001-TBE027 (XTAL1 / 2, the USB0_DM / DP pair and USB0_ID, the JTAG / reset runs to J1
  / R3, U6's runs, L3's links; VE031-J1.7 wide). `far_east.yaml` 38 TBF001-TBF038 (VBUS at an own width 4.5, U4's wide
  BUCK_SW / BUCK_FB / VIN, eastg45 L1.2-VE009-C1.1 -> U4.4-U4.5 wide, the R3 / C6-C10 row links, eastg52's VE026 ->
  TP7.1 -> L8.1 and the C23.1 strip wide, VE034-J1.9 / VE038-J1.10 thin).
- Reviews (~330-850 cuts per box): far west 0 wrong, **mid west 1** (W1: TBB002 ran on at 45 along TH1's ring instead
  of turning flat into it; the far-west reviewer saw it too), BGA west 0, BGA east 0, **mid east 2** (W1 / W2: TBE016
  / TBE025 ran along the top of their via rings over bare laminate), far east 0; 0 doubtful. Fixer fb1 applied the
  three; re-review rrb: all ok (TBB002's diagonal x-y 411.30 vs 411.3, its horizontal 55.02 vs 55.0; the stubs 0.13 /
  0.25 off the photo's flares). Confirmed as drawn: the own widths (+2V8 strip 7.3-7.6 design over 47 mil; VBUS mean
  4.57 over 22 cuts: the survey's ~4.8 read high), the 9-mil GND bands in the west pour as tracks (the pour's own
  spokes read 6.7-7.5 raw, the bands 8.45-9.6), the far-east copper the reading called "area" / "spread" as tracks
  (constant 8.5-9.3, parallel edges), C19.1-VCE033 / C19.2-VCE034 thin (6.6-6.9 design, all flare), the bars at x
  ~467.6 / ~392 and the strip x 733-740 as pour, the off-45 diagonals (CLK0 needs its 43.5: an exact 45 would be 0.57
  off at the ends).
- The original's tight spots, kept faithful (for step 8): the USB0 pair (photo 4.3-5.1 design, drawn 4.32-4.78: 11 DRC
  items; each trace on its own centreline); BUCK_SW vs U4.7 (drawn 3.40: the photo's U4.7 has a 45-degree chamfer at
  its bottom-left corner, x - y ~1030.3, which the drawn square land lacks; the real gap ~6.0 design: a footprint
  question); via VIN vs C23.2 (photo 5.1-5.3 design, drawn 4.79: the drawn square land corner against the photo's
  rounded one); C20.1's land ~19.9 x 20.0 on the photo against the drawn 18.95 (the XTAL1 trunk's photo gap to it
  3.7-4.6 design, drawn 5.03).
- Shared build: 278 tracks, readback 0; trackcheck B.Cu 112 groups joined, 0 extra joins, 0 loose, open or not drawn
  only pours / areas (below); F.Cu 43, In2 11, In3 13 joined as before; DRC 55 clearance (37 F.Cu USB pair, 3
  CAM_DATA3 / 4, 11 USB0 pair, 2 BUCK_SW vs U4.7, via P2_2 vs U5.6, via VIN vs C23.2), H5's edge, 3 dangling tracks
  (the U3 bridges, In3's T3017), 49 dangling vias (they join through the planes / pours).
- For step 6 (zones), B.Cu: the big west GND pour (westg01 + eastg29) with its bottom-edge strip, N4, the bars at x
  ~467.6 and ~392, the C3.2 / C15.2 / VW025 piece, the spokes and necks of VW014, C2.1, C5.1, C17.1, C16.1, C4.1,
  VW009, R1.1, VCW033, C26.1, C24.1, VCE031, VCE034, C19.2; the top-edge GND pour (eastg01) with its four spokes into
  U2.A5-A2 (~6.5-6.8 raw); the pour under U6 (eastg34: U6.1, VE005, C18.1's spokes); eastg43's pour (VCE016's E spoke,
  VCE021's W spoke, VCE014's bay); eastg61's area (VE037, J1.6, J1.8); eastg44's region VE014-VE018 and the strip x
  ~1163-1169; eastg47's U4 area (the VE012-VE013 bar, U4.6 / U4.7, VE019, VE020); eastg46's piece by VE010; eastg53's
  piece below C10.2 with its stem, L4.1's neck, the band y ~312-322; eastg55, the bottom-right pour (VE033, VE036).
  Photo facts: the far-east top GND pour is two pieces (VE006 / VE010; no copper under H2); VE032 / VE035 are bare
  rings on B.Cu. The reviews list each pour's joins.

### Step 6 method (zones; the user's choices 2026-11-27, all as recommended)

- **Order (user): survey, plane pilot, pours in three batches.** 6a: two surveyors measure Compact_Pro_PN_714_REV_D's own pour rules (`zso`
  outer F.Cu / B.Cu, `zsi` inner In1-In4: clearance per object type, anti-pads, the plane reliefs, the joins of pads
  and vias, edge pull-back per outline segment, narrowest necks, free edges, islands, copper without a net, copper
  text, the places one rule cannot reproduce; Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's values only as hypotheses) ->
  `pcb/Compact_Pro_PN_714_REV_D/reviews/step6a_pour_survey_{outer,inner}.md`; the orchestrator decides `pcb/Compact_Pro_PN_714_REV_D/decisions/rules.yaml`. 6b: the In1 /
  In4 planes (one drafter). 6c: the pours in three batches: In2 + In3 (one drafter each), F.Cu (two areas), B.Cu (two
  or three areas). Each area: an independent reviewer (photos and drawing only), fixers (~5 findings each), a
  re-reviewer. All agents Opus. A commit and checkpoint C4 after 6a + 6b and after each pour batch.
- **Method as on Nano_PCB5070_REV_8** (docs/DRAFTING.md "Drafting zones"): outline + measured rules, joins as on the photo (spokes, solid,
  closed rings), report-only `zonecheck.py`; edge pull-back traced per segment as measured (Nano_PCB5070_REV_8's final choice); plane
  reliefs by Nano_PCB5070_REV_8's `disc` mechanism (Compact_Pro_PN_714_REV_D, step 5a: copper disc d ~20.3 L / 18.6 S, four diagonal spokes ~5.5).
- **Where the photo's gaps differ from a layer's rule** (e.g. In2's pour ~5.0-5.7 from the DBGEN trace but ~7.5 from
  pads): the survey lists the places; they go to the user with crops.
- **The thin necks N1-N4** at the photo width (the user's step-5 choice; widening in step 8).
- **Copper without a net** (In3's wide run between the I2C0_SCL / SDA traces, (773, 133) - (836, 73.5) - (1046, 73),
  crop `work/Compact_Pro_PN_714_REV_D/views/orch6/q_h2run_In3.png`; any floating island the survey finds): no-net zones outlined to the photo
  and kept (island removal off), as on Nano_PCB5070_REV_8.
- **The copper text "N27WP" on F.Cu (user, after the crop `work/Compact_Pro_PN_714_REV_D/views/orch6/q_n27wp_F.png`): copper text + pocket**:
  a KiCad stroke-font text on F.Cu (height, stroke and position fitted to the photo; the letter shapes differ slightly
  from the original's font) and the pocket (x ~323-449, y ~43-80, rounded corners) traced as a hole in the GND pour.
- **Step-5 tracks inside pours stay tracks**; one becomes pour fill only where the fill makes the same copper (the
  reviewer checks).

### Step 6a results: Compact_Pro_PN_714_REV_D's pour rules (2026-11-27)

Surveyors `zso` (F.Cu / B.Cu) and `zsi` (In1-In4), Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step6a_pour_survey_outer.md`, `_inner.md`; ~400k
tokens, 84 / 68 tool calls each; every via measured on every layer).

- **Decided (orchestrator), `pcb/Compact_Pro_PN_714_REV_D/decisions/rules.yaml`** (custom rules, zones only; design values): F.Cu pour to lands
  **7.2**, to tracks **7.0**, B.Cu **7.3** / **7.1**, both to via rings **7.5** (track < land < via by ~0.2 each,
  every type within +-0.3 of its rule); H4 / H5 rings 9.0 (H1-H3 take the land rule); zone to zone (other net) = the
  lands value as a floor (the drafters trace those gaps: 8.4-12). In2 / In3: to via pads **7.6 / 8.0**, to tracks
  **7.2 / 7.3**; **one knockout for every via, pad or not** (d 31.5 S / L, 33.7 R): hole clearances by via type, In2 S
  12.65 / L 11.7 / R 12.8, In3 12.7 / 11.8 / 12.9 (KiCad: S = `B.Hole < 0.18mm`, L = `B.Hole > 0.18mm && B.Diameter <
  0.45mm`, R = `B.Diameter > 0.45mm`, tested); TH1 / TH2 d 75.3 (TH2's In2 pad 7.0), H1-H3 d ~112, H4 / H5 d ~59.5.
  In1 / In4: via anti-pads = hole + 19.2 (hole clearance **9.6**; VW027 on In1 8.6: its anti-pad 25.3 there), big
  holes hole + ~16 (**7.9**). Test fill (a temporary full-board zone, removed): knockouts In1 L 27.29 / S 25.44 /
  VW027 25.29, In2 L 31.49 / S 31.54 / R 33.69, as surveyed.
- **Drawn per element (not rules):** pad reliefs F.Cu gap 8.75 / spoke 6.9, B.Cu 8.95 / 6.8; via reliefs F.Cu 9.4 /
  7.1, B.Cu 9.6 / 6.9, In2 9.5 / 6.8, In3 9.35 / 6.7, spokes at 0 / 90 deg only; the joins per pad / via as listed in
  the surveys (one- / two- / three-spoke joins, bands, broad necks, solid). **Plane reliefs In1 / In4**: copper disc d
  = hole + 12.2 (L 20.25 / S 18.4) centred on the via artwork, relief gap 7.45, four spokes **5.4** at exactly 45 /
  135 / 225 / 315 deg (In1 131 of 132, In4 79 of 80 spokes found; the missing / narrowed ones listed). **In4's slot**
  (g01 VDD north / g02 +2V8): 11.3 +- 0.4 (n 46), its first part (x 421.5 from the top, then x - y 290.6 to VW013)
  21.3; 0 / 45 / 90 pieces, corner points in the survey, the U's top-left corner rounded, T-junctions into the top /
  right pull-back, H2's anti-pad merged into it.
- **Edge pull-back per segment** (the user's choice; design, all layers alike within ~1): top **24.7-26.1** (~7 more
  than the other sides on every layer), bottom 17.6-18.7 (F.Cu / B.Cu bow from 19.95 at x 120 to 18.67 at x > 800),
  left 16.5-17.8, right 16.1-18.0; B.Cu eastg47 right of U4.7 **30.0**. The **top-left corner** of every layer is the
  copper's own arc (R ~132-144 about ~(150-160, 158-167), not concentric: pull-back 24 -> 37-39 -> 31); the
  **bottom-left** follows the chipped cut (an arc R ~87-95 on F.Cu / B.Cu, ragged inside; 3.9-14 from the drawn arc);
  no pour in the right corners (F / B, In2 / In3: H2 / H3's clearances), the planes' right corners sharp.
- **Board edge clearance 3.5 (provisional, `board.yaml`)**: KiCad clips the fills there; the pours come within 3.9-4.6
  of the bottom-left cut. The final value is a step-8 question (Nano_PCB5070_REV_8: 4); H5's pad (2.4) stays a DRC item.
- **min_width per zone** just below its narrowest copper that carries a join: F.Cu pours with the necks N1-N3 / N2 1.4
  (N1 1.47, N2 1.58, N3 1.97; g24's two dead-end fingers 1.42-1.64 partly vanish), B.Cu 2.5 (N4 2.70, formed by R1.1's
  relief gap + the bottom pull-back), In2 / In3 / planes 2.5 (In2's narrowest join 4.5; the planes' slivers 0.66-1.8
  between anti-pads and reliefs join nothing and vanish, as on Nano_PCB5070_REV_8).
- **Islands / no net / text:** no floating island on F.Cu / B.Cu; In3 P_E1 (x 766-795, y 175-250 + a ~10-wide NE
  finger to (832, 134)) floating -> a no-net zone; In3's netless run (axis y 73.4, 8.35 wide; the 45-deg leg x + y
  ~909.5, 5.8 wide; W end rounded, tip (772.7, 133.3); E end square at x ~1046 with its SE corner chamfered) -> a
  no-net zone (the user's choice; its own rule where its traced outline sits closer than the track rule). Pieces
  joined by one via only: F.Cu VCW028, VE029; B.Cu VCW001's strip, VE006's piece; In2 VW025's island, i2g10; In3 P_S,
  P_33. In2's pale patch (780-790, 350-370) is see-through, not copper. **N27WP** (F.Cu): pocket x 318.84-449.04, y
  39.53-77.58 (design), corners r ~3.5 (= the text's ink box + 7.3-8.0); letters ink x 326.0-441.4, y 47.3-69.7 (cap
  ~21-22, baseline ~69.7), strokes ~2.4 design; the original font is proportional with tapered strokes (KiCad's stroke
  font will differ slightly, the user's choice). No other copper text.
- **Known differences kept by the user's choice (2026-11-27, crops `work/Compact_Pro_PN_714_REV_D/views/orch6/q6_*.png`): one rule per layer
  and type**, a local rule only where the rule would cut off copper that carries a join. The photo's gap is 1-2 mil
  narrower than the rule at: In2 C320 / C311 (off-centre channels of SHUTTER_A / i2g03: one side 5.7-6.8), VIN (i2g13,
  5.8), TE (T_e's gap 6.4; the strip under it 4.5 -> ~3.7); In3 P_S (5.4-6.2), g07 NE (5.7), g06 S (6.2-7.2), g11
  (asymmetric), VCE014's pad - VCE016's pour (6.4); B.Cu L5BAR (the bar between the L5 / L2 rows 5.6-6.8 from the W
  row); F.Cu LOWLAND (six land sides 6.3-6.85), VE023 (8.1), TH1 (6.4-8.4). **LCORN**: KiCad rounds the knockout at a
  land corner with r = the clearance (~7.3), the original with r ~3.5: ~1.5 more copper on each land corner's diagonal
  (KiCad cannot do otherwise; accepted). U3's row on F.Cu: the pour edge is a straight free edge x 298.4-299.1 (with
  notches at U3.2 / U3.17 / U3.21 / U3.23, a bump at U3.19): traced in the outline.
- Tool: `zonecheck.py` has board Compact_Pro_PN_714_REV_D's reading offsets (F +0.2, B -0.1, In2 -0.5, In3 -0.7, In1 / In4 0).

### Step 6b results: the planes In1 / In4 (2026-11-27, checkpoint C4)

Drafter `zp`, reviewer `rzp`, fixers `fp1` / `fp2`, re-reviewers `rrp` / `rrp2`; all Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step6_planes_*`;
drafter ~460k tokens, reviewer ~290k, fixers ~260k / ~230k, re-reviewers ~240k / ~110k).

- **Files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/planes.yaml` ZP01 In1 GND, ZP02 In4 VDD, ZP03 In4 +2V8 (`min_width` 2.5);
  `joins/planes.yaml` 51 entries (In1 31, In4 20): the standard relief (disc 20.25 L / 18.4 S, gap 7.45, spokes 5.4 on
  the diagonals), exceptions as on the photo (missing: In1 VE005 NE, In4 VE007 SE; narrower: In1 VCE001 NE 4.4 / NW
  4.5, VCE021 NE / NW 4.5, VE018 SW 4.3; In4 VCW002 NE 4.4, VW020 SW 4.35, VCE030 SW 5.3 (rrp: narrower in effect),
  VE032 NW 4.8; wider: In1 VE010 NE 6.9, VE029 SE 7.3, In4 VE023 SE 7.25; scratches kept at 5.4); `rules/planes.yaml`
  RP01 / RP02 (VCW036's knockout of ZP02 stops at the slot's VDD edge, `B.intersectsArea('ZP03')`; VCW013, the other
  SPIFI_CS via, keeps its anti-pad); `vias/east.yaml` VE012 / VE013 In1 pads 11.8 / 10.95 (`dia_layers`).
- **Edges per segment** (drafter; the reviewer: every edge within ~0.5): In1 top 24.60, bottom 17.66, left 16.63,
  right 16.46; In4 25.15 / 17.42 / 16.67 / 16.87; the bottom rises toward the bottom-left on both layers (In1 2.2, In4
  1.4: one tilted piece from x 473 / 545); top-left own arcs (In1 R 135.36 about (151.99, 159.96), In4 R 135.65 about
  (152.32, 160.80)), tangent to the side lines; the bottom-left traced through measured points along the cut (through
  H5's merged anti-pad); right corners sharp. Traced extra pockets: In1 the VCW024 -> VCW028 tab; In4 the
  VCW008-VCW009 bar, the VE009-VE012 bar, the VW021 / 022 / 025 cluster, the lobe below VW013 / VW016, VW001's neck
  into the slot, VCW035's tab into the slot.
- **In4 slot**: 11.3 (first part 21.3; the step lies just before VW013), 0 / 45 / 90 pieces; the drafter corrected the
  survey: the U's two top corners are 45-degree chamfers (not an arc), and the east end leaves y 423.55 diagonally to
  (1159.4, 396.5) through VE038's / VE034's anti-pads; the reviewer (27 cuts) found route, widths and corners right.
- **VE012 / VE013 on In1** (23.4 apart, one shared gap bar on the photo): their per-via relief keep-outs would cut
  each other's spokes, so both vias join solid and the photo's seven gap bars are traced as holes of ZP01 (the
  orchestrator's decision, no tool change); their In1 pads 11.8 / 10.95 so the shared bar stays bare -> DRC 2
  annular_width + 2 via_diameter (step 8).
- **Tool: `board.yaml relief_disc_overlap`** (found by the re-review rrp): the relief keep-outs overlapped a join's
  copper disc by 0.5 (meant for pads), so every disc came out 1 mil smaller in diameter; board Compact_Pro_PN_714_REV_D sets 0 (drawn r 10.12
  L / 9.19 S, photo means 9.98-10.10 / 9.26-9.31). Boards Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 keep the default (their plane discs are 1 mil smaller
  than written; not rebuilt).
- **Reviews**: connectivity right on both layers (every via joined to / isolated from the right region as on the
  photo; trackcheck In1 1 / In4 2 groups joined, 0 open / EXTRA JOIN / loose). rzp: W1-W6 (VE012 / VE013 pads, four
  spoke widths, VCW034-VCW036 above the slot, VE033 / VE036's bar) and D1-D3 -> fp1 -> rrp (3 more: VW025, VCE030,
  VE032, and the disc) -> fp2 -> rrp2 ok.
- **Known differences, accepted** (zoom-level or KiCad limits; for step 8 where marked): VCE030's SW spoke joins
  through a 2.0 neck (photo ~4; below min_width, kept by KiCad; VCE030 joins through its other spokes too: step 8);
  VE033 / VE036's shared bar 0.85 too tall per side; TH2's In1 anti-pad 1.8 SE of the drawn one (In4 matches:
  registration); VCW035's anti-pad centred ~2.2 below the via (62.6 mil^2 at its top); VCW034's S gap end (7.8 mil^2);
  VE029's SE spoke 0.85 off-centre (KiCad spokes are centred); VE012 SE / VE013 NW ~0.6 wide; VW021's / VCE032's
  anti-pads 0.3-0.55 larger than the photo's; KiCad's sharp relief-sector corners against the photo's rounded gap ends
  (small corner slivers at every relief); VCW016's sliver below min_width.
- **Build** (`--work fp2`, all decision files): readback 0; DRC 55 clearances (the routed copper's tight spots, step
  8), H5's edge, 2 annular + 2 via_diameter (VE012 / VE013); zonecheck In1 MISSING 3116 / EXTRA 425 mil^2, In4 1053 /
  255 (mostly the light via barrels, slivers below min_width, the relief corners). Shared build `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D` rebuilt after
  the user closed KiCad (2026-11-27): readback 0, the same DRC, trackcheck In1 1 / In4 2 joined.

### Step 6c batch 1 results: the In2 / In3 pours (2026-11-27, checkpoint C4)

Drafters `z2` (In2) / `z3` (In3), reviewers `rz2` / `rz3`, fixers `fz3a` / `fz3b`, re-reviewer `rrz3`; all Opus
(`pcb/Compact_Pro_PN_714_REV_D/reviews/step6_In2.Cu_*`, `step6_In3.Cu_*`; drafters ~430k / ~500k tokens, reviewers ~355k / ~370k, fixers ~180k /
~220k, re-reviewer ~160k).

- **In2 files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/in2.yaml` Z201 the main GND pour (i2g01, priority 0; one fill piece through every
  neck), Z202 island Q (i2g10: VCE002's single E link, VCE016 W / E / S), Z203 VW025's island (its E spoke),
  `min_width` 2.5; `joins/in2.yaml` J2001-J2028 (the standard gap 9.5 / spoke 6.8; VW009 E 8.6; VE020 gap 6.2, N 4.9 /
  E 8.7 / S 4.2; VE012 gap 7.8, VE013 8.4 (their smaller reliefs keep the copper bridge to VE009); the survey's narrow
  VW014 W / VE010 S readings were scratches); no local rule. Edges: top y 26.01, right x 1354.33, bottom y 453.35 (one
  line: the survey's rise at x 200-330 not confirmed), left x 17.02; top-left own arc R 136.99 about (154.01, 163.03);
  the bottom-left traced through 17 points, the left copper's free end above H5 (y ~357); right-corner chords inside
  H2's / H3's knockouts (the rule left a corner piece the photo has not); the U2 laminate field traced; six traced
  pockets where the rules leave copper the photo has dark (VCE033 / VCE034, VE019 / VE020, VW008 / VW011, S of VE028,
  T2002 / VW020, S of VE012 / VE013).
- **In3 files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/in3.yaml` Z301 the main GND pour (g01, priority 0, one fill piece; its W / E
  halves join only through VCE001's W / E spokes, as on the photo), Z302 P_S (VCW022), Z303 P_33 (VCW033 and the
  finger over the GND track T3017: fill 3.16 vs photo 3.7, the track keeps its shape; T3017 now joined), Z304 P_E1 (no
  net, `island: never`, its NE tip traced round), Z305 the netless run (no net; axis y 73.58, 8.3 wide; the leg x + y
  909.74, 5.8 wide; W end rounded, E end square with its SE corner chamfered) with its own rules `rules/in3.yaml` R301
  clearance 5.6 / R302 hole_clearance 9.5 (its photo gaps 5.9-6.9 design, closer than the In3 rules); `joins/in3.yaml`
  J3001-J3026 (standard 9.35 / 6.7; VE018 solid; VW014 S 3.2; VE027 W 6.7, VE037 N 6.35, VE036 S 5.35 (fixer fz3a: the
  narrow readings were scratch-split); where the photo departs from the agreed reading, both the drafter and the
  reviewer read: VW025 W / E spokes (the reading: solid), VE029 also E, VE036 also S). Edges: top y 26.11, bottom y
  453.77 (x 475-1296; a line rising to x 127 west of it), left x 17.05, right x 1354.30; top-left own arc R 135.52
  about (152.57, 161.63); the bottom-left 14 points, a flat free edge above H5 (y 350.25); right-corner cuts through
  H2's / H3's knockouts (the corners are bare laminate); the laminate region below g11 / the BGA field / the south row
  along the other-net centrelines, free edges traced; holes where the photo's anti-pads merge (VE023 / VE024, VCE022 /
  VCE023 W side, VE016's loop, VE029 / VE034, VE033 / VE036) and TH1's corner notch (fixer fz3b).
- **Reviews**: In2 (rz2): **0 wrong**, 3 doubtful: D1 TH2.1's SW flare into trace A (~350 mil^2): a teardrop, **step
  8**; D2 seven narrow tips / wedges below ~4.5-5 that the original leaves out (~250 mil^2, no join; KiCad keeps fill
  down to min_width 2.5, a larger min_width would endanger the T_e strip 4.0 and the (688, 56) neck 4.5): accepted; D3
  VW010's knockout ~1.5 smaller: accepted. In3 (rz3): **5 wrong** (W1-W3 three spokes drawn narrow from scratch-split
  readings, W4 fill spikes in concave clearance corners (11 spots), W5 P_E1's square tip) -> fz3a (W1-W3, W4 a, W5) +
  fz3b (W4 b, c, e, g, h; the smaller spikes accepted) -> rrz3: 7 ok, VE036 S (5.36 vs the mid-gap 6.2) and the VCE022
  / VCE023 edge (a 0.8-1.0 strip) small: accepted (zoom-level), VE034's knockout larger on the photo: the rule.
  Connectivity right everywhere (both reviews).
- **Known differences, accepted** (one rule per type, the user's choice; KiCad limits; zoom-level), in addition to the
  step-6a list: In2 VW010's knockout ~1.5 small; the (688, 56) neck 4.2-4.5 in the fill (photo 6.0) and the T_e strip
  3.9-4.0 (4.5), both joined; ~1.5 slivers in the VIN / L / A3 channels; the seven narrow tips / wedges; H2's anti-pad
  ~1.4 larger SE on the photo. In3 VCE013 / VCE020 E sides 6.0-6.5 (rule 8.0); VE015's anti-pad ~1.2 W off-centre (85
  mil^2); VE026's, VCW002's, VCE015's, VCW005's anti-pads smaller, VE034's larger, VE023's ~1.7 W; P_E1 - VCE018 7.3
  (8.0) and P_E1's E edge vs g05 8.0-8.3 (7.3); VCW006's relief ~1 smaller; KiCad's sharp concave clearance corners
  (the smaller spikes, 14-33 mil^2, thick < ~3.8); P_33's finger fill 3.16 (3.7); VE036 S 5.36 (mid-gap 6.2); VE037 N
  6.35; the BUCK_MODE copper round VE016 bigger on the photo (29 mil^2: a flare, step 8).
- **Build** (shared `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`, 2026-11-27, KiCad closed): readback 0; DRC 55 clearances (the routed copper's tight
  spots, step 8), H5's edge, 2 annular + 2 via_diameter (VE012 / VE013 on In1), 2 isolated_copper (the no-net zones
  Z304 / Z305: kept, the user's choice), 2 dangling tracks (the U3 bridges into the F.Cu west pour), 1 dangling via
  (VCW023, CAM_RW, joined on B.Cu only: step-5 routing); 11 unconnected (the F.Cu / B.Cu pours, next); trackcheck In1
  1, In2 13, In3 14, In4 2 groups joined, 0 open, 0 EXTRA JOIN (In3: the two no-net zones `loose` by design); F.Cu 43
  joined / 3 open, B.Cu 112 / 5 (their pours); zonecheck In2 MISSING 1231 / EXTRA 4392 mil^2, In3 1767 / 5338
  (grinding scratches, stains, the known differences).

### Step 6c batch 2 results: the F.Cu pours (2026-11-27, checkpoint C4)

Drafters `zfw` (west: g01, VCW028's piece, g24, the N27WP text) / `zfe` (east: g02, g44, VE029's piece, VIN_LDO, g47),
reviewers `rzfw` / `rzfe` on the combined build `rfx`, fixer `fzf1`, re-reviewer `rrzf`; all Opus
(`pcb/Compact_Pro_PN_714_REV_D/reviews/step6_F.Cu_*`; drafters ~480k / ~550k tokens, reviewers ~335k / ~310k, fixer ~175k, re-reviewer ~120k).
Tool change first: `zonecheck.py` counts copper-layer graphics (the text) as drawn copper, `view.py --fill` fills
them.

- **West files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/fcu_west.yaml` ZFW01 g01 (priority 0; 10 holes: the N27WP pocket x 318.86-449.05,
  y 39.52-77.58, corners r 3.3; U3's TL / BL body-mark pockets (outer edges x 91.7 / 91.1); the U3 column's straight
  free edge x 298.68 with the notches at U3.17 / U3.21 (296.3), the bump between the bridges (300.1-301.0) and the TR
  / BR marks (the survey's U3.2 / U3.23 'notches' are those marks' arms); VW009's west pocket; five small squares at
  C22.1's / C25.1's relief corners (KiCad rounds a pad relief's outer corners with r = the gap, the photo ~3); the
  arrow tip beside C22.1), ZFW02 VCW028's piece (priority 2), ZFW03 the g24 strip (priority 4, its west edge traced);
  `min_width` 1.4; pad reliefs thermal 8.75 / 6.9; `joins/fcu_west.yaml` JFW001-JFW016 (VW014 4 spokes; VW009 N; VW025
  E; VCW001 S / W + the bar to C25.1; VCW006 N / W only (its E side dark, S the 3-mil track); VCW020 N / W; VCW033 E /
  S (no N spoke on the photo, unlike the reading); VCW028 E / S; C25.1 E / S; C22.1 W / S; R26.1 / L7.1 / C13.1 E
  only; U3.1 / U3.18 / U3.20 solid by their neck / bridges); no local rule. `graphics/copper.yaml` GF01-GF05: **N27WP
  as five single-letter KiCad texts** (fixer fzf1: one string drew the 7 twice as wide as the photo's), each fitted to
  its photo letter's ink box (N 325.9-344.7, 2 350.6-364.6, 7 373.2-384.1, W 389.6-417.7, P 424.0-441.8; y 47.2-69.8),
  h 20.7, stroke 1.9 (63 cuts; the survey's 2.4 read the tapered strokes' wide parts); the font's own 7 / W shapes
  differ (accepted). Edges: top y 25.61 (raw 25.71), left x 17.71, the bottom bow traced (19.9 at x 137 -> 18.9 at x
  510, then 18.84), top-left own arc R 137.28 about (155.33, 161.76), bottom-left own arc R 98.5 about (115.47,
  353.32) ending on H5's 9.0 ring.
- **East files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/fcu_east.yaml` ZFE01 g02 (priority 1, `min_width` 1.4; one fill piece through N1
  (~2.0 drawn, photo 1.85-2.0 design) and the ~6.8 bar east of it; holes: ZFE02 / ZFE03's outlines and VCE021's closed
  dark pocket (GND, unjoined on F.Cu)), ZFE02 g44 P_J (priority 5; N2 the arc round VCE022, the band to VE027, the
  finger to x 1002.6), ZFE03 VE029's piece (priority 6; N3), ZFE04 VIN_LDO (priority 9, solid; traced, the GND edges
  facing it traced: 12 + 12 points), ZFE05 g47's U1.5-U1.2 neck (GND, solid; the track TFE011 does not touch U1.5);
  `joins/fcu_east.yaml` JFE001-JFE024 (three spokes VCW035, VCE034, VE037, VE019 (W 9.3 wide), VE013, VE005, VCE001 (N
  none); two VCW022, VCE026, VCE031, VE020 (E none: the right strip is cut there), VE018, VE012, VE029; one VCE016 S,
  VE027 W (gap 10.9); four VE006, VE010, VE011, VE014; lands R22.1 / C27.1 E / S / W (R22.1 no N join), C14.1 N / S +
  a 10.6 E link, U5.4 E only (gap 10.0)); no local rule. Edges: top y 25.59, right x 1353.94, bottom y 453.41; H2's
  corner a 45-deg chord (1290, 25.59) -> (1353.94, 89.53), H3's tip cut (1353.94, 389) -> (1349, 378); free edges
  traced (the NE strip's rounded top and west edge x 840.2, the centre piece's 45-deg edge x + y 918.70, its lobe
  round VCW028 r 17.6). g01 and g02 meet only at a point at VCW034's centre (VDD): no overlap, no extra join.
- **Reviews**: west (rzfw) **0 wrong**: connectivity, every join, edges (top / left / arcs within 0.1-0.4), the U3 row
  (76 cuts), pockets right; D1 the letters (the 7 / W 5-7 off inside the right ink box) -> fixer fzf1 (five letters);
  D2 four places where the photo's gap is 1.1-1.9 wider than the rule (BUCK_MODE y 377.4 / VCW028's piece, ZFW02's
  east strip top, the CAM_RW piece (480-505, 333), FID1's eccentric clearance): accepted. East (rzfe) **1 wrong**: W1
  the step-5 track TFC013's end at L6.2 (the photo turns horizontal at (842.3, 177.6)) -> fzf1: path `[L6.2, [842.1,
  178.1], VCE008]`; D1 five one-sided track gaps 7.9-8.3 vs the rule 7.0 (P_M E / TDI, P_M W / BUCK_MODE, P_J /
  TMS_SWDIO, the strip x ~1175 / USB_DM, the south pour's top / RESET_N; ~1-1.3 more copper over 25-100 mil): accepted
  (one rule per layer and type, as on In2 / In3). Re-review rrzf (build fzf1): the letters N / 7 / W / P ok (box edges
  within ~0.3; the 7's foot and the W's middle peak are the font), the 2 ~0.6-0.8 short at top / bottom (marginal);
  TFC013 ok (corner at the measured lines' crossing within 0.25); the pour tip beside it (849.6, 184.6) ~2 too far
  west (6.3 mil^2, KiCad's fill corner): both leftovers zoom-level, accepted (no over-polishing). Connectivity right
  on both halves (both reviews, trackcheck).
- **Known differences, accepted** (in addition to the step-6a list): the wider one-sided gaps above (east D1, west
  D2); LOWLAND-type land sides not on the 6a list (R22.2 E 5.5-5.8, L27.1 N 5.6, J2.MP N 5.6-5.8); TH2 W gap, R25.2 W,
  C12.2 W; via / H1 / FID3 / VE008 / H2 clearances ~0.6-1.5 off-centre or larger on the photo; the original's
  lens-shaped relief petals vs KiCad's square-ended ones (small corner slivers); KiCad's rounded relief and land
  cut-out corners (LCORN); KiCad's sharp fill corners where two clearances meet (~2-2.5); H2's / H3's tips +-1-2 at
  their very ends; g24's y 125.6 finger stops at x ~816 (1.3 between the land rules, below min_width 1.4); g24's stubs
  ~1-1.4 wide near the strip; trace flares (teardrops, step 8); the font's 7 / W shapes and the 2 ~0.6-0.8 short at
  top / bottom; ZFE01's west tip beside TFC013 ~2 too far west (6.3 mil^2); TFC013's sharp corner where the photo's
  bend is rounded (<= 0.7).
- **Build** (shared `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`, 2026-11-27, KiCad closed; 19 zones, 5 graphics): readback 0; DRC 63 (55 routed-copper
  clearances, H5's edge, 2 annular + 2 via_diameter at VE012 / VE013, 2 isolated copper (In3's no-net zones), VCW023
  dangling); the U3 bridges no longer dangle; 4 unconnected (all B.Cu, next); trackcheck F.Cu 48 groups joined, 0 open
  / extra / loose, B.Cu 112 joined / 5 open (its pours); zonecheck F.Cu west box MISSING 387 / EXTRA 937 mil^2 before
  the letters fix (letters box 137 / 330 -> 146 / 178), east box 437 / 1294 (the known differences, teardrop flares,
  stains).

### Teardrops fitted to Compact_Pro_PN_714_REV_D's own flares (2026-11-28; a step-8 item done early)

The user (2026-11-28): "configure teardrops (we have them for other pcbs)": a step-8 item done early, as Mosaic_PCB604_REV_B's step 9 /
Nano_PCB5070_REV_8's 8d (teardrops fitted to Compact_Pro_PN_714_REV_D's own flares). Drafter `tdc`, reviewer `rtdc`, fixers `ftd1` / `ftd2`, re-reviewer
`rrtd`; all Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/teardrops_*`; drafter ~420k tokens, reviewer ~330k, fixers ~290k / ~330k, re-reviewer
~190k).

- **Tool change** (commit 730b3ef): per-pad / per-via teardrop classes, `pcb/Compact_Pro_PN_714_REV_D/decisions/teardrops/*.yaml` `{id, at
  (REF.NUM or via id), teardrop: <class> | false, note}` (docs/METHOD.md "Decision file fields"): KiCad keeps teardrop
  settings per pad / via, so a land with a 9-mil track gets its own flare while its land type keeps the thin-track
  class. Tested on Compact_Pro_PN_714_REV_D and the self-test (readback 0).
- **Classes** (`board.yaml teardrops:`, all curved, `prefer_zone: false`): via length ratio 0.5 / width ratio 0.8
  (13.0 wide at the ring, 8.1 long; R vias 14.8 x 9.25); round (U2's balls, TP pads, J1) caps 5 long x 11.5 wide; rect
  (U1, U3, U6, X1, J2, L2 / L5, L3, R2) caps 4.5 x 8.5. Footprint classes: the 0402 types and U5 (WSON8) width 0.85,
  length 4; L1 / L4 / L8 (0603 / 0805) 7 x 22; U4 (WSON6) curved width 0.8, length 4; R3 (RARRAY4_P0.4_BE) width 1.5,
  cap 11.5, length 4.5; TH1 / TH2 0.4 / 0.9 (TH2's type `prefer_zone: true`). Per-pad / per-via
  (`teardrops/lands.yaml` TDL001-TDL049, `th.yaml` TDT01, `vias.yaml` TDV01): every 0402 land joined by a 9-mil track
  length 10, width ratio 1.0 (the whole land); U5.1-U5.4 1.6 x 10; U2.J6 / G8 / E4 / F10 / F4 / E5 15 x 7; TP7.1 19 x
  12; J1.7 19 x 8; U4.4 / U4.5 width ratio 2.0, length 9; U4.1 1.7 x 6; U4.3 the old straight class; C2.2 length 5;
  R3.1 the rect class; VE028 off (no flare on the photo).
- **Measured**: 528 junctions on F.Cu / B.Cu / In2 / In3 (236 at vias, 85 at U2's balls, 207 at lands), width cuts
  every 0.5 mil from the land / ring edge, design = raw + offset. Compact_Pro_PN_714_REV_D's flares: thin tracks into vias 7.7 / 7.0 / 6.5 /
  5.4 / 4.5 / 3.8 at 0 / 0.5 / 1 / 2 / 3 / 4 mil (the same on all four layers); balls 6.3 / 5.6 / 4.9 / 4.0 / 3.5 /
  3.0; 0402 lands with 9-mil tracks 14.8 / 13.7 / 11.8 / 10.9 / 10.4 at 0.5-4 (the flare ~6-7 long). Fit rms 2.07
  (none) / 3.43 (KiCad's defaults: vias 2-2.5 too wide, 0402 lands +8) -> 0.92 (the drafter's classes), then the
  fixers' per-pad classes at the wide links (0402 mean within ~0.3; U4.4 rms 3.8 -> 0.6; R3 1.2 -> 0.4).
- **TH2.1 (SHUTTER_A)**: one teardrop setting per pad serves In2 and B.Cu: the TH class makes the photo's large SW
  flare on In2 (rms 0.61); on B.Cu the photo has only a fillet on the upper side, drawn as zone **`zones/flares.yaml`
  ZFL01** (B.Cu, SHUTTER_A, priority 20, 18 measured points) and the B.Cu teardrop suppressed by `prefer_zone: true`
  on TH2's land type (KiCad decides it per track layer). An In2 flare zone instead was cut back by the rule
  `pour_TH_In2` (hole clearance 17 applies to same-net zones too). **The B.Cu pours must keep their clearance round
  ZFL01.**
- **Own track widths** (review W5: teardrops of the thin class cannot make the photo's waist on a link this short):
  VE011-L3.8 (TBE013) 5.6, VCE023-R3.3 (TBE024) 5.8, C19.1-VCE033 (TBD030) 5.5, C22.2-VCW016 (TFC014) 4.0 (chosen by
  the fit over the link: both ends' teardrops overlap on it).
- **Reviews**: rtdc 6 wrong (W1 9-mil tracks into 0402 / U5 lands, W2 U4.4 / U4.5, W3 U4.2, W4 TH2's B.Cu flare over
  laminate (130 mil^2), W5 four short links, W6 R3's chain) + 8 minor -> ftd1 (W1, W2, W3, D2 the round pads with
  9-mil tracks) / ftd2 (W4, W5, W6, D8 VE028) -> rrtd: 0 wrong, 3 doubtful (zoom-level, accepted).
- **Known differences, accepted**: U2's thin dogbone waists ~1 narrower (a notch where the two teardrops meet); U5's
  thin lands slightly short (2 samples); L8.2's 45-degree 9-mil junction: KiCad's symmetric flare lies over the gap to
  VE019's pour on one side (look again with the B.Cu pours); J1 / J2 thin flares ~1-2 wider at 0.5-1; C19.2-VCE034 /
  C27.1-VCE001 waists ~0.8 wider; TP7.1's lower flank ~1.5 over laminate (10 mil^2, the photo's flare leans up); no
  flare at L3.8's end of its link (8 mil^2); R19.2 / U5.1 0.6-1.4 narrow; KiCad limits (no one-sided fillet at an
  off-centre track end: X1.3, VE034 / VE038 on F.Cu; U3's 3.9-wide lands get none; a land's square corner under a
  flank). VE016 on In3: the photo's copper round sits ~1.3 west of the via (registration, not a teardrop).
- **Build** (shared `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`, 2026-11-28, KiCad closed): 552 teardrop fill pieces; readback 0; DRC 63 + 4 unconnected
  (unchanged: no item involves a teardrop); trackcheck F.Cu 48, In2 13, In3 14, B.Cu 112 joined / 5 open (its pours),
  no EXTRA JOIN; zonecheck MISSING per layer down by ~250-300 mil^2 (F.Cu 437 -> ~400, In2 1231 -> 940, In3 1762 ->
  1516; B.Cu 75 -> 37 blobs).

### Step 6c batch 3 results: the B.Cu pours (2026-11-28, checkpoint C4)

Drafters `zbw` (west: the west pour with the bottom pour it runs into, VCW001's strip) / `zbc` (centre: five pieces) /
`zbe` (east: seven pieces), split by pour ownership (own files, priorities 0-4 / 5-9 / 10-14: every B.Cu pour is GND,
so overlapping outlines would join pieces the photo keeps apart); reviewers `rzbw` / `rzbc` / `rzbe` on the combined
build `rbx`, fixer `fzb1`, re-reviewer `rrzb`; all Opus (`pcb/Compact_Pro_PN_714_REV_D/reviews/step6_B.Cu_*`; drafters ~510-520k tokens each,
reviewers ~300-320k, fixer ~320k, re-reviewer ~150k).

- **West files**: `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/bcu_west.yaml` ZBW01 (priority 0: the west pour, its bottom strip and the bottom
  pour x 733-930 as one zone, one copper piece joined only through **N4** (fill 2.98 design, photo 2.6-3.2)), ZBW02
  VCW001's strip (priority 1, x 538-676, joined only by VCW001 E / W), ZBW03 the dead-end finger between C11.2 and
  R9.2 (priority 2, own `min_width` 2.2: fixer, below); `min_width` 2.5; `joins/bcu_west.yaml` JBW001-JBW014 (VW014 N
  / S / W; VCE031 N / E / S; VCE034 S / W; VCW001 E / W; C2.1 N / S; C16.1 / C4.1 S; C26.1 S / E; C24.1 E; C19.2 W;
  C3.2 / C15.2 N only, gap 7.65 (the photo's strip 5.1-5.6 wide); R1.1 S / E, gap 8.6 (N4); VCW035 a closed ring, gap
  10.0 (it joins through its land link only); C5.1 / C17.1 KiCad's own relief; VW009 / VCW033 solid). Edges: top y
  26.00 (raw 25.95), left x 17.72, the bottom bow in tilted pieces (19.95 at x 114 -> 18.66 at x 800); top-left own
  arc R 136.23 about (154.45, 161.33); bottom-left own arc R 88.74 about (109.17, 362.31), ending in H5's 9.0 ring.
  Traced: the slots beside the GND bands TBA031 / TBA033 / TBA035 / TBA037 (11.5 from the band axes), the gaps between
  the paired lands C5 / C17, C16 / C4, C3 / C15, 15 relief corners squared to the photo's (r ~2.4), the free edges
  (N5's corner, the bar x ~392, the finger tips, the K-row teeth, the east end x 928).
- **Centre files**: `zones/bcu_centre.yaml` ZBC01-ZBC05 (priorities 5-9): ZBC01 the top-edge strip (U2.A5-A2 one N
  spoke each; the cusps between the balls cut at the photo's tip depths; the free 45-degree east end x + y ~899.5; top
  y 26.15 (raw 26.05-26.21); A1 not joined), ZBC02 eastg43 (VCE016 E, VCE021 W, VCE014's bay), ZBC03 eastg34 under U6
  (U6.1 S + a 9.4 link into VE005; VE005 S / E / W; C18.1 N / E (no S spoke on the photo); VE011 a closed ring; three
  holes square C18.1's relief corners; the blob), ZBC04 eastg61 (J1.6 / J1.8 solid; VE037 solid with its broad SE link
  traced; the closed slot a hole), ZBC05 the piece below C10.2 (C10.2 S; the cross-bar's top a free edge y 365.1);
  `joins/bcu_centre.yaml` JBC001-JBC013.
- **East files**: `zones/bcu_east.yaml` ZBE01-ZBE07 (priorities 10-14): ZBE01 VE006's piece (N / E; the strip between
  the R10 / R11 columns traced straight; top y 25.92; free top edges between VE004 / FID6 / H2; the tip under H2 cut
  at x 1276.6), ZBE02 VE010's piece (N / E; right x 1353.75 (raw 18.04); the edge facing the VIN track traced at 7.5),
  ZBE03 the U4 area (VE012 / VE013 / U4.7 / U4.6 / VE019 / VE020 solid; **the survey's "pull-back 30.0 right of U4.7"
  was L8.2's (BUCK_SW) land edge: the GND copper ends in a free edge at x 1349.96 (21.9 from the board edge)**; the
  GND edge facing the VIN band traced where flat (8.55); U4.7's 45-degree free edge x - y 1030.14 (fixer)), ZBE04 /
  ZBE05 eastg44 (two zones joined through track TBF007 and R24.1: the region VE014 S / VE018 N; R24.1's strip (E) and
  the blob), ZBE06 eastg53's east part (L4.1 E; VE029 joined by its track only), ZBE07 eastg55 (VE033 E, VE036 S / E;
  bottom y 453.23 (raw 18.73); the tip under H3 x 1279.4; the closed piece between VE032 / VE033 / VE035 / VE036
  removed as an island, dark as on the photo); `joins/bcu_east.yaml` JBE001-JBE010; `teardrops/bcu_east.yaml` TDB01
  **L8.2's teardrop off** (the photo: 8.8 wide at 0.5-8 from the land, no flare; the drawn flare sat over the gap and
  pushed the pour back). No local rules on B.Cu.
- **Reviews**: connectivity right in all three areas (trackcheck 119 joined, 0 extra). rzbw: W1 the bar x ~392 by R4.1
  / R4.2 (4.35 vs 7.0: the outline cut it), D1 the C11.2 / R9.2 finger missing (532 mil^2: its feed bar 2.37 under the
  7.3 rule, below `min_width`); rzbc: W1 the C18.1 - VE011 neck (~5 on the photo, the 3-mil track); rzbe: W1 U4.7's
  chamfer (57 mil^2 under U4.7's square land) -> fixer fzb1: ZBW01's edge to the photo's (bar 5.42; the R4.2 side the
  rule); ZBW03 the finger with its own `min_width` 2.2 (no clearance rule; KiCad joins its fill to ZBW01's at the
  root); TBE014 the diagonal at its own width 5.0, TBE028 the stub 3; ZBE03's outline on the chamfer (57 -> 0 mil^2)
  -> rrzb: 4 ok, 1 doubtful (C18.1's one-sided flare, 8.4 mil^2: zoom-level, accepted).
- **Known differences, accepted** (in addition to the step-6a list): the GND band under C1.1 (photo gap 4.0-4.9 vs
  7.3, 23 mil^2: **for the user's step-8 look at the tight spots, with a crop**); the L5BAR family: the band y 196-209
  across the L5 / L2 gap (13.1 vs 10.8), the band above C11.2 / R9.2 (7.15 vs 5.5), the finger's feed bar 2.33 (4.0);
  land gaps narrower on the photo: L1.2 beside VE006's strip 6.1 (44 mil^2), L8.2 below the U4 area 6.1-6.3, U6.7 /
  U6.8 6.2, the bar x ~392's R4.2 side 6.0; tracks: the BUCK_SW / VIN diagonals 5.95-6.3 (7.1), the USB0 pair ->
  eastg43 0.3-0.4; VE004 6.6 (7.5); wider on the photo: J1.1 / J1.3 top corners 1.0-1.6; the bar x ~392 at y 412-420
  ~1 wider drawn; C2.1's relief pocket ~1.2 high; C10.2's spoke 0.8 off-centre (KiCad centres spokes); KiCad's sharp
  corners where two clearances meet (8-25 mil^2 each); TP7.1's teardrop ~1 into ZBE06's top; C18.1's one-sided flare
  (8.4 mil^2); the VDD X-band's filled inner corners at U2.E5-E4-F4 (27 mil^2, step-5 tracks); U4.7's square land
  corner over the photo's chamfer (107 mil^2) and H5's land past the chipped cut (83 mil^2) (step 8).
- **Build** (shared `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`, 2026-11-28, KiCad closed; 35 zones, 551 teardrop pieces): readback 0; DRC 63 (55
  routed-copper clearances, H5's edge, 2 annular + 2 via_diameter at VE012 / VE013 on In1, 2 isolated copper (In3's
  no-net zones), VCW023 dangling), **0 unconnected**; trackcheck F.Cu 48, In1 1, In2 13, In3 14 (2 loose: the no-net
  zones), In4 2, **B.Cu 119 groups joined**, 0 open, 0 extra joins on every layer; zonecheck B.Cu (whole board)
  MISSING 633 mil^2 in 52 blobs (the rule-narrowed bands and land gaps above, the largest 43), EXTRA 1297 mil^2 in 146 blobs (land
  shapes, KiCad's corners, H5 / U4.7's lands, photo effects).

### N27WP refit (2026-11-29, the user's request)

The user: N27WP "is not matching right now" (the KiCad stroke font's 7, W and P differ from the original's letters).
Drafter `n27` (Opus, `pcb/Compact_Pro_PN_714_REV_D/reviews/step6_N27WP_refit_n27.md`) tried all 158 installed font faces: none fits within ~1 mil
(the original's W has a hairline left stroke, tapered tips, a flat-topped middle peak), so the five letters are now
**traced filled copper polygons** on F.Cu (no net; `graphics/copper.yaml` GF01-GF06, every point a measured photo edge
+ 0.1): zonecheck round the word 0 MISSING / 0 EXTRA (before 148 / 178 mil^2), DRC unchanged, the pocket unchanged.
Step 8 / 9: the W's left hairline is ~0.8-1.2 wide (below any fab's minimum).

**Redrawn as a stroke font (2026-11-30, the user: "more like designer drew it", "single diameter and single
height")**: drafter `n27b` (`pcb/Compact_Pro_PN_714_REV_D/reviews/step8_user_n27wp_strokes_n27b.md`): GF01-GF09 are now stroked lines / arcs on
the photo's stroke centrelines, one width 2 mil (the full-width parts' median 1.95 design), one top line y 47.96 and
baseline y 68.96 (21.0), round ends; the tapered tips, the W's hairline and the uneven weight are gone (zonecheck
MISSING 4 / EXTRA 34 mil^2, all intended). Step 9: the 2 mil stroke is below most fabs' minimum.

### Step 7 method (silkscreen and mask; the user's choices 2026-11-29)

The user looked at crops of the two mask photos first (overviews; the top's fab marks; vias on both sides; U3's large
window; the bottom's shared windows at X1 and the 8-land part) and chose (dialog, 2026-11-29):

- **Parallel work** (the user: "i'd like to parallelize work"): the mask-photo registration (agent `rgm`) and the two
  surveys (`smt` top, `smb` bottom) run at the same time; the surveys measure sizes and the inventory
  (registration-independent), `rgm` measures the fab's mask / silk shifts on its own fit and proposes the `frame.yaml`
  entries, which the orchestrator applies after the surveys. Then **four drafters at once** (top mask, top silk,
  bottom mask, bottom silk; own files and private builds), reviewers started one after another as the drafts finish,
  one fixer per ~5 findings, re-review; check-in with the user only where the surveys raise a question (with crops).
  **Beside step 7: step-8 research** (agents `q8c` copper clearances / edge / via items, `q8l` lands, necks, pads),
  changing no files: measured evidence and crops for the step-8 method discussion.
- **Mask openings: per land type + windows** (as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8): each land type its own measured expansion, centred on the
  lands (the fab's mask shift measured, not drawn); the shared windows traced as the photo shows (mask graphics): U3's
  large window and its land row on the top, X1's four lands and the 8-land part's window on the bottom, and any others
  the surveys find.
- **Vias: all tented on both sides, no via survey** (as Mosaic_PCB604_REV_B; the rings on both mask photos look like copper under the
  mask, the holes open).
- **The top's fab marks** (the UL logo, "JK1", the triangle, "94V-0", "3321"): **drawn as the photo shows on F.Fab,
  not printed** (as Nano_PCB5070_REV_8's bottom marks; a new fab adds its own; step 9's fab notes say where). The board text "PN 714" /
  "Rev D" / "17 Apr 2017" is the designer's: silk.
- **Silk as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8**: KiCad's stroke font at the measured sizes (drawn = printed ink minus the spread; KiCad's 25 %
  stroke cap), designators as the parts' reference texts (`labels/<side>.yaml`, `hide: true` where none is printed;
  TP6 = label only, step 3), part marks (body outlines, pin-1 marks; U3's outline) as footprint graphics; the user's
  notes photos help read worn text. The main top mask photo (5Top3, U3 removed, or 1Top / 3Top2) is picked by the top
  survey.

### Step 7a results: mask registration, surveys, classes (2026-11-29)

Registration `rgm` (`pcb/Compact_Pro_PN_714_REV_D/reviews/step7a_mask_registration_rgm.md`) and the surveys `smt` / `smb` (`step7a_survey_top.md`
/ `_bottom.md`) ran in parallel (Opus; ~310k / ~395k / ~350k tokens); the orchestrator applied the registration and
decided the classes below (2026-11-29).

- **Mask-photo registration** (`frame.yaml layers:` F.Mask, F.Mask@1Top, F.Mask@3Top2, B.Mask, B.Mask@4Bottom2; the
  notes photos borrow 3Top2 / 4Bottom2): degree 2, fitted jointly on the via rings seen through the mask (one free
  constant), the via holes (at F.Cu's drill offset per type) and the lands seen in their openings (the silver finish
  is the copper itself); the bottom needs the lands (rings / holes alone leave them 0.15-0.2 off: B.Cu's artwork sits
  ~1.5 off the drills in y). Top rms rings 0.23-0.26, holes 0.43-0.44, lands 0.16-0.23 (field <= 0.47); bottom rings
  0.41-0.49, holes 0.65, lands 0.21-0.26; leave-one-out alike; land medians within +-0.06 on every photo; a cubic
  never better.
- **The fab's registration** (`frame.yaml fab_shift`, measured, NOT drawn): mask top (-0.56, -1.18) (35 openings, sd
  0.23 / 0.32, no trend), bottom (-1.54, +0.48) (158 openings; U2's ball openings sit 0.6 higher in y than the others
  on both bottom photos: in the printed mask, inside the tolerance); silk bottom (-0.51, -0.33) (U2's body outline,
  +-0.2), **top silk taken as printed** (no outline centred on a part on the top). Drafters: mask graphics design =
  photo - mask shift (top photo + (0.56, 1.18), bottom photo + (1.54, -0.48)); silk top = photo, bottom = photo +
  (0.51, 0.33).
- **Main photos**: `F.Mask` (5Top3; 3Top2 reads the same within 0.05, 1Top blurrier) and `B.Mask` (2Bottom).
- **Land openings** (footprints' `mask:`, centred on the lands): 0402 P39 / P40 / P41 **3.0** (top 2.9, bottom 3.0);
  FID 3.35; U2's balls 2.45 (opening d 19.6); TP 2.95; L2 / L5 3.3; R2 / R3 2.8; L1 / L4, L8 3.0; J1 1.9; U5 3.6; J2
  1.6 (contacts; tabs ~2.7 x / 2.1 y: part level); H1-H5 3.1; TH1 / TH2 2.7; **0** for the parts whose lands all lie
  in a window (U3, U1, U6, L3, U4, X1). Corners: KiCad rounds a margin by its own radius (r = expansion), the photo's
  r ~2-3 (U5's ~5-8, doubtful). Outliers for the drafters (part level, only where they show at 1x): U2.A1 d 22.3, J2's
  tabs, R9.1 / R8.1 x 3.7-3.9, C5.2 / C17.2's bottom sides 0.35.
- **Vias all tented** (`board.yaml via_tent: both`, the user); **no land opening is trimmed round a tented via**
  (unlike Nano_PCB5070_REV_8: J2.1 / VCE014, C10.1 / its via); `mask_min_web: 0` (the narrowest webs: J2's 4.7-4.9, R2's stubs ~2).
- **Windows** (mask graphics `graphics/mask_<side>.yaml`, outlines in the surveys): top **U3's large window** (the
  copper under U3 + the 23-land row + the H4 / H5 openings, one opening; its sides not quite 45 degrees) and **U1's
  rectangle** (all five lands); bottom **X1** (4 lands + two necks along the traces to C20.2 / C21.1), **L3** (the
  8-land part is L3, not U6; tabs and an uneven top edge opening onto L3.8's trace), **U4** (all 7 lands, the EP's
  height in y, +4.5 in x), **U6 / L5 / L2** (one window per land column), **R2** (one window, only web stubs), **R3**
  (one outline; its inner webs to be looked at). N27WP lies under the mask (no opening). The mask stops ~4.5 / 5.8
  short of the board's left / right ends and reaches the top / bottom edges (top survey: the fab's edge pull-back or
  routing; the top mask drafter looks at it).
- **Silk text classes** (KiCad stroke font; drawn = printed ink - 0.5 spread; KiCad caps a stroke at 0.25 x min(h, w),
  so the original's bolder strokes (4.5-5.4) are drawn at the cap, as on Mosaic_PCB604_REV_B): designators (both sides, one class each,
  all rot 0 except L5 / L2 (vertical) on the bottom): printed cap ink ~16.0-16.6 (top) / ~15.8 (bottom, 50 % edge) ->
  h + thick = ink - 0.5 (~h 12.4, thick 3.1), w per text to the printed length; each silk drafter confirms the side's
  class on its first 5 texts. Top board text "PN 714" / "Rev D" / "17 Apr 2017": ink ~18.0-18.5, stroke ~4.6, advance
  ~12.15, left-aligned at x ~1006, pitch ~21. Lines: the circle round VCW009 (RESET_N; the designer's mark) ink 4.57
  -> w 4.07; U2's body outline (9.0 mm square) ink ~5.5 -> w 5.0 (its top side ~9: measured). Pin-1 dots d = ink - 0.5
  (U5, J2 ~11.4; X1 7.5; maybe U1, U6, U4, J1, U2: the drafters decide with the notes photos).
- **Printed or not**: top: every part's designator except TH1 / TH2, FID1-3, H1-H5 (hidden); bottom: all except TP9,
  FID4-6 (hidden); **TP6's label is printed** (text only: `graphics/silk_bottom.yaml`); no part outlines on the top
  (U3 has none); the silk keeps off the openings (step 9: KiCad's "subtract mask from silk" plot option).
- **The top's fab marks on F.Fab** (the user): the UL logo, "JK1" (~26.5 tall), the filled triangle, "94V-0" (~21.5),
  "3321" (~29, a larger font); geometry in the top survey.
- **Compare tool** (`frame.yaml maskcheck:`): WHITE = S <= 54 (silver + silk); bare laminate inside an opening cannot
  be told from mask over copper on Compact_Pro_PN_714_REV_D (both olive / brown), so the laminate rule is off: OPEN+ inside the windows over
  laminate is expected.
- **Four drafters next, in parallel** (own files, private builds): `d7tm` top mask, `d7ts` top silk + F.Fab, `d7bm`
  bottom mask, `d7bs` bottom silk.

### Step 7b / 7c results: drafting, reviews, fixes (2026-11-29, checkpoint C5)

Four drafters in parallel (`d7tm` top mask, `d7ts` top silk + F.Fab, `d7bm` bottom mask, `d7bs` bottom silk; own
files, private builds; `pcb/Compact_Pro_PN_714_REV_D/reviews/step7b_*`), the combined build `r7x`, four reviewers (`r7tm` / `r7ts` / `r7bm` /
`r7bs`, `step7c_*_review_*`), five fixers in parallel (`f7ts`; `f7b1` / `f7b2` / `f7b3` on one labels file, one entry
per Edit; `f7bm`), the combined build `rr7x`, three re-reviewers (`rr7a` / `rr7b` / `rr7m`: all spots ok); all Opus
(drafters ~300-400k tokens, reviewers ~265-400k, fixers ~200-245k, re-reviewers ~150-170k).

- **Top mask** (`graphics/mask_top.yaml`): GMT01 **U3's window** (one 25-point opening over the pour, the 23-land row
  and H4 / H5's round openings; measured diagonals 41 / 105 degrees, the lower-left lobe an arc r 97.10, the bottom
  right ~30 degrees then a step), GMT02 **U1's window** (a rectangle over its five lands); J2's tabs `mask_pads` 2.3
  (`parts/top.yaml`). Review r7tm: no error; U1's left side (1-2.5 in over ~14 mil under a bending trace) and J2's
  tabs (~0.5-1 wider in x) accepted.
- **The board ends** (the user, 2026-11-29, after crops): the mask stops ~5 / 6 mil short of the left / right ends on
  both sides (bare laminate; the long edges have mask to the edge): **not drawn**, read as the original fab's routing
  clearance; **step 9's fab notes mention it**.
- **Top silk** (`labels/top.yaml` 27 entries: 17 printed, TH1 / TH2 / FID1-3 / H1-H5 hidden; class gray 200 on F.Mask:
  printed cap ink 16.03 -> h + thick 15.53, thick at KiCad's cap ~2.9-3.0, w per text; `graphics/silk_top.yaml` the
  board text "PN 714" / "Rev D" / "17 Apr 2017" (left-aligned, h + thick 17.87) and the circle round VCW009 (r 19.675,
  w 3.95); pin-1 marks: U5 / J2 dots, U1 an L of two w 4.4 lines (its printed blob runs into the U)). **F.Fab**
  (`graphics/fab_top.yaml`): the UL logo (traced), "JK1", the triangle, "94V-0", "3321". Review r7ts: 5 wrong (U1's
  label 2.4 left, U1's mark missing, U5 3.2 right, J2 condensed / short, C14 short / low: several drafter edges were
  copper-edge reflections) -> f7ts -> rr7a ok.
- **Bottom mask** (`graphics/mask_bottom.yaml` GMB01-GMB16): windows X1 (+ two necks along the traces to C20.2 /
  C21.1), L3 (tabs, uneven top), U4, U6 x 2 (with a mask tongue between U6.7 / U6.8), L5 x 2, L2 x 2, R2 (web stubs
  cut out, the left ones across the +2V8 bar), R3 (webs cut out); the webs C5.2 | C16.1 and C17.2 | C4.1 (4.5-4.9
  wide) as four shaped openings GMB12-GMB15; J1.1's octagon GMB16; U2.A1 `mask_pads` 3.78 (d 22.3); classes changed by
  the review: **L2 / L5 0** (their windows give the openings), **J1 3.0** (was 1.9: re-measured against the 0402
  calibration). Review r7bm: 7 wrong (U4's window top ~2 high: the drafter took the pour edge, R2's webs short, U6's
  tongue, L2 / L5 openings outside the windows, the thin webs, J1.1, J1's class) -> f7bm -> rr7m ok.
- **Bottom silk** (`labels/bottom.yaml` 53 entries: 49 printed, TP9 / FID4-6 hidden; class blue channel 160 on B.Mask:
  printed cap ink 16.6 -> h + thick 16.1; all rot 0, mirrored; `graphics/silk_bottom.yaml` TP6's label); marks: U2's
  body outline (354.65 x 353.99, w 5) with the heavier A1 corner (two w 9.8 lines), dots X1 / U6 / U4 / J1. Review
  r7bs: 15 wrong (**L5 / L2 read horizontally**: the intact pcb2 back photo; ~17 texts 1.3-4.3 off or ~3 long: worn
  ink, via cut-backs, trace shine) -> f7b1 / f7b2 / f7b3 in parallel -> rr7a / rr7b ok.
- **Known differences, accepted** (zoom-level): KiCad's stroke font (the original's bolder strokes beyond KiCad's 25 %
  cap, its 1 without a base serif, a wider U / C), sub-mil offsets (R4's row ~0.6, TP1 ~0.6, L27 0.7 short, C5.2 /
  C17.2's untouched sides 0.5-1), window corners drawn square (r 1-2 on the photo), the U3 window's slightly rounded
  top-right, X1's window top 0.6-1.0, the VCW009 circle's line 3.95 (ink ~4.4-5.2), the original's silk clipped round
  openings and tented vias (step 9: KiCad's "subtract mask from silk" plot option).
- **Build** (shared `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`, rebuilt 2026-11-29, KiCad closed): readback 0; DRC 406, 0 unconnected = the known 63 +
  199 `solder_mask_bridge` (the original's shared windows join lands / traces of different nets: 11 windows; KiCad
  caps the count) + 70 `text_height` / 68 `text_thickness` (KiCad's default minimums: step 8 sets Compact_Pro_PN_714_REV_D's) + 5
  `silk_overlap` (merged on the print: U2's outline / label, U6 / U4 / U1 marks) + 1 `silk_over_copper` (U3's label
  into U3's window, clipped by the fab).

### Step 8 method (DRC to zero; the user's choices 2026-11-29)

Start (shared build, 2026-11-29): DRC 406, 0 unconnected = 55 clearance (the original's tight runs and three land
shapes), 1 copper_edge (H5), 2 annular_width + 2 via_diameter (VE012 / VE013 on In1), 2 isolated_copper (Z304 / Z305),
1 via_dangling (VCW023), 199 solder_mask_bridge (the shared windows), 70 text_height / 68 text_thickness, 5
silk_overlap, 1 silk_over_copper. Research before the discussion: `pcb/Compact_Pro_PN_714_REV_D/reviews/step8_research_q8c.md` (clearances, the
board edge) and `step8_research_q8l.md` (necks, lands, via pads, the other items); the question crops
`work/Compact_Pro_PN_714_REV_D/views/q8ask/`.

- **Clearance 0.1 mm (3.94 mil), the original's** (the user, as Nano_PCB5070_REV_8): the original runs its USB pairs and CAM_DATA3 / 4
  at 4.45-4.65 mil (run means; single readings down to 4.1); every track pair is drawn on its photo centrelines, so
  nothing moves. The only spot below 0.1 mm, BUCK_SW vs U4.7 (3.40), is U4.7's missing 45-degree chamfer (legs 14.3):
  drawn, the gap is 5.69.
- **Board edge: the original's smallest away from H5, 3.75** (B.Cu's pour at the chipped bottom-left cut, 3.76), **H5
  kept round** (the intact board's B.Mask shows it round; the flat on the ground B.Cu photo is read as damage at the
  chipped corner) **with one documented edge exception** (its land 2.4 from the drawn cut) (the user).
- **Thin necks kept at the photo width** (N1 1.8, N2 1.4, N3 1.9-2.0, the VCE008 band 2.5, N4 2.9, VCE030's In4 spoke
  2.0; KiCad's DRC has no item for them; every piece keeps GND vias into In1): listed in the fab notes, widened in
  step 9's fab sets (the user, as Nano_PCB5070_REV_8).
- **VE012 / VE013's small In1 pads kept** (11.8 / 10.95, as the photo) with a narrow documented rule covering only
  these two vias on In1, tested so it relaxes nothing else (the user).
- **Via thermal gaps smooth and symmetrical, like the original** (the user's request, 2026-11-29, after the Q4 crop):
  the original's via relief gaps are round-ended bars (In1 / In4) and leaves (the pours), the same round every via;
  the drawn ones are ring sectors with sharp corners, and VE012 / VE013's seven gap bars were traced by hand (holes of
  ZP01), though on the photo they are two standard reliefs overlapping (each via's bar ends at the other's copper: r
  5.98 / 5.02). Tool (orchestrator): `board.yaml relief_round` (per copper layer) or a join's `round`: every corner of
  each gap piece rounded by that radius (tested: In1 3.5 lies on the photo's bars). A drafter fits the shape per layer
  and via type (with `disc` / gap / spoke where the leaves need it), redraws VE012 / VE013 as two standard reliefs,
  and re-checks the per-via spoke-width exceptions against the original's standard relief.
- **After the via-relief draft (the user, 2026-11-29, crops `work/Compact_Pro_PN_714_REV_D/views/q8ask/rel2/reliefs_cmp.png`,
  `extras.png`):** the pads' thermal pockets **like the original** too (nearly square outer corners, round ends at the
  spokes; KiCad's own pad relief rounds the corners with r = the gap: ~3 mil more copper per corner, visible at 1x):
  tool `board.yaml relief_pads: {corners: square, round: {LAYER: r}}` for tool-drawn pad reliefs (`join: spokes` on
  pads), drafter `pr8c` converts every relief-joined pad; the pour via leaves' inner ends (~0.5-0.7 mil short with one
  radius per layer) **left as they are** (no over-polishing).
- **Defaults, as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8** (proposed with the method, no objection): lands first (U4.7's chamfer; C20.1 and the P39 type
  on B.Cu; U5's and C23.2's corners; U3's lands; C1.1's bottom edge); documented exceptions for what the original has:
  Z304 / Z305 (no-net In3 copper), VCW023 (joined on B.Cu only), the 199 mask bridges of the 11 shared windows (those
  only), the 6 silk overlaps as printed; silk text minimums at the original's smallest; 3D models as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 (KiCad's
  exact, else the manufacturer's: downloads only with the user's OK, else KiCad's closest); kept: C1.1's GND band (one
  rule per type), VCW031's ragged In3 bulge, N27WP's thin W stroke (fab note, step 9).
- **Order, in parallel** (the user's wish): 8a rules and exceptions (orchestrator) while three drafters work on their
  own files with private builds: lands `la8c`, via reliefs `sr8c`, 3D models `m3c`; then independent reviewers, fixers
  and re-reviews as in step 7; DRC 0 / 0; the user's review in KiCad; checkpoint C6.

### Step 8a results: rules and exceptions (orchestrator, 2026-11-29)

- **Rules** (`board.yaml rules`, from the drawn minimums by DRC tests on copies of the shared build): clearance **0.1
  mm** (net class too; the user); `edge_clearance` **3.75** (the user: B.Cu's pour at the chipped cut 3.76);
  `hole_to_hole` **13.5** (closest drills 13.85); `hole_clearance` **7.5** (smallest 7.67: In2 VIN track vs the
  BUCK_MODE via); silk text **12.5 / 2.4** (the smallest printed text 12.53 tall, the thinnest stroke 2.445: C21; fab
  note for step 9: strokes 2.4-4.4 mil as drawn). Via sizes stay KiCad's 16 / annular 4 (every via 16.25 / R 18.5).
- **Exceptions** (`rules/step8.yaml`, each tested to remove only its own items): `edge_H5` (min 2.35: H5's land 2.4
  from the drawn cut), `via_VE012_VE013_dia` / `_ring` (In1 only, the two vias picked by their positions: pads 11.8 /
  10.95, annulus 1.875 / 1.45), `silk_own_marks` (U1 / U2 / U4 / U6: designators printed into their own marks),
  `silk_U3_window` (U3's designator clipped by its window); `exclusions.yaml` EXC01 / EXC02 (Z304 / Z305, the no-net
  In3 copper), EXC03 (VCW023, joined on B.Cu only).
- **The 199 mask bridges** (the original's shared windows join lands / traces of different nets): a `bridged_mask`
  custom rule clears the tracks and lands but KiCad 10 does not apply it to zones and teardrops (tested). **Tool:**
  `board.yaml mask_windows_allow_bridges` builds the mask graphics (GMT01-02, GMB01-16) into one board-only footprint
  `MW1` (hidden reference, not in BOM / position files) with KiCad's "allow bridged solder mask" attribute: exactly
  these windows are skipped, every land opening stays checked; the readback reports the shapes as board graphics
  (readback 0). Also new: `relief_round` (the via reliefs' round ends, for drafter `sr8c`); relief keep-outs spare
  another via's ring only where a pad zone restores it (board Nano_PCB5070_REV_8 unchanged: DRC 0 / 0).
- **Result** (private build `o8a`, with the lands drafter's first change, U4.7's chamfer): readback 0; **DRC 0
  violations, 0 unconnected**, 3 excluded as decided.

### Step 8b / 8c results: lands, reliefs, 3D models, reviews (2026-11-29, checkpoint C6)

Drafters in parallel, each on its own files with private builds (`pcb/Compact_Pro_PN_714_REV_D/reviews/step8_*_draft_*`): lands `la8c`, via
reliefs `sr8c`, 3D models `m3c`; then, after the user's choice on pad pockets, `pr8c`. Independent reviews on the
combined builds `r8x` / `r8y`: `r8l` (lands), `r8m` (3D models), `r8r` (via reliefs), `rr8` (pad pockets + re-checks);
fixers `f8a`, `f8b`; all Opus (drafters ~390-470k tokens, reviewers ~270-330k, fixers ~190k).

- **Lands** (`la8c`, review `r8l`: no error): U4.7's 45-degree chamfer (`chamfrect`, legs 14.28: BUCK_SW 3.40 ->
  5.70); C20 its own land type `SMD0402_P39_C20` (18.95 x 19.97: both lands ~1 mil taller than the type, B.Mask
  agrees; XTAL1's trunk 4.24, photo ~4.1); U5 pins 2-8 roundrect r 4.7 (photo 4.71-4.75; pin 1 square: the mark,
  F.Mask agrees); U3's lands 3.9 -> 4.18 wide. Kept (measured): the 0402 types (18.95: F.Cu reads them tall / narrow,
  B.Cu short / wide), C1.1, C23.2 (etch corners r ~3), C13 / L6 (~0.6 tall on F.Cu, no step on F.Mask). TBD008 kept on
  its axis into C20.1 (a 0.275 stub inside the land).
- **Via reliefs** (`sr8c`, the user's request; review `r8r`; fixer `f8a`): `relief_round` planes In1 / In4 3.6 (the
  tool's cap 0.48 x 7.45: half-round bar ends; mismatch per piece In1 21.8 -> 13.3, In4 19.2 -> 10.2 mil^2, the
  photo's own scatter 13.1 / 10.0), pours 2.5 (the leaves start on the ring: no disc); gaps / spokes as decided (190
  plane spokes: 5.24-5.36); VE012 / VE013 two overlapping standard reliefs on In1 (ZP01's 7 traced holes removed);
  exceptions re-checked against the standard: 6 back to standard (In1 VCE021 NE, VE010 NE; In4 VCE030 SW, VE032 NW;
  In3 VE037 N; B.Cu VCW035's ring), the rest kept as the photo shows (missing VE005 NE / VE007 SE, narrow spokes at
  pull-back / anti-pad merges, VE029 / VE023 wider). r8r: W1 / W2 In3 VW014 / VE036 S spokes (scratches read as
  narrow) -> standard 6.7 (`f8a`). VCE030's In4 neck now ~4.0 (was 2.0). zonecheck round the vias: MISSING In1 1310 ->
  236, In4 806 -> 116, F.Cu 163 -> 24, B.Cu 135 -> 29 mil^2.
- **Pad pockets** (`pr8c`, the user's choice; review `rr8`; fixer `f8b`): `relief_pads: {corners: square, round:
  {F.Cu: 3.5, B.Cu: 3.5}}` (the photo's corners r ~3.7; mismatch lowest at 3.5: F.Cu 288 -> 136, B.Cu 376 -> 272 mil^2
  round the 29 pads); C5.1 / C17.1 moved from KiCad's own relief to tool-drawn pockets; 14 hand-traced corner holes
  removed. Tools: square pockets round a rounded land grow from its bounding rectangle (U5.4); a pad join's `gap` may
  be per side `[N, E, S, W]` (rr8 W1-W3 / D1: C2.1 N, C26.1 W, R22.1 W / E, C14.1 N, 1-1.3 mil, `f8b`; re-review rr8b:
  all four ok, edges within ~0.3).
- **3D models** (`m3c`, review `r8m`; fixer `f8a`): 58 of 80 parts (none for FID / TP / H / J1's bare pads / TH1-2, as
  Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8): KiCad's exact (0402 C / R / L, L8, U2, U4, U5), Mosaic_PCB604_REV_B's local manufacturers' models for the same MPNs (L3 ST, L2
  / L5 Taiyo Yuden, J2 Amphenol; `pcb/Compact_Pro_PN_714_REV_D/models/`, not in git, `INDEX.md`), KiCad's closest scaled (U1, X1, U6, R2 / R3,
  U3: the user's 6.00 x 5.00 x 1.6 mm block, centred on its etched corner marks by `f8a`). Nothing downloaded.
- **Known differences, accepted** (zoom-level or the user's rules): the pour via leaves' inner ends ~0.5-0.7 short
  (one radius per layer; the user: leave), the pads' spoke-to-land fillets (photo r 4-5), U2's ball pockets (best <=
  3.0), the F.Cu pour tips above U5.2-U5.4 (KiCad's fill points), C13 / L6 ~0.6 tall, U3 ~5.12 mm wide on the photo
  (the user's 5.00 kept) and its lower bond-pad step (one model per footprint), L1 / L4's nominal height (TDK's page
  unreadable by script; 0.8 mm < 0.95 max).

### Your review in KiCad (step 8, board Compact_Pro_PN_714_REV_D)

- **Opening it:** open `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/Compact_Pro_PN_714_REV_D.kicad_pro` in KiCad 10 (PCB Editor). Close KiCad before the agent rebuilds: `output/` is
  regenerated by every `draw.py` run, and a KiCad left open writes its old project settings over the new ones. Tell
  the agent what to change, or which edits you made in KiCad, so they move into the decision files.
- **Photos to compare with:** every layer photo is a locked image on its own user layer, in board coordinates with the
  tools' registration: "Photo F.Cu" (User.1), "Photo In1.Cu" .. "Photo B.Cu" (User.2-6), "Photo F.Mask" / "Photo
  B.Mask" (User.7-8), "Photo F.Notes" / "Photo B.Notes" (User.9-10), "Photo F.Silk" (User.11).
- **Layer presets** (Appearance -> Presets, or Ctrl+Tab): "Layer <layer>" shows a layer alone ("Layer F.Mask +
  F.SilkS" etc.); "Photo <layer>" shows it with its photo; "Board, no photos" shows the design alone. View -> Flip
  Board for the bottom.
- **Inspect -> Design Rules Checker:** tick "Refill all zones before performing DRC" and "Report all errors for each
  track", then Run. Expect 0 errors, 0 warnings, 0 unconnected; "Show exclusions" lists the 3 decided exceptions
  (EXC01 / EXC02 Z304 / Z305, EXC03 VCW023) with their notes.
- **File -> Board Setup -> Design Rules:** Constraints: clearance 0.1 mm, track 3 mil, edge 3.75 mil, hole to hole
  13.5, hole clearance 7.5, silk text 12.5 / 2.4 mil. Custom rules: the pour rules (step 6), the plane rules,
  `edge_H5`, `via_VE012_VE013_dia` / `_ring`, `silk_own_marks`, `silk_U3_window`.
- **Worth a look:** each copper layer alone (the pours, planes, the round-ended via reliefs, the square pad pockets,
  VE012 / VE013 on In1, the teardrops); F.Mask / B.Mask (the windows: footprint `MW1`, hidden, "allow bridged solder
  mask"; the land openings); the silkscreen (designators, "PN 714 / Rev D / 17 Apr 2017", the circle round VCW009,
  U2's outline); F.Fab (the fab marks, not printed); U4.7's chamfer, C20's taller lands, U5's rounded lands; View ->
  3D Viewer (models: J2, L3, L2 / L5, the user's sensor U3 and shutter on TH1 / TH2).

### The user's sensor and shutter models (2026-11-30, the user's request)

The user's request: use the larger sensor and the shutter from the user's own KiCad library (their footprints, 3D
models and generators for the sensor dies and the coil shutter).

- **U3, the sensor** (`footprints/SENSOR_23P_P0.24.yaml` `model`): the user's own model
  `Sensor_COB_6.0x5.0mm_WireBond_23_P0.25mm` (die 6.00 x 5.00, cap, 23 Au wire bonds; 1.67 mm above the board) in
  place of KiCad's scaled LGA block; rotate z 90 (the pad row towards Compact_Pro_PN_714_REV_D's land row, finger 1 by land 1), the same
  centre as before (f8a's etched corner marks, (196.42, 304.25)). Compact_Pro_PN_714_REV_D's lands stay as drawn from the photo (0.24 mm
  whole-mil grid): the user's library footprint (0.25 mm fingers, a paddle land) is for new designs. Known difference
  (zoom-level): the model's wires are on 0.25 mm, so their stitches drift from Compact_Pro_PN_714_REV_D's land centres along the row (land 1
  -6.0, land 12 +1.8, land 23 +2.5 mil; land 4.18 wide): on lands 1-9 the stitch lies beside the land (10, 11, 23
  partly on it) in a close 3D view (`work/Compact_Pro_PN_714_REV_D/views/sh9/wires.png`). A Compact_Pro_PN_714_REV_D variant of the model (fingers at Compact_Pro_PN_714_REV_D's land
  centres) needs the user's generator (cadquery).
- **The shutter** (TH1's own `model` in `parts/top.yaml`): the user's own model
  `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm` (paddle at rest) with pin 1 in TH1 (SHUTTER_B) and pin 2 in TH2
  (SHUTTER_A): the holes are 8.034 mm apart, the pins 8.06 (each pin 0.5 mil from its hole centre); the only way round
  that puts the paddle over U3; rotate z 90.31, offset (0.064, 0.503) mil. KiCad's GLB export (`work/Compact_Pro_PN_714_REV_D/drafts/sh9`):
  the paddle's circle at (181.5, 283.4), 0.65 mm from the die centre; the paddle 0.53 mm above U3's cap; no other
  top-side part under the frame or the paddle (at rest or swung 37.7 deg, which also reaches ~1 mm past the top edge);
  the frame x 392-586, y 15-410 mil. The hairpins (1.06 x 0.6 mm, a spring pin) are wider than Compact_Pro_PN_714_REV_D's 41.3-mil (1.05 mm)
  holes; they are drawn uncompressed. The holes stay the original's; the energised model is in `models/`, not drawn
  (one model per part).
- Both files are unchanged copies in `pcb/Compact_Pro_PN_714_REV_D/models/` (not in git; `models/INDEX.md`). The build: readback 0, DRC 0 / 0 / 3
  excluded (models add no DRC items). Renders: `work/Compact_Pro_PN_714_REV_D/views/sh9/` (`top.png`, `top_zoom.png`, `angle.png`,
  `front.png`, `wires.png`).
- **Updated sensor model** (2026-11-30, the user: "also use larger sensor from this models it is updated now"): the
  user regenerated sensor 1 at **0.24 mm pitch** for Compact_Pro_PN_714_REV_D (`Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm`, the user's folder
  `kicad (1)/kicad`: die pads and lands measured at 0.240, finger row +0.043 mm = Compact_Pro_PN_714_REV_D's corner-mark placement, stitch
  centred on the land). Same placement as before (the generator assumes it): every stitch on its land, -0.86 .. +0.07
  mil from the land centres along the row (was up to 6 mil off). Private build `u3m`: readback 0, DRC 0 / 0 / 3;
  render `work/Compact_Pro_PN_714_REV_D/views/u3m/u3_old_new.png`. The P0.25 copy stays in `pcb/Compact_Pro_PN_714_REV_D/models/` as superseded.

### The user's review, batch 1: no hand cuts, straight sides (2026-11-30)

The user reviews the drawing on the new review page (`tools/review_html.py Compact_Pro_PN_714_REV_D` -> `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcb review/index.html`: every
layer as KiCad draws it, its photo, the outline over the photo; middle-click comments with board mil and KiCad mm;
question pins). Batch 1: the user's first KiCad finding ("artificial cuts" in the In2 pour) and 43 page comments
(`pcb/Compact_Pro_PN_714_REV_D/reviews/step8_user_review_comments_1.md`), then the rule "all 4 sides of In1/2/3/4/F/B should be straight line
without extra small angles". The user's principle: **no hand cuts in the copper** ("make the copper to fill this area
automatically by rules, do not stop it by extra cuts"): traced pockets, holes, notches and free edges go, the zone
outlines run through via centres / other-net centrelines and the rule clearances make every edge, also where the
copper then covers laminate the photo shows dark; ragged corners become one smooth arc tangent to the sides; each
outer side one straight line. Fixers (Opus): `u1f` In2 (two rounds; review `ru1`: ok), `u2p` In1 / In4, `u2w` In3 west
+ In3's outer sides, `u2e` In3 east, `u2f` F.Cu sides, `u2b` B.Cu sides; no reviewers for the rest (the user checks on
the page). Reports `pcb/Compact_Pro_PN_714_REV_D/reviews/step8_user_*`.

- **In2** (`u1f`): the six traced pockets (P_C08 at CAM_DATA3 / 4, P_C20, P_LOBE, P_BAR, P_C28, P_1213) and hole 1's
  traced cusp cuts removed (the knockouts' own cusps; the hole through VCW010 / VCW007 / VCW008 / VCW003 / VCW004);
  Z202's notch S of VCE002; the edge under VCW035 (now VCW035's knockout); sides top y 26.01, right x 1354.33, bottom
  y 453.35, left x 17.02; bottom-left one arc R 107.79 (H5's knockout ends the left copper); right corners one chord
  each inside H2 / H3.
- **In1 / In4** (`u2p`): In1's VCW024 -> VCW028 tab; In4's VW001 notch, VW013 / VW016 lobe (slot edge one 45-degree
  line), VCW035's tab, VCW008-VCW009 bar, VE009-VE012 bar, the VW021 / VW022 / VW025 cluster hole (same kind, a
  question), the slot corner (vertical + 45 degrees, no 67.5-degree chamfer); bottoms straight (In1 y 453.99, In4 y
  454.37), bottom-left arcs R 104.35 / 113.55.
- **In3** (`u2w`, `u2e`): comments 15-35: the bottom-left arc R 117.32, H5's knockout ends the left copper, the bottom
  one line y 453.48 (the notch under P0_0 at x 570-801 kept: a question), rule R303 (VW002's hole clearance 12.1 on
  In3: the necks VW001-VW002 / VW002-VW005 2.6 instead of ~2.0), the traced edges / holes at VCW023 / VCW026, Z302's
  NW tip (VCW016's knockout), Z303's E edge, the VCW003 / VCW004 / VCE002 / VCE003 cusps, Z304's (P_E1) padding /
  bottom / NE tip, the holes VCE022 / VCE023, VE023 / VE024, VE029 / VE034, VE033 / VE036, VE016's loop, plus R_w
  (VCE011 / VCE013), the strip end at VE007 / VE008 and TH1's top notch (same kind); sides top y 26.11, right x
  1354.30, bottom y 453.48, left x 17.05.
- **F.Cu** (`u2f`): top y 25.61, bottom y 453.07, left x 17.71, right x 1353.94 (one line across the pours on each
  side); left corners arcs R 135.82 / 100.59; the strip tops square on the top line. **B.Cu** (`u2b`): top y 26.12,
  bottom y 452.94, left x 17.72, right x 1353.75 (ZBE03 beside U4 moved out 3.8 to the line: a question); left corners
  arcs R 135.61 / 97.63; the right tips one straight cut to H2's / H3's centres. Their interior pockets unchanged (a
  question).
- **Build** (combined private build `u2all`): no PROBLEM lines, readback 0, DRC 0 violations / 0 unconnected / 3
  excluded; trackcheck every layer as before (F.Cu 48, In1 1, In2 13, In3 14 + 2 loose by design, In4 2, B.Cu 119
  joined; 0 open, 0 extra joins). Open questions (pins on the review page): Q1 In2's neck (688, 56); Q6 / Q7 F.Cu /
  B.Cu interior pockets of the same kind; Q8 the thin tapers at In2 / In3's right corners; Q9 In4's cluster hole; Q10
  In3's bottom notch; Q11 In3's strip between g10 / g09; Q12 B.Cu at J1.6 / J1.8; Q13 B.Cu's ZBE03 strip.

### The user's review: hand-drawn copper -> tracks (2026-11-30)

The user (review page, F.Cu (1202.5, 320.9)): "is it possible to draw this using the wire instead of hand drawn
plane"; the user's choice: all three small hand-drawn copper areas become tracks (fixer `u3w`, no reviewer; report
`pcb/Compact_Pro_PN_714_REV_D/reviews/step8_user_wires_fix_u3w.md`): ZFE04 (VIN_LDO, F.Cu) -> TFE015 L27.2 -> U1.4 w 9, TFE016 C14.2 -> U1.3 w 10,
TFE017 the bar w 10; ZFE05 (GND neck U1.5 - U1.2) -> TFE018 w 10.4; ZFL01 (SHUTTER_A's flare into TH2, B.Cu) -> TBB016
into the pad + its own teardrop entry TDT02 (`two_segments: false`, a straight-through point at (501.0, 387.88)).
Shared build: readback 0, DRC 0 / 0 / 3 excluded, trackcheck F.Cu 48 / B.Cu 119 joined, 0 open / extra.

### The user's answers to Q1 / Q6-Q13 (2026-11-30)

From crops (one picture per question, `work/Compact_Pro_PN_714_REV_D/views/q/`): Q1 In2's neck (688, 56) leave (rule-made, joined); Q6 F.Cu's
three interior hand cuts removed by fixer `u4`, then **reverted at the user's word** ("revert q6": F.Cu's interior
cuts stay as traced, no JFE025); Q7 a-c B.Cu's three removed (fixer `u4`, `pcb/Compact_Pro_PN_714_REV_D/reviews/step8_user_fb_cuts_fix_u4.md`); Q7 d ZBC04's
"smile" slot kept (a drawn shape); Q8 the thin points at In2 / In3's right corners kept (the rules' result); Q9 In4's
cluster hole stays removed; Q10 In3's bottom notch kept (removing it adds only a 3.3 sliver along the edge); Q11 In3's
bare strip g10 / g09 kept; Q12 ZBC04 at J1.6 / J1.8 left (symmetric, as the photo); Q13 B.Cu's ZBE03 strip on the line
kept. No open questions on the review page.

### The user's review: gold contacts, no paste (2026-11-30)

The user: "make test points, programming pins, small circles like near c26, sensor pads golden". As Mosaic_PCB604_REV_B's TP7 / J1 and
Nano_PCB5070_REV_8's J1: **no solder paste** (pad layers F.Cu + F.Mask) on TP1-TP5 / TP7-TP9 (`TP_D19_BW` / `_BE`), J1's ten
programming / test lands (`PADS2x5_P50_BE`), the fiducials FID1-FID6 (`FID_D28.4`; FID5 is the small circle by C26)
and U3's 23 wire-bond lands (`SENSOR_23P_P0.24`): none of them is soldered. KiCad's 3D view shows them in the copper
finish (gold) instead of grey paste, and the paste layers (the stencil) leave them out. 54 pads without paste now
(with H1-H5 / TH1-TH2). Private build `gold`: readback 0, DRC 0 / 0 / 3 excluded; 3D renders before / after in
`work/Compact_Pro_PN_714_REV_D/views/gold/` (`gold_before_after.png`, `u3_before_after.png`).

### Step 9 method (fab outputs; the user's choices 2026-11-30)

- **As Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8** (the user's "continue"): three sets, the **faithful** design (with a spec sheet) and copies adapted to
  **JLCPCB** / **PCBWay** at **4 / 4 mil** (`pcb/Compact_Pro_PN_714_REV_D/decisions/variants/jlcpcb.yaml`, `pcbway.yaml` + part files
  `<fab>.tracks / zones / mask / outline.yaml`, one per drafter); Gerber X2 + job file, Excellon + drill map, IPC-D-356,
  position file + BOM, drawing PDF, STEP (`pcb/Compact_Pro_PN_714_REV_D/decisions/fab.yaml`); check `gerbcheck.py` + the user on the review pages
  (no reviewer agents). **Four finishes in every set** (the user, 14c: ENIG / leaded HASL / lead-free HASL / OSP,
  "no matter the bonding").
- **Orchestrator:** a nominal symmetric 6-layer **1.6 mm** stack-up (prepreg 0.2 / core 0.4 / prepreg 0.26 / core 0.4 /
  prepreg 0.2; outer 1 oz finished, inner 0.5 oz; no impedance control), **green** mask, **white** silk (photos
  `work/Compact_Pro_PN_714_REV_D/views/s9/`), finish **ENIG** (the user's golden lands); fab origin the outline's bounding-box bottom-left
  (0, 472.01); not placed: H1-H5, TH1 / TH2 (the shutter by hand), J1 / TP* / FID* (bare lands), C18 (DNP), U3 (a
  wire-bonded die).
- **No paste on the bare lands** (the user's review: "make test points, programming pins, small circles like near c26,
  sensor pads golden"): section "The user's review: gold contacts, no paste".
- **Probe p9** (`pcb/Compact_Pro_PN_714_REV_D/reviews/step9_probe_p9.md`): both fabs' limits for a 6-layer 1.6 mm board read 2026-11-30; DRC 78 /
  79 on the probe variants; 13 choices with crops on a choices page (removed 2026-12-13).
- **The user's choices** (all as recommended, 2026-11-30): 1a nudge every gap (52); 2a widen pour necks to 4 by easing
  the pinching neighbour (no piece lost); 3a widen the dead-end fingers; 4a / 5a accept the taper tips and the corner
  pull-back; 6a trim H5's ring at the fab's edge distance, **with the note "pcb has to be a little bit wider so that
  circle is ok"** -> the outline's bottom-left corner redrawn (below); 7a grow the inner cut-outs round the plated
  holes; 8a PCBWay keeps the 0.157 mm via holes and 9a the 4.1-mil rings (its medium class); 10a grow VE012 / VE013's
  In1 pads; **11b N27WP stays at 2 mil**; 12a R2 / R3 mask stubs to 4; 13a JLCPCB land openings >= 0.09 mm from
  other-net copper; 14c four finishes.

### Step 9 results (2026-11-30)

- **The bottom-left corner** (fixer ol9, `pcb/Compact_Pro_PN_714_REV_D/reviews/step9_outline_corner_ol9.md`): the step-2 arc (R 150.25, fitted to
  the photos' black cut) ran over the board material; the user chose (crop) the arc fitted to the **outermost
  material of all photos, R 138.4** about (138.4, 333.61) (rms 3.2; the mirror of the top-left R 117.1 was the other
  option). H5's land 6.48 from the edge (was 2.45): `edge_H5` dropped; H5 has its own land type
  `MH_PTH_41_57_H5.yaml` (the fab sets trim its ring along the edge: JLCPCB depth 1.42, ring 6.48; PCBWay 3.39, ring
  4.51; a straight cut would leave PCBWay 3.67).
- **The user's updated sensor model** (0.24 mm pitch, every stitch on its land): section "The user's sensor and
  shutter models".
- **Variants** (drafters in parallel, own part files; private variant builds `draw.py --variant N --work X`):
  - v9t tracks / vias (`step9_variants_tracks_v9t.md`): 52 gaps to 4.03 (USB pairs symmetric, XTAL1, CAM_DATA2-4);
    T2012 8.05 from VE016's hole; VE012 / VE013 In1 pads d 12.0 (JLCPCB) / 16.25 (PCBWay).
  - v9z pours (`step9_variants_zones_v9z.md`): 83 neck rules (pour-to-item >= 4.3): N1 / N3 / the pinch necks / Z303's
    strip back; ZBW03 / ZFW03 at 4; plated holes 0.3 mm (JLCPCB, -12,784 mil^2 of plane) / 8 mil (PCBWay) from inner
    copper; In4's VDD web fixed at 4.35 (it filled differently build to build); plane loops (3.65-3.84) as documented
    rules; ~240 mil^2 of small pieces not restorable; pours grow along the eased nets (JLCPCB ~+7,300, PCBWay ~+6,900
    mil^2; accepted as Nano_PCB5070_REV_8).
  - v9m mask (`step9_variants_mask_v9m.md`): R2 / R3's 12 stubs 4.00 (both); JLCPCB 42 openings -> 0 nearer than 0.09
    mm to other-net copper (per pad; smallest 3.5433); webs >= 4.27.
  - Tools: variant part files, `{ref, pads, mask}` entries, `draw.py --variant --work`, fab.py's age check on part
    files, `review_html.py --variant` (comments kept per build).
- **Builds** (2026-11-30): faithful / jlcpcb / pcbway each readback 0, **DRC 0 / 0** (3 excluded); `fab.py Compact_Pro_PN_714_REV_D`: 12
  zips (3 sets x 4 finishes, 21 files each), assembly 56 placements / 42 BOM lines, STEP 6.6 MB per set
  (`output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/fab/<set>/`); **gerbcheck** (gerbonara) per set: every copper layer, both masks / silks and the outline
  equal their design (0.0 mil^2 after edge slivers < 0.75), 144 / 144 drill hits (largest offset 0.028), no paste on
  the 47 bare lands. Review pages: `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcb review/`, `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/jlcpcb/pcb review/`, `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcbway/pcb review/`.

## Firmware (the firmware-vs-PCB check, 2026-12-10 / 11)

The full record, with every firmware and every finding: `docs/FIRMWARE.md`. Ids b1-b10 / c1-c3 below are its section 4.

**What runs on Compact_Pro_PN_714_REV_D** (repository `s-f`):
- Compact PRO FF 4.18.2.0;
- Compact PRO 9 Hz 4.9.1.15 and 4.9.2.0;
- Compact PRO 9 Hz and FF 1.0.3.0 and 1.0.3.2 (2016);
- their bootloaders: `compact_pro_ff_bootloader`, `compact_pro_9hz_bootloader` (was `compact_pro_bootloader`) and
  the two 1.0.3.0 ones.

All of them drive the on-board 23-land die on the parallel bus (SGPIO), with MCLK on CLK0, ARESET_N on J5, the buck
MODE on H6 and the MFi chip at I2C 0x11 with its reset on G4 (P1_7).

**Straps.**
- P6_5 is on GND and P6_9 is open: model **714**, matching the silk "PN 714".
- P6_4, P6_1 and P6_11 are on GND: revision **0**. The silk says "Rev D"; the revision is only reported (b9).
- Boot: the boot pins give no Table 5 mode, so Compact_Pro_PN_714_REV_D boots from OTP = SPIFI.

**No conflict.** Every pin these firmwares use agrees with the copper. Notes:
- E8 (P2_10, Mosaic_PCB604_REV_B's FPA_EN) is driven high into an open ball (harmless; 1.0.3.0 does not drive it).
- K4 (the second ARESET_N ball) and H8 (the third RW ball) are never used.
- CLK2 (K6) is tied to GND, but these firmwares never set it as an output.
- There is no B10 - H1 link here; the firmware's 603 loop test is not run on a 714.
- The 1.0.3.0 bootloaders never set P3_3 (SPIFI SCK) and rely on the boot ROM's set-up (c3).

These firmwares would also run on Nano_PCB5070_REV_8 (714, revision 4) and on Mosaic_PCB604_REV_B (603) with an S304 board. They must not be
loaded on Compact_PN_297_REV_2: they drive H6 into Compact_PN_297_REV_2's GND tie, and 1.0.3.x reboot there (b4).

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | **done** (2026-11-26): inputs.yaml, photo checks, frame from U2's ball lands (1-mil-rounded 0.8 mm grid), cross-check on F.Cu |
| 2. Outline and holes | **done** (2026-11-26): 1371.84 x 472.01, 8 segments, H1-H5; research + draft r2c, review rv2c, user's choices (bottom-left = photos' cut, measured values, right corners one R 5.9); readback 0, DRC 1 (H5 edge: step 8) |
| 3. Parts | **done** (2026-11-27, checkpoint C1): 80 parts, 26 footprints on the whole-mil land pattern; drafts, reviews, fixers f1-f7, re-reviews rr1-rr5 (section "Step 3 results"); readback 0, DRC 2 (U1.5-U1.2 GND join, H5 edge) |
| 4. Netlist | **done** (2026-11-27, checkpoint C2): 4a 137 through vias (S 32 / L 101 / R 4, reviewed), registration (B.Cu / In1-In3 degree 2, In4 cubic; reviewed), bottom parts re-placed; 4b two teams x 6 readers, 17 differences + 31 doubtful spots settled by third readers, the agreed reading `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed`; sense checks: no error; nets.yaml 68 nets (sections "Step 4a results", "Step 4b results", "Step 4 results"); readback 0, DRC 2 clearances + H5 edge (step 8) |
| 5. Routing | **done** (2026-11-27, checkpoint C3): method ("Step 5 method"), 5a classes 3 / 9 ("Step 5a results"); batch 1 In2 + In3, batch 2 F.Cu, batch 3 B.Cu ("Step 5 batch 1 / 2 / 3 results"), each drafted, reviewed, fixed and re-reviewed; 278 tracks, readback 0, DRC 55 clearances (the original's tight spots, step 8) + H5 edge |
| 6. Zones | **done** (2026-11-28): method ("Step 6 method"); **6a done** (rules.yaml, "Step 6a results"); **6b the planes done** (2026-11-27, checkpoint C4: "Step 6b results"); **6c batch 1 In2 + In3 done** (2026-11-27, checkpoint C4: "Step 6c batch 1 results"); **6c batch 2 F.Cu done** (2026-11-27, checkpoint C4: "Step 6c batch 2 results"); **6c batch 3 B.Cu done** (2026-11-28, checkpoint C4: "Step 6c batch 3 results"): step 6 done |
| 7. Silkscreen and mask | **done** (2026-11-29, checkpoint C5): method ("Step 7 method"), 7a registration + surveys + classes ("Step 7a results"), 7b four drafters, 7c reviews / fixers / re-reviews ("Step 7b / 7c results"); N27WP refitted as traced copper; readback 0, DRC 406 (63 known + window mask bridges + silk text minimums + merged-print overlaps: step 8) |
| 8. DRC to zero, the user's KiCad review | **done** (2026-11-30): drawn, DRC 0 / 0 (checkpoint C6, 2026-11-29); the user's review in KiCad and on the review page (sections "The user's review, batch 1" .. "The user's answers", the N27WP stroke font); readback 0, DRC 0 violations, 0 unconnected, 3 excluded |
| 9. Gerbers and drill files | **done** (2026-11-30, checkpoint C7): method / results ("Step 9 method" / "Step 9 results"); stack-up 1.6 mm, green / white, ENIG; probe p9, the user's 14 choices; corner R 138.4; variants v9t / v9z / v9m; faithful / JLCPCB / PCBWay DRC 0 / 0, 12 zips, gerbcheck equal on every layer |

## Compaction checkpoints (board Compact_Pro_PN_714_REV_D; the user's rule from docs/METHOD.md, asked again 2026-11-27)

At each checkpoint the orchestrator commits everything, makes this README current (decisions, status, open
questions, a one-line "Resume here"), updates the memory note, then stops and asks the user to run a manual
compaction (or continue without). Never with results held only in context (reviews and agent reports are saved in
`pcb/Compact_Pro_PN_714_REV_D/reviews/` first).

| # | Checkpoint |
|---|---|
| C1 | Step 3 done: the review fixes applied (fixer agents), the build checked, committed (before step 4) -- **reached 2026-11-27** |
| C2 | Step 4 done: vias + registration (4a) and the netlist (4b) committed -- **reached 2026-11-27** |
| C3 | Step 5: after each routing batch (In2 + In3, F.Cu, B.Cu) is reviewed and committed -- **batch 1 (In2 + In3), batch 2 (F.Cu) and batch 3 (B.Cu) reached 2026-11-27** |
| C4 | Step 6: after 6a + 6b (rules, planes) and after each pour batch (In2 + In3, F.Cu, B.Cu) -- **6a + 6b reached 2026-11-27**, **In2 + In3 reached 2026-11-27**, **F.Cu reached 2026-11-27**, **B.Cu reached 2026-11-28** |
| C5 | Step 7 done: silkscreen and mask -- **reached 2026-11-29** |
| C6 | Step 8: DRC at zero, before the user's KiCad review -- **reached 2026-11-29** |
| C7 | Step 9 done: fab files (before board Compact_PN_297_REV_2) |

Also on demand when a session gets long, only right after a committed sub-step.

## Next steps

**Resume here (2026-11-30, checkpoint C7): board Compact_Pro_PN_714_REV_D done through step 9** (sections "Step 9 method" / "Step 9
results"; fab files `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/fab/<set>/`, review pages `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcb review/`, `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/jlcpcb/pcb review/`, `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcbway/pcb review/`;
`output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D` / `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/jlcpcb` / `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/pcbway` current, KiCad closed). Next: **board Compact_PN_297_REV_2** (pours by the user's rules: no hand
cuts, straight sides, tracks not hand-drawn copper; bare test / programming / bond lands without paste), then the
schematic.
