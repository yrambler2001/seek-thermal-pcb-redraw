# Step 7 review 1 -- top side solder mask and silkscreen (reviewer rst)

Board A, top side: the drawn F.Mask openings and F.SilkS (designators, marks, board text) checked against the
F.Mask photo (registered), with F.Cu for the lands and F.Notes only to read worn texts. I did not read the decision
notes, the surveys or the other reviews.

**Coordinates.** Unless a line says "design", positions are in the **photo frame**: what the overlay shows, i.e. the
drawn silk moved by the top silk registration (+2.1, -2.5) and the drawn openings moved by the top mask registration
(+0.1, -1.4). Design = photo - (2.1, -2.5) for silk, photo - (0.1, -1.4) for mask.

## What I checked and how

- **Designators**: for every top part the printed ink box (left / right / top / bottom ink edges) measured with
  `measure.py edges F.Mask --thr 195` on rows and columns through the text, compared with the drawn glyph polygons
  (read from the drawn board, shifted by the silk registration). Many top designators are printed over or next to a
  via; a tented via ring shows through the mask as a cream disc that is as bright as ink in grey, so I also sampled
  each text on a 0.75-mil grid of points with `measure.py level` (grey, saturation, hue: ink = S <= 55 and hue >= 68,
  via ring = hue < 66) and read the ink extent from those maps. Every text looked at on `view.py --overlay auto` crops.
- **Marks**: U2 outline (all four sides, band edges with `edges`, ink confirmed by hue), the three pin-1 dots
  (`circle`), the octagon mark above L7, the board text block (left / right edges, line heights, stroke widths).
- **Whole side**: `maskcheck.py A F` (756 WHITE, 12 OPEN+, 17 SILK+); every WHITE blob that is not on drawn copper
  (cu < 35 %, >= 15 mil^2) and the large ones looked at or colour-sampled.
- **Openings**: every land opening measured on its four sides with `edges F.Mask --ch s --thr 92` (the mask edge in
  saturation: finish S ~0-35, mask S ~95-200), three profiles per side, batched at points I chose; U2 openings with
  `circle --ch s --thr 92` on all 100; J1, X1, L8 also on the centre lines against the F.Cu land edges; L3 corner
  lands row by row along the tabs.
- **Silk vs openings**: the C13 / C13.1 DRC case, and the DRC silk overlaps (U2 outline with U2 / C9 / C10 / C22
  designators, L7 with the octagon mark).

## Designators (top side)

Difference = printed ink-box centre minus drawn ink-box centre (photo frame), mil; + = printed right / lower.
Text direction: all drawn rot 0, not mirrored; all printed ones read normally. Strings all match the print.

| Part | Printed | Drawn | Difference (x, y) | Note |
|---|---|---|---|---|
| C8 | yes | yes | (+0.2, +0.2) | '8' next to via VU012 (its cream ring is not ink) |
| C6 | yes | yes | (+0.5, -0.2) | '6' next to via VU020 |
| C26 | yes | yes | (+0.4, -0.2) | '6' over via VU031 |
| C27 | yes | yes | (+0.6, 0.0) | '7' printed around via VU048, touches the C27.1 opening |
| C21 | yes | yes | (-0.1, +0.3) | |
| X1 | yes | yes | (+0.7, +0.3) | printed '1' is a plain stem ~4 mil right of KiCad's '1' (font) |
| C20 | yes | yes | (-0.2, +0.3) | '0' printed around via VL001 |
| U2 | yes | yes | (-0.6, +0.3) | '2' overlaps the outline's bottom-left corner, in print and drawing |
| L7 | yes | yes | (-0.9, 0.0) | '7' over via VL013; 'L' stem touches the octagon mark |
| C13 | worn | yes | (+0.2, -0.3) | left stroke of the 'C' worn away (arcs remain); '3' cut by the C13.1 opening |
| L6 | yes | yes | (-0.9, +0.5) | |
| L1 | yes | yes | (-0.2, 0.0) | 'L' printed over via VL026; printed '1' ~3 mil right of KiCad's (font) |
| R24 | yes | yes | (-0.4, +0.4) | |
| L8 | yes | yes | (-0.3, +0.4) | 'L' stem over via VL035, '8' next to VL036 |
| C1 | yes | yes | (+0.1, -0.2) | between vias VL049 / VL058 |
| J2 | yes | yes | (+0.1, +0.1) | |
| L3 | yes | yes | (-0.8, +0.6) | via VL024 under the 'L' foot |
| L2 | yes | yes | (-0.4, -0.1) | |
| L4 | yes | yes | (-0.8, 0.0) | the white wave above it (y 515-518) is a copper-edge reflection, not ink |
| R2 | yes | yes | (-0.8, -0.2) | via VL015 under its bottom |
| J1 | yes | yes | (+0.3, 0.0) | 'J' hook ends at the U2 outline band |
| C10 | yes | yes | (+0.4, -0.1) | 'C' over the U2 outline band, '0' printed around via VU076 |
| C9 | yes | yes | (+0.5, -0.1) | 'C' over the U2 outline band, '9' next to VU069 |
| C22 | yes | yes | (-0.1, +0.5) | 'C' over the U2 outline band, '2' next to VU055 |
| L5 | smeared | yes | (-0.8 or +1.7) | see finding 6 |
| H1 | no | hidden | -- | reference only on F.Fab; nothing printed |

