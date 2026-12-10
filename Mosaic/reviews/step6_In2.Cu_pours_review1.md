# Step 6c review 1 -- In2.Cu pours (reviewer rz2)

Independent review of the GND pours drawn on In2.Cu (zones Z2N01 .. Z2N06, relief keep-outs J2N01 .. J2N32)
against the In2 photo. Seen: the photo and the shared build only (view, items, measure, zonecheck, trackcheck).
The zone / join / track decision files, the drafters' reports, the step 6a surveys and the netlist readings were
not opened.

Reading offset (In2, see-through, read by brightness at a fixed threshold 175): copper reads 0.5 wider. So a
copper width: corrected = raw - 0.5; a gap: corrected = raw + 0.5; a single copper edge sits 0.25 too far into the
gap (corrected edge = raw edge moved 0.25 back into the copper). Both raw and corrected values are given. Noise
~0.3-0.5 mil on clean edges.

Local registration: in the lower-left quarter of the board (H1 and the vias around it) the In2 photo reads ~1.0-1.7
mil to the left of the drawing (via barrel centres measured with `circle`: VL035 -1.0, VL026 -1.1, VL028 -1.4,
VL036 -1.5, VL033 -1.7). Several small slivers there are this offset, not the drawing.

## Summary

| class | count | items |
|---|---|---|
| wrong | 4 | W1 VL009 relief: N spoke ~2 mil west of the photo's, NE gap drawn larger than the photo's; W2 VL035: anti-pad larger on its W / NW side on the photo, drawn fill tongue between it and the H1 relief; W3 VL027: anti-pad larger on its SW side on the photo; W4 (systematic) sharp fill tips / corners where two cut-outs meet are 2-4 mil longer than the photo's blunt tips |
| doubtful | 2 | D1 corner arcs differ from the photo by up to ~1-2.8 mil (TR corner chamfer-like on the photo); D2 the H1 relief ring sits ~1.1 left and, at the bottom, ~1.4 higher than drawn (registration / H1 pad position, gap width right) |
| ok | everything else | all 38 GND vias and H1 joined / isolated as on the photo with the photo's spokes (74 spokes); all 72 other-net vias in or at the edge of a pour isolated on both; trackcheck clean; extent, edges, gaps, necks, islands (see below) |

None of the findings changes connectivity. W1 - W3 are local and small (zonecheck blobs 23 / 80 / 63 mil^2).

## Findings

### W1 -- wrong (small): VL009 relief, (31.2, 410.45)

- Photo: VL009 joins by an N spoke and an E spoke (drawing the same). The N spoke on the photo is ~4 wide and lies
  east of the via axis; the NE relief gap is a smaller blob than a full quarter ring.
- Measured (`cut In2.Cu --thr 175`, horizontal across the N spoke): y 396 raw 29.6 .. 34.2 (w 4.59 raw, 4.09
  corr), y 398 30.1 .. 34.4 (4.28 / 3.78). Drawn spoke x 29.35 .. 33.05 (3.7, centred on x 31.2). With the local
  registration (~1.0 left here; VL009 pad edge circle centre 30.19) the photo spoke spans ~x 31.1 .. 35.4, i.e.
  ~0 .. +4.2 from the via axis, ~2 mil east of the drawn one.
- NE gap: left edge raw 34.2-34.4 vs drawn 33.05; right edge at y 398 41.4 vs 44.0, at y 402 44.5 vs 46.9; top
  edge at x 41 397.7 vs 395.5, at x 45 403.0 vs 399.1 (vertical cuts, no registration effect); outer radius at
  315 deg (radial `cut --dark`) 15.70 raw = 15.95 corr vs 17.85 drawn. zonecheck MISSING (44.9, 401.1) 23 mil^2.
  E spoke right (6.94 corr vs 6.4).
- Suggested change: for VL009 a smaller relief gap (~8 instead of 9.6) with the N spoke 4.0 wide would match the
  NE blob; the eastward offset of the N spoke cannot be drawn with centred spokes (accept that part, or a custom
  keep-out). Or accept as is (no connectivity effect).

