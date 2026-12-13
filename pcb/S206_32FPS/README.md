# Board S206_32FPS (PCB2433 REV3; read "PCB2435" until the G4 survey g4m206) -- redrawn from its photos, every element decided by the agent

> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards
> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names.

> 2026-12-12: the sensor boards were renamed S206_full -> S206_32FPS, S206_half -> S206_8FPS, S304_full -> S304_18FPS,
> S304_half -> S304_9FPS, S304_full_27 -> S304_Nano_27FPS (land types: _S206F -> _S206_32FPS, _S206H -> _S206_8FPS,
> _S304F -> _S304_18FPS, _S304H -> _S304_9FPS, _S27 -> _S304_Nano_27FPS). Every mention here uses the new names, dated
> sections included; paths into the photo sets and the user's own folders keep the old ones, as do the review reports.

> 2026-12-12: `out/` became `output/` (the user's layout; schematic/output_layout.yaml, tools/paths.py).
> `<board folder>` = `output/camera/<model>/<revision>/` for Mosaic, Compact, Compact_Pro, Nano (e.g.
> `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/`) or `output/sensor/<board>/` (e.g. `output/sensor/S206 32FPS/`);
> inside it the KiCad project, `fab/<set>/<set> <finish>/`, `boardview/`, `schematic review/`, `pcb review/`, and
> the variant builds `jlcpcb/`, `pcbway/`; pairs in `output/pairs/<sensor> + <main>/`; the user's drawing copies in
> `output/user/<board> draw/` (the rest removed 2026-12-13). Folder names have spaces (quote them in commands), file names
> are unchanged. Folders that no longer exist (old trees, old comparison pages) keep their old out/ paths.

> 2026-12-12: the camera boards were renamed after their silkscreens: Mosaic -> Mosaic_PCB604_REV_B, Compact ->
> Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8 (land types
> ARRAY0804_8P_Mosaic / _Nano likewise). Commands, paths, file names, pair names and titles use the full names;
> 'Mosaic', 'Compact', 'Compact_Pro' and 'Nano' in prose = that board. Product and firmware names (Seek Compact,
> Compact Pro, Nano 200 / 300, Mosaic 8.108.1.19 ...) and the pair ref prefixes Mosaic_ / Nano_ are unchanged, as are
> the review reports.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

Shared inputs, the user's facts and decisions, the method and the stops of the five sensor boards: `docs/SENSORS.md`. The
principle, conventions, decision-file fields, tools and the process checklist: `docs/METHOD.md`; the agent
rules: `docs/DRAFTING.md` (for this board every `Mosaic_PCB604_REV_B` in its commands and paths reads `S206_32FPS`). Main board Mosaic; a
split of board Compact (docs/SENSORS.md). This file holds the board's own inputs, measurements, results and status.

## Inputs

`pcb/S206_32FPS/inputs.yaml`. The aligned microscope set `..\aligned_sensors\S206_full\` (6848 x 5760 px, every layer
registered to the sensor side's no-shutter photo = the canvas; the component side from `bottom_flipped\`, top view).

| Layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (sensor side; copper seen through the thin mask; no sanded sensor-side photo) |
| F.Mask@Shutter | 2_Top (the coil shutter on) |
| B.Cu | 5_Bottom_No_Components_Sanded |
| B.Mask / B.Mask@Parts | 4_Bottom_No_Components / 1_Bottom (parts on) |
| B.Numbers | the user's numbers photo IMG_9523, warped (`registration.yaml`; homography, ~26 um mean left: the phone lens) |
| XRay / XRay@2 | X-ray 8dbe161e... (seen from the component side, the sharper) / 499deeb4... (from the sensor side, the other oblique view: a depth cue for G2), warped (~7 um mean) |
| *@Unmasked (5) | the pipeline's unmasked stacks (`out_sensors/work/*_straight.jpg`) mapped onto the canvas by `tools/sensor_inputs.py S206_32FPS unmasked` (`registration.yaml` `unmasked:`): the true board edge with the mat / tape beyond it (the aligned photos end in the pipeline's convex cut, which runs inside the board at the corners). Edge.Cuts photo: B.Mask@Unmasked |

Every photo layer borrows the frame's linear registration field `canvas` (`registration: canvas`): the canvas reads x 0.33 % larger than y. The user's values photo IMG_9518 (red labels) is read by eye (`work/S206_32FPS/inputs/src/`).

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s206f, 2026-12-01; review pending)

Private build `--work r12s206f`: readback 0, DRC 0 / 0. Scratch `work\S206_32FPS\r12s206f\`, crops `work\S206_32FPS\views\r12s206f\`.
- **P3 has 2 x 14 lands at 0.4 mm** (28 contacts on the fitted part, B.Mask@Parts), not the 2 x 12 of the user's
  DF40C-24 reference: for step 3 / the user. Rows 790 px = 96.8 mil apart (centres).
- **Scale 321.22 px/mm from P3's pitch** (inner 24 lands: B.Cu 321.16 +- 0.12, B.Mask 321.28 +- 0.10); the scan's
  320.56 is 0.21 % lower (0.37 % in y, the axis the pitch measures): the pitch wins. Bond fingers 18 at 0.2295 mm
  (B's U3 0.2293). TH2 -> TH1 (the shutter pins) 8.047 mm (B: 8.0455).
- **The canvas reads x 0.33 % larger than y**: the linear field `canvas` in frame.yaml `layers:` (centre [0, 0],
  scale [1000, 1000], dx c1 = 3.3, the rest 0), borrowed by every photo layer (the orchestrator's rule for the five
  boards, 2026-12-01). No designed pitch runs along x here (fingers, P3, its 0.5 mm wide lands and the arrays all run
  along y; P3's row spacing is neither Hirose's DS nor DP pattern). Readings: scan +0.33 %, X-ray 499d +0.30 / +0.32,
  X-ray 8dbe +0.49 (mean +0.37, spread 0.30-0.49; both X-rays put canvas x along their own stretched y axis): used the
  scan's +0.33.
- Rotation 0.009 deg (the four sides' tilts; P3 within +-0.1). Origin = the outline's bbox top-left, px (254.50, 203.35).
- Registrations: B.Numbers 22 points (4 holes, 6 vias, 12 lands; the user's dots cover most vias), mirrored,
  8.3 / 17.4 px (26 / 54 um); the phone lens leaves up to +-25 px that a homography cannot take (homography + cubic:
  2 px). XRay 28 points (5 holes + 23 via barrels), mirrored, 2.3 / 5.3 px; XRay@2 30 points, 2.2 / 5.9 px.
- **Outline 728.51 x 646.73 mil** (18.504 x 16.427 mm; with the field), one corner radius 80.03 (the user's rule;
  per corner 78.68 / 79.50 / 81.78 / 80.16, re-fitted in board units with the field), read on the unmasked stacks. Each side's middle part differs from its corner-adjacent parts by 1-4 mil on
  both faces (tab remnants / filing: the left side 3.3-3.9 mil out at y 251-398 with a scallop at y 177-226; the top
  and bottom middles 3.5 / 2.4 mil in; the right ~1): drawn straight at the corner-adjacent level (the routed edge; the orchestrator's
  decision).
- **Holes (all plated; with the field)**: H1 (483.52, 97.98) hole 91.1 / pad 147.0; H2 (303.82, 148.86) OVAL 68.4 x
  61.8 / pad 94.0 x 85.4, rot -64.83 (the oval as measured; a reviewer checks it); H3 (560.09, 544.91) 60.3 / 84.1 -- in
  the pour, no ring of their own (pad = the component side's gold annulus = its mask opening), no user number. TH2
  (117.92, 239.36) / TH1 (78.73, 553.76) hole 40.7 / pad 60.5 in closed clearances (d ~78 on B.Cu): the shutter coil's terminal pins (its leads end on the frame's posts over
  them); the user's numbers 11 / 10.
- **The faces' artwork offset** (2026-12-02, the orchestrator's rule after review rv12s206f): the component side's
  rings sit (+0.805, +0.407) mil from the sensor side's while the drills coincide: the mean B - F ring centre over 13
  vias + TH2 / TH1 (15 pairs, sd 0.22 / 0.18; rv12s206f (+0.75, +0.46); a linear term not needed). frame.yaml
  `canvas_B` = canvas + that constant, borrowed by B.Cu, B.Mask, B.Mask@Parts, B.Numbers; the edge layers and the
  X-rays stay on `canvas`. The design stays in the F artwork frame (holes at the F ring centres). Check: B - F ring
  centres in board units now (+0.002, -0.000); the drawn TH2 / TH1 pads sit on the rings on F.Cu, B.Cu and B.Mask
  (check_canvas_B_rings.jpg). Rebuild: readback 0, DRC 0 / 0. The review's other verdicts: frame, outline, holes and
  both X-rays ok; 321.22 stays (the user: P3's 4 corner lands may be GND tabs, the inner 24 the contacts).
- Check with the field (view.py, both faces): the outline on the board's edge at all four corners
  (check_field_corners.jpg: B.Mask@Unmasked / F.Mask@ShutterUnmasked), drills on the hole edges and pads on the rings /
  annuli (check_field_holes.jpg: B.Cu / F.Cu); measure.py circle: H1 F.Cu (483.54, 97.96) d 91.0, H3 F / B (560.23,
  545.01) / (559.97, 544.75) d 60.2 / 60.8, TH2 / TH1 B.Cu hole d 40.9 / 40.8, ring d 60.5 / 60.4.
- The orchestrator's decisions (2026-12-01): sides straight, one radius, H2 oval, P3's 28 lands -> step 3 and the
  user, the scale field now, TH2 / TH1 kept. Open for the user (step 3): P3 = 28 lands, not the DF40C-24 reference.
  Crops: `work\S206_32FPS\views\r12s206f\` (q_*, ov_corners, check_field_*, reg_*).

### Step 3 draft: parts (agent p3s206f, 2026-12-02; review pending)

Private build `--work p3s206f`: readback 0, DRC 0 / 0; 4 PROBLEM lines from the shared land type `X2SON4_DQN_W10.3`
(chamfer 5.5 > half the 10.3 land width; KiCad draws 5.15): a fix in the shared file, not this board's. Files
`decisions/parts/bottom.yaml` (13 parts) and `decisions/parts/top.yaml` (the die); no board-own land types. Crops
`work\S206_32FPS\views\p3s206f\` (chk_* = the drawing over B.Cu / B.Mask@Parts / F.Cu; label_caps.png).
- **No designators are printed** on S206_32FPS: every name is by role, provisional until step 4 (B's designator for the
  same part in the same role, else the next number after B's highest): U1 (LP5907SNX-2.8 "CI", B's U1; fp3b /
  docs/SENSORS.md call it U2, the sister S206_8FPS prints U2), C7 / C14 (its output / input 2u2; B's C7 2u2, C14 1u), the
  left column's three parallel 2u2 || 1n pairs C5 / C17, C16 / C4, C15 / C3 (B's CAM_VCC2 / 14 / 16 pairs; which rail
  is which: step 4), R2 (10r array, B's R2), R29 (100r array: no B counterpart; S206_8FPS prints R3), R30 (22k
  pull-down: B's 22k R28 is the VBIAS resistor of sensor land 17, which has no trace here), J10 (the unfitted FPC
  lands), U3 (the die), P3 (as docs/SENSORS.md; S206_8FPS prints P3).
- **Values** (IMG_9518, 11 labels for 11 fitted passives): the left column 2u2 / 1n / 1n / 2u2 / 1n / 2u2 from the top;
  the labels sit alternately above and below the row, two between caps: settled by the body colours (grey 2u2, beige
  1n on B.Mask@Parts) and the copper (the caps pair up by their left lands, one of each per pair, as on B).
- **J10 = fp3b's FPC12_P0.5_TABS, not fitted** (`dnp: true`): its 12 contacts and the two 38 x 19 tab lands (fp3a's
  "bar lands with something fitted") carry only reflowed solder domes; no body, no lead.
- **P3** DF40C-24DP at (638.38, 318.46) rot 270 (pin 1 at the right row's top); **U1** pin 1 from the copper (C7
  across OUT / GND on the top row, the input cap C14 and a via on IN, EN alone to a via) and the body's corner mark;
  **U3** rot 180 (die right of the row; the 5 traceless fingers are B's unconnected / test-point lands 3, 5, 6, 17, 18).
- Doubtful: R2's lands read 18.5-18.9 long on B.Cu (18.0-18.5 on B.Mask) vs the shared type's 17.9 (edges within
  0.15-0.51): shared type kept; C14 half under the shutter frame's leg (its lands are clear on B.Cu).

### Step 3 fixes (fixer fx3a, 2026-12-02; review rv3s206f)

Private build `--work fx3a`: no PROBLEM lines, readback 0, DRC 0 / 0. Check crops `work\S206_32FPS\views\fx3a\chk_*.png`;
scripts `work\S206_32FPS\fx3a\`.
- **U2 (the LDO; the shared `X2SON4_DQN_W10.3`)**: the four corner lands are custom polygons with 5.4 chamfer legs (was
  a 5.5 chamfered rectangle: KiCad allows 5.15, 4 PROBLEM lines). Measured on B.Cu (edgeline): legs 5.55 / 5.58 / 5.50
  / 5.63 from the drawn corners here, 5.14 / 5.05 on S304_18FPS -> one value 5.4; S304_18FPS's board-own copy deleted.
- **The left cap column** on `SMD0402_19x19_P1.0mm` (finding 1): x re-measured from every free land side (B.Cu cuts and
  edgelines): C1 135.65, C2 135.47, C5 135.88, C4 135.74, C7 135.85, C6 135.64 (were 133.02-133.65 on
  `SMD0402_P34.6`, now deleted); y kept.
- **R3 (100r array)** on `RARRAY4_0804_END_L17.9` (finding 2) at (384.90, 280.0): lands 18.2 / 17.8 long, ends 356.08 /
  374.29 / 395.73 / 413.50 (B.Cu cuts on 12 rows). `END_L21.1` kept (the brief; no board uses it any more).
- **J1 (unfitted FPC)**: the shared `FPC12_P0.5_TABS` contacts 38.4 long, 492.05 -> 530.45 (were to 533.45: the via
  holes / trace tapers; finding 3, reviewer ~530.7); tabs, outer ends and paste unchanged.
- **Names by the cross-board rule** (docs/SENSORS.md; all provisional until step 4): C5 -> C1, C17 -> C2, C16 -> C5, C4 -> C4,
  C15 -> C7, C3 -> C6 (the sister S304_18FPS's left column, same values and pairs), U1 -> U2, C7 -> C9 (output cap),
  C14 -> C3 (input cap), R30 -> R5 (the 22k on EN: its via carries the user's number 9, as U2.3's EN via; S304_18FPS's
  R5 sits beside U2), R29 -> R3 (S206_8FPS's printed 100r array), J10 -> J1 (next free: no such part on S304_18FPS,
  S206_8FPS or B); P3, R2, U3 kept.

### Step 4 results: the netlist (G2, 2026-12-02, stop S2)

- **Vias (4a)**: 60 vias (S 49 drill 6.0 / ring 15.1, L 11 7.9 / 18.6; drafter vs206f, review rvv206f: nothing wrong); `decisions/vias.yaml`, all through, each with its net.
- **Readings (4b)**: two independent readers (`netlist/team1|2/`), the X-ray reader (`netlist/xray/`); teams agreed but for V014's 4.4-mil link to the B pour (n3a: joined) -> agreed = team 2; 18 numbers on 53 objects, the 9 unnumbered vias = the 9 solid in the B pour (the X-ray's inner ground area).
- **Sense check (4c)**: sc206: + A = B net by net; numbering: 10 of 11 joins supported, none contradicted; MCLK used (P3.8 -> U3.12); the die's SPI on lands 8-11 via R3; P3's odd row, P3.7, R2.5 open.
- **Nets**: `decisions/nets.yaml` 32 nets from `netlist/names_*.yaml` (names settled at S2; "INFERRED JOIN" marks a join made by an S2 answer).
- **Layer trial**: lt206: 4 layers (In1 ground plane + 3 traces in channels: SHUTTER_A, FPA_EN, SHUTTER_B as the X-ray shows; In2 11 routes).
- **S2 answers** (2026-12-02; docs/SENSORS.md "Stop S2: the user's answers"): 1a: FLAG- / FLAG+, VIN, ARESET_N, MCLK at P3 (were SHUTTER_B / SHUTTER_A, VIN_LDO, CAM_*); 2b: die lands 8-11 keep B's names; 6a: TH1 / TH2 swapped (TH1 = FLAG-'s terminal near die land 1, as B; every mention in this board's yaml files and this README swapped with it); 8a: 4 copper layers.

- **Routing (G3, stops S3a / S3b, 2026-12-02; docs/SENSORS.md "G3 S3a / S3b results")**: classes 0.07 / 0.22 mm, own 0.25 mm (U2 strip) and 0.09 mm (F.Cu V010 - U3.16, CAM_VCC16: found by the drafter, confirmed by the review); outer F.Cu 13 / B.Cu 41 tracks (drafter t3a206f; review r3a206f: 2 wrong -- C9.2 - V004 and the cap column's GND links -- fixed by f3a206); inner In1 4 / In2 12 (t3b206f, supposed: the X-ray's paths x01-x08 followed, innercheck: every number joined); left for step 6: the pours, R2's +2V8 comb (an area), the GND strips by the cap columns and between R2's / R3's columns; review page `output/sensor/S206 32FPS/pcb review/index.html` (build s3b).
- **Pours (G3, stop S3c, 2026-12-02; docs/SENSORS.md "G3 S3c results")**: drafter d3c206f, review r3c206f (4 wrong: J1.1's S spoke, the cap-column pockets traced as one cell per row, P3's centre band edge fixed by f3c206f; C3.2 / V008 and J1.14 gaps tighter than the rules: the user's S3c question 1); teardrops via 8 x 11, lands 4 x 9, the cap links 6 x 18, none at the bond lands; 19 pour rules (per via type); F pour + bond-cavity keep-out (stepped for U3.1's tail), B pour + R2's +2V8 comb + the GND strips at the photo width, In1 plane (H1-H3 cleared); V014 joins the F pour (a neck the S2 reading missed); DRC 0 unconnected, 4 via_dangling (V023 / V044 / V054 / V056: step 8); review page `output/sensor/S206 32FPS/pcb review/index.html` (build s3c).
### Step 7 results: mask and silk (G4 S4a, 2026-12-03, stop S4a)

Drafter d4a206f, reviewer r4a206f, fixer f4a206f (`reviews/step7_draft_*.md`, `step7_review1_r4a206f.md`, `step7_fix_f4a206f.md`); docs/SENSORS.md "G4 S4a results". The fab's mask shift (`frame.yaml fab_shift`) is measured, not drawn; vias tented on both faces (`via_tent: both`).

- **Mask** (edge = the inner side of the mask's light rim): board default `mask_expansion` 2.6; P3 `[1.45, 3.25]`,
  J1 `[3.0, 1.6]` (tabs 2.8) along each pad's own axes (the openings are longer at the land ends); U2 -1.6 / centre
  pad -2.1 (the mask covers its land edges); TH1 / TH2 2.9 (`MH_PTH_41_61`); U3 / H1-H3 0. F: one window
  (`graphics/mask_top.yaml` GMT01) through the pull-back to the outline at the top, right and bottom; its 7 vias open.
  No B window; R2's comb four separate openings (the photo's webs). Vias tented.
- **Silk**: "PCB2433", "REV" + "3" (rot 90 mirrored, 33.2 / 8.0), the bar beside P3, U2's pin-1 dot; **14
  designators ADDED** (the user's G4 3a, as B; not printed on the original): B's bottom class 13.0 / 12.5 / 3.1.
- **Fab marks** on B.Fab: UL, JK1, the triangle, 94V-0, 0820.
- Known differences: the F mask ~1.9 left at TH1 / TH2 (the F fab shift kept 0; not at 1x); J1's openings off-centre
  1.1-1.7; R2 / R3's ends 0.5-0.75 short.
- Build `--work s4a`: readback 0; DRC 231, 0 unconnected: 199 solder_mask_bridge (the F window; KiCad's cap), 14
  text_height + 14 text_thickness (the added designators), 4 via_dangling (step 8).

### Step 8 results: DRC to zero, 3D models (G4 S4b, 2026-12-03, stop S4b)

Drafter d8s206f, reviewer r8s206f, W1 applied by the orchestrator (`reviews/step8_*.md`); the 3D models by m8s (`pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`); docs/SENSORS.md "G4 S4b, step 8a" and "G4 S4b results". The raw X-ray is the inner layers' photo (`inputs.yaml XRayRaw`, the user's request).

- **8a** (orchestrator): clearance 0.1 mm (net class too), edge 21.4, hole-to-hole 13.5, hole clearance 7.5,
  text 12.5 / 3.0, `mask_windows_allow_bridges` (the F window in MW1); exclusions EXF01-04 (the dangling vias V023,
  V044, V054, V056: real vias, no copper where none shows); U3's land type `teardrops: false`.
- **8b** (d8s206f): the supposed In2 CAM_VCC2 (TK007) and CAM_VCC14 (TK011) re-routed (no corridor in place:
  V024 / V030 0.14 too narrow); smallest hole clearance 8.21; TH1 / TH2 In1 pads (`MH_PTH_41_61`, d 60.5).
- **Review** r8s206f: 1 wrong -- W1 the In2 CAM_VCC16 run (TK012) V010 -> V027 on the vias' centres (one 45-degree
  run; its teardrops had been detached), applied.
- **3D**: U3 the user's 18-wire 0.233 mm die placed as on B (drift +-1.26; B's planned variant fits here too), the
  shutter on TH1, P3 Hirose's STEP, U2 / R2 / R3 / the 0402s; J1 none (unfitted).
- Shared build `output/sensor/S206 32FPS`: readback 0; DRC 0 violations, 0 unconnected, 4 excluded.

## Status

| Step | State |
|---|---|
| 1 inputs, frame, registrations | drafted (r12s206f), review pending |
| 2 outline, holes | drafted (r12s206f), review pending |
| 3 parts | drafted (p3s206f), reviewed (rv3s206f), fixed (fx3a: cap column, R3, J1, names from S304_18FPS); stop S1b 2026-12-02 |
| 4 netlist (G2) | vias (4a), readings (4b), sense check, nets.yaml, layer trial (4c); stop S2 2026-12-02; S2 answers applied (names, joins, 4 layers) |
| 5 routing (G3) | **outer done** (S3a: drafted, reviewed, fixed), **inner drafted** (S3b, no review by the user's choice); stop S3a / S3b 2026-12-02; **inner re-drawn by the user in KiCad 2026-12-03 / imported 2026-12-04** (`tracks/In1.Cu|In2.Cu/user.yaml`, power nets kept thin as placeholders: the user's a; innercheck: every number joined, 0 extra; docs/SENSORS.md "After S5") |
| 6 pours (G3) | **done** (S3c: drafted, reviewed, fixed; DRC unconnected 0); stop S3c 2026-12-02, the user's S3c questions open |
| 7 silk, mask (G4) | **done** (S4a: drafted, reviewed, fixed); stop S4a 2026-12-03 |
| 8 DRC, 3D (G4) | **done** (S4b: 8a rules, drafted, reviewed, fixed; DRC 0 / 0; 3D models); stop S4b 2026-12-03, the user's review in KiCad |
| 9 fab files (G5) | **done** (2026-12-03, stop S5; docs/SENSORS.md "G5 results"): 1.0 mm 4-layer, green / white, ENIG; faithful + JLCPCB + PCBWay x 4 finishes (`output/sensor/S206 32FPS/fab/`), drafters v9sft / v9sfz (`reviews/step9_variants_*.md`); DRC 0 / 0 all sets, gerbcheck equal; review pages `output/sensor/S206 32FPS/**/pcb review`; **redone 2026-12-04** after the user's inner tracks: 2 new nudges in both fab copies (FPA_EN TK008, FLAG- TK010 on In2: 3.42 / 3.57 -> 4.03 at 4 mil wide); DRC 0 / 0 all three sets |
