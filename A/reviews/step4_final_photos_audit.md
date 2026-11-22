# Step 4 audit: final repaired photos vs preview photos (board A)

Auditor id `audit`, 2026-11-22. Inputs: `LAYER` (final set) and `LAYER@preview` (older set, same registration).
I did not open `A/netlist/` or the other reviews, and I did not run `draw.py` or git.

## Method

- For each changed box: `view.py` crops of `LAYER@preview` and `LAYER` (overlay `LAYER,Edge.Cuts`, `--labels`) plus
  bare crops (`--overlay none`). A helper (`<scratchpad>\audit\cmp.py`) puts four panels side by side:
  preview | final | final with the pixel difference coloured (red = final darker by > 15 grey levels, green =
  lighter) | copper / laminate class change (both crops blurred by 0.5 mil and thresholded at one common Otsu
  level; orange = copper gained, magenta = copper lost). Images: `work\A\views\audit\<name>_cmp.png`.
- Numbers come from `measure.py` (`edges`, `width`, `rect --hint`, `circle`, `level`) run on both sets.
  `<scratchpad>\audit\radial.py` runs `measure.py edges` along a list of segments or along rays from a centre
  (board corner arc centre or a via); `apfit.py` takes the anti-pad edge on 36 rays from `measure.py edges`
  and fits a circle. Board-edge distances are measured to x = 645, y = 0 / 725 or to the r 80 corner arcs
  (centres (80, 80), (565, 80)).
- A whole-photo difference check (|final - preview| > 15, grouped) found exactly the listed regions and nothing
  else on F.Cu, B.Cu, In4, In3 and In1.
- The class-change panel is a thresholded map used only to *locate* where copper / laminate may have changed
  between the two photos. All connectivity statements below come from looking at the crops and from
  `measure.py` at chosen spots (gap edges, neck / spoke widths, anti-pad rays), not from any region extraction
  (DRAFTING "Readers: visual reading only").

Overall: in 17 of the 20 boxes the change is **grain only** (re-textured copper; two of them also show a
slightly darker small spot): the local mean brightness (1-mil blur) changes by at most 15 grey levels and the
mean over the box by less than 1. Three boxes hold **real dark stains** on the final photo (In3 top-left,
In1 at VU047, In1 at VL040; local mean -59, -33, -20). **No copper / laminate
boundary moved by more than 0.3 mil in any box, nothing was connected or cut, and the board-edge pull-back is
the same on both sets.**

---

## F.Cu (58,49)-(74,73) darker, and (57,73)-(61,78) darker (faint) -- `FCu_A_cmp.png`

- **What changed**: re-textured grain inside the top copper pour above C8.1 (darker and lighter specks in equal
  amounts, 27 / 34 mil^2 at > 15; local mean change within +-10). The faint box is one 1-mil speck at
  (58.5, 76) on the laminate gap edge just above the C8.1 land's top-left corner. The final shows the same pour,
  the same two laminate gaps beside C8.1 and the same copper neck from the pour down into C8.1.
- **Drawn items within 10 mil**: C8.1 (64.81, 86.5), 19 x 19 (top 77.0, right 74.31, bottom 96.0).
- **Numbers** (preview / final):
  - C8.1 `rect --hint 19,19`: top 76.861 / 76.873, right 74.036 / 74.036, bottom 95.790 / 95.790 (left side
    runs into copper on both sets: 49.006 / 49.007).
  - Neck into C8.1, `width` at (66, 72) angle 0: edges 61.305-67.341 / 61.306-67.337 -> 6.04 / 6.03.
  - `edges` x = 59, y 70-82 (faint speck): 74.855, 75.249, 77.213 / 74.888, 75.186, 77.234.
  - Top-left pour arc, rays from (80, 80) at 235-265 deg: r 63.29, 61.87, 60.38, 61.18 on both.
- **Connectivity**: unchanged (C8.1 joined to the pour by the 6.0 mil neck on both sets).
- **Consequence**: none.

## B.Cu (51,38)-(110,82) lighter -- `BCu1_cmp.png`, `BCu1z_cmp.png`

- **What changed**: grain inside the bottom pour (88 mil^2 darker / 125 mil^2 lighter specks; local mean
  -10..+14). At 22x zoom the preview patch looks slightly smoothed and the final shows normal grinding grain.
  All of it is copper on both sets.
