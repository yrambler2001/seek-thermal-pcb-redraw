# Board S304_full steps 1-2: third reader rr12c on the top and left board edges (2026-12-02)

Opus; ~316k tokens, 81 tool calls. The third reader's report (saved by the orchestrator). The drafter (the sanded
photo's laminate edge, top at 0) and re-reviewer rr12a (the mask start, top ~4) disagreed.

**The X-ray named in the brief (`ff103f11`) can't show the board edge:** bare laminate is clipped to the same black as
air (the raw values have a hard floor at 45535); its bright "board" edge is the inner copper planes' edge, 17-25 mil
inside the board (as on S206_half). The user's X folder holds four more raw shots of this board that are not clipped
(the laminate a grey band against air): **84a9, d517, e69a** (the same pose; registered onto ff103f11 by image
matching, correlation 0.986-0.994) and **79b9** (turned over / mirrored; registered from the 5 big holes plus image
matching, correlation 0.74); each re-referenced on 18 vias (the via's symmetry centre = mid-depth vs the F.Cu drill
centre, a linear correction, rms 0.8 mil).

**Method:** profiles across each side in 15-mil bins; two blurred steps fitted (air -> laminate, laminate -> planes);
the 50 % point of the first. The three same-pose shots agree within 0.3. The X-ray reproduces the photo features: the
tab, the left bump (y 255-300) ~3 out, the left lower third 6-7 in, the bottom recess 3.4-4.4 in.

**Projection and blur:** step widths (sigma) 2.4-2.8 mil left / right, 3.3-3.9 top / bottom, against ~1.4 of blur: the
two faces project ~7-8 apart across left / right and 10-12 across top / bottom (a tilt + the 1.46 % scale); for a
vertical wall the 50 % point is the mid-depth wall. The NPTH holes A and E read 3.4 / 4.2 smaller in radius than on
the photos, so any error of this method puts edges outward (toward air), not inward.

- **Bottom check (x 505-663): passes.** X-ray 650.16 (pose 1) / 649.72 (pose 2); photo faces F 649.72, B 648.65: the
  X-ray agrees with the outer (F) face within 0.0-0.4 (0.5-1.0 outward of the faces' mean); the mask and the olive
  laminate field reach the edge within 0.8, no band.
- **Right check (y 463-575): not usable.** X-ray 735.8 / 737.0, 2-3.5 outside the photos (733.5): grey epoxy residue
  past the edge on the component face (to ~739.5 on B.Mask@UnmaskedNoEpoxy), which the X-ray sees.
- **Top: reading B, edge ~+3.3 +- 1.0.** X-ray mid-depth edge (local via reference, mean of both poses): x 65-261
  3.5 (3.3 / 3.7); x 491-651 3.2 (2.8 / 3.2; hole A as reference 3.5); the tab x 270-485 1.0 (the tab 2.2-2.5 past the
  routed sections). Uncertainty +-1.0 (registration 0.5-0.8, poses +-0.4, fit SE <= 0.35, the bottom check's 0-1). No
  lip hides outside the step (the profile 3-4 outside the 50 % point is the same, 0.13-0.20 of the step, on the routed
  top, the tab and the bottom; any laminate between 0 and ~3 < ~5 % of the thickness). The band between 0 and the
  mask: the component-side mask starts at 3.2-3.3, the sensor-side at 4.4-4.7; on the sanded photo the band 0.5-~3.5
  is smooth, no sanding scratches (the sanded surface starts at ~3.5-3.7); the X-ray sees no board there: side wall or
  shadow. (For reading A: the sanded photo's outer hue edge ~0.5 inside the drawn line, as at the bottom; the X-ray
  rules out full-thickness board there.)
- **Left (y 96-243): a third value, ~+0.9 +- 0.8.** X-ray 1.2 (pose 1) / 0.7 (pose 2); the sanded photo shows scratched
  laminate from ~0.6-0.7 (direct evidence of board); the component-side mask starts at 1.8, the sensor-side at 2.5
  (B's +2.2 = the mask start; the mask pulled back ~1 from the laminate here); A's 0 ~1 out, in the shadow band.
- **Board height** at mid-depth ~646.5 (649.9 - 3.3), vs A's 649.18 and B's 645.2.

Disclosure: a first grep of `outline.yaml` printed its inline notes; no values taken from them.
Crops `work\S304_full\views\rr12c\`: `rr12c_edges.png` (one row per side: B.Cu@Unmasked | B.Mask@UnmaskedNoEpoxy |
F.Mask@Unmasked | X-ray e69a, drawn outline + a cross on the X-ray edge; also `row_*.png`), `e69a_tl.png`. Scripts and
registration data (`H_others.json`, `calib.json`) in `work\S304_full\rr12c\`.

## Orchestrator (2026-12-02)
Decided: top +3.3 (the routed sections), left +0.9, right 733.5 (photos; the X-ray sees epoxy there), bottom ~649.7
(the X-ray and the sensor-side face agree): ~732.6 x 646.4; one radius re-fitted. To the drafter. Note for G2 / G3:
the chosen XRay `ff103f11` clips bare laminate; the unclipped shots (84a9, d517, e69a; 79b9 mirrored) can be added as
`XRay@*` layers if the inner-layer reading needs them.
