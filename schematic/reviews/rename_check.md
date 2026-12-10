# Board rename: verification (tools/rename_check.py)

Run 2026-12-11T00:07:27; snapshot `work/rename_before` (BASE 581dc15, logs rn0); after: the working tree, logs rn1.

| Check | OK | EXPECTED | UNEXPECTED | MISSING |
|---|---|---|---|---|
| V1 | 2 | 1 | 0 | 0 |
| V2 | 56 | 13 | 0 | 0 |
| V3 | 1 | 7 | 0 | 0 |
| V4 | 54 | 0 | 1 | 0 |
| V5 | 18 | 0 | 0 | 0 |
| V6 | 9 | 4 | 0 | 0 |
| V7 | 9 | 0 | 0 | 0 |
| V8 | 25 | 10 | 0 | 0 |
| V9 | 49 | 105 | 1 | 0 |
| V10 | 14 | 0 | 0 | 0 |

**Result: 2 UNEXPECTED / MISSING**

## V1

- OK: manifest: 861 files at their new place with the same sha256, 16 edited as planned
- EXPECTED: 7 docs edited as planned and more (D1b prose / mapping notes): Mosaic/models/INDEX.md, Compact/README.md, Compact/models/INDEX.md, Compact_Pro/README.md, Compact_Pro/models/INDEX.md, Nano/README.md
- OK: commit c8b7a0b (first after BASE): 898 planned renames, every blob the same, nothing else; git: {'R100': 898}

## V2

