# Board C step 6c batch 2: F.Cu fixer fzf1 (2026-11-27)

Opus; ~174k tokens, 66 tool calls. The fixer's final report (saved by the orchestrator):

Both items applied; private build `fzf1` clean (no PROBLEM, readback 0, DRC unchanged from `rfx`).

**1. West D1: N27WP as five single-letter texts** (`C/decisions/graphics/copper.yaml`)
- Old: GF01 one string "N27WP" at [383.1, 59.38], size [20.2, 24.26], thick 2.4.
- New: five texts, all justify center, at y 59.37, h 20.7, thick 1.9; only `w` and `at.x` differ per letter:

| text | letter | at.x | w | photo box, design x | drawn ink x |
|---|---|---|---|---|---|
| GF01 | N | 335.3 | 29.57 | 325.9-344.7 | 325.90-344.70 |
| GF02 | 2 | 358.06 | 19.58 | 350.6-364.6 | 350.60-364.60 |
| GF03 | 7 | 378.65 | 13.53 | 373.2-384.1 | 373.21-384.11 |
| GF04 | W | 403.65 | 30.57 | 389.6-417.7 | 389.61-417.69 |
| GF05 | P | 432.24 | 27.82 | 424.0-441.8 | 424.00-441.80 |

- Height: every letter draws y 47.2-69.8 (the photo's flat tops and baselines).
- Stroke: 63 clean cuts across stems and bars (raw mean 1.70, median 1.69) -> 1.9 design: thick 1.9 for all five.
- Boxes differing from the reviewer's: the 7 starts at 373.2, not 374.5 (its bar's tapered tip at y 48.5); the P's bowl
  ends at 441.8, not 441.4.
- Fitted with a small helper calling KiCad's own text code (`work\C\views\fzf1\glyphbox.py`), every box confirmed on
  the build's readback. The pocket unchanged.
- zonecheck box 318 39 450 78: before (`rfx`) 4 MISSING 137 / 15 EXTRA 330 mil^2; after 7 MISSING 146 / 6 EXTRA 178.
  What is left is font shape no box can fix (KiCad's 7 ends its diagonal mid-box, the original's runs to the left end;
  KiCad's W has a lower middle peak, the original's reaches full height). N, 2 and P sit on the photo's strokes.

**2. East W1: TFC013's end at L6.2** (`C/decisions/tracks/F.Cu/centre.yaml`)
- Path `[[833.6, 186.6], VCE008]` -> `[L6.2, [842.1, 178.1], VCE008]`.
- Measured: the horizontal into L6.2 centre y 177.97 / 177.87 / 177.77 / 177.59 at x 837-840 (~177.8, 0.3 from the
  land centre's 178.1: the end names L6.2); the diagonal x + y 1019.6-1020.0; the corner on VCE008's x + y 1020.2
  (exactly 45 deg).
- zonecheck box 830 165 870 195: before MISSING 22.8, EXTRA 34.4 + 6.3 mil^2; after MISSING 4.2 (the flare into the
  land), EXTRA 5.6 (the rounded corner) + 6.3.
- ZFE01's west tip unchanged (the new corner as far from the tip as the old diagonal, 8.7 centre distance; fill the
  same within 0.003). The 6.3 mil^2 EXTRA at (849.6, 184.6) was there before: the drawn tip ~2.4 further west than the
  photo's (850.2 at y 184.5), KiCad's sharp fill corner, not at 1x.

**Checks**: DRC 63 violations (55 clearances, H5's edge, 2 annular, 2 via_diameter, 2 isolated copper, VCW023
dangling) + 4 unconnected: the same set as `rfx`. trackcheck F.Cu 48 joined, 0 extra, 0 loose.

Crops in `work\C\views\fzf1\`: letters `n27_none.png`, `n27_before.png`, `n27_after*.png`, `zc_n27_before/after.png`;
L6.2 `l62_none.png`, `l62_before.png`, `l62_after*.png`, `zc_l62_before/after.png`; `glyphbox.py`, `draw.log`.
