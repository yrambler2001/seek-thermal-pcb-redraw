# S304_full step 7 (mask both faces, silk, Fab marks) -- review 1 (reviewer r4a304f, 2026-12-03)

Frozen build `--work r4a304f` (DRC as briefed: 232 items, 0 unconnected). Seen: the photos and the drawing only
(`view.py`, `items.py`, `maskcheck.py`, `measure.py`, readback geometry); no decision notes, no other reviews. All
positions are design coordinates (mil) unless "photo" is written. The fab's mask shifts are applied as decided
(B (-0.26, -2.09), F (0, -1.60)); "design = photo - shift". Crops: `work/S304_full/views/r4a304f/`.

Small measurement helpers (each only batches `measure.py`-style measurements at chosen points, or samples a blurred
colour channel round one feature): `landexp.py` (measure.py `rect --hint --dark --ch s --thr 120` per land, shift
removed per side), `tpcirc.py` (measure.py `circle --ch s --thr 120`), `rayfit.py` (measure.py `edges` along 36-60 rays
+ circle fit), `ringfit.py` / `discfit.py` (finish ring / disc on the sanded B.Cu, blurred r or r-b channel), `inkbox.py`
(printed ink box: grey >= 195 and S <= 120, opened by 1.5 mil, the blobs touching the drawn text; vias and drawn openings
masked out).

## Summary

