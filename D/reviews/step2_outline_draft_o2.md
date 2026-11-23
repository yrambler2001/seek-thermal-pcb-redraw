# Board D step 2: outline and holes -- drafter o2's report (2026-11-23)

Saved by the orchestrator from the drafter's final message (agents cannot always write .md files). Coordinates:
"provisional" = the step 1 frame (origin at U2's top-left ball); "new" = the outline's bounding-box top-left.

Files: `D/decisions/outline.yaml` (25 elements, closed contour, measured values, no grid rounding);
`D/decisions/frame.yaml` (`origin_px` and the origin sentence only). Private build `draw.py D --work o2 --drc`: no
PROBLEM lines, readback 0 differences, DRC 0. No holes, slots, castellations or mouse bites.

## Edge reference
The edge = the end of the board's top surface: the mask face (50 % point of the mask's HSV saturation) where the
mask runs to the edge; the bare-laminate face against the grainy background (where the laminate grey falls off)
along the tongue and its shoulders, where the mask is pulled back. Plain grey thresholds fail against the grainy
background. Outside the face a dark band (B.Mask 2-8 mil, F.Mask <= 1 mil) = the side wall in perspective: not
used. The F.Cu laminate end sits 1.2-1.7 mil outside the F.Mask face on every edge checked. In the lower part
B.Mask (~3 mil high, ~1 deg tilt) and In4 (~3-8 mil in x) are not yet registered to F.Cu (step 4a), so below
y ~720 (provisional) F.Mask is used, with F.Cu agreeing within 0.5 mil.

## Edges (provisional frame -> new frame, mil)

| Edge | F.Mask | B.Mask | Used (new) | Type |
|---|---|---|---|---|
| Top | y -121.07 (0.19 deg, rms 0.31) | -121.52 (-0.52 deg, rms 0.25) | mean -> y 0 | routed, clean |
| Left | x -182.38 (rms 0.25) | -181.52 (rms 0.21) | mean -> x 0 | routed |
| Right | 455.17 (rms 0.50) | 455.58 (rms 0.27) | mean -> x 637.3 | routed |
| Chamfer | x+y -198.48 (-44.70 deg) | -197.78 (-45.37 deg) | x+y 105.1, 45 deg | routed |
| Tip | 836.49 (rms 0.12) | 834.1 + its 2.75 offset = 836.9 | y 957.9 (F.Cu 836.6) | clean |
| Tongue left / right | -26.5 / 302.0 | -27.4 / - | 155.0 / 484.0 +-0.7 (F.Cu agrees) | clean |
| Notch sides L / R | -86.4 / 361.3 | -86.3 / 361.5 | 95.6 / 543.3 | clean |
| Steps L / R | 712.0 / 711.4 | (misregistered) | 833.3 / 832.7 | clean |
| Body bottom flats L / R | 639.3 / 638.3 +-0.7 | (misregistered) | 760.6 / 759.6 | clean |

Bevel: F.Mask vs B.Mask 0.4-0.9 mil apart with mixed sign -> no measurable bevel; mean used. All edges routed (no
break-off or sanded edges). The tongue sides may have a shallow dent (~3 mil) at y ~887-901: not drawn.

## Arcs and chamfer (all tangent)

| Corner | r (drawn) | Evidence |
|---|---|---|
| Top-right | 72 +-4 | constrained fits to the mask faces 65.6-71.3; free circle fits 74.6 / 75.2; copper pour corners concentric with r 74-76 |
| Body bottom-right / bottom-left | 63.7 / 68.6 +-6 | mostly hidden by the photo's coverage diagonal; 14-15 points each |
| Notch inner (concave) R / L | 16.5 / 19.0 | rms 0.83 / 0.30 |
| Notch outer (convex) R / L | 8.0 / 9.9 | rms 0.13 / 0.21 |
| Shoulders into the tongue (concave) R / L | 23 / 25.5 | In3 22.4 (rms 0.44); In2 26.5 (rms 0.51) |
| Chamfer -> top edge blend | 42 +-10 | faces 4.0 / 2.9 mil inside the corner along the bisector |
| Chamfer -> left edge | sharp | |
| Tongue tip corners | 22, estimate | only In4 shows them (round, r 22-25); the coverage boundary on F.Cu needs a cut at least as deep as a round of r >= 16 (right) and r >= 22 (left) |

