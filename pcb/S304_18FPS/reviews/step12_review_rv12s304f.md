# Board S304_full steps 1-2: review rv12s304f (2026-12-02)

Opus; ~372k tokens, 28 tool calls after a resume (it stopped once at the usage limit). The reviewer's final report
(saved by the orchestrator).

The frame, the registrations and four of the five holes are right. The outline is the problem: the routed edges are
stepped by 2-6 mil on every side, so one straight line per side can't follow them. The drawn arcs at three corners
(TL, TR, BL) are 1-4 mil outside the visible corner, and the H3 hole doesn't line up between the two faces. Mil unless
marked. Process slip: printing `registration.yaml`'s point numbers also showed its header comments (the drafter's
method summary); not used.

## Findings

| # | Place | Class | Measured (method) | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | Frame, y scale and rotation | ok | P3 on B.Cu: 28 lands (2 x 14). Pitch from 24 land edges (k 2-13): 128.76 px = 321.90 px/mm on B.Cu, 321.79 on B.Mask: 321.85 +- 0.15. F.Cu die bond pads: 19 at 77.17 px (rms 0.8) = 0.2399 mm at 321.69. Rotation: right-column land ends -0.05 deg, left/right row offset -1.4 px over 777 px (-0.10 deg) | 321.69 px/mm, 0 deg | none (+0.05 %, 0.16 at the board edge) |
| 2 | Frame, x field (+0.16 % from the scan) | doubtful | No designed x pitch. X-ray, affine fit of the 24 registration points: canvas x/y aspect -0.02 +- 0.06 % (bootstrap); homography -0.03 % at the centre | dx = 1.62 u | If the X-ray pixels are square and the board lay flat, no x stretch and the right side moves +1.2 (H3 +0.9). Orchestrator decides |
| 3 | B.Numbers registration | doubtful (fine for reading the numbers) | 48 NCC patches vs B.Cu: rms 41 um; smooth wave: x +1.4 at x ~200-275, -1.6 to -2.6 at x ~500-575; over 50 um: (500,130) 67, (500,480) 63, (575,270) 59, (500,200) 56; (50,550) 91 (green dot "8" in that patch, NCC 0.78). Via circle fits: 13 of 45 vias at 40-67 um | homography | Known lens distortion; a degree-3 warp would bring it under 50 um if ever needed |
| 4 | XRay registration and choice | ok | 45 vias (outer edge of the pad ring) vs B.Cu: max 36.5 um, typical ~11; five large holes <= 34 um. Of the five X-rays four are in this pose; ff103f has the highest band-pass contrast (18.3 vs 17.0-18.1); 79b9 is turned 90 deg and no better | ff103f | none |
| 5 | F vs B photos | ok | 45 vias, drill circle fits: F minus B <= 0.45 (<= 12 um) | - | - |
| 6 | Left edge | doubtful | Laminate edge, B.Cu@Unmasked (G-B 50 % crossing), as x: -0.45 at y 120-200; 0 to +1.7 at y 210-240 and 310-390; tab remnant -3.5 at y 255-300 (F and B alike); **+5.4 at y 410-570** (F mask +6.7), step at y ~400. The copper is straight: F pour outline at 24.1 +- 0.15 over y 100-540 | x = 0 (the outer intact level, 0.45 inside the y 120-200 section) | Consistent with the "outermost intact level" rule; the lower third is 5.4 inside the line |
| 7 | Right edge | doubtful, close to wrong | Component side unusable (sanded epoxy reaches ~737). F side: mask edge 726.5 (y 80-230), 727.4 (240-330), 730.1 (350-450); bare laminate field (outside the mask) at **731.7** (y 460-575; shutter photo 731.6); the bright band beyond the mask at y 60-240, out to 733.5, looks like epoxy | 729.89 (~ the y 350-450 mask level) | Not the outer level, unlike left and top: the bare-laminate edge is 1.8 further out. One rule for all sides |
| 8 | Bottom edge | doubtful, close to wrong | Laminate: 646.7-647.3 (x 100-225); notch 643.7 (x 240-255); 645-646 (270-330); 643.1-644.1 (345-420); 644.7-646.5 (435-495); **648-649 on B, 649.1-650.3 on F (x 510-660)** | 647.26 (left-section level) | 2.4 inside the outer section (crop f3b); same rule question |
| 9 | Top edge | doubtful | F mask: y 4.7 (x 80-260), 1.0 (280-460), 3.5-5.5 (480-660). B mask: 2-3.5 / -0.7 to +1.8 / 2.6-3.9. B.Cu laminate: 0.7-1.8 (135-255), -0.6 to -2.2 (270-375), 0.5-0.9 (540-600) | 0 | Within the range of the levels |
| 10 | TL corner | wrong (small) | Photo edge vs drawn arc at 45 deg: F mask -3.5, B mask -2.8, so laminate ~-1 to -2. Free circle fits: F c(68.2,70.2) R 63.9 (rms 0.6); B c(71.4,73.5) R 69.2 (rms 0.5) | c(74.23,74.23) R 74.23 | Put the arc on the visible corner |
| 11 | TR corner | wrong | F mask -6.4 at 45 deg, so laminate ~-3 to -4. Fit: c(651.2,79.8) R 74.8 (rms 0.07) | c(655.66,74.23) R 74.23 | Arc on the visible corner |
| 12 | BL corner | wrong | Laminate -4.1 to -4.3 at 45 deg (F mask the same). Fit: c(81.7,566.9) R 79.5 (rms 0.16) | c(74.23,573.03) R 74.23 | Arc on the visible corner |
| 13 | BR corner | ok | Bare-laminate field -0.2 to +0.3 from the drawn arc. Fit: c(648.5,566.8) R 83.5 (rms 0.13); +1.2 / +1.9 where it meets the outer right and bottom sections | as drawn | One radius: fits ~70 (TL) / 78 (TR, laminate) / 83.5 (BR) / 79.5 (BL): R ~78 fits TR, BR, BL within ~2 |
| 14 | H1 | ok | Drill: F (487.53, 97.77) d 93.75; B.Cu (487.54, 97.58) d 93.34; B.Mask (487.51, 97.69) d 93.75. **Plated** (F-side gold reaches the bore, same rim as H2; the X-ray shows a bright copper annulus at the wall out to d ~107). Land = the component-side mask window d 146.20 (rms 0.09), centred (487.34, 95.39) (2.3 in y = mask print shift). No copper edge on either face (pour / gold field) | (487.51, 97.67), drill 93.67, land 146.3, plated | Keep; in step 7 the mask expansion must be 0 to keep the 146 window |
| 15 | H2, TH1, TH2 | ok | H2: ring F 80.36 (rms 0.06), centre within 0.01; drill F 66.11 / B 65.41. TH1: ring 60.76, drill F 42.88 / B 42.21. TH2: ring 60.80, drill 42.96 / 42.37. All centres within 0.3 | 80.33 / 65.81; 60.72 / 42.68 | none |
| 16 | H3 | doubtful | F face (F.Cu and the shutter photo agree): (562.73, 544.39) d 67.7. Component face (B.Cu and B.Mask agree): (563.82, 545.10) d 68.8. Faces differ by **1.3**; the other holes <= 0.3. B.Cu edge rough (rms 0.67). Plated (as H1). Land = component-side mask window d 86.8, offset (+0.3, -1.4) | (563.78, 545.07), drill 68.85, land 86.62 (component face) | The two-face mean (563.27, 544.74), drill ~68.3, or keep and note |
| 17 | Missing holes; shutter leads | ok / doubtful | No other holes besides vias (d 6-9). The coil leads run toward TH1 / TH2 but are out of focus in `F.Mask@Shutter` | - | - |

