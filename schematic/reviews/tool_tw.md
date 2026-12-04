# The schematic writer `tools/sch.py` (agent tw, 2026-12-04)

Phase 0 wave 1. The writer draws a board's KiCad 10 schematic exactly as its decision files say; agents decide
every element, the tool never moves anything. Format reference for drafters: `DRAFTING.md` "Schematic decision
files" (appended). Tests ran only in `work/` (git-ignored); nothing in `out/` or any board's decisions was written
(the one new decision folder is the tool test `selftest/decisions/schematic/`).

## Files

| File | What |
|---|---|
| `tools/sch.py` | the writer: family library from YAML, stock symbol copies, sheets, wires, labels, power, flags, no-connects, texts, frames, templates, hierarchy, fields, checks; `--pins`, `--names`, `--pair`, `--lib --gallery` (about 2000 lines) |
| `tools/sch_ids.py` | deterministic UUIDs and `footprint_link(board, ref)` for the PCB build (yaml + standard library only) |
| `tools/sexpr.py` | S-expression reader / writer (from the probe's `sp_sexpr.py`) |
| `DRAFTING.md` | new section "Schematic decision files" (the format, refusals, net-name rules, commands) |
| `selftest/decisions/schematic/` | tool test: a 2-sheet schematic of the fake selftest board (every item kind) |
| `work/schematic/tw/` | test decisions (`A_sch/`, `A_bad/`, `A_pair/`, `S304_half_sch/`, `orient_sch/`, `C_dnp/`), test symbols (`symbols/TW_*.yaml`), a test template (`templates/tw_buck.yaml`), `check.py` (ERC / netlist / parity / PNG), `exp_names.py` (the net-name experiments) |

## Usage

```
tools/sch.py <B> --work <id>                draw into work/<B>/schematic/<id>/ (with a copy of out/<B>'s PCB project)
tools/sch.py <B> --work <id> --pins U4,R19  every placed pin: sheet, unit, name, [x, y] mil, direction, PCB net
tools/sch.py --names <B> --work <id>        KiCad's net name of every PCB net -> net_names.yaml (PCB name -> KiCad name)
tools/sch.py --pair S304_half+A             combined pair project in work/pairs/S304_half_A/ (--publish: out/pairs/)
tools/sch.py --lib [--gallery] [--out DIR]  check the family symbols; --gallery: all units on one sheet + PDF
tools/sch.py <B>                            orchestrator only: writes out/<B>/<B>.kicad_sch (+ sub-sheets),
                                            family.kicad_sym, sym-lib-table next to the PCB
```
Test options: `--sch-dir DIR` (decisions from another folder), `--symbol-dir DIR`, `--template-dir DIR`,
`--sch-dirs B=DIR ...` (pairs), `--force` (write a `--work` build despite errors, to look at them).
A board's build takes about 5 s (most of it copying the PCB project and loading the PCB decisions).

## Format summary (full reference: DRAFTING.md)

| File | Content |
|---|---|
| `schematic_common/symbols/<Name>.yaml` | the common contract (mm): units, pins per side, gaps, stacked pins, types; -> library `family` |
| `schematic_common/templates/<name>.yaml` | a sheet's keys in local coordinates, generic refs `T_*`, `uses:` (the symbol per ref) |
| `<B>/decisions/schematic/schematic.yaml` | title block (title, original's name / rev / date, date, rev, comments), root paper, sub-sheets (`id, name, parent, page, paper, at, size, pins`) |
| `<B>/decisions/schematic/symbols.yaml` | `{ref | refs, symbol}`: `family:<Name>`, a stock lib_id, or `none` (board-only) |
| `<B>/decisions/schematic/sheets/<id>.yaml` | `symbols` (ref, unit, at, rot, mirror, fields / show / hide / field_at), `wires` (polylines of `[x, y]` / `REF.PIN`), `labels` (global / local / hier), `power`, `flags` (PWR_FLAG), `nc`, `texts`, `frames`, `templates` (template, at, refs, nets, omit) |

Units on sheets: **mil**, page origin top-left, y down, 50 mil grid (the project's "mil in decision files"
convention; agents write 3000 instead of 76.2). Part fields come from the PCB decisions (`value`, `mpn`,
`manufacturer`, `datasheet`, `description`, `dnp`); the footprint ID from the built PCB.

## KiCad 10 facts found (beyond probe.md)

| # | Fact | How found |
|---|---|---|
| 1 | **Footprint link path has no root uuid**: `/<sheet symbol uuid>/.../<symbol uuid>` (root symbols: `/<symbol uuid>`), `sheetname` `/` or `/Name/`, `sheetfile` the sheet's file. The brief's form with the root uuid is wrong; `sch_ids.footprint_link` returns KiCad's form. | KiCad 10 demo `complex_hierarchy` (.kicad_pcb vs .kicad_sch) |
| 2 | **Multi-unit symbol on several sheets**: KiCad links the footprint to the unit on the first sheet in page order (root first); the netlist lists only that sheet's unit uuids. Test: U1 unit 2 on the root, unit 1 on a sub-sheet -> `sheetpath /`, tstamps = unit 2. `footprint_link` follows this rule. | netlist export, A test |
| 3 | **Symbol transform = turn (counter-clockwise), then mirror on screen**. The probe's mirror-then-turn put pins of 90 / 270 + mirror parts on the wrong side. | 36 / 36 pin labels on the right pins over all 12 rot / mirror pairs (netlist) |
| 4 | **Field text on turned symbols**: horizontal text needs the stored angle 90 on rot 90 / 270; a "left" justification shows flipped on rot 90 / 180, and once more with mirror y. | orientation test page, rendered |
| 5 | **KiCad 10 stacked pins**: one pin numbered `[6,7]` covers pads 6 and 7; the netlist lists both (`GND_6`, `GND_7`), parity is clean, no hidden extra pins needed. The generator writes stacked pins this way. Long lists render as a bracketed column beside the pin. | A test (U4), parity |
| 6 | `unit_name` in a library unit changes the shown reference to `U1PWR` instead of `U1B`: not used; the unit name is a text in the body's top-left corner. | render |
| 7 | A pin name `~` is drawn literally when pin names are shown: the generator writes no name, and hides pin names of a symbol that has none. | render |
| 8 | An unlabelled net is named after a pin's **name** when it has one: `Net-(U4-FB)`; unnamed pins: `Net-(C60-Pad1)`. | netlist |
| 9 | A symbol with an empty Value: KiCad's netlist uses the reference instead, so parity flags a footprint whose Value is empty (selftest R3). All nine boards give every part a value. | selftest parity |
| 10 | KiCad's stroke font: 1.19 mm per character (A-Z, 0-9) at 1.27 mm; used to size symbol bodies and estimate text. | SVG export of a test text |
| 11 | Hidden `power_in` pins join a global net named after the pin: the tool refuses such symbols for parts. | KiCad convention (ERC) |
| 12 | `kicad-cli sym export svg family.kicad_sym` loads and renders the generated library (all units): the library is valid KiCad 10. | gallery |
| 13 | KiCad 10 project files can hold `schematic.top_level_sheets` (several top-level sheets); not needed: a `.kicad_pro` without a schematic section works. | demo project |

## Net names (KiCad 10.0.8, tested with `work/schematic/tw/exp_names.py` and the A test)

| Drawn | KiCad's net name | Test |
|---|---|---|
| global label, or power symbol (net = its Value) | `NAME` | GB_ZZ, AP3, VIN |
| local label | `/<sheet path>/NAME`: `/NAME` on the root | `/LA4`, `/Sub A/CL2`, `/P0_0` |
| hierarchical label + sheet pin only | `/<child sheet path>/NAME` | `/Sub A/H1`, `/LDO test/VIN_LDO` |
| nothing | `Net-(<REF>-<pin name>)` / `Net-(<REF>-Pad<N>)`, the alphabetically first pin | `Net-(C60-Pad1)`, `Net-(U4-FB)` |
| one unconnected pin | `unconnected-(<REF>-<pin name>-Pad<N>)` (multi-unit: REF + unit letter) | `unconnected-(U90A-+-Pad3)` |

Several names on one net (ERC `multiple_net_names` warning): **global label > power symbol > local label >
hierarchical label**; equal kinds: the alphabetically first (`GA2` over `GB2`, `AP3` over `ZP3`); a global label
beats a power symbol whatever the spelling (`AGLOBAL` over `PWR_Z`, `ZGLOBAL` over `APWR`); across the hierarchy,
at equal kind, the higher sheet's name wins (`/RL4` over the child's `CL4`). **No KiCad 10 setting drops the sheet
path of local labels** (none in the project file's schematic section, none in `kicad-cli sch export netlist`'s
options). So with the plan "label as a designer would, then sync the PCB names", PCB nets labelled locally become
`/Sheet/NAME` and unlabelled ones `Net-(...)`; `--names` writes that map (`OLD: NEW` per line, quoted; nets with one
unlabelled pad and every split / joined net are listed as problems, not mapped). Whether such names are wanted on
the PCB is the orchestrator's / user's call (the alternative: global labels on every net whose PCB name matters).

## Test results

| Test | Result |
|---|---|
| **A, a part with wires** (`work/schematic/tw/A_sch`; root A3: the buck from template `tw_buck` + L27 + U1's power unit + a sheet symbol; sub-sheet "LDO test": U1's LDO unit, C14, C2, L6, C13, two units of the 4-unit filter L2) | written; 18 units, 68 wires, 19 junctions; **ERC: 0 errors**, 6 warnings, all of the partial test (5 labels on one pin, L2's units 3 / 4 not placed); **netlist vs nets.yaml: 0 pad-set problems** for the 16 drawn parts; **parity: footprint IDs, values, DNP all equal**; left: 15 name-only net conflicts (the `--names` map: `BUCK_FB -> Net-(U4-FB)`, `VIN_LDO -> /LDO test/VIN_LDO`, `P0_0 -> /P0_0`), 3 "MPN field missing in footprint" (the build's fields, agent tp), 4 pads of L2's unplaced units. Rendered: `work/A/schematic/tw_test/render-1.png`, `-2.png` |
| **Orientation** (`orient_sch`): 12 resistors / caps in every rot / mirror pair, U4 at rot 90 + mirror y, power symbols / flags / labels in 4 directions | 36 / 36 pin labels on the intended pins; fields right of the body on all 12; power values beside the tip |
| **Refusals** (`A_bad`): 12 kinds of planted faults | 24 errors, nothing written: unknown key, unmapped template ref, diagonal, off-grid, unknown pin, unit not on the sheet, collinear overlap, wire over a pin, label off a wire, dangling ends, no-connect on a wired pin / on a pin with a PCB net, hierarchical label without sheet pin |
| **selftest** (`selftest/decisions/schematic`, 2 sheets) | ERC 0 violations; netlist 0 problems; parity: the 2 known "unconnected-(...)" pads (with NC flags) + selftest R3's empty value (fact 9) |
| **DNP** (C's C18) | `(dnp yes) (in_bom no) (in_pos_files no)`: parity reports no flag mismatch |
| **Pair** S304_half+A (`--pair`; P3 labelled with the sensor's nets, A's J3 with the same names except two deliberate ones) | written (5 sheet files, refs `S_` / `A_`, page tree pair root -> A (3 pages) and S304_half); 24 mated pairs, 22 joined by name; the 2 planted differences reported "not joined"; `VIN` (sensor P3.22 and A's buck input, not mated) detected as a collision and prefixed `S_VIN` / `A_VIN`; ERC loads (warnings only). Prefixes and the mated-pin table are read from `schematic_common/pairs/<pair>.yaml` (agent tc's role map, same `S_` / `A_`) when it exists |
| **Family library** (`--lib --gallery`): the 12 symbols the symbol agents wrote so far | all load and build; every one fits its land where tested (LPC4330FET100 = A's U2, ECMF02-4CMX8 = A's L3, the stock W25Q32JVSS / Conn_01x05_MountingPin / Crystal_GND24 / Conn_02x12 fit A); 1 warning: `Sensor_Die_18L` width 17.78 mm, a row's names need ~18.8 mm. Gallery: `work/schematic/tw/gallery/gallery.pdf` |

## Notes for the other agents and open points

- **tp** (PCB build): `sch_ids.footprint_link(board, ref)` -> `{path, sheetname, sheetfile}` or None (no
  `schematic.yaml`, or the ref not placed). The path has no root uuid (fact 1). UUIDs depend only on board + ref +
  unit (symbols) and board + sheet id (sheets), so moving a part to another sheet changes only its path.
- **tc** (checks): `--names` writes `net_names.yaml` beside the drawn schematic (or `work/<B>/schematic/` for an
  `out/` build); `schcheck.py` writes `names_map.yaml`: one of the two should be the source for the rename (same
  content). Pair prefixes agree (`S_`, `A_` / `D_`).
- **Symbol agents**: `Sensor_Die_18L` could be 2.54 mm wider; long stacked lists (CX60 shield / GND) render as a
  bracketed column beside the pin, which reads but is busy.
- **nn** (net names): the pair join needs the P3 <-> J3 nets drawn with **global** labels (or power symbols) of the
  same name on both boards; a same-named global net that does not cross the connector (e.g. `VIN`, `+2V8`) is
  prefixed per board in the pair project.
- Not implemented: bus entries / buses (not needed by these boards so far); repeated sheet instances (one file used
  twice; templates cover repeated circuits instead).
- Every part needs a value (fact 9); all nine boards have one.

## After review (symbol reviews rsy1 / rsy2, sy2's notes; 2026-12-04)

| Finding | Change in `tools/sch.py` | Result |
|---|---|---|
| T1 / S4 / S2: top / bottom pin names reserved their full length above / below every side pin | new `unit_layout()`: a top / bottom name (vertical text) pushes the side rows down, or the bottom edge out, only where its x range meets a side pin's name (or the unit label); every top / bottom name still ends inside the body; top and bottom names on one line must not meet | heights (mm, before -> after): S25FL032P 33.02 -> 22.86 (VCC / CS as the stock flash; GND one slot lower than the stock's because "GND" would touch "~{HOLD}/IO3" at 20.32), ECMF02-4CMX8 27.94 -> 12.7, LP5907SNX-2.8 15.24 -> 10.16, TPS62590DRV 20.32 -> 17.78, MFI343S00176 25.4 -> 17.78, MFI337S3959 27.94 -> 22.86, FSUSB42UMX 30.48 -> 25.4, Sensor_Die_23L 55.88 -> 50.8; LPC4330FET100 Power unit 27.94 -> 20.32, USB unit now 38.1 x 27.94 (with sy1's move of the analog balls) |
| S3: 3-character ball numbers hit the body outline | new optional symbol key `pin_length` (mm, a multiple of 2.54, default 2.54); checked, used for every pin of the symbol | sy1 set 5.08 on LPC4330FET100: G10 / A10 / K10 ... clear the outline in the gallery |
| M1: units interchangeable, no unit names | multi-unit symbols get `(property "ki_locked" "")` (KiCad's "units not interchangeable", the form KiCad 10's own demo libraries use). Unit names: tested again with `unit_name` in the unit (with and without the lock): KiCad 10 lists the names in the netlist but shows the reference as `G14LDO` / `G14PWR` instead of `G14A` / `G14B`, and the project file has no setting for it (`schematic.drawing` / `subpart_*` only set the letter form). So no `unit_name`; the unit name stays a text in the body's top-left corner | KiCad loads the library (gallery, ERC, `sym export svg`) |
| sy2: a tool-level number offset | not needed now: `pin_length: 5.08` per symbol (CX60's A10-A12 / B10-B12 could use it too) | - |

Format documented in `DRAFTING.md` "Symbol files" (new subsection, with `pin_length`, the sizing rule and the lock)
and one line in the briefs' common contract.

Checks after the change:
- `tools/sch.py --lib --gallery --out work/schematic/tw/`: 13 family symbols, **0 errors, 0 warnings**; gallery
  `work/schematic/tw/gallery.pdf`.
- The change moves the pins of most family symbols relative to their origin (body heights changed): any sheet drawn
  before must be re-run. The A test drawing showed it: the tool refused it with 20 errors (diagonal / dangling ends
  at U4 and L2) until U4's template place and L2's two units moved by 100 mil. After that, unchanged results:
  **ERC 0 errors** (6 warnings of the partial test), **netlist 0 pad-set problems**, parity only the known kinds
  (15 name-only conflicts, 3 MPN fields the build does not write yet, L2's unplaced pads). Orientation test, selftest
  and the S304_half + A pair: unchanged results.
