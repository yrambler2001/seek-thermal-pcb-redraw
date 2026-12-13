# The restructure (pcb/ + docs/): verification (tools/pcb_move.py --check: rename_check.py V4-V10, every board mapped to itself, log lines' <B>/decisions/... -> pcb/<B>/decisions/...)

Run 2026-12-13T22:08:51; snapshot `work/pcbmove/before` (BASE d712e53, logs pm0); after: the working tree, logs pm1.

11 parts at once (Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8, S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS, S304_Nano_27FPS, pairs+pages, selftest), 1.0 min.

| Check | OK | EXPECTED | UNEXPECTED | MISSING |
|---|---|---|---|---|
| V4 | 55 | 0 | 0 | 0 |
| V5 | 18 | 0 | 0 | 0 |
| V6 | 9 | 0 | 0 | 0 |
| V7 | 9 | 0 | 0 | 0 |
| V8 | 35 | 0 | 0 | 0 |
| V9 | 53 | 82 | 0 | 0 |
| V10 | 32 | 0 | 0 | 0 |

**Result: PASS**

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
- OK: S206_32FPS_Mosaic_PCB604_REV_B: overview texts equal (as a set)
- OK: S206_32FPS_Mosaic_PCB604_REV_B plint: 1 line(s) equal
- OK: S206_32FPS_Mosaic_PCB604_REV_B: netlist equal (69 components, 105 nets)
- OK: S206_8FPS_Mosaic_PCB604_REV_B psch: 2 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B: 14 of 15 files equal after mapping
- OK: S206_8FPS_Mosaic_PCB604_REV_B: overview texts equal (as a set)
- OK: S206_8FPS_Mosaic_PCB604_REV_B plint: 1 line(s) equal
- OK: S206_8FPS_Mosaic_PCB604_REV_B: netlist equal (78 components, 106 nets)
- OK: S304_18FPS_Mosaic_PCB604_REV_B psch: 5 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B: 13 of 14 files equal after mapping
- OK: S304_18FPS_Mosaic_PCB604_REV_B: overview texts equal (as a set)
- OK: S304_18FPS_Mosaic_PCB604_REV_B plint: 1 line(s) equal
- OK: S304_18FPS_Mosaic_PCB604_REV_B: netlist equal (89 components, 107 nets)
- OK: S304_9FPS_Mosaic_PCB604_REV_B psch: 1 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B pcheck: 5 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B preview: 1 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B: 14 of 15 files equal after mapping
- OK: S304_9FPS_Mosaic_PCB604_REV_B: overview texts equal (as a set)
- OK: S304_9FPS_Mosaic_PCB604_REV_B plint: 1 line(s) equal
- OK: S304_9FPS_Mosaic_PCB604_REV_B: netlist equal (77 components, 112 nets)
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 psch: 2 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 pcheck: 5 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 preview: 1 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: 12 of 13 files equal after mapping
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: overview texts equal (as a set)
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8 plint: 1 line(s) equal
- OK: S304_Nano_27FPS_Nano_PCB5070_REV_8: netlist equal (72 components, 128 nets)

## V9

