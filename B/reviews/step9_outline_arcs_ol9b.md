# Board B step 9: outline reader ol9b (the two left arcs, the user's 4a; 2026-12-01)

Opus; ~288k tokens, 59 tool calls. The reader's final report (saved by the orchestrator). Result: **both arcs kept**
(no decision file changed; no change, so no question for the user: the user's step-9 choice 1a).

**Rule** (one for all 11 photos, the arcs and the straight edges next to them): the board's end = the FIRST fall of
green-minus-blue below 17 going outward from 6 mil inside (laminate 25-40, background 0-10), only where >= 1 mil of
background shows before the pipeline's black cut (a board running into the cut only proves it reaches that far);
profiles normal to the drawn outline (registration fields applied), every 2 deg on the arcs. "First", not step 2's
"outermost" (that picked up background blobs: F.Cu's left edge 0..+8). Each arc reading compared with the same photo's
own straight-edge readings near the tangent points (d = arc reading - straight-edge reading; + = beyond the drawn line),
which cancels each photo's own band / offset; a 50 %-contrast variant agrees within 0.3; rr4a's grey 72 % rule as a
cross-check.

## Top-left (E_tl, R 158.9): keep

| photo | 181-191 | 193-203 | 205-215 | 217-227 | 229-239 | 241-251 | 253-269 deg |
|---|---|---|---|---|---|---|---|
| F.Cu | -2.66 | -2.38 | -1.76 | -1.23 | -0.80 | -0.31 | +0.10 |
| In1 | -3.05 | -2.68 | -2.57 | -1.65 | -1.84 | (-3.1) | -0.25 |
| F.Mask@3Top2 | -2.3 | -2.3 | -1.8 | -1.3 | -1.2 | -0.5 | -0.3 |
| B.Mask | -4.7 (3 rays) | -3.6 (2) | -1.3 | -0.7 | -0.3 | -0.5 | -0.35 |

- **B.Cu cannot read this arc**: its black cut lies on the board along the whole arc (no background beyond); In2, In4,
  F.Mask@1Top, B.Mask@4Bottom2 are cut-limited too.
- Tangent fits: F.Cu R 162.5 (lower half alone 164.55, upper half 160.45, rms 0.29), In1 166.65, F.Mask 171.3 (few
  rays), F.Mask@3Top2 162.95, B.Mask 162.25.
- The mismatch is **local**: F.Cu's end ~2 inside only next to the lower tangent (y ~100-158; largest 185 deg at (3.0,
  145.3): -2.45 vs +0.3..+1.3 on the left edge just below); the upper half agrees within 0.8.
- **A larger radius would cut into visible material**: in the upper half B.Cu's material runs into its cut AT the drawn
  arc (against B.Cu's own edges); one radius R 162.5 would lie 1.0-1.8 inside that material at 213-245 deg.
- The brief's condition (F.Cu and B.Cu agree) is not met: B.Cu cannot see the end. rr4a's grey rule: the same (F.Cu R
  165.6; B.Cu's grey "readings" R 161.05 are darkening just inside its black cut, not background).
- What R 162.5 would move: the arc 1.49 inward at 225 deg (tangent points (0, 162.5) / (162.5, 0)); the In1 / In4
  plane arc to the edge 16.35 -> 16.01 at 254 deg (below the 16.3 edge clearance); J3.1 (B.Cu) 23.88 -> 22.57; F.Cu /
  B.Cu pour arcs stay 23.3 / 23.1; H4's pad stays 26.03 from the left edge; H6's drill 51.2 -> 50.4.

## Bottom-left (E_bl, R 125.05): keep

| photo | 91-101 | 103-113 | 115-125 | 127-137 | 139-149 | 151-161 | 163-179 deg |
|---|---|---|---|---|---|---|---|
| F.Cu | -0.25 | -0.79 | -1.40 | -0.07 | -0.89 | +0.82 | +1.72 |
| B.Cu | -0.23 | -0.36 | -0.82 | -0.49 | cut | (-1.85, 2 rays) | (+1.08, 1) |

- Fits: F.Cu R 126.45, B.Cu 126.9, F.Cu + B.Cu 126.35 (0.54-0.77 inward at 45 deg); In1 130.4, In3 126.9, In4 125.75,
  F.Mask 127.45, B.Mask 122.3 (outward); the other top mask photos' bottom edges unreadable.
- **Keep**: F.Cu and B.Cu lean the same way but by less than the straight edges' reading spread (B.Cu's largest bin
  -0.82; F.Cu's -1.40 a single 10-deg bin). rr4a's grey rule: F.Cu R 128.25, B.Cu 127.15 (~1.1 at 45 deg), still
  within the spread; rr4a's B.Cu -1.9..-2.9 was mostly B.Cu's own offset (its left edge there also reads -1.57; grey
  -1.74).
- What R 126.35 / 126.9 would move: H9's drill 14.11 -> 13.60 / 13.38 (NPTH, a fab-note item already), H10 13.97 ->
  13.94 / 13.92, H5's pad 21.81 -> 21.47 / 21.32; In1 23.82 -> 23.34 / 23.14, In4 23.11 -> 22.82 / 22.64; F.Cu / B.Cu
  pours stay 30.3 / 30.7.

## Doubtful (zoom-level)

1. F.Cu (3, 145), top-left lower tangent, y 110-155: the line runs over a bluish background band ~2 outside F.Cu's
   laminate (In1, F.Mask, F.Mask@3Top2, B.Mask the same); a one-radius tangent arc cannot follow it; hardly visible at 1x
   (`ol9b_TL_1x.png`, `ol9b_TL_F.Cu_detail.png`).
2. F.Cu's brown rim along the top-left upper half (2-3 outside the line): the same band as on the top edge, which the
   user's step-2 choice (y 0) left outside: not a new question.
3. Single-ray outliers: F.Cu 135 / 143 deg ((40.2, 432.2) / (29.7, 419.2)) -5.1 / -5.7 = dark spots inside the
   laminate near H9 (`t_bl143_F.Cu.png`), not the edge; B.Cu 157 deg (14.6, 394.2) -5.1 on one ray. Neither changes the
   bin medians.

## Crops (`work/B/views/ol9b/`)

Top-left: `ol9b_TL_F.Cu.png`, `ol9b_TL_B.Cu.png`, `ol9b_TL_F.Cu_detail.png`, `ol9b_TL_B.Cu_detail.png`,
`ol9b_TL_B.Cu_detail241.png`; bottom-left: `ol9b_BL_F.Cu.png`, `ol9b_BL_B.Cu.png`, `ol9b_BL_F.Cu_detail.png`,
`ol9b_BL_B.Cu_detail.png`; whole corners at 1x (F.Cu beside B.Cu): `ol9b_TL_1x.png`, `ol9b_BL_1x.png`. Legend: yellow
the drawn arc; green dots the end with background beyond; orange material running into the black cut; cyan dashes the
fitted alternative (not proposed); red cross the largest difference. Working crops `t_*.png`.

Build: none (nothing changed); `items.py` read from the shared build read-only. Helpers (`prof.py`, `rel.py`, `fit.py`,
`panel.py`) in the session scratchpad `ol9b/`.
