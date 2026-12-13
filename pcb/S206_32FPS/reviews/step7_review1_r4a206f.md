# S206_full step 7 review 1 (reviewer r4a206f): solder mask of both faces, silkscreen, Fab marks

Frozen build `--work r4a206f` (DRC as the brief: 4 via_dangling, 199 solder_mask_bridge from the F window, 14 + 14 text
size items from the added designators). Photos: F.Mask (= the F.Cu photo), F.Mask@Unmasked (the corner), B.Mask,
B.Mask@Parts, B.Cu. Fab shifts as frame.yaml: F mask (0, 0), B mask (-0.60, -0.10), silk 0.

How the openings were measured (B and the TH holes): profiles across each opening edge on the mask photo (HSV,
0.125-mil steps, 3 parallel lines). Going outward from a land: the bright finish, then a dark bare-laminate band
(h 76-90, S 50-146, V 90-160), then a thin light rim (the mask's edge), then the mask (S >= 150). "Rim" below is the
centre of that light rim; numbers are distances from the drawn land edge and are given as the mean of opposite sides
(the fab shift cancels there). On C1.1 at 25x the drawn openings (moved by the fab shift) run along the rim's inner
side, ~0.45 inside the rim centre: that is the drafter's edge rule and it is used below as "the board's convention".

Crops: `work/S206_full/views/r4a206f/` (named below). Helper scripts: the session scratchpad, folder r4a206f.

## Summary

| class | F | B | both |
|---|---|---|---|
| wrong | - | - | 1 (W1) |
| doubtful | 1 (D1) | 2 (D2, D3) | - |

The drafter's four doubts: **R2 comb ok as drawn (four openings)**, **U2 negative ok**, **F window ok**, **silk ok**
(with D3 on the string). The default 2.6 fits the 0402 lands; the long lands' ends are 1-1.6 mil longer on the photo
than one expansion can give (D2, for the orchestrator).

## Wrong

### W1 -- TH1 / TH2: the mask openings are ~3 mil larger than the pads, on both faces (drawn: expansion 0)

- Place: TH2 (117.92, 239.36), TH1 (78.73, 553.76); F.Mask and B.Mask.
- Photo: on both faces the finish annulus (d ~60.5, = the pad) is ringed by a dark bare-laminate band and then the
  mask's light rim, exactly like every positive-expansion land on B (and unlike H1-H3, whose annulus ends straight at
  masked copper). Crops `B_TH2.png`, `B_TH1.png`, `F_TH2.png`, `F_TH1.png`.
- Measured (radial profiles, 36 rays, circle fits):

  | | finish d | rim d (centre) | mask-colour edge d |
  |---|---|---|---|
  | B TH2 | 59.71 | 66.33 (117.03, 238.84) | 68.98 |
  | B TH1 | 59.95 | 67.76 (77.87, 553.75) | 68.52 |
  | F TH2 | 60.73 | 67.50 (115.80, 239.24) | 68.39 |
  | F TH1 | 60.73 | 66.82 (77.07, 553.57) | 68.10 |

  Mean rim d 67.1 -> expansion 3.3 to the rim centre; with the board's convention (edge ~0.45 inside the rim centre,
  as the 0402 lands are drawn) **~2.9**. The band is 1.4 mil wide on the right and 5.6 on the left of the F openings
  (see D1).
- Drawing: TH1 / TH2 (`MH_PTH_41_61`) mask expansion 0: the openings are the 60.5 pads.
- Change: `MH_PTH_41_61` mask expansion **0 -> 2.9** (opening d 66.3, both faces). (2.6, the board default, would also
  be within 0.3.)

## Doubtful

### D1 -- F: the fab's F mask shift is measurable on TH1 / TH2: (-1.87, -0.14), not 0 (moves the window's design position)

