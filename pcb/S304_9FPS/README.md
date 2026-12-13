# Board S304_9FPS (PCB1887 REV3) -- redrawn from its photos, every element decided by the agent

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

The five sensor boards share their inputs, the user's facts and decisions, the method and the stops: `docs/SENSORS.md`. The
principle, conventions, decision-file fields and tools: `docs/METHOD.md`; the rules for drafter / reader /
reviewer agents: `docs/DRAFTING.md` (for this board every `Mosaic_PCB604_REV_B` in its commands and paths reads `S304_9FPS`). This file
holds board S304_9FPS's inputs, measurements, decisions and status. Main board Mosaic; a split of board Compact_Pro
(docs/SENSORS.md). Marked "QVGA".

## Inputs

`pcb/S304_9FPS/inputs.yaml`; the photo layers borrow the frame's `canvas` field (the x scale), the component-side artwork photos
(B.Cu, B.Mask, B.Mask@Parts, B.Numbers) `canvas_B` (= canvas + the faces' artwork offset).

| KiCad / tool layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (the canvas, 6400 x 5888 px; copper seen through the thin mask; no sanded sensor-side photo) |
| F.Mask@Shutter | 2_Top (the coil shutter on) |
| B.Cu | 5_Bottom_No_Components_Sanded (bottom_flipped) |
| B.Mask / B.Mask@Parts | 4_Bottom_No_Components / 1_Bottom (parts on) |
| B.Numbers | the user's numbers photo IMG_9526, warped (36 points, residual 22 / 42 um mean / max, mirrored) |
| XRay | X-ray b6b336b3 (the sharpest of 3, whole board, square to the axes), warped (58 via barrels, 17 / 53 um, not mirrored: seen from the sensor side) |
| *@Unmasked (5) | the pipeline's unmasked stacks on the canvas (`tools/sensor_inputs.py unmasked`): the board-edge evidence |

The user's values photo IMG_9519 (red labels) stays unmapped (read by eye in step 3): `work/S304_9FPS/inputs/src/`.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s304h, 2026-12-01; review rv12s304h, fixes 2026-12-02)

- **P3 has 2 x 14 = 28 lands** at 0.4 mm (not 2 x 12; step 3 decides the part; neither Hirose DF40C(2.0) DS nor DF40C DP
  land rows fit: row spacing 2.40 mm, land ~0.97 mm long).
- **Scale y 321.21 px/mm from P3's pitch** (B.Cu 321.24 +- 0.10, B.Mask 321.19 +- 0.09; the scan 321.06, y 320.91: the
  pitch wins); bond fingers (23, along y) 0.2397 mm. **Scale x 322.37 px/mm (+0.36 %)** from the SPI flash's 8-USON land row
  at 0.8 mm (8 readings on B.Mask / B.Cu, 321.52-323.67; reviewer 322.25; the scan +0.10 %, same sense): the `canvas` field,
  dx u-coefficient 3.611; rests on the flash being a 0.8 mm 8-USON (step 3), else the scan's +0.10 %. Rotation -0.05 deg.
- **The faces' artwork offset**: the component-side copper sits (+0.68, +0.63) from the sensor side (TH2 / TH1 rings and 6
  via rings; drills agree within 0.2): `canvas_B`; the design = the sensor-side artwork. Checked: TH2 / TH1 B rings within
  0.35 of the drawn pads, F rings within 0.05.
- **Outline 724.73 x 643.68 mil (18.408 x 16.349 mm)**, straight edges parallel to the axes, **one corner R 78.74 = 2.0 mm**
  (median of 9 clean fits 76.4-80.9). Not drawn (damage / depaneling): a 1-4 mm stretch in the middle of each side leaves
  the line by 2.5-8 mil (tab remnants out on the left / top, over-filed dips on the right / bottom); the TL corner on the
  sensor side (burnt round H1) and the BR corner on 4_Bottom (chipped next to H2).
