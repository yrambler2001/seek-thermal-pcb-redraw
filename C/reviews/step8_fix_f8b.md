# Board C step 8: fixer f8b (2026-11-29)

Opus; ~158k tokens, 50 tool calls. The fixer's final report (saved by the orchestrator). Findings rr8 W1-W3 / D1 (pad
pockets, one side each ~1 mil off); each re-measured on the photo. Only the four entries' `gap` changed, to a per-side
list `[N, E, S, W]` (the new tool option), each noted `FIXER f8b (2026-11-29, review rr8 ...)`: `JBW002` / `JBW008`
(`joins/bcu_west.yaml`), `JFE022` / `JFE023` (`joins/fcu_east.yaml`).

| finding | measured | change |
|---|---|---|
| W1 C2.1 (B.Cu) | 19 vertical cuts along both N pockets' straight parts: pour edge y 244.06-244.62 raw (mean 244.25; drawn 243.15); S 9.0-9.2 design, W standard, E dark to R2's lands (no effect) | N 8.95 -> **7.9**: `[7.9, 8.95, 8.95, 8.95]` |
| W2 C26.1 (B.Cu) | cuts at y 412-417: the SW arm's W edge x 587.75-587.92 raw (mean 587.81; drawn 586.54); S standard | W 8.95 -> **7.7**: `[8.95, 8.95, 8.95, 7.7]` |
| W3 R22.1 (F.Cu) | land as drawn; W pocket edge 946.01-946.21 raw (gap 9.42-9.62 design, mean 9.55); E 982.56-982.58 (gap 7.8); S standard; N open (the pour stops at the top pull-back) | `[8.75, 7.8, 8.75, 9.55]` |
| D1 C14.1 (F.Cu) | 12 cuts: N pour edge y 241.72-241.95 raw (gap 7.95-7.97 design vs 8.75; +-0.12) | N 8.75 -> **7.95**: `[7.95, 8.75, 8.75, 8.75]` |

**Self-check:** no PROBLEM line, readback 0; DRC 0 / 0 / 3 excluded; trackcheck F.Cu 48 / B.Cu 119 joined, 0 open, 0
extra, 0 loose. zonecheck (land + 18 boxes, mil^2, tol 1; before = r8y): C2.1 MISSING 12 -> 0, EXTRA 14 -> 16; C26.1 10 ->
0, 15 -> 15; R22.1 0 -> 0, 30 -> 5; C14.1 4 -> 4, 12 -> 12 (at tol 0.5: C2.1 36 -> 11 / 25 -> 32, C26.1 16 -> 4 / 46 -> 46,
R22.1 30 -> 20 / 44 -> 23, C14.1 21 -> 6 / 37 -> 38). C2.1's EXTRA rise: the NE corner where the pocket opens into the
channel to R2 (~(137.7, 246.7), 4.2 -> 5.7) and a 1-mil sliver on the N spoke's W edge ((115.0, 248.4), 5.6: the photo's
spoke ~0.6 E of the drawn one, noise): zoom-level.

**Doubtful:** C2.1 N 7.9 rather than the review's 7.65 (its NE samples fell where the pocket rounds off at the spoke);
C26.1's E arm reads +0.7 (9.6 design) at the ~0.6 limit (the reviewer: +0.6, noise): kept, noted; C14.1's 0.8 just
above the limit, 12 cuts within +-0.12: applied.

Crops `work/C/views/f8b/`: `sheet_B_r8y.png` / `sheet_F_r8y.png` (before), `sheet_B_f8b.png` / `sheet_F_f8b.png`
(after), close-ups `c21_draw_before.png`, `c21_draw_after.png`, `c261_draw_before.png`, `r221_draw_before.png`,
`r221_top_before.png`, `c141_draw_before.png`.