- **Drawn items within 10 mil**: VU012 (45, 86.5), VU013 (123.3, 86.3) just outside, C8 pads (F.Cu only).
- **Numbers** (preview / final):
  - VU012 `circle`: hole d 7.07 / 7.08, ring edge d 17.22 / 17.22, relief gap outer edge d 34.58 / 34.59
    (drawn ring 16.5, drill 6.3).
  - VU013 relief outer edge, `edges` y = 78 / 82 / 86.5: x 110.30 / 108.55 / 108.03 on both.
  - Top-left pour arc, rays from (80, 80) at 225-285 deg: r 64.14, 63.96, 62.74, 61.00, 61.44, 63.43, 66.00 on
    both (pull-back 14-19).
- **Connectivity**: unchanged.
- **Consequence**: none.

## B.Cu (520,683)-(571,706) darker -- `BCu2_cmp.png`

- **What changed**: grain in the bottom-edge pour strip below U1 (25 / 36 mil^2 specks, local mean +-8).
- **Drawn items within 10 mil**: U1.4 (528.04, 673.27) and U1.3 (553.64, 673.27), 12.5 x 17.5 (bottom
  682.02); courtyards only otherwise.
- **Numbers** (preview / final):
  - Strip top edge (`edges` vertical lines y 682-712): x 525: 689.530 / 689.543; 535: 693.227 / 693.240;
    545: 693.311 / 693.318; 555: 689.950 / 689.966; 560: 689.235 / 689.258; 564: 686.914 / 686.982;
    566: 685.705 / 685.867 (largest shift, 0.16); 568: 685.661 / 685.708.
  - Strip bottom edge: 708.17-708.86 on both, identical to 0.01 -> pull-back from y 725: 16.1-16.8 on both.
  - U1.4 `rect --hint 12.5,17.5`: bottom 681.690 / 681.689; U1.3: bottom 681.855 / 681.840.
- **Connectivity**: unchanged.
- **Consequence**: none.

## B.Cu (58,75)-(70,98) darker -- `BCu3_cmp.png`

- **What changed**: grain specks at the right-hand tips of the two relief gaps of VU012 (around (62-65, 80-86)
  and (63, 93-95)); local mean -7..+4.
- **Drawn items within 10 mil**: C8.1 (F.Cu), VU012 just outside the margin (ring at x <= 53.25).
- **Numbers** (preview / final):
  - Upper gap, `edges` y = 81: 51.187 -> 61.387 / 51.187 -> 61.403. Lower gap, y = 92: 50.819 -> 61.349 /
    50.819 -> 61.369.
  - VU012 spoke to the right, `width` at (58, 86.5) angle 90: 82.676-89.796 / 82.676-89.778 -> 7.12 / 7.10.
- **Connectivity**: VU012 joined to the B.Cu pour by the right-hand spoke on both sets.
- **Consequence**: none.

## B.Cu (46,66)-(51,72) darker (faint) -- `BCu4_cmp.png`

- **What changed**: 0.1 mil^2 above 15 grey levels: one sub-mil dark speck at (47.7-48.0, 70) on the copper just
  left of the upper VU012 relief gap's tip.
- **Drawn items**: none within 10 mil.
- **Numbers**: gap top edge `edges` x = 49 / 51: 70.12 / 70.09 (preview), 70.11 / 70.08 (final); y = 72: gap
  48.04-54.88 / 48.02-54.92.
- **Consequence**: none.

## In4.Cu (550,71)-(577,96) darker -- `In4_1_cmp.png`

- **What changed**: grain in the In4 plane between the VU009 and VU018 anti-pads (36 / 33 mil^2 specks, local
  mean -11..+8). Plane on both sets.
- **Drawn items within 10 mil**: VU009 (585.3, 64.6); VU018 (533.1, 97.2) just outside.
- **Numbers**: VU009 `circle`: anti-pad r 13.535 / 13.537 (d 27.07 on both), centre (585.40, 64.69) on both.
  Its anti-pad edge is >= 2.5 mil from the nearest changed pixel.
- **Connectivity**: VU009 isolated by its anti-pad on both sets.
- **Consequence**: none.

## In3.Cu (57,17)-(101,49) darker -- `In3_1_cmp.png` (the largest change)

