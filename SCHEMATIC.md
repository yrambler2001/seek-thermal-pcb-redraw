# The schematic for all nine boards (started 2026-12-04)

Boards A, B, C, D and the five sensor boards (S206_full, S206_half, S304_full, S304_half, S304_full_27) are drawn
(steps 1-9 done; `README.md`, `<board>/README.md`, `SENSORS.md`). This stage draws their schematics from the PCBs
(PCB -> schematic), with the same principle: agents decide every element in YAML decision files, scripts draw,
checks and independent reviewers verify.

The user's order (2026-12-01, SENSORS.md 1a): the sensor boards first, then the schematic for all nine boards with
one method. The split relation (SENSORS.md): a sensor board + A (or + D) is a split variant of the complete board
B or C (206 = split of B, 304 = split of C; S304_full_27 pairs with D, the other four with A).

## Method research (2026-12-04)

Two agents ran before the method page:
- `si`: inventory of the nine boards (parts, symbols needed, pin-name sources, blocks, split relation) ->
  `schematic/reviews/inventory.md`;
- `sp`: probe: can scripts write KiCad 10 schematics that KiCad's own check (schematic parity in DRC) finds equal
  to our PCBs; style samples -> `schematic/reviews/probe.md`, sample pictures in `work/schematic_probe/samples/`.

### What the research found

- **The check works.** `kicad-cli pcb drc --schematic-parity` (headless, with `<B>.kicad_sch` beside
  `<B>.kicad_pro` / `<B>.kicad_pcb`) matches parts **by reference** (footprint paths are not used) and compares
  the footprint ID, value, DNP / BOM / position flags, every symbol field and every pad's net. The probe planted 8
  kinds of fault (wrong net, missing / extra part, wrong footprint ID, wrong value, renamed ref, a pin without a
  pad, DNP mismatch): all caught. A second check, the exported netlist vs `nets.yaml`, found 0 differences on the
  good schematic and every net fault.
