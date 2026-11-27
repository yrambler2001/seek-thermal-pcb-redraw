# Board C step 3: fixer f1 (U1, U3) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + item list (U1 centre diamond, U1
corner lands on whole mils, U3's land row on the whole-mil 0.24 mm pattern).

Summary: all three items applied; private build clean for these parts (no PROBLEM lines, readback 0). One change
beyond the literal brief: U1's four corner lands redrawn as custom polygons (the diamond fix alone left one DRC item).
DRC 11 -> 2: U1.5-U1.2 (the GND join kept by decision, now 4.83) and H5's board edge (step 2).

## 1. U1 centre diamond (pad 5)
F.Cu edge-line fits, 27 profiles per edge:

| Diamond edge | f1 (Otsu) | f1 (threshold 135) | reviewer |
|---|---|---|---|
| upper-left, x+y | 1539.23 | 1539.18 | 1539.29 |
| upper-right, x-y | 869.60 | 869.65 | 869.56 |
| lower-left, x-y | 838.19 | 838.09 | 838.24 |

-> side 22.21 centred (1204.42, 350.53) (reviewer 22.15 at (1204.44, 350.54)).
- Drawn: side 22.2 at board (1204.43, 350.53) = footprint-local (-0.21, 0.46) (fplocal.py; local x = -board dy,
  local y = board dx). U1 `at` unchanged; the lower-right edge stays merged into U1.2.
- Extra change: with only the diamond moved the U1.3 gap would be 4.77 (still a DRC error). The measured land
  chamfers sit deeper than drawn: U1.4 x+y 1531.35, U1.3 x-y 877.12, U1.1 x-y 830.54 (reviewer 1531.2 / 877.0 /
  830.45): chamfer 6.24 / 6.77 / 6.41 along each side, mean 6.47. The drafter's 6.0 was KiCad's maximum (a chamfered
  rectangle can cut at most half its 12.0 width). So the four corner lands are now custom polygons: the same 16.2 x
  12.0 rectangle and position, 45-deg chamfers of 6.5 per side; drawn chamfer lines within 0.18 / 0.19 / 0.06 of the
  measured ones. (Alternative: keep chamfered rectangles at the cost of one DRC item at U1.3, 4.77 drawn vs ~5.1 on
  the photo.)
- Gaps from the diamond:

| Land | photo (5 cuts) | drawn now | before |
|---|---|---|---|
| U1.4 | 5.87 (5.47-6.10) | 5.78 | 4.85 |
| U1.3 | 5.08 (4.85-5.27) | 5.13 | 4.85 |
| U1.1 | 5.30 (5.14-5.69) | 5.48 | 4.85 |

## 2. U1 corner lands on whole mils: no change
- Columns drawn 26.06 apart; horizontal cuts 25.8-26.05: 26 within the noise (0.03 per column).
- Inner ends 340.44 / 340.32 (U1.4 / U1.3), 360.16 (U1.1); drawn 340.65 / 359.99; reviewer 340.4-340.5 / 360.0-360.2:
  all within 0.3; the 19.3-19.8 gap does not read as whole mils: kept measured.
- Outer ends not visible: length 16.2 kept.

## 3. U3 land row
- Vertical profiles at x 309-317, 7-9 per land, spread 0.04-0.27. U3.1's top merges into copper: centre from its
  free bottom edge 204.14 - 1.89 = 202.25. Short steps 8.67-8.92 (one 9.12), long 9.92-10.25.
- A phase scan of all whole-mil roundings of 0.24 mm picks the reviewer's list (0, 10, 19, 29, ... 208), rms 0.255;
  next pattern 0.361, exact 0.24 mm pitch 0.444, free pitch 0.2390 mm 0.363. y0 = 202.00-202.02 (Otsu, threshold 142,
  130, 21 profiles). The list is not round(k x 0.24 mm) (0, 9, 19, 28 ...) but the same step pattern at another phase.
- Written: lands at 202.01 + n, footprint-local y = n - 104 (-104 .. +104); U3 `at` [313.35, 305.81] -> [313.35,
  306.01].
- Residuals (measured - drawn) drift +0.44 (U3.2) -> -0.59 (U3.23); with a free scale the list fits at -0.37 % (rms
  0.10), as the reviewer's caveat (a local photo scale, or a true pitch ~0.2390 mm). Kept the whole-mil list.
- Largest moves +0.59 (U3.23), -0.41 (U3.4), -0.38 (U3.2), +0.35 (U3.20).
- DRC: all U3 items gone; gaps 5.1 at the 9-mil steps, 6.1 at the 10-mil steps.

## Files changed
- `C/decisions/footprints/X2SON4_1x1_P0.65.yaml`: pads 1-4 custom polygons, pad 5 moved, note appended.
- `C/decisions/footprints/SENSOR_23P_P0.24.yaml`: all 23 land positions, one note sentence corrected, note appended.
- `C/decisions/parts/top.yaml`: U1 (note only), U3 (`at` + note), one Edit each; f2's J2 / U5 lines untouched.
- Helpers `work\C\views\f1\u1sides.sh`, `u3rows.py`.

## Doubtful
- U1 land widths: the columns read 12.65 (left, x 1184.6-1197.3) and 11.45 (right, 1211.1-1222.6), both drawn 12.0
  (reviewer #3); not in f1's list, unchanged.
- U1.3 gap narrow on the photo itself (4.85-5.27, ~(1213.5, 340.2)).
- U3.23 drawn y 408.06-411.96, ~0.6 below its photo land (~407.5-411.4): the cost of the whole-mil list.
- Custom pads at U1 may matter later (teardrops, mask); board C already has custom pads (QFN8_2.5x1.2_P0.5_BE).

## PNGs (`work\C\views\f1\`)
U1 u1_before.png, u1_after.png, u1_bare.png, u1_3_bare.png, u1_4_bare.png; U3 u3_before.png, u3_after_top.png,
u3_after_bot.png, u3_after_start.png, u3_after_end.png, u3_top_bare.png.

Agent usage: ~218k tokens, 56 tool calls, ~11 min.
