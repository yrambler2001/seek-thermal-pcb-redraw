# Step 2 research: outline and holes of board C (agent r2c, 2026-11-26)

Saved by the orchestrator (the agent returns text). Research only: no decision files written. Coordinates in the
step-1 provisional frame (mil, origin = U2's top-left ball land, top view). "Hull" = the photo pipeline's black
cut-out (every photo's non-black area is convex: area / hull area 0.9997). Edge readings: `measure.py edgeline` /
`circle` and scratch profile scripts (median across a +-3-5 mil band), edge found by value (V), saturation (S) or
green-minus-blue against the background. Views and scratch scripts: `work\C\views\r2c\`.

Registration is irrelevant for step 2: the 7 large holes' centres agree within 0.1-0.3 mil on F.Cu, B.Cu and all
five mask photos.

## 1. Outline (clockwise from top-left)

Overall: x -584.5 .. 788.0, y -57.5 .. 415.2 -> **1372.5 x 472.7 mil = 34.86 x 12.01 mm**. An elongated rectangle
with a rounded left end (two large arcs) and a square right end (two small corner radii); no notches, steps, slots
or tabs.

| # | Feature | Geometry (mil) | Evidence |
|---|---|---|---|
| E1 | top edge, straight | y = -57.5 +-0.4, x ~-468 .. ~773 | measured: S on F.Mask -57.4 (rms 0.44), @1Top -57.6, @3Top2 -57.7, B.Mask -57.2, @4Bottom2 -57.5; In2 -56.9 (V) / -58.1 (G-B) |
| C1 | top-right corner | r ~14-16, centre ~(773, -44) | measured on In2 only (circle fit rms 0.9); other photos' hulls look like r ~10 (by eye) |
| E2 | right edge, straight | x = 788.0 +-0.7 | measured on In2: 787.5 (V) / 788.1 (G-B), rms 0.5; mask photos end at their hull 788.5-789 |
| C2 | bottom-right corner | r ~14, centre ~(777, 402) | measured on In2 only (rms 0.6) |
| E3 | bottom edge, straight | y = 415.0 (top-side photos, In2); 416.1-416.6 (bottom-side photos) | F.Mask 414.9 / 415.3, @1Top 415.1, @3Top2 414.6, In2 415.2; B.Mask 416.1 / 416.6, @4Bottom2 416.5 |
| C3 | bottom-left corner | probably the mirror of C4: tangent arc R ~117, centre ~(-467.5, 298.2) | ESTIMATED (section 2) |
| E4 | left edge, straight | x = -584.5 +-0.5, y ~60 .. ~298 | In2 -584.1 (V) / -584.5 (G-B, y 45-270); F.Mask -584.6, @1Top -585.4, @3Top2 -584.5 |
| C4 | top-left corner | tangent arc R ~117 (best 115-120 depending on the edge lines; rms 1.1), centre ~(-467.5, 59.5) | measured on In2 only; a free circle gives R 127.6 but misses the tangent points by 3 mil |

- Edge tilt: parallel to U2's axes within ~+-0.15 deg; the sign differs between photos (In2 top rises to the right
  0.07 deg, its right edge leans 0.11-0.2; F.Cu's hull slopes the other way); the big-hole spacings imply 0.13 deg
  shear -> photo distortion, not design.
- Copper pull-back from the edge ~18-20 mil on every layer (left edge: F / B / In2 copper at -566; In1 / In4 plane
  edges ~17-23).

## 2. Edge reference (which photo shows the real edge)

- In1, In4: hull right at the board everywhere, 2-4 mil INSIDE the real edge (left -582; TL corner ~3 inside);
  B.Mask's hull on the left also inside (-581.5 .. -583). Unusable.
- F.Cu / B.Cu: out-of-focus background outside the board; left in-focus edge ~-583 (by eye); along the top F.Cu shows
  a 6-mil band beyond the true edge (hull -63.4, dark band -61 .. -57: side wall / residue). Not for edges.
- Mask photos: background beyond the top, bottom and left edges -> clean mask edge (+-0.5 between the five photos).
  Along the RIGHT edge every mask photo has a ~6-mil pale band (782-788.5): S fails; use In2.
- In2: the only photo with background all round. Its cut-out included a wedge of background along the top (45 mil
  thick at the left, ~15 at the right) -> its hull sits well outside. That is In2's "cut corner": the hull's straight
  edge runs from the wedge down to the left side; the true round corner is visible inside. The "chamfer" at the
  bottom-left of In2 / In3 is also a hull edge, with speckled material and ragged copper inside it (`p_bl.png`).
- Disagreement: top edge hulls -56 .. -73, true-edge readings within 1.2 mil; left hulls -582 .. -598, true 1.3;
  right hulls 788-792, true 0.6; bottom true 414.6-416.6 (top-side vs bottom-side photos ~1.5 mil apart, unexplained).
- Bottom-left corner C3: NO photo shows a clean edge. Most photos end 10-19 mil inside the mirror of C4. Along the
  135-degree diagonal from (-467.5, 298.2): hull at r 98-107 on In1 / In4 / B.Cu / F.Mask / B.Mask (copper only 2-9
  mil from the cut-out, fabs normally need >= 8-10); copper edges on all layers at r 92-98 = ~20 inside R117 (the
  same pull-back as elsewhere); F.Cu and In2 (including the blurred / speckled material) reach r 116.4 / 117.0 =
  a mirrored R117. Conclusion: the physical corner is chipped / ground; the design is probably the mirror of C4.
- Read on: top edge = the five mask photos (+ In2); left = In2 + F.Mask / @1Top / @3Top2; right + both right corners
  = In2; bottom = In2 + mask photos (report both sides); top-left = In2; bottom-left = the user's choice.

## 3. Holes (centres = mean of 3-7 clean photos, sd <= 0.27; diameters mil)

| Id | Centre | photo hole d | outer ring d (F / B) | gap to pour F/B | inner layers |
|---|---|---|---|---|---|
| H1 | (-411.2, 24.6) | 60.8-62.6 | 96.9 | d ~112 | plated barrel, no pads; anti-pad In1 d 76.3, In4 78; In2 / In3 pour clearance d 113 / 116 |
| H2 | (711.0, 24.1) | 61.0-62.4 | 96.9 | d ~112 | as H1 |
| H3 | (711.7, 339.2) | 61.3-62.2 | 96.7 | partly cut by other features | as H1 |
| H4 | (-539.7, 143.8) | 40.9-42.2 | 56.8 | d ~75, gap opens to the left edge | plated, no pads; anti-pad ~57 (In1 / In4), ~60-65 (In2 / In3, est.) |
| H5 | (-540.0, 320.8) | 40.7-42.0 | 56.5 | as H4 | as H4 |
| H6 | (-116.7, 311.4) | 40.7-41.1 | 60.5 (B) / 61.6 (F) | F gap; B joined to the pour | copper on inner layers (In2 pad inside a trace loop; In3 pad) |
| H7 | (-76.2, -1.9) | 40.9-41.6 | 61.5 | F gap; B joined to tracks | pads on In2 / In3 (est. d ~45, clearance ~75); In1 / In4 anti-pad ~57 |

- H1-H5: plated (barrel rim on every inner layer, gold rings in the mask openings both sides), rings inside closed
  gaps -> unconnected; in KiCad a plated mounting-hole pad on the outer layers only.
- H6 / H7 carry nets: THT wire / part holes, not mounting holes.
- No NPTH holes, slots, castellations or mouse bites (the `holes` tool's other blobs are not holes: `h_chk1/2.png`).
- Not holes: round lands d ~28-32 on both faces at (-310, -15), (-25, 367), (633, 18), no inner copper, gold in the
  mask openings: three in a triangle -> probably fiducials (steps 3 / 7).
- Vias: 131 matched on F.Cu and B.Cu by `holes` (~130-150 in all incl. vias in pads); photo hole d median 8.1 (F) /
  7.5 (B), p10-p90 5.8-8.6 (fits a finished 0.2 mm via).

## 4. Grid evidence (relative spacings, origin-independent)

- 0.5-mm hits: H1-H2 dx 1122.19 mil = 28.504 mm; H2-H3 dy 315.09 = 8.003 mm; H4-H5 dy 176.99 = 4.495 mm; H2-H7 dx
  787.21 = 19.995 mm; board height 472.3-472.7 = 12.00-12.01 mm. Others: H1-H7 dx 8.509 mm (335.0 mil); H5-H6 dx
  10.750 mm; TL radius ~117 ~ 3.0 mm (118.1). Width 1372.5 = 34.86 mm: not round mm (34.85 off 0.4 mil, 35.0 off
  5.5); round mil 1372 / 1373.
- All 36 hole spacings: mean |residual| 0.25 mil on a 1-mil grid (chance 0.25), 0.52 on 0.05 mm (chance 0.49): no
  grid wins overall; the half-mm hits concentrate in the mechanical features (big holes, H4 / H5, height).
- Verdict: moderate evidence for mm-placed mechanical features (round mil fits equally as the finer grid). Hole
  positions vs U2's ball grid: chance on 1 mil (0.24).
- Caveat: the frame's U2 affine x/y 0.997 would, if real, spoil the 28.50 / 8.00 matches (+-1.7 mil over 1122); both
  match < 0.05 % -> the frame is right in both axes if the design is metric.

## 5. Unusual points

- Origin: the bounding-box top-left would be (-584.5, -57.5) here, ~48 mil diagonally outside the board (R117
  corner); U2's top-left ball then at ~(584.5, 57.5).
- Bottom-left corner damaged on all photos; bottom edge 1.5 mil top-side vs bottom-side; right edge only from In2;
  H6 / H7 electrical THT holes (step 2 or step 3).

## 6. Questions the agent proposed

1. Bottom-left corner: (a) mirror of TL, tangent R ~117 (rec.); (b) follow the photos' cut-out; (c) a separate
   drafter measurement from the pour arcs + pull-back.
2. Grid: (a) measured (as D); (b) round mm only where drafter and reviewer both fall within ~0.3 mil (height 12.0,
   hole spacings 28.5 x 8.0 / 4.5, TL R 3.0), width as measured (rec.); (c) round mil throughout.
3. Edge tilt: (a) parallel to the axes (rec.); (b) follow each photo.
4. H6 / H7 with the parts in step 3 (rec.); H1-H5 plated mounting-hole footprints, outer rings only, no net (rec.).
5. Origin: (a) bounding-box top-left (rec., as A / D); (b) a hole centre.

## 7. Recommended method (agent)

Drafter measures each edge on the photos listed in section 2 (mask photos `edgeline --ch s --thr 105 --band 40`;
In2 `--ch v --thr 90` or a green-minus-blue criterion), TL arc on In2 with a tangent-arc check, both right corners on
In2, holes by circle fits on F.Cu / B.Cu / mask photos, inner anti-pads with `edges`; reports grid residuals; writes
`outline.yaml` as lines + arcs. An independent reviewer re-measures without the drafter's notes; the orchestrator
resolves differences > 0.7 mil; final check `view.py` with the Edge.Cuts overlay all round on In2, F.Mask, B.Mask.

Views: `overview_marks_F.Cu.png` (H1-H7, fiducials, bbox, corner centres), `overview_In2.png` / `ov_In2.Cu.png`
(In2 wedge), `p_leftend.png` (left end, 8 layers), `tl_In2_marks.png`, `p_bl.png` / `p_bl_zoom.png` (bottom-left),
`top100_*.png`, `p_top_m300.png`, `p_bot100.png`, `p_right.png`, `p_left200.png`, `p_tr.png`, `p_br.png`,
`h_big1.png`, `h_left1.png`, `h_mid1/2.png`, `h_dot1-3.png`.

Agent usage: ~308k tokens, 109 tool calls, ~24 min.
