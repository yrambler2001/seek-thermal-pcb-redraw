# Step 6c review 1 -- In3.Cu pours (reviewer rz3)

Independent review of the In3.Cu pours (13 GND zones Z3N01-Z3N13, 34 relief / join entries J3N01-J3N34) against
the 6BottomMinus2Internal photo. I used the photos and the shared build only: view, items, measure, zonecheck and
trackcheck. I did not open the decision files, the drafters' reports, the step 6a surveys or the netlist
readings. Drawn widths and gaps come from the board read-back (the same geometry items.py lists). Small helper
scripts only ran `measure.py cut / edges` at points I chose, and did the same cut on the drawn copper. I checked
the shared build twice (06:22 and 06:48): the In3 zones, fills and joins were the same both times.

Reading offset used throughout: In3 copper reads 0.5 mil wider than the design. So a copper width is corrected
as raw - 0.5, a gap / relief / anti-pad width as raw + 0.5, and a single copper edge moves by 0.25. Below,
"photo x / y" means the corrected value unless it says "raw". Noise is about 0.3-0.5 mil.

## Summary

| class | count | items |
|---|---|---|
| wrong | 3 | W1 H1 relief ring sits ~1.2 mil too far out (H1's drawn In3 pad is d 141, the photo's is ~139); W2 bottom-right corner arc bulges 1.2-2.0 mil past the right edge; W3 bottom-left corner pulls in 0.7-1.9 mil where the left edge still runs straight |
| doubtful | 1 | D1 ragged stretches of the left pour edge (y 195-209, 247-300, 355-395) and a dent in the bottom-left arc: most likely edge damage |
| ok | everything else | all 38 GND vias and H1 joined / isolated as on the photo, every spoke direction right; 76 spokes, ~110 relief gaps, 36 anti-pads, 26 track gaps, top / right / bottom edges, top-left arc, necks, islands; every zonecheck blob above ~6 mil^2 explained. Minor notes O1-O4 |

trackcheck (`trackcheck.py A In3.Cu`): 22 groups joined, 0 open, 0 extra joins, 0 loose. The photo supports
this (see "Connectivity").

## Findings

### W1 -- wrong: H1 relief on In3, ring ~1.2 mil too far out (centre (97.25, 480.9))

- What the photo shows: H1's In3 pad (light ring around the hole), a dark relief gap all round, and one spoke
  at N (x ~97, y 402-414). The pour exists only over the top half (about -160 to -30 deg). Elsewhere the gap
  opens into bare laminate.
- Pad edge, measured along 23 rays (`measure.py edges In3.Cu` from r 62 to r 76 every 15 deg): median r
  **69.57** photo. Gap inner edge from dark radial cuts (`cut --dark`, 12 rays between -120 and -35 deg):
  r 68.5-69.6, mean **~69.2** photo.
- Gap outer edge (the pour's edge), same cuts: r 77.7-79.2, mean **~78.8** photo. Gap width 8.4-10.1 raw-corrected
  (mean ~9.6).
- Drawing: H1's In3 pad polygon is **r 70.5 (d 141.0)**; items.py lists 138.93, which is the F.Cu size. The relief
  keep-out runs from r 69.98 to 80.20, so the drawn copper ends at r 70.47 and the pour starts again at r 80.19.
  The gap width is right (9.7); the whole ring is **1.0-1.4 mil too far out** on both edges.
- zonecheck shows this as thin crescents around the whole ring: EXTRA (136.5, 424.4) 61 mil^2, (81.0, 413.5)
  37, (108.2, 412.2) 24 and (148.6, 527.6) / (135.8, 538.4) / (79.1, 547.2) along the pad edge; MISSING
  (72.8, 406.5) 50 mil^2, (135.3, 411.3) 18, (106.6, 402.3) 16, (118.5, 404.3) 9 along the outer edge. Toward
  the BUCK_MODE track at the lower right, the pad-to-track gap is drawn 7.4 and reads 8.8 on the photo.
- Spoke: N only on both. Photo 6.46-6.64 raw = **6.0-6.1** at y 405-409, centre x 97.2-97.3. Drawn 6.40, centre
  97.25. ok.
- Suggested change: H1's In3 pad d ~139 (r ~69.4; this is the step-2 per-layer pad decision, for the
  orchestrator). Relief keep-out about r 69.4 -> 79.0 (gap 9.6 from the corrected pad edge).

### W2 -- wrong: bottom-right corner (Z3N04) bulges past the right edge, x 627-629.5, y 637-660

