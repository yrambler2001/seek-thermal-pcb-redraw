# S206_full step 6 (S3c) review 1 -- reviewer r3c206f, build `s3c`

Independent review of the step-6 copper of S206_full: outer pours (F.Cu, B.Cu), their reliefs, joins and pockets, the
copper areas (+2V8 comb, GND strips), the F.Cu bond-land cavity keep-out, the teardrops, the supposed In1 plane, the
joins (trackcheck / innercheck) and the DRC. Only the photos and the drawing were used (view / items / measure /
zonecheck / trackcheck / innercheck on `--work s3c`, plus small scripts that read the drawn copper from the build's
readback along my cut lines). Crops: `work/S206_full/views/r3c206f/`.

Reading rules used (DRAFTING "Width classes, sensor boards"): B.Cu sanded, offset +0.09 (gaps: raw - 0.09, i.e.
the raw values below are design values within 0.1). F.Cu masked: the white mask rim lies outside the copper; an
Otsu reading that merges the rim with the copper reads a pour edge ~1.1 into the gap (pour edges +1.1), a trace
0.85 too wide; where the rim reads as a separate plateau (left / right sides) the copper edge is read directly.
F.Cu bare gold: offset 0. zonecheck: B.Cu `--offset 0.09`; F.Cu `--thr 134 --offset -2.2 --tol 1.5` (masked pour
edges; the die's EXTRA block and the board-edge glare are expected and were ignored).

## Summary

| class | F.Cu | B.Cu | In1 | total |
|---|---|---|---|---|
| wrong | 0 | 4 (W1-W4) | 0 | 4 |
| doubtful | 1 (shared with B: D1) | 3 (D2-D4) | 0 | 4 |
| ok | all other checked items (list at the end) | | | |

The most important: **W1** the B.Cu GND pour right of C3.2 / V008 and round the VIN loop's lower-right corner sits
2.4-3.6 mil too far from the copper (the photo has a straight edge at x 659.0 that the general rules cannot make);
**W2** the band under J1.14 (its bottom gap is 4.8 on the photo, 8.1 drawn); **W3** J1.1 lacks its south spoke;
**W4** the cap-column pockets are 3-5 mil off at several edges (top / bottom necks drawn 9.5 wide instead of 4.6).

## Wrong findings

### W1 -- B.Cu, GND pour edge right of C3.2 / V008 and round the VIN loop's lower-right corner, (659, 100-167)

- Photo: the dark gap ring round C3.2 (VIN) / V008 / the VIN loop has a **straight outer edge at x 659.0** from
  y ~100.5 to ~144 (`measure.py edgeline B.Cu 659 100 659 150 --angle 0`: 658.91 / 658.96 / 659.00 / 659.05 / 659.22
  / 659.11 at y 111-139), then a **45-degree edge x + y = 803.0** (cut at 45 deg through (648, 153): gap 644.65 ->
  649.0; edgeline y 163.30 at x 640, 167.45 at x 635) down to about (636, 167), where it meets the loop-bottom edge
  y ~168.3 (rule-made, matches). Gaps: C3.2 right side 4.68 / 4.84 / 5.39 (cuts at y 110 / 117 / 125, gap
  654.1 -> 659.0), V008 ring 6.97 (y 136), the diagonal VIN segment TB003/5 6.17 (45-deg cut; 5.90-7.64 at four cuts).
  The other sides match the rules: above C3.2 7.92-8.10 (gap y 99.1 -> 107.2), left of C3.2 7.75 (627.7 -> 635.5).
- Drawing: the general rules push the fill back: edge x 662.59 at C3.2 (gap 8.12), 661.82 at V008 (9.48), the
  diagonal 8.56 (edge at x + y = 806.9); zonecheck MISSING (655.0, 134.1) 220 mil^2 thick 3.5 (+ the corner).
  Visible at moderate zoom (crop `W1_C3V008.png`: a white photo-copper strip between the dark ring and the fill).
- Change: let the outline make this edge. Add to the B.Cu GND pour ZB01 a **hole** (pocket) with the outer edges
  (627.7, 99.1) -> (655.0, 99.1) -> (659.0, 103.0) -> (659.0, 144.0) -> (636.0, 167.0) -> (627.7, 167.0) (its left /
  top / bottom edges lie in the existing rule-made gap, so they change nothing; the left edge x 627.7 keeps the GND
  finger N206-4 at x 621-627.5), and lower the B.Cu pour clearance for the VIN copper inside it (C3.2 pad, via V008,
  tracks TB003/5, TB003/6, TB004 -- e.g. a rule on VIN items at board x > 630, y < 170) to <= 4.5 so the hole governs.
  Check afterwards: the finger's right edge and the loop-bottom gap unchanged.

### W2 -- B.Cu, the gap below J1.14 (the band between J1.14 and the P3 / J1 rows), (547-600, 188.7-202.3)

- Photo: J1.14's gap is 4.64 / 4.85 / 4.57 below the tab (cuts at x 560 / 573 / 585, gap 188.75 -> 193.5; edgeline
  y 193.53 over x 552-596, rms 0.13), while the other sides match the rule: top 8.08 / 7.91 (edge y ~161.2), left
  7.94-8.89 (edgeline x 546.94), right 7.51-8.56 (edgeline x 600.49). The GND band under it is 8.64-8.94 wide (y
  193.5 -> 202.3).
