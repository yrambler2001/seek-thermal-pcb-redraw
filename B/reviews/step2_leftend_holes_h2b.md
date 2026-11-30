# Board B step 2: the left-end holes H4-H13 (drafter h2b, 2026-11-30; the user's choice 3a)

Opus; ~205k tokens, 60 tool calls. The drafter's final report, saved by the orchestrator. Private build `--work h2b`:
readback 0, DRC 17 (all U3 bond-finger clearances, p3tw's part), none on H4-H13. Scripts `work\B\h2b\`, crops
`work\B\views\h2b\` (check_H4_H5_pth, check_H6_H8_left, check_H9_H12_bottom, check_H13_M1; drill evidence d_h13,
d_h11).

**Two numbers differ from the brief**: the NPTH drill is **31.0**, not ~29.5 (29.5 came from a mid-brightness
threshold on the blurred see-through inner layers; on the sharp F.Cu / F.Mask a 29.5 circle sits ~1 mil inside the
visible edge, `d_h13.png`); the F.Cu copper-clearance circle round them is **d ~46** (45.77-46.20 on four clean fits;
In1 / In4 ~48), not ~55: a step-6 value, only its centre used here.

Footprints:
- `MH_PTH_40_53` (H4 / H5, plated, no net): pad 52.7 (ring outer edge F 53.02 / 52.67, B 52.72 / 52.47), hole 40.1
  (ring inner edge F 40.81 / 40.72, B 39.36 / 39.60; the mean of both copper faces, as H1-H3; mask photos 40.4-41.2).
  Inner: no pads; In1 / In4 anti-pads d ~59.7 (In1 59.92 / 59.01, In4 59.74 / 59.65); In2 and In3 barrel only.
- `NPTH_31` (H6-H13, unplated, no copper, F.Mask / B.Mask only, no net): drill 31.0 (mean of the F.Cu / B.Cu means;
  all 10 photos 31.08). Mean d over the 8 holes: F.Cu 31.58, B.Cu 30.48, In1 30.52, In2 29.97, In3 29.43, In4 30.56,
  F.Mask 31.76, @3Top2 31.87, B.Mask 32.28, @4Bottom2 32.39.

| Ref | at (F.Cu artwork) | evidence | drill - at |
|---|---|---|---|
| H4 | (52.38, 194.04) | F.Cu ring, rms 0.30 | (-1.70, +1.46) |
| H5 | (51.83, 370.82) | F.Cu ring, rms 0.37 | (-1.73, +1.49) |
| H6 | (68.47, 137.31) | clearance arc 272 deg, d 45.84, rms 0.11 | (-1.35, +0.60) |
| H7 | (30.90, 252.92) | no F.Cu clearance: drill - the mean offset | In4 cross-check (31.11, 252.86) |
| H8 | (30.40, 318.07) | no F.Cu clearance: drill - the mean offset | In4 (31.53, 317.41), weak |
| H9 | (69.55, 425.88) | 105-deg arc, fixed d 46, rms 0.25 | (-1.65, +0.76) |
| H10 | (122.99, 443.63) | pour notch, fixed d 46, rms 0.25 | (-1.20, +0.66) |
| H11 | (200.09, 443.89) | pour notch, free d 46.20, rms 0.11 | (-2.00, +0.55) |
| H12 | (258.93, 444.15) | pour notch, free d 46.04, rms 0.18 | (-2.19, -0.16) |
| H13 (M1) | (300.67, 155.45) | full circle d 45.77, rms 0.10 | (-1.09, +0.30) |

Drill centres from F.Mask (sharp edges; within ~0.3 of F.Cu where both fit cleanly); the F.Cu drill fits of H11 / H12
are pulled ~1.5 by a whitish drilling-damage ring. Doubtful: H7 / H8 (no copper near on F.Cu: drill centre minus the
other six NPTHs' mean drill offset (-1.58, +0.45); H7's In4 arc agrees within 0.2, H8's short arc ~1.1 / 0.7 off,
unused); H9 only a 105-deg arc (a free fit (70.34, 425.40)); H10 a free fit d 47.1 would put y at 444.28.
