# Step 6c review 1 -- F.Cu pours (reviewer rzf)

Independent review of the GND pours drawn on F.Cu (zones ZF01 .. ZF07, ZX01, ZX02; relief keep-outs JF01 .. JF35)
against the F.Cu photo (and, for the ground-off piece west of the XTAL2 trace, the F.Mask photo). Seen: the photos
and the shared build only (view, items, measure, zonecheck, trackcheck, plus small scripts that only batch
measure-style profiles at chosen points and read the drawn copper back from the build). The zone / join / track
decision files, the drafters' reports, the step 6a surveys and the netlist readings were not opened.

Reading offset (F.Cu): copper reads 0.5 narrower. Copper width: corrected = raw + 0.5; gap: corrected = raw - 0.5;
a single pour edge: corrected = raw edge moved 0.25 outwards (away from the copper). Raw and corrected values are
given. Noise ~0.3-0.5 mil on clean edges. "Drawn" values are read from the built board (fills, tracks, lands, via
rings), not from the decision files.

## Summary

| class | count | items |
|---|---|---|
| wrong | 3 | **W1** (systematic) sharp fill tips / cusps where two cut-outs meet reach 2.4-4.9 mil further than the photo's blunt ones (7 spots measured); **W2** ZF04 foot (x 139-143.5, y 365-374): free edges 0.9-1.4 mil and square corners where the photo's are rounded; **W3** VL014-L3.8: the photo's broad via-to-land flare (11.4 wide) is not drawn (land 8 wide; no track, so no KiCad teardrop either) |
| doubtful | 1 | **D1** corner arcs: top-right arc not concentric on the photo (1.1-2.0 mil inside at its top, 0.8-2.3 outside at its right); top-left arc 0.3-1.0 outside at its middle; bottom-right arc start 0.9-1.2 inside (right-side tilt) |
| ok | everything else | all 38 GND vias and 35 GND lands (H1 included) joined / isolated as on the photo, with the photo's spokes (all 54 pour spokes present, none extra); every non-GND via / land at a pour isolated on both; trackcheck clean and supported by the photo; extent, pull-backs, ZX02 against F.Mask, gaps, reliefs, necks, islands (below) |

None of the findings changes connectivity. Largest zonecheck blobs of the findings: W3 39.9 mil^2 (MISSING), W1 9-22
mil^2 each (EXTRA), W2 7 mil^2, D1 30-51 mil^2.

## Findings

### W1 -- wrong (small, systematic): fill tips / cusps between two cut-outs are longer than on the photo

Where two round cut-outs (anti-pad, land clearance, track clearance, relief keep-out) meet, KiCad leaves a pointed
fill tip; on the photo the original's pour ends bluntly there (or the two gaps merge). Measured (cut, F.Cu; photo
edge corrected):

| place | profile | photo edge (raw / corr) | drawn edge | drawn tip longer by | zonecheck EXTRA |
|---|---|---|---|---|---|
| (566.3, 354.3), C10.1 land corner / P2_9 track | y 355, horizontal | 566.80 / 566.55 | 561.62 | 4.9 | 21.2, thick 3.0 |
| pour finger end W of L4.1 (402.5, 559-573), VL034 anti-pad / L4.1 relief | x 402.5, vertical | 563.21-569.53 / 562.96-569.78 | 558.97-572.66 | 4.0 top, 2.9 bottom | 14.6, thick 3.5 |
| waist between VL052 relief and VL066 anti-pad (571, 654.2) | y 654.2 | gap 14.70 / 14.20 | gap 7.74 | 3.1 / 3.6 per side | 11.2 + 9.2 |
| J1.9 cut-out / VL043 anti-pad (528, 586.9) | y 586.9 | pour edge 524.87 / 525.12 | 528.75 | 3.6 | -- |
| (559.4, 423), track cut-outs | y 423 | 560.33 / 560.08 | 557.64 | 2.4 | 13.6, thick 3.0 |
| (185.3, 522.2), ZF03 strip | y 522.2 | 183.58 / 183.83 | 186.68 | 2.9 | 12.4 |
| below the L2 lands, between L2.6 and L2.5 (424.5, 452) | x 424.5 | 452.76 / 452.51 | 450.03 | 2.5 (photo edge straight; 0.7 at x 418) | 14.2 (also 11.0 at x 405, 10.1 at x 385) |

