# Step 8a land shapes -- review 1 (reviewer rl)

Independent check of the drawn lands against the copper photos only (top parts on F.Cu, bottom parts on B.Cu).
I did not read the decision notes, the drafter's log or other reviews. Tools: `view.py` (overlay on and off),
`items.py` plus the drawn pad polygons from the board readback (sizes, corner arcs, chamfers), and `measure.py`
(`rect --hint`, `cut`, `edgeline`, `circle --a0/--a1`, `pads`, `level`; for the U4 exposed pad `cut` / `edgeline
--ch h --thr 58`). Edges are batched `cut` / `edgeline` runs at points I chose. Corner radius r = 2.414 d, where
d is the distance along the corner's diagonal (`cut --angle 45 / 135 / -45 / -135`) from the fitted sides'
intersection to the copper edge. Units mil, board coordinates (top view). "Free" = edge on bare laminate.

## Baselines used

- **Etched sharp corners** (drawn r 0): B.Cu 0402 lands r 1.3-3.4 (mean 2.6, n 8: R19.1, R22.1, L27.1, R4.1),
  J3 r 1.9-3.8 (mean 2.9, n 16), U4 pins 0.9-5.4 (mean 3.3, n 16); F.Cu J2 r 2.6-3.4 (one 5.1), L2/L5 2.1-3.8
  (mean 2.9). A land counts as rounded by design only well above ~3.5.
- **Width readings on F.Cu are not biased**: J2 signal lands measure 10.75-10.92 (drawn 10.8), L5 8.72-9.21
  (drawn 9.0), J1 18.1-18.7 (drawn 18.4-18.5) with the same commands.
- **Free B.Cu 0402 lands** (`edgeline` on all free sides of R19.1/.2, R4.1/.2, L27.1/.2, C12.1/.2, R22.1, R1.1,
  C19.1): 19.1-19.8, mean ~19.5 in both directions (drawn 19.0 -- within noise, not a finding).

## U5 (bottom, WSON8) -- drawn 33.5 x 17.5, r 5.6; U5.1 r 0

| land | photo x / y extents (size) | photo centre | photo corner r | drawn centre | difference |
|---|---|---|---|---|---|
| U5.1 | 268.1..301.3 / 241.3..259.1 (33.2 x 17.8) | (284.7, 250.2) | 3.0, 1.9 (two free corners) | (284.57, 250.33) | ok; corners = etch only |
| U5.2 | 267.7..301.3 / 191.8..209.5 (33.7 x 17.7) | (284.5, 200.7) | 6.4, 4.8, 4.7, 5.7 | (284.57, 200.33) | ok |
| U5.3 | 268.0..301.2 / 141.4..159.3 (33.2 x 17.9) | (284.6, 150.4) | 6.1, 4.4, 5.8, 6.0 | (284.57, 150.33) | ok |
| U5.4 | left side in the pour; 91.6..109.3 (h ~17.7) | -- | -- | (284.57, 100.33) | ok (free edges) |
| U5.5 | 484.9..517.8 / 91.4..109.0 (32.9 x 17.6) | (501.3, 100.2) | 5.5, 5.5, 5.9, 4.3 | (501.05, 100.33) | ok |
| U5.6 | 484.8..518.0 / 141.7..158.6 (33.2 x 16.9) | (501.4, 150.1) | 6.0, 3.8, 5.9, 5.9 | (501.05, 150.33) | h -0.5 (noise edge) |
| U5.7 | 484.3..517.9 / 191.7..208.7 (33.6 x 17.1) | (501.1, 200.2) | 6.8, 2.2, 5.1, 5.1 | (501.05, 200.33) | h -0.45 (noise edge) |
| U5.8 | 484.1..517.6 / 241.6..259.3 (33.5 x 17.7) | (500.9, 250.4) | 5.8, 5.5 (free ones) | (501.05, 250.33) | ok |

Column centres ~284.6 / ~501.0: spacing **216.4** (drawn 216.48). Row pitch (250.2-100.4)/3 = 49.9 left,
(250.4-100.2)/3 = 50.1 right (drawn 50.0). Rounded lands r ~5.4 mean (drawn 5.6); U5.1 clearly squarer
(r 1.9-3.0 = the etch baseline), so the drawn pin-1 rectangle is right. Commands: `edgeline` per side
(margin 6 from the corners), `cut --angle 0/90` beside traces, `rect --hint 33.5,17.5`, diagonal cuts.

