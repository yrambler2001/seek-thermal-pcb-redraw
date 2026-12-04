# SC3, drafter yp: the Power sheet of the four LDO sensor boards (template `sensor_ldo`) and the Overview of all five

Phase 3 (2026-12-04). Sheets written: `power.yaml` on S206_full, S206_half, S304_full, S304_half; `root.yaml`
(Overview) on all five sensor boards. Private copies `work/schematic/yp/<B>_sch/`, builds `work/<B>/schematic/yp_<B>/`;
the finished sheets are copied to `<B>/decisions/schematic/sheets/` (identical to the private copies).

## The template `sensor_ldo` (new, owned by yp)

File `schematic_common/templates/sensor_ldo.yaml`, frame 5400 x 2800 mil, title "LDO: VIN_A -> +2V8_CAM 2.8 V (U2)".

| Item | Drawing |
|---|---|
| Rail line | VIN_A power symbol (left) -> C3 tap -> U2 IN; U2 OUT -> C9 / C8 tap -> +2V8_CAM on a 200 mil stub up where U2 makes it (ldo_main's look: same rail height, IC place, cap places) |
| EN | FPA_EN global label (input) in the VIN_A symbol's column, one row below the rail; the line rises into EN right of C3's texts (nothing crosses); R5 22k hangs from it to GND (style 6.4) |
| Grounds | a GND symbol under C3, R5, the output cap; U2 GND on a 200 mil stub with the thermal pad (5) joined to it (as ldo_main) |
| Notes | "U2 is off until the main board drives FPA_EN high (A: LPC4330 P2_10 via J3.14); R5 holds EN low"; "U2: fixed 2.8 V; PAD (thermal pad) tied to GND" (LP5907 datasheet: EN low = off, output discharged) |

Refs = S206_full's (pilot). Pads checked on all four nets.yaml: C3 1 = GND / 2 = VIN_A, output cap 1 = +2V8_CAM /
2 = GND, R5 1 = GND / 2 = FPA_EN, U2 X2SON 1 OUT / 2 GND / 3 EN / 4 IN / 5 PAD (GND) on every board, so no `turn` and
no `omit` anywhere.

| Board | Placement (at [700, 900]) |
|---|---|
| S206_full | identity |
| S304_full | identity |
| S206_half | refs T_C9: C8 |
| S304_half | refs T_C9: C8 (C2, 1nF on +2V8_CAM, is die23's board-own part on the Sensor sheet) |
| S304_full_27 | not placed (no LDO; +2V8 from D's J3.4) |

No template that A-D use was changed (die18 / die23 / ldo_main untouched): no B / C re-check needed.

## Power sheet (four boards)

Blocks: the LDO (`sensor_ldo`, top left) and the frame "ERC power flags" (own frame at [700, 6100], 1600 x 1200, the
bottom of the page as on A-D): VIN_A (symbol up, flag below) and GND (flag up, symbol below), 700 mil apart. +2V8_CAM
takes no flag (U2 OUT is a power output). The die rails and FLASH_VCC are flagged on the Sensor sheet (ys1 / ys2).
Nets leaving the sheet: VIN_A, GND, +2V8_CAM (power symbols), FPA_EN (global label, input).

## Overview (all five)

Same grid on the five boards (A4; style 1.5 / 7.3, as B's / C's root):

| Frame | Place (mil) | Contents |
|---|---|---|
| Sheets | [700, 1200], 9500 x 1900 | the sheet symbols of schematic.yaml + one contents line under each (y 2900) |
| Board | [700, 3400], 5950 wide (left of the title block), height to its text | what the board is (bare 18- / 23-land die, part unknown, its own LDO or not, X1 / flash on the half boards, filter arrays on the 304 boards), the main board (A / D) and the split (B / C), the power tree one line per rail from nets.yaml, the net legend + the P3 naming line(s), the parts legend (what carries no order code) |
| Mechanical | [6950, 3400], 3250 x 2800 (bottom 6200, above the title block) | the holes (MountingHole_Pad with a GND symbol on a 200 mil stub where the hole has a GND pad, else MountingHole) + build notes: plating / net, outline, 1.0 mm, 4 copper layers with In1 / In2 supposed, which side carries what |

| Board | Sheets | Power tree lines | Holes | Board-specific legend lines |
|---|---|---|---|---|
| S206_full | Connector, Power, Sensor | VIN_A (P3.22, J1.2), +2V8_CAM (FPA_EN), CAM_VCC2 / 14 / 16 | H1-H3 Pad on GND | J1 FPC not fitted; odd row unused (table names, P3_7) |
| S206_half | + Flash | + FLASH_VCC (R2 line 1-8: U3, U4, R6); CAM_VCC2 also X1 | H1 Pad GND, H2 plain (not plated) | odd row unused; X1 frequency unknown |
| S304_full | Connector, Power, Sensor | VIN_A (TP6), +2V8_CAM (FPA_EN, TP1), CAM_VCC2 / 19 / 21 | H1, H3 Pad GND, H2 plain (plated, no net) | P3.4 / 6 / 10 / 14 and P3.7 on GND (as built); TP1-TP18 |
| S304_half | + Flash | + FLASH_VCC; CAM_VCC2 also X1 | H1 Pad GND, H2 plain (not plated) | X1 frequency unknown |
| S304_full_27 | Connector, Sensor | +2V8 (D's U1 -> J3.4 -> P3.22 -> R2), CAM_VCC2 / 19 / 21 | H3-H5 plain (not plated; copper lands in the GND pour) | no LDO; P3.4 / 6 / 10 / 12 / 14 unused (table names); U1 / U2 are filter arrays |

## Checks (private builds, other sheets empty)

| Board | Tool | Lint | Netlist on my parts (U2, C3, C9 / C8, R5, holes) | Parity | ERC |
|---|---|---|---|---|---|
| S206_full | 0 errors; warnings only: other sheets' parts not placed, empty sheets | 0 | GND, VIN_A, +2V8_CAM, FPA_EN: 0 split, 0 joined, names 0 differ | only extra_footprint (other sheets' parts) | 0 |
| S206_half | same | 0 | same | same | 0 |
| S304_full | same | 0 | same | same | 0 |
| S304_half | same | 0 | same | same | 0 |
| S304_full_27 | same | 0 | (root only: holes without pins) | same | 0 |

The plain `MountingHole` parts (no pin) are listed by the netlist check as "part_missing (no pin at all)" though placed
(as B's H / FID); parity matches them (not in its extra list). **ERC lines for `erc_accepted.yaml`: none** from these
sheets. One PWR_FLAG per net: VIN_A and GND only here (four boards); the Connector drafter must not flag them at P3.

## Rules not followed / choices

- Sheets frame full width (9500) on every board, also where only two or three sheets sit in it: one grid for the five
  Overviews (the free part is on the right, style 1.3).
- Board and Mechanical frames end at different heights on S206_half / S304_half (6600 / 6400 vs 6200): the Mechanical
  frame must stay above the A4 title block (y < 6500), the Board frame holds more lines there.

## Questions for the user

- S206_half / S304_half X1: frequency unknown (Value `?MHz`), written on the Overview (Board frame, last line) as "to be
  supplied" (the same question as the Sensor sheet's note by ys1 / ys2).

## Pictures

`work/schematic/yp/<B>_yp-1.png` (Overview) and `<B>_yp-3.png` (Power) for S206_full, S206_half, S304_full,
S304_half; `work/schematic/yp/S304_full_27_yp-1.png` (Overview); PDFs `work/schematic/yp/<B>_yp.pdf`.

## Fix round (reviews rv8, rv9, rv10; 2026-12-04)

Only the five Overviews (`root.yaml`) changed; the Power sheets and `sensor_ldo` are unchanged.

| Item | Fix |
|---|---|
| rv10-1 / rv9-4 / rv8-3 | Board frame line 1 on all five now <= 100 characters ("image-sensor die" -> "sensor die"; S304_full_27 drops "for board D"), and each note is one line ending in "."; S206_half / S304_half: the run-on part is now "Also on board: the die's own clock oscillator X1; SPI flash U3 with OR gate U4."; the 304 boards' second line starts "Camera bus through the filter arrays ..." |
| rv10-2 | S304_full_27: "+2V8: D's U1 LDO -> J3.4 -> P3.22: R2" and "CAM_VCC2 / 19 / 21: +2V8 -> R2 (10R array) -> die U3 lands 2 / 19 / 21" |
| rv10-6 (a-d), rv8-3 (Sheets) | one wording per fact: "the die's own clock oscillator X1", "Camera bus through the filter arrays ...", "label stubs with the connector table's names", "rail array R2" on every Sensor contents line |
| rv9-5 | S304_full: "P3.4 / 6 / 10 / 14 (the SPI positions) are tied to GND on this board (as built)." (P3.7 is the table's GND pin) |
| rv8-4 | S206_full / S206_half: "Order code printed once: R3's under R3A (Sensor)." after the Parts line |

Board frames grown where lines were added: S206_full 2800 -> 3000, S206_half 3200 -> 3400 (bottom 6800), S304_half
3000 -> 3200 (bottom 6600); all stay left of the title block. The longest note on every Overview is now 99 characters.

Whole-board checks from the real decisions (`tools/sch.py <B> --work yp_<B>_fix`, `tools/schcheck.py`):

| Board | Tool | Lint | ERC | Netlist | Parity |
|---|---|---|---|---|---|
| S206_full | 0 / 0 | 0 | 13, all accepted, 0 left | 32 / 32 same pads, 0 split / joined | only name conflicts (13a sync) |
| S206_half | 0 / 0 | 0 | 14 accepted, 0 left | 35 / 35 | only names |
| S304_full | 0 / 0 | 0 | 1 accepted, 0 left | 36 / 36 | only names |
| S304_half | 0 / 0 | 0 | 2 accepted, 0 left | 42 / 42 | only names |
| S304_full_27 | 0 / 0 | 0 | 5 accepted, 0 left | 38 / 38 | only names |

(The plain MountingHole parts show as "part_missing (no pin at all)", as before: placed, no pin.) Pictures:
`work/schematic/yp/<B>_fix-1.png`.