- OK: Mosaic_PCB604_REV_B faithful faithful ENIG: 8 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B faithful: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (902 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects), Mosaic_PCB604_REV_B-In4_Cu.g4 (23 objects)
- EXPECTED: Mosaic_PCB604_REV_B faithful: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Mosaic_PCB604_REV_B faithful gerbcheck: 12 line(s) equal
- OK: Mosaic_PCB604_REV_B jlcpcb jlcpcb ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (943 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects), Mosaic_PCB604_REV_B-In3_Cu.g3 (240 objects), Mosaic_PCB604_REV_B-In4_Cu.g4 (23 objects)
- EXPECTED: Mosaic_PCB604_REV_B jlcpcb: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Mosaic_PCB604_REV_B jlcpcb gerbcheck: 12 line(s) equal
- OK: Mosaic_PCB604_REV_B pcbway pcbway ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic_PCB604_REV_B-B_Mask.gbs (90 objects), Mosaic_PCB604_REV_B-B_Paste.gbp (86 objects), Mosaic_PCB604_REV_B-B_Silkscreen.gbo (943 objects), Mosaic_PCB604_REV_B-F_Cu.gtl (857 objects), Mosaic_PCB604_REV_B-F_Mask.gts (184 objects), Mosaic_PCB604_REV_B-F_Paste.gtp (171 objects), Mosaic_PCB604_REV_B-F_Silkscreen.gto (1031 objects), Mosaic_PCB604_REV_B-In1_Cu.g1 (40 objects), Mosaic_PCB604_REV_B-In4_Cu.g4 (23 objects)
- EXPECTED: Mosaic_PCB604_REV_B pcbway: Mosaic_PCB604_REV_B.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Mosaic_PCB604_REV_B pcbway gerbcheck: 12 line(s) equal
- OK: Compact_PN_297_REV_2 faithful faithful ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1863 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (826 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In4_Cu.g4 (26 objects)
- EXPECTED: Compact_PN_297_REV_2 faithful: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Compact_PN_297_REV_2 faithful gerbcheck: 12 line(s) equal
- OK: Compact_PN_297_REV_2 jlcpcb jlcpcb ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1877 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (826 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In4_Cu.g4 (27 objects)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_PN_297_REV_2 jlcpcb gerbcheck: photo-blob counts +-3 (summary: 47 MISSING, 214 EXTRA, 0 GERBER (fab fi -> 47 MISSING, 215 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_PN_297_REV_2 pcbway pcbway ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_PN_297_REV_2 pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_PN_297_REV_2 pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_PN_297_REV_2-B_Mask.gbs (272 objects), Compact_PN_297_REV_2-B_Paste.gbp (222 objects), Compact_PN_297_REV_2-B_Silkscreen.gbo (1877 objects), Compact_PN_297_REV_2-F_Mask.gts (87 objects), Compact_PN_297_REV_2-F_Paste.gtp (38 objects), Compact_PN_297_REV_2-F_Silkscreen.gto (826 objects), Compact_PN_297_REV_2-In1_Cu.g1 (54 objects), Compact_PN_297_REV_2-In2_Cu.g2 (133 objects), Compact_PN_297_REV_2-In4_Cu.g4 (26 objects)
- EXPECTED: Compact_PN_297_REV_2 pcbway: Compact_PN_297_REV_2.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Compact_PN_297_REV_2 pcbway gerbcheck: 12 line(s) equal
- OK: Compact_Pro_PN_714_REV_D faithful faithful ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (828 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (143 objects), Compact_Pro_PN_714_REV_D-In4_Cu.g4 (22 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D faithful: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Compact_Pro_PN_714_REV_D faithful gerbcheck: 12 line(s) equal
- OK: Compact_Pro_PN_714_REV_D jlcpcb jlcpcb ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (828 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (144 objects), Compact_Pro_PN_714_REV_D-In4_Cu.g4 (22 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D jlcpcb: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Compact_Pro_PN_714_REV_D jlcpcb gerbcheck: 12 line(s) equal
- OK: Compact_Pro_PN_714_REV_D pcbway pcbway ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro_PN_714_REV_D-B_Mask.gbs (267 objects), Compact_Pro_PN_714_REV_D-B_Paste.gbp (223 objects), Compact_Pro_PN_714_REV_D-B_Silkscreen.gbo (1618 objects), Compact_Pro_PN_714_REV_D-F_Mask.gts (81 objects), Compact_Pro_PN_714_REV_D-F_Paste.gtp (46 objects), Compact_Pro_PN_714_REV_D-F_Silkscreen.gto (828 objects), Compact_Pro_PN_714_REV_D-In1_Cu.g1 (34 objects), Compact_Pro_PN_714_REV_D-In2_Cu.g2 (144 objects), Compact_Pro_PN_714_REV_D-In4_Cu.g4 (22 objects)
- EXPECTED: Compact_Pro_PN_714_REV_D pcbway: Compact_Pro_PN_714_REV_D.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Compact_Pro_PN_714_REV_D pcbway gerbcheck: 12 line(s) equal
- OK: Nano_PCB5070_REV_8 faithful faithful ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (910 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1256 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects), Nano_PCB5070_REV_8-In2_Cu.g2 (275 objects), Nano_PCB5070_REV_8-In4_Cu.g4 (25 objects)
- EXPECTED: Nano_PCB5070_REV_8 faithful: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Nano_PCB5070_REV_8 faithful gerbcheck: 12 line(s) equal
- OK: Nano_PCB5070_REV_8 jlcpcb jlcpcb ENIG: 8 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (913 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1256 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects), Nano_PCB5070_REV_8-In4_Cu.g4 (25 objects)
- EXPECTED: Nano_PCB5070_REV_8 jlcpcb: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Nano_PCB5070_REV_8 jlcpcb gerbcheck: 12 line(s) equal
- OK: Nano_PCB5070_REV_8 pcbway pcbway ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano_PCB5070_REV_8-B_Mask.gbs (128 objects), Nano_PCB5070_REV_8-B_Paste.gbp (98 objects), Nano_PCB5070_REV_8-B_Silkscreen.gbo (913 objects), Nano_PCB5070_REV_8-F_Cu.gtl (956 objects), Nano_PCB5070_REV_8-F_Mask.gts (219 objects), Nano_PCB5070_REV_8-F_Paste.gtp (176 objects), Nano_PCB5070_REV_8-F_Silkscreen.gto (1256 objects), Nano_PCB5070_REV_8-In1_Cu.g1 (40 objects), Nano_PCB5070_REV_8-In4_Cu.g4 (25 objects)
- EXPECTED: Nano_PCB5070_REV_8 pcbway: Nano_PCB5070_REV_8.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: Nano_PCB5070_REV_8 pcbway gerbcheck: 12 line(s) equal
- OK: S206_32FPS faithful faithful ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (719 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects), S206_32FPS-In2_Cu.g2 (107 objects)
- EXPECTED: S206_32FPS faithful: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS faithful gerbcheck: 8 line(s) equal
- OK: S206_32FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (719 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects)
- EXPECTED: S206_32FPS jlcpcb: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_32FPS pcbway pcbway ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_32FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_32FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_32FPS-B_Mask.gbs (86 objects), S206_32FPS-B_Paste.gbp (81 objects), S206_32FPS-B_Silkscreen.gbo (719 objects), S206_32FPS-F_Cu.gtl (141 objects), S206_32FPS-F_Mask.gts (24 objects), S206_32FPS-F_Silkscreen.gto (24 objects), S206_32FPS-In1_Cu.g1 (59 objects), S206_32FPS-In2_Cu.g2 (105 objects)
- EXPECTED: S206_32FPS pcbway: S206_32FPS.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_32FPS pcbway gerbcheck: 8 line(s) equal
- OK: S206_8FPS faithful faithful ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (1039 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects), S206_8FPS-In2_Cu.g2 (85 objects)
- EXPECTED: S206_8FPS faithful: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_8FPS faithful gerbcheck: 8 line(s) equal
- OK: S206_8FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS jlcpcb: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (1039 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects), S206_8FPS-In2_Cu.g2 (85 objects)
- EXPECTED: S206_8FPS jlcpcb: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_8FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_8FPS pcbway pcbway ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_8FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_8FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_8FPS-B_Mask.gbs (106 objects), S206_8FPS-B_Paste.gbp (98 objects), S206_8FPS-B_Silkscreen.gbo (1039 objects), S206_8FPS-F_Cu.gtl (127 objects), S206_8FPS-F_Mask.gts (23 objects), S206_8FPS-F_Silkscreen.gto (23 objects), S206_8FPS-In1_Cu.g1 (58 objects), S206_8FPS-In2_Cu.g2 (85 objects)
- EXPECTED: S206_8FPS pcbway: S206_8FPS.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_8FPS pcbway gerbcheck: 8 line(s) equal
- OK: S304_18FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (110 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (765 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects), S304_18FPS-In1_Cu.g1 (64 objects), S304_18FPS-In2_Cu.g2 (75 objects)
- EXPECTED: S304_18FPS faithful: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_18FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_18FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS jlcpcb: 5 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (112 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (767 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects)
- EXPECTED: S304_18FPS jlcpcb: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_18FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_18FPS pcbway pcbway ENIG: 9 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_18FPS pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_18FPS pcbway: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_18FPS-B_Mask.gbs (112 objects), S304_18FPS-B_Paste.gbp (85 objects), S304_18FPS-B_Silkscreen.gbo (767 objects), S304_18FPS-F_Mask.gts (29 objects), S304_18FPS-F_Silkscreen.gto (29 objects), S304_18FPS-In1_Cu.g1 (65 objects)
- EXPECTED: S304_18FPS pcbway: S304_18FPS.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_18FPS pcbway gerbcheck: 8 line(s) equal
- OK: S304_9FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Mask.gbs (116 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (946 objects), S304_9FPS-F_Cu.gtl (180 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In1_Cu.g1 (63 objects)
- EXPECTED: S304_9FPS faithful: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_9FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_9FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Mask.gbs (120 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (950 objects), S304_9FPS-F_Cu.gtl (180 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In1_Cu.g1 (63 objects)
- EXPECTED: S304_9FPS jlcpcb: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_9FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_9FPS pcbway pcbway ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_9FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_9FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_9FPS-B_Mask.gbs (120 objects), S304_9FPS-B_Paste.gbp (108 objects), S304_9FPS-B_Silkscreen.gbo (950 objects), S304_9FPS-F_Cu.gtl (180 objects), S304_9FPS-F_Mask.gts (28 objects), S304_9FPS-F_Silkscreen.gto (28 objects), S304_9FPS-In1_Cu.g1 (63 objects), S304_9FPS-In2_Cu.g2 (131 objects)
- EXPECTED: S304_9FPS pcbway: S304_9FPS.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_9FPS pcbway gerbcheck: 8 line(s) equal
- OK: S304_Nano_27FPS faithful faithful ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Cu.gbl (432 objects), S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (667 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS faithful: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_Nano_27FPS faithful gerbcheck: 8 line(s) equal
- OK: S304_Nano_27FPS jlcpcb jlcpcb ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS jlcpcb: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (667 objects), S304_Nano_27FPS-F_Cu.gtl (215 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In1_Cu.g1 (57 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS jlcpcb: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_Nano_27FPS jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_Nano_27FPS pcbway pcbway ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_Nano_27FPS pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_Nano_27FPS pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_Nano_27FPS-B_Mask.gbs (82 objects), S304_Nano_27FPS-B_Paste.gbp (74 objects), S304_Nano_27FPS-B_Silkscreen.gbo (667 objects), S304_Nano_27FPS-F_Cu.gtl (218 objects), S304_Nano_27FPS-F_Mask.gts (32 objects), S304_Nano_27FPS-F_Silkscreen.gto (32 objects), S304_Nano_27FPS-In1_Cu.g1 (57 objects), S304_Nano_27FPS-In2_Cu.g2 (60 objects)
- EXPECTED: S304_Nano_27FPS pcbway: S304_Nano_27FPS.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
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


## Also (pm1_rebuild.sh)

- own models (publish_export.own_models: git-tracked pcb/*/models/ files by content): 11 names, the same as at BASE
- pcb_move.py --scan: --scan: 27 ok, 0 problems

    pcb_move --scan at e731ef6 (BASE d712e53)
      ok   (6) pcb/Mosaic_PCB604_REV_B/: 130 tracked files (plan 130)
      ok   (6) pcb/Compact_PN_297_REV_2/: 278 tracked files (plan 278)
      ok   (6) pcb/Compact_Pro_PN_714_REV_D/: 308 tracked files (plan 308)
      ok   (6) pcb/Nano_PCB5070_REV_8/: 166 tracked files (plan 166)
      ok   (6) pcb/S206_32FPS/: 86 tracked files (plan 86)
      ok   (6) pcb/S206_8FPS/: 92 tracked files (plan 92)
      ok   (6) pcb/S304_18FPS/: 91 tracked files (plan 91)
      ok   (6) pcb/S304_9FPS/: 91 tracked files (plan 91)
      ok   (6) pcb/S304_Nano_27FPS/: 96 tracked files (plan 96)
      ok   (6) pcb/sensors_common/: 51 tracked files (plan 51)
      ok   (6) selftest/ at the root
      ok   (6) README.md -> docs/METHOD.md
      ok   (6) DRAFTING.md -> docs/DRAFTING.md
      ok   (6) SCHEMATIC.md -> docs/SCHEMATIC.md
      ok   (6) SENSORS.md -> docs/SENSORS.md
      ok   (6) FIRMWARE.md -> docs/FIRMWARE.md
      ok   (1) no root-relative path to an old board-folder place, no root doc name without docs/, no output/answered/ or old output/user/ link outside the kept classes
      ok   (2) tools: no ROOT / <board> and no {board}/<source entry> left
      ok   (3) inputs.yaml: 155 photo entries of 10 boards; 155 resolve to the same file as at BASE; 155 exist
      ok   (3) 3D models: 229 of 229 model references resolve
      ok   (4) moved docs: 3 of 3 relative links resolve (11 kept as written, listed in the plan)
      ok   (5) .gitignore: 29 of 29 tracked model files not ignored
      ok   (5) probe pcb/S206_32FPS/models/Maker_probe.step: ignored True (want True)
      ok   (5) probe pcb/S206_32FPS/models/probe.txt: ignored True (want True)
      ok   (5) probe pcb/S206_32FPS/models/INDEX.md: ignored False (want False)
      ok   (5) probe pcb/Mosaic_PCB604_REV_B/models/Sensor_COB_probe.step: ignored False (want False)
      ok   (5) probe pcb/sensors_common/models/Other_probe.wrl: ignored True (want True)
    --scan: 27 ok, 0 problems

## Re-scan after the review (2026-12-13)

Review rv-pm (schematic/reviews/pcbmove_check_review.md): OK with fixes. Applied: D1 docs/METHOD.md (the models-folder
"or" list prefixed on both sides), D2 README.md (the docs/ row names docs/<file>), D3 README.md (the record of
Mosaic_PCB604_REV_B is docs/METHOD.md, it has no README of its own). P1: `tools/pcb_move.py --scan` at the commit after
08f1d80 with these fixes: 27 ok, 0 problems (work/pcbmove/logs/scan_after_review.log).