### W2 -- wrong (small): VL035 (VDD) west / north-west side, (40-56, 549-578)

- Photo: VL035's anti-pad is wider on its W / NW side than d 31.5 and merges at its NW with the H1 relief ring;
  the drawing keeps a tapering tongue of fill between the H1 relief and the anti-pad, and a 2-mil crescent W of it.
- Measured (`cut`): W edge of the anti-pad (pour edge) at y 565 / 570 / 575: raw 39.48 / 39.67 / 40.93 (corr 39.2
  / 39.4 / 40.7) vs drawn 41.71 / 41.74 / 43.48 (2.3-2.8 mil; ~1.0 of it is the local registration). Radial: r
  17.98 / 18.13 raw at 180 / 225 deg vs 15.1-15.6 on the E side. Vertical cuts at x 47 / 44: photo dark from y
  551.9 / 555.0 vs drawn copper down to 555.4 / 558.9 (3.5-3.9 mil): on the photo the anti-pad and the H1
  relief are merged there. zonecheck EXTRA (44.0, 565.0) 80 mil^2 (largest interior EXTRA), thick 3.6.
- Suggested change: a small keep-out (or notch in Z2N01) covering the photo's dark area W / NW of VL035: anti-pad
  edge ~x 39.3 at y 560-575, no fill between it and the H1 relief at x 44-56, y 549-559. Or accept (the pour W of
  VL035 is joined from below and from the left either way).

### W3 -- wrong (small): VL027 (VDD) south-west side, (222-238, 536-548)

- Photo: VL027's anti-pad reaches further down-left than the drawn d 31.5 circle (dark down to y ~543 at x 226).
- Measured: anti-pad fitted by `circle In2.Cu 239.4 529.8 --rmax 22`: centre (237.65, 531.04), r 15.62 raw =
  15.87 corr (d 31.7 -- the size is right, the circle sits (-1.75, +1.24) off the via, barrel centre read at
  (238.8, 530.0)). Vertical `cut --dark` at x 226 / 229 / 232 / 235: photo gap ends at y 543.1 / 543.9 / 544.7 /
  546.6 (corr) vs drawn 538.1 / 541.7 / 543.7 / 545.0 (5.0 / 2.2 / 0.9 / 1.6 mil). zonecheck EXTRA (226.7, 540.1)
  63 mil^2, thick 3.5.
- Suggested change: a small keep-out on the SW of VL027 (photo edge ~ (226, 543) - (232, 544.7)), or accept.

### W4 -- wrong (systematic, small): sharp fill tips where two cut-outs meet

- KiCad fills a convex point between two cut-outs sharply (rounded only by min_width / 2 = 1.5); on the photo
  these tips / corners are blunt or rounded (r ~3-5), so the drawn tips reach 2-4 mil further. Examples:
  - VU012 / VU020 relief "X" at (37-41, 105): drawn left wedge reaches x ~41 (3.1 mil thick at x 40), the photo's
    ends at x ~37 (photo gaps merged at x 38-42; vertical cuts x 34-54). EXTRA (38.7, 105.2) 21 mil^2.
  - VL052 relief / T2007 at (597, 624): photo pour edge 10.7 from the track (drawn tip at 7.3). EXTRA (592.9,
    621.0) 18 mil^2.
  - VU036 anti-pad / T2011 corner at (312, 156): photo corner rounded, edge y 158.3 vs drawn 155.5 at x 312 (x
    296-308 agree within 0.5).
  - bottom-right finger tip between T2008/6 and the board edge (621, 668-672): drawn tip ~3 mil longer. EXTRA
    (621.3, 671.8) 22 mil^2.
  - VU054 / VU057 merged reliefs (157.6, 267.0) EXTRA 22; VU003 / VU004 (249.0, 54.3) 13; Z2N03 tip at T2009
    (397.3, 279.9) 11; VU033 / VU042 waist (163.6, 178.2) 11; VL044 / T2010 corner (258.0, 604.4) 17; VL014 /
    T2010 (296.2, 416.3) 23.
