# Board S304_18FPS (PCB2436 REV3) -- redrawn from its photos, every element decided by the agent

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

Same principle, conventions, tools and agent rules as the main boards Mosaic, Compact, Compact_Pro and Nano: the shared
inputs, the user's decisions for the sensor boards, the method and the stops are in `docs/SENSORS.md`; the principle,
conventions, decision-file fields and tools in `docs/METHOD.md`; the agent rules in `docs/DRAFTING.md` (for this
board every `Mosaic_PCB604_REV_B` in its commands and paths reads `S304_18FPS`). This file holds board S304_18FPS's inputs,
measurements, results and status. Main board Mosaic; a split of Compact_Pro.

## Inputs

`pcb/S304_18FPS/inputs.yaml`: the aligned microscope set `..\aligned_sensors\S304_full\` (6848 x 5952 px, registered to
3_Top_No_Shutter; the component side from `bottom_flipped\`); every layer borrows the frame's `canvas` field, the
component-side artwork photos (B.Cu, B.Mask, B.Mask@*, B.Numbers) `canvas_B` (+ the faces' artwork offset); the
*@Unmasked edge layers and the X-ray stay on `canvas`.

| Layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (copper through the thin blue mask; the cream field round the die bare) |
| F.Mask@Shutter | 2_Top (the coil shutter on) |
| B.Cu | 7_Bottom_No_Components_Sanded |
| B.Mask, B.Mask@Parts | 6_Bottom_No_Components, 1_Bottom (grey epoxy over the right end) |
| B.Mask@NoEpoxy, @NoEpoxy2 | 4_ / 5_Bottom_No_Epoxy(_2) (parts on, epoxy cleaned off) |
| *@Unmasked* (6) | the pipeline's unmasked stacks (the board on the mat / the yellow tape: the true edge), `tools\sensor_inputs.py unmasked` |
| B.Numbers | the user's numbers photo IMG_9528, warped (25 points, homography 10.0 / 18.4 px = 31 / 57 um mean / max: phone-lens distortion; fine for reading numbers) |
| XRay | x_ff103f11d4794ad69037a8d44900defe (the sharpest of the four X-rays in one pose; 24 points, 4.1 / 10.3 px = 13 / 32 um) |

The user's values photo IMG_9516 (red labels) is read by eye from `work\S304_18FPS\inputs\src\`.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s304f, 2026-12-01; review rv12s304f, fixes 2026-12-02)

Private build `--work r12s304f`: readback 0, DRC 0 / 0. Scratch `work\S304_18FPS\r12s304f\`, crops `work\S304_18FPS\views\r12s304f\`.
- **Frame**: y scale (all designed pitches run along y here) from P3 (2 x 14 = 28 lands, 0.4 mm; lands 2-13) B.Cu 321.87 +-
  0.11 / B.Mask 321.69 +- 0.09 px/mm and the filters' 0.5 mm pitch 320.69 +- 0.48 / 321.33 +- 0.18 -> **321.69 px/mm**;
  the scan 321.66 (y 321.40). No designed pitch along x: the scan's aspect **x / y = 1.00162** as the linear `canvas`
  field. Rotation 0 (P3 and the edges within +-0.1 deg). Bond fingers (22) 0.2396 mm. Origin = the outline's top-left.
- **The faces' artwork offset** (the orchestrator's rule, 2026-12-02): B ring - F ring over 16 via rings + H2 / TH2 /
  TH1 = **(+0.01, +0.19) mil** (se 0.04 / 0.03; drills agree F to B within 0.07): `canvas_B` = canvas + that constant
  (smaller than on the other sensor boards, 0.8-1.4 mil); the B rings sit on the drawn H2 / TH2 / TH1 pads.
- **Registrations**: numbers photo mirrored (as expected); X-ray not mirrored (board turned 177.3 deg), its two faces
  ~1.5 % apart in scale (registered on the vias' mid-depth).
- **Outline 732.66 x 646.42 mil (18.610 x 16.419 mm), four corners R 76.7** (redrawn 2026-12-02 to **the user's S1a
  answer "1: a"**: one clean rounded rectangle, each side at its outermost intact (routed) level = the board's physical
  edge; inward steps = filing / breakout; panel-tab remnants left out by their breakaway signs; one corner radius fitted
  to the visible corners, arcs tangent). **The sides decided by the orchestrator after the third reader rr12c**
  (`pcb/S304_18FPS/reviews/step12_third_reader_rr12c.md`): the drafter and re-reviewer rr12a disagreed at the top / left; rr12c
  read the physical edge (air -> laminate 50 % = mid-depth wall) on the UNCLIPPED X-ray shots 84a9 / d517 / e69a (+ 79b9;
  the step-1 XRay ff103f11 clips bare laminate to black). Top at the routed sections x 64-260 / 490-650 (X-ray; the band
  out to -3.3 on the component-side photos is side wall / shadow; the **tab remnant x ~269-484** left out); left at the
  X-ray (+0.30 / -0.20; scratched laminate on the sanded photo from -0.3; the bump at y ~252-297 left out, the lower third
  4-7 in); right 732.66 from the photos (F 732.63 / B 732.69; the X-ray sees epoxy past it); bottom 646.42 = the sensor
  face (the X-ray 646.86 / 646.42). R 76.7 = the radius where the unfiled corners TL and BR deviate 0 on average on the
  X-rays (84a9 / d517 / e69a, rr12c's registration, read along rays) and the sensor-side photos. Diagonal deviation,
  visible corner minus arc (mil): TL +1.4 / +1.6 / +1.4 (X-ray), +1.5 / +2.0 (F); BR -0.6 / -1.2 / -1.1 (X-ray), -2.0 /
  -3.0 (F); TR -1.7 / -1.3 / -1.2 (X-ray, epoxy), -4.1 (F mask edge); BL (filed) -3.5 / -3.5 / -3.3 (X-ray), -3.3 / -7.6
  (F). Crop `work\S304_18FPS\views\r12s304f\corner_check_new.png`. Origin = the new outline's top-left (every first-draft coordinate + (0.42, -3.54)). Earlier: the
  first draft 729.89 x 647.26, R 74.23; the S1a redraws 733.56 x 649.30 R 79.5 and 733.56 x 649.18 R 78.0.
- **Holes** (all plated): H1 hole 93.67 / land 146.3 at (487.93, 94.13), H2 65.81 / 80.33 at (308.80, 145.46) (closed gap,
  no net), H3 68.32 / 86.62 at (563.72, 541.18) (re-measured after review rv12s304f: its
  two faces disagree by (1.03, 0.71) mil -> the mean); H1 / H3 have no ring of their own (B pour + gold mask opening; the cream
  field on the sensor side); **TH2 / TH1** = the shutter coil's terminals, hole 42.68 / pad 60.72 at (122.34, 236.92) /
  (83.07, 551.11), the user's numbers **5 / 8**. Not drawn: a round B-side land d ~25 at (481, 554) (no hole).

### Step 3 draft: parts (agent p3s304f, 2026-12-02)

Private build `--work p3s304f`: no PROBLEM lines, readback 0, DRC 0 / 0. Scratch `work\S304_18FPS\p3s304f\`, crops `work\S304_18FPS\views\p3s304f\` (`chk_*.png` = the drawing over B.Cu / F.Cu / B.Mask@NoEpoxy / @Parts).
- **35 parts** in `decisions/parts/bottom.yaml` (component side, 34) and `top.yaml` (sensor side: the die U3); TH2 / TH1 and
  H1-H3 stay step 2's (40 footprints in the build). P3 = DF40C-24DP-0.4V(51) at (643.11, 316.08) rot 270 (fp3a's plug; pin 1 = the right row's top
  contact under the MP tab); U2 = LP5907 (X2SON4) at (599.10, 93.56) rot 0, pin 1 from the copper (GND = the top-right
  land, merged with the thermal diamond's pour); L1 / L2 / L3 0804 8-pin filter arrays; R2 10R array (C's R2 role); R1
  51R, R5 22k, C1-C7 + C9 (0402); U3 the die, 23 fingers, rot 180 (die right of the row: pin 1 at the bottom; GND
  fingers 1 / 18 / 20 joined to the bar as on C); TP1-TP18 the round test lands (17 x `TP_D18.3`, TP18 = the
  mask-defined contact `TP_PourMask_D25.2`).
- **Names from the silk** (read in bottom view on B.Mask / @NoEpoxy*): C1 C2 C5 C4 C7 C6 down the left column, C9 (top,
  no C8 on the board), C3, R1, R2, R5 (no R3 / R4), U2, P3, L1, L2, **L3** (not L4: the digit is the 3 of 'P3'; the
  first look read L4 on the phone photo). **Provisional names**: U3 (by role, C's), TP1-TP18 (by position).
- **Values** (IMG_9516, matched to the parts by an affine fit of the holes): C1 2u2, C2 1n, C5 1n, C4 2u2, C7 1n, C6
  2u2 (three pairs joined at pad 1, each one 2u2 + one 1n = C's 2.2 uF + 1 nF per sensor VCC pin), C9 2u2 (U2's
  output), C3 2u2, R5 22k (U2's EN), R1 51R, R2 10R (C's R2 is 0R x 4). No label problems; no value on L1-L3 / U2 / P3.
- **Land types**: the shared ones; one board-own type `X2SON4_DQN_W10.3_S304_18FPS` (U2: the shared type's 5.5 chamfer on a
  10.3 land gives draw.py PROBLEM lines; drawn as custom polygons, legs 5.41 measured). Known deviations kept: the
  left-column caps' pad 1 reads 18.25 wide (type 19), their pad 2 sits in the GND pour with relief slots (copper /
  opening to ~163.5); C9's left land 17.8 wide; U2's bottom-left land 1.2 / 0.8 longer than the type.
- **Checked, not placed**: fp3b's candidate (163.8, 116.7) = silk of the UL logo over plain pour. fp3b's uncertain land
  '(654, 169)' = TP6 at (657.31, 170.92) (free-arc circle fit, d 18.3).

### Step 3 fix (fixer fx3a, 2026-12-02)

- **U2** back on the shared `X2SON4_DQN_W10.3`, which now draws its corner lands as custom polygons with 5.4 chamfer
  legs (measured here 5.14 / 5.05 from the drawn corners, S206_32FPS 5.50-5.63); the board-own
  `X2SON4_DQN_W10.3_S304_18FPS` (5.41) deleted. Private build `--work fx3a`: no PROBLEM lines, readback 0, DRC 0 / 0; crop
  `work\S304_18FPS\views\fx3a\chk_U2_B_Cu.png`.

### Step 4 results: the netlist (G2, 2026-12-02, stop S2)

- **Vias (4a)**: 67 vias (S 56 6.9 / 15.5, L 11 8.6 / 18.5; vs304f, review rvv304f: V067 moved 0.75; ring sizes from the sanded face); `decisions/vias.yaml`, all through, each with its net.
- **Readings (4b)**: two independent readers (`netlist/team1|2/`), the X-ray reader (`netlist/xray/`); one difference (V049 joined to the F pour by a solid neck, n3a) -> agreed = team 2; 15 numbers on 49 objects (TH2 5, TH1 8), 20 vias unnumbered.
- **Sense check (4c)**: sc304: + A = C; 12 numbered joins supported; MCLK used (R1 51R); the table's SPI pins P3.4 / 6 / 10 / 14 on GND (question 7); R2.5 open.
- **Nets**: `decisions/nets.yaml` 35 nets from `netlist/names_*.yaml` (names settled at S2; "INFERRED JOIN" marks a join made by an S2 answer).
- **Layer trial**: lt304: 4 layers (In1 ground pour with the shutter joins as islands; the X-ray's TH1 / V062 traces fit).
- **S2 answers** (2026-12-02; docs/SENSORS.md "Stop S2: the user's answers"): 1a: FLAG- / FLAG+, VIN at P3; 7a: the table's SPI pins on GND as read; 6a: TH1 / TH2 swapped (TH1 = FLAG-'s terminal near die land 1, as C; every mention in this board's yaml files and this README swapped with it); 8a: 4 copper layers.

- **Routing (G3, stops S3a / S3b, 2026-12-02; docs/SENSORS.md "G3 S3a / S3b results")**: classes 0.07 / 0.22 mm, own 0.17 mm (B41 and the 6.6-6.9 keyholes / necks), 0.25 mm (U2 strip), 0.1 mm (the die-strip run-ons); outer F.Cu 21 / B.Cu 83 (t3a304f; U3.4 + V057 named U3_4 as C; review r3a304f: 2 wrong, fixed by f3a304f); inner In1 4 / In2 10 (t3b304f: x01 / x02 followed, #4 on In2 as 4a); left for step 6: the pours, the die strip and band, the GND strip; review page `output/sensor/S304 18FPS/pcb review/index.html` (build s3b).
- **Pours (G3, stop S3c, 2026-12-02; docs/SENSORS.md "G3 S3c results")**: drafter d3c304f, review r3c304f (8 wrong, fixed by f3c304f1 / f3c304f2: U2 land rule 8.84 with the GND band between U2.1 / U2.4 kept as zone ZB04 with its own rule (the user's S3c question 1), H2 rule 7.58, the strip's straight edge, the die strip's relief pockets, the three via-cap links as zones, R2's column flares); teardrops via 6.5 x 10.5, lands 4 x 7.5, none at L1-L3 / bond lands / keyholes; F pour + bond-window keep-out + supposed copper under the die, B pour (min width 1.0), In1 plane; DRC 0 unconnected, V057 via_dangling (step 8); review page `output/sensor/S304 18FPS/pcb review/index.html` (build s3c).
### Step 7 results: mask and silk (G4 S4a, 2026-12-03, stop S4a)

Drafter d4a304f, reviewer r4a304f, fixer f4a304f (`reviews/step7_draft_*.md`, `step7_review1_r4a304f.md`, `step7_fix_f4a304f.md`); docs/SENSORS.md "G4 S4a results". The fab's mask shift (`frame.yaml fab_shift`) is measured, not drawn; vias tented on both faces (`via_tent: both`).

- **Mask**: board default 3.1; P3 2.6; U2 0.7; TP18 / H1 / H3 / U3 0; H3 its own printed opening (`graphics/
  mask_bottom.yaml` GMB01, circle d 87.9; H3's pad -1.0). TP18 moved to its design place (483.65, 557.99) (step 3 had
  put it at the printed opening). F: one window to the outline along the olive bands (the 6 vias, H1-H3, the die and
  its bond lands inside); TH1 / TH2 own openings. No B window.
- **Silk**: 16 designators (rot 90 mirrored, 12.08 / 3.02), "PCB2436", "REV" + "3", U2's pin-1 dot.
- **Fab marks** on B.Fab: UL, the triangle, JK1, 94V-0, 1320.
- Known differences: L1-L3's openings ~1 inward of their lands (trace ends ~2.6 long with one value per type); U2's
  and P3's openings printed 0.9-1.9 lower than the board's shift; the F window's two chamfers 1.2.
- Build `--work s4a`: readback 0; DRC 232, 0 unconnected: 199 solder_mask_bridge, 16 + 16 text, V057 (step 8).

### Step 8 results: DRC to zero, 3D models (G4 S4b, 2026-12-03, stop S4b)

Drafter d8s304f, reviewer r8s304f, no fixer (`reviews/step8_*.md`); the 3D models by m8s (`pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`); docs/SENSORS.md "G4 S4b, step 8a" and "G4 S4b results". The raw X-ray is the inner layers' photo (`inputs.yaml XRayRaw`, the user's request).

- **8a**: clearance 0.1 mm, edge 19.5, hole-to-hole 14.5, hole clearance 7.5, text 12.0 / 2.8, MW1; EXF01 V057
  (U3_4's dead end); `teardrops: false` in the land types of L1-L3, U3 and TH1 / TH2.
- **8b** (d8s304f): In2 DATA1 / DATA2 either side of V030 (8.17), the +2V8 bus x 55 -> 56 (8.12); TH1 In1 pad, TH2
  In2 pad (`MH_PTH_43_61_IN2`), 60.72.
- **Review** r8s304f: 0 wrong, 0 doubtful.
- **3D**: U3 C's 23-wire 0.24 mm die (stitches on the lands), the shutter, P3, L1-L3 (Taiyo Yuden BK20104), U2,
  R1 / R2, the 0402s.
- Shared build `output/sensor/S304 18FPS`: readback 0; DRC 0 / 0, V057 excluded.

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | drafted (r12s304f), reviewed (rv12s304f: ok); the faces' offset `canvas_B` added |
| 2. Outline and holes | drafted (r12s304f), reviewed (rv12s304f): holes ok after the H3 fix; outline redrawn to the user's S1a answer, sides after the third reader rr12c (2026-12-02) |
| 3. Parts | drafted (p3s304f, 2026-12-02): 35 parts, names from the silk (U3, TP1-TP18 provisional), values from IMG_9516; reviewed (rv3s304f: no wrong); fixed (fx3a: U2 on the shared LP5907 land; fx3b: TH value); stop S1b 2026-12-02 |
| 4. Netlist | vias (4a), readings (4b), sense check, nets.yaml, layer trial (4c); stop S2 2026-12-02; S2 answers applied (names, joins, 4 layers) |
| 5. Routing | **outer done** (S3a: drafted, reviewed, fixed), **inner drafted** (S3b, no review by the user's choice); stop S3a / S3b 2026-12-02; **inner re-drawn by the user in KiCad 2026-12-03 / imported 2026-12-04** (`tracks/In1.Cu|In2.Cu/user.yaml`, power nets kept thin as placeholders: the user's a; innercheck: every number joined, 0 extra; docs/SENSORS.md "After S5") |
| 6. Zones | **done** (S3c: drafted, reviewed, fixed; DRC unconnected 0); stop S3c 2026-12-02, the user's S3c questions open |
| 7. Silkscreen and mask | **done** (S4a: drafted, reviewed, fixed); stop S4a 2026-12-03 |
| 8. DRC to zero, the user's review | **done** (S4b: 8a rules, drafted, reviewed, fixed; DRC 0 / 0; 3D models); stop S4b 2026-12-03, the user's review in KiCad |
| 9. Gerbers and drill files | **done** (2026-12-03, stop S5; docs/SENSORS.md "G5 results"): 1.0 mm, blue / white, ENIG; three sets x 4 finishes; drafters v9pt / v9pzf / v9pm (5a merges R5.2 / TP1.1); DRC 0 / 0, gerbcheck equal; die model -2.41 mil onto the photo's die; **redone 2026-12-04** after the user's inner tracks: no nudge needed; DRC 0 / 0 all three sets |
