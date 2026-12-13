# S304_half step 7: fixer f4a304h (2026-12-03; review r4a304h W1, W2)

Saved by the orchestrator from the fixer's final message. Private build `f4a304h`: no PROBLEM line, readback 0
differences; DRC 226 before and after (solder_mask_bridge 199, text_height 20, clearance 6, annular_width 1), 0
unconnected: no new item type.

## W1, P3's land openings (B.Mask): applied at [1.0, 2.3] (the review: ~3 per end)
- `parts/bottom.yaml` P3 `mask: 1.0 -> [1.0, 2.3]` (FIXER note). The land type's pads are 7.25 x 37.55: the pad's x
  across the land (board y), y along it (board x). All 28 openings (incl. the 4 MP tabs) 9.25 x 39.55 -> 9.25 x 42.15,
  r 1.0 corners; the build reports "mask xy openings: 28 pads".
- Method: S channel, threshold 120 (the board's 1.9 convention); profiles at the design point + the fab shift (0.40,
  1.10): 5 per end, 7 per side; ends with drawn copper beyond them (traces, via necks, T-bars) left out.
- Why not ~3 per end: the review's clean ends are all +x ends (left row inner, right row outer); the openings sit
  off-centre in x beyond the fab shift: left row -x ends median 1.46 (6), +x ends 3.14 (12) (~+0.9 off-centre); right
  row ~+0.15 off-centre (-x ends 2.10 / 2.62 = the MP tabs only, +x ends 2.67 (14)).
- Opposite ends averaged: the 6 lands with both ends clean (P3.2, P3.24, the 4 MPs) give 1.95-2.56 per end, median
  2.22; `measure.py cut --thr 115 --dark` P3.24 41.38 / 41.49 long, P3.2 41.81 (1.9-2.1 per end; the review's longer
  cuts, median 43.4, include ends where traces leave). Per row (-x median + +x median) / 2 = 2.30 (left), 2.51 (right):
  2.3.
- Sides: 19 lands with both sides clean, median 1.11 (0.80-1.64), within noise of 1.0: kept. The web between openings
  stays 6.5 (direct web cuts 5.3-6.9, mostly 6.0-6.6).
- MP tabs 2.04-2.56 per end (mean 2.34) vs 1.95 / 2.10 for the signal lands: not clearly different, no `mask_pads`.
- Threshold sensitivity: S 105 / 135 -> ends 1.98 / 2.50, sides 0.84 / 1.51.
- Left: a centred opening cannot follow the off-centre ones: on the left row the drawn ends are ~0.6 short at the inner
  ends and ~0.6 long at the outer ends at 16x; the right row's outer ends fit.

## W2, TP1's designator: applied
`labels/bottom.yaml` TP1 `at: [183.95, 441.9] -> [179.85, 441.9]` (the string stays "TP1"). `measure.py edges B.Mask
--ch s --thr 100` on 10 rows at y 424-460: ink left edge median 169.35, right 188.67 (8 rows; two merge with TP1's
opening): ink centre 179.01; the drawn glyph centre sits at `at` - 0.85 -> 179.86 (as the review).

## Checks
- The 199 solder_mask_bridge items are KiCad's cap: the P3 openings checked geometrically from the readback: each
  touches only its own land's net; the 21 teardrop pieces inside them only their own land's net. Nothing bridges.
- maskcheck B, P3 box 560-716 x 200-432 (r4a304h -> f4a304h): WHITE 2473 -> 2037 mil^2, OPEN+ 0 -> 0, SILK+ 0 -> 0 (the
  WHITE at the left row's inner ends x 611-613 gone; what is left at x 560-570 / 657-665 is copper-edge glints).
- maskcheck B, TP1 box 160-215 x 410-472: SILK+ 41 -> 0 (4 blobs -> 0), WHITE 558 -> 514, OPEN+ 0.

Check crops in `work/S304_half/views/f4a304h/`: `post_P3_all.png`, `post_P3_Lin_300.png`, `post_P3_Lout_395.png`,
`post_P3_Lout_345.png`, `post_P3_Rout_300.png`, `post_P3_Rin_300.png`, `post_MP_tr.png`, `post_TP1.png`, `pre_P3_*.png`,
`pre_TP1.png`, `mc_P3_r4a304h.png`, `mc_P3_f4a304h.png`, `mc_TP1_r4a304h.png`, `mc_TP1_f4a304h.png`.
