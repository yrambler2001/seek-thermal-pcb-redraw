# Step 8: smooth zone corners (drafter zc, 2026-11-23)

## Final: symmetric outlines (user and orchestrator, 2026-11-23; replaces the per-corner arcs further down)

The user wants every board-edge outline symmetric, with one radius on all four corners. Model (orchestrator): the
original designer drew each pour / plane as the board outline shrunk evenly by one edge distance d, so its sides lie
at d from the board edge and its corners are arcs concentric with the board's corners ((80, 80), (565, 80),
(565, 645), (80, 645); board r 80), r = 80 - d, tangent to the sides by construction. The per-side differences and
the varied corner radii measured in steps 6 and 8 come from the photo's distortion near the board edges.

**Edge distance per layer.** Each layer's mean is over all its board-edge measurements with equal weight: the four
side pull-backs from the step 6 notes (edgeline, several segments per side, reading offset applied) and the corner
pull-backs from my corner rays (`measure.py edges` along 19 rays per corner from the board corner centre, d = 80 - the
mean ray distance; rays that hit traces, chips or slot ends left out as listed in the corner section below).

| layer | top | left | right | bottom | sides mean | corners (TL / TR / BR / BL) | layer mean | d used | r = 80 - d | largest measured difference from d | largest zonecheck spot along the edge (thickness) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F.Cu | 15.26 | 17.01 | 17.54 | 18.19 | 17.00 | 17.18 / 16.86 / 16.82 / no pour | 16.98 | **17.08** | **62.92** | top -1.82 | MISSING 3.0 along the top; EXTRA 3.6 along the bottom (x 171-372), 2.5 at ZF07 (the photo's edge there is at 19.2) |
| B.Cu | 15.82 | 17.57 | 17.80 | 17.16 | 17.09 | 17.03 / 17.33 / 17.23 / 18.74 | 17.34 | **17.08** | **62.92** | BL corner +1.66 | MISSING 3.2 along the top; EXTRA 4.3 at the left edge at y 549-565 (near TP7, where step 6 found the edge irregular), 2.5 in the BL corner |
| In2 | 14.65 | 16.69 | 16.37 | 17.73 | 16.36 | 16.27 / 18.00 / 15.77 / 18.44 | 16.74 | **17.08** | **62.92** | top -2.43 | MISSING 4.0 along the top (x 490-563); EXTRA 4.2 in the TR corner (the photo corner is flatter), 3.5 along the bottom |
| In3 | 15.43 | 18.04 | 16.97 | 18.16 | 17.15 | 17.62 / no pour / 15.77 / 19.00 | 17.28 | **17.08** | **62.92** | BL corner +1.92 | EXTRA 5.0 on the ragged left edge (was 4.0-4.2 there), 5.1 in the BL corner, 4.5 along the bottom; MISSING 2.5 along the top |
| In1 | 18.72 | 20.75 | 21.05 | 22.05 | 20.64 | 18.55 / 18.50 / 20.90 / 22.30 | 20.35 | **20.40** | **59.60** | TR corner -1.90, BL corner +1.90 | EXTRA 4.3 along the bottom (photo 20.7-22.9 there), MISSING 3.0 along the top |
| In4 | 18.56 | 20.42 | 20.91 | 21.52 | 20.35 | 19.71 / 18.97 / 20.70 / 22.73 | 20.44 | **20.40** | **59.60** | BL corner +2.33 | EXTRA 4.6 in the BR corner (chipped copper), 3.7 along the bottom / BL; MISSING 3.0 along the top |

(In3's bottom is the mean of its two pours, 19.91 / 16.41 corrected, as step 6 drew it.)

**One d for each layer group.** The four pour layers' means (16.98 / 17.34 / 16.74 / 17.28) agree within 0.6, and
the two planes' (20.35 / 20.44) within 0.1, so each group gets one design value: pours **d 17.08** (the mean of the
four layer means), planes **d 20.40** (the mean of the two). Both stay above the board's 15-mil edge clearance rule.
The pours' 17.08 is 0.6 off In2's own mean (the largest layer difference) and 0.3 off B.Cu's; In2's top edge is the
one most distorted on the photo (14.65 there against 17.73 at the bottom). For information: the side means alone
give 16.90 / 20.50, 0.18 / 0.1 from the values used.

**What changed (17 zones in 6 files).** Every side that follows the board edge now lies on x = d, x = 645 - d,
y = d or y = 725 - d. Every board corner the outline follows is `{arc: [corner centre, 80 - d, ...]}` over its
quadrant, and a corner that only part of a zone covers (the outline leaves the edge mid-corner) uses the same
circle: ZB01 BL (from the free edge y 690.1, now 134.21-180 deg), ZB03 / ZB04 BR (to / from the free tips y 688.4
and x 603: 0-43.61 / 52.85-90 deg), Z2N01 BR (from the J3_1 line y 657.2: 11.18-90 deg). Zones on one layer share
one edge line and one corner circle (ZB03 / ZB04; ZP02 / ZP03 / ZP04: the slot ends now meet x 624.6 and x 20.4).
Inner edges, splits, slots, necks and holes are unchanged. Where an outline leaves the edge, only its meeting
point moved onto the new edge line: along the inner edge when that edge is slanted. Those points are
ZB01 [345, 15.82] -> [343.968, 17.08], ZB05 [510, 15.82] -> [510.962, 17.08] / [627.2, 99.5] -> [627.92, 99.18] /
[627.2, 191.5] -> [627.92, 191.654], ZF02 [627.46, 95.9] -> [627.92, 96.086], ZF07 [19.2, 590.5] -> [17.08, 588.986],
ZX02 [17.01, 392.93] -> [17.08, 393.0] / [17.01, 357.39] -> [17.08, 357.32] and Z2N01 [16.69, 563.4] -> [17.08, 562.856].
One point was added: ZP04 [20.4, 640.04], where the y 637 slot's lower edge meets the left side. Changed zones:
ZF01 ZF02 ZF06 ZF07 (F.Cu), ZX02 (F.Cu), ZB01 ZB03 ZB04 ZB05 (B.Cu), Z2N01 (In2), Z3N01 Z3N02 Z3N04 (In3),
ZP01 (In1), ZP02 ZP03 ZP04 (In4). Each note ends with `step 8 (user: symmetric outline): ...`.

**Checks (private build `zc`).**
- `draw.py A --work zc --drc`: no PROBLEM line, readback 0 differences, DRC 0 violations, 0 unconnected (2 excluded:
  VL010 / VL011 as decided); 58 fill pieces, as before.
- `trackcheck`: F.Cu 111, In1 1, In2 19, In3 22, In4 3, B.Cu 68 groups joined, 0 open, 0 extra joins, 0 loose.
  **No connection changed.**
- `view.py --work zc` at all 22 board corners (zoom 6, 100-mil crops): every outline is smooth and concentric with
  the board corner.
- `zonecheck` over each whole layer, compared with the shared build (step 6 sides), in the band along the board
  edge: the new spots are the expected ones from the photo distortion. Pours: MISSING along the top 1.5-3 (up to
  4.0 on In2's top right) where the drawn top moved in by 1.3-2.4. Planes: EXTRA along the bottom 1.5-4.3 where the
  photo's bottom lies 0.3-2.5 further in. The few spots above 3 mil are at places already known as irregular: In3's
  ragged left edge and BL corner, In4's chipped BR corner, B.Cu's left edge near TP7, the flat In2 TR corner, and
  ZF07, whose photo edge is at 19.2.

---

## Earlier in step 8: tangent corner arcs (superseded by the symmetric outlines above)

The user saw in KiCad that the pour / plane outlines are not smooth at the board's rounded corners: where a corner
arc ends, the straight side starts with a visible step or kink. Cause: step 6 drew each side at its own measured
pull-back, but each corner arc was centred on the board outline's corner centre (concentric), so the arc could not
meet both sides; the gaps (up to 3.4 mil) were bridged by straight 10-mil pieces. This log lists every corner found,
what was decided and the photo numbers behind it. All values in mil, angles in degrees (0 = +x, 90 = +y down).

## How the corners were found

A small script read the zone decision files and, for every `arc` item, computed where it meets the points before and
after it: the gap (step) and the change of direction (kink). Arcs that end on purpose in a corner (the H1 clearance
arcs of ZF03 / Z3N01 / Z3N02 / ZP02, K6's relief arc in ZF05, the relief pockets in ZB01's holes) were left alone.
Every board-corner arc had a step or kink above 1 degree except two (see "left as they are"). One traced corner
(ZB05, B.Cu top right, 16 points) ended 0.87 outside the right side.

## How each corner was redrawn

- The straight sides stay exactly where step 6 drew them. The new arc is tangent to both drawn side lines: centre at
  distance r from each line, end points on the two lines. Where a side is tilted on the photo (accepted in step 6),
  the arc is tangent to the drawn line as it is.
- Radius: re-measured on the photo. `measure.py edges <layer>` along 19 rays every 5 degrees from the outline corner
  centre ((80, 80), (565, 80), (80, 645), (565, 645)), r 40-79, outermost light->dark crossing (the pour edge), with
  each layer's threshold and reading offset as step 6 used them (F.Cu --thr 160, +0.25; B.Cu Otsu, -0.2; In1 --thr
  183, In2 175, In3 163, In4 170, -0.25). Rays that hit something else were left out (named in the table).
  Then the least-squares radius of an arc tangent to the two drawn sides (arithmetic on these points only).
- Rule: the fitted r is used when it fits the photo clearly better than the existing r (rms at least 0.25 lower and
  the radii at least 1 apart); otherwise the existing r stays (with its new, tangent centre). For each corner the
  photo corner's own curvature (a free circle through the same points) is given for information.
- One-sided corners (the arc meets a straight side at one end and a free edge, a trace line or a slot edge at the
  other): tangent to the one side; r and the centre's position along that side from the photo the same way; the arc
  now meets the other edge where the new circle crosses it.
- The 10-mil joining pieces are gone. Their end points that lay on the side lines stay (they are collinear and change
  nothing); three end points that were only the meeting point of a joining piece were replaced or dropped (ZB01 BL,
  ZP04 BR / BL, Z2N01 BR, named in the table).

## Corners changed (21 corners in 12 zones)

"Before" = step / kink where the old arc met each side. "rms" = the photo points' distance to the tangent arc.

| layer | zone | corner | before | old arc (cx, cy, r) | new arc (cx, cy, r) | photo r (19 rays unless noted) |
|---|---|---|---|---|---|---|
| F.Cu | ZF02 | TL | left 0.18 / 1.0, top 1.93 / 10.9 | 80, 80, 62.81 | 83.56, 81.81, **66.55** | fit 66.55 rms 1.70 (old r 2.01, arc 1.3 outside on average); own curvature 58.45 |
| F.Cu | ZF02 | TR | top 1.57 / 8.9, right 0.71 / 4.1 | 565, 80, 63.17 | 564.29, 78.43, 63.17 (kept) | fit 64.95 rms 2.00 vs 2.06: not clearly better; photo corner not circular (61.1-62.8 at 270-315, 63.7-65.5 at 320-360) |
| F.Cu | ZF01 | BR | right 0.74 / 4.2, bottom 1.39 / 7.9 | 565, 645, 63.2 | 568.8, 648.15, **58.66** | fit rms 0.77 (old r 1.53, photo 1.3 outside); own 60.75 |
| B.Cu | ZB01 | TL | left 0.50 / 2.9, top 1.25 / 7.1 | 80, 80, 62.93 | 80.5, 78.75, 62.93 (kept) | fit 63.72 rms 1.55 vs 1.57 |
| B.Cu | ZB01 | BL (one side: left 17.57; other end the free edge y 690.1) | left 1.23 / 7.0 | 80, 645, 61.2 from 132.53 | 78.77, 642.64, 61.2 (kept) from 129.15; meets y 690.1 at x 40.13 (was the point [38.63, 690.1]) | 10 rays 135-180 (the pour's part): r 61.2 with fitted centre height rms 0.27; free fit 66.22 rms 0.18, not clearly better |
| B.Cu | ZB05 | TR (traced) | traced polyline, ended 0.87 outside the right side | 16 traced points | 562.47, 80.55, **64.73** | fit rms 1.88; photo corner not circular (61.1-62.3 at 270-315, 63.7-65.1 at 320-360); own 60.31 |
| B.Cu | ZB03 + ZB04 | BR (one circle for both zones; ZB03 ends at its free tip y 688.4, ZB04 starts at its free tip x 603) | ZB03: arc r 62.2 + straight piece + arc r 62.7 (kink 7.3); ZB04: bottom 0.14 / 0.8 | 565, 645, 62.2 / 62.7 | 564.5, 645.14, 62.7 (kept); ZB03 0-43.63, ZB04 52.12-90 | 17 rays (45 / 50 left out: the gap at C14.2): fit 61.23 rms 0.40 vs 0.56 |
| In1 | ZP01 | TR | top 0.12 / 0.7, right 2.45 / 13.8 | 565, 80, 61.4 | 568.67, 74.0, **55.28** | fit rms 0.67 (old r 1.89, photo 1.7 outside); own 56.35 |
| In1 | ZP01 | BR | right 0.04 / 0.2, bottom 0.96 / 5.5 | 565, 645, 58.91 | 567.91, 646.91, **56.04** | fit rms 1.01 (old r 1.30, photo 0.8 outside); own 55.02 (see doubtful 3) |
| In1 | ZP01 | BL | bottom 0.20 / 1.2, left 1.50 / 8.5 | 80, 645, 57.75 | 82.31, 641.39, **61.56** | fit rms 0.53 (old r 1.23, arc 1.1 outside); own 59.27 |
| In1 | ZP01 | TL | left 2.42 / 13.6, top 0.39 / 2.2 | 80, 80, 61.67 | 77.26, 75.23, **56.51** | fit rms 0.91, crossings r <= 68 (230 read 70.1, beyond the edge) (old r 1.77, photo 1.6 outside); own 60.48 |
| In4 | ZP02 | TR | right 1.99 / 11.3, top 0.36 / 2.1 | 565, 80, 61.08 | 567.01, 75.64, **57.08** | fit rms 1.09 (old r 1.58, photo 1.0 outside); own 55.61 |
| In4 | ZP02 | TL | top 1.07 / 6.1, left 0.79 / 4.5 | 80, 80, 60.37 | 80.79, 78.93, 60.37 (kept) | fit 61.34 rms 0.14 vs 0.31 (within 1 mil) |
| In4 | ZP04 | BR | bottom 0.36 / 2.1, right 0.97 / 5.5 (joining piece cut at the slot) | 565, 645, 58.12 | 565.97, 645.36, 58.12 (kept); right side now x 624.09 up to the slot edge ([623.68, 639.21] -> [624.09, 639.21]) | copper chipped from 7 to 58 deg (rays 10-55 left out): clean rays fit 56.06 rms 1.32 vs 1.38 |
| In4 | ZP04 | BL | slot-edge piece 12.5, bottom 1.13 / 6.5 | 80, 645, 57.35 | 84.22, 639.68, **63.8** from 179.68; starts on the slot edge y 640.04 at x 20.421 (the point [21.55, 640.04] dropped) | 16 rays 90-165 (170-180: the slot end): fit rms 0.83 (old r 2.18, arc 2.2 outside); own 57.12 |
| In2 | Z2N01 | TR | top 3.43 / 18.9, right 1.71 / 9.7 | 565, 80, 61.92 | 555.3, 87.98, **73.33** | fit rms 1.18 (old r 3.64, arc 3.1 outside: the photo corner is much flatter); own 70.75 |
| In2 | Z2N01 | BR (one side: bottom 707.27; other end the J3_1 line y 657.2) | bottom 1.68 / 9.5 | 565, 645, 63.95 from 11 | 571.0, 653.77, **53.5** from 3.68; meets y 657.2 at x 624.39 (was the point [627.78, 657.2]) | 13 rays 30-90 (0-25 hit the J3_1 trace): fit rms 1.24 (0.20 over 30-60); r 63.95 tangent 1.68 at its best position |
| In2 | Z2N01 | BL | bottom 0.68 / 3.9, left 1.72 / 9.8 | 80, 645, 61.59 | 83.22, 640.74, **66.53** | fit rms 0.77 (old r 1.63, arc 1.5 outside); own 61.42 |
| In2 | Z2N01 | TL | left 0.57 / 3.3, top 1.47 / 8.4 | 80, 80, 63.88 | 80.57, 78.53, 63.88 (kept) | fit 65.51 rms 2.13 vs 2.18; photo corner irregular (64.4-65.5 at 180-235, 59.1-62.6 at 240-270); own 57.99 |
| In3 | Z3N01 | TL | left 0.50 / 2.9, top 2.11 / 11.9 | 80, 80, 62.46 | 83.66, 81.05, **65.62** | crossings r 55-66 (scratches beyond the edge left out): fit rms 1.25 (old r 1.54, arc 1.1 outside); own 59.34 |
| In3 | Z3N04 | BR | right 0.03 / 0.2, bottom 1.16 / 6.6 | 565, 645, 63.0 | 571.64, 650.45, **56.39** | crossings r 55-66: fit rms 1.31 (old r 2.31, photo 1.9 outside); own 60.18 |

Per layer: F.Cu 3 corners, B.Cu 4 (BR spans ZB03 and ZB04), In1 4, In2 4, In3 2, In4 4. Every changed corner now
meets its sides with 0.00 step and 0.00 degree kink (checked on the decision files' own points).

## Left as they are

- In3 Z3N02 BL: tangent to the left side already (step 6c review), 0.12 step / 0.69 degree kink at the bottom:
  below the ~1 degree limit, not changed. For information: the photo fit there gives r 65.40 rms 1.13 vs 1.53 for
  the drawn 61.96.
- No other zone has a board-corner arc or a traced corner (F.Cu has no pour in the BL corner, In3 none in the TR).

## Checks (private build `zc`)

- `draw.py A --work zc --drc`: no PROBLEM line, readback 0 differences, DRC 0 violations, 0 unconnected (2 excluded:
  VL010 / VL011, as decided).
- `trackcheck`: F.Cu 111, In1 1, In2 19, In3 22, In4 3, B.Cu 68 groups joined, 0 open, 0 extra joins, 0 loose
  (unchanged).
- `view.py --work zc` (overlay, zoom 6, 100-mil crops) at all 21 corners: every outline is smooth and runs on the
  photo's pour edge except where listed below.
- `zonecheck --box` at each corner (fixed thresholds as above), largest spots along the corner outline, before ->
  after (thickness in mil; other spots in the boxes, e.g. reliefs and stains, are unchanged):

| corner | before | after |
|---|---|---|
| F.Cu TL | EXTRA 2.6 (53 mil^2) | EXTRA 3.8 (113) at x 51-95 along the top |
| F.Cu TR | MISSING 2.5 (51), EXTRA 2.1 (34 + 30) | MISSING 2.1 (81) on the right, EXTRA 3.5 (138) along the top |
| F.Cu BR | MISSING 1.5 (12), EXTRA 1.5 (16) | MISSING 1.8 (37) at the bottom |
| B.Cu TL | EXTRA 2.6 (46) | EXTRA 3.7 (94) along the top |
| B.Cu TR | none on the corner (traced) | MISSING 2.5 (72) on the right, EXTRA 3.0 (105) along the top |
| B.Cu BL | - | unchanged |
| B.Cu BR | - | MISSING 1.4 (4) |
| In1 TL | EXTRA 2.0 (9) and 2.1 (7) on the outline (plus stains inside the pour, unchanged) | those gone; MISSING <= 2.0 (4-6) on the left side at y 55-90 |
| In1 TR | EXTRA 2.1 (27) + 1.5 (9) on the right, MISSING 1.4 (5) | MISSING 2.0 (21) + 1.4 (6) on the right side at y 68-90, EXTRA 1.5 (6) |
| In1 BL | MISSING 1.6 (4), EXTRA 2.5 (24) at the bottom end | MISSING gone, EXTRA 2.5 (24) unchanged |
| In1 BR | MISSING 2.0 (9 + 8), EXTRA 1.8 (20) | MISSING 2.0 (13 + 11 + 10), EXTRA 2.1 (29) |
| In2 TL | EXTRA 4.2 (107), MISSING 1.8 (36) | EXTRA 5.0 (160) along the top, MISSING <= 1.5 |
| In2 TR | MISSING 3.0 (40), EXTRA 3.2 (51) | MISSING 2.7 (25), EXTRA 2.1 (20) + 1.8 (22) |
| In2 BL | EXTRA 2.5 (65), MISSING 1.5 (10) | EXTRA 3.0 (66) at the bottom |
| In2 BR | MISSING 2.0 (14 + 15), EXTRA 3.6 (22) | MISSING 2.5 (25) + 2.0 (18 + 15) at the bottom, the EXTRA gone |
| In3 TL | EXTRA 1.4 (10) | EXTRA 2.7 (68) along the top |
| In3 BR | MISSING 2.5 (126) | MISSING 3.0 (82) at the bottom |
| In4 TL | none | none |
| In4 TR | EXTRA 1.5 (14) | EXTRA 2.1 (21 + 19) along the top |
| In4 BL | EXTRA 2.5 (27) | EXTRA 2.5 (57) at the bottom, 3.0 (46) at x 20-25 / y 640-660 |
| In4 BR | EXTRA 3.5 (39) + 2.5 (14), MISSING 2.2 (72) | EXTRA 4.3 (116) over the chipped copper, MISSING 2.0 (54) |

## What remains different from the photo, and why

The brief's check (no spot thicker than ~1 mil at a changed corner) is met at In4 TL, B.Cu BL (its 2.5 spot is on
the free bottom edge, unchanged) and nearly at B.Cu BR (one 1.4 spot, 4 mil^2). Every other corner already had
1.5-4 mil spots before, and they come from three things the tangent arc cannot remove while the sides stay where
step 6 drew them:

1. **The accepted side tilts.** Each side is drawn at its mean pull-back; near the corners the photo's edge lies up
   to 1.5-3 mil off that line (top edges tilt -0.3..-0.4 deg, bottom edges +0.4..+0.6 deg on every layer). The old
   concentric arcs ended 1-3.4 mil away from the side lines and hid part of this in the step; a tangent arc has to
   reach the drawn line. So the TL corners (F.Cu, B.Cu, In2, In3) now show EXTRA 2.7-5.0 along the top end of the
   arc (the photo's top edge there is lower than the drawn mean top line), and the bottom corners show MISSING
   1.8-3.0 along the bottom (In2 BR, In3 BR, In1 BR, F.Cu BR, In4 BR).
2. **Non-circular photo corners.** The F.Cu and B.Cu TR corners are not circular on the photo (they cut in at
   270-315 deg and bulge out at 320-360 deg); no tangent arc follows them closer than ~2-3 mil. B.Cu's traced
   corner followed the photo exactly but ended 0.87 off the right side; it is now a tangent arc like F.Cu's.
3. **Damage.** In4 BR: the copper is chipped from about (621, 650) to (596, 694) (step 6 noted it); the arc is drawn
   over the chip. In4 BL: the edge just below the y 637 slot is ragged (x 21-24 at y 640-660).

## Doubtful / for the orchestrator

1. Radius rule: where the fitted r was not clearly better, the old r stayed (F.Cu TR, B.Cu TL, B.Cu BR, In2 TL,
   In4 TL, In4 BR, and B.Cu BL's one-sided arc). At the three corners with the largest spots, a radius chosen for
   the smallest largest-deviation instead of the least-squares one would trim them (B.Cu TL r 67.4: 3.3 -> 2.4;
   In2 TL r 68.6: 4.4 -> 3.1; F.Cu TR r 65.8: 3.5 -> 3.0, measured on the rays) at the cost of ~1-1.5 MISSING on the
   side parts of the arcs. Not done: the brief asks for the photo's radius, not a best compromise.
2. Several radii changed a lot (In2 TR 61.92 -> 73.33, In2 BR 63.95 -> 53.5, In4 BL 57.35 -> 63.8, In1 TR 61.4 ->
   55.28): the old values were the mean distance from the outline corner centre (right for a concentric arc), not
   the corner's curvature; the photo points support the new ones (rms numbers above).
3. In1 BR: the laminate strip outside the pour is broken away at the corner, so the copper meets the board's broken
   edge there; the copper seen is still a lower bound of the pour, and the fit (r 56.04) follows it.
4. In3 Z3N02 BL was left (below the threshold); if the orchestrator wants every corner on the same footing, the photo
   suggests r 65.40 there (rms 1.13 vs 1.53).
