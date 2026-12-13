# Board C, step 8 -- review of the lands (reviewer r8l)

Independent check of the lands changed in step 8 against the layer photos, on the combined private build `r8x`
(`view.py` / `items.py` / `measure.py` only; no decision notes, no other reviews read). Photo readings are raw;
design values use the layer offsets (F.Cu +0.2, B.Cu -0.1 on a copper width; a gap the other way). Crops:
`work/C/views/r8l/`.

**Result: no drawing error found (no W).** Two doubtful points (D1, D2), both with the proposal "keep".

## Findings

### D1 -- C13 (and L6 below it) read taller on F.Cu than drawn, but not clearly by design

- **Place:** C13 (F.Cu, lands at (785.8, 143) / (824.8, 143)); L6 (F.Cu, (785.05, 178.1) / (825.05, 178.1)).
- **Photo (copper):** free top / bottom edges, `measure.py C edgeline F.Cu ... --angle 90` on the free parts beside
  the traces: C13.1 top 133.30 / 133.32, bottom 152.93; C13.2 top 133.22, bottom 152.91 / 153.14 -> height raw ~19.7
  -19.8, **design ~19.9-20.0**. Vertical cuts (`cut F.Cu 820,143` / `830,143 --angle 90`): 19.79 / 19.88 raw. L6.1 top
  168.05-168.13, bottom 187.95-188.09; L6.2 top 167.9-168.1, bottom 187.94-187.97 -> **design ~20.0-20.1**. Widths are
  normal (C13.2 815.49-834.28 = 18.79 raw, 18.99 design; L6.1 19.1 raw).
- **The rest of the F.Cu 0402 group** (same method, 26 lands): heights (board y) design 18.5-19.8, mean ~19.35;
  widths (board x) 17.7-19.5, mean ~18.6. So C13 / L6 stand ~0.6-0.7 above the F.Cu group's mean height, ~1.0 above
  the drawn 18.95. For comparison C20 on B.Cu (which now has its own type) stands ~0.7-1.2 above its B.Cu
  neighbours (see below).
