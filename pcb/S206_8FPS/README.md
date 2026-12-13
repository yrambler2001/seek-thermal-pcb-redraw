# Board S206_8FPS (PCB1830 REV2) -- redrawn from its photos, every element decided by the agent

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

One of the five sensor boards: shared inputs, the user's decisions, the method and the stops are in `../../docs/SENSORS.md`;
the principle, conventions, decision-file fields and tools in `../../docs/METHOD.md`, the agents' rules in `../../docs/DRAFTING.md`.
Main board Mosaic; a split of board Compact (docs/SENSORS.md).

## Inputs

- Aligned photos `../aligned_sensors/S206_half/` (6720 x 5888 px, registered to the sensor side's no-shutter photo):
  F.Cu / F.Mask = 3_Top_No_Shutter (copper seen through the thin mask; no sanded sensor-side photo), F.Mask@Shutter =
  2_Top; B.Cu = 5_Bottom_No_Components_Sanded, B.Mask = 4_Bottom_No_Components, B.Mask@Parts = 1_Bottom (bottom_flipped,
  top view). No inner-layer photos.
- Unmasked stacks (the board with the mat around it, no convex cut) on the same canvas: F.Mask@Unmasked,
  F.Mask@ShutterUnmasked, B.Cu@Unmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked (`tools/sensor_inputs.py S206_8FPS
  unmasked`).
- The user's photos: numbers IMG_9527 -> `B.Numbers` (warped, 163 matched patches, mirrored map, residual mean 21 um);
  values IMG_9517 read by eye in step 3 (`work/S206_8FPS/inputs/src/`).
- X-ray: x_8055582098... -> `XRay` (of 4: the sharpest square-on whole-board view; 44 via barrels, mirrored map, mean
  17 um). The two faces are offset by ~0.28 mm in x in the X-ray (oblique beam): it is registered on the board's
  mid-plane (via barrels).
- The user's screenshot `work/S206_8FPS/inputs/src/user_screenshot_under_epoxy_20261202.png` (2026-12-02, 258 x 256
  px, ~3.85 mil/px; not in git): a 206 half board's component side (not mirrored) without the potting -- X1's four
  lands bare, the traces and vias under the potting -- a flex over the middle band (R1 hidden); probably another
  unit. Not registered in inputs.yaml (step 3, fx3c: a rough affine fit on 9 vias, `work/S206_8FPS/fx3c/fit.json`).
