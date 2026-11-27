# Board C -- redrawn from its layer photos, every element decided by the agent

Same principle, conventions, tools and agent rules as boards A and D: the top-level `README.md` (principle,
conventions, decision-file fields, tools) and `DRAFTING.md` (rules for drafter / reader / reviewer agents; for board
C every `A` in its commands and paths reads `C`). This file holds board C's inputs, user decisions, measurements,
results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v3-repaired c\C\` (the user's v3 set for board C, 2026-11-26: board C = pcb2 of the photo
pipeline, layers aligned on the drill holes, the trace-repair project's confirmed fixes applied). All 11904 x 4800
px, aligned to C_1Top; the bottom-side files are used from `bottom_flipped\` (top view). Copper looks light, laminate
light-grey / dark-green. `C/inputs.yaml` lists them. Board C was ground from BOTH faces (A and D only from the bottom).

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
C's copper layers, most on In3 / In4), `feedback 26 nov 18 35.txt` (the user's comments on those repairs), `check\`,
and the other boards' folders. Board B (pcb1) is a DIFFERENT design (other routing), not a second sample of C.

Intact-board photos of pcb2 (components already removed, solder on the lands): `uploads\aligned\pcb2\front|back`
(unregistered; a reading aid only, as pcb4 was for D).

## User facts and decisions (board C)

- 2026-11-26, after the first look (dialog):
  - **Order: board C now, then board B (its photos are not ready yet), then the schematic.**
  - **Each step's method is discussed with the user first** (as for D), before steps 2-9.
  - **Footprints: every land type measured fresh on C's photos** (A's / D's footprints are not used as candidates).
  - **Part values: the user adds `parts C.txt`** in `uploads\` (like `parts A.txt` / `parts D.txt`); needed in step 3.
- Step 2 (outline and holes), user's choices 2026-11-26 after the research r2c (crops `overview_marks_F.Cu.png`,
  `p_leftend.png`, `p_bl.png`):
  - **Bottom-left corner: follow the photos' cut** (every photo ends there in a straight cut-out 10-19 mil inside a
    mirrored top-left arc; not drawn as the mirror).
  - **Measured values everywhere** (no rounding to mm or mil), as on D.
  - **r2c (the research agent) drafts** `outline.yaml` + mounting holes; **a fresh independent reviewer** re-measures;
    the orchestrator resolves differences > 0.7 mil.
  - Orchestrator (from the evidence, told to the user): origin = bounding-box top-left (A / D); edges parallel to the
    axes (photo tilts differ in sign = distortion); bottom edge from the top-side photos, re-checked after step 4a;
    H1-H5 = plated mounting holes (outer rings only, no net) as parts; H6 / H7 (netted THT holes) and the three
    fiducial-like lands in step 3.
- **Board C is 1.6 mm thick** (user, 2026-11-26).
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
- Same method as A and D otherwise: the agent works as orchestrator (drafters and independent reviewers for the
  image-heavy work), net names = A's / D's where the signal is the same (same chip pin / function), new names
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
  - The photo pipeline's alignment report (`report.json`, board C): each layer fitted on its drill holes (78-548
    hole pairs) with median residuals 0.8-2.5 px (0.1-0.3 mil), p90 2.1-4.9 px; the remaining per-layer
    misregistration is measured on the vias in step 4a (frame.yaml `layers:`, cubic fields as on A / D's v3).
- **Frame** (`decisions/frame.yaml`): U2's ball lands measured on **B.Cu** (U2 is on the bottom of C; 95 of 100
  circle fits, `C/frame_points.yaml`). **The original footprint's lands sit on a 1-mil grid**: 0, 31, 63, 94, 126,
  157, 189, 220, 252, 283 mil from the corner ball, in x and in y (0.8 mm rounded to 1 mil; spacing alternates 31 /
  32 mil). Evidence: against an exact 0.8 mm grid every row's mean residual alternates +2.5 / -2.5..-3.9 px
  (+-0.35 mil) on both B.Cu and B.Mask, while the BGA's via rows are evenly spaced; a scan of all 1-mil rounding
  phases gives this pattern best on both photos (rms 2.70 px vs 3.78 on B.Cu, 2.85 vs 3.87 on B.Mask; the next
  pattern 3.95). **Scale 8.14437 px/mil = 320.645 px/mm, rotation -0.0095 deg** (A on v3: 320.90, D: 320.34);
  affine x/y ratio 0.9970 (the photo's own anisotropy, as on A / D). B.Mask alone: 320.567 (-0.02 %).
- **Cross-check on F.Cu**: the five 0.5 mm-pitch top lands near L6 also sit on 1-mil positions (spacings 20 / 20 /
  19 / 20 mil = 0.5 mm rounded); their 79-mil span gives 8.135 px/mil (-0.11 %). **The original was designed on a
  1-mil grid** (to weigh in steps 2-5: positions and sizes may be whole mils).
- **Origin provisional**: U2's top-left ball land (top view) on the photo; step 2 moves it to the outline's top-left
  corner (A / D convention).
- Tools work unchanged for C (`view.py C ...`, `measure.py C ...`); U2's ball lands measure d 14.7 mil on B.Cu.

### Step 2 results: outline and holes (2026-11-26)

Research r2c (`C/reviews/step2_research_r2c.md`), drafter r2c (`..._outline_draft_r2c.md`), independent reviewer rv2c
(`..._outline_review_rv2c.md`, with the orchestrator's decisions); `C/decisions/outline.yaml` (8 segments),
`footprints/MH_PTH_61_97.yaml`, `footprints/MH_PTH_41_57.yaml`, `parts/holes.yaml`, `frame.yaml` (origin).

- **Outline: 1371.84 x 472.01 mil (34.85 x 11.99 mm)**, measured values (user): straight top / right / bottom / left
  edges parallel to the axes; top-left a tangent arc **R 117.1** (In2; the mean of the drafter's and the reviewer's
  independent tangent fits 118.25 / 115.9); **bottom-left a tangent arc R 150.25 = the photos' cut** (user's choice;
  no photo shows a clean board end there: chipped; it lies ~13 inside a mirrored top-left arc); **both right corners
  R 5.9** (user's choice after the review's crop: one radius = the mean of the estimates 6.05 / 5.5 / 6.25, each +-3).
- **Edge reference**: every photo ends in the pipeline's convex-hull cut-out; the real end shows only where background
  shows: top / bottom on the mask photos + In2, left / right / corners on In2 (the only photo with background all
  round). Right / top / bottom confirmed by the review within 0.1-0.4 mil. Left edge = In2's face (board end = the
  start of the dark band, D's convention); the outer photos' wider dark rim at the left end only = shadow.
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

Drafters p3t / p3w / p3e (`C/reviews/step3_*_draft_*.md`), reviewers r3t / r3w / r3e (`..._review_*.md`), fixers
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

- **4a research first** (Opus agents, report only, `C/reviews/step4a_research_*.md`):
  - **r4s, the x / y scale**: the step-3 agents found y reading ~0.3 % short against x (the frame's affine x/y ratio
    0.9970). Measure x and y scale separately on the whole-mil land patterns of both faces, the drill holes and the
    outline, and say whether the difference is one board-wide photo anisotropy or local. **The user chooses
    afterwards** (with the numbers and crops): keep one scale (A / D) or correct x / y.
  - **r4v, the via survey**: candidate counts by area, every via checked on all 6 layers (blind / buried possible),
    via types and sizes, vias in lands, TH1 / TH2; it sizes the drafting batches.
  - **Results** (2026-11-27): r4s (`step4a_research_r4s.md`): y reads short against x near U2 / U3 (s_y / s_x ~0.9967
    on B.Cu at U2, ~0.9955 on F.Cu; U3's row 207.13 for 208), but not shown board-wide: the long x baselines land on
    round mm in the current frame (H1-H2 28.51 mm, FID1-FID3 24.00 mm), nothing measurable at x < 300 / > 1000, the
    top photos disagree 0.13 % on U3; B.Cu's artwork is 0.10 % longer in y than F.Cu's (the drills agree; the
    registration absorbs it). **The user chose: keep one scale** (the frame stays a similarity, as A / D).
    r4v (`step4a_research_r4v.md`): **137 vias, all through** (F / B blobs pair one to one; every inner-only or
    F/B-only spot checked on six layers), no via in a land, misses ~0; **two drill sizes with one ring** (finished
    hole F 6.4 / B 5.9 vs F 8.4 / B 7.8; inner barrels 8.9 / 10.6; ring F 16.2 / B 16.4) and **3 large-ring vias**
    (18.4) at (1093.1, 210.8), (1093.5, 234.8), (1211.9, 214.0); 9 vias of unclear drill; drill sits (-0.9, -0.06)
    from the F ring; B ring - F ring (+0.27, -1.49). TH2 has a large In2 pad (~62), TH1 small In2 / In3 pads.
- **4a drafting split** (r4v's areas, full-height strips): W x 0-545 (27 vias), CW 545-740 (37), CE 740-997 (35), E
  997-1372 (38); drafters vw / vcw / vce / ve (ids VW / VCW / VCE / VE + 3 digits), then one reviewer per area.
- **4a via inventory** (as D, sized by the survey): drafters by area, **~30-40 vias each**, ring centre on F.Cu (B.Cu
  with a local correction where hidden), no nets; one independent reviewer per area. Then the per-layer registration
  (cubic fields as on A / D's v3, fitted on the via artwork against F.Cu), the bottom parts re-placed by it, the left
  / bottom outline edges re-checked; a reviewer checks residuals and sample lands.
- **4b readings**: two independent teams, strictly visual (DRAFTING.md), **6 readers per team**: F.Cu, In2, In3,
  B.Cu west, B.Cu east (U2's fan-out), the planes In1 + In4; `netcheck.py` compares; a third reader re-reads every
  difference and every doubtful spot; then a datasheet sense check (all datasheets on hand; U2 = LPC4330 as on A /
  D).
- **Net names**: A's / D's names where the signal is the same; the sensor's nets after the user's U3 pin list (DATA0-7,
  PCLK, MCLK, FRAME, RW, ARESET_N); **the shutter coil's nets SHUTTER_A / SHUTTER_B** (TH1 / TH2; which is A fixed by
  the reading).

### Step 4a results: vias and photo registration (2026-11-27)

Research r4s / r4v (above), via drafters vw / vcw / vce / ve (`C/reviews/step4a_vias_*_draft_*.md`), reviewers rvw /
rvcw / rvce / rve (`..._review_*.md`), registration rg4 (`step4a_registration_rg4.md`), its review rr4a
(`step4a_registration_review_rr4a.md`, with the orchestrator's decisions); all Opus.

- **137 vias, all through** (`C/decisions/vias/west.yaml` VW001-027, `centre_west.yaml` VCW001-037, `centre_east.yaml`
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

Readers (`C/reviews/step4b_read_n{1,2}_{F,BW,BE,2,3,P}.md`), comparison (`step4b_compare_t1t2.md`), third readers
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
- **The agreed reading `C/netlist/agreed/`** = team 1 with those settlements (F.Cu = team 2's file; B.Cu east g43
  split); `trackcheck.py` uses it by default. Merged: **68 nets with 2+ pads, 46 pads alone** (`work/C/nets_final_all.txt`).
  In1 = one plane (33 vias), In4 = two regions (15 / 5 vias); no via on both planes.
- For step 6 (zones): copper necks of 1.4-2 mil on F.Cu (the sliver, the arc, VE023-025's band) would vanish with a 3-mil
  minimum width.

### Step 4 results: sense checks and the named netlist (2026-11-27, checkpoint C2)

Sense checks sP (power, clocks, reset, boot) and sS (signals) against the datasheets only
(`C/reviews/step4_netlist_sense_check_P.md`, `_S.md`), a follow-up spot reader n3_Y (`step4b_spots_n3_Y.md`); Opus.

- **No reading error, no part mirrored or rotated.** U3's pin 1 at the top (the user's numbering) confirmed: DATA0..7
  (pins 12..5) reach U2's SGPIO0..7 in exact bit order through the bead arrays L2 / L5; PCLK through R5 to SGPIO10
  (P1_14), FRAME / RW to SGPIO8 / 9 (each also tied to two more balls, as A's J3 groups), MCLK from CLK0 through R4,
  ARESET_N to two GPIOs; reversed, GND / VCC would land on data lines. U3's VCC pins 2 / 19 / 21 each from +2V8 through
  one 0 R line of R2, with 2.2 uF + 1 nF each (R2's 4th line spare: R2.5 open).
- Rails as A / D: GND, VBUS, VIN (after L1), VIN_LDO (after L27), VDD = the buck output 2.28 V (R19 665k / R24 237k), +2V8
  (U1 LP5907 output), USB0_VDDA3V3, VDDA, VSSA, USB0_VSSA, USB_GND_CONN; boot straps as A / D (P2_8 / P2_7 on VDD; OTP
  boot). U5 flash on the same SPIFI balls as A / D; U6 (MFi chip) on I2C0 (E6 / D6, R10 / R11 2k2 to VDD), RST from P1_7;
  J2 = micro-USB order (VBUS, D-, D+, ID, cable GND through L4), L3 pins 1-4 to J2, 5-8 to U2, D+ / D- not swapped; J1 =
  TCK, TMS, TDI, TDO, RESET, GND, VBUS, GND, D+, D- (as A / D); R3 = 10k pull-ups (TCK, DBGEN, RESET, TMS).
- **The shutter coil** (TH1 / TH2): an H-bridge of four high-drive pins, D8 (P2_3) direct + H10 (P1_17) through R8 on
  TH2, D9 (P2_4) direct + D10 (P2_5) through R9 on TH1, C11 0.1 uF across the coil, no flyback diode (board A has the
  same circuit on J3.6 / J3.8). **SHUTTER_A = TH2, SHUTTER_B = TH1** (A on the lower U2 ball D8; sS's rule, the user's
  names).
- Odd but the original's design (A / D the same unless said): C7 22 uF on +2V8 (~31 uF on the LP5907's output, its
  datasheet allows 10; C only; n3_Y confirmed C7.1 on U1.1's band, C7.2 on GND); CLK2 (K6) on GND; a port-6 board-ID
  strap code (F6 / F8 / F9 / H7: A 0011, C 0101, D 1100); USB0 analogue supply at 2.8 V; VDD 2.28 V; 18 pF load caps on
  the 6 pF crystal; L27 (30 mA) feeds all of +2V8 incl. the sensor; VBAT open (RTC unused); unlike A / D no P2_9-P1_0
  link. U3.3 / U3.22 / U3.23 open, U3.4 only to TP5; TP3 + TP4 both on U3.2's supply branch (n3_Y: TP4 -> VW010 = U3.2's
  fan-out via; U3.3 has no fan-out, R2.5 isolated).
- **`C/decisions/nets.yaml`: 68 nets** (pads of the agreed reading's sets with 2+ pads), names from the two checks
  (board A's / D's where the signal is the same; new: CAM_DATA0..7, CAM_ARESET_N / FRAME / RW / PCLK / MCLK, CAM_VCC2 /
  19 / 21 -- the orchestrator chose the CAM_ prefix for sP's SENS_ proposals --, SHUTTER_A / B, CP_RST, P1_14, U3_4);
  46 pads join nothing (no net). Every via has its net in `vias/*.yaml` (all 137 join a net).
- Build with nets: readback 0; DRC 137 dangling vias + 335 unconnected (no tracks / zones yet), **2 clearances of the
  original's tight spots** (via P2_2 vs U5.6 SPIFI_SCK 4.64; via VIN vs C23.2 BUCK_FB 4.79; step 8), H5's edge (step 8);
  the earlier hole-clearance / mask-bridge / U1.5-U1.2 items are gone (same nets).

### Step 5 method (routing; the user's choices 2026-11-27, all as recommended)

Sizes from the agreed reading: In2 13 groups (one pour + 12 traces), In3 14 (one pour + 13), F.Cu 48 (17 of them U3's
fan-out at x 300-450), B.Cu 124 (U2's fan-out; 83 two-member links).

- **5a width survey by two surveyors** (Opus, report only): `wso` F.Cu / B.Cu (widths, noise, gaps, ring diameters per
  via type and the face offsets, cut-back rings as found on D, the thin necks with crops), `wsi` In2 / In3 widths and
  gaps, via pads / anti-pads / reliefs / barrels on In1-In4 per via type (S / L / R), trimmed pads as on D, TH1 / TH2's
  inner pads -> `C/reviews/step5a_width_survey_outer.md`, `_inner.md`. The orchestrator then decides C's width classes
  (design = raw + layer offset, A's / D's classes only as hypotheses), the inner via pads (D's padstack treatment if
  they read larger than the rings) and writes them into DRAFTING.md ("Width classes, board C") and `board.yaml`.
- **The thin necks** (F.Cu sliver 1.4-2.0 at x ~1158, the arc neck 1.6 at (932, 288), VE023-025's necks ~2, B.Cu
  edge strip 2.6, VW025-R1.1 2.3): decided by the user **after the survey, with its crops** (drawn at the measured
  width as a track, or as a pour neck in step 6); widening for the fab stays a step-8 question (A / D: "widen 2,
  keep 2").
- **Three batches, small areas:** batch 1 In2 + In3 (one drafter each); batch 2 F.Cu in 3 areas (west with U3,
  centre, east), ~16 groups each; batch 3 B.Cu in 6 areas (~20 groups each), two waves of 3. Every drafter owns an
  explicit list of reading groups, builds privately (`draw.py C --work <id>`), checks itself with `trackcheck.py`.
  A commit and a check-in with the user after each batch (checkpoint C3).
- **Review and fixes (the user's rule 2026-11-26, as step 3):** one independent reviewer per area (photos and drawing
  only, never the drafter's notes); its findings go to **fixer agents (~5 findings each)**, then a re-reviewer checks
  only the changed spots. The orchestrator routes findings and does not re-measure single fixes.
- **Geometry as on A / D:** exact 0 / 45 / 90 corners on the measured centreline, another angle only where the photo
  clearly shows one (noted); only plain constant-width traces are tracks; pours, wide areas and odd-shaped necks are
  listed for step 6 (zones). Rules: DRAFTING.md "Drafting tracks" (C's width table after 5a). All agents Opus.

### Step 5a results: width survey, width classes, via pads, the thin necks (2026-11-27)

Surveyors `wso` (outer) and `wsi` (inner), Opus (`C/reviews/step5a_width_survey_outer.md` -- saved by the
orchestrator, the agent could not write it --, `_inner.md`; ~300k / ~316k tokens, 65-67 tool calls each).

- **Offsets** (to add to a raw reading): F.Cu +0.2, B.Cu -0.1 (the rings: F 16.05 / B 16.33 for the decided 16.25),
  In2 -0.5, In3 -0.7 (the inner pads read 16.75 / 16.97: the same 16.25 artwork; with these offsets the inner thin
  traces agree, 2.93 / 2.93, and In2's anti-pad 31.4 / relief gap 9.6 / pad clearance 7.5 equal board A's decided pour
  rules), In1 / In4 0 +- 0.3. One reading scatters +-0.1-0.35 along a run.
- **Decided (orchestrator): thin 3, wide 9 mil** (corrected thin means F 2.83 / B 2.74 / In2 2.93 / In3 2.93; wide B.Cu
  runs 8.78, In2 8.92, In3 8.46; wide minus thin on one layer 5.5-6.2, so 3 / 9 rather than A's 3 / 8.5; D's 3.5 / 7.4 /
  9.4 do not fit). Own width: B.Cu VBUS L3.1-VE008 (~4.8). F.Cu has no plain wide trace (its wide copper is pour). B.Cu
  dogbones: 33 thin, 8 wide (VDD / GND / VSSA). Table and rules: DRAFTING.md "Width classes, board C". `board.yaml`:
  min_track 3, net class track 3 / via 16.25 / 8.05, `via_unconnected_layers: remove_except_start_end`.
- **Via pads: one artwork on every layer** (16.25 S / L, 18.5 R; no `dia_inner`), on In2 / In3 only where joined (bare
  barrel elsewhere). **No trimmed inner pads and no cut-back rings** (both surveys: round within +-0.3; unlike D).
  Shared build: readback 0, DRC unchanged (2 tight spots + H5's edge).
- **Smallest gaps** (design): ~4.6 on F.Cu / B.Cu (the USB pairs, U3.8 / U3.9's lands, B.Cu g21 to VCW018), In2 4.96,
  In3 5.11 (VCW031's In3 pad bulges toward g12: 2.95 raw, to check). For step 8.
- **The thin necks (the user's choice 2026-11-27, after the crops `work\C\views\orch\necks_N1-N4.png`): faithful,
  widening in step 8.** N1 F.Cu sliver x ~1158 (1.47), N2 F.Cu arc at VCE022 (1.58), N3 F.Cu necks above VE023-025
  (1.97-2.27), N4 B.Cu bottom-edge strip (2.64): all GND pour necks; step 6 draws them at the photo width (those pours'
  minimum width below the narrowest neck); whether to widen them for the fab (3 mil) is decided in step 8, as A / D.
  N5 (B.Cu VW025-R1.1, 2.3-2.8) is a plain thin GND trace: a 3-mil track.
- For step 6: In3's netless wide dead-end run "H2" ((773, 133) - (836, 73.5) - (1046, 73)) as copper without a net;
  plane reliefs on In1 / In4 with diagonal spokes 5.5 wide and an inner copper ring d 20.3 (L) / 18.6 (S), larger than
  the 16.25 via pad (a per-layer via size or a ~9.4 relief gap); plane anti-pads = finished hole + 19.2; VW027 reads
  like an S via on In1 (anti-pad 25.2) but like L on In4 (check its drill); TH1 / TH2 anti-pads ~57 (planes) / ~75 (In2 /
  In3), TH2's In2 pad 61.8 raw, TH1's In2 / In3 ring = the barrel.

### Step 5 batch 1 results: In2.Cu and In3.Cu (2026-11-27, checkpoint C3)

Drafters t2 / t3, reviewers r2 / r3, fixer f3a, re-reviewer rr3; all Opus (`C/reviews/step5_In2.Cu_all_draft_t2.md`,
`step5_In3.Cu_all_draft_t3.md`, `..._review1.md`, `step5_In3.Cu_fix_f3a.md`, `step5_In3.Cu_rereview_rr3.md`; drafters
~300-315k tokens, reviewers ~260-285k, fixer / re-reviewer ~100k).

- **`C/decisions/tracks/In2.Cu/all.yaml`** 12 entries T2001-T2012 (11 trace groups; thin, the wide USB_GND_CONN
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
(`C/reviews/step5_F.Cu_*`; drafters ~285-320k tokens, reviewers ~250-270k, fixer ~150k, re-reviewer ~120k).

- **`C/decisions/tracks/F.Cu/west.yaml`** 23 entries TFW001-TFW023 (U3's fan-out, 17 trace groups, thin; the west
  pour's plain traces: U3.1-VW009, U3.20-VW025, the U3.18 / U3.20 bridges ~3 mil into the pour, C22.1-VCW006 thin,
  C25.1-VCW001 wide). **`centre.yaml`** 24 entries TFC001-TFC024 (16 groups; wide links U5.1 / 2 / 3 to their vias,
  C25.2-VCW002-R25.1, VCW016-U5.8; the rest thin). **`east.yaml`** 13 entries TFE001-TFE011, TFE013, TFE014 (JTAG /
  reset runs, the USB pair J2 -> VE015 / VE017, J2.4 -> VE021 thin; wide links J2.1-VCE014, J2.5-VCE015, L27.1-VE022,
  the U1 bands U1.1-VE032-VE035-C7.1 / U1.2-VE033-VE036-C7.2; the large pour's links U5.4-VCE031 wide, C27.1-VCE001
  thin).
- Reviews (~1,200 / ~400 / ~260 cuts): **west 1 wrong** (W1, marginal: TFW005's last diagonal aimed at VW006's centre,
  0.5-0.7 off the photo, its bend 0.7 off), **centre 2 wrong + 1 doubtful** (W1 / W2: the missing GND links
  U5.4-VCE031 and C27.1-VCE001; D1: the class of the ~6-mil links C22.2-VCW016 / C27.1-VCE001), **east 1 wrong** (W1:
  TFE012, a 6.8-wide bar east of the N1 sliver, is pour). The orchestrator applied all; D1 thin (DRAFTING.md: a link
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

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | **done** (2026-11-26): inputs.yaml, photo checks, frame from U2's ball lands (1-mil-rounded 0.8 mm grid), cross-check on F.Cu |
| 2. Outline and holes | **done** (2026-11-26): 1371.84 x 472.01, 8 segments, H1-H5; research + draft r2c, review rv2c, user's choices (bottom-left = photos' cut, measured values, right corners one R 5.9); readback 0, DRC 1 (H5 edge: step 8) |
| 3. Parts | **done** (2026-11-27, checkpoint C1): 80 parts, 26 footprints on the whole-mil land pattern; drafts, reviews, fixers f1-f7, re-reviews rr1-rr5 (section "Step 3 results"); readback 0, DRC 2 (U1.5-U1.2 GND join, H5 edge) |
| 4. Netlist | **done** (2026-11-27, checkpoint C2): 4a 137 through vias (S 32 / L 101 / R 4, reviewed), registration (B.Cu / In1-In3 degree 2, In4 cubic; reviewed), bottom parts re-placed; 4b two teams x 6 readers, 17 differences + 31 doubtful spots settled by third readers, the agreed reading `C/netlist/agreed`; sense checks: no error; nets.yaml 68 nets (sections "Step 4a results", "Step 4b results", "Step 4 results"); readback 0, DRC 2 clearances + H5 edge (step 8) |
| 5. Routing | in progress: method ("Step 5 method"), 5a classes 3 / 9 ("Step 5a results"); **batch 1 In2 + In3 done** (2026-11-27, checkpoint C3: "Step 5 batch 1 results"); **batch 2 F.Cu done** (2026-11-27, checkpoint C3: "Step 5 batch 2 results"); batch 3 B.Cu next |
| 6. Zones | |
| 7. Silkscreen and mask | |
| 8. DRC to zero, the user's KiCad review | |
| 9. Gerbers and drill files | |

## Compaction checkpoints (board C; the user's rule from the top README, asked again 2026-11-27)

At each checkpoint the orchestrator commits everything, makes this README current (decisions, status, open
questions, a one-line "Resume here"), updates the memory note, then stops and asks the user to run a manual
compaction (or continue without). Never with results held only in context (reviews and agent reports are saved in
`C/reviews/` first).

| # | Checkpoint |
|---|---|
| C1 | Step 3 done: the review fixes applied (fixer agents), the build checked, committed (before step 4) -- **reached 2026-11-27** |
| C2 | Step 4 done: vias + registration (4a) and the netlist (4b) committed -- **reached 2026-11-27** |
| C3 | Step 5: after each routing batch (In2 + In3, F.Cu, B.Cu) is reviewed and committed -- **batch 1 (In2 + In3) reached 2026-11-27; batch 2 (F.Cu) reached 2026-11-27** |
| C4 | Step 6 done: zones |
| C5 | Step 7 done: silkscreen and mask |
| C6 | Step 8: DRC at zero, before the user's KiCad review |
| C7 | Step 9 done: fab files (before board B) |

Also on demand when a session gets long, only right after a committed sub-step.

## Next steps

**Resume here (2026-11-27): checkpoint C3 reached for step 5 batch 2 (F.Cu routed, reviewed, fixed)** (sections "Step
5 method", "Step 5a results", "Step 5 batch 1 / 2 results"; DRAFTING.md "Width classes, board C"). Next: **batch 3,
B.Cu in 6 areas, two waves of 3** (briefs ready from the scratchpad's `C_t_make3.py` + `C_t_template.md`: wave 1 = ba
far west 19 groups incl. the big west pour, bc BGA west 24 (U2 columns 9-6), be mid east 22 (X1, U6, L3, J1, R3, the
USB0 pair); a shared rebuild + commit; wave 2 = bb mid west 17 (L5 / L2 right side, the traces into U2's columns 10-8,
CLK0), bd BGA east 20 (U2 columns 5-1, the top-edge pour's traces), bf far east 17 (the U4 buck, VBUS own width, the
R3 / C6-C10 pour rows); files `C/decisions/tracks/B.Cu/<area>.yaml`, ids TBA-TBF). Then six reviewers by box (x 0-470,
470-600, 600-735, 735-900, 900-1100, 1100-1372; two waves of 3; a `C_rt_make3.py` like `C_rt_make2.py`, DRC items per
box from the shared build), fixers (~5) + re-review, commit = C3 (batch 3). Notes for later: TP6 silk text and U3's
body outline (step 7); the pours and the necks N1-N4 at the photo width, the F.Cu bar by N1 as pour (zones, step 6);
H5's edge clearance, the tight clearances (F.Cu USB pair 4.4-5.2, CAM_DATA3 / 4 4.2-4.6, via P2_2 vs U5.6, via VIN vs
C23.2), VCW031's In3 pad bulge, the necks' widening (step 8). Also offered: a review page for C (compare_html,
comments) at a checkpoint.