- frame.yaml records F mask shift 0 ("not measurable: no isolated land opening on F but TH1 / TH2, whose openings
  coincide with the rings"). They do not coincide (W1): the F opening rims are centred (-2.07, -0.12) (TH2) and
  (-1.66, -0.16) (TH1) from the pads, whose finish annuli sit on the drawn pads within 0.05. The same method on B gives
  (-0.89, -0.52) / (-0.86, -0.01) against frame.yaml's B (-0.60, -0.10) (0402s ~-1.0 in x): it reads B's shift within
  ~0.3, so the F number looks real.
- Consequence: the window GMT01 was drawn at the photo's edges with shift 0 (all its inner sides measure within 0.35,
  below). If F's shift is recorded, the window's design position is the photo's + (1.87, 0.14), i.e. its inner sides
  move 1.87 mil right. Not visible at 1x in view.py (it applies the shift); it changes the window-to-copper relation in
  the design file.
- Recommended (orchestrator): record `fab_shift F.Mask mask: [-1.87, -0.14]` and move GMT01: every inner point
  + (1.87, 0.14); the top-edge points keep y 0 (x + 1.87: (270.30, 0) -> (272.17, 0), (560.36, 0) -> (562.23, 0)); the
  right-edge start (728.51, 450.70) -> (728.51, 450.84); the arc and the bottom-edge points unchanged except the
  bottom-left corner (424.63, 646.73) -> (426.50, 646.73). With W1 the TH openings then sit on the photo too. If not
  adopted: W1 still holds (the TH openings then show ~1.9 mil left of the drawn ones in view.py).

### D2 -- B: the long lands' openings are longer than land + one expansion (P3, J1 contacts; R arrays less)

Measured (rim centre, from the drawn land edge, mean of opposite sides):

| type (drawn exp) | narrow sides (y) | ends (x) | lands |
|---|---|---|---|
| 0402 19 x 19 (2.6) | 3.12 (2.62-3.50) | 3.03 (2.69-3.31) | 12 + 12 |
| R arrays (2.6) | 3.07 (2.88-3.25) | 3.78 (3.62-4.03; the photo lands ~0.25 longer per end) | 12 / 9 |
| J1 contacts (2.0) | 2.04 (1.62-2.12) | 3.41-3.62 | 11 / 4 |
| J1 tabs (2.8) | 3.31 / 2.69 | 2.69 / 3.69 | 2 |
| P3 (2.1) | 1.86 (1.59-2.06) | 3.6-3.8 | 23 / 4 |

By eye (crops `B_P3_ov.png`, `B_J1_ov.png`, `B_R3_ov.png`): P3.7's rims at x 663.0 / 707.0 against the drawn 664.2 /
705.9 (1.1 per end), its sides within 0.35 (the drawn sides 0.3 outside the rim); J1.6's left end rim 487.3 against
the drawn 489.6 (2.3), right end 0.3-0.5; R3's ends 0.6-0.9 per end, sides 0.35.

So in the board's convention the narrow sides fit (P3 drawn ~0.7 wide, J1 ~0.4, R arrays exact) and the ends are short
by ~1.15 (P3), ~1.05 (J1 contacts), ~0.5-0.75 (R arrays). One KiCad expansion per type (the decided method) cannot take
both: a larger value would widen the narrow sides by as much as it lengthens the ends.
- Recommended: **keep** (the narrow sides set the mask webs between lands, which read right at 1x; the ends differ by
  ~1 mil).
- Option, if the ends should be faithful: P3 and J1 contacts `mask_pads: null` + one B.Mask rectangle per land, ends
  at land end + 3.3 (P3: x 569.06-613.21 left column, 663.55-707.70 right column) / + 3.05 (J1: x 489.0-533.5), sides at
  land edge + 1.45 (P3: land y +- 5.08) / + 1.6 (J1: land y +- 6.95).

### D3 -- B: the board text may read "REV 3" (with a space), not "REV3"

- Printed glyph boxes (white ink, S <= 45 / V >= 246): R 263.0-299.9, E 300.9-334.0, V 334.0-366.5, 3 385.4-412.4 (all
  x 229.9-272.0). The gap V -> 3 is **18.9 mil**; every other gap in both lines is 0-3.1 (PCB2433: 2.1, 2.4, 3.1, 0,
  0.9, 1.7; R-E 1.0, E-V 0). The "3" is complete (27.0 long, as the other two printed 3s: 27.75 / 26.9), so the gap is
  not clipping at V033 / V034. The sister S304_full prints the same line with the same gap, read "PCB2436 REV 3" by the
  G4 survey (SENSORS.md; S304_half "REV 3" too). This board's SENSORS.md entry has "REV3".