## J3 (bottom, 24 lands) -- drawn 8.2 x 27.35, sharp, pitch 15.748

| item | photo | drawn | difference |
|---|---|---|---|
| widths, top row (`rect --hint 8.2,27.35`, 12 lands) | 7.69-8.49, mean 8.16 | 8.2 | ok |
| widths, bottom row | 7.62-8.14, mean 7.96 | 8.2 | -0.24 (noise) |
| top row outer end (`edgeline`, free lands) | 563.7-564.3, mean 563.98 | 563.87 | ok |
| top row inner end (free lands J3.22/.20/.18/.4/.2; others beside the trace) | 590.75-591.42 / 590.6-592.0, mean ~591.3 | 591.22 | ok |
| bottom row inner end (`edgeline` beside each trace, 22 values) | 679.3-680.8, mean ~680.1; **J3.1 681.5** (free) | 680.26 | ok; J3.1 see D1 |
| bottom row outer end (`edgeline`) | 706.95-708.25, mean 707.6; J3.3 / J3.1 708.24 / 708.25 | 707.62 | ok; right end see D1 |
| lengths | top ~27.3, bottom ~27.5 (J3.1 26.75) | 27.35 | ok |
| pitch (left / right edges of all 24) | 15.68-15.70 (end lands within -0.6..+0.5 of drawn) | 15.748 | ok (nominal 0.4 mm kept) |
| outer corners (16) | r 1.9-3.8, mean 2.9 | 0 | ok (etch) |

## U4 (bottom, WSON6) -- pins drawn 11.5 x 26.5 sharp; EP 54 x 30 with an 8 x 8 chamfer (top-left)

| land | photo x / y (size) | drawn x / y | difference |
|---|---|---|---|
| U4.1 | 51.71..63.06 / 581.59..608.28 (11.35 x 26.69) | 51.58..63.08 / 581.94..608.44 | ok |
| U4.2 | 77.11..88.57 / top in trace..608.34 (11.46) | 77.17..88.67 / ..608.44 | ok |
| U4.3 | 102.69..114.14 / 582.02..608.62 (11.45 x 26.60) | 102.76..114.26 / 581.94..608.44 | ok |
| U4.4 | 102.86..113.92 / 663.65..689.81 (11.06 x 26.16) | 102.76..114.26 / 663.42..689.92 | ok (trace on its left) |
| U4.5 | 77.30..88.54 / 663.28..689.53 (11.25 x 26.26) | 77.17..88.67 / 663.42..689.92 | ok |
| U4.6 | 51.68..63.18 / 663.26..689.96 (11.49 x 26.70) | 51.58..63.08 / 663.42..689.92 | ok |
| pin corners (16) | r 0.9-5.4, mean 3.3 | 0 | ok (etch) |
| EP (in the GND pour) | finish boundary (hue): 57.08..111.06 / 620.40..650.00 (53.98 x 29.60), chamfer x+y ~685.5 | 55.92..109.92 / 620.93..650.93, chamfer x+y 684.85 | ok, see note |

EP note: the EP copper is continuous with the pour, so only the finish colour shows it (`level --ch h`: ~82 inside
vs 25-37 on the pour). That boundary is the mask opening; minus the bottom fab mask shift (+1.0, -0.6) it gives
56.1..110.1 / 621.0..650.6 and chamfer x+y 685.1 -- the drawn EP and chamfer within 0.35.

## R3 (bottom, 8-land array) -- drawn 11.0 x 8.5, sharp, columns 553.48..564.48 / 577.48..588.48

| land | photo x (width) | photo y (height) | drawn | difference |
|---|---|---|---|---|
| R3.1 | 553.03..564.90 (11.88) | ~356.1..364.74 (8.6) | 11.0 x 8.5 | **w +0.9** |
| R3.2 | 553.45..564.94 (11.49) | scratched | | **w +0.5** |
| R3.4 | 553.11..564.61 (11.50) | 309.62..~317.7 (8.1) | | **w +0.5** |
| R3.5 | 577.00..588.38 (11.39) | ~308.2..317.16 (trace on top) | | w +0.4 |
| R3.6 | 576.90..(pour) | 324.99..332.83 (7.84) | | inner edge -0.6 |
| R3.7 | 576.79..(trace) | 341.03..348.90 (7.87) | | inner edge -0.7 |
| R3.8 | 576.91..588.90 (12.00) | 356.72..~365.1 (8.4) | | **w +1.0** |

