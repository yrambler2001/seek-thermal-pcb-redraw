# Board S304_Nano_27FPS (PCB5103 REV1) -- redrawn from its photos, every element decided by the agent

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

One of the five sensor boards: the shared inputs, the user's facts and decisions, the method and the stops are in
`docs/SENSORS.md`; the principle, conventions, decision-file fields and tools in `docs/METHOD.md`; the agent rules in
`docs/DRAFTING.md` (for this board every `Mosaic_PCB604_REV_B` in its commands and paths reads `S304_Nano_27FPS`). This file holds the board's
own inputs, measurements, results and status. Main board **Nano**, a split of board **Compact_Pro** (the user,
docs/SENSORS.md).

## Inputs

`pcb/S304_Nano_27FPS/inputs.yaml`. The aligned set `..\aligned_sensors\S304_full_27\` (5632 x 6464 px, every layer registered to
4_Top_No_Shutter; the component side from `bottom_flipped\`, top view). No inner-layer photo, no sanded sensor-side photo.

| KiCad layer / photo layer | Photo |
|---|---|
| F.Cu, F.Mask | 4_Top_No_Shutter (copper seen through the thin mask) |
| F.Mask@Shutter | 3_Top (the coil shutter on) |
| B.Cu | 7_Bottom_No_Components_Sanded |
| B.Mask | 6_Bottom_No_Components |
| B.Mask@Parts / @NoPlastic / @Dirty | 1_Bottom (parts on, the user's glue at three corners) / 2_Bottom_No_Plastic / 5_Bottom_No_Components_Dirty |
| B.Numbers | the user's numbers photo IMG_9529 (sanded component side seen from below), warped (`registration.yaml`) |
| XRay | X-ray b9307b17 (pose C), warped on the board's mid-plane (holes + via barrels) |
| XRay@A | X-ray 67d59d47 (pose A), warped the same way: a second oblique direction (depth from parallax in G2) |
| F.Mask@Unmasked, F.Mask@ShutterUnmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked / @NoPlasticUnmasked / @DirtyUnmasked, B.Cu@Unmasked | the pipeline's unmasked stacks (tape / mat round the board), mapped by `tools\sensor_inputs.py S304_Nano_27FPS unmasked`: the edge layers |
| Edge.Cuts | B.Mask@Unmasked (background all round) |

Registration fields (`frame.yaml layers:`): `canvas` (the photos' x / y anisotropy) for the sensor-side photos, the X-rays
and the edge layers; `canvas_B` = canvas + the faces' artwork offset (-1.18, +0.75) mil for the component-side artwork
photos (B.Cu, B.Mask, B.Mask@Parts / @NoPlastic / @Dirty, B.Numbers). The design frame is the sensor-side artwork.

The user's values photo IMG_9510 (red labels: 51R, 1n, 2u2, 10r ...) stays unmapped (read by eye in step 3). The 18
X-rays are 4 poses (A 8 frames, B 1 mirrored, C 7, D 2 mirrored; frames of a pose differ only in exposure); every one is
oblique: pose C the least (faces 0.11 mm from the mid-plane), A the most (0.19 mm).

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s27, 2026-12-01; review rv12s27, fixes 2026-12-02)

Report `pcb/S304_Nano_27FPS/reviews/step12_draft_r12s27.md` (saved by the orchestrator). Private build `--work r12s27`: readback 0,
DRC 0 / 0. Scripts `work\S304_Nano_27FPS\r12s27\`, crops `work\S304_Nano_27FPS\views\r12s27\`. The orchestrator's decisions on
the six questions (2026-12-01) are applied.
- **Scale (decision 1, all five boards): px_per_mm = P3's pitch axis, the other axis as a linear field.** P3's 0.4 mm
  pitch along y: 320.77 px/mm (B.Cu / B.Mask, +-0.09; the scan's y 320.59). Along x the 0.5 mm arrays R2 / L3 read
  319.52 (8 readings, spread 318.96-320.04; checks: bond fingers at C's 0.24 mm 319.45, the scan's x 319.63): frame.yaml
  `layers: canvas` dx = -3.8969 x u (u = x / 1000), dy 0, centre (0, 0) = the origin; every photo layer in inputs.yaml
  borrows it (`registration: canvas`; the component-side artwork photos through `canvas_B`, below). Board x lengths are
  0.39 % longer than with one scale.
- **P3 has 2 x 14 = 28 lands** at 0.4 mm (not 2 x 12 as a DF40C-24): rows 768.8 px = 2.406 mm apart, lands ~1.0 mm long.
  Step 3's work and a question for the user then (decision 4; crop `q4_p3_28lands.png`).
- **Rotation -0.073 deg** (mean of nine long straight features, -0.24 .. +0.04). **Origin** = the outline's bounding-box
  top-left (px (216.224, 306.479); review fix: was (219.378, 306.824), everything moved (+0.39, +0.04) mil).
- **Bond fingers**: 23 at 76.667 px = 0.2399 mm (9.45 mil) on F.Cu (C: 23 at 0.24 mm).
- **Outline 641.40 x 725.55 mil** (16.292 x 18.429 mm), edges parallel to the axes, **one corner R 77.97** (1.980 mm, the
  user's rule; per corner TL 80.15, TR 76.07 (0.79 mil inside at 45 deg, accepted), BL 77.85, BR 77.79). Review rv12s27:
  the aligned photos end in the pipeline's cut (inside the board at the bottom: the first draft's bottom 724.66 was short),
  so all four edges and corners were re-read on the six unmasked stacks (the steepest rise of blue-minus-red; median of
  the photos over the regular sections; per-photo offsets <= 0.6 mil, F.Mask@ShutterUnmasked up to 0.9). Straight through
  the regular sections (decision 3); not drawn: a break-off tab remnant on the top (x 238-411, up to 12.7 mil out) with a
  3.9 mil notch beside it (x 411-454), its bottom counterpart (x 238-294 2.5 out, x 294-398 5.2 in), a filed section on
  the left (y 232-478, 3.2 in), a 1.1 mil chip on the right (y 459-496).
- **Holes** (`decisions/parts/holes.yaml`, at the F.Cu ring / land centres): H1 (88.11, 78.23) and H2 (403.09, 117.41)
  plated, `MH_PTH_42_61` (hole 42.2, pad 61.1), the shutter coil's terminals (its leads end at the posts over them), **the
  user's numbers 4 (H1) and 3 (H2)** (H names kept, step 3 renames them: decision 8); H3 (572.39, 76.43) `MH_NPTH_61_87`,
  H4 (76.67, 651.15) `MH_NPTH_64_98`, H5 (572.05, 651.69) `MH_NPTH_68_94`: non-plated corner holes with finished copper
  lands joined to the pour, each its own measured footprint (decision 6); H4's bore is not round, drawn round d 64 on the
  land centre (decision 5).
- **The faces' artwork offset** (review rv12s27; docs/SENSORS.md rule): the component-side rings / lands sit (-1.18, +0.75) mil
  from the sensor-side ones (5 holes x B.Cu / B.Mask / B.Mask@Dirty, sd 0.44 / 0.37; the review (-1.1, +0.9); 12 vias
  (-0.85, +1.67), biased by the B pads' teardrops) while the drills agree: frame.yaml `canvas_B` = canvas + that constant,
  borrowed by the component-side artwork photos; checked with view.py: the B.Cu / B.Mask rings sit on the drawn pads
  (`chk_holes_B.png`); the outline on the unmasked stacks `chk_outline_unmasked.png`.
- **Registrations** (`registration.yaml`, `tools\sensor_inputs.py S304_Nano_27FPS warp`): B.Numbers 26 points, mean / max 42
  / 96 um (the phone lens's barrel distortion; a radial term would give 9 / 24 um, no tool change now: decision 7);
  XRay 54 points, 9 / 25 um; XRay@A 54 points, 18 / 47 um. Overlays `ovl_numbers.jpg`, `ovl_xray_bcu.jpg`,
  `ovl_xray_fcu.jpg`, `ovl_xrayA_bcu.jpg`; drawing checks `chk_holes.png`, `chk_outline.png` (view.py, both faces).
- `board.yaml`: copper_layers 2 (provisional for G1; G2 proposes 4 or 6), thickness 1.6 mm (unknown: G5).

### Step 3 draft: parts (drafter p3s27, 2026-12-02)

Report `pcb/S304_Nano_27FPS/reviews/step3_draft_p3s27.md` (saved by the orchestrator). Private build `--work p3s27`: no PROBLEM line,
readback 0; DRC 22 = clearance between U3's neighbouring bond lands (gap 3.82 mil = the type's 0.24 mm pitch minus its 5.63
width: the original's lands; rules in step 8), no courtyard / hole finding. Scripts `work\S304_Nano_27FPS\p3s27\`, crops
`work\S304_Nano_27FPS\views\p3s27\` (`chk_*.png`: every part on B.Cu / B.Mask@Parts, P3 also on B.Mask / B.Mask@Dirty, U3 on
F.Cu).
- **Files**: `decisions/parts/bottom.yaml` (12 parts) and `decisions/parts/top.yaml` (U3); all on the shared land types
  (`pcb/sensors_common/footprints/`), no board-own type. Centres from `measure.py rect` on B.Cu (clean edges; an unclean edge
  replaced by the land's other edge +- half the land length), P3 from `measure.py pads` on **B.Mask and B.Mask@Dirty** (the
  brief: B.Cu's right row reads ~0.4 low there): (545.17, 402.81), rows 94.6 apart on the mask photos (type 94.96).
- **Names**: printed (B.Mask silk, readable on the values photo IMG_9510): R1, R2, C1, C2, C4, C5, C6, C7, U1, U2, L3, P3
  -- **no C3** is printed and no land is left for one (a gap in the original's numbering). **U1 / U2 are not ICs**: 0804
  8-terminal chip arrays (grey, half-round terminations, unmarked), the same bodies as S304_18FPS's L1 / L2 / L4 and C's L2 /
  L5 (BK20104M121-T bead arrays on DATA0-7): 4-line filters; L3 the same kind (its 4 lines from P3 to the die's fan-out).
  **Named by role (provisional until step 4): U3** = the sensor die (no designator printed; C's U3).
- **Since 2026-12-07** (the user's order): U1 / U2 are **L1 / L2**, refs and silk text (docs/SCHEMATIC.md RP).
- **Values** (the user's red labels on IMG_9510, matched by position): R1 51R, R2 10r (body '100'), C1 2u2, C2 1n, C4 2u2,
  C5 1n, C6 2u2, C7 1n; U1 / U2 / L3 no label ('4-line filter array 0804'); P3 DF40C-24DP-0.4V(51). The three 2u2 + 1n pairs
  and R2 are C's sensor-supply circuit (U3's VCC pins 2 / 19 / 21 each through one line of R2 with 2.2 uF + 1 nF; C's R2 is
  0 R x 4, here 10 R x 4); R1's role (C has 100 R in MCLK / PCLK) in step 4.
- **Orientation**: two-terminal parts and R2 / L3 rot 0 (pad 1 at -x), U1 / U2 rot 270 (pins 1-4 the P3-side column;
  arrays have no polarity); P3 rot 270 (fp3a's numbering: pin 1 the right row's 2nd land from the top; pin 7 joins the GND
  strip with the right corner tabs); **U3 rot 90** (land 1 at the left end): the lands that run on into the copper under the
  die are the 1st, 18th and 20th from the left = C's GND lands 1 / 18 / 20.
- **holes.yaml**: H1 / H2 (the shutter coil's terminals, the user's numbers 4 / 3) renamed **TH1 / TH2** as on the other
  four boards (ref only); H3-H5 unchanged.
- **Step 3 fix (fx3b), TH1 / TH2** `value: TH` (B / C's value, on all five boards; was "MountingHole"). Fix build
  `--work fx3b`: readback 0, no PROBLEM lines, DRC 22 / 0 (the known bond-land clearances).

### Step 4 results: the netlist (G2, 2026-12-02, stop S2)

- **Vias (4a)**: 62 vias (one type 6.0 / 15.8; vs27, review rvv27; fixer fx4a: every via at its drill + the ring offset (+0.32, +0.81)); `decisions/vias.yaml`, all through, each with its net.
- **Readings (4b)**: two independent readers (`netlist/team1|2/`), the X-ray reader (`netlist/xray/`); one difference (C5.1 / V002 / V003 / C4.1 one piece, n3a) -> agreed = team 2; 11 numbers on 23 objects (TH1 4, TH2 3), 41 vias unnumbered.
- **Sense check (4c)**: sc27: + D = C; all 11 numbers supported; mating map = the table's columns; lands 18 / 20 run on under the die (question 3); P3.22 = D's +2V8; MCLK used (R1 51R).
- **Nets**: `decisions/nets.yaml` 38 nets from `netlist/names_*.yaml` (names settled at S2; "INFERRED JOIN" marks a join made by an S2 answer).
- **Layer trial**: lt304: 4 layers (the X-ray's plane holding two strips from TH1 and V001 = In1 as drawn).
- **S2 answers** (2026-12-02; docs/SENSORS.md "Stop S2: the user's answers"): 1a: FLAG- / FLAG+ at P3 (P3.22 stays +2V8, D's rail); 3a: U3.18 / U3.20 on GND under the die (inferred); TH1 / TH2 already as C; 8a: 4 copper layers.

- **Routing (G3, stops S3a / S3b, 2026-12-02; docs/SENSORS.md "G3 S3a / S3b results")**: classes 0.09 / 0.11 / 0.14 mm, own 0.19 mm (+2V8 link); outer F.Cu 19 / B.Cu 42 (t3a27, incl. the supposed joins from lands 1 / 18 / 20 under the die; review r3a27: 2 wrong, fixed by f3a27); inner In1 3 (x01 FLAG- w 6, x02 +2V8 w 14, FLAG+ on the X-ray's third strip) / In2 7 (t3b27); the original's via rings are trimmed beside other copper (the fab's) -- drawn round, the DRC spots for step 8; left for step 6: the pours, the +2V8 comb, the GND piece, the islands; review page `output/sensor/S304 Nano 27FPS/pcb review/index.html` (build s3b).
- **Pours (G3, stop S3c, 2026-12-02; docs/SENSORS.md "G3 S3c results")**: drafter d3c27 (also the user's S3b comment: the L3 -> P3 bus turns chamfered 45 deg), review r3c27 (2 wrong, fixed by f3c27: TB003's straight leg at C7.2, the wide-track lands' teardrops; the In1 P3-left column not cleared: the raw X-ray shows plane between the rings); teardrops via 3 x 9, lands 2.5 x 7, none at P3; 13 pour rules; F pour + supposed pour under the die, B pour, +2V8 comb, GND piece, 3 no-net islands, In1 plane + the P3 via-column keep-out; DRC 0 unconnected, 71 clearance (trimmed via rings, land corners) + 3 isolated no-net islands (step 8); review page `output/sensor/S304 Nano 27FPS/pcb review/index.html` (build s3c).
### Step 7 results: mask and silk (G4 S4a, 2026-12-03, stop S4a)

Drafter d4a27, reviewer r4a27, fixer f4a27 (`reviews/step7_draft_*.md`, `step7_review1_r4a27.md`, `step7_fix_f4a27.md`); docs/SENSORS.md "G4 S4a results". The fab's mask shift (`frame.yaml fab_shift`) is measured, not drawn; vias tented on both faces (`via_tent: both`).

- **Mask** (edge at the 50 % saturation point, D's rule for this fab): board default 1.82 (arrays); 0402 2.28, R1
  2.19, P3 1.44, TH1 / TH2 2.35, H3-H5 / U3 0; **openings trimmed round tented vias as on D** (`board.yaml
  mask_via_trim: {B: 7.56}`: C1.1, P3.11, P3.13, P3.24, a P3.MP, a sliver of P3.9). F: the bond-land window GMT01
  (x 231.8-448.8, y 263.3-283.2; the die is on: nothing under it drawn). All 62 vias tented; no B window.
- **Silk**: 12 designators (21.0 / 5.25; U1 4.23; C4 its own 18.9 / 4.72; "C6" prints like "C8"), "PCB5103",
  "REV1", "QVGA".
- **Fab marks** on B.Fab: "XY-M4", the triangle, the dot, 94V-0, UL, 2432 (as D).
- Known differences: the original clips its silk round tented vias (a step-9 fab note).
- Build `--work s4a`: readback 0; DRC 287, 0 unconnected: 71 clearance + 3 isolated islands (step 8; the via rings'
  flats: the user's G4 5b), 199 solder_mask_bridge, 14 text_height.

### Step 8 results: DRC to zero, 3D models (G4 S4b, 2026-12-03, stop S4b)

Drafter d8w27 (x < 450) / d8e27, reviewer r8s27, W1 applied by the orchestrator; re-review rr8 W1 applied (`reviews/step8_*.md`); the 3D models by m8s (`pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`); docs/SENSORS.md "G4 S4b, step 8a" and "G4 S4b results". The raw X-ray is the inner layers' photo (`inputs.yaml XRayRaw`, the user's request).

- **8a**: clearance 0.1 mm + `rules/step8.yaml clear_U3_lands` 3.8 (U3's lands and fan traces), edge 7.8,
  hole-to-hole 12.0, text 18.5 / 4.2, MW1; EXF01-03 the no-net islands ZB06-ZB08.
- **8b**: **ring flats exactly as D** (the user's 5b) on 49 via layers: `dia_layers` + a pad zone (d 15.8) per via
  layer (`zones/rings_w.yaml` / `rings_e.yaml`) with its own clearance rule at the photo's gap (`rules/rings_w.yaml`
  / `rings_e.yaml`); the array lands at their photo size (`ARRAY0804_8P_Nano_PCB5070_REV_8` 10.0 x 21.55; `mask_expansion` 1.82 ->
  2.0 keeps the openings); C4's own land type (roundrect r 3.2); P3-field B.Cu tracks onto the photo (<= 0.65); the
  In1 FLAG+ run moved (>= 7.6 from holes); supposed inner pads smaller (V029 / V030 / V035 / V037 In2, V047 / V049
  In1); TH1 / TH2 In1 pads; P3.9's mask items gone (V035's flat). The orchestrator: min via 9.9 / annular 1.9 (V011's
  F.Cu flat d 10.0), **hole clearance 6.3** (the original's outer copper at 6.38: 7.5 does not fit this board),
  `clear_P3MP_ARESET_N` 3.8 (the photo 3.80).
- **Review** r8s27: 1 wrong, 2 doubtful (B.Cu flats: 447 rays on 27 vias, mean -0.02) -- W1 C1 / C2 / C5-C7 like C4:
  applied; re-review rr8 W1: their round corners pulled the pour off the photo -> square corners for those five
  (`SMD0402_P36_N`, 21.9 across), C4 keeps its roundrect (its corner clears CAM_VCC21 as the photo); D2 two F flats
  within the mask's noise (kept); D1 the die model (a question for the user; the user 2026-12-10: "use as is": kept as placed, no variant).
- **3D**: U3 C's 23-wire 0.24 mm die, every stitch on its land, the die ~8 mil left of the photo's (D1), the
  shutter, P3, U1 / U2 / L3 Taiyo Yuden arrays, R2 KiCad's array, the 0402s.
- Shared build `output/sensor/S304 Nano 27FPS`: readback 0; DRC 0 / 0, 3 islands excluded.

## Status

| Step | State |
|---|---|
| 1 inputs, frame, registrations | drafted (r12s27), reviewed (rv12s27), fixed |
| 2 outline, holes | drafted (r12s27), reviewed (rv12s27), fixed |
| 3 parts | drafted (p3s27), reviewed (rv3s27), fixed (fx3b: TH value); stop S1b 2026-12-02 |
| 4 netlist | vias (4a), readings (4b), sense check, nets.yaml, layer trial (4c); stop S2 2026-12-02; S2 answers applied (names, joins, 4 layers) |
| 5 routing | **outer done** (S3a: drafted, reviewed, fixed), **inner drafted** (S3b, no review by the user's choice); stop S3a / S3b 2026-12-02; **inner re-drawn by the user in KiCad 2026-12-03 / imported 2026-12-04** (`tracks/In1.Cu|In2.Cu/user.yaml`, power nets kept thin as placeholders: the user's a; innercheck: every number joined, 0 extra; docs/SENSORS.md "After S5") |
| 6 pours | **done** (S3c: drafted, reviewed, fixed; DRC unconnected 0); stop S3c 2026-12-02, the user's S3c questions open |
| 7 silk, mask | **done** (S4a: drafted, reviewed, fixed); stop S4a 2026-12-03 |
| 8 DRC, 3D | **done** (S4b: 8a rules, drafted, reviewed, fixed; DRC 0 / 0; 3D models); stop S4b 2026-12-03, the user's review in KiCad |
| 9 fab files | **done** (2026-12-03, stop S5; docs/SENSORS.md "G5 results"): 1.0 mm, blue / white, ENIG; three sets x 4 finishes; drafters v9zw / v9ze / v9zz (PCBWay 4-mil rings at the flats, bond lands 5.43); H3-H5 as hole + SMD lands (G5 tool fix); DRC 0 / 0, gerbcheck equal; die model on the photo's die; **redone 2026-12-04** after the user's inner tracks: FLAG+ TJ003 (In1, w 6) jogged west past the via column in both copies (holes 6.30 -> 7.92 JLCPCB / 7.05 PCBWay; V042 pad 3.94 -> 4.03); the old JLCPCB TJ003 entry replaced; DRC 0 / 0 all three sets |
