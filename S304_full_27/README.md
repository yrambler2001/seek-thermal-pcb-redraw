# Board S304_full_27 (PCB5103 REV1) -- redrawn from its photos, every element decided by the agent

One of the five sensor boards: the shared inputs, the user's facts and decisions, the method and the stops are in
`SENSORS.md`; the principle, conventions, decision-file fields and tools in the top-level `README.md`; the agent rules in
`DRAFTING.md` (for this board every `A` in its commands and paths reads `S304_full_27`). This file holds the board's own
inputs, measurements, results and status. Main board **D**, a split of board **C** (the user, SENSORS.md).

## Inputs

`S304_full_27/inputs.yaml`. The aligned set `..\aligned_sensors\S304_full_27\` (5632 x 6464 px, every layer registered to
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
| F.Mask@Unmasked, F.Mask@ShutterUnmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked / @NoPlasticUnmasked / @DirtyUnmasked, B.Cu@Unmasked | the pipeline's unmasked stacks (tape / mat round the board), mapped by `tools\sensor_inputs.py S304_full_27 unmasked`: the edge layers |
| Edge.Cuts | B.Mask@Unmasked (background all round) |

Registration fields (`frame.yaml layers:`): `canvas` (the photos' x / y anisotropy) for the sensor-side photos, the X-rays
and the edge layers; `canvas_B` = canvas + the faces' artwork offset (-1.18, +0.75) mil for the component-side artwork
photos (B.Cu, B.Mask, B.Mask@Parts / @NoPlastic / @Dirty, B.Numbers). The design frame is the sensor-side artwork.

The user's values photo IMG_9510 (red labels: 51R, 1n, 2u2, 10r ...) stays unmapped (read by eye in step 3). The 18
X-rays are 4 poses (A 8 frames, B 1 mirrored, C 7, D 2 mirrored; frames of a pose differ only in exposure); every one is
oblique: pose C the least (faces 0.11 mm from the mid-plane), A the most (0.19 mm).

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s27, 2026-12-01; review rv12s27, fixes 2026-12-02)

Report `S304_full_27/reviews/step12_draft_r12s27.md` (saved by the orchestrator). Private build `--work r12s27`: readback 0,
DRC 0 / 0. Scripts `work\S304_full_27\r12s27\`, crops `work\S304_full_27\views\r12s27\`. The orchestrator's decisions on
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
- **The faces' artwork offset** (review rv12s27; SENSORS.md rule): the component-side rings / lands sit (-1.18, +0.75) mil
  from the sensor-side ones (5 holes x B.Cu / B.Mask / B.Mask@Dirty, sd 0.44 / 0.37; the review (-1.1, +0.9); 12 vias
  (-0.85, +1.67), biased by the B pads' teardrops) while the drills agree: frame.yaml `canvas_B` = canvas + that constant,
  borrowed by the component-side artwork photos; checked with view.py: the B.Cu / B.Mask rings sit on the drawn pads
  (`chk_holes_B.png`); the outline on the unmasked stacks `chk_outline_unmasked.png`.
- **Registrations** (`registration.yaml`, `tools\sensor_inputs.py S304_full_27 warp`): B.Numbers 26 points, mean / max 42
  / 96 um (the phone lens's barrel distortion; a radial term would give 9 / 24 um, no tool change now: decision 7);
  XRay 54 points, 9 / 25 um; XRay@A 54 points, 18 / 47 um. Overlays `ovl_numbers.jpg`, `ovl_xray_bcu.jpg`,
  `ovl_xray_fcu.jpg`, `ovl_xrayA_bcu.jpg`; drawing checks `chk_holes.png`, `chk_outline.png` (view.py, both faces).
- `board.yaml`: copper_layers 2 (provisional for G1; G2 proposes 4 or 6), thickness 1.6 mm (unknown: G5).

## Status

| Step | State |
|---|---|
| 1 inputs, frame, registrations | drafted (r12s27), reviewed (rv12s27), fixed |
| 2 outline, holes | drafted (r12s27), reviewed (rv12s27), fixed |
| 3 parts | - |
| 4 netlist | - |
| 5 routing | - |
| 6 pours | - |
| 7 silk, mask | - |
| 8 DRC, 3D | - |
| 9 fab files | - |
