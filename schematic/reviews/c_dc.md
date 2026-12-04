# Board C schematic, sheet "Camera" (drafter dc, 2026-12-04, phase 1 pilot)

Written: `C/decisions/schematic/sheets/camera.yaml` (page 5) and three templates in `schematic_common/templates/`:
`cam_mcu.yaml`, `die23.yaml`, `shutter.yaml`. No other file in `C/decisions/` was changed; `schematic.yaml` and
`symbols.yaml` need no change. Scratch (git-ignored): `work/schematic/dc/` (private decision copies, proofs, crops,
`mynets.py` = a per-pad check of given refs against nets.yaml).

Picture: `work/schematic/dc/C_dc-5.png` (150 dpi, page 5 of `work/schematic/dc/C_dc.pdf`).

## 1. What the sheet holds

| Block (frame title) | Zone | Parts | How it is drawn |
|---|---|---|---|
| Camera bus: U2 unit E -> image sensor die (U3) | A1-D4 | U2 unit E, R4, R5, L2, L5 (template `cam_mcu`); U3, R2, C3, C4, C5, C15, C16, C17, TP1-TP5 (template `die23`) | One frame, both templates side by side, joined by board-own wires (13 lines: 1.4 allows wires only inside one block). Top: +2V8 -> comb -> R2 (horizontal, inputs left) -> three rails fanned out: CAM_VCC21 (top), CAM_VCC19, CAM_VCC2, each named by its power symbol where R2 makes it, its test point(s) near R2, 2.2uF + 1nF near the die, then a drop into its VCC land (nested, nothing crosses). Below: U2 unit E left, the ball groups joined by short wires at the unit (ARESET_N J5 / K4, FRAME J4 / J7 / K7, RW H8 / J9 / K10), R4 on MCLK, R5 on PCLK, L2 / L5 on DATA0-7, then straight to the die. The die sits two rows higher than U2's data rows, so the data bus steps up together once (3.9) and L2 gets room for its texts above it; MCLK and ARESET_N step down to the die's rows, FRAME / RW / PCLK run straight. GND comb under the die, TP5 on land 4, no-connects on UNK 3 / 22 / 23, R2.5 and U2's open balls (A10, J2, A8, J1, K1, K2, E8). Note: "As built: U3 is a bare sensor die bonded to the board, part unknown (UNK = function unknown)" |
| Shutter drive: U2 unit F -> FLAG+ / FLAG- (U2) | A4-B6 | U2 unit F, R8, R9, C11, TH1, TH2 (template `shutter`) | Each coil end: one ball direct, one through 100R (D8 + H10 -> R8 = FLAG+, D9 + D10 -> R9 = FLAG-); D8 steps up and D10 steps down so R8 / R9 keep room for their texts; C11 across the two lines; TH2 / TH1 at the line ends; local labels FLAG+ / FLAG- (the note names them); note "Off board: shutter coil between TH1 (FLAG-) and TH2 (FLAG+)" |

## 2. Templates

All three: C's placement is the identity (`T_<ref>` -> `<ref>`). Wires to parts that another board has turned the
other way on its PCB are drawn by **coordinates**, so that board omits the `T_` ref and places its own symbol with
its pins on the same points (the idiom used below as "own X rot N at [..]", template coordinates). Optional items
carry ids. Every header comment repeats the deltas.