Corners (13 values) r 2.6-4.8, typical ~3.5 (two outliers 0.9 / 6.0): only ~0.3 mil above the etch baseline in d,
so sharp lands are fine. Heights 7.8-8.7 (mean ~8.3): ok. Widths see W5. Commands: `edgeline` on each side's
middle (`--len 3`), `cut` at the land centres, diagonal cuts.

## U1 (bottom, X2SON4) -- corner lands drawn 12.5 x 17.5 with a 6.25 chamfer; centre diamond 22.0 across flats, r 3.5

| land | photo x | photo y (length) | drawn x / y | difference |
|---|---|---|---|---|
| U1.1 | (joined)..534.32 | 626.01..**644.39** (18.4) | 521.79..534.29 / 626.02..643.52 | **inner end +0.9** |
| U1.2 | 547.43..(joined) | 626.07..**644.83** (18.8) | 547.39..559.89 / 626.02..643.52 | **inner end +1.3** |
| U1.3 | ~547.3..560.06 | **664.00**..681.99 (18.0) | 547.39..559.89 / 664.52..682.02 | **inner end -0.5** |
| U1.4 | 521.78..534.4 | **663.78**..681.75 (18.0) | 521.79..534.29 / 664.52..682.02 | **inner end -0.75** |
| chamfers | U1.1 x+y 1171.6; U1.4 x-y -136.2; U1.3 x+y 1218.45 | | 1171.56; -136.48; 1218.16 | ok |
| diamond sides | TL x+y 1179.11, BR x+y 1210.47, BL x-y -128.98 (TR joined to U1.2) -> 22.17 across | | 1179.31, 1210.41, -128.73 -> 21.99 | ok |
| diamond tips / r | left 526.55, bottom 668.4; r 3.6 / 3.2 | | 526.73, 668.13; r 3.5 | ok |

Widths 12.2-12.6 and the left / right pairs' x edges match (within 0.35). Commands: `edgeline` on the free
part of each side (away from the chamfer), `cut --angle 90` at 3-4 x positions per land, `cut --angle 45 / -45`
across the chamfers and the diamond sides.

## L3 (top, QFN8) -- drawn lands 8.0 x 23.6 (corner lands with a 3 x 5 foot at the inner end), sharp

| land | photo width (where no drawn trace covers it) | photo centre x | drawn x | inner end photo / drawn | foot outer edge photo / drawn |
|---|---|---|---|---|---|
| L3.8 | 274.75..282.42 (7.2-7.7, y 451.5-454.5) | 278.6 | 274.97..282.97 | 459.8-460.6 / 460.0 | 272.33 / 271.97 |
| L3.7 | 295.35..301.62 (6.3, y 452-457.5) | 298.5 | 294.66..302.66 | 459.0-459.5 / 460.0 | -- |
| L3.6 | 314.98..321.15 (6.2) | 318.1 | 314.34..322.34 | 459.4-460.1 / 460.0 | -- |
| L3.5 | 334.4..341.0 (6.4-6.8, y 438-453) | 337.75 | 334.03..342.03 | 460.5-460.8 / 460.0 | **344.31** / 345.03 |
| L3.1 | 275.1..282.0-282.4 (6.8-7.1, y 485-500) | 278.7 | 274.97..282.97 | 477.5-477.8 / 477.6 | **273.65** / 271.97 |
| L3.2 | 294.89..301.59 (6.7, y 479-485) | 298.2 | 294.66..302.66 | 477.9-478.0 / 477.6 | -- |
| L3.3 | 314.70..321.34 (6.6) | 318.0 | 314.34..322.34 | 477.7-478.0 / 477.6 | -- |
| L3.4 | 334.19..341.21 (7.0, y 492-499) | 337.7 | 334.03..342.03 | 477.3-477.5 / 477.6 | 344.76 / 345.03 |

