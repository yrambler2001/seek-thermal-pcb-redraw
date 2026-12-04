# Schematic probe (agent sp): can scripts write KiCad 10 schematics that match our PCBs?

Date 2026-12-04. KiCad 10.0.8 (`kicad-cli`). Everything ran in `work/schematic_probe/` (git-ignored) on copies of
`out/A`; nothing in `out/`, `tools/` or any `decisions/` folder was changed.

## Short answer

| Question | Answer |
|---|---|
| Can a script write a `.kicad_sch` KiCad 10 loads? | **Yes.** ERC and netlist export load every file written; board A complete: **ERC 0 violations** (all severities). |
| Stock symbols + generated box symbols? | **Yes**, both. Stock symbols are copied into the file; boxes are generated from pin lists. |
| Can KiCad check the schematic against our PCB? | **Yes: `kicad-cli pcb drc --schematic-parity`** works headless. It matches parts **by reference** (R24 = R24); footprint paths are ignored (tested). |
| Does board A pass? | Every net, value and footprint ID matches. 28 items remain, all of 2 known kinds (see "Parity"): 23 pads with no net, 5 MPN fields missing on the PCB. Both are fixable in the build or filterable. |
| Second, independent check | Our own script compares the exported netlist with `A/decisions/nets.yaml`: **0 differences**; it also catches each injected fault. |
| Style a / style b | Both drawn for U4's buck supply; both pass the net check. Style a is fully scriptable; style b needs hand-written routes (about 50 lines of YAML for 9 parts). |
| Whole board A in style a | **One A3 sheet**, 49 parts, 88 nets. A two-sheet version gives the same netlist and parity result. |

## Files (relative to the project root)

| File | What it is |
|---|---|
| `work/schematic_probe/sp_sexpr.py` | S-expression reader / writer (90 lines; keeps quoted vs bare tokens) |
| `work/schematic_probe/sp_sch.py` | Prototype writer: stock symbol copy (flattens `extends`), box symbol generator, symbols, wires, junctions, labels, power symbols, no-connect flags, sheets, title block |
| `work/schematic_probe/sp_layout.py` | Style a rules: pin stub + label / power symbol, same-net neighbours share one, NC flags, field places, sizes for packing |
| `work/schematic_probe/sp_A_symbols.yaml` | The "agent decisions" for A: symbol per part, pins of the boxes, blocks, which nets get power symbols |
| `work/schematic_probe/sp_make_A.py` | Board A complete in style a (+ fault variants for the parity test) |
| `work/schematic_probe/sp_style_b_supply.yaml` | Hand-written style b drawing of the buck block (places, routes) |
| `work/schematic_probe/sp_make_samples.py` | Both style samples -> PDF + PNG |
| `work/schematic_probe/sp_check.py` | ERC + netlist + our net check + parity, with a summary |
| `work/schematic_probe/sp_parity_variants.py` | 15 parity experiments; results in `work/schematic_probe/A_var/parity_results.json` |
| `work/schematic_probe/sp_t1_minimal.py`, `sp_t2_quirks.py` | Format tests (every item type, a sub-sheet, quirks) |
| `work/schematic_probe/A/` | Copy of A's PCB project + the generated `A.kicad_sch` |

Sample images (PNG, readable at 100 %):

- `work/schematic_probe/samples/style_a_supply.png` (style a, buck supply U4)
- `work/schematic_probe/samples/style_b_supply.png` (style b, the same parts)
- `work/schematic_probe/samples/A_style_a_full.png` (whole board A, one A3 sheet, overview at 60 dpi)
- `work/schematic_probe/samples/A_style_a_full_crop.png` (top-left of that sheet at 150 dpi: U2 and the MCU support block)
- PDFs beside them: `style_a_supply.pdf`, `style_b_supply.pdf`, `A_style_a_full.pdf`, `A_style_a_two_sheets.pdf`

The USB block sample (J2, L1, L4, L3) was not drawn (optional item; time went into the parity tests).

## 1. File format: what a writer must produce (KiCad 10)

Header, from files KiCad 10 itself wrote (`share/kicad/demos/complex_hierarchy`, `video`, `kit-dev-coldfire-xilinx_5213`):

```
(kicad_sch (version 20260306) (generator "eeschema") (generator_version "10.0")
  (uuid "<sheet uuid>") (paper "A3")
  (title_block (title "...") (date "...") (rev "...") (comment 1 "..."))
  (lib_symbols ...copies of every symbol used on this sheet...)
  ...items...
  (sheet_instances (path "/" (page "1")))     ; root sheet only
  (embedded_fonts no))
```