| Template | Origin | Refs (`uses`) | Nets drawn | Ids for `omit` |
|---|---|---|---|---|
| `cam_mcu` | U2 unit E at [0, 0]; every line ends at the far column x = 3100 (C: 4600) | T_U2 (LPC4330FET100, unit 5), T_R4, T_R5 (Device:R), T_L2, T_L5 (Device:L_Pack04) | none named (the board names the far side) | `nc_ssp` (no-connects on A10, J2, A8, J1, K1, K2), `nc_e8` |
| `die23` | the die at [0, 0] | T_U3 (Sensor_Die_23L), T_R2 (R_Pack04), T_C3 / T_C15 / T_C4 / T_C16 / T_C5 / T_C17 (Device:C), T_TP1-T_TP5 (TestPoint) | +2V8, CAM_VCC21, CAM_VCC19, CAM_VCC2, GND (power symbols) | `r2` (comb, fan-out, +2V8 symbol), `t_c3` ... `t_c17` (each cap's stub + GND) |
| `shutter` | U2 unit F at [0, 0]; frame included | T_U2 (unit 6), T_R8, T_R9, T_C11, T_TH1, T_TH2 (Conn_01x01) | FLAG+ / FLAG- (local labels) | `lbl` (the two labels), `note_coil` |

`cam_mcu` and `die23` have **no frame** of their own: each is half of a block, and that block's frame always holds
board-own parts too (C: both templates; A / D: cam_mcu + J3; the 304 boards: die23 + their filter arrays). The board
draws the frame.

### Deltas per board (checked against each board's nets.yaml)

| Template | Board | Placement |
|---|---|---|
| cam_mcu | C | identity |
| cam_mcu | A | omit `[T_R5, T_R4, T_L5, nc_ssp, nc_e8]`; own R4 rot 90 at [1400, -1400] (R4.1 = CLK0); own L5 rot 270 at [2700, 400] (A's MCU side on pins 1-4), its fields on one line below (A's SSP lines pass under it); own PCLK wire J8 -> [1800, -400] -> [1800, -600] -> x 3100 (no R5); own SSP lines: A10 + J2 -> SCT_NSS, A8 + J1 -> SCLK, K1 -> MOSI, K2 -> R2 100R (rot 90) -> MISO, E8 -> FPA_EN; global labels (or wires to J3) at x 3100 |
| cam_mcu | D | omit `[T_R5, T_L5, nc_ssp]`; R4 identity; own L5 rot 90 at [2700, 300]; own PCLK wire; SSP lines as A, R2 rot 270 (R2.2 = P1_1); E8 stays open (keep `nc_e8`) |
| die23 | C | identity |
| die23 | S304_half | refs T_U3 -> U5, T_C3 -> C1, T_TP5 -> TP1; nets `+2V8: +2V8_CAM`; omit `[T_R2, T_C4, T_C5, T_C15, t_c15, T_C16, t_c16, T_C17, t_c17, T_TP1, T_TP2, T_TP3, T_TP4]`; own R2 rot 270 mirror x at [-4600, -2600] (lines 4-5 / 3-6 / 2-7 land on the same rail points); own C4 / C5 rot 0 at [-1100, -2300] / [-1100, -1500]; R2.8 (where C has the no-connect) -> FLASH_VCC; C2 (1nF on +2V8_CAM), X1 / C11 board-own |
| die23 | S304_full_27 | refs T_U3 -> U3, T_C3 -> C1, T_C15 -> C2, T_C4 -> C4, T_C16 -> C5, T_C5 -> C6, T_C17 -> C7 (all turned as on C); omit `[T_R2, T_TP1 ... T_TP5]`; own R2 as S304_half, no-connect on its pin 8; no-connect on U3.4 (open) |
| die23 | S304_full | refs T_C3 -> C1, T_C15 -> C2, T_C4 -> C4, T_C16 -> C5, T_C5 -> C6, T_C17 -> C7 (the last four turned: omit + own rot 0); nets `+2V8: +2V8_CAM`; R2 lines 3-6 / 2-7 / 1-8 do not fit the fan-out: omit `[T_R2, r2]` and redraw comb + fan-out to the rail starts [-4200, -3400] / [-4400, -2600] / [-4000, -1800]; omit all TPs; U3.4 (U3_4, one pad, a probe via) stays an open pin |
| shutter | C, B | identity (B's R8 / R9 / C11 / TH1 / TH2 have C's pads) |
| shutter | A, D | omit `[T_TH1, T_TH2, lbl, note_coil, T_R9, T_C11]`; own R9 rot 90 at [1200, 600]; own C3 rot 0 at [2400, -100]; global labels FLAG+ at [3200, -400], FLAG- at [3200, 200] (dir right), to J3.6 / J3.8 |

### Proofs on other boards (private builds; template pins land on the board's PCB nets)

| Proof | Build | sch.py | Netlist (pad sets) | Lint |
|---|---|---|---|---|
| cam_mcu + shutter on **A** | `work/schematic/dc/A_sch`, `--work dc_A` | 0 errors | every pad of U2 E / F, R2, R4, L2, L5, R8, R9, C3 on its net; 0 split, 0 joined | 0 |
| cam_mcu + shutter on **D** (extra) | `work/schematic/dc/D_sch`, `--work dc_D` | 0 errors | the same parts; 0 split, 0 joined | 0 |
| die23 on **S304_half** | `work/schematic/dc/S304_half_sch`, `--work dc_S304_half` | 0 errors | U5, R2, C1, C4, C5, TP1 on their nets incl. FLASH_VCC; 0 split, 0 joined (the die's bus pins left open: the board's own arrays) | 1, the proof root's sheet-symbol text (not the template) |

Pictures: `work/schematic/dc/A_dc-2.png`, `work/schematic/dc/S304_half_dc-2.png`.

## 3. Checks on C (private build `--work dc`, only the Camera sheet drawn)

| Check | Result |
|---|---|
| `tools/sch.py` | 0 errors; 61 warnings, all "not placed" / "empty sheet" (other sheets) |
| Lint | **0 problems, 0 style notes** |
| Netlist | every pad of my 22 parts and of U2's units E / F on its PCB net: **0 split, 0 joined** |
| Parity | nothing on my parts but the 13a name differences ("doesn't match net given by schematic"); the rest are other sheets' parts / units |
| ERC (private) | 5 x power_pin_not_driven (+2V8, CAM_VCC21, CAM_VCC19, CAM_VCC2, GND: driven / flagged on the Power sheet) + 4 x U2 units not placed: all expected |
| Integrated snapshot (all five sheets as on disk at the end, `--work dc_all`, read only) | netlist **68 / 68 same pads, 0 split, 0 joined**; lint 0; **no ERC item on the Camera sheet** (the CAM_VCC flags are in the Power sheet's frame) |

ERC accepted list: nothing from this sheet.

KiCad's names for the PCB sync (13a): the camera nets become `Net-(..)` (e.g. CAM_DATA0 -> `Net-(U3-DATA0)`,
CAM_FRAME -> `Net-(U2E-P1_11)`, P0_0 -> `Net-(U2E-P0_0)`, U3_4 -> `Net-(TP5-Pad1)`), FLAG+ / FLAG- become
`/Camera/FLAG+` / `/Camera/FLAG-`; +2V8, CAM_VCC21 / 19 / 2 and GND keep their names.

## 4. Rules I bent, and why

| Rule | What | Why |
|---|---|---|
| common brief "frame included" | cam_mcu and die23 carry no frame | each is half a block; every board's frame for it also holds board-own parts (section 2) |
| 4.2 "never a long wire to a distant rail" | the three CAM_VCC rails run about 4 inches from R2 to the die | the rail is drawn from where it is made to its load inside one block, named by its power symbol at R2; cutting it into two power-symbol halves would not save height and would leave the block's middle empty. Reviewers may prefer the cut; then die23 changes (R2 cluster + die cluster) |
| 3.9 / 2.4 | the data bus steps up two rows before the die; die-side rows 5 / 7 / 8 share a line with U2 stubs near the unit | room for L2's texts above it; the shared lines are 1.5-2 inches apart and the stubs end at a join dot |
| 2.4 | L2 / L5 bodies (staggered) pass 50 mil from the other array's lines | the 8 lines are a 100 mil bus; staggering avoids touching bodies |
| 5.1 | the camera bus has no labels | short obvious one-wire nets in one block (13a); only FLAG+ / FLAG- get local labels (the note names them) |

## 5. For the orchestrator / other agents

1. Tool idea (tw): a per-ref turn in template placements (e.g. `turn: {T_R9: 180}`, `flip: {T_L5: y}`) would replace
   the "omit + own symbol at the same point" idiom that A / D / the 304 boards need for parts their PCB turned the
   other way.
2. The Power sheet's ERC frame must keep PWR_FLAGs on CAM_VCC21, CAM_VCC19, CAM_VCC2 (rails behind R2); in the
   integrated snapshot it does.

## 6. Questions for the user

| # | Where | Question |
|---|---|---|
| 1 | Camera, shutter block (A5-A6), labels FLAG+ / FLAG- | On B / C the coil nets stay on the sheet, so they are local labels and the PCB names become `/Camera/FLAG+` / `/Camera/FLAG-` at the sync, while A, D and the sensor boards keep `FLAG+` / `FLAG-` (global, they cross J3 / P3). (a) keep it so (13a, drawn), or (b) global labels on B / C too, so all nine keep the family name you chose in SC0a q1 |

## Fix round (fixer dc, after review rv2, 2026-12-04)

Changed: `C/decisions/schematic/sheets/camera.yaml`, `schematic_common/templates/cam_mcu.yaml` (header only),
`die23.yaml`, `shutter.yaml`. Picture: `work/schematic/dc/C_dc-5.png`.

| Item | What was done |
|---|---|
| Labels (decided; rv2-3) | 13 local labels CAM_MCLK, CAM_ARESET_N, CAM_FRAME, CAM_RW, CAM_PCLK, CAM_DATA0-7 on C's board-own wires, one column, points at x 6100 = 200 mil before the die's pin ends, `dir: left`; every label clears its line's step (DATA7's step at 5500). For that the die23 placement moved 600 mil right ([6700, 5100]; R2, rails, caps, flags move with it, the board wires end on U3.x and stretch), the frame is 7300 wide (x 800-8100), the shutter placement moved to [9000, 2100] (frame tops level at y 1000, 300 mil gap). Not in die23: the 304 boards name these nets at P3 |
| rv2-4 | `shutter`: GLOBAL labels FLAG+ / FLAG- at the line ends [3200, -400] / [3200, 200] (`dir: right`, output) on every board; TH2 on a 200 mil stub up from FLAG+ at x 2900 (rot 90, pin down), TH1 on a stub down from FLAG- (rot 270, pin up), fields right; frame top at local -1100, 2300 tall; room for an intersheet reference after each label. A / D: refs `T_C11: C3`, omit `[T_TH1, T_TH2, note_coil]` (the stubs go with them), `turn: [T_R9, T_C11]` |
| ERC flags (decided) | `die23`: a PWR_FLAG on CAM_VCC21 / 19 / 2 where R2 makes each rail: 200 mil stub down at x -3200, flag pointing down (away from the rail), id `erc_flag`; the power-symbol stubs moved to x -3700, the TPs to -2800 / -2400 so no texts touch |
| rv2-7 | Camera frame title "Camera bus and sensor supply: U2 unit E, +2V8 -> die (U3)" (retitled, not split) |
| rv2-11 | die23 header, S304_full: U3.4 (U3_4, one pad, probe via) gets a 200 mil stub with a local label U3_4 (no TP, no no-connect) |
| rv2-12 | the note is now in `die23` as `note_die` (local [-5700, 2200], C: the frame's bottom row), text without a ref: "As built: the sensor is a bare die bonded to the board, part unknown (UNK = function unknown)"; C's board-own note removed |
| `turn:` | template headers rewritten: A `turn: [T_R4]` (cam_mcu), A / D `turn: [T_R9, T_C11]` (shutter), S304_half `turn: [T_C4, T_C5]`, S304_full `turn: [T_C4, T_C16, T_C5, T_C17]` (die23); the 8-pin arrays (L5 on A / D, R2 on the 304 boards) stay omit + own part on the same pin points (`turn` is for 2-pin symbols only) |
| 4.2 long rails | kept (reviewers accepted them) |

Checks:

| Check | Result |
|---|---|
| `tools/sch.py C --work dc` (Camera sheet only) | 0 errors; warnings only "not placed" (other sheets) |
| schcheck lint | 0 problems, 0 style notes |
| netlist, my 22 parts + U2 E / F | every pad on its PCB net, 0 split, 0 joined; names: CAM_* -> `/Camera/CAM_*`, FLAG+ / FLAG- keep their names (global) |
| ERC (private) | +2V8 and GND not driven (made / flagged on Power) + U2 units not placed: expected; the CAM_VCC rails no longer appear |
| proofs with the new templates + `turn` | A (cam_mcu + shutter), D (the same), S304_half (die23): each 0 errors, 0 split, 0 joined, lint 0 (S304_half: 1, the proof root's sheet-symbol text) |
| integrated snapshot (all sheets as on disk, `--work dc_all --force`) | the USB sheet is mid-fix (rv2-2: `T_C18` in auth_mfi337 not mapped yet: 4 tool errors there, not Camera); forced build: netlist 68 / 68 same pads, 0 split, 0 joined; lint 0; ERC 8 items, all the decided `pin_to_pin` (MCU), none on Camera |

## Round 1b (order codes) (drafter dc2, 2026-12-04)

The user's review of C: order codes on the schematic for all parts. With the tool showing Reference / Value / MPN
(tx2), the Camera sheet had 11 lint problems + 1 style note (my private build before any change; tx2 counted 12):
the rail caps' codes overlapping in their 500 mil pairs (C3 / C15, C4 / C16, C5 / C17) and crossed by the VCC drops,
R2's code crossed by the fan-out, R5's Reference on the RW line, L2's code on its own body and pin numbers. Nothing
hidden, no smaller or turned text: the blocks were re-spaced. Changed: `C/decisions/schematic/sheets/camera.yaml`,
`schematic_common/templates/cam_mcu.yaml`, `die23.yaml` (`shutter.yaml` unchanged: no finding on C, A, B, D).

| Where | What moved | Why |
|---|---|---|
| `cam_mcu` control lines | FRAME now leaves from J4 (row 4); RW climbs from row 7 to row 5 at x 1200; PCLK climbs after R5 to row 6 at x 1800 (was row 8). Far column: MCLK 0, ARESET 2, FRAME 4, RW 5, PCLK 6 | frees rows 7-11 over R5 and L2: R5's three texts stand above it (rows 7-9, 150 mil from RW's climb, 100 from PCLK's), L2's above L2 (rows 8-10, 175 mil under PCLK, 125 over its pin numbers) |
| `cam_mcu` arrays | L2 [2200, 0] -> [2300, 0], L5 [2700, 400] -> [2800, 400]; far column x 3100 -> 3200; L2 / L5 texts by `field_at` (Reference, Value; the code one line under) | L2's texts right of PCLK's climb; L5's texts below it (rows 21-23) |
| `die23` rails | rail pitch 800 -> 1000 mil (A y -3600, B -2600, C -1600); caps 2.2uF x -1100 -> -2800, 1nF -600 -> -1400; TPs between the caps (x -2400, TP4 -2000) | each cap's texts stand right of it with room for 20 characters before the next cap / the drops (style 2.7); a TP circle (320 mil over its rail) clears the codes of the rail above |
| `die23` R2 | texts under R2 (`field_at` x -4800, y -2200 / -2100, code -2000) | the fan-out runs up over R2 |
| `die23` note | `note_die` y 2200 -> 2400 | cam_mcu sits 200 mil lower on C |
| C sheet | cam_mcu at [1500, 5900] (was 5500), die23 at [6700, 5300] (was 5100), frame 7300 x 6900; board wires: FRAME / RW / PCLK straight, MCLK / ARESET_N step down one row, the data bus steps up four rows together (x 4800-5500); labels unchanged (x 6100, die rows) | the template's new far-column rows meet the die's rows |

Kept: every net, label, flag, the blocks and the review fixes (13 local CAM_* labels, FLAG+ / FLAG- global, the
PWR_FLAGs where the rails are made, the as-built note).

Template deltas for the other boards (headers rewritten):
- `cam_mcu` A / D: own L5 at [2800, 400] (A rot 270, D rot 90) with `field_at` Reference [2800, 675, center],
  Value [2800, 775, center] (the code under them); own PCLK wire U2.J8 -> [1800, -400] -> [1800, -800] ->
  [3200, -800]; camera labels at x 3200. The SSP lines (A10 + J2, A8 + J1, K1, K2 -> R2, A: E8) can no longer pass
  under L5 (its code needs rows 21-23): in the proofs their labels stand in a column at x 1900 (A's FPA_EN one row
  lower, under R2's code). A / D's own sheets (phase 2) decide where J3 goes.
- `die23` S304 boards: rail starts for S304_full's own fan-out [-4200, -3600] / [-4400, -2600] / [-4000, -1600];
  S304_half's own R2 (FLASH_VCC leaving pin 8 downwards at x -4300) puts its texts left under it.

Checks:

| Build | Tool | Lint before -> after | Netlist |
|---|---|---|---|
| C, all five sheets (`--work dc2`, my copy) | 0 errors | Camera 11 + 1 style -> **0** (whole C 0) | 68 / 68 same pads, 0 split, 0 joined; ERC 8, all accepted; parity 0 left; names 0 differ |
| C, all sheets as on disk after copying mine (`--work dc2_all`, dp2 / dm2 / du2 committed) | 0 errors, 0 warnings | **0** problems, 0 style notes | 68 / 68, 0 split, 0 joined; ERC 8 accepted, 0 left; parity 0 left |
| proof A (cam_mcu + shutter, `--work dc2_A`) | 0 errors (warnings: not placed only) | 3 + 1 style -> **0** | 32 same pads, 0 split, 0 joined (as before) |
| proof D (cam_mcu + shutter, `--work dc2_D`) | 0 errors (not placed only) | 3 + 1 style -> **0** | 31 same pads, 0 split, 0 joined (as before) |
| proof S304_half (die23, `--work dc2_S304_half`) | 0 errors (not placed / die bus pins open) | sensor sheet 2 -> **0**; the proof root's sheet-symbol file name (1, not the template) stays | 20 same pads, 0 split, 0 joined (as before) |

Rules bent: 3.9-like collinear gaps (the staircase's U2-row end and a die row on one line, 400 mil apart; J7's
stub dot and RW's corner on row 5, 300 mil apart): readable at 1x, as the pilot's accepted 200 mil gaps. 5.2 in the
A / D proofs only (SSP labels one column left of the camera labels).

Pictures (`work/schematic/dc2/`): `C_dc2-5.png` (page 5, after), `C_dc2_before-5.png` (before), crops
`c_frame.png`, `c_shutter.png`; proofs `A_dc2-2.png`, `D_dc2-2.png` (crops `A_crop.png`, `D_crop.png`,
`AD_shut.png`), `S304_half_dc2-2.png` (crop `S304_half_crop.png`). Proof decision copies: `work/schematic/dc2/A_sch`,
`D_sch`, `S304_half_sch`.

rv4-3 (J7's stub and CAM_RW collinear 300 mil apart on row 5): `cam_mcu` FRAME comb moved x 900 -> 700 (J7 / K7 stubs 100 mil), so J7's dot now ends 500 mil before RW's corner (`work/schematic/dc2/c_ctrl_rv4.png`); A / D take it with the template.
Checks after it: C (all sheets as on disk, `--work dc2_all`) 0 errors / 0 warnings, lint 0, ERC 8 accepted, netlist 68 / 68 (0 split, 0 joined); proofs A / D lint 0, nets unchanged (32 / 31 same pads, 0 split, 0 joined).
