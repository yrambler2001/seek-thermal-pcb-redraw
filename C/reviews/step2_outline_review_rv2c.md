# Step 2 review: outline and mounting holes of board C (independent reviewer rv2c, 2026-11-26)

Saved by the orchestrator (the agent returns text). The reviewer saw the photos and the drawing only (not the decision
files' notes nor the drafter's report). Final frame (origin = bounding-box top-left). Readings per photo: "face" = the
50 % fall from the board's surface into the dark edge rim; "bg" = where the background starts (blue-minus-green);
"hull" = the photo's black cut-out sits on the board (no real end). Holes by `measure.py circle`. Scratch scripts and
views: `work\C\views\rv2c\`.

## Edges and corners

| Item | Drawn | Measured per photo | Value | Diff | Severity |
|---|---|---|---|---|---|
| right edge x | 1371.84 | In2 1371.85 face / 1371.91 bg; In3 bg 1371.95 (face 1371.13); B.Cu bg 1372.13 (face 1370.78); B.Mask@4Bottom2 bg 1371.90 (face 1371.16); B.Mask bg 1372.96 (face 1371.05); F.Cu face 1372.06 (hull 1373.5); F.Mask@1Top face 1371.84 (hull 1373.3); F.Mask / @3Top2 / In1 / In4 hull 1372.2-1373.0 | 1371.9 | +0.06 | ok |
| left edge x | 0 | In2 -0.1 face / -1.2 bg (+0.8 .. -2.4 along y; bulges out at y 150-210); F.Cu +1.36 / -2.41; B.Cu +1.71 / -2.98; F.Mask +1.18 / -1.7; @1Top +1.33 / -1.70; @3Top2 face +1.48; In3 ~-1.7 / -2.1 (noisy); In1 / In4 / B.Mask hull at or inside 0 | -0.1 (In2 face) .. -1.2 (In2 bg) | 0.1-1.2 | doubtful (which reading) |
| top edge y | 0 | In2 0.00 face / -0.43 bg (tilted: ~+0.7 at x 200, ~-2.4 at x 1340); mask edge (sat) F.Mask -0.59, @1Top -0.79, @3Top2 -0.70; F.Cu face -0.12 (bg -2.7); B.Mask +0.22, @4Bottom2 +0.45; In1 / In3 / In4 / B.Cu hull inside (+0.4 .. +1.4) | -0.4 | 0.4 | ok |
| bottom edge y (top-side photos) | 472.01 | In2 471.91 face / 472.39 bg; F.Mask 472.14, @1Top 471.99; @3Top2 hull 472.5; F.Cu bg 471.89 | 472.1 | +0.1 | ok |
| bottom edge (bottom-side photos) | - | B.Cu 472.13 face / 474.34 bg; B.Mask 472.50 (bg 474.25), @4Bottom2 472.63 (bg 473.51); In3 474.35 / 475.55; In4 472.52 / 473.83 | 0.5-3.5 lower | - | info |
| top-left arc | R 118.25, c (118.25, 118.25) | In2 end +1.0 face / +0.6 bg outside the arc over 195-255 deg; tangent fit to In2's own edges R 115.9; F.Cu / F.Mask +1.1 .. +2.5 at 45 deg, consistent with R 115-119 | R ~116 +-2 | ~1 at 45 deg | doubtful |
| top-right arc | R 9.5 | In2 end at 45 deg +1.1 .. +1.8 outside; F.Cu >= +1.5 (hull); F.Mask / @3Top2 up to the hull at +0.5 .. +0.8; other hulls inside | R 5.2-6.9 against the drawn edges (10-11 against In2's own local edges, whose top is -2.4 there) | 1.1-1.8 at 45 deg | doubtful |
| bottom-right arc | R 6.25 | In2 / In3 / B.Cu end at 45 deg 0 .. +0.6 with the hull right behind; F.Cu / F.Mask* / In1 hulls 2-4 inside | R ~4.8-6.2 | <= 0.6 | ok |
| bottom-left arc | R 150.25, c (150.25, 321.76), tangent | the photos' cut vs the arc: 95-125 deg median -0.4 .. -2.7 (In1 / In4 down to -6.5, B.Mask up to +4); 130-160 deg the end itself shows (In2 -0.1 .. -3.5, In3 +0.5 .. +1.7, B.Cu ~+-2, F.Mask ~0, F.Cu -3 .. -4.5 face); the arc lies ~13 inside a mirrored top-left arc | - | - | ok: follows the cut sensibly |

## Width

| Photo | left (face / bg) | right (face / bg) | width (face / bg) |
|---|---|---|---|
| In2 | -0.1 / -1.2 | 1371.85 / 1371.91 | 1371.9 / 1373.1 |
| In3 | ~-1.7 / -2.1 | 1371.13 / 1371.95 | ~1372.8 / 1374.0 |
| B.Cu | +1.71 / -2.98 | 1370.78 / 1372.13 | 1369.1 / 1375.1 |
| F.Cu | +1.36 / -2.41 | 1372.06 / hull 1373.5 | 1370.7 / >= 1375.9 |
| F.Mask@1Top | +1.33 / -1.70 | 1371.84 / hull 1373.3 | 1370.5 / >= 1375.0 |

The disagreement is almost all at the LEFT end: the right end agrees (bg 1371.9-1372.1 on In2, In3, B.Cu,
B.Mask@4Bottom2); at the left the outer faces have a dark rim 3.5-4.7 wide (~1.3 at the right end), their surface
stops 1.2-1.7 inside x 0 while their background starts at -1.7 .. -3.0; In2 (mid-depth) has the narrowest rim
(0-1.2). Not a photo scale error: H1-H2 drill spacing 1121.5-1122.7 on F.Cu / B.Cu / In1 / In4. The drawn width
1371.84 = In2's laminate end (face); In2's bg at the left would give 1373.1.

## Right corners

One common radius fits both within the evidence: ~R 6 (5-7) against the drawn straight edges; the drawn R 9.5 at the
top-right clips 1.1-1.8 off In2's end at 45 deg (caveat: In2's own top edge near that corner is ~2.4 higher, which
would allow ~R 10). Neither corner better than ~+-3 (the hull cuts most photos there).

## Holes

| Hole | drawn centre, pad / hole | F.Cu ring centre, d | B.Cu ring centre, d | plated hole F / B / inner barrel |
|---|---|---|---|---|
| H1 | (173.61, 81.31), 96.93 / 61.40 | (173.72, 81.38), 96.88 | (173.68, 79.93), 97.08 | 61.75 at (172.83, 81.73) / 60.82 / In1 60.16, In4 60.53 |
| H2 | (1296.10, 81.59) | (1296.12, 81.60), 96.89 | (1296.53, 79.63), 96.89 | 62.17 at (1294.99, 81.49) / 61.11 / In1 60.75, In4 61.54 |
| H3 | (1296.49, 395.82) | (1296.56, 395.83), 96.72 | (1296.62, 394.71), 96.90 | 62.06 at (1295.87, 396.55) / 61.39 |
| H4 | (45.21, 200.71), 56.73 / 41.0 | (45.24, 200.71), 56.71 | (45.66, 199.05), 56.89 | 41.80 / 40.94 / In1 40.18, In3 40.56, In4 39.98 |
| H5 | (44.82, 377.88) | (44.99, 377.77), 56.48 | (45.33, 376.51), 56.86 | 41.39 / 40.70 / In1 ~39.5, In4 40.16 |

Centres = F.Cu ring centres within 0.2 (ok); every B.Cu ring ~(+0.3, -1.5) from its F.Cu ring while the F.Cu / B.Cu
drills agree within 0.2 (front-to-back registration: re-check after step 4a); the drilled holes sit ~(-0.8, +0.2)
from the F.Cu ring (fab drill registration; design concentric). Pads ok (96.89 / 56.73 vs 96.93 / 56.73). Holes: large
60.2-62.2 (mean ~61.2) vs 61.40 ok; small 39.5-41.8 (mean ~40.6) vs 41.0 ok, slightly doubtful (-0.4). No inner pads:
In1 / In4 clearance rings d ~76.9 at H1-H3, keyhole clearances to the left edge at H4 / H5; In2 / In3 cleared round
all five. No net: closed gaps on F.Cu / B.Cu (7.4-7.6 at H1-H3, ~9.2 at H4 / H5), open only to the copper-free edge
strip; no spokes or traces.

## Missing

None: `holes` on B.Cu over the whole board finds only H1-H5 and the two netted through-holes at (507.9, 55.0) d 40.8
and (467.3, 368.7) d 40.7; no notches / slots; a bump on the F.Mask photos' top edge at x 530-550 is an out-of-focus
background blob.

PNGs (`work\C\views\rv2c\`): edges `m_right_z.png`, `m_left_z.png`, `in2_LR_ends.png`, `pp_right_200_280.png`,
`pp_left_215_265.png`, `pp_top_600_700.png`, `pp_bot_600_700.png`, `m_top.png`, `m_bottom.png`, `m_leftstrip.png`,
`m_rightfull.png`; corners `m_tl45.png`, `tl_arc_zoom.png`, `rp_tl225.png`, `m_tr.png`, `m_br.png`,
`right_corners_zoom.png`, `rp_tr315.png`, `rp_br45.png`, `m_bl.png`, `m_bl145.png`; holes `m_H1.png` .. `m_H5.png`;
`m_top540.png`.

Agent usage: ~348k tokens, 93 tool calls, ~34 min.

## Orchestrator's decisions (2026-11-26)

- Left edge: kept x 0 = In2's face (the board end = the start of the dark band, D's step-8 o9 convention; the
  outer photos' wide rim only at the left end = the board's shadow on an edge facing away from the light, not a width
  difference); re-checked after step 4a with the bottom edge.
- Top-left arc: R 117.1 = the mean of the two independent tangent fits on In2 (118.25 / 115.9).
- Right corners: USER'S CHOICE (crop `right_corners_zoom.png`): one radius R 5.9 for both (mean of 6.05 / 5.5 / 6.25).
- Top / bottom / right edges, bottom-left arc and H1-H5 kept as drafted. Shared build: readback 0, DRC 1 (H5's pad 2.4
  mil from the bottom-left cut: step 8).
