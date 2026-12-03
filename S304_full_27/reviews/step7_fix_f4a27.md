# S304_full_27 step 7: fixer f4a27 (2026-12-03; review r4a27 W2 and the C5 note)

Saved by the orchestrator from the fixer's final message. Both changes are in `decisions/labels/bottom.yaml`, with
FIXER f4a27 notes appended to both entries; the review's W1 (openings trimmed round tented vias) was applied by the
orchestrator (`board.yaml mask_via_trim: {B: 7.56}`) and only checked here. Private build `f4a27`: no PROBLEM line,
readback 0 differences, DRC 287 / 0 unconnected with the same counts as before.

## 1. W2, C4's designator: applied
- `at [374.18, 161.41] -> [374.25, 161.10]`, `size [21.0, 21.23] -> [18.9, 21.72]`, `thick 5.25 -> 4.72`.
- Printed ink (S 110 column / row profiles every 0.5-1 mil; gray >= 150 agrees within 0.2): the C 147.12-172.29 (25.17
  tall), the 4 147.55-172.17, the string x 353.57-393.93.
- Size: the review's 18.9 / 4.72 kept. The other C's measured the same way: C6 28.73, C7 28.43, C2 27.92, C1 27.89, C5
  ~27.0 (mean ~28.0) against 26.25 drawn (ratio 0.94) -> 25.17 x 0.94 = 23.6 = h + t.
- w 21.72 (not 21.58): drawn length = printed - 0.5 = 39.86 (the class rule).
- Position: centred on the printed box (as the other designators), not the review's y 159.92 (that keeps the top and
  leaves the bottoms 1.3-1.4 above the print). Readback: drawn box x 353.81-393.68, y 147.44-171.96, centre (373.74,
  159.70); printed centre (373.75, 159.70): the drawn ink sits 0.25-0.33 inside the print on every side.

## 2. C5's designator: applied
- `at y 200.36 -> 201.17` (0.81 down; the review said ~200.9).
- The printed C reads 186.58-213.63 (centre 200.12; gray 186.83-213.43); the 5's top 186.98. Bottom read at x 319-320
  away from V005's rim; the ink at x 290-291 running into the opening taken as a spill; the 5's lower ink is the ring
  round V004's bubble, left out.
- Readback: drawn box 186.99-213.24, centred on the printed C; its top 0.75 clear of C5.1's drawn opening edge (186.24),
  0.10 clear with the fab's mask shift (186.89). At y 200.9 it would still overlap the shifted opening by ~0.17. The
  reviewer's silk-over-opening check now finds none (C5 had 1.24 / 10.5 mil^2 before).

## Checks
- DRC: clearance 71, solder_mask_bridge 199, isolated_copper 3, text_height 14: no new type.
- maskcheck B round C4 (box 345-402 / 140-180) vs the frozen build: SILK+ 5 blobs / 76 -> 3 / 46 mil^2 (KiCad's 4 shape
  left); OPEN+ 0; WHITE 277 -> 315 (the original font's bolder strokes beside the thinner drawn stroke); one new WHITE
  sliver (387.9, 160.1) 9.2 mil^2, the inside of the C's back (printed 7.3 wide vs drawn 4.72: KiCad's 25 % cap).
- maskcheck B round C5 (box 272-332 / 180-218): SILK+ 110 -> 100; WHITE 159 (same blobs); OPEN+ unchanged (4 / 33,
  land-edge slivers).
- W1 (trims): the build trims C1.1, P3.MP, P3.24, P3.13, P3.11 and P3.9, each to 7.55 from its via centre. maskcheck
  skips a 20-mil disc round every via (the trims fall inside it); on the 1x crops the trimmed edges follow the photo's
  arcs round V017, V037, V041 and V058.

Check crops in `work/S304_full_27/views/f4a27/`: `c4_before.png`, `c4_after.png`, `c4_photo.png`, `mc_C4.png`,
`c5_before.png`, `c5_after.png`, `c5_top_before.png`, `c5_top_after.png`, `c5_photo.png`, `mc_C5.png`, `w1_C1.png`,
`w1_P3_11_13.png`, `w1_P3_24_MP.png`.