Items (exact forms that loaded; numbers in mm, y down, up to 4 decimals):

| Item | Form |
|---|---|
| placed symbol | `(symbol (lib_id "Device:R") (at X Y ROT) [(mirror y)] (unit 1) (body_style 1) (exclude_from_sim no) (in_bom yes) (on_board yes) (in_pos_files yes) (dnp no) (uuid U) (property "Reference" "R24" (at ..) (show_name no) (do_not_autoplace no) (effects (font (size 1.27 1.27)) (justify left))) (property "Value" ..) (property "Footprint" "A:SMD0402_19x19_P1.0mm__R_0402_1005Metric" .. (hide yes)) (property "Datasheet" "" ..) (property "Description" "" ..) [(property "MPN" ".." .. (hide yes))] (pin "1" (uuid ..)) (pin "2" (uuid ..)) (instances (project "A" (path "/<root uuid>" (reference "R24") (unit 1)))))` |
| symbol on a sub-sheet | same, with `(path "/<root uuid>/<sheet-symbol uuid>" ...)` |
| wire | `(wire (pts (xy x1 y1) (xy x2 y2)) (stroke (width 0) (type default)) (uuid ..))` |
| junction | `(junction (at x y) (diameter 0) (color 0 0 0 0) (uuid ..))` |
| no-connect | `(no_connect (at x y) (uuid ..))` |
| local label | `(label "NET" (at x y ANG) (effects (font (size 1.27 1.27)) (justify left bottom)) (uuid ..))` |
| global label | `(global_label "NET" (shape passive) (at x y ANG) (fields_autoplaced yes) (effects (font (size 1.27 1.27)) (justify left)) (uuid ..) (property "Intersheetrefs" "${INTERSHEET_REFS}" (at x y 0) (effects (font (size 1.27 1.27)) (justify left) (hide yes))))` |
| hierarchical label | `(hierarchical_label "NET" (shape input) (at x y ANG) (effects ..) (uuid ..))` |
| sheet symbol | `(sheet (at x y) (size w h) (exclude_from_sim no) (in_bom yes) (on_board yes) (dnp no) (stroke ..) (fill ..) (uuid S) (property "Sheetname" "Page 2" ..) (property "Sheetfile" "A_p2.kicad_sch" ..) [(pin "NET" input (at ..) (uuid ..) (effects ..))] (instances (project "A" (path "/<root uuid>" (page "2")))))` |
| power symbol | a normal placed symbol whose library copy has `(power global)`; Reference `#PWRnnn` |

KiCad 10 quirks found (each tested):

1. **Unit sub-symbols** inside `lib_symbols` must be named `<symbol name>_<unit>_<body style>` (no `Lib:` prefix), e.g.
   `(symbol "Device:R" ... (symbol "R_0_1" ...) (symbol "R_1_1" ...))`. A wrong name makes `kicad-cli` stop with
   only "Failed to load schematic" (exit code 3), no detail.
2. **Derived stock symbols** (`(extends "...")`, e.g. 1325 of them in `Regulator_Linear`) must be flattened into one copy
   (parent graphics and pins, child properties, units renamed). The flattened LP5907MFX-2.8 gave no library warning.
3. **A power symbol's net is its Value**: `power:VCC` placed with Value `VIN` made net `VIN`. Power pins in KiCad 10's
   `power` library have empty names.
4. **Net names:** local labels and local power symbols (`(power local)`) name the net `/NAME` (sheet path prefix);
   global labels and global power symbols name it `NAME`. Our PCB nets are `NAME`, so **parity needs global labels
   or power symbols** (local labels gave 167 parity conflicts, see below).
5. **A wire end on the middle of another wire does not connect** unless a junction sits there (tested: no junction =
   "pin not connected"; with junction = connected). The writer must split wires at T-joins (it does) or add junctions.
   Labels do connect anywhere along a wire.
6. **Fields follow the symbol's orientation**: a field with angle 90 on a symbol turned 90 reads horizontally; on a
   symbol turned 180 (or mirrored left-right) `justify left` shows as right. The writer flips them so text lands where
   asked.
7. `#PWR` references must be unique across **all** sheets (duplicates: "schematic has annotation errors").
8. The project name in `instances` must be the `.kicad_pro` base name; the schematic must have the board's name
   (`A.kicad_sch` beside `A.kicad_pro`) for `pcb drc --schematic-parity` to find it.
9. ERC checks footprint IDs against the project's footprint libraries (`footprint_link_issues` warnings when the
   `fp-lib-table` / `A.pretty` are missing). Next to the built board (`out/<B>/`) they exist.
