# Board S206_full steps 1-2: review rv12s206f (2026-12-01)

Opus; ~385k tokens, 121 tool calls. The reviewer's final report (saved by the orchestrator).

Everything re-measured from the photos against the r12s206f build; the drafter's notes, frame_points, README, reviews
and work folders not read. Scripts and crops only in `work\S206_full\rv12s206f\` and
`work\S206_full\views\rv12s206f\`. Coordinates in mil, in the drafter's frame.

**Summary:** the frame, outline and holes hold up. The numbers photo is the weak point: off by 0.1-0.2 mm in three
corner regions. Two things need a decision: the x/y stretch, and a uniform offset between the copper on the two
faces. Nothing found prevents drafting from continuing.

## Findings

| # | Place | Class | What the photos show | What is drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | B.Numbers, top-left / top-right / bottom-left corner regions | **wrong** (over the 50 um limit; harmless for reading numbers) | Top-left: a stain at (68, 61) matched at (-135, -140) um, 194 um total; pour edges off -154 um at (22, 100) and -162 um at (100, 22). Top-right: 90 / 146 / 187 um at (660, 112), (703, 125), (700, 60). Bottom-left: 130 / 117 um at (35, 560), (60, 620). | Homography warp ("up to ~80 um at the board's ends") | Add registration points in those corners, or a lens-distortion term. Vias there are 26 mil or more apart, so no number is misread. |
| 2 | Frame scale along y (P3 rows) | doubtful / minor | P3 pitch 128.56-128.58 px on 4 photos (B.Cu, B.Mask, B.Mask@Unmasked, B.Cu@Unmasked; 2 x 14 lands): **321.42 +- 0.08 px/mm**, residual rms 0.6-1.0 px. The F.Cu bond fingers (18 at 73.74 px) give 321.50 if they are B's 9.03 mil pitch. | 321.22 px/mm (0.06 % lower) | Effect at most 0.4 mil, at the bottom edge. Use 321.42 if the frame is touched again. |
| 3 | Scale along x (the +0.33 % field) | doubtful (cannot be decided from these photos) | No designed pitch along x; hole and ring roundness does not settle it. The scan lists "pages_differ_pct 0.3" for this board only, so its +0.33 % aspect is uncertain by about its own size. | dx 3.3 per 1000 (x = 322.28 px/mm) | Keep. Weak support: the board width reads 18.50 mm with the stretch and 18.55 mm without. |
| 4 | Copper on B vs F, whole board | doubtful | Via rings on B.Cu sit at **(+0.75, +0.46) mil** from the F.Cu rings (12 vias, sd 0.2); TH1 / TH2 rings agree: (+0.90, +0.51) and (+1.15, +0.44). The drills coincide on both photos (57 vias: mean (-0.3, -1.6) um, rms 11 um): the fab's layer offset or the pipeline aligning on drills. | One `canvas` field shared by all layers | Decide before step 3 whether the B-side layers get their own offset (as on board B, step 4a). |
| 5 | Bottom-left corner arc | doubtful | The middle of the arc reads 1.0-1.4 mil inside the drawn arc on 5 layers. Fillet tangent to the drawn edges: R 81.7 / 83.2 / 83.2 / 82.9 / 82.4; free fits R 79.9-84.8 with the bottom tangent at 646.0-646.6. The bottom edge near this corner reads 646.0-646.3, against 646.9 at the right end: a 0.1 deg keystone, opposite in sign to the top edge. | R 80.03 on all four corners | Keep one radius (the user's rule); BL would be R ~82.7 only if the user wants the visible corner there. |
| 6 | H2 pad | doubtful / minor | Both faces show the pad merged into the pour (copper edge not visible). The B.Mask opening is 94.25 x 85.44 with its long axis at 57.7 deg; the drill's long axis is at 65.0 deg. | Pad 94.0 x 85.4, rotated -64.83 | The angle difference moves the boundary by at most 0.55 mil: fine. The pad size comes from the mask opening. |
| 7 | Tab remnants / filing steps | ok (information) | Top recessed 3.4-3.9 over x 245-500; bottom recessed 2.1-3.0 over x 245-485; right recessed ~1.3 over y 245-335; left **protrudes 3.3-4.3** beyond x = 0 over y 245-395 (green mask out to -3.3). | Straight edges through them | Matches the user's rule. |

Everything else checked is **ok**.

## Frame fit
- **Rotation:** 0.054 +- 0.022 deg on B.Cu, 0.091 +- 0.015 deg on B.Mask (y-offset between P3's two rows); outline
  edges top -0.05 deg, bottom +0.10 (a keystone), left / right ~0. Estimate ~+0.02 +- 0.05 deg against the drawn 0.009:
  at most 0.4 mil across the board.
- **P3 in the drawn frame:** pitch 15.756 mil against 15.748 (0.4 mm), centre residual rms 0.09 mil.
- **P3's two rows are 95 mil (2.41 mm) apart**, centre to centre; lands ~37 x 7.8 mil. Matches neither DF40 recommended
  pattern (DP 2.71 mm, DS 3.08 mm), so it cannot calibrate x (matters for step 3's part identification).
- **No designed pitch along x:** arrays, P3 rows, bond fingers and the 0402 column all run along y; the horizontal
  0402s have no known design pitch; roundness is not usable (via clearances -0.22 +- 0.15 %, via rings +1.0 +- 0.5 %,
  H1 drill +0.01 %, H3 drill +0.44 %: each feature type has its own bias, larger than the 0.33 % tested).
- **Scan:** canvas_y 320.03 is 0.43 % below the P3 value; the drawn frame keeps the scan's x/y ratio, 1.0033.
- **Origin:** the edges read at 0.0 / 0.2: ok.

## Registrations
- **B.Numbers vs B.Cu (interior):** 12 holes no dot covers (9 vias + H1, H2, H3): 15-44 um, mean (+6, -10), rms 27;
  TH1 7 um (ring and drill), TH2 39 um; land template matches (P3, arrays, 0402s, middle) 9-48 um; corners: finding 1.
- **Green dots:** 49 blobs, ~30.3 mil across; every dot on a via, or on TH1 ("11") and TH2 ("10"); centre offsets
  0.2-6.4 mil. Dot "18" is 11 mil off; its via (235.3, 330.4) sits at the dot's rim; the next via is at least 22 mil
  away everywhere. Digits mirrored (top view) and legible; the column at x ~213 (1, 7, 12, 17, 9) touches but reads.
- **XRay:** 57 via barrels vs B.Cu drills rms 11.8 um; one via (685.8, 473.2) at 71 um, all others within 30 um; the 5
  holes rms 6.6 um, max 9.
- **XRay@2:** 57 vias rms 5.9 um, max 29.5; holes max 11. Both X-rays ok, about equally sharp (Laplacian variance 79
  vs 83); XRay@2 registers slightly tighter.
- **F.Cu vs B.Cu drills:** rms 11 um, max 34.

## Edges and corners (face edge, steepest drop in the green channel)

| Edge | Reading | Drawn | Difference |
|---|---|---|---|
| Top | -0.01 | 0 | -0.01 |
| Bottom | 646.51 | 646.73 | -0.22 |
| Left | +0.19 | 0 | +0.19 |
| Right (F photos only) | 728.56 | 728.51 | +0.05 |

On the right edge the B-side photos are useless (tape, a grey body over the edge). Corner radii (fillet tangent to
the drawn edges): TL 79.3 / 80.9 / 79.2 (mean 79.8); TR 79.6 / 80.3 / 79.5 / 79.0 (79.6); BR 79.7 / 80.1 / 81.7
(80.5); BL ~82.7 (finding 5). Drawn 80.03.

## Holes
- **H1 (483.52, 97.98):** drill centre F (483.43, 98.02), B (483.52, 97.85); drill d 90.9 (F) / 91.7 (B) vs 91.1; ring
  on B 147.6 (B.Mask 146.9) vs 147.0; plated. ok.
- **H2:** drill centre F (303.83, 149.36), B (303.73, 148.61), mean (303.78, 148.99); drill 68.25-68.64 x 61.9-62.1,
  long axis 65.0 deg; matches the drawing. ok apart from finding 6.
- **H3 (560.09, 544.91):** drill centre F (560.16, 544.99), B (559.99, 544.83); d 60.15 (F) / 60.7 (B) vs 60.3; ring on
  B 83.98 vs 84.1. ok.
- **TH1 / TH2:** drawn on the F ring (117.88, 239.37) and (78.54, 553.74); the B ring ~1 mil away (finding 4); the mean
  of both faces 0.49 / 0.44 from the drawn centre; the drill 0.7-1.2 below the rings (the fab's drill offset); drill
  40.7-41.1 on B (F edge ragged, 41.8) vs 40.7; rings 60.4-60.9 vs 60.5. ok.
- **Shutter leads:** B.Mask@Parts shows the shutter's two pins (~25 x 30 mil) soldered through TH1 and TH2.
- **Undrawn holes:** none apart from vias (drills 5.7 and 7.7 mil, step 4).

## Crops (`work\S206_full\views\rv12s206f\`; `f_` files: photo | drawing | cross)
Finding 1: `f_numbers_TL_B.Numbers.png`, `f_numbers_TL_B.Cu.png`, `numTL_tiles.png`, `f_numbers_TR_B.Numbers.png`,
`f_numbers_TR_B.Cu.png`, `numc_corners.png`. Finding 2: `f_P3_B.Cu.png`, `p3_bcu.png`, `fingers_fcu.png`. Finding 4:
`f_TH1_F.Cu.png`, `f_TH1_B.Cu.png`, `f_TH2_B.Cu.png`. Finding 5: `f_BL_corner_F.Mask@ShutterUnmasked.png`,
`f_BL_corner_B.Mask@Unmasked.png`. Finding 6: `f_H2_B.Mask.png`, `H2_tiles.png`. Finding 7 / edges:
`f_left_tab_F.Mask@Unmasked.png`, `eleft_tiles.png`, `eright_tiles.png`, `ebot_tiles.png`. Dots:
`num_cluster_tiles.png`. X-ray: `xray_via_tiles.png`, `xray_src_both.png`. Shutter pins: `TH_bparts.png`.

## Orchestrator's routing (2026-12-02)
- 1: accepted (settled: the numbers photo is for reading numbers; every dot sits clearly on its via).
- 2: the drafter's 321.22 stays: it fits the inner 24 lands, the reviewer all 28; the user's note (the 4 corner lands
  may be GND mechanical tabs) makes the inner 24 the contacts.
- 3, 5, 6, 7: kept as drawn. 4: the faces' artwork-offset rule (`canvas_B`, SENSORS.md), to the drafter.

## Fix (drafter r12s206f, 2026-12-02; 7 tool calls)
Finding 4: `canvas_B` = `canvas` + (+0.805, +0.407) mil (15 pairs: 13 vias with clean ring fits on both faces + TH1
(+0.84, +0.51) / TH2 (+0.97, +0.41); sd 0.22 / 0.18, median (+0.82, +0.37); a linear term only lowers the scatter to
0.16 / 0.17, so a constant). frame.yaml `canvas_B`: centre [0, 0], scale [1000, 1000], dx [0.805, 3.3, 0, 0, 0, 0],
dy [0.407, 0, 0, 0, 0, 0]. B.Cu, B.Mask, B.Mask@Parts, B.Numbers borrow it; the *@Unmasked layers, both X-rays and
the sensor-side photos stay on `canvas`. Drawing unchanged. Check: B minus F ring centres now (+0.002, -0.000), largest
pair 0.47; `check_canvas_B_rings.jpg`; the drilled holes on the component-side photos read ~(-0.8, -0.4) from the
drawn drills, as expected. Build: readback 0, DRC 0 / 0.
