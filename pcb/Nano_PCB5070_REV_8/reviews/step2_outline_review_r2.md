# Board D step 2: outline and holes -- independent review r2 (2026-11-23)

Saved by the orchestrator from the reviewer's final message. The reviewer saw the photos and the drawing only
(view / items / measure on the private build `work/D/drafts/orch`), not the drafter's notes or report. Coordinates:
the draft's frame (origin = the draft's bounding-box top-left). Orchestrator's decisions: at the end.

## Where the board edge is
- Beside the notches and the tongue (grainy background visible) the edge is a real feature: copper -> laminate -> a
  pale rim of the board's top face (~6 mil) -> a dark band 2-4 mil (side wall / shadow) -> background. Edge taken
  where the top face meets the dark band (half-way threshold). Left notch side at y 800: F.Cu 95.4, F.Mask 96.3,
  B.Cu ~96.2, B.Mask ~96.6 (the last two corrected by matching via holes).
- Top, left, right, tip, chamfer and top-right corner: no edge visible as such: every photo turns to pure black
  (value 0) abruptly while still on the board face: the photo pipeline's segmentation (outside this project) blacked
  out everything round the board. Its cut visibly crosses the board face at the tongue-tip corners and in F.Cu's
  lower right (x 631 at y 700). So the black boundary is an approximate bound only; F.Cu and F.Mask (within 0.5 mil
  of each other on 72 vias) disagree by 2.7 mil on the left edge and 1.6 on the top.
- B.Mask shows a grey band 4-6 mil wide outside its mask edge along the top, left and right (none at the notches):
  not counted as board.
- Registration on the vias (bottom photos not yet registered): B.Cu 0.45 % larger than F.Cu, up to 3.4 mil off near
  the left edge; In2 within ~2 mil; F.Mask within 0.5.

## Findings

| Item | Drawn | Measurement (photo, method) | Diff | Verdict |
|---|---|---|---|---|
| Top edge | y 0 | F.Mask +0.19, F.Cu -1.39, In2 ~0.0 (line fits to the black boundary) | +0.2 / -1.4 | UNSURE |
| Left edge | x 0 | F.Mask -1.17 (-0.9 .. -1.45 along the edge), F.Cu -3.87, In2 ~-1.2 at y 400 | board 1.2-3.9 outside the drawn line | CHANGE / UNSURE |
| Right edge | x 637.3 | F.Mask 637.3-637.8 (y 100-500), 636.3-636.8 (y 600-700); F.Cu 637.7 -> 636.8, then cut short to 631 near y 700 | +-0.5; lower part 1 inside | OK |
| Tongue tip | y 957.9 | F.Mask 957.5-958.5, In2 957.5-958.3, F.Cu 956-958.9 (curved boundary) | <= 1 | OK |
| Chamfer | 45 deg, x+y 105.1 | all 8 photos 41.8-43.6 deg; the copper's chamfer edge 44.84 deg at x+y 122.5. Mid-chamfer: photos 2.0 (F.Cu) / 1.3 (F.Mask) outside the drawn line; lower end 5.3 / 3.0 outside; upper end 1.5 / 0.8 inside | +-1.5 mid, up to 5 at the ends | UNSURE |
| Chamfer lower end | sharp at (0, 105.1) | rounded: r 19.6 (F.Mask), 20.5 (F.Cu), 24.8 (In2) | ~1.6-2 at the corner | UNSURE |
| Chamfer upper blend | r 42, centre (122.5, 42) | F.Cu matches ~1 mil; F.Mask and In2 blend more gently (still 1.5-2 below the top line at x 122-130) | <= 2 | UNSURE |
| Top-right corner | r 72, centre (565.3, 72) | F.Mask: distance from the drawn centre 70.4-72.8 (fit r 68.9, centre (567.8, 69.9)); In2 71.5-74 (fit r 72.3, centre (566.3, 72.4)); F.Cu 68.6-71.9 | ~+-2 | UNSURE |
| Notch sides | x 95.6 / 543.3 | left F.Cu 95.44 (33 profiles), F.Mask 96.3; right F.Cu 543.28, F.Mask 542.99 | <= 0.7 | OK |
| Steps | y 833.3 / 832.7 | F.Cu and F.Mask ~833.6 / F.Cu ~833.0 (x 110-124 and 512-530) | +0.3 | OK |
| Tongue sides | x 155.0 / 484.0 | left F.Cu 155.4-155.6, F.Mask 155.5, B.Mask 154.9; right F.Cu 484.0, F.Mask 483.6, B.Mask 483.8 | <= 0.6 | OK |
| Body bottom flats | y 760.6 / 759.6 | F.Mask mask edge ~760.3, then a grey band to ~763; F.Cu edge unclear (760-763) | 0-2.5 | UNSURE |
| Body bottom corners (visible parts) | r 68.6 / 63.7 | F.Cu edge 0.9 (left, angles 92-134) / 1.5 (right, 62-88) outside the drawn arcs; noisy (rms ~2) | ~1-1.5 | UNSURE |
| Notch corners and shoulders | r 19 / 16.5, 9.9 / 8, 25.5 / 23 | the arcs follow the edge on F.Cu / F.Mask crops; radius fits failed on the background texture | - | OK by eye |
| Left / right radius differences | all left radii larger | move the arc midpoints by only 0.8-2 mil, below resolution | - | UNSURE |
| Tongue-tip corners | r 22 | hidden by the black diagonal; the board face reaches it and the drawn arcs lie on it | - | cannot be measured |
| Outline as a whole | 25 pieces | closed, arcs tangent, DRC 0 | - | OK |

