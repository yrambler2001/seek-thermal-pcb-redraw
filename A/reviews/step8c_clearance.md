# Step 8c: the remaining copper clearance spots to 5 mil (drafter `cl`, 2026-11-23)

Scope: the 12 tight spots in the brief (DRC after the step 8a land fixes, all-track-errors). Rule (the user's
choice): move the copper that is left by the small amount needed (up to ~0.65 mil, the photo's measurement noise)
so the drawn gap is at least 5.05 mil (a margin over KiCad's 5.0 for nm rounding); a spot that needs more goes back
to the user. Only tracks and vias were moved; no land, footprint or part was touched.

**Result: 9 spots fixed (12 entries changed), 3 left for the user (spots 4, 5 and the R3.8 part of 7).** DRC of
the private build: 23 clearance errors -> 8 (exactly the spots left for the user), 0 unconnected, readback 0
differences, no new clearance pair below 5.05 anywhere (the pre-existing pairs at 5.000-5.03 elsewhere are
unchanged). trackcheck: F.Cu 111, B.Cu 68, In2.Cu 19, In3.Cu 22 (and In1 1, In4 3) groups joined, 0 open, 0
extra joins, 0 loose.

## Method

- Photo positions with `measure.py` on the registered photos: trace centrelines with `cut` across the run at
  several spots (angle 90 for horizontals, 0 for verticals, 45 / 135 for diagonals; x+y or x-y for diagonals), via
  centres with `circle` (ring edge, on F.Cu and B.Cu, and the inner layer where the via has a pad), photo gaps with
  `cut --dark` across the gap at its narrowest point.
- Design gap = raw photo gap corrected for the layer's reading offset (step 5a width survey): F.Cu reads copper
  0.5 narrow (gap -0.5), B.Cu 0.4 wide (gap +0.4), In2 / In3 0.5 wide (gap +0.5). Note: the brief wrote "inner gaps
  -0.5"; the width table (inner offset -0.5: copper reads wide) and the earlier notes (e.g. the In2 J3_3 trace) give
  +0.5, which is used here. It changes only the quoted design photo gaps of spots 2 and 9 (by 1 mil), not a
  decision: every move is bounded by the item's measured centreline, not by the photo gap.
- Moves: a straight run moves parallel to itself, its corner points slide along the unchanged neighbouring
  segments, so every segment stays exactly 0 / 45 / 90 degrees. A via moves with the track ends and joins that
  name it; where a named stub had to stay horizontal its other end was moved with it. The drawn gaps were computed
  from the build's readback and confirmed by KiCad's DRC.

## Spots

### 1. B.Cu: J3_18 (TBM016) diagonal vs the USB_DM_CONN via VL031 (296.1, 545.5): 4.67 -> 5.10, fixed

- Photo: TBM016's SW diagonal x+y 821.01 / 821.34 / 821.04 / 821.17 / 820.87 (cut 45; earlier 821.35 / 821.23 /
  821.08; drawn 821.2). The parallel J3_22 diagonal (TBS016) just SW of it: 809.93 / 809.93 / 809.95 / 809.90 (drawn
  809.8): TBM016 is already only 5.06 from it, so TBM016 cannot move. VL031 ring centre B.Cu (296.16, 545.71) d
  17.14, F.Cu (296.53, 545.87) d 17.02 (circle): the drawn via sat 0.19 mil SW of its B.Cu centre, toward the trace.
  Photo gap ring - trace 4.47 raw (cut 45 --dark through the via centre) = 4.9 design.
- Decision: **VL031 (296.1, 545.5) -> (296.4, 545.8)** (0.42 mil, square to the diagonal; 0.26 / 0.15 mil from its
  B.Cu / F.Cu ring centres). The two stubs that start at it stay horizontal: TBR001's stub corner (297.2, 545.5) ->
  (296.9, 545.8) (its NE diagonal x+y 842.7 unchanged), TFS005's end on the F.Cu trunk (301.0, 545.5) -> (301.0,
  545.8). Gap 4.67 -> 5.10.

### 2. In3.Cu: SPIFI_MOSI (T3006) run vs the J3_23 via VU028 (454.0, 129.8): 4.95 -> 5.05, fixed