- Photo: the right pour edge stays straight down to y ~648 (`edges In3.Cu 622 Y 636 Y`). Photo x 627.7 / 627.8 /
  627.4 / 627.7 / 627.3 / 627.7 at y 630 / 636 / 640 / 644 / 646 / 648. From there it curves in: 626.9 (650),
  627.0 (653), 626.6 (656), 626.7 (660), 625.0 (665).
- Drawing: the outline goes (628.03, 635) -> (629.15, 645), then an arc of r 64.15 about (565, 645). The fill edge
  is at 628.6 / 629.0 / 629.1 / 629.0 / 628.95 / 628.6 / 628.2 / 627.4 for y 640-660, so it sits **1.2-2.0 mil
  outside** the photo over ~16 mil. The arc radius 64.15 (pull-back 15.85) does not match the right side's 16.97,
  so the joining piece runs outward.
- Arc rays from (565, 645) (`edges` from r 52 to 72): photo r 62.4 / 62.8 at 5 / 15 deg; 63.8-64.3 at 25-35 deg;
  64.9-65.3 at 45-85 deg. Drawn 64.1. The lower half follows the accepted bottom tilt (see the edges table); the
  right-hand end does not.
- zonecheck: EXTRA (628.3, 648.0) 29.8 mil^2, thick 2.0; (625.6, 664.9) 12.2.
- Suggested change: keep x 628.03 down to y ~645 and start the arc there with r ~63.0 (tangent to the right side).
  Or at least do not let the joining piece go outside x 628.03. The bottom part stays as the accepted tilt.

### W3 -- wrong (small): bottom-left corner (Z3N02) pulls in early, x 17-20, y 640-656

- Photo: the left edge is still straight at photo x 17.8-18.1 for y 640-652. Single readings (`edges` from inside
  the strip): 17.84 (y 640), 18.0 (644), 17.3 (646), 17.6 (648), 18.1 (652). It curves in only below y ~654.
- Drawing: (18.04, 635) -> (19.07, 645), then an arc of r 60.93 about (80, 645). The fill edge is at 18.55 / 18.97
  / 19.11 / 19.19 / 19.52 for those y, **0.7-1.9 mil inside** the photo over ~12 mil. Arc rays at 165-180 deg:
  photo r 62.1-62.4, drawn 60.9.
- zonecheck: MISSING (18.6, 649.9) 20.9 mil^2, thick 2.5.
- The arc's mean radius is right (photo mean 60.64 over 90-180 deg, drawn 60.90). The bottom half of the arc
  reads r 59.2-60.1, which matches the accepted bottom tilt. Only the junction with the left side is off.
- Suggested change: keep x 18.04 down to y ~648-650 before joining the arc. Low priority.

### D1 -- doubtful: ragged stretches of the left pour edge (Z3N01 / Z3N02)

- `edgeline In3.Cu 20 95 20 410 --angle 0`: the edge reads raw 17.5-17.9 (photo 17.8-18.15) for y 95-240 and
  18.1-18.4 raw for y 308-329. Drawn 18.04: ok.
- It reads further in at y 197-207 (raw 19.0-19.5), y 247-300 (raw 19.2-20.8, a smooth inward bulge) and y 359-395
  (raw 19.6-23.1, wavy with a notch at y ~369). The bottom-left arc also dips 1.8-2.4 mil at 142-150 deg (around
  (28, 674)).
- zonecheck: EXTRA (19.5, 266.5) 100 mil^2, thick 4.0; (19.8, 368.0) 87, thick 4.2; (19.6, 202.5) 32;
  (19.7, 392.7) 24; (28.2, 674.2) 30.
- Why I read it as damage: the edge in these stretches is wavy, not straight, with no 0 / 45 / 90-degree corners.
  On the In2, In4 and B.Cu photos at the same place (x 0-40, y 230-410) the pour edges are straight. The board edge
  next to these stretches looks chipped.
- Suggestion: keep the straight 18.04 edge (no change); the orchestrator may want to confirm.

### O1 -- ok (minor, zoom-level): sharp fill cusps where two round clearances meet