- OK: Mosaic/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Mosaic/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Mosaic/decisions/schematic/sheets/mcu.yaml: 1 planned changes, nothing else
- OK: Mosaic/decisions/schematic/sheets/root.yaml: 1 planned changes, nothing else
- OK: Compact/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Compact/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Compact/decisions/schematic/sheets/mcu.yaml: 1 planned changes, nothing else
- OK: Compact/decisions/schematic/sheets/root.yaml: 1 planned changes, nothing else
- OK: Compact_Pro/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Compact_Pro/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Compact_Pro/decisions/schematic/sheets/mcu.yaml: 1 planned changes, nothing else
- OK: Compact_Pro/decisions/schematic/sheets/root.yaml: 1 planned changes, nothing else
- OK: Nano/decisions/fab.yaml: 2 planned changes, nothing else
- OK: Nano/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: Nano/decisions/schematic/sheets/mcu.yaml: 1 planned changes, nothing else
- OK: Nano/decisions/schematic/sheets/root.yaml: 1 planned changes, nothing else
- OK: S206_full/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S206_full/decisions/parts/bottom.yaml: 1 planned changes, nothing else
- OK: S206_full/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S206_full/decisions/schematic/sheets/sensor.yaml: 1 planned changes, nothing else
- OK: S206_half/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S206_half/decisions/parts/bottom.yaml: 1 planned changes, nothing else
- OK: S206_half/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S206_half/decisions/schematic/sheets/sensor.yaml: 1 planned changes, nothing else
- OK: S304_full/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S304_full/decisions/parts/bottom.yaml: 1 planned changes, nothing else
- OK: S304_full/decisions/schematic/sheets/connector.yaml: 1 planned changes, nothing else
- OK: S304_full/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S304_full_27/decisions/fab.yaml: 4 planned changes, nothing else
- OK: S304_full_27/decisions/parts/bottom.yaml: 5 planned changes, nothing else
- OK: S304_full_27/decisions/schematic/schematic.yaml: 1 planned changes, nothing else
- OK: S304_full_27/decisions/schematic/sheets/connector.yaml: 1 planned changes, nothing else
- OK: S304_full_27/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: S304_half/decisions/fab.yaml: 1 planned changes, nothing else
- OK: S304_half/decisions/parts/bottom.yaml: 2 planned changes, nothing else
- OK: S304_half/decisions/schematic/sheets/root.yaml: 4 planned changes, nothing else
- OK: schematic_common/pairs/S206_full+Mosaic.yaml: 18 planned changes, nothing else
- OK: schematic_common/pairs/S206_half+Mosaic.yaml: 21 planned changes, nothing else
- OK: schematic_common/pairs/S304_full+Mosaic.yaml: 30 planned changes, nothing else
- OK: schematic_common/pairs/S304_full_27+Nano.yaml: 21 planned changes, nothing else
- OK: schematic_common/pairs/S304_half+Mosaic.yaml: 18 planned changes, nothing else
- OK: schematic_common/templates/p3_plug.yaml: 1 planned changes, nothing else
- OK: schematic_common/templates/sensor_ldo.yaml: 1 planned changes, nothing else
- OK: sensors_common/footprints/ARRAY0804_8P_Mosaic.yaml: 1 planned changes, nothing else
- OK: sensors_common/footprints/ARRAY0804_8P_Nano.yaml: 1 planned changes, nothing else
- OK: tools/compare_html.py: 2 planned changes, nothing else
- OK: tools/innercheck.py: 2 planned changes, nothing else
- OK: tools/measure.py: 10 planned changes, nothing else
- OK: tools/netcheck.py: 4 planned changes, nothing else
- OK: tools/review_html.py: 1 planned changes, nothing else
- OK: tools/samecopper.py: 1 planned changes, nothing else
- OK: tools/sch.py: 4 planned changes, nothing else
- OK: tools/schcheck.py: 9 planned changes, nothing else
- OK: tools/trackcheck.py: 3 planned changes, nothing else
- OK: tools/view.py: 1 planned changes, nothing else
- OK: tools/zonecheck.py: 3 planned changes, nothing else
- EXPECTED: Mosaic/models/INDEX.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board A: manufacturers' and adapted 3D models | +# Board Mosaic: manufacturers' and adapted 3D models | + | ...
- EXPECTED: Compact/README.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board B -- redrawn from its layer photos, every element decided by the agent | - | -Same principle, conventions, tools and agent rules as boards A, D and C: the top-level `README.md` (principle, | ...
- EXPECTED: Compact/models/INDEX.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board B: manufacturers' and the user's 3D models | +# Board Compact: manufacturers' and the user's 3D models | + | ...
- EXPECTED: Compact_Pro/README.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board C -- redrawn from its layer photos, every element decided by the agent | - | -Same principle, conventions, tools and agent rules as boards A and D: the top-level `README.md` (principle, | ...
- EXPECTED: Compact_Pro/models/INDEX.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board C: manufacturers' and the user's 3D models | +# Board Compact_Pro: manufacturers' and the user's 3D models | + | ...
- EXPECTED: Nano/README.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board D -- redrawn from its layer photos, every element decided by the agent | - | -Same principle, conventions, tools and agent rules as board A: the top-level `README.md` (principle, conventions, | ...
- EXPECTED: Nano/models/INDEX.md: the planned changes + more lines (?; D1b prose / mapping note): -# Board D: manufacturers' and adapted 3D models | +# Board Nano: manufacturers' and adapted 3D models | + | ...
- EXPECTED: DRAFTING.md: the planned changes + more lines (?; D1b prose / mapping note): -You are helping redraw PCB **board A** in KiCad 10 from photos of its ground-down layers. Read this file | -completely before you start. **Board D** uses the same rules: when your brief names board D, every `A` in the | -commands and paths below reads `D` (`tools\view.py Nano ...`, `Nano/decisions/...`, `work\Nano\views\<your-id>\`), and | ...
- EXPECTED: README.md: the planned changes + more lines (?; D1b prose / mapping note): -# pcb_faithful -- boards A and D redrawn from their layer photos, every element decided by the agent | - | -Goal: a production-ready, faithful KiCad 10 design of PCB **board A** (6 copper layers, outline, holes, mask, | ...
- EXPECTED: S304_full_27/README.md: the planned changes + more lines (?; D1b prose / mapping note): + | +> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards | +> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names. | ...
- EXPECTED: SCHEMATIC.md: the planned changes + more lines (?; D1b prose / mapping note): -Boards A, B, C, D and the five sensor boards (S206_full, S206_half, S304_full, S304_half, S304_full_27) are drawn | -(steps 1-9 done; `README.md`, `<board>/README.md`, `SENSORS.md`). This stage draws their schematics from the PCBs | -(PCB -> schematic), with the same principle: agents decide every element in YAML decision files, scripts draw, | ...
- EXPECTED: SENSORS.md: the planned changes + more lines (?; D1b prose / mapping note): -Same principle, conventions, tools and agent rules as boards A-D: the top-level `README.md` (principle, conventions, | -decision-file fields, tools, the process checklist) and `DRAFTING.md`. This file holds what the five boards share: | -their inputs, the user's facts and decisions, the method, the status and the checkpoints. Each board's own folder | ...
- EXPECTED: sensors_common/models/INDEX.md: the planned changes + more lines (?; D1b prose / mapping note): + | +> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards | +> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names. | ...

## V3

- OK: kept: review report (dated record) 17414; YAML note / source / reading 6099; false positive: layer name 5851; false positive: KiCad rule operand 3651; YAML comment 1743; doc prose (D1b agents for live sections; dated sections keep their letters) 1331; netlist reading (record) 927; YAML comment (in an instruction form: a path / command / file name) 506 ...
- EXPECTED: README.md:302 [doc instruction, board folder] Since the 2026-12-10 rename it cannot compare against `out/prev_73d4fe7` (that tree's boards are `A/` / `D/`, the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:302 [doc instruction, board folder] Since the 2026-12-10 rename it cannot compare against `out/prev_73d4fe7` (that tree's boards are `A/` / `D/`, the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:1097 [doc instruction, path into a board folder (alternation)] photo paths in its `A|D/inputs.yaml` made absolute (the copy sits deeper), `A|D/models` copied in (since the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:1097 [doc instruction, path into a board folder] photo paths in its `A|D/inputs.yaml` made absolute (the copy sits deeper), `A|D/models` copied in (since the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:1097 [doc instruction, path into a board folder (alternation)] photo paths in its `A|D/inputs.yaml` made absolute (the copy sits deeper), `A|D/models` copied in (since the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:1097 [doc instruction, path into a board folder] photo paths in its `A|D/inputs.yaml` made absolute (the copy sits deeper), `A|D/models` copied in (since the -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)
- EXPECTED: README.md:1098 [doc instruction, tool command] rename from `Mosaic|Nano/models`), then from that folder `../../.venv/Scripts/python.exe tools/draw.py A --drc` -- kept on purpose: the bullet describes the old tree out/prev_73d4fe7 (git archive of tag pre-v3-reshape, folders A/ D/), docs agent rd1 items 2 and 4 (review rv-rn F7)

## V4

- OK: Mosaic shared draw log: 2 line(s) equal
- OK: Mosaic shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Mosaic jlcpcb draw log: 2 line(s) equal
- OK: Mosaic jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Mosaic pcbway draw log: 2 line(s) equal
- OK: Mosaic pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact shared draw log: 2 line(s) equal
- OK: Compact shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact jlcpcb draw log: 2 line(s) equal
- OK: Compact jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact pcbway draw log: 2 line(s) equal
- OK: Compact pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro shared draw log: 2 line(s) equal
- OK: Compact_Pro shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro jlcpcb draw log: 2 line(s) equal
- OK: Compact_Pro jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Compact_Pro pcbway draw log: 2 line(s) equal
- OK: Compact_Pro pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano shared draw log: 2 line(s) equal
- OK: Nano shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano jlcpcb draw log: 2 line(s) equal
- OK: Nano jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: Nano pcbway draw log: 2 line(s) equal
- OK: Nano pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_full shared draw log: 2 line(s) equal
- OK: S206_full shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_full jlcpcb draw log: 2 line(s) equal
- OK: S206_full jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_full pcbway draw log: 2 line(s) equal
- OK: S206_full pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_half shared draw log: 2 line(s) equal
- OK: S206_half shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_half jlcpcb draw log: 2 line(s) equal
- OK: S206_half jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S206_half pcbway draw log: 2 line(s) equal
- OK: S206_half pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_full shared draw log: 2 line(s) equal
- OK: S304_full shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_full jlcpcb draw log: 2 line(s) equal
- OK: S304_full jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_full pcbway draw log: 2 line(s) equal
- OK: S304_full pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_full_27 shared draw log: 2 line(s) equal
- UNEXPECTED: S304_full_27 shared: samecopper RESULT: 2 differences (largest number difference 0 board units): fills          57 before,     57 after: 2 DIFFERENCES | zone PZB_V005 B.Cu fill: edges up to 1.002 apart (area 5.373, near (317.2, 221.0)) | zone PZB_V009 B.Cu fill: edges up to 1.004 apart (area 5.914, near (321.7, 223.8))
- OK: S304_full_27 jlcpcb draw log: 2 line(s) equal
- OK: S304_full_27 jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_full_27 pcbway draw log: 2 line(s) equal
- OK: S304_full_27 pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_half shared draw log: 2 line(s) equal
- OK: S304_half shared: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_half jlcpcb draw log: 2 line(s) equal
- OK: S304_half jlcpcb: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: S304_half pcbway draw log: 2 line(s) equal
- OK: S304_half pcbway: samecopper RESULT: IDENTICAL (largest number difference 0 board units)
- OK: selftest draw log: 2 line(s) equal

## V5

- OK: Mosaic sch: 1 line(s) equal
- OK: Mosaic schcheck: 5 line(s) equal
- OK: Compact sch: 1 line(s) equal
- OK: Compact schcheck: 5 line(s) equal
- OK: Compact_Pro sch: 1 line(s) equal
- OK: Compact_Pro schcheck: 5 line(s) equal
- OK: Nano sch: 1 line(s) equal
- OK: Nano schcheck: 5 line(s) equal
- OK: S206_full sch: 1 line(s) equal
- OK: S206_full schcheck: 5 line(s) equal
- OK: S206_half sch: 1 line(s) equal
- OK: S206_half schcheck: 5 line(s) equal
- OK: S304_full sch: 1 line(s) equal
- OK: S304_full schcheck: 5 line(s) equal
- OK: S304_full_27 sch: 1 line(s) equal
- OK: S304_full_27 schcheck: 5 line(s) equal
- OK: S304_half sch: 1 line(s) equal
- OK: S304_half schcheck: 5 line(s) equal

## V6

- EXPECTED: Mosaic: Mosaic.kicad_pro: only KiCad-save keys differ (boards, component_class_settings, cvpcb, libraries, pcbnew, sheets, text_variables, tuning_profiles, schematic.bus_aliases, schematic.legacy_lib_dir, schematic.legacy_lib_list, schematic.top_level_sheets: before only, KiCad's empty defaults / the root sheet entry; a fresh build writes none of them; review rv-rn F2), the rest equal
- OK: Mosaic: 8 of 9 files equal after mapping
- EXPECTED: Compact: Compact.kicad_pro: only KiCad-save keys differ (boards, component_class_settings, cvpcb, libraries, pcbnew, sheets, text_variables, tuning_profiles, schematic.bus_aliases, schematic.legacy_lib_dir, schematic.legacy_lib_list, schematic.top_level_sheets: before only, KiCad's empty defaults / the root sheet entry; a fresh build writes none of them; review rv-rn F2), the rest equal
- OK: Compact: 8 of 9 files equal after mapping
- EXPECTED: Compact_Pro: Compact_Pro.kicad_pro: only KiCad-save keys differ (boards, component_class_settings, cvpcb, libraries, pcbnew, sheets, text_variables, tuning_profiles, schematic.bus_aliases, schematic.legacy_lib_dir, schematic.legacy_lib_list, schematic.top_level_sheets: before only, KiCad's empty defaults / the root sheet entry; a fresh build writes none of them; review rv-rn F2), the rest equal
- OK: Compact_Pro: 8 of 9 files equal after mapping
- EXPECTED: Nano: Nano.kicad_pro: only KiCad-save keys differ (boards, component_class_settings, cvpcb, libraries, pcbnew, sheets, text_variables, tuning_profiles, schematic.bus_aliases, schematic.legacy_lib_dir, schematic.legacy_lib_list, schematic.top_level_sheets: before only, KiCad's empty defaults / the root sheet entry; a fresh build writes none of them; review rv-rn F2), the rest equal
- OK: Nano: 8 of 9 files equal after mapping
- OK: S206_full: 8 of 8 files equal after mapping
- OK: S206_half: 9 of 9 files equal after mapping
- OK: S304_full: 8 of 8 files equal after mapping
- OK: S304_full_27: 7 of 7 files equal after mapping
- OK: S304_half: 9 of 9 files equal after mapping

## V7

- OK: Mosaic: netlist equal (49 components, 89 nets)
- OK: Compact: netlist equal (92 components, 98 nets)
- OK: Compact_Pro: netlist equal (80 components, 103 nets)
- OK: Nano: netlist equal (54 components, 106 nets)
- OK: S206_full: netlist equal (20 components, 39 nets)
- OK: S206_half: netlist equal (29 components, 40 nets)
- OK: S304_full: netlist equal (40 components, 40 nets)
- OK: S304_full_27: netlist equal (18 components, 43 nets)
- OK: S304_half: netlist equal (28 components, 45 nets)

## V8

- OK: S206_full_Mosaic psch: 2 line(s) equal
- OK: S206_full_Mosaic pcheck: 5 line(s) equal
- OK: S206_full_Mosaic preview: 1 line(s) equal
- OK: S206_full_Mosaic: 13 of 14 files equal after mapping
- EXPECTED: S206_full_Mosaic: overview texts re-flowed (look at page 1): before only 4: ['Not on Compact: S_U2, S_C3, S_C9, S_R5: own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Compact parts not in the pair: Q1, R28, C28: bias of die land 17 (CAM_VBIAS); land 17 open on S206_full', 'Compact parts not in the pair: H1, H2, H3, H4, H5, H6, H7, H8, H9, H10, H11, H12, H13, FID1, FID2, FID3,', '    FID4, FID5, FID6: holes, fiducials']; after only 6: ['Not on Compact: S_U2, S_C3, S_C9, S_R5', '    own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Compact parts not in the pair: Q1, R28, C28', '    bias of die land 17 (CAM_VBIAS); land 17 open on S206_full']
- EXPECTED: S206_full_Mosaic plint: 1157 -> 1159 texts = the overview's +2 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S206_full_Mosaic: netlist equal (69 components, 105 nets)
- OK: S206_half_Mosaic psch: 2 line(s) equal
- OK: S206_half_Mosaic pcheck: 5 line(s) equal
- OK: S206_half_Mosaic preview: 1 line(s) equal
- OK: S206_half_Mosaic: 14 of 15 files equal after mapping
- EXPECTED: S206_half_Mosaic: overview texts re-flowed (look at page 1): before only 4: ['Not on Compact: S_U2, S_C3, S_C8, S_R5: own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Compact parts not in the pair: Q1, R28, C28: bias of die land 17 (CAM_VBIAS); land 17 open on S206_half', 'Compact parts not in the pair: H1, H2, H3, H4, H5, H6, H7, H8, H9, H10, H11, H12, H13, FID1, FID2, FID3,', '    FID4, FID5, FID6: holes, fiducials']; after only 6: ['Not on Compact: S_U2, S_C3, S_C8, S_R5', '    own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Compact parts not in the pair: Q1, R28, C28', '    bias of die land 17 (CAM_VBIAS); land 17 open on S206_half']
- EXPECTED: S206_half_Mosaic plint: 1223 -> 1225 texts = the overview's +2 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S206_half_Mosaic: netlist equal (78 components, 106 nets)
- OK: S304_full_Mosaic psch: 5 line(s) equal
- OK: S304_full_Mosaic pcheck: 5 line(s) equal
- OK: S304_full_Mosaic preview: 1 line(s) equal
- OK: S304_full_Mosaic: 13 of 14 files equal after mapping
- EXPECTED: S304_full_Mosaic: overview texts re-flowed (look at page 1): before only 4: ['Not on Compact_Pro: S_U2, S_C3, S_C9, S_R5: own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Not on Compact_Pro: S_TP1, S_TP2, S_TP3, S_TP4, S_TP5, S_TP6, S_TP7, S_TP8, S_TP9, S_TP10, S_TP11, S_TP12,', "    S_TP13, S_TP14, S_TP15, S_TP16, S_TP17, S_TP18: test points on P3's lines", 'Compact_Pro parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6: holes, fiducials']; after only 6: ['Not on Compact_Pro: S_U2, S_C3, S_C9, S_R5', '    own LDO for the die (+2V8_CAM), EN on FPA_EN with a 22k pull-down', 'Not on Compact_Pro: S_TP1, S_TP2, S_TP3, S_TP4, S_TP5, S_TP6, S_TP7, S_TP8, S_TP9, S_TP10, S_TP11,', "    S_TP12, S_TP13, S_TP14, S_TP15, S_TP16, S_TP17, S_TP18: test points on P3's lines"]
- EXPECTED: S304_full_Mosaic plint: 1230 -> 1232 texts = the overview's +2 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_full_Mosaic: netlist equal (89 components, 107 nets)
- OK: S304_full_27_Nano psch: 2 line(s) equal
- OK: S304_full_27_Nano pcheck: 5 line(s) equal
- OK: S304_full_27_Nano preview: 1 line(s) equal
- OK: S304_full_27_Nano: 12 of 13 files equal after mapping
- EXPECTED: S304_full_27_Nano: overview texts re-flowed (look at page 1): before only 3: ['Not on Compact_Pro: Nano_U7, Nano_R5: USB switch FSUSB42 between P1 and the ESD array; CC pull-down 5.1k (USB-C)', 'Compact_Pro parts not in the pair: TP1, TP2, TP3, TP4, TP5, TP7, TP8, TP9: test points (Nano has none)', 'Compact_Pro parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6: holes, fiducials']; after only 6: ['Not on Compact_Pro: Nano_U7, Nano_R5', '    USB switch FSUSB42 between P1 and the ESD array; CC pull-down 5.1k (USB-C)', 'Compact_Pro parts not in the pair: TP1, TP2, TP3, TP4, TP5, TP7, TP8, TP9', '    test points (Nano has none)']
- EXPECTED: S304_full_27_Nano plint: 1245 -> 1248 texts = the overview's +3 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_full_27_Nano: netlist equal (72 components, 128 nets)
- OK: S304_half_Mosaic psch: 1 line(s) equal
- OK: S304_half_Mosaic pcheck: 5 line(s) equal
- OK: S304_half_Mosaic preview: 1 line(s) equal
- OK: S304_half_Mosaic: 14 of 15 files equal after mapping
- EXPECTED: S304_half_Mosaic: overview texts re-flowed (look at page 1): before only 1: ['Compact_Pro parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6: holes, fiducials']; after only 2: ['Compact_Pro parts not in the pair: H1, H2, H3, H4, H5, FID1, FID2, FID3, FID4, FID5, FID6', '    holes, fiducials']
- EXPECTED: S304_half_Mosaic plint: 1257 -> 1258 texts = the overview's +1 re-flowed text lines (the longer names wrap one list line into two), 0 problems and 0 style notes on both sides (review rv-rn F6)
- OK: S304_half_Mosaic: netlist equal (77 components, 112 nets)

## V9

- OK: Mosaic faithful Mosaic_faithful_ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Mosaic faithful: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic-B_Mask.gbs (90 objects), Mosaic-B_Paste.gbp (86 objects), Mosaic-B_Silkscreen.gbo (717 objects), Mosaic-F_Mask.gts (184 objects), Mosaic-F_Paste.gtp (171 objects), Mosaic-F_Silkscreen.gto (1031 objects), Mosaic-In1_Cu.g1 (40 objects), Mosaic-In4_Cu.g4 (23 objects)
- EXPECTED: Mosaic faithful: Mosaic.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic faithful: Mosaic_faithful_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Mosaic faithful gerbcheck: 12 line(s) equal
- OK: Mosaic jlcpcb Mosaic_jlcpcb_ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Mosaic jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic-B_Mask.gbs (90 objects), Mosaic-B_Paste.gbp (86 objects), Mosaic-B_Silkscreen.gbo (758 objects), Mosaic-F_Cu.gtl (857 objects), Mosaic-F_Mask.gts (184 objects), Mosaic-F_Paste.gtp (171 objects), Mosaic-F_Silkscreen.gto (1031 objects), Mosaic-In1_Cu.g1 (40 objects)
- EXPECTED: Mosaic jlcpcb: Mosaic.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic jlcpcb: Mosaic_jlcpcb_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Mosaic jlcpcb gerbcheck: 12 line(s) equal
- OK: Mosaic pcbway Mosaic_pcbway_ENIG: 7 files equal after mapping, 5 copper layers equal as rasters (fill)
- EXPECTED: Mosaic pcbway: 5 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Mosaic pcbway: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Mosaic-B_Mask.gbs (90 objects), Mosaic-B_Paste.gbp (86 objects), Mosaic-B_Silkscreen.gbo (758 objects), Mosaic-F_Mask.gts (184 objects), Mosaic-F_Paste.gtp (171 objects), Mosaic-F_Silkscreen.gto (1031 objects), Mosaic-In1_Cu.g1 (40 objects)
- EXPECTED: Mosaic pcbway: Mosaic.d356 (438 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Mosaic pcbway: Mosaic_pcbway_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Mosaic pcbway gerbcheck: photo-blob counts +-1 (summary: 50 MISSING, 41 EXTRA, 0 GERBER (fab fil -> 50 MISSING, 42 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact faithful Compact_faithful_ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact-B_Mask.gbs (272 objects), Compact-B_Paste.gbp (222 objects), Compact-B_Silkscreen.gbo (1863 objects), Compact-F_Mask.gts (87 objects), Compact-F_Paste.gtp (38 objects), Compact-F_Silkscreen.gto (641 objects), Compact-In1_Cu.g1 (54 objects), Compact-In2_Cu.g2 (133 objects), Compact-In4_Cu.g4 (26 objects)
- EXPECTED: Compact faithful: Compact.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact faithful: Compact_faithful_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact faithful gerbcheck: photo-blob counts +-1 (summary: 48 MISSING, 236 EXTRA, 0 GERBER (fab fi -> 48 MISSING, 237 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact jlcpcb Compact_jlcpcb_ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact jlcpcb: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact-B_Mask.gbs (272 objects), Compact-B_Paste.gbp (222 objects), Compact-B_Silkscreen.gbo (1877 objects), Compact-F_Mask.gts (87 objects), Compact-F_Paste.gtp (38 objects), Compact-F_Silkscreen.gto (641 objects), Compact-In1_Cu.g1 (54 objects), Compact-In2_Cu.g2 (133 objects), Compact-In4_Cu.g4 (27 objects)
- EXPECTED: Compact jlcpcb: Compact.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact jlcpcb: Compact_jlcpcb_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact jlcpcb gerbcheck: photo-blob counts +-1 (summary: 47 MISSING, 215 EXTRA, 0 GERBER (fab fi -> 47 MISSING, 214 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact pcbway Compact_pcbway_ENIG: 7 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: Compact pcbway: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact pcbway: 10 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact-B_Mask.gbs (272 objects), Compact-B_Paste.gbp (222 objects), Compact-B_Silkscreen.gbo (1877 objects), Compact-F_Mask.gts (87 objects), Compact-F_Paste.gtp (38 objects), Compact-F_Silkscreen.gto (641 objects), Compact-In1_Cu.g1 (54 objects), Compact-In2_Cu.g2 (133 objects), Compact-In3_Cu.g3 (128 objects), Compact-In4_Cu.g4 (26 objects)
- EXPECTED: Compact pcbway: Compact.d356 (472 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact pcbway: Compact_pcbway_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Compact pcbway gerbcheck: 12 line(s) equal
- OK: Compact_Pro faithful Compact_Pro_faithful_ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro faithful: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro-B_Mask.gbs (267 objects), Compact_Pro-B_Paste.gbp (223 objects), Compact_Pro-B_Silkscreen.gbo (1618 objects), Compact_Pro-F_Mask.gts (81 objects), Compact_Pro-F_Paste.gtp (46 objects), Compact_Pro-F_Silkscreen.gto (643 objects), Compact_Pro-In1_Cu.g1 (34 objects), Compact_Pro-In2_Cu.g2 (143 objects), Compact_Pro-In4_Cu.g4 (22 objects)
- EXPECTED: Compact_Pro faithful: Compact_Pro.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro faithful: Compact_Pro_faithful_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Compact_Pro faithful gerbcheck: 12 line(s) equal
- OK: Compact_Pro jlcpcb Compact_Pro_jlcpcb_ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro jlcpcb: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro-B_Mask.gbs (267 objects), Compact_Pro-B_Paste.gbp (223 objects), Compact_Pro-B_Silkscreen.gbo (1618 objects), Compact_Pro-F_Mask.gts (81 objects), Compact_Pro-F_Paste.gtp (46 objects), Compact_Pro-F_Silkscreen.gto (643 objects), Compact_Pro-In1_Cu.g1 (34 objects), Compact_Pro-In2_Cu.g2 (144 objects)
- EXPECTED: Compact_Pro jlcpcb: Compact_Pro.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro jlcpcb: Compact_Pro_jlcpcb_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: Compact_Pro jlcpcb gerbcheck: photo-blob counts +-1 (summary: 76 MISSING, 42 EXTRA, 0 GERBER (fab fil -> 75 MISSING, 42 EXTRA, 0 GERBER (fab fil): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)
- OK: Compact_Pro pcbway Compact_Pro_pcbway_ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Compact_Pro pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Compact_Pro pcbway: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Compact_Pro-B_Mask.gbs (267 objects), Compact_Pro-B_Paste.gbp (223 objects), Compact_Pro-B_Silkscreen.gbo (1618 objects), Compact_Pro-F_Mask.gts (81 objects), Compact_Pro-F_Paste.gtp (46 objects), Compact_Pro-F_Silkscreen.gto (643 objects), Compact_Pro-In1_Cu.g1 (34 objects), Compact_Pro-In2_Cu.g2 (144 objects), Compact_Pro-In4_Cu.g4 (22 objects)
- EXPECTED: Compact_Pro pcbway: Compact_Pro.d356 (490 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Compact_Pro pcbway: Compact_Pro_pcbway_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Compact_Pro pcbway gerbcheck: 12 line(s) equal
- OK: Nano faithful Nano_faithful_ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Nano faithful: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano-B_Mask.gbs (128 objects), Nano-B_Paste.gbp (98 objects), Nano-B_Silkscreen.gbo (910 objects), Nano-F_Mask.gts (219 objects), Nano-F_Paste.gtp (176 objects), Nano-F_Silkscreen.gto (1071 objects), Nano-In1_Cu.g1 (40 objects), Nano-In4_Cu.g4 (25 objects)
- EXPECTED: Nano faithful: Nano.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Nano faithful: Nano_faithful_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Nano faithful gerbcheck: 12 line(s) equal
- OK: Nano jlcpcb Nano_jlcpcb_ENIG: 7 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: Nano jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano jlcpcb: 9 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano-B_Mask.gbs (128 objects), Nano-B_Paste.gbp (98 objects), Nano-B_Silkscreen.gbo (913 objects), Nano-F_Cu.gtl (956 objects), Nano-F_Mask.gts (219 objects), Nano-F_Paste.gtp (176 objects), Nano-F_Silkscreen.gto (1071 objects), Nano-In1_Cu.g1 (40 objects), Nano-In4_Cu.g4 (25 objects)
- EXPECTED: Nano jlcpcb: Nano.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Nano jlcpcb: Nano_jlcpcb_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Nano jlcpcb gerbcheck: 12 line(s) equal
- OK: Nano pcbway Nano_pcbway_ENIG: 7 files equal after mapping, 4 copper layers equal as rasters (fill)
- EXPECTED: Nano pcbway: 4 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: Nano pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): Nano-B_Mask.gbs (128 objects), Nano-B_Paste.gbp (98 objects), Nano-B_Silkscreen.gbo (913 objects), Nano-F_Mask.gts (219 objects), Nano-F_Paste.gtp (176 objects), Nano-F_Silkscreen.gto (1071 objects), Nano-In1_Cu.g1 (40 objects), Nano-In4_Cu.g4 (25 objects)
- EXPECTED: Nano pcbway: Nano.d356 (484 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: Nano pcbway: Nano_pcbway_ENIG_drawing.pdf (2 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: Nano pcbway gerbcheck: 12 line(s) equal
- OK: S206_full faithful S206_full_faithful_ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_full faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_full faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_full-B_Mask.gbs (86 objects), S206_full-B_Paste.gbp (81 objects), S206_full-B_Silkscreen.gbo (534 objects), S206_full-F_Cu.gtl (141 objects), S206_full-F_Mask.gts (24 objects), S206_full-F_Silkscreen.gto (24 objects), S206_full-In1_Cu.g1 (59 objects), S206_full-In2_Cu.g2 (107 objects)
- EXPECTED: S206_full faithful: S206_full.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_full faithful gerbcheck: 8 line(s) equal
- OK: S206_full jlcpcb S206_full_jlcpcb_ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_full jlcpcb: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_full jlcpcb: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_full-B_Mask.gbs (86 objects), S206_full-B_Paste.gbp (81 objects), S206_full-B_Silkscreen.gbo (534 objects), S206_full-F_Cu.gtl (141 objects), S206_full-F_Mask.gts (24 objects), S206_full-F_Silkscreen.gto (24 objects), S206_full-In1_Cu.g1 (59 objects), S206_full-In2_Cu.g2 (107 objects)
- EXPECTED: S206_full jlcpcb: S206_full.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_full jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_full pcbway S206_full_pcbway_ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_full pcbway: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_full pcbway: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_full-B_Mask.gbs (86 objects), S206_full-B_Paste.gbp (81 objects), S206_full-B_Silkscreen.gbo (534 objects), S206_full-F_Cu.gtl (141 objects), S206_full-F_Mask.gts (24 objects), S206_full-F_Silkscreen.gto (24 objects), S206_full-In1_Cu.g1 (59 objects)
- EXPECTED: S206_full pcbway: S206_full.d356 (175 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S206_full pcbway: S206_full_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S206_full pcbway gerbcheck: 8 line(s) equal
- OK: S206_half faithful S206_half_faithful_ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_half faithful: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_half faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_half-B_Mask.gbs (106 objects), S206_half-B_Paste.gbp (98 objects), S206_half-B_Silkscreen.gbo (854 objects), S206_half-F_Cu.gtl (127 objects), S206_half-F_Mask.gts (23 objects), S206_half-F_Silkscreen.gto (23 objects), S206_half-In1_Cu.g1 (58 objects)
- EXPECTED: S206_half faithful: S206_half.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_half faithful gerbcheck: 8 line(s) equal
- OK: S206_half jlcpcb S206_half_jlcpcb_ENIG: 9 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S206_half jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_half jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_half-B_Mask.gbs (106 objects), S206_half-B_Paste.gbp (98 objects), S206_half-B_Silkscreen.gbo (854 objects), S206_half-F_Cu.gtl (127 objects), S206_half-F_Mask.gts (23 objects), S206_half-F_Silkscreen.gto (23 objects), S206_half-In1_Cu.g1 (58 objects)
- EXPECTED: S206_half jlcpcb: S206_half.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S206_half jlcpcb gerbcheck: 8 line(s) equal
- OK: S206_half pcbway S206_half_pcbway_ENIG: 8 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S206_half pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S206_half pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S206_half-B_Mask.gbs (106 objects), S206_half-B_Paste.gbp (98 objects), S206_half-B_Silkscreen.gbo (854 objects), S206_half-F_Cu.gtl (127 objects), S206_half-F_Mask.gts (23 objects), S206_half-F_Silkscreen.gto (23 objects), S206_half-In1_Cu.g1 (58 objects), S206_half-In2_Cu.g2 (85 objects)
- EXPECTED: S206_half pcbway: S206_half.d356 (178 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S206_half pcbway: S206_half_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S206_half pcbway gerbcheck: 8 line(s) equal
- OK: S304_full faithful S304_full_faithful_ENIG: 9 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_full faithful: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full faithful: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full-B_Mask.gbs (110 objects), S304_full-B_Paste.gbp (85 objects), S304_full-B_Silkscreen.gbo (580 objects), S304_full-F_Mask.gts (29 objects), S304_full-F_Silkscreen.gto (29 objects), S304_full-In1_Cu.g1 (64 objects)
- EXPECTED: S304_full faithful: S304_full.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_full faithful gerbcheck: 8 line(s) equal
- OK: S304_full jlcpcb S304_full_jlcpcb_ENIG: 9 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_full jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full jlcpcb: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full-B_Mask.gbs (112 objects), S304_full-B_Paste.gbp (85 objects), S304_full-B_Silkscreen.gbo (582 objects), S304_full-F_Mask.gts (29 objects), S304_full-F_Silkscreen.gto (29 objects), S304_full-In2_Cu.g2 (77 objects)
- EXPECTED: S304_full jlcpcb: S304_full.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_full jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_full pcbway S304_full_pcbway_ENIG: 8 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_full pcbway: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full pcbway: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full-B_Mask.gbs (112 objects), S304_full-B_Paste.gbp (85 objects), S304_full-B_Silkscreen.gbo (582 objects), S304_full-F_Mask.gts (29 objects), S304_full-F_Silkscreen.gto (29 objects), S304_full-In1_Cu.g1 (65 objects)
- EXPECTED: S304_full pcbway: S304_full.d356 (217 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_full pcbway: S304_full_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_full pcbway gerbcheck: 8 line(s) equal
- OK: S304_full_27 faithful S304_full_27_faithful_ENIG: 8 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_full_27 faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full_27 faithful: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full_27-B_Mask.gbs (82 objects), S304_full_27-B_Paste.gbp (74 objects), S304_full_27-B_Silkscreen.gbo (482 objects), S304_full_27-F_Mask.gts (32 objects), S304_full_27-F_Silkscreen.gto (32 objects), S304_full_27-In1_Cu.g1 (57 objects), S304_full_27-In2_Cu.g2 (60 objects)
- EXPECTED: S304_full_27 faithful: S304_full_27.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_full_27 faithful: S304_full_27_faithful_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- UNEXPECTED: S304_full_27 faithful: S304_full_27-B_Cu.gbl: 43 px differ beyond the edge pixels (228 with them)
- OK: S304_full_27 faithful gerbcheck: 8 line(s) equal
- OK: S304_full_27 jlcpcb S304_full_27_jlcpcb_ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_full_27 jlcpcb: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full_27 jlcpcb: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full_27-B_Mask.gbs (82 objects), S304_full_27-B_Paste.gbp (74 objects), S304_full_27-B_Silkscreen.gbo (482 objects), S304_full_27-F_Cu.gtl (215 objects), S304_full_27-F_Mask.gts (32 objects), S304_full_27-F_Silkscreen.gto (32 objects), S304_full_27-In2_Cu.g2 (60 objects)
- EXPECTED: S304_full_27 jlcpcb: S304_full_27.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_full_27 jlcpcb: S304_full_27_jlcpcb_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_full_27 jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_full_27 pcbway S304_full_27_pcbway_ENIG: 8 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_full_27 pcbway: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_full_27 pcbway: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_full_27-B_Mask.gbs (82 objects), S304_full_27-B_Paste.gbp (74 objects), S304_full_27-B_Silkscreen.gbo (482 objects), S304_full_27-F_Cu.gtl (218 objects), S304_full_27-F_Mask.gts (32 objects), S304_full_27-F_Silkscreen.gto (32 objects), S304_full_27-In1_Cu.g1 (57 objects), S304_full_27-In2_Cu.g2 (60 objects)
- EXPECTED: S304_full_27 pcbway: S304_full_27.d356 (186 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_full_27 pcbway: S304_full_27_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- OK: S304_full_27 pcbway gerbcheck: 8 line(s) equal
- OK: S304_half faithful S304_half_faithful_ENIG: 9 files equal after mapping, 1 copper layers equal as rasters (fill)
- EXPECTED: S304_half faithful: 1 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_half faithful: 8 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_half-B_Mask.gbs (116 objects), S304_half-B_Paste.gbp (108 objects), S304_half-B_Silkscreen.gbo (761 objects), S304_half-F_Cu.gtl (180 objects), S304_half-F_Mask.gts (28 objects), S304_half-F_Silkscreen.gto (28 objects), S304_half-In1_Cu.g1 (63 objects), S304_half-In2_Cu.g2 (131 objects)
- EXPECTED: S304_half faithful: S304_half.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_half faithful gerbcheck: 8 line(s) equal
- OK: S304_half jlcpcb S304_half_jlcpcb_ENIG: 9 files equal after mapping, 3 copper layers equal as rasters (fill)
- EXPECTED: S304_half jlcpcb: 3 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_half jlcpcb: 6 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_half-B_Mask.gbs (120 objects), S304_half-B_Paste.gbp (108 objects), S304_half-B_Silkscreen.gbo (765 objects), S304_half-F_Mask.gts (28 objects), S304_half-F_Silkscreen.gto (28 objects), S304_half-In1_Cu.g1 (63 objects)
- EXPECTED: S304_half jlcpcb: S304_half.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- OK: S304_half jlcpcb gerbcheck: 8 line(s) equal
- OK: S304_half pcbway S304_half_pcbway_ENIG: 8 files equal after mapping, 2 copper layers equal as rasters (fill)
- EXPECTED: S304_half pcbway: 2 copper Gerbers differ as text only in kicad-cli's fill (equal at 5 um after one edge pixel)
- EXPECTED: S304_half pcbway: 7 Gerbers hold the same objects (aperture by definition, attributes, polarity, coordinates) in another order / aperture numbering: KiCad saves the footprints in UUID order and draw.py's footprint UUIDs are new on every build (review rv-rn F3): S304_half-B_Mask.gbs (120 objects), S304_half-B_Paste.gbp (108 objects), S304_half-B_Silkscreen.gbo (765 objects), S304_half-F_Cu.gtl (180 objects), S304_half-F_Mask.gts (28 objects), S304_half-F_Silkscreen.gto (28 objects), S304_half-In1_Cu.g1 (63 objects)
- EXPECTED: S304_half pcbway: S304_half.d356 (222 lines): the same IPC-D-356 records in another order (footprint order, review rv-rn F3)
- EXPECTED: S304_half pcbway: S304_half_pcbway_ENIG_drawing.pdf (0 word hunks): the same words in the same order once board letters read as their new names (pdftotext -raw); the longer names re-flow the wrapped notes (review rv-rn F5)
- EXPECTED: S304_half pcbway gerbcheck: photo-blob counts +-1 (summary: 51 MISSING, 796 EXTRA, 0 GERBER (fab fi -> 51 MISSING, 797 EXTRA, 0 GERBER (fab fi): blobs at zonecheck's 4 mil^2 threshold, kicad-cli fill noise; the set's copper Gerbers equal at 5 um (review rv-rn F4)

## V10

- OK: Mosaic: review page, 5 sheet(s)
- OK: Compact: review page, 5 sheet(s)
- OK: Compact_Pro: review page, 5 sheet(s)
- OK: Nano: review page, 5 sheet(s)
- OK: S206_full: review page, 4 sheet(s)
- OK: S206_half: review page, 5 sheet(s)
- OK: S304_full: review page, 4 sheet(s)
- OK: S304_full_27: review page, 3 sheet(s)
- OK: S304_half: review page, 5 sheet(s)
- OK: S206_full_Mosaic: review page, 10 sheet(s)
- OK: S206_half_Mosaic: review page, 11 sheet(s)
- OK: S304_full_Mosaic: review page, 10 sheet(s)
- OK: S304_full_27_Nano: review page, 9 sheet(s)
- OK: S304_half_Mosaic: review page, 11 sheet(s)

