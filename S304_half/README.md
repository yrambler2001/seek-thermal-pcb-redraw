# Board S304_half (PCB1887 REV3) -- redrawn from its photos, every element decided by the agent

The five sensor boards share their inputs, the user's facts and decisions, the method and the stops: `SENSORS.md`. The
principle, conventions, decision-file fields and tools: the top-level `README.md`; the rules for drafter / reader /
reviewer agents: `DRAFTING.md` (for this board every `A` in its commands and paths reads `S304_half`). This file holds
board S304_half's inputs, measurements, decisions and status. Main board A; a split of board C (SENSORS.md). Marked "QVGA".

## Inputs

`S304_half/inputs.yaml`; the photo layers borrow the frame's `canvas` field (the x scale), the component-side artwork photos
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

The user's values photo IMG_9519 (red labels) stays unmapped (read by eye in step 3): `work/S304_half/inputs/src/`.

## Measurements and decisions so far

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s304h, 2026-12-01; review rv12s304h, fixes 2026-12-02)

- **P3 has 2 x 14 = 28 lands** at 0.4 mm (not 2 x 12; step 3 decides the part; neither Hirose DF40C(2.0) DS nor DF40C DP
  land rows fit: row spacing 2.40 mm, land ~0.97 mm long).
- **Scale y 321.21 px/mm from P3's pitch** (B.Cu 321.24 +- 0.10, B.Mask 321.19 +- 0.09; the scan 321.06, y 320.91: the
  pitch wins); bond fingers (23, along y) 0.2397 mm. **Scale x 322.37 px/mm (+0.36 %)** from the SPI flash's 8-USON land row
  at 0.8 mm (8 readings on B.Mask / B.Cu, 321.52-323.67; reviewer 322.25; the scan +0.10 %, same sense): the `canvas` field,
  dx u-coefficient 3.611; rests on the flash being a 0.8 mm 8-USON (step 3), else the scan's +0.10 %. Rotation -0.05 deg.
- **The faces' artwork offset**: the component-side copper sits (+0.68, +0.63) from the sensor side (TH1 / TH2 rings and 6
  via rings; drills agree within 0.2): `canvas_B`; the design = the sensor-side artwork. Checked: TH1 / TH2 B rings within
  0.35 of the drawn pads, F rings within 0.05.
- **Outline 724.73 x 643.68 mil (18.408 x 16.349 mm)**, straight edges parallel to the axes, **one corner R 78.74 = 2.0 mm**
  (median of 9 clean fits 76.4-80.9). Not drawn (damage / depaneling): a 1-4 mm stretch in the middle of each side leaves
  the line by 2.5-8 mil (tab remnants out on the left / top, over-filed dips on the right / bottom); the TL corner on the
  sensor side (burnt round H1) and the BR corner on 4_Bottom (chipped next to H2).
- **Holes**: H1 (TL) plated, hole 59.1, pad 64.0 (the clean B.Cu ring; F side torn), at its hole centre, no net (the d ~106
  gold ring on the parts photo = the post's eyelet flange, not design); H2 (BR) NPTH ~67 (66.9; rough wall), at its hole
  centre, no net; TH1 / TH2 the shutter coil's terminal pins, plated 42.6 / pad 60.9, **the user's numbers 14 / 15**. The
  shutter's two posts sit in H1 / H2 (heat-staked heads on the parts photo).
- Review rv12s304h (`S304_half/reviews/step12_review_rv12s304h.md`): outline, one radius, TH1 / TH2, y scale, rotation,
  X-ray ok; fixed 2026-12-02: the x field, H1 / H2, the X-ray label, canvas_B.
- Private build `--work r12s304h`: readback 0, DRC 1 / 0 (H1's annular ring 2.45 mil < KiCad's default 4: the original's, step 8). Report `S304_half/reviews/step12_draft_r12s304h.md`.

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | drafted (r12s304h), reviewed (rv12s304h), fixed 2026-12-02 |
| 2. Outline and holes | drafted (r12s304h), reviewed (rv12s304h), fixed 2026-12-02 |
| 3. Parts | - |
| 4. Netlist | - |
| 5. Routing | - |
| 6. Zones | - |
| 7. Silkscreen and mask | - |
| 8. DRC, the user's review | - |
| 9. Fab files | - |
