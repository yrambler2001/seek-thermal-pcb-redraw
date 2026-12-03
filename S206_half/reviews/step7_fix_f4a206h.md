# S206_half step 7: fixer f4a206h (2026-12-03; review r4a206h W1, W2)

Saved by the orchestrator from the fixer's final message. Private build `f4a206h`: no PROBLEM line, readback 0
differences; DRC 224 before and after, 0 unconnected (annular_width 1, solder_mask_bridge 199 = KiCad's cap,
text_height 22, track_dangling 2): no new item type.

## W1, P3's land openings (B.Mask): applied
- `parts/bottom.yaml` P3 `mask: 1.5 -> [1.45, 2.8]` (FIXER note). The land type's pads are 7.25 x 37.55: the pad's x is
  across the land, y along it. Each of the 28 openings (incl. the 4 MP tabs) 10.25 x 40.55 -> 10.15 x 43.15, r 1.45
  corners; the build reports "mask xy openings: 28 pads".
- Rule: the opening edge = the inner side of the light rim (as the 0402s); opposite sides averaged (the fab shift
  cancels).
- Along the land 2.8: 16 lands with both ends readable, median 2.79 (13 clean: 2.86, 2.67-3.26); three low readings
  (0.70-1.76) from tin residue (those ends look like the others on the crops); single ends L median 3.03 (22), R 2.42
  (17), mean 2.73; gray profiles on P3.9 / P3.19 2.65-2.8 per end after the fab shift.
- Across 1.45: 21 lands with both sides readable, median 1.44 (1.08-1.60); the web between neighbouring openings now
  5.60 for all 26 pairs (the drafter's profiles 5.5).
- MP tabs share the value: their ends sit in pour copper (no laminate band): the tin edge 2.65-3.2 per end (~2.9);
  their sides facing pins 2 / 24 / 1 / 23 read 1.1-1.4. Not drawn: their outer sides (at the row ends) read ~2.4-2.95,
  ~1.2 more than a centred opening gives (one-sided; `mask_pads` would narrow the inner web): a ~1-1.5 dark band above
  the top MPs' openings on the crop.

## W2, the UL mark on B.Fab: applied
GFB05 in `graphics/fab_bottom.yaml` (one header line added): a filled 69-point polygon, box x 177.95-215.15, y
11.85-67.25, traced on B.Mask@Parts ink edges (rows every 1 mil, columns every 2; S < 80 against mask over copper, S <
110 at the top against the dark mask), inset 0.25 as the other marks: the rounded top (y 11.6), the notch at the top
right (the right part starts at y ~20), a wedge slit from the right (tip (204.8, 36.9)), the thin slanted slit from the
left (ending (200.8, 50.6)), a slanted bottom edge. The light band at y 16.2-17.9 is the copper edge under the mask
(left out). On the overlay it sits on its print like GFB01-GFB04.

## Checks
- Mask bridges hidden by the cap, checked geometrically from the readback: each P3 opening exposes only its own net
  (the "no net" hits are the teardrops of each land's own trace, which carry the land's net in the .kicad_pcb).
- Silk: the P3 label 5.24 from the openings.
- maskcheck P3 box (562-716 x 205-433), r4a206h -> f4a206h: with the frame's classes OPEN+ 1220 -> 1511, WHITE 1253 ->
  1108 (the added OPEN+ = the dark bare-laminate band inside the end openings, h 63-73, S 80-103, V 73-129); with
  `--hlam 80 --slam 125 --dark 75 110 135` OPEN+ 4 -> 35 (6 slivers <= 10 mil^2, 1.5-2.2 thick, mostly at the left row's
  inner ends x 612-614), WHITE 1925 -> 1761; SILK+ 0 both.
- maskcheck UL box (170-222 x 5-75): unchanged (B.Fab is not compared).
- (Orchestrator: the B dark class h <= 75 / S <= 110 / V <= 135 was tested on the whole board: OPEN+ 11897 -> 4765 but
  WHITE 36622 -> 45922 here (the dark potting dome / scorch): not set on S206_half; set on S206_full.)

Check crops in `work/S206_half/views/f4a206h/`: `post_P3_all.png`, `post_P3_r300.png`, `post_P3_l300.png`,
`post_P3_r395.png`, `post_P3_tr.png`, `post_MP_tl.png`, `post_MP_br.png`, `post_MP_bl.png`, `post_UL_parts.png`,
`post_fab_parts.png`, `post_UL_mask.png`, `mc_P3_f4a206h_default.png`, `mc_P3_dark_f4a206h.png`,
`mc_P3_dark_r4a206h.png`, and the matching `pre_*.png`.
