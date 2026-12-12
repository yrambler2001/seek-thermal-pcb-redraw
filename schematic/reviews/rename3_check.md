# Camera-board rename: verification (tools/rename_check.py)

Run 2026-12-12T04:58:25; snapshot `work/rename3/before` (BASE b0e7c87, logs ol1); after: the working tree, logs cr1.

| Check | OK | EXPECTED | UNEXPECTED | MISSING |
|---|---|---|---|---|
| V1 | 2 | 0 | 0 | 0 |
| V2 | 66 | 0 | 0 | 0 |
| V3 | 2 | 0 | 0 | 0 |
| V4 | 55 | 0 | 0 | 0 |
| V5 | 18 | 0 | 0 | 0 |
| V6 | 9 | 0 | 0 | 0 |
| V7 | 9 | 0 | 0 | 0 |
| V8 | 25 | 10 | 0 | 0 |
| V9 | 45 | 103 | 0 | 0 |
| V10 | 32 | 0 | 0 | 0 |

**Result: PASS**

## V1

- OK: manifest: 894 files at their new place with the same sha256, 26 edited as planned
- OK: commit 4deb2d0 (first after BASE): 898 planned renames, every blob the same, nothing else; git: {'R100': 898}

## V2

- OK: Compact_PN_297_REV_2/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Compact_PN_297_REV_2/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Compact_PN_297_REV_2/decisions/schematic/sheets/root.yaml: 1 planned changes, nothing else
- OK: Compact_Pro_PN_714_REV_D/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Compact_Pro_PN_714_REV_D/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Compact_Pro_PN_714_REV_D/decisions/schematic/sheets/root.yaml: 2 planned changes, nothing else
- OK: Mosaic_PCB604_REV_B/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Mosaic_PCB604_REV_B/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Mosaic_PCB604_REV_B/decisions/schematic/sheets/root.yaml: 2 planned changes, nothing else
- OK: Nano_PCB5070_REV_8/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Nano_PCB5070_REV_8/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Nano_PCB5070_REV_8/decisions/schematic/sheets/root.yaml: 2 planned changes, nothing else
- OK: S206_32FPS/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S206_32FPS/decisions/parts/bottom.yaml: 2 planned changes, nothing else
- OK: S206_32FPS/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S206_32FPS/decisions/schematic/sheets/sensor.yaml: 1 planned changes, nothing else
- OK: S206_8FPS/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S206_8FPS/decisions/parts/bottom.yaml: 2 planned changes, nothing else
- OK: S206_8FPS/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S206_8FPS/decisions/schematic/sheets/sensor.yaml: 1 planned changes, nothing else
- OK: S304_18FPS/decisions/fab.yaml: 2 planned changes, nothing else
- OK: S304_18FPS/decisions/parts/bottom.yaml: 2 planned changes, nothing else
- OK: S304_18FPS/decisions/schematic/sheets/connector.yaml: 1 planned changes, nothing else
- OK: S304_18FPS/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S304_9FPS/decisions/fab.yaml: 2 planned changes, nothing else
- OK: S304_9FPS/decisions/parts/bottom.yaml: 3 planned changes, nothing else
- OK: S304_9FPS/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S304_Nano_27FPS/decisions/fab.yaml: 5 planned changes, nothing else
- OK: S304_Nano_27FPS/decisions/parts/bottom.yaml: 6 planned changes, nothing else
- OK: S304_Nano_27FPS/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: S304_Nano_27FPS/decisions/schematic/sheets/connector.yaml: 1 planned changes, nothing else
- OK: S304_Nano_27FPS/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: schematic/output_layout.yaml: 9 planned changes, nothing else
- OK: schematic_common/pairs/S206_32FPS+Mosaic_PCB604_REV_B.yaml: 26 planned changes, nothing else
- OK: schematic_common/pairs/S206_8FPS+Mosaic_PCB604_REV_B.yaml: 30 planned changes, nothing else
- OK: schematic_common/pairs/S304_18FPS+Mosaic_PCB604_REV_B.yaml: 29 planned changes, nothing else
- OK: schematic_common/pairs/S304_9FPS+Mosaic_PCB604_REV_B.yaml: 23 planned changes, nothing else
- OK: schematic_common/pairs/S304_Nano_27FPS+Nano_PCB5070_REV_8.yaml: 29 planned changes, nothing else
- OK: schematic_common/templates/p3_plug.yaml: 1 planned changes, nothing else
- OK: schematic_common/templates/sensor_ldo.yaml: 1 planned changes, nothing else
- OK: sensors_common/footprints/ARRAY0804_8P_Mosaic_PCB604_REV_B.yaml: 1 planned changes, nothing else
- OK: sensors_common/footprints/ARRAY0804_8P_Nano_PCB5070_REV_8.yaml: 1 planned changes, nothing else
- OK: tools/boardview.py: 4 planned changes, nothing else
- OK: tools/compare_html.py: 4 planned changes, nothing else
- OK: tools/paths.py: 7 planned changes, nothing else
- OK: tools/samecopper.py: 1 planned changes, nothing else
- OK: tools/sch.py: 4 planned changes, nothing else
- OK: tools/schcheck.py: 9 planned changes, nothing else
- OK: tools/zonecheck.py: 3 planned changes, nothing else
- OK: Compact_PN_297_REV_2/README.md: 55 planned changes, nothing else
- OK: Compact_PN_297_REV_2/models/INDEX.md: 5 planned changes, nothing else
- OK: Compact_Pro_PN_714_REV_D/README.md: 78 planned changes, nothing else
- OK: Compact_Pro_PN_714_REV_D/models/INDEX.md: 7 planned changes, nothing else
- OK: DRAFTING.md: 64 planned changes, nothing else
- OK: FIRMWARE.md: 1 planned changes, nothing else
- OK: Mosaic_PCB604_REV_B/models/INDEX.md: 2 planned changes, nothing else
- OK: Nano_PCB5070_REV_8/README.md: 61 planned changes, nothing else
- OK: Nano_PCB5070_REV_8/models/INDEX.md: 7 planned changes, nothing else
- OK: README.md: 126 planned changes, nothing else
- OK: S206_32FPS/README.md: 1 planned changes, nothing else
- OK: S304_18FPS/README.md: 1 planned changes, nothing else
- OK: S304_9FPS/README.md: 1 planned changes, nothing else
- OK: S304_Nano_27FPS/README.md: 2 planned changes, nothing else
- OK: SCHEMATIC.md: 22 planned changes, nothing else
- OK: SENSORS.md: 1 planned changes, nothing else
- OK: sensors_common/models/INDEX.md: 11 planned changes, nothing else