Where the drawn 8.5-wide USB traces lie over the inner lands' outer halves the photo is 8.3-9.6 wide (L3.7
295.4..305.0, L3.6 313.75..322.06, L3.2 293.7..302.4, L3.3 313.6..322.3): that is the trace, and the land itself
shows as a narrower ~6.2-6.7 strip at the inner end (a clear step at y ~449 / ~486, visible on the bare crops).
Feet: they start / end at 455-455.5 and 482.5 (drawn 455 / 482.6), ok. Corners (14 values) r 1.6-4.8, mostly
2.4-3.0: sharp, ok. The outer ends (436.4 / 501.2) run into vias or traces and cannot be judged (rule 5); L3.4's
bottom tapers into its 3-mil trace from y ~497. Commands: 9-27 `cut --angle 0` per land at 0.5 steps (median
edges), `edgeline` on the feet, `cut --angle 90` across the inner ends.

## L2 and L5 (top, 8-land arrays) -- both drawn 9.0 x 20.0, sharp, pitch 19.69

| item | L2 (lands along x, rows at y 435.05 / 478.35) | L5 (lands along y, columns at x 546.85 / 590.15) | drawn |
|---|---|---|---|
| width (`edgeline` / median of 25 cuts) | top row 8.36-8.74 (mean 8.57); bottom row 8.71-9.16 (mean 8.98) | 8.72-9.21 (mean 8.98) | 9.0 |
| inner (free) ends | 444.7-445.3 / 467.6-468.6 | 555.8-556.8 / 579.9-580.9 | 445.05 / 468.35; 556.85 / 580.15 |
| outer ends (beside the traces) | 424.0-425.0 / 488.3-489.0 | left 536.1-537.4; right hidden in trace fillets | 425.05 / 488.35; 536.85 |
| length | 20.2-20.5 | ~19.9-20.3 | 20.0 |
| pitch | 19.74 / 19.68 | 19.75 / 19.81 | 19.69 |
| corners | r 1.1-3.4 | r 0.5-3.8 | 0 |

The two parts' lands do not differ beyond noise (L2's top row reads 0.4 narrower than its bottom row; same
footprint, thresholds there 159-167 vs 151-162). ok.

## J1 (top, 2 x 5) -- drawn J1.1 18.4 x 26.5 r 6.1; others 18.5 x 25.94 r 9.27

| land | photo size (`edgeline` 4 sides) | photo corner r | drawn | difference |
|---|---|---|---|---|
| J1.1 | 535.83..554.56 x 373.86..400.33 = **18.73 x 26.47** | 6.1, 4.7, 6.0, 7.0 (mean 5.9) | 18.4 x 26.5, r 6.1 | w +0.33 (noise) |
| J1.2 / .3 / .4 / .5 / .7 / .8 / .9 / .10 | 17.87-18.47 x 25.39-25.97, mean **18.23 x 25.6** | 8.4-9.9 (mean 9.0) | 18.5 x 25.94, r 9.27 | w -0.27, h -0.34 (noise) |

J1.1 is ~0.5 wider and ~0.85 taller than the others on the photo; the drawing has it 0.1 narrower and 0.56
taller. Each value is within noise of its own drawn size, so ok (optional: J1.1 width 18.7).

## U2 ball lands (top) -- all drawn d 13.71

Chords through the drawn centres (`cut`, angle 45 = across the dog-bone direction, plus 0 / 90 / 135; the
smallest is the free diameter):

| ball (x, y) | 45 deg chord | min of 4 chords | drawn d |
|---|---|---|---|
| **A1** (186.27, 366.73) | **16.19** (parallel chords 15.8-16.4) | **15.85** (0 deg 16.6, 90 deg 15.8) | 13.71 |
| A2 (186.27, 335.24) | 14.41 | 14.41 | 13.71 |
| B1 (217.76, 366.73) | 13.77 | 13.36 | 13.71 |
| B2 (217.76, 335.24) | 13.86 | 13.86 | 13.71 |
| 16 more balls of the 5 x 4 corner block | 13.16-14.63 (mean ~13.95) | 13.16-14.76 (median 13.8) | 13.71 |

`circle --a0 -110 --a1 100` (rays away from the necks): A1 16.13 (rms 6.6 px: not quite round), A2 14.84, B1
13.59, B2 14.88, C1 13.99, C3 13.79, B3 14.38. A1 is ~2.2 larger than every neighbour (W1).

