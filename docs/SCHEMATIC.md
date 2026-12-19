# The schematic for all nine boards (started 2026-12-04)

> "The half boards" / "the halves" = S206_8FPS and S304_9FPS; "the full boards" / "the full pair" = S206_32FPS and
> S304_18FPS.

> 2026-12-12: `out/` became `output/` (the user's layout; schematic/output_layout.yaml, tools/paths.py).
> `<board folder>` = `output/camera/<model>/<revision>/` for the four camera boards (e.g.
> `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/`) or `output/sensor/<board>/` (e.g. `output/sensor/S206 32FPS/`);
> inside it the KiCad project, `fab/<set>/<set> <finish>/`, `boardview/`, `schematic review/`, `pcb review/`, and
> the variant builds `jlcpcb/`, `pcbway/`; pairs in `output/pairs/<sensor> + <main>/`; the user's drawing copies in
> `output/user/<board> draw/` (the rest removed 2026-12-13). Folder names have spaces (quote them in commands), file names
> are unchanged. Folders that no longer exist (old trees, old comparison pages) keep their old out/ paths.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths and board names of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

Boards Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 and the five sensor boards (S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS,
S304_Nano_27FPS) are drawn (steps 1-9 done; `docs/METHOD.md`, `pcb/<board>/README.md`, `docs/SENSORS.md`). This stage draws their
schematics from the PCBs (PCB -> schematic), with the same principle: agents decide every element in YAML decision
files, scripts draw, checks and independent reviewers verify.

The user's order (2026-12-01, docs/SENSORS.md 1a): the sensor boards first, then the schematic for all nine boards with
one method. The split relation (docs/SENSORS.md): a sensor board + Mosaic_PCB604_REV_B (or + Nano_PCB5070_REV_8) is a split variant of the complete
board Compact_PN_297_REV_2 or Compact_Pro_PN_714_REV_D (206 = split of Compact_PN_297_REV_2, 304 = split of Compact_Pro_PN_714_REV_D; S304_Nano_27FPS pairs with Nano_PCB5070_REV_8, the
other four with Mosaic_PCB604_REV_B).

## Method research (2026-12-04)

Two agents ran before the method page:
- `si`: inventory of the nine boards (parts, symbols needed, pin-name sources, blocks, split relation) ->
  `schematic/reviews/inventory.md`;
- `sp`: probe: can scripts write KiCad 10 schematics that KiCad's own check (schematic parity in DRC) finds equal
  to our PCBs; style samples -> `schematic/reviews/probe.md`, sample pictures in `work/schematic_probe/samples/`.

### What the research found

- **The check works.** `kicad-cli pcb drc --schematic-parity` (headless, with `<board>.kicad_sch` beside
  `<board>.kicad_pro` / `<board>.kicad_pcb`) matches parts **by reference** (footprint paths are not used) and compares
  the footprint ID, value, DNP / BOM / position flags, every symbol field and every pad's net. The probe planted 8
  kinds of fault (wrong net, missing / extra part, wrong footprint ID, wrong value, renamed ref, a pin without a
  pad, DNP mismatch): all caught. A second check, the exported netlist vs `nets.yaml`, found 0 differences on the
  good schematic and every net fault.
- **Board Mosaic_PCB604_REV_B complete** (probe, labels style, one A3 sheet, 49 parts): ERC 0; parity left only two known kinds:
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
- **Repeated circuits**: processor + supply + flash + debug on the camera boards; the 18-land die block on Compact_PN_297_REV_2 + 206; the 23-land
  die block on Compact_Pro_PN_714_REV_D + 304; the sensor LDO on four sensor boards. Composites clash on 10-16 refs per pair.
- **Cost** (probe's estimate): labels style ~1.5-3 h agent time per main board, ~1 h per sensor board; wires
  everywhere ~35-50 h for all nine; mixed about half of that.

## The user's method answers (2026-12-04)

| # | Question | Answer (the user's notes verbatim) |
|---|---|---|
| 1 | Drawing style | **b, wires everywhere**: "i need natural production ready schematic how would a senior designer draw it" |
| 2 | U2 (LPC4330) | **a**: an own symbol in units by function, ball names from the datasheet (KiCad's as the cross-check) |
| 3 | Other symbols | **a**: stock where the numbers match, one shared library for the other 11 |
| 4 | Sheets, repeated circuits | **a**, templates; "if something is different across pcbs (e.g. naming) we likely need to refactor pcbs" |
| 5 | Split relation | **b**: nine projects + one combined camera schematic per pair (sensor + Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8, refs prefixed) |
| 6 | Net names and refs | **b**: "we need to refactor pcbs to have same/similar net names if they differ by accident or there is no point of having a difference etc." |
| 7 | Part fields | **a**: "we need to unify pcbs conventions etc, e.g. we need to write part numbers into same field across pcbs." |
| 8 | Order, agents, stops | **a**: tools, symbols, pilot Compact_Pro_PN_714_REV_D (SC1), Compact_PN_297_REV_2 / Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 (SC2), sensor boards + pairs (SC3) |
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
| 0, wave 1 | tools: schematic writer `tools/sch.py` (+ symbol library from YAML), checks `tools/schcheck.py` + schematic review page; PCB side: footprint fields + symbol links in the build, a net-rename tool with an identical-copper check (built as `tools/rename.py` + `tools/samecopper.py`); surveys: family net names, part conventions; symbols: U2 units + the 11 new symbols | tw, tc, tp, nn, nc, sy1, sy2, sy3 |
| **SC0a** (question stop) | the naming / conventions page for the user (renames per board, conflicts with earlier answers); symbols reviewed (rsy) | rsy |
| 0, wave 2 | apply the renames / fields / refs on all nine boards, rebuild (identical copper), DRC, fab sets, gerbcheck; the schematic style guide (`docs/DRAFTING.md` "Schematic") | ra (+ fab rebuild) |
| **SC0** (compaction) | phase 0 committed: PCBs refactored, tools, symbol library, style guide | |
| 1 | pilot Compact_Pro_PN_714_REV_D: sheet drafters (supply, MCU + memory, USB + auth, sensor + shutter), templates cut from Compact_Pro_PN_714_REV_D (processor block, 23-land die block), "senior designer" reviewers, fixers; checks parity 0 / netlist 0 / ERC 0 | ~4 drafters, 2 reviewers, fixers |
| **SC1** (compaction) | Compact_Pro_PN_714_REV_D's schematic + review page for the user | |
| 2 | Compact_PN_297_REV_2 (own 18-land die template), Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 from Compact_Pro_PN_714_REV_D's templates; reviews | ~4-6 drafters, reviewers |
| **SC2** (compaction) | Compact_PN_297_REV_2 / Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 + review page | |
| 3 | five sensor boards from Compact_PN_297_REV_2's / Compact_Pro_PN_714_REV_D's sensor templates; five combined pair projects; pair check vs Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D | ~5 drafters, reviewers |
| **SC3** (compaction) | sensor boards + pairs + review page | |
| 4 | the user's comments applied | fixers |

At every stop: commit, this file current (status, "Resume here"), memory note, then ask the user to compact. Also a
checkpoint whenever a session gets long mid-phase, only right after a committed sub-step.

## The user's SC0a answers (2026-12-04)

| q | Answer (the user's notes verbatim) |
|---|---|
| 1 shutter nets | **a** `FLAG+` / `FLAG-` on all nine |
| 2 connector supply pin | **a** `VIN_A`; the user asked "why and where to use vin_a? why vin_ldo in the four camera boards?" (answered in chat: VIN_A = the net after L27, U1's input + EN + C14 on the camera boards and Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's J3.4 -> the sensor boards' P3.22 = their own LDO's input; VIN_LDO was our step-4 name after its load; VIN_A is the connector table's name for that pin); asked "so what is "A" in vin_a" (the table never says); then **"ok with vin_a"** (2026-12-04): VIN_A stays |
| 3 active-low | **b** the table's pin name `SCT_NSS` (nSS -> SCT_NSS); other active-low nets keep `_N`; on Compact_PN_297_REV_2 / the 206 die side `CAM_SCT_NSS` (rule CAM_ + table name, with 8a) |
| 4 Compact_PN_297_REV_2's die land 7 | **a** `CAM_ARESET_N` |
| 5 206 unused row | **a** the table's names, `P3_7` stays |
| 6 sensor LDO output | **a** `+2V8_CAM` |
| 7 series parts | **a** each side named after its end (U0_TXD / U0_RXD -> P2_0 / P2_1, P1_1_BOOT0 -> P1_1) |
| 8 206 die SPI lines | **a** SPI names: `CAM_SCT_NSS` / `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` (replaces S2 2b) |
| 9 passives' part numbers | **b** Mosaic_PCB604_REV_B's three common parts on the same role on Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 |
| 10 full order codes only | **a**, "search order codes in the internet": a research agent searches the full order codes of every part with a known type / marking |
| 11 value style | **a** `100nF` / `4.7uF` / `2.2k` |
| 12 distributor datasheet links | **b** use the distributor's link where only that copy was saved |
| 13 PCB names vs KiCad's | **a** draw as a designer would; the PCB's net names are synced to KiCad's after each board's schematic; fab sets regenerated per board after its sync |

## Status

| Stop | What | State |
|---|---|---|
| M | Method page answered | **answered 2026-12-04** (above) |
| SC0a | conventions page, tools, symbols | **answered 2026-12-04** (above) |
| SC0 | PCBs refactored, tools, symbol library, style guide | **reached 2026-12-04** (below), order codes merged |

### Phase 0 wave 1 results (2026-12-04)

| Agent | Result (report in `schematic/reviews/`) |
|---|---|
| tw | `tools/sch.py` writer (+ `sch_ids.py`, `sexpr.py`; `docs/DRAFTING.md` "Schematic decision files"): family library from YAML (KiCad 10 stacked pins `[6,7]`), sheets in mil on the 50 mil grid, wires / labels / power / templates / hierarchy / pair projects, refusals; `tool_tw.md`. KiCad facts: footprint link path has no root uuid; local labels name nets `/<sheet>/NAME` (no setting changes it: SC0a q13); unlabelled nets `Net-(U4-FB)`; turn then mirror |
| tc | `tools/schcheck.py` (ERC minus an accepted list, parity with the unconnected filter, pad sets vs nets.yaml, drawing lint, `--pair` via `schematic_common/pairs/<pair>.yaml`), `tools/sch_review_html.py` (comments at sheet mm); `tool_tc.md` |
| tp | build writes MPN / Manufacturer / Datasheet / Description + symbol links onto footprints; `fab.py` BOM columns; `tools/rename.py` (nets / refs / part fields), `tools/samecopper.py` (identical copper through the map; fills within 0.005 mm); `tool_tp.md` |
| sy1-sy3 | 12 family symbols in `schematic_common/symbols/` (LPC4330 in 7 units ...), stock lib_ids per board ref; `symbols_sy1..3.md` |
| nn | net-name convention + 94 renames (`schematic/rename/<board>_nets.yaml`), 7 questions; `naming_nets.md` |
| nc | part-field convention (`schematic/rename/<board>_parts.yaml`), no ref changes, 4 questions; `naming_parts.md` |

Two name maps exist (tw's `--names` -> `net_names.yaml`, tc's -> `names_map.yaml`): tw's feeds the PCB sync, tc's is
a report. Open for wave 2: X1 (the camera boards) family crystal with pins 2 / 4 no-connect; S206_32FPS J1 tabs 13 / 14 -> MP.

### Phase 0 wave 2 results (2026-12-04)

| Work | Result |
|---|---|
| Symbol reviews rsy1 / rsy2 | no wrong pin in any symbol; layout fixes applied by sy1-sy3: U2's sensor unit in the dies' order, compact USB unit, `pin_length: 5.08` on U2; CX60 gaps; Sensor_Die_18L wider and MCLK above ARESET_N; Sensor_Die_23L left side in the filter array's order; new `XRCGB24M` (X1 on the camera boards: pins 2 / 4 no-connect) |
| Tool fixes (tw) | body sizing by real overlaps (S25FL032P 33 -> 23 mm), per-symbol `pin_length`, multi-unit symbols locked (`ki_locked`; unit names stay a corner text: KiCad would show `U2PWR` instead of `U2A`) |
| Style guide (sg) | `docs/DRAFTING.md` "Schematic style": ~60 numbered rules (13a label policy), the family sheet plan (the camera boards A3: Overview / Power / MCU / USB / Camera; sensor boards A4: Overview / Connector / Power / Sensor (+ Flash on the half boards); S304_Nano_27FPS no Power sheet), 16 templates; sample = Mosaic_PCB604_REV_B's Power sheet (lint 0; `work/schematic/sg/Mosaic_PCB604_REV_B_power_sample-2.png`); `style_sg.md` |
| Renames applied (ra1-ra4) | all nine boards through `tools/rename.py` (106 net renames, every part line), dry runs clean; private builds before / after of every board AND both fab variants: **samecopper IDENTICAL on all 27 pairs**, DRC 0 / 0 with the same decided exclusions, readback 0, the fields on every footprint; reports `apply_ra1..4.md` |
| By hand (orchestrator) | S206_32FPS J1 tabs 13 / 14 -> MP (ra3, shared footprint FPC12_P0.5_TABS: S206_32FPS its only user; `Conn_01x12_Tabs` deleted); S304_18FPS fab note `+2V8_CAM`; Compact_PN_297_REV_2's EXB04 note; a dated header line in every nets.yaml |
| Order codes (oc, the user's 10a "search order codes in the internet") | `schematic/reviews/order_codes.md`, `schematic/rename/order_codes.yaml`: TPS62590DRVR (the camera boards U4; R / T reel letter open), DF40C(2.0)-24DS-0.4V(51) (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 J3), S25FL032P0XNFI011 (Compact_PN_297_REV_2 U5; packing digit open), MX25L3233FZBI-08G (half boards' U3; site letter G / Q open), 74AHC1G32GW,125 (half boards' U4); LP5907SNX-2.8/NOPB and the P3 code confirmed. Compact_PN_297_REV_2's Q1 keeps no mpn (maker unknown: Diodes / onsemi / MCC all make an MMBT3906T; never guessed). Merged by the orchestrator via `schematic/rename/<board>_codes.yaml` + `rename.py --parts`; Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8, S206_8FPS, S304_9FPS rebuilt: DRC 0 / 0, readback 0 |
| Shared builds | the nine `output/<board folder>/` rebuilt with `draw.py <board> --drc` (logs `work/schematic/orch/rebuild_<board>.log`). The fab sets in `output/<board folder>/fab/` are NOT regenerated: they keep the old net names / fields until each board's schematic sync (the user's 13a) |

Notes for the drafters (from the reviews): draw the 206 boards' R3 as `Device:R_Pack04_Split` (MISO crosses
otherwise); filtered rails with only power-input pins need a PWR_FLAG; Nano_PCB5070_REV_8's FSUSB42 D+ / D- crossed on both sides
(note); Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's J3 Value is the order code `DF40C(2.0)-24DS-0.4V` (as the maps say).

### Phase 1: the pilot board Compact_Pro_PN_714_REV_D (started 2026-12-04)

Setup (commit 98c0056): `pcb/Compact_Pro_PN_714_REV_D/decisions/schematic/schematic.yaml` (title block from the silk "PN 714 / Rev D / 17 Apr
2017", Overview + Power / MCU / USB / Camera on A3), `symbols.yaml` (all 80 parts); `sch.py`: a pin-less symbol
(hole, fiducial) fits a land whose pads have no net. Wave 1: four sheet drafters, each on a private copy of the
decisions, each block drawn as a template in `schematic_common/templates/` and proved on one other board:

| Agent | Sheet | Templates |
|---|---|---|
| dp | Power | `buck_tps62590`, `ldo_main`, `mcu_power` (+ board-own ERC flags frame) |
| dm | MCU | `mcu_system`, `mcu_gpio`, `spi_flash` |
| du | USB + Overview | `usb_fpc`, `usb_phy`, `auth_mfi337` |
| dc | Camera | `cam_mcu`, `die23`, `shutter` |
| tx | (tool) | intersheet references beside global labels (style guide open point 1) |

Wave 1 results (commits 4b85e7b, 353a9d7, 4964892; reports `schematic/reviews/c_dp.md`, `c_dm.md`, `c_du.md`,
`c_dc.md`, `tool_tx.md`): every sheet 0 tool errors / lint 0, each template proved on other boards (dp on Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Nano_PCB5070_REV_8;
dm on Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Nano_PCB5070_REV_8; du on Compact_PN_297_REV_2, Nano_PCB5070_REV_8, Mosaic_PCB604_REV_B; dc on Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8, S304_9FPS). Found: two-pin parts are numbered the other way round on other
boards (most passives on Mosaic_PCB604_REV_B vs Compact_Pro_PN_714_REV_D): tx added a template `turn:` option (drawn turned 180 degrees in place, wires stay);
the templates' omit + re-place workarounds become `turn:` lists in phase 2. tx: intersheet references `[2,5]` beside
every global label (project setting merged by `sch.py`; `draw.py` now keeps the project's schematic settings).
`usb_fpc` was split into `usb_fpc` + `usb_phy` (Nano_PCB5070_REV_8 reuses the PHY block).

Integration (`sch.py Compact_Pro_PN_714_REV_D --work int`): 0 errors / 0 warnings; schcheck: netlist 68 / 68 same pads, 0 split, 0 joined;
lint 0; parity only names; ERC 13. Orchestrator decisions (13a "as a designer would"): local labels on the camera
bus die side, the SPIFI lines, USB0_DP / DM, USB0_ID (else KiCad names them `Net-(U2C-P3_8/SPIFI_CS)`); FLAG+ /
FLAG- global labels on every board (the user's q1 names, the shutter template shared with Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8); series-part MCU
stubs, BUCK_SW / FB, XTAL, RREF stay unnamed. ERC: the 5 flags on rails made on other sheets move to those rails;
8 pin_to_pin (U2 balls tied to rails as built) -> `erc_accepted.yaml`. Reviewers rv1 (Power, MCU), rv2 (USB, Camera,
Overview) running.

Reviews (`schematic/reviews/review_rv1.md`, `review_rv2.md`): Power / MCU 0 error, 3 major (intersheet references
over other texts), 7 minor; USB / Camera / Overview 1 error (an overview note naming a net that loses its name),
3 major (C18 is U6's bypass cap, not U2's: PCB track U6.8 -> C18.2; room for the camera-bus labels; FLAG labels
mid-wire), 8 minor. Decided by the orchestrator: J1 drawn as one `Conn_01x10` column (a pad field: pins 1-5 face
U2B's debug pins with straight wires). Tool (tx): symbol `graphics:` / `body: none` (X1 drawn as a crystal), VSS
nets in the GND style. Fix round by the four drafters (sections "Fix round" in their reports); verification rv3
(`review_rv3.md`): all 22 findings + the decisions resolved, 0 new error / major; the style guide updated.

Final checks (`work/Compact_Pro_PN_714_REV_D/schematic/int2`): tool 0 / 0; ERC 8, all accepted (`pcb/Compact_Pro_PN_714_REV_D/decisions/schematic/erc_accepted.yaml`:
U2 balls tied to VDD / GND as built); netlist 68 / 68 same pads, 0 split, 0 joined; lint 0; parity only names.
**PCB sync (13a)**: `sch.py --names` -> `schematic/rename/Compact_Pro_PN_714_REV_D_sync.yaml` (47 nets: 28 `/<sheet>/NAME`, 19
`Net-(REF-PIN)`) -> `rename.py` (255 values in 20 files); samecopper IDENTICAL on the three builds (faithful,
jlcpcb, pcbway), DRC 0 / 0 (commit 3c98130).

Shared build (logs `work/schematic/orch/sc1_*.log`): `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D` PCB + jlcpcb + pcbway readback 0, DRC 0 / 0 (3
decided exclusions); `sch.py Compact_Pro_PN_714_REV_D` -> `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/Compact_Pro_PN_714_REV_D.kicad_sch` (+ 4 sub-sheets): 0 / 0; **schcheck on `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`: ERC 0 left
(8 accepted), parity 0 left (36 known unconnected pads filtered), netlist 68 / 68, names 0 of 68 differ, lint 0**;
fab sets regenerated (`output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/fab/`: faithful / jlcpcb / pcbway x 4 finishes, BOM with MPN / Manufacturer /
Description), gerbcheck equal on all three sets (copper 0 after slivers, drills 144 / 144). Review page
`output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/schematic review/index.html` (+ `Compact_Pro_PN_714_REV_D_schematic.pdf`).

| Stop | What | State |
|---|---|---|
| SC1 | Compact_Pro_PN_714_REV_D's schematic, templates, PCB synced, fab sets | **reached 2026-12-04**: waits for the user's review |

### Phase 1b: the user's comments on Compact_Pro_PN_714_REV_D (2026-12-04)

The user, verbatim: "I would like to have order codes on the schematic for all parts. also i would like to have the
jtag/usb pads pads drawing schematic i am not sure if thats the correct way to have it in the schema, maybe a correct
way is to have a boardview idk".

Orchestrator's reading (agent decides):
- **Order codes for all orderable parts** (this replaces the SC0a 9b / 10a limit for passives): unmarked passives
  get a designer's choice that fits value / rating / package / rail, one family catalogue (Murata GRM, Panasonic
  ERJ / EXB as Mosaic_PCB604_REV_B's common parts); identified parts keep theirs. Not orderable, never coded: test points, holes,
  fiducials, TH, contact lands / pad fields, the sensor dies; DNP parts of unknown value. Research agents oc2
  (capacitors) and oc3 (resistors, arrays, filter arrays, Compact_PN_297_REV_2's Q1, the half boards' oscillators, S206_32FPS J1) write
  `schematic/rename/catalogue_oc2|oc3.yaml`; merged into all nine boards' parts with `rename.py --parts`.
- **Shown on the schematic**: Reference, Value and MPN under each part (tool agent tx2; style rule 2.7 changes); the
  drafters re-space Compact_Pro_PN_714_REV_D's sheets / templates where the longer text needs room.
- **J1 pad drawing**: the symbol stays electrical (`Conn_01x10` wired to U2); beside it a **pad map** (the pads'
  physical arrangement, bottom view, pin numbers + signal names) drawn by the tool from the board's footprint (tx2:
  sheet item `padmaps:`), the common practice for a pogo / programming pad field. A boardview (click a pad, see its
  net, for repair) is a separate output from the PCB, not part of the schematic: offered to the user.

The user, while oc2 / oc3 ran: "why agent is searching "120 ohms bead" since we already got part numbers for beads
in txt files??" -> both told: codes already in the user's lists (`uploads/parts A|C|D.txt`) or the decisions are
reused as they are, no web check; searches only for lines with no code anywhere.

Order codes (oc2 `order_codes_oc2.md`, oc3 `order_codes_oc3.md`; catalogues `schematic/rename/catalogue_oc2|oc3.yaml`,
27 lines): capacitors Murata GRM155 (100 nF `GRM155R71C104KA88D`, 10 nF, 18 / 22 pF C0G, 4.7 uF, 22 uF
`GRM155R60J226ME11D` 0.5 mm high, Mosaic_PCB604_REV_B's 2.2 uF / 1 uF codes reused), 1 nF 25 V C0G Yageo `CC0402JRNPO8BN102` (Murata /
TDK 25 V are NRND); resistors Panasonic ERJ-2GE (5 %) / ERJ-2RKF (1 %: 12k, 100k, 237k, 665k), arrays EXB-18V /
EXB-28V; the S304 filter arrays = BK20104M121-T (Compact_Pro_PN_714_REV_D's L2 / L5 role; value -> `120R@100MHz`, one form); Compact_PN_297_REV_2 Q1 = Diodes
`MMBT3906T-7-F` (chosen equivalent, maker unknown). Merged by `work/schematic/sc1b/cat_merge.py` ->
`schematic/rename/<board>_cat.yaml` -> `rename.py --parts` on all nine (204 parts, 0 problems). Orchestrator decisions on
the agents' questions: C1 on VIN keeps the user's list rating (6.3 V, as built); Mosaic_PCB604_REV_B's 2.2 uF code stays (the user's
choice; Digi-Key no longer stocks it: noted); 1 nF stays 25 V (the lists' rating); resistor descriptions carry the
code's rating (1/10 W, jumper 1 A: higher than the lists' 1/16 W, same body); BK20104M121-T is "phaseout" at Taiyo
Yuden (the user's own part on Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8, kept: noted). Without a code: the half boards' X1 (frequency unknown: needs a
measurement of CAM_MCLK; a question for the user at SC3), S206_32FPS J1 now coded by oc4 (`order_codes_oc4.md`: Amphenol FCI `59453-121110EDHLF`, the 12-way of Mosaic_PCB604_REV_B / Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D's J2 family, long tail; tabs within 0.08 mm; not fitted, an alternative to P3; the user's "fpc connector??"), the
DNP parts of unknown value, and the non-parts (TP, H, FID, TH, pad fields, dies).

Tool (tx2, `tool_tx2.md`, commit 3764202): Reference / Value / **MPN** shown under every coded part (once on a
multi-unit part: U2A; `hide: [MPN]` opts out, never used); `padmaps:` (sheet / template item: a pad field drawn from
the board's footprint, bottom / top view by the part's side, pad numbers, net names, pin-1 dot, frame; grouped graphics,
nothing in BOM / netlist / parity; schcheck lint sees it). Compact_Pro_PN_714_REV_D's lint went 0 -> 24 with the codes (500 mil decoupling
rows). PCBs rebuilt with the codes: all nine DRC 0 / 0, readback 0. Drafters dp2 / dm2 / du2 / dc2 (sections "Round
1b" in `c_dp|dm|du|dc.md`) re-spaced the sheets and the 11 templates with codes (decoupling rows 1300 mil, wider
blocks; style 2.4 / 2.7 / 4.5 updated), every template re-proved on its boards (lint 0), J1's pad map in `mcu_system`
beside J1 (bottom view on Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D, top view on Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8) with a caption from the footprint; the Overview legend explains the
code line. Review rv4 (`review_rv4.md`): every catalogue code decoded against its value / rating / package (220 parts,
all correct), every code shown, the pad map matches the PCB, nothing earlier broke: 0 error / 0 major / 7 minor, all
fixed by the drafters (commits 470fa5c .. 09e439a). The user also asked about the S206_32FPS FPC connector ("fpc
connector??"): oc4 found it (commit 44dea88).

Shared build (logs `work/schematic/orch/sc1b_*.log`): `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D` PCB + jlcpcb + pcbway readback 0, DRC 0 / 0 (3 decided
exclusions); `sch.py Compact_Pro_PN_714_REV_D`: 0 / 0; **schcheck on `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D`: ERC 0 left (8 accepted), parity 0 left, netlist 68 / 68, names
0 differ, lint 0**; fab sets regenerated (the BOMs carry the order codes), gerbcheck equal on all three sets (copper 0
after slivers, drills 144 / 144). Review page `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/schematic review/index.html` + `Compact_Pro_PN_714_REV_D_schematic.pdf` rebuilt.

| Stop | What | State |
|---|---|---|
| SC1b | the user's review of Compact_Pro_PN_714_REV_D applied (order codes on every part, J1's pad map) | **reached 2026-12-04**; the user: "Continue, ignore boardview for now" |

After SC1b the user said (2026-12-04): "Continue, ignore boardview for now" (the boardview question is parked; no
comments on Compact_Pro_PN_714_REV_D's page).

### Phase 2: boards Compact_PN_297_REV_2, Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 (started 2026-12-04)

Setup (orchestrator): `pcb/<board>/decisions/schematic/schematic.yaml` (title blocks from the printed silk: Mosaic_PCB604_REV_B "PCB604 Rev B
15 Mar 2016", Compact_PN_297_REV_2 "PN 297, Rev 2 30 Sept 2014", Nano_PCB5070_REV_8 "PCB5070 REV8"; Overview + Power / MCU / USB / Camera on A3, as Compact_Pro_PN_714_REV_D)
and `symbols.yaml` (every part, from the sy reports and Compact_Pro_PN_714_REV_D's choices; J1 one column `Conn_01x10` on all three); a
setup build of each: 0 errors, every part has a symbol. Six drafters at once, each owning one kind of sheet and its
templates (reports `schematic/reviews/sc2_<id>.md`):

| Agent | Sheets | Templates owned |
|---|---|---|
| xp | Power on Compact_PN_297_REV_2, Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 | `buck_tps62590`, `ldo_main`, `mcu_power` |
| xm | MCU on Compact_PN_297_REV_2, Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 (Nano_PCB5070_REV_8's port 6, Compact_PN_297_REV_2's S25FL032P, pad maps) | `mcu_system`, `mcu_gpio`, `spi_flash` |
| xu | USB on Mosaic_PCB604_REV_B, Compact_PN_297_REV_2; Overview of Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Nano_PCB5070_REV_8 | `usb_fpc`, `auth_mfi337` |
| xd | USB on Nano_PCB5070_REV_8 (P1 USB-C, U7, U3, U6 MFI343, the PHY) | `usb_phy` |
| xb | Camera on Compact_PN_297_REV_2 | new `die18` (proved on S206_8FPS) |
| xa | Camera on Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 (J3: every pin a global label for the pairs) | `cam_mcu`, `shutter` |

Any template edit is re-checked on Compact_Pro_PN_714_REV_D (lint 0, netlist 68 / 68, ERC 8 accepted). Then: integration per board,
reviews, fixes, PCB sync per board (13a), shared builds, fab sets, review pages, stop SC2.

Drafting results (commits d7f51fb .. 67574db; reports `sc2_xp|xm|xu|xd|xb|xa.md`): every sheet 0 tool errors / lint 0,
every pad of its parts on its PCB net. Template changes: `mcu_gpio` two ids (`gnd_adc`, `straps_frame`; Compact_Pro_PN_714_REV_D
byte-identical), new `die18` (die23's layout + Compact_PN_297_REV_2's land-17 bias; proved on S206_8FPS and S206_32FPS); the rest only
header comments. Board-own drawings: Nano_PCB5070_REV_8's port 6 (one GND comb, VDD hops: 2 crossings, rule 3.5 bent), Nano_PCB5070_REV_8's USB page
(P1 -> U7 -> U3 -> PHY, U6 MFI343), Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's J3 with a global label / power symbol per pin (J3 numbers the bus the
other way round: joined by label pairs in one frame). Orchestrator: Compact_PN_297_REV_2 / Nano_PCB5070_REV_8 titles shortened (title block);
`erc_accepted.yaml` for Mosaic_PCB604_REV_B (8) / Compact_PN_297_REV_2 (5) / Nano_PCB5070_REV_8 (10) (U2 balls tied to rails as built); `schcheck.py`: a stacked pin tying
one part's no-net pads (Nano_PCB5070_REV_8's P1 shell S1-S4, one SHIELD pin with a no-connect) is a note, not a join. Question for the
user (xu): what Compact_PN_297_REV_2's GND contact lands J3-J5 / J7-J9 touch (drawn as plain GND lands).

Integrated (`work/<board>/schematic/int`, logs `work/schematic/orch/sc2_check_<board>.log`): Mosaic_PCB604_REV_B ERC 8 / 8 accepted, netlist
67 / 67, lint 0; Nano_PCB5070_REV_8 ERC 10 / 10, netlist 70 / 70 (P1 shell noted), lint 0; Compact_PN_297_REV_2 ERC 5 / 5, netlist 53 / 53, lint 0;
parity only names (13a). No J3 net is renamed by the sync. Reviews rv5 (Mosaic_PCB604_REV_B), rv6 (Nano_PCB5070_REV_8), rv7 (Compact_PN_297_REV_2) running.

Reviews (`review_rv5.md` Mosaic_PCB604_REV_B: 0 error / 0 major / 3 minor; `review_rv6.md` Nano_PCB5070_REV_8: 0 / 0 / 6; `review_rv7.md` Compact_PN_297_REV_2: 0 / 1 / 1).
Orchestrator's decisions on their questions: Mosaic_PCB604_REV_B's L27 gets an "As built:" note (TDK MLF1005 rated 30 mA, feeds U1 and
the sensor board's LDO through J3.4; drawn as built, not changed); Nano_PCB5070_REV_8's cable ground labelled `USB_GND_CONN` (else the
sync names it `Net-(P1-GND)`); the port-6 ties (a different pattern on each of the camera boards) noted "Inferred: board-version
strap" on all four boards incl. Compact_Pro_PN_714_REV_D (replaced 2026-12-19 by the board-ID table and the "Board ID:" lines,
f017431). Fixes by the same drafters (commits 3c3c35d .. a860d8b; "Fix round" sections in
their reports): Compact_PN_297_REV_2's SPI note names the SSP0 pins and the balls tied in parallel (rv7-1, the major); Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 boot-pin
note; one boot note per board; J1 captions name pad 1's shape; Nano_PCB5070_REV_8's U7 / I2C0 notes with datasheet figures, CX60
symbol shield pin spaced; Compact_PN_297_REV_2's TP9 on a short stub; Nano_PCB5070_REV_8's overview J3 line. Every board after the fixes: lint 0, netlist
unchanged, ERC 0 left. No separate verification review (all fixes were notes / small moves, each re-checked whole-board
by its drafter).

PCB sync (13a): maps `schematic/rename/Mosaic_PCB604_REV_B_sync.yaml` (34 nets), `Compact_PN_297_REV_2_sync.yaml` (31), `Nano_PCB5070_REV_8_sync.yaml` (36; P1's shell stays
without a net: noted in the map); no J3 net renamed; dry runs clean (156 / 181 / 211 values). Script
`work/schematic/orch/sc2_sync.sh` (private builds before / after x 3, samecopper), then `sc2_shared.sh` (shared builds,
Compact_Pro_PN_714_REV_D's schematic again, fab sets, gerbcheck, review pages with Compact_PN_297_REV_2's question pin on its GND lands).

Sync results (`work/schematic/orch/sc2_sync.out`, commit 8788603): rename.py clean on all three, **samecopper IDENTICAL
on all nine builds**, DRC 0 / 0 with the decided exclusions. The first shared parity check found one name form: KiCad
stores the "/" of a pin name escaped in an automatic net name (`Net-(U2E-P1_1{slash}BOOT0)`, Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's MOSI / MISO
series stub on the boot pin P1_1), while its netlist export shows "/": `sch.py --names` and schcheck's names map now
give the stored form (orchestrator); `Mosaic_PCB604_REV_B|Nano_PCB5070_REV_8_sync2.yaml` renamed that one net; Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 rebuilt, samecopper IDENTICAL again
(x 6).

Shared builds (logs `work/schematic/orch/sc2_*.log`, `sc2b_*.log`; scripts `sc2_shared.sh`, `sc2_shared2.sh`):

| Board | PCB (faithful / jlcpcb / pcbway) | Schematic `output/<board folder>/<board>.kicad_sch` | Fab sets + gerbcheck |
|---|---|---|---|
| Mosaic_PCB604_REV_B | readback 0, DRC 0 / 0 (2 decided) x 3 | ERC 0 left (8 accepted), parity 0 left, netlist 67 / 67, names 0 differ, lint 0 | regenerated; equal x 3 (copper 0 after slivers, drills 152 / 152) |
| Compact_PN_297_REV_2 | DRC 0 / 0 (5-6 decided) x 3 | ERC 0 left (5), parity 0 left, netlist 53 / 53, names 0, lint 0 | regenerated; equal x 3 (drills 153 / 153) |
| Compact_Pro_PN_714_REV_D | unchanged (PCB not touched) | rebuilt for its port-6 note: ERC 0 left (8), parity 0 left, 68 / 68, names 0, lint 0 | unchanged (SC1b) |
| Nano_PCB5070_REV_8 | DRC 0 / 0 (12 decided) x 3 | ERC 0 left (10), parity 0 left, netlist 70 / 70 (P1 shell noted), names 0, lint 0 | regenerated; equal x 3 (drills 153 / 153) |

Review pages `output/camera/<model>/<revision>/schematic review/index.html` + `<board>_schematic.pdf` (Compact_PN_297_REV_2's page carries a question pin on its GND
contact lands).

| Stop | What | State |
|---|---|---|
| SC2 | Compact_PN_297_REV_2 / Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 schematics, PCBs synced, fab sets, review pages | **reached 2026-12-04**; the user: "schema ok" |

The user's SC2 answers (2026-12-04): Compact_PN_297_REV_2's GND contact lands: "nothing touches those bare ground contacts on a final assembled device, maybe they are used for testing etc" -> Compact_PN_297_REV_2's Overview note "Inferred: test contacts; nothing touches them in the assembled device." (output/camera/Compact PN 297/Compact PN 297 REV 2 schematic + review page rebuilt: all checks 0); "schema ok"; asked what PWR_FLAG is (answered in chat: KiCad's ERC marker for a supplied net, no part).

Open for the user at SC2: Compact_PN_297_REV_2's six GND contact lands J3-J5 / J7-J9 (what touches them; pinned on Compact_PN_297_REV_2's page); for their
information: Mosaic_PCB604_REV_B's L27 (30 mA part feeding U1 + the sensor board's LDO, an "As built:" note), the port-6 ties read as a
board-version strap ("Inferred:"; replaced 2026-12-19 by the board-ID table and the "Board ID:" lines, f017431),
Nano_PCB5070_REV_8's U7 powered from 5 V VBUS above its 4.4 V operating maximum (note).

Phase 2 ended (2026-12-04): stop SC2 answered ("schema ok"). Then phase 3 (SC3): the five sensor boards from
`die18` / `die23` + the planned `sensor_ldo` / `p3_plug` / `sensor_flash` / `mclk_osc` templates (A4 sheets, style 9),
the five pair projects (`sch.py --pair`, the J3 <-> P3 mating rule), the pair check; the half boards' X1 frequency
question; sync + fab sets per board; stop SC3.

### Phase 3: the five sensor boards and the pair projects (started 2026-12-04)

Setup (orchestrator, commit e00af5f): `pcb/<board>/decisions/schematic/schematic.yaml` (A4; titles with the printed board
numbers: S206_32FPS "PCB2433 REV 3", S206_8FPS "PCB1830 REV 2", S304_18FPS "PCB2436 REV 3", S304_9FPS "PCB1887 REV 3",
S304_Nano_27FPS "PCB5103 REV1"; Overview + Connector / Power / Sensor (/ Flash on the half boards; S304_Nano_27FPS without
Power); sheet symbols 2000 x 900 at x = 1000 + 2300 k) and `symbols.yaml` (every part, from `symbols_sy1..3.md`;
R3 on the 206 boards `R_Pack04_Split` as xb's die18 proof); setup builds 0 errors. `schcheck.py`: a sheet's own
name / file texts are never "on" its own box (the S304 file names' '4' touched it in the estimate). Five drafters at
once (briefs: common rules + one section each; reports `schematic/reviews/sc3_<id>.md`):

| Agent | Sheets | Templates owned |
|---|---|---|
| ya | Connector on all five (P3 + labels, TH1 / TH2, S206_32FPS J1 DNP, S304_18FPS TP1-TP18, S304_Nano_27FPS flags) | new `p3_plug` |
| yp | Power on four (LDO U2, flags GND / VIN_A); Overview of all five | new `sensor_ldo` |
| yf | Flash on S206_8FPS, S304_9FPS (U3, U4, R6, R7, caps) | new `sensor_flash` |
| ys1 | Sensor on S206_8FPS, S206_32FPS (die18, R3) | `die18`, new `mclk_osc` (placed by ys2 on S304_9FPS) |
| ys2 | Sensor on S304_18FPS, S304_Nano_27FPS, S304_9FPS (die23, filter arrays, R1) | `die23` (+ filter-array layout) |

Rules new in phase 3: every P3 pin's net a global label / power symbol (the pair projects join by name); P3 pins on
one-pad nets named after the connector table keep the name (SC0a 5a) as a label stub + "Not used on this board" note;
one PWR_FLAG per net (yp GND / VIN_A, ya GND / +2V8 on S304_Nano_27FPS, the die drafters the die rails / FLASH_VCC).

Drafting results (commits a488db5 .. cdfa06a; reports `sc3_ya|yp|yf|ys1|ys2.md`): every sheet 0 tool errors / lint 0,
every pad of its parts on its PCB net. New templates `p3_plug`, `sensor_ldo`, `sensor_flash`, `mclk_osc`, `filt304`
(the 304 boards' "Camera bus filters": on A4 the 304 Sensor page is two blocks, filters left + die23 right, joined by
CAM_* label pairs); `die18` header only (Compact_PN_297_REV_2 rebuilt identical), `die23` two ids for the A4 boards (Compact_Pro_PN_714_REV_D byte-identical).

Integrated (`work/<board>/schematic/int`, script `work/schematic/orch/sc3_int.sh`, logs `sc3_check_<board>.log`, pages
`work/schematic/sc3int/`; commit b5fcfc4): 0 tool errors, lint 0, netlists S206_32FPS 32 / 32, S206_8FPS 35 / 35,
S304_18FPS 36 / 36, S304_9FPS 42 / 42, S304_Nano_27FPS 38 / 38 same pads (0 split, 0 joined); `erc_accepted.yaml` per
board (13 / 14 / 1 / 2 / 5: the one-pad P3 nets kept named for the pair join, U3_4 probe-via lands, the half boards'
flash WP# / HOLD# on FLASH_VCC): ERC 0 left; parity only names (13a). Reviews rv8 (206 boards), rv9 (S304_18FPS /
S304_9FPS), rv10 (S304_Nano_27FPS + family consistency) and the pair agent tq (five pair projects, role maps, pair
checks; it owns the pair functions of sch.py / schcheck.py) running. X1 frequency question: crops
(answered-page crops, removed 2026-12-13), `S304_9FPS_X1_parts.png` (not in git).

Reviews (`review_rv8.md` S206_8FPS / S206_32FPS: 0 error / 1 major / 4 minor; `review_rv9.md` S304_9FPS / S304_18FPS:
0 / 2 / 6; `review_rv10.md` S304_Nano_27FPS + family: 0 / 0 / 9). Every connection matches nets.yaml, every IC's pins
its datasheet, every value / code its part, every P3 net joins J3 by name under the mating rule. Majors: rv8-1 die land
17 (VBIAS) open without a note on the 206 boards; rv9-1 S304_9FPS's X1 -> MCLK by a label pair inside one block (wire
it); rv9-2 S304_9FPS's X1 / C11 supply join is inferred (note). Orchestrator's decisions: the half boards' titles name
the die ("S206_8FPS: sensor board, 18-land die, X1, flash", "S304_9FPS: ... 23-land die, X1, flash"); **no "Board "
prefix on the sensor boards** (rv8-5 / rv9: the A4 title field would overflow with ": Connector"; the board name is
the identifier); S304_Nano_27FPS's FPA_EN accepted-list note; the Flash page's "Inferred: calibration data" line dropped
(rv9-8: a guess about firmware); rv10-8 (the pair projects' duplicate PWR_FLAGs) and rv9's S304_18FPS + Mosaic_PCB604_REV_B grounded SPI
pins go to the pair agent tq. Fix round by the same drafters (SendMessage; ys1 first adds an id to `mclk_osc`'s
output stub so ys2 can wire X1 on S304_9FPS).

Fix round (commits 666e056 .. 106cef7; "Fix round" sections in `sc3_<id>.md`): ya S304_Nano_27FPS's flags frame; ys1
land 17 note, R2 texts above R2, land-4 note, `mclk_osc` id `out_end`, R3 references raised (the pairs' `S_` prefix);
ys2 S304_9FPS X1 wired to MCLK, the inferred X1 / C11 supply note, C2, frame title, land-4 note; yf Flash parts on
stubs, C10 beside U3, the calibration guess dropped; yp the five Overviews' wording. `schcheck.py`: a placed symbol
without pins (holes) is `pinless_symbol`, not "not in the schematic" (bc4c2e9). Every board after the fixes: 0 tool
errors, lint 0, netlists unchanged, ERC 0 left.

PCB sync (13a; `schematic/rename/<board>_sync.yaml`: S206_32FPS 5, S206_8FPS 3, S304_18FPS 14, S304_9FPS 14, S304_Nano_27FPS
13 nets: the local labels -> `/Sensor/..`, `/Flash/..`, S206_8FPS / S304_9FPS's land-4 net -> `Net-(TP1-Pad1)`; no P3
net renamed; script `work/schematic/orch/sc3_sync.sh`, `sc3_sync.out`; commit 8d84b7d): **samecopper IDENTICAL on all
15 builds**, DRC 0 / 0 (decided exclusions).

Pair projects (agent tq, `schematic/reviews/sc3_tq.md`, commit 9da9eb8): role maps `schematic_common/pairs/<pair>.yaml`
for all five; pair tools (one folder rule, pinless holes, pair ERC minus the boards' accepted lists and the map's `erc`
list, the sensor's PWR_FLAGs left out on nets joined with the main board (rv10-8), an A3 pair overview with the 24
mated pin pairs, the contacts and the differences from Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D); board builds byte-identical. Mated pins with different
nets (`contacts`): the 206 boards' P3.7 (one-pad P3_7) vs Mosaic_PCB604_REV_B's J3.17 GND and S304_18FPS's GND-tied P3.4 / 6 / 10 / 14 vs
Mosaic_PCB604_REV_B's MOSI / SCLK / SCT_NSS / MISO joined on the pair root by a global label pair (the copper joins them); S304_Nano_27FPS's
P3.12 vs Nano_PCB5070_REV_8's J3.14 (no net) listed open. Not noted before (now `known`): Compact_PN_297_REV_2 drives the buck's MODE from K7 where Mosaic_PCB604_REV_B uses H6;
Nano_PCB5070_REV_8 ties F6 / F8 to VDD and H7 to GND.

Shared builds (script `work/schematic/orch/sc3_shared.sh`, `sc3_shared.out`; pairs `sc3_pairs.sh`):

| Board | PCB (faithful / jlcpcb / pcbway) | Schematic `output/<board folder>/<board>.kicad_sch` | Fab sets + gerbcheck |
|---|---|---|---|
| S206_32FPS | DRC 0 / 0 (3 decided) x 3, samecopper vs the sync's after builds identical x 3 | ERC 0 left (13 accepted), parity 0 left, netlist 32 / 32, names 0, lint 0 | regenerated; copper 0 after slivers, drills 65 / 65 x 3 |
| S206_8FPS | DRC 0 / 0 (1) x 3, identical x 3 | ERC 0 left (14), parity 0, 35 / 35, names 0, lint 0 | regenerated; copper 0, drills 53 / 53 x 3 |
| S304_18FPS | DRC 0 / 0 (1) x 3, identical x 3 | ERC 0 left (1), parity 0, 36 / 36, names 0, lint 0 | regenerated; copper 0, drills 72 / 72 x 3 |
| S304_9FPS | DRC 0 / 0 x 3, identical x 3 | ERC 0 left (2), parity 0, 42 / 42, names 0, lint 0 | regenerated; copper 0 (faithful In1.Cu 1.2 mil^2 after slivers: fill), drills 72 / 72 x 3 |
| S304_Nano_27FPS | DRC 0 / 0 (3) x 3; jlcpcb / pcbway identical, faithful 2 zone-fill differences (ring-flat pad zones PZB_V005 / V009, edges <= 1 mil) | ERC 0 left (5), parity 0, 38 / 38, names 0, lint 0 | regenerated; copper 0, drills 67 / 67 x 3 |

KiCad's zone fill is not deterministic on S304_Nano_27FPS's small ring-flat zones: a third private build of the same
decisions differs from both others in other PZB zones (edges <= 1 mil, 1-6 mil^2; README: "kicad-cli's fill differs
slightly from run to run"); tracks, pads, vias, zone outlines identical.

| Pair (`output/pairs/<S> + <M>/`) | vs its own boards | vs the complete board | ERC | lint |
|---|---|---|---|---|
| S206_32FPS + Mosaic_PCB604_REV_B (vs Compact_PN_297_REV_2) | 0 differences | 81 nets same, 15 differences all known | 0 left (1 new, accepted: P3_7 contact) | 0 |
| S206_8FPS + Mosaic_PCB604_REV_B (vs Compact_PN_297_REV_2) | 0 | 78 same, 18 known | 0 left (1 new, accepted) | 0 |
| S304_18FPS + Mosaic_PCB604_REV_B (vs Compact_Pro_PN_714_REV_D) | 0 | 88 same, 10 known | 0 left (6 new, accepted: Mosaic_PCB604_REV_B's SPI balls on GND) | 0 |
| S304_9FPS + Mosaic_PCB604_REV_B (vs Compact_Pro_PN_714_REV_D) | 0 | 89 same, 7 known | 0 left | 0 |
| S304_Nano_27FPS + Nano_PCB5070_REV_8 (vs Compact_Pro_PN_714_REV_D) | 1 known (the open contact) | 84 same, 13 known | 0 left | 0 |

Review pages: `output/<board folder>/schematic review/index.html` + `<board>_schematic.pdf` for the five sensor boards and the five pairs
(`output/pairs/S206 32FPS + Mosaic PCB604 REV B/schematic review` ... `output/pairs/S304 Nano 27FPS + Nano PCB5070 REV 8/schematic review`); question pins: X1's frequency on S206_8FPS / S304_9FPS (Sensor
sheet, with the photo crop `<board>_X1_parts.png` beside the page), the GND contacts on S304_18FPS_Mosaic_PCB604_REV_B's root, the open contact
on S304_Nano_27FPS_Nano_PCB5070_REV_8's root.

| Stop | What | State |
|---|---|---|
| SC3 | five sensor boards + five pair projects, PCBs synced, fab sets, review pages | **reached 2026-12-04**; the user: "schema is ok" |

Open for the user at SC3: (1) the half boards' X1 frequency (no code without it; crops); (2) S304_18FPS + Mosaic_PCB604_REV_B: keep the
grounded SPI contacts drawn as joins (recommended) or list only; (3) S304_Nano_27FPS + Nano_PCB5070_REV_8: P3.12 / J3.14 listed open
(recommended); comments on the ten review pages. Not counted as findings: the sensor boards' titles without "Board "
(decided).

The user's SC3 answers (2026-12-04): (1) X1's frequency: "leave as is for now" (X1 stays `?MHz`, no order code, the
"To be supplied: X1 frequency" note); (2) "S304_18FPS grounds joined" (the pair keeps the four GND contacts drawn as joins);
(3) "ok" (S304_Nano_27FPS's P3.12 / J3.14 listed open); "schema is ok" (no comments on the ten pages). The question pins
are cleared from the four pages. **Phase 4 has nothing to apply: the schematic stage is done** (nine board projects with
schematic + PCB + fab sets in `output/<board folder>/`, five pair projects in `output/pairs/`, review pages `output/**/schematic review`).

Phase 3 ended (2026-12-04): the schematic stage is finished (stops SC0-SC3 answered, the user: "schema is ok").
Open, outside the stage and only on the user's word: X1's frequency on the half boards (when known: a code + value),
boardview, the faithful design's pinched spokes, the S304_Nano_27FPS die model, Compact_PN_297_REV_2's U3 variant.

## After the stage: bead-array order codes and replacement parts (RP, 2026-12-07)

Until now every 4-line bead array was Taiyo Yuden BK20104M121-T (120R @ 100 MHz, 0804). Compact_PN_297_REV_2, S206_32FPS and S206_8FPS
have no bead arrays (resistor arrays only): unchanged. The user's order codes (2026-12-07; not to be re-searched):

| Board | Refs | Main part (MPN, manufacturer) | Replacement part |
|---|---|---|---|
| Mosaic_PCB604_REV_B | L2, L5 | BK20104M121-T, Taiyo Yuden (kept, 120R) | BLA2ABD121SN4D, Murata |
| Compact_Pro_PN_714_REV_D | L2, L5 | BK20104W121-T, Taiyo Yuden (120R) | BLA2AAG121SN4D, Murata |
| Nano_PCB5070_REV_8 | L2, L5 | BK20104M241-T, Taiyo Yuden (240R) | BLA2ABD221SN4D, Murata (220R) |
| S304_Nano_27FPS | U1, U2 -> **L1, L2** (silk text too), L3 | MZA2010Y241C, TDK (240R) | BLA2ABD221SN4D, Murata (220R) |
| S304_9FPS | L1, L2, L3 | BK20104S121-T, Taiyo Yuden (120R) | BLA2AAG121SN4D, Murata |
| S304_18FPS | L1, L2, L3 | BK20104S121-T, Taiyo Yuden (120R) | BLA2AAG121SN4D, Murata |

The user's answers to the discussion (2026-12-07): the grade mix (Mosaic_PCB604_REV_B: M grade + Murata BD; Compact_Pro_PN_714_REV_D: W + AG; S304_18FPS / half:
S + AG) is intended; the replacement part is **visible on the schematic** and in the part's properties on the PCB
(footprint fields); 3D model: every array keeps the present BK20104M121-T model (a same-size stand-in for the TDK part,
said in the model note); the PCB lands stay as drawn (no copper change); the land check of the TDK MZA2010 and Murata
BLA2A land drawings against the drawn lands: done and reported (no change without the user's word).

RP work (2026-12-07; reports in schematic/reviews/):
- **Tools (rp1, `rp_tools.md`):** part keys `replacement_mpn` / `replacement_manufacturer`, as the fields "Replacement
  MPN" (shown on the schematic, with its name, one line under the MPN) and "Replacement Manufacturer" (hidden, like
  Manufacturer). Both are footprint properties on the PCB. The standard BOM gets two columns; the JLCPCB BOM keeps the
  main part only. Also `sch.py --pcb-dir`, and docs/DRAFTING.md.
- **Land check (`rp_lands.md`):** every new part fits the drawn lands. TDK MZA2010 is 0.075 mm short of TDK's land at
  each outer end, leaving 0.325 mm of fillet room. The Taiyo Yuden spec-sheet link form gives a 404 when opened
  directly, so every array links to the `detail?pn=` page (Mosaic_PCB604_REV_B too).
  - Lifecycle as the makers show it: BK2010 "Phaseout", BLA2A "NRND", MZA2010 no longer on TDK's site (datasheet via
    DigiKey). No change made because of it.
- **Data (`rp_data1.md`, `rp_data2.md`):** the six boards' arrays as in the table above, plus the 3D model notes
  (the model stays). S304_Nano_27FPS: U1/U2 -> L1/L2 with `rename.py --refs` (printed), the texts on the sheets and the
  pair map updated. Placements: the cam_mcu template's L2/L5 blocks are left-aligned; Compact_Pro_PN_714_REV_D's data climbs moved 100 mil
  right.
- **Shared rebuild (`work/schematic/orch/rp_shared.sh`, KiCad closed):** six boards x 3 builds give DRC 0 / 0 and
  samecopper identical. On S304_Nano_27FPS the only differences are the L1/L2 silk glyphs and the known ring-flat fill
  variance (<= 1 mil). ERC / parity / names / lint are 0, fab sets and gerbcheck are done, and the five pairs show
  0 unexplained, ERC 0 left, lint 0.
- **Review (`rp_review.md`):** the fields, PCB properties and BOMs match the table.
  - F1 (fill variance): accepted as build noise, as in phase 3.
  - F2: the S304 sensor sheets' field blocks sat midway between arrays. Fixed (`rp_fix_f2.md`): the arrays now stand
    1100 mil apart and the filter frame is 300 mil taller. Republished with `work/schematic/orch/rp_f2.sh`: the three
    boards and three pairs give ERC / parity / names / lint 0 and 0 unexplained.
- **Crops for the user:** (answered-page crops, removed 2026-12-13).

RP ended (2026-12-07). Open then, only on the user's word: X1's frequency on the half boards, boardview, the faithful
design's pinched spokes, the S304_Nano_27FPS die model, Compact_PN_297_REV_2's U3 variant.

## After the stage: the half boards' oscillator X1 (2026-12-10)

The user (2026-12-10): "206 half sensor has a 16MHz crystal generator clock, 304 sensor has a 24MHz, can you update
etc, i assume generator is similar to one used elsewhere on these pcbs"; then "also add info/note to them (on that
generator) that 16MHz is 8FPS, 24MHz is 9FPS". This closes the SC3 question (X1 `?MHz`, "to be supplied").

| Board | X1 Value | Order code (agent x1a's choice) | The sensor's frame rate (the user) |
|---|---|---|---|
| S206_8FPS | 16MHz | ECS Inc. ECS-2520MV-160-BN-TR | 8 FPS |
| S304_9FPS | 24MHz | ECS Inc. ECS-2520MV-240-BN-TR | 9 FPS |

- "Similar to elsewhere": the only other clock part (the camera boards' X1, Murata XRCGB24M000F0L00R0) is a passive 2.0 x 1.6 mm
  crystal; the half boards' X1 is an active 2.5 x 2.0 mm oscillator (OE / VDD on CAM_VCC2 2.8 V, OUT -> the die's
  MCLK), and Murata has no general 2520 CMOS oscillator (TCXOs only). So the family the symbol already names, ECS-2520MV (quartz, 1.6-3.6 V, CMOS,
  pins 1 OE, 2 GND, 3 OUT, 4 VDD), grade BN (+-50 ppm, -40..+85 C); both codes active at DigiKey. Datasheet
  https://ecsxtal.com/store/pdf/ECS-2520MV.pdf. Report `schematic/reviews/x1_data.md`.
- The FPS fact: X1's description (PCB footprint Description, BOM), a note on each Sensor sheet ("X1 = 16 MHz: the
  sensor runs at 8 FPS"), the X1 line on each Overview sheet; X1's note in parts/bottom.yaml (the user's word, dated).
- Land check (report only, lands as drawn): each terminal sits on its own land (overlap 0.55 x 0.64 mm); the drawn
  lands end just inside the body (no toe fillet, the joint forms underneath, as the original can on the same lands).
  3D model: the SG210 stand-in stays (same 2.5 x 2.0 x 0.8; KiCad 10's ECS-2520MV model file is not installed).
- Rename maps `schematic/rename/S206_8FPS_x1.yaml` / `S304_9FPS_x1.yaml`; `mclk_osc` lost `note_freq`; the "to be
  supplied" texts and X1 in the "No code" lists are gone; S304_9FPS's fab.yaml note on L1-L3 updated to the RP codes
  (stale since 2026-12-07). Shared rebuild (`work/schematic/orch/x1_shared.sh`, then `x1_text.sh` for the reworded
  sheet notes): both boards x 3 builds DRC 0 / 0, samecopper IDENTICAL x 6; ERC / parity / netlist (35 / 42 same
  pads) / names / lint 0; fab sets + gerbcheck; both pairs 0 unexplained, ERC 0 left, lint 0. Review x1r:
  `schematic/reviews/x1_review.md`; crops (removed 2026-12-13).

The S304_Nano_27FPS die model (U3's 3D model on the photo's die, its wires then ending on the neighbouring land): the
user (2026-12-10): "use as is" -> closed, no model variant.

Compact_PN_297_REV_2's U3 model variant (the user's 18-wire model, stitches 0.76 mm out vs the photo's 0.556): the user (2026-12-10):
"use as is too" -> closed, the model stays as placed in step 8.

The faithful design's pinched spokes: the user (2026-12-10) "fix it" -> fixed (docs/SENSORS.md "G5 results", the
"Found, for the user's review" bullet; S206_32FPS / S304_18FPS rebuilt: `work/schematic/orch/sp_shared.sh`, outputs
`sp_shared.out` / `sp_shared2.out`).

**Resume here (2026-12-10)**: X1, die model, Compact_PN_297_REV_2's U3 and the spokes done. Open, only on the user's word: boardview.

Boardview (2026-12-11, the user: "create a boardview"): `tools/boardview.py` (README, Tools) writes a `.brd` and an
HTML viewer per board into `output/<board folder>/boardview/`; the J1 pad maps on the sheets stay (a boardview is the PCB-side view).

## After the stage: the firmware pin check, fixes fx1 / fx2 (2026-12-10)

The firmware-vs-PCB pin check (`schematic/reviews/fw_pins/`: per-board reports, round 2, reviews rv1-rv3,
`fw_pins_names.md`) found the 18-land die's SPI drawn the other way round. On the user's answers (2026-12-10):

- **The 18-land die is the SPI master** (fx1): `Sensor_Die_18L` lands 11 SCLK / 10 MOSI `output`, 9 MISO `input` (were
  input / input / tri_state); land 8 nSS unchanged (the connector table). In the 206 capture the processor's SSP0 is
  the slave (`fw_pins_B.md` 3, `fw_pins_review_rv1.md` 4); in a boot probe it masters the half boards' sensor flash
  while the die is held in reset (`fw_pins_review_rv2.md` 3).
- **Label shapes per board** (as seen from each sheet, style 5.3):

| Board | SCLK / MOSI | MISO | Why |
|---|---|---|---|
| Compact_PN_297_REV_2 | local labels | | the SPI note: die master, U2 (SSP0) slave |
| Mosaic_PCB604_REV_B | bidirectional | bidirectional | SSP0 slave of the die in some firmwares, master of the half boards' flash in others |
| Nano_PCB5070_REV_8 | input | output | fx2: slave only. Nano 200 runs SSP0 as the slave of a 206 die on a sensor board not among ours (`fw_pins_r2_pro_49x_nano200.md` 5.3); Nano 300 leaves the lines idle (`fw_pins_D.md` 3); no Nano_PCB5070_REV_8 firmware is the master |
| S206_32FPS | output | input | the die only (P3, J1, Sensor sheet) |
| S206_8FPS | bidirectional | bidirectional | die master in capture; the processor masters the flash while the die is in reset |
| S304_9FPS, S304_Nano_27FPS | input | output | template `p3_plug` default (the flash view; S304_Nano_27FPS: open pins) |
| Compact_Pro_PN_714_REV_D, S304_18FPS | - | - | no SPI labels (Compact_Pro_PN_714_REV_D: balls open; S304_18FPS: P3's SPI pins on GND) |

- **`SSP0_SSEL`** (fx1): the B10 - H1 link (P2_9 CTOUT_3 -> P1_0 SSP0_SSEL, the SCT-made slave select;
  `fw_pins_names.md` F24) carries the global label `SSP0_SSEL` (template `mcu_gpio`) on Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Nano_PCB5070_REV_8 (Compact_Pro_PN_714_REV_D has no link); the
  PCB net `Net-(U2G-P1_0)` renamed by `schematic/rename/Mosaic_PCB604_REV_B|Compact_PN_297_REV_2|Nano_PCB5070_REV_8_ssel.yaml` (copper identical, samecopper x 9).
- Published sheet texts cite the firmware check, not the user. Reports: `fix_fx1.md` (shared rebuild
  `work/schematic/orch/fx_shared.sh`), review `fix_fx1_review_rfx.md` (all OK but Nano_PCB5070_REV_8's view -> fx2), `fix_fx2.md`
  (Nano_PCB5070_REV_8's six label shapes + comment, docs/DRAFTING.md template rows; Nano_PCB5070_REV_8's schematic and the S304_Nano_27FPS + Nano_PCB5070_REV_8 pair to rebuild).
- The whole firmware check (which firmware runs on which board, straps, every finding, the decisions, the renames):
  `docs/FIRMWARE.md`.

## After the stage: the board-ID table (2026-12-19)

The user (2026-12-19) asked for the board-specific U2 pins the firmware reads to identify the board, as a table on the
schematic. Their choices: on the MCU sheet, all four camera boards with the own row highlighted, tags at the strap
balls; content: the ID straps and the revision; texts and graphics only (no net, symbol or copper change).

- **Facts:** read from the s-f targets' code (all 51 targets: the source and a disassembly of every factory image) and
  reviewed independently against the images and the built PCBs (review FR: every cell and tag right; legend lines 2,
  6 and 7 corrected). The rules (model code = P6_9 + 2 x P6_5, the 603 / 714 loop test on P1_0 - P2_9, the revision
  balls, which firmware reads what): `docs/FIRMWARE.md` section 3, "Board identification, per firmware"; the same
  check corrected 14 statements there (92d9033).
- **Drawing** (f017431): on each camera board's MCU sheet, right of the Straps block and under SPI flash, a block of
  its own titled "Board identification: U2 balls the firmware reads at boot". One row per board (model straps, the
  loop link, model, revision balls, revision, what the P6_9-only firmwares see), the own row bold and boxed, the rules
  in a legend under it. The five pair projects show it on the main board's MCU page, with that board's row
  highlighted.
- **Tags** ("ID model", "ID loop", "ID rev b0" .. "b3") beside the strap balls drawn on the sheet. Left out where they
  would clutter: Compact_PN_297_REV_2's J5 (on the Camera sheet) and H5 (the tag touched the "GND" of H6's stub);
  Nano_PCB5070_REV_8's F9 / F8 / F6 / G5 (the VDD bus and its symbol fill the room left of the GND comb).
- **Strap lines:** each board's "Inferred: board-version strap" line is now a "Board ID:" line naming the model and
  revision balls; on Compact_PN_297_REV_2 a second line replaces "Unused, tied to GND as built: P1_10", which
  contradicted the table (P1_10 is revision bit 3).
- **Tooling:** the sheet key `tables:` in `tools/sch.py` (the tool draws frame, grid, bold header, own-row box and the
  wrapped legend; errors for a malformed table, warnings for an overlap, the title block or the page edge); one shared
  source `schematic_common/tables/board_id.yaml` (title, header, rows keyed by board, legend, `wrap`) that the four
  `mcu.yaml` place with `own: <board>`; docs/DRAFTING.md: the `tables:` key and style rule 7.4.
- **Checks** (the board-ID check, 2026-12-19): netlist, ERC and parity unchanged on the four boards and the five
  pairs, lint 0; only the MCU sheet file changes, and a board without `tables:` builds byte-identical to its published
  files. Review R1 (the drawing): 0 must / 1 should / 7 nice. Fixed (FX1): N1 the legend's `wrap` 9600 -> 7800 (the
  frame's right edge in line with the Reset and debug block; legend line 7 no longer breaks inside its bracket), N2 a
  semicolon between the model and revision groups of the "Board ID:" lines, S1 the `mcu_gpio` template's stale header
  comment, N5 schcheck's docstrings name tables, N7 sch.py's title-block / page-edge warning names the table. R1's
  docs items N3, N4 and N6: dated pointers in three board READMEs' step-4 records, the two phase-2 notes above, rule
  7.4's wrap.
- **Shared rebuild (2026-12-19):** `tools/build_all.py`'s graph filtered to the schematic chain (the four camera
  boards' sch -> schcheck -> review page -> PDF, the five pairs' `--publish` chain; no draw.py / fab.py run: PCBs and
  fab outputs unchanged): 50 steps, 0 failures, ERC / parity / lint 0, pairs 0 unexplained. Site data
  (`site_data.py --only schematic,files --check`): 0 problems; the table's texts are in the schematic search. Site
  suite: Windows 275 passed / 115 skipped / 0 failed; Linux container (CI=1, DejaVu) 275 / 115 / 0.