Further zonecheck spots of the same kind, not measured one by one: (224.9, 488) ZF03 finger tip, (349.4, 506.1),
(216.9 / 226.3, 414-415), ZF07 top-right tip (55, 548: drawn 55.59 vs photo 54.65 corr). This is the same kind as
the In2 review's W4 and partly the consequence of the accepted rounded land corners; it is listed as wrong because
the tips exceed the accepted ~1.5-2 mil. Suggested change: accept (no connectivity effect), or small keep-outs
blunting the tips at the worst spots (the first four rows, 3.6-4.9 mil).

### W2 -- wrong (small): ZF04 foot, free edges (139-143.5, 365-374)

- Photo: the foot of ZF04 at its bottom-left ends in bare laminate with rounded corners (r ~3); the drawing has
  square corners and sits further out.
- Measured: left end, horizontal cuts at y 369 / 370 / 371: photo 140.14 / 140.13 / 140.19 raw = 139.9 corr vs
  drawn 139.0 (0.9); top edge, vertical cut at x 142: photo 366.46 raw = 366.21 corr vs drawn 365.00 (1.2); bottom
  edge (XTAL1 track clearance) 373.04 raw = 373.29 corr vs drawn 373.88 (0.6; photo gap to the track 7.9 vs 7.3);
  top-left corner, horizontal cut at y 366.5: photo 141.99 raw = 141.74 corr vs drawn 139.0 (2.7, square vs
  rounded). Outline-edge profile on segment (139, 365-382.7): mean -1.4. zonecheck EXTRA (140.5, 366.6) 7.1 mil^2.
- Suggested change: foot left end x ~139.9, top edge y ~366.2, corners rounded r ~3. No connectivity effect.

### W3 -- wrong (small): VL014 to L3.8 flare (276-288, 436-450)

- Photo: VL014 (GND, ring bottom at y 438.25) sits on top of L3.8 and the copper between them is a broad flare,
  11.4 wide at y 439-445, tapering to the land width at y ~452.
- Measured (horizontal cuts, x 269-297): y 439 photo 276.56-287.41 raw (10.85 / 11.35 corr), y 442 275.65-286.75
  (11.10 / 11.60), y 445 275.37-286.63 (11.27 / 11.77), y 448 275.52-284.48 (8.95 / 9.45), y 452 275.34-282.44
  (7.10 / 7.60); drawn: land 274.97-282.97 (8.0) at every y, joined to the ring only by the ring / land overlap
  (~4.4 wide at y 436.4). zonecheck MISSING (285.2, 443.0) 39.9 mil^2, thick 4.4 (4th largest MISSING blob).
- The step 5 rule calls such flares teardrops, but KiCad adds teardrops only where a track meets a land / via; here
  there is no track, so the flare will stay missing.
- Suggested change: a small GND neck zone outlined to the photo (right edge ~x 287.2 at y 439-445, ~284.7 at y 448,
  meeting the land at y ~452), like the other via-land necks; or accept (connectivity unchanged).

### D1 -- doubtful: corner arcs

Radial profiles from the outline's corner centres (photo edge corrected; drawn arc radius 62.78 top-left, 63.13
top-right, 63.15 bottom-right):

- Top-right (565, 80): at 275 / 280 / 290 / 295 / 305 / 310 deg the photo edge is at r 61.55 / 61.08 / 62.45 /
  61.92 / 62.02 / 61.83 (1.1-2.0 inside the drawn arc); at 320 / 325 / 335 / 340 / 350 / 355 deg at 63.94 / 65.40 /
  65.08 / 64.61 / 63.99 / 63.69 (0.5-2.3 outside). The photo corner is flatter at the top and bulges at the right
  ("chamfer-like", as the In2 review saw on In2). zonecheck MISSING (622.1, 51.6) 51.4, EXTRA (598.3, 27.4) 33.5 and
  (577.7, 19.3) 29.5. Not explained by the top-edge tilt (that tilt puts the photo edge 0.8 *outside* at the right
  end of the top edge).
