# Board Compact_PN_297_REV_2 -- redrawn from its layer photos, every element decided by the agent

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

Same principle, conventions, tools and agent rules as boards Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 and Compact_Pro_PN_714_REV_D: `docs/METHOD.md`
(principle, conventions, decision-file fields, tools, "Process checklist for every board") and `docs/DRAFTING.md` (rules
for drafter / reader / reviewer agents; for board Compact_PN_297_REV_2 every `Mosaic_PCB604_REV_B` in its commands and paths reads `Compact_PN_297_REV_2`).
Board Compact_Pro_PN_714_REV_D (`pcb/Compact_Pro_PN_714_REV_D/README.md`) is the closest model: same product family, same 6-layer build, same photo
set layout. This file holds board Compact_PN_297_REV_2's inputs, user decisions, measurements, results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v3-repaired b\B\` (the user's v3 set, 2026-11-30: board Compact_PN_297_REV_2 = pcb1 of the photo
pipeline, layers aligned on the drill holes, the trace-repair project's fixes applied). All 11968 x 4608 px, aligned
to B_1Top; the bottom-side files are used from `bottom_flipped\` (top view). `pcb/Compact_PN_297_REV_2/inputs.yaml` lists them.

| KiCad layer | Photo |
|---|---|
| F.Cu | 6TopNoMask |
| In1.Cu | 8TopMinus1Internal (first internal layer from the top) |
| In2.Cu | 10TopMinus2Internal (second from the top) |
| In3.Cu | 11BottomMinus2Internal (second from the bottom) |
| In4.Cu | 9BottomMinus1Internal (first from the bottom) |
| B.Cu | 7BottomNoMask |
| F mask / silk | 5Top3NoSensorExtend3; also 1Top and 3Top2 (U3 on) as `F.Mask@1Top` / `F.Mask@3Top2` |
| B mask / silk | 2Bottom; also 4Bottom2 as `B.Mask@4Bottom2` |
| F.Notes / B.Notes | the user's red-note copies of 3Top2 / 4Bottom2 (2026-11-30; in the user's Downloads folder, one level above `uploads\`) |

Also: intact-board photos of pcb1 (components removed, solder on the lands; unregistered, ~4560 x 1712 px):
`uploads\aligned\pcb1\front|back_flipped` (a reading aid only, as pcb2 / pcb4 were for Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8); the
trace-repair records in `..\aligned_canon-v3-repaired b\repair\` (not inputs).

## User facts and decisions (board Compact_PN_297_REV_2)

- 2026-11-30, at the start (after board Compact_Pro_PN_714_REV_D's checkpoint C7):
  - **Order: board Compact_PN_297_REV_2 now, then the schematic.** Each step's method is discussed with the user first.
  - **Parts**: no designators or values are printed on Compact_PN_297_REV_2, "but parts are very similar to the prev board" (Compact_Pro_PN_714_REV_D). **The
    user numbered most parts on the notes photos; the agents name the rest** (by Compact_Pro_PN_714_REV_D's designators where the same part
    sits in the same role, else new numbers). Values / part numbers from the notes; Compact_Pro_PN_714_REV_D's `parts C.txt` for the same
    designators where the notes give only a short value.
  - **Thickness 1.6 mm as Compact_Pro_PN_714_REV_D** (the default offered; the user did not object): board.yaml, confirmed in step 9.
  - **Steps 1-2: one research agent drafts the frame, outline and holes, a separate reviewer re-measures**; open
    points go to the user on a page with crops (the default offered; the user did not object).
  - **R25 / R2** (after the orchestrator showed both labels in a crop): the notes wrote "R25 10r" on two parts; the
    user: "lets use r2 for array". **R25 = the top 0402 between C25 and C12** (10 Ohm, where Compact_Pro_PN_714_REV_D's R25 sits); **R2 =
    the bottom 8-land 4-resistor array right of U1** (value as the note: 4 x 10 Ohm; Compact_Pro_PN_714_REV_D's R2 was a 0 Ohm array: the
    step-4 sense check looks at it).
  - **Step 3 method (the user's choices, all as recommended)**: footprints = **Compact_Pro_PN_714_REV_D's land types as candidates,
    verified on Compact_PN_297_REV_2** (Compact_PN_297_REV_2's lands measured; Compact_Pro_PN_714_REV_D's values used where they agree within ~0.5 mil, else Compact_PN_297_REV_2's own footprint);
    **unnamed parts named by role** (Compact_Pro_PN_714_REV_D's designator where the same part sits in the same role, new numbers
    otherwise; one list to confirm after the step-4 netlist); **6 small area drafters** (<= ~15 parts each, 3 at a
    time), then a reviewer per area, fixers of ~5 findings, a re-review; **whole-mil land positions** inside
    footprints if step 1 confirms the 1-mil grid on Compact_PN_297_REV_2.
  - **Step 4 method (the user's choices 2026-11-30)**: Compact_Pro_PN_714_REV_D's method (section "Step 4 method" in `pcb/Compact_Pro_PN_714_REV_D/README.md`) with
    **two reading teams x 6 readers** (as Compact_Pro_PN_714_REV_D); **the scale measured again** on Compact_PN_297_REV_2's metric parts, then the user chooses
    (one scale as Compact_Pro_PN_714_REV_D, or x / y separately) with the numbers and crops; **a part-ID agent in parallel** that checks the
    notes' part numbers against `datasheets/` and **downloads the missing datasheets without asking** (the user's
    words: "download without asking"; manufacturer / distributor PDFs only, no sign-ins or terms accepted); **U3's
    nets named from the wiring** (U2's side: SGPIO bits, clocks, reset; Compact_Pro_PN_714_REV_D's CAM_ names), the user checks the list.
  - **Step 4a choice (2026-11-30, answered page, removed 2026-12-13)**: 1a **keep one scale** (as Mosaic_PCB604_REV_B, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8; r4s: U2's
    x / y 0.3 % is local, the photos disagree by as much; `pcb/Compact_PN_297_REV_2/reviews/step4a_research_r4s.md`).
  - **Compact_Pro_PN_714_REV_D's final rules apply from the start** (the user's rules from Compact_Pro_PN_714_REV_D's reviews): pour edges by clearance rules, no
    hand cuts; straight outer pour sides; plain traces as tracks (+ teardrops), not hand-drawn copper; bare test /
    programming / bond lands without paste; outline corners where the board's VISIBLE edge is (Compact_Pro_PN_714_REV_D's corner was redrawn
    at the visible corner, R 138.4, in step 9); symmetric shapes over per-layer photo quirks; questions always with
    crops (photo | drawing | cross on the spot); review pages (`tools/review_html.py Compact_PN_297_REV_2`) at checkpoints.

### The user's notes (2026-11-30, transcribed by the orchestrator; positions in the notes photos)

- Top (F.Notes): C25 100n, R25 10r, C12 100n, R26 0r, L7 CIM05U601NC, C13 100n, C22 100n, L6 CIM05U601NC (the column
  of 0402s above the U5 lands), "59453-051110ECHLF" by the 0.5 mm 5-contact row + 2 tabs (= Compact_Pro_PN_714_REV_D's J2: an Amphenol FCI 0.5 mm FPC connector),
  U5 "Spansion FL032PIF" with a pin-1 dot (8 large lands in two rows of 4), "237k" (an 0402 near the bottom-left).
- Bottom (B.Notes, as seen from the bottom): R9 100r, C11 100n, an unnamed 100n, R22 12k, U1 LP5907SNX-2.8/NOPB,
  C14 1u, "R25 10r" on the 8-land resistor array right of U1 (= **R2**, the user's word), L27 MLF1005G2R2JT000, C7 2u2, R8 100r, C26 / C24 / C19
  100n, U2 LPC4330FET100,551, C20 / C21 18PF, X1 XRCGB24M000F0L00R0, U6 MFI337S3959, R10 / R11 2k2, L1 / L4
  MPZ1608Y101BTA00, C1 4u7, C18 100n, L3 ECMF02-4CMX8, R24 237K, R19 665K, U4 TPS62590DRV, C23 22PF, L8
  MLZ2012M2R2HT000, C10 1n, C8 100n, C6 4u7, R3 10k, C9 10n, TP1-TP4 "?", an unnamed MMBT3906 (PNP transistor), and
  unnamed 22k, 1u, 2u2 (x 3: on C3 / C4 / C5), 1n (x 3: on C15 / C16 / C17) (corrected 2026-12-01 from crops of the
  notes, `work/Compact_PN_297_REV_2/views/c2/notes_caps_*.png`; the first transcript read 2u2 x 4 + 1n x 2 + 2u2); red corner brackets /
  dots = pin-1 marks.

## The board (first look, 2026-11-30)

- **"PN 297, Rev 2", "30 Sept 2014"** (top silk; Compact_Pro_PN_714_REV_D is "PN 714 Rev D", 2017): an earlier design of the same camera
  module. Top silk also "MyRsky" logo, UL mark "E360046", "MRK 94V-0", a date code.
- **6 copper layers** like Compact_Pro_PN_714_REV_D: In1 / In4 mostly planes, In2 / In3 signals + pours; about **35 x 12 mm**, the same
  shape family (rounded top-left, squarer bottom-left on the top view, square right end); (corrected by step 2: three large
  plated mounting holes H1-H3, two smaller plated no-net holes H4 / H5, the netted TH1 / TH2).
- **Left end: 9 round holes** (5 along the left edge, 4 along the bottom-left edge) (step 2: mechanical, 2 plated
  H4 / H5 + 7 unplated, plus M1 by U3: H6-H13).
- Top: the image sensor U3 (wire-bond lands along its right side, the large pour copper under it), U5 (SPI flash, 8
  large lands), J2 (0.5 mm FPC connector, 5 contacts + tabs), a 5-land set J6 at the right end, 0402s, test lands.
- Bottom: **U2 = LPC4330 10 x 10 BGA at 0.8 mm** (as Compact_Pro_PN_714_REV_D), U1, U4, U6, X1, L1 / L3 / L4 / L8, an MMBT3906, TP1-TP4,
  many 0402s.

## Plan (orchestrator, 2026-11-30; Compact_Pro_PN_714_REV_D's method with Compact_Pro_PN_714_REV_D's lessons applied from the start)

Each step's method is still put to the user before it starts (choices with crops); all agents Opus, ~5 items or <= ~15
parts each, reviewers (photos + drawing only) -> fixers (~5 findings) -> re-reviewers; I route, I do not re-check
single fixes; no over-polishing (1x only).

| Step | Method (as Compact_Pro_PN_714_REV_D) | Compact_Pro_PN_714_REV_D's lessons applied from the start | Checkpoint |
|---|---|---|---|
| 1-2 frame, outline, holes | r12b research + draft, rv12b independent review, the user's choices with crops | corners at the board's VISIBLE edge (Compact_Pro_PN_714_REV_D's corner redrawn in step 9); one radius for like corners | -- (on demand) |
| 3 parts | 8 area drafters (2 top, 6 bottom, <= ~15 parts), 3 at a time; reviewer per area, fixers, re-review | Compact_Pro_PN_714_REV_D's land types as candidates verified on Compact_PN_297_REV_2; whole-mil positions; bare lands without paste; the notes' labels checked against the lands; names by role | **C1** |
| 4 netlist | 4a: scale research + via survey, via drafters by area + reviewers, per-layer registration, bottom parts re-placed; 4b: 2 teams x 6 visual readers, third readers on differences, datasheet sense checks; nets.yaml with Compact_Pro_PN_714_REV_D's names | the via survey / drafting can start while step 3 is reviewed (needs only the frame); the name list of role-named parts to the user after 4b | **C2** |
| 5 routing | 5a width survey (outer / inner) -> classes; In2 + In3, F.Cu (3 areas), B.Cu (6 areas); reviews / fixes per batch | only plain constant-width traces as tracks, exact 0 / 45 / 90; small copper joins as tracks + teardrops (fitted early, as Compact_Pro_PN_714_REV_D did) | **C3** per batch |
| 6 zones | 6a pour-rule survey -> rules.yaml (one rule per layer / type); 6b planes; 6c pours in 3 batches | **copper by rules from the first draft**: outlines through via / other-net centrelines so clearances make every edge, no traced cuts / pockets; each outer side one straight line, tangent corner arcs; smooth symmetric via reliefs (`relief_round`) and square pad pockets; local rules only where a neck would break | **C4** after rules + planes and after each pour batch |
| 7 silk / mask | mask registration + 2 surveys + step-8 research in parallel; 4 drafters (top / bottom x mask / silk); reviews / fixes | fab marks ("E360046", UL, "MRK 94V-0", date code) on F.Fab, not printed; designer text "PN 297, Rev 2", "30 Sept 2014", "MyRsky" = silk | **C5** |
| 8 DRC to zero + the user's review | research first, the original's values as rules (Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8: 0.1 mm), documented exceptions; 3D models (the user's sensor / shutter models where they fit); review page `review_html.py Compact_PN_297_REV_2` | KiCad review items of Compact_Pro_PN_714_REV_D done upfront where they are rules | **C6** |
| 9 fab outputs | faithful / JLCPCB / PCBWay x ENIG / HASL SnPb / HASL lead-free / OSP; variant part files drafted in parallel; gerbcheck; the user on the review pages | Compact_Pro_PN_714_REV_D's 14 choices as the starting proposal | **C7** |

Then the schematic (PCB -> schematic, agents and checks), its method discussed first.

## Measurements and decisions so far

### Steps 1-2 draft: frame, outline, holes (agent r12b, 2026-11-30; review rv12b pending)

Report `pcb/Compact_PN_297_REV_2/reviews/step12_frame_outline_r12b.md`. Private build `--work r12b`: readback 0, DRC 0 / 0.
- **Frame: Compact_PN_297_REV_2's U2 lands sit on an EXACT 0.8 mm grid** (rms 2.85 px vs 4.40 for Compact_Pro_PN_714_REV_D's 1-mil pattern, on B.Cu and both
  bottom mask photos) -> **the user's whole-mil rule (conditional on this) does not apply on Compact_PN_297_REV_2**: measured values,
  round metric values where a pitch fits one. 320.319 px/mm, rotation -0.0774 deg; U2 ball lands d 15.4. J2 = a 0.5
  mm-class row (span 79.03); U3's bond fingers 18 at 9.03 mil (0.229 mm, Compact_Pro_PN_714_REV_D: 0.24 mm). Notes photos on their originals
  within 0.03 px.
- **Outline 1383.89 x 472.39** (35.15 x 12.00 mm), edges parallel to the axes; TL R 158.9, BL R 125.05 (measured, the
  corners differ), right corners one R 9.7; the mask pulled back ~5 from the left edge (step 7).
- **Holes**: H1-H3 plated mounting holes (ring 95.8, hole 62.7, no net; Compact_Pro_PN_714_REV_D's pattern 28.5 x 8.0 mm); L2 / L5 smaller
  plated no-net holes at Compact_Pro_PN_714_REV_D's H4 / H5 places; 7 + 1 (M1) NPTH d ~29.5 at the left end, no net (mechanical); T1 / T2 =
  Compact_Pro_PN_714_REV_D's TH1 / TH2 (shutter-coil terminals, netted) and three fiducial-like lands on both faces (Compact_Pro_PN_714_REV_D's positions): step 3.
- **Review rv12b** (`pcb/Compact_PN_297_REV_2/reviews/step12_frame_outline_review_rv12b.md`): frame, the four edges, both left corners, H1-H3
  ok; right corners and the photos' misalignment near the board ends (up to ~3.6 mil, inner layers) doubtful; the
  photos read x ~0.32 % larger than y (one uniform scale kept, as on Compact_Pro_PN_714_REV_D; step 4a measures again).
- **The user's choices (2026-11-30, choices page removed 2026-12-13, all as recommended)**: 1a left
  corners as measured (TL R 158.9, BL R 125.05); **2a one R 9.7 on both right corners, re-read after step 4a's
  per-layer registration**; 3a the left-end holes drawn now as mechanical holes: H4 / H5 (plated, no net) + H6-H13
  (NPTH d ~29.5, M1 = H13), positions on F.Cu (agent h2b); **4a TP3 / TP4 settled by the net in step 4** (the land
  on Compact_Pro_PN_714_REV_D's TP3 signal is TP3).
- H4-H13 drawn by h2b (`pcb/Compact_PN_297_REV_2/reviews/step2_leftend_holes_h2b.md`): H4 / H5 `MH_PTH_40_53` (plated, no net), H6-H13
  unplated on the F.Cu copper-clearance centres (d ~46: step 6).

### Step 3 results: parts (2026-11-30, checkpoint C1)

- **Drafting**: 8 area drafters (2 top, 6 bottom; 5-15 parts each, ~240-340k tokens; reports
  `pcb/Compact_PN_297_REV_2/reviews/step3_*_draft_*.md`), 79 parts + the 13 holes = 92 footprints, 27 land types. **Compact_PN_297_REV_2's original used metric
  dimensions** (not Compact_Pro_PN_714_REV_D's whole-mil grid): U2 0.8 mm, 0402s 1.0 mm, J2 / L3 / U6 0.5 mm, U5 1.27 mm, J6 1.25 mm, U4 0.65
  mm, L8 1.6 mm, X1 1.0 x 1.4 mm.
- **Compact_Pro_PN_714_REV_D's land types as candidates (the user's rule)**: almost none fit Compact_PN_297_REV_2 as they are; Compact_PN_297_REV_2's own types measured (0402 lands
  ~1.25 smaller than Compact_Pro_PN_714_REV_D's, test lands 17.3 vs 19, fiducials 27.5 vs 28.4, U3 18 bond fingers at 0.229 mm vs Compact_Pro_PN_714_REV_D's 23 at
  0.24 mm, U5 a SON-8, J1 2 x 5 ovals 24.8 x 17.75).
- **Merged by the orchestrator** from the drafters' tables (before the reviews): one 0402 type `SMD0402_P1.0mm` (17.7
  square at 1.0 mm, 42 parts: 6 of 7 reviews fit it), ovals `PAD_OVAL_49.55x17.35` (+ `_PASTE` for J8), `FID_D27.5`,
  `TP_D17.3`.
- **Reviews** (7 areas, `pcb/Compact_PN_297_REV_2/reviews/step3_*_review_r3*.md`): nothing wrong in placement, pin 1 or labels (every land
  within ~0.5); fixer f3a (`step3_fix_f3a.md`): one asymmetric array type `RARRAY4_P0.4` for R2 / R3 (R3 shows the right
  lands ~1.1 longer), L3's feet one mirrored width, U4's exposed pad the datasheet's 1.6 mm (fits its mask window,
  clears the via), U1's thermal pad centred; re-review rr3: all right.
- **Names by role (confirmed by the user after step 4, 2026-12-01; R27 renamed R1 there)**: R27 ("237k", top), R28 (22k), C27 (the unnamed 100n), C28 (1u), C3 / C4
  / C15 / C16 / C5 / C17 (Compact_Pro_PN_714_REV_D's 2u2 / 1n roles), Q1 (MMBT3906, SOT-523 class), J1 (2 x 5 oval field = Compact_Pro_PN_714_REV_D's J1), J2 (FPC),
  J3-J5 / J7 / J9 (bare oval contact lands with a via inside), J6 (5 soldered lands at 1.25 mm), J8 (soldered oval),
  TP7-TP9, FID1-FID6, TH1 / TH2 (Compact_Pro_PN_714_REV_D's shutter-coil terminals; TH1's ring oval, TH2's inner pad on In3).
- **The user's step-3 choices (2026-11-30, answered page, removed 2026-12-13, all as recommended)**: 1a TP8, TP9 and
  FID3 (soldered on the original, siblings bare gold) stay bare, by the user's rule for test lands / small circles; 2a
  the unplated holes H6-H13 drilled **0.75 mm** (the inner-layer bore; `NPTH_0.75mm`).
- Found for later steps: C18 fitted on Compact_PN_297_REV_2 (Compact_Pro_PN_714_REV_D's was N/A); Q1's base joined to its collector (a diode-connected PNP); vias
  inside J3 / J4 / J5 / J7 / J8 / J9 (step 4a); U3's die copper = pour, its corner voids (step 6); mask windows for
  X1 / L3 / R2 / R3 / U4, silk pin-1 marks at U5 / J6 / L3 / J1 / U4 (step 7).
- Shared build (`output/camera/Compact PN 297/Compact PN 297 REV 2`): 92 footprints, readback 0, DRC 17 (U3's bond-finger gaps 4.94 vs the default 5: step 8).

### Step 4a results: research, vias and photo registration (2026-11-30)

Research r4p / r4s / r4v (`pcb/Compact_PN_297_REV_2/reviews/step4a_research_*.md`), via drafters vw / vcw / vce / ve
(`step4a_vias_*_draft_*.md`), reviewers rvw / rvcw / rvce / rve (`..._review_*.md`), registration rg4
(`step4a_registration_rg4.md`), its review rr4a (`step4a_registration_review_rr4a.md`); all Opus.
- **Parts (r4p)**: U5 = S25FL032P in USON-8 5 x 6 mm (~95 %; Compact_Pro_PN_714_REV_D's W25Q32JV pinout); Q1 = MMBT3906T (SOT-523: 1 B, 2 E,
  3 C); R2 / R3 = 0.4 mm-pitch 4-resistor arrays (Panasonic EXB-18V class); L1 / L4 TDK MPZ1608 (not Murata). Six
  datasheets downloaded (the user's "download without asking"; `datasheets/INDEX.md`); pin tables
  `work/Compact_PN_297_REV_2/views/r4p/pins.yaml`: no footprint numbering mismatch. Not on Compact_PN_297_REV_2: Compact_Pro_PN_714_REV_D's R1, R4 / R5, C2, L2 / L5, TP5.
- **Scale (r4s)**: U2's x / y 0.3 % is local; **the user kept one scale** (choice 1a).
- **138 vias, all through** (`pcb/Compact_PN_297_REV_2/decisions/vias/west.yaml` VW001-033, `centre_west.yaml` VCW001-033, `centre_east.yaml`
  VCE001-036, `east.yaml` VE001-036), position = the F.Cu ring centre (VCW003 / 022 / 031 and VW009 / 029 from B.Cu with
  a local offset, VW007 / 028 / 030 / 031 from the drill). **One drill, two rings**: N (127) drill 7.1 / ring 15.5, L
  (11: five free near x 1100-1230 + one in each oval contact land J3-J5 / J7-J9) ring 17.6. Reviews: nothing wrong
  except VCW031 (moved 0.5 to its F arcs); VW030 doubtful by ~0.5 (kept); every position within ~0.3 of the F rings.
  `board.yaml rules`: min_hole 5.5, min_via_dia 14 (KiCad's defaults are above Compact_PN_297_REV_2's vias).
- **Registration** (`frame.yaml: layers`, rg4): degree 2 (padded to 10) on B.Cu / In1 / In2 / In3 / In4 (the cubic
  overfits at the ends); fit rms 0.32-0.54; In2 / In3 have no pours (pads + barrels + the left-end bores). Fields up to
  (+0.98, +2.73) on B.Cu, (+1.93, +3.40) on In4. Review rr4a: means <= 0.12, rms 0.33-0.69, no trend.
- **Bottom parts re-placed** by the B.Cu field (61, incl. FID4-6): (-0.6..+0.3, -0.8..-2.1); review: U2 90 balls mean
  (-0.10, -0.14), no rotation; lands sd 0.10-0.12; FID4-6 now over FID1-3 within ~0.4.
- **Outline**: right edge kept at 1383.89 and **one R 9.7 on both right corners confirmed** (the user's 2a; rg4 and
  rr4a: no consistent F / B evidence to change it). **Open (later, with the user)**: rr4a reads the board's end 1.5-3.5
  mil inside the top-left arc near its lower tangent and the bottom-left arc's middle (F and B, a 2-3 mil blur band at
  the edge): re-read both left arcs with one edge rule before any change (the user chose TL R 158.9 / BL R 125.05).
- For later steps: In4 VCW028's anti-pad eccentric (+1.57, +0.63) (planes, step 6); the board edge appears 1-2 mil off
  on the inner layers with the fields applied (edge follows the drills): read outlines in the raw / drill frame (step
  6); the L vias inside J3-J9 overlap their lands (vias in lands: joined in 4b; DRC hole clearance until nets).
- Build: readback 0; DRC 39 (U3's finger gaps 17; vias in J3-J9 lands; vias 3.9-4.9 from same-copper lands U2.E4 /
  C10 / U4.EP: joined in 4b).

### Step 4b results: the netlist readings (2026-12-01)

Readers (`pcb/Compact_PN_297_REV_2/reviews/step4b_read_n{1,2}_{F,BW,BE,2,3,P}.md`), comparison (`step4b_compare_t1t2.md`), third readers
(`step4b_spots_n3_{F,B}.md`); all Opus, strictly visual. Readers on private builds (`--work n4f` for F.Cu, started
before the registration; `--work n4r` for the rest).
- **Two teams, 6 readers each** (F.Cu, B.Cu west / east of x 740, In2, In3, the planes In1 + In4), each 0 bookkeeping
  problems. **In1-In4 the same; 4 layer differences** (F.Cu 3, B.Cu 1).
- **In2 / In3 have no pours** (11 / 13 plain via-to-via traces; TH2's In3 pad -> VCW013); In1 one plane (50 vias); In4
  a plane split into three regions by slots (15 + 3 + 3 vias); no via on both planes.
- **Third readers** (high certainty): F1 C22.1 / VCW009 not joined to the VCW010 - U5.7 trace (as team 2; gap >= 5.0);
  F2 VE011 / VE014 / VE018 in the big F.Cu pour (necks 9.6 at x ~1053 and 14.6 at (1078-1088, 131-141)), J2.4 -> VE023
  -> J6.4 alone (as team 1); B1 the pour piece of C15.2 / VW030 / VW031 joined to the big west pour through a 3.3-mil
  strip at x 184-188 (as team 1).
- **The agreed reading `pcb/Compact_PN_297_REV_2/netlist/agreed/`** = team 1 with F1 split. Merged: **53 nets with 2+ pads, 56 pads alone**
  (`work/Compact_PN_297_REV_2/nets_final_all.txt`, written in full).
- For step 6 (zones): the 3.3-mil B.Cu strip (184-188, 302-379) carries C15.2's join; F.Cu necks 6-10 mil hold the big
  pour together (below VE004, between H2 and VE009, the diagonal strip (1241-1298, 316-372), east of VCE032).

### Step 4 results: sense checks and the named netlist (2026-12-01)

Sense checks sP (power, clocks, reset, boot) and sS (signals) against the datasheets only
(`pcb/Compact_PN_297_REV_2/reviews/step4_netlist_sense_check_P.md`, `_S.md`); Opus.
- **No reading error, no part mirrored or rotated.** U5 / U6 / J2 / L3 / J1 / R3 / the shutter coil as Compact_Pro_PN_714_REV_D pin for pin
  (U6's RST from G1 instead of G4); J6 carries J2's five signals in the same order; J1 needs no renumbering (its
  conventional numbering gives Compact_Pro_PN_714_REV_D's order); D+ / D- not swapped.
- **Rails** as Compact_Pro_PN_714_REV_D: GND, VBUS, VIN, VIN_LDO, VDD = 2.28 V (R19 665k / R24 237k), +2V8 (U1), VDDA, VSSA, USB0_VDDA3V3,
  USB0_VSSA, USB_GND_CONN. **R27 (237k) = the BUCK_MODE pull-down** (Compact_Pro_PN_714_REV_D's R1 role; Nano_PCB5070_REV_8's value). U3's supplies: lands 2 /
  14 / 16 from +2V8 each through one 10 Ohm line of R2 with 2u2 + 1n and a test land (TP3 / TP2 / TP1) = Compact_Pro_PN_714_REV_D's pattern;
  grounds 1 / 13 / 15. **Q1** = a diode-connected PNP from +2V8 through R28 22k, C28 1u: ~0.6 V into sensor land 17
  only (CAM_VBIAS). C7 2u2 at the LDO output (within the LP5907's range). J3-J5 / J7-J9 all GND. TP7 VDD, TP8 VIN, TP9
  +2V8, TP3 CAM_VCC2 (Compact_Pro_PN_714_REV_D's TP3: TP3 stays TP3, the user's 4a), TP4 on U3.3 alone.
- **Compact_PN_297_REV_2's sensor** (not Compact_Pro_PN_714_REV_D's): six signal lands, a small serial camera port: U3.12 CAM_MCLK (CLK0, no series resistor),
  U3.11 CAM_PCLK (A8 + J1), U3.9 / U3.10 CAM_DATA0 / 1 (P1_1 / P1_2 = SGPIO8 / 9, also the boot pins BOOT0 / 1), U3.8
  CAM_FRAME (A10 + J2 + J4), U3.7 CAM_CTRL (F5 + K4; Compact_Pro_PN_714_REV_D's CAM_ARESET_N the alternative: open for the user); U3.3 to TP4
  only (U3_3); 4 / 5 / 6 / 18 open.
- Odd but the original's design: the buck's MODE pin driven by K7 (P1_12; Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 use H6, which is on GND on Compact_PN_297_REV_2); boot
  pins on sensor lands (Compact_PN_297_REV_2 boots from OTP, as Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8); no port-6 board-ID straps (code 1111); P2_9 joined to P1_0 only
  (as Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8); L27 (30 mA) feeds all of +2V8; USB0 analogue supply 2.8 V; 18 pF load caps on the 6 pF crystal; CLK2 on
  GND; VBAT open.
  (2026-12-19, the board-ID check: port 6 does carry the board ID, left open. P6_5 / P6_9 are the model straps (both
  open = model 297); the revision is on P1_10 - P1_7 (H6 = P1_10 on GND: revision 7); port 6's other balls are open
  and unused. Confirmed in `docs/FIRMWARE.md` section 3 and shown in the board-ID table on the MCU sheet.)
- Values: the notes show 2u2 on C3 / C4 / C5 and 1n on C15 / C16 / C17 (crops), as drafted.
- **`pcb/Compact_PN_297_REV_2/decisions/nets.yaml`: 53 nets** (names: Compact_Pro_PN_714_REV_D's where the signal is the same; P2_9_P1_0 from Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8; new CAM_VCC14 /
  CAM_VCC16 / CAM_VBIAS / CAM_DATA0 / CAM_DATA1 / CAM_CTRL / U3_3); 56 pads join nothing. Every via has its net in
  `vias/*.yaml` (all 138 join a net).
- Build with nets: readback 0; DRC 17 clearances (U3's finger gaps: step 8), 138 dangling vias + 335 unconnected (no
  tracks / zones yet); the hole-clearance / mask-bridge items of 4a are gone (same nets).
- **The user's step-4 choices (2026-12-01, answered page, removed 2026-12-13, all as recommended)**: 1a **R27 renamed
  R1** (the BUCK_MODE pull-down = Compact_Pro_PN_714_REV_D's R1 role; parts, nets.yaml and the readings' pad names R27.x -> R1.x); 2a U3.7's
  net stays **CAM_CTRL**; 3a **the names given by role confirmed** (R28, C28, Q1, C27, C3-C5 / C15-C17, J1, J2, J3-J5 /
  J7 / J9, J8, J6, TP3 / TP4 / TP7-TP9, FID1-FID6, TH1 / TH2; no longer provisional); 4a **the two left arcs re-read
  in step 9's outline review** with one edge rule (change only if F.Cu and B.Cu agree; rr4a's 1.5-3.5 mil inside).

### Step 5 method (routing; the user's choices 2026-12-01, all as recommended)

Sizes from the agreed reading: In2 11 groups, In3 13 (plain via-to-via traces, no pours), F.Cu 42 (30 two-member),
B.Cu 110 (west 44 / east 66; 72 two-member).
- **5a width survey by two surveyors** (Opus, report only, as Compact_Pro_PN_714_REV_D): `wso` F.Cu / B.Cu, `wsi` In2 / In3 widths + the via
  artwork on In1-In4 per ring type (N / L) and TH1 / TH2. **The orchestrator decides the width classes (the user's
  choice 1)**: a round metric width where one fits (Compact_PN_297_REV_2's original is metric), Compact_Pro_PN_714_REV_D's 3 / 9 mil only as a hypothesis; the
  table to the user, into docs/DRAFTING.md and `board.yaml`. The thin necks go to the user with crops (as Compact_Pro_PN_714_REV_D).
- **Overlapping batches (the user's choice 2)**: batch 1 In2 + In3 (one drafter each); batch 2 F.Cu drafts while batch 1
  is reviewed and fixed; batch 3 B.Cu wave 1 while F.Cu is reviewed. A commit after each batch; compaction stops (C3)
  only when no agent runs (after In2 + In3 + F.Cu, and after B.Cu).
- **Areas as Compact_Pro_PN_714_REV_D (the user's choice 3)**: F.Cu west (U3's fan-out) / centre (U5) / east (J2, J6), ~14 groups each; B.Cu 6
  x-boxes (~18 groups each, U2's BGA in two), two waves of 3. Every drafter owns an explicit list of reading groups,
  builds privately (`draw.py Compact_PN_297_REV_2 --work <id>`), checks itself with `trackcheck.py` (reads `pcb/Compact_PN_297_REV_2/netlist/agreed`).
- Review and fixes as Compact_Pro_PN_714_REV_D: one independent reviewer per area (photos and drawing only), fixers ~5 findings each, a
  re-reviewer on the changed spots; the orchestrator routes, does not re-measure single fixes. Geometry as Compact_Pro_PN_714_REV_D: only plain
  constant-width traces are tracks, exact 0 / 45 / 90 unless the photo clearly shows another angle (noted); pours,
  areas and odd necks are listed for step 6. All agents Opus.

### Step 5a results: width survey, width classes, via pads (2026-12-01)

Surveyors `wso` (outer) and `wsi` (inner), Opus (`pcb/Compact_PN_297_REV_2/reviews/step5a_width_survey_outer.md`, `_inner.md` -- the inner one
saved by the orchestrator, the agent could not write it --; ~286k / ~329k tokens, 47 / 66 tool calls).
- **Offsets** (to add to a raw reading): F.Cu -0.2, B.Cu +0.2 (the rings read F 15.65 / 18.05, B 15.25 / 17.49 for the
  decided 15.5 / 17.6), In1-In4 0 (one size reads alike on every inner layer: barrels 8.9-9.4, pads 19.2, anti-pads
  24.3-24.4). Inner traces are grinding-streaked: medians of 5 cuts.
- **Decided (orchestrator; the user's choice 1: round metric widths where they fit), one class set per layer type:**
  outer thin **4.33 (0.11 mm)** (corrected F 4.10-4.16 / B 4.31), mid **7.48 (0.19 mm)** (B.Cu's R2 legs 7.52; the F.Cu
  short links 7.7-8.2, all flare), wide **9.84 (0.25 mm)** (B.Cu 9.68); inner thin **5 (0.127 mm)** (In2 5.01, In3
  5.04), wide **10.83 (0.275 mm)** (In2 g10 11.08, In3 g12 10.60). U3's F.Cu fan-out reads ~0.35 narrower within ~45 mil
  of U3: a 3.94 (0.1 mm) neck-down where the photo shows the step. Own width: B.Cu VBUS L3.1-VE008 (~5.2-5.6). Compact_Pro_PN_714_REV_D's 3 / 9
  mil do not fit Compact_PN_297_REV_2 (1.2 / 0.5-0.7 too narrow). Dogbones: 29 thin (5.3-7.1 design, flare), 7 wide (8.4-9.9) + E5-VCE009 /
  F10-VCW021 (10-11.5). Table and rules: docs/DRAFTING.md "Width classes, board Compact_PN_297_REV_2". `board.yaml`: min_track 3.9,
  `via_unconnected_layers: remove_except_start_end`.
- **Via pads: inner pads really larger than the outer rings**: `dia_inner` **19.2 (N) / 20.6 (L)** on all 138 vias
  (In2 / In3 only where joined; the bare barrel elsewhere); outer rings 15.5 / 17.6 round; no cut-back rings, no trimmed
  inner pads. A track end joins an inner via within 6.05 (thin) / 9.0 (wide) of its centre. Private build `o5a`:
  readback 0, DRC unchanged.
- **Smallest gaps** (design): F.Cu 4.31 (the USB pair below J2), U3's lands 4.7-4.9, its fan-out 4.8-5.1; B.Cu 4.17
  (the USB0 pair), trace to ball 4.45; In2 3.54 (g06 - VCW020's pad), In3 3.86 (g03 - VCW011's pad): below 0.1 mm, for
  step 8.
- **Thin necks (to the user with crops, `work\Compact_PN_297_REV_2\views\wso\neck_N*.png`)**: N1 B.Cu strip x ~186 (y 302-372, ~3.6
  constant, side spokes to C4.1 / C3.1: C15.2 / VW030 / VW031's join to the west pour), N2 F.Cu hairline 1.33 at (1114.4,
  239.8) (VE017 / VE018), N4 F.Cu dead-end sliver from R1.1 (2.28), N5 F.Cu sliver in VCW024's island (2.52), N6 F.Cu
  sliver 1.95 over 100+ mil (VCW027's island), N7 F.Cu hairline 0.75 (the big pour to an empty island), N8 F.Cu strip
  ~3.7 at x ~813 (R26.1 / L7.1 / C13.1). The big F.Cu pour's necks N3 read >= 4.55. None is a track in step 5.
  **The user's step-5a choices (2026-12-01, answered page, removed 2026-12-13, all as recommended)**: 1a the F.Cu
  hairlines / slivers N2, N4-N7 faithful (step 6 draws them at the photo width, the pours' minimum width below the
  narrowest; widening or removal for the fab decided in step 8, as Compact_Pro_PN_714_REV_D); 2a N1 a pour strip of the west pour at the photo
  width (step 6); 3a N8 a pour strip of g06's copper at the photo width (step 6).
- For step 6: plane anti-pads 24.3-24.4 (N = L); reliefs inner d ~22.8, gap ~8.6, 4 diagonal spokes ~7.6; In4's slot
  band 3 10.35 constant (bands 1 / 2 4.7-20.8); VCW028's In4 anti-pad off-centre (+1.53, +0.60) (the original's
  artwork); TH1 / TH2 anti-pads ~59.5 on In1 / In4, TH2's In3 pad 62.4.

### Step 5 batch 1 results: In2.Cu and In3.Cu (2026-12-01, checkpoint C3a)

Drafters t2 / t3, reviewers r2 / r3 (frozen build `rv5i`), fixer f2a, re-reviewer rr2; all Opus
(`pcb/Compact_PN_297_REV_2/reviews/step5_In2.Cu_*`, `step5_In3.Cu_*`; drafters ~277-313k tokens, reviewers ~275-302k, fixer ~108k, re-reviewer
~90k).
- **`pcb/Compact_PN_297_REV_2/decisions/tracks/In2.Cu/all.yaml`** 14 entries T2001-T2014 (11 groups; thin `w 5`; the VBUS run VE032 -> x ~1151
  -> VE008 -> y ~142 -> the junction and its S branch to VCE013 wide `w 10.83`, the W branch to VCE010 thin).
  **`In3.Cu/all.yaml`** 14 entries T3001-T3014 (13 groups; thin; VCE014-VE028 wide; TH2's In3 pad joined by a stub to
  its hole: an end on the pad ring alone made KiCad drop the pad).
- Reviews (median of 5 cuts per spot, ~680 / ~500 spots): **In2 1 wrong** (W1: T2009's first diagonal from VCW020 ~2.4
  too far NW; the drafter had read the NW edge inside the teardrop flare) -> f2a moved it 2.1 onto the copper (axis x+y
  896.8) -> rr2 ok (photo axis 896.79, corner within 0.04); **In3 0 wrong**, 2 doubtful (via pad gaps for step 8).
  Every run within ~0.5 of the photo (most 0.1-0.3), classes right, every end in its via.
- For step 8: the original's inner gaps below 5 mil (drawn 3.2-4.6: In2 g04 / g05 / g06 / g11 to via pads, In3 g01 /
  g03 / g07 to via pads; VCE023 - VCE026 pads 4.6, photo 3.4-3.7 where VCE023's pad bulges ~1.3 along the grinding
  direction: smeared copper?); VCW007's In3 pad reads 9.0 radius toward the g03 trace (drawn 9.6); TH2's In3 pad reads
  62-63 (footprint 60.0).

### Step 5 batch 2 results: F.Cu (2026-12-01, checkpoint C3a)

Drafters fw / fc / fe (west / centre / east), reviewers rw / rc / re (frozen build `rv5f`, x boxes 0-470 / 470-900 /
900-1384), fixer fF1, re-reviewer rrf; all Opus (`pcb/Compact_PN_297_REV_2/reviews/step5_F.Cu_*`; drafters ~253-312k tokens, reviewers
~240-292k, fixer ~181k).
- **`pcb/Compact_PN_297_REV_2/decisions/tracks/F.Cu/west.yaml`** 20 entries TFW001-TFW020 (U3's fan-out: five traces with a 3.94 neck-down from
  the land to the first bend, then 4.33; the short traces near U3 3.94 all along (orchestrator: a trace wholly near U3
  that reads like the neck-down is 3.94); U3.1 -> VW011 and the U3.13 / U3.15 bars into the left pour 3.94; R1.1 - VW033
  thin). **`centre.yaml`** 25 entries TFC001-TFC025 (U5's links U5.1-3 mid; C25.2 - VCW003 - R25.1 wide; the SIO3 leg at
  x ~654 an own width 3.15 (raw 3.05-3.82, median 3.36: `board.yaml` min_track lowered to 3.1); C22.1's finger x 607.1
  TFC024 thin and the g03 island's stub x 732.5 TFC025 own width 5.5: dead-end traces of constant width are tracks
  (orchestrator, after rc)). **`east.yaml`** 16 entries TFE001-TFE016 (the USB pair J2 -> VE015 / VE017 and on to J6
  thin; VE033 / VE034 joined by stubs off the straight trunks; links J2.1-VCE013, J2.5-VCE014, VE008-J6.1, VCE032-U5.4
  mid; VE028-J6.5 wide (narrowest 10.2 design); the VCE016 - VE031 piece g38 is pour).
- Reviews (~1,000 cuts): **west 0 wrong** (1 doubtful: CAM_MCLK's diagonal locally 3.6-4.0 raw: a local spot, kept thin);
  **centre 1 wrong** (C22.1's finger missing) + 1 doubtful (the island stub); **east 2 wrong** (W1 / W2: the USB pair's
  jogs at J2 1.6 / 0.9 off). fF1 applied all four (both pairs' bends at one height each, y 169.13 / 219.92, the DM twin
  moved for symmetry); **rrf: all four ok** (within 0.1-0.25). Open (small, with the B.Cu fixers or step 6): TFC024's
  "end blob" is a straight 45-deg strip of constant ~6.8 design, ~22 mil to a round end at (623.2, 244.6): a track of its
  own width by the same rule.
- The original's tight spots (for step 8): the USB pair J2 -> J6 (photo 3.98-5.16 design; 68 DRC items, drawn 4.30-4.82,
  centrelines on the photo), U3's bond lands (17 items).

### Step 5 batch 3 wave 1: B.Cu far west, BGA west, mid east drafted (2026-12-01; reviews after C3a)

Drafters ba / bc / be (Opus, ~213-371k tokens): `pcb/Compact_PN_297_REV_2/decisions/tracks/B.Cu/far_west.yaml` 35 entries TBA001-TBA035,
`bga_west.yaml` 20 TBC001-TBC020, `mid_east.yaml` 28 TBE001-TBE028; each: no PROBLEM line, readback 0, no clearance error
of its own except the USB0 pair (the original's 4.37 / 4.57), every owned trace group joined, 0 extra joins, 0 loose; the
pours listed in the reports. Points for the B.Cu reviewers (after C3a): ba's three VIN_LDO links U1.3-C14.1 / U1.4-L27.1
/ C14.1-L27.1 have a straight middle at a constant ~6.4 design (drawn thin: an own width?); U1.1-VW018 (wide) vs
VW018-C7.1 (mid) on one line; the U1.2-U1.5 bridge and R22.1 -> C14.2 (tracks or pour?); be's H3 -> J1.4 / H2 -> J1.1
read 3.2-3.7 raw up to their first bend (**docs/DRAFTING.md now: a 3.94 neck-down at U2's balls where the photo shows it**:
wave 1's escapes to be checked); I2C0_SDA at the board edge (x 1066-1105) reads 1.9-3.4 (edge-ground).

### Step 5 batch 3 wave 2: B.Cu mid west, BGA east, far east drafted (2026-12-01, after C3a)

Drafters bb / bd / bf (Opus, ~278-344k tokens; `pcb/Compact_PN_297_REV_2/reviews/step5_B.Cu_{mid_west,bga_east,far_east}_draft_*.md`):
`mid_west.yaml` 20 entries TBB001-TBB020 (17 groups, all plain traces: the TH1 / TH2 runs into U2, USB0_RREF R22.2 ->
U2.F3 and CAM_DATA0 VW026 -> U2.K2, columns 10 / 8 dogbones; VDD / VIN links wide), `bga_east.yaml` 32 TBD001-TBD032 (20
groups: U2's columns 5-1, the A-row GND links thin, VCE020 -> J2 a neck-down 3.94 all along), `far_east.yaml` 31
TBF001-TBF031 (VBUS L3.1-VE008 own width `w 5.6`, the buck U4 runs wide, the two capacitor rows each one straight wide
track, VE032-J1.7 mid). Each: no PROBLEM line, readback 0, no clearance error of its own except the original's USB pairs
(J1.9 / J1.10 -> VE033 / VE034 drawn 4.38, photo 4.65-4.94 design), 0 extra joins, 0 loose; open only pour groups (bf's
g54 / g56). bf left the GND band y ~316-322 (x 985-1119) as a pour with thermal reliefs (the width survey had called it
a thin trace). Frozen review build `rv5b`: 255 tracks, 730 segments, readback 0; B.Cu clearance items only the USB pairs.
Six reviewers rba-rbf by x box (0-470 / 470-600 / 600-740 / 740-900 / 900-1100 / 1100-1384), each with the drafters'
doubts in its box as points to check (briefs from `B_rt_make3.py`).

### Step 5 batch 3 results: B.Cu reviewed and fixed; step 5 done (2026-12-01, checkpoint C3b)

Reviewers rba-rbf (frozen build `rv5b`, ~201-337k tokens, ~4,500 cuts in all; `pcb/Compact_PN_297_REV_2/reviews/step5_B.Cu_x*_review1.md`),
fixers fB1 / fB2 (~160k / ~183k), re-reviewer rrb (~129k): all Opus.
- **Findings:** x0-470 2 wrong (W1 the three VIN_LDO links U1.3-C14.1 / U1.4-L27.1 / C14.1-L27.1: straight middles of
  parallel edges at a constant ~6.45 design, not tapers; W2 CAM_VCC16's corner at (376.81, 353.02) is a straight ~16-deg
  segment on the photo) + 1 doubtful (C28.1-VW007's 7.7-deg spoke: kept); x470-600 the same VIN_LDO links + 1 doubtful
  (C11.2-VCW013: thin either way, kept); x600-740 0; x740-900 3 wrong (W1 / W2 H3 -> J1.4 and H2 -> J1.1 read 3.5-3.9 raw
  up to their first bend: the 3.94 neck-down; W3 C2-VCE004 narrowest 8.14-8.34 design: mid, not wide); x900-1100 0
  (confirms the GND band y ~316-322 as a pour with thermal spokes, I2C0_SDA's edge-ground top edge, the R3 axis);
  x1100-1384 1 wrong (VE012-VE013 is a ring-height bar of U4's GND pour, not a link) + 1 doubtful (the J1.9 / J1.10 USB
  pieces read 4.02 design).
- **Orchestrator decisions** (docs/DRAFTING.md "Width classes, board Compact_PN_297_REV_2"): VIN_LDO links own width **6.5** (0.165 mm); VBUS
  L3.1-VE008 **5.51** (0.14 mm, two means 5.57 / 5.50); the J1 USB pieces **3.94** (a short trace reading nearer 3.94 all
  along; the photo gap 4.7-4.9 design only fits that); a ring-height bar running into a pour is pour; TFC024's F.Cu end
  strip a dead-end track of its own width (**TFC026, 6.69** = 0.17 mm: the fixer measured 6.89 raw = 6.69 design).
- **Fixes:** fB1 TBA021-TBA023 `w 6.5`, TBA019's 16-deg segment (371.23, 358.6) -> (376.81, 339.21), new TFC026; fB2
  TBE009 / TBE010 split at their bends (3.94 / new TBE029 / TBE030 at 4.33), TBD010 `w 7.48`, TBF011 deleted, TBF020 /
  TBF021 `w 3.94`, TBF001 `w 5.51`. **rrb: all 8 spots ok** (VIN_LDO means 6.44-6.48; the 16-deg line within +-0.12;
  TFC026 6.74, its end within 0.1; the steps at the bends; C2-VCE004 8.15-8.18; VE012-VE013 pour; USB pair 3.95 / 3.97,
  drawn gap 4.77 = photo 4.79; VBUS 5.53).
- **Shared build after C3b:** 257 tracks (731 segments), readback 0; trackcheck In2 11 / In3 13 joined; F.Cu 36 joined, 3
  open + 3 not drawn (pour groups), 2 loose (the dead ends TFC024 + TFC026 and TFC025 in pour areas, step 6); **B.Cu 96
  joined**, 8 open + 2 not drawn (pour groups), **0 extra joins and 0 loose on every layer**. DRC 111 clearance: the
  original's tight spots for step 8 (F.Cu USB pair 68; B.Cu USB0 pair 9 and the J1 USB pair 5 at 4.42-4.77; U3's 17
  bond-land gaps; 11 via-to-inner-track gaps; DBGEN / RESET_N vias 4.60), 7 dangling dead ends, 70 dangling vias (pours).
- For step 6 (pours): every B.Cu review lists the undrawn pours of its box with places and members (incl. C7.2's square
  finger x 389-400, y 291-328 (pour), J5's piece apart from C15.2 / VW030 / VW031's, the GND band with spokes y ~316-322,
  U4's pour with the VE012-VE013 bar, the sliver x ~1173 from R24.1, L4.1's bridge pour round L4.2 / VE028, the
  top-edge and bottom GND pours by U2). For step 8: also the G9 ball's photo gap 4.53 design to USB0_RREF at (622.2,
  224.6) (the ball reads ~0.6 high on the photo).

### Step 6 method (zones; the user's choices 2026-12-01, all as recommended)

What is drawn (the agreed reading; trackcheck on the C3b build): **In1** one GND plane (g01, 50 vias); **In4** one
plane split by slots into three regions (g02 15 vias, g01 / g03 3 each); **F.Cu** 6 pour groups (g01 the west pour,
g17 the big east pour, g02, g03, g10, g38); **B.Cu** 10 (westg01, westg02, westg03, westg08, westg04 + eastg36,
eastg41, eastg42, eastg54, eastg56, eastg63); **In2 / In3 none** (plain traces only).
- **Order (the user's choice 1: overlapping, as step 5).** Wave 1: three rule surveyors (`zsf` F.Cu, `zsb` B.Cu,
  `zsp` In1 / In4; report only) and the teardrop drafter `tdb`, in parallel; the orchestrator decides
  `pcb/Compact_PN_297_REV_2/decisions/rules.yaml` and the relief values. Then the In1 / In4 planes (one drafter each) and the teardrop
  review; the F.Cu pours (2-3 areas, split by pour ownership) while the planes are reviewed; the B.Cu pours (3 areas)
  while F.Cu is reviewed. Each area: an independent reviewer (photos and drawing only), fixers (~5 findings each), a
  re-review. All agents Opus. **Checkpoint C4a** after the rules, teardrops, planes and F.Cu pours (reviewed and
  fixed); **C4b** after the B.Cu pours (step 6 done); a review page at each; a stop only when no agent runs.
- **Teardrops now, before the pours (the user's choice 2)**: one drafter fits KiCad's teardrop classes to Compact_PN_297_REV_2's own
  flares (as Compact_Pro_PN_714_REV_D's `tdc`: vias, U2's balls, lands; private builds, rms per class), a reviewer checks them before the pour
  reviews: the fill then clears the final copper, and the pour reviews do not count flares as missing copper.
- **Pockets of bare laminate that no other-net item causes (the user's choice 3): filled by the rules**; every such
  pocket larger than zoom-level is listed by the drafters with a crop and the user decides each at C4 (kept only where
  filling would join copper the photo keeps apart). (On Compact_Pro_PN_714_REV_D the user removed such pockets on B.Cu, kept them on F.Cu.)
- **Compact_Pro_PN_714_REV_D's final rules from the first draft** (the user's rules from Compact_Pro_PN_714_REV_D's review): copper by rules (outlines through via
  centres / other-net centrelines, the clearance rules make every edge, no traced cuts); each outer side of a layer one
  straight line at its measured pull-back, corners one tangent arc; one rule per layer and object type, a local rule
  only where a neck that carries a join would break; via reliefs with round ends (`relief_round` per layer; plane
  reliefs with their copper `disc`), pad pockets square with rounded corners (`relief_pads`), one standard per layer
  and via / land type, exceptions only where the photo clearly lacks or narrows a spoke; small copper joins as tracks
  + teardrops, not zones; symmetric shapes over photo quirks (In4 VCW028's eccentric anti-pad: the standard one unless
  the survey finds a design reason).
- **The step-5a choices**: N1 (B.Cu strip x ~186) and N8 (F.Cu strip x ~813) pour strips at the photo width; the
  F.Cu hairlines / slivers N2, N4-N7 at the photo width (each zone's `min_width` below its narrowest join; widening for
  the fab in step 8).
- **Pull-back on the inner layers**: pour / plane edges are measured with the registration applied and the pull-back
  taken from the drawn outline (the photo's own board edge appears 1.1-1.6 off on In1 / In3 / In4: the fields hold the
  artwork shift, the routed edge follows the drills; step 4a).
- Where the photo's gaps differ from a layer's rule: listed by the surveys, to the user with crops (as Compact_Pro_PN_714_REV_D).

### Step 6a results: Compact_PN_297_REV_2's pour and plane rules, teardrops (2026-12-01)

Surveyors `zsf` (F.Cu), `zsb` (B.Cu), `zsp` (In1 / In4), teardrop drafter `tdb`; all Opus (`pcb/Compact_PN_297_REV_2/reviews/step6a_pour_survey_fcu.md`,
`_bcu.md`, `step6a_plane_survey.md`, `step6_teardrops_draft_tdb.md`; ~300-340k tokens each, tdb ~384k).
- **Decided (orchestrator), `pcb/Compact_PN_297_REV_2/decisions/rules.yaml`** (zones only; design values; round metric where it fits):
  **F.Cu** pour to tracks **6.89** (0.175 mm), to lands / plated rings / fiducials / via rings / other-net zones **8.4**
  (one value: 0402 8.09, U3 8.62, U5 8.68, vias 8.43, H rings 8.41), **J2's signal lands 7.18** (cut like tracks: a
  box), NPTH H6-H13 hole clearance **8.3**. **B.Cu** tracks **7.0**, lands / zones **7.87** (0.2 mm), via rings / plated
  rings / fiducials **8.27** (0.21 mm), **U2's balls 7.48** (0.19 mm), NPTH **8.3**. **In1 / In4** hole clearances: vias
  **8.63** (anti-pad d 24.35, N = L, centred), TH1 / TH2 **9.0** (d 59.3), H1-H3 **9.45** (d 81.6), H4 / H5 **9.85** (d
  59.8), NPTH **9.35** (d 48.2); In4 zone to zone **10.3** (the narrow split bands). Test build: the rules parse,
  readback 0, DRC unchanged.
- **Standards drawn per element** (joins; `board.yaml relief_*`): via reliefs **F.Cu gap 10.4 / spoke 5.91**, **B.Cu
  10.24 / 5.91** (0.26 / 0.15 mm; 11.0 until step 6c's relief survey srg: the step-6a cuts were too short), spokes at 0 / 90 deg where copper lies beyond (the spoke set varies per via on both
  layers: as the photo); pad pockets **F.Cu gap 10.4, B.Cu 9.84** (0.25 mm), spoke 5.91, square with corners rounded
  (`relief_pads` F 3.3 / B 3.0: B's 0402-row strips N1 etc. come out 3.88 only with square pockets); via relief gap
  pieces rounded (`relief_round` F 3.3 / B 3.0: F's outer corners ~4.7, inner sharp: one radius between); **plane
  reliefs: disc d 22.5, gap 8.75 (outer d 40.0), four spokes 7.5 at exactly 45 / 135 / 225 / 315 deg, corners rounded
  2.4** (ring sectors cut by straight spokes, not lenses; N = L, both planes). Solid joins: F.Cu VW007, VW009,
  VW028-VW031; In1 the same six (the U3 area); B.Cu VW003, VW007, VW011, VW012, VW028, VCE016, VCE035, VCW031 (S),
  VCE032. In4: no solid join.
- **Sides and corners** (one straight line per side; the corner the pour's own tangent arc, not concentric with the
  outline's): **F.Cu** top 23.3, right 28.5, bottom 32.1, left 30.3, TL arc R 132.0; **B.Cu** top 23.1, bottom 31.9,
  left 30.7 (no pour reaches the right side), TL arc R 131.0; **In1 / In4** (one shape) top 16.35, right 21.3, bottom
  24.4, left 23.0, TL arc R 137, BL arc R ~101 (fragments between the hole anti-pads), right corners sharp. No pour arc
  at the outer layers' BL / right corners (hole clearances). On every layer the copper sits ~4.4 high of the board's
  middle (top + bottom vs left + right): the original's own placement, kept.
- **Known places where one rule does not reproduce the photo** (to the user with crops at C4; the rule stays unless it
  breaks a join): F.Cu **J6 field** (a bare rectangle x 1136.5-1236.7, y 111.15-355.7 with straight sides round J6's
  lands, 11-16 from them: drawn as a **copper keep-out rule area**, the original's own construct, not a clearance), the
  VDD band - g03 (10.4-11.0 vs the track rule 6.89), TH1 / TH2 (6.85-10.0), the VE020 island - g33 (5.9), N4 / N6 (the
  rules give 1.0-1.3 / 1.5 vs the photo's 2.2 / 1.8), C12.2 E; B.Cu R2's W side (free edge 11.9-15.2), below CAM_DATA0
  (11.35), band A - USB0_DM (6.6), the sliver x ~1173 (7.35 / 8.23), the X1 stub (10.9), above A9 (10.1), U1.2 (7.34),
  J4's top (pull-back 21.5 vs 23.1), the K row (U2's eccentric arcs), H4 (7.0), H5 / TH2 / H3 / FID5 (no pour round
  them), U4.5 (8.84); land cut-out corners on both layers r ~2.7-3.3 vs KiCad's r = the clearance (~2 mil more copper
  per corner: KiCad cannot do otherwise; as Compact_Pro_PN_714_REV_D's LCORN); In4 the split bands' two widths (10.3 / 20.0: the wide parts on
  the outlines), **In1 VE012-VE013 and VE021-VE022** (no gap between the pairs: copper where the two reliefs would
  cut), **In4 VCW028's anti-pad 1.6 off-centre** (no cause found: the standard centred one, the user's symmetric rule).
- **Pockets without a cause** (the user's choice 3: filled by the rules, each to the user with a crop at C4): F.Cu
  U3's four L-shaped die marks (etched placement marks, 164.3 x 190.7 apart; **kept as on Compact_Pro_PN_714_REV_D**, where the user kept U3's
  marks: drawn), the void SE of VCW022, the N8 slots (rule-made by one-spoke pad pockets); **F.Cu CH1 channel x
  374.6-406.7** between g01 and g02 (both GND, apart on the photo: **kept**, filling would join them); B.Cu K1 (round
  the CAM_VCC14 diagonal / VW020), K3 (the left band x 30-58), the strip above CAM_DATA0, the strip W of R2; **In1 two
  dead-end slots ~21 wide** (x 290-312 from the top to y 259.6 through H13; x 274-295 from the bottom to y 345.5, round
  end): filling joins the copper either side (same GND plane), they look deliberate (U3's ground return).
- **Islands / no-net copper**: F.Cu the N7 island (x ~600-638, y ~410-443; joined to g17 only by the 0.54 hairline N7),
  a floating piece x ~866-900, y ~178-212 (E of VCE011; joins nothing: to be confirmed); In4 two netless tongues at the
  left end (enclosed by the H4 / H7 / H8 / VW014 / VW017 anti-pads; In1 has none there): kept as on Compact_Pro_PN_714_REV_D (no-net copper,
  the user's choice there), to the user at C4. B.Cu none.
- **Narrowest joins** (photo design): F.Cu N7 0.54, N2 1.18 (rules 0.96), N6 1.8, N4 2.2, N5 2.33, N8 3.3-3.7, g17 necks
  4.5-6; B.Cu the 0402-row strips 3.6-4.2 (N1, the GND band y 319, the sliver x 1173, strips x 950.8 / 744.5); In1
  VW011's 2.5 / 4.1 necks beside the slot, In4 VCW021's 1.5-4 strips, In4 g03's strip under band 3 16.8. Each zone's
  `min_width` below its narrowest kept join.
- **Teardrops (tdb)**: board classes via (caps 7 long x 12 wide), round (U2's balls, TPs, TH1: 5 x 12), rect (5 x 12);
  land-type classes (0402 width ratio 0.9 / length 4.5, J1 8.5 x 15.5, L1 / L4 8 x 22, J6 7 x 16, TH2 ratios 0.4 /
  0.95); per pad `teardrops/tdb.yaml` TDB001-022 (17 U2 dogbone balls 9 x 13, U4.4 / U4.5, J6.4, J2.4, J1.1). Fit over
  465 junctions rms 1.77 (none) / 3.33 (KiCad's default) / 1.21 (Compact_Pro_PN_714_REV_D's set) -> **0.89**; 468 teardrop pieces, DRC and
  trackcheck unchanged. Open (reviewer `rtdb`): TH2's B.Cu flare over laminate (114 mil^2; a path point in TBB011 as Compact_Pro_PN_714_REV_D's
  TDT02), six short thin links ~1 narrow at the waist, R3.4-VCE021 / R3.2-VCE026 read like mid links (7.5-8.6), U1.1 /
  U1.2 / U1.5 get no flare (KiCad's filter).

### Step 6 results: teardrops, planes, F.Cu and B.Cu pours (2026-12-01, checkpoints C4a and C4b)

All agents Opus; reports in `pcb/Compact_PN_297_REV_2/reviews/step6_*` (drafters ~300-480k tokens, reviewers ~140-310k, fixers ~140-250k).
- **Teardrops** (tdb, review rtdb, fixer ftdb in three passes, re-review rrtd): W1 TH2's B.Cu track re-routed into the pad
  as on the photo (`TBB011`: the flare over laminate 114 -> 0 mil^2; In3 unchanged); short links set to Compact_PN_297_REV_2's widths by
  DRAFTING's narrowest-reading rule (C11.2-VCW013 / C19.2-VCE035 / R9.1-TH1.1: 7.48 / 7.48 / 6.69; VW033-R1.1 (F.Cu),
  C28.1-VW007 6.69; C19.1-VCE034 6.5; the R3 links R3.4-VCE021 / R3.2-VCE026 7.48 on the photo's axes, gaps to VCE023 =
  the photo's). Accepted as KiCad limits (as Compact_Pro_PN_714_REV_D): U2's dogbone waists ~1 narrow where two teardrops meet, one-sided fillets at
  off-centre ends, U2.E1 / H3's inner bend corners, TH1's E fillet.
- **In1 / In4 planes** (zp1 / zp4, reviews rp1 / rp4, fixer fp1, re-review rrp: all ok): In1 one GND zone, 44 standard
  reliefs, six solid joins (VW007, VW009, VW028-VW031), VW032 without its SW spoke, VE012-VE013 / VE021-VE022 and VW011's
  E gap piece bridged by GND tracks on In1 (`tracks/In1.Cu/zp1.yaml` T1001-T1003: the relief keep-outs stop only the fill),
  the left end's outline through the H8 / H5 / H9 centres (the hole clearances make the edge), the slots K1 / K2 as ready
  commented keep-outs (filled now). In4 three zones +2V8 / VDD / VIN, 21 standard reliefs, **outlines on the bands' edges**
  (both on the centreline gave off-centre bands: KiCad fills the higher-priority zone to its outline; docs/DRAFTING.md now says
  so), the hook's foot traced to the photo's slant, the two netless left-end tongues kept as +2V8 islands (`island: never`).
- **F.Cu pours** (zfw / zfc / zfe, reviews rfw / rfc / rfe, fixers ffa / ffb, re-review rrf: all ok): g01 with U3's four L
  marks as holes (one symmetric shape), the CH1 channel's free edges, g02, g03, N4; g10, g11, the one-via islands, g17 (one
  horseshoe zone, incl. N7's island and the piece E of VCE011), g38, VE020's island, **the J6 field a copper keep-out**
  (its SW corner r 11.5); J2's rule hits only its signal lands. Fixes: **the outer layers' bottom-left corner is a tangent
  arc R 97.4** (between H9 / H10); **the N8 strip and its two stubs as GND tracks** at the photo width (3.54 / 2.76;
  `board.yaml min_track` 2.7); **g17's neck at x ~1246.6 a GND track 4.33** (the rule had thinned it to 1.77); VE031's NW
  quadrant by three extra spokes; the VBUS link TFE011 7.87. Known places added: the VCW024 strip's S edge (98 mil^2), the
  VBUS link's pour gap (8.4 vs 6.89) and taper (43 mil^2), the top side's tilt (east end 0.4 high).
- **B.Cu pours drafted** (zbw / zbc / zbe; reviews next): every group joined. Joins differing from the survey (VCE032,
  VCE035, VCE016, VCW031 reliefs, not solid; C24.1 an E spoke; VW007 / VW012 half-solid; VW009 / VW029 / VW017 / VW011
  closed rings 7.2); the BL arc R 97.4; the U4 pour's E edge x 1356.6 (B.Cu's right side?); U4.7's sides (rule fills ~2
  closer than the photo's land gaps).
- **Tool fix** (`board.yaml relief_spokes_cross`, kicad_build.py; zbe found it): a join's spokes, clipped to its own relief,
  are kept free of the neighbours' relief keep-outs too (VE029's spokes ran through C10.2 / C9.2's pockets and were cut).
  Off by default: board Compact_Pro_PN_714_REV_D rebuilt unchanged (DRC 0 / 0 / 3 excluded).
- **Found (zbw), tested by the orchestrator:** the original keeps its pour ~7 mil from some of its own GND tracks (B.Cu
  channels round TBA024, TBE017, VE011, TBA025 / TBA027 / Q1, ~4-5 thousand mil^2). KiCad's fill honours a same-net
  `physical_clearance` rule (TBA024's channels 1237 -> 39 mil^2 in a test build), but one rule for all GND tracks breaks 8
  joins: it needs a per-track rule (a question for the user, C4a choice 2).
- **Shared build after C4a** (`output/camera/Compact PN 297/Compact PN 297 REV 2`, KiCad closed): readback 0; 467 teardrop pieces; **every group joined on every layer,
  0 extra joins, 0 unconnected** (F.Cu 42, In1 1, In2 11, In3 13, In4 3 + the 2 tongues, B.Cu 106); DRC 116 = the 111
  routed-copper clearances of the original (step 8), 2 isolated copper (In4's tongues), 2 dangling tracks (the N8 stubs: real
  dead ends), 1 dangling via. Review page `out/compare_Compact_PN_297_REV_2_c4a/index.html` (C3b -> C4a); **the user's choices page
  (answered page, removed 2026-12-13)** (6 questions with crops: F.Cu pockets, B.Cu same-net channels, In1's slots,
  In4's tongues, TH1's In1 bulge, In4's torn edges).

- **The user's C4a answers (2026-12-01, all as recommended):** 1a F.Cu pockets traced as on the photo (the g10 extension,
  the VCW022 void, TFC026's channel, the wedge W of VW018), the blotch at (515, 207) filled; **2a the B.Cu channels along
  own-net tracks made by rule**: a track field `pour_gap` (one value or one per segment) -> draw.py writes one same-net
  zone-to-track `physical_clearance` rule per segment (KiCad's rules cannot name a track: the condition picks the segment by
  its two ends); tested on TBA024 (`pour_gap: [7.0, 7.0, 7.0, null]`: EXTRA 1237 -> 39 mil^2, the group still joined by
  C16.1's spokes; a segment into a pad with spokes cuts them, so that one is null; DRC unchanged; docs/DRAFTING.md "pour_gap");
  3a In1's slots K1 / K2 kept (ZP1K1 / ZP1K2 active); 4a In4's tongues kept; 5a TH1's In1 round rule kept; 6a In4's torn
  edges filled, **except the bottom-left of H2's circle on In4: bare as on the photo** (the user's note).
- **After C4a** (fixer fc4; reviews rbw / rbc / rbe1 / rbe2 in four x boxes on the frozen build rbx; fixers fbw / fbe1 /
  fbe2; surveyor srg; re-reviews rr4ba / rr4bb: all 20 fixed spots ok, two small follow-ups by the fixers). **F.Cu:** g10
  traced round the photo's g10 (the extension bare, the VCW022 void a hole), TFC026 `pour_gap 6.89` (now a real dead end:
  DRC dangling track, step 8), the wedge W of VW018 cut out. **In4:** H2's bottom-left corner bare (edge x 1263.1); distinct
  priorities VDD 2 > VIN 1 > +2V8 0 (equal ones let KiCad's uuid order change the fill per build). **In1:** the slots K1 / K2.
  **B.Cu, same-net channels by `pour_gap`:** TBA024 / TBA025 / TBA027 (the TBA027 notch now by rule) / TBE017 / TBE019, and
  new GND tracks where the photo's own-net "lobes" are traces: TBP001 VW011 -> C17.1 (7.48), TBP011 VCW029 -> C26.1 (11.4,
  gap 7.87), TBP021 the J1.6-J1.8 band (9.84), TBP012 the neck into L3.8's tab; VW011 / VCW029 closed rings. A segment into a
  pad / via with spokes gets null (it would cut them); split points chosen so the teardrops stay. **B.Cu joins:** L3.5 a
  pocket with one S spoke at a local gap 7.87 (9.84 breaks the band under its tab), L3.8 one W spoke, VW007 no N / S spokes,
  U1.2 a W spoke (its pocket no longer cuts the +2V8 band) and the band's E side a straight edge at the photo's x 404.0.
  **The B.Cu via relief gap 11.0 -> 10.24** (srg: 17 vias by 72 rays, relief outer r 18.05 +- 0.22 raw; the step-6a cuts
  stopped at r 19.0, 15 of 16 readings flagged "runs past the end"; docs/DRAFTING.md evidence rule 9); F.Cu stays 10.4 (its own
  survey, 0.16 off). **B.Cu zones:** the VE012-VE013 bar's W end, the sliver x ~1173's top; TBF010's 45-deg leg into J8.1,
  TBP022 the branch into L4.2. **B.Cu has no right side** (the U4 pour's E edge is U4.4-U4.6's land ends).
- **Known places added (rule stays):** pour D's top along USB0_DP (7.8 vs 7.0), J1.1's NE corner (9.47 vs 7.87), B.Cu's top
  side x 655-860 (~0.5 low), the edge NE of VE018 along TBF025 (12.25 vs 7.0, 38 mil^2), J3.1's pocket (10.7-11.0 vs 9.84),
  the westg03 strip's W edge (8.5 vs 7.0), the tip N of U1.3, U1.2 to the band (7.34), TBP011's flare round VCW029 (a
  teardrop limit, 50 mil^2), L3.5 / L3.8's square pocket corners; pockets that stay filled (no track / via in them, the
  user's 2a): K_U4BAR, K_XTAL, K3's rest, Q1W, P2ARC, VW012W, K1NW, G08, TBA009's lobe, the GND fill W of VW012 above the
  band (91), the 13.3-wide part E of TBA025's diagonal.
- **Shared build at C4b** (`output/camera/Compact PN 297/Compact PN 297 REV 2`, KiCad closed): readback 0; 472 teardrop pieces; **every group joined on every layer, 0
  extra joins, 0 unconnected** (F.Cu 42, In1 1, In2 11, In3 13, In4 3 + the 2 tongues, B.Cu 106); DRC 117 = the original's
  111 routed-copper clearances (step 8), 2 isolated copper (In4's tongues), 3 dangling tracks (the N8 stubs, TFC026: real
  dead ends), 1 dangling via. zonecheck C4a -> C4b (mil^2): F.Cu EXTRA 3110 -> 804; In1 EXTRA 6852 -> 1066 (the slots);
  In4 EXTRA 1157 -> 950; B.Cu EXTRA 9781 -> 5585, MISSING 883 -> 759 (the rest: known places, listed pockets, land-corner
  slivers). Review page `out/compare_Compact_PN_297_REV_2_c4b/index.html` (C4a -> C4b; prev tree `out/prev_471f76f`).

### Step 7 method (silkscreen and mask; the user's choices 2026-12-01)

The user looked at crops of the mask photos first (choices page removed 2026-12-13, crops
`work/Compact_PN_297_REV_2/views/m7/`: overviews, U3's window, the bottom windows, vias, the board text, the logos, the date code, the board
ends) and chose (1a 2a 3a **4b** 5a 6a 7a):

- **1a, as Compact_Pro_PN_714_REV_D with 3 drafters**: first, in parallel, the mask-photo registration (`rgmb`: per-photo fields; the fab's mask /
  silk shift measured, not drawn; a proposal the orchestrator applies), the surveys `smtb` (top) / `smbb` (bottom), and
  beside them the **step-8 research** (`q8cb` copper clearances / edge / via items, `q8lb` lands / necks / pads / the other
  DRC items; evidence only, no file changed); then **three drafters at once** (top mask; bottom mask; silk of both sides +
  F.Fab), one reviewer per draft, fixers (~5 findings each), re-reviews; all Opus; then C5.
- **2a, mask openings per land type plus traced windows** (as Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8): each land type its own measured expansion,
  centred on the lands; the windows traced as the photo shows (mask graphics): the top's **U3 window** (the die copper,
  the 18 bond fingers, H4 / H5, the GND vias VW009 / VW028-VW031 inside it), the bottom's **X1, L3, R2, R3, U1 (X2SON-4),
  U4 (WSON-6 + its pad)**, and any others the surveys find; expansion 0 for a land type whose lands all lie in a window.
- **3a, vias tented on both sides** (`board.yaml via_tent: both`); vias inside a window open with it; the few with an
  opening of their own (**VW007** on the top; others the surveys find) get it as a mask graphic.
- **4b, designators ADDED** (Compact_PN_297_REV_2 prints none; the user's choice, not faithful to the original): every part's reference
  printed on its side's silk at one class per side (Compact_Pro_PN_714_REV_D's: top ~h 12.5 / thick 3.0, bottom ~h 13.0 / thick 3.1, w per
  text), next to its part, on mask, clear of the openings, the other silk and the fab marks; Compact_Pro_PN_714_REV_D's placement relative to
  the part is the model where the same part sits in the same place; hidden as on Compact_Pro_PN_714_REV_D: H1-H13, FID1-FID6, TH1 / TH2.
- **5a, the "MyRsky" logo and its ellipse = a fab mark** (the fab line reads "MRK 94V-0": MRK = M-y-R-s-K-y): traced on
  F.Fab, not printed.
- **6a, the fab's marks on F.Fab, not printed** (as Compact_Pro_PN_714_REV_D): the UL mark (backwards R + U, with a "4"), "E360046", "MRK
  94V-0", the seven-segment date code "2915" (x ~880-1050, y ~300-375); step 9's fab notes say where.
- **7a, the bare strip at the board's ends** (mask ~5 short of the left end, ~2-3 of the right, both sides) **not drawn**
  (the original fab's routing clearance, as Compact_Pro_PN_714_REV_D); step 9's fab notes mention it.
- **As Compact_Pro_PN_714_REV_D (no choice)**: the mask photos registered per layer (degree 2); KiCad's stroke font at measured sizes (drawn =
  printed ink - ~0.5 spread; KiCad's 25 % stroke cap); the designer's silk: the board text "PN 297, Rev 2" / "30 Sept 2014"
  (left-aligned as printed), the circle round the RESET_N via VCW012 (as Compact_Pro_PN_714_REV_D's round VCW009), U2's body outline on the
  bottom, the pin-1 marks (footprint graphics); raster logos traced as filled polygons; the silk keeps off the openings
  (step 9's "subtract mask from silk"); bare test / programming / bond lands keep no paste.

### Step 7a results: mask registration, surveys, classes; step-8 research (2026-12-01)

Registration `rgmb` (`pcb/Compact_PN_297_REV_2/reviews/step7a_mask_registration_rgmb.md`), surveys `smtb` / `smbb` (`step7a_survey_top.md` /
`_bottom.md`) and the step-8 research `q8cb` / `q8lb` (`step8_research_q8cb.md` / `_q8lb.md`) ran in parallel (Opus;
~340k / ~385k / ~415k / ~380k / ~400k tokens); the orchestrator applied the registration and decided the classes below.

- **Mask-photo registration** (`frame.yaml layers:` F.Mask, F.Mask@1Top, F.Mask@3Top2, B.Mask, B.Mask@4Bottom2; the notes
  photos borrow 3Top2 / 4Bottom2): degree 2, fitted on the via holes (each hole as seen on the same side's copper photo,
  one free constant) and rings, the constant set by the lands seen in their openings; holes rms 0.15-0.20, rings 0.22-0.36,
  leave-one-out alike, land medians within 0.07; a cubic never clearly better. 2Bottom is curved against B.Cu / 4Bottom2 by
  up to ~1.4 at the bottom-right corner (beyond the last via: check against 4Bottom2 there).
- **The fab's registration** (`frame.yaml fab_shift`, measured, NOT drawn): mask top (-0.20, +0.63) (28 openings, a thin
  sample), bottom (-1.29, +0.22) (187 openings, no U2 split unlike Compact_Pro_PN_714_REV_D); silk top (0, 0) (nothing centred on a part: the
  circle near VCW012 is 9.3 off the via), **bottom (-2.22, +3.44)** from U2's body outline (9.02 x 8.97 mm) alone (smbb's
  silk-to-mask reading agrees). Drafters: design = photo - shift (top mask photo + (0.20, -0.63), bottom mask photo +
  (1.29, -0.22), top silk = photo, bottom silk photo + (2.22, -3.44)).
- **Main photos**: `F.Mask` (5Top3; 3Top2 the same within 0.03, 1Top blurrier) and `B.Mask` (2Bottom; 4Bottom2 checked).
- **Land openings** (footprints' `mask:`, centred on the lands): 0402 **2.6** (top 2.63 / bottom 2.6); U2's balls 2.2
  (opening d 19.8; A1 not enlarged); TP 2.9; FID 2.5 (top 2.35 / bottom 2.7); J1 2.6; the J ovals 2.7, J3 3.2; L1 / L4 2.7;
  L8 2.85; Q1 2.5; H1-H3 2.95; H4 / H5 2.65; TH1 2.5 / TH2 2.6; U5 3.3; J6 3.1; H6-H13 0 (the hole); **0 for the parts
  whose lands lie in windows** (U3, J2's contacts, X1, L3, R2, R3, U1, U4, U6). Part level / graphics for the drafters:
  J2's tabs (~2.45 x / 2.1 y), U5.1 (2.2), TH1 (top y 1.75; its bottom opening follows the top pad's size), J1.1's
  octagonal opening (~32.5 x 24.2, chamfers ~7), H4 / H5's top side.
- **Windows** (mask graphics; outlines in the surveys): top **U3's window** (40.6 / 45.6-deg top diagonals, a straight
  bottom at y ~414 with round openings d ~25-26 round VW028-VW031, its left side into H4 / H5 and the bare rings round H6 /
  H9 / H10 / H13; VW009 / VW015 inside), **VW007's own opening** (d 21.6), **J2's window** (all five contacts, unlike Compact_Pro_PN_714_REV_D);
  bottom **X1** (no necks, unlike Compact_Pro_PN_714_REV_D), **R2** (no webs), **U1**, **R3** (the VDD track along R3.5-R3.8 exposed), **U4**
  (margins 4.55 x / 4.0 y), **U6** (one window per column), **L3** (a base rectangle + four ~4-deep tabs). Vias tented
  except those inside windows and the six inside J3-J9's oval lands (inside their openings); no opening trimmed round a
  via; `mask_min_web: 0`.
- **Board ends** (not drawn, the user's 7a; step 9's fab notes): the mask stops ~5.5 (top) / ~4.8 (bottom) short of the
  left end, ~0-2 short of the right end; it reaches the long edges.
- **Silk printed on the original** (designer's, drawn as silk): top **"PN 297, Rev 2" / "30 Sept 2014"** (cap ink ~32.4,
  stroke ~5.4, left-aligned x ~952, pitch ~41.5, digit advance ~23.5), **the circle** (centre (724.96, 103.55), centre-line
  d ~58.0, ink 3.4-4.3), **U5's pin-1 dot** (d ~10), a bar right of J6.1 (probably J6's pin-1 mark); bottom **U2's body
  outline** (closed 9.0 mm square, ink ~5.3-5.6, no pin-1 mark), **Q1's two corner brackets** (bars 6.7-8.8), **L marks at
  U1 / U4** (bars ~5-6), **dots at X1 / L3 / U6 / J1** (d ~6); silk not cut back at tented vias (U2's outline crosses 7
  rings). No designator, value or board text on the bottom; no designator on the top.
- **Designators ADDED (the user's 4b)**: KiCad's stroke font, one class per side as Compact_Pro_PN_714_REV_D's: **top `size: [12.5, 12.0], thick:
  3.0`**, **bottom `size: [13.0, 12.5], thick: 3.1`** (mirrored), rot 0 (90 where a part's room is vertical), next to the
  part on mask, clear of openings, the printed silk and the fab marks' places; hidden: H1-H13, FID1-FID6, TH1 / TH2.
  Crowded areas (smbb): the C27 / C11 / R9 column, the C10-C6 rows, R24 / R19 / C23, R10 / R11, X1 / U6, between R2 and
  U1, round U2's outline.
- **Fab marks on F.Fab** (the user's 5a / 6a; geometry in the top survey): the "MyRsky" logo and its band (ellipse fit
  centre (491.5, 184.4), semi-axes 106.75 / 35.1, 25.3 deg: trace its 16 measured points, not a true ellipse), the UL mark
  with its "4", "E360046", "MRK 94V-0" (~32-35 tall), the seven-segment date code "2915" (bars ~5.2-5.7 x 16.5-20, digit
  pitch ~47.3).
- **Compare tool** (`frame.yaml maskcheck:`): Compact_PN_297_REV_2's mask is told from everything open by saturation alone (mask S >= 165,
  open / silk / laminate in openings <= ~90): WHITE = S <= 92, the laminate rule off.
- **Step-8 research (evidence for the step-8 discussion; nothing changed)**: q8cb: the 82 USB-pair items are the original's
  own (centrelines on the photo); U3's 17 finger gaps come from a raw land width (4.08 vs 3.88 design); 9 of 12 inner items
  are the original's, 3 are drawing errors (VCE017 / VCE020 on In2, VCW007 on In3: the photo's pads are flattened 0.6-1.15
  toward the track); **3.94 (0.1 mm) as on Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8** clears every outer item without a move, 4 inner pads stay (3 fixable by
  smaller pads, VCW005 the original's 3.5); the edge: nothing within 16 mil. q8lb: the thin necks (one only path: TFC016
  3.15), 46 one-spoke joins (no DRC item: tool-drawn; all as the photo), U3's fingers 3.86-3.89 on the photo (3.94 clears
  all 17), U4.7's pour 2.4-6 past the pad (~430 mil^2 extra), the dangling / isolated items are real (exclusions, as Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D).

### The user's review comments on C4b (2026-12-01; `pcb/Compact_PN_297_REV_2/reviews/step6_user_comments_c4b.json`)

The user commented 12 spots on the review page (`output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/index.html`, the shared build at C4b); fixers `fu1` (F.Cu 1-2:
GND tracks TFC024 / TFC026 / TFC025 as pour copper, "a field instead of a wire"; B.Cu 9: U4's pour at 90 / 45 degrees),
`fu2` (B.Cu 3-8: the pocket by Q1.1 bare, VW007's gaps and VW030 as on the photo, ZBW05's stub into U1.1 as a track, the
corner by VW012), `fu3` (In4 10-12: band 1's step at 45 degrees, the hook leg's side straight; done,
`step6_user_fix_fu3.md`: zonecheck EXTRA 20 removed, 31 kept at the straightened side as asked). The user's words win at
these spots over the general rules (tracks / rule-made pours). Fixers fu1 / fu2 / fu3 done (`step6_user_fix_fu*.md`), re-review rru: **12 ok**.
Second round (comments 13-19 on the page of build ru1, B.Cu "omit filling as on the image"): fixer fu4, see "Step 7b / 7c
results".

### Step 7b / 7c results: drafting, reviews, fixes; the user's comments 13-19 (2026-12-01, checkpoint C5)

Three drafters in parallel (`d7tmb` top mask, `d7bmb` bottom mask, `d7sb` silk of both sides + F.Fab; own files, private
builds; `pcb/Compact_PN_297_REV_2/reviews/step7b_*`), frozen builds `r7xm` (masks) / `r7xs` (all), three reviewers (`r7tmb` / `r7bmb` / `r7sb`,
`step7c_*_review_*`), the silk fixer `f7s`, the combined build `rr7x`, the re-reviewer `rr7u`; all Opus (drafters ~320-460k
tokens, reviewers ~230-300k, fixers ~120-240k, re-reviewers ~170-190k).

- **Top mask** (`graphics/mask_top.yaml` GMT01-07): **U3's window** (57 points: 40.6 / -45.7-deg diagonals, right x 313.1,
  bottom 414.2, through H4 / H5's centres and H6 / H9 / H10 / H13's drills), four scallops r 13.33 round VW028-VW031,
  **VW007's opening** (d 21.7), **J2's window** (904.09-998.89 x 175.27-214.32); `mask_pads` J2's tabs 2.25, U5.1 2.25.
  Edges at saturation 130 pulled in 0.3 (the class edge). Review r7tmb: **21 ok, 0 wrong** (zoom-only: H1 / FID1's local
  mask shift ~1.3, J6.1's bottom ~0.7 smaller, U5's round printed corners).
- **Bottom mask** (`graphics/mask_bottom.yaml` GMB01-10): windows **X1, R2, U1, R3, U4, U6 x 2, L3** (+ four tabs), **J1.1's
  octagon** (32.2 x 24.6), **TH1's bottom opening** (the top pad's size + ~2.2); J1 `mask_pads {1: 0}`. Every rectangular
  window side within 0.17 of 2Bottom, 4Bottom2 within ~0.8. Review r7bmb: **25 ok, 0 wrong** (zoom-only: J3 0.3-1.1 wider
  than the photos, the bottom FIDs read 2.7 vs the shared 2.5).
- **Silk** (`labels/top.yaml` 31: 13 printed; `labels/bottom.yaml` 61: 58 printed; `graphics/silk_top.yaml` GST01-03;
  `graphics/fab_top.yaml` GFT01-24 on F.Fab; 11 part marks in 10 footprints): the board text (h 26.6, thick 4.9, w 23.27 /
  23.34, left-aligned; ends on the printed ends within 0.3, KiCad's letter spacing), the ring (r 29.05, w 2.9, not centred on
  VCW012), U2's 9.0 mm outline (w 5.0), Q1's brackets, U1 / U4's L marks, dots X1 / L3 / U6 / J1 / U5, J6's bar; the fab marks
  (the MyRsky band through 16 points, letters in KiCad's font at the printed box: the italic shapes not traced; the UL mark;
  "4", "E360046", "MRK 94V-0" as text; "2915" as 18 bars). **Added designators** (the user's 4b) at the two classes; review
  r7sb: **87 ok, 5 doubtful, 0 wrong**; fixer f7s: **U4 rot 90 right of its window**, **C1 below C1**, the C26 / C24 / C19 row
  11 lower and L7 16.5 right (clear of the via holes); C14, R10, X1 kept (no better place: smaller text or hidden are the
  options). Re-review rr7u: ok, **U4's label doubtful: 3.06 from the right board edge** (kept; step 8 / 9: the fab's
  silk-to-edge rule).
- **The user's comments 13-19** (`step6_user_comments_ru1.json`, all B.Cu "can we omit filling to be as on image here"),
  fixer `fu4` (`step6_user_fix_fu4.md`): the band W of Q1.1 / VW021 down to H5 bare (a traced hole: a 45-deg edge x + y 371.9,
  then x 62.7 into VW021's ring; VW017 alone in it), the lobe E of Q1.1 bare, three notches in the +2V8 band between R2.5-R2.8's
  E lands (TBA036's W end to x 400.5), the sliver below TBA034's elbow gone; zonecheck EXTRA 702 -> 44 / 113 -> 10 / 18 -> 4.
  Re-review rr7u: 4 copper spots ok.
- **DRC now** (all known): 111 copper clearances (the original's; step 8), 199 solder-mask bridges (the shared windows: U3 38
  + J2 65 on the top, X1 / R2 / U1 / R3 / U4 / U6 / L3 on the bottom: the original's; step 8 as Compact_Pro_PN_714_REV_D's
  `mask_windows_allow_bridges`), 73 text_height + 71 text_thickness (KiCad's default minimums; step 8: `min_text_height` /
  `min_text_thick` as Compact_Pro_PN_714_REV_D), 2 isolated copper (In4's tongues), 2 dangling tracks (the N8 stubs), 1 dangling via (VCW025).
- **Shared build at C5**: readback 0; every group joined on every layer (F.Cu 42, In1 1, In2 11, In3 13, In4 3 + the 2 tongues, B.Cu 106), 0 extra joins, 0 unconnected; DRC 459 = 111 clearances + 199 mask bridges + 73 text_height + 71 text_thickness + 2 isolated copper + 2 dangling tracks + 1 dangling via (all known); zonecheck (mil^2) F.Cu MISSING 515 / EXTRA 804, B.Cu 727 / 3361 (C4b 759 / 5585: the user's comments), In4 1603 / 959. Review pages: `output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/index.html` (every layer; the user's comments now kept per
  page) and `out/compare_Compact_PN_297_REV_2_c5/index.html` (C4b -> C5; prev tree `out/prev_f7e9597`).
- **For step 8** (besides q8cb / q8lb's lists): the mask-bridge exclusions, the text minimums, U4's label at the edge, C14 /
  R10 / X1's cramped labels, H4 / H5's top openings (1.7-2.55 vs 2.65), the H6-H13 chipped mask rims (not drawn), J3's
  opening; **step 9's fab notes**: the bare strip at the board's ends (not drawn), the fab marks (F.Fab, not printed).

### Step 8 method (DRC to zero; the user's choices 2026-12-01)

Start (shared build at C5): DRC 459, 0 unconnected = 111 clearance (against KiCad's default 5 mil), 199
solder_mask_bridge (the shared windows), 73 text_height + 71 text_thickness (no minimum set), 2 isolated copper (In4's
+2V8 islands), 2 dangling tracks (the N8 stubs), 1 dangling via (VCW025). Research: `pcb/Compact_PN_297_REV_2/reviews/step8_research_q8cb.md`
(clearances, edge) and `_q8lb.md` (necks, lands, pads, reliefs, the other items); choices page
(answered page, removed 2026-12-13), crops `work/Compact_PN_297_REV_2/views/q8ask/` (photo | drawing pairs). The user chose **1a-10a**, with
one correction to 5:

- **1a, as Compact_Pro_PN_714_REV_D**: 8a rules and exceptions (orchestrator, each tested on a copy to remove only its own items) beside two
  drafters on their own files with private builds: **lands / pads** (the three inner via pads) and **3D models**; then
  independent reviewers, fixers (~5 findings each), re-reviews (all Opus); DRC 0 / 0 with only the decided exclusions;
  the user's review in KiCad and on the review page; checkpoint C6.
- **2a, clearance 0.1 mm (3.94)** as Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8: no outer item moves (the 82 USB-pair items and U3's 17 gaps are the
  original's own: centrelines on the photo within 0.08; the original's USB runs 4.25-4.97 F.Cu, 4.40-4.77 B.Cu); **VCE017
  / VCE020 (In2) and VCW007 (In3) smaller inner pads as the photo** (their pads are short toward the track: r 8.5-9.0 vs
  9.3-10.5 elsewhere; drawn full 19.2 discs; VCW007's track on its photo edge if needed); **VCW005 (In2) a narrow
  documented exception** (the original's own 3.51; drawn 3.55), that via on In2 only.
- **3a, edge clearance 16.3**: the original's smallest (the In1 / In4 planes' top pull-back 16.35; F.Cu / B.Cu 20.8 at
  TH1, H5's ring 21.8); no exception; the NPTH holes H6-H13 13.5-16.1 from the edge are step 9's fab notes.
- **4a, the thin necks kept at the photo / rule width** (F.Cu N7 0.94, N2 0.93, N4 1.13, N5 1.4-1.8, N6 1.7, E of VCE011
  2.76, (702, 49) 2.7, VCE016's arm 3.4, the g17 strip 3.6; B.Cu 0402-row strips 3.94; In1 VW011 2.3; none a net's only
  path) and **TFC016** (SPIFI_SIO3's only path, 3.15 = the photo): listed in step 9's fab notes, widened in its fab sets.
- **5, nothing to do**: U4.7's sides were already redrawn by the user's comment 9 (ZBE01 at 90 / 45 deg; the research
  crop was from C4b, before that fix: the orchestrator's mistake on the page); the two B.Cu horns (60 / 48 mil^2) **left
  as they are** (the user).
- **6a, U3's bond fingers 3.94 (0.1 mm)** wide, one footprint value for all 18 (the photo 3.86-3.89 design; gaps 5.08).
- **7a, the 46 one-spoke reliefs and 6 closed pockets kept** as the original (each checked on the photo); step 9's fab
  notes.
- **8a, documented exclusions** for the original's quirks: the two N8 stubs (dead ends), In4's two +2V8 islands (no
  via), VCW025 (joined on In2 only).
- **9a, 3D models as Compact_Pro_PN_714_REV_D**: the user's `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm` for U3 as is (18 bonds; Compact_PN_297_REV_2's pitch 0.229:
  the stitches drift <= ~1.3 mil from the land centres at the row ends, on the lands; the die 3.8 x 4.5 turned inside
  U3's etched marks 4.18 x 4.84 mm) and the user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm` on TH1 / TH2 (holes 8.045
  mm apart, pins 8.06); the rest KiCad's exact, else Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D's local manufacturer copies for the same MPN, else KiCad's
  closest scaled; downloads only with the user's OK.
- **10a, the added designators kept as drawn** (U4's label 3.06 from the right edge, C14 / R10 / X1 cramped); step 9's
  fab notes mention U4's.
- **Settled (as Compact_Pro_PN_714_REV_D)**: the 199 mask bridges by `mask_windows_allow_bridges` (the window graphics in one board-only
  footprint that allows bridged mask); the other rules from the drawing's minimums by DRC tests (silk text at the added
  designators' class, hole-to-hole, hole clearance; min track 2.7 for the N8 stubs); kept: VCE023's In3 bulge (smear),
  TH2's In3 pad 60, H4 / H5's top openings, the H6-H13 chipped rims, J3's opening; the user's review as Compact_Pro_PN_714_REV_D ("Your review
  in KiCad").

### Step 8a results: rules and exceptions (orchestrator, 2026-12-01)

- **Rules** (`board.yaml rules`, from the drawn minimums by DRC tests on copies of the build): clearance **0.1 mm** (net
  class too, `netclass_default`; the user's 2a); `edge_clearance` **16.3** (the user's 3a); `hole_to_hole` **13.5**
  (closest drills 13.58: a GND via vs the NPTH H12); `hole_clearance` **7.5** (smallest 7.53: a GND via's ring vs H12;
  tracks vs via holes from 8.40; a first try at 9.0 listed 13 items); silk text **12.5 / 3.0** (the added designators'
  class: top h 12.5 / thick 3.0, bottom 13.0 / 3.1; the board text 26.6 / 4.9). `min_track` stays 2.7 (the N8 stubs).
- **The 199 mask bridges**: `mask_windows_allow_bridges: true` (as Compact_Pro_PN_714_REV_D): the mask graphics GMT01-07 / GMB01-10 go into
  the board-only footprint MW1 that allows bridged mask; every land opening stays checked.
- **Exception** (`rules/step8.yaml`, tested to remove only its own item): `clear_VCW005_In2` (min 3.5, In2 only, VCW005
  by its position against CAM_FRAME: the original's own 3.51, drawn 3.55).
- **Exclusions** (`exclusions.yaml`, the user's 8a): EXB01 / EXB02 the N8 stubs TFF002 / TFF003 (dead ends on the
  photo), EXB03 ZP401's two In4 islands (no via), EXB04 VCW025 (joined on In2 only).
- **U3's bond fingers 3.94** wide (the user's 6a; `footprints/SENSOR_18P_P0.229_tw.yaml`, all 18): U3's 17 items gone.
- **Result** (private build `o8a` + a DRC test on its copy at hole clearance 7.5): readback 0; **DRC 3 violations (the
  three inner pads VCE017 / VCE020 / VCW007: drafter `la8b`), 0 unconnected, 5 excluded as decided**.

### Step 8b / 8c results: inner via pads, 3D models, reviews (2026-12-01, checkpoint C6)

Drafters in parallel on their own files with private builds (`pcb/Compact_PN_297_REV_2/reviews/step8_*_draft_*`): inner via pads `la8b`, 3D
models `m3b`; independent reviews on the frozen builds `r8x` / `r8y`: `r8l` (pads, U3's fingers, the 8a rules) and `r8m`
(3D models); no fixer needed; all Opus (drafters ~205k / ~395k tokens, reviewers ~165k / ~245k).

- **Inner via pads** (`la8b`, review `r8l`: 18 ok): `dia_layers` per via, the largest round pad that keeps the drawn gap
  at 4.00: **VCE017 In2 d 18.7**, **VCE020 In2 d 18.9**, **VCW007 In3 d 17.6** (photo r toward the track 8.68 / 8.75 /
  9.06, elsewhere ~9.3-9.6; photo gaps 4.30 / 4.36 / 3.93); T2006 / T3003 not moved (T2006 on its photo centreline;
  T3003 also passes VCW011 at exactly 4.00). Known (zoom-level): VCW007's In3 teardrop starts on the smaller pad (two
  1.5-thick MISSING slivers, 4.4 / 4.6 mil^2). r8l also confirmed U3's fingers 3.94 (photo 3.86-3.89, gaps 5.085), the
  VCW005 exception (that via only), the five exclusions (on the photos) and the mask windows (footprint MW1, as before).
- **3D models** (`m3b`, review `r8m`: 18 ok, 1 doubtful): 57 of 92 parts (none for FID / TP / H / J1 / J3-J9's bare pads
  / TH2, as Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8): KiCad's exact (0402 C / R / L, L1 / L4 (TDK MPZ1608: 0.8 mm), L8, U2, U4), Mosaic_PCB604_REV_B's local
  manufacturer models (L3 ST ECMF02-4CMX8, J2 Amphenol; offset recomputed for Compact_PN_297_REV_2's row), KiCad's closest scaled (U1, U6,
  X1, R2 / R3; U5 S25FL032P: WDFN 6 x 5, EP 3.4 x 4.0 = the datasheet, h 0.50; Q1 SOT-523: SOT-323 scaled, body 0.95 vs
  0.80 wide: KiCad 10 ships no SOT-523 model); **the user's shutter** on TH1 / TH2 (pin 1 TH1 SHUTTER_B, pin 2 TH2
  SHUTTER_A as Compact_Pro_PN_714_REV_D; each pin 0.28 mil off its hole; the paddle 0.535 mm above U3's cap; nothing else under the frame);
  **the user's sensor** `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm` on U3 (pin 1 the right way: the model's die-pad
  pattern matches the photo). `pcb/Compact_PN_297_REV_2/models/` (not in git) + `INDEX.md`: four unchanged copies (sha256 checked). Nothing
  downloaded.
- **Doubtful, a question for the user (U3's model)**: on both photos with the sensor fitted Compact_PN_297_REV_2's stitches sit **0.556
  mm** outside the die edge; the user's model has **0.76 mm**. Drawn: the die over the etched marks (0.85 west / 2.05
  north of their centre; left edge within 0.35 mil of the photo), every stitch on its finger (drift +-1.26 mil along the
  row) but 5.7 mil east of the real stitches (at the fingers' outer tips); the wire loops 3.6 mil past the six free
  fingers' tips (zoom-level). The alternative (stitches centred) moves the die 4.5 mil west, over the west marks. A
  model variant for Compact_PN_297_REV_2 (18 wires at 0.2292 mm, stitches 0.556 mm out, die ~3.85 x 4.50 mm) would fit both: the user's
  generator, as for Compact_Pro_PN_714_REV_D. **The user (2026-12-01, answered page, removed 2026-12-13): "1: b (later)"**: the user makes
  that Compact_PN_297_REV_2 variant later; until then the current model stays as placed (step 9's STEP files use it; when the variant
  arrives it is placed as on Compact_Pro_PN_714_REV_D and only the STEP files are exported again).
- **Shared build at C6**: readback 0; every group joined on every layer (F.Cu 42, In1 1, In2 11, In3 13, In4 3 + the 2 excluded islands, B.Cu 106), 0 extra joins; **DRC 0 violations, 0 unconnected, 5 excluded as decided** (EXB01-EXB04). Review page `output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/index.html` (comments kept per page).

### Your review in KiCad (step 8, board Compact_PN_297_REV_2)

- **Opening it:** open `output/camera/Compact PN 297/Compact PN 297 REV 2/Compact_PN_297_REV_2.kicad_pro` in KiCad 10 (PCB Editor). Close KiCad before the agent rebuilds: `output/` is
  regenerated by every `draw.py` run, and a KiCad left open writes its old project settings over the new ones. Tell
  the agent what to change, or which edits you made in KiCad, so they move into the decision files. The review page
  `output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/index.html` takes comments at points (copy them into the chat).
- **Photos to compare with:** every layer photo is a locked image on its own user layer, in board coordinates with the
  tools' registration: "Photo F.Cu" (User.1), "Photo In1.Cu" .. "Photo B.Cu" (User.2-6), "Photo F.Mask" / "Photo
  B.Mask" (User.7-8), "Photo F.Notes" / "Photo B.Notes" (User.9-10), "Photo F.Silk" (User.11).
- **Layer presets** (Appearance -> Presets, or Ctrl+Tab): "Layer <layer>" shows a layer alone ("Layer F.Mask +
  F.SilkS" etc.); "Photo <layer>" shows it with its photo; "Board, no photos" shows the design alone. View -> Flip
  Board for the bottom.
- **Inspect -> Design Rules Checker:** tick "Refill all zones before performing DRC" and "Report all errors for each
  track", then Run. Expect 0 errors, 0 warnings, 0 unconnected; "Show exclusions" lists the 5 decided exclusions
  (EXB01 / EXB02 the N8 stubs, EXB03 In4's two +2V8 islands, EXB04 VCW025) with their notes.
- **File -> Board Setup -> Design Rules:** Constraints: clearance 0.1 mm, track 2.7 mil, edge 16.3, hole to hole 13.5,
  hole clearance 7.5, silk text 12.5 / 3.0 mil. Custom rules: the pour / plane rules (step 6), `pour_gap` per track,
  `clear_VCW005_In2`.
- **Worth a look:** each copper layer alone (the pours, the In1 / In4 planes and their round-ended via reliefs, the
  square pad pockets, the teardrops, your 19 comment spots); F.Mask / B.Mask (the windows: footprint `MW1`, hidden,
  "allow bridged solder mask"; the land openings); the silkscreen (the added designators, "PN 297, Rev 2" / "30 Sept
  2014", the ring by VCW012, U2's outline); F.Fab (the fab marks: MyRsky, UL, "2915", not printed); In2 VCE017 / VCE020
  and In3 VCW007 (smaller pads); U3's fingers; View -> 3D Viewer (the models: your sensor U3 and the shutter on TH1 /
  TH2, J2, L3).

### Step 9 method (fab outputs; the user's choices 2026-12-01, all as recommended)

Choices page (removed 2026-12-13) (crops `work/Compact_PN_297_REV_2/views/s9/`); the user said "continue" on the step-8
review (no comments) and answered the U3 model question "b (later)" (section "Step 8b / 8c results").

- **1a, as Compact_Pro_PN_714_REV_D, reusing Compact_Pro_PN_714_REV_D's answers**: in parallel the probe `p9b` (Compact_PN_297_REV_2's build against JLCPCB / PCBWay's limits as read for Compact_Pro_PN_714_REV_D
  2026-11-30; the probe variant files `pcb/Compact_PN_297_REV_2/decisions/variants/jlcpcb.yaml` / `pcbway.yaml`; DRC items by kind) and the
  outline reader `ol9b` (the two left arcs re-read with one edge rule: the user's 4a; changed only if F.Cu and B.Cu
  agree; a change goes to the user with crops). Kinds Compact_Pro_PN_714_REV_D decided get Compact_Pro_PN_714_REV_D's answer without asking again (Compact_Pro_PN_714_REV_D's 14: nudge
  gaps to 4; widen pour necks to 4 by easing the pinching neighbour; widen dead-end fingers; accept tapers / edge
  pull-backs; trim rings at the fab's edge distance; grow inner cut-outs round plated holes; PCBWay's medium via class;
  grow too-small inner pads; mask stubs to 4; JLCPCB land openings >= 0.09 mm from other-net copper; four finishes);
  only new kinds go to the user with crops. Then three variant drafters in parallel (tracks / pours / mask, own part
  files `<fab>.<kind>.yaml`, private builds), `fab.py`, `gerbcheck.py`, the user on the three review pages; checkpoint
  C7. No reviewer agents (as Compact_Pro_PN_714_REV_D).
- **2a, three sets x four finishes** (as Compact_Pro_PN_714_REV_D): faithful (with its spec sheet) + JLCPCB + PCBWay at 4 / 4 mil, each in ENIG /
  leaded HASL / lead-free HASL / OSP: 12 zips (Gerber X2 + job file, Excellon PTH / NPTH + drill map, IPC-D-356,
  position file + BOM (JLCPCB's CPL / BOM columns in its set), drawing PDF, STEP).
- **3a, as Compact_Pro_PN_714_REV_D**: FR-4, 6 layers, **1.6 mm** (confirmed), Compact_Pro_PN_714_REV_D's nominal symmetric stack-up (prepreg 0.2 / core 0.4 / prepreg
  0.26 / core 0.4 / prepreg 0.2 mm; outer 1 oz finished, inner 0.5 oz; no impedance control), **green** mask, **white**
  silk, **ENIG** (`board.yaml` stackup / silk_color / finish).
- **4a, position file / BOM**: 55 placements; left out H1-H13, TH1 / TH2 (the shutter by hand), J1, J3-J9 (bare / wire
  lands), TP1-TP4 / TP7-TP9, FID1-FID6, U3 (the bare die, wire bonded) and the board-only MW1; **C18 placed** (unlike Compact_Pro_PN_714_REV_D).
- **5a, all seven step-7 / step-8 notes** in the spec sheets plus Compact_Pro_PN_714_REV_D's general notes: the bare strip at the board ends;
  the fab marks (F.Fab, not printed); the thin features (faithful set; widened in the fab sets); the 46 one-spoke
  reliefs and 6 closed pockets; H6-H13 0.34-0.41 mm from the edge; U4's silk label at the edge; U3's fingers
  wire-bond lands, no paste (test / programming lands and fiducials no paste either).
- **The probe's new kinds** (`pcb/Compact_PN_297_REV_2/reviews/step9_probe_p9b.md`; page removed 2026-12-13; the user
  2026-12-01, all as recommended, fab sets only): **q1a** VCW005's In2 pad 19.2 -> ~18.3 (the 4-mil spacing; the
  step-8 exception left out of the fab sets); **q2a** VW031 / VW021 / VW014's In1 pads shrunk to each fab's hole-to-copper
  minimum (7.53-7.77 from the NPTH H12 / H8 / H7); **q3a** silk widened only where too thin (J6's pin-1 bar away from
  its opening, L3's dot; the filled marks of Q1 / U1 / U4 as drawn: a `silk_min_line` tool change); **q4a** the two
  B.Cu horns (step 8's 5) dropped in the fab sets (the faithful set keeps them); **q5a** PCBWay's medium class for H4 /
  H5 / TH1's plated-hole rings (6.15-6.3 mil).
- **Settled**: U3's model (the user's b, later: the STEP files use the current model; re-exported when the user's Compact_PN_297_REV_2
  variant arrives); fab origin at the outline's bounding-box bottom-left (0, 472.39); "PN 297, Rev 2" in the drawing's
  title block; never the photo layers; silk clipped at the mask openings; drill files in mm, plated / unplated separate.

### Step 9 results (2026-12-01, checkpoint C7)

- **Outline** (`ol9b`, `pcb/Compact_PN_297_REV_2/reviews/step9_outline_arcs_ol9b.md`): both left arcs kept (TL R 158.9, BL R 125.05). One edge
  rule on all 11 photos (the first fall of green-minus-blue below 17 with background beyond, against each photo's own
  straight edges): the top-left reads ~2 inside only next to its lower tangent on F.Cu, and B.Cu cannot see that arc
  (its black cut lies on the board); a larger radius would cut 1.0-1.8 into material B.Cu shows in the upper half. The
  bottom-left leans 0.5-0.8 inward on F.Cu and B.Cu, within the straight edges' reading spread. No change, so no
  question (the user's 1a).
- **Probe** (`p9b`, `step9_probe_p9b.md`): the probe variant files (Compact_Pro_PN_714_REV_D's limits read 2026-11-30, Compact_Pro_PN_714_REV_D's answers applied);
  JLCPCB = PCBWay: 19 DRC items (1 clearance VCW005, 3 hole clearance, 14 connection width, 1 silk clipped by mask),
  pour lost at the 4-mil minimum -8,298 mil^2; every kind mapped to Compact_Pro_PN_714_REV_D's answers; 5 new kinds to the user
  (answered page, removed 2026-12-13, all as recommended: "Step 9 method"); the faithful spec sheet's numbers.
- **Variants** (drafters in parallel on their own part files, private variant builds):
  - `v9tb` tracks / vias (`step9_variants_tracks_v9tb.md`): VCW005's In2 pad 18.24 (gap 4.03; `clear_VCW005_In2` left
    out of the fab sets); VW031 / VW021 / VW014's In1 pads JLCPCB d 18.45 / 18.67 / 18.92 (7.905-7.908 from the NPTH),
    PCBWay 18.19 / 18.42 / 18.66 (8.033-8.035); no track nudged (none needed).
  - `v9zb` pours / planes (`step9_variants_zones_v9zb.md`): necks restored at 4 mil by easing the pinching neighbour
    (F.Cu 9 pieces + 2 fingers + the vanished necks, B.Cu 5, In1 VW011's piece, PCBWay also In1's left end and In4's
    third island); JLCPCB's In1 / In4 cut-outs 0.3 mm from the 7 plated holes (~6,780 mil^2 of plane); connection width
    14 -> 0 (In1's VE012 / VE013 loops a documented rule, ZFW01 / ZFE01 / ZFE03 widened, ZBE04's spoke / teardrop
    corners a zone-wide documented rule: each piece also joined by its via / land / track; KiCad scopes the width rule
    by zone only); fill vs faithful JLCPCB -5,536 / PCBWay +1,647 mil^2; not restorable: ZBW01's 81 mil^2 at H13, JLCPCB's
    In1 left end 295 / In4 island 164 (EXB03), the two horns (the user's q4a), tapers / crumbs.
  - `v9mb` mask / silk (`step9_variants_mask_v9mb.md`): webs >= 4.0 (J7.1 | H2.1, H12 | GMT05); JLCPCB 24 land
    openings >= 0.09 mm from other-net copper (19 U2 balls, 5 0402 lands); re-measured with the final part files: no
    change; the user's q3a: `tools/variants.py` `silk_min_line` strokes a filled silk shape only where it is thinner than
    0.15 mm, and variant `graphics` entries may name a footprint graphic (J6's pin-1 bar grown away from its opening,
    U1 / U4's L marks +0.4 per side; board Compact_Pro_PN_714_REV_D unchanged).
- **TH1's top mask opening** (orchestrator, found by gerbcheck): KiCad 10 plots a custom-padstack pad's mask opening at
  the bare pad size (docs/METHOD.md's note from Mosaic_PCB604_REV_B's H1): the F.Mask Gerber flashed TH1's oval at 62.0 x 53.6 (no
  margin; 481 mil^2 less than the design). The decided opening (the footprint's mask 2.5: 67.0 x 58.6) is now drawn
  as `GMT08` (`graphics/mask_top.yaml`); the bottom already had `GMB10` (step 7).
- **Builds** (2026-12-01): faithful readback 0, **DRC 0 / 0** (5 excluded); JLCPCB readback 0, **DRC 0 / 0** (6 excluded:
  + In4's third island, not rejoinable at the 0.3 mm plated-hole distance); PCBWay readback 0, **DRC 0 / 0** (5
  excluded). `fab.py Compact_PN_297_REV_2`: **12 zips** (3 sets x 4 finishes, 21 files each), assembly 55 placements / 32 BOM lines (JLCPCB's
  CPL / BOM in its set), STEP 5.8 MB per set (`output/camera/Compact PN 297/Compact PN 297 REV 2/fab/<set>/`). **gerbcheck** (gerbonara) per set: every copper
  layer, both masks / silks and the outline equal their design (0.0 mil^2 after edge slivers < 0.75), 153 / 153 drill
  hits (largest offset 0.026), no paste on the 46 bare lands (U3's 18 fingers, FID1-FID6, J1, J3-J5 / J7 / J9, TP*).
  Review pages `output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/`, `output/camera/Compact PN 297/Compact PN 297 REV 2/jlcpcb/pcb review/`, `output/camera/Compact PN 297/Compact PN 297 REV 2/pcbway/pcb review/` (comments kept per page).
- **U3's 3D model**: the STEP files use the user's P0.233 model as placed in step 8 (the user's "b (later)"); when the
  user's Compact_PN_297_REV_2 variant arrives it is placed as on Compact_Pro_PN_714_REV_D and only the STEP files are exported again (`fab.py Compact_PN_297_REV_2` without
  `--no-step`).

## Firmware (the firmware-vs-PCB check, 2026-12-10 / 11)

The full record, with every firmware and every finding: `docs/FIRMWARE.md`. Ids b1-b10 / c1-c3 below are its section 4.

**Do not load Compact Pro or Mosaic firmware on this board.** Those firmwares drive H6 (P1_10) high as their buck
MODE output, and Compact_PN_297_REV_2 ties H6 to GND (b4). Compact Pro 4.18.2.0 then runs on with H6 driven into ground. The
1.0.3.x builds refuse the board and reboot, driving H6 high again on every pass. None of Compact_PN_297_REV_2's own firmwares
drives H6: Compact_PN_297_REV_2's MODE ball is K7.

**What runs on Compact_PN_297_REV_2** (repository `s-f`):
- the 16 hard-wired builds 0.3.0.1 - 1.3.0.0 (2014; they fit no other board) and 1.3.0.0's bootloader;
- the strapped builds 1.3.0.8, FF 1.3.0.8, FF 4.16.1.7, 4.8.1.7 / 4.8.1.9 / 4.8.1.20 and XR 4.8.2.1, with the XR
  bootloader.

All of them drive the on-board 18-land die over SPI (the die is the master; SSP0 is the slave, with the SCT making the
select), with MCLK at 60 MHz on CLK0 and the MFi chip at I2C 0x11.

**Straps.**
- P6_5 and P6_9 are open: model **297**, matching the silk "PN 297".
- P1_7, P1_8 and P1_9 are open and P1_10 (H6) is on GND: revision **7**. The silk says "Rev 2"; the two numbers are
  different things, and the revision is only reported (b9).
- Boot: the boot pins give no Table 5 mode, so Compact_PN_297_REV_2 boots from OTP = SPIFI.

**Quirks** (original design, no copper change):
- CLK2 (K6) is set to CLKOUT into its GND tie while streaming, from 0.7.0.7 on (b1). Note only (the user's answer 2).
- MFi reset: 1.3.0.0 and earlier pulse G1, which is U6.RST. From 1.3.0.8 on, the firmware pulses G4 (P1_7) instead,
  and G4 is open here. U6 still answers on P0_1's reset pull-up; only the warm reset is lost (b3). Drawn as the
  copper (rv3 item 3).
- The XR bootloader drives A10 (`CAM_SCT_NSS`, die land 8) low at boot (b6).
- Firmware bug: 1.3.0.0 and 0.7.0.7 - 1.2.0.0 release the buck MODE output (K7) at every capture stop; fixed in
  1.3.0.8 (c1).

**Fixed in our schematic after the check** (copper: no error, rv3):
- The die's SPI pin types now show the die as the master (fx1, c22b1a7).
- The B10 - H1 link is named `SSP0_SSEL` (fx1).

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | **done** (2026-11-30): r12b, review rv12b: U2 on an exact 0.8 mm grid, 320.319 px/mm |
| 2. Outline and holes | **done** (2026-11-30): r12b, review rv12b, the user's choices 1a-3a; 1383.89 x 472.39, H1-H3 + H4-H13 (h2b); right corners re-read after 4a |
| 3. Parts | **done** (2026-11-30, checkpoint C1): 8 area drafters, types merged, 7 reviews, fixer f3a, re-review rr3, the user's choices 1a / 2a ("Step 3 results"); 92 footprints, readback 0, DRC 17 (U3's finger gaps: step 8) |
| 4. Netlist | **done** (2026-12-01, checkpoint C2): 4a research r4p / r4s / r4v, 138 through vias (N / L, reviewed), registration (degree 2 on B.Cu / In1-In4; reviewed), 61 bottom parts re-placed; 4b two teams x 6 readers (In1-In4 the same), 4 differences settled by third readers, the agreed reading `pcb/Compact_PN_297_REV_2/netlist/agreed`; sense checks: no error; nets.yaml 53 nets; the user's choices 1a-4a (R27 -> R1); sections "Step 4a results", "Step 4b results", "Step 4 results"; readback 0, DRC 17 (U3's finger gaps) + dangling / unconnected (no tracks yet) |
| 5. Routing | **done** (2026-12-01, **checkpoint C3b**): method ("Step 5 method"), 5a classes ("Step 5a results"); In2 + In3, F.Cu and B.Cu (two waves of three) drafted, reviewed, fixed, re-reviewed ("Step 5 batch 1 / 2 / 3 results"); shared build: 257 tracks, readback 0, trackcheck In2 11 / In3 13 / F.Cu 36 / B.Cu 96 joined, the rest pour groups, 0 extra joins, 0 loose besides 3 dead ends in pour areas; review pages `out/compare_Compact_PN_297_REV_2/index.html` (C3a) and `out/compare_Compact_PN_297_REV_2_c3b/index.html` (C3b) |
| 6. Zones | **done** (2026-12-01, **checkpoint C4b**): method ("Step 6 method"), rules ("Step 6a results"); teardrops, In1 / In4 planes, F.Cu and B.Cu pours drafted, reviewed, fixed, re-reviewed; the user's C4a answers (incl. the per-track same-net gap `pour_gap`); B.Cu via relief gap 10.24 ("Step 6 results"); every group joined on every layer, 0 unconnected, DRC 117 (111 original clearances + 6 known warnings); review pages `out/compare_Compact_PN_297_REV_2_c4a/index.html`, `out/compare_Compact_PN_297_REV_2_c4b/index.html` |
| 7. Silkscreen and mask | **done** (2026-12-01, **checkpoint C5**): method ("Step 7 method", the user's 1a-3a, **4b designators added**, 5a-7a), 7a registration / surveys / classes / step-8 research ("Step 7a results"), 7b three drafters, 7c reviews (mask 21 + 25 ok, silk 87 ok / 5 doubtful), fixer f7s, re-review rr7u ("Step 7b / 7c results"); the user's review comments 1-19 on the copper fixed (fu1-fu4, re-reviews rru / rr7u ok)
| 8. DRC to zero, the user's review | **DRC at zero (2026-12-01, checkpoint C6)**: method ("Step 8 method", the user's 1a-10a), 8a rules / exceptions / exclusions ("Step 8a results"), 8b drafters la8b (inner via pads) / m3b (3D models), 8c reviews r8l (18 ok) / r8m (18 ok, 1 doubtful: U3's model, a question for the user) ("Step 8b / 8c results"); **the user's review open** ("Your review in KiCad")
| 9. Gerbers and drill files | **done** (2026-12-01, checkpoint C7): method / results ("Step 9 method" / "Step 9 results"); stack-up 1.6 mm, green / white, ENIG; left arcs kept (ol9b); probe p9b, the user's 1a-5a and q1a-q5a; variants v9tb / v9zb / v9mb; TH1's top opening GMT08; faithful / JLCPCB / PCBWay DRC 0 / 0, 12 zips, gerbcheck equal on every layer |

## Compaction checkpoints (board Compact_PN_297_REV_2; the user's rule from docs/METHOD.md)

At each checkpoint the orchestrator commits everything, makes this README current (decisions, status, open
questions, a one-line "Resume here"), updates the memory note, then stops and asks the user to run a manual
compaction (or continue without). Never with results held only in context (reviews and agent reports are saved in
`pcb/Compact_PN_297_REV_2/reviews/` first).

| # | Checkpoint |
|---|---|
| C1 | Step 3 done: parts placed, reviewed, fixed, committed (before step 4) -- **reached 2026-11-30** |
| C2 | Step 4 done: vias + registration (4a) and the netlist (4b) committed -- **reached 2026-12-01** |
| C3 | Step 5, two stops (the user's choice 2, overlapping batches; stop only when no agent runs): **C3a reached 2026-12-01**, **C3b reached 2026-12-01**; **C3a** when In2 + In3 and F.Cu are reviewed, fixed, re-reviewed and committed and B.Cu wave 1's drafts are in (reports saved, committed); **C3b** when B.Cu is reviewed, fixed and committed (step 5 done). At each: a review page for the user (`tools/compare_html.py`, the drawing over the photos, located comments) |
| C4 | Step 6, two stops (the user's choice 1, overlapping; a stop only when no agent runs): **C4a reached 2026-12-01**, **C4b reached 2026-12-01**; **C4a** when the rules, teardrops, In1 / In4 planes and the F.Cu pours are reviewed, fixed and committed; **C4b** when the B.Cu pours are (step 6 done). A review page at each |
| C5 | Step 7 done: silkscreen and mask -- **reached 2026-12-01** |
| C6 | Step 8: DRC at zero, before the user's review -- **reached 2026-12-01** |
| C7 | Step 9 done: fab files (before the schematic) -- **reached 2026-12-01** |

Also on demand when a session gets long, only right after a committed sub-step.

## Next steps

**Resume here (2026-12-01, checkpoint C7): board Compact_PN_297_REV_2 done through step 9** (sections "Step 9 method" / "Step 9
results"; fab files `output/camera/Compact PN 297/Compact PN 297 REV 2/fab/<set>/`, review pages `output/camera/Compact PN 297/Compact PN 297 REV 2/pcb review/`, `output/camera/Compact PN 297/Compact PN 297 REV 2/jlcpcb/pcb review/`, `output/camera/Compact PN 297/Compact PN 297 REV 2/pcbway/pcb review/`;
`output/camera/Compact PN 297/Compact PN 297 REV 2` / `output/camera/Compact PN 297/Compact PN 297 REV 2/jlcpcb` / `output/camera/Compact PN 297/Compact PN 297 REV 2/pcbway` current, KiCad closed). Open: the user's look at the fab sets' review pages;
**U3's model**: the user makes a model variant for Compact_PN_297_REV_2 later (then place it as on Compact_Pro_PN_714_REV_D and re-export the STEP files only). The user (2026-12-10): "use as is": no variant, the model stays as placed. Next: **the
schematic** (PCB -> schematic for the boards, its method discussed with the user first).