## Origin
(0, 0) is where the drawn top and left lines meet, but not where both photos put the edges: top F.Mask +0.2 (OK),
F.Cu -1.4; left F.Mask -1.2, F.Cu -3.9. The drawn right edge, tip and top match F.Mask's black boundary within 0.2;
only the left edge is held 1.2 inside it.

## Holes and features
`measure.py holes` (4-14 and 9-200 mil) on F.Cu, B.Cu, F.Mask, B.Mask, In1-In4: only the 151 vias. Larger dark
spots are gaps between pads / anti-pads (the four on both F.Cu and B.Cu checked: (136, 653), (161, 653),
(477, 712), (477, 735)). No plated or unplated holes, slots, castellations, mouse bites or tabs.

## Dimensions
Width: drawn 637.3 (16.19 mm), estimate ~638.5 (F.Mask), range 637.3-640.8. Height: drawn 957.9, estimate
957.6-959. Tongue: drawn 329.0, measured 328.6 (8.35 mm; F.Cu 328.4, F.Mask 328.15, B.Cu / B.Mask 328.9): clearly
narrower than the 8.70 mm paddle in Hirose's recommended layout. 16.2 or 16.25 x 24.35 mm with an 8.35 mm tongue all
sit inside the spread; the tongue (8.35 mm = 328.7 mil) slightly favours a metric design, but the edges cannot be
measured well enough to choose a round-mm or round-mil grid: the user's choice.

## Recommended changes
1. Left edge: out to x ~ -1.2 (the rule the drawing already uses on the right edge, tip and top): the origin shifts,
   every x + 1.2, width ~638.5; or record why the left edge differs.
2. Chamfer: keep 45 deg (the copper's chamfer edge is exactly 45; the black boundaries are unreliable) but move it
   out ~1.5 mil (x+y ~103.0); tell the user all 8 photos show 42-43.6 deg.
3. Optional: round the chamfer's lower corner, r ~20 (F.Mask 19.6, F.Cu 20.5).
4. Everything else within the noise: no change.

## Orchestrator's decisions (2026-11-23)
Checked on the photos: the black cut-out is abrupt (0 -> ~100 grey) on F.Mask, F.Cu, In2 and B.Mask along the left
edge (F.Mask cut at x -1.0 / -1.25, F.Cu -3.5 / -4.0, In2 -1.75 / -3.0, B.Mask -3.5 / -2.0 at y 300 / 500), and on
F.Mask it follows the mask's bright rim (zoom-7 crop of the chamfer's lower end: the rim curves round a ~r 20
corner and runs ~1 mil outside the drafted left edge and chamfer). The drafter's mask-face threshold (saturation)
fell just inside that rim, and its mean included the not-yet-registered B.Mask. **All three changes adopted**: left
edge 1.2 further out (origin moved: provisional (-183.15, -121.30), origin_px (232.76, 252.37); every x right of the
left edge + 1.2; width 638.5), chamfer 45 deg moved 1.5 out (x+y 104.18 in the new frame), lower end r 20 (tangent);
the upper blend r 42 and everything else kept. Private build: 26 outline items, readback 0 differences, DRC 0.
To re-check after step 4a (bottom photos registered): the edges against B.Mask / B.Cu.
