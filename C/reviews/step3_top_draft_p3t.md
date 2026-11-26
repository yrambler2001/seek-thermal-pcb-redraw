# Board C step 3: top-side parts -- drafter p3t's report (2026-11-27)

Saved by the orchestrator from the drafter's final message. Files: `C/decisions/parts/top.yaml` (26 entries: the 17
listed top parts, TH1, TH2, FID1-FID6; FID4-6 `side: bottom`, on the unregistered B.Cu photo), footprints
`SMD0402_P39`, `SMD0402_P40`, `X2SON4_1x1_P0.65`, `WSON8_6x5_P1.27`, `SENSOR_23P_P0.24`, `FPC_59453_5P_P0.5`,
`TH_PTH_41_61`, `TH_PTH_41_61_IN2`, `FID_D28.4`. Private build `draw.py C --work p3t --drc`: no PROBLEM lines,
readback 0; DRC 11 = 10 clearance (U1, U3: below) + H5's edge (step 2). Sizes measured fresh on F.Cu (`measure.py`
cut / edges / circle + batch helpers in `work\C\views\p3t\`), edges at Otsu 50 %; on stained / scratched lands a fixed
118-135 (each note says which).

## Land types

| Name | Used by | Pads (mil) | Pitch | Whole mils? |
|---|---|---|---|---|
| SMD0402_P39 | C7 C12 C13 C22 C25 C27 R22 R25 R26 | 2 x 18.75 x 18.7 | 39.15 (per part 38.8-39.4) | land ~19, pitch ~39 |
| SMD0402_P40 | L6 L7 L27 C14 | 2 x 19.0 x 19.1 | 39.95 (39.85-40.1) | 40 within 0.1 |
| X2SON4_1x1_P0.65 | U1 | 4 chamfered lands 16.2 x 12.0, chamfer 6.0; pad 5 = 22.4 square at 45 deg | rows 26.05 apart, inner ends +-9.67 | 26 within 0.05 |
| WSON8_6x5_P1.27 | U5 | 8 x 32.4 x 16.15, no exposed pad | 50.07; rows 216.6 apart | 50 / 216.5 within 0.1 |
| SENSOR_23P_P0.24 | U3 | 23 x 12.4 x 3.9, no EP | 0.24 mm rounded to whole mils | yes |
| FPC_59453_5P_P0.5 | J2 | 5 x 11.53 x 36.47; tabs MP 19.7 x 39.3, 137.2 apart | 20 / 20 / 19 / 20 | yes, within 0.16 |
| TH_PTH_41_61 / _IN2 | TH1 / TH2 | pad 61.3, hole 41.3; TH1 pads F.Cu + B.Cu; TH2 adds In2 (61.9) | - | 61 / 41 within 0.3 |
| FID_D28.4 | FID1-6 | round 28.4 | - | not clearly (0.72 mm) |

- Two 0402 types: the L-type pitch is 0.8 larger than the C / R type (~3x the scatter); p3w found the same 40-mil type
  on B.Cu independently.
- Every 0402 land reads ~0.8 taller in y than in x whatever the orientation: photo / etch; drawn square-ish at the mean.
- U3: every one of the 22 steps matches round(k x 0.24 mm) in mils (9 or 10) within 0.3; that model fits rms 0.245 vs
  0.34-0.46 for an exact pitch. Measured positions written (brief); the whole-mil list is in the footprint note.

## Placements (pin-1 evidence = the user's red dots; drawing over F.Notes in `pin1_all.png`)

| Ref | Footprint | at | rot | Pin-1 evidence |
|---|---|---|---|---|
| U1 | X2SON4 | 1203.97, 350.32 | 90 | dot bottom-left = pin 1 OUT; copper agrees: top lands tied (EN + IN), diamond into pin 2 (GND), pin 1 to a via |
| U3 | SENSOR_23P | 313.35, 305.81 | 0 | exactly 23 lands = the user's list 1:1, pin 1 at the top; land 18 joins GND; free lands 3, 22, 23 = UNK |
| U5 | WSON8 | 721.64, 326.2 | 90 | dot bottom-left = pin 1; datasheet order counter-clockwise |
| J2 | FPC 59453 | 944.63, 226.39 | 0 | dot by the left contact = the drawing's No.1 |
| C12 / C25 / R25 | P39 | 804.0, 38.15 / 650.6, 38.35 / 724.9, 38.25 | 0 | - |
| R26 / C13 / C7 | P39 | 804.3, 73.5 / 805.3, 143.0 / 1210.9, 438.8 | 0 | - |
| C27 / R22 / C22 | P39 | 866.95, 57.8 / 965.2, 57.65 / 630.75, 158.5 | 270 | - |
| L7 / L6 | P40 | 805.1, 108.3 / 805.05, 178.1 | 0 | - |
| L27 / C14 | P40 | 1175.35, 279.5 / 1219.5, 279.35 | 270 | - |
| TH1 / TH2 | TH_PTH | 508.62, 55.4 / 468.46, 369.14 | 0 | F.Cu ring centres; nothing printed / noted: names from the brief |
| FID1-3 (top) | FID | 272.8, 42.85 / 558.44, 426.06 / 1217.14, 77.63 | 0 | - |
| FID4-6 (bottom) | FID | 272.7, 41.21 / 558.52, 424.8 / 1217.02, 76.08 | 0 | - |

Values / MPNs from `parts C.txt`.

## Doubtful places

1. U1 land length (~1190-1217, 317-384): the corner lands' outer ends are not visible (they run on at full width into
   a bar at y 317-327 or the via rings at y 384); 16.2 ends the bottom lands at the via rings' edge: an assumption.
2. U1 diamond (1204, 350): its south-east edge merges into pin 2; drawn centred, the free north-west edge suggests
   0.5 mil south-east or 21.3 on that diagonal.
3. DRC clearance: U1's diamond 4.85 from each corner land (4 errors); U3 6 pad pairs at 4.76-4.98 (e.g. 22 / 23 at
   (313, 405)): measured values; for U3 the whole-mil positions would give gaps >= 5.1.
4. TH2 F.Cu centre (468.5, 369.1): x spreads 468.2-468.7 with the threshold (darker rim); the B.Cu ring agrees.
5. TH2's In2 pad: KiCad drops it until a track joins it (build note).
6. Stained / scratched lands with fewer profiles: C14.1 (1219, 259), R22.2 (965, 77), C7's top edges (y ~428-430),
   relief-pour lands C27.1 and R22.1 (y 28-48).
7. No EP on U3: the copper under the sensor is part of the pour (joins the surrounding copper with no gap, land 18
   GND runs into it, F.Mask shows glue residue, not solder, in a large mask opening). Four L-shaped copper voids mark
   the body corners ~(93-105, 195-210), (93-105, 390-405), (282-297, 193-200), (282-297, 400-407): zones step.
8. No exposed-pad land under U5: traces, vias and a pour under the body, all under mask.

Datasheets: none missing for pin numbering (U3 by the user's list; CIM05U601NC (L6) / MMZ1005 (L7) not saved,
irrelevant for two-terminal parts). Later steps: fiducials sit in round pour clearances d ~43.5; TH1's F.Cu pad in a
closed clearance, TH2 has a trace on In2; U1's EN-IN bar and the U3 voids = zones step.

Check images (`work\C\views\p3t\`): chk_column.png, chk_m1.png (C25 R25 C27 R22), chk_m2.png (L27 C14 C7 U1 C22),
chk_j2.png, chk_m3.png (U5 U3), chk_m4.png (TH1 TH2 FID1-6), pin1_all.png.

Agent usage: ~426k tokens, 148 tool calls, ~33 min.
