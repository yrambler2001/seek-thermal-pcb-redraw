# S304_half step 7 review 1 (reviewer r4a304h): solder mask, silkscreen, Fab marks

Build `--work r4a304h` (frozen). DRC as briefed and re-counted from its drc.json: solder_mask_bridge 199,
text_height 20, clearance 6, annular_width 1, unconnected 0.

Side names: F = sensor side (photo F.Mask), B = component side (photo B.Mask). All positions are design
coordinates (mil); photo readings are converted with the fab mask shift from frame.yaml (F (-0.24, +0.42),
B (+0.40, +1.10)) unless a line says "photo frame". Crops are in `work/S304_half/views/r4a304h/`.

## Summary

| Class | F | B | Items |
|---|---|---|---|
| wrong | 0 | 2 | W1 P3 openings short at both ends; W2 TP1 designator 4 mil off in x |
| doubtful | 0 | 3 | TP1's string; the potting circle's lower half; U2 window corner at the via |
| ok | all checked | the rest | see "Checked and right" |

## Wrong

### W1 (B, mask): P3's land openings are about 2 mil short at each end

- **Place**: P3, both land rows (x 571-704, y 213-418), 28 signal lands + 4 MP lands, land 37.55 x 7.25.
- **Photo**: every opening runs about 3 mil past both ends of its land. The bare laminate band at a land's end
  is ~3 mil wide; along the long sides it is ~1 mil. Crop `B_P3_left.png`: the drawn ends (orange) stop at
  ~610.8 (photo frame) and the dark band runs on to ~612.7.
- **Measured** (`measure.py S304_half edgeline B.Mask X Y-2.2 X Y+2.2 --angle 0 --len 4 --step 0.5 --ch s
  --thr 118`, S threshold midway between the bare-laminate band, S ~60, and the mask, S ~165). Results are
  shown as opening end minus land end:
  - Left row, inner ends (land end 609.37; lands at y 244.8 / 276.3 / 307.8 / 339.3 / 370.8): +2.91, +2.85,
    +3.34, +3.32, +3.18.
  - Right row, outer ends (land end 703.85; lands at y 260.6 / 292.1 / 323.6 / 355.1 / 386.6): +2.91, +3.07,
    +3.62, +2.67, +3.67.
  - Ends where traces leave the land read +2.3 to +5.9 and are not used.
  - Opening length (`measure.py ... cut B.Mask --at X,Y ... --angle 0 --len 27 --ch s --thr 115 --dark`, 12
    lands): 41.5-43.9, median 43.4, so 2.9 per end.
  - Opening across (y), on all 28 lands (`cut ... --angle 90 --ch s --thr 120 --dark`, 3 profiles per land):
    +1.02 median (+0.64 to +1.54). The type's present value fits this direction.
- **Drawing**: P3 type `mask: 1.0`. The y sides match; the x ends are ~2.0-2.1 short per end, about 4 mil per
  opening. That is more than the drafter's "~1.1 per side".
- **Change**: set the P3 land type expansion to **`mask: 2.0`**. With one value per type this keeps every side
  within ~1.0 of the photo: ends ~1.0 short, long sides ~1.0 wide. The mask web between neighbouring openings
  becomes 4.5 instead of the photo's ~6.5; mask_min_web is 0.
  - Exact alternative, if the orchestrator wants it: keep `mask: 1.0` and add one filled B.Mask rectangle per P3
    land (32), 43.55 x 9.25 centred on the land, in `mask_B.yaml`.

### W2 (B, silk): the TP1 designator is drawn 4 mil right of its printed ink

- **Place**: TP1 label, drawn at (183.95, 441.9), rot 90, mirrored, size 16.75 / 16.0, thick 4.0. Drawn glyph
  box x 172.7-193.5, y 419.7-462.5.
- **Photo**: the ink blob spans x ~169.3-188.6 and y ~419.5-461.5. Crop `S_TP1c.png`: the red cross marks the
  ink centre. The drawn glyphs' right-hand strokes (x 189-193.5) lie on mask, and the left 3-4 mil of the ink
  is not covered.
- **Measured**:
  - Across the line (`measure.py S304_half edges B.Mask 162 Y 200 Y --ch s --thr 100` at y 424, 428, ..., 460;
    10 profiles): left edges 167.9-171.5 (median 169.3), right edges 186.2-193.9 (median 188.6). Ink centre x
    179.0 against the drawn glyph centre 183.1, so dx -4.1.
  - Along the line (`edges B.Mask X 408 X 472`, x 172-187): top 419-422.5, bottom 459-462.5, so dy ~-0.6
    (noise).
  - maskcheck SILK+ blobs at x 189.8-193.8 (y 424-459, 4 blobs, 41 mil^2) are the drawn strokes over mask.
    The inkfit search (drawn glyph mask shifted over the ink, IoU) also gives its best at (-3.25, -0.25).
  - The drawn right edge (193.5) is only 0.3 from TP1's mask opening (its left edge ~193.8).
