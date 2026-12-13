# Board C step 8, the user's review batch 1: fixer u2f (F.Cu outer sides, 2026-11-30)

Opus; ~243k tokens, 83 tool calls. The fixer's final report (saved by the orchestrator). The user's rule "all 4 sides
of In1/2/3/4/F/B should be straight line without extra small angles". `C/decisions/zones/fcu_west.yaml` (ZFW01, ZFW03),
`fcu_east.yaml` (ZFE01): outer outlines and notes only (joins, holes, pockets untouched). No reviewer (the user checks).

| side | line | pours on it | change |
|---|---|---|---|
| top | y 25.61 (raw 25.71, the length-weighted mean of both halves) | ZFW01 x 153.5-736, ZFW03 x 801.4-808.3, ZFE01 NE strip x 840.2-848.7 and the main band to the H2 chord | ZFE01 25.59 -> 25.61 |
| bottom | y 453.07 (raw 452.97, pull-back 18.94) | ZFW01 x 118.3-646.6, ZFE01 x 796.6-1191.4 | W followed the photo's bow (452.14 -> 453.17), E was 453.41 |
| left | x 17.71 (raw 17.81) | ZFW01 | unchanged; between the two arcs' tangent points, broken by H4's knockout y 175-226 |
| right | x 1353.94 (raw 1353.84) | ZFE01 | unchanged |

- **ZFW01**: start (137.75, 25.61) -> (153.53, 25.61) (the top-left arc's tangent point); (646.64, 453.17) -> y 453.07;
  the bow vertices (494.3, 453.17), (122.0, 452.14) removed; both old corner arcs and (17.71, 368.0) / (17.71, 172.0)
  replaced by two tangent arcs: top-left R 135.82 about (153.53, 161.43) (30 points, rms 0.48, -0.70 .. +1.14),
  bottom-left R 100.59 about (118.3, 352.48) (20 points on the chipped corner, rms 0.81, -1.25 .. +1.15), entering H5's
  knockout ring at 141.7 degrees (H5's knockout ends the copper; the old cut to (17.71, 368) gone); 5.3-6.5 from the
  board edge.
- **ZFW03**: the rounded top (801.4, 27.8) .. (808.3, 28.2) -> (801.4, 25.61), (808.3, 25.61).
- **ZFE01**: the NE strip's traced rounded top and the notch beside it ((841.0, 27.67) .. (849.2, 25.59), (840.2,
  29.5)) -> one corner (840.2, 25.61); the strip's E side up to the top line is now C27.1's relief pocket (x 848.7) by
  rule; (1290.0, 25.59) -> (1290.02, 25.61) (the H2 chord stays 45 degrees); the bottom vertices x 1191.4 / 796.64
  453.41 -> 453.07.
- **Right corners** kept: H2 a 45-degree chord inside its knockout; H3 one chord (the strip between H3's knockout and
  the right edge never closes, 1.75 at its narrowest).
- Not reaching a side (left alone): the U5 row and the bay E of x 1191 at the bottom, the parts x 736-801 / 808-840 at
  the top.

**Self-check** (`--work u2f --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck F.Cu
48 joined, 0 open / extra / loose (as shared); every F.Cu zone one piece; fill ZFW01 +152, ZFE01 -114, ZFW03 +7 mil^2,
nothing else.

**Against the photo (small)**: bottom W ~160 mil^2 where the photo's edge bows up (x 98-246, up to 2 thick); bottom E
0.34 up (noise); the two top strips end square on the top line (the photo's round tips ~1 lower, +16 / +7 mil^2); the
top-left corner ~1 fuller near the top on the photo (6 mil^2 at (112, 31.6)).

**Crops** `work/C/views/u2f/before_*` / `after_*`: tl, bl, top_strips, bot_west, bot_east, h2, h3; `after_ne_corner_zoom`,
`photo_top_strips`, `photo_ne_top`, `before_ne_top`.