- Drawing: 8.12 all round (pour_pad_B, J1.14 has no net); the band is 5.75 wide (196.82 -> 202.57); zonecheck
  MISSING (573.9, 195.3) 150 mil^2 thick 4. The bottom edge of the band is right (202.3 vs 202.57).
- Change: a B.Cu pour clearance of 4.8 for J1.14 only (e.g. `B.memberOfFootprint('J1') && B.Pad_Number == '14'`)
  plus a ZB01 hole round the tab at the photo's other edges: x 546.9 .. 600.5, y 161.2 .. 193.5, the two top corners
  r 8.0 about the tab's corners (554.6, 169.3) / (592.4, 169.3), the bottom corners r ~3. (J1.13 is fine: 7.5-9.7
  all round, mean ~8.6.)

### W3 -- B.Cu, J1.1 (GND) has a south spoke on the photo, missing in the drawing, (510.4, 432.2-441.5)

- Photo: a copper bridge from J1.1's lower edge (y 432.2) to the pour (y ~441.5) centred x 510.4, width 4.18 / 3.82 /
  4.34 at y 435 / 436.5 / 438 (raw; = the spoke class 4.33), flaring into the pour below y ~440 (crop
  `B_J1_1spoke.png`). The rest of J1.1's gap matches the rule (9.3 below the land elsewhere; west end joined solid as
  drawn).
- Drawing: closed gap there (the J1 relief keep-out JB28 / rule 9.0); zonecheck MISSING (510.7, 437.6) 47 mil^2
  thick 4.5. (Electrically J1.1 is joined anyway through its track to V042.)
- Change: J1.1 B.Cu join with one spoke S, spoke_w 4.33 (the spoke class), i.e. a GND bridge x 508.2 .. 512.6 from
  y 432.2 to the pour; keep the solid west end.

### W4 -- B.Cu, the cap-column pockets (GND, x 135-176, rows C1 / C2 / C5 / C4 / C7 / C6) are 3-5 mil off

The pockets are traced keep-outs; at several edges they differ from the photo by more than the drafter's +-0.75, the
same way on every row (crops `B_captop.png`, `B_caps_z1f.png`, `B_capC5.png`):

- (a) **Top and bottom necks** at x 155.0 (the GND links from the C1.2 / C6.2 area to the pour above / below): photo
  4.43 / 4.80 wide (152.8 -> 157.2, y 290 / 293) and 4.05 / 4.70 (152.9 -> 157.0, y 499 / 501); drawn 9.50 / 9.66
  (150.6 -> 160.1). Change: widen the two flanking pockets of the top row (left pocket's right edge from x 150.6 to
  152.7, middle pocket's left edge from x 160.1 to 157.1, both over y ~286.4-296.5) and likewise the bottom row's
  (152.9 / 157.0 over y ~494-504) so each neck is 4.4-4.6 wide (the spoke class).
- (b) **The pocket over each C*.2 land's right half** (x ~157-172, the right neighbour of the necks / the V0xx
  N-spoke at x 174.5): its lower edge on the photo is y 296.0 (row C1, cut x 166; x 163: 296.15, x 169: 297.3), 331.8
  (C2), 366.8 (C5), 403.45 (C4), 474.1 (C6); drawn 299.9, 334.9, 370.8, 406.7, 477.7 (and 442.5 for C7) -> 3.1-4.0
  too low. Change: raise those lower edges by ~3.6 (row C1: to y 296.0 at x 160-170, its lower-right corner sloping
  to ~(172, 298) as on the photo; the other rows by the same amount from their drawn edges).