- Photo: run y 114.91 / 114.96 / 115.46 / 115.10 / 115.62 / 115.14 / 115.08 / 114.99 at x 430-468 (cut 90; ragged
  In3 copper; earlier 11 cuts mean 115.08; drawn 115.1). VU028 ring centre In3 (454.21, 129.99) d 17.3, F.Cu (454.04,
  129.85), B.Cu (453.88, 130.11). Photo gap trace - pad 4.62 / 4.19 / 4.19 / 4.41 / 4.50 raw at x 452-456 (cut 90
  --dark; edges at x 454.2: trace 117.05, pad 121.32) = 4.7-5.1 design.
- Decision: **run y 115.1 -> 115.0** (0.1 mil; corners (322.2, 115.1) -> (322.3, 115.0), (473.9, 115.1) -> (473.8,
  115.0) on the unchanged diagonals). Gap 4.95 -> 5.05 (VU027 below the run 5.15 -> 5.25).

### 3. B.Cu: TDI (TBM013) run vs RESET_N (TBM001) run, x 466-491: 4.60 -> 5.05, fixed

- Photo at x 477 / 480 / 483 / 486 / 489 (cut 90): TDI y 273.34 / 273.01 (local bump, width 4.4) / 273.22 / 273.33 /
  273.24 (drawn 273.3); RESET_N y 265.60 / 265.42 / 265.52 / 265.52 / 265.34 (drawn 265.7 as the fit of its whole run,
  which drifts 265.3 -> 265.85 over x 475-540). Photo gap 4.25 / 3.60 (bump) / 4.23 / 4.24 / 4.36 raw (cut 90 --dark)
  = 4.6-4.8 design. RESET_N cannot move up: it is 5.12 from U5.8 above it.
- Decision: **TDI run y 273.3 -> 273.75** (0.45 mil; corners (475.3, 273.3) -> (474.85, 273.75), (490.6, 273.3) ->
  (491.05, 273.75) on the unchanged diagonals); it now sits 0.47 below its measured 273.28. Gap 4.60 -> 5.05 (all
  three segment pairs); VU067 below it 5.55 -> 5.10.

### 4. F.Cu: USB0_DM (TFS010, w 8.5) between U2.D1 and U2.E1: 4.74 / 4.55, LEFT FOR THE USER

- Photo: trace centre x 296.46 / 296.58 / 296.60 / 296.58 / 296.80 at y 361-372 (cut 0; drawn 296.6), raw width 7.43
  / 7.50 / 7.43 / 8.05 / 8.17 (design 7.9-8.7). Photo gaps (cut 0 --dark at y 364-369.5): to D1 5.13 / 5.20 / 4.97 /
  5.15 / 5.74 raw, to E1 5.24 / 5.03 / 4.60 / 4.78 / 5.33 raw = D1 4.5-5.2, E1 4.1-4.8 design. The photo itself shows
  gaps below 5 here (as the TFS010 note already says).
- Why not: the 8.5-mil trace is squeezed between two lands. The two drawn gaps add to 9.28; both at 5.05 need 10.10,
  so 0.82 mil is missing whatever the trace's position (centred at x 296.53 both would be 4.64; E1 alone at 5.05
  needs a 0.5-mil move west, leaving D1 at 4.24). Fixing it needs a narrower neck between the balls (<= 7.68 mil
  over ~15 mil of length) or smaller lands, i.e. the user's decision.

### 5. B.Cu: the J3_8 top-edge run (TBN001, y 26.5) vs C25.1 / C25.2 / R8.1 / R8.2 / C3.1, LEFT FOR THE USER

- Photo (cut 90 at x 345-500): run y 26.80 / 26.79 (C25.1), 26.61 / 26.69 (C25.2), 26.53 / 26.63 / 26.40 (R8.1),
  26.47 / 26.47 / 26.27 (R8.2), 26.25 / 26.35 / 26.20 (C3.1): it drifts from 26.8 to 26.2 west to east (drawn as one
  straight run at 26.5). Photo gaps run - land (cut 90 --dark): C25.1 3.82 / 4.25, C25.2 4.04 / 4.21, R8.1 4.22 /
  3.31 / 4.08, R8.2 4.23 / 4.11 / 4.16, C3.1 3.72 / 2.74 / 4.97 raw = about 3.1-4.7 design. The photo lands' top edges
  sit ~0.7 mil higher than the drawn ones (rough edges), so the photo gaps are smaller than the drawn ones.