**No x reference:** P3, the three filters (0.5 mm pitch) and the die pads all run along y; the die shows no pixel grid
(FFT). P3's lands span ~136 outer / 56 inner gap, row centres ~96 apart: neither DF40 catalog pattern (receptacle 3.78
/ 2.38 mm, plug 3.37 / 2.05 mm), so no known span. The scan says +0.16 % in x, the X-ray ~0: +-1.2 at the right edge.

**Outline readings:** every side is stepped (left 5.4 at y ~400; right ~3 at y ~340 and ~1.5 at y ~455; bottom -4 to
+2.5; top ~3). The copper is straight, so the steps are routing or filing, not design. Laminate vs F-mask edge: the F
mask reads inside the laminate by 1.3-1.65 (left), ~3.3 (top), ~0.8 (bottom). The drawn rectangle (729.89 x 647.26)
lies inside each side's range but is not one rule: left and top on the outer levels; right and bottom 1.8 / 2.4 inside
the outer bottom-right sections. For the user, with crops: **(a) the outermost intact level per side**, ignoring tabs
shorter than ~60: x -0.45 / 731.7, y ~0 / 649.0-649.7; **(b) the mean level per side**: ~x +1.5 / 729.5, y +2 / 646.
Either way the corner arcs go on the visible corners, R ~78.

