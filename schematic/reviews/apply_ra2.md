# Apply ra2: the family renames on boards B and C, copper unchanged

Agent ra2, 2026-12-04. Maps: `schematic/rename/B_nets.yaml` + `B_parts.yaml`, `C_nets.yaml` + `C_parts.yaml`.
Only `B/decisions/` and `C/decisions/` were edited, all through `tools/rename.py` (no hand edits). Builds were private
(`work/<B>/drafts/ra_*`); logs, diffs and the field check script in `work/schematic/ra2/`. Nothing committed.

## Result

| Board | Nets renamed | Part lines changed | Values changed (tool's count) | Files touched | samecopper (base / jlcpcb / pcbway) | DRC before -> after (all three builds) |
|---|---|---|---|---|---|---|
| B | 8 (59 lines) | 92 of 92 parts | 235 on 151 lines | 23 | IDENTICAL / IDENTICAL / IDENTICAL | 0 violations, 0 unconnected (5 / 6 / 5 excluded as decided) -> the same |
| C | 5 (26 lines) | 80 of 80 parts | 191 on 106 lines | 14 | IDENTICAL / IDENTICAL / IDENTICAL | 0 violations, 0 unconnected (3 / 3 / 3 excluded) -> the same |

- Dry run = apply: the applied diff is byte-identical to the dry run's diff on both boards.
- Dry run report: no unknown name, no refusal, no merge, no free text (fab notes / footprint descriptions) naming an
  old name, no reported condition literal or wildcard. Nothing needed a hand edit.
- rename.py's reload: nets, refs and part fields as planned; decision problems 0 before, 0 after (both boards).
- draw.py: 0 `PROBLEM` lines in all 12 builds; readback "plan vs board" check 0 differences in all 12 builds
  (largest position difference 0.000028 mil on B, 0.000027 mil on C).
- samecopper: every item kind identical (edges, footprints, graphics, labels, pads, tracks, vias, zones); fills within
  0.005 mm (largest edge distance 0.076 / 0.075 / 0.076 mil on B, 0.081 / 0.161 / 0.081 mil on C); DRC markers
  identical (types, counts, places). The inner-via-pad readback note did not show up: no rebuild needed.
- "Not geometry": all 92 (B) / 80 (C) footprints listed with their value / field changes, as planned.

## What changed

| | B | C |
|---|---|---|
| Net renames | SHUTTER_A -> FLAG+, SHUTTER_B -> FLAG-, VIN_LDO -> VIN_A, CAM_CTRL -> CAM_ARESET_N, CAM_FRAME -> CAM_SCT_NSS, CAM_DATA0 -> CAM_MISO, CAM_DATA1 -> CAM_MOSI, CAM_PCLK -> CAM_SCLK | SHUTTER_A -> FLAG+, SHUTTER_B -> FLAG-, VIN_LDO -> VIN_A, U0_TXD -> P2_0, U0_RXD -> P2_1 |
| Where (nets) | nets.yaml 8, tracks 35 lines (7 files), vias 13 lines (3 files), rules/step8.yaml 1 condition (2 literals), variants jlcpcb / pcbway zones 1 condition each | nets.yaml 5, tracks 14 lines (5 files), vias 3 lines (2 files), variants jlcpcb / pcbway zones 2 conditions each |
| Part fields | value 48, mpn added 3 (R3, C14, C7), mpn removed 2 (Q1, U5), manufacturer 17, datasheet 14, description 92 | value 48, mpn added 3 (R3, C2, C14), manufacturer 19, datasheet 15, description 80 |
| Files | nets.yaml, parts/ 9 files, rules/step8.yaml, tracks/ 7, vias/ 3, variants/ 2 | nets.yaml, parts/ 4 files, tracks/ 5, vias/ 2, variants/ 2 |

Old names checked afterwards: none left in any decision value; they remain only in notes / comments (history).

## Part fields on the footprints (after-builds; readback and the saved board file agree)

| Board | Ref | Value | MPN | Manufacturer | Datasheet | Description | Shown |
|---|---|---|---|---|---|---|---|
| B | C7 | 2.2uF | GRM155R61A225KE95D | Murata | (empty) | Capacitor 2.2 uF 10 V X5R 10% 0402 | none (hidden) |
| B | U4 | TPS62590 | TPS62590DRV | Texas Instruments | ti.com tps62590.pdf | Step-down converter 1 A 2.25 MHz, WSON-6 ... | none |
| B | U5 | S25FL032P | (no field: removed as planned) | Spansion | infineon s25fl032p pdf | SPI NOR flash 32 Mbit 3 V, USON-8 ... | none |
| C | R3 | 10k | EXB-18V103JX | Panasonic | lcsc C178752 pdf | Resistor array 4 x 10k 5% isolated ... | none |
| C | U5 | W25Q32JV | W25Q32JVZPIQ | Winbond | winbond W25Q32JV pdf | SPI NOR flash 32 Mbit 3 V, WSON-8 6 x 5 mm | none |

The variant builds carry the same fields (checked: B jlcpcb C7, C pcbway R3).

## Odd / for the orchestrator

- Notes and comments that still name old nets (left as history by design): B 36 (exclusions 1, footprints 1, joins 5,
  parts 1, rules 1, tracks 3, variants 14, vias 2, zones 8), C 40 (nets.yaml 2, parts 1, rules 1, rules.yaml 1,
  variants 30, zones 5). Two are visible outside the files: B's exclusion EXB04 note "VCW025 (CAM_FRAME, ...)" is
  printed in every DRC summary (the exclusion still matches: DRC identical); B's nets.yaml header comment still
  calls CAM_CTRL "open for the user" (settled by SC0a q4 a). A person may want to refresh these two texts.
- C's nets.yaml notes on P2_0 / P2_1 say "A's / D's name for ball G10 (P2_0)" (written for the old U0_TXD name);
  still true, just reads oddly now.
- git warns "LF will be replaced by CRLF" for 13 touched files: those files were already LF in the working copy
  (rename.py reads and writes with `newline=""`, line ends kept; the diff is 257 lines in, 257 out, only the planned
  lines). Not caused by this run.
- Map content, not tool problems (for nc if wanted): B Q1 keeps value `MMBT3906` with its mpn removed; C L7 gets
  manufacturer TDK without a datasheet.

## Summary

- Applied B (8 nets, 92 parts) and C (5 nets, 80 parts) with `tools/rename.py`; dry run had nothing unplaced.
- 12 private builds (before / after x base / jlcpcb / pcbway x B / C): 0 problems, readback 0 differences, DRC 0 / 0
  with the decided exclusions, unchanged.
- samecopper: all six pairs IDENTICAL (geometry and DRC).
- Fields MPN / Manufacturer / Datasheet / Description present and hidden on the footprints.
- Files written: 23 in `B/decisions/`, 14 in `C/decisions/`, this report. Open: only the stale texts above.