- **What changed**: the final photo has a **brownish dark smear inside the top-left In3 pour**, an elongated
  band about 6-8 mil wide from about (63, 46) to (97, 32), running at about -22 deg, roughly along the grinding
  direction, with soft edges. The preview shows uniform copper there. Around it the grain is re-textured
  (y 18-30).
  - Colour (`level --ch`, r 1.5 at (72, 40)): r 169 / g 157 / b 140, i.e. copper hue (r > g), only darker.
    Copper nearby (75, 50): 226 / 221 / 198; laminate (80, 13): 101 / 132 / 111 (green). Grey profiles across
    the band never go below 150 (laminate 120-127). So it is a **stain on copper, not a gap**.
  - Copper class lost (0.5 mil blur, common threshold 162): 49 mil^2, all inside the pour.
- **Drawn items**: none within 10 mil (the E_tl outline arc only grazes the box corner).
- **Board edge / pull-back** (rays from the corner centre (80, 80), fixed threshold 168; preview / final
  identical to 0.01): pour edge r 62.40 (240 deg), 61.74 (250), 61.85 (255), 61.67 (260), 61.94 (265), i.e.
  pull-back 17.6-18.3 from the r 80 arc; top edge y 17.05 at x 80, 16.27 at x 85.6, 17.12 at x 91.1, 17.23 at
  x 96.8. The smear does not reach the edge (it ends >= 10 mil inside).
- **Side effect on measuring**: with any automatic threshold of about 160-168 the smear reads as dark: the final
  gets extra dark crossings at r 45-52 on the rays at 250-290 deg (e.g. 275 deg: 45.43-47.01; 285 deg:
  47.16-50.36), which the preview does not have.
- **Connectivity**: none changes; the stain is an island inside solid copper, and even if read as a gap it would
  not split the pour (it touches neither the pour edge nor another gap).
- **Consequence**: none on what is drawn. For the zones step: In3 copper is solid at (63-97, 31-47); do not
  take the smear as laminate (check against the preview or by colour).

## In3.Cu (603,595)-(629,616) lighter -- `In3_2_cmp.png`, `In3_9_cmp.png`

- **What changed**: grain inside the In3 pour south-east of J1.10 / VL040 (24 / 31 mil^2 specks, local mean
  -7..+14). Copper on both sets.
- **Drawn items within 10 mil**: J1.10 (F.Cu) and VL040 (594.8, 586.1); VL040's ring is > 8 mil from the change.
- **Numbers** (preview / final), `edges` along the gap that curves round VL040 / J1.10:
  y 596: 605.57, 609.81, 619.26 / 605.57, 609.80, 619.28; y 600: 601.40, 605.77, 615.34 / 601.41, 605.76,
  615.36; y 603: 602.57, 612.31 / 602.55, 612.37; y 606: 609.46 / 609.51; y 609: 606.29 / 606.34;
  x 605: 596.64, 600.82, 609.87 / 596.64, 600.80, 609.90; x 610: 591.70, 595.62, 605.34 / 591.70, 595.59,
  605.36.
- **Board edge**: pour right edge x 628.08-628.18 at y 605-620 on both -> 16.8-16.9 from x = 645.
- **Connectivity / consequence**: none.

## In3.Cu (299,16)-(326,32) lighter -- `In3_3_cmp.png`

- **What changed**: grain inside the pour at (302-324, 21-31); local mean -10..+15.
- **Drawn items**: none on In3 (R9 is a bottom part, its courtyard only).
- **Numbers** (preview / final): top pour edge y 15.07, 14.58, 14.43, 14.34 at x 300 / 310 / 320 / 326 on both
  (pull-back 14.3-15.1 from y 0); diagonal gap left edge at y 27 / 29 / 31: 326.11 / 324.11 / 322.42 vs
  326.07 / 324.07 / 322.41.
- **Consequence**: none.

## In3.Cu (118,21)-(148,35) lighter -- `In3_4_cmp.png`

- **What changed**: grain inside the pour; plus a small brown spot at (120, 28.5) that exists on both sets and
  is a bit darker on the final (r 179 -> 165, g 169 -> 153; still r > g, a stain). `edges` x = 120 reads it as
  28.49-29.14 (preview) and 27.63-29.37 (final).
- **Drawn items**: none (no via at (120, 28.5): items.py lists none in (108-158, 11-45)).
- **Numbers**: top pour edge y 16.16 / 15.34 / 15.81 / 15.65 at x 120 / 130 / 140 / 146 on both.
- **Consequence**: none.