10. ERC needs a `PWR_FLAG` on each power net that has no power-output pin; a flag on a net that has one (here `+2V8`,
    U1 OUT) is itself an ERC error (`pin_to_pin`).
11. Stacked pins (stock `Device:Crystal_GND24`: pins 2 and 4 at one spot) are joined in the schematic (X1.2 + X1.4).
12. The netlist export writes `pinfunction` as `<pin name>_<pin number>` (e.g. `FB_3`) in 10.0.8; harmless.
13. `kicad-cli sch erc` returns 0 even with violations unless `--exit-code-violations`; read the JSON instead.

## 2. Symbols

- **Stock symbols** used for A: `Device:R`, `C`, `L`, `FerriteBead`, `R_Pack04`, `Crystal_GND24`,
  `Connector_Generic:Conn_02x05_Odd_Even`, `Mechanical:MountingHole_Pad`, `Connector:TestPoint`; power symbols
  `GND, VDD, +2V8, VBUS, VDDA, VSSA, VCC, PWR_FLAG`. Pin numbers 1 / 2 match our 2-pad land types.
- **Generated boxes** (pins = pad numbers): U4 (TPS62590, names and I/O/P types from the datasheet p.3), U1 (LP5907
  DQN), U5 (W25Q32JV), L3 (ECMF02-4CMX8, names from the net notes), L2 / L5 (4-line bead array), J2 (micro-USB, pin
  `MP` for both shell tabs), J3 (24 pins, names = net names), U2 (100 balls, names = net names in the probe).
- **Stock symbols that do not fit our pads** (the parity test shows it): `Memory_Flash:W25Q32JVZP` has a 9th pin `EP`
  (our land has 8 pads: "No pad found for pin 9"); `Connector:USB_B_Micro` calls the shell `SH` (ours `MP`);
  `Regulator_Linear:LP5907MFX-*` uses SOT-23-5 numbering (U1 is X2SON-4: different pin numbers). So every stock
  symbol needs a pin-number check against the land type; a box is the fallback.
- **U2 (LPC4330FET100)**: the stock `MCU_NXP_LPC:LPC433xxET100` names every ball our nets use for a function the same
  way (RESET B6, TMS C4, TCK H2, USB0 D1/D2/E1/E2/E3/F1/F3, XTAL B1/C1, SPIFI A7/B7/B8/C7/D7/E7, VDDREG, VDDIO, ...).
  13 balls on GND / VDD are signal pins in it (A1-A5, B3 ADC / RTC / WAKEUP, C9 / F6 / F8 / G5 P6_x, K6 CLK2, C6 / C10
  P2_8 / P2_7 = boot pins): consistent with tied-off unused pins and boot straps, to be confirmed against the LPC4330
  ball map (datasheet p.7 Fig 4). With it, A's parity and net check are unchanged; ERC adds 10 items (2 power pins not
  driven on USB0_VDDA3V3, 8 GPIO-to-power-flag warnings) and the sheet needs a second page.
- **Footprint library**: yes, each board is a project library: `out/A/A.pretty` + `out/A/fp-lib-table` (nickname
  `A`). The PCB's footprint IDs are `A:<land type>`, or a variant when a part differs from its land type:
  `A:<land type>__<3D model file stem>` (own model, e.g. `A:SMD0402_19x19_P1.0mm__R_0402_1005Metric`) or
  `A:<land type>__<REF>` (own mask / trimmed openings) (`tools/draw.py` "lib_name", `tools/kicad_build.py` mask
  trims). A has 18 library footprints for 49 parts. The schematic's Footprint field must be this exact string; the
  probe reads it from the built PCB (cheapest, always right); a shared function with `draw.py` would also do.

## 3. Checking the schematic against the PCB (the main question)

`kicad-cli pcb drc --schematic-parity --format json --severity-all -o out.json A.kicad_pcb` (with `A.kicad_sch` and
`A.kicad_pro` in the same folder) writes a `schematic_parity` list. ~5 s for board A.

**How KiCad matches**: by **reference designator**. Footprint paths (`(path "/<root>/<symbol uuid>")`) are not used
by this check: the same result with no paths (our PCBs), correct paths, two paths swapped (R24 / C1), and a wrong
path. It compares per part: the footprint ID, the Value, DNP / BOM / position-file flags, every symbol field (must
exist on the footprint), and each pad's net name.

What it reports (each case = the good A schematic with one change; items beyond the base case):