- Drawn gaps and the run y each needs for 5.05: C25 4.73 (y <= 26.18, a 0.32 move), R8 4.29 (y <= 25.74, 0.76),
  C3.1 4.41 (y <= 25.86, 0.64). The run is one straight segment, so it would have to go to y 25.74: 0.72 above its
  photo centreline over R8 (local mean 26.46) and 1.06 above it at C25.1. That is clearly beyond the noise: nothing
  changed. (Moving it by only 0.32 would fix the two C25 errors and leave R8 / C3.1; not done, so the user decides
  the whole run at once.)

### 6. F.Cu: J3_8 (TFW018) vs J3_6 (TFW019) diagonals near U2.D9: 4.76 -> 5.05, fixed

- Photo: TFW019's NE diagonal x+y 406.53 / 406.51 / 406.41 (cut 45; earlier 406.45 / 406.60 / 406.43; drawn 406.5);
  TFW018's diagonal 395.19 / 395.53 / 395.67 (drawn 395.52, through U2.D9's centre, so it stays). Photo gap 5.33 /
  5.25 / 5.16 / 5.24 / 5.46 raw (cut 45 --dark) = 4.7-5.0 design.
- Decision: **TFW019's diagonal x+y 406.5 -> 406.91** (0.29 mil square to it; corners (297.4, 109.1) -> (297.4,
  109.51), (307.8, 98.7) -> (308.21, 98.7)), 0.30 mil from its measured line. Gap 4.76 -> 5.05 (all three segment
  pairs); U2.E9 on the other side 5.86.

### 7. B.Cu: TMS_SWDIO (TBM005) vs RESET_N (TBM001) 4.78 -> 5.06 fixed; TBM005 vs R3.8 4.33 LEFT FOR THE USER

- Photo: TBM001's SE diagonal x-y 251.65 / 251.80 / 251.54 (cut 135; earlier 251.66 / 251.62 / 251.61; drawn 251.6),
  its vertical above x 596.61 / 596.82 / 596.62 / 596.88 (cut 0; drawn 596.7); TBM005's diagonal x-y 240.76 (241.25
  in the flare at R3.7; earlier 240.74 / 240.78 / 240.53 / 240.49; drawn 240.6). Photo gap TBM005 - TBM001 4.39 /
  4.23 / 4.46 / 4.65 raw (cut 135 --dark) = 4.6-5.1 design. Photo gap TBM005 - R3.8's NE corner 5.47 raw (cut 135
  --dark at (590.6, 354.1)) = 5.9 design: the photo land corner is rounded.
- Decision (RESET_N pairs): **TBM001's diagonal x-y 251.6 -> 252.0** (0.28 mil NE; corners (596.7, 345.1) -> (596.7,
  344.7), (617.1, 365.5) -> (617.1, 365.1)), 0.25 mil from its measured line. Gap 4.78 -> 5.06 (all three pairs).
- Why not (R3.8): TBM005's diagonal is 4.33 from R3.8's sharp drawn land corner and 5.06 from TBM001 on the other
  side. 5.05 to R3.8 needs the diagonal 0.72 mil NE (x-y 241.62, 0.69 off its photo line) and then TBM001 another
  0.72 (x-y 253.0, 0.95 off its photo line): too much. The cause is the land corner: on the photo it is rounded; a
  corner radius of >= 1.75 mil on R3.8's land would give 5.05 with no track move (a footprint decision).

### 8. B.Cu: SPIFI_SCK (TBN005) run vs U5.4: 4.48 -> 5.05, fixed (near the limit)

