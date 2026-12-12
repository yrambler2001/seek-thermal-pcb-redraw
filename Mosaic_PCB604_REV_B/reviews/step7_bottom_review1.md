# Step 7 review: bottom solder mask and silkscreen (reviewer rsb, review 1)

Side: bottom (B.Mask openings, B.SilkS designators and marks), whole board. Checked against the photo 2Bottom
(B.Mask, registered), with 3BottomNoMask (B.Cu) for the lands and the notes photo (B.Notes) only to read worn
texts. Tools: view.py (overlay auto, bare, labels), items.py, maskcheck.py A B, measure.py (edges, cut, edgeline,
circle, level; batches at points I chose). I did not read the decision files, the surveys or other reviews.
The decided values (expansions, tented vias, fab registration, text class 17 x 18 / 4.5 mirrored, font shapes)
were taken as given.

## Summary

- 23 bottom parts, 23 printed designators, 23 drawn (all visible, all mirrored, all strings right). No printed
  text without a drawn one, no drawn text without a print.
- Designators are centred on the print within ~0.9 mil, except **C2** (drawn ~1.5 mil too high: **wrong**) and
  **J3** (worn, ~1 mil to the right of the print: **doubtful**).
- Pin-1 marks of U5, U1, U4 are drawn where printed and of the printed size. No body outlines or other
  printed silk on the bottom; every WHITE blob of maskcheck away from openings is a copper-edge reflection,
  worn mask or ink spread of a designator.
- Land openings: no land type is systematically larger / smaller than drawn by more than ~0.7 mil per side.
  The OPEN+ slivers at U1 and along the inner ends of J3 come from the fab's mask registration varying across
  the board (locally ~1.2 mil off the global value), not from wrong openings: **ok**, no change. The inner ends
  of U4's lower lands look ~2 mil larger on the photo in an ambiguous strip: **doubtful**.
- No drawn bottom silk touches a land opening, and the print does not either.

Findings: wrong 1, doubtful 2, ok 5 (below).

## How the designators were measured

For every designator: lines across the string every ~2.5 mil (horizontal and vertical); on each line the outer
edge of the drawn glyph outlines and the nearest printed ink edge (`measure.py A edges B.Mask ... --thr 190`,
within +-4 mil) were compared; per side the median of (printed - drawn) gives the side offsets, their mean the
centre offset ("median-edge" below). The printed ink box (extreme printed edges) was taken from the same lines
("box"); it is noisier (neighbouring via rings and copper-edge reflections inside the window), so both are
listed. Every string was also looked at with the overlay at 10x and the bare photo.

The KiCad '1' differs from the printed '1' (the printed stem sits 3-4 mil further left in top view and has no
base bar), so for R1, U1 the median-edge x is distorted; the box value is the right one there.

## Per-part designator table

Offsets are printed - drawn ink centre, in mil (+x right, +y down, top view).