- **Change**: TP1 label `at: [179.85, 441.9]`; size, thick and rotation unchanged.

## Doubtful (no change asked)

- **TP1's string** (B, blob at x 169-189, y 419-462). The blob is designator-sized for this board's class: a
  3-character string (19.3 x 42) against the class's 20.75 x 42.8. In bottom view it fits "T", "P", "1": a
  T-bar at its start, a closed bowl, a last vertical stroke. It is not legible, though (montage
  `designators_read.png`). TP1 is the only part beside it without a label (its land is 16 mil to the right).
  Keep it printed as TP1, at the position of W2.
- **The potting circle's lower half** (B). Radial edges from the drawn centre plus the shift
  (`measure.py edges B.Mask` along rays from r 105 to 125, `--ch s --thr 110`, every 10 deg):
  - The clear arc (170-340 deg and 0-40 deg, y down) reads r 114.6-116.3, mean ~115.2, with no sinusoidal trend.
    The drawn circle (363.52, 128.93) r 115.54 is right.
  - In the lower half the rays at 60 / 80 / 100 / 120 / 130 / 160 deg read 115.3-117.1 (the circle). The rays
    at 90 / 110 / 140 / 150 deg read 120-122.5.
  - The extra at the lower left has an irregular, film-like outline, not an arc. The mask's blue and its traces
    show faintly through it on both B.Mask and B.Mask@Parts (`B_pot_ll2.png`, `B_pot_ll_parts.png`).
  - My reading: potting that spread over the mask. Keep the circle.
- **U2's window corner at the via (569.30, 54.80)** (B). On the photo the window's top-left corner is rounded
  off and stays clear of the via's ring by ~1 mil (`B_U2via2.png`). The drawn square corner overlaps the via by
  0.95. This is a zoom-only difference: leave it. If step 8 wants the corner off the via, a ~1.5-mil 45-deg
  chamfer at (571.9, 61.2) matches the photo.
- Also noted, no change: C5, R6 and C8 print smudged; their names are the step-3 / step-4 decisions.
  - C5's second glyph could be a 6.
  - R6's could be an 8.
  - C8 is a blob.

## Checked and right

### F mask (sensor side)
- **The F window's outline**: all 48 straight sides that are not on the outline were checked with
  `measure.py edgeline F.Mask` across each side, both ends and the middle. Channel s (also gray / h).
  - Every side is within about +-1.2 of the drawn side after the shift, most within +-0.5.
  - Largest: the left block's lower side (y 553.89). It reads 552.2 over the copper at x 132-222 and 553.5 over
    laminate at x 229-425, a step of 1.5 that the edge's backing causes. Zoom-only.
- **No holes (doubt 1)**: confirmed on the bare photo.
  - The mask between the top-right block and islands 3 / 4 is continuous at x ~590-618, y 135-213
    (`F_neckA_none.png`): the diagonal edge from (605.7, 149.6), the vertical at x 618.5 from y 155.
  - Island 5 joins the left block through a continuous mask band at y 497-508 from x 410 to 470
    (`F_band5b_none.png`).
  - Every masked area therefore touches the board edge, so one polygon without holes is right
    (`F_all_fill.png`).
- **To the outline**: the open laminate runs out to the top, right and bottom edges and to the left edge of the
  top band.
  - A 2-2.5 mil mask lip remains along the bottom edge at x 130-234 (maskcheck OPEN+ 222 mil^2), and a ~1 mil lip
    along the left edge at y 105-160. Both are zoom-only; not drawn is fine.
- **The 6 open F vias** (V001, V002, V012, V052, V067, V068) show their spoke copper bare. The vias in the
  masked blocks show their rings under the blue mask (tented).
- **OPEN+ near the die** (x 298-365, y 185-215; (328, 416)): the die's blurred edge / glue, not mask
  (`F_die_top.png`).
- **The listed WHITE spots** (top-right corner, left edge, x 128 / 170 / 225): copper-edge reflections and the
  thermal spokes. No missing opening.
- **TH1 / TH2 F openings**: the S mid level lies at r ~32.4 (TH2, ray 180 deg: S 41 at r 31.5, S 171 at r 33.5;
  `measure.py level`), against the drawn r 32.32 (1.9).