## V3

- OK: kept: file: review report (dated record; R4) 2160; prose 567; sensor 517; record 479; file: an earlier rename's decisions (its record; read only by boar 227; file: this rename's decisions 157; product 132; model 91; firmware 63; file: the rename tools (name the old names by design) 37; file: the step-1 tool of the out/ -> output/ move (one-off; it rea 22; prefix 16
- OK: no token the rule would still rename; no kept form holding a new name

## V4

- OK: Mosaic_PCB604_REV_B shared draw log: 2 line(s) equal
- OK: Mosaic_PCB604_REV_B shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Mosaic_PCB604_REV_B jlcpcb draw log: 2 line(s) equal
- OK: Mosaic_PCB604_REV_B jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Mosaic_PCB604_REV_B pcbway draw log: 2 line(s) equal
- OK: Mosaic_PCB604_REV_B pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_PN_297_REV_2 shared draw log: 2 line(s) equal
- OK: Compact_PN_297_REV_2 shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_PN_297_REV_2 jlcpcb draw log: 2 line(s) equal
- OK: Compact_PN_297_REV_2 jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_PN_297_REV_2 pcbway draw log: 2 line(s) equal
- OK: Compact_PN_297_REV_2 pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro_PN_714_REV_D shared draw log: 2 line(s) equal
- OK: Compact_Pro_PN_714_REV_D shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro_PN_714_REV_D jlcpcb draw log: 2 line(s) equal
- OK: Compact_Pro_PN_714_REV_D jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro_PN_714_REV_D pcbway draw log: 2 line(s) equal
- OK: Compact_Pro_PN_714_REV_D pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano_PCB5070_REV_8 shared draw log: 2 line(s) equal
- OK: Nano_PCB5070_REV_8 shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano_PCB5070_REV_8 jlcpcb draw log: 2 line(s) equal
- OK: Nano_PCB5070_REV_8 jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano_PCB5070_REV_8 pcbway draw log: 2 line(s) equal
- OK: Nano_PCB5070_REV_8 pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_32FPS shared draw log: 2 line(s) equal
- OK: S206_32FPS shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_32FPS jlcpcb draw log: 2 line(s) equal
- OK: S206_32FPS jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_32FPS pcbway draw log: 2 line(s) equal
- OK: S206_32FPS pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_8FPS shared draw log: 2 line(s) equal
- OK: S206_8FPS shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_8FPS jlcpcb draw log: 2 line(s) equal
- OK: S206_8FPS jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_8FPS pcbway draw log: 2 line(s) equal
- OK: S206_8FPS pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_18FPS shared draw log: 2 line(s) equal
- OK: S304_18FPS shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_18FPS jlcpcb draw log: 2 line(s) equal
- OK: S304_18FPS jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_18FPS pcbway draw log: 2 line(s) equal
- OK: S304_18FPS pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_9FPS shared draw log: 2 line(s) equal
- OK: S304_9FPS shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_9FPS jlcpcb draw log: 2 line(s) equal
- OK: S304_9FPS jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_9FPS pcbway draw log: 2 line(s) equal
- OK: S304_9FPS pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_Nano_27FPS shared draw log: 2 line(s) equal
- OK: S304_Nano_27FPS shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_Nano_27FPS jlcpcb draw log: 2 line(s) equal
- OK: S304_Nano_27FPS jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_Nano_27FPS pcbway draw log: 2 line(s) equal
- OK: S304_Nano_27FPS pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: selftest draw log: 2 line(s) equal

## V5

- OK: Mosaic_PCB604_REV_B sch: 1 line(s) equal
- OK: Mosaic_PCB604_REV_B schcheck: 5 line(s) equal
- OK: Compact_PN_297_REV_2 sch: 1 line(s) equal
- OK: Compact_PN_297_REV_2 schcheck: 5 line(s) equal
- OK: Compact_Pro_PN_714_REV_D sch: 1 line(s) equal
- OK: Compact_Pro_PN_714_REV_D schcheck: 5 line(s) equal
- OK: Nano_PCB5070_REV_8 sch: 1 line(s) equal
- OK: Nano_PCB5070_REV_8 schcheck: 5 line(s) equal
- OK: S206_32FPS sch: 1 line(s) equal
- OK: S206_32FPS schcheck: 5 line(s) equal
- OK: S206_8FPS sch: 1 line(s) equal
- OK: S206_8FPS schcheck: 5 line(s) equal
- OK: S304_18FPS sch: 1 line(s) equal
- OK: S304_18FPS schcheck: 5 line(s) equal
- OK: S304_9FPS sch: 1 line(s) equal
- OK: S304_9FPS schcheck: 5 line(s) equal
- OK: S304_Nano_27FPS sch: 1 line(s) equal
- OK: S304_Nano_27FPS schcheck: 5 line(s) equal

## V6

- OK: Mosaic_PCB604_REV_B: 9 of 9 files equal after mapping
- OK: Compact_PN_297_REV_2: 9 of 9 files equal after mapping
- OK: Compact_Pro_PN_714_REV_D: 9 of 9 files equal after mapping
- OK: Nano_PCB5070_REV_8: 9 of 9 files equal after mapping
- OK: S206_32FPS: 8 of 8 files equal after mapping
- OK: S206_8FPS: 9 of 9 files equal after mapping
- OK: S304_18FPS: 8 of 8 files equal after mapping
- OK: S304_9FPS: 9 of 9 files equal after mapping
- OK: S304_Nano_27FPS: 7 of 7 files equal after mapping

## V7

- OK: Mosaic_PCB604_REV_B: netlist equal (49 components, 89 nets)
- OK: Compact_PN_297_REV_2: netlist equal (92 components, 98 nets)
- OK: Compact_Pro_PN_714_REV_D: netlist equal (80 components, 103 nets)
- OK: Nano_PCB5070_REV_8: netlist equal (54 components, 106 nets)
- OK: S206_32FPS: netlist equal (20 components, 39 nets)
- OK: S206_8FPS: netlist equal (29 components, 40 nets)
- OK: S304_18FPS: netlist equal (40 components, 40 nets)
- OK: S304_9FPS: netlist equal (28 components, 45 nets)
- OK: S304_Nano_27FPS: netlist equal (18 components, 43 nets)

## V8

- OK: S206_32FPS_Mosaic_PCB604_REV_B psch: 2 line(s) equal
- OK: S206_32FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S206_32FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S206_32FPS_Mosaic_PCB604_REV_B: 13 of 14 files equal after mapping
- EXPECTED: S206_32FPS_Mosaic_PCB604_REV_B: overview texts re-flowed (look at page 1): before only 8: ["Die reset on Mosaic_PCB604_REV_B's J5 + K4 (J3.10); Compact_PN_297_REV_2: F5 + K4. Mosaic_PCB604_REV_B's F5 goes to its 304 bus filter L5 (sc206 c).", "Die select on Mosaic_PCB604_REV_B's A10 + J2; Compact_PN_297_REV_2 adds J4. Mosaic_PCB604_REV_B's J4 is FRAME (to open P3.5) (sc206 c).", "The buck's MODE from Mosaic_PCB604_REV_B's U2 H6 (K7 on the 304 bus FRAME); Compact_PN_297_REV_2 drives it from K7, H6 on GND.", 'Mosaic_PCB604_REV_B joins U2 J4 + J7 + K7 (FRAME, J3.19), H8 + J9 + K10 (RW, J3.21); Compact_PN_297_REV_2: J4 select, K7 MODE, rest open.']; after only 14: ["Die reset on Mosaic_PCB604_REV_B's J5 + K4 (J3.10); Compact_PN_297_REV_2: F5 + K4. Mosaic_PCB604_REV_B's F5 goes to its", '    304 bus filter L5 (sc206 c).', "Die select on Mosaic_PCB604_REV_B's A10 + J2; Compact_PN_297_REV_2 adds J4. Mosaic_PCB604_REV_B's J4 is FRAME (to open", '    P3.5) (sc206 c).']
- EXPECTED: S206_32FPS_Mosaic_PCB604_REV_B plint: 1164 -> 1170 texts = the overview's +6 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S206_32FPS_Mosaic_PCB604_REV_B: netlist equal (69 components, 105 nets)
- OK: S206_8FPS_Mosaic_PCB604_REV_B psch: 2 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B: 14 of 15 files equal after mapping
- EXPECTED: S206_8FPS_Mosaic_PCB604_REV_B: overview texts re-flowed (look at page 1): before only 9: ["Die reset on Mosaic_PCB604_REV_B's J5 + K4 (J3.10); Compact_PN_297_REV_2: F5 + K4. Mosaic_PCB604_REV_B's F5 goes to its 304 bus filter L5 (sc206 c).", "Die select on Mosaic_PCB604_REV_B's A10 + J2; Compact_PN_297_REV_2 adds J4. Mosaic_PCB604_REV_B's J4 is FRAME (to open P3.5) (sc206 c).", "The buck's MODE from Mosaic_PCB604_REV_B's U2 H6 (K7 on the 304 bus FRAME); Compact_PN_297_REV_2 drives it from K7, H6 on GND.", 'Mosaic_PCB604_REV_B joins U2 J4 + J7 + K7 (FRAME, J3.19), H8 + J9 + K10 (RW, J3.21); Compact_PN_297_REV_2: J4 select, K7 MODE, rest open.']; after only 16: ["Die reset on Mosaic_PCB604_REV_B's J5 + K4 (J3.10); Compact_PN_297_REV_2: F5 + K4. Mosaic_PCB604_REV_B's F5 goes to its", '    304 bus filter L5 (sc206 c).', "Die select on Mosaic_PCB604_REV_B's A10 + J2; Compact_PN_297_REV_2 adds J4. Mosaic_PCB604_REV_B's J4 is FRAME (to open", '    P3.5) (sc206 c).']
- EXPECTED: S206_8FPS_Mosaic_PCB604_REV_B plint: 1230 -> 1237 texts = the overview's +7 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S206_8FPS_Mosaic_PCB604_REV_B: netlist equal (78 components, 106 nets)
- OK: S304_18FPS_Mosaic_PCB604_REV_B psch: 5 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B: 13 of 14 files equal after mapping
- EXPECTED: S304_18FPS_Mosaic_PCB604_REV_B: overview texts re-flowed (look at page 1): before only 6: ["S304_18FPS grounds P3.4 / 6 / 10 / 14: Mosaic_PCB604_REV_B's MOSI K1, SCLK A8 + J1, nSS A10 + J2, MISO K2 on GND; Compact_Pro_PN_714_REV_D: open.", 'Not on Compact_Pro_PN_714_REV_D: S_TP1, S_TP2, S_TP3, S_TP4, S_TP5, S_TP6, S_TP7, S_TP8, S_TP9, S_TP10, S_TP11,', "    S_TP12, S_TP13, S_TP14, S_TP15, S_TP16, S_TP17, S_TP18: test points on P3's lines", 'Compact_Pro_PN_714_REV_D parts not in the pair: U6, R10, R11, C18: authentication block (Mosaic_PCB604_REV_B has none)']; after only 9: ["S304_18FPS grounds P3.4 / 6 / 10 / 14: Mosaic_PCB604_REV_B's MOSI K1, SCLK A8 + J1, nSS A10 + J2, MISO K2 on GND;", '    Compact_Pro_PN_714_REV_D: open.', 'Not on Compact_Pro_PN_714_REV_D: S_TP1, S_TP2, S_TP3, S_TP4, S_TP5, S_TP6, S_TP7, S_TP8, S_TP9,', '    S_TP10, S_TP11, S_TP12, S_TP13, S_TP14, S_TP15, S_TP16, S_TP17, S_TP18']
- EXPECTED: S304_18FPS_Mosaic_PCB604_REV_B plint: 1237 -> 1240 texts = the overview's +3 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_18FPS_Mosaic_PCB604_REV_B: netlist equal (89 components, 107 nets)
- OK: S304_9FPS_Mosaic_PCB604_REV_B psch: 1 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B: 14 of 15 files equal after mapping
- EXPECTED: S304_9FPS_Mosaic_PCB604_REV_B: overview texts re-flowed (look at page 1): before only 5: ['Not on Compact_Pro_PN_714_REV_D: S_X1, S_C11, S_R1: own die clock X1; R1 (MCLK from Mosaic_PCB604_REV_B) not fitted', 'Compact_Pro_PN_714_REV_D parts not in the pair: C15, C16, C17: 1n per die rail (S304_9FPS: one 2u2 each)', 'Compact_Pro_PN_714_REV_D parts not in the pair: U6, R10, R11, C18: authentication block (Mosaic_PCB604_REV_B has none)', 'Compact_Pro_PN_714_REV_D parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6']; after only 8: ['Not on Compact_Pro_PN_714_REV_D: S_X1, S_C11, S_R1', '    own die clock X1; R1 (MCLK from Mosaic_PCB604_REV_B) not fitted', 'Compact_Pro_PN_714_REV_D parts not in the pair: C15, C16, C17', '    1n per die rail (S304_9FPS: one 2u2 each)']
- EXPECTED: S304_9FPS_Mosaic_PCB604_REV_B plint: 1263 -> 1266 texts = the overview's +3 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_9FPS_Mosaic_PCB604_REV_B: netlist equal (77 components, 112 nets)
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 psch: 2 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 pcheck: 5 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 preview: 1 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: 12 of 13 files equal after mapping
- EXPECTED: S304_Nano_27FPS_Nano_PCB5070_REV_8: overview texts re-flowed (look at page 1): before only 4: ["Nano_PCB5070_REV_8's authentication chip U6 (MFI343), its pull-ups R6 / R7, bypass C5 on +2V8; Compact_Pro_PN_714_REV_D's (MFI337) on VDD.", "Nano_PCB5070_REV_8's USB passes the switch U7 (FSUSB42) before the ESD array U3; Compact_Pro_PN_714_REV_D: J2 straight to L3.", 'Compact_Pro_PN_714_REV_D parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6', '    holes, fiducials']; after only 6: ["Nano_PCB5070_REV_8's authentication chip U6 (MFI343), its pull-ups R6 / R7, bypass C5 on +2V8; Compact_Pro_PN_714_REV_D's", '    (MFI337) on VDD.', "Nano_PCB5070_REV_8's USB passes the switch U7 (FSUSB42) before the ESD array U3; Compact_Pro_PN_714_REV_D: J2 straight to", '    L3.']
- EXPECTED: S304_Nano_27FPS_Nano_PCB5070_REV_8 plint: 1252 -> 1254 texts = the overview's +2 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: netlist equal (72 components, 128 nets)

## V9

- OK: Mosaic_PCB604_REV_B faithful faithful ENIG: 7 files equal after mapping, 5 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B faithful: 5 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (717 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects)
- EXPECTED: Mosaic_PCB604_REV_B faithful: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic_PCB604_REV_B faithful: Mosaic_PCB604_REV_B_faithful_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Mosaic_PCB604_REV_B faithful gerbcheck: photo-blob counts +-3 (summary: 32 MISSING, 43 EXTRA, 0 GERBER (fab fil -> 31 MISSING, 43 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Mosaic_PCB604_REV_B jlcpcb jlcpcb ENIG: 8 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (758 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects), Mosaic_PCB604_REV_B-In3_Cu.g3 (240 objects)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb gerbcheck: photo-blob counts +-3 (summary: 50 MISSING, 41 EXTRA, 0 GERBER (fab fil -> 50 MISSING, 42 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Mosaic_PCB604_REV_B pcbway pcbway ENIG: 8 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (758 objects), Mosaic_PCB604_REV_B-F_Cu.gtl (857 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic_PCB604_REV_B pcbway gerbcheck: photo-blob counts +-3 (summary: 50 MISSING, 41 EXTRA, 0 GERBER (fab fil -> 50 MISSING, 42 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_PN_297_REV_2 faithful faithful ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1863 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (641 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In4_Cu.g4 (26 objects)
- EXPECTED: Compact_PN_297_REV_2 faithful: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_PN_297_REV_2 faithful: Compact_PN_297_REV_2_faithful_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_PN_297_REV_2 faithful gerbcheck: photo-blob counts +-3 (summary: 48 MISSING, 236 EXTRA, 0 GERBER (fab fi -> 48 MISSING, 237 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_PN_297_REV_2 jlcpcb jlcpcb ENIG: 7 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: 10 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1877 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (641 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In3_Cu.g3 (128 objects), Compact_PN_297_REV_2-In4_Cu.g4 (27 objects)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: Compact_PN_297_REV_2_jlcpcb_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb gerbcheck: photo-blob counts +-3 (summary: 47 MISSING, 215 EXTRA, 0 GERBER (fab fi -> 47 MISSING, 214 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_PN_297_REV_2 pcbway pcbway ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1877 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (641 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In4_Cu.g4 (26 objects)
- EXPECTED: Compact_PN_297_REV_2 pcbway: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_PN_297_REV_2 pcbway: Compact_PN_297_REV_2_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Compact_PN_297_REV_2 pcbway gerbcheck: 12 line(s) equal
- OK: Compact_Pro_PN_714_REV_D faithful faithful ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (643 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (143 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: Compact_Pro_PN_714_REV_D_faithful_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful gerbcheck: photo-blob counts +-3 (summary: 65 MISSING, 38 EXTRA, 0 GERBER (fab fil -> 64 MISSING, 35 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_Pro_PN_714_REV_D jlcpcb jlcpcb ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (643 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (144 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: Compact_Pro_PN_714_REV_D_jlcpcb_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb gerbcheck: photo-blob counts +-3 (summary: 75 MISSING, 42 EXTRA, 0 GERBER (fab fil -> 76 MISSING, 42 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_Pro_PN_714_REV_D pcbway pcbway ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (643 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (144 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: Compact_Pro_PN_714_REV_D_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway gerbcheck: photo-blob counts +-3 (summary: 76 MISSING, 45 EXTRA, 0 GERBER (fab fil -> 77 MISSING, 45 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Nano_PCB5070_REV_8 faithful faithful ENIG: 7 files equal after mapping, 5 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 faithful: 5 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (910 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1071 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects)
- EXPECTED: Nano_PCB5070_REV_8 faithful: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Nano_PCB5070_REV_8 faithful: Nano_PCB5070_REV_8_faithful_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Nano_PCB5070_REV_8 faithful gerbcheck: 12 line(s) equal
- OK: Nano_PCB5070_REV_8 jlcpcb jlcpcb ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: 10 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (913 objects), Nano_PCB5070_REV_8-F_Cu.gtl (956 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1071 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects), Nano_PCB5070_REV_8-In2_Cu.g2 (275 objects), Nano_PCB5070_REV_8-In3_Cu.g3 (228 objects)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Nano_PCB5070_REV_8 jlcpcb gerbcheck: 12 line(s) equal
- OK: Nano_PCB5070_REV_8 pcbway pcbway ENIG: 8 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (913 objects), Nano_PCB5070_REV_8-F_Cu.gtl (956 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1071 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Nano_PCB5070_REV_8 pcbway gerbcheck: 12 line(s) equal
- OK: S206_32FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (534 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects)
- EXPECTED: S206_32FPS faithful: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS faithful gerbcheck: 8 line(s) equal
- OK: S206_32FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (534 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects)
- EXPECTED: S206_32FPS jlcpcb: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_32FPS pcbway pcbway ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (534 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects), S206_32FPS-In2_Cu.g2 (105 objects)
- EXPECTED: S206_32FPS pcbway: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS pcbway gerbcheck: 8 line(s) equal
- OK: S206_8FPS faithful faithful ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (854 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects), S206_8FPS-In2_Cu.g2 (85 objects)
- EXPECTED: S206_8FPS faithful: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_8FPS faithful gerbcheck: 8 line(s) equal
- OK: S206_8FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (854 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects)
- EXPECTED: S206_8FPS jlcpcb: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_8FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_8FPS pcbway pcbway ENIG: 8 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Cu.gbl (400 objects), S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (854 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects)
- EXPECTED: S206_8FPS pcbway: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S206_8FPS pcbway: S206_8FPS_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S206_8FPS pcbway gerbcheck: 8 line(s) equal
- OK: S304_18FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (110 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (580 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects), S304_18FPS-In1_Cu.g1 (64 objects), S304_18FPS-In2_Cu.g2 (75 objects)
- EXPECTED: S304_18FPS faithful: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_18FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_18FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS jlcpcb: 5 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (112 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (582 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects)
- EXPECTED: S304_18FPS jlcpcb: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_18FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_18FPS pcbway pcbway ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS pcbway: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (112 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (582 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects), S304_18FPS-In1_Cu.g1 (65 objects)
- EXPECTED: S304_18FPS pcbway: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_18FPS pcbway: S304_18FPS_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_18FPS pcbway gerbcheck: 8 line(s) equal
- OK: S304_9FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Cu.gbl (533 objects), S304_9FPS-B_Mask.gbs (116 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (761 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In2_Cu.g2 (131 objects)
- EXPECTED: S304_9FPS faithful: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_9FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_9FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Mask.gbs (120 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (765 objects), S304_9FPS-F_Cu.gtl (180 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In1_Cu.g1 (63 objects)
- EXPECTED: S304_9FPS jlcpcb: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_9FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_9FPS pcbway pcbway ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS pcbway: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS pcbway: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Mask.gbs (120 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (765 objects), S304_9FPS-F_Cu.gtl (180 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In1_Cu.g1 (63 objects)
- EXPECTED: S304_9FPS pcbway: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_9FPS pcbway: S304_9FPS_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: S304_9FPS pcbway gerbcheck: photo-blob counts +-3 (summary: 51 MISSING, 797 EXTRA, 0 GERBER (fab fi -> 51 MISSING, 796 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: S304_Nano_27FPS faithful faithful ENIG: 9 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS faithful: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (482 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS faithful: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_Nano_27FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_Nano_27FPS jlcpcb jlcpcb ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (482 objects), S304_Nano_27FPS-F_Cu.gtl (215 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS jlcpcb: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_Nano_27FPS jlcpcb: S304_Nano_27FPS_jlcpcb_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_Nano_27FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_Nano_27FPS pcbway pcbway ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS pcbway: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS pcbway: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (482 objects), S304_Nano_27FPS-F_Cu.gtl (218 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS pcbway: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_Nano_27FPS pcbway: S304_Nano_27FPS_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_Nano_27FPS pcbway gerbcheck: 8 line(s) equal

## V10

- OK: Mosaic_PCB604_REV_B: review page, 5 sheet(s)
- OK: Compact_PN_297_REV_2: review page, 5 sheet(s)
- OK: Compact_Pro_PN_714_REV_D: review page, 5 sheet(s)
- OK: Nano_PCB5070_REV_8: review page, 5 sheet(s)
- OK: S206_32FPS: review page, 4 sheet(s)
- OK: S206_8FPS: review page, 5 sheet(s)
- OK: S304_18FPS: review page, 4 sheet(s)
- OK: S304_9FPS: review page, 5 sheet(s)
- OK: S304_Nano_27FPS: review page, 3 sheet(s)
- OK: S206_32FPS_Mosaic_PCB604_REV_B: review page, 10 sheet(s)
- OK: S206_8FPS_Mosaic_PCB604_REV_B: review page, 11 sheet(s)
- OK: S304_18FPS_Mosaic_PCB604_REV_B: review page, 10 sheet(s)
- OK: S304_9FPS_Mosaic_PCB604_REV_B: review page, 11 sheet(s)
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: review page, 9 sheet(s)
- OK: Mosaic_PCB604_REV_B: boardview Mosaic_PCB604_REV_B.brd equal after mapping (395 lines)
- OK: Mosaic_PCB604_REV_B boardview --check: 1 line(s) equal
- OK: Compact_PN_297_REV_2: boardview Compact_PN_297_REV_2.brd equal after mapping (463 lines)
- OK: Compact_PN_297_REV_2 boardview --check: 1 line(s) equal
- OK: Compact_Pro_PN_714_REV_D: boardview Compact_Pro_PN_714_REV_D.brd equal after mapping (464 lines)
- OK: Compact_Pro_PN_714_REV_D boardview --check: 1 line(s) equal
- OK: Nano_PCB5070_REV_8: boardview Nano_PCB5070_REV_8.brd equal after mapping (596 lines)
- OK: Nano_PCB5070_REV_8 boardview --check: 1 line(s) equal
- OK: S206_32FPS: boardview S206_32FPS.brd equal after mapping (200 lines)
- OK: S206_32FPS boardview --check: 1 line(s) equal
- OK: S206_8FPS: boardview S206_8FPS.brd equal after mapping (221 lines)
- OK: S206_8FPS boardview --check: 1 line(s) equal
- OK: S304_18FPS: boardview S304_18FPS.brd equal after mapping (261 lines)
- OK: S304_18FPS boardview --check: 1 line(s) equal
- OK: S304_9FPS: boardview S304_9FPS.brd equal after mapping (239 lines)
- OK: S304_9FPS boardview --check: 1 line(s) equal
- OK: S304_Nano_27FPS: boardview S304_Nano_27FPS.brd equal after mapping (195 lines)
- OK: S304_Nano_27FPS boardview --check: 1 line(s) equal

