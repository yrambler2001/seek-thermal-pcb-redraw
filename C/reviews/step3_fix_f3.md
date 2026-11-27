# Board C step 3: fixer f3 (R2, L2, L5, TP6 -> TP9) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + item list (R2 rows, L2 / L5 each
its own whole-mil footprint, TP6 -> TP9).

Summary: all three items done. Private build (`draw.py C --work f3 --drc`): every land of R2, L2, L5 and TP9 on its
photo land within 0.31 mil; no DRC item involves these parts.

For the orchestrator: (a) L2's footprint is named by its row steps in its own file (component view):
`ARRAY0804_8P_R19_20_20` (top view 20 / 20 / 19); L5's `ARRAY0804_8P_R20_19_20` reads the same both ways. (b) The
note of `C/decisions/footprints/TP_D19_BW.yaml` still says "TP1-TP6": should read "TP1-TP5, TP9" (not f3's file).

## 1. R2 rows -> 16 / 16 / 15
Right-column centres from the free top / bottom edges (33 profiles each), top to bottom:

| Photo | Centres | Steps |
|---|---|---|
| B.Cu | 256.30 / 272.40 / 288.25 / 303.09 | 16.10 / 15.85 / 14.84 |
| B.Mask | 256.10 / 272.31 / 288.00 / 303.01 | 16.21 / 15.69 / 15.01 |
| B.Mask@4Bottom2 | 256.44 / 272.49 / 288.23 / 303.18 | 16.05 / 15.74 / 14.95 |

B.Cu matches the reviewer within 0.01; the left-column bus's free top / bottom edges (252.87 / 306.84) agree with the
drawn lands within 0.14.
- Pattern 16 / 16 / 15 (top view); fitted rows 256.26 / 272.26 / 288.26 / 303.26; B.Cu residuals +0.04 / +0.14 /
  -0.01 / -0.17.
- Footprint (component view): steps 15 / 16 / 16 from pad 1 -> rows -23.5 / -8.5 / 7.5 / 23.5.
- Columns: no change (148.34 / 170.40, 22.06 apart = 22 within 0.1: +-11.0). Land 12.15 x 6.88 unchanged.
- R2 `at` y 279.7 -> 279.76; largest move 0.76 (R2.2 / R2.7).

## 2. L2 and L5 split into their own footprints
- L5 -> `ARRAY0804_8P_R20_19_20`: rows on B.Cu (both columns) 124.32 / 144.14 / 162.97 / 183.17, steps 19.83 / 18.82
  / 20.21 (both mask photos 18.7-18.8 for the middle step). Pattern 20 / 19 / 20, rows +-29.5 / +-9.5, residuals
  +0.17 / -0.01 / -0.18 / +0.02; `at` unchanged (fit 153.65). Columns 44.2 -> 44 (+-22.0): measured inner gap 21.73 +
  land length 22.0 = 43.73. Largest move 0.36.
- L2 -> `ARRAY0804_8P_R19_20_20`: rows on B.Cu 217.75 / 237.90 / 258.07 / 277.04, steps 20.14 / 20.17 / 18.97 (both
  mask photos ~18.9 for the last step). Pattern 20 / 20 / 19 in top view (19 / 20 / 20 in the file), rows -29.5 /
  -10.5 / 9.5 / 29.5, residuals -0.19 / -0.04 / +0.13 / +0.10; `at` y 247.67 -> 247.44. Columns 44.2 -> 45 (+-22.5):
  measured inner gap 22.63 + 22.0 = 44.63. Largest move 0.58 (L2.2 / L2.7: 0.43 in y, 0.4 in x).
- Why the column spacings differ: L2's inner gap reads wider than L5's on every photo (+0.90 B.Cu, +1.01
  B.Mask@4Bottom2, +1.43 B.Mask): two whole-mil spacings one mil apart.
- Doubtful: the absolute 44 / 45 rest on the 22.0 land length, an estimate (+-1): the outer ends are hidden by trace
  flares (the drafter's estimates fit within 0.45, f3's own scatter 435-439 / 497-502). With 22.0 fixed the drawn
  inner ends are 0.12-0.29 outside the measured ones.
- Unchanged: land size 22.0 x 9.3, pad numbering, the x of both parts. `ARRAY0804_8P_BW.yaml` deleted (unused).

## 3. TP6 -> TP9
The part at (488.58, 316.6) is now TP9 (same land, footprint, position; the build shows TP9.1 there). Its note: an
unprinted test land (no designator on the original); the printed "TP6" at ~(150, 198) has no land and becomes a silk
text only in step 7, joined to no land (the user, 2026-11-27). The file's header comment says the same.

## Build and DRC
No PROBLEM lines; readback 0; 80 parts. DRC the same 11 items as before (10 U1 / U3 gaps, H5 edge). Land check on
B.Cu (free edges vs drawn): all 24 lands' top / bottom and inner edges within 0.31 (worst L5.5 inner end -0.31, L2.4 /
L2.7 inner ends +-0.29). Exception: R2's left-column lands, where only the 1-mil corner bulges are free: +0.49 / -0.35
from corner rounding; the bus's free edges confirm the position.

## Files changed
- `C/decisions/footprints/RARRAY4_P0.4_BW.yaml` (rows, note)
- new `C/decisions/footprints/ARRAY0804_8P_R19_20_20.yaml`, `ARRAY0804_8P_R20_19_20.yaml`
- deleted `C/decisions/footprints/ARRAY0804_8P_BW.yaml`
- `C/decisions/parts/bottom_west.yaml`: header comment (TP6 / TP9); R2, L5, L2, TP9 lines with "FIXER f3 (2026-11-27)"
  notes

## PNGs and scripts (`work\C\views\f3\`)
chk_R2.png, chk_L2.png, chk_L5.png, chk_TP9.png; bare r2_bare.png, l5l2_bare.png, l5_left_ends.png,
l5_right_ends.png, l5l2_mask.png, l5l2_mask4.png. Scripts edges.py, r2meas.py, lmeas.py, chk.py (batches of
measure.py's own profile / threshold code).

Agent usage: ~200k tokens, 59 tool calls, ~10 min.
