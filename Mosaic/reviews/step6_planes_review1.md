# Step 6 review 1 -- plane layers In1.Cu and In4.Cu (reviewer rzp)

Pilot review of the drawn planes against the layer photos: In1.Cu = one GND plane (ZP01, H1 relief JP01);
In4.Cu = VDD (ZP02), +2V8 (ZP03), VIN_LDO (ZP04) separated by drawn slots. Seen: the photos and the shared
build only (view, items, measure, zonecheck, trackcheck). Decision files, the drafter's report, the step 6a
surveys and the netlist readings were not opened.

Reading offset used throughout: inner copper reads ~0.5 mil wider than design, so a gap / anti-pad reads
0.5 narrower (corrected = raw + 0.5), a pull-back reads 0.25 smaller (corrected = raw + 0.25), a copper width
reads 0.5 wider (corrected = raw - 0.5). Noise ~0.3-0.5 mil.

## Summary

| class | count | items |
|---|---|---|
| wrong | 2 | W1 In4 right-edge copper tongue at y 310-328 drawn 2.8 mil too far out; W2 In1 H1 relief spokes drawn 0.6 mil too narrow (marginal) |
| doubtful | 2 | D1 In1 right edge pull-back has two levels (20.3 / 21.5); D2 In1 necks between anti-pads differ 0.6-1.4 mil (In1 anti-pads off-centre / irregular) |
| ok | everything else | connectivity of all 151 vias on both layers, other edges, arcs, all slots and bends, anti-pad size, H1 on In4, all zonecheck blobs explained |

## Findings

### W1 -- wrong: In4.Cu right edge, copper tongue between VU070 and VU077 (+2V8), x 619-624, y 310-328

- Photo: the copper between the two anti-pads (VU070 at (613.6, 300.0), VU077 at (613.3, 337.8), both
  isolated) ends in a smooth rounded tip at x ~621, not at the plane's straight right edge. Above and below
  (y 270-290) the same edge reads at x 624.1-624.2 (raw).
- Measured: `measure.py A edges In4.Cu 605 Y 632 Y --thr 165`: tip at x 618.3 (y 313), 620.6 (316), 621.5
  (319), 621.3 (322), none past 609 at y 325; `edgeline In4.Cu 621 309 621 330 --angle 0 --pick last`: tip
  x 618.8 / 620.8 / 621.1 / 621.5 / 621.0 / 621.0 / 620.2 for y 313.8 .. 323.5. Raw tip 621.0-621.5 ->
  corrected ~621.3 = pull-back ~23.7 here.
- Drawing: ZP03's right edge runs straight at x 624.09 (pull-back 20.91) past the tongue -> ~2.8 mil too far
  out over ~12 mil. zonecheck EXTRA (622.4, 319.0), 70 mil^2, thick 4.5. The lower cusp of VU077's anti-pad
  with the edge also reads ~1.4 mil deeper (EXTRA (623.5, 351.6), 15.6 mil^2; raw pull-back 22.1 at y 352).
- Suggested change: a local notch in ZP03's right edge, x ~621.3 between y ~313 and ~324 with rounded or
  45-deg ends (joining the straight edge near the two anti-pad cusps at y ~309 and ~330). No connectivity
  effect either way; if the orchestrator prefers to treat it as a fill-rounding artefact, it is the only spot
  of its kind on both layers.

### W2 -- wrong (marginal): In1.Cu H1 relief, spoke width, centre (97.25, 480.9)

- Photo: 4 copper spokes at 45 / 135 / 225 / 315 deg through a ~9.5 mil relief ring.
- Measured: `measure.py A cut In1.Cu --at P --angle (spoke+90) --len 10` at r 54.5 / 56.5 / 58.5 on each
  spoke: SE 10.72 / 10.77, SW 10.45 / 10.20 / 9.91, NW 10.70, NE 10.31 / 9.88 / 11.15 (three more cuts split by
  scratches, not used). Mean raw 10.45 -> corrected ~9.95.
- Drawing: the relief keep-out arcs end on lines 4.69 mil either side of each spoke axis -> spoke 9.38 mil.
  Difference ~0.57 mil (about 0.28 per side) -- just above noise.
- Suggested change: spoke width ~9.9-10.0 (shorten each relief arc end by ~0.3 mil per side). The rest of
  H1 on In1 is right (see "ok").

### D1 -- doubtful: In1.Cu right edge pull-back has two levels