- Suggested change: accept as a method limitation (a larger min_width would blunt them but would also cut the real
  3.1-3.5 mil necks listed under item 5). If wanted, only the larger ones (VU012 / VU020 left wedge, VL052 tip)
  with small keep-outs.

### D1 -- doubtful: corner arcs (radial cuts from the corner centres, 19 per corner, two radii)

- TL (drawn r 63.88, pull-back 16.12): photo edge at 182-235 deg r 64.2-65.5 corr (0.4-1.6 out, mean ~0.9); at
  245-265 deg 1.6-3.1 in (top-edge tilt plus a dark scalloped rim along the edge, x 40-90, level median 140).
  The left edge also reads ~1 mil further out at its top end (see item 3): same distortion.
- TR (drawn r 61.92): 272-310 deg +0.35..+1.1 (top tilt), 320-330 deg 1.7-2.5 inside, 350-358 deg 1.9-2.8 outside:
  the photo's corner is chamfer-like and its right edge runs straight up to y ~70 (`edgeline In2.Cu 628.63 82
  628.63 104`: x 628.7-628.8 raw at y 84-93), where the drawn arc reaches the side only at y 80. zonecheck MISSING
  (627.7, 73.2) 40 mil^2, EXTRA (614.9, 45.4) 51 mil^2. The photo's board edge itself is cut as a chamfer here
  (~8 mil inside the r 80 outline).
- BL (drawn r 61.57): arc middle 130-150 deg r 61.6-61.8 (right); bottom end 1.0-1.3 inside (bottom tilt), left
  end (160-178 deg) 0.9-1.3 outside (photo pull-back 17.1-17.4 there, drawn 18.43 at the arc, 16.69 on the side).
- BR (drawn r 63.95): 35-55 deg within ~1, 65-85 deg 0.8-2.4 outside (bottom tilt at the right end).
- The photo's board edges are irregular (left board edge x +2.8 .. -1.7, right 646 .. 637 on `edgeline --thr 50`),
  so corner distortion cannot be separated from design. No change suggested (TR is the only one a different shape
  would fit better).

### D2 -- doubtful: H1 relief ring position (H1 pad on In2)

- Photo: H1 joins the pour with an N and an E spoke (drawing the same); the relief ring width is right.
- Measured (36 radial `cut --dark` at r 74.3, circle fit of both edges): pad edge centre (96.25, 480.71) r 70.05
  raw (69.8 corr), relief outer edge centre (96.00, 480.81) r 79.38 raw (79.63 corr). Drawn: centre (97.25,
  480.9), pad r 69.96, relief outer r 79.9 (gap 9.92). Gap corr 9.7-9.85 at 30 clean angles. Spokes N 6.6-6.8 corr,
  E 5.8-6.4 corr vs 6.3.
- The x offset (~1.1) is the local registration (neighbouring barrels read 1.0-1.7 left). At the bottom (x 100-120)
  the ring also reads ~1.4 higher (inner edge 549.4 vs 550.9, outer 559.1 vs 560.7 corr): zonecheck MISSING
  (118.6, 556.8) 33, (101.8, 560.0) 18, (134.2, 550.9) 14; EXTRA (109.2, 546.7) 101 thick 2.1, (160.3, 508.2) 56,
  (147.6, 528.9) 16 along the pad edge.
- This is the H1 pad position / roundness on the In2 photo, not the pour outline. No change suggested for the zones.

## Checked and found right

### 1. Connectivity, item by item

- GND vias (38) -- photo vs drawing, every one viewed at 46 mil, zoom 6 (photo alone and with the fill):
  - joined by spokes, identical spoke sets on photo and drawing (31 vias, 74 spokes): 4 spokes VL001, VL048,
    VU048, VU068; E S W VL002, VU031; E S N VL012, VL013, VL046, VU057; S W N VL014, VU054; E W N VU001, VU012,
    VU071, VU081; E N VL009; W N VL049, VL052, VU078; S W VL059; S N VU063; E W VU020; single spoke N VL019, VL042;
    S VL028, VL030; E VU025, VU027, VU059; W VU026. The missing directions are merged with neighbouring reliefs or
    other gaps on the photo exactly where the drawing has them merged.
  - isolated, barrel only, no pad, outside the pours: VU006, VU045, VU056, VU070, VU073, VU077, VL067 (photo the
    same).
- H1: N + E spokes on both.
- Other-net vias: 72 sit in or at the edge of a pour with the d 31.5 cut-out (14 more near pour edges, 27 away
  from the pours). None shows a spoke or any join on the photo; none is joined in the drawing (zonecheck has no
  MISSING or EXTRA blob thicker than 4.2 inside the board, so no spoke is missing or extra anywhere).
- trackcheck `A In2.Cu`: 19 groups joined, 0 open, 0 not drawn, 0 EXTRA JOIN, 0 loose. The drawn fill is 6
  pieces; on the photo they are 6 separate pieces too (separated by tracks / via rows), joining exactly:
  Z2N01 (outer ring pour): 23 vias (VU001, VU012, VU020, VU025, VU026, VU031, VU048, VU054, VU057, VU063, VU068,
  VU071, VU078, VL001, VL002, VL009, VL013, VL014, VL028, VL046, VL048, VL049, VL059) + H1;
  Z2N02: VL012, VL042; Z2N03: VU027, VU059; Z2N04: VL030, VL052; Z2N05: VU081; Z2N06: VL019. Photo supports each
  (spokes above). (19 = the 15 track groups + the 4 multi-via pieces, my inference: the two single-via pieces
  form no multi-member group.)

### 2. Extent (zonecheck `A In2.Cu --thr 175`: MISSING 103 blobs 1736 mil^2, EXTRA 237 blobs 2722 mil^2)

Every blob >= 10 mil^2 was viewed (photo and fill, 30-40 mil crops), most measured:

| blob(s) | what it is |
|---|---|
| MISSING (642.5, 272.1) 491, (642.6, 165.5) 160, (643.6, 363.0) 34, (643.4, 333.9) 33, (643.0, 128.0) 14, (643.0, 390.0) 10 | bright broken board edge at x 637-645 (level 207 vs laminate 152 at x 630); no pour on that side: ok |
| EXTRA (138.6, 706.6) 300, MISSING (471.9, 708.3) 45, (551.4, 708.5) 25, (582.0, 707.6) 14, (507.1, 708.4) 10 | bottom edge tilt +0.46 deg (accepted) |
| EXTRA (80.5, 18.0) 145, (130.8, 15.3) 15, MISSING (506.9, 14.2) 11, (33.6, 36.1) 36 | top edge tilt -0.27 deg + dark rim at the TL edge; TL arc (D1) |
| MISSING (627.7, 73.2) 40, EXTRA (614.9, 45.4) 51, (580.6, 48.2) 11 | TR corner (D1); VU009 anti-pad top 0.8 larger |
| EXTRA (621.3, 671.8) 22 | BR finger tip (W4) |
| EXTRA (18.0, 625.8) 25, (18.1, 259.8) 22, (17.8, 377.6) 10, (23.1, 632.4) 10 | jagged / dented left edge on the photo (edge 17.5-19.7 raw locally) |
| EXTRA (109.2, 546.7) 101, (160.3, 508.2) 56, (147.6, 528.9) 16, (62.9, 514.7) 12, (100.0, 406.6) 10; MISSING (30.7, 502.1) 51, (118.6, 556.8) 33, (101.8, 560.0) 18, (27.7, 470.8) 16, (93.3, 405.3) 15, (134.2, 550.9) 14 | H1 ring / spokes 1.1 left (registration) and 1.4 high at the bottom (D2) |
| EXTRA (84.6, 528.0) 86, (49.6, 487.1) 30 | ragged edge of the H1 drill hole (inside the pad): not the pour |
| EXTRA (44.0, 565.0) 80 | W2 |
| EXTRA (226.7, 540.1) 63; MISSING (245.4, 516.6) 18, (252.2, 521.3) 11 | W3; the photo's tail sliver x 250-254, y 515-527 is 1.1-3.0 wide (below min width 3: vanishes, accepted) |
| MISSING (44.9, 401.1) 23; EXTRA (35.2, 416.9) 10 | W1 (VL009); below VL009 the photo edge is within 0.4-1.3 |
| EXTRA (38.7, 105.2) 21, (592.9, 621.0) 18, (157.6, 267.0) 22, (166.7, 257.6) 23, (296.2, 416.3) 23, (258.0, 604.4) 17, (249.0, 54.3) 13, (397.3, 279.9) 11, (163.6, 178.2) 11, (157.1, 394.3) 14 | fill tips between cut-outs (W4) |
| MISSING (471.0, 420.2) 58 | T2004/9: photo pour runs 5.0-5.3 corr from the track (rule 7.3): an accepted spot |
| MISSING (516.7, 472.9) 20, (516.7, 576.0) 11; EXTRA (621.3, 530.5) 19, (621.6, 550.6) 16, (621.3, 542.0) 11, (342.9, 248.6) 16, (343.5, 282.4) 13, (417.1, 544.9) 13, (404.3, 376.9) 10, (450.5, 387.2) 15 | tracks / via pads read wider, narrower or flared (T2005 raw 4.0-4.3 at y 465-480 and 575; teardrop flares): track step, not the pours. The pour edge next to T2005 is right (509.9 raw vs 509.8) |
| MISSING (56.7, 171.7) 29, (57.1, 156.7) 18, (36.5, 155.5) 14, (58.4, 96.8) 16, (41.3, 74.7) 12, (59.7, 82.5) 11; EXTRA (32.5, 74.0) 24, (52.0, 91.3) 23, (37.1, 143.9) 16, (47.9, 74.4) 11 | relief rings of the left-column vias read ~0.5-1.2 shifted toward the upper left (outer r 16.3-17.1 at 45 deg, 17.9-19.6 at 225 deg); mean radius right (below) |
| MISSING (124.6, 101.3) 13; EXTRA (34.0, 326.4) 20, (164.3, 127.5) 12, (156.1, 61.3) 22, (109.7, 152.1) 12, (277.8, 411.2) 13 | anti-pads ~1 mil off-centre or ~1 larger on one side (VU013, VU075, VU023, VU010, VU032, VL010) |
| MISSING (271.5, 426.3) 14, (293.4, 445.4) 12 | VL014 W spoke wider at its flare (8.0 raw), relief / track-gap corner |
| EXTRA (599.9, 555.3) 10; MISSING (590.0, 543.1) 5 | VL030 relief: local 2.6-mil notch at y ~550-557 (x 598-601) on the photo; minor |
| EXTRA (31.5, 546.2) 13, (34.3, 532.3) 34 | VL028 pad / S spoke 1 mil left (registration) |
| EXTRA (264.7, 235.9) 23, (77.6, 636.5) 18, (263.2, 191.1) 11, (189.9, 627.4) 11, (105.1, 166.9) 12, (103.9, 159.3) 11, (60.3, 628.7) 11, (153.6, 146.1) 12, (33.9, 638.8) 12 | dark pits / scratch streaks inside the pour |

A sample of smaller blobs looked at shows the same kinds (teardrop slivers at the In2 via pads, scratches, edge
noise). No photo copper area is missing (largest interior MISSING 58 mil^2, 2 mil thick) and no drawn area lies
over bare laminate (largest interior EXTRA 80 mil^2, W2).

### 3. Outer and free edges (`edgeline`, `cut`; corrected values)

- Top (drawn y 14.65): 30 points x 100-545, fit through raw 14.43 at x 311.5 -> 14.68 corr; tilt -0.27 deg (raw
  15.7 at x 100, 13.4 at x 545): accepted tilt. Join to the TR arc (555-580): within 1.3 (tilt).
- Bottom (707.27): 23 points x 95-555, fit raw 707.41 at x 313 -> 707.16; tilt +0.46 deg (705.6 .. 709.4 raw):
  accepted.
- Left (16.69): 37 points y 90-635 (29 edges), fit raw 16.59 at y 332 -> 16.84; tilt 0.17 deg: 15.65-16.0 corr at
  y 90-135, 16.7-17.3 at y 480-635 (ends ~1 mil either side; same kind as the accepted tilt; the board edge on the
  photo varies far more).
- Right (628.63, short piece y 90-106): raw 628.7-628.8 -> 628.5 corr.
- Notches at the left edge: VU075 notch top 328.70 / bottom 355.95 corr (drawn 328.65 / 355.95); VL009 notch top
  392.5-393.05 (392.85); VL028 notch diagonal -0.44 .. +0.15 from the drawn line. All right.
- Free edges / borders between pieces: all other pour edges are made by the rules (tracks, vias); no free edge
  elsewhere. Pieces are separated by the same tracks on the photo.
- Corner arcs: D1.

### 4. Gaps

- Pour to tracks: 74 cuts across every In2 track segment that has pour alongside (2 per segment), 83 clean gap
  readings: corr mean 7.29, median 7.32, sd 0.71 (drawn 7.3). Over 1 mil off: T2004/9 (5.0, 5.3: accepted spot),
  T2011/5 at x 312 (9.5: W4 corner), T2007/8 (10.7: W4 tip), single readings 6.1-6.3 at T2011/4, T2001/5, T2001/2
  (neighbouring cuts along the same runs 6.5-7.7 and 6.2-7.25, edges within 0.5-0.9).
- Pour to other-net vias (anti-pads): 40 vias, 8 radial `cut --dark` each; 37 clean: corr d mean 31.62, median
  31.70 (29.9-32.8) vs 31.5. VL051 / VL055 merge with neighbouring gaps (not comparable).
- Reliefs: 31 GND vias, outer radius at the 4 diagonals (88 clean readings): corr mean 17.83, median 17.84, sd 0.8
  (drawn 17.85, gap 9.58 vs 9.6). Spokes: 74 cuts across the middle of the gap (r 13.05): 69 clean readings corr
  mean 6.18, median 6.18, sd 0.6 (5.2-7.7) vs 6.4; spoke centres -0.25 +- 0.41 from the via axes. VL009 N spoke
  narrow on both (W1). H1 relief: D2 (gap 9.7-9.85 vs 9.92, spokes 6.6-6.8 / 5.8-6.4 vs 6.3).
- No gap differs by more than ~1 mil apart from W1-W4, D2 and the accepted T2004/9 spot.

### 5. Necks, holes, islands

- Narrow necks in the fill (found by eroding the drawn fill), photo vs drawn (corr): VL031 / VL033 neck (Z2N02,
  279, 549) 3.1-3.2 vs 3.3-3.4 (the narrowest; it survives); Z2N06 at VL007 3.45 vs 3.9, at VL017 3.2 vs 3.5;
  Z2N04 at VL040 3.5 vs 3.6 (y 580 / 592: 4.9-5.5 vs 4.8); Z2N01 at VL041 (20, 595) 4.3-4.9 vs 5.2-5.9 (VL041
  anti-pad reads d 32.1); Z2N03 at VU027's E spoke: present on both. All necks the photo has survive in the fill.
- Slivers below min width 3 that vanish (accepted): VL027 tail (1.1-3.0), H1 relief / anti-pad gap at 115-120
  deg (~2.0).
- Holes / pockets: none on the photo other than anti-pads and reliefs and the three edge notches (right, above).
- Islands: Z2N03 (VU027, VU059), Z2N04 (VL030, VL052), Z2N05 (VU081), Z2N06 (VL019) are separate pieces on the
  photo too, each joined to those vias by the spokes listed. No neck / bridge zones are needed on In2 (no SMD
  lands on this layer).

## Measurement count

~900 single measurements: 74 spoke cuts, 31 x 4 relief radii, 40 x 8 anti-pad radii, 94 track-gap cuts, 36 + 19
H1 cuts, ~150 edge points (4 sides, 4 corners x 19 x 2, notches), 15 neck cuts, ~60 spot cuts at the zonecheck
blobs, 6 `level` checks, 10 circle fits; ~25 view crops / sheets (all 38 GND vias, all blobs >= 10 mil^2).
