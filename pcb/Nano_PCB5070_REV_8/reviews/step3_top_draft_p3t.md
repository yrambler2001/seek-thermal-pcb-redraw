# Board D step 3: top-side parts -- drafter p3t's report (2026-11-23)

Saved by the orchestrator from the drafter's final message. Files: `D/decisions/parts/top.yaml` (27 parts: the 25
listed top parts, P1, J1), footprints `BGA100_P0.8`, `SMD0402_P39`, `SMD0402_P36`, `SMD0402_P34`, `SMD0805_P63`,
`XTAL_2016_4P`, `ARRAY0804_8P`, `QFN8_2.5x1.2_P0.5`, `UQFN10_1.4x1.8_P0.4`, `PADS2x5_P50`, `P1`. Private build
`draw.py D --work p3t --drc`: 54 footprints (both drafters), no PROBLEM lines, readback 0 differences; DRC 10 errors:
4 clearance on the bottom drafter's U1, 6 copper_edge_clearance on P1 (0.07-0.18 mm vs 0.2 mm; S3 / S4 on F.Cu near
the tongue-tip corners that step 2 only estimated; S1 / S2 / A1 / A12 on B.Cu, also affected by B.Cu being
unregistered). Every drawn land sits on its photo land in the overlay crops (`work/D/views/p3t/chk_*.png`).

## Land types (all measured on F.Cu with measure.py rect --hint / edges / circle / cut; corners drawn square:
lands and fingers show the same slight rounding (r ~2-5) = etching)