| Part | Printed | Drawn | Median-edge (dx, dy) | Box (dx, dy) | Remark |
|---|---|---|---|---|---|
| C24 | yes | yes | +0.4, +0.3 | +0.6, +0.4 | ok |
| R9 | yes | yes | +0.4, -0.2 | +0.9, +0.1 | ok |
| C25 | yes | yes | -0.1, +0.2 | 0.0, +0.6 | ok |
| R8 | yes | yes | +0.4, +0.6 | +0.7, +0.8 | ok |
| C3 | yes | yes | +0.1, +0.2 | +0.1, +0.6 | ok |
| R26 | yes | yes | +0.3, -0.1 | (-0.9, +1.6) | ok; box picks the via ring below |
| C12 | yes | yes | +0.1, +0.4 | +0.2, +0.3 | ok ('1' font) |
| U5 | yes | yes | +0.3, +0.9 | (-0.5, +1.2) | ok; a via sits inside the printed U, its ring lengthens the U at the bottom |
| C19 | yes | yes | +0.2, +0.1 | 0.0, +0.3 | ok |
| R22 | yes | yes | +0.3, +0.1 | +0.4, +0.3 | ok |
| R3 | yes | yes | +0.3, +0.2 | +0.4, -0.1 | ok |
| R25 | yes | yes | +0.3, -0.1 | +0.5, +0.4 | ok |
| R4 | yes | yes | -0.5, +0.1 | -0.3, -0.7 | ok |
| R19 | yes | yes | +0.3, +0.1 | +0.5, +0.1 | ok |
| C23 | yes | yes | +0.1, +0.2 | +0.1, -0.2 | ok |
| R1 | yes | yes | ('1' font) +0.2 | +0.6, +0.1 | ok |
| TP7 | yes | yes | +0.3, +0.4 | -0.6, +0.1 | ok |
| U4 | yes | yes | +0.7, +0.2 | (+1.1, -0.8) | ok; box picks the via ring inside the U |
| L27 | yes | yes | -0.3, -0.1 | +0.7, -0.2 | ok |
| U1 | yes | yes | ('1' font) +0.3 | +0.4, (+1.8) | ok; box bottom picks a trace reflection |
| J3 | worn (read with the notes photo) | yes | -0.9, +0.2 | -1.3, +0.4 | doubtful, finding 2 |
| C2 | worn at the bottom | yes | +0.3, +1.6 | (-1.4), +2.0 | wrong, finding 1 |
| C14 | worn | yes | -0.2, 0.0 | +0.4, -0.2 | ok |

Reading direction: all 23 print mirrored on the top-view photo and are drawn mirrored. Strings checked letter by
letter (J3, C2, C14 against the notes photo).

## Pin-1 marks and other silk

| Mark | Photo (measured) | Drawn | Result |
|---|---|---|---|
| U5 dot | circle d 11.96 at (284.70, 273.54) (`circle B.Mask 285 273.5 --rmax 9 --thr 190`) | filled circle d 11.26 at (284.70, 273.55) | ok (ink - 0.5 = 11.46; 0.2 apart) |
| U1 mark | blob x 514.5..522.1 (y 621.5), y 619.8..627.7 (x 517) (`edges --thr 190`) | polygon x 514.8..522.2, y 619.6..627.5 | ok |
| U4 mark | blob x 42.7..49.5 (y 576), y 574.8..580.2 (x 43.5) (`edges --thr 190`) | polygon x 43.0..49.7, y 573.7..580.0 | ok |

No other printed silk on the bottom (scanned in four 330 x 370 quadrant crops with the overlay and every maskcheck
WHITE blob with cu < 20 % away from openings: board-edge strips, copper-edge reflections at x ~17 / 143 / 153,
y ~15 / 25 / 82 / 605-619, worn mask patches; see finding 6).

## Mask openings by land type

Opening edges measured on the S channel (mask over laminate S ~170-200, laminate inside an opening S ~60-90):
`measure.py A edgeline B.Mask <side segment> --ch s --thr 130 --rising up --len 4 --step 1` along the middle
40 % of each side of every drawn opening (moved by the bottom mask registration +1.0, -0.6); values are photo
minus drawn per side (+ = photo opening larger). Sides with a trace or pour (no clean edge) were skipped.

| Type | Lands | Result |
|---|---|---|
| 0402 (23 x 23 openings) | 32 | mean +0.35 per side, clean sides -0.4..+1.1: ok |
| U5 WSON8 | 8 | top / bottom +0.0..+0.4; left / right scatter +-1.1 per land (no common sign): ok |
| R3 array | 8 | -0.6..+0.7: ok |
| J3 DF40C | 24 | left / right -0.75..+0.96 (mean ~+0.1): ok; inner ends follow the registration, finding 3 |
| U1 X2SON4 + EP | 5 | size ok; position follows the lands rather than the registration, finding 3 |
| U4 WSON6 side lands | 6 | outer sides and top row -0.3..+1.5: ok; inner ends of the lower row, finding 4 |
| U4 EP (expansion 0) | 1 | bottom +1.5 (0.9 beyond the copper): ok |
| TP7 | 1 | photo circle d 23.38 at (38.15, 556.12) vs drawn d 22.94 at (37.65, 556.52) (`circle --ch s --thr 130`): ok |
| H1 | 1 | photo circle d 145.27 at (98.07, 480.35) vs drawn d 144.92 at (98.25, 480.30): ok |