All 25 printed designators are drawn with the right string at the right place (within ~1 mil); no designator is
drawn where nothing is printed. The KiCad '1' (narrow, with a foot) sits ~3-4 mil left of the printed '1' inside
C21, X1, L1, C1, J1; maskcheck's SILK+ slivers (53.6, 357.7), (58.2, 252.9), (524.5, 374.1), (213.8, 536.7),
(134.9, 649.4), (169.1, 454.0) are these letter-shape differences (accepted).

## Findings

### 1. Text stroke width and height: KiCad clamps the decided thickness -- **wrong**

- Place: every top text; most visible on the board text block (x 460-600, y 625-690).
- Drawing: KiCad 10 limits the pen of non-bold text to 25 % of the smaller of its height / width (bold: 18 %), so
  the decided `thick` is not what is drawn:
  - designators (size 13.5 x 13.5, thick 4): drawn stroke **3.375** (L1 stem 199.78..203.16, 'C' of C8
    14.46..17.83 at y 85, L6 foot 519.32..522.69 at x 174), drawn ink height **16.87** instead of 17.5;
  - board text (height 15, thick 5.5): drawn stroke **3.75** on "PCB604" and "Rev B" (P stem 462.97..466.72,
    R stem 462.95..466.70) and **3.49** on "15 Mar 2016" (its width 13.97 limits it; '1' stem 467.54..471.03);
    drawn cap height **18.75 / 18.75 / 18.49** instead of 20.5.
  - Same effect on the bottom (outside my side, for the bottom reviewer): size 17 x 18, thick 4.5 is drawn with 4.25
    (ink height 21.25).
- Photo: designator strokes 4.6-5.2 ('C' of C8 12.81..17.46 at y 85; '1' of L1 216.08..221.32 at y 524), ink heights
  ~18.4-18.7 (C8 75.8..94.5, C6 112.5..131.0, C27 189.5..208.0, L7 417.6..436.0; grid sampling, `level`).
  Board text strokes 5.8-5.9 (P 462.71..468.62 at y 640; R 463.42..469.19 at y 662), '1' of the date 5.1
  (467.30..472.39 at y 679); cap heights 20.4-20.5 on the date line (x 469.5: 666.75..687.19; x 580: 667.82..688.29),
  'B' of PCB604 623.45..644.99 at x 497 (`edges --thr 195`). maskcheck WHITE (515.9, 650.8) 1137 mil^2 and
  (484.1, 660.1) 527 mil^2 are mostly printed ink outside the thin drawn board-text strokes.
- Suggested change: pick sizes inside the limit. Designators: size [14, 14], thick 3.5 gives the decided ink height
  17.5 (stroke 3.5, 0.5 below the decided 4; the KiCad stroke font cannot do thicker at this height). Board text:
  ink 20.5 needs height h with stroke 0.25 h: h 16.4, thick 4.1, and the width must also be >= 16.4 (the width limits
  the stroke too), which makes the lines longer than printed, so the widths / positions need refitting; otherwise
  accept the thinner, shorter board text. Bottom: size [17.2, 18], thick 4.3 keeps the ink height 21.5 (stroke 0.2
  below the decided 4.5), or accept the 0.25 loss.

### 2. U2 outline: the bottom side is printed ~2 mil wider than the other sides -- **wrong**

- Place: U2 outline bottom side, photo y ~395-403.5, x 150-510 (design centre line y 402.17).
- Photo (`edges --thr 195`): bottom band 394.7..403.5 (x 200), 394.9..403.4 (x 235), 395.3..403.1 (x 290),
  395.0..402.7 (x 330), 394.0..404.0 (x 400), 394.8..403.0 (x 470): **7.7-8.7 wide**; ink confirmed by hue at x 290
  (S <= 58, hue 85 from 395.8 to 403.4: 7.6). The other sides: top 42.5..48.9 (x 250), 42.7..48.6 (x 330);
  left 149.3..154.9 (y 120), 150.0..155.1 (y 180); right 504.3..509.9 (y 120), 504.0..509.7 (y 350): 5.1-6.4.
  The centre lines all match the drawing (bottom ~399.4 vs 399.67, left ~152.5 vs 152.93, right ~507.1 vs 507.27,
  top ~45.5 vs 45.33).
