# Board B steps 1-2: independent review rv12b (frame, outline, holes; 2026-11-30)

Opus; ~296k tokens, 85 tool calls. The reviewer's final report, saved by the orchestrator. Photos and the drawing
only (r12b's notes not read); no project files edited. Scripts / fits `work\B\rv12b\`, crops `work\B\views\rv12b\`.

| # | Class | What |
|---|---|---|
| 1 | ok | frame scale / rotation |
| 2 | ok | U2's lands on an exact 0.8 mm grid, not the 1-mil pattern (agrees with r12b) |
| 3 | doubtful | the photos stretch differently in x and y (x 0.32 % larger than y) |
| 4 | info | J2 0.5 mm pitch (not 0.65) |
| 5 | ok | top / bottom / left / right edges |
| 6 | ok | top-left R 158.9 |
| 7 | ok | bottom-left R 125.05 |
| 8 | doubtful | right corners one R 9.7 |
| 9 | doubtful | layer photos misaligned up to ~3 mil near the board ends |
| 10 | ok | H1-H3 centres, pads, drills |
| 11 | ok | no inner pads at H1-H3 |
| 12 | list | holes not drawn yet (step-3 / mechanical), incl. M1 |
| 13 | info | mask stops ~5-7 short of the left edge (step 7) |

**Frame (B.Cu)**: all 100 balls fitted, 88 clean, median d 15.43. rms px exact 0.8 mm vs 1-mil pattern: B.Cu similarity
2.03 / 3.15, separate x / y 1.69 / 2.91; B.Mask (39 clean) 2.53 / 3.50, x / y 1.85 / 3.01; the best whole-mil
rounding 2.40. 320.309 px/mm, -0.0769 deg (drawn 320.319, -0.0774). Balls through the drawn frame on an exact grid:
rms 0.23 / 0.27 mil (worst 0.74); first-corner ball (590.37, 52.49). **Finding 3**: with separate scales the photos
read x 0.32 % larger than y (B.Mask 0.43 %); top side the same (J2 pitch 19.76 = 0.502 mm; U5's 1.27 mm row 150.32
for 150.00, +0.21 %); mounting holes 1122.81 x 314.44 mil = 28.519 x 7.987 mm (C's pattern 28.5 x 8.0). One uniform
scale as on C: x lengths ~0.07-0.16 % long, y ~0.16 % short (up to ~2 mil on the length, ~0.75 on the height); no
change suggested unless separate scales are wanted.

**Straight edges** (where the board surface ends): top y ~-0.1 (mask photos x 250-1200: +1.0 .. -1.0; drawn 0);
bottom ~472.1 (F.Mask, @3Top2, In2, In3; 472.4-473.9 near x 1350; drawn 472.39); left 0 +-1 (blurred band on F.Cu,
In1, In3, B.Cu); right 1383.5-1384.3 mid-height (drawn 1383.89). All within ~0.5. Every photo has a blurred band 0-10
outside the edge and its own black cut-out start: neither counted as board.

**Left corners** (arc tangent to the drawn edges, per photo): TL R 155.7-164.2 (F.Cu 159.1, In1 155.7, In3 162.6, B.Cu
164.2, F.Mask 161.4, B.Mask 155.7, @3Top2 161.8, @4Bottom2 162.7), median 161.6 = 1.1 inside the drawn arc at 45 deg;
F.Cu (the photo under the outline) agrees with 158.9. BL R 121.5-132.7, median ~125.8: 125.05 fine. On In2 / In4 /
B.Cu the black cut-out runs 1-3 inside the TL arc: the cut-out's straight pieces, not the edge.

**Right corners (doubtful)**: the photos tilt slightly against the frame near the right end (right edge x ~1382.7 at
y 25, ~1384.5-1385 at y 447; top at x 1350 y ~-1; bottom y ~473). The visible TR reads R ~13-15 (In2, B.Mask, @3Top2),
BR ~6-9. One R 9.7 is ~1.5-2 outside the visible TR on B.Mask and ~2-3 inside the visible BR on In2 (the line over
the board photo: the user's complaint on C, here too small for 1x). Suggestion: straight edges and one radius (the
tilt = photo distortion, as on C); re-check after step 4a's per-layer registration; ask the user with the crops.

**Photo misalignment (doubtful)**: left end: In3's hole centres 2.1-3.6 higher than In2's; In4's plane clearances
(+1.3..+2.2, +1..+1.5) from In1's; B.Cu ring centres (+0.05..+0.6, +1.0..+2.1) from F.Cu's while the drills agree
within 0.5 (as on C); bottom-right B.Cu shows material to x ~1388.5 / y 478. Re-read corners after step 4a.

**Mounting holes**

| Hole | drawn | F.Cu ring centre | F ring d | B ring d | drill d F / B |
|---|---|---|---|---|---|
| H1 | (180.72, 74.11) | (180.75, 74.17) | 96.32 | 95.36 | 62.68 / 62.49 |
| H2 | (1303.53, 74.88) | (1303.58, 74.92) | 96.33 | 95.54 | 64.46 (rough) / 63.11 |
| H3 | (1303.81, 389.32) | (1303.82, 389.37) | 96.05 | 96.19 | 63.18 / 63.08 |

Pad 95.8 / drill 62.7 fine (means ~95.97 / 62.9); drills (-1.4..+0.1, +1.2..+1.5) from the F rings (fab registration;
centres follow the rings as on C). In2 / In3 no copper round the holes, In1 / In4 no pad: no inner pads correct; the
plane clearance a circle d ~81 round the drill (In1 80.7-81.1, In4 81.0-81.9): ~9 mil gap (step 6).

**Holes not drawn** (centre; hole d; ring F / B): plated left end (51.2, 196.0) hole 41.0 / 39.6 (In2 37.7 inside the
plating), ring 53.2 / 53.0; (51.0, 372.5) 41.0 / 39.9 (In2 37.6), ring 52.9 / 52.7. Plated mid-board (C's two wired
holes): (514.0, 48.1) 42.4 / 40.5, ring 57.2 / 56.9; (474.5, 362.6) 41.5 / 40.8 (In3 39.6), ring 60.1 / 59.8.
Unplated d ~29-30 (In2 / In3): left edge (67.2, 140.1) 28.8, (30.0, 255.7) 29.2, (29.2, 320.4) 29.5 / 29.0; bottom
edge (68.5, 426.5) 29.2 (In3 only), (121.4, 444.0) 29.0-31.7, (198.6, 444.6) 29.9 / 28.6, (257.9, 444.8) 29.05: 9 at
the left end (7 NPTH, 2 plated). M1 (299.3, 157.6) NPTH d ~30 (29.0-30.6), copper-free circle d ~46 on F / B: not
among the 9; make sure it is drawn. Fiducial-like lands not surveyed.

Crops `work\B\views\rv12b\`: frame f1_u2_cornerA_grid / f1_u2_cornerK_grid; right corners f2_tr_corner, f2_tr_corner_bmask,
f2_br_corner, f2_br_corner_bmask; misalignment f3_reg_In2_hole, f3_reg_In3_hole, f3_br_bcu; J2 f4_j2_pitch; left corners
ok_tl_corner, ok_bl_corner; tiles tl_corner, tl45, tl195, tl245, tr_corner, br_corner, top_edge_x700, right_y236,
left_y215, leftend, h1_layers, j2_fcu, u2_bcu, ov_*.