No opening on the photo is missing from the drawing; the only bare-looking via spots are VL066 / VL067 (decided
as mask defects); VL051 / VL052 next to them are tented on the photo.

## Findings

### 1. C2 designator drawn ~1.5 mil too high -- wrong

- Place: C2 text, ink box x 474..506, y 693..716 (below C2, bottom edge of the board).
- Photo: the printed "C2" (mirrored) sits lower than the drawn glyphs; the top edges are clean, the bottom
  edges run into the worn mask strip along the board edge.
- Numbers: top edge (`edges B.Mask x 690 x 700 --thr 190`) at x 477 / 479 / 481 / 497 / 499 / 501: printed
  695.38 / 695.01 / 695.03 / 694.70 / 694.89 / 695.10 vs drawn 693.94 / 693.15 / 693.14 / 693.14 / 693.33 /
  693.96 (+1.1..+1.9). Top stroke of the mirrored C (`cut B.Mask x 704 --angle 90 --len 14 --thr 195`, x 496 /
  498 / 500): centres 696.79 / 696.81 / 697.15 vs drawn stroke centre 695.4 (+1.4..+1.7). Bottom strokes +0.9..+2.7
  (worn). Median-edge over the whole string: (+0.3, +1.6); left / right edges agree with the drawing (L -0.5,
  R +1.2). The neighbours in the same strip do not show this (C14 -0.2 / 0.0, J3 +0.2 vertical).
- Drawing: C2 at (489.9, 704.63), ink y 693.1..714.4.
- Suggested change: move C2 down 1.5: `at: [489.9, 706.1]` (x unchanged).

### 2. J3 designator ~1 mil right of the worn print -- doubtful

- Place: J3 text, x 417..449, y 691..713 (bottom edge, right of J3.1 / J3.3).
- Photo: heavily worn; the mirrored "3" is a smeared blob, the J's hook runs into the worn strip. Read as "J3"
  with the notes photo.
- Numbers: ink box (batched `edges --thr 190`) printed x 417.3..447.5 vs drawn 419.2..448.2 (centre -1.3);
  median-edge (-0.85, +0.23); the J stem (`cut B.Mask 437 y --angle 0 --len 6 --thr 165`, y 694..704) printed
  centre 435.6..437.5 (mean ~436.7) vs drawn stem 437.2..441.4 (centre 439.3) -- partly a font difference (the
  printed J is wider). Top and bottom agree (+0.4 / -0.2).
- Drawing: J3 at (433.3, 702.53).
- Suggested change: optional, x -1.0 (`at: [432.3, 702.53]`); leave it if the orchestrator prefers the
  drafter's reading of the worn ink.

### 3. Mask openings at U1 and the J3 inner ends follow the lands, not the global registration -- ok

- Place: U1 (x 519..563, y 623..686) and the inner ends of the J3 top-row lands (y ~591-593); maskcheck OPEN+
  slivers there: (534.8, 628.9) 40.8 mil^2, (522.0, 633.6), (552.4, 642.4), (547.5, 680.3), (561.6, 681.6) ...;
  (231.8 .. 392.3, 592.4) 4-14 mil^2 each.
- Numbers (`edges B.Mask ... --ch s --thr 130`): U1 photo opening minus land per side: U1.4 L +2.2 / R +1.4 /
  T +2.6 / B +1.7, U1.3 L +2.2 / T +2.2 / B +1.9, U1.2 L +1.3 / R +1.8, U1.1 R +1.3 / T +1.0. So the openings
  are about land + 1.8 per side and centred on the lands within ~0.5, while the comparison moves the drawing by
  (+1.0, -0.6). J3 top row: photo opening ends at y 591.4 / 591.5 / 591.9 / 592.1 (x 262.9 / 278.6 / 388.8 /
  404.6) vs copper ends 591.1 / 591.1 / 592.0 / 591.3, i.e. flush with the copper; the bottom-row inner ends
  are ~1 mil larger (T +0.7..+1.3): the same downward shift. J3 widths agree (L / R -0.75..+0.96).