## 0402 lands (bottom) -- all drawn 19.0 x 19.0

| land | photo x / y (`edgeline` free sides, `cut`) | size | photo centre | drawn centre | difference |
|---|---|---|---|---|---|
| C14.2 | 581.23..600.12 / 665.48..684.54 | 18.9 x 19.1 | (590.7, 675.0) | (590.13, 675.28) | size ok; x +0.55 |
| C14.1 | ~580.7-581.2..600.4-600.6 / ~625.5-626.5..645.2-645.7 | ~19.6 x 19.6 | (590.65, 635.9) | (590.13, 635.90) | x +0.5 |
| C2.2 | 478.75-479.05..497.99 / 668.45..688.6-688.8 | 19.1 x 20.25 | (488.5, 678.6) | (489.26, 678.60) | **x -0.76**, h +1.25 |
| C2.1 | 478.88..498.41 / 629.55..649.80 | 19.5 x 20.25 | (488.65, 639.7) | (489.26, 639.22) | **x -0.61**, h +1.25 |
| C23.1 | 190.9..210.27 / 497.4..517.07 (top in traces; cut x 193: 497.43..517.08) | 19.4 x ~19.7 | (200.6, 507.25) | (200.23, 506.84) | +0.35 / +0.4, ok |
| C23.2 | 229.83..249.48 / 497.1-497.3..517.2-517.4 | 19.65 x ~20.0 | (239.65, 507.25) | (239.61, 506.84) | ok |
| other free 0402 (11 lands) | -- | 19.1-19.8, mean ~19.5 | -- | -- | -- |

C14.2 is the same size as the drawing; it and C14.1 both sit ~0.5 right of the drawn part (D2). C2's two lands
both sit 0.6-0.8 left (W6) and are both ~20.25 tall, ~0.8 more than other 0402 lands (D3). C23.1 matches C23.2
and the other 0402 lands: ok.

## Findings

**W1 -- wrong. U2.A1 land diameter.** F.Cu (186.3, 366.7). The photo's A1 land is larger than all its
neighbours: chords 15.8-16.6 (45 deg 16.19, parallel 45 deg chords 15.8-16.4, 0 deg 16.6, 90 deg 15.8),
`circle` 16.1; A2 / B1 / B2 and 16 more corner-block balls 13.2-14.8 (median 13.8). Drawn: d 13.71 like all
balls. Suggest: U2.A1 d **16.2** (keep the grid centre; see D5).

**W2 -- wrong. L3 land width, all eight lands.** F.Cu x 275-345, y 436-501. Where no drawn trace overlaps, the
lands measure 6.2-7.7 wide (mean ~6.7; table above, 9-27 cuts per land, median edges); both side edges lie
inside the drawn sides (left by 0.2-0.7, right by 0.5-1.2). On the same photo J2 / L2 / L5 lands read their
drawn widths, so this is not a photo bias. Drawn: 8.0. Suggest: land (narrow part) width **6.7**, centres
unchanged (photo centres 0.2-0.4 left of drawn: noise); keep the inner ends (they match) and the 8.5 traces over
the inner lands' outer halves (they match the photo's 8.3-9.6 there).