## In3.Cu (371,74)-(407,92) darker -- `In3_5_cmp.png`, `In3_5z_cmp.png`

- **What changed**: grain along the lower edge of the copper web between the BGA vias, i.e. along VU015's
  clearance arc, and a faint reddish tint on the copper at (403-405, 87-91) next to the edge.
- **Drawn items within 10 mil**: VU015 (391, 98.6); U2.G10 / U2.H10 are F.Cu pads (not on In3).
- **Numbers**: copper edge round VU015, rays from (391, 98.6), `edges` auto threshold, radius preview / final:
  210 deg 15.56 / 15.56; 230: 15.23 / 15.25; 250: 15.46 / 15.46; 270: 15.70 / 15.75; 290: 15.51 / 15.53;
  310: 15.66 / 15.70; 320: 15.84 / 16.05; 325: 16.28 / 16.55; 330: 16.03 / 16.12; 336: 17.09 / 17.14. Largest
  shift +0.27 mil at 325 deg (the tinted spot), below the 0.5 mil noise level.
- **Connectivity**: on the side facing the changed box (210-336 deg) a laminate ring of r ~15.5 separates VU015
  from this copper on both sets (the via shows only its barrel there). The side below the via is outside the
  changed box and was not re-read.
- **Consequence**: none.

## In3.Cu right-edge strip: (620,549)-(629,578), (619,530)-(629,547), (625,546)-(629,552), (624,588)-(629,593) -- `In3_6_cmp.png`, `In3_7_cmp.png`, `In3_8_cmp.png`, `In3_9_cmp.png`

- **What changed**: a few sub-mil specks (3-7 mil^2 in all) inside the 7 mil copper strip that runs along the
  right board edge (x 620.8-628.1). Edges are untouched.
- **Drawn items**: none within 10 mil (the E_right outline at x 645 is 16 mil away).
- **Board edge** (`edges` from x 612 to 642, every 3 mil from y 520 to 625, preview / final): outer copper edge
  x 627.99-628.26 on both, largest difference 0.04 -> **pull-back from x = 645: 16.7-17.0 on both sets**.
  Strip inner edge x 620.2-621.1 (difference <= 0.03); the gap left of it starts at x 613.9-614.4.
- **Connectivity**: unchanged (the strip runs into the pour at y >= 605 on both).
- **Consequence**: none; the width-645 evidence (equal pull-back on all sides) is unaffected.

## In1.Cu (585,177)-(607,209) darker -- `In1_1_cmp.png`

- **What changed**: the final shows **brown stains on the In1 plane** west of VU047: a blob at about
  (595-600, 178-184) that touches VU047's anti-pad on its west-north-west side, and a fainter arc-shaped smear at
  (587-596, 190-207). Colour at (597, 181): r 173 / g 160 / b 149 (preview 201 / 195 / 184); plane copper
  230 / 231 / 212; laminate in the anti-pad 104 / 128 / 106. So it is copper with a stain, not laminate.
- **Drawn items within 10 mil**: VU047 (611.8, 188.2), L5.5 (F.Cu). Anti-pads are not drawn yet (zones step).
- **Numbers**, VU047 anti-pad (preview / final):
  - `apfit` (36 rays, fixed threshold 140, below the stain): centre (611.47, 188.47) / (611.46, 188.47),
    d 25.54 / 25.54, identical on every ray.
  - Rays at threshold 140 through the stain: 195-215 deg r 13.08, 13.50, 13.02, 13.06, 12.88 on both.
  - With the automatic threshold (Otsu ~170-175) the stain counts as dark: 200 deg 14.12 -> 17.15, 210 deg 14.07
    -> 16.16; the 36-ray fit gives d 26.56 / 26.89 and its centre moves 0.4 mil.
- **Connectivity**: VU047 sits in a closed anti-pad (edge found on 35/36 rays) on both sets: not joined to the
  plane. Nothing changes.
- **Consequence**: none on what is drawn. Measuring tip for the zones step: on the final In1 photo measure
  VU047's anti-pad with a fixed low threshold (~140) or on `In1.Cu@preview`; an automatic threshold reads it
  up to 3 mil too large on the west-north-west side.

## In1.Cu (603,574)-(618,612) darker -- `In1_2_cmp.png`