- Top-left (80, 80): at 185-235 deg photo r 63.12-63.78 (0.3-1.0 outside); at 245-265 deg 60.68-62.07 (0.7-2.1
  inside) -- the latter is the accepted top-edge tilt (the top edge reads 1.3-2.2 lower at its left end).
  zonecheck EXTRA (68.2, 19.8) 52.6.
- Bottom-right (565, 645): 15-75 deg within +-0.5; at the arc start (0-10 deg, y 645-660) the photo is 0.9-1.2
  inside, which is the right-side tilt (below) plus the short join from x 627.46 to 628.2.
- Cannot be decided from the photo whether the original's corners were concentric arcs (photo distortion) or not.
  Suggested: keep concentric arcs (the method), or, if the orchestrator prefers the photo, flatten the top-right arc
  (start ~1.5 mil later at the top, ~1.5 mil further out at 325-345 deg).

## 1. Connectivity, item by item

Method: for every via (151) and every F.Cu land (182) the photo brightness (threshold 160) and the drawn copper
(fills + tracks + lands + rings) were sampled at the middle of the relief / clearance gap in 8 directions (N, NE, E,
SE, S, SW, W, NW); every GND item in or at a pour was also looked at on photo / overlay crops, and spoke widths
measured (section 4). Result: photo and drawing agree in all 8 directions for every GND via and GND land except
VL014 (W3: the flare, connectivity the same), VL009 (see ZX02 below) and VL049 (stain, below). The 19 differing
probes other than VL014 / VL009 are all
outside the pours or at a gap edge: traces / teardrop flares at BGA balls and lands (U2.K7, U2.H10, U2.E4, U2.E1,
L3.1/3.4/3.7, L5.2, L5.8, VU040, VU079, VU005, VL005, C1.2, J1.9 NW), a scratch across the VL017 gap, the blue-grey
stain between VL049 / VL058 (not copper), and the stained area round VL006 (no pour there).

Joins to pours, photo = drawing in every case:

| pour | item | join (spokes N/E/S/W) |
|---|---|---|
| ZF02 | VU001 | N, E, W (S gap merged with the VU010 anti-pad) |
| ZF02 | VU012 + C8.1, VU020 + C6.1, VU031 + C26.1, VU048 + C27.1 | via W spoke; land E spoke (to the x 83-91 strip); C8.1 also N, C27.1 also S |
| ZF02 | VU068 | N, W |
| ZF02 | C21.2 (+ VU054 by its link) | C21.2 N, W; VU054 closed ring |
| ZF02 | VU057 | closed ring (joined only by its dogbones to U2.A5 / U2.A4) |
| ZF04 | U2.A3 (+ VU071 dogbone) | A3 W |
| ZF04 | VU078 (+ U2.A2 dogbone) | W |
| ZF03 | L7.1 (+ VL013 by a 9.3-wide neck) | L7.1 E, S; VL013 otherwise closed |
| ZF03 | C13.1 | N, E, W |
| ZF03 | R24.2 (+ VL046, C1.1 by tracks) | N, E; VL046 closed apart from its tracks |
| ZF03 | H1 | E only (probes round the ring at r 70.5 / 72 / 73.5, every 10 deg) |
| ZF05 | U2.K6 (+ VU045 by a neck, U2.J6 by a track) | K6 E |
| ZF06 | C22.2 (+ VU056 by its link) | C22.2 N; VU056 closed ring |
| ZF01 | C9.2 (+ VU070) | C9.2 W (one spoke); VU070 closed |
| ZF01 | C10.2 (+ VU077) | C10.2 W, S; VU077 closed |
| ZF01 | J1.6 (VL019 inside), J1.8 (VL030 inside) | N, E, S, W |
| ZF01 | L4.1 | N, E |
| ZF01 | VL042 | N, S |
| ZF01 | VL052 | N, E, W (S closed, merged with the VL066 anti-pad) |
| ZF01 | VL059 | S, W |
| ZF01 | VL067 | N, E, S, W |
| ZF07 | VL028 | S |
| ZX02 | VL009 | N neck (from F.Mask: tan neck x 26.5-34.2 at y 400 runs into the VL009 ring; drawn 27.65-34.75) |

