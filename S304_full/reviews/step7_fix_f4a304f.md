# S304_full step 7: fixer f4a304f (2026-12-03; review r4a304f W1, W2)

Saved by the orchestrator from the fixer's final message. Private build `f4a304f`: no PROBLEM line, readback 0
differences, DRC counts unchanged. Files: `decisions/parts/bottom.yaml` (TP18), `decisions/parts/holes.yaml` (H3),
`decisions/graphics/mask_bottom.yaml` (new, GMB01). Notes appended to TP18 and H3; GMB01's note holds the evidence.
Not touched (the orchestrator: known differences): D1 (L1-L3), D2 (U2), the F window's chamfer endpoints.

## W1, TP18's position: applied
- The printed opening re-measured (`measure.py circle B.Mask`, S channel, thr 120): centre (483.393, 555.904), d 26.10,
  72 / 72 rays; at thr 100 / 140 and on the grey channel the centre stays within 0.1.
- TP18 `at` [483.37, 555.83] -> **[483.65, 557.99]** = the print minus the board's B mask shift (-0.26, -2.09) (review
  (483.66, 557.97) from TP1-TP17's own offset; drafter (483.65, 557.99)).
- Its label is hidden (no position); its B.Fab reference moved with the part. The pad (GND, inside the GND pour) moved
  with it: DRC 0 unconnected, no clearance item, the B.Cu pour continuous round it.
- maskcheck B over 455..512 x 530..585: before WHITE 55 + OPEN+ 21 mil^2; after 0 / 0 / 0.

## W2, H3's B opening: applied, with two deviations
- Re-measured: the first S-channel crossing on 72 rays from (564.5, 540.0), thr 120: least-squares circle (564.50,
  539.90), d 88.38, rms 0.85 (review (564.53, 539.96), d 88.22). The edge is a slight two-lobed oval (r ~45.2 lower
  right / upper left, ~42.7 lower left / upper right): a build with the least-squares circle left two OPEN+ spots
  (10.3 / 5.2 mil^2, up to 2.1 thick) at the narrow ends.
- Deviation 1: the minimax circle instead: photo centre (564.52, 539.86), r 43.97, every edge point within +-1.29
  (under maskcheck's 1.5 tolerance; one trace glint dropped). **GMB01**: B.Mask filled circle c [564.78, 541.95], r
  43.97 (d 87.94) (review (564.85, 542.00), d 88.2).
- Deviation 2: H3 got **`mask_pads: {1: -1.0}`**, not a part `mask: -1.0`: H3's land type sets the pad's own `mask: 0`,
  which overrides a part-level margin. Readback: H3's own opening d ~84.6, 1.31 from GMB01's centre: 1.31 + 42.31 =
  43.62 < 43.97, inside the circle.
- maskcheck B over 510..620 x 485..600: the crescent (WHITE 203 mil^2 at (590.2, 568.5)) gone; OPEN+ 0, SILK+ 0; the 10
  WHITE left (289 mil^2) were there before (glints along the DATA6 / DATA7 traces above H3, cu 40-71 %; one cu-100 %
  spot at (612.7, 590.6) outside the opening); two spots at the circle's top right smaller (20.6 -> 9.2, 9.6 -> 8.1).
- maskcheck F over the same box unchanged (1 WHITE, 134 mil^2).

## DRC (f4a304f)
232 items, 0 unconnected, as the review build r4a304f: 199 solder_mask_bridge (all from the F window GMT01), 16
text_height, 16 text_thickness, 1 via_dangling (V057). GMB01 adds no bridge item. (The F-window bridge items are
attributed to different copper items from build to build; the same reshuffle shows between the drafter's and the
reviewer's builds of identical decisions.)

Check crops in `work/S304_full/views/f4a304f/`: `tp18_before.png`, `tp18_after.png`, `tp18_bcu_after.png`,
`h3_before.png`, `h3_after.png`, `h3_after_lr.png`, `h3_after_ll.png`.
