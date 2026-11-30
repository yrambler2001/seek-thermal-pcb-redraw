# Board C step 8, the user's review batch 1: fixer u2b (B.Cu outer sides, 2026-11-30)

Opus; ~286k tokens, 121 tool calls. The fixer's final report (saved by the orchestrator). The user's rule "all 4 sides
of In1/2/3/4/F/B should be straight line without extra small angles". `C/decisions/zones/bcu_west.yaml`,
`bcu_centre.yaml`, `bcu_east.yaml`: outer outlines and notes only. No reviewer (the user checks).

- **Top y 26.12** (ZBW01, ZBW02, ZBC01, ZBE01's strip end): the length-weighted mean of the pieces (drawn 26.00 / 26.00
  / 26.15 / 25.7-26.2; the photo 25.91-26.25); ZBE01's round-traced strip top now square on the line.
- **Bottom y 452.94** (ZBW01, ZBE07): ZBW01's five tilted pieces (452.01 at x 114 .. 453.35 at x 800) and ZBE07's
  453.23 -> one line; the photo bows (452.17 W, 453.33 at x 800-925): up to ~0.8 more copper W, ~0.4 less E.
- **Left x 17.72** (ZBW01): the 0.5 step to x 18.22 at y 205 (inside H4's knockout) gone.
- **Right x 1353.75** (ZBE02's pull-back): ZBE03's piece beside U4 (a 3.8 step back at x 1349.96, nothing of another
  net causing it) now on the line: +146 mil^2 where the photo is dark (the largest change); its top cut by U4.5's
  knockout, its bottom-right a square corner at the photo's y 273.2 (L8.2's knockout does not reach).
- **Top-left**: one arc R 135.61 about (153.33, 161.73), tangent (the old arc met the top line with a 6.6-degree kink),
  ~0.6 mean off the photo. **Bottom-left**: one arc R 97.63 about (115.35, 355.31), tangent, ~0.6 mean, replacing the
  old arc + a straight piece + a chord; H5's knockout makes the corner's tip and the end of the left copper above H5;
  4.2 from the board edge at the closest (was 3.76).
- **Right corners**: ZBE02's traced round tip under H2 -> one straight cut (1353.75, 100.3) -> H2's centre; ZBE07's tip
  under H3 -> (1279.4, 452.94) -> H3's centre.
- **Traced ends a knockout can make**: ZBC01's W end now VCW002's knockout; ZBE02's bottom-right U4.4's knockout (+6.7
  mil^2). Left as they were: ZBC01's E end (a free 45-degree edge facing a GND track, nothing of another net to make
  it); ZBW01's E end at x 928 (TMS_SWDIO's knockout already ends it).

**Self-check** (`--work u2b --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck B.Cu
119 joined, 0 open / extra / loose (as shared); fill pieces unchanged (ZBW01 3, the others 1); zonecheck whole board
MISSING 566 -> 581, EXTRA 1198 -> 1401 mil^2 (mostly the ZBE03 strip).

**Crops** `work/C/views/u2b/cmp_*`: tl, bl, right, zbc01_w, zbe01_tip, h2tip, zbe02_bot, h3tip, br, all.

**Questions**: (1) ZBC04 at J1.6 / J1.8 (`before_zbc04_bot.png`): its bottom is the lands' own bottoms (y ~450.7) with a
curved edge between them at y 445.5, not on the side line 452.94: fill down to the line (copper under / between the
lands where the photo is dark) or leave? (2) The ZBE03 strip x 1350-1353.75 now covers dark laminate (one line per
side): confirm.