- Drawing: one rectangle, w 5 on all sides. maskcheck shows WHITE slivers along the bottom side's inner edge from
  x 242 to 505 (e.g. (260.7, 395.9), (351.7, 396.1), (474.8, 396.3)) and its outer edge ((478.5, 403.3),
  (493.6, 403.4)).
- Suggested change: draw the bottom side as its own line with w ~7.2 (ink ~7.7 - 0.5 spread) on the same centre line
  (design y 402.17); keep w 5 on the other three sides.

### 3. L8 openings: the left sides have no mask expansion on the photo -- **wrong**

- Place: L8.1 and L8.2 left sides, photo x ~54-56, y 580-690.
- Photo (`edges F.Mask --ch s --thr 92`): left opening edge 56.3 (L8.1, y 590), 55.6-56.7 (y 600), 55.4 (L8.2,
  y 655), 56.2 (y 680); F.Cu `rect`: L8.1 copper 56.22..109.51, L8.2 55.26..109.36. So on the left the mask comes
  right to the copper edge. Right sides 111.2-111.6 (expansion ~1.9, as drawn); tops / bottoms 0.2-1.4 inside the
  drawn.
- Drawing: land + 2.0 all round, left edge 53.6 (photo frame): **2.0-2.4 mil outside** the printed mask edge on both
  lands; maskcheck OPEN+ (54.6, 603.3), (54.7, 624.9), (54.6, 643.7), (54.8, 685.7).
- Suggested change: L8 openings design x 55.9..111.5 (y as now, or 0.5 smaller), e.g. as mask rectangles in place of
  the land openings; or, if per-side openings are not wanted, a smaller L8 expansion (~1.0: left then 1.2 off).
- Related, not to draw: an irregular bare-laminate void left of L8.1, x 47..56, y 609..623 (S 73-80, hue 88 =
  laminate in an opening, no copper; maskcheck WHITE (50.5, 615.8) 84.5 mil^2): a mask defect like the via spots.

### 4. L3 openings: corner-land tabs and sides smaller than drawn -- **wrong**

- Place: L3 (x 270-347, y 433-502), mostly the four corner lands' outer tabs.
- Photo (`edges F.Mask --ch s --thr 92`, rows along the outer sides):
  - L3.8 tab (y 455/457/459) left edge 272.3 / 271.7 / 272.5; its body (y 440-453) 273.5-273.9;
  - L3.1 tab (y 478/480/482) 273.9 / 273.6 / 273.5 (no step at all); body (y 485-495) 273.4-274.2;
  - L3.5 tab (y 455-459) right edge 344.8 / 345.4 / 345.3; body (y 440-453) 343.0-343.2;
  - L3.4 tab (y 478-482) 345.1 / 345.6 / 345.5; body (y 485-495) 342.7-344.3;
  - inner lands L3.2 / L3.3 / L3.6 / L3.7, centre line: sides 0.5-1.1 inside the drawn.
- Drawing (photo frame): tab sides at 270.07 / 347.13, body sides at 273.07 / 344.13: **tabs 1.7-3.8 mil, sides
  0.5-1.1 mil larger than printed**; maskcheck OPEN+ (271.8, 478.7) 29.2 mil^2, (271.4, 455.6) 20.6,
  (345.7, 477.0) 17.6, (346.2, 455.0) 15.0 (the four tabs).
- Suggested change: L3 expansion ~1.2 instead of 2.0, and the four corner openings with the tab side flush with the
  printed edge (design: L3.8 tab 272.1, L3.1 273.6 i.e. no step, L3.5 345.1, L3.4 345.3), e.g. as mask polygons.

### 5. X1: ink blob below the X1.2 opening, not drawn -- **doubtful**

- Place: (125.0, 307.5); photo blob x 121.7..128.7, y ~304..311 (`edges --ch s --thr 92`: y 306 121.7..128.7,
  y 309 122.0..127.4), joined to the bottom edge of the X1.2 opening; a smaller speck at about (120, 321).
- Photo: ink colour (grey 205, S 48, hue 83), irregular outline, no copper under it (maskcheck WHITE (125.0, 307.6)
  43.6 mil^2, cu 0 %). F.Notes marks X1 pin 1 on X1.1 (red "1"), not here.
- Drawing: nothing.
- Suggested change: none (most likely an ink smear). If it is taken as a mark, a filled ~6.5 x 7 blob at design
  (122.9, 310.0).

### 6. L5 is smeared around via VU018 -- **doubtful**