- Registration fields (frame.yaml): `canvas` (the photos' shear) on the sensor-side photos, the X-ray and the unmasked
  photos; `canvas_B` (`canvas` + the faces' artwork offset) on B.Cu, B.Mask, B.Mask@Parts, B.Numbers.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s206h, 2026-12-01; reviews rv12s206h / rr12b, fixed 2026-12-02)

- **Scale from P3's 0.4 mm pitch (y)**: 320.705 +- 0.08 px/mm (B.Mask 320.69, B.Cu 320.80; 12 inner lands per column).
  The scan's estimate 320.85 (mean of the other boards) differs by 0.045 %: the pitch wins. **P3 has 2 x 14 = 28
  lands** (step 3 decides the part). P3's row spacing 778 px = 2.43 mm.
- **The field `canvas`** (re-review rr12b, 2026-12-02): ONE least-squares fit of the vertical lines (11 edges), the
  horizontal lines (14 trace edges), the flash's 0.8 mm rows along x and P3's 0.4 mm along y: rotation -0.0264 deg,
  dx = +1.915 u - 0.859 v - 5.435 u v (per 1000 mil), dy = 0; in the drawn frame the flash rows read 31.45-31.53 mil
  (-0.16..+0.10 %), P3 15.747 / 15.753 (-0.005 / +0.03 %), the line residuals <= 1.3e-3.
- Die bond fingers: 18 at 0.2327 mm (9.16 mil; not B's 0.229).
- **Reviews**: rv12s206h (`reviews/step12_review_rv12s206h.md`: P3's scale, the X-ray choice ok; the shear, BR corner,
  H1 / H2, the faces' offset fixed) and the re-review rr12b (`reviews/step12_rereview_rr12b.md`: the shear and `canvas_B`
  ok; the joint field fit, the outline on the board edge, H1's hole, H2's centre fixed), 2026-12-02.
- **Faces' artwork offset**: component-side rings - sensor-side rings (+0.48, +0.61) (32 vias, TH2 / TH1) -> field
  `canvas_B` (= `canvas` + that constant) for B.Cu, B.Mask, B.Mask@Parts, B.Numbers; the unmasked edge photos and the
  X-ray stay on `canvas`.
- **Outline 730.31 x 646.20 mil** (18.550 x 16.413 mm), the user's S1a 1a: one rounded rectangle on the BOARD (laminate)
  edge, **one corner radius R 78.5**. Sides from the unmasked photos' board ends (sensor side: the mask runs to the
  edge; component side: the bare laminate band beyond its mask edge): left / right agree within 0.5, the bottom 1.7
  apart (taken: the median of the board readings); B.Mask@Unmasked (yellow backing) and the X-ray (its board ends 10-12
  mil inside) not usable. Tab remnant on the left (y ~255-385, +10-11), filed recesses at the bottom / right: not drawn.
- **Holes (4)**: TH2 (116.84, 240.96) / TH1 (77.30, 555.05) = the shutter coil's lead holes, plated, hole 41.9 / pad
  61.0 (`MH_PTH_42_61`), closed gaps on both faces, the user's numbers 9 / 8; H1 (126.22, 84.18) plated, hole 58.9 (the
  wall) / pad 64.1 (`MH_PTH_59_64`); H2 (652.55, 566.43) unplated d 65.7 (`MH_NPTH_65.7`), copper keep-out d ~91 on all
  layers (step 6).
- Private build `--work r12s206h`: readback 0, DRC 1 (H1's annular width 2.6 mil vs KiCad's default 4: the pad as
  measured, the user's 2a; step 8). board.yaml: 2 copper layers (provisional for G1), 1.6 mm (unknown, G5).

### Step 3 draft: parts (agent p3s206h, 2026-12-02; not yet reviewed)

- **29 parts** in `decisions/parts/bottom.yaml` (28, component side) and `top.yaml` (the die), all on the shared land
  types (`pcb/sensors_common/footprints/`; no board-own type: every land within ~0.5 mil per edge of its type, the local
  threshold reading the lands 0.2-0.5 small per edge). Centres measured on B.Cu / F.Cu (`work/S206_8FPS/p3s206h/sides2.py`:
  free land sides only, point-symmetric pairs; `ed.py` = measure.py edges where traces / pours leave few free sides).
- **Names**: the silk designators (B.Mask, read mirrored): P3, U2, U3 (the flash), U4, TP1, R1-R3, R5-R7, C1-C10, C13.
  The left column reads C1, C2, C5, C4, C7, C6 from the top; the top-right group U2, R5, C3 and C8 (its label half under
  a via). **By role (provisional until step 4)**: U5 = the sensor die (B's / C's U3; U3 is printed on the flash), X1 =
  the oscillator can and C11 = the fitted 0402 above it (both under the potting, no designator visible).
- **Values** (IMG_9517): C1 / C4 / C6 / C3 / C8 / C10 2u2, C2 / C5 / C7 / C9 1n, C13 100n, R5 / R6 / R7 22k, R3 100r
  (4-array), R2 10r (4-array, = B's R2); U2 LP5907SNX-2.8 (= B's U1), U3 blank top (MX25L3233F by S304_9FPS's marking),
  U4 SC-70-5 'AG' (unidentified), P3 DF40C-24DP-0.4V(51). The six-cap column's labels alternate above / below the row and
  two sit between parts: decided with the bodies (2u2 darker grey-brown, 1n light beige): pairs C1 / C2, C4 / C5, C6 / C7
  = B's 2u2 + 1n filter pairs.
- **Pin 1**: P3 right row top (fp3a); U3 top-left (the silk dot); U4 top-left (fp3b); U2 rot 0 from the copper (the land
  joined to the thermal pad and the pour = GND pin 2, R5 + via = EN pin 3, C8 = OUT pin 1); the die rot 180 (die right of
  its fingers, B's order turned: land 1 at the bottom); X1 by the type's convention only.
- **Under the potting** (no photo shows the lands; X-ray x_8055 registered on the mid-plane, B-face parallax (-4.25, +0.8)
  measured in it on the flash, R3, C3 and a B trace): **X1 (363.03, 131.83)** +-~0.8 from the lands' outer box (the lid
  hides the inner edges); S304_9FPS's can (363.08, 128.85) plus the boards' offset at U2 / U3 / U4 (+0.2..+0.9, +2.9..+3.1)
  agrees within 1 mil. **C11 (366.15, 59.13)** a fitted 0402 (one bright bar), value unknown (S304_9FPS's: the user's
  100n). **R1 (365.39, 201.00)** an 0402 land pair under the printed 'R1' below the potting, marked DNP provisionally
  (S304_9FPS's pair is empty; the X-ray cannot tell). The second X-ray x_6b42 (other side, unregistered) confirms the y
  spacings within 0.8; its x components (2.6-4.7 off) are not used.
- Open points: R1 fitted or not, C11's value, X1's pin 1 / part, U4's function; S304_9FPS's drafter places the same can.
- **X1 since 2026-12-10** (the user's word): 16 MHz, the sensor runs at 8 FPS; order code
  ECS-2520MV-160-BN-TR (ECS Inc., the designer's choice; schematic/reviews/x1_data.md).
- Private build `--work p3s206h`: readback 0 differences, no PROBLEM lines; DRC 1 = H1's annular width (the user's 2a, step
  8). Check PNGs `work/S206_8FPS/views/p3s206h/m_*.png`.
- **Step 3 fix (fx3b), R3** (the 100r array; review rv3s206h finding 1): on the board-own
  `decisions/footprints/RARRAY4_0804_END_L18.3.yaml`: lands 18.3 long at a 40.9 pitch (measure.py edges on B.Cu: inner
  ends 481.91 / 504.34, the free outer ends 463.2 / 522.7 / 522.6 and a 4th ~462.4 on a trace taper); the shared
  END_L17.9 misses the outer ends by 1.0-1.9, END_L21.1 by 1.9-2.5; rows as END_L21.1 (within 0.3); centre unchanged.
  Check PNG `work/S206_8FPS/views/fx3b/chk_R3_BCu.png`.
- **Step 3 fix (fx3b), TH2 / TH1** `value: TH` (B / C's value, on all five boards; was "shutter coil lead").
- Fix build `--work fx3b`: readback 0, no PROBLEM lines, DRC 1 / 0 (H1's annular ring).
- **Step 3 fix (fx3c), C11** `value: 100n` (the user's S1b answer 2a: as S304_9FPS's C11, provisional); R1 stays
  `dnp` (2a; hidden under the flex in the user's screenshot).
- **Step 3 (fx3c), the user's screenshot** (Inputs above) mirrored and fitted affine on 9 vias outside the potting
  (rms 0.65 mil; a similarity fit leaves 2.75: the photo is ~1 % anisotropic, 1.2 deg shear); its three vias under the potting sit
  within 0.2-2.3 mil of the X-ray's (300.5, 124) / (371.4, 145.7) / (413.7, 59.4). X1's four lands bare, centres =
  the drawing + (2.4..3.2, 0.1..1.5) mil (under one pixel), 71.0 x 47.2 apart (the type 71.0 x 47.0): not moved. At
  C11's place a 42 x 16 mil light bar over the gap and C11.2 (centre (374.3, 58.9)), C11.1's spot dim: possibly a
  part body on that unit (the user reads no parts; undecidable at ~3.85 mil/px); the traces leave C11 at the drawn
  land centres. Traces / vias seen (step 4): C11.1 - X1.1 and C11.2 - X1.2 (diagonals), C11.2 - via (413.3, 59.6),
  X1.1 - X1.4 (vertical), X1.4 - via (300.7, 124.7), X1.3 - via (372.8, 145.7) and on down-left under the flex
  (toward R1.1); the X-ray shows the diagonals and the path toward R1.1 faintly too. Crops `work/S206_8FPS/views/fx3c/pot_compare_shot_xray.png`,
  `shot_whole_lands.png`.
- **Step 3 (fx3c), X1 / C11 fitted on our unit** (the user, from the X-ray: "screenshot is same as xray, except on
  screenshot there is no components"): both stay fitted; a note line on each.
- Fix build `--work fx3c`: readback 0, no PROBLEM lines, DRC 1 / 0 (H1's annular ring).

### Step 4 results: the netlist (G2, 2026-12-02, stop S2)

- **Vias (4a)**: 49 vias (one type 7.9 / 17.4; vs206h, review rvv206h: nothing wrong; the three under the potting from F rings, matching the user's screenshot); `decisions/vias.yaml`, all through, each with its net.
- **Readings (4b)**: two independent readers (`netlist/team1|2/`), the X-ray reader (`netlist/xray/`); 4 differences (V004's spoke; V016 -> R3.4 / U3.5, V021 -> R3.2 / R6.1), n3a: team 1 -> agreed = team 1; 13 numbers on 45 objects (TH2 9, TH1 8), 6 vias unnumbered (3 under the potting).
- **Sense check (4c)**: sc206: + A = B; all 12 numbered joins supported; X1's supply group (C11.1, X1.1, X1.4, V006) reaches nothing (question 4); land 15 open (question 3); the flash selected from reset (U4.2 on GND, odd; the user's S3c 2a, 2026-12-03: U4.2 on CAM_FRAME); R1 unfitted leaves P3.8 (MCLK) at R1 only.
- **Nets**: `decisions/nets.yaml` 35 nets from `netlist/names_*.yaml` (names settled at S2; "INFERRED JOIN" marks a join made by an S2 answer).
- **Layer trial**: lt206: 4 layers; an X-ray band V006 -> V034 (the flash supply) closes X1's supply.
- **S2 answers** (2026-12-02; docs/SENSORS.md "Stop S2: the user's answers"): 1a: FLAG- / FLAG+, VIN, ARESET_N at P3; 2b: die lands 8-11 keep B's names; 3a: U5.15 on GND (inferred, under the die); 4b: X1 (X1.1 / X1.4 / C11.1, V006) on CAM_VCC2 by an inner join V006 -> V031 / V039 (inferred; not the X-ray band to V034); 6a: TH1 / TH2 swapped (TH1 = FLAG-'s terminal near die land 1, as B; every mention in this board's yaml files and this README swapped with it); 8a: 4 copper layers.

- **Routing (G3, stops S3a / S3b, 2026-12-02; docs/SENSORS.md "G3 S3a / S3b results")**: classes 3 / 7 / 9 mil, own 0.1 mm (F.Cu V011 - U5.16, V012 - U5.14; V031 - U5.2 is thin: the review's measurement, against the survey); outer F.Cu 15 / B.Cu 55 (t3a206h, incl. the supposed copper under the potting from the user's screenshot and the land 13 / 15 stubs; review r3a206h: 1 wrong, fixed by f3a206); inner In1 4 / In2 11 (t3b206h: FPA_EN on x02 measured through the F window, E1 V006 -> V039 for the S2 4b join); left for step 6: the pours, the die-attach pad, the keep-outs; review page `output/sensor/S206 8FPS/pcb review/index.html` (build s3b).
- **Pours (G3, stop S3c, 2026-12-02; docs/SENSORS.md "G3 S3c results")**: drafter d3c206h, review r3c206h (14 wrong, fixed by f3c206h1 / f3c206h2 / f3c206h3; W7 / W8 thin necks and W11 P3's gap known differences); teardrops via 8.5 x 13, lands 4 x 11, none at the bond lands; 10 pour rules; F ring pour + die-window keep-out + supposed die-attach pad, B pour + potting-circle keep-out, H2 keep-out, In1 plane (every GND via by an orthogonal relief: the X-ray's equalised image reads one thin layer black); EX01 the user's 6a (U5.15 unconnected, the new exclusion kind); **U4.2 on CAM_FRAME** (the user's S3c answer 2a, 2026-12-03: nets.yaml and the agreed B.Cu reading changed; fixer f3c206h4: TB056 R6.1 -> U4.2 thin, JB28 removed, ZB01's strip removed; `reviews/step6_fix_f3c206h4.md`); DRC 0 unconnected, H1 annular, land 13 / 15 stubs (step 8); review page `output/sensor/S206 8FPS/pcb review/index.html` (build s3c).
### Step 7 results: mask and silk (G4 S4a, 2026-12-03, stop S4a)

Drafter d4a206hm (mask), d4a206hs (silk), reviewer r4a206h, fixer f4a206h (`reviews/step7_draft_*.md`, `step7_review1_r4a206h.md`, `step7_fix_f4a206h.md`); docs/SENSORS.md "G4 S4a results". The fab's mask shift (`frame.yaml fab_shift`) is measured, not drawn; vias tented on both faces (`via_tent: both`).

- **Mask** (edge = the inner side of the mask's light rim; the reviewer: inner 2.43, outer 3.03): board default
  2.4; P3 `[1.45, 2.8]` along the pad's own axes; TP1 3.15; R2 / R3 / U2 / U5 0 (in windows). F: one window with 5
  masked islands as `holes:` (round V003, V009, the C round V024 / V027, the bar round V018 / V029, V037), fan edge x
  278.3 / 281.3; the 5 band vias open. B windows R3 / R2 / U2. **The potting circle: land openings only** (the user's
  G4 4a). The mask's 1.5-5 bare strip at the edge not drawn.
- **Silk**: 22 designators (rot 90 mirrored, 15.5 / 3.85; X1 / C11 hidden under the potting), "PCB1830", "REV 2",
  "206", U3's and U4's pin-1 dots.
- **Fab marks** on B.Fab: 94V-0, 1220, JK1, the triangle, the UL mark (traced on B.Mask@Parts: H1's scorch hides it on
  B.Mask).
- **H1** (the user's G4 6a note): joined to the B.Cu pour solid (JB40), as on F.Cu and In1.
- Known differences: the MP tabs' outer sides ~1.2 wider; TH1 / TH2's F openings ~1 off their pads; window corners
  square (photo r 1-3); C8 / C9 unreadable (names kept).
- Build `--work s4a`: readback 0; DRC 224, 0 unconnected (U5.15 excluded): 199 solder_mask_bridge, 22 text_height,
  H1 annular, the 2 stubs (step 8).

### Step 8 results: DRC to zero, 3D models (G4 S4b, 2026-12-03, stop S4b)

Drafter d8s206h, reviewer r8s206h, no fixer (`reviews/step8_*.md`); the 3D models by m8s (`pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`); docs/SENSORS.md "G4 S4b, step 8a" and "G4 S4b results". The raw X-ray is the inner layers' photo (`inputs.yaml XRayRaw`, the user's request).

- **8a**: clearance 0.1 mm, edge 14.2, hole-to-hole 17.5, hole clearance 7.5, text 15.0 / 3.4, MW1; `rules/step8.yaml
  ring_H1` 2.5 (H1 only: 2.60 as measured); EX01 kept (its wording updated after 8b); U5's land type `teardrops: false`.
- **8b** (d8s206h): **lands 13 / 15 at their photo length** in `SENSOR_18P_P0.233_S206_8FPS` (x 311.4 / 310.6), the stubs
  TF014 / TF015 gone; In2 FLAG+ / CAM_DATA0 moved (8.01-8.57 from holes); TH1 / TH2 In2 pads (`MH_PTH_42_61`, d 61);
  V026 `teardrop: false` (the orchestrator: the F.Cu flare KiCad fits at 0.1 mm is not on the photo; its B.Cu flare
  goes too: a known difference).
- **Review** r8s206h: 0 wrong, 0 doubtful.
- **3D**: U5 the user's 18-wire 0.233 mm die as is (stitches on the lands), the shutter, P3, U2, U3 (KiCad's WSON-8
  scaled 4 x 3), U4, X1, the arrays, the 0402s.
- Shared build `output/sensor/S206 8FPS`: readback 0; DRC 0 / 0, EX01 excluded.

## Status

| Step | State |
|---|---|
| 1 inputs and frame | drafted (r12s206h), reviewed (rv12s206h, rr12b), fixed |
| 2 outline and holes | drafted (r12s206h), reviewed (rv12s206h, rr12b), fixed |
| 3 parts | drafted (p3s206h), reviewed (rv3s206h), fixed (fx3b: R3 own END_L18.3, TH value); stop S1b 2026-12-02; fx3c: C11 100n, the user's screenshot |
| 4 netlist | vias (4a), readings (4b), sense check, nets.yaml, layer trial (4c); stop S2 2026-12-02; S2 answers applied (names, joins, 4 layers) |
| 5 routing | **outer done** (S3a: drafted, reviewed, fixed), **inner drafted** (S3b, no review by the user's choice); stop S3a / S3b 2026-12-02; **inner re-drawn by the user in KiCad 2026-12-03 / imported 2026-12-04** (`tracks/In1.Cu|In2.Cu/user.yaml`, power nets kept thin as placeholders: the user's a; innercheck: every number joined, 0 extra; docs/SENSORS.md "After S5") |
| 6 pours | **done** (S3c: drafted, reviewed, fixed; DRC unconnected 0); stop S3c 2026-12-02; the user's S3c answers 1a / 2a applied 2026-12-03 (U4.2 on CAM_FRAME) |
| 7 silk and mask | **done** (S4a: drafted, reviewed, fixed); stop S4a 2026-12-03 |
| 8 DRC | **done** (S4b: 8a rules, drafted, reviewed, fixed; DRC 0 / 0; 3D models); stop S4b 2026-12-03, the user's review in KiCad |
| 9 fab files | **done** (2026-12-03, stop S5; docs/SENSORS.md "G5 results"): 1.0 mm, green / white, ENIG; three sets x 4 finishes; bond lands 4 mil in the fab sets (the user's 3a); drafters v9sht / v9shz; DRC 0 / 0, gerbcheck equal; U4 = 74AHC1G32GW; **redone 2026-12-04** after the user's inner tracks: 3 old JLCPCB track_paths (TK001 / TK009 / TK010) taken out (they put the agent's routes back); no new nudge; DRC 0 / 0 all three sets |