**W3 -- wrong. L3.1 foot.** F.Cu (273, 480). Foot outer edge `edgeline` 273.65 (cuts 273.3-273.95 at y 479-482);
the other feet: L3.8 272.33, L3.4 344.76, L3.5 344.31. Drawn: 271.97 (foot 3.0 beyond the drawn side). Suggest:
L3.1 foot outer edge **273.65** (about 1.5 beyond the photo's narrow side at ~275.2). Foot y range ok
(477.5..482.5).

**W4 -- wrong. U1 corner lands too short at their inner ends.** B.Cu, inner ends at y ~644 (U1.1, U1.2) and
~664 (U1.3, U1.4). Measured (`edgeline` beside the chamfer + `cut --angle 90` at x 523.5 / 525 / 527 / 555 /
557 / 558.5): U1.1 644.39 (cuts 644.13-644.53), U1.2 644.83 (644.41-644.71), U1.3 664.00 (664.01-664.15), U1.4
663.78 (663.33-664.23). Outer ends 626.0-626.1 / 681.75-682.0 match. Drawn: 643.52 / 664.52, length 17.5.
Photo lengths 18.4 / 18.8 / 18.0 / 18.0 (mean 18.3). Suggest: top pair 626.02..**644.5** (18.5), bottom pair
**663.9**..682.02 (18.1) -- or one size 12.5 x 18.3 at centre spacing 37.7 about the U1 centre 654.02; keep
the chamfer lines (they match: legs become ~7.0).

**W5 -- wrong (small). R3 land width.** B.Cu (559 / 583, 313-360). Photo widths 11.39-12.00 (mean 11.65): left
column 553.0-553.45..564.6-564.94, right column 576.8-577.0..588.4-588.9; the gap between the columns 12.0 vs
drawn 13.0 (the right column's inner edges are 0.5-0.7 inside the drawn ones). Drawn: 11.0 x 8.5 at
553.48..564.48 / 577.48..588.48. Suggest: R3 lands **11.6 x 8.5**, column centres 559.0 / 582.75 (edges
553.2..564.8 / 576.95..588.55). Heights and corners ok.

**W6 -- wrong. C2 position (both lands).** B.Cu (489, 639 / 679). Left / right edges C2.1 478.88 / 498.41,
C2.2 479.05 (upper part) 478.75 (lower part) / 497.99 (`edgeline --len 4`); centres x 488.65 / 488.5. Drawn x
489.26 (edges 479.76 / 498.76). Suggest: C2 at x **488.55** (-0.7).

**D1 -- doubtful. J3.1 inner end (and the bottom row's right end).** B.Cu (404.6, 681). J3.1's free inner end
681.48 (`cut`), 681.65 (`rect`), its outer end 708.25 (J3.3 708.24); the rest of the row 679.3-680.8 / 706.95-
707.9. Drawn: 680.26 / 707.62 for all. A single connector land 0.75 shorter and 0.9 lower is unlikely by
design; the nearby via VL064 matches its drawn place (404.06, 666.73 vs 404.40, 666.70). Suggest: keep the
uniform footprint unless per-land fidelity is wanted.

**D2 -- doubtful. C14 x position.** B.Cu (590, 636 / 675). C14.2 581.23..600.12 (centre 590.68), C14.1 centre
~590.65 (cuts at y 629-641.5: 580.7-581.2..600.4-600.6). Drawn 590.13: +0.5, at the noise limit. Suggest: C14 x
590.65 if accepted; sizes ok.

**D3 -- doubtful. C2 land height.** Both C2 lands are 20.25 tall (629.55..649.80; 668.45..688.6-688.8), other
free 0402 lands 19.1-19.8. Drawn 19.0. Suggest: keep 19.0 (same footprint as the other 0402) unless the
orchestrator wants C2 per part; the inner ends are where the extra length is (649.8 vs 648.72; 668.45 vs 669.1).

**D4 -- doubtful. L3.5 foot.** F.Cu (344.5, 457). Outer edge `edgeline` 344.31 (cuts 343.4-344.6 at y 455-459),
the step up from the narrow part is sloped (y ~453-456). Drawn 345.03 (-0.7). Suggest: 344.3, or leave.

**D5 -- doubtful. U2.A1 centre.** The A1 chords centre at ~(186.4, 365.6), ~1.1 above the grid point
(186.27, 366.73); B1 / C1 in the same row read 0.4-0.5 above the grid as well. Suggest: keep the BGA grid.

**ok** (checked and found right, as in the tables): U5 sizes, column spacing 216.4, row pitch 50.0, rounded
corners r ~5.4 and U5.1's square corners; J3 widths, lengths, both rows' outer and inner ends (apart from D1),
pitch, sharp corners; U4 pins and the EP with its chamfer (via the finish boundary and the bottom mask shift);
R3 heights and corners; U1 widths, x positions, chamfers and the centre diamond; L3 inner ends, corners, the
L3.8 / L3.4 feet; L2 and L5 (same land, 9 x 20, no difference); J1.1 and the other J1 lands (sizes and corner
radii); the U2 neighbours' d 13.71; C14.2's size; C23.1.

Counts: **wrong 6** (W1-W6), **doubtful 5** (D1-D5), **ok 11** (the 11 groups listed above: U5, J3, U4,
R3 heights / corners, U1 rest, L3 rest, L2 / L5, J1, U2 neighbours, C14.2 size, C23.1).