- **Photo (mask):** on F.Mask the tinned (silver) areas of C13 / L6 are exactly as tall as their neighbours' (`rect
  F.Mask ... --hint 18,18`: C13.1 18.6, C13.2 18.67, L6.1 18.58, L6.2 18.57, C12.2 18.64, L7.2 18.72), and the opening
  heights (saturation-channel `edges F.Mask` at x 820 / 830) read ~24.7 for C13.2, ~25.0 for L6.2, ~24.7 for L7.2,
  ~24.0 for C12.2 -- no clear step. Unlike C20 (where the B.Mask openings are ~1-1.5 taller than C21's), the mask
  photo gives C13 / L6 no support.
- **Drawing:** C13 / L6 lands 18.95 x 18.95 (P39 / P40 types).
- **Proposal:** keep (one rule per type: the excess is at the top end of the F.Cu group's spread and the mask photo
  shows the same lands as the others). If the orchestrator prefers to follow the C20 precedent, the shape would be
  18.95 x ~20.0, on C13 and L6 together.

### D2 -- F.Cu pour cusps above U5.2-U5.4 slightly longer than the photo's (zone fill, not a land)

- **Place:** F.Cu (732.8, 416.4), (683.0, 414.6), (793.5, 415.4) (and smaller at (716.0, 410.0), (757.7, 412.7)).
- **Photo / tool:** `zonecheck.py C F.Cu --work r8x --box 630 380 815 455`: 0 MISSING, 8 EXTRA, all <= 17 mil^2 and
  <= 2.7 thick. They are the sharp tips of the GND fill where two clearance arcs meet (via ring + U5's rounded land
  corner); on the photo the same cusps stop ~2-2.5 mil earlier (crop `u5_cusp.png`). The pour edges themselves lie on
  the photo's edges along U5.2-U5.4 (`u5_pour_fill.png`).
- **Proposal:** keep (KiCad fill geometry, only the last ~2 mil of a tip; nothing to do with the land change).

## Checked and found right

| # | What | Photo (measure.py) | Drawing | Verdict |
|---|---|---|---|---|
| 1 | **U4.7 chamfer** (B.Cu, bottom-left) | `edgeline B.Cu 1277.5 247.5 1289 259 --angle -45`: 11 points, rms 0.14, direction 46.4 deg, x-y = 1030.0 raw (1030.07 design); meets the left edge (raw 1275.96, design 1276.0) at y ~246.0 | cut line x-y = 1030.03 from (1276.13, 246.10) to (1290.41, 260.38), legs 14.28 | right: on the photo's edge within 0.05; the lower end lies in the GND pour (no edge there), so the leg length follows the drawn bottom edge |
| 1 | U4.7, rest of the land | left / right edgelines raw 1275.96 / 1314.14 (rms 0.21 / 0.17) -> width 38.08 design, centre 1295.05; top edge = the strip at 186.87 (zone, as before); bottom joins the pour | 1276.13-1313.93 (37.80), centre 1295.03, y 188.38-260.38 | right (0.28 in width = noise) |
| 1 | BUCK_SW trace beside the chamfer | `cut B.Cu ... --angle -45 --dark` across the gap: 6.03 raw at x+y 1551, 5.85 at 1556 (design 6.1 / 5.95); trace diagonal edge at x-y 1021.57 raw | gap chamfer - trace 5.66-5.69 (the trace's diagonal edge at x-y 1022.03) | right (drawing ~0.3 tighter: noise; above the 0.1 mm rule) |
| 2 | **C20** lands, four sides (B.Cu) | C20.1: L 915.67-915.75, R 934.62-934.70, T 28.39-28.45, B ~48.4 (48.0-48.9 along the edge) -> 18.87 x 19.86 design; C20.2: L 954.84-954.89, R 973.88-973.89, T 27.64-27.66, B 47.65 (beside the trace) -> 18.9 x 19.9 | C20.1 915.78-934.74 x 28.43-48.40; C20.2 954.78-973.74 x 27.64-47.62 (18.95 x 19.97, the two lands 0.79 apart in y as on the photo) | right: every side within 0.15 |
| 2 | C20 taller than the other 0402s | vertical cuts: C20 19.98-20.05 raw; C21 19.0-19.3 (C21.2 18.98 / 19.26), C24 18.6-19.0; side edgelines: C21 height 19.18 raw, C19 18.7-19.0 | own type 19.97 tall, others 18.95 | right (C20 ~0.9-1.0 taller on the photo) |
| 2 | XTAL1 trunk gap to C20.1 | `cut B.Cu --angle 90` at x 919 / 923 / 927 / 931: gaps 3.49 / 3.75 / 4.22 / 4.39 raw (the land's bottom slopes 48.9 -> 48.1), mean 3.96 raw = 4.06 design; trunk centre 53.87-54.09 raw | gap 4.24, trunk at y 54.14 | right (0.2 = noise) |
| 2 | C20 on B.Mask (what the mask photo shows) | silver (tinned) areas: C20.1 18.9 x 18.4, C20.2 17.9 x 18.7 -- the **same height as C21's** silver (17.9-18.3 x 18.05-18.8); on C20 the silver sits 0.6-1.5 inside the copper edges (C21 ~0.45). The **openings** (mask edge, saturation channel, at x 929 / 964): C20.1 ~25.3 -> ~51.0 (~25.8 tall), C21.2 ~158.4 -> ~182.5 (~24.2): C20's opening ~1-1.5 taller | openings 24.95 x 25.97 (C20) vs 24.95 x 24.95; the XTAL1 window below C20.2 over the exposed trace | right: the openings support the taller type; the tin finish does not show it |
| 3 | **0402 lands, B.Cu** (C1, C6, C9, C18, C19, C21, C23, C24, C26, R1, R10, R11, R19, R24; middle +-5.5 of each free side) | heights raw 18.44-19.26 (mean ~18.85 -> 18.75 design); widths raw 18.4-19.9 (mean ~19.2 -> 19.1 design; the widest, 19.5-19.9 raw, are C23, R10, R11.1, R19.1, R24.2 -- P39 and P40 alike, next to members of the same types at 18.4-19.2, so scatter, not a type); pitches C23 39.03, C24 39.85, L7 39.89, C19 39.56 | 18.95 x 18.95; P39 / P40 / P41 | right |
| 3 | **0402 lands, F.Cu** (C7, C12, C14, C22, C25, C27, L7, L27, R22, R25, R26) | heights (board y) design 18.5-19.8, mean ~19.35; widths (board x) 17.7-19.5, mean ~18.6 (C7.2 the narrowest, 18.2: L 1221.50 / R 1239.47 raw) | 18.95 x 18.95 | right: F.Cu reads y-long / x-short, B.Cu the opposite (y-short / x-long) by about the same amount, so it is the photos, and the drawn square is the mean of both faces; C7.2's 0.8 is one member within the spread |
| 3 | C1.1 bottom edge (B.Cu) | `edgeline B.Cu 1262 164 1278 164 --angle 90`: 17 points, fit 164.15 raw (rms 0.37, ragged 163.3-165.0) -> 164.1 design; top 144.92 raw | 145.09-164.03 | right |
| 3 | C23.2's corner next to VE022 (B.Cu) | corner recess along the bisector 0.77 (r ~1.9: plain etch, like its other corners 0.68-1.53); gap corner - VE022 ring `cut B.Cu 1194.5,271 --angle 90 --dark` 5.06 raw (5.16 design) | square corner; gap 4.94 there | right |
| 3 | 0402 corners in general | bisector recess on square lands: F.Cu 0.93-1.88 (r ~2.2-4.5, mean ~3.3), B.Cu 0.58-1.88 (r ~1.4-4.5, mean ~2.6) | square | right (etch rounding, as decided in step 3) |
| 4 | **U5** sizes and positions (F.Cu) | all 8 lands: sides within -0.3..+0.27 of the drawing on every free side (e.g. U5.3 738.60 / 754.69 / 418.33 / 450.74 raw); widths 15.97-16.25 raw, heights 32.26-32.65 raw | 16.15 x 32.40, rows y 217.9 / 434.5 | right |
| 4 | U5 corners: pins 2-8 rounded, pin 1 square | copper, bisector recess of the free corners: U5.2-U5.8 1.5-2.4 (r ~3.6-5.8, mean ~4.6). Copper alone is not decisive for U5.1 (its free bottom corners read 1.8-2.0, recess at 0.5 mil from the side 1.7-2.3 vs 2.9-3.8 on U5.2 / U5.3), but **F.Mask** is: U5.1's silver corners 1.64 / 0.94 / 0.42 at 0.5 / 1 / 1.5 mil from the side (r ~2.5-3, etch) vs U5.2 / U5.3 2.9-4.3 / 1.9-2.1 / 1.1-1.5 (r ~4.5-5); the openings show the same | pins 2-8 roundrect r 4.69, pin 1 rectangle | right |
| 4 | VCW019 to U5.6 | `cut F.Cu --angle 0 --dark` at y 228 / 230 / 232: gaps 5.99 / 5.23 / 5.90 raw; at y 232 the land edge is at 739.24 raw, on the drawn corner arc (739.36), not on the straight side (738.57) | closest gap ~4.84 (arc), 5.43 at y 232 | right (rounded corner confirmed; ~0.2-0.4 noise) |
| 4 | F.Cu pour round U5.2-U5.4 | zonecheck: 0 MISSING; edges on the photo's | -- | right, except the cusp tips (D2) |
| 5 | **U3 land widths** (F.Cu, 22 lands) | `cut F.Cu 311,Y` / `315,Y --angle 90` over the whole row: 3.23-4.14 / 3.51-4.43 raw, means 3.77 / 4.07 -> **4.12 design**; edges: U3.2 4.11, U3.12 4.23, U3.22 3.57, U3.23 3.65 design (the bottom end reads narrower; group rule) | 4.18 | right |
| 5 | U3 gaps / steps | the photo's centre steps alternate exactly in the drawn phase at all 21 steps (9-steps 8.6-9.1, 10-steps 9.8-10.3); gaps e.g. U3.2-U3.3 4.99, U3.11-U3.12 4.46, U3.12-U3.13 5.89, U3.22-U3.23 5.11 design | 4.82 / 5.82 | right |
| 5 | U3 land length / ends | `cut --angle 0` through U3.3 / U3.22 / U3.23: 12.20 / 12.44 / 12.50 raw (12.4-12.7 design); left ends 307.0-307.7 | 12.40, 307.15-319.55 | right |
| 5 | **U3.23 position** | edgelines T 407.70 / B 411.15 raw -> centre 409.43 (drawn 410.01, -0.58); U3.22 400.71 (-0.30), U3.12 305.92 (-0.09), U3.2 212.34 (+0.33), U3.1 ~202.06 (+0.05). U3.1 -> U3.23 on the photo 207.37 vs drawn 208 = 0.30 % short = the photos' known y shortening (step 4a) | 410.01 (pattern +208 from U3.1) | right |
| 6 | C13 | see D1 | | doubtful, keep |
| 7 | Others seen on the way: C26 (P41) right side joins its via neck (flare, not a wider land); U4.1-U4.6 and the U4 EP window on B.Mask; C21, C19, C24, R10, R24 crops | nothing clearly off | | right |

## Orchestrator's routing (2026-11-29)

No drawing error. D1 (C13 / L6 ~0.6-0.7 above their group on F.Cu, F.Mask shows no step): **kept** at the type (one rule per type; unlike C20, the mask photo gives no support). D2 (the F.Cu pour tips above U5.2-U5.4, <= 17 mil^2, KiCad's fill points): **kept** (zoom-level). Lands closed.
