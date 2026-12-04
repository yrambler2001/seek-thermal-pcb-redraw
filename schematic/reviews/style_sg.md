# Schematic style guide and family sheet plan (agent sg, 2026-12-04)

Phase 0 wave 2. Written: the section "Schematic style" at the end of `DRAFTING.md` (the guide, the templates, the
family sheet plan); a sample on a private build (`work/schematic/sg/`, git-ignored); this report. Nothing else was
changed.

## 1. The guide (DRAFTING.md "Schematic style")

Numbered rules, so reviewers can cite them ("2.4", "4.5"); each says whether the lint, the writer, ERC or parity
enforces it, else the reviewer checks it on the 150 dpi PNG at 100 %.

| Section | What it fixes |
|---|---|
| 1 Pages, blocks, sheets | A3 for A-D, A4 for the sensor boards (the user's 4a); 300 mil inside the border, title block kept clear; one function per dashed frame with a "<function>: <in> -> <out> (<ref>)" title; frames 300 mil apart; wires between blocks only straight across a gap; the overview page (sheet symbols without pins, notes, mechanical) |
| 2 Placement | flow left -> right, supplies up, ground down; 100 mil grid; a spacing table (shunt rows 500 mil, T-joins 200 mil, texts 100 mil clear ...); shunts vertical, series parts horizontal, turn by 180 (never swap nets); field places |
| 3 Wires | wires everywhere inside a block; no 4-way joins (offset 200 mil); stubs >= 100 mil from IC pins; rails, combs for adjacent supply balls, buses as parallel wires |
| 4 Power | every supply named by power symbols where it is made; GND under every part; connector supply pins by power symbols; all PWR_FLAGs in one "ERC power flags" frame |
| 5 Labels | the label policy (5.1, written for 13 a, with the 13 b text beside it), placement, shapes, names = the PCB's |
| 6 Parts | decoupling, regulators, crystal, pull-ups, arrays, U2's seven units (sheet per unit), connectors, no-connects, DNP, test points, mechanical parts, TH1 / TH2 |
| 7 Texts | 50 mil everywhere, frame titles 60 mil bold; note kinds: formula, datasheet function, "As built:", "Inferred:", "Off board:"; the overview notes |
| 8 Templates | 16 templates (below) |
| 9 Family plan | per board, per page: sheet, blocks, parts (below) |

**Label policy.** Rule 5.1 is the one paragraph that changes with the user's question 13. Under **a** a designer
labels: power symbols for supplies, global labels for signals between sheets and at the board-to-board connector,
local labels only where a name helps, no label on short obvious nets. KiCad then names those nets `/<sheet>/NAME`
or `Net-(REF-PIN)`, and the PCB is renamed to match. In the sample, BUCK_FB becomes `Net-(U4-FB)` and BUCK_SW
becomes `Net-(U4-SW)` (`work/A/schematic/sg/names_map.yaml`). Under **b** every named net keeps its PCB name
through a global label or power symbol; short nets get one passive global label at their node.

## 2. The family sheet plan (DRAFTING.md section 9)

| Boards | Pages |
|---|---|
| A, B, C, D (A3) | 1 Overview, 2 Power (buck, LDO, U2 unit A + decoupling, ERC flags), 3 MCU (clock, reset + debug, straps / unused, SPI flash), 4 USB (connector + ESD, USB PHY, authentication), 5 Camera (U2 E + J3 / the die, shutter) |
| S206_full, S304_full (A4) | 1 Overview, 2 Connector (P3, TH1 / TH2, J1 FPC / TP1-TP18), 3 Power (sensor LDO, flags), 4 Sensor (die, rails, series parts) |
| S206_half, S304_half (A4) | as above + 5 Flash (U3, U4 OR gate, R6 / R7, FLASH_VCC caps); X1 is on Sensor |
| S304_full_27 (A4) | 1 Overview, 2 Connector (+ flags), 3 Sensor (no LDO) |

Differences from the brief's example list, and why:
- **No "Memory" or "Shutter" sheet.** With A3 sheets (4a), the flash is a block on MCU, next to U2's SPIFI unit.
  The shutter is a block on Camera, because on A / D it wires straight to J3.6 / J3.8. Separate sheets would leave
  two A3 pages almost empty.
- **The camera sheet is called "Camera" on all four boards.** It holds U2's unit E: on A / D with J3, on B / C with
  the die. So the page holds the same function on every board.
- **Root = "Overview"** on all nine boards: the table of contents, the power tree, the mating board, and the
  mechanical parts.

**Templates the plan implies:** buck_tps62590, ldo_main, mcu_power, mcu_system, mcu_gpio, spi_flash, usb_fpc and
shutter (A-D, or A-C); auth_mfi337 (B, C); b2b_main (A, D); die18 (B + both 206 boards); die23 (C + the three 304
boards); sensor_ldo (four sensor boards); p3_plug (all five); sensor_flash and mclk_osc (half boards). D's USB-C
block and D's MFI343 block are D's own. B's flash S25FL032P has its own symbol, and a template fixes the symbol, so
B copies the spi_flash layout instead of placing it.

## 3. The sample (proof that the rules can be drawn)

| Item | Result |
|---|---|
| What | board A, the overview (4 sheet symbols, notes, H1) and the Power sheet (buck, LDO, U2 unit A with 7 decoupling caps and the VDDA filter, ERC flags): 26 parts; MCU / USB / Camera are empty sheets that only fill the table of contents |
| Decisions | `work/schematic/sg/A_sch/` (`schematic.yaml`, `symbols.yaml`, `sheets/root.yaml`, `sheets/power.yaml`) |
| Build | `tools/sch.py A --work sg --sch-dir work/schematic/sg/A_sch`: 0 errors (warnings: parts not placed). Re-placed after tw's symbol-sizing change (commit 60efcbf) |
| Lint | **0 problems, 0 style notes** (`tools/schcheck.py A --work sg`) |
| Netlist | the 11 nets drawn: same pads as nets.yaml, 0 split, 0 joined |
| ERC | 4 items, all "U2 units not placed" (the sample is partial) |
| Pictures | `work/schematic/sg/A_power_sample-1.png` (overview), `-2.png` (Power), PDF beside them |

What the sample changed in the guide:
1. **VBUS needs a PWR_FLAG.** ERC flagged it: KiCad's power symbols are power inputs, so every supply net without
   a power-output pin needs a flag, including nets that come from a connector (4.5).
2. **A power symbol on an IC pin end collides with the pin number.** U4's stacked "[6,7]" ran into the GND
   symbol. Rule 3.6: put a >= 100 mil stub before IC pins. A 2-pin part's pin end is fine without a stub.
3. **The lint misses texts that touch.** C1's value touched the BUCK_MODE label with 0 mil gap, and the lint does
   not report that. Rule 2.4 sets a 100 mil text clearance for reviewers to check.
4. **Two smaller spacing fixes:** frames were 200 mil apart at one place (now 300 mil), and the divider node needs
   two separate joins, FB and C23, 200 mil apart to avoid a 4-way.

## 4. Open points

| # | Point | For |
|---|---|---|
| 1 | Intersheet references (page numbers beside global labels, standard in a production set) do not show. The writer stores the field hidden, and the project file has no schematic setting. Recommended: the build writes KiCad's "show intersheet references" setting; this needs a test | tw / orchestrator |
| 2 | U4's stacked pin number "[6,7]" renders as a turned bracket beside the GND pin. It reads, but it is busy | sy1 / tw (symbol) |
| 3 | B's nets were not renamed yet when this was written (SHUTTER_A / B, VIN_LDO, CAM_CTRL); A and the sensor boards were. B's drafters must start after B's renames | orchestrator |
| 4 | Under 13 a, the PCB is renamed to KiCad's names, so nets like BUCK_FB / BUCK_SW become `Net-(U4-FB)` / `Net-(U4-SW)`. The user may want to see this before answering 13 | orchestrator (SC0a page) |
| 5 | A3 for every main-board sheet: A's Power sheet fills about 55 % of the page. That is accepted; spacing is never squeezed to fill a page | - |
| 6 | All PWR_FLAGs in one frame (4.5) is a choice. The alternative is a flag where each rail is made. One frame keeps the circuit clean and the list easy to check | reviewers |