| Fault | Parity report | Our net check |
|---|---|---|
| none (base) | 28 known items (below) | 0 |
| wrong net (C23.1 on VDD instead of BUCK_FB) | `net_conflict`: Pad net (BUCK_FB) doesn't match net given by schematic (VDD), Pad 1 of C23 | VDD extra C23.1; BUCK_FB missing C23.1 |
| part missing in the schematic (R26) | `extra_footprint`: Extra footprint R26 | GND / VSSA miss R26 |
| extra part in the schematic (R99) | `missing_footprint`: Missing footprint R99 (1k) | GND / VDD extra R99 |
| wrong footprint ID (R24 without its `__R_0402...` variant) | `footprint_symbol_mismatch`: A:...__R_0402_1005Metric doesn't match footprint given by symbol (A:SMD0402_19x19_P1.0mm) | (not checked) |
| wrong value (C1 10uF) | `footprint_symbol_mismatch`: Value doesn't match symbol value | (not checked) |
| renamed reference (R24 -> R30) | missing R30 + extra R24 | R24 / R30 swap |
| symbol with a pin the land lacks (stock W25Q32JVZP) | `net_conflict`: No pad found for pin 9 in schematic | 0 |
| DNP only in the schematic (C1) | `footprint_symbol_mismatch` x2: 'Do not populate' and 'Exclude from bill of materials' settings differ | 0 |
| local labels instead of global | 167 `net_conflict`: Pad net (J3_6) doesn't match (/J3_6) | 0 (it strips the `/`) |
| no NC flags | same as base (single unconnected pins are `unconnected-(...)` either way); only ERC differs | 0 |

The 28 items of the good schematic, and what to do with them:

| Items | Why | Fix (choose) |
|---|---|---|
| 23 `net_conflict` "Pad missing net given by schematic (unconnected-(U2-NC-PadA9))" | pads with no net on the PCB (22 in nets.yaml + J2's 2nd MP pad); the schematic gives every unconnected pin a net `unconnected-(REF-PIN-PadN)` | **filter them in our checker** (PCB pad has no net and the schematic net starts with `unconnected-(`), or have the build name such pads the KiCad way (needs the pin names: not recommended) |
| 5 `footprint_symbol_field_mismatch` "Missing symbol field 'MPN' in footprint" (C2, C14, L1, L4, R3) | the schematic carries `MPN` (parts.yaml `mpn`); the PCB footprints have no such field | **the build writes the same fields onto the footprints** (MPN, and Datasheet / Description if the schematic fills them) |

## 4. Style samples (buck supply around U4: U4, L1, L8, C1, R1, R19, R24, C23, C6)

| | style a "labels" | style b "wires" |
|---|---|---|
| image | `work/schematic_probe/samples/style_a_supply.png` | `work/schematic_probe/samples/style_b_supply.png` |
| how drawn | grid of symbols; each pin a 2.54 mm stub + global label or power symbol; same-net neighbour pins (U4 VIN+EN, GND+PAD) share one | part places and 21 wire routes written by hand in `sp_style_b_supply.yaml`; power symbols where a net leaves (VBUS, VIN, VDD, GND); one global label (BUCK_MODE to U2); a note with the VDD formula |
| decisions needed | symbol, block, order (a few lines) | every place and route (about 50 lines for 9 parts); 2 rounds to clear text overlaps |
| reads like | a netlist: each part alone, connections found by name | a circuit: the divider beside FB, C23 across R19, L8 in line, caps under their rails |
| ERC | 4 errors `power_pin_not_driven` (GND, VDD, VIN, VBUS: no PWR_FLAG on a block-only sheet; the full board has them) | same 4 |
| our net check (block pads vs nets.yaml) | 0 problems | 0 problems |

The writer checks a style-b route only mechanically: it refuses diagonal segments, splits wires at T-joins and
places junction dots where 3+ ends meet; it does not move anything.

## 5. Board A complete in style a

- **1 A3 sheet** (`samples/A_style_a_full.png`): 9 blocks (MCU, MCU support, decoupling, buck, LDO, flash, USB, J3,
  debug) + a power-flag block; packed automatically from the block lists. About 60 % of the sheet used; U2 (100-ball
  box) is the tallest block (173 mm).
- **ERC: 0 violations**, all severities (after adding PWR_FLAGs to the power nets that have no power output).
- **Netlist**: 49 parts, 88 nets (67 of nets.yaml + 21 single unconnected pins). Our net check: **0 differences**.
- **Parity**: 28 items, all of the two known kinds above; **0 wrong nets, 0 wrong values, 0 wrong footprint IDs,
  0 missing / extra parts**.
- **Two sheets** (root + a sub-sheet joined by global labels / power symbols): identical netlist and parity result.
- Time: generate ~3 s; ERC + netlist + parity ~7 s.
- Density notes: adjacent pins with different power nets on one side put their power symbols 2.54 mm apart
  (U2 top: VBUS / VDD touch); the R3 array's labels run vertically. A real symbol for U2 (stock or datasheet box)
  needs a second sheet or split units.

## 6. What `tools/` would need

| Piece | What | Size |
|---|---|---|
| `tools/sch.py` (new) | the writer: S-expression I/O, stock symbol copy + flattening, box symbols, style a rules, style b routes (split + junctions), sheets, title block; writes `out/<B>/<B>.kicad_sch` + `<B>_sch.kicad_sym` + `sym-lib-table` | the probe's three modules are ~700 lines; ~800-1000 lines for production |
| decision files (per board) | `<B>/decisions/schematic/symbols.yaml` (per part: stock lib_id or box pins with names / types / sides and the source page), `blocks.yaml` (style a: blocks, order, power-symbol nets), or per-sheet placement + routes (style b) | agent-written |
| `tools/schcheck.py` (new) | ERC (JSON, accepted-items list), our netlist vs `nets.yaml` (names + pad sets), parity with the known-item filter; a report like `draw.py`'s | ~200 lines (probe: `sp_check.py`, 120 lines) |
| `tools/kicad_build.py` (change, not done) | (1) write the schematic's fields onto each footprint, hidden: `fp.SetField("MPN", ...)` (KiCad 10 Python; adds a `PCB_FIELD`) so parity has no field items; (2) recommended: footprint path + sheet info so KiCad's GUI "Update PCB from Schematic" keeps the footprints: `fp.SetPath(pcbnew.KIID_PATH("/<root uuid>/<symbol uuid>"))`, `fp.SetSheetname("/")`, `fp.SetSheetfile("<B>.kicad_sch")`, with UUIDs derived from the board and reference (uuid5, as the probe does) so the build needs no schematic; DRC parity itself does not need this | small |
| footprint IDs | the writer takes them from the built PCB (or a function shared with `draw.py`) | - |
| DNP parts | the symbol must carry `(dnp yes) (in_bom no) (in_pos_files no)` to match the build's three flags | - |

Not verified: KiCad's GUI "Update PCB from Schematic" (no CLI command); by default it matches by path, so without
paths in the PCB it would need its "re-link by reference" option.

## 7. Rough size of the whole job

| Board | Parts (2-pin) | Pins | Nets | Biggest parts | Style a sheets (A3) |
|---|---|---|---|---|---|
| A | 49 (37) | 268 | 67 | U2 100, J3 24 | 1 (2 with a full U2 symbol) |
| B | 92 (78) | 320 | 53 | U2 100, U3 18 | 2 |
| C | 80 (66) | 322 | 68 | U2 100, U3 23 | 2 |
| D | 54 (40) | 312 | 70 | U2 100, P1 28, J3 24 | 2 |
| S206_full / S206_half | 20 / 29 | 101 / 118 | 32 / 35 | P3 25, U3/U5 18 | 1 each |
| S304_full / S304_half / S304_full_27 | 40 / 28 / 18 | 128 / 133 / 99 | 36 / 42 / 38 | P3 25, U3/U5 23 | 1 each |

Agent effort, rough:

- **Shared**: U2's symbol once (stock LPC433x checked against the LPC4330 ball map, or a datasheet box): ~1-2 h; the
  writer + checker in `tools/`: ~1 day.
- **Style a**: per board, symbol decisions for its ICs / connectors (3-6 boxes, ~15 min each from the datasheets) +
  block lists (~20 min) + one review of the sheet (~30 min): **~1.5-3 h per big board, ~1 h per sensor board**;
  drawing and checks take seconds. Net correctness is guaranteed by the checks.
- **Style b**: the above + hand routes. The sample: 9 parts, ~50 YAML lines, 2 overlap fix rounds (~40 min).
  Extrapolated ~4-5 min per part plus reviews: **A ~4-6 h, B / C ~6-8 h, D ~4-6 h, sensors ~1.5-3 h each, ~35-50 h
  in all**. Dense parts (U2, J3) would still use label stubs in practice, so a **hybrid** (style b for supplies,
  USB, analog; style a stubs for the MCU and connectors) costs roughly half of full style b.

## 8. Packages

None needed; no download or install was made. The 90-line S-expression module replaces libraries such as `kiutils`
or `sexpdata`.
