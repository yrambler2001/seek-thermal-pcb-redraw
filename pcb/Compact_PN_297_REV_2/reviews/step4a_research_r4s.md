# Board B step 4a: research r4s, the x / y scale of the photos (2026-11-30)

Opus; ~257k tokens, 60 tool calls. The agent's final report, saved by the orchestrator. Scripts, JSON and PNGs under
`work\B\views\r4s\`; nothing in the design changed. All s values = photo span / nominal span in the current frame.

**Answer: partly.** At U2 the photos clearly read x ~0.3 % longer than y, but not the same across the board.
**Recommendation: keep one scale** (as A, C and D).

| | s_x | s_y | s_y / s_x |
|---|---|---|---|
| U2 on B.Cu (89 balls) | 1.00158 +- 0.0002 | 0.99848 +- 0.0003 (~+-0.0005 allowing for row errors) | 0.9969 |
| U2 on B.Mask | 1.00169 | 0.99816 | 0.9965 |
| U2 on B.Mask@4Bottom2 | 1.00150 | 0.99881 | 0.9973 |

- At U2 the anisotropy is real: the three bottom photos agree; the same in every column (s_y per column 0.998-0.999)
  and row (s_x per row 1.000-1.003).
- x reads long wherever measurable (x 590-1330): 1.0004-1.0026, mean ~1.0015; no reliable x ruler at x < 590.
- y is not short elsewhere: U6 (x ~1021-1112) 0.997-1.000; J6 (right end) 1.0010 +- 0.0004 over 197 mil on four top
  photos; R2 (x 387) 1.0001 +- 0.0009; U4 / R3 1.006-1.007 (short rulers).
- One x and one y factor leave local errors of +-0.2-0.8 % in y (J6 5 sigma off U2) and ~+-0.1 % in x.
- The photos disagree with each other by the same amount: U3's finger pitch 9.011-9.044 mil on the four top photos
  (0.37 % apart); J6 1.0000-1.0019 across them; F against B band by band 0.1-0.24 % (largest at x > 1050).

## 1. Local scale by part (land centres = midpoint of both edges from brightness profiles, clean plateaus only)

| Part (photo) | Position | Axis | Nominal | s (per photo) |
|---|---|---|---|---|
| U2 (B.Cu / B.Mask / 4Bottom2) | 590-875, 52-336 | x / y | 0.8 mm | above; top 5 rows s_y 0.9960-0.9973, bottom 5 rows 0.9990-1.0023 |
| U5 row 1-4 (F.Cu / F.Mask / 3Top2) | 654-804, y 427 | x | 1.27 mm | 1.00168 +- 0.0004 / 1.00168 / 1.00096 |
| U5 row 8-5 (F.Cu / F.Mask / 1Top / 3Top2) | y 211 | x | 1.27 mm | 1.0024 +- 0.002 / 1.0005 / 1.0002 / 1.0006 |
| J2 contacts (F.Cu / F.Mask / 1Top / 3Top2) | 912-991, y 195 | x | 0.5 mm | 1.0035 / 1.0026 / 1.0016 / 1.0027 (span 79.10 for 78.74) |
| J6 (F.Cu / F.Mask / 1Top / 3Top2) | x 1186, 134-331 | y | 1.25 mm | 1.0006 +- 0.0007 / 1.0019 / 1.0000 / 1.0015 (196.99 for 196.85) |
| J1 row 1 (B.Cu / B.Mask / 4B2) | 968-1168, y 386 | x | 1.27 mm? | 1.0035 / 1.0016 / 1.0022 (lands joined to pours, noisy) |
| J1 columns (B.Cu) | -- | y | 1.27 mm? | 1.0019 / 1.0018 / 1.0021; mask photos 0.993-1.002 |
| L8 (B.Cu / B.Mask / 4B2) | 1263-1326 | x | 1.6 mm | 1.0010 / 0.9997 / 1.0006 |
| U6 column x 1021 / column x 1112 (3 photos) | y 41-100 | y | 0.5 mm | 0.9963 / 0.9978 / 0.9967 and 0.9991 / 1.0020 / 0.9992 |
| R2 column x 387 (3 photos) | y 233-280 | y | 0.4 mm | 0.9986 / 1.0000 / 1.0017 |
| R3 column x 947 (3 photos) | y 300-347 | y | 0.4 mm | 1.0048 / 1.0050 / 1.0103 (one land 3 clean profiles) |
| U4 column x 1261 (3 photos) | y 193-244 | y | 0.65 mm | 1.0084 / 1.0036 / 1.0053 (3 lands, 51 mil) |

- **U3's 18 fingers are not a ruler**: pitch 9.027 mil (0.22928 mm) on F.Cu = s 0.9969 for 0.23 mm or 1.0030 for 9.0
  mil; across the top photos 0.9952-0.9988 / 1.0013-1.0049.
- Not usable: X1 (s +-0.5 % both axes; 1.0 / 1.4 mm nominal uncertain); L3 (lands of different heights); Q1, U1 and
  R2's left column (lands joined to traces / pour, or mask-photo fits failed); the 0402s (per-part scatter ~+-1.1 % =
  0.45 mil; horizontal mean 1.0072 (n 20, B.Cu), vertical 0.9967 (n 10), a 1 % gap against every long ruler: a
  measurement artefact of joined traces / flares).

## 2. Is it uniform? No

- x: ~+0.15 % (0.9 +- 0.1 to 2.6 per mille) wherever measured.
- y: -0.15 % at U2 and U6, ~0 to +0.1 % at R2 and J6, +0.5 % at U4 / R3 (short rulers); loosely y scale grows with y
  (as U2's top-short / bottom-long halves); weak evidence outside U2.
- The left third (x < 590): no reliable x ruler.

## 3. F.Cu against B.Cu (129 matched via / drill holes, mutual nearest, outliers removed)

- F = A.B + t: s_x 1.00003 +- 0.00008, s_y 0.99937 +- 0.00027, shear -0.045 deg, rotation +0.0002 deg, rms 0.46 mil;
  mean offset F - B (+0.07, +0.17).
- F.Cu carries the same anisotropy as B.Cu to within 0.06 %; locally the faces differ by up to 0.24 % (x 1050-1384:
  F / B 0.9978 in x, 0.9976 in y).
- B.Cu's ring artwork sits (+0.05..+0.60, +1.0..+2.1) from the F.Cu rings at H1-H5: the fab's layer registration.

## 4. Long baselines (designer values unknown; current frame -> after the U2 x / y correction)

| Baseline | Now | After U2 x / y |
|---|---|---|
| FID1-FID3, F.Cu (FID4-6, B.Cu) | 945.69 mil = 24.021 mm (24.017) | 23.983 (23.979) |
| H1-H2, F.Cu rings / B.Cu rings / drills | 28.520 / 28.529 / 28.548 mm | 28.475 / 28.484 / 28.503 |
| H2-H3, F.Cu rings / B.Cu rings / drills | 7.987 / 8.010 / 7.996 mm | 7.999 / 8.022 / 8.008 |
| H4-H5, F.Cu / B.Cu rings | 4.489 / 4.492 mm | 4.496 / 4.499 |
| FID1-FID2 dx, dy | 7.268, 9.727 mm | 7.257, 9.741 (round in neither) |
| Outline | 35.151 x 11.999 mm | 35.095 x 12.017 |

- The x baselines are near round values now (+0.07-0.09 % if C's 24.00 / 28.5 hold) and would end about as far short
  after the correction.
- The F.Cu-ring y baselines move to round (8.00, 4.50) after the correction, but the B.Cu rings, the drills and the
  outline height move away. Drills and copper rings differ ~0.1 % over H1-H2, which limits all of these.

## 5. What a correction would do

- U2 x / y correction (/1.00158 in x, /0.99848 in y, about U2's centre (732.1, 194.2), which the frame already fits):
  left end +1.16 mil in x, right end -1.03; top -0.30 in y, bottom +0.42; outline 1381.71 x 473.11 mil (35.095 x
  12.017 mm); J6 would read 0.25 % long, FID1-3 and H1-H2 0.07-0.09 % short.
- An x-only correction: -0.08 % from the long baselines gives +-0.55 mil at the ends and an outline of 35.12 mm; -0.15 %
  from the parts ~+-1 mil.

## Recommendation: keep one scale

The 0.3 % at U2 is real but local. Elsewhere y is at or above true scale, and the photos disagree with each other
locally by as much (0.1-0.37 %). A U2-based correction would move the ends by ~1 mil (about the blurred band at the
board's edge, crop c1) and make J6 and the long x baselines worse. The remaining absolute error with one scale is
likely x ~0.1-0.15 % long, under ~1 mil at the ends; the per-layer registration handles the photo-to-photo differences.

## Crops (`work\B\views\r4s\`)

- `c1_right_end_FCu.png`: the right edge on F.Cu, zoom 10; "now" x 1383.89, "U2xy" where the correction would put it (-1.03).
- `c2_left_end_FCu.png`: the same at the left edge (+1.15).
- `c3_J6_FCu.png`: J6's five lands; "1.25" = nominal 1.25 mm positions, "m" = measured centres (within 0.17).
- `c4_U2_corner_BCu.png`: U2's A10 / A9 / B10 / B9 balls with the drawn exact 0.8 mm grid, zoom 10.
- `c5_J2_FCu.png`: J2's row with the nominal 0.5 mm marks.
- 0.3 % = 0.1 mil per 40 mil: not visible in any crop, only in the fitted numbers.

Scripts / data: `elib.py` (edge-profile land centres), `rows.py` (metric land rows; `rows_*.json`), `u2fit.py` (U2
ray-circle + affine fits; `u2_balls.json`), `e0402.py` / `s0402.py` (0402 spans), `holesfb.py` (F / B hole matching;
`holes_F.txt` / `holes_B.txt` -> `holes_pairs.npy`); hole / ring centres from `measure.py B circle` (rmax 22-60). The
frame fit (`measure.py B fit B/frame_points.yaml`) gives affine x / y 8.14823 / 8.12411 px/mil (ratio 0.99704),
reproduced by the agent's fits.