- Place: L5 designator, photo x 505-535, y 82.5-106.5.
- Photo (grid sampling): the '5' is a blob x ~521..535, y 82.5..106.5 (24 tall, other designators ~18.5) printed over
  via VU018 (533.1, 97.2); the 'L' foot x 505..521 at y 100..106.5; no 'L' stem right of the U2 outline band
  (x 510-516 is mask over copper: drawn stem there gives SILK+ (512.4, 92.8) 32.8 mil^2), so the stem is either
  printed on the band (x 504-510) or missing.
- Drawing: L5 ink box 510.1..531.5 x 86.1..102.9, centre (520.8, 94.5). Ink-box centre (520, 94.5) if the stem is on
  the band (difference -0.8, 0), (522.5, 94.5) if not (+1.7, 0).
- Suggested change: none; keep the drawn L5 (it lies inside the blob) and note it as smeared.

### 7. C13 designator over the C13.1 opening (KiCad DRC) -- **ok**

- Photo: the printed '3' runs down to the opening and is cut there: at x 198 ink 451..453.5 (S 42-44), finish from
  458 (S ~0); at x 203 ink to ~457.5, finish from 459 (`level`). The printed 'C' bottom reaches 461.0, so uncut the
  '3' would also reach ~460-461.
- Drawing: the '3' reaches 460.2, the drawn opening starts at 456.6 (photo frame).
- Same as the original (silk printed up to the opening and clipped by it); keep. Likewise the DRC silk overlaps are as
  printed: the 'C' of C9 / C10 / C22 lies on the U2 outline's right side, the '2' of U2 on its bottom-left corner,
  and the 'L' of L7 touches the octagon mark.

## Checked and found right (ok)

- **Pin-1 dots** (`circle --thr 195`): U2 printed centre (142.97, 368.73) d 7.00, drawn (142.96, 368.71) d 6.64;
  L3 (268.48, 489.76) d 7.30, drawn (268.48, 489.76) d 6.87; J1 (547.00, 359.70) d 7.31, drawn (547.01, 359.72)
  d 6.92 (drawn = printed - 0.4..0.5, as decided).
- **Octagon mark above L7**: printed x 161.3..174.0, y ~407.3..420 (rows y 411 / 414 / 417, columns x 168 / 171),
  drawn x 161.55..173.95, y 409.05..420.05.
- **U2 outline**: position of all four sides (finding 2 is only the bottom width).
- **Board text block, placement**: left edges "PCB604" 462.8-463.2 / drawn 462.97, "Rev B" 462.9-463.0 / 462.95,
  date 463.8 / 463.67; right edges ~555 / 555.3-555.6, 529.2-530.2 / 529.6-530.3, 599.0-600.4 / 597.9-600.1;
  line centres within ~0.5. Only the height / stroke differ (finding 1).
- **Mask openings per land type** (printed minus drawn per side, left / right / top / bottom, median; negative =
  printed smaller): 0402 lands (C, R, L6, L7; 21-24 values per side) -0.4 / -0.4 / -0.7 / -0.4; U2 (circle fits on
  98 openings) d 17.96 vs drawn 18.86 = -0.45 per side, centre offset (+0.02, +0.15); J1 (centre lines) -0.3 /
  -0.5 / +0.5 / -0.1; J2 -0.6 / -0.4 / -0.1 / -0.6; L1 / L4 -0.5 / -0.2 / 0.0 / -0.3; L2 / L5 -0.4 / 0.0 / -0.4 /
  -0.2; X1 -0.9 / -0.1 / -0.4 / -0.7 (borderline, about 0.4 shifted right); H1 left 26.6-27.4 vs 25.9, top 408.0 vs
  408.0, bottom 550.1-551.1 vs 551.0. Single sides that read larger in the batch (C8.1, C20.1, C27.1, C10.1 left;
  L6.1 bottom; L2.5-L2.7 tops; J2.1 top) are designator ink or cream via rings touching the opening, thin mask on a
  trace exit, or noise near the threshold, not opening differences.
- **Openings on the photo that are not drawn**: none apart from the decided via spot (VU064) and two defects: the
  void left of L8.1 (finding 3) and a mottled thin-mask patch over the U2 pour at about (311, 256) (grey 194-229,
  S 27-45, no clean edge).
- **Other WHITE spots** away from copper: board-edge and copper-edge reflections (top, bottom, right edges; around
  L4.2, J1.2, between the L8 lands: S 95-180 = thin mask), cream via rings, and printed ink just outside the thinner
  drawn strokes (finding 1). No other printed mark or text was found that is not drawn.
- **Wrong side / direction**: none; all top texts are on F.SilkS, unmirrored, rot 0.