GND items not at any pour (isolated from pour copper on both): VU006, VU025, VU026, VU027, VU059, VU063, VU073,
VU081, VL001 (+ C20.1), VL002, VL012 (+ L3.5), VL014 (+ L3.8), VL048, VL049, and the BGA GND balls other than A3 /
K6.

trackcheck F.Cu: 111 groups joined, 0 open, 0 extra joins, 0 loose. Supported by the photo: every pour group's
members join on the photo exactly as drawn (table above); every non-GND via / land at a pour edge sits in a closed
gap on the photo and in the drawing (anti-pads measured in section 4); no loose copper. Note: three tiny fill
fragments lie inside the rings of the closed-ring vias VU054 (28 mil^2), VU056 (53) and VU077 (54) -- wholly
within the via copper (r <= 7.8), touching only their own via: invisible and harmless.

## 2. Extent (zonecheck --thr 160: 158 MISSING 1192 mil^2, 182 EXTRA 2334 mil^2)

Every pour area of the photo is drawn and nothing is drawn on bare laminate beyond the spots below. Every blob
above ~10 mil^2 looked at:

| blob (mil^2) | what it is |
|---|---|
| EXTRA (20.6, 374.8) 265.9, (31.4, 407.5) 185.0 | ZX02 and VL009's neck, where grinding removed the F.Cu copper; matches F.Mask (section 3): ok |
| EXTRA (208.4, 706.4) 133.9, (265.6, 706.6) 27.3; MISSING (533.1, 707.9) 65.4 | bottom-edge tilt (accepted) |
| EXTRA (114.6, 16.2) 81.4 | top-edge tilt (accepted) |
| EXTRA (68.2, 19.8) 52.6; (598.3, 27.4) 33.5; (577.7, 19.3) 29.5; MISSING (622.1, 51.6) 51.4 | corner arcs (D1) |
| MISSING (285.2, 443.0) 39.9 | VL014-L3.8 flare (W3) |
| MISSING (189.6, 361.2) 63.2, (341.5, 76.3) 28.4, (221.1, 328.8) 11.2, (189.8, 329.0) 10.7, (338.7, 204.3) 10.5 | BGA ball / dogbone flares (teardrops), not pour |
| MISSING (165.3, 689.9) 15.4, (479.6, 179.3) 14.9, (63.8, 580.0) 11.2, (365.0, 588.5) 10.0 | flares at C1.2-VL068, U2.K7-VU040, VL035-land, J2.5 track (teardrops), not pour |
| MISSING (120.4, 651.2) 25.1, (130.0, 651.5) 11.1 | blue-grey stain between VL049 / VL058, not copper |
| MISSING at x ~54 (y 81-205) and x ~603-605 (y 131-343), x ~543.5 | corners of the 0402 / 0603 lands next to their via links: teardrop flares |
| EXTRA (543.0, 569.1) 43.1, (543.2, 517.8) 27.0, (543.1, 467.9) 24.3, (593.2, 567.8) 21.5 | ends of the J1 oval cut-outs: photo gap 7.3-8.0 vs 6.95 (section 4): ok |
| EXTRA (566.3, 354.3) 21.2, (402.6, 561.4) 14.6, (559.4, 423.0) 13.6, (424.5, 451.7) 14.2, (185.3, 522.2) 12.4, (349.4, 506.1) 12.0, (565.1, 654.0) 11.2 | cusps (W1) |
| EXTRA (89.1, 72.4) 19.2, (81.1, 69.8) 12.6, (89.4, 109.5) 15.0, (89.5, 184.9) 11.6, (106.9, 233.8) 16.7, (454.2, 539.6) 17.5, (577.7, 354.4) 13.3, (236.8, 605.0) 22.6, (180.9, 538.8) 21.6, (226.3, 415.5), (216.9, 414.1), (452.3, 637.1) | rounded corners of land cut-outs and of the drawn relief blocks against the photo's nearly square ones (accepted kind; e.g. C8.1 relief block NE corner 2.3 mil, C8.2 cut-out NW corner 2.7 mil along the diagonal, sides within 0.1) |
| EXTRA (485.2, 480.4) 16.8, (443.5, 462.5) 11.9, (179.0, 594.5) 12.1 | convex pour corners rounder on the photo (r ~4) than drawn: zoom-level, ok |
| EXTRA (31.9, 460.4) 22.6, (29.1, 473.1) 12.5 | H1 pad's west edge (pad size / ground-off copper), not pour |
| EXTRA (176.1, 91.7) 23.5 | ~1-mil sliver along the pour edge at the U2 A-row (170-178, 85-98): noise level |
| EXTRA (627.7, 649.6) 15.9 | bottom-right arc start (right-side tilt, D1) |
| EXTRA (345.9, 263.9) 10.9 | BGA track corner, not pour |