- Measured (`measure.py A edgeline In1.Cu 623.95 92 623.95 633 --angle 0 --step 10 --len 4`, chunk medians,
  raw -> corrected): y 90-200 20.49 -> 20.74; y 200-310 20.04 -> 20.29; y 310-420 20.03 -> 20.28; y 420-530
  20.95 -> 21.20; y 530-640 21.29 -> 21.54. The change sits at y ~440-470 (a local ~1 deg bend: `edgeline In1.Cu
  624 436 624 476 --step 2`, direction 91.0 deg).
- Drawing: x 623.95 (pull-back 21.05) all the way: within +-0.5-0.8 of both levels.
- Cannot tell photo distortion from design; a straight edge parallel to the outline cannot follow both. No
  change suggested. (The In4 right edge varies less: 20.55-21.42 corrected.)

### D2 -- doubtful: In1.Cu narrow necks between anti-pads (anti-pads off-centre on In1)

- Measured necks (`cut In1.Cu MID --angle (via-to-via) --len 6`, raw -> corrected vs drawn): VU074-VU067
  (484.95, 303.8) 5.47 -> 4.97 vs 3.71; VU043-VU044 (217.95, 193.45) 6.53 -> 6.03 vs 4.60; VU082-VL003
  (453.8, 365.8) 3.48 -> 2.98 vs 3.90; VU066-VU065 (343.5, 287.4) 5.06 -> 4.56 vs 3.90; VU014-VU011
  (359.55, 82.7) 5.85 -> 5.35 vs 4.70; VL041 to the left edge (22, 594.6) 5.15 -> 4.65 vs 3.6.
- The same necks on In4 match within 0.2 (VU074-VU067 3.30 vs 3.31, VU066-VU065 3.47 vs 3.50, VU082-VL003
  3.28 vs 3.50, VU083-VU082 4.32 vs 4.20).
- Cause: on In1 the anti-pads sit off the drawn via centres by up to ~1.2 mil (circle fits: sd 0.44 / 0.38 in
  x / y, 9 of 55 beyond 0.7; In4: sd 0.27 / 0.21, max 0.77), and some are irregular: VU050 (296.7, 223.4)
  d 25.1-25.9 corrected, dented at the SE (zonecheck MISSING (305.9, 230.0), 29.8 mil^2, thick 2.0); VU044
  radial radii 11.1-13.7 raw (`edges` along 12 rays). Smaller MISSING slivers inside drawn anti-pad rims at
  (457.2, 236.6) VU053, (134.7, 205.6) / (128.1, 211.1) VU049, (221.5, 193.9) VU044, (223.2, 345.2) VU080,
  (167.0, 205.6) VU042, (417.7, 407.2) VL008, (315.7, 277.9) VU065: same cause.
- A uniform rule cannot follow this, and it does not change what joins what (all these necks are > 2 mil in
  both). No zone change suggested; if anything it is a via-position / In1 registration question.

## Checked and found right (ok)

### 1. Connectivity, via by via (151 vias, both layers)

Method: brightness at 8 points on a circle r 8.5 around every via (`measure.py A level LAYER --r 1.5`, inside
any anti-pad, outside the barrel) plus `measure.py circle` at every via; drawn state from the zone nets,
`trackcheck` and `zonecheck` (a via drawn the other way round would leave a ~470 mil^2 annulus blob: none).

- In1.Cu: all 38 GND vias are joined solid on the photo (ring min 186-222, median 204-234, no dark gaps = no
  spokes); all 113 other vias sit in a dark anti-pad (median 120-175). Drawing: the 38 GND vias joined solid,
  113 cut-outs. 0 disagreements. trackcheck: 1 group joined, 0 open, 0 extra joins, 0 loose.
- In4.Cu: the 20 plane-net vias are joined solid (ring min 207-233): VDD VU003, VU011, VU013, VU021, VU032,
  VU044, VU049, VU060, VU064, VU069, VU075, VU076, VL027, VL035; +2V8 VU055 (in the pocket inside the slot
  U at x 506-574, y 215-276), VL026 (inside the slot loop at x 168-223, y 500-560), VL051; VIN_LDO VL034, VL058,
  VL066. All 131 others are isolated (median 91-116). Every joined via lies inside the drawn zone of its own
  net (point-in-outline check), and the drawn slots lie on the photo's slots (below), so each is on the right
  side of the slots on the photo too. 0 disagreements. trackcheck: 3 groups joined, nothing else.

### 2. Outer edges (`edgeline` every 10 mil with short profiles at the drawn edge; chunk medians raw -> corrected)

