# Board C step 7c: bottom mask re-review rr7m (2026-11-29)

Opus; ~153k tokens, 63 tool calls; build `rr7x`, `r7x` for before. The re-reviewer's final report (saved by the
orchestrator). Photo space, the drawing with the fab's mask shift; S = saturation edge at 115, gray = brightness edge.

All six spots **ok** (none off by more than ~1 mil, nothing missing or extra).

1. **U4's window**: top drawn 189.20 vs photo 189.06 (left), 189.42 (over the EP, gray), 189.04 (right) (before 187.30);
   left 1234.00 vs 1233.84, right 1352.05 vs 1352.08, bottom 260.60 vs 260.62 (over copper 259.9-261.2, noisy). The WHITE
   at (1232, 224) is U4.2's trace under the mask.
2. **R2's window**: the three left webs now x 137.05-152.76 (before ~141.7); the +2V8 bar's copper ends ~151.2 (B.Cu),
   the bright rim at each web's end 152.3-152.5; heights within 0.4 (drawn 265.17-268.17 / 281.26-283.96 / 297.21-298.93,
   photo 265.44-268.38 / 281.10-284.15 / 297.22-299.31). The 4.6 mil^2 WHITE at (151.7, 266.8): the mask's own edge rim.
3. **U6's tongue**: deepest point drawn 1118.05-1118.2 vs 1117.4-1118.3; top / bottom 90.5 / 100.7 vs 90.43 / 100.77;
   the window's right edge 1121.24 vs 1121.0-1121.2.
4. **L2 / L5**: all 16 land openings = the land copper, inside their column windows with 2.45-4.0 to spare; all four
   windows' sides within 0.0-0.7.
5. **The webs**: C5.2 | C16.1 drawn 4.55 (263.01-267.56) vs photo 4.2-4.5; C17.2 | C4.1 drawn 4.92 vs 4.0-4.96 (sloping
   lower edge); other sides of C17.2 / C16.1 / C4.1 within 0.3; C5.2's opening ~0.8 left on the photo; C5.2 / C17.2 tops
   0.5-1.0 lower on the photo (unchanged sides, under a mil: not findings).
6. **J1**: J1.1's octagon left 941.65 vs 941.4, right 975.10 vs 975.4, top 379.32 vs 379.38, bottom 403.8 at the trace's
   rim; the other nine lands at 3.0: most sides within 0.0-0.6 (worst J1.7's top 0.84, J1.6's bottom 0.7); the old 1.9
   would be ~1.1 too small on every side.

Crops `work\C\views\rr7m\`.

## Orchestrator's routing (2026-11-29)

All ok; the sub-mil differences at C5.2 / C17.2 accepted. Bottom mask closed.
