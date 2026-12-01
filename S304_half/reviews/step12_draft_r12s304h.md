# Board S304_half steps 1-2: drafter r12s304h (2026-12-01)

Opus; ~511k tokens, 262 tool calls. The drafter's final report (saved by the orchestrator).

I drafted steps 1-2 for S304_half. The private build reads back with 0 differences and DRC reports 0 violations and
0 unconnected. I applied the x/y rule and found no designed pitch along x on this board, so the frame keeps one
scale and the `canvas` field is in place with a zero x term.

**Files written:** `S304_half/README.md` (CRLF), `inputs.yaml`, `registration.yaml`, `frame_points.yaml`,
`decisions/frame.yaml`, `board.yaml`, `outline.yaml`, `parts/holes.yaml`, and three footprints: `MH_PTH_57.6_66.6`,
`MH_NPTH_66.9`, `MH_PTH_42.6_60.9`. Scratch scripts are in `work\S304_half\r12s304h\`, crops in
`work\S304_half\views\r12s304h\`.

## Inputs (every layer has `registration: canvas`)
| Layer | Source |
|---|---|
| F.Cu, F.Mask / F.Mask@Shutter | 3_Top_No_Shutter (the canvas, 6400 x 5888) / 2_Top |
| B.Cu / B.Mask / B.Mask@Parts | 5_...Sanded / 4_Bottom_No_Components / 1_Bottom (all bottom_flipped) |
| B.Numbers | IMG_9526, warped |
| XRay | x_b6b336b3..., warped |
| F.Mask@Unmasked, F.Mask@ShutterUnmasked, B.Cu@Unmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked | the pipeline's unmasked stacks, mapped with the `unmasked` mode of `tools\sensor_inputs.py` (grid residual rms 0.03-0.17 px); Edge.Cuts uses B.Mask@PartsUnmasked |

## Frame
- **P3 count: 2 x 14 = 28 lands at 0.4 mm.** The rows are 2.40 mm apart and the lands about 0.97 mm long. That fits
  neither the Hirose DF40C(2.0) DS pattern (3.08 mm) nor the DF40C DP pattern (2.71 mm), so step 3 has to decide the
  part.
- **Scale along y (P3's axis): 321.21 px/mm.** The 28-land fit gives 321.24 +- 0.10 on B.Cu and 321.19 +- 0.09 on
  B.Mask. The scan gives 321.06 (x 321.22, y 320.91); the pitch is 0.05 % above the scan's mean and 0.09 % above its
  y, which is more than the fit's uncertainty, so the pitch wins.
- **Other y readings:**
  - Die bond fingers: 23, also along y, at 0.2397 mm at this scale (320.74 px/mm if they are C's 0.24 mm).
  - Six 0.5 mm land columns: 318.6-321.6 px/mm, mean 320.4.
- **Along x, nothing reliable:**
  - The 8-lead flash's lands (gull-wing, 258.9 / 259.6 / 259.9 px) would mean +0.8 to +1.1 % if they are 0.8 mm. The
    package is not identified, so 0.8 mm was not treated as designed.
  - P3's row spacing, if it is 2.4 mm, gives -0.04 / -0.18 %.
  - The scan says +0.10 %, and its two pages differ by 0.09 %.
  - Conclusion: no difference beyond the uncertainty. A later x reading needs one number:
    `dx[1] = (s_x / 321.21 - 1) x 1000`.
- **Rotation -0.05 deg**, from P3's rows and columns and the four edges.
- **Origin** is the outline's bounding-box top-left at px (248.167, 426.722). Provisional coordinates + (593.77,
  213.92) give final ones.

## Registrations
| Map | Points | Residual mean / max | Mirror | Worst points |
|---|---|---|---|---|
| B.Numbers | 36 patch matches on B.Cu | 22 / 42 um | yes | rows 29, 3, 32 (13 px) |
| XRay | 58 via barrels | 17 / 53 um | no (seen from the sensor side, turned 90 deg) | rows 33, 25, 20 |

- **Numbers-photo point type:** every via carries a green number dot, so via centres can't be matched. The points are
  instead 141 px patches of B.Cu found by correlation (>= 0.93), one per 800 px cell, spread over the whole board.
- **X-ray choice:** b6b3 is the sharpest of the three (Laplacian variance 10177 vs 7365 / 7866), shows the whole board
  and is square to the axes. The other two add nothing.
- **X-ray faces:** each via barrel is a single oval, with no measurable offset between the two faces (within about
  1 mil).
- **Overlay checks:** `warp_check_B.Numbers.png` and `warp_check_XRay.png` both look aligned.
- **Lens distortion:** 22 um mean on the numbers map.

## Outline: 727.35 x 643.68 mil (18.475 x 16.349 mm)
| Element | Geometry | Evidence |
|---|---|---|
| Top | y 0 | Three photos on the intact stretches, spread 1.0 mil |
| Right | x 727.35 | Four photos, spread 0.13 |
| Bottom | y 643.68 | Four photos, spread 0.63 |
| Left | x 0 | Three photos, spread 0.26 |
| Corners | one R 78.74 (2.0 mm) | Median of 9 clean per-photo fits (76.4-80.9, rms 0.15-1.05); TR reads about 2-3 mil smaller |

**Not drawn, read as damage:**
- A 1-4 mm stretch in the middle of every side leaves the straight line on every photo. The left bulges out about
  3.5 mil, with a 0.9 mm tab out about 7.5 mil; the top bulges out 2.6-4.5; the right dips in about 4; the bottom dips
  in about 2.7. Read as depaneling-tab remnants and over-filed spots; the straight router line drawn.
- The TL corner on the sensor side (burnt round H1); the component side shows a clean arc there.
- The BR corner on 4_Bottom (chipped next to H2).

The TR check crop shows the drawn outline sitting on the visible edge on both faces.

## Holes (ring centre on F.Cu; drill centre for the NPTH)
| Ref | At | Type | Hole / pad | User number | Notes |
|---|---|---|---|---|---|
| H1 (TL) | (127.50, 81.02) | plated, no net | 57.6 / 66.6 | none | Damaged on both faces. Plated: a copper ring at the wall on B.Cu and a bright rim on the X-ray. Position is the B ring minus the faces' offset. |
| H2 (BR) | (652.82, 565.21) | NPTH, no net | 66.9 | none | Faces read 64.8 / 68.9. No plating rim; F pour clearance about d 83. |
| TH1 | (118.09, 237.13) | plated | 42.6 / 60.9 | **14** | Shutter coil terminal: a square pin in the hole on the parts photo, under the shutter. Drill - ring (+0.04, +0.57). |
| TH2 | (79.00, 551.49) | plated | 42.6 / 60.9 | **15** | Same; drill - ring (-0.17, +0.37). |

- **Shutter mounting:** its two posts sit in H1 and H2 (heat-staked heads on the parts photo); removing them caused
  the damage round both holes.
- **Other features (listed, not drawn):** about 60 vias (d about 5, step G2); the round copper area with six lands on
  the component side (step 3); petal-shaped via reliefs in the F pours; no fiducials or slots found.

## Build
`draw.py S304_half --work r12s304h --drc`: 4 parts, 3 footprints, 8 outline items. Readback 0 differences; DRC 0
violations, 0 unconnected.

## Questions for the user (crops in `work\S304_half\views\r12s304h\`, each row: photo | drawing | cross)
1. **Edge stretches mid-side** (`q1_left_tab.png`, `q1_right_dip.png`). Recommended: the straight line, treating them
   as tab remnants. The alternative is to follow the bumps and dips.
2. **One corner radius of 2.0 mm** (`q2_corner_TR.png`, `_TL`, `_BR`, `_BL`). Recommended: one R 78.74. The
   alternative is per-corner radii (TR about 77, the others 79-81). TL and BR are drawn from their intact faces.
3. **H1 and H2** (`q3_H1.png`, `q3_H2.png`):
   - H1: drafted plated, pad 66.6 (the ring that survived). On the parts photo a gold ring shows round the post head
     out to d 106.45, which suggests the original pad / mask opening was about d 106 (alternative); it could also be
     a metal flange of the post.
   - H2: drafted NPTH, drill 66.9; alternatively 64.8 or 68.9.
4. **For the orchestrator:** the x scale is unconfirmed. If 0.8 mm is accepted for the flash leads, x would be
   +0.9 %; recommended: wait for step 3's identification of the part.
