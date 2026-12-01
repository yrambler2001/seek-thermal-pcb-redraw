# Board S304_half (PCB1887 REV3) -- redrawn from its photos, every element decided by the agent

The five sensor boards share their inputs, the user's facts and decisions, the method and the stops: `SENSORS.md`. The
principle, conventions, decision-file fields and tools: the top-level `README.md`; the rules for drafter / reader /
reviewer agents: `DRAFTING.md` (for this board every `A` in its commands and paths reads `S304_half`). This file holds
board S304_half's inputs, measurements, decisions and status. Main board A; a split of board C (SENSORS.md). Marked "QVGA".

## Inputs

`S304_half/inputs.yaml`; every photo layer borrows the frame's `canvas` field (`registration: canvas`).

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

### Steps 1-2 draft: frame, registrations, outline, holes (agent r12s304h, 2026-12-01; review pending)

- **P3 has 2 x 14 = 28 lands** at 0.4 mm (not 2 x 12; step 3 decides the part; neither Hirose DF40C(2.0) DS nor DF40C DP
  land rows fit: row spacing 2.40 mm, land ~0.97 mm long).
- **Scale 321.21 px/mm from P3's pitch** (B.Cu 321.24 +- 0.10, B.Mask 321.19 +- 0.09; the pitch runs along y); the scan
  321.06 (x 321.22, y 320.91): the pitch wins (+0.05 %). Bond fingers (23, along y) 0.2397 mm at this scale. **No designed
  pitch along x** (the 8-lead flash's lands would give +0.8..+1.1 % at 0.8 mm: package unknown; scan +0.10 %): one uniform
  scale, the `canvas` field in place with x term 0. Rotation -0.05 deg (P3 + the four edges).
- **Outline 727.35 x 643.68 mil (18.475 x 16.349 mm)**, straight edges parallel to the axes, **one corner R 78.74 = 2.0 mm**
  (median of 9 clean fits 76.4-80.9). Not drawn (damage / depaneling): a 1-4 mm stretch in the middle of each side leaves
  the line by 2.5-8 mil (tab remnants out on the left / top, over-filed dips on the right / bottom); the TL corner on the
  sensor side (burnt round H1) and the BR corner on 4_Bottom (chipped next to H2).
- **Holes**: H1 (TL) plated, hole 57.6, ring d 66.6 on B.Cu (damaged; the parts photo shows a gold ring to d 106: question),
  no net; H2 (BR) NPTH 66.9 (64.8 / 68.9 by face), no net; TH1 / TH2 the shutter coil's terminal pins, plated 42.6 / pad 60.9,
  **the user's numbers 14 / 15**. The shutter's two posts sit in H1 / H2 (heat-staked heads on the parts photo).
- Private build `--work r12s304h`: readback 0, DRC 0 / 0. Report `S304_half/reviews/step12_draft_r12s304h.md`.

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | drafted (r12s304h), review pending |
| 2. Outline and holes | drafted (r12s304h), review pending |
| 3. Parts | - |
| 4. Netlist | - |
| 5. Routing | - |
| 6. Zones | - |
| 7. Silkscreen and mask | - |
| 8. DRC, the user's review | - |
| 9. Fab files | - |