| layer side | drawn | photo corrected (chunks along the side) | note |
|---|---|---|---|
| In1 top | 18.72 | 18.98 / 18.49 / 18.54 / 18.41 / 18.84 | ok |
| In1 bottom | 22.05 | 22.97 / 22.73 / 22.04 / 21.25 / 20.24 (x 90 -> 550) | accepted tilt ~0.35 deg, mean ~22.1 |
| In1 left | 20.75 | 19.92 / 20.37 / 20.59 / 20.54 / 20.45 | ok; photo mean ~20.4 (0.38 inside, below noise); up to 1.7 at y 90-115 near the TL arc (MISSING slivers (20.2, 91 / 97.5 / 105.8), 1.5 thick); y 160-245 ragged chipped edge (EXTRA (22.3, 207.4), (24.7, 162.3)). Optional: 20.4 |
| In1 right | 21.05 | 20.74 / 20.29 / 20.28 / 21.20 / 21.54 | see D1 |
| In4 top | 18.56 | 18.81 / 18.98 / 18.48 / 17.84 / 18.10 | accepted tilt ~0.25 deg |
| In4 bottom | 21.52 | 23.06 / 22.18 / 21.59 / 20.20 / 20.04 | accepted tilt ~0.45 deg (zonecheck strips 235 and 164 mil^2, 2.2-2.5 thick) |
| In4 left | 20.42 | 20.25 / 20.49 / 20.11 / 20.39 / 20.76 | ok |
| In4 right | 20.91 | 21.22 / 21.42 / 20.84 / 20.55 / 20.93 | ok except W1 |

Corner arcs (`measure.py A edges` along 7 radial lines per corner from the corner centre, r 50-72; corrected
pull-back = 80 - r + 0.25): In1 TL 18.30 vs 18.33; TR 18.22 vs 18.60 (one ray at 337 deg ends on the photo's
cut-off board edge, not on copper -- the plane edge is lost there, EXTRA (621.7, 58.3)); BR 20.89 vs 21.09;
BL 22.41 vs 22.25 (21.3-23.5 from the left end to the bottom end: the tilt). In4 TL 19.74 vs 19.63 (20.3 at
the left end, 19.0 at the top end: the photo arc is not concentric, the rule's arc cannot follow it); TR 18.94
vs 18.92; BR 21.89 vs 21.88 apart from a chipped, ragged stretch at (607-618, 668-690) (EXTRA (612.5, 676.3),
40 mil^2, and (621.0, 657.7), (599.7, 691.1)); BL 22.98 vs 22.65. The short straight joining pieces between
arcs and sides follow the photo's transitions.

### 3. In4 slots

112 cuts across the slots (`measure.py A cut In4.Cu X Y --angle A --len 9 --dark`, every 8-25 mil on every
run, 22 runs); 90 clean cuts (others hit an anti-pad merging into the slot, a bend, or a light speck inside
the slot): corrected width 6.38 mean (sd 0.30, 5.56-6.94) vs drawn 6.34-6.36; centreline offset mean -0.04,
sd 0.24, max 0.77.

- Long runs: top y 218.0 (x 520-624), x 509.1, y 273.0, x 571.0 (y 295-438), y 461.5 (x 355-548), the 45-deg
  run x+y 816.45, the inverted U around VL026 (x 171.1 / 220.3, y 503.7, 558.6), the B slot (x+y 903.3,
  y 526.0, x-y -117.6, x 469.4, y 656.8, x+y 1186.7, y 636.0): all within +-0.5 of the drawn centreline.
- y 461.5 run: photo centre 461.0 at x 360 -> 461.9 at x 540 (~0.3 deg); drawn 461.49 is the mean, ends +-0.48. ok.
- Bottom-left run y 636.87 (x 20-265): photo centre 636.2-636.3 at x 65-85 -> 637.2 at x 180 -> 637.6 at
  x 255: the same ~0.4 deg tilt and direction as the In4 bottom edge (photo distortion near the bottom,
  accepted); photo mean 636.7 vs drawn 636.87. EXTRA (247.0, 640.8), (256.2, 640.7) are this tilt.
- Top run near its right end (x 605-618): reads 5.8-5.9 corrected (0.5 narrower, upper edge). Noise-level.
- All ~25 bends sit at the photo's bends (zoom 7-14 crops of every bend: corners at (520.5/523.1, 214.8/221.2),
  (506.0/512.3, 229/232), (506.0/512.3, 263/266), (516.5/519.2, 270/276), (548.8/551.5, 270/276),
  (567.9/574.2, 293/295), (567.9/574.2, 437/440), (546.6/549.2, 458/465), (353.6/356.3, 458/465),
  (256.5/259.1, 555/562), (230.4/227.8, 555/562), (223.5/217.1, 548/551), (223.5/217.1, 512/515),
  (211.9/209.2, 500.6/506.9), (181.8/184.4, 500.6/506.9), (167.9/174.3, 514/517), the T at (168-174, 634), the
  B corners (265.1/267.7, 634/640), (376.0/378.6, 523/529), (409.8/407.1, 523/529), (472.6/466.2, 586/588),
  (472.6/466.2, 639/642), (487.2/484.6, 654/660), (528.6/531.2, 654/660), (549.3/551.9, 633/639)).
