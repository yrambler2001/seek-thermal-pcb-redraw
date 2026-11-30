# Board C step 8, the user's review: drafter n27b (N27WP as the designer drew it, 2026-11-30)

Opus; ~272k tokens (two rounds), 64 tool calls. The drafter's final report (saved by the orchestrator). The user: "can
we actually try to repair the n27wp text so it is more like designer drew it? it is copying the copper exactly
currently which causes the incomplete lines etc"; then "font likely has to be single diameter and single height". No
reviewer (the user checks).

**Method:** a stroke font: each letter a few strokes on the photo's stroke centrelines (least-squares lines / circles
through `measure.py` cut centres), **one width 2 mil** (0.0508 mm; 262 cuts on the full-width parts: raw median 1.75,
middle half 1.59-1.97, + the F.Cu offset 0.2 = 1.95; the W's hairline ~0.75 raw not counted), **one height**: top line y
47.96, baseline y 68.96 (21.0 centre to centre; copper y 46.96-69.96; per-letter readings tops 47.42-48.75, bottoms
68.56-69.41, mean 47.97 / 68.94), round ends; free ends and corners on the two lines.

| letter | entry | shape | geometry |
|---|---|---|---|
| N | GF01 | polyline | (326.80, 68.96) -> (326.93, 47.96) -> (342.74, 68.96) -> (343.62, 47.96) |
| 2 | GF02 | arc (bowl) | centre (357.62, 54.06), r 6.10, -152.4 .. 46 degrees |
| 2 | GF03 | polyline | (361.86, 58.45) -> (352.61, 67.37) -> (351.54, 68.96) -> (361.72, 68.96) |
| 7 | GF04 | line (bar) | (374.15, 47.96) -> (383.82, 47.96) |
| 7 | GF05 | arc (stem) | centre (420.24, 76.87), r 46.5, -141.56 .. -170.21 degrees |
| W | GF06 | polyline | (389.20, 47.96) -> (395.74, 68.96) -> (403.33, 47.96) -> (411.32, 68.96) -> (417.83, 47.96) |
| P | GF07 | polyline | (424.92, 68.96) -> (424.99, 47.96) -> (434.21, 47.96) |
| P | GF08 | arc (bowl) | centre (434.21, 53.89), r 5.93, -90 .. 90 degrees |
| P | GF09 | line | (434.21, 59.82) -> (424.95, 59.82) |

N / W keep their measured centrelines (within 0.21 / 0.67), ends and corners where they meet the two lines; the 2's
bowl moved down 0.53 (its diagonal with it; the steeper foot kept); the 7 up 0.73 (bar on the top line, the curved stem
continued to the baseline); the P down 0.34 (stem continued to the baseline).

**Different from the photo on purpose:** the tapered tips full width to the lines (P stem +2.4, N left stem +1.7, 7 stem
+1.2, W outer tops +1.9 / +1.0); the W's hairline at 2; no thick / thin contrast; the 2's filled inner corner and the W
apex's filled wedge not drawn; the 2's bowl / P / 7 shifted up to ~0.7. zonecheck (tol 1): MISSING 4 mil^2 (the N's
inner corner), EXTRA 34 mil^2 in five spots (the raised 7 bar, the W tops, the P stem, the W's hairline at full width).

**Self-check** (`--work n27b --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; the pocket
unchanged (the letters >= 7 inside it).

**Doubtful:** the W's points are on the lines, not at the crossings of its measured centrelines (3.1 above the top line
at the apex, 0.9 / 1.4 below the baseline at the valleys: read as blunt by design); the 7's top-right corner ~0.7 right
of the photo's; **2 mil is below most fabs' minimum** (step 9 list).

**Crops** `work/C/views/n27b/`: `word_photo_before_after.png` (photo / before / after), `word_after_strokes.png` (the
strokes at their width, the two lines green), `chk_N27.png`, `chk_WP.png`, `zc_before.png`, `zc_after.png`.
