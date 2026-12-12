# Step 8b lands review, board D (independent reviewer r8l, 2026-11-25)

I looked only at the photos and the drawing. I used the shared build `work\D` (its `readback.json`, the same pad
geometry that `items.py` / `view.py` show, plus `drc.json`). I did not open any decision file, its notes, or
any other `D\reviews\` file.

**Method.** Every number below is a profile measurement, done the way `measure.py` does it: local Otsu threshold,
a ±2 px band, the crossing nearest the drawn edge. I took them at points I chose, and small helpers in
`<scratchpad>\r8l\` (`corner.py`, `lib.py` / `sides.py`, `size.py`, `wcut.py`, `p1*.py`) ran them in batches.
There was no region extraction. I also used `measure.py circle / cut / width / edges / level` directly. Crops are
in `work\D\views\r8l\`.

- **Corner radius:** on each side, the median of 3 profiles taken 3-9 mil from the corner gives the sharp corner C.
  Three 45° diagonal profiles through C (±0.4 mil) give the inset d. Then r = d / (√2 − 1).
- **Raw gaps:** these are photo readings with the D layer offset 0 on F.Cu / B.Cu, so raw = design.

## 1. Etch baseline

| face | free corners | land types | r (mil): mean ± sd (median, p10-p90) | inset d along the diagonal |
|---|---|---|---|---|
| F.Cu | 74 | C (0402 P39), R (P36), FB (P34), L2 / L5 arrays, U7, U3 signal lands | **2.80 ± 0.73** (2.81; 1.95-3.82) | 1.16 |
| B.Cu | 41 | C, R types, J3 inner ends, C19 / C23 / R6 | **2.82 ± 0.71** (2.95; 1.95-3.66) | 1.17 |

Land types drawn rounded, against that baseline:

- **U5 pins 2-8** (drawn r 4.5): 21 corners read **4.90 ± 0.74**. That is clearly rounder than the baseline.
  - **U5.1** (drawn square): 2.27 / 3.35 / 3.69 / 2.32, mean 2.9, the same as the baseline. Correct.
- **X1.1 / X1.2 / X1.4** (drawn r 6.7): 10 corners read **7.59 ± 0.92**. Clearly rounder.
  - **X1.3** (drawn square): 3.18 / 2.61 / 4.36 / 3.86, mean 3.5. Square is correct.
- No square-drawn land type reads clearly rounder as a type:
  - R3 3.26 (3 single corners 4.7-5.3).
  - U7.2's inner corners: F.Cu 4.5-5.5, but F.Mask 2.6-3.6.
  - J3 ends 1.7-4.2.
  - The one exception is a single corner, U3.1's (W1).

So the rule holds: a land type is drawn rounded only where its corners are clearly rounder than the etch baseline.

## Findings

### W1. U3.1's outer top-left corner is cut (pin-1 shape) but is drawn square

- **Place:** U3.1 at (266.7, 573.6), F.Cu.
- **Photo:**
  - On F.Cu, the left edge is 267.13 at y 580, 268.11 at y 579, 268.66 at y 578, 269.53 at y 576 and 270.19 at y 574.
    The top edge begins only at x ≈ 271 (573.39); at x 270 it reads 575.20 and at x 269 it reads 576.76.
  - So the corner is cut by about 4.3 (x) × 6.4 (y). Corner fit: d 2.82 → r 6.8, against a baseline d of 1.16.
  - The F.Mask silver shows the same cut (left edge 267.11 / 268.10 / 269.54 / 270.05 at y 580 / 578 / 576 / 575)
    and it is plain on the crops `u3_1.png` / `u3_1m.png`.
  - The matching corners of the other corner lands are sharp: U3.8 BL r 2.54, with its left edge straight at
    266.93-267.14 down to the corner; U3.4 TR r 3.25 on F.Mask.
  - This looks like the original's pin-1 land mark, like U5.1 and X1.3.
- **Drawing:** a square corner at (266.70, 573.61). The L-shaped polygon is otherwise correct: right edge 279.55,
  the narrow part's left edge 271.2, ends 573.8 / 596.8.
- **Fix:** add a ~45° chamfer to U3.1's polygon, from (266.70, 578.6) to (271.7, 573.61) (legs ≈ 5). Nothing
  else is near that corner: the VBUS trace joins lower, at y 581-589.

### W2. C25's lands are about 1 mil narrower than the C type

- **Place:** C25 at (367.4, 80.7), B.Cu.
- **Photo:** B.Cu, 9 profiles per side, median.

  | land | left edge | right edge | width | top | bottom |
  |---|---|---|---|---|---|
  | C25.1 | 338.19 (drawn 337.58, **+0.60**) | 357.23 (drawn 357.63, −0.40) | **19.04** | 70.82 | 90.84 |
  | C25.2 | 377.49 (drawn 377.08, +0.41) | 396.17 (drawn 397.13, **−0.96**) | **18.68** | 71.08 | — |

  - C25.2's bottom is hidden by its via.
  - The B.Mask silver agrees: 338.12 / 357.27 and 377.82 / 396.13.
  - At fixed thresholds of 140 / 158 / 175, C25 reads 19.5 / 19.1 / 18.9 and 18.9 / 18.6 / 18.5 wide. On the
    same face and with the same thresholds, C24.2 reads 20.3 / 19.9 / 19.5, C3.2 19.9 / 19.8 / 19.5 and R9.2
    20.1 / 20.1 / 19.9.
  - So the narrowing is not a threshold effect, and the outer ends are 0.6 / 0.96 inside. Visible on `c25.png`.
  - Height 20.0, which is correct.
- **Drawing:** the C type, 20.05 × 19.9 at pitch 39.5.
- **Fix:** give C25 its own land, about **18.9 × 19.9 at pitch 39.15** (centres 347.68 / 386.85). The other
  B.Cu C lands keep the type: C3 19.95 / 19.70, C24.2 20.05, C19 19.9-20.3.

### D1. U4's pins read about 0.6-0.7 narrower than drawn; this includes U4.6's right edge

- **Place:** U4 pins, B.Cu, around (79, 677).
- **Photo:**
  - The B.Cu edges are heavily scratched and crusted: single cuts range 10.1-14.6.
  - Median widths over 1-mil steps (`wcut.py`): U4.1 12.49, U4.2 12.92 (trace), U4.3 12.13, U4.4 12.11,
    U4.5 11.91 / 12.39, U4.6 11.39.
  - B.Mask silver on the three clean pins: U4.2 12.19, U4.3 11.99, U4.5 11.92. Elsewhere that photo reads 0-0.8
    narrower than B.Cu.
  - U4.6's right edge is 59.0-59.5 on B.Cu over y 707-719 and 59.28 on B.Mask (drawn 59.87). Its left edge is
    47.14-47.35 (drawn 46.99).
- **Drawing:** pins 12.88 wide.
- **Verdict:** about 0.3-0.4 per edge, at the noise limit, so it is not a clear error. Optional: U4 pin width
  ≈ 12.3 with the same centres. U4.6's right edge alone does not justify a change.

### D2. P1.S1's inner (right) edge on B.Cu, and the S1 / S4 extension's outer edge

- **Inner edge:**
  - S1's right edge reads **198.63** over 16 profiles (198.15-198.87); drawn 199.40, so −0.77.
  - The mirror on the other face, S4's right edge on F.Cu, reads 199.77 (+0.37).
  - Read inside one photo, S1's main part is 30.85 wide (B.Cu), S4's is 32.1 (F.Cu), and drawn is 31.8.
  - The S1-A1 gap is 6.3 on B.Cu; the S4-B12 gap is 5.5 on F.Cu.
  - The tongue has no vias, so B.Cu's registration there is extrapolated, and the B.Mask silver sits about
    +1.1 in x from B.Cu around P1. Widths read inside one photo do not depend on registration.
- **Extension's outer edge** (drawn x 162.8): B.Cu 163.26 (+0.46). F.Mask silver 163.95, but on the S lands that
  silver is mask-defined (S4's right silver edge is 198.80 against 199.64 on F.Cu), so the copper is ≈ 163.1.
- **Proposal:** none needed. If changed, S1's inner edge goes to about 198.8. Moving the extension's outer edge
  about 0.3-0.4 inward would add about 0.3 to the edge gap (§5).

### D3. U4.7's mask opening at its bottom

- **Photo:** B.Mask, `u4m_l.png` / `u4m_v.png`.
  - At x 58-88 there is a narrow olive band (opening, laminate) under the silver, then blue mask from
    y ≈ 698.3-698.5 (photo). In the B channel the olive minimum is at 698.0 and the blue rise is at 698.5.
  - Over U4.6's spoke (x 50-57) the silver meets the mask at 698.3-698.4.
  - Taking out the bottom fab shift (−0.6 in y), the opening's bottom edge is at **design y ≈ 698.9-699.1**.
  - At x 89-95 the copper's V notch (B.Cu bottom 700.3) is silver down to about 700.7-701 (photo), so the opening
    follows the notch to design ≈ 701.3.
- **Drawing:** GMB16 takes the opening to 699.65 between x 45.52 and 109.51; the trim reaches 698.19.
- **Verdict:**
  - Along x 50-88 the drawn bottom is **0.55-0.75 lower** than the photo's. That is at the B.Mask residual (0.65).
  - At the notch the drawn opening leaves a triangle of about 6 × 1.6 (≈ 5 mil²) under mask. This shows only
    when zoomed.
  - No change needed. Optional: GMB16 bottom to about 699.1.

### D4. FB3's lands read a little narrow on their left side

- **Photo:**
  - FB3.2, B.Cu: left 138.75 (+0.80), right 161.08 (+0.03), so 22.33 wide. B.Mask: 138.38 / 161.12 (22.74).
  - FB3.1: left 138.33 (+0.38); its right side joins the trace and via. B.Mask: 138.13 / 160.81 (22.68).
  - The top FB lands (same type) read 22.7-23.8 in that dimension, mean ≈ 23.25.
- **Drawing:** 23.1.
- **Verdict:** a 0.4-0.8 difference on one edge only; with B.Mask, FB3 is about 22.5-22.7 wide. Keep the shared
  type. An optional 0.3 shift of FB3 to the right is within the noise.

### D5. U5's left column reads wider than the right column (note only)

- **Widths:** left-column lands U5.1 34.21 and U5.2 34.44 (their inner edges 299.07 / 299.15 against drawn 298.69).
  Right-column lands U5.6 33.61 and U5.7 33.68.
- **Type mean** 33.99, drawn 33.65, so +0.34. The type size is within the noise.
- **Columns:** centres 281.93-281.96 (left) and 497.82-497.88 (right), spacing **215.9** (drawn 216.0). Correct.

### D6. J3.22's inner end bulges (keep it as drawn)

- **Photo:** J3.22's inner end reads 592.19 / 592.81 / 592.60 at x 246.6 / 248.6 / 250.6, so 0.95 past the drawn
  591.655. The rest of the row reads 591.3-592.1 (J3.20 591.95, J3.18 591.7-592.1, J3.14 591.6-591.7, J3.8 591.3,
  J3.6 591.4-591.5).
- The bulge is local and rounded: BR corner r 2.2, right edge 252.49 (−0.43).
- Keeping the type's end is correct. A longer square end would bring its corner 0.9 nearer the J3_20 trace (§5).

## 5. DRC findings left at lands (`work\D\drc.json`)

| finding | drawn gap | photo: raw gap on the shortest line | land | other item | proposal |
|---|---|---|---|---|---|
| **L2.2** (J3_13, F.Cu) vs VL036 ring (J3_15) | 3.61 | **3.69-3.71** horizontally at y 524-525; 4.08 at y 526, where L2.2's corner rounds. | Left edge 379.9 (drawn 380.32): the land reads 0.4 *towards* the via. L2 widths 10.3-10.8 (type 10.45). | Ring edge 373.74 / 375.34 / 376.18 / 376.39 at y 520 / 522 / 524 / 526, against drawn 373.84 / 375.57 / 376.43 / 376.71: a slight 0.1-0.3 flat on the L2.2 side. | Neither is drawn off. The original's own gap is 3.7 (< 3.94): an exception, or a ring flat of about 0.3 on VL036's right (via-ring reviewer). |
| **C19.1** (GND, B.Cu) vs TBM014/4 (J3_19, 45° run, x+y 734.02) | 3.77 | **5.30** along the diagonal from the rounded corner (r 3.13, baseline); about 4.1-4.2 to the corner where its straight sides meet. | Correct: right edge 288.02, bottom 438.24, 20.27 × 20.12. | Axis at x+y 734.29 / 734.63 / 734.39 / 734.38 (mean **734.42**), 0.28 mil farther than drawn; width 3.1-3.3. | The trace is slightly off. Moving TBM014/4 to its measured axis (x+y 734.42) gives 4.05. |
| **C23.1** (VDD, B.Cu) vs TBW015/4 (BUCK_MODE, x+y 686.15) | 3.91 | **4.57** along the diagonal from the rounded corner (r 2.0); 3.97 to the corner where its straight sides meet (93.09, 585.13). | Correct: right edge 93.13, bottom 585.11. | Axis 686.05 / 686.05 / 686.18 / 686.35, mean 686.16, as drawn. | Neither is off: 0.03 under the rule. A 0.05 shift of the trace away is enough. |
| **J3.22** (B.Cu) vs TBS003/2 (J3_20, x+y 852.15) | 3.61 | **4.3-4.95** along the diagonal from the rounded BR corner to the trace edge. | Drawn as its type (see D6); the corner is rounded and inside the drawn one. | Axis 851.98 / 852.61 / 852.39 (mean ≈ 852.33-852.46), so 0.13-0.22 mil farther than drawn. | The trace is slightly off. Moving the segment to x+y ≈ 852.62 (+0.33 perpendicular; the photo supports about +0.2) clears 3.94. |
| **R6.2** (I2C0_SCL, B.Cu) vs TBW010/1 (+2V8, w 5.2, x 41.91) | 3.64 | **3.91** (median edges; 3.99 by `edges` at y 357). | Correct: left edge 48.27 (drawn 48.15); R6 22.1-22.5 × 19.8-20.0. | Centre 41.49-41.83 (mean **41.6**, 0.3 left of drawn); right edge 44.36 (drawn 44.51); raw width 5.1-6.1. | The trace is drawn 0.3 too far right. Centre at 41.6 gives 3.95. |
| **P1.S1** (B.Cu) / **P1.S4** (F.Cu) vs the tip-left arc (r 22 about (178.2, 935.9)) | 2.81 / 3.33 | The real tip corner shows on no photo. Each photo's black cut-out lies, along the shortest line from S1's corner: B.Cu 2.4, F.Cu 3.5, F.Mask 4.6, B.Mask 7.3. The cut-outs differ and are coarse polygons, so they may lie inside the real arc. | S1's corner on B.Cu is at the drawn place (copper ends 0.1 inside it on the 143° line). S4's tip end on F.Mask is 946.43 (drawn 946.45). | The edge is step 2's estimate (r 22, hidden). | Neither is shown to be off. Document an edge-clearance exception for S1 / S4. Do not move the lands; at most the extension's outer edge moves 0.3-0.4 inward (D2), which leaves about 3.1 / 3.6. |
| GND track (F.Cu, at 625.45, 156.0) vs via J3_5 (611.3, 173.6) | 3.89 | Not at a land; left to the via-ring reviewer. | — | — | — |

## What I checked and found right

| item | photo (measurement) | drawing | verdict |
|---|---|---|---|
| U5 pins 2-8 corner radius | 4.90 ± 0.74 (21 corners) | r 4.5 | Correct: rounder than the baseline; rounded corners read about 0.4 above their drawn r. |
| U5.1 corners | 2.27 / 3.35 / 3.69 / 2.32 | square | Correct |
| U5.1 height / centre | top 279.76, bottom 298.10 → 18.34; cy 288.93 (U5.8: 288.43) | 18.10, 288.86 (U5.8 288.36) | Correct (+0.24) |
| U5.5 size / centre | 32.43 × 17.04, (497.88, 138.14). The via ring sticks 0.7 above the land at x ≈ 505, so its top was read at x 486-494. | 32.47 × 16.97, (497.87, 138.30) | Correct |
| U5 column spacing | 215.9; outer edges 264.8 / 514.65 | 216.0; 265.05 / 514.70 | Correct |
| X1: rounded lands and their r | X1.1 / X1.2 / X1.4 7.59 ± 0.92; X1.3 3.5 (the squarer one) | X1.1 / X1.2 / X1.4 r 6.7, X1.3 square | Correct. r is at the low end; ~7.2 would fit, but the diagonal difference is ≤ 0.25. |
| X1 sizes | heights 29.9-30.15, widths 28.3-28.8. Right column's inner (left) edges 105.1-105.55 (drawn 105.71). | 28.2 × 29.7 | Correct (≤ 0.4) |
| P1 long pads' tip ends, F side | F.Mask S4 946.43, B12 946.42, B1 946.37, S3 946.49. F.Cu is ground at the bevel; B1 reaches 946.96 where it is intact. | 946.45 | Correct |
| P1 long pads' tip ends, B side | B.Cu S1 947.66, A1 947.12, A12 946.98, S2 947.66 (mean 947.36). B.Mask 946.58-947.26. | 947.35 | Correct |
| P1 short fingers' ends (10 per row) | F.Cu 890.49 / 940.01; B.Cu 890.27 / 940.06; F.Mask 890.73 / 939.59; B.Mask 890.77 / 939.99 | 890.5 / 940.0 | Correct |
| P1 notches | Vertical edges F.Cu / F.Mask 471.47 / 471.62, B.Cu 471.79; 167.67-167.79 | 471.6 / 167.6 | Correct |
| P1 finger positions | Centre offset F.Cu −0.01, B.Cu −0.18; widths 11.7-13.4 | type | Correct |
| U4 pin rows to the exposed pad | Top row inner edge 650.15-650.54, bottom row inner edge 705.36-705.42. Exposed-pad top / bottom 657.77 / **696.43**. Gaps 7.5 / 9.0. Outer ends 622.5 / 732.9-733.0. | 650.24 / 705.45; 657.84 / 696.44 | Correct |
| U3.5 top end | F.Cu 534.44-535.06 (median 534.81); F.Mask 534.46-535.30 (534.94). U3.6 / U3.7 tops read 533.0-533.5. | 534.45 | Correct (+0.36, noise) |
| U3 GND lands' width | U3.8 wide part 266.75-266.99 / 279.80 (12.8-13.05); U3.4 329.7-330.06 / 343.1-343.2 (13.1-13.4, its right side joins the pour); narrow parts 8.3-9.1 | 12.85 / 8.65 | Correct |
| U3 signal lands | 8.6-9.1 × 23.3-23.6; ends within 0.3 | 8.65 × 23.6 | Correct |
| U2 balls C4 / C5 / G6 / E5 / J5 / J9 / E3 | Diameter 16.65 / 16.76 / 16.73 / 16.94 / 16.65 / 17.48 (J9: trace flares) / 16.73. Centres within 0.08-0.25. | 16.72 on the grid | Correct |
| R3 corners and ends | Corners 3.26 on average (baseline-like; single corners 4.7-5.3). Widths 19.5-20.4. Outer lands 14.9-15.5 tall, inner 10.1-10.35. | 19.9 × 15.0 / 10.1, square | Correct |
| J3.22's inner end | See D6 | type | Correct |
| L2.2 / R6.2 / C19.1 / C23.1 corners | L2.2 4.15 / 2.63 / 3.06 / 3.54; R6.2 BR 2.21, BL 2.55; C19.1 BR 3.13; C23.1 BR 2.04 | square | Correct |
| C3 | C3.1 19.95 × 19.84, C3.2 19.70 × 19.80; centres within 0.2 | C type | Correct |
| R25.2 | 20.09 × 21.99; edges within 0.48; corners 1.2-3.3 | R type | Correct |
| C25 | see W2 | — | W2 |
| FB3 | see D4 | — | D4 |
| U4.6's right edge | see D1 | — | D1 |
| 0402 R type, bottom vs top | 19.8 dimension: F.Cu median 20.04, B.Cu ≈ 20.0. 22.4 dimension: F.Cu 22.45 (8 lands), B.Cu 22.16 (23 lands). | 19.8 × 22.4 | Correct. One type fits both faces (each face within 0.25). |
| Random checks | U7 lands (9.25-10.2 × 22.5-23.05), L5 / L2 (21.6-22.0 × 10.2-10.7), J1 round (d 35.0-35.5), U1, U6, R4, R5, R1, R19, C2, C14, C24 at 1x: nothing else off. | — | Correct |
| U4.7 mask opening, bottom | see D3 | — | D3 (noise-level) |

## Orchestrator's decisions (2026-11-25)

- **W1 (U3.1's corner cut): adopted** after la8 re-measured (F.Cu diagonal inset 4.05 vs 1.33-1.68 at U3's other corner
  lands; F.Mask the same): drawn through the photo's own points (steeper than 45 deg, ~3.85 x 6.3), not the proposed 5 x 5
  chamfer. U3's pin 1 is marked by its land shape, as U5.1 / X1.3.
- **W2 (C25): adopted** after la8 re-measured (both lands ~1 mil shorter along the axis at three thresholds, C3 / C24
  read the type's 20.05): own land `SMD0402_P39_C25` 18.97 long at pitch 39.16, width 19.9 kept (the lands disagree on
  width next to the via necks).
- The corner radii (U5 r 4.90 vs 4.5 drawn, X1 r 7.6 vs 6.7): kept (a radius difference of 0.4-0.9 moves the corner by
  0.17-0.37 on the diagonal, below the 0.4 threshold).
- D1-D6: not changed (noise level / zoom only, as the reviewer says).
- The DRC spots at lands: step 8c (track moves of <= ~0.65 by the photo: C19.1 / TBM014, C23.1 / TBW015, J3.22 / TBS003,
  R6.2 / TBW010); L2.2 / VL036 (photo 3.7, the original below 0.1 mm): VL036's F.Cu ring flat at its photo edge (7.59) or a
  move, in 8c. P1.S1 / S4 vs the tip arc: the edge rule's final value is a user question (below).
