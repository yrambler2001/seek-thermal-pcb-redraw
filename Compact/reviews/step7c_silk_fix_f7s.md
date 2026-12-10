# Board B step 7c: silk fixer f7s -- four designator moves after review r7sb (2026-12-01)

Opus; ~124k tokens, 43 tool calls. The fixer's final report, saved by the orchestrator. Build `--work f7s` (then `--drc`): no
PROBLEM line, readback 0, no silk DRC item (total 459 and types as r7xs; the text_height / text_thickness items all there
before). Files: `labels/bottom.yaml`, `labels/top.yaml` (notes `FIXER f7s (step 7c)`). Design coordinates.

| Label | old `at` | new `at` | own part / nearest other |
|---|---|---|---|
| U4 (bottom) | (1302.55, 170.73), rot 0 | (1373.43, 217.15), rot 90 | own 7.5 / J8 44.5 |
| C1 (bottom) | (1251.45, 147.87) | (1297.25, 170.13), centred below C1 | own 6.7 / U4 8.7 (was L1 6.1 vs own 5.9) |
| C26 / C24 / C19 (bottom) | y 419.63 / .65 / .67 | y 430.63 / .65 / .67 (11 lower) | own 17.6 / 16.9 / 17.6; nearest other FID5 37.7 (hidden), else >= 64.5 |
| L7 (top) | x 857.2 | x 873.7 (16.5 right) | own 24.2 / C13 30.5 |

- U4: ink x 1364.1-1380.8, 3.05 from U4's window and 3.06 from the right board edge ("U4" is 16.8 deep, not 16.1: the strip
  leaves 3.0 per side, centred); now the label nearest the board edge (J7 was 5.95).
- C1: 4.10 from the nearest opening, 3.3 under C1's openings; no longer over VE009's hole.
- C26 / C24 / C19: glyphs 3.41 from VCW033 (C24), 2.89 / 3.84 from VCE034 / VCE035 (C19); 34.3 from the bottom edge (10
  lower left C24 3.0 and C19 2.2 from the holes: 11 used).
- L7: the L's stem 2.74 clear of VCE004's hole (10 right left it on the hole: >= ~15 needed); its right end 2.8 past the label
  column above / below.
- On the photo-registered overlay (the original's bottom silk prints ~3.2 left / 4 lower than its mask) C1's label shows ~1.7
  above U4's window (as U4's old label did there); in design 4.9 from the window.
- Left as they were: C14, R10, X1 (no better place); top C13 still over VCE006 (moving it right runs into VCE007; not briefed).

Crops `work\B\views\f7s\`: `u4_c1_{r7xs,f7s}.png`, `row_c26_c24_c19_{r7xs,f7s}.png`, `l7_{r7xs,f7s}.png`.
