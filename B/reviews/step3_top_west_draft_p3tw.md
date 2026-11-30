# Board B step 3: drafter p3tw (top west, 2026-11-30)

Opus; ~270k tokens, 117 tool calls. The drafter's final report, saved by the orchestrator. Private build `draw.py B
--work p3tw --drc`: readback 0, no PROBLEM lines; DRC 17 clearance errors, all between U3's bond lands (photo gap
4.95 vs rule 5.0: the original's geometry, step 8). Files: `B/decisions/parts/top_west.yaml` (5 parts); footprints
`FID_D28.4.yaml`, `SENSOR_18P_P0.229_tw.yaml`, `TH_PTH_41_OV62x54_tw.yaml`, `TH_PTH_41_60_IN3_tw.yaml`,
`SMD0402_P1.0mm_L18_tw.yaml`.

## Land types (F.Cu / B.Cu, Otsu; B.Cu / inner photos unregistered)

| Name | Used by | C's candidate | B's measurements | Verdict |
|---|---|---|---|---|
| FID_D28.4 (name kept so the others build) | FID1 (+ FID5) | d 28.4 | F.Cu 27.87 / 27.41 / 27.90, B.Cu 27.27 / 27.60 / 26.86; mean 27.49 | **own d 27.5** (0.7 mm = 27.56 fits); rename (FID_D27.5) in every parts file |
| SENSOR_18P_P0.229_tw | U3 | SENSOR_23P_P0.24 | 18 fingers, pitch 9.0252 mil (0.2292 mm; fit err 0.077), land 11.45 x 4.08 (end fingers 3.63 / 3.65), ends x 296.82 / 308.26 | **own** (0.229 mm err 0.091, 9.0 mil 0.152, 0.23 mm 0.173) |
| TH_PTH_41_OV62x54_tw | TH1 | TH_PTH_41_61 (round 61.3) | **oval on both faces**: F.Cu 62.0 x 53.6 (ellipse err 0.20; circle 1.49), B.Cu 58.9 x 52.7; hole F 42.39 / B 40.48 | **own**, pad per face; hole 41.3 = C's |
| TH_PTH_41_60_IN3_tw | TH2 | TH_PTH_41_61_IN2 | round: F 60.38, B 59.89, In3 62.65; hole F 41.52 / B 40.82; the inner pad is on **In3** (C: In2) | **own**, pad 60.1; hole 41.3 = C's |
| SMD0402_P1.0mm_L18_tw | R27 | P39 / P40 / P41 (18.95 sq) | R27 "237k": pitch 39.33 (1.0 mm within 0.05); lands 18.10 x 18.06 / 17.97 x 17.7 | **own** (lands ~1.0 smaller than C's; B's 0402 type to be settled across drafters) |

## Placements (top)

| Ref | fp | at | rot | evidence |
|---|---|---|---|---|
| U3 | SENSOR_18P_P0.229_tw | (302.54, 297.32) | 0 | pin 1 = the top finger (y 220.81), numbered downward as on C; F.Mask@3Top2 shows a gold wire on each of the 18 fingers |
| FID1 | FID_D28.4 | (279.23, 35.22) | 0 | circle fit without the top rays |
| TH1 | TH_PTH_41_OV62x54_tw | (515.52, 47.60) | 0 | centre of the F.Cu oval; "R9 100r" beside it on B.Notes |
| TH2 | TH_PTH_41_60_IN3_tw | (475.88, 361.86) | 0 | centre of the F.Cu ring (err 0.33); "R8 100r" beside it on B.Notes |
| R27 | SMD0402_P1.0mm_L18_tw | (475.86, 431.15) | 0 | non-polar |

Names by role (provisional until step 4): U3, FID1, TH1, TH2 (C's designators in the same roles); **R27** = the
unlabelled "237k" (next after R26; another drafter may pick R27 too). Note labels: "237k" on a 2-land 0402: fine.

## Doubtful / to confirm
1. **U3's die land not drawn** (against the brief): the copper under the die (x ~60-287, y ~150-415) joins the pour on
   every side with no gap, fingers 13 and 15 join it, vias joined solid, one large mask opening over it: as C's
   decision, pour (step 6) + mask opening (step 7). Body outline from the four corner marks: x 121.0-285.4, y
   202.4-392.9, centre (203.2, 297.6) (for steps 6 / 7).
2. U3 pitch: the measured 9.0252 used; 0.23 mm would move the end fingers up to 0.45.
3. TH1 face sizes differ 3.1 in x, 0.9 in y; one size (~60.4 x 53.2) would be 1.5 off on each face.
4. TH1 on In1 (515, 48): irregular, stained anti-pad, read as no pad.
5. TH2: C's method (mean of the three faces 60.97) would give C's 61.3 instead of 60.1.
6. FID1's top (rays 247-315 deg) hidden on F.Cu by the dark band along the top edge; B.Cu shows it round.
7. Not parts: round dots near U3 = vias (step 4a; holes ~7-8.7 on both faces): (169.8, 152.3), (267.1, 182.6),
   (106.7, 126.6), (106.8, 236.3), (75.9, 71.2), (57.0, 236.3), (47.3, 287.2), (58.6, 329.8), the row at y ~413.5 (x
   141.0, 180.5, 219.9, 259.4). FID2 (565.3, 418.9) on the box edge: the east drafter's.
8. U3 = unknown sensor (no datasheet); C's 23-pin list does not fit B's 18 fingers; free (unconnected) fingers 4, 5,
   6, 18.

Check images `work\B\views\p3tw\`: chk_U3.png, chk_U3_top.png, chk_U3_bot.png, chk_FID1.png, chk_TH1_F.png,
chk_TH1_B.png, chk_TH2_F.png, chk_TH2_B.png, chk_R27.png (B.Cu ones ~1.2 off in y: unregistered).