- Ends: the top run, the bottom-left run and the B run open into the edge pull-back strip at x ~624 / ~20.4,
  as on the photo.

### 4. Anti-pads

- In1: 55 clean circle fits (`measure.py A circle In1.Cu X Y --rmax 20`, rms <= 4 px, >= 40 rays): raw d mean
  26.23 (sd 0.32, 25.54-27.16) -> corrected 26.73 vs drawn 26.7. Centre scatter see D2.
- In4: 64 clean fits: raw d 26.54 (sd 0.22, 25.82-27.08) -> corrected 27.04 vs drawn 27.1.
- Drawn cut-out checked at zoom 20 with `--fill` (VU015): In1 d 26.7, In4 d 27.1.
- Merged / touching anti-pads and the copper between them (`cut` along the via-to-via line at the midpoint,
  photo raw -> corrected vs drawn neck): In4 VU047-VU039 2.07 -> 1.57 vs 0.68; VU039-VU030 1.36 -> 0.86 vs
  0.72; VU030-VU019 merged vs -0.30; VU009-VU002 2.45 -> 1.95 vs 2.45; VL054-VL045 2.81 -> 2.31 vs 2.01;
  VL032-VL031 1.57 -> 1.07 vs 0.61; VL022-VL021 1.31 -> 0.81 vs 0.20; VL016-VL011 merged vs 0.19; VL011-VL006
  1.53 -> 1.03 vs 0.99; VL043-VL039 merged vs -0.74; VL059-VL050 1.47 -> 0.97 vs 1.18; VL014-VL010 4.07 ->
  3.57 vs 3.18; VU010-VU001 merged vs -2.10; plus the 3-5 mil necks listed in D2 (In4 within 0.2). In1
  VU047-VU039 1.51 -> 1.0 vs 1.08; VU009-VU002 3.02 -> 2.52 vs 2.85; VL032-VL031, VL022-VL021, VL016-VL011,
  VL043-VL039, VL036-VL035 merged on the photo (drawn 1.01 / 0.60 / 0.59 / -0.34 / -1.30: all < 2, vanish);
  VL011-VL006 ~1.3 -> ~0.8 vs 1.39. Consistent.
- Accepted min-width effects (necks < 2 mil vanish, the copper beyond becomes an island and is removed):
  the copper wedges between the J3 anti-pads at the right edge -- In1 MISSING (621.4, 175.5) 42.8 mil^2 (photo
  neck 1.2-2.6 raw along y 174, x 608-618); In4 MISSING (619.2, 175.4) 55, (621.8, 119.2) 35, (618.9, 146.8) 21
  mil^2; In4 the 1.8-2.0 mil (corrected) sliver between the 45-deg slot and VL031's anti-pad, MISSING
  (286.7, 535.7) 16.6 mil^2 (photo VL031 anti-pad ~0.7 smaller on that side); In4 (310.4, 543.4), (274.2,
  649.5), (538.4, 398.7) between merged / touching anti-pads.

### 5. H1 (97.25, 480.9)

- In1 (12 radial `edges` cuts r 40-68, thr 185): pad ring edge raw 51.2-53.4, pair means 51.8-52.9 -> corrected
  ~52.0 vs drawn In1 pad r 52.00; relief outer edge raw 60.6-61.8 (one 63.1 on a scratch) -> corrected ~61.55
  vs drawn 61.45; gap ~9.5 vs 9.45. Spokes at 45 deg (photo spoke centres at 45.0, 135.9, 224.7, 315.1 deg at
  r 54-57). The pad ring reads ~0.5 left of the relief's centre (0 / 180 deg pair 51.17 / 52.42): noise level.
  Spoke width: W2.
- In4 (12 radial cuts, thr 165): clearance edge raw 56.5-57.6, mean 57.12 -> corrected 57.37 vs drawn cut-out
  r 57.35 (d 114.7). Round, no pad on In4 (the light ring at r 46-48 is the plated hole wall). ok.

### 6. zonecheck (In1 `--thr 180`, In4 `--thr 170`, blobs >= 3 mil^2 listed; all > 10 mil^2 looked at)