- Photo: run y 85.75 / 85.68 / 85.89 / 85.61 / 85.53 / 85.54 / 85.58 / 85.61 / 85.42 / 85.37 / 85.70 / 85.60 at x
  240-310 (cut 90; mean 85.61, 85.52 over U5.4 at x 270-300; earlier 17 cuts median 85.62; drawn 85.6). Photo gap
  to U5.4's top edge 4.46 / 4.85 / 4.16 / 3.83 / 4.43 raw at x 275-295 (cut 90 --dark) = 4.2-5.3 design (rough land
  edge; 5.59 / 6.36 at the land's rounded corners).
- Decision: **run y 85.6 -> 85.03** (0.57 mil; corners (231.4, 85.6) -> (231.97, 85.03), (315.7, 85.6) -> (315.13,
  85.03) on the unchanged diagonals). It now sits 0.58 above the run's photo mean (0.49 above it over U5.4): inside
  ~0.65 but close to it. Gap 4.48 -> 5.05; TMS_SWDIO above it 7.0 -> 6.13 (with spot 11).

### 9. In2.Cu: J3_3 (T2007) diagonal vs the GND via VL052 (571.3, 635.7): 4.75 -> 5.06, fixed

- Photo: T2007's SW diagonal x+y 1227.05 / 1227.58 / 1227.84 / 1228.24 / 1227.91 (cut 45 at x 580-605; one scratched
  cut left out; with the earlier six cuts mean 1227.59; drawn 1227.5). VL052 ring centre In2 (571.19, 635.77), F.Cu
  (571.41, 635.63), B.Cu (570.95, 635.79) (circle; drawn (571.3, 635.7), x+y 1207.0 matches). Photo gap 4.95 / 3.84 /
  4.11 raw (cut 45 --dark at the closest point, scratches) = 4.3-5.5 design.
- Decision: **diagonal x+y 1227.5 -> 1227.94** (0.31 mil NE; corners (609.8, 617.7) -> (609.8, 618.14), (573.2,
  654.3) -> (573.64, 654.3), the latter on the unchanged 0.55-degree long run), 0.25 mil from its measured line.
  Gap 4.75 -> 5.06 (the J3_1 trace outside it stays 7.8).

### 10. F.Cu: the GND via VL014 (283.8, 430.0) vs L3.7: 4.35 -> 5.07, fixed (borderline)

- Photo: VL014 ring centre F.Cu (283.80, 430.01) d 16.09, B.Cu (283.70, 429.42) d 17.15, In3 (283.70, 429.68)
  (circle). Photo gap ring - L3.7's top-left corner 7.00 raw (cut 30.5 --dark from the via toward the drawn
  corner) = 6.5 design: on the photo there is no copper at the drawn land's sharp corner (the copper starts ~2.3
  mil further along that line).
- Decision: **VL014 (283.8, 430.0) -> (283.2, 429.6)** (0.72 mil, straight away from the corner; it moves away
  from TFS010 too). Its joins (B.Cu, In2, In3 spokes) follow; it still overlaps L3.8 (same net). The new centre is
  0.73 from the F.Cu ring centre (the decided position), 0.53 / 0.50 from the B.Cu / In3 centres, 0.54 from their
  mean: at the limit of the ~0.65 noise. The minimum move for 5.05 is 0.70. Gap 4.35 -> 5.07; TFS010 5.00 -> 5.60.
  Alternative for the user: a rounded top-left corner on L3.7's land (as the photo shows) instead of the via move.

### 11. B.Cu: TMS_SWDIO (TBM018) run vs the VDD via VU003 (232.6, 61.1): 4.75 -> 5.05, fixed

- Photo: run y 75.78 / 75.89 / 75.61 / 75.56 / 75.70 / 75.69 / 75.67 / 75.59 at x 222-255 (cut 90; 75.69 next to
  the via; earlier 8 cuts along the run mean 75.57; drawn 75.6). VU003 ring centre F.Cu (232.60, 61.05) d 16.02,
  B.Cu (232.54, 60.81) (circle). Photo gap 5.14 / 4.49 / 4.67 / 5.79 raw at x 230-236 (cut 90 --dark) = 4.9-6.2
  design.