### B mask (component side)
- **The board default 1.9** (doubt 2). Read with `cut B.Mask ... --ch s --dark`, 3 profiles per land and axis.
  - Threshold 120 (midway between the bare-laminate band and the mask), clean directions:
    - 0402 y median 2.27 (11 parts, 22 lands).
    - L1 / L2 / L3 y 1.92 / 1.93 / 1.72.
    - R2 2.11 / 2.15.
    - U3 across 2.43, along 1.84.
    - U4 2.57 / 2.28.
  - Directions where traces leave read more: 0402 x 2.66; L arrays x 1.26-1.57.
  - Otsu (~95, partly inside the band) reads 0.5-1.0 less: 0402 y 1.34, L y 1.15-1.49.
  - The drawn 1.9 lies between the two readings, within ~0.5 of the clean-side value. At 14-16x the drawn
    outlines follow the outer edge of the bare band (`B_C5.png`, `B_C3.png`, `B_C13b.png`, `B_L1.png`).
  - The thin OPEN+ slivers (thickness <= 2) at the L-array outer ends and at U3.8 / C13.1 are <= 1-1.5.
- **TP1 2.4**: `circle B.Mask 205.7 439.8 --ch s` gives d 22.9, an expansion of 2.33. The centre (205.80, 439.77)
  is on the land plus shift (205.71, 439.83).
- **TH1 / TH2 B**: radial S, threshold 115, 8 rays each: r 31.7-32.6 (medians 32.3 / 32.4), against the drawn
  32.32.
- **U2's window**: `edgeline --ch s` gives the sides as below. All within 0.4:

  | Side | Photo, design frame | Drawn |
  |---|---|---|
  | top | 61.25 | 61.2 |
  | bottom | 124.49 | 124.32 |
  | right | 617.19 | 617.21 |
  | left | 571.5 | 571.9 |

- **U2 / X1 / C11 / R1 at 0**: every land lies inside its window.
- **The potting circle**: on the clear arc, as above.
- **The B WHITE spots were looked at**; none is a missing opening:
  - trace-edge reflections;
  - the H1 / H2 burns and flaked mask (decided damage);
  - the residue under U3;
  - the fab marks (B.Fab, not compared);
  - the right / bottom edge strips, where the mask stops short (not drawn, by rule);
  - a grey film between L1's columns (x 455-465, y 200-290; no copper finish);
  - the potting spill at (254-278, 173-209).

### Silk (B)
- **Strings**, read in bottom view (`designators_read.png`):
  - C1, C2, C3, C4, C10, C13, L1, L2, L3, P3, R2, R5, R7, U2, U3, U4 are legible and right.
  - C5, R6, C8 and TP1: see "Doubtful".
  - Mirrored, rot 90, on B.SilkS: right.
- **Positions**: ink extent per label from `measure.py edges B.Mask --ch s --thr 100`, 5 profiles along and 5
  across, compared with the drawn glyph box.
  - Every centre is within ~1, apart from TP1 (W2). The largest: U4 (+1.05, -0.65) and C2 x -1.0 (-0.5 from the
    medians); C4 x -0.85, C5 (-0.65, +0.75).
  - The IoU fit also proposed shifts for L1 (+2.0 y), C1 (+1.75 y), C8 (+1.5 x), C10 (-1.5 x) and R7 (+1.25 x).
    Their ink ends are centred within 0.4 of the drawn box; the shift follows the original's narrower glyph
    shapes (e.g. C1 printed 26.4 long against 29.2 drawn), not the position.
- **Height**: the printed ink across the line is 19.8-22.7 (U3 20.8, R6 19.8, U2 21.1, C13 21.7, R2 22.7),
  against the drawn 20.75 (16.75 + 4.0).
- **"PCB1887"**: ink x 198.4-238.4 / y 200.8-417.3, drawn x 197.2-239.5 / y 201.5-414.9.
  - The two 8s print ~2.5 lower than drawn.
  - The printed 1 has no base bar or long flag: SILK+ 50-58 mil^2 at (210.8, 299.9) and (235.9, 300.5).
  - Both are the original's font and spacing; the whole line's ends match.
- **"REV 3"**: ink x 246.7-288.8 / y 249.5-394.6, drawn x 247.0-289.2 / y 251.3-394.0. The best fit is (0, 0).
- **"QVGA"**: ink x 515.5-580.4 / y 434.7-624.4, drawn x 516.8-578.7 / y 436.5-622.0.
  - SILK+ 304 mil^2 at (545.8, 506.4) is the inside of the V near its apex: the original's V is more open than
    KiCad's thick-stroke V. Font.
  - The scratch over the A is damage.
- **U3's pin-1 dot**: ink d 15.4-17.0 centred (197.6, 467.3); drawn d 15.0 at (197.7, 468.3).
- **Hidden X1 / C11 / R1**: under the potting, no print. No other printed text or mark on B: the thick,
  copper-free WHITE blobs were looked at. F has no silk.

### Fab marks (B.Fab)
- UL, JK1, the triangle, 94V-0 and 1519 sit at their printed places and sizes (`B_fab.png`). UL runs partly into
  the burnt copper area beside H1.

### DRC
- The bridging windows (the F window, the potting circle, U2's window) are as the photo shows. The copper items
  and text_height are step 8.