No pocket (hole) of bare laminate inside a pour without an item causing it, and no missing pour piece.

## 3. Outer and free edges

Pull-back (edgeline, F.Cu; raw edge, corrected by 0.25 outwards):

| side | photo (fit) | corrected | drawn | note |
|---|---|---|---|---|
| top, x 85-560 (20 points) | 15.49 at x 322.5, -0.31 deg | 15.24 | 15.26 | tilt: 17.5 corr at x 85 .. 14.5 at x 535 (accepted) |
| bottom, x 180-560 (19 points) | 706.51 at x 373.5, +0.48 deg | 706.76 | 706.81 | tilt: 705.15 at x 180 .. 708.37 at x 560 (accepted) |
| left ZF02, y 90-315 (10 points) | 17.34, x grows 0.15 deg downwards | 17.09 | 17.01 | 16.72 at y 90 .. 17.37 at y 315 |
| left ZF07, y 551-588 (7 points) | 19.52 | 19.27 | 19.20 | |
| right ZF01, y 345-630 (19 points) | 627.22, x shrinks 0.14 deg downwards | 627.47 | 627.46 | |
| right ZF06, y 192-236 (8 points) | 628.09 | 628.34 | 627.46 | 0.9 out: same straight photo line as ZF01 (627.22 + tilt gives 628.16 raw at y 216) |
| right ZF02, y 82-94 (4 points) | 628.30 | 628.55 | ~627.6 | same line extended (628.47 expected) |

The side edges tilt as well (the photo pour is ~1.3 mil narrower at the bottom than at the top), so ZF06 and the
right end of ZF02 read 0.8-1.0 further out than the one drawn right-side line, which fits the long ZF01 part. Same
kind as the accepted top / bottom tilt: ok. Corner arcs: D1.