- Drawing: openings = land + 2.0, centred on the lands, as decided.
- Suggested change: none. Note for maskcheck users: in the lower right of the board the fab's mask registration is
  about (-0.2, 0) instead of (+1.0, -0.6), so OPEN+ slivers of ~1.5-2 mil there are registration, not drawing.

### 4. U4 lower lands: inner (top) ends of the openings look ~2 mil larger -- doubtful

- Place: top ends of U4.4 / U4.5 / U4.6 openings, y ~659-662, x 50..118 (the narrow strip between the EP pour
  and the lands).
- Photo: the strip is low-saturation thin mask; the mask edge is weak.
- Numbers: S profile (`level B.Mask --ch s --r 0.4`) at x 83: S 144 / 125 at y 659 / 659.5, then 77 / 87 / 78
  at 660 / 660.5 / 661 (laminate-in-opening level), finish from 663.5; at x 108.5: S 150 / 149 at 659 / 659.5,
  104 / 71 at 660 / 660.5. Opening top ~659.8 vs drawn (registered) 661.6 (+1.8); edgeline T +2.2 (U4.5),
  +1.9 (U4.4). Elsewhere U4 is fine: left side of U4.5 at y 676 mask edge 76.3 vs drawn 76.2; U4.2 bottom
  610.0 vs drawn 609.1.
- Drawing: land + 2.0 on all sides.
- Suggested change: none (not clear enough to override the decided expansion); look at it once more if the
  top-side reviewer reports the same for the top.

### 5. The printed '1' glyph -- ok (font)

- Place: SILK+ / WHITE pairs at R1 (178.3, 548.6), U1 (499.2, 607.7), C12 (139.9, 280.5), C14 (571.8, 700.2).
- Numbers: printed '1' stems (`edges --thr 185`) R1 171.0..175.5 vs drawn 175.2..179.5; U1 493.0..497.4 vs
  496.1..500.3; C12 132.2..136.3 vs 135.5..139.8; C14 565.6..568.6 vs 568.1..572.4. The ink boxes still agree
  (R1 +0.6, U1 +0.4, C12 +0.2, C14 +0.4 in x).
- Suggested change: none (font shape, accepted).

### 6. Worn mask patches read as WHITE -- ok

- Place: bottom-right x ~480..640, y ~480..560 (beige, cu 47-59 %: h 20-55, S 33-85, V 208-250); strip along
  the bottom edge y > ~700 (2258 mil^2 blob); spot at (35, 686) over the pour corner (S 75, V 200); left / right
  board-edge strips.
- These are thin / ground mask over copper or laminate, with no sharp opening edge and no ink colour; not drawn,
  and should not be.

### 7. Two-character designators print wider than KiCad's -- ok

- Median-edge width difference (printed - drawn): R9 +3.8, R8 +2.9, C3 +2.0, R4 +1.9, U5 +1.7, C2 +1.7, R3 +1.4,
  U4 +0.6; three-character strings -1.9..+1.0. The centres agree, so this is the original font's metrics; no change.

### 8. Silk vs openings -- ok

- Drawn: no bottom designator or mark overlaps a drawn opening; closest gaps U1 mark to U1.1 opening 1.07, TP7
  text to the H1 opening 1.47, R3 text to R3.5 opening 2.57 (polygon distance on the read-back board); KiCad's
  DRC lists no bottom silk_over_copper. Photo: at these three places the print stays clear of the openings too.

## Checked and found right

- All 23 designators present, right strings, mirrored, centred within ~0.9 mil (except C2, J3 above).
- U5 / U1 / U4 pin-1 marks: position and size.
- No missing silk; no extra drawn silk.
- All 88 bottom land openings present; sizes per land type within ~0.7 mil per side; TP7 and H1 round openings
  within 0.5; vias tented as decided.