## Crops (`work\S304_full\views\rv12s304f\`; photo | drawing, a cross on the spot)
Frame: `p3_bcu.png`, `fingers_fcu.png`, `die_fcu_all.png`. Left edge: `f1_left_edge.png`, `f1b_left_step.png`,
`strip_left.png`, `strip_left_pour.png`, `ledge.png`. Right edge: `f2_right_edge.png`, `redge_F_wide.png`,
`redge_F.png`, `redge_B.png` (epoxy), `strip_right.png`. Top / bottom: `f3_bottom_mid.png`, `f3b_bottom_right.png`,
`strip_bottom.png`, `f4_top_left.png`, `f4b_top_mid.png`, `strip_top.png`. Corners: `f5_corner_tl.png`,
`f5b_corner_tl_B.png`, `f6_corner_tr.png`, `f7_corner_bl.png`, `f8_corner_br.png`. Holes: `h1_XRay.png`,
`h1_B.Cu.png`, `h1_F.Cu.png`, `h1_B.Mask.png`, `wall_compare.png`, `h2_*.png`, `h3_quad.png`, `h3_FB.png`,
`th_shutter.png`. Registrations: `ov_numbers.png`, `numbers_cluster.png`, `numbers_check.png`, `ov_xray.png`,
`xvia2.png`, `xray_all.png`, `xray_79_vs_ff.png`. Scratch scripts in `work\S304_full\rv12s304f\`.

## Orchestrator's routing (2026-12-02)
- 2: the scan's +0.16 % stays (the rule when no designed pitch runs along x; the X-ray's square-pixel / flat-board
  assumptions are unproven, and on S206_full the X-ray agreed with the scan).
- 6-13 (the stepped edges, the corners): **a question for the user at stop S1a** (which level per side; the corners on
  the visible corners), with these crops; the outline is redrawn on the answer.
- 16 (H3 at the two-face mean) and the faces' artwork-offset rule (`canvas_B`) to the drafter now. 3, 4, 5, 14, 15, 17:
  ok / accepted.

## Fix (drafter r12s304f, 2026-12-02; 19 tool calls)
- **H3** re-measured: sensor side (F.Cu, F.Mask@Shutter) (562.79, 544.36) d 67.79; component side (B.Cu, B.Mask)
  (563.82, 545.07) d 68.85 (the faces differ by (1.03, 0.71); other holes / vias 0.1-0.4: H3's own wall). **H3 at
  (563.30, 544.72), drill 68.32**; footprint `MH_PTH_69_87` -> `MH_PTH_68_87` (land 86.62 unchanged).
- **`canvas_B`** = `canvas` + **(+0.01, +0.19) mil** (16 clean via rings on both faces, one outlier dropped, + H2 / TH1 /
  TH2 rings; drills agree (+0.03, -0.07) over 7 via pairs; a constant: linear terms would move things <= ~0.3). On it:
  B.Cu, B.Mask, B.Mask@Parts, @NoEpoxy, @NoEpoxy2, B.Numbers; on `canvas`: F.Cu, F.Mask, F.Mask@Shutter, XRay, the six
  *@Unmasked. H2 / TH1 / TH2 at the F ring centres; H1 at the hole centre, H3 at the two-face mean. H2's component-side
  ring now (+0.20, +0.22) from the F ring. Check `chk2_holes_canvasB.png`. Outline unchanged (to the user at S1a).
  Build: readback 0, DRC 0 / 0.

## The user's S1a answer 1a applied (drafter r12s304f, 2026-12-02; 23 + 38 tool calls)
The user: one clean rounded rectangle, each side at its outermost intact (routed) level, tab remnants left out, one
radius fitted to the visible corners. A first redraw counted the top's tab remnant as intact (the orchestrator's brief
said "tabs shorter than ~60 mil": wrong, these boards' tabs are ~150-270 mil wide; corrected: a tab is judged by its
breakaway signs). Final: **outline 733.56 x 649.18 mil** (18.632 x 16.489 mm), **one R 78.0**.
- Top at the routed sections beside the tab (x 65-261, 491-651); the tab remnant x ~270-485 (mid-side, 3-4.3 out, a
  notch at its end on both faces) left out. The component side reads both sections the same (mean 0.00); the sensor
  side reads the whole top edge 3.1-4.2 further in (a bevel on that edge only; the other sides agree within ~1).
- Right (y ~463-575, 733.56) and bottom (x ~505-663, 649.18): straight, smooth, no notch / torn texture: the outer
  intact level. Left (y ~96-243) at 0; the bump at y ~255-300 is the tab remnant; the lower third (y 400-598) 4-7 in
  (filing).
- R 78.0 fitted to the two unfiled corners (TL component side, BR sensor side; alone ~74.4 / ~81.5). Deviation at the
  diagonal (visible minus arc): TL -0.9 / -0.4 (F), +1.8 / +1.5 (B); TR (filed) -6.0 (F mask edge, an upper bound),
  -0.7 / -0.9 (B, epoxy); **BL (filed) -3.0 / -7.2 (F), -4.5 / -4.6 (B): the arc 3-5 outside the filed corner**; BR -1.1
  / -2.1 (F).
- Origin px (214.397, 266.711); holes H1 (488.83, 97.43), H2 (309.70, 148.76), TH1 (123.24, 240.22), TH2 (83.97,
  554.41), H3 (564.62, 544.48). Build: readback 0, DRC 0 / 0. Crops `corner_check_new.png`, `side_check_new.png`,
  `side_right_strips.png`, `side_left_strips.png`, `right_edge_zoom.png` (`work\S304_full\views\r12s304f\`).