- Decision: **run y 75.6 -> 75.9** (0.3 mil; corners (219.4, 75.6) -> (219.1, 75.9), (335.0, 75.6) -> (335.3, 75.9)
  on the unchanged jogs), 0.2-0.33 from its measured line. Gap 4.75 -> 5.05 (VU004 above it 5.35 -> 5.65,
  SPIFI_SCK below it 7.0 -> 6.13).

### 12. B.Cu: J3.3 vs the J3_5 via VL063 (380.9, 667.6): 4.98 -> 5.08, fixed

- Photo: VL063 ring centre F.Cu (380.94, 667.60) d 15.94, B.Cu (380.65, 667.41) d 16.94 (circle). Photo gap ring -
  J3.3's top-left corner 6.36 raw (cut 73 --dark) = 6.8 design (rounded land corner on the photo).
- Decision: **VL063 (380.9, 667.6) -> (381.05, 667.45)** (0.21 mil along the In2 J3_5 diagonal that ends on it, so
  that segment stays exactly 45 degrees), 0.19 / 0.40 from its F.Cu / B.Cu centres. TBR009's end (373.09, 667.6)
  stays inside the ring (7.96 from the centre). Gap 4.98 -> 5.08 (TBR008 5.03 unchanged).

## Entries changed

| Spot | Entry | Change |
|---|---|---|
| 1 | VL031 (vias, lower) | at (296.1, 545.5) -> (296.4, 545.8) |
| 1 | TBR001 (B.Cu se) | stub corner (297.2, 545.5) -> (296.9, 545.8) |
| 1 | TFS005 (F.Cu s) | end (301.0, 545.5) -> (301.0, 545.8) |
| 2 | T3006 (In3) | run y 115.1 -> 115.0 |
| 3 | TBM013 (B.Cu middle) | run y 273.3 -> 273.75 |
| 6 | TFW019 (F.Cu bga_w) | diagonal x+y 406.5 -> 406.91 |
| 7 | TBM001 (B.Cu middle) | diagonal x-y 251.6 -> 252.0 |
| 8 | TBN005 (B.Cu north) | run y 85.6 -> 85.03 |
| 9 | T2007 (In2) | diagonal x+y 1227.5 -> 1227.94 |
| 10 | VL014 (vias, lower) | at (283.8, 430.0) -> (283.2, 429.6) |
| 11 | TBM018 (B.Cu middle) | run y 75.6 -> 75.9 |
| 12 | VL063 (vias, lower) | at (380.9, 667.6) -> (381.05, 667.45) |

Each entry's note ends with a `step 8c:` sentence (what moved, the photo numbers and commands, gap before -> after).

## Left for the user

- **Spot 4** (U2.D1 / U2.E1 vs the 8.5-mil USB0_DM trace): 0.82 mil short between two lands; no trace position
  works (narrower neck <= 7.68 mil or smaller lands; the photo gaps are below 5 too).
- **Spot 5** (J3_8 top-edge run vs C25 / R8 / C3.1): the straight run would have to move 0.76 mil (R8), 0.72-1.06
  off its photo centreline; the photo gaps are 3.1-4.7 design (the original's own gaps).
- **Spot 7, R3.8 part** (TBM005 vs R3.8's sharp land corner, 4.33): 0.72 + 0.72 mil of track moves; a rounded land
  corner (radius >= 1.75 mil), as the photo shows, would clear it.
- Borderline moves the user may want to look at: spot 10 (VL014 0.73 from its F.Cu ring centre; alternative: a
  rounded L3.7 corner) and spot 8 (the run 0.5-0.6 mil above its photo line).

## Check (private build)

- `draw.py --drc`: no PROBLEM line; readback 0 differences; DRC 8 clearance errors (spot 5: five, spot 4: two, spot
  7 R3.8: one), 0 unconnected, the two dangling vias excluded as before. The off-45 NOTE lines are the existing
  ones (T2007's long run now 0.553 instead of 0.555 degrees).
- Drawn gaps (readback): no pair below 5.05 near any moved item; elsewhere the board's existing pairs at
  5.000-5.03 are unchanged.
- `trackcheck`: F.Cu 111, B.Cu 68, In2.Cu 19, In3.Cu 22, In1.Cu 1, In4.Cu 3 groups joined; 0 open, 0 extra joins,
  0 loose.
