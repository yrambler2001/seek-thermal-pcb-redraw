# Board S304_full steps 1-2: drafter r12s304f (2026-12-01)

Opus; ~454k tokens, 232 tool calls. The drafter's final report (saved by the orchestrator).

Steps 1-2 are drafted. The private build (`draw.py S304_full --work r12s304f --drc`) gives **readback 0 differences
and DRC 0 violations / 0 unconnected**. The orchestrator's later rule is applied: separate x / y scales, the `canvas`
field, the P3 land count and the unmasked stacks. P3 has **2 x 14 = 28 lands**, not 24.

**Files written:** `S304_full/README.md` (CRLF), `inputs.yaml`, `registration.yaml`, `frame_points.yaml`,
`decisions/frame.yaml`, `board.yaml`, `outline.yaml`, `parts/holes.yaml`, `footprints/MH_PTH_94_146.yaml`,
`MH_PTH_66_80.yaml`, `MH_PTH_43_61.yaml`, `MH_PTH_69_87.yaml`. Scratch scripts are in `work\S304_full\r12s304f\`, crops
in `work\S304_full\views\r12s304f\`.

## Inputs

| Layer | Source |
|---|---|
| F.Cu / F.Mask | 3_Top_No_Shutter (copper seen through the thin blue mask; the cream field around the die is bare) |
| F.Mask@Shutter | 2_Top |
| B.Cu | 7_Bottom_No_Components_Sanded |
| B.Mask | 6_Bottom_No_Components |
| B.Mask@Parts | 1_Bottom |
| B.Mask@NoEpoxy, @NoEpoxy2 | 4_ / 5_Bottom_No_Epoxy(_2) |
| F.Mask@Unmasked, @UnmaskedShutter, B.Cu@Unmasked, B.Mask@Unmasked, @UnmaskedNoEpoxy, @UnmaskedNoEpoxy2 | the pipeline's unmasked stacks, mapped by `sensor_inputs.py unmasked` (residual rms 0.03-0.18 px) |
| B.Numbers | IMG_9528, warped |
| XRay | x_ff103f11..., warped |
| Edge.Cuts | B.Mask@Unmasked |

Every layer carries `registration: canvas`. The values photo IMG_9516 is not mapped.

## Frame

**Scale along y.** All the designed pitches on this board run along y.

| Reading | px/mm |
|---|---|
| P3 lands 2-13 (0.4 mm), B.Cu | 321.87 +- 0.11 (rms 0.74 px) |
| P3 lands 2-13 (0.4 mm), B.Mask | 321.69 +- 0.09 (rms 0.61 px) |
| L1 / L2 / L4 filters (0.5 mm, 6 columns of 4 lands), B.Cu | 320.69 +- 0.48 |
| L1 / L2 / L4 filters (0.5 mm, 6 columns of 4 lands), B.Mask | 321.33 +- 0.18 |
| Ruler scan, mean | 321.66 |
| Ruler scan, canvas y | 321.40 |
| Ruler scan, canvas x | 321.92 |

- **Used: `px_per_mm` 321.69** (8.17093 px/mil along y). The pitch agrees with the scan's mean to 0.01 %; it is
  0.09 % above the scan's own y value, about 3 sigma.

**Scale along x.** Nothing designed is pitched along x on this board.
- The die's 22 bond fingers, the filters and the 8-land array all stack along y. The array has no regular pitch: its
  lands come in two sizes.
- P3's row spacing (771.0 px = 2.397 mm) is a land-pattern dimension, not a pitch.
- So the scan's canvas aspect x / y = **1.00162** went into the linear `canvas` field: dx u-coefficient 1.62, x scale
  322.21 px/mm. Nothing on the board confirms it.

**Other frame values:**
- Bond-finger pitch (information): 77.086 +- 0.017 px = 0.2396 mm (board C's is 0.24 mm).
- Rotation: **0**. Readings were +0.017 deg (P3 similarity), -0.045 / +0.026 (row offsets), +0.08 / +0.10 (row
  ends) and +0.04 (top edge).
- Origin: the outline's bounding-box top-left, px (225.20, 264.75). The provisional step-1 origin was P3 land L2.

## Registrations

| Map | Points | Residual mean / max | Mirror | Worst points |
|---|---|---|---|---|
| B.Numbers (IMG_9528) | 25: 4 large holes, 10 vias, 11 land centres / land ends | 10.0 / 18.4 canvas px = **31 / 57 um** | yes | hole D (TH2) 18.4; land (5533, 889) 17.1; P3 L13 end 17.0 |
| XRay | 24: 5 holes + 19 via centres | 4.1 / 10.3 px = **13 / 32 um** | no (board turned 177.3 deg) | hole E (H3) 10.3; via (571, 2625) 9.4; hole D 7.3 |

**Numbers photo:** source points from cross-correlation against a degree-3 model (344 grid patches, rms 1.1 px);
every point within 1.8 px of that model. The remaining error is phone-lens barrel distortion: on the whole grid the
warp is 44 um mean, 233 um max at the top-left corner; inside the board about 36 um. Points under the green dots
were avoided. Fine for reading numbers.

**X-ray:** of the four X-rays taken in one pose, x_ff103f11 has the sharpest band-pass contrast (27.4 against
23.0-25.6) and shows the whole board; x_79b9... is a different pose, not mapped. The two faces project at different
scales: the F-side bond fingers read 1.0019 and the B-side P3 lands 0.987 of the via mid-depth scale (about 1.5 %
between the faces). Registered on the vias' mid-depth: F-side copper sits about +0.7 % and B-side copper about
-0.7 % off, up to ~60 um at the board edges. Overlay crops: `chk_numbers_1.png`, `chk_numbers_2.png`,
`chk_xray_bcu.png`, `chk_xray_fcu.png`, `chk_xray_whole_bcu.png`, `chk_numbers_whole.png`.

## Outline: 729.89 x 647.26 mil (18.539 x 16.440 mm), four corners R 74.23

Only the unmasked stacks show the true edge: the aligned photos end in the pipeline's convex cut, which runs on or
inside the edge.

| Element | Geometry | Evidence per photo (board end, px) | Damage / decision |
|---|---|---|---|
| top | y 0 | UnmaskedNoEpoxy 265.5, UnmaskedNoEpoxy2 264.0 (MAD ~6); left / right straight parts 265.2 / 268.0 | B.Mask@Unmasked reads 280.8 (bright tape rim), not used. Panel-tab remnant at x 268-483 mil (-4 mil, with a mouse-bite notch): not drawn |
| right | x 729.89 | UnmaskedNoEpoxy 6198.4, UnmaskedNoEpoxy2 6199.0 | Step: upper part 728.4, lower part 731.4 mil (below y ~300) on both faces. Epoxy residue along it. One line between |
| bottom | y 647.26 | Unmasked 5550.4, UnmaskedNoEpoxy 5556.5, UnmaskedNoEpoxy2 5553.7 | 2-mil step near x 3900 px. Recess at x 309-437 (-2.5 mil) and a notch at x ~2100 px: not drawn |
| left | x 0 | Unmasked 224.0, UnmaskedNoEpoxy 227.9, UnmaskedNoEpoxy2 223.8 | **Step 6.2 mil**: upper part -1.2, lower part +5.0 mil (step at y 420-438), on both faces. The pours stay straight (sd 2.5 px). One line between |
| TL / BL | tangent arcs R 607 px = 74.23 mil | 123 readings each; each arc tangent to its own local edges, MAD 4.1 / 2.4 px | clean on both faces |
| TR / BR | one R 74.23 | covered by grey epoxy on every component-side photo; clean on the sensor side (crop check, no fit) | one radius for alike corners |

The steps are in the routed edge itself: the same on both faces while the pours and the X-ray copper extent stay
straight. Drawn: a straight rounded rectangle (the design), put to the user below. Check crops:
`chk_outline_B.Mask_Unmasked.png`, `chk_outline_F.Mask_Unmasked.png`, `chk_corners_sheet.png`.

## Holes

All five are plated. Positions in mil, final frame.

| Ref | at | Hole / land | Drill - ring (mil) | Faces | User number | Hole edge to board edge |
|---|---|---|---|---|---|---|
| H1 | (487.51, 97.67) | 93.67 / 146.3 | hole - B mask-opening ring: (+0.2, +2.2) | no ring of its own: B pour + gold mask opening; sensor side = cream field | none | top 50.8 |
| H2 | (308.38, 149.00) | 65.81 / 80.33 | F (-0.14, +0.04) | ring in a closed gap on both faces: no net on the outer layers | none | top 116.1 |
| TH1 | (121.92, 240.46) | 42.68 / 60.72 | F (-0.03, +0.13) | B side: a neck to a via | **5** | left 100.6 |
| TH2 | (82.65, 554.65) | 42.68 / 60.72 | F (-0.11, +0.07) | B side: a neck to a via | **8** | left 61.3, bottom 71.3 |
| H3 | (563.78, 545.07) | 68.85 / 86.62 | hole - B ring: (-0.3, +1.25) | as H1 | none | bottom 67.8 |

- **Shutter:** on F.Mask@Shutter the coil's two leads run down to TH1 (upper lead) and TH2 (lower lead), the only
  holes under the coil, in the same role as TH1 / TH2 on B and C. Both drawn as parts.
- Each hole fits on its rings on both faces: `chk_holes_sheet.png`.

## Other features (listed, not drawn)
- A round B-side land without a hole at (481, 558) mil: mask opening d ~24.9 mil, no ring on the sensor side (a test
  land or a fiducial; step 3 decides).
- The vias in the cream field (top row at y ~40, bottom-right ones): step 4.
- The mouse-bite notch at the top tab and the notches on the bottom edge: panel marks.

## Build
Readback 0 differences; DRC 0 / 0; 5 parts, 4 footprints, 8 outline items.

## Open questions for the user (crops: photo | drawing with a cross)
1. **Left-edge step of 6.2 mil** (`q1_left_edge_step_Bmask.png`, `q1_left_edge_step_Fmask.png`). Recommended: one
   straight left edge at x 0, the mean of the readings. Alternatives: the outer envelope (x -1.2, the upper part); or
   the step drawn as measured (two segments, step at y ~430).
2. **Right-edge step of 3 mil** (`q2_right_edge_step_Bmask.png`, `q2_right_edge_step_Fmask.png`). Recommended: one
   line at 729.89. Alternatives: the outer envelope at 731.4, or the step drawn.
3. **Top panel-tab remnant** (`q3_top_tab_Bmask.png`, `q3_top_tab_Fmask.png`) and **bottom recess**
   (`q4_bottom_recess_Bmask.png`, `q4_bottom_recess_Fmask.png`). Recommended: not drawn (breakout marks).
4. **H1 / H3 land** (`q5_H1_land_Bmask.png`, `q5_H1_land_Fcu.png`). Recommended: a plated hole with one round land
   equal to the B gold opening (H1 146.3, H3 86.62) on both faces, the pours joining in step 6. Alternatives: no pad
   (a plated hole in the pour only), or NPTH.
5. **The x scale rests on the scan alone** (+0.16 %; nothing on this board is pitched along x). Recommended: keep it;
   a step-3 check against a known land span along x could confirm it.

Doubtful places to re-check: H3's sensor-side hole edge reads 10-20 px left of the component side (one bright half
of the hole; the component side used). Where the B mask openings sit 1.3-2.2 mil off the H1 / H3 holes: mask
registration (step 7).
