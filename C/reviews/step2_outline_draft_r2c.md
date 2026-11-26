# Step 2 draft: outline and mounting holes of board C (drafter r2c, 2026-11-26)

Saved by the orchestrator (the agent returns text). Coordinates as the drafter reported them, in the step-1
PROVISIONAL frame (origin U2's top-left ball land). The orchestrator then moved the origin to the bounding-box
top-left: final = provisional + (584.04, 57.23) (frame.yaml, outline.yaml, parts/holes.yaml).

Files: `C/decisions/outline.yaml`, `C/decisions/footprints/MH_PTH_61_97.yaml`, `C/decisions/footprints/MH_PTH_41_57.yaml`,
`C/decisions/parts/holes.yaml`. Private build `draw.py C --work r2c`: no PROBLEM lines, readback 0.

**Bounding box (provisional): x -584.04 .. 787.80, y -57.23 .. 414.78 -> 1371.84 x 472.01 mil (34.845 x 11.989 mm).**

## Outline (clockwise; arcs a0 -> a1, 0 = +x, 90 = down)

| id | geometry (provisional frame) | evidence |
|---|---|---|
| E_top | line y -57.23, x -465.79 .. 778.30 | mean of 6 photos with background beyond: F.Mask -57.27, @1Top -57.32, @3Top2 -57.41, B.Mask -57.15, @4Bottom2 -56.92, In2 -57.33 (spread 0.49) |
| E_tr | arc c (778.30, -47.73) r 9.5, 270 -> 360 | In2 board-end rays fitted tangent to In2's local edges, rms 0.33 (free circle r 10.95) |
| E_right | line x 787.80, y -47.73 .. 408.53 | In2 value (rms 0.46); In2 colour 788.08 |
| E_br | arc c (781.55, 408.53) r 6.25, 0 -> 90 | In2 tangent fit rms 0.26; free circle r 11.6 -> uncertain (r 6-12) |
| E_bottom | line y 414.78, x 781.55 .. -433.79 | top-side photos F.Mask 414.99, @1Top 414.69, @3Top2 414.72, In2 414.72; bottom-side photos 415.78 / 416.12 (re-check after 4a) |
| E_bl | arc c (-433.79, 264.53) r 150.25, 90 -> 180 | the photos' cut (below) |
| E_left | line x -584.04, y 264.53 .. 61.02 | In2 (rms 0.95), same photo as the right edge |
| E_tl | arc c (-465.79, 61.02) r 118.25, 180 -> 270 | In2: 95 rays fitted tangent to In2's own edges, rms 1.22 |

Edges parallel to the frame axes; `measure.py edgeline` at the 50 % point between board and background (saturation on
the mask photos, value on In2); corners from board-end rays on In2 (green-minus-blue).

## Bottom-left corner (user: follow the photos' cut)

No photo shows a clean board end (In2 / In3: chipped zone with ragged copper; F.Cu / F.Mask / B.Cu: out-of-focus
background inside their cut). The black cut of In1, In4, B.Cu, F.Mask and B.Mask along 81 rays every 2 deg (the five
spread 6-13 mil); their mean is a smooth curve leaving the left edge gradually (0.3 mil off at y 266, 5.4 at y 313) and
meeting the bottom edge gradually (1.6 off at x -448) = tangent joins. A tangent arc fitted to that mean: r 150.25, rms
2.1 (residuals -3.0 .. +3.9). Per photo: B.Mask centred on it (own tangent fit r 151.0, rms 1.25); In1 / In4 3.4-3.7
inside (their cut is also 2-4 inside on the straight left edge); B.Cu / F.Mask ~4.3 outside (their cut includes
background). A free circle (r 150.5, rms 0.7) would kink 16 deg at the left edge and not reach the bottom edge.

Copper near this edge (for step 8): H5 pad F.Cu 2.4 mil, B.Cu ~4; F.Cu pour 4.6, B.Cu 5.2, In4 5.5, In1 5.9, In3 7.0,
In2 ~2 or less (ragged copper at the chip); H5's drilled hole 10.3; straight-edge pull-back ~18-20 for comparison.

## Holes

| Ref | Footprint | position (F.Cu pad centre, provisional) | finished hole | pad d |
|---|---|---|---|---|
| H1 | MH_PTH_61_97 | (-410.43, 24.08) | 61.4 | 97.0 |
| H2 | MH_PTH_61_97 | (712.06, 24.36) | 61.4 | 97.0 |
| H3 | MH_PTH_61_97 | (712.45, 338.59) | 61.4 | 97.0 |
| H4 | MH_PTH_41_57 | (-538.83, 143.48) | 41.0 | 56.8 |
| H5 | MH_PTH_41_57 | (-539.22, 320.65) | 41.0 | 56.8 |

Plated, pads on F.Cu / B.Cu only, no net (no inner pads; inner anti-pads = zones step); no mask value (step 7).
Finished hole = the plated wall (the pad's inner edge on F.Cu / B.Cu): top reads ~0.9 larger than bottom (F 61.80 / B
60.96; F 41.45 / B 40.54), the mean used; In4's ground barrel d 60.5. Position = F.Cu pad centre (reference photo, A's
convention); the drilled holes sit 0.5-1.1 from the pads (fab drill registration). B.Cu pads sit 1.1-2.0 mil higher
than F.Cu pads on all five holes (step 4a). Mask photos read H4 / H5 larger, 41.5-42.2.

## Open points the drafter raised

1. Left edge: drawn on In2 (-584.04); the outer surfaces read further out where background shows (F.Mask -585.7, F.Cu
   -586.0, B.Cu -586.5 at y 230); on the right F.Mask / F.Cu run to their cut at 788.5-789.5. The outer faces may be
   2-3 mil wider than drawn.
2. Bottom-right radius 6-12 by method; top-right 9.5-11: possibly one router radius.
3. Bottom edge: bottom-side photos read 1.0-1.3 lower than the top-side photos.

## Orchestrator (2026-11-26)

- Origin moved to the bounding-box top-left (frame.yaml origin_px (365.787, 628.176)); final outline 0 .. 1371.84 x
  0 .. 472.01. Shared build `draw.py C --drc`: readback 0; DRC 1 = H5's pad 1.56 mm.. 0.061 mm (2.4 mil) from the
  bottom-left arc (copper_edge_clearance: the photos' cut, user's choice; step 8).
- Point 1 (width): the In2 photo's own x scale vs F.Cu is not known before step 4a (inner-layer holes are ground
  and do not fit cleanly; F.Cu vs B.Cu hole spans agree within -0.04 %). Kept on In2 for now; re-check with the
  step-4a fields, together with point 3. Independent review rv2c measures every photo.

Agent usage: ~420k tokens, 44 tool calls, ~12 min (drafting round).