- **What changed**: the same kind of **brown stain** on the plane along the east side of VL040's anti-pad
  (606-610, 587-597), and smaller ones at (606-612, 600-610) and (600-602, 573-577). Grey profiles from VL040:
  at 10 deg the step from laminate (~132) at r 13.0 goes to stained copper 149-166 at r 13.5-14.5 (preview
  160-193); copper hue (r > g).
- **Drawn items within 10 mil**: VL040 (594.8, 586.1) (inside J1.10's F.Cu pad). Anti-pad not drawn yet.
- **Numbers**, VL040 anti-pad (preview / final):
  - Rays at fixed threshold 150, 350-50 deg: r 12.57, 12.88, 13.27, 13.42, 13.43, 12.82, 12.96, 13.31, 12.67,
    12.38 vs 12.59, 12.88, 13.31, 13.51, 13.48, 12.85, 13.02, 13.36, 12.67, 12.39 (largest +0.09).
  - `apfit` 36 rays, automatic threshold: d 26.15 / 26.29, centre (594.60, 586.38) / (594.72, 586.38);
    single rays move up to +0.9 (10 deg: 13.6 -> 14.5) and +0.7 (300 deg: 12.4 -> 13.1).
  - (`measure.py circle` from the via centre is unstable here on both sets: the via interior sits near the
    threshold, so its re-centring wanders; I used the ray fits instead.)
- **Board edge**: In1 plane right edge x 623.1-623.8 at y 575 / 595 / 605 on both (pull-back 21.2-21.9); the
  changed spots end at x 617, so the edge is not touched.
- **Connectivity**: VL040 in a closed anti-pad (36/36 rays) on both sets; unchanged.
- **Consequence**: none (fit difference 0.14 in d, below noise). Same measuring tip as VU047: fixed threshold
  ~150 or the preview photo.

## In1.Cu (39,45)-(54,59) darker, and (32,52)-(38,61) darker (faint) -- `In1_3_cmp.png`, `In1_4_cmp.png`

- **What changed**: grain inside the In1 plane near the top-left corner (12 mil^2 specks in the first box, 0.2 in
  the faint one; local mean -10..+5). No stain.
- **Drawn items**: none within 10 mil.
- **Board edge** (rays from (80, 80), threshold 185; outermost light -> dark crossing, preview / final identical
  to 0.01): r 62.10 (200 deg), 62.19 (205), 62.14 (210), 61.55 (215), 61.87-61.89 (220), 61.92 (225), 61.71
  (230), 61.60 (235), 61.30 (240), 61.39 (245), 62.09 (250) -> pull-back 17.8-18.7 from the r 80 arc. The
  changed spots lie 8-15 mil inside the plane edge; the extra crossings the final adds (e.g. 205-215 deg) are all
  at r <= 53.5.
- **Connectivity / consequence**: none.

---

## Summary

- **Decisions that should change: none.** No drawn pad, via, land or outline value differs between the preview
  and the final photos by more than 0.27 mil (VU015's clearance on In3; everything else <= 0.16 mil, most
  <= 0.05).
- **Board width 645 / pull-back picture unchanged**: In3 right edge 16.7-17.0 from x = 645 (y 520-625), In3
  top-left arc 17.6-18.3 and top edge 16.3-17.2, In1 top-left arc 17.8-18.7, B.Cu bottom edge 16.1-16.8, F.Cu /
  B.Cu top-left arcs as before -- identical on both sets.
- **Connectivity: nothing connected or disconnected** by the repair. VU012 stays joined to the B.Cu pour (spoke
  7.1); C8.1 stays joined to the F.Cu pour (neck 6.0); VU009 (In4), VU047 and VL040 (In1) stay inside closed
  anti-pads; the In3 copper edge facing VU015 is unchanged.
- **Things to watch in later steps (zones / netlist readers on the final photos)**:
  1. In3 (63-97, 31-47): a brown smear inside the top-left pour; solid copper, not laminate.
  2. In1 VU047 (611.8, 188.2): a stain on the plane against the anti-pad at 195-215 deg; automatic thresholds
     make the anti-pad look up to 3 mil larger there (true d ~25.5-26.6 depending on threshold, same as the
     preview).
  3. In1 VL040 (594.8, 586.1): a stain on the east side of the anti-pad; automatic threshold +0.9 on single rays,
     +0.14 on the fitted d.
  4. In3 (120, 28.5): a small brown stain in the pour (on both sets), not a via.
