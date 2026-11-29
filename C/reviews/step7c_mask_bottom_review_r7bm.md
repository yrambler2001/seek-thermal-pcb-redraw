# Step 7c review: bottom solder mask (B.Mask), board C -- reviewer r7bm

Build reviewed: private build `r7x` (`work\C\drafts\r7x`). Seen through `view.py C B.Mask ... --work r7x --overlay auto`
(openings moved by the fab shift (-1.54, +0.48)), `items.py`, the build's readback (drawn opening / window outlines),
`maskcheck.py C B --work r7x` and `measure.py` only. Decision files, other reviews and the drafters' reports not opened.
Crops: `work\C\views\r7bm\`. Helper scripts (batch `measure.py level` at points I chose; no thresholding / contours):
scratchpad `r7bm\opening.py`, `batch.py`, `prof.py`, `vias.py`.

**Edge criterion.** The mask edge is where `--ch s` rises past 115 going outward (the survey's level): bare laminate in
an opening reads S 40-100 (brown), mask over laminate S 120-180. The light rim right outside most openings (S ~40, gray
~200) counts as opening at that level; where the outside is mask over copper (cream, S < 115) the edge is the brown ->
cream step in gray. On the 0402 lands this criterion reproduces the drawn 3.0 class within +-0.6 (top sides read ~0.6
smaller, bottom sides ~0.4 larger: the y part of the fab shift, which U2's 100 openings pull up), so differences below are
"photo minus drawn" in the same frame (photo coordinates = drawn + fab shift; design = photo + (1.54, -0.48)).

## Findings

### W1 -- U4's window (GMB03): top edge ~2 mil too high
- Place: top edge, x 1234-1352, y ~187-190.
- Photo (B.Mask, S 115 profiles from inside outward, `prof.py` = `measure.py level` along x = const): window top at
  x 1238 -> 189.7, x 1245 -> 188.9, x 1258 -> 189.2, x 1290 (over the EP's copper: silver -> olive mask over copper)
  -> 189.8, x 1318 -> 189.5; mean ~189.4 (photo frame). Above it mask over laminate (S 120-140) up to the cream pour edge
  at ~186.5 (B.Cu: at x 1245 laminate from 186.0 down to 192.5; at x 1290 the EP copper runs up to 185.8 and the mask
  covers it to 189.8). Crops `u4.png` (dark-green strip between the orange top line and the brown), `u4_top2.png` (marks
  a / b / c on the photo edge).
- Drawing: GMB03 top at y 186.82 design = 187.30 in the photo frame: 1.6-2.5 (mean ~2.1) above the photo's edge over the
  whole 118-mil top side; maskcheck OPEN+ (1252.0, 190.0) 158 mil^2 thick 5.0.
- Right as drawn: left 1233.9-1234.1 (drawn 1234.0), right 1351.9-1352.3 (1352.05), bottom 260.3-260.8 at x 1240-1258
  (260.60).
- Fix: GMB03's top edge to y ~188.9 design (photo 189.4 - 0.48; ~0.5 below the EP's top 188.38, i.e. "the EP's height in
  y"). U4.7's own opening (margin 0) then still reaches 188.38 between x 1276-1314 (~0.5-0.9 above the photo there):
  below noise, accept.

### W2 -- R2's left-column webs stop at the +2V8 bar; on the photo they run across it to the spine
- Place: R2 (GMB10), the three webs between R2.4 / R2.3 / R2.2 / R2.1 at y ~266.7, ~282.6, ~298.1, x 137-153.
- Photo: B.Cu has a 7.5-mil bar joining R2.1-R2.4 (x 143.75-151.25). On B.Mask, vertical profiles at x 147.5: white
  exposed bar / land (gray 255, S 0) down to y 265.0, then **gray 148-192, S 39-79 (olive = mask over copper)** from 265.5
  to 268.0, white again from 268.5; same at 281.5-284.2 and 297.5-299.3 -- the web crosses the bar while the bar right
  above and below it is bare. Horizontal at y 266.7: dark-green mask 136-141.5 (S 138-169), the masked bar 143-150.5
  (gray 141-170, S 62-102) with copper-edge glints at 142-142.5 / 151-152, the brown spine from ~152.5-154 (S 42-64).
  Crops `r2_bar.png`, `r2_bar2.png` (bare, zoom 20-24: olive bands across the bar), `r2.png`.
- Drawing: the left stubs end at x 143.24 design (141.70 photo frame), so each web's part over the bar (photo x
  141.7-~152.8, ~11 x 3 mil, three times) is drawn as opening. Their y extents match the photo (drawn 265.17-268.17 /
  281.26-283.96 / 297.21-298.93 photo frame vs photo 265.3-268.3 / 281.5-284.2 / 297.5-299.3).
- Fix: extend the three left webs of GMB10 from x 143.24 / 142.94 / 141.64 to x ~154.3 design (photo ~152.8: the spine's
  left edge), keeping their y values.

### W3 -- U6's right window (GMB05): a mask tongue missing on its right edge between U6.7 and U6.8
- Place: right edge of GMB05, y ~91-100, x ~1118-1121.
- Photo: the window's right edge (S 115) at x 1121.2-1121.6 at y 40 / 54 / 58 / 76 / 80 / 114, but **1117.9 / 1117.8 at
  y 94 / 99**; vertical profiles at x 1119.3 / 1118.4: mask (S 120-165) from y 90.8 / 91.8 to 99.7 / 99.3. A ~3.3 x 8.7
  mil tongue of mask (B.Cu bare there) entering the window from the right in the gap between U6.7 and U6.8. Crops
  `u6_right.png`, `u6.png`; maskcheck OPEN+ (1119, 99) 154 mil^2. The left window has no such tongue (its edges
  994.85 / 1030.2 hold at y 58 and 96).
- Drawing: straight right edge at 1122.78 design (1121.24 photo frame).
- Fix: notch GMB05's right edge: mask over design x 1119.4..1122.78, y 90.5..99.2.

### W4 -- L2.4 / L2.5 (and L5.8): the lands' own 3.3 openings stick out of their windows where the photo has mask
- Place: tops of the two L2 windows (x 431-503, y 212-214); bottom of L5's right window (x 476-501, y 192-193.3).
- Photo: the L2 windows' top edge at x 445 -> 214.0, x 490 -> 213.6 (S 115; mask over laminate S 155-177 above, up to the
  pour edge's rim at ~210.5). L5's right window bottom at x 490 -> 192.3. Crop `l2_top.png` (marks a / b on the edge; the
  orange pad outlines lie inside the dark-green band), `l5l2.png`.
- Drawing: the window rectangles match (GMB08 / GMB09 tops 213.95 / 213.67, GMB07 bottom 192.41, photo frame), but L2.4 /
  L2.5's pad openings (mask 3.3) reach y 212.10, 1.5-1.9 above the photo edge over ~22 mil each; L5.8's reaches 193.27,
  ~1.0 below (maskcheck OPEN+ L2.4 (445, 215) 117, L2.5 (486, 216) 122, L5.8 (490, 191) 117).
- Fix: L2 / L5 lands mask margin **0** (as U6 / L3 / U4 / X1: all their lands lie in windows); the windows alone then give
  the openings, which match the photo within ~1 all round (every side measured, see the table; L5's left window right
  edge 458.17 vs photo 457.2-459.4 per row).

### W5 -- the webs between C5.2 / C16.1 and C17.2 / C4.1: photo ~4.2-5.1 wide, drawn 1.6
- Place: x 201-227 and 238-264, y ~262-268 (the facing sides of the two 0402 pairs whose lands are only 7.6 apart).
- Photo (S 115 profiles along y at x 212 / 218 / 248 / 256): mask web 262.7..267.3 / 262.9..267.2 / 262.8..267.0 /
  262.7..267.8 (photo frame). So C5.2's / C17.2's bottom sides at ~262.8 (drawn 264.04 / 264.12: -1.2..-1.4) and C16.1's /
  C4.1's top sides at ~267.0-267.8 (drawn 265.69: -1.3..-2.1), while the other 0402 bottoms / tops read +0.4 / -0.6.
  Crops `c5_c17b.png` (the dark-green web 263-266.5 between the two orange lines at 264.0 / 265.7), `c5_c17.png`;
  maskcheck OPEN+ C5.2 (214, 261) 138 thick 5.7, C17.2 (248, 261) 133 thick 6.2, C16.1 (208, 276) 200 thick 5.4,
  C4.1 (250, 268) 90.
- Drawing: four ordinary 3.0 openings, web 1.6.
- Fix (part level; the survey listed C5.2 / C17.2's bottoms as an outlier): KiCad has one margin per pad, so either
  accept, or give these four pads a small margin (~1.0) and draw their openings as B.Mask filled rects (design): C5.2
  x 203.38-228.32, y 238.60-**262.3**; C17.2 x 239.94-264.88, y 238.69-**262.3**; C16.1 x 202.97-227.93, y **266.8**-290.15;
  C4.1 x 239.76-264.71, y **266.9**-290.15 (the current openings with only the facing sides moved; corners r ~2-3).

### W6 -- J1.1 (pin 1): its opening is a larger chamfered rectangle, not the stadium + 1.9
- Place: J1.1 (960.05, 391.31), x 941-976, y 378-404.
- Photo (S 115 profiles, photo frame): left edge 941.4-941.6 (y 386 / 391 / 396), right 975.0-975.4, top 378.8-379.3
  (x 953 / 966), bottom ~403.5-404.2 (x 953; a trace under the mask below it, edge from gray); on the diagonals the edge
  at (946.1, 381.1), (972.3, 382.7), (973.3, 400.3), (945.1, 401.9): straight 45-degree chamfers with ~6.5-7 mil legs.
  The copper land is the stadium (B.Cu crop `j1_1c.png`); the other J1 openings follow their stadium lands. Crops
  `j1_1m.png`, `j1_left.png` (the octagonal rim around J1.1 against the round orange outline).
- Drawing: stadium + 1.9: the photo's opening is 1.8-2.1 larger at the left / right, ~1.7 at the top, 2.2-2.7 at the
  corners.
- Fix: a B.Mask filled polygon over J1.1 (design = photo + (1.54, -0.48)): (943.0, 385.2), (949.7, 378.5), (970.1, 378.5),
  (976.7, 385.1), (976.7, 397.9), (971.2, 403.4), (948.6, 403.4), (943.0, 397.8). (Probably the designer's pin-1 mark in
  the mask.)

### W7 -- J1's land type: openings ~0.9 per side larger than the drawn 1.9
- Place: J1.2-J1.10.
- Photo (same criterion that gives ~0 on the 0402s): J1.3 left 992.3 / right 1024.6 / top 379.7 against drawn 993.52 /
  1023.50 / 380.54 (+1.2 / +1.1 / +0.8); J1.4 left 992.4 / right 1024.9 / top 429.9 / bottom 453.9 against 993.52 / 1023.50 /
  430.54 / 453.04 (+1.1 / +1.4 / +0.65 / +0.85); `opening.py` 3 profiles per side: J1.6 left +0.9, bottom +1.25; J1.9 +0.4 /
  +0.8 / +0.5 / +1.25. Every side of every J1 land measured is larger, mean ~+0.9: the photo's expansion over the design
  land is ~2.5-3.0, not 1.9.
- Fix: J1's mask class ~2.8 (the borderline of the ~1-mil rule, but consistent on all lands and sides; J1.1 see W6).

## Doubtful

- **D1 -- the board ends.** maskcheck WHITE strips with no copper at the left end (1.5, 119.9) x 0-4.2 and the right end
  (1368.2, 316.0) / (1369.1, 355.7) / (1365.7, 3.1) x 1366-1372: the bottom mask also stops ~4.2 / ~5.8 short of the board
  ends (the open question for the user, as on the top). Nothing drawn; decide with the top.
- **D2 -- X1's window top edge** at 61.3-61.7 (x 915 / 925 / 940 / 950 / 980) against the drawn 60.70 (photo frame): 0.6-1.0
  inside, at the threshold (maskcheck OPEN+ X1.4 (935, 62) 122). Optional: GMB01's top to ~61.0 design. The other X1
  edges are right (left 909.2-909.7 vs 909.25, right 984.0-985.9 vs 983.96 / 985.76, bottom 152.3-152.7 vs 152.40; the
  necks: top neck at y 58 photo 963.8-971.9 vs drawn 963.0-972.5, at y 54 right side 968.3 vs 968.5; bottom neck at
  y 155.5 921.3-928.7 vs 921.6-928.9).
- **D3 -- R3's right-column webs across the 3-mil VDD bar** (x ~961-967, y 314.6 / 330.4 / 346.3). Drawn full width (as on
  the photo's left column). On the photo the bar under the web reads gray ~197, S ~35 (vertical profile x 963.8:
  white 255 / 0 down to 312.5, 188-203 / 27-40 over 313-316, white from 316.5): darker than the bare bar beside it, so most
  likely mask over a thin trace (lighter than R2's 7.5-mil bar because of the edge glints) and the drawing right; the
  webs' tips look rounded at x ~960.3-960.8 / ~967.0-967.3 (photo), so a gap at the bar cannot be excluded at 1x. Keep.
  Crop `r3_bar.png`, `r3.png`.

## Vias

All 137 tented in the build (no via has a B.Mask opening). Ring colour sampled at 8 points (r 6 from the centre, `vias.py`
= `measure.py level`): none looks bare. The brightest rings -- VE024 (1045.1, 307.6), VE027 (1010.2, 346.4), VE023
(1010.3, 307.7), VCW035 (698.7, 402.2), VE025 (1080.2, 307.6): median ring S 27-32, gray 233-249 -- sit right against 0402
openings and are cream-yellow on the crops (`vias_ve02x.png`, `via_vcw035.png`), not the bluish-white of the bare lands
(gray 255, S 0): tented. Nothing to list.

## maskcheck (`maskcheck.py C B --work r7x`; `mc_all.png`, boxes `mc_b1.png`, `mc_r3.png`, `mc_u2br.png`)

WHITE 1090 blobs (407 >= 15 mil^2), OPEN+ 802 (488 >= 15), SILK+ 127 (silk reviewers).
- **WHITE, photo effects:** traces and pour edges under the mask (cream mask over copper and copper-edge glints, thick
  3-5, cu 77-99 %): e.g. (857.5, 321.2) 501 and (878.7, 313.5) 356 (U2's lower-right wide traces, crop `u2br.png`),
  (503.0, 406.8) 393 (the long trace below TH2 / R8), (956.3, 420.3) 359 and (965.3, 406.6) 282 (the traces between J1's
  rows), (67.4, 76.5) 477, (781.8, 27.7) 388, (308.7, 39.3) 295 (pour edges along the top), (1059.0, 48.7) 171 (the trace
  between the U6 windows), (502.9, 387.8) 49 (the TH2-R8.2 trace: cream, tented, `th2_r8.png`), (682.1, 413.0) 57
  (`w682.png`). **Silk ink** (cu 0-60 %): (415.7, 155.4) and (420.5, 253.0) (the vertical "L5" / "L2", `w_l5l2silk.png`),
  (1132.7, 297.7) "TP7" and (1209.3, 314.3) "L4" (`w_1170_300.png`), (960.0, 195.9) "C21" (`w960.png`), (428.8, 406.3),
  (217.0, 413.7), (873.0, 429.8), (980.2, 285.4) (designators R4 / C3 / C19 / C10). **Board ends:** D1. No WHITE blob shows
  bare finish outside a drawn opening.
- **OPEN+, photo effect (the frame note: bare laminate inside an opening reads as mask):** the brown band inside every land
  opening (all 0402 / U2 / TP / L1 / L4 / L8 / J1 lands, thick <= ~5) and the laminate inside the windows (GMB02 (1046,
  244) 461, L5.3 (453, 147) 340 = L5's left window, R2.8 / GMB10 / R2.5 (161-165, 263-303) = R2's spine, X1.3 (916, 106)
  179); the hole rings: H1 (159.8, 87.8) 957 -- profiles at H1's four sides put the photo edge within 0.25-0.6 of the drawn
  +3.1 (left 120.2-120.6 vs 120.51, top 30.1 vs 30.23, right 224.2 vs 223.63, bottom 133.6 vs 133.35; the band 121-124 is
  bare laminate S 71-81, B.Cu's pour clearance), H4 628, H5 224, H2 / H3, TH1 319 + 194, TH2, FID4 369 (crop `fid4.png`:
  band inside the drawn circle). Real ones: U4.3 (1252, 190) -> W1; U6.8 (1119, 99) -> W3; L2.4 / L2.5 / L5.8 -> W4; C5.2 /
  C16.1 / C17.2 / C4.1 -> W5; X1.4 (935, 62) -> D2.

## Checked and found right

| Item | How | Result |
|---|---|---|
| 0402 openings (3.0) | `opening.py` 3 S-profiles per side on 27 lands: C19.1/.2, C24.1/.2, C26.1/.2, R1.2, R4.1/.2, R5.1, C5.2, C17.2, C15.1, R9.1, R8.1, C11.1, C16.1, C4.2, C3.2, C10.1, C8.2, R24.1, C23.2, C1.1, R11.2, C18.1, C21.2; zoom crops C19, C24.2, C26 / C24 | clean sides -0.6..+0.6 of drawn (top ~-0.6, bottom ~+0.4: fab-shift y residual), except W5; R9.1 / R8.1 (survey's x outliers) +0.3..+0.6 on a blurred crop: right at 1x |
| U2 balls (2.45, d 19.6; A1 d 22.24) | A1, A10, K1, K10, E5, F6, C3, H8, B9, J2, D7, G4 (4 sides through the centre); crop of the A1 corner (`u2_a1.png`) | within +-0.6 (single outliers = dogbone / trace exits) |
| TP1-TP5, TP7-TP9 (2.95) | TP1, TP3, TP5, TP7, TP8, TP9 | size right; centres ~0.6 lower than drawn (fab shift y residual) |
| FID4-6 (3.35) | profiles + crops `fid4.png`, `fid5.png` | within 0.6 |
| L1 / L4 (3.0) | 4 lands x 4 sides; crop `l1.png` | within +-0.7 (L1.2 left +1.1 on one side, fine at 1x) |
| L8 (3.0) | both lands x 4 sides | within +-0.6 |
| H1-H5 (3.1), TH1 / TH2 (2.7) | H1 four-side profiles; crops `h1.png`, `h4h5.png`, `th2_r8.png` | within 0.6 |
| X1 window GMB01 + necks | profiles left / right / bottom / top, necks at y 54 / 58 / 155.5; crop `x1.png` | right within ~0.5 (top D2) |
| L3 window GMB02 | left / right at y 203 / 245, top at x 1012 / 1028 / 1045 / 1070, bottom at x 1030 / 1043 / 1055 (tabs); crop `l3.png` | within 0.3-0.7 (width 0.6 per side narrower: noise); steps, the L3.8 channel and the tabs right |
| U4 window GMB03 | sides / bottom | right (top W1) |
| U6 windows GMB04 / GMB05 | left window all four sides; right window left / right / top | within 0.6 (W3) |
| L5 / L2 windows GMB06-09 | left / right at 2 rows each, all four at the land rows, tops / bottoms | window rectangles within ~1 (W4: the pads) |
| R2 window GMB10 | outline, right-column webs (162.2 vs 162.18) | right (W2) |
| R3 window GMB11 | right edge 970.9-971.1 vs 971.15, spine top 299.8 vs 300.02, bottom 360.8 vs 360.91, left-column webs end 945.6 vs 945.6 | right (D3) |
| Vias | 137 rings sampled + crops of the brightest | all tented |

## Orchestrator's routing (2026-11-29)

W1-W7 -> **fixer `f7bm`** (one batch; W4 = the ARRAY0804 footprints' `mask:` to 0 like the other windowed parts; W7:
re-measure J1 against the 0402 calibration and change the class only if consistently > ~0.7 off). D1 (the board ends)
-> **the user, with crops**; D2 (X1's window top 0.6-1.0) and D3 (R3's right-column webs over the VDD bar) accepted.