- (c) **The left pocket's lower leg** (left of each C*.2 land's upper half): photo leg x 135.5 -> 141.85-141.9 (n 6:
  rows at y 299 / 302 / 335 / 406 / 442 / 477, widths 5.6-7.1), then a 3.9-mil GND strip x 141.9 -> 145.8 along the
  land's left side (row C1: y 297.7 -> 304.4); drawn leg 135.3 -> 145.84 (gap 10.5-10.6), so the strip is missing
  (zonecheck MISSING at x 144: (144.0, 301.0), (143.9, 335.8), (144.1, 407.4), (147.0, 442.3), (144.0, 478.3) and in
  the (153.5, 369.8) blob, 20-29 mil^2 each, thick 4-4.5). Change: move each leg's right edge to x 141.9 below the
  pocket's top bar (row C1: from y ~297.7 to the leg's bottom 303.9; the other rows at the same offsets from their
  land).
- (d) rows C5 and C7: the pocket at the land's lower-right corner (x ~159-167, y_row + 2 .. + 14) is drawn ~3 mil
  smaller than the photo's (zonecheck EXTRA (166.6, 383.2) / (166.3, 454.9), 21-24 mil^2, thick 3.2-3.5): trace its
  right / lower edges ~3 mil further out.

The C*.2-to-strip necks, the GND strip x ~134.5 (photo 1.7-3.9 raw, drawn 1.65-2.36 = the survey's ~2.0), the
x-175 vias' E / W spokes and the pocket top bars (e.g. x 148: photo 286.6 -> 296.35, drawn 286.9 -> 297.2) are
right. If the user judges (b)-(d) as zoom-only, (a) still stands (a neck twice the photo's width).

## Doubtful

- **D1 -- F.Cu and B.Cu, top-right corner arc (647.36, 78.5)**: the photo's pour arc lies ~1 mil outside the drawn
  one on both faces: B.Cu distances from the drawn arc centre 57.68 / 58.15 / 57.52 / 57.70 / 57.16 at 15-75 deg
  (drawn R 56.6), F.Cu (masked, -1.1) 57.9 / 57.9 / 57.9 / 57.4 / 57.0; a tangent arc through the 45-deg point
  (B 688.03, 37.83) would have R ~54.4. The other corners agree within 0.3 (TL 56.65-56.91, BL 56.33-56.59 on B;
  F TL / BL after the rim correction 56.0-57.5); BR reads +0.5 (B) / +0.8 (F, bare). About 1 mil at one corner: at the
  limit; if changed, TR arc R ~54.4 tangent to the top (21.9) and right (703.96) edges.
- **D2 -- B.Cu teardrops at P3's left-row lands** (traces leaving the land ends x 572.36 to the left): photo width at
  0.5 / 1 / 2 / 3 mil from the land end 5.4-6.1 / 4.7-5.6 / 3.8-4.9 / 3.6-4.3, trace width by 5 mil (P3.6, .8, .10,
  .12, .16, .20); drawn 4.5 / 3.92 / 3.24 / 2.90. The photo's flare is straight-edged and ~2 mil longer (it reaches
  the land's full width at ~x 573.5; the land ends are rounded, crop `B_P3tear.png`). Zoom-only (~1.2 mil); the rect
  class fits J1 / R3 / the caps, so a fix would need a P3-only teardrop (length ~5 mil, width ~85 % of the land,
  straight edges).
- **D3 -- B.Cu, the gap left of the VIN loop (x ~570, y 140-150)**: the pour edge is 1.3-2.5 mil left of the photo's
  (photo gap 570.2-578.5 / 571.85-580.5 at y 140 / 145; drawn 568.95-577.47 / 569.33-578.88). It follows the step-5
  track TB003/3, which itself lies 1.0-1.6 left of the photo's trace: a track-position matter (step 5), not a pour rule.
- **D4 -- B.Cu, the left edge of the P3 centre pour band (x ~618, y 230-400)**: photo straight at x 618.62 (edgeline,
  rms 0.10); drawn 617.0-618.6 with small saw-teeth from the land-end clearances (up to 1.6 mil, zonecheck EXTRA
  (619.6, 240.2) / (619.5, 396.3) thick 2.5-2.7, where the photo edge has two 2-mil inward bumps at y 240 / 396). The
  right edge matches (photo 658.59, drawn 658.7-659.8). Faint; a straight outline edge at 618.6 would remove it.

## Checked and found right (ok)

**Pull-backs** (edgeline / cuts, both faces): B.Cu top 22.02 (drawn 21.90), left 22.34 / 22.35 (22.20), right
24.64 (24.55), bottom 24.46 (24.60). F.Cu: bare top 21.97, bare right 24.47 (704.04), bare bottom 24.25 (622.48);
masked top 20.5-20.7 merged with the rim (+1.1 = 21.6-21.8), masked left copper edge 22.15-22.27 with the rim as a
separate plateau outside it (`F_leftedge.png`, `F_topedge_mix.png`), masked right copper edge 704.0 (rim 704.2-706,
`F_rightedge.png`), masked bottom 623.3 - 1.1 = 622.2. All within 0.35 of the drawing. F zonecheck MISSING blobs at
the board edge (y 4-17 top middle, x 720-727 right) are glare / mat beyond the copper.

**Corner arcs**: TL, BL, BR within 0.3-0.8 on both faces (TR: D1).

**Reliefs** (radial edges): S vias outer radius B 18.66-19.17 (V019, V051; drawn 18.79), L vias B 19.45-20.49 (V050,
V006, V058; drawn 19.84); F masked S 17.3-18.1 + 1.1, L 17.9-19.4 + 1.1 (drawn 18.79 / 19.84). Spoke width V019 B
4.46 / 4.35 raw (drawn 4.33). Spoke directions as the photo at V002, V004, V005, V006, V009, V011, V017, V019, V020-V049
(E / W only), V042, V050-V052, V058 (F and B crops `F_TR`, `F_V011`, `F_V042`, `F_left1`, `B_R2`, `B_P3*`). R5.1's four
corner gaps, P3.2 / P3.24 (track to the via + solid east end into the band), J1.12 (joined along its whole top with
corner pockets), the P3.MP lands, U2.2 / U2.5 and the U2-corner pockets (`B_U2corner.png`, differences <= 1.5 mil):
as the photo. V013 sits in a closed gap on F.Cu (joined only by its trace to U3.15), solid on B.Cu: as the photo.

**Isolation clearances**: S vias B 16.6-17.6 (V043, V044, V054, V055, V056; drawn 17.02), F masked 15.3-16.1 + 1.1
(drawn 17.02); L no-net V057 B 17.3-18.3, F 16.5-17.1 + 1.1 (drawn 18.12); +2V8 V026 / V046 F 14.7-15.1 + 1.1 (drawn
16.17, the +2V8 rule), V003 F 15.9 + 1.1 (17.02); TH1 / TH2 B 39.1 (drawn 39.07), F 37.7-38.4 + 1.1 (drawn 39.57,
-0.7: within noise).

**Pour-to-track / pad gaps (B.Cu)**: tracks 8.40-8.92 (five cuts, MOSI / CAM_DATA0 / SCLK / CAM_VCC2; rule 8.5); R3
lands 8.03-8.85 (rule 8.65); J1 contact ends: pour edge x 482.76-482.85 (drawn 483.03-483.36); P3 land ends ~8.6-8.9;
J1.13 7.5-9.7. F.Cu fan: V010 trace 8.2 / 8.5 raw + ~1.5 (rims) = 9.7-10.0 (rule 9.3).

**Copper areas**: the +2V8 comb ZB02 (R2's common side, V026 - V046) follows the photo's wavy edges; the GND strip
right of it x 48.5-53.1 (photo 4.49-4.81, edgeline 48.56; drawn 4.11-5.41); the R3 middle strip 3.9-4.25 raw (drawn
4.01, centre 384.8 vs 384.9); the cap-column GND strip x ~134.5 (see W4); the dead-end finger N206-4 x 621.65-627.7
(drawn 621.12-627.35); the no-net fleck N206-2 dropped (user's 6a); the hairline tips N206-3 between the merged
clearances of V015 / V022 / V023 / V029 / V031 / V036 / V037 on F (`F_P3vias.png`) as the photo.

**Joins**: V014 is joined to the pour on its west side on both faces -- F.Cu neck 5.5 raw = 4.7 (cuts x 199-203,
drawn 4.6; `F_V014.png`), B.Cu solid copper to r 26 at 180 deg (`B_V014w.png`). So trackcheck's F.Cu EXTRA JOIN (V014
+ U3.13 into the main GND group, reading groups F1 / F5) is supported by the photo: GND to GND, the reading missed
the neck. trackcheck B.Cu: 23 joined, 0 open / extra / loose. innercheck: 12 joined, 0 open, 0 EXTRA JOIN, 0 loose;
the 9 same-net vias (V001, V013, V032, V038, V039, V047, V053, V059, V060) are solid on B.Cu (and on F where visible:
V001, V039, V047, V053, V059, V060 in the bare gold, V038 in the masked pour), so their solid In1 joins are plausible.

**F.Cu bond-land cavity keep-out ZF02**: photo window top y ~217.0 (drawn 216.6), bottom ~392.6 (393.3), left ~271
(271.0), right ~304.5 (304.85), small corner radii as drawn; the step at the lower left lets the pour cover U3.1's
tail (the tail and its diagonal into the gold at x 271-274, y 385-393 are copper on the photo, `F_cavBot.png`,
`F_cavTop.png`). The die covers hidden gold (zonecheck's EXTRA block 306-473 x 207-400 expected). The irregular dark
blot at (528, 141) in the bare gold (~12 x 11 mil, on both F photos, `F_spot.png`) is a stain / pit, not a designed
pocket: solid as drawn. Masked discolourations at (52, 405), (40, 120) are mask only.

**Teardrops** (width at 0.5 / 1 / 2 / 3 / 5 mil from the edge, photo vs drawn): F vias V016, V030, V012, V010, V024
within 0.5; V021 / V025 / V034 drawn 0.5-1.9 wider at 0.5-1 mil (V034 crosses the mask edge at x 270) -- the class
fits on average. B vias V022, V031, V015, V043, V027, V040, V048 within 0.5; V023 photo +1.3, V018 photo -0.8
(single spots). Rect lands: J1 left ends photo +0.3-1.0, right ends -0.4-1.2 (mean ~0); R3 within 0.5-1.0; caps
(C2.1, C5.1) within 0.6 at 8.66-wide traces. Bond lands: no drawn flare; the photo's 4.0 -> 2.95 over the first 3 mil
is the 3.84-wide land's own end plus blur (+0.5 at 2 mil), i.e. no flare: right. P3: D2.

**In1 (supposed, over the X-ray)**: the X-ray's light area starts at ~x 20.5 on the left, the union of all layers'
copper (F / B at 22.2), so the In1 edge at the outer pull-back is plausible (the X-ray cannot separate In1). Anti-pads
r 17.0 (drawn) vs the X-ray's black donuts r 14.7-19.2 (mean ~16.5, blurred and oblique) round V027, V040, V048, V043,
V044. The 20 number-1 vias carry In1 reliefs (the X-ray shows the clover pattern where F / B have spokes, e.g. V051 /
V052, the x-175 column), the 9 unnumbered GND vias solid; the island tracks (FLAG-, FLAG+, FPA_EN) run in the X-ray's
channels (e.g. the bottom FLAG- channel: X-ray ~575-591 with the track at ~582.7, drawn 576.5-591 / 584.0); H1-H3 and
TH1 / TH2 cleared. In2 has no pour (only teardrops).

**DRC** (0 clearance items, 0 unconnected): the 4 via_dangling warnings are by design. V044 (U3_4), V054 and V056
(FLAG+) are isolated in both outer pours (full clearance ring at 6-8 angles on F and B, no trace, no spoke on the
photo) and joined only on an inner layer; V023 (MISO) has only its B.Cu trace TB028 and a full clearance ring on F.Cu.
No pour should join any of them (signal nets): keep as drawn, a DRC exclusion each in step 8.
