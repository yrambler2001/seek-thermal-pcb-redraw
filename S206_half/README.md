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
- Every photo layer borrows the x-scale field `canvas` (frame.yaml).

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s206h, 2026-12-01; review pending)

- **Scale from P3's 0.4 mm pitch (y)**: 320.705 +- 0.08 px/mm (B.Mask 320.69, B.Cu 320.80; 12 inner lands per column).
  The scan's estimate 320.85 (mean of the other boards) differs by 0.045 %: the pitch wins. **P3 has 2 x 14 = 28
  lands** (step 3 decides the part). P3's row spacing 778 px = 2.43 mm.
- **x scale separately** (orchestrator's rule): the 8-pin part's 0.8 mm land rows along x give 320.40 +- 0.15 px/mm,
  -0.095 % from y (1.8 sigma; rests on the 0.8 mm pitch) -> linear field `canvas` (dx = -0.95 x / 1000).
- Rotation +0.025 deg (the four long copper-pour edges on four photos). Die bond fingers: 18 at 0.2327 mm (9.16 mil;
  not B's 0.229).
- **Outline 730.83 x 644.73 mil** (18.563 x 16.376 mm), straight edges parallel to the axes; TL / TR / BL one R 77.6,
  BR R 89.3 (larger on every photo); checked on the unmasked photos. Tab remnants (shallow recesses at the bottom
  x ~223-511 and right y ~230-408, a dip at the top) not drawn: the straight design edge (question 2). No damaged
  corner.
- **Holes (4, no NPTH)**: TH1 (116.46, 239.52) / TH2 (76.72, 553.65) = the shutter coil's lead holes, plated, hole
  41.9 / pad 61.0 (`MH_PTH_42_61`), closed gaps on both faces, the user's numbers 9 / 8; H1 (126.46, 83.10) / H2
  (651.73, 564.40) = plated holes in the two burnt corners (soldered lugs removed), hole 65.0 / pad 84 (`MH_PTH_65_84`),
  doubtful (question 1).
- Private build `--work r12s206h`: readback 0, DRC 0 / 0. board.yaml: 2 copper layers (provisional for G1), 1.6 mm
  (unknown, G5).

## Status

| Step | State |
|---|---|
| 1 inputs and frame | drafted (r12s206h), review pending |
| 2 outline and holes | drafted (r12s206h), review pending |
| 3 parts | - |
| 4 netlist | - |
| 5 routing | - |
| 6 pours | - |
| 7 silk and mask | - |
| 8 DRC | - |
| 9 fab files | - |