- **Board A complete** (probe, labels style, one A3 sheet, 49 parts): ERC 0; parity left only two known kinds:
  23 pads without a net (KiCad names the schematic pin `unconnected-(...)`: filter) and 5 MPN fields missing on
  the PCB footprints (the build must write the schematic's fields onto the footprints).
- **KiCad 10 format quirks** (probe.md section 1): nets must be named by GLOBAL labels or power symbols (local
  labels name nets `/NAME`: 167 parity conflicts); a wire end on the middle of another wire needs a junction;
  derived stock symbols must be flattened; unit sub-symbols are named `<name>_<unit>_<style>` (a wrong name =
  "Failed to load schematic" with no detail); fields turn with the symbol; `#PWR` refs unique across sheets;
  `sch erc` exits 0 even with violations (read the JSON).
- **Symbols** (inventory.md section 2): all but 11 parts have a KiCad symbol with our pin numbers;
  `MCU_NXP_LPC:LPC433xxET100` carries the LPC4330FET100's names on all 100 balls. New / renumbered: TPS62590,
  LP5907 X2SON, MFI337, MFI343, FSUSB42 UMLP, ECMF02-4CMX8, the 4-line arrays, the 18- and 23-land dies, CX60,
  the 14-pad FPC. Stock symbols need a pin-number check against our lands (W25Q32JVZP has a 9th EP pin, LP5907MFX
  is SOT-23 numbering).
- **Repeated circuits**: processor + supply + flash + debug on A-D; the 18-land die block on B + 206; the 23-land
  die block on C + 304; the sensor LDO on four sensor boards. Composites clash on 10-16 refs per pair.
- **Cost** (probe's estimate): labels style ~1.5-3 h agent time per main board, ~1 h per sensor board; wires
  everywhere ~35-50 h for all nine; mixed about half of that.

## The user's method answers (2026-12-04)

| # | Question | Answer (the user's notes verbatim) |
|---|---|---|
| 1 | Drawing style | **b, wires everywhere**: "i need natural production ready schematic how would a senior designer draw it" |
| 2 | U2 (LPC4330) | **a**: an own symbol in units by function, ball names from the datasheet (KiCad's as the cross-check) |
| 3 | Other symbols | **a**: stock where the numbers match, one shared library for the other 11 |
| 4 | Sheets, repeated circuits | **a**, templates; "if something is different across pcbs (e.g. naming) we likely need to refactor pcbs" |
| 5 | Split relation | **b**: nine projects + one combined camera schematic per pair (sensor + A / D, refs prefixed) |
| 6 | Net names and refs | **b**: "we need to refactor pcbs to have same/similar net names if they differ by accident or there is no point of having a difference etc." |
| 7 | Part fields | **a**: "we need to unify pcbs conventions etc, e.g. we need to write part numbers into same field across pcbs." |
| 8 | Order, agents, stops | **a**: tools, symbols, pilot C (SC1), B / A / D (SC2), sensor boards + pairs (SC3) |
| - | Compactions | "compactions also need to be planned" (table below) |

What follows from 4 / 6 / 7: **the PCBs are refactored first** (phase 0): one net name per signal across the
family (a net crossing P3 <-> J3 gets the same name on both boards, so a combined schematic joins them by name),
one field convention (Value = the electrical value; MPN / Manufacturer / Datasheet in their own fields on every
board), refs that WE named (not printed on the original) follow the family; refs printed on the originals stay (the
silk is faithful). Copper does not change: every renamed board is rebuilt and checked to have identical geometry,
DRC 0 / 0, fab sets regenerated, gerbcheck equal.

## Plan and compaction stops

| Phase / stop | Work | Agents (all Opus, small scopes) |
|---|---|---|
| 0, wave 1 | tools: schematic writer `tools/sch.py` (+ symbol library from YAML), checks `tools/schcheck.py` + schematic review page; PCB side: footprint fields + symbol links in the build, `tools/netrename.py` with an identical-copper check; surveys: family net names, part conventions; symbols: U2 units + the 11 new symbols | tw, tc, tp, nn, nc, sy1, sy2, sy3 |
| **SC0a** (question stop) | the naming / conventions page for the user (renames per board, conflicts with earlier answers); symbols reviewed (rsy) | rsy |
| 0, wave 2 | apply the renames / fields / refs on all nine boards, rebuild (identical copper), DRC, fab sets, gerbcheck; the schematic style guide (`DRAFTING.md` "Schematic") | ra (+ fab rebuild) |
| **SC0** (compaction) | phase 0 committed: PCBs refactored, tools, symbol library, style guide | |
| 1 | pilot C: sheet drafters (supply, MCU + memory, USB + auth, sensor + shutter), templates cut from C (processor block, 23-land die block), "senior designer" reviewers, fixers; checks parity 0 / netlist 0 / ERC 0 | ~4 drafters, 2 reviewers, fixers |
| **SC1** (compaction) | C's schematic + review page for the user | |
| 2 | B (own 18-land die template), A, D from C's templates; reviews | ~4-6 drafters, reviewers |
| **SC2** (compaction) | B / A / D + review page | |
| 3 | five sensor boards from B's / C's sensor templates; five combined pair projects; pair check vs B / C | ~5 drafters, reviewers |
| **SC3** (compaction) | sensor boards + pairs + review page | |
| 4 | the user's comments applied | fixers |

At every stop: commit, this file current (status, "Resume here"), memory note, then ask the user to compact. Also a
checkpoint whenever a session gets long mid-phase, only right after a committed sub-step.

## The user's SC0a answers (2026-12-04)

| q | Answer (the user's notes verbatim) |
|---|---|
| 1 shutter nets | **a** `FLAG+` / `FLAG-` on all nine |
| 2 connector supply pin | **a** `VIN_A`; the user asked "why and where to use vin_a? why vin_ldo in a-d?" (answered in chat: VIN_A = the net after L27, U1's input + EN + C14 on A-D and A / D's J3.4 -> the sensor boards' P3.22 = their own LDO's input; VIN_LDO was our step-4 name after its load; VIN_A is the connector table's name for that pin) |
| 3 active-low | **b** the table's pin name `SCT_NSS` (nSS -> SCT_NSS); other active-low nets keep `_N`; on B / the 206 die side `CAM_SCT_NSS` (rule CAM_ + table name, with 8a) |
| 4 B's die land 7 | **a** `CAM_ARESET_N` |
| 5 206 unused row | **a** the table's names, `P3_7` stays |
| 6 sensor LDO output | **a** `+2V8_CAM` |
| 7 series parts | **a** each side named after its end (U0_TXD / U0_RXD -> P2_0 / P2_1, P1_1_BOOT0 -> P1_1) |
| 8 206 die SPI lines | **a** SPI names: `CAM_SCT_NSS` / `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` (replaces S2 2b) |
| 9 passives' part numbers | **b** A's three common parts on the same role on B, C, D |
| 10 full order codes only | **a**, "search order codes in the internet": a research agent searches the full order codes of every part with a known type / marking |
| 11 value style | **a** `100nF` / `4.7uF` / `2.2k` |
| 12 distributor datasheet links | **b** use the distributor's link where only that copy was saved |
| 13 PCB names vs KiCad's | **a** draw as a designer would; the PCB's net names are synced to KiCad's after each board's schematic; fab sets regenerated per board after its sync |

## Status

| Stop | What | State |
|---|---|---|
| M | Method page answered | **answered 2026-12-04** (above) |
| SC0a | conventions page, tools, symbols | **wave 1 done 2026-12-04**: tools (tw, tc, tp), symbols (sy1-sy3), proposals (nn, nc); the SC0a page `out/review_schematic/sc0a_choices.html` (13 questions) waits for the user; symbol reviews rsy1 / rsy2 and the style guide sg running |

### Phase 0 wave 1 results (2026-12-04)

| Agent | Result (report in `schematic/reviews/`) |
|---|---|
| tw | `tools/sch.py` writer (+ `sch_ids.py`, `sexpr.py`; `DRAFTING.md` "Schematic decision files"): family library from YAML (KiCad 10 stacked pins `[6,7]`), sheets in mil on the 50 mil grid, wires / labels / power / templates / hierarchy / pair projects, refusals; `tool_tw.md`. KiCad facts: footprint link path has no root uuid; local labels name nets `/<sheet>/NAME` (no setting changes it: SC0a q13); unlabelled nets `Net-(U4-FB)`; turn then mirror |
| tc | `tools/schcheck.py` (ERC minus an accepted list, parity with the unconnected filter, pad sets vs nets.yaml, drawing lint, `--pair` via `schematic_common/pairs/<pair>.yaml`), `tools/sch_review_html.py` (comments at sheet mm); `tool_tc.md` |
| tp | build writes MPN / Manufacturer / Datasheet / Description + symbol links onto footprints; `fab.py` BOM columns; `tools/rename.py` (nets / refs / part fields), `tools/samecopper.py` (identical copper through the map; fills within 0.005 mm); `tool_tp.md` |
| sy1-sy3 | 12 family symbols in `schematic_common/symbols/` (LPC4330 in 7 units ...), stock lib_ids per board ref; `symbols_sy1..3.md` |
| nn | net-name convention + 94 renames (`schematic/rename/<B>_nets.yaml`), 7 questions; `naming_nets.md` |
| nc | part-field convention (`schematic/rename/<B>_parts.yaml`), no ref changes, 4 questions; `naming_parts.md` |

Two name maps exist (tw's `--names` -> `net_names.yaml`, tc's -> `names_map.yaml`): tw's feeds the PCB sync, tc's is
a report. Open for wave 2: X1 (A-D) family crystal with pins 2 / 4 no-connect; S206_full J1 tabs 13 / 14 -> MP.

**Resume here (2026-12-04)**: SC0a page waits for the user (generator: session scratchpad `sch/choices_sc0a.py`);
rsy1 / rsy2 / sg running (briefs `briefs/SCH0_rsy.md`, `SCH0_sg.md`). Next: apply the answers (wave 2: rename.py on
all nine, samecopper, DRC), symbol fixes via sy1-sy3, then SC0.