- **Holes**: H1 (TL) plated, hole 59.1, pad 64.0 (the clean B.Cu ring; F side torn), at its hole centre, GND (step 4: joined on both faces; "no net" here until then) (the d ~106
  gold ring on the parts photo = the post's eyelet flange, not design); H2 (BR) NPTH ~67 (66.9; rough wall), at its hole
  centre, no net; TH2 / TH1 the shutter coil's terminal pins, plated 42.6 / pad 60.9, **the user's numbers 14 / 15**. The
  shutter's two posts sit in H1 / H2 (heat-staked heads on the parts photo).
- Review rv12s304h (`pcb/S304_9FPS/reviews/step12_review_rv12s304h.md`): outline, one radius, TH2 / TH1, y scale, rotation,
  X-ray ok; fixed 2026-12-02: the x field, H1 / H2, the X-ray label, canvas_B.
- Private build `--work r12s304h`: readback 0, DRC 1 / 0 (H1's annular ring 2.45 mil < KiCad's default 4: the original's, step 8). Report `pcb/S304_9FPS/reviews/step12_draft_r12s304h.md`.

### Step 3 draft: parts (placement drafter p3s304h, 2026-12-02)

- **28 parts** in `decisions/parts/bottom.yaml` (23, component side) and `top.yaml` (the die); H1 / H2 / TH2 / TH1 stay in
  `holes.yaml` (step 2). Every centre measured on B.Cu (F.Cu for the die) with measure.py edges / cut / circle / pads; free
  lands and inner edges where a land sits in relief pockets. Values from the user's IMG_9519 (12 labels on the 12 fitted
  0402s + "10r" on the array), names from the printed silk (read on transposed B.Mask crops = the values photo's view).
- P3 DF40C-24DP-0.4V(51) (637.83, 315.69) rot 270; U3 MX25L3233F (8-USON, pin 1 = the dot, top-left); U4 SC-70-5 "AG";
  U2 LP5907SNX-2.8 (X2SON4), **rot 0 from the copper** (the thermal diamond joins the top-right land = GND; the bottom-right
  land joins R5, a 22 k to GND = EN); L1-L3 filter arrays; R2 10r array; C1 / C4 / C5 / C10 / C14 / C3 2u2, C2 1n, C13 / C15
  100n, R5 / R6 / R7 22k; X1 the oscillator can (4 lands, the fourth drawn under the hand-made wire loop); TP1; the die U5
  (23 bond lands, rot 180).
- **Provisional names (until step 4)**: U5 (the die; the board prints U3 on the flash), X1 (the can, no designator visible
  under the potting), C14 (2u2 left of U2: its silk is an unreadable ink blob), C15 (the 100n under the potting), C16 (an
  empty 0402 site under the potting, `dnp`), TP1. Doubtful readings: C5 (smudged: 5, maybe 6 / 8), R6 (smudged: 6 or 8;
  S206_8FPS prints R6 there).
- **X1 since 2026-12-10** (the user's word): 24 MHz, the sensor runs at 9 FPS; order code
  ECS-2520MV-240-BN-TR (ECS Inc., the designer's choice; schematic/reviews/x1_data.md).
- **Labels**: the "100n" beside the can names the 0402 C15 (the label covers it), not the can; the 13th 0402 (C16) is not
  fitted, hence 12 labels.
- **Board-own land type** `SMD0402_19x19_P1.0mm_POT` (C15, C16): the four lands under the potting read 17.6 x 17.7 (B.Cu and
  B.Mask) against ~19 elsewhere on this board; doubtful (stained area: could be the shared 19 x 19 with residue).
- Moved from the type agents' starting lists by more than 0.5: R5 (+1.7 in x), U2 (-1.1 in x), C3 (-0.9 in y), C1 (+0.55 in x).
- Private build `--work p3s304h`: readback 0, DRC 1 / 0 (H1's annular ring, step 8). Report
  `pcb/S304_9FPS/reviews/step3_draft_p3s304h.md`; check PNGs `work/S304_9FPS/views/p3s304h/chk_*.png`, `labels_check.png`.
- **Step 3 fix (fx3b), names** (review rv3s304h findings 1 / 2 / 7, docs/SENSORS.md's cross-board naming rule 2): C16 ->
  **R1** (dnp: the sister S206_8FPS prints R1 at the same land pair, a resistor site on the clock line), C14 -> **C8**
  (S206_8FPS's printed C8; the ink blob beside the via fits its 2-glyph label), C15 -> **C11** (S206_8FPS's name for the
  same fitted 0402 under the potting); C8 / C11 / R1 printed nowhere else here (B.Mask read whole,
  `work/S304_9FPS/views/fx3b/silk_all_r.png`); provisional until step 4.
- **Step 3 fix (fx3b), the potting lands** (finding 3): C11 / R1 back on the shared `SMD0402_19x19_P1.0mm` at their
  centres; measure.py rect: 17.4-17.9 on B.Cu / B.Mask against 18.2-19.4 on the free 0402s, ~0.4 per side like for like
  on B.Mask (the potting film over the unsanded land edges, edge noise); `SMD0402_19x19_P1.0mm_POT` deleted.
- **Step 3 fix (fx3b), TH2 / TH1** `value: TH` (B / C's value, on all five boards; was "shutter coil terminal").
- Fix build `--work fx3b`: readback 0, no PROBLEM lines, DRC 1 / 0 (H1's annular ring); check PNGs
  `work/S304_9FPS/views/fx3b/chk_C11_R1_BCu.png`, `chk_C8_BCu.png`.

### Step 4 results: the netlist (G2, 2026-12-02, stop S2)

- **Vias (4a)**: 68 vias (one type 6.1 / 15.7; vs304h, review rvv304h: nothing wrong); `decisions/vias.yaml`, all through, each with its net.
- **Readings (4b)**: two independent readers (`netlist/team1|2/`), the X-ray reader (`netlist/xray/`); 3 differences (the die pad, C11.1, H1 on B), n3b: team 1 -> agreed = team 1 (the die pad joining U5.1 / 18 / 20, V009, V054 inferred); 32 numbers on 70 objects (TH2 14, TH1 15), every via numbered.
- **Sense check (4c)**: sc304: + A = C; 19 numbered joins supported; X1.4 / C11.1 join no board copper, the rework wire joins them to X1.1 (question 5); R1 unfitted (MCLK from X1); the flash on A's SPI with U4 as an OR gate.
- **Nets**: `decisions/nets.yaml` 42 nets from `netlist/names_*.yaml` (names settled at S2; "INFERRED JOIN" marks a join made by an S2 answer).
- **Layer trial**: lt304: routes on 4 layers; the X-ray (two unbroken inner pours) favours 6 (question 8).
- **S2 answers** (2026-12-02; docs/SENSORS.md "Stop S2: the user's answers"): 1a: FLAG- / FLAG+, VIN at P3; 3a: the die pad on GND (as drawn); 5a: X1.4 / C11.1 on CAM_VCC2 by copper as designed (the hand-made wire in the notes); 6a: TH1 / TH2 swapped (TH1 = FLAG-'s terminal near die land 1, as C; every mention in this board's yaml files and this README swapped with it); 8a: 4 copper layers.

- **Routing (G3, stops S3a / S3b, 2026-12-02; docs/SENSORS.md "G3 S3a / S3b results")**: classes 3 / 7 / 9 mil, own 0.12 mm (CAM_VCC2); outer F.Cu 22 / B.Cu 75 (t3a304h, incl. the supposed X1 copper (S2 5a) and the die-pad joins (S2 3a); review r3a304h: 10 wrong on B.Cu, fixed by f3a304h1 / f3a304h2); inner In1 3 / In2 17 (step 8: In1 4 / In2 16, FLAG- moved to In1 by f8s304h on the raw X-ray) (t3b304h: In1 only 263 mil outside the X-ray's blind areas; the X-ray's second inner pour not drawn); left for step 6: the pours, the die pad, the +2V8 area, the round keep-out; review page `output/sensor/S304 9FPS/pcb review/index.html` (build s3b).
- **Pours (G3, stop S3c, 2026-12-02; docs/SENSORS.md "G3 S3c results")**: drafter d3c304h, review r3c304h (5 wrong; fixed by f3c304h: H2 rule 11.55, C8.2's corner, the 12 GND land-via bars at the photo width; U2.5's bar not drawn (known difference); V009 stays joined on In1 (the user's number 1) against the X-ray's ring); teardrops via 8 x 12, lands 6 x 11, none at L1-L3 / U5; 17 pour rules; F pour + the round keep-out + supposed die pad, B pour + potting circle (cuts the top band, as the photo), +2V8 comb, T-bars, In1 whole; DRC 0 unconnected, H1 annular + 6 land clearances (step 8); review page `output/sensor/S304 9FPS/pcb review/index.html` (build s3c).
### Step 7 results: mask and silk (G4 S4a, 2026-12-03, stop S4a)

Drafter d4a304h, reviewer r4a304h, fixer f4a304h (`reviews/step7_draft_*.md`, `step7_review1_r4a304h.md`, `step7_fix_f4a304h.md`); docs/SENSORS.md "G4 S4a results". The fab's mask shift (`frame.yaml fab_shift`) is measured, not drawn; vias tented on both faces (`via_tent: both`).

- **Mask**: board default 1.9; P3 `[1.0, 2.3]` along the pad's own axes; TP1 2.4; U2 / X1 / C11 / R1 0 (in windows).
  F: one window to the outline (the survey's islands join masked blocks at the edge: no holes); the 6 vias open. B:
  U2's window and the potting circle (centre (363.52, 128.93), r 115.54; V001 / V008 / V009 inside).
- **Silk**: 20 designators (rot 90 mirrored, 16.75 / 16.0 / 4.0; TP1's a doubtful blob, kept), "PCB1887", "REV 3",
  "QVGA", U3's pin-1 dot.
- **Fab marks** on B.Fab: UL, JK1, the triangle, 94V-0, 1519.
- Known differences: P3's openings off-centre in x (left row ~0.9: ends ~0.6 short / long); the potting circle's
  lower-left spread; U2's window corner rounded off at a via.
- Build `--work s4a`: readback 0; DRC 226, 0 unconnected: 199 solder_mask_bridge, 20 text_height, H1 annular, 6
  L-array clearance (step 8).

### Step 8 results: DRC to zero, 3D models (G4 S4b, 2026-12-03, stop S4b)

Drafter d8s304h, reviewer r8s304h, fixer f8s304h (D1), re-review rr8 (`reviews/step8_*.md`); the 3D models by m8s (`pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`); docs/SENSORS.md "G4 S4b, step 8a" and "G4 S4b results". The raw X-ray is the inner layers' photo (`inputs.yaml XRayRaw`, the user's request).

- **8a**: clearance 0.1 mm, edge 9.6, hole-to-hole 15.5, hole clearance 7.5, text 16.5 / 3.9, MW1; `ring_H1` 2.4
  (2.45 as measured); `teardrops: false` in the land types of L1-L3 and U5.
- **8b** (d8s304h): In2 DATA1 (y 297.66 -> 295) and +2V8 (y 140 -> 138) moved (8.46 / 8.60); TH inner pads.
- **Review** r8s304h: 0 wrong, 1 doubtful -- D1 the supposed FLAG- run contradicted the X-ray: fixer f8s304h read
  the **raw X-ray** (TH1's ring bridged only due east, a track's channel in the In1 plane at y ~551.5) and re-traced
  it as **In1 TJ004** (TK013 on In2 gone; TH1 / TH2 both `MH_PTH_42.6_60.9_IN1`); re-review rr8: the exit
  confirmed to the jog at x ~190, the rest supposed (it stacks over In2's U3_VCC run; the notes say so).
- **3D**: U5 C's 23-wire 0.24 mm die, the shutter, P3, the arrays, U2 / U3 / U4 / X1, the 0402s; R1 unfitted.
- Shared build `output/sensor/S304 9FPS`: readback 0; DRC 0 / 0.

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | drafted (r12s304h), reviewed (rv12s304h), fixed 2026-12-02 |
| 2. Outline and holes | drafted (r12s304h), reviewed (rv12s304h), fixed 2026-12-02 |
| 3. Parts | drafted (p3s304h, 2026-12-02), reviewed (rv3s304h), fixed (fx3b: R1, C8, C11 names, the potting lands, TH value); stop S1b 2026-12-02 |
| 4. Netlist | vias (4a), readings (4b), sense check, nets.yaml, layer trial (4c); stop S2 2026-12-02; S2 answers applied (names, joins, 4 layers) |
| 5. Routing | **outer done** (S3a: drafted, reviewed, fixed), **inner drafted** (S3b, no review by the user's choice); stop S3a / S3b 2026-12-02; **inner re-drawn by the user in KiCad 2026-12-03 / imported 2026-12-04** (`tracks/In1.Cu|In2.Cu/user.yaml`, power nets kept thin as placeholders: the user's a; innercheck: every number joined, 0 extra; docs/SENSORS.md "After S5") |
| 6. Zones | **done** (S3c: drafted, reviewed, fixed; DRC unconnected 0); stop S3c 2026-12-02, the user's S3c questions open |
| 7. Silkscreen and mask | **done** (S4a: drafted, reviewed, fixed); stop S4a 2026-12-03 |
| 8. DRC, the user's review | **done** (S4b: 8a rules, drafted, reviewed, fixed; DRC 0 / 0; 3D models); stop S4b 2026-12-03, the user's review in KiCad |
| 9. Fab files | **done** (2026-12-03, stop S5; docs/SENSORS.md "G5 results"): 1.0 mm, blue / white, ENIG; three sets x 4 finishes; drafters v9pt / v9pzh / v9pm (5a merges: the potting circle / L1, C4.1 / R2.6); DRC 0 / 0, gerbcheck equal; U4 = 74AHC1G32GW; **redone 2026-12-04** after the user's inner tracks: MOSI TK009 nudged in both copies (U3_VCC via pad 3.44 -> 4.04), FLAG+ TJ001 in JLCPCB (hole 7.76 -> 7.91); the old JLCPCB TK014 entry taken out (it shorted DATA2 / DATA3); DRC 0 / 0 all three sets |
