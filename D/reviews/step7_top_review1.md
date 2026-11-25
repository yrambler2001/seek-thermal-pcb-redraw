# Board D step 7c -- independent review of the top side (F.Mask / F.SilkS), reviewer r7t

Photos and drawing only (shared build `work\D`, `view.py --overlay auto`, `items.py`, the read-back board
`work\D\readback.json` for the drawn label / graphic / opening geometry, `measure.py` code paths at points I chose,
`maskcheck.py D F`). No decision file, drafter or survey report opened. Crops: `work\D\views\r7t\` (sheets of the
trim places in `trim\`, maskcheck spots in `mcs\`). Helper scripts (they only batch `measure.py`-style profiles /
levels at chosen points and intersect the same lines with the drawn shapes): scratchpad `r7t\` (`edgebatch.py`,
`cmpcut.py`, `opencmp.py`, `hsvline.py`).

Conventions: "photo" = F.Mask photo, "drawn" = the read-back shape moved by the fab registration (silk (-1.7, +1.8),
mask (+0.35, -0.35)), so the two are compared directly. Ink edges: blue channel, threshold 185 (mask ~125 / ink
~235-250). Opening edges: S channel (finish S < 40, bare laminate in an opening S 60-95, mask over copper S 100-150,
mask over laminate S > 150); threshold 125 for land openings (finish + laminate gap), 80-100 where the opening ends
on copper (via rings).

## Findings

### W1 -- the five open vias' bulges are drawn ~3 mil too large (r 8.5, photo r ~5.6)

Places: VU065 (600.3, 289.1) at C22.2, VU073 (600.5, 337.0) at C9.2, VL007 (599.9, 370.4) at C10.2, VL036
(368.8, 526.1) at L2.1, VL041 (342.2, 550.7) at U3.5.

- Photo: radial profiles from each via centre (+ mask shift) outward, 5-7 directions per via away from the land
  (33 profiles, `opencmp.py s 80|100`, and HSV levels `measure.py level F.Mask --ch s|h|v` every 1 mil): the silver
  finish (S 15-45, V ~250) ends at **r 5.1-6.6, median ~5.6** round VU065 (5.1-5.7), VU073 (5.1-5.8), VL007
  (5.8-6.6), VL041 (5.4-6.3); outside it the via ring copper is under mask (S 100-140, H ~92, V ~140) out to r ~8-9,
  then mask over laminate (S > 155). Example, VU065 east: r 4/5 S 15/18 V 252/251 -> r 6/7 S 104/96 V 155/157 ->
  r 9 S 153 V 114. At VL036 the silver also ends at r ~5 (H 72-89); r 6-8 is copper-coloured (H 24-40: the
  delayered sample's mask loss, like the 58 copper-coloured top rings), then mask.
- pcb4 (`pcb4_c9c10c22.jpg`, `pcb4_l2u3.jpg`): each of these openings has only a small bump round the via, about
  r 5-6 beyond the hole centre (reading aid only), not a full ring + clearance.
- Drawing: the vias are untented on the top with `mask_dia` 17.02 (ring 15.82 + 2 x 0.6) -> r 8.51; the bulge
  sticks out ~3 mil beyond the photo's opening all round its free side (crops `bulge_vu073.png`,
  `bulge_vl041.png`, sheet `trim\s8.png`).
- Fix: opening r ~5.6 round these five vias, e.g. keep them tented and add filled F.Mask circles d 11.2 centred on
  the vias (mask graphics, like the trims), or set the via mask expansion to -2.3 (the board's `mask_expansion`
  0.6 applies to nothing else; -2.3 gives d 11.2). Either also removes the DRC mask-graphic growth issue at these.

### W2 -- R2's designator 1.2 mil too high

Place: R2 text, drawn at (490.45, 461.04), ink box x 466.5..512.3, y 445.9..477.4 (with silk shift).
- Photo (`cmpcut.py`, vertical cuts through the R stem x 469 / 471 / 473 and the 2 at x 500 / 506): ink top 447.3 /
  447.2 / 447.2 / 447.5 (drawn 445.85: +1.3..+1.7); bottom 478.55 / 477.9 / 478.0 (drawn 477.35: +0.6..+1.2).
  Horizontal edges fit: left 466.3..465.9 (drawn 466.54), right of the 2 512.0 (drawn 512.25). All other top
  designators sit within ~1 of the print in both axes, R2's neighbours on the right side included (C22, C9, C10,
  L5, FB2: centres within 0.2 in y).
- Fix: R2 `at` y +1.2 -> (490.45, 462.25).

### D1 -- U3.1's top-left opening corner: drawn 1.5-2.5 beyond the photo (follows the copper L-foot)

Place: U3.1 left side, x 264-267, y 571-589.
- Photo: S profiles across the left edge (`measure.py level --ch s`, 1-mil steps): opening edge x 266.8 at y 576,
  265.8 at y 578 (drawn 264.25, foot part y < 588.3); 269.3 at y 594-596 (drawn 268.45). At y 580-589 the VBUS trace
  leaves under the mask (finish ends at 268.5-269). F.Cu: `measure.py cut F.Cu` at y 576 copper 269.55..279.4, at
  y 590 270.0..279.1: the land shows no foot at its top-left, only the trace junction at y 580-589 (crop
  `u3_1_cu.png`); the drawn copper foot is at 266.7 for y 573.6-588.3. U3.8's foot (y 548-556) is on the photo
  (opening edge 264.8-265.2, drawn 264.25) and U3.4 / U3.5 fit within ~1.
- The opening only follows the copper; whether U3.1's L-shape is right is a copper (step 3) question for the
  orchestrator. It joins the known step-8 item on U3's GND lands. No mask change proposed on its own.

### D2 -- J1.6 and J1.8 openings read ~1.2 smaller per side than the other J1 pads

Places: J1.6 (592.3, 524.7), J1.8 (592.3, 574.7).
- Photo: `measure.py circle F.Mask --ch s --thr 125`: J1.6 opening d 38.8 at (593.45, 524.41), J1.8 d 39.2 at
  (593.94, 574.69); J1.4 for comparison d 41.4 at (592.87, 474.07). On the left side the opening edge sits on the
  copper edge (crop `o_j18_left.png` vs `o_j14_left.png`, which shows the usual 2.5-mil laminate gap). The other 8
  J1 pads match the drawn openings within 0.6 (centre cuts: widths 40.6-42.1 vs drawn 41.1-41.5).
- J1.3 and J1.5 openings reach 3.2 / 2.0 higher than drawn at their tops (y 450.4 / 501.6; crop `mcs\xd.png`),
  their widths fit.
- Drawing: one value per type (3.15, J1.1 2.6), which fits 8 of 10 pads. The +0.8 x offset of J1.6/J1.8 matches
  the survey note that the fab's mask x shift grows to +0.7..+0.9 at the right edge. Keep as drawn; note for step 8.

### D3 -- board text: the B, 5 and first 0 of "PCB5070" are printed 4.6-7.3 right of the drawn letters

Place: line 1, x 400-470, y 600-633.
- Photo (cuts across the line at y 603 / 610 / 616 / 622 / 630, `cmpcut.py`): letter centres photo - drawn at
  y 630: P -0.7, C +0.9, **B +5.9, 5 +7.3, 0 +4.6**, 7 +2.1, last 0 +0.2. The line box fits: P left edge 350.2-350.9
  (drawn 351.35), last 0 right edge 516.3-516.9 (drawn 516.36), letter tops ~599.2-600.0 (drawn 600.6), bottoms
  ~631.7-634 (drawn 633.1); line 2 "REV8": E 636.6..669.1 (drawn 636.65..669.15), 8 right edge 487.1-489.3 (drawn
  488.5); the printed 8 rises 2.7 above the E (font). Stroke widths 5.5-7.5 (drawn 6.0).
- These spacing differences cause maskcheck's SILK+ 247 / 122 / 62 / 55 and WHITE 156 / 108 mil^2 in line 1. They are
  the original's letter spacing vs KiCad's uniform advance; the box rule is met. Only a split of the line into
  separate texts would move them (e.g. "PC" + "B50" + "70"); I would keep one text per line unless the user wants
  closer letters.

### D4 -- several prints are shorter than the class (worn ink); the centres fit

R24 measures 557.4..585.5 at the R and 2 (28.1 tall; drawn ink 555.3..588.0), with thinner strokes (4.5 vs 5-6
elsewhere); C4 ~28 (x 307..335, drawn 305.1..337.9), C6 ~28.7, C26 / C27 ~29.4 (x 9.7..39.1, drawn 8.6..40.1), U2
~29.3, FB2 ~29.9; FB1, L2, R2 and the board text E print ~31 (as the class). Centres within 0.5 everywhere (R24 y
-0.15, x -0.7). pcb4 shows R24 the same size as FB4 and L8 (`pcb4_r24row.jpg`): wear on this sample, not a
smaller class. No change.

### D5 -- U2 body outline width

Position and size fit (below). The printed line reads wider than w 5 + 0.5 spread: medians top 7.1 (6.7-7.6, 7
cuts), bottom 6.9 where intact, left 5.75, right 6.3. With the same threshold the designator strokes read ~0.5-1
above the survey's ~5.0, so most of this is threshold; the top side is ~1.3 wider than the left side. If the
outline is re-measured, w ~5.5-6 would fit better; no change needed at 1x. The outline's gaps on the photo
(bottom x 322-336 and 450-462, right y 108-128 and 198-210, top x 388-394, next to VL024 / VU016 / VU036 / VU003)
are wear: pcb4 shows the line continuous (`pcb4_u2bot.jpg`). The drawing is continuous: right.

## Checks found right

| Item | What I checked | Result |
|---|---|---|
| Designators present / hidden | 25 top labels on F.SilkS: U2 U3 U7 X1 L2 L5 L8 FB1 FB2 FB4 FB5 C1 C4 C6 C8 C9 C10 C13 C20 C21 C22 C26 C27 R2 R24; J1 on F.Fab only; P1 on B.SilkS. Overview, pcb4 front, maskcheck picture | all printed ones drawn, strings right (FB5 included), none hidden that is printed; no print near J1 / the tongue |
| Direction / mirroring | rot 0 for 17; rot 270 C13 C26 C27 (read top-to-bottom); rot 90 C1 C4 C9 C10 C22 (bottom-to-top); mirror false. Overlay crops: drawn glyphs lie on the printed ones | right |
| Class | h 27, t 4.5 (C21 t 4.14: KiCad cap at w 16.6) | as decided |
| Designator positions | ink boxes measured with edge profiles round every box (`edgebatch.py`, 9 profiles per side) then cuts at stems / glyph ends for each flagged side | all within ~1 of the drawn box (after the silk shift) except R2 (W2); flagged sides were vias, trace shine, ink blobs or the "1" glyph (below) |
| "1" glyphs | X1, C21, C13, FB1, C1: the printed 1 stem sits 4-5 from KiCad's (cell position, KiCad's base bar); boxes fit (X1 right 54.15 vs 53.75, C21 56.1 vs 55.75, FB1 219.4 vs 219.05); C1's 1 is mostly under a copper-coloured via disc and reaches ~2 past the box end | font shapes, no change |
| Board text | two lines, boxes and heights (D3) | right |
| U2 body outline | 4 sides, 30 cuts: centre lines top 88.1 (drawn 88.14), bottom 441.4 (441.52), left 147.1 (147.33), right 498.97 (499.03); 351.9 x 353.3 | right (width D5) |
| U2 pin-1 dot | circle fit d 13.3 at (162.0, 456.0); 8 cuts 11.0-16.1 | drawn d 12.45 at (161.82, 456.11): right |
| U7 pin-1 dot | circle fit d 20.5 at (274.87, 775.03) | drawn d 19.8 at (274.92, 775.07): right |
| Line below C13 | x centre 247.9-248.2 (drawn 248.06), width 5.9-6.4 (drawn 5.5), ends 573.6 / 596.9 (drawn 573.0 / 596.5) | right |
| Printed silk not drawn | maskcheck WHITE with cu 0 % and all thick blobs looked at | none (see maskcheck table) |
| P39 openings | C20.2, C21.1, C21.2, C9.1 (3 cuts per axis, `opencmp.py s 125`) | expansion x 2.8-2.9, y 3.15-3.3, mean 3.0 vs 3.0 |
| P36 | C22.1, C4.1, C4.2, C13.2, R24.2 | long side 2.05-2.95, short side 2.75-3.45, mean 2.7 vs 2.75 |
| P34 | FB1.1, FB1.2, FB2.1, FB2.2, FB5.1, FB5.2 | 2.15-3.8, mean 2.72 vs 2.9 |
| L2 / L5 | L2.2, L2.3, L2.6, L2.7, L5.6, L5.7 | short side mean 2.57, long side 2.97, mean 2.75 vs 2.7 |
| X1 | X1.1-X1.3 | x 2.6-2.65, y 3.1-3.4, mean 2.93 vs 3.0 |
| L8 | L8.1 | 2.6 / 3.6, mean 3.1 vs 3.0 |
| U3 | U3.2, U3.3, U3.6, U3.7; corner lands U3.1 / U3.8 / U3.4 / U3.5 along their outer sides | mean 2.8 vs 2.8; corners D1 |
| U7 | U7.1, U7.3, U7.6, U7.8 | short side 1.2-1.9, long side 1.8-2.6, mean 1.96 vs 2.0 |
| J1 | all 10 (centre cuts), circle fits on 3 | J1.1 2.65 vs 2.6; others fit except D2 |
| U2 balls | A1, A10, K1, K10, E5, C7, F2, J8, D9, H3 | d 18.5-20.8, mean ~19.7 vs 20.16 (-0.2 per side) |
| Trims, free | 18 places where the land opening reaches the trim circle but the copper stays outside it: C8.1/.2, C6.1/.2, C26.1/.2, C27.1/.2, C20.1, C9.1, C10.1, L5.3, U2.B6, U2.F5 (VU060), FB4.1, J1.3, J1.4, R24.1. Lines pad centre -> via centre, HSV classes every 0.5 (`hsvline.py`, sheets `trim\s1-s5.png`) | the photo stops every one round the via; edge 6.4-9.6 from the via centre (mean ~8.3) vs drawn 7.7-8.6 |
| Trims, land on the ring | U2.G5, U2.G3, U2.H9, U2.H7, U2.K5, J1.5, J1.7, J1.9, J1.10, L5.1, L8.2 (copper within 3.4-7.6 of the via centre); 18x crops `trim\zs.png` | photo trims them too; the edge sits 1-2 nearer the via than r 8.1 in the class profiles, but at 18x it lies on the ring's bright rim within ~1-1.5 of the drawn arc (J1.5 on it): no change |
| Trims at copper-coloured (defect) rings | R2.1/VL037, L2.5/VL023, C1.1/VL072, X1.4/VL001, X1.4/VL002, U2.C4/VU059, L2.4/VL038, FB5.1/.2/VL028, U3.4/VL048 | the silver ends 6.9-8.2 from the via (R2.1 6.9, L2.5 7.5, C1.1 8.15): the original opening was trimmed there too; the drawing matches |
| No trim needed | U2.E4/VU068, U2.J8/VU028, U2.A10/VU009, U2.G6/VU053, L5.7/L5.8/VU035, C22.1/VU064, X1.1/VL001, L8.1/VL067, U2.F5/VU061, U2.K5/VU054, U2.B6/VU048, U2.G3/VL004, U2.H9/VU027 | mask between opening and via on the photo, no trim drawn or the trim not reached: right. No place found where the photo trims and the drawing does not, or the reverse |
| P1 fingers B2-B11 | x cut at mid-height, y cut per finger | widths 16.1-17.3 (drawn 17.1); tops 886.6-887.2 (drawn 886.8), bottoms 943.3-943.9 (drawn 943.7) |
| Webs | 13 webs x 3 heights | 2.4-4.0 (drawn 2.6); S4/B12 1.4-2.7 (drawn 1.7); B1/S3 3.2 (drawn 1.7, each edge ~0.7 inside); B8/B9 web missing on the photo below y ~905 (no mask there; every other web present): mask defect, drawn web right |
| Long pads | B1 / B12 x 15.4-16.1 (drawn 16.3), tops 874.4-877.2 ragged (drawn 876.2), to the tip; S3 / S4 tops 875.0-875.4 (drawn 875.0), out over the sides and tip; mask strip below the short fingers | right |

## maskcheck (`maskcheck.py D F --png work\D\views\r7t\mc_F.png`, then `--box` per sixth of the side and the tongue)

547 WHITE, 20 OPEN+, 90 SILK+ blobs >= 15 mil^2. Every blob above ~40 mil^2 and every thick one looked at
(`mc_a..f.png`, `mcs\m1-m4.png`):

| Blobs | Class |
|---|---|
| WHITE along the board edge, notches, chamfer, tongue shoulders (284, 174, 165, 151, 150, 97, 56 ...) | photo edge |
| WHITE thin slivers along traces and pour edges (thick 2-3: most of the 547), incl. the long line at x ~50, y 341-393 (pour edge at x 50 on F.Cu) | shine along copper edges |
| WHITE on copper-coloured via discs / exposed copper: (324, 655) 164, (216, 392) 159, (490, 512) 126, (365, 644) 104, (318, 760) 92, (210, 141) 60, (248, 296) 48, (232, 307) 46, (187, 135) 50, (346, 617) 29 | mask defects of the delayered sample (tented by decision) |
| WHITE (294, 13) 201: heart-shaped mark at the top edge, copper-coloured, also on pcb4 | exposed copper after finishing (no finish): not drawn |
| WHITE (23, 473) 86, (153, 435) 51: pale patch / smear on the mask | stain |
| WHITE (118, 467) 38: web between FB5.1 and FB5.2 openings absent on 1Top (laminate continuous at y 460-472, a mask stub at y ~475); FB1 / FB2 / FB4 have 3-4 mil webs on the photo | probably a lost web (mask defect); drawn separate openings kept |
| WHITE (58, 626) 92: light teal band between the L8 openings | thin mask over copper read as white |
| WHITE inside text areas (423, 619) 156, (445, 619) 108, (470, 615) 78, (468, 690) 100, (54, 311) 131, (217, 683) 115 ... and SILK+ (459, 612) 247, (430, 609) 122, (210, 693) 125, (46, 390) 114, (131, 502) 109, (61, 542) 105, (49, 320) 91, (25, 266) 87, (237, 547) 87 ... | letter shapes / spacing of the original's font vs KiCad (D3, "1" glyphs), via rings in strokes |
| SILK+ (331, 441) 48, (457, 442) 41, (499, 112-124) 34-35, (499, 204) 35, (393, 88) 22 | U2 outline gaps on this sample (continuous on pcb4: D5) |
| SILK+ (404, 646) 60 | REV8's R mostly worn on 1Top |
| OPEN+ (581, 576) 163, (579, 521) 112, (590, 544) 35, (603, 508) 15 | J1.6 / J1.8 (D2) |
| OPEN+ (267, 586) 28, (266, 574) 24, (266, 546) 19 | U3.1 / U3.8 foot sides (D1) |
| OPEN+ small (10-20) at land edges (C9.2 / C10.2 / L5 left sides, X1 / C21 sides, FB1.1, FB2, U7, C13.1 / C4.1, P1 finger tips) | within the per-type scatter (< 2 mil thick) |
| WHITE at the finger feeds y 881-883 (cu 100 %) | shine on the feed traces above the openings |

## Short

- W1: the five open-via bulges are drawn r 8.5; the photo (and pcb4) opens only r ~5.6 round them -> d 11.2 mask
  circles on tented vias, or via mask expansion -2.3.
- W2: R2's designator 1.2 too high -> at y 462.25.
- D1: U3.1's top-left opening corner 1.5-2.5 too far out, because of the drawn copper foot (copper question).
- D2: J1.6 / J1.8 openings ~1.2 smaller per side (and ~+0.8 x), J1.3 / J1.5 reach 2-3 higher; type value fits the rest.
- D3: "PCB5070" letters B5 0 printed 4.6-7.3 right of KiCad's (spacing); line boxes fit.
- D4: several prints ~28-30 tall (worn); centres fit; class kept.
- D5: U2 outline prints ~6-7 wide (w 5 drawn), gaps are wear; position / size right.
- Right: all 25 designators present, strings, sides, directions; positions within ~1 except R2; the U2 outline, both
  pin-1 dots, the line below C13, the board text box; every land type's expansion within 0.5; every trim the photo
  shows is drawn and none extra; P1's finger openings, webs, tops / bottoms and long-pad runs.

## Orchestrator's decisions (2026-11-25)

- **W1 adopted:** the five open vias at their lands get openings smaller than the ring: `board.yaml mask_expansion`
  -2.3 (applies only to them; opening d ~11.2), was 0.6. The reviewer's 33 profiles away from the land (silver ends r
  5.1-6.6) and the pcb4 bumps (r 5-6) agree; circle fits at the vias are confused by the land's silver.
- **W2:** sent to d7t (re-measure R2, move it if confirmed).
- **The heart-shaped opening at the top edge (~297-306, 11-24)**: identical on the intact pcb4 sample, so a designed
  mask opening, not a defect: drawn (sent to d7t, GMT15).
- D1 (U3.1's corner): the U3 lands are on the step 8 list. D2 (J1 openings): type value kept (J1.6 / J1.8 are the GND
  lands with spokes; the rest fit). D3 (font spacing), D4 (wear), D5 (outline ink width, threshold): no change.