KiCad leaves a pointed tip of fill where two circular keep-outs (or a circle and a track clearance) almost touch.
The photo's tips there are blunt. The drawn tip reaches 2-3.6 mil further into what the photo shows as gap. This is
not one of the listed accepted kinds, but it is the mirror image of the accepted "rounded clearance corners at
lands". None of these change connectivity. The spots:
- merged reliefs on the east side of the x ~45 column: VU012/VU020 at (49-52, 104-107) (gap at y 106.5: photo 10.7,
  drawn 8.4); VU020/VU031 at (49-53, 140-146) (gap at y 142.3 / 143.5: photo 11.8 / 13.7, drawn 8.8 / 10.1;
  zonecheck EXTRA (53.2, 144.0) 18 mil^2). The west sides match (photo 40.0, drawn 40.4);
- the finger tip at (402-406, 374-382) between the VL005 anti-pad and the track (EXTRA (405.1, 378.2) 18 mil^2);
- between the VU003 / VU004 anti-pads at (246-251, 52-56) and (246-252, 65-69) (EXTRA (247.6, 53.5) 15);
- Z3N12 shoulder corner (599-604, 550-556), between the VL030 relief and the J3_8 clearance: photo chamfered
  ~3 mil (`edgeline` x 598.8 / 600.1 / 602.9 / 603.3 at y 550 / 554 / 556 / 558), drawn square (EXTRA (602.3, 554.4)
  13 mil^2);
- smaller ones: (287-289, 515-521), (195-198, 112-118), the tip of Z3N02 at (246-249, 702-706), Z3N09's tip
  (378-384, 313-316).

Optional fix if wanted: small notches in the outlines. I would accept them as they are.

### O2 -- ok (minor): Z3N08 "hook" tip at (538-541, 170)

The tip of the hook below VU029 is a free edge cut by the outline at y 170.2. On the photo it ends at raw
170.7-172.0 (`edges` at x 539-540.5), about photo y 171.5, so the drawing is **1.1-1.3 mil short** over a 3-mil-wide
tip (~4 mil^2). The hook's width matches (photo 11.1 / 8.4 at y 150 / 160, drawn 11.0 / 7.8), and so does its gap
to the track on the right (photo 6.6-7.1, drawn 7.3). Optional: move the outline's bottom edge under the hook to
y ~171.5.

### O3 -- ok: two spokes a little wider than 6.4

- VL067 N: photo 7.1 / 7.4 / 7.3 at r 11.5 / 13 / 14.5, drawn 6.4. The spoke sits between the merged dark area on
  the left and the NE arc; the difference is 0.7-1.0.
- VU020 W: photo 7.2 / 7.9 at r 11.5 / 13, widening beyond. The arcs' rounded ends flare the spoke; it is 6.4-6.6
  at its narrowest.

### O4 -- ok: relief rings in the x ~45 column sit ~0.6-0.9 mil east of the via centres

At VU012, VU020, VU031, VU048 and VU068 the photo's outer relief edge is at r 16.4-17.3 on the west side and
18.0-19.1 on the east side (drawn 17.84 both). This makes the thin MISSING crescents on the west side: zonecheck
(31.5, 209.1) 21 mil^2, (30.2, 118.3) 19, (31.2, 169.9) 18, (32.0, 97.0) 13, (30.7, 309.1) 8, (29.1, 129.7) 7,
(29.2, 82.0) 6. The gap widths are right. This is registration level (< 1 mil): no change.

## Connectivity, item by item

H1 and every GND via, photo against drawing. The photo's spoke directions agree with the drawing for **every**
item: no missing, extra or wrongly placed spoke.