In1 (87 MISSING / 2063 mil^2, 839 EXTRA / 6037 mil^2):
- MISSING (631.1, 154.8) 1050, (620.7, 111.5) 168, (633.0, 428.4) 99, (633.9, 405.3) 85, (628.1, 403.4),
  (629.7, 418.9), (629.4, 544.7), (631.7, 554.7), (634.9, 206.4): pale laminate / exposed glass in the
  pull-back strip at the right board edge (no grinding texture; the J3 anti-pads run into it without an edge),
  not copper.
- MISSING (621.4, 175.5): the min-width wedge (4). (10.0, 605.4), (12.4, 615.0), (10.6, 138.5) and similar at
  x < 15: board-edge debris outside the plane. (496.3, 703.8), (541.5, 704.0), (551.9, 704.1), (559.0, 704.4)
  and other y ~704 slivers: bottom-edge tilt. (351.0, 715.2), (343.9, 712.4), (422.3, 712.8) etc.: specks in
  the bottom pull-back strip. (20.2, 91-106): left edge near the TL arc (2). (305.9, 230.0) and the other
  anti-pad-rim slivers: D2.
- EXTRA: nearly all are dark grinding streaks and brownish stains on the copper (the blue streak field in the
  picture), e.g. (610.8, 427.3) 67 stain, (123.0, 73.3) 49 streaks, (106.1, 199.6) 42 streaks, (477.9, 575.0) 37
  smear, (620.6, 352.2) 35 stain, (158.6, 25.0) 35, (37.4, 623.9) / (31.7, 627.0) streaks; (22.3, 207.4) 77 and
  (24.7, 162.3) 39 the ragged left edge; (248.7, 702.2), (96.6, 702.6), (119.5, 702.7), (78.1, 702.1) the
  bottom-edge tilt; (621.7, 58.3) the photo's cut-off TR corner.

In4 (29 MISSING / 607 mil^2, 48 EXTRA / 559 mil^2):
- MISSING (519.7, 704.0) 235 and (425.1, 704.3) 33: bottom tilt; (527.2, 18.2): top tilt; (619.2, 175.4),
  (621.8, 119.2), (618.9, 146.8), (286.7, 535.7), (310.4, 543.4), (274.2, 649.5), (538.4, 398.7): min-width
  slivers (4); (643.5, 497.5), (643.7, 462.9), (643.2, 472.0), (643.9, 479.7), (643.6, 453.5) and x 641-645
  others: the bright milled board edge; (1.6, 263.1) etc.: outside the board; (459.8, 65.8), (172.8, 686.2),
  (597.0, 591.6): plated barrel rings just outside the d 10 exclusion; (82.4, 580.8) / (75.2, 578.1): VL036's
  anti-pad ~0.7 smaller at its bottom.
- EXTRA (123.7, 702.8) 164, (72.0, 701.3), (194.3, 703.1), (184.4, 703.0), (174.8, 703.1): bottom tilt;
  (622.4, 319.0) 70 and (623.5, 351.6) 16: W1; (612.5, 676.3) 40, (621.0, 657.7), (599.7, 691.1): chipped BR
  corner; (558.4, 19.4), (569.2, 19.8), (575.9, 20.6), (227.1, 19.4): top tilt; (141.2, 442.8), (145.2, 448.2),
  (130.7, 426.5), (135.7, 430.2), (161.9, 442.1): smudges just outside H1's clearance (<= 1 mil); (142.3, 642.0),
  (112.8, 632.9): where VL049's anti-pad meets the bottom-left slot the photo's junction corners are a little
  fuller than the drawn ones (<= 2 thick, < 9 mil^2); (247.0, 640.8),
  (256.2, 640.7): slot tilt (3); (537.2, 465.5), (543.1, 465.2), (360.8, 458.2), (555.6, 459.1), (528.3, 660.7):
  specks on slot edges (cuts there read the slot within 0.3); (508.8, 615.9), (137.2, 92.7), (92.8, 84.5),
  (118.5, 90.3), (118.1, 131.6), (530.6, 112.2), (547.5, 499.9), (529.5, 452.3), (607.9, 541.7), (395.1, 73.0),
  (409.2, 68.2): dark specks / stains on the copper.

## Not checked / limits

- The In1 copper is streaky and stained: single cuts on In1 are noisier than on In4 (threshold 175-195 vs
  155-175); the In1 numbers above are averages or medians where possible.
- Via positions themselves (step 4a) were not reviewed; D2 only notes where they matter for the In1 necks.
