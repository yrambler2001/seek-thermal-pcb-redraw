# Step 4a via review rvv27, S304_full_27 (2026-12-02)

Brief: the orchestrator's `S_rv4_common.md` + `S_rv4_rvv27.md` (scratchpad). Review as given by the agent (saved by the
orchestrator). Build `--work v4a`; scripts and PNGs `work\S304_full_27\views\rvv27\`.

All 62 drawn vias (V001-V062) are real through vias; none missing, none blind / buried; one type (ring 15.8, drill 6.0)
fits. Positions sit on the drill (the mask dimple on the sensor side), median offset 0.2. Two position findings: a
convention question for every via (S1), and four vias at the die's edge on a different convention (W1).

Offsets are photo - drawn (mil); "drill" = the B.Cu hole minus the faces' offset (-1.18, +0.75).

| Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| doubtful, systematic (S1) | all vias, F.Cu | drawn centres on the F dimple = the drill: F - B drill median (+0.16, -0.01), n 37. The F ring cannot be read on F.Cu: its reflection lines are lopsided in x and y alike (outer line -9.5..-12.8 one side, +7.6..+9 the other on V017 / V030 / V037 / V049; `lines.py`, thr 150): lighting. The component side says the copper sits lower than the drill: B ring - drawn median (+0.03, +0.62), 19 of 24 rings over 0.5. TH1 on F.Cu: land - bore (-0.08, +1.57) (`circle` rmax 36; ragged bore top). B land - B bore: TH1 (-1.31, +2.16), TH2 (-1.31, +1.93) | at the drill | decide one convention: (a) F ring: shift every dimple-placed via by ~(0, +0.65) (the B rings' median; TH1 / TH2 are drawn at their land centres, so the vias would match); (b) drill: keep, and fix W1 |
| wrong, mixed convention (W1) | V028, V036, V043, V050 at x ~466 (F half under the die) | V028 drill (465.15, 323.27) -> 0.77; V036 F (467.83, 389.29), drill (467.36, 389.30) -> 0.70; V043 F (466.25, 425.89), drill (466.09, 425.84) -> 0.75; V050 F (465.62, 465.03), drill (465.44, 464.76) -> 0.85 | on the B ring (B ring - drawn <= 0.06); the other 58 on the dimple | under (b) move to (465.2, 323.3), (467.6, 389.3), (466.2, 425.9), (465.5, 464.9); under (a) keep. V031 fine either way (F / drill within 0.35) |
| wrong (minor) | V048 (559.7, 439.6) | F dimple (560.20, 439.10) (thr 150), drill (560.42, 439.72) -> 0.6 in x | (559.7, 439.6) | x 560.3 (plus the convention shift) |
| ok / marginal | V004 (290.7, 214.1) | F (290.67-290.78, 213.55-213.77), drill (290.32, 213.52) -> 0.5 in y | | (290.6, 213.6) under (b); fine under (a) |
| doubtful | the left field's top row V020-V022 | F dimple +0.13..0.27, drill +0.63..1.05 in y | | keep (F is the direct reading in the design frame) |
| doubtful | the row below the die V054-V057 (rims partly under the glue edge) | F - drill (+0.2..0.8, +0.3..0.7) | on the F dimple, <= 0.28 | keep |
| ok | V017 / C1.1 | the ring joined to C1.1's corner (`v017_B.png`) | the ring overlaps the land corner | none |
| ok | V037 / P3.11, V041 / P3.13, V058 / P3.24 | rings merge with the land ends | overlaps 1.45 / 2.55 / ~3.8 | consistent; V024 / V029 / V030 join their P3 lands by short necks; no via inside a land |
| ok (not a via) | X-ray white dots (228, 332), (229, 478), (393, 478) on XRay; (251, 350) on XRay@A | shift ~29 mil between the two mid-plane-registered views: far off the board (shutter / die); no B hole (`xdots_B.png`) | none | none |
| ok (not a via) | F.Cu arc ~(605, 395) | a mark in the mask: no dimple, P3 lands and no hole on B | none | none |

**Position statistics**: F.Cu (mask dimple): 57 measured (`meas.py`, `fail.py` thr 150), median |offset| 0.2, max 0.79
(V036); over 0.5: V036, V043, V050, V048, V004; not readable on F: V019, V028, V059, V060, V062 (their B drill within
0.15-0.49, V028 0.77). B.Cu holes 62 / 62: median (-0.11, +0.17), median |offset| 0.51, max 1.05 (V020). B.Cu rings (24
free): median (+0.03, +0.62), median |offset| 0.88, max 2.57 (V016, pulled by its trace); ring - hole median (-1.04,
+1.52).

**Type**: 15.8 / 6.0 fits (B ring median 15.73, n 24, 14.4-16.1; B hole 6.03, 5.27-6.83); the F dimple (8.35) is a mask
size. The left field: holes 6.29 vs 5.85 elsewhere, dimples 8.54 vs 8.25: 0.3-0.44 (~11 um), below one drill step: one
type; its rings join the pours on both faces (15.8 there is the type's).

**Completeness**: all 62 real (each a B hole, rms <= 2.1 px, and an F dimple or barrel); no undrawn hole on the B.Cu /
B.Numbers tiles or overviews; no barrel under the die on either X-ray; the left field 21 vias (3 x 7), each a barrel on
both X-rays; 4 below the die (V054-V057). **Numbers photo: 23 dots**, 21 on vias: V002 "1", V003 "1", V001 "2", V023
"11", V028 "10", V031 "9", V036 "8", V043 "7", V050 "6", V059 "5", V058 "1", V049 "2", V047 "3", V042 "4", V048 "5",
V041 "6", V037 "7", V035 "8", V030 "9", V029 "10", V024 "11"; TH1 "4", TH2 "3"; none on a land.

Files (`work\S304_full_27\views\rvv27\`): `ov_{F.Cu,B.Cu,XRay,XRayA,B.Numbers}.png`; close-ups `fan1_F.png`,
`fan1_F_none.png`, `fan1_B.png`, `die_r_F.png`, `die_r_F_none.png`, `die_r_B.png`, `below_F.png`, `lf_F.png`,
`lf_F_none.png`, `lf_XRay.png`, `lf_XRayA.png`, `v001_*.png`, `th1_F.png`, `th1_B.png`, `p3_B_a.png`, `p3_B_b.png`,
`c1_B.png`, `v017_B.png`, `v017_BMask.png`; `die_XRay.png`, `die_XRayA.png`, `xdots_B.png`, `f_590_395.png`,
`x_590_395.png`; `scan_Bn_top.png`, `scan_Bn_right.png`; scripts `meas.py`, `ana.py`, `fail.py`, `lines.py`, `grp.py`,
`patch.py`, data `meas_F.Cu_12.json`, `meas_B.Cu_12.json`.

## The orchestrator (2026-12-02)
- S1: **(a), the ring convention** (the rule for all five: the design position is the copper ring's centre). The F ring
  cannot be read on this board; the B ring (in the design frame through `canvas_B`) can, on the free rings, and says
  the rings sit ~(0, +0.62) from the drills. To fixer fx4a: every via = its drill (the mean of the F dimple and the B
  hole in the design frame, where both read) + the board's ring - drill offset measured on the free B rings; this
  settles W1, V048 and V004 with one rule.
- The reviewer's reading of the user's numbers is for the orchestrator's check after 4b (the readers did not see it).
