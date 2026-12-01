# Board B step 7b: top mask, drafter d7tmb (2026-12-01)

Opus; ~326k tokens, 118 tool calls. The drafter's final report, saved by the orchestrator. Build `--work d7tmb`: no PROBLEM
line from its files, readback 0. Files: `graphics/mask_top.yaml` (GMT01-GMT07; its header lists what was looked at and not
drawn), `parts/top_east.yaml` (J2, U5); `holes.yaml` unchanged (no through-hole opening changed on either side).

Method: every edge on F.Mask at the mask's saturation crossing thr 130 (reads ~0.3 per side wider than the edge the land
classes were measured with): every measured edge / circle pulled in by 0.3, then the top mask shift (+0.20, -0.63) applied.

| Entry | What | Evidence |
|---|---|---|
| GMT01 | U3's large window, 57 points | straight edges fitted within 0.05-0.34: top y 155.61 / 169.04, short top ~138.2, diagonals 40.61 deg (not 45) / -45.71 deg, right x 313.14, bottom 414.15, left 66.2; through H4 / H5's centres (joining their own round openings); through H6 / H9 / H10 / H13's drill centres (their bare rings open on the window side, under mask on the other, as the photo); the curves at the holes read on zoom 14-24 crops (+-1) |
| GMT02-05 | round scallops round VW028-VW031, one r 13.33 centred on the vias | fitted r 13.53 / 13.63 / 13.97 / 13.40 before the 0.3 pull-in; centres within 0.3-0.9 of the vias |
| GMT06 | VW007's own opening r 10.85 (d 21.7) on the via | 72-ray fit d 22.31 before the pull-in, centre within 0.22 |
| GMT07 | J2's contact window (904.09, 175.27)-(998.89, 214.32) | edge fits top 175.60, left 903.59, right 998.99, bottom 215.25 (in the gaps between contacts) |
| J2 tabs | `mask_pads: {MP: 2.25}` | 2.38 x / 2.11 y (the difference not visible at 1x) |
| U5.1 | `mask_pads: {1: 2.25}` | 2.44 x / 2.09 y vs 3.3 (the 3.3 showed as OPEN+ round U5.1) |

Looked at, not changed: H6-H13's light ring (d 35.6-41.0; centred on the drill, not the artwork; size varies by hole and
side: mask chipped by drilling; shows at 1x as a thin ring); H4 / H5 kept 2.65 (top 1.7-2.55; a part-level key would change
the bottom too); TH1 kept 2.5 (top y 0.75 less: not at 1x); J6.1 0.5 short at its lower edge; H1-H3, TH2, FIDs within ~1;
board ends: the left strip not drawn (the user's 7a), the right end only a 38 mil^2 chip at the corner.

Doubtful: beside VW021 ~(65-67, 330) the edge drawn x 65.1, green to ~66.7 by eye (may uncover ~1.5 of the GND via's ring);
VW031's scallop bottom 1.7 short where H12's chipped rim breaks in (drawn round); the window's corner (106.4, 137.9) r ~3 on
the photo, drawn sharp; the left side bulges 0.5-1.2 at y 236-248 / 316-328 and a damaged patch (63-70, 300-312): not drawn.

Maskcheck (top): whole side WHITE 328 blobs / 99,200 mil^2 -> 378 / 31,979, OPEN+ 74 / 1,170 -> 83 / 1,363 (incl. d7sb's 23
silk items in the build then); U3 box: 61,569 unmatched window -> WHITE 58 / 3,354 (hole rims, the left-end strip, glints,
the damaged patch), OPEN+ 21 / 362 (bare laminate / copper in the window, S 100-124 but not the mask's colour); J2 box OPEN+ 0
(glints only); U5.1 66 -> 0.

DRC mask / silk: 118 solder-mask bridges from GMT01 (U3's 18 fingers of 12 nets share one opening with GND copper and VW015),
28 from GMT07 (J2's five contact nets): the original's shared windows: exclude / relax in step 8 as on C
(`mask_windows_allow_bridges`); no silk item from its entries (the other 53 bridges are the bottom mask's).

Crops `work\B\views\d7tmb\`: `fin_u3`, `fin_u3_tl`, `fin_u3_bl`, `fin_u3_top`, `fin_u3_bot`, `fin_j2`, `fin_u5`, `fin_vw007`,
`mc_u3`, `mc_all`.
