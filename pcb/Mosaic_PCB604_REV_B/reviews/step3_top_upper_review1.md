# Step 3 review: TOP side, y 0..400 mil (reviewer 1)

Scope: C8, C6, C26, C27, C21, X1, C20, U2, L5, C22, C9, C10 (top). Evidence: F.Cu and F.Mask photos
measured with `measure.py` (rect/edges/circle) plus per-profile side scans, 9 profiles per side and per-column
edge scans at the corners. F.Notes for the pin-1 marks. Datasheets: LPC4330 p.7 Fig 4 and p.148 Fig 58,
XRCGB24M p.3. Views are in `work/A/views/review3a/`. All numbers are in mil, top view.

General notes on the method:
- Most passive lands join a via neck or a trace on one or two sides. For those sides I used the corner profiles,
  or vertical/horizontal scans that show where the corner rounding starts. I did not use the median box there.
- The mask openings are **not** land-sized. See "Notes" at the end: openings are about the land + 2 mil per side,
  shifted about 1.5 mil up. So the mask photo was used only for the white (exposed copper) area. The opening
  edge was not used.

## Per part

- **C8 OK.** C8.1: L 55.1-55.5 (corner rows; the L side merges into the via neck), R 73.8-74.2, T 77.1, B 95.7, so
  about (64.6, 86.4). C8.2: L 94.66, R about 113.7 (top edge leaves 77.3 at x 112.5, giving r about 2), T 77.34,
  B 95.52, so (104.2, 86.4). Drawn (64.81 / 104.19, 86.5) 19x19. Lands measure 19.0 wide x 18.2-18.6 tall, which
  is within 1 mil.
- **C6 OK.** C6.1: T 114.93, B 133.19, R about 74.0. C6.2: L 94.79, T 114.54, B 133.20. That gives y 124.06 / 123.87
  against 123.8 drawn. x matches as for C8.
- **C26 OK.** C26.1: T 151.01, B 169.57, R about 74.2. C26.2: L 94.56, T 150.88, B 169.68. That gives y 160.3,
  equal to the drawing.
- **C27 OK.** C27.1: T 189.58, B 209.23. C27.2: L 94.67, T 190.26, B 208.84. That gives y 199.4 / 199.55 against
  199.6 drawn.
- **C21 OK (borderline x on C21.2).** C21.1: L 74.12, R 92.80, T 241.27, B 260.0, so (83.46, 250.62), 18.7x18.7.
  Drawn (83.16, 250.30) is off by (+0.3, +0.3). C21.2 has 3 joined sides: L 113.5-113.9, R about 133.0 (corner
  scans), T 240.5-240.9, B 259.4-259.7, so about (123.2, 250.1). Drawn 122.54 is off by about +0.5..+0.8 in x.
  This is under 1 mil and needs no change unless C21 is re-centred anyway.
- **X1: position, size and pin 1 OK. Shape DISAGREE (minor).**
  - Measured centres: X1.1 (122.97, 344.4), X1.2 (122.8, 289.4), X1.3 (83.65, 289.5), X1.4 (83.6, 344.35). Sizes
    are 26.2-26.5 (x) x 28.1-28.5 (y). Drawn: 26.5 x 28.5 at (122.94 / 83.56, 344.51 / 289.39). Everything is
    within 0.3.
  - Shape: X1.2, X1.3 and X1.4 are rounded rectangles with r about 5-7 mil. Edge scans 0.5-0.8 mil inside a side
    show the edge inset 3-5 mil (for example X1.2 top: 275.2 mid, 277.9 at x 110.5, 279.8 at x 135.5).
    X1.1 is squarer: top corners r of 2 or less (330.3 mid, 330.75 at x 111, 331.3 at x 135); bottom corners r about
    3. All four are drawn as sharp rects. Suggest roundrect r about 6 mil (about 0.15 mm, ratio about 0.23) for
    pads 2-4, and rect (or r 2 or less) for pad 1.
  - Pin 1: the owner's red "1" sits on the lower-right land, which is X1.1. Numbering is CCW in top view
    (1 LR, 2 UR, 3 UL, 4 LL) at rot 90. The datasheet says (1)/(3) are the crystal terminals and the part has no
    polarity. On the board, X1.1 traces to C20.2 and X1.3 to C21.1 (load caps), and X1.2/X1.4 have no top
    traces, which agrees. X1.1's distinct corners also mark it as pin 1.
  - For information: the board pattern is about 0.67 x 0.72 mm at 1.0 (x) x 1.40 (y) mm pitch. That is not the
    datasheet's recommended 0.70 x 0.75 at 1.0 x 1.35. The drawing follows the photo, which is correct.
- **C20 OK.** C20.1: R 92.81, T 374.29, B 392.66, L about 73.7 (corners; L side joins a via). That is about
  (83.25, 383.47), against drawn 83.61 (-0.36). C20.2: L 113.80, R about 132.3, T about 374.0, B 392.36. That is
  (123.05, 383.2) against drawn (122.99, 383.2).