Chamfer 45 deg (free fits -44.7 / -45.4), legs 105.1.

## Comparison with the Hirose CX60-24S-UNIT drawing (recommendation; not put into the file)

| Item | Measured | Drawing | Difference |
|---|---|---|---|
| Tongue width | 329.0 mil = 8.357 mm | 8.70 mm | -0.34 mm (-13.5 mil) |
| Tip corners | cut >= 9.2 / 12.9 mil as a 45-degree chamfer; In4 shows a round r ~22 | C0.15 x 0.30 mm (cuts ~5.3 mil deep) | larger; the drawing's chamfer does not fit inside the photo's coverage boundary |
| Shoulder | concave r 23 / 25.5, then a step 59.4 mil (1.51 mm) wide, then the notch 72.9 deep | rounded shoulder, no size | consistent in kind |
| Fingers | F.Cu near ends 17.4-18.0 mil (0.45 mm) from the tip; pitch 0.5004 mm | 0.50 mm (1.75 - 1.25) | -0.05 mm |

## Copper pull-back cross-check
F.Cu pour pull-back from the drawn edges: top 10.8, left 8.7, right 10.7, chamfer 12.2. B.Cu (not yet registered):
12.9 / 8.2 / 7.1 / 14.5. In1 / In4 tip pull-back ~12.7 (against each layer's own edge). Not uniform: a cross-check
only. Symmetry: tongue centre x 319.5; body centre 318.7; finger pattern centre 318.6 (narrow) / 319.4 (wide end
pads); U2 centre (323.7, 263.0) = (8.221, 6.681) mm, 5.0 mil right of the body centre.

## Grid hypothesis (residual = measured - grid, mil)

| Dimension | Measured | 0.05 mm grid | 1 / 5 mil grid |
|---|---|---|---|
| Width | 637.3 (16.188 mm) | 16.20: -0.5 | 637: +0.3 / 635: +2.3 |
| Height | 957.9 (24.331 mm) | 24.35: -0.8 | 958: -0.1 / 960: -2.1 |
| Body height (to flats) | 760.1 | 19.30: +0.3 | 760: +0.1 |
| Tongue width | 329.0 (8.357 mm) | 8.35: +0.3 | 329: 0 / 330: -1.0 |
| Tongue length (step to tip) | 124.9 | 3.15: +0.9 | 125: -0.1 |
| Notch depth | 72.9 | 1.85: +0.1 | 73: -0.1 / 75: -2.1 |
| Step width L / R | 59.4 / 59.3 | 1.50: +0.3 / +0.2 | 59 / 60: -0.6 |
| Chamfer leg | 105.1 | 2.65: +0.8 | 105: +0.1 |
| Notch side spacing | 447.7 | 11.35: +0.9 | 448: -0.3 |

0.05 mm grid: mean |residual| 0.41 vs 0.49 expected by chance; the 0.1 mm and 5-mil grids no better than chance.
With 0.5-1 mil measurement uncertainty: recommendation **no grid** (the evidence supports none; the user chooses).

## Origin
Top edge line x left edge line = (-181.95, -121.30) in the provisional frame -> new `origin_px` (242.48, 252.37).
U2's top-left ball now at (181.95, 121.30); `measure.py circle` re-measures (182.2, 121.2).

## Holes and features
4-200 mil scans on F.Cu, B.Cu, In1-In4, F.Mask, B.Mask: only via drills (~5-6 mil); larger dark blobs are pad
clearances / anti-pads. No slots, castellations or mouse bites.

## Least sure of
The edge reference (mask face vs laminate end, ~1.5 mil outward on every side); the corners hidden by the coverage
diagonal (bottom body corners, tip corners: estimates); the top-right radius (+-4); the lower edges rest on F.Mask
with F.Cu checks only (B.Mask / In4 misregistered there).

## Questions for the user
1. Round to a grid (mm or mil), or keep the measured values?
2. Keep the measured tongue (8.36 mm) and tip corners, or follow Hirose's recommendation (8.70 mm, C0.15 x 0.30)?

(The frame note's "y ~790 here" refers to the provisional frame: ~911 in the new one.)