All outline-defined edges (where the fill reaches a zone's own outline) were profiled at 1-5 points per segment
(~120 segments): apart from the tilt, D1 and W2, all within +-0.6 mil (e.g. ZF04 left edge x 143.5: -0.05; ZF01
y 460.3 edge +0.09; ZF02 y 264.4 edge -0.28; ZF02 y 103.3 edge +0.04; ZF01 x 575.3 edge -0.03). Other free / border
edges measured: ZF01 west end x 170.5 (photo 170.61 corr); ZF03 strip x 171.7-177.4 at y 610-620 (photo 171.3-171.5
and 176.96-177.05 corr: within 0.55); ZF02 tip above VU075 (x 19-35): 0.0-0.9; ZF07 top edge at x 47 (H1 relief arc):
photo 543.01 corr vs 541.84 (the H1 relief reads ~0.9 wider there), at x 40 / 52 within 0.4.

Borders between pours: ZF02 / ZX02 at y 341.8 / 342.8 -- on F.Mask the two pieces are separate (green mask over
laminate between them left of VU075), as drawn. ZX01 / ZF03 meet at x 195-201 and are one piece on the photo (band
y 577-592 runs from the x 170-177 strip into ZX01): drawn joined. ZF01 / ZF06 outlines 1.4 apart with the long
vertical track between them: fine.

ZX02 against F.Mask (copper under mask; F.Mask not registration-corrected, ~1-2 mil): left edge highlight x 15.6 /
18.4 (drawn 17.01), top 354.6 (drawn 354.2 at x 22, set by the VU075 anti-pad), bottom 394.9 (drawn 395.35), right
38.5 (drawn 38.48, XTAL2 track clearance), neck at y 400 x 26.5-34.2 (drawn 27.65-34.75): ok.

## 4. Gaps

Pour to other-net lands (rule 6.9; photo corrected):

| place | photo | drawn |
|---|---|---|
| J1.3 top / bottom / left / right | 10.15* / 6.56 / 7.47 / 6.87 | 10.53* / 6.95 / 6.92 / 6.92 |
| J1.4 top / bottom / left / right | 7.36 / 6.89 / 7.19 / 7.03 | 6.95 / 6.95 / 6.92 / 6.92 |
| J1.5 top / bottom / left / right | 7.64 / 6.87 / 7.50 / 7.31 | 6.95 / 6.95 / 6.92 / 6.92 |
| J1.7 top / bottom / left / right | 7.49 / 6.95 / 7.48 / 7.26 | 6.95 / 6.95 / 6.92 / 6.92 |
| J1.9 top / bottom / right | 7.57 / 7.25 / 6.99 | 6.95 / 6.95 / 6.92 |
| J1.10 top / bottom / left / right | 7.82 / 7.16 / 7.40 / 6.69 | 6.95 / 6.95 / 6.92 / 6.92 |
| J1.5 / J1.7 / J1.9 / J1.10 top ends, radial at 200-340 deg (28 rays) | 6.94-7.96 (mean ~7.5) | 6.94-6.96 |
| C8.2 (VDD) top at x 104.5 | 7.18 | 6.92 |
| J2.MP (no net) left / top | 6.89 / 6.73 | 6.92 / 6.92 |
| L2 lands bottom at x 418 (pour edge to the drawn land edge) | 7.6 | 6.92 |

(* J1.3 top is the ZF01 top edge.) The J1 ovals read 0.3-1.0 wider than the rule at their round ends (the survey's
J1 value; the rule 6.9 was decided for all lands): within ~1 mil, ok.

Pour to tracks (rule 7.3): top band at x 300 / 420: 7.14 / 7.19 (drawn 7.32); x 515 y 60: 6.95; P2_9 track x 566 y
390: 7.15; ZF04 left edge to the x 135 track: pour edge 143.39 corr vs 143.50; (340, 540): 7.22 / 7.35 (6.96 / 7.32);
ZF05 neck sides (x 488.1 track / x 505.5 track): 7.11 at y 245 (7.32); ZX01 arm: edges within 0.3.

Pour to via rings (anti-pad r 15.75; `circle`, edge 3, raw / corr): VL043 16.09 / 15.84, VL025 16.04 / 15.79, VL015
15.97 / 15.72, VU009 16.04 / 15.79, VU002 16.38 / 16.13, VU010 16.30 / 16.05, VL066 15.98 / 15.73; VU075 at x 19-26
~15.5. All within 0.4. VU021 (VDD) ring to the pour above it, vertical cut at x 122: 7.28 corr (drawn 7.60).

Reliefs (gap 9.6 at vias, 9.1 at pads; spoke 6.4):
- Via relief outer radius, radial at the gap diagonals (drawn 17.85): VU068 17.64 / 17.50 / 18.09; VL052 18.54 /
  17.58 / 17.64 / 17.53; VL067 17.34 / 17.29 / 18.23 / 18.01; VL042 17.78; VL059 17.61 / 17.41 / 17.55 (drawn 17.49);
  VL028 17.67 / 16.76 (drawn 17.48); VU078 18.06 / 17.48; VU001 17.44 / 17.50; closed rings VU054 17.84, VU056 18.28,
  VU077 18.58, VU057 17.82. Gaps 8.6-10.0 corr: ok (VU077 E 0.7, VU056 N 0.4 wider).
- Pad relief gaps: L4.1 top 8.95 (9.10), C13.1 W 8.50 (9.10), C9.2 N 9.27 (9.01), J1.6 / J1.8 ends radial 16 rays
  8.56-10.26 (9.10; J1.6 at 215 deg 10.26), L4.1 W 10.38 at y 570 (the finger end, W1).
- Spokes across the middle of the gap (photo corr; drawn 6.4 unless noted): VU068 N 6.66, W 6.86; VL052 N 6.64, E
  6.14, W 6.29; VL067 N 6.38, E 6.47, S 7.22, W 6.40; VL042 N 6.34, S 6.49; VL059 S 6.87, W 6.24; VL028 S 6.82 (drawn
  6.8); VU078 W 6.41; VU012 W 7.03; VU001 N 6.94, W 6.43, E 6.68; J1.6 N 6.32, S 6.86, E 6.48, W 6.26; J1.8 N 6.47, S
  6.30, E 6.28, W 6.07; C8.1 N 6.57; C8.1 / C6.1 / C26.1 / C27.1 E 5.99 / 6.36 / 6.34 / 6.84 (drawn 6.4 at y 86.5 /
  123.8 / 160.3 / 199.6, photo centres 86.38 / 123.66 / 160.35 / 199.32); C27.1 S 6.50; C13.1 N 7.42, E 6.85, W 6.03;
  L7.1 E 6.24, S 7.12 (drawn 6.6); R24.2 N 6.65, E 6.32 (drawn 6.6); C10.2 W 6.72, S 6.92; C9.2 W 6.34; C22.2 N
  6.94; C21.2 N 5.93, W 6.37; L4.1 N 6.49, E 6.16. All 48 within ~1 mil; spoke axes within 0.5 of the drawn ones.

## 5. Necks, holes, islands

- Narrow neck in ZF05 between the x 486.6 and x 507 tracks (x 495.4-498.2, y 235-255): photo 2.87-3.23 corr (raw
  2.37-2.73), drawn 2.76: survives in the fill as on the photo.
- Strips: x 83-91 strip beside the C8.1 .. C27.1 column 8.1-8.2 wide on both; ZF03 strips (171-177) within 0.55.
- Neck VU045-U2.K6 (ZF05): photo 8.37 / 7.72 / 9.34 corr across it (flaring at K6), drawn 7.30: within ~1 (ok);
  VL013-L7.1 neck: photo 9.33 / 9.82, drawn 9.30: ok; VL014-L3.8: W3.
- Islands holding one item: ZX02 + VL009, ZF07 + VL028, ZF06 + C22.2 (+ VU056), ZF05 + U2.K6 / VU045, ZF04 + U2.A3 /
  VU078: all separate pieces on the photo as drawn.
- Holes: none needed (no unexplained pocket).

## Checked and found right

- 151 vias and 182 F.Cu lands probed at the gap middle in 8 directions (photo vs drawn); all 38 GND vias and 35 GND
  lands judged on crops: joins and spokes as on the photo (54 pour spokes plus the VL009 neck, none missing, none
  extra); 17 GND vias touch the fills (VL019 / VL030 inside the J1 lands), 5 sit in closed rings at a pour (VU054,
  VU056, VU057, VU070, VU077); 17 GND lands joined to fills; H1 one spoke.
- trackcheck F.Cu clean; the photo supports it.
- ZX02 / VL009 against F.Mask.
- 7 pull-back fits (87 points), 3 corner arcs (45 radial profiles), ~120 outline-defined edge segments.
- ~70 clearance gaps (23 J1 sides, 28 radial at J1 ends, other lands, 8 track spots, 8 anti-pads), 25 via-relief
  radii, 20 pad-relief gaps, 48 spoke widths.
- Every zonecheck blob above 10 mil^2 and a sample of ~25 smaller ones.
