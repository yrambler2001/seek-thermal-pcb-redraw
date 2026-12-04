# Phase 3, drafter ya: the Connector sheet of the five sensor boards and the template `p3_plug`

Date 2026-12-04. Sheets: `<B>/decisions/schematic/sheets/connector.yaml` (S206_full, S206_half, S304_full, S304_half,
S304_full_27); template `schematic_common/templates/p3_plug.yaml` (new, owned by ya). Private copies and builds:
`work/schematic/ya/<B>_sch/`, `work/<B>/schematic/ya_<B>/`. No template of A-D touched (B / C not affected).

## The template `p3_plug`

Two frames, placed at [2300, 2400] on every board (P3's origin):

| Frame (page mil) | Content |
|---|---|
| "Board-to-board plug: main board J3 -> sensor board (P3)", [800, 1000] 4200 x 3200 | P3 (`Conn_02x12_Odd_Even_MountingPin`, pin 1 at the top), every pin on a 200 mil stub: signals to a global label (one column per side), supply pins to power symbols: P3.2 GND on a hook up over the connector (as A's J3.2), P3.24 GND on its stub, MP GND on a stub down, P3.22 VIN_A on a stub past the right label column (pointing up, clear of the FLAG labels and the intersheet references), P3.7 GND past the left label column (as A's J3.17). P3's Reference / Value / order code centred above it. Mating note on the last line. |
| "Shutter coil terminals: FLAG+ / FLAG- -> TH2 / TH1", [5300, 1000] 3300 x 1200 | FLAG+ / FLAG- global labels (the pair of P3's labels on the same sheet) -> TH2 / TH1 (`Conn_01x01`); note "Off board: shutter coil between TH1 and TH2, driven by the main board". |

- Ids: each signal pin's stub and label share `p<n>` (omitted together); `gnd2` (P3.2 hook), `gnd7` (P3.7 GND),
  `note_mate`, `note_coil`. Board notes go one line above the mating note (local [-1300, 1400]).
- P3 numbers the bus the other way round from J3 (even n <-> J3 26 - n, odd n <-> J3 24 - n): the rows read as A's /
  D's J3 turned over (odd side PCLK, RW, FRAME, 7, DATA0-7; even side GND, MOSI, SCLK, MCLK, SCT_NSS, FPA_EN, MISO,
  ARESET_N, FLAG-, FLAG+, VIN_A, GND), the same groups as J3.
- Label shapes as seen from the sensor board: MOSI / SCLK / MCLK / SCT_NSS / FPA_EN / ARESET_N / FLAG+ / FLAG- input,
  MISO / PCLK / RW / FRAME output, DATA0-7 bidirectional, P3_7 passive.
- The P3 frame's width is set by the mating note (3750 mil); right of VIN_A it keeps room for the intersheet
  references (checked in a preview with yp's / yf's sheets: `[4,5]` after ARESET_N on S206_half clears VIN_A) and
  S304_full's GND comb.

## Per board

| Board | Template placement | Own items |
|---|---|---|
| S304_half | identity (refs P3, TH1, TH2) | - (every pin used, P3.7 on GND) |
| S206_half | omit `[gnd7]` | P3.7 stub + global label `P3_7`; note "Not used on this board: odd pins P3.1 - P3.23 (PCLK, RW, FRAME, P3_7, DATA0-7), open" |
| S206_full | omit `[gnd7]` | as S206_half; frame "FPC connector, not fitted: cable -> P3's lines (J1)" [5300, 2500] 3300 x 2400: J1 (`Conn_01x12_MountingPin`, DNP, `mirror: y` so its pins face right as P3's source side), J1.1 GND hook, J1.2 VIN_A past the labels, J1.3-11 global labels (the P3 names), J1.12 GND, MP no-connect (no net), texts left of the body; note "Not fitted: J1, a 12-way FPC footprint on P3's lines (a cable option)" |
| S304_full | omit `[p4, p6, p10, p14, gnd2]` | GND comb: P3.2 / 4 / 6 / 10 / 14 to a bus at x 4000 (past the right labels), GND at its lower end; note "As built: P3.4 / 6 / 10 / 14 (MOSI, SCLK, SCT_NSS, MISO on A's J3) tied to GND"; frame "Test points: P3 lines (TP1-TP18)" [5300, 2500] 3300 x 3000: each TP on a 200 mil stub at its net's global label (VIN_A / GND: power symbols), circle right, Value hidden; left column the bus in P3's order (TP4 PCLK, TP7 RW, TP5 FRAME, TP9-TP13 DATA0-4, TP16 DATA5, TP15 DATA6, TP14 DATA7), right column TP6 VIN_A, TP3 MCLK, TP1 FPA_EN, TP8 ARESET_N, TP17 FLAG-, TP2 FLAG+, TP18 GND; note "As built: TP18 is a round opening in the GND pour" |
| S304_full_27 | nets `{VIN_A: "+2V8"}`, omit `[note_mate]` | note "Not used on this board: P3.4 / 6 / 10 / 12 / 14 (MOSI, SCLK, SCT_NSS, FPA_EN, MISO), open" (their stubs / labels kept); own mating note naming D's J3; frame "ERC power flags" [700, 6100] 1600 x 1200 (the page's bottom-left, as on the Power sheets; fix round rv10-7): +2V8 (symbol up, flag below) at x 1100, GND (flag up, symbol below) at x 1800, style 4.5 |

PWR_FLAGs: only S304_full_27's +2V8 / GND (no Power sheet there). GND / VIN_A of the other four are flagged on yp's
Power sheet (seen in an integration preview: no power_pin_not_driven left on the Connector sheet).

## Checks (private builds `--work ya_<B>`, only the Connector sheet drawn)

| Board | sch.py | Lint | Netlist (my parts) | Parity (my parts) | ERC on the Connector sheet |
|---|---|---|---|---|---|
| S206_full | 0 errors; warnings only "not placed" / empty sheets | 0 | P3, TH1, TH2, J1: 40 pads, every one on its PCB net, 0 split / 0 joined; J1.MP no net (no-connect) | nothing wrong (only the other sheets' parts missing) | isolated_pin_label on the 12 odd-row nets (accepted, below); GND / VIN_A not driven (flagged on Power) |
| S206_half | 0 errors | 0 | P3, TH1, TH2: 27 pads OK, 0 split / joined | nothing wrong | as S206_full |
| S304_full | 0 errors | 0 | P3, TH1, TH2, TP1-TP18: 45 pads OK, 0 split / joined | nothing wrong | none after integration (GND / VIN_A flagged on Power) |
| S304_half | 0 errors | 0 | P3, TH1, TH2: 27 pads OK, 0 split / joined | nothing wrong | none after integration |
| S304_full_27 | 0 errors | 0 | P3, TH1, TH2: 27 pads OK, 0 split / joined | nothing wrong | isolated_pin_label on the 5 unused even pins (accepted, below); +2V8 / GND flagged here |

Integration preview with the sheets now in `<B>/decisions/` (`--work ya_int_<B>`; Sensor sheets not there yet): 0
tool errors, lint 0, no Connector-sheet ERC item other than labels whose other end is on a missing sheet.

### Lines for `erc_accepted.yaml` (the one-pad nets named after the connector table, the user's SC0a 5a)

S206_full and S206_half (12 each):

```yaml
- {type: isolated_pin_label, where: "Global Label 'PCLK'", note: "P3.1 open on this board (the 304 camera bus): label for the pair join with A's J3"}
- {type: isolated_pin_label, where: "Global Label 'RW'", note: "P3.3 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'FRAME'", note: "P3.5 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'P3_7'", note: "P3.7 open on this board (the table's GND pin), table name kept (SC0a 5a)"}
- {type: isolated_pin_label, where: "Global Label 'DATA0'", note: "P3.9 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA1'", note: "P3.11 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA2'", note: "P3.13 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA3'", note: "P3.15 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA4'", note: "P3.17 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA5'", note: "P3.19 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA6'", note: "P3.21 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'DATA7'", note: "P3.23 open on this board: label for the pair join"}
```

S304_full_27 (5):

```yaml
- {type: isolated_pin_label, where: "Global Label 'MOSI'", note: "P3.4 open on this board (the die's SPI unused): label for the pair join with D's J3"}
- {type: isolated_pin_label, where: "Global Label 'SCLK'", note: "P3.6 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'SCT_NSS'", note: "P3.10 open on this board: label for the pair join"}
- {type: isolated_pin_label, where: "Global Label 'FPA_EN'", note: "P3.12 open on this board (no LDO; D's J3.14 has no net)"}
- {type: isolated_pin_label, where: "Global Label 'MISO'", note: "P3.14 open on this board: label for the pair join"}
```

S304_full, S304_half: none from this sheet.

## Rules bent, and why

- **Test points (S304_full)**: the brief said "each on a short stub at its net's label". P3's rows are 100 mil apart, so
  a TP (160 mil tall) cannot hang on P3's own stubs without crossing the next row; each TP sits on a 200 mil stub at
  its own global label of that net in a test-point frame (the usual production drawing; the same net names, so they
  join P3 by name on the sheet).
- **Long supply stubs** (P3.22 VIN_A 900 mil, P3.7 GND 1000 mil, S304_full's comb 1400 mil): a power symbol cannot sit
  between 100 mil rows (style 2.2: supplies up, ground down); the stubs pass 50 mil clear of the label boxes, as A's
  J3.17 does.
- **FLAG+ / FLAG- twice on one sheet** (P3 and the TH block): a label pair between two blocks (style 1.4 / 5.1); a
  straight wire would put P3's global label on a wire's middle.
- **MP stub at x 50** (off the 100 mil grid): forced by the symbol's MP pin (style 2.3 allows it).

## Notes for the orchestrator (pairs)

- Mated pins whose nets differ by design, which the pair tool will list as "not joined": the 206 boards' P3.7 (`P3_7`)
  <-> A's J3.17 GND; S304_full's P3.4 / 6 / 10 / 14 (GND) <-> A's MOSI / SCLK / SCT_NSS / MISO (as built, S2 7a);
  S304_full_27's P3.12 (`FPA_EN`) <-> D's J3.14 (no net on D).
- `schematic.yaml` / `symbols.yaml`: no change needed.

## Questions for the user

None new from the Connector sheets (the open pins, the grounded SPI positions on S304_full and J1 not fitted are the
answered S2 / SC0a facts, drawn with their notes).

## Fix round (review rv10, 2026-12-04)

| Item | Change | Check |
|---|---|---|
| rv10-7 | S304_full_27 Connector: the "ERC power flags" frame moved from under P3's frame ([800, 4500] 1500 x 1200) to the page's bottom-left as on the Power sheets: [700, 6100] 1600 x 1200, +2V8 / GND wires at x 1100 / 1800 (y 6700-6900); clear of the title block (right edge x 2300) | whole board from `S304_full_27/decisions` (`--work ya_S304_full_27_fix`): sch.py 0 errors / 0 warnings; netlist 38 / 38 same pads, 0 split, 0 joined; lint 0; ERC 5 items, all 5 accepted, 0 left; parity only net names (the 13a sync); page `work/schematic/ya/S304_full_27_fix-2.png` |

## Pictures

`work/schematic/ya/<B>_ya-2.png` (page 2 of each private build, 150 dpi; `<B>_ya.pdf`); the preview with refs:
`work/schematic/ya/prev/S206_half_prev-2.png`.