| Class | F (sensor side) | B (component side) |
|---|---|---|
| wrong | 0 | 2 (W1 TP18 position, W2 H3's opening) |
| doubtful | 0 | 2 (D1 L1-L3 trace ends, D2 U2's openings) |
| ok | window, vias, TH1 / TH2, H1-H3, die lands | all other land types, holes, 16 designators, board text, pin-1 dot, Fab marks |

## Wrong

### W1 (B) TP18 is drawn 2.1 mil off its printed opening -- move the part to (483.66, 557.97)

- Drawn: TP18 (`TP_PourMask_D25.2`, GND, mask expansion 0) at (483.37, 555.83), land d 25.12. With the B shift the
  views show its opening at (483.11, 553.74); maskcheck `--box 455 530 512 585`: OPEN+ (482.0, 542.8) 21 mil^2 + WHITE
  (484.9, 565.9) 55 mil^2 (a crescent pair: the drawn opening sits ~2.1 above the print).
- Printed opening (B.Mask): S channel circle (483.37, 555.87) d 26.09 (rms 0.08, thr 120); grey (483.46, 555.88) d 25.17.
- Copper (B.Cu, the drafter's question): there is no land edge -- the copper is the continuous GND pour. What B.Cu
  shows is a faint finish disc (the nickel left where the opening exposed the copper): r channel (483.55..483.61,
  555.46..555.55) d 25.0 (rms 0.33-0.43), r-b (483.56, 556.12..556.23) d 25.1-25.3 (rms 0.2) -> **the same place as the
  print** (within ~0.2). That disc is the imprint of the printed (fab-shifted) opening, not separate copper artwork:
  H1's B.Cu finish ring (r-b, (487.83, 91.73) d 147.18, rms 0.41) coincides with H1's printed opening ((487.78, 91.77)
  d 147.67) and not with H1's hole ((488.1..488.4, 94.2..94.3)), i.e. it carries the full B shift.
- So TP18's land (= its mask-defined contact) is only known through the print; with the board's shift (TP1-TP17, the
  same round test-land family, print at (-0.23, -2.14) from their lands, 17 circle fits) the design centre is
  photo - shift = (483.63..483.72, 557.96..557.97).
- **Change**: TP18 (part, pad and its B.Fab label) at **(483.66, 557.97)** (the drafter's proposal (483.65, 557.99)
  agrees within 0.03). Size unchanged (25.12 vs printed 25.17). Nothing else is near (items.py box 455..512 x 530..585).

### W2 (B) H3's opening: printed larger and lower-right than drawn (crescent up to ~2-3 mil) -- draw it as its own circle

- Drawn: H3 pad (GND, land d 86.62, mask expansion 0) at (563.72, 541.18); on the views its opening is (563.46, 539.09)
  r 43.31. maskcheck `--box 510 485 620 600`: WHITE (590.2, 568.5), box x 555.0..608.8 y 534.0..585.2, 203 mil^2,
  thick 3.3 (a crescent along the lower right; visible on the whole-side picture `mc_B.png`).
- Printed opening (B.Mask, S channel, measure.py edges along 59 rays + circle fit): (564.53, 539.96) d 88.22 (rms 0.82,
  thr 120); thr 140: (564.59, 539.83) d 88.66. Single profiles: top 495.5 (mask -> a band of bare laminate, S 40-58 /
  V 73-91 like the laminate inside R1's opening, then gold from 498.9), bottom 584.3 (gold -> mask), left ~521.0,
  right ~607.5 (crops `h3_top/bot/left/right.png`). Drawn on the photo: top 495.8 (ok), bottom 582.4 (1.9 short),
  left 520.2, right 606.8. The B.Cu finish ring agrees: (564.49..565.13, 539.82..540.02) d 87.2-88.0.
- Unlike H1 (its printed opening sits on its hole moved by the full B shift: hole (488.12, 94.24), opening
  (487.78, 91.77), so expansion 0 at the land is right: measured 0.69), H3's opening prints only (+0.5, -1.2) from its
  hole (hole on B.Mask (563.93..564.18, 540.74..541.18), B.Cu (563.94, 541.38)) -- like P3's ~0.9 smaller shift.
- **Change**: add a filled **B.Mask circle, centre (564.85, 542.00), d 88.2** (= printed centre - B shift) to
  `mask_B`, and set **H3's pad mask expansion to -1.0** (its own opening d 84.6 then lies inside the circle: centre
  offset 1.40 + 42.31 < 44.1). The F side is unaffected (H3 lies inside the F window). If the orchestrator prefers
  P3's treatment (the part's own offset accepted, not drawn), the minimum is H3's expansion +0.8 (size); that leaves
  ~1.1 at the bottom and ~1.6 at the left.

## Doubtful (a rule question for the orchestrator; the change is ready if wanted)

### D1 (B) L1-L3: the openings stop ~0.5 past the trace ends (drawn 3.1) -- not centred on the lands

Measured (`landexp.py`, all 24 lands; per side, B shift removed):

| Side | Left column (pads 1-4, 12 lands) | Right column (pads 5-8, 12 lands) |
|---|---|---|
| long sides (top / bottom) | mean 2.90, median 3.04 (both columns) | |
| inner end (towards the other column) | 2.91 (2.82-3.01) | 2.31 (2.19-2.45) |
| outer end (the trace end) | 0.21 (-0.19..0.81) | 0.79 (0.70-1.10; L3.8 2.21, L1.7 -0.01) |

Inner + outer = 3.1 in both columns: the openings are 26.1 long, centred ~1.05 inward of the lands (+ ~0.3 in x on
top of the board's -0.26). With one expansion the drafter's 3.1 is the right value (it fits the 48 long sides, which
are 2.5x longer than the ends; 1.55, the ends' mean, would leave the long sides 1.4 short). The cost: every trace end
is drawn ~2.6 too long (maskcheck OPEN+ at x ~427.7 / 434.1 / 355.2 / 506.7, 4-18 mil^2, thick ~2.5; crop
`l2_mask.png`: the mask meets the copper at the trace ends). This conflicts with the decided "one expansion per type,
centred on the lands", so it is listed for a decision, not as a fix.
- **If wanted**: L-type openings as per-land B.Mask rectangles in the L footprint (footprint-local coordinates): land
  + **2.6 at the inner end, + 0.5 at the trace end, + 3.0 on the long sides**, with the pads' own mask expansion
  <= 0.5 so their openings stay inside. Example L2.3 (land x 357.19..380.19, y 291.90..301.15): opening
  x 356.69..382.79, y 288.90..304.15.

### D2 (B) U2's openings print 0.85-1.9 mil lower than the board's B shift (as P3's 0.9)

- Corner lands U2.1-U2.4 (`landexp.py`): x expansion 1.33 / 0.89 / 0.59 / 1.13 (mean 0.99, drawn 0.7: ok); opening
  centre - land centre y -0.84 / -1.83 / -1.13 / -1.21 (mean -1.25 vs the board's -2.09). Single S-channel profiles
  through the land centres: tops 64.39 / 63.78 / ~102.6 / ~102.6, bottoms 84.32 / 81.00 / 118.82 / 119.00 (drawn on the
  photo 63.12 / 63.12 / 101.27 / 101.27 and 81.67 / 81.67 / 119.82 / 119.82): within ~1.3 except U2.1's bottom (2.6).
- Thermal diamond U2.5: printed y 77.89..108.76, x 583.25..614.43 (profiles through its centre) = its land
  (78.07..109.05) with expansion ~0, offset -0.2; drawn on the photo 75.28..107.66 -> the top corner is 2.6 high, the
  bottom 1.1 (maskcheck OPEN+ (593.9, 81.3) 29.7 mil^2, thick 2.5; crops `u2_mask.png`, `u2_bot.png`).
- Same kind as P3's accepted offset (P3 measured here: opening centre - land y -1.19 mean, 28 lands). Faint at 1x.
- Options: (a) accept as P3's (a known difference of the part's artwork; my suggestion); (b) if drawn: U2.5's opening
  as a B.Mask diamond of its land's size (diagonal 30.97) centred at **(599.10, 95.42)** (= printed centre (598.84,
  93.33) - B shift), U2.5's own expansion -2; the corner lands' 0.85 left as is.

## OK (checked, found right)

### F side (sensor side) -- photo F.Mask = F.Cu
- **Window** (one filled poly): every side measured with `measure.py edgeline` (photo; horizontal sides + 1.6 for the
  design) against the drawn line:

  | Side (drawn) | Photo edge | Off |
  |---|---|---|
  | x 276.73, y 0..104 (to the outline) | x 277.07 (15 pts, rms 0.13) | 0.34 |
  | chamfer (276.73, 104.16)-(263.96, 116.93) | through (270.72, 109.01 photo) | 0.31 |
  | x 263.96, y 117..409 | x 263.38 (28 pts, rms 0.68) | 0.58 |
  | chamfer (263.96, 409.05)-(275.91, 421.0) | through (269.43, 413.74 photo) | 0.58 |
  | **die-window bottom y 421.0** (photo 419.4; brief point 3) | **y 419.38 photo = 420.98** (18 pts, rms 0.16, x 300..385) | 0.02 |
  | diagonal (391.27, 421.0)-(430.79, 460.53) | through (411.17, 438.96 photo) | 0.25 |
  | x 430.79, y 460..646 (to the outline) | x 431.24 (30 pts, rms 0.21) | 0.45 |
  | x 568.30, y 0..174 (to the outline) | x 567.86 (29 pts) | 0.44 |
  | chamfer (568.3, 173.64)-(513.95, 228.0) | through (540.60, 198.12 photo) | 1.15 (mask further into the window) |
  | x 513.95, y 228..427 | x 513.26 (29 pts, rms 0.05) | 0.69 |
  | chamfer (513.95, 427.16)-(534.53, 447.75) | through (523.15, 436.46 photo) | 1.20 (mask further into the window) |
  | y 447.75, x 534..733 | y 446.73 photo = 448.33 | 0.58 |

  The die-window bottom is at 421.0 as drawn (the survey's ~425-428 is not on the photo: crops `fw_diag.png`,
  `fw_dieBL.png`); its run to the outline (diagonal, x 430.79 down to the outline) fits. The right mask block is printed
  0.4-1.2 larger on all its window sides (the two chamfers just over 1 mil): faint at 1x, not listed as wrong. If
  wanted (optional): the chamfers 1.2 towards the window, ends kept on their sides: (568.3, 173.64)-(513.95, 228.0)
  -> (568.3, 171.95)-(513.95, 226.30), and (513.95, 427.16)-(534.53, 447.75) -> (513.95, 428.86)-(532.84, 447.75).
- Runs to the outline: top (x 276.7..568.3) and the bottom / right / bottom-right corner along the outline: the olive
  edge band runs out to the photo's edge (crops `fw_top.png`, `fw_bottom.png`, `fw_right.png`, `fw_brc.png`); the OPEN+
  slivers at (510-543, 641), (711.1, 608.4), (728.4, 557.6) / (728.7, 575.2) are the board's side wall at the edge.
- Outside the window: the WHITE strips along the left / top-left / right (x > 726) / bottom-left edges are the bare
  routing strip (decided: not drawn; right strip x 726.5..733, S 160-190 mask up to it); the other WHITE blobs follow
  copper edges (reflections; cu 45-75 %). OPEN+ inside the die (491.9, 247.7), (312.x, 200-250) etc.: the die is on the
  photo (not judged); OPEN+ (266.6, 193.9) / (265.6, 169.9) is the olive laminate between the mask edge (x ~264) and
  the bond lands, open on the photo (crop `fw_left_top.png`).
- 6 vias, H1, H2's and H3's F openings, the 23 bond lands (expansion 0): all inside the window and open on the photo; no
  masked islands in the window.
- TH2 / TH1 F openings (expansion 3.1): the dark ring's outer edge sits on the drawn circles (crops `th2_F.png`,
  `th1_F.png`). No F silk drawn, none printed.

### B side -- land openings (both sides of each land, B shift removed)
- **TP1-TP17** (drawn 3.09): circle fits d 24.08-25.46 -> expansion mean 3.23 (sd 0.20, median 3.25); centres (-0.23,
  -2.14) from the lands (= the board's shift). ok.
- **0402** (C1-C7, C9, C3, R1, R5; drawn 3.1): 22 lands, spoiled sides (traces, the GND pour reliefs on the left
  column's pad 2, C3's crowding) give a large spread; the clean lands (C7.1, C1.1, R1.1, R1.2, C2.1, C9.1, R5.1, R5.2)
  x 2.52-3.11, y 3.04-3.19 -> ~2.95. ok (crops `c1_mask.png`, `r1_mask.png`).
- **R2** (drawn 3.1): clean lands R2.1-R2.5 x 2.68-3.54, y 3.02-3.62, medians 3.02 / 3.31. ok.
- **L1-L3** long sides 2.90 / 3.04 (mean / median): ok; trace ends: D1.
- **P3** (drawn 2.6): long sides 2.61 (median, 28 lands, sd 0.25) ok; ends 3.4 on the clean lands (0.8 more than drawn:
  within the tolerance, the long sides rightly win); the ~0.9 lower print as briefed (measured -1.19).
- **U2** (drawn 0.7): x 0.99: ok; vertical offset D2.
- **H1** B (expansion 0, the gold opening): printed (487.78, 91.77) d 147.67 (59 rays, rms 0.13) = land + shift,
  expansion 0.69. ok (crop `h1_B.png`). **H2** B (3.1): printed d 85.17 -> 2.42, centre within 0.4. ok. **TH2** /
  **TH1** B (3.1): printed d 67.04 / 67.36 -> 3.16 / 3.32, centres within 0.4. ok.
- Other B WHITE / OPEN+ blobs looked at: the BR corner smear (687, 600) and (593.8, 629.5) are worn mask / residue;
  (89.1, 446.3) is a scrape (mask intact on the parts-on photo B.Mask@NoEpoxy, crop `b_w89_ne.png`); the rest follow
  copper edges or are the fab marks (on B.Fab, decided) or the board text's glyph shapes (below). Vias tented (decided).

### B side -- silk
- **16 designators** (C1-C7, C9, C3, R1, R2, R5, U2, P3, L1-L3), rot 90 mirrored, h 12.08 / thick 3.02: every string
  read on the crops (`des_*.png`) and matches; nothing printed is missing, nothing extra; TP1-TP18 / U3 / H1-H3 / TH1 /
  TH2 hidden and unprinted. Ink boxes (`inkbox.py`), drawn vs printed: character height (x extent) 15.10 vs 15.1-15.7
  everywhere it is not cut by a via; string ends within ~0.6 (C9 26.45..49.75 vs 26.35..49.75; U2 130.69..154.23 vs
  131.39..154.59; P3 204.44..226.34 vs 204.25..225.94; R1 129.75..150.54 vs 129.55..150.75; C5 358.55..382.05 vs
  358.35..382.35; C2 323.15..346.15 vs 322.95..346.55; L1 219.29..238.17 vs 219.19..237.69; R2 440.85..463.65 vs
  440.65..463.55). L2 / L3 ends 1.2-1.3 "longer" printed only because the last glyph touches a trace reflection
  (crops: the ink ends at 317.5 / 395.0, drawn 316.98 / 394.94). The left-column C's and C1 / C4 x0 are cut by the via
  under their "C". KiCad's "1" base bar (C1, R1) and the "4" tail are font differences.
- **C3** (brief point 4): the printed "C" is clipped round V009 (684, 133); the visible part (the arms, y 136-143.5)
  and the "3" (ends 156.25 printed vs 155.65 drawn) sit on the drawn text; its drawn length 23.1 matches the other "Cn"
  strings (22.99-23.5). The drawn start is right; the clip is the fab's.
- **Board text**: "PCB2436" (x 213.85..256.15 / y 233.15..457.74 drawn vs 214.75..256.95 / 233.05..458.15 printed),
  "REV" (262.15..302.85 / 270.31..377.90 vs 261.95..303.05 / 270.21..377.91), "3" (262.15..302.85 / 394.30..420.61 vs
  261.95..303.65 / 393.30..420.80): within ~1 everywhere; the gap REV-3 15.4 as printed. The SILK+ / WHITE inside the
  text (largest (235.7, 304.3) 186 mil^2) are glyph-shape differences of the original font (crop `silk_text.png`).
- **U2 pin-1 dot** (577, 63.2) d 10.1, trimmed at x 579.78: printed top ~58.3, bottom ~68.5, left ~572.2 (crop
  `u2dot.png`); its right side merges with a via's cream disc. ok.
- Silk kept off the openings: no drawn designator touches a drawn opening.

### Fab marks (B.Fab)
UL logo, "JK", "1", "94V-0", "1320" and the triangle: each drawn shape lies on its print within ~1 mil (crop
`fab_marks.png`, overlay B.Fab). ok.

### DRC
solder_mask_bridge (199, all from the F window): the window is as the photo shows (table above). via_dangling V057 and
the text_height / text_thickness items: step 8, as briefed.
