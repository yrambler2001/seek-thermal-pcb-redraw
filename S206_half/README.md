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
- **Faces' artwork offset**: component-side rings - sensor-side rings (+0.48, +0.61) (32 vias, TH1 / TH2) -> field
  `canvas_B` (= `canvas` + that constant) for B.Cu, B.Mask, B.Mask@Parts, B.Numbers; the unmasked edge photos and the
  X-ray stay on `canvas`.
- **Outline 730.31 x 646.20 mil** (18.550 x 16.413 mm), the user's S1a 1a: one rounded rectangle on the BOARD (laminate)
  edge, **one corner radius R 78.5**. Sides from the unmasked photos' board ends (sensor side: the mask runs to the
  edge; component side: the bare laminate band beyond its mask edge): left / right agree within 0.5, the bottom 1.7
  apart (taken: the median of the board readings); B.Mask@Unmasked (yellow backing) and the X-ray (its board ends 10-12
  mil inside) not usable. Tab remnant on the left (y ~255-385, +10-11), filed recesses at the bottom / right: not drawn.
- **Holes (4)**: TH1 (116.84, 240.96) / TH2 (77.30, 555.05) = the shutter coil's lead holes, plated, hole 41.9 / pad
  61.0 (`MH_PTH_42_61`), closed gaps on both faces, the user's numbers 9 / 8; H1 (126.22, 84.18) plated, hole 58.9 (the
  wall) / pad 64.1 (`MH_PTH_59_64`); H2 (652.55, 566.43) unplated d 65.7 (`MH_NPTH_65.7`), copper keep-out d ~91 on all
  layers (step 6).
- Private build `--work r12s206h`: readback 0, DRC 1 (H1's annular width 2.6 mil vs KiCad's default 4: the pad as
  measured, the user's 2a; step 8). board.yaml: 2 copper layers (provisional for G1), 1.6 mm (unknown, G5).

## Status

| Step | State |
|---|---|
| 1 inputs and frame | drafted (r12s206h), reviewed (rv12s206h, rr12b), fixed |
| 2 outline and holes | drafted (r12s206h), reviewed (rv12s206h, rr12b), fixed |
| 3 parts | - |
| 4 netlist | - |
| 5 routing | - |
| 6 pours | - |
| 7 silk and mask | - |
| 8 DRC | - |
| 9 fab files | - |
