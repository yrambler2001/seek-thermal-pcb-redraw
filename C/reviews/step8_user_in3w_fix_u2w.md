# Board C step 8, the user's review batch 1: fixer u2w (In3 west + In3's outer sides, 2026-11-30)

Opus; ~256k tokens, 80 tool calls. The fixer's final report (saved by the orchestrator). The user's comments 15-19, 22,
24-26, 30 (`step8_user_review_comments_1.md`) and the rule "all 4 sides ... straight line without extra small angles"
(In3's whole outer outline). `C/decisions/zones/in3.yaml`, `C/decisions/rules/in3.yaml`. In parallel with u2e. No
reviewer this time (the user checks).

- **15** bottom-left: one arc R 117.32 about (134.37, 336.16), tangent to both sides, fitted to 19 outer-edge points
  (rms 1.69; the chipped photo edge up to 3.3 outside the arc below H5, the arc up to 3.2 beyond it near a118).
- **16** the flat cut above H5 (y 350.25) removed: H5's knockout ends the strip as a wedge to y ~359 (+71 mil^2, dark).
- **17** bottom: one line y 453.48 (the length-weighted mean), replacing 453.77 E and the rising line W.
- **18 / 19** rule R303: hole clearance 12.1 for VW002 (CAM_DATA7, the only via of its net) on In3 (knockout r 15.8 ->
  15.2): the necks VW001-VW002 2.02 -> 2.62, VW002-VW005 2.05 -> 2.65 (fill 2.58 / 2.61); the limit for min_width 2.5
  is 12.22 (0.1 kept for KiCad's circle approximation); the photo: VW002's knockout ~15.0, VW001 / VW005 ~15.7 / 15.4,
  necks 2.39 / 3.09.
- **22 / 26** Z301's edge straight VCW023 -> VCW026, Z302's parallel 2 E of it; the two knockouts overlap at (630.65,
  310.6): the zones stay apart.
- **24 / 25** Z302's NW tip: 11 traced points -> a line through VCW016's centre (614.9, 216.0) -> (646.99, 183.92);
  VCW016's knockout rounds the tip (+~40 mil^2).
- **30** Z303's E edge (663.5, 382.52) on g10 -> VCW034 -> VCW036 -> (668.3, 441.65) on g11: their knockouts make it
  (+12.5 mil^2).
- **Outer sides (Z301)**: top y 26.11 (top-left arc -> the H2 chord; TH1's knockout interrupts), right x 1354.30 (y 81.59
  .. 395.82), bottom y 453.48 (x 134.37 .. 570.45 and 800.8 .. 1296.49), left x 17.05 (y 161.63 .. 336.16); right corners
  one chord each inside the knockouts ((1295.0, 26.11) -> (1354.3, 81.59) at H2, (1354.3, 395.82) -> (1296.49, 453.48)
  at H3). The old flat ends (right edge y 100.95 / 374.15, the bottom band's cut before H3) gone: the thin copper runs
  to y ~86 / ~388 and x ~1288 (+54 / 55 / 38 mil^2, dark); H2's / H3's knockouts stop 1.7-2.2 short of the side lines,
  the chords cross only sub-min_width copper.
- **Extra, same kind**: fz3b's traced notch at TH1 in the top edge removed: KiCad's spike between TH1's knockout and the
  edge back (+25 mil^2, dark).
- The bottom notch below P0_0 (x 570.45 / 800.8) kept (the orchestrator's note; a question), only its bottom corners
  moved to y 453.48.

**Self-check** (`--work u2w --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck In3 14 joined, 0
open / extra, 2 loose (Z304 / Z305 by design), as shared; Z301-Z305 one fill piece each; P_S (Z302) not joined to Z301.

**Crops** `work/C/views/u2w/` (`before_*` shared, `after_*` u2w, `cmp_*` side by side): 15_16_corner, 17_bottom, 18_19,
22_26, 24_25, 30, sides_tr, sides_br, sides_th1; questions `q_bottom_notch.png`, `q_strip_g10_g09.png`.

**Questions**: (1) remove the bottom notch below P0_0? (2) the strip between g10 / g09 (x 547-640, y 285-372) is still
left out by the outline (bare laminate): a hand cut or not?