- **U2 (BGA100) OK.** One UNSURE point on A1.
  - All 100 lands are present at the drawn grid; no extra lands.
  - Circle fits on F.Cu at all 100 drawn centres: mean offset (-0.03, -0.01), sd 0.26 / 0.37. Grid fit: pitch
    31.507 x 31.494 (nominal 31.496), centre (327.97, 224.99) against drawn (328.00, 225.00), rotation about 0.
  - Land diameter: 14.0 (median of the 16 trace-free lands, sd 0.36), against 13.78 drawn (0.35 mm). The
    datasheet SL is 0.33 mm. On the mask photo the white area is 13.7-13.9.
  - Rotation and numbering: the drawing has rot 90, A1 at (186.27, 366.73) bottom-left, A2 directly above it,
    B1 to its right, K10 top-right. Datasheet Fig 4 (transparent top view: A1 top-left, columns 1-10 to the right,
    rows A-K downward), turned 90 deg CCW, gives exactly this layout. It is not mirrored.
  - Owner's marks: the red "1" is on the A1 land, and a red dot at about (142.5, 367.5) sits at the package's
    lower-left corner. Both agree.
  - UNSURE, A1 size: A1 measures larger than the other lands. Cuts are 15.8 vertical and 16.6 horizontal (B1:
    13.4 / 13.4), and the circle fit gives d 16.5 with its centre about 1.5 higher. The extra area is ragged and
    granular, mainly above (top at 357.1-358.2, against B1 359.4) and on the right. It may be residue or tin in
    the NSMD opening rather than copper. I see no clear reason to draw A1 differently, but someone should look
    at it (`u2_a1_cu.png`, `u2_a1_mask.png`).
- **L5 (8 lands) OK.**
  - Measured: L5.1 (547.0, 115.4) 19.9 x 8.8; L5.2 T 130.9 B 139.7, R 556.6; L5.3 T 150.4 B 159.45; L5.4
    (546.7, 174.7) 20.0 x 9.2; L5.5 L 580.2 T 170.4 B 179.5; L5.6 L 580.2 T 150.7 B 159.6, R about 600; L5.7
    L 580.0 T 130.8 B 139.7; L5.8 L 580.0 T 111.1 B 119.95.
  - Drawn: 20 x 9 at x 546.85 / 590.15, y 115.62 / 135.31 / 154.99 / 174.68. Every land is within 0.3.
  - Corners are r about 2-3 (only slightly rounder than etching). Rect is acceptable.
  - Numbering: 1-4 down the left column, 5-8 up the right (CCW). The owner made no pin-1 mark, and the
    datasheet gives no numbering.
- **C22 OK.** C22.1: R 563.69, L about 544.5 (corners), T 240.04, B 259.20, so about (554.1, 249.6). C22.2: L 584.44,
  T about 240.4, B 259.24. Drawn (554.41 / 593.79, 249.8). Differences are 0.3 or less.
- **C9 OK.** C9.1: R 563.70, L about 544.6, T 290.85, B 309.37, so about (554.15, 300.1). C9.2: L 584.4, T 291.05,
  B about 309.6. Drawn (554.31 / 593.69, 300.25).
- **C10 OK (borderline x).** C10.1: R 563.79 (all 9 profiles 563.4-564.3), L about 544.7, T 328.32, B 346.54, so
  about (554.2, 337.4). C10.2: L 584.3-585.1, R about 603.0 (top edge leaves 328.8 at x 602), T 328.7, B about
  347.4, so about (593.7, 338.05). Drawn (553.81 / 593.19, 337.75) is about 0.4-0.5 left of both lands. That is
  under 1 mil. C22 and C9 sit at x 554.3 / 593.7, so C10 could share that x.
- **Pad shapes for all the 0402 caps:** corners measure r 1.2-4 (typically 2-3), close to X1.1's "sharp" corners
  (r of 2 or less). The drawn sharp rects are acceptable.

## Missing / extra items

- None. Every exposed copper area in y 0..400 on F.Mask lies under a drawn pad (see `mask_overview_fill.png`).
  The other white shapes are silkscreen (C8, C6, C26, C27, C21, X1, C20, U2, L5, C22, C9, C10, J1 legends) and
  ordinary vias.
- Not reviewed: J1.1 and J1.2 (lands at y 373-400) belong to J1, which is not in my list. Its reviewer should
  check them. The red dot at (548, 357) is next to J1.1.

## Notes (outside the copper lands)

- **Solder-mask openings are not land-sized on this board.** The openings measured on F.Mask (saturation
  channel) are larger than the copper:
  - U2: openings 18.1 diameter around 14.0 lands (datasheet SR 0.48 mm = 18.9).
  - L5.1: 23.7 x 13.5 around 19.9 x 8.8.
  - C6.2: 22.1 tall around 18.7.

  That is about +2 mil per side, with the openings shifted about (+0.3, -1.5) relative to the copper. This shift
  is the dark laminate band that shows above every land on both photos.

  The drawing has `pad_to_mask_clearance 0` and no pad margins, so its openings equal the lands (U2: 13.8
  against about 18). If the mask is meant to be faithful, a margin of about 0.05 mm is indicated. It also means
  that "mask edge = land edge" does not hold when the mask photo is used to recover a hidden land side.
