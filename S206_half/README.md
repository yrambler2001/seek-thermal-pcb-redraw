# Board S206_half (PCB1830 REV2) -- redrawn from its photos, every element decided by the agent

One of the five sensor boards: shared inputs, the user's decisions, the method and the stops are in `../SENSORS.md`;
the principle, conventions, decision-file fields and tools in `../README.md`, the agents' rules in `../DRAFTING.md`.
Main board A; a split of board B (SENSORS.md).

## Inputs

- Aligned photos `../aligned_sensors/S206_half/` (6720 x 5888 px, registered to the sensor side's no-shutter photo):
  F.Cu / F.Mask = 3_Top_No_Shutter (copper seen through the thin mask; no sanded sensor-side photo), F.Mask@Shutter =
  2_Top; B.Cu = 5_Bottom_No_Components_Sanded, B.Mask = 4_Bottom_No_Components, B.Mask@Parts = 1_Bottom (bottom_flipped,
  top view). No inner-layer photos.
- Unmasked stacks (the board with the mat around it, no convex cut) on the same canvas: F.Mask@Unmasked,
  F.Mask@ShutterUnmasked, B.Cu@Unmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked (`tools/sensor_inputs.py S206_half
  unmasked`).
- The user's photos: numbers IMG_9527 -> `B.Numbers` (warped, 163 matched patches, mirrored map, residual mean 21 um);
  values IMG_9517 read by eye in step 3 (`work/S206_half/inputs/src/`).
- X-ray: x_8055582098... -> `XRay` (of 4: the sharpest square-on whole-board view; 44 via barrels, mirrored map, mean
  17 um). The two faces are offset by ~0.28 mm in x in the X-ray (oblique beam): it is registered on the board's
  mid-plane (via barrels).
- Registration fields (frame.yaml): `canvas` (the photos' shear) on the sensor-side photos, the X-ray and the unmasked
  photos; `canvas_B` (`canvas` + the faces' artwork offset) on B.Cu, B.Mask, B.Mask@Parts, B.Numbers.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s206h, 2026-12-01; review rv12s206h, fixed 2026-12-02)

- **Scale from P3's 0.4 mm pitch (y)**: 320.705 +- 0.08 px/mm (B.Mask 320.69, B.Cu 320.80; 12 inner lands per column).
  The scan's estimate 320.85 (mean of the other boards) differs by 0.045 %: the pitch wins. **P3 has 2 x 14 = 28
  lands** (step 3 decides the part). P3's row spacing 778 px = 2.43 mm.
- x scale: the 8-pin part's 0.8 mm rows give -0.095 %, inside that row's method spread (0.25 %): no x / y difference.
- Die bond fingers: 18 at 0.2327 mm (9.16 mil; not B's 0.229).
- **Review rv12s206h** (`reviews/step12_review_rv12s206h.md`): P3's y scale, the X-ray choice, bottom / right edges ok;
  the shear, BR corner, H1 / H2 and the faces' offset fixed (below, 2026-12-02).
- **Shear** (review finding 1): vertical lines lean against the horizontal ones, more on the right -> frame.yaml field
  `canvas`: dx = -0.85 v - 5.47 u v (per 1000 mil; -0.85 at the left edge, -4.7 at P3; from 11 vertical edges); rotation
  -0.0264 deg from 14 horizontal trace edges.
- **Faces' artwork offset**: component-side rings - sensor-side rings (+0.48, +0.61) (32 vias, TH1 / TH2) -> field
  `canvas_B` for B.Cu, B.Mask, B.Mask@Parts, B.Numbers; the unmasked edge photos and the X-ray stay on `canvas`.
- **Outline 729.70 x 644.07 mil** (18.534 x 16.359 mm), straight edges parallel to the axes, **one corner radius R 78.3**
  (mean of 16 tangent fits; BR alike once the shear is in). Every edge = the mean of four unmasked photos (the sensor-side
  photos read the edge 0.4-1.3 outside, the component-side ones 0.3-1.4 inside). Tab remnants / filing (bottom x
  ~225-495, right y ~230-408, a step on the top at x ~500) not drawn. No damaged corner.
- **Holes (4)**: TH1 (116.39, 239.56) / TH2 (76.75, 553.65) = the shutter coil's lead holes, plated, hole 41.9 / pad
  61.0 (`MH_PTH_42_61`), closed gaps on both faces, the user's numbers 9 / 8; H1 (125.79, 82.52) plated, hole 63.4 / pad
  64.1 (`MH_PTH_63_64`, the pad burnt away: only the copper at the hole edge); H2 (652.26, 565.11) unplated d 65.7
  (`MH_NPTH_65.7`), copper keep-out d ~91 on all layers (step 6).
- Private build `--work r12s206h`: readback 0, DRC 1 (H1's annular width 0.35 mil vs the default 4: the pad as measured;
  step 8 / the user). board.yaml: 2 copper layers (provisional for G1), 1.6 mm (unknown, G5).

## Status

| Step | State |
|---|---|
| 1 inputs and frame | drafted (r12s206h), reviewed (rv12s206h), fixed |
| 2 outline and holes | drafted (r12s206h), reviewed (rv12s206h), fixed |
| 3 parts | - |
| 4 netlist | - |
| 5 routing | - |
| 6 pours | - |
| 7 silk and mask | - |
| 8 DRC | - |
| 9 fab files | - |
