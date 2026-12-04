# Apply ra1: family renames on boards A and D (nets + part fields), copper proven unchanged

Agent ra1, 2026-12-04. Maps used as given (final): `schematic/rename/A_nets.yaml`, `A_parts.yaml`, `D_nets.yaml`,
`D_parts.yaml`. Only `A/decisions/` and `D/decisions/` were changed, all through `tools/rename.py` (no hand edits).
Builds private only (`work/<B>/drafts/ra_*`), nothing in `out/`, no commit.

## Result

| Board | Nets renamed | Net values (lines) | Part lines changed | Files touched | Dry run vs apply | Decision problems before / after |
|---|---|---|---|---|---|---|
| A | 24 of 24 | 157 (157) in 19 files | 49 of 49 (`parts.yaml`) | 20 | diffs identical (byte for byte) | 0 / 0 |
| D | 23 of 23 | 186 (186) in 22 files | 54 of 54 (`parts/top.yaml`, `parts/bottom.yaml`) | 24 | diffs identical (byte for byte) | 0 / 0 |

Totals per rename.py: A 286 values on 206 lines in 20 files; D 315 values on 240 lines in 24 files. Reload after
writing: nets, refs and part fields as planned on both boards.

Dry runs: no refused, unknown or ambiguous line on either board; no free text (fab notes, footprint descriptions)
mentioning an old name; nothing needed outside the tool. Notes / sources that mention an old name stay as history
(A: 51, D: 195 notes, e.g. D's exclusion notes "between the J3_12 and J3_7 traces"). A separate check
(`work/schematic/ra1/oldnames.py`) finds 0 lines in either board's decisions that still hold an old net name outside
notes / comments.

Files touched:
- A: `nets.yaml`, `parts.yaml`, `rules.yaml`, `tracks/` (B.Cu middle / north / se / sw; F.Cu bga_e / bga_w / e / nw /
  s; In2.Cu all; In3.Cu all), `variants/jlcpcb.yaml`, `variants/pcbway.yaml` (rule conditions VIN_LDO, J3_8),
  `vias/lower.yaml`, `vias/upper.yaml`, `zones/bcu.yaml`, `zones/planes.yaml`.
- D: `nets.yaml`, `parts/top.yaml`, `parts/bottom.yaml`, `rules/bcu.yaml`, `rules/fcu.yaml`, `tracks/` (B.Cu mid /
  north / south / west; F.Cu bga_e / bga_w / mid / ne; In2.Cu all; In3.Cu all), `variants/jlcpcb.yaml`,
  `variants/pcbway.yaml` (rule conditions), `vias/lower.yaml`, `vias/upper.yaml`, `zones/` (bcu, fcu, in2, in3,
  planes).

## Same copper (samecopper.py, before vs after, BEFORE through the net map)

| Build pair | Geometry | Fills (largest edge distance) | DRC before / after | Verdict |
|---|---|---|---|---|
| A `ra_before` / `ra_after` | pads 269, tracks 735, vias 151, zones 347, graphics, courtyards, outline, labels, footprints: identical | 0.0033 mm | 0 viol., 0 unconn., 2 excluded / same, same places | IDENTICAL |
| A jlcpcb `ra_before_jlcpcb` / `ra_after_jlcpcb` | same counts, identical | 0.0023 mm | same as above / same | IDENTICAL |
| A pcbway `ra_before_pcbway` / `ra_after_pcbway` | same counts, identical | 0.0034 mm | same as above / same | IDENTICAL |
| D `ra_before` / `ra_after` | pads 312, tracks 923, vias 153, zones 433, graphics, outline, labels, footprints: identical | 0.0019 mm | 0 viol., 0 unconn., 12 excluded / same, same places | IDENTICAL |
| D jlcpcb | pads 312, tracks 925, vias 153, zones 433: identical | 0.0019 mm | same / same | IDENTICAL |
| D pcbway | same as jlcpcb, identical | 0.0019 mm | same / same | IDENTICAL |

All six samecopper runs exit 0; the only differences listed are "not geometry": A 49, D 54 footprints' value /
fields (as planned). The known via-flashing note did not appear; no rebuild needed.

## Build checks

| Build | Readback plan vs board | DRC | Part fields (all parts, readback vs decisions) |
|---|---|---|---|
| A before (3) | 0 differences | 0 / 0 (2 excluded) | - |
| A after, jlcpcb, pcbway | 0 differences each | 0 / 0 (2 excluded) each | 49 parts, 0 differences each; none shown |
| D before (3) | 0 differences | 0 / 0 (12 excluded) | - |
| D after, jlcpcb, pcbway | 0 differences each | 0 / 0 (12 excluded) each | 54 parts, 0 differences each; none shown |

Fields on the board file (`work/<B>/drafts/ra_after/<B>.kicad_pcb`, property lines), spot checks:
- A U2: Value `LPC4330`, MPN `LPC4330FET100,551`, Manufacturer `NXP`, Datasheet the NXP URL, Description "MCU Arm
  Cortex-M4 + M0, ...". A C2: Value `2.2uF`, MPN `GRM155R61A225KE95D`, Manufacturer `Murata`, Description set,
  Datasheet "" (none in the map). A L5: Value `120R@100MHz`, MPN `BK20104M121-T`, Taiyo Yuden, URL, Description.
- D U7: Value `FSUSB42`, MPN `FSUSB42UMX`, `onsemi`, URL, Description. D C2 (A's common part, 9b): Value `2.2uF`, MPN
  `GRM155R61A225KE95D`, Murata. D FB3: MPN `MMZ1005Y601CT000` (the "TDK " prefix moved to Manufacturer). D J3:
  Value `DF40C(2.0)-24DS-0.4V`, MPN same, Hirose, URL, Description.

`tools/decisions.py`-level problems (draw.py's PROBLEM lines): 0 in all twelve builds (before and after).

## Odd points (none blocking)

- J3's Value on A and D is the order code `DF40C(2.0)-24DS-0.4V`, equal to its MPN (A had it already, D now too), as
  the parts maps say; other parts carry a generic value. Not a copper matter; noted for the schematic stage's value
  convention.
- `git` warns "LF will be replaced by CRLF" for the touched files: only the line-ending setting of the checkout; the
  diffs change exactly the planned lines (A 206, D 240), no whole-file line-ending change.

Material (git-ignored): `work/schematic/ra1/` (logs `log_*.txt`, dry / apply outputs and diffs `A_*`, `D_*`,
samecopper outputs `same_*.txt`, `fieldcheck.py`, `oldnames.py`); builds `work/A/drafts/ra_*`, `work/D/drafts/ra_*`.

## Summary

- A and D renamed with the final maps through rename.py: A 24 nets / 157 values + 49 part lines in 20 files; D 23
  nets / 186 values + 54 part lines in 24 files; apply = dry run; no refusals, unknowns or free texts.
- samecopper: IDENTICAL for all six pairs (A, D x faithful / jlcpcb / pcbway); fills within 0.0034 mm; DRC identical
  (A 0 / 0 with 2 excluded, D 0 / 0 with 12 excluded).
- Readback plan-vs-board 0 differences on every build; part fields on the footprints match the decisions for every
  part; decision problems 0.
- Files written: `A/decisions/**` (20), `D/decisions/**` (24), this report. Open problems: none.
