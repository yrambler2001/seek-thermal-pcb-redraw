# Step 3 review, S304_full: reviewer rv3s304f (2026-12-02)

Brief: the orchestrator's `S_rv3_common.md` + `S_rv3s304f.md` (scratchpad); drafter p3s304f (`--work p3s304f`). Report
as given by the agent (saved by the orchestrator). Crops `work\S304_full\views\rv3s304f\`; numbers from `measure.py`
(cut, rect, circle, edges, pads, level, holes).

**No wrong findings, 0 doubtful.** Every part on its photo lands within noise; names, values and orientations match the
photos, datasheets and C's U3 pin list. Six zoom-only remarks.

## Findings

| # | Severity | Place | Measured | Drawn | Suggestion | Crop |
|---|---|---|---|---|---|---|
| 1 | ok, remark | U3 bond lands (F.Cu, x 270-284) | widths 4.6-5.4, median ~4.9 (cut at x 281 across all 23); free lands 22 / 23 269.77-283.95 / 269.76-284.02; land 3 270.4-283.9; corners well rounded | 14.10 x 4.26 | ~0.3 per side, zoom-only; optionally ~4.9 | crop_u3_width.png |
| 2 | ok, remark | C9 (606, 36) B.Cu | pad 1 577.4-595.2 (17.8 wide; cuts y 30 / 36 / 42); pad 2's left edge 616.75; left edges 39.35 apart = the type's pitch (the "39.9" came from centring the narrow pad 1) | 577.07-596.07 / 616.44, pitch 39.37 | keep the pitch; optionally +0.3 in x (606.55); pad 1's right edge 0.9 past the photo | crop_c9.png |
| 3 | ok, remark | U2.5 thermal diamond (599.1, 93.56) | side 21.95-22.39 (45 deg cuts), centre line x+y = 692.7; tips rounded (r ~4): top / bottom / right at 79.9 / 107.4 / 612.95 | side 21.9, sharp tips 78.08 / 109.05 / 614.6 | none (tips 1.6-1.8 out, zoom-only) | crop_u2_diamond.png |
| 4 | ok, remark | U2.4 (585.7, 112.6), the "~1 mil longer" land | inner end peaks at (583, 102.4), its chamfer ~1 further out; at x 581.5 the land spans 104.03-120.62 (U2.3 103.64-120.80, 17.16) | 104.06-121.21 (17.15) | none (a fab irregularity; the bottom row reads ~0.4-0.6 inside at its outer ends) | u2_4_top_zoom.png |
| 5 | ok, remark | left-column caps, pad 1 (x ~111) | left edges 102.14-102.33, right 120.44-120.74 (18.1-18.6 wide); pad 2 left edges 140.95-141.32; the same type on R1 reads 19.2 / 18.6 with a 20.4 gap: the type stands | 19 x 19, pitch 39.37 | none | crop_caps_pad1.png |
| 6 | ok, remark | TP1-TP18 names | no test-point designators printed | TP1..TP18 | names provisional (the drafter's) | - |

## Checked and right
- **P3**: 2 x 14 lands, widths 6.7-7.4 (7.25); y centres within 0.3; tabs 213.3-213.8 / 418.4-418.7; left-row inner end
  614.91-614.98 (drawn 614.64), right-row outer end 708.9-709.5 (709.13). Pin 1 at the top of the right row fits: the
  user's number "1" on all four tab vias, on P3.2's via (569, 229), on P3.24 (its left end joins the bottom-left tab's
  via at (569, 418)) and on P3.7's via (663, 276) = the plug's GND pins 2, 7, 24 (p3_numbers.png,
  p3_botleft_bcu.png); mirrored or rotated numbering would put them on vias with other numbers.
- **L1 / L2 / L3**: inner ends L1 459.44-459.56 / 481.96-482.23 (drawn 459.33 / 481.98); L2 379.9-380.1 / 402.73-402.90
  (380.20 / 402.85); L3 458.87-459.09 / 481.50-481.92 (459.07 / 481.72); widths 9.0-9.8 (9.25); y within 0.2; lines
  straight across (1-8, 2-7 ...).
- **R2 (4 x 10R)**: R2.5 18.4 x 13.4 (drawn 17.9 x 13.8); inner lands 8.96 / 8.69 tall (8.7); centres within 0.25; the
  left column (lands 1-4) joined by copper.
- **R1**: inner edges 383.36 / 403.77, centre 393.56 (393.40). **R5, C3** within 0.35.
- **Paste**: none on TP1-TP18 and U3; all soldered parts have paste.
- **Values against IMG_9516**: R1 51R, R2 10R, R5 22k, C9 2u2, C3 2u2; bodies on B.Mask@NoEpoxy agree (R5 black
  resistor body; C3 / C9 beige capacitor bodies).

## The specific spots
1. **Test points**: all 18 real lands: no hole on either face (`holes` within +-12 of each: 0; the tool finds the known
   vias at (569, 229) and (334.5, 37)); each its own round mask opening; B.Cu diameters 18.2-18.8 (type 18.3). TP18 a
   mask opening on the pour: (483.37, 555.81) d 25.16 on B.Mask, 24.87 on @Parts, as drawn; the F side there plain gold
   field (crop_tp18.png). Centres: TP1 (639.26, 138.19), TP2 (121.99, 155.87), TP3 (440.50, 173.04), TP4 (523.21,
   181.21), TP5 (574.83, 176.31), TP6 (657.1-657.4, 171.0-171.1), TP7 (524.41, 211.99), TP8 (536.07, 244.20), TP9
   (456.47, 279.55), TP10 (502.67, 293.33), TP11 (456.33, 319.15), TP12 (502.60, 331.87), TP13 (526.02, 355.58), TP14
   (527.00, 467.72), TP15 (579.23, 468.64), TP16 (630.83, 469.01), TP17 (157.30, 554.25), TP18 (483.37, 555.81): all
   within 0.05 of the drawing, TP6 within 0.2 (read from edges; its circle fit is pulled by its trace). No round land
   missed (all four B.Mask quadrants, bmask_tl/tr/bl/br.png; the phone photo's 18 gold dots match the 18 drawn test
   points one to one).
2. **Silk**: the third filter reads **"L3"**, not "L4" (the second character open on the left like a 3 on B.Mask,
   @Parts and @NoEpoxy, l3silk_B_Mask_T.png); L1, L2, L3 each beside the part drawn with that name. The top cap reads
   **"C9"** (one clear counter at the top, only an ink pin-hole below, not an 8; c9silk_3.png). The left column C1, C2,
   C5, C4, C7, C6 top to bottom, as drawn (bmask_capsilk_T.png, silk_369_T.png, silk_475_T.png). Also R1, R2, P3, U2,
   R5, C3.
3. **U2 orientation: sure.** The LP5907 datasheet's bottom view (1 OUT top-left, 2 GND top-right, 3 EN bottom-right, 4
   IN bottom-left), as a component-side part appears in the top-view frame. The diamond joins U2.2 (brightness at (606,
   82): 223) and the pour on the left (571 / 580, 92), separate from U2.1, U2.3, U2.4 (~75). U2.1 joins C9.1 (output
   cap); U2.3 through the via at (629.5, 111) to R5.2 (EN to 22k); U2.4 leaves on a wide trace (IN). The silk pin-1 mark
   beside U2.1 at (576, 62) (tr_silk_T.png). Lands fit (findings 3, 4).
4. **U3: land 1 at the bottom is right.** Lands 1, 18, 20 join the bar beside the die with full-width copper (3.9-4.3 wide
   at x 286-290); land 2's strip at y 393.7 is only 1.5-1.85 wide, like the other bond wires (1.4-1.9): a wire, not
   copper. Lands 3, 22, 23 have no fan-out trace. C's U3 (`C\decisions\nets.yaml`): GND on 1 / 18 / 20, NC on 3 / 22 /
   23: an exact match (reversed numbering would put GND on 4 / 6 / 23). 23 lands at 0.24 mm; centres at x 281 within
   +-0.38 (crop_u3_bar_bottom.png, crop_u3_bar_top.png).
5. **Left-column caps**: pad 1 18.4 wide on average (finding 5). Pad 2s are not in a pour with reliefs: they join in
   pairs, each pair to its own via, e.g. (166, 367) / (166, 404) (cap_pad2_zoom.png): step 5 / 6 copper; the land sizes
   are right. Values from IMG_9516, label by label: C1 2u2, C2 1n, C5 1n, C4 2u2, C7 1n, C6 2u2 (img9516_caps.jpg). C9's
   pitch: finding 2.
6. **Right end under the epoxy** (B.Mask@NoEpoxy, right_noepoxy.png): only C9, U2, R5, C3, TP1, TP6, P3 ("HRS" moulded
   at its top end), TP14-16 and vias: nothing missed.
7. **Uncovered lands**: none. The light-blue blob on B.Cu at (576, 62) is left-over silk ink from U2's pin-1 mark.

## The orchestrator's routing (2026-12-02)
All six remarks accepted (sub-mil, zoom-only; no over-polishing). The shared `ARRAY0804_8P_L23` stays (this board's
filters fit it; S304_half's ~1.9 short outer ends are zoom-only and accepted there). Changes from the cross-board batch
only: U2's board-own `X2SON4_DQN_W10.3_S304F` folded into the shared type once that is fixed; the TH value; "L3" in
SENSORS.md.