- Drawing: "REV3" (the drafter notes the gap as KiCad's even spacing).
- If the string is "REV 3": text "REV 3" with w re-fitted so the line keeps its printed length 149.4 (about 32.3 if
  KiCad's space advances like the other glyphs: (5-1) x 0.952 w + 0.571 w + 8.0 = 149.4; check on a draw); its "3" then
  falls on the printed 3. A string decision for the orchestrator / the user.

## The drafter's points

1. **R2's +2V8 comb: four separate land openings -- ok.** B.Mask (`B_R2L_none.png`, `B_R2L_ov.png`): each left-column
   land has its own opening with a light rim on all four sides; between the openings 5.6-5.8 mil of mask: teal webs on
   both sides of each neck, the necks olive (masked copper, the same colour as the masked trace at x 48-53). A strip
   opening would show the necks bare and dark laminate where the webs are. The drawn openings sit on the rims (left
   rim 19.5 vs 20.0 drawn, right 43.5 vs 43.0; R2.4 bottom / R2.3 top 375.5 / 381.3 vs 375.46 / 381.07). No change.
2. **Land expansions.** 0402 2.6: ok (rim centre x 3.03 / y 3.12, the drawn edge on the rim's inner side, C1.1 at 25x
   `B_C1_1_z25.png`). R arrays / J1 / P3: see D2. **U2 negative: ok** (`B_U2_none.png`, `B_U2_ll_z40.png`,
   `BCu_U2_ov.png`): outside the copper edge there is no bare-laminate band (every positive opening has one), only the
   masked-copper edge highlight (+0.7) and then mask; the finish stops inside the copper: corner lands 1.6-1.85 (U2.2 x
   1.68 / y 1.6, U2.3 1.73 / 1.7, U2.4 1.85 / 1.8; U2.1 2.15-2.65), centre pad 2.55 (finish 16.05-17.4 across a 21.9
   side); the band between is pale masked copper; the sanded B.Cu shows the exposed (textured) area inside the drawn
   openings. -1.6 / -2.1 are within 0.3 / 0.45. TH: W1. H1-H3 0: ok (the annulus is the opening; finish d 146.7 / 83.5
   vs pads 147.0 / 84.1).
3. **F window GMT01: ok.** `measure.py edgeline F.Mask` on every inner side (photo minus drawn): x 270.3 side +0.14 (15
   points, rms 0.06), the H2 bulge x 253.43 +0.20 and its diagonals 0.02 / 0.01, x 269.9 +0.35 (y 190-215) / +0.01 (y
   222-390, the bond cavity), the lower-left diagonal 0.02, y 416.62 +0.05, the diagonal to (424.63, 434.72) 0.13,
   x 424.63 -0.02, y 450.70 +0.09, its diagonal 0.01, x 514.79 -0.12, the upper-right diagonal 0.00, x 560.36 -0.01.
   The pull-back band is bare laminate (h 58, S 65, V 159) where the window crosses it and teal mask (h 79, S 186)
   beside it: its ends at x 270.4 / 560.4 (top), y 450.8 (right) and x 424.5 (bottom) as drawn (`F_topleft_band.png`,
   `F_topright_band.png`, `F_right_band_top.png`, `F_bottom_band_left.png`); at the bottom-right corner the unmasked
   photo shows the bare band out to the board edge along the arc (`FU_arc.png`). The bond cavity inside is bare
   laminate (h 47-66, S 43-77), not a mask island. The 7 vias inside (V001, V032, V039, V047, V053, V059, V060) are
   open with it. (Position subject to D1.)
4. **Silk: ok** (string: D3).
   - "PCB2433" / "REV3", rot 90 mirrored, h 33.2 / thick 8.0: drawn ink 41.2 tall vs printed 41.3 (9 glyphs 40.25-42.4);
     line boxes PCB2433 y 226.54-449.52 vs printed 226.25-448.5, x 184.12-225.32 vs 184.4-225.75; REV3 y 263.11-412.46
     vs 263.0-412.38, x 229.92-271.12 vs 229.88-272.0. Single glyphs differ up to ~8 mil inside the lines (KiCad's font;
     maskcheck's WHITE / SILK+ blobs up to 194 mil^2 at the text are these): decided. Kept 15-18 mil off openings.
   - Bar beside P3 (w 5.55, x 710.98, y 167.18-465.40): printed ink y 164.25-467.88 (drawn with caps 164.4-468.2),
     width 5.6-6.6 (6 Otsu cuts, mean 6.1 -> 5.55 drawn = ink - 0.5), centre x 711.2-711.4: ok; 1.7 off P3's openings.
   - Dot (570.0, 61.9) d 9.0: printed ink x 566.0-575.1 (centre 570.6), y 56.5-67.25 incl. a smear upward: ok, as U2's
     pin-1 dot next to U2.1's corner.
   - H1's opening off in y: measured 1.45 (top edge 23.5 vs 24.4 drawn + shift, bottom 169.5 vs 171.4, d 146.0); H3
     (-0.66, -1.03) beyond the shift. Agree to leave (a hole annulus; the lands nearby read -0.2 in y).

## Checked and found right

- **Added designators** (B.SilkS [13.0, 12.5] / 3.1, mirrored; 14 parts: C1-C7, C9, C3, U2, R2, R3, R5, J1, P3): each next
  to its part, all on mask; clearances (design) to openings 2.18-16.9, to other silk >= 11.7, to the fab marks >= 18.5;
  none on printed silk or a fab mark (`B_caplabels_fill.png`, `B_labels_NE.png`, `B_labels_mid.png`). U3, TH1, TH2, H1-H3
  references on F.Fab: no print on either photo, nothing printed there.
- **No missed print on B**: a scan of all white ink (S <= 40, V >= 248) outside the drawn openings / silk / fab marks
  finds only thin copper-edge highlights (<= 15 mil^2). F has no silk; the white fleck at (190, 12) on F is an
  irregular chip / debris in the mask, not print (`F_white_190_12.png`).
- **Fab marks on B.Fab** (UL outline, JK1, triangle, 94V-0, 0820): each on its printed ink (`B_fab_ov.png`; ink boxes
  e.g. UL 355.5-399.5 / 388.75-453.4 vs drawn 355.1-399.6 / 389.5-454.0, triangle 363.0-397.5 / 569.6-604.9 vs
  363.75-397.2 / 570.05-604.25).
- **B vias** tented (olive / yellow rings, dark holes); F vias outside the window tented (the small light ring at the
  hole is the tent edge, e.g. V019 `F_V019.png`).
- **B openings**: H1, H2 (oval), H3 on their annuli (`B_H1.png`, `B_H2.png`, `B_H3.png`); J1's two tabs; C3 / C9 / R5;
  no missing or extra opening anywhere on B.
- **DRC**: the 199 solder_mask_bridge items come from the F window, which is as the photo shows (step 8 decides them).

## Notes (not findings)

- maskcheck B: the OPEN+ rims along every land opening (e.g. P3.19 206 mil^2, thick 3.5) are the dark bare-laminate band
  inside the openings, which B's colour classes (hlam 90) count as mask (it reads h 76-90, S 50-146, V 90-160). A dark
  class for B (about h <= 92, S <= 150, V <= 165) would let maskcheck see the openings' true extent in step 8 / 9. The
  large WHITE blobs at x 355-435, y 365-610 are the fab marks (B.Fab, not compared).
- WHITE (137.4, 305.4), 52 mil^2: an irregular white patch on C1.2's neck to the GND strip at x 134.5, merging into
  C1.2's opening without a rim (`B_white_137_305.png`, `B_137_305_z45.png`): a mask void with solder on it (the
  other rows' necks are masked), not a designed opening: not drawn, right.
- Optional, not a finding: the C2, C4, C6 labels sit over V027 / V040 / V048 (C4 and C6 cover ~18 of the 28 mil^2 of the
  via hole, C2 ~10, in its glyph gap); the column is too narrow to clear them. Moving C4 to y 407.1 and C6 to y 478.1
  (the via in the glyph gap, as C2; 5-7 mil from the neighbouring labels, still beside C4.1 / C6.1) would keep the holes
  off the glyphs. R2's label touches V026's ring (31 mil^2), clear of the hole.