| Name | Used by | Pads, size (mil) | Pitch / gap | Measured, spread |
|---|---|---|---|---|
| BGA100_P0.8 | U2 | 100 circles d 16.8 | 0.8 mm | circle on all 100; 53 clean fits: median 16.77, sd 0.23 (16.39-17.43); centres on the grid within sd 0.24 / 0.15 (NXP recommends 0.33 mm: the original's lands are larger) |
| SMD0402_P39 | C1 C6 C8 C9 C10 C20 C21 C26 C27 | 2 x 20.05 x 19.9 | centres +-19.47, gap 18.9 | gap on 9 parts (17.8-19.6), length on 5 free lands (19.84-20.52), width on 11 lands (19.4-21.0) |
| SMD0402_P36 | C4 C13 C22 R2 R24 | 2 x 19.8 x 22.4 | +-17.79, gap 15.8 | gap on 5 parts (15.35-16.53), length on 9 lands, width 21.6-23.05; a second 0402 pattern, not a C / R split |
| SMD0402_P34 | FB1 FB2 FB4 FB6 | 2 x 24.6 x 23.1 | +-16.92, gap 9.2 | 4 parts, 8 lands: gap 8.99-9.46, length 24.1-25.3 |
| SMD0805_P63 | L8 | 2 x 47.6 x 55.15 | +-31.59, gap 15.6 | 1 instance: 6 edge scans + rect on both lands |
| XTAL_2016_4P | X1 | 4 x 29.7 x 28.2 | 55.3 x 39.8 | rect on all 4 + 8 scans (sizes within 0.5) |
| ARRAY0804_8P | L2, L5 | 8 x 10.45 x 21.8 | 19.68 along a row, rows +-21.82 | 16 lands: width 9.85-11.14, row gap 21.87 / 21.82 |
| QFN8_2.5x1.2_P0.5 | U3 | 8 bars 23.6 x 8.65; the 4 corner lands L-shaped (a foot 14.7 long at the inner end, ~4.2 beyond the row; also on F.Mask; custom pads) | 19.74, rows 39.8 apart | 12 horizontal + 14 vertical scans |
| UQFN10_1.4x1.8_P0.4 | U7 | 10 x 22.8 x 9.75; pin 1 longer (26.55, at its inner end; also on F.Mask) | 15.8 | rect on all 10 + 13 scans |
| PADS2x5_P50 | J1 | 9 circles d 35.2, pad 1 a rounded square 35.9 x 35.8 r 13.8 | 49.9 x 50.0 | circle on 8 lands: 34.95-35.49 |
| P1 | P1 | below | 19.698 top | |

## Placements (`D/decisions/parts/top.yaml`)

| Ref | fp | at | rot | Pin-1 evidence |
|---|---|---|---|---|
| U2 | BGA100_P0.8 | 324.882, 263.032 | 90 | the user's red dot ~(163, 457) over a white silk dot below the bottom-left corner -> A1 = bottom-left land (183.15, 404.76); rows A..K run left to right |
| U3 | QFN8 | 304.84, 565.49 | 90 | no mark; pin 1 (VBUS) bottom-left from the wiring (medium certainty) |
| U7 | UQFN10 | 283.88, 718.17 | 180 | the user's large red dot just below the bottom-left land, which is the long one; D+ / D- face P1 |
| X1 | XTAL_2016_4P | 99.92, 355.08 | 90 | pad 1 top-left (joined to C21), pad 3 bottom-right (to C20); 2 / 4 NC; Murata: no polarity |
| L2 | ARRAY0804_8P | 395.39, 493.5 | 0 | no polarity; numbering arbitrary |
| L5 | ARRAY0804_8P | 569.17, 183.78 | 90 | as L2 |
| L8 | SMD0805_P63 | 77.5, 624.81 | 90 | - |
| FB1 / FB2 / FB4 / FB6 | SMD0402_P34 | 198.47, 631.4 / 448.96, 723.3 / 217.05, 491.68 / 117.32, 469.45 | 90 / 0 / 90 / 0 | - |
| C1 / C4 / C13 | P39 / P36 / P36 | 150.15, 711.0 / 283.72, 481.66 / 252.31, 481.66 | 90 | - |
| C6 / C8 / C26 / C27 | P39 | 81.52, 160.82 / 81.54, 122.87 / 81.51, 197.56 / 81.34, 236.96 | 0 | - |
| C9 / C10 / C22 | P39 / P39 / P36 | 570.59, 337.57 / 570.7, 375.5 / 570.13, 289.1 | 0 | - |
| C20 / C21 | P39 | 100.0, 422.0 / 99.65, 288.08 | 0 | - |
| R2 / R24 | P36 | 495.18, 513.83 / 149.9, 624.49 | 90 | - |
| P1 | P1 | 319.6, 915.25 | 0 | centre of the top finger row |
| J1 | PADS2x5_P50 | 567.36, 524.7 | 0 | pad 1 = the top-left rounded-square land |

Pin 1 checked against F.Notes with the drawing over it (U2.A1 and U7.1 right next to the red dots). Values / MPNs
from `parts D.txt` (parts listed only by value: no mpn; R24's "1,16W" read as 1/16 W).

## P1: rows A / B
- **Row A on the bottom face (B.Cu), row B on the top (F.Cu); high certainty.** On the top only fingers 1 and 12
  (long, GND) and 4 / 9 (wide ~9.4 traces, VBUS) are joined; the other 8 are bare. On the bottom the same four are
  joined, plus finger 5 (thin ~3.7 trace) and fingers 6 / 7 (thin parallel pair, 3.9 / gap 4.1). A USB 2.0 plug
  needs CC (A5) and D+ / D- (A6 / A7), all in row A (the plug has no B6 / B7).
- **A1 on the left in top view; high certainty:** the thin single trace is on the 5th finger from the left: CC
  (joined) with A8 = SBU1 bare, as expected for USB 2.0; the reverse order would leave CC bare and join SBU1.
- Bottom face A1..A12 left to right; top face B12..B1 (B12 over A1; both GND, both long). The original has fingers
  at B6 / B7 although the plug has no contacts there: bare, named B6 / B7.
- Wide end pads: S1 bottom-left (beside A1), S2 bottom-right (beside A12), S3 top-right (beside B1), S4 top-left
  (beside B12); each steps out ~4.8 on its outer side at y ~911 (custom L-shape); S4's lower part is ground away on
  F.Cu (ends at 939, no step): drawn as the mirror of S3 (F.Mask shows both sides symmetric).
- Top fingers: short 13.1 x 49.5 (y 890.5-940.0); long fingers and end pads y 878.5-946.0.
- Bottom fingers measured on the unregistered B.Cu: at the tongue B.Cu reads 1.25 % larger than F.Cu (finger pitch
  19.945 vs 19.698) and tilted ~0.8 deg; re-place after step 4a (expected on the mirrored top pattern within ~1).

## J1
Ten round SMD lands d 35.2, 2 columns x 5 rows at 50 mil (1.27 mm), columns x 542.4 / 592.3, rows y 424.6-624.7;
no drills; each its own gold mask opening. Distinct: the top-left one (rounded square r ~14) = pad 1 (odd left /
even right: an assumption). Pads 6 / 8 (right column, rows 3 / 4) solid in the top pour; the other 8 have clearance
rings (d ~51), 7 of them a via on a short neck (pad 1 none). Not in the list, no silk: looks like a 1.27 mm 2 x 5
programming / debug pad field (a guess).

## Parts found / missing
All 27 found; with the drawing over F.Mask every copper opening on the top is covered by a drawn land. Printed silk
includes "PCB5070 REV8".

## Unsure
- U3 pin 1 from the wiring (one row's corner lands go to a pour spoke and a via = GND pins 5 / 8; the other row's
  corner lands each carry a trace = VBUS / ID): medium.
- C4 / C13 could be swapped (followed the red labels: "C4" right of the right-hand cap, "C13" below the left one;
  same footprint, different values 0.1 uF / 4.7 uF).
- Two 0402 patterns P39 / P36 kept apart (difference well above noise; not a C / R split).
- X1: Murata labels both NC electrodes "(2)": named 2 and 4.

## Questions
1. What is J1 and how are its pads numbered?
2. C4 = the right-hand and C13 = the left-hand cap of the pair below U2?
3. Any marking for U3's pin 1 (the part itself, a better photo)?