| join on the photo | items (spokes, N = up) |
|---|---|
| 4 spokes | VU068, VU048, VL001, VL048, VL012, VL014 |
| 3 spokes | VU001 N W E; VU012 N W E (S merged with VU020's gap); VU031 W S E (N merged); VU054 N W S (E merged with VU057); VU057 N S E; VU063 N S E; VL046 N S E (W merged); VL052 N W E (S merged); VL067 N S E |
| 2 spokes | VU020 W E; VU025 N E; VU045 W E (N merged with VU038's anti-pad); VU078 N W; VL002 W S; VL009 N E (pour edge); VL049 N W |
| 1 spoke / neck | VU006 S, VU026 E, VU027 W (drawn 7.5, photo 7.35), VU059 S, VU071 E, VU073 N, VU081 W, VL013 N, VL028 S, VL030 S, VL042 S; H1 N |
| not in any pour (barrel only, bare laminate) | VU056, VU070, VU077, VL019, VL059: drawn not joined, no pad: ok |

- Other-net vias: 70 sit inside or at the edge of a pour (15 have an In3 pad because a track joins them). Each one
  has a closed ring on the photo and in the drawing, with no copper bridge. zonecheck shows no MISSING copper
  across any of these rings.
- The drawn fill has 13 pieces. The photo shows the same 13 separate GND regions, holding the same vias:
  - Z3N01: VU001, VU012, VU020, VU025, VU031, VU048, VU054, VU057, VU068, VU078, VL001, VL002, VL009, VL013 and H1;
  - Z3N02: VL028, VL046, VL048, VL049;
  - Z3N03: VL012, VL014;
  - Z3N04: VL052, VL067;
  - Z3N05: VU063, VU071;
  - Z3N06: VU026, VU027;
  - Z3N07-Z3N13: one via each (VU006, VU045, VU059, VU073, VU081, VL030, VL042).

  The pieces are separated by tracks and their clearances; no two of them touch on the photo.
- I cannot see the reading groups. The 22 joined groups fit 16 traced track groups plus the 6 GND pieces that hold
  two or more vias. The photo supports every one of those memberships.

## Gaps (photo corrected vs drawn)

| kind | sample | photo | drawn | notes |
|---|---|---|---|---|
| spoke width at mid-gap (r 13.05) | all 76 spokes | median 6.38 | 6.40 | 2 readings hit scratches (VL049 W, VL052 E); at r 11.5 they read 6.56 / 6.37. Others 5.5-7.4, see O3 |
| via relief gap (radial, between spokes) | ~110 rays on 25 vias | mostly 9.1-10.2 (raw 8.6-9.7) | 9.59 (r 8.25-17.84) | single readings 8.35 (VL012 at 315 deg) and VU025 at 30-40 deg / VU057 at 315 deg are scratches seen at zoom 20 |
| anti-pad of unconnected vias (hole clearance 12.6, r 15.75) | 21 vias, 8 rays each | per-via means 15.4-16.1 (VL010 16.5) | 15.77 | VL035 / VL058 single low readings were brightness blips; VL035 re-cut gives ~15.3 |
| pour to other-net via ring (7.5 -> r 15.75) | 15 flashed vias | per-via means 15.4-16.5 | 15.77 | |
| pour to track (7.3) | 22 random spots + 4 at J3_8 | 6.7-8.0 | 7.32 | one spot (209.9, 88.65) 5.2 is a scratch; the neighbours read 7.1-7.2 |
| merged reliefs (west sides) | VU012/VU020, VU020/VU031 | 40.0-40.9 | 40.4-40.7 | east sides: O1 |

## Outer and free edges

| edge | measurement | photo (corrected) | drawn | verdict |
|---|---|---|---|---|
| top (Z3N01) | `edgeline 95 15 335 15 --angle 90`, 24 pts | mean 15.42; tilt -0.34 deg (16.7 at x 95 -> 14.6 at x 325) | 15.43 | ok (accepted tilt) |
| right (Z3N04 strip) | `edgeline 628 360 628 630 --angle 0`, 18 pts, rms 0.19 | 628.03 | 628.03 | ok |
| right strip | width / gap to J3_8 at y 370-540; top end | 6.74-7.02 / 6.7-7.4; top 352.5-352.85 | 6.81 / 7.32; 352.58 | ok |
| left | see D1 | 17.8-18.15 (y 95-240), 18.25-18.4 (y 560-632) | 18.04 | ok, apart from D1 |
| bottom, left part (Z3N02) | 15 pts x 95-240 | mean 705.58, tilt +0.45 deg | 706.84 | ok: accepted tilt (+0.5 deg across the board) |
| bottom, right part (Z3N04) | 10 pts x 455-550 | mean 708.59 | 706.84 | ok: accepted tilt |
| top-left arc (80, 80) | 13 rays 180-270 deg | r 61.4-63.1, mean 62.38 | 62.43 | ok |
| bottom-left arc (80, 645) | 13 rays 90-180 deg | mean 60.64 | 60.90 | junction W3; dent D1 |
| bottom-right arc (565, 645) | 9 rays 5-85 deg | 62.4-65.3 | 64.12 | W2 |
| free tips / ends | Z3N02 right end, Z3N04 left end, Z3N07 ends, Z3N08 hook, Z3N12 shoulder | | | within 1 mil except O1 / O2 |

All other pour boundaries on In3 follow tracks or via clearances; their gaps are in the table above.

## Necks, holes, islands

- Necks that carry connectivity: only one. Z3N02 squeezes between the board edge and VL041's anti-pad at x 18-24,
  y 586-603; it is the only copper path from VL028 to VL046 / VL048 / VL049. The gap between VL041's and VL035's
  anti-pads is dark on the photo too. Photo 4.3 / 4.7, drawn 3.9 / 4.3 (y 594.6 / 591): survives min width 3. Every
  other path between vias in a pour is >= 6 wide, apart from the spokes.
- Other narrow parts, all of which survive:
  - Z3N03's strip under VL020-VL023: photo 3.0-3.3, drawn 2.7-2.9;
  - Z3N05's strip over VU064: photo 3.9-4.1, drawn 2.6-3.7, not critical because the region below the via row is
    wide;
  - Z3N04's neck between the VL043 and VL051 clearances: photo 4.4, drawn 3.5;
  - Z3N02 near VL041: as above.

  Each is narrower in the drawing by 0.3-1.3, which is the accepted "photo's pour closer than the rule".
- Pockets / holes: none on the photo, none drawn. The dark smear at (63-97, 31-47) is the brown stain (brightness
  175-180 against copper 211 and laminate 120). It is copper and is drawn as fill; zonecheck EXTRA (75.9, 39.4) is
  this stain. Smaller stains at (212.9, 75.9) and (156, 25.2) are the same.
- Single-via islands Z3N07-Z3N13 match the photo's shapes (zonecheck: no blob over 6 mil^2 on them apart from O1 /
  O2). No neck / bridge zones are needed on In3.

## zonecheck blobs (`zonecheck.py A In3.Cu --thr 163`: 70 MISSING / 759 mil^2, 202 EXTRA / 2100 mil^2)

I looked at every blob of ~6 mil^2 or more and at a sample of smaller ones:
- **Accepted tilt along the bottom / top:** MISSING (528.0, 708.2) 134 mil^2, (472.4, 707.9) 39; EXTRA
  (163.8, 706.0) 99, (120.7, 705.9) 62, (94.1, 706.0) 44, (208.9, 706.6), (195.0, 706.6), (246.9, 705.8),
  (98.5, 16.2).
- **H1 ring (W1):** the crescents listed there, plus (97.2, 551.1), (110.3, 549.8), (156.3, 443.0), (65.5, 542.0),
  (125.7, 406.8).
- **Corners (W2, W3):** (628.3, 648.0), (625.6, 664.9), (18.6, 649.9).
- **Left-edge damage (D1):** (19.5, 266.5), (19.8, 368.0), (19.6, 202.5), (19.7, 392.7), (28.2, 674.2).
- **Cusps (O1):** (53.2, 144.0), (405.1, 378.2), (247.6, 53.5), (602.3, 554.4), (602.6, 569.4), (196.5, 114.3),
  (379.8, 314.3), (293.0, 519.3).
- **Relief rings in the x ~45 column (O4):** the seven west-side MISSING crescents listed there.
- **Teardrops at track-to-land joins (not drawn yet):** (471.8, 63.8), (582.7, 74.0), (598.2, 376.9),
  (534.7, 600.5), (386.9, 233.1), (496.2, 427.1), (445.1, 132.9), (490.6, 514.4), (499.8, 576.5).
- **Unconnected via barrels larger than the excluded d 10:** (595.4, 442.0), (237.2, 355.2), (330.1, 229.8),
  (390.0, 508.1), (534.6, 255.4), (595.4, 592.1).
- **Track edges (step 5, not zones):** (413.1, 569.0), (531.8, 538.2), (247.0, 636.3), (516.2, 559.1),
  (559.2, 392.4), (592.6, 602.3).
- **Light laminate beyond the pull-back at the board edge:** (635.9, 194.6), (637.2, 181.0), (637.0, 187.2),
  (639.9, 397.0), (624.4, 208.6), (559.4, 11.6), (17.4, 672.4), (331.0, 717.3).
- **Thin anti-pad / relief edges (< 2 mil, noise):** (233.5, 45.7), (139.3, 157.3), and the remaining small ones in
  the sample.

## Checked and found right

- 38 GND vias plus H1: joined / isolated and every spoke direction as on the photo; 33 relief / neck joins
  (6 x 4, 9 x 3, 7 x 2, 11 x 1 spokes) and H1 N; 5 GND vias outside the pours.
- 70 other-net vias cut out of the pours with closed rings (r 15.77); 36 of them measured.
- 76 spoke widths, ~110 relief-gap rays, 26 track gaps.
- The top, right, bottom and left pull-backs and the top-left arc.
- The right strip (width, gap, top end).
- 4 narrow necks, 7 single-via islands, no pockets.
- trackcheck: 22 joined, 0 open, 0 extra, 0 loose, supported by the photo.
