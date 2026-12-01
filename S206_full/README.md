# Board S206_full (PCB2435 REV3) -- redrawn from its photos, every element decided by the agent

Shared inputs, the user's facts and decisions, the method and the stops of the five sensor boards: `SENSORS.md`. The
principle, conventions, decision-file fields, tools and the process checklist: the top-level `README.md`; the agent
rules: `DRAFTING.md` (for this board every `A` in its commands and paths reads `S206_full`). Main board A; a split of
board B (SENSORS.md). This file holds the board's own inputs, measurements, results and status.

## Inputs

`S206_full/inputs.yaml`. The aligned microscope set `..\aligned_sensors\S206_full\` (6848 x 5760 px, every layer
registered to the sensor side's no-shutter photo = the canvas; the component side from `bottom_flipped\`, top view).

| Layer | Photo |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (sensor side; copper seen through the thin mask; no sanded sensor-side photo) |
| F.Mask@Shutter | 2_Top (the coil shutter on) |
| B.Cu | 5_Bottom_No_Components_Sanded |
| B.Mask / B.Mask@Parts | 4_Bottom_No_Components / 1_Bottom (parts on) |
| B.Numbers | the user's numbers photo IMG_9523, warped (`registration.yaml`; homography, ~26 um mean left: the phone lens) |
| XRay / XRay@2 | X-ray 8dbe161e... (seen from the component side, the sharper) / 499deeb4... (from the sensor side, the other oblique view: a depth cue for G2), warped (~7 um mean) |
| *@Unmasked (5) | the pipeline's unmasked stacks (`out_sensors/work/*_straight.jpg`) mapped onto the canvas by `tools/sensor_inputs.py S206_full unmasked` (`registration.yaml` `unmasked:`): the true board edge with the mat / tape beyond it (the aligned photos end in the pipeline's convex cut, which runs inside the board at the corners). Edge.Cuts photo: B.Mask@Unmasked |

Every photo layer borrows the frame's linear registration field `canvas` (`registration: canvas`): the canvas reads x 0.33 % larger than y. The user's values photo IMG_9518 (red labels) is read by eye (`work/S206_full/inputs/src/`).

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s206f, 2026-12-01; review pending)

Private build `--work r12s206f`: readback 0, DRC 0 / 0. Scratch `work\S206_full\r12s206f\`, crops `work\S206_full\views\r12s206f\`.
- **P3 has 2 x 14 lands at 0.4 mm** (28 contacts on the fitted part, B.Mask@Parts), not the 2 x 12 of the user's
  DF40C-24 reference: for step 3 / the user. Rows 790 px = 96.8 mil apart (centres).
- **Scale 321.22 px/mm from P3's pitch** (inner 24 lands: B.Cu 321.16 +- 0.12, B.Mask 321.28 +- 0.10); the scan's
  320.56 is 0.21 % lower (0.37 % in y, the axis the pitch measures): the pitch wins. Bond fingers 18 at 0.2295 mm
  (B's U3 0.2293). TH1 -> TH2 (the shutter pins) 8.047 mm (B: 8.0455).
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
  the pour, no ring of their own (pad = the component side's gold annulus = its mask opening), no user number. TH1
  (117.92, 239.36) / TH2 (78.73, 553.76) hole 40.7 / pad 60.5 in closed clearances (d ~78 on B.Cu): the shutter coil's terminal pins (its leads end on the frame's posts over
  them); the user's numbers 11 / 10.
- **The faces' artwork offset** (2026-12-02, the orchestrator's rule after review rv12s206f): the component side's
  rings sit (+0.805, +0.407) mil from the sensor side's while the drills coincide: the mean B - F ring centre over 13
  vias + TH1 / TH2 (15 pairs, sd 0.22 / 0.18; rv12s206f (+0.75, +0.46); a linear term not needed). frame.yaml
  `canvas_B` = canvas + that constant, borrowed by B.Cu, B.Mask, B.Mask@Parts, B.Numbers; the edge layers and the
  X-rays stay on `canvas`. The design stays in the F artwork frame (holes at the F ring centres). Check: B - F ring
  centres in board units now (+0.002, -0.000); the drawn TH1 / TH2 pads sit on the rings on F.Cu, B.Cu and B.Mask
  (check_canvas_B_rings.jpg). Rebuild: readback 0, DRC 0 / 0. The review's other verdicts: frame, outline, holes and
  both X-rays ok; 321.22 stays (the user: P3's 4 corner lands may be GND tabs, the inner 24 the contacts).
- Check with the field (view.py, both faces): the outline on the board's edge at all four corners
  (check_field_corners.jpg: B.Mask@Unmasked / F.Mask@ShutterUnmasked), drills on the hole edges and pads on the rings /
  annuli (check_field_holes.jpg: B.Cu / F.Cu); measure.py circle: H1 F.Cu (483.54, 97.96) d 91.0, H3 F / B (560.23,
  545.01) / (559.97, 544.75) d 60.2 / 60.8, TH1 / TH2 B.Cu hole d 40.9 / 40.8, ring d 60.5 / 60.4.
- The orchestrator's decisions (2026-12-01): sides straight, one radius, H2 oval, P3's 28 lands -> step 3 and the
  user, the scale field now, TH1 / TH2 kept. Open for the user (step 3): P3 = 28 lands, not the DF40C-24 reference.
  Crops: `work\S206_full\views\r12s206f\` (q_*, ov_corners, check_field_*, reg_*).

## Status

| Step | State |
|---|---|
| 1 inputs, frame, registrations | drafted (r12s206f), review pending |
| 2 outline, holes | drafted (r12s206f), review pending |
| 3 parts | - |
| 4 netlist (G2) | - |
| 5 routing (G3) | - |
| 6 pours (G3) | - |
| 7 silk, mask (G4) | - |
| 8 DRC, 3D (G4) | - |
| 9 fab files (G5) | - |
