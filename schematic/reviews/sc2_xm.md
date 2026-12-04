# Boards B, A, D, sheet "MCU" (page 3): drafter xm, schematic phase 2 (2026-12-04)

Written: `A/decisions/schematic/sheets/mcu.yaml`, `B/decisions/schematic/sheets/mcu.yaml`,
`D/decisions/schematic/sheets/mcu.yaml`; template `schematic_common/templates/mcu_gpio.yaml` (two ids added, nothing
moved). `mcu_system.yaml` and `spi_flash.yaml` unchanged. Private builds in `work/schematic/xm/<B>_sch/` (my sheet
only) and `work/schematic/xm/<B>_int/` (the board's decisions as they stand now + my sheet). No change needed in
`schematic.yaml` / `symbols.yaml` (the orchestrator shortened B's and D's titles while I worked: they fit now).

## 1. The sheets (A3, same places as C: row 1 Clock | Reset and debug, row 2 Straps | SPI flash)

| Block (frame) | Template / own | A | B | D |
|---|---|---|---|---|
| Clock: 24 MHz crystal (X1) [700, 700] 3200 x 3000 | `mcu_system` | as C | as C | as C |
| Reset and debug [4200, 700] 9800 x 3000: U2 unit B, C19, J1 + pad map, R3 | `mcu_system` | omit `[T_R3, r3_pullups]` + own R3 at [10800, 1600] rot 90 (VDD on pads 1-4), same label column / VDD comb | as C (no delta) | as A + `turn: [T_C19]` (GND on pad 1) |
| J1 pad map (in the template) + board caption | `padmaps` + own 2 lines | top view, 1900 x 1800; "Top side, right edge, beside U2's corner" / "Oval lands 0.47 x 0.66 mm, silk dot at pad 1" | bottom view, 1700 x 1900; "Bottom side, lower edge, between U2 and H3" / "Oval lands 0.63 x 0.45 mm, silk dot at pad 1" | top view, 2000 x 1800; "Top side, right edge, beside U2's corner" / "Round lands 0.89 mm, pad 1 octagonal" |
| Straps and unused pins [700, 4000] 4800 x **4000**: U2 unit G | `mcu_gpio` + own | omit `[i2c, straps_frame]`; nc D6, E6, H7, F9; GND comb G5, F6, F8, C9 | omit `[buck_mode, straps_frame]`; H6 (P1_10) stub to GND; port 6 all nc | omit `[gnd_adc, straps_frame]`; the ADC GND comb runs on to C9 (H7, G5, F9 join it, one GND at the bottom); F6, F8 cross it to a VDD bus at x 1000, VDD on its top |
| SPI flash [5800, 4000] 4900 x 2900: U2 unit C, U5, C22 | `spi_flash` | `turn: [T_C22]` | omit `[T_U5, u5_gnd]` + own U5 `family:S25FL032P` at the template spot [8800, 5400], six SPIFI wires, VCC / GND stubs at x 8900, fields as the template's U5 | `turn: [T_C22]` |

Every part of the page in the sheet plan (style 9) is placed: U2 units B / C / G, X1, C19, C20, C21, C22, R3, J1, U5.
Signals leaving the sheet are global labels from the templates: USB_DP_CONN / USB_DM_CONN (all), I2C0_SCL / I2C0_SDA
(B, D), BUCK_MODE (A, D); B's BUCK_MODE and CP_RST are on unit E (Camera sheet). The J1 pad maps were checked against
the footprints and the built PCB (B: pad 1 at the right end of the upper row in the bottom view = the left end seen
from the top, as `out/B/B.kicad_pcb` has it; A / D: pad 1 top-left; the captions' land sizes = the footprints').

**Boot straps, per board** (`symbols_sy1.md` 4 + each nets.yaml; datasheet Table 5): on A, B and D P2_8 is on VDD and
P2_9 is joined only to P1_0 (both pulled up inside), so P2_9 = P2_8 = HIGH: no pin boot mode has that, the boot source
must come from the OTP (BOOT_SRC). P1_2 / P1_1 (unit E): A / D go to J3 (MOSI direct, MISO via R2), B to the die
(CAM_MOSI / CAM_MISO). Notes added to the Straps block (six lines on A, B, D; C has five):

| Board | Port-6 line | Boot lines (both "As built:") |
|---|---|---|
| A | "Unused, tied to GND as built: P6_1, P6_4, P6_9, P6_11; P6_0, P6_5, I2C0_SCL, I2C0_SDA open" | "boot pins P2_8 on VDD, P2_9 pulled up inside: both HIGH; P1_2, P1_1 (unit E) to J3" / "no pin boot mode has P2_9 and P2_8 HIGH, so the boot source comes from the OTP (BOOT_SRC)" |
| B | "Unused, tied to GND as built: P1_10; P6_0, P6_1, P6_4, P6_5, P6_9, P6_11 open" | same, "... (unit E) to the die" |
| D | "Unused, tied as built: P6_0, P6_1, P6_5, P6_11 to GND; P6_4, P6_9 to VDD" | same as A |

## 2. Template change (`mcu_gpio`) and the C re-check

| Id added | Item | Used by |
|---|---|---|
| `gnd_adc` | the ADC / CLK2 comb's GND symbol (local [500, 1700]) | D omits it: D's P6_0 (H7, 200 mil under CLK2) is on GND too, and its stub would pass 25 mil under that symbol's text; the comb now runs from ADC0_0 down to P6_11 with one GND at the bottom |
| `straps_frame` | the block frame (4800 x 3800) | A, B, D omit it and draw the same frame 4000 tall: six note lines (template 3 + port 6 + two boot lines), the last 200 mil above the frame line |

D's port 6 was the open point from the pilot ("never proved on D"): drawn as above, proved on D (0 split / 0 joined).
Header comment and description updated with each board's port-6 ties. C does not use the ids: **C's MCU sheet file is
byte-identical** before / after (built with the old and the new templates, `cmp`). C rebuilt from its real decisions
(`tools/sch.py C --work xm_C`): 0 errors / 0 warnings; schcheck: ERC 8, all 8 accepted, 0 left; parity 0 left;
netlist **68 / 68 same pads, 0 split, 0 joined**, names 0 differ; lint 0.

Turn instead of omit + re-place: nothing left to convert on this sheet. A / D's R3 is an 8-pin array (`turn` is for
2-pin symbols only) and B's U5 is another symbol (`S25FL032P` vs the template's stock `W25Q32JVSS`), so both stay
board-own items at the template's spot, as dm2 proved them.

## 3. Checks per board

Private build (`tools/sch.py <B> --work xm_<B> --sch-dir work/schematic/xm/<B>_sch`) + `tools/schcheck.py <B> --work
xm_<B>`; integrated view (`--work xm_<B>_int`: the board's decisions today = Power, Overview, USB on A / B + my sheet).

| Check | A | B | D |
|---|---|---|---|
| tool errors / warnings on my parts | 0 / 0 (warnings only: other sheets' parts not placed, empty sheet files) | 0 / 0 | 0 / 0 |
| lint (whole build) | **0** (int: 0) | **0** (int: 0) | **0** (int: 0) |
| netlist, pad sets | **0 split, 0 joined**; every pad of my parts on its PCB net (int: 35 / 67 same pads, the rest on sheets not drawn yet) | **0 / 0** (int: 38 / 53) | **0 / 0** (int: 30 / 70) |
| parity on my parts | net names only (13a); no footprint / value / field / DNP item | same | same |
| ERC on my sheet | expected only: global labels alone (other sheets), power pins not driven (flags on Power), U2's other units | same | same |
| ERC pin_to_pin (int, with Power's flags) | 8: C10, C6, A2, K6, G5, F6, F8, C9 | 5: C10, C6, A2, K6, H6 | 10: C10, C6, A2, K6, H7, G5, F6, F9, F8, C9 |

**KiCad's names of my nets** (for the 13a sync, the same on A, B, D): DBGEN, RESET_N, TCK_SWCLK, TMS_SWDIO, TDI,
TDO_SWO, SPIFI_CS / SCK / MOSI / MISO / SIO2 / SIO3 -> `/MCU/<name>`; XTAL1 / XTAL2 -> `Net-(U2B-XTAL1)` /
`Net-(U2B-XTAL2)`; P2_9_P1_0 (A, B, D; the short join of B10 and H1 in unit G, unlabelled as a short obvious net) ->
`Net-(U2G-P1_0)`. Global labels and power symbols keep their names.

**For `erc_accepted.yaml`** (type `pin_to_pin`, "Pins of type Bidirectional and Power output are connected", sheet
/MCU/; note style as C's):

```yaml
# A
- {type: pin_to_pin, where: "Symbol U2 Pin C10 [", note: "P2_7/ISP strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin C6 [", note: "P2_8/BOOT2 strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin A2 [", note: "ADC0_0/ADC1_0/DAC unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin K6 [", note: "CLK2 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin G5 [", note: "P6_1 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin F6 [", note: "P6_4 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin F8 [", note: "P6_9 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin C9 [", note: "P6_11 unused, tied to GND as built"}
# B
- {type: pin_to_pin, where: "Symbol U2 Pin C10 [", note: "P2_7/ISP strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin C6 [", note: "P2_8/BOOT2 strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin A2 [", note: "ADC0_0/ADC1_0/DAC unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin K6 [", note: "CLK2 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin H6 [", note: "P1_10 unused, tied to GND as built"}
# D
- {type: pin_to_pin, where: "Symbol U2 Pin C10 [", note: "P2_7/ISP strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin C6 [", note: "P2_8/BOOT2 strap tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin A2 [", note: "ADC0_0/ADC1_0/DAC unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin K6 [", note: "CLK2 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin H7 [", note: "P6_0 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin G5 [", note: "P6_1 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin F6 [", note: "P6_4 unused, tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin F9 [", note: "P6_5 unused, tied to GND as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin F8 [", note: "P6_9 unused, tied to VDD as built"}
- {type: pin_to_pin, where: "Symbol U2 Pin C9 [", note: "P6_11 unused, tied to GND as built"}
```

## 4. Rules I could not follow, and why

| Rule | Where | Why |
|---|---|---|
| 3.5 (at most one crossing per net in a block) | D, Straps (B1-B2): P6_4 (F6) and P6_9 (F8) cross the GND comb | D's port 6 interleaves GND and VDD balls at 100 mil (GND, GND, VDD, GND, VDD, GND); with supply symbols pointing up and GND down, no drawing without crossings exists on that side. Chosen: one GND comb for every GND ball, the two VDD stubs hop over it to one VDD bus (2 crossings, no dot) |
| 6.4 / 5.2, 3.6 | R3 by labels; J1's long VBUS / GND stubs | unchanged from C (`c_dm.md` section 4) |

## 5. Questions for the user

None new. (Facts kept as built and noted on the sheet: the boot combination, D's P6_4 / P6_9 on VDD, B's P1_10 on GND.
D's J1 numbering is the PCB stage's assumption, IDC-like with the octagonal pad as pad 1; the pad map shows it.)

## 6. Pictures

- Pages (my sheet alone): `work/schematic/xm/A_xm-3.png`, `B_xm-3.png`, `D_xm-3.png` (PDFs `work/schematic/xm/<B>_xm.pdf`).
- Pages in the integrated view (intersheet references `[2]` / `[4]` shown): `work/schematic/xm/A_xm_int-3.png`,
  `B_xm_int-3.png`, `D_xm_int-3.png`.
- Crops: `work/schematic/xm/crop_<B>_row1.png` (Clock, Reset and debug, J1 map), `crop_<B>_straps.png` (Straps block;
  D's port 6), `work/schematic/xm/crop_B_spi.png` (B's S25FL032P).

## 7. Fix round (rv5-rv7), 2026-12-04

Brief: the coordinator's list from `review_rv5.md` (A), `review_rv6.md` (D), `review_rv7.md` (B). Private copies were
refreshed from `<B>/decisions/schematic/` (all five sheets). I edited only `mcu.yaml` and copied it back to A, B and D.
On C I changed only the port-6 note, as allowed. In `mcu_gpio.yaml` only the header comment changed (port 6 = inferred
strap); nothing is drawn differently.

| Finding | Change |
|---|---|
| rv5-2: two Straps notes both said P2_9 is pulled up inside (A, B, D) | the board's boot line now refers to the template's P2_9 line: "As built: boot pins P2_9 (above) and P2_8 (on VDD) both HIGH; P1_2, P1_1 (unit E) to J3" (A, D; B: "... to the die") |
| rv5-3: A's J1 caption did not name pad 1's shape | A: three lines: "Top side, right edge, beside U2's corner" (moved up to y 3100) / "Oval lands 0.47 x 0.66 mm, pad 1 a rounded rectangle" / "Silk dot above pad 1". The single line the reviewer proposed (74 characters) would run past the block's frame line, so it is split in two. B checked: pad 1 is an oval like the other nine, so the caption is now "All lands oval 0.63 x 0.45 mm; silk dot at pad 1". D's caption is unchanged ("pad 1 octagonal"; D has no silk mark) |
| rv6-6 (orchestrator): port 6 is a likely board-version strap, not "unused" | one line per board, style 7.2 "Inferred:", under 100 characters: A "Inferred: board-version strap: P6_1, P6_4, P6_9, P6_11 to GND; P6_0, P6_5 open (differs on A-D)"; B "... P6_0, P6_1, P6_4, P6_5, P6_9, P6_11 all open (differs on A-D)" + its own line "Unused, tied to GND as built: P1_10"; C "... P6_1, P6_4, P6_5, P6_11 to GND; P6_0, P6_9 open (differs on A-D)" (C's line no longer lists P2_9 / P1_0 open: C's boot line says P2_9 is open and P1_0 has its no-connect flag); D "... P6_0, P6_1, P6_5, P6_11 to GND; P6_4, P6_9 to VDD (differs on A-D)". The `erc_accepted.yaml` notes stay as they are. A drops "I2C0_SCL, I2C0_SDA open" (the no-connect flags show it) |

B now has seven Straps note lines, so its own frame is 4200 tall (last note at y 8000, 200 mil above the frame line).
A and D keep six lines in a 4000 frame. C keeps five lines in the template's 3800 frame, unchanged.

**Checks** (whole boards, `tools/sch.py <B> --work xm_<B> --sch-dir work/schematic/xm/<B>_sch` + schcheck; C also from
its real decisions, `--work xm_C`):

| Board | tool | ERC | netlist | parity | lint |
|---|---|---|---|---|---|
| A | 0 / 0 | 8 items, 8 accepted, **0 left** | **67 / 67** same pads, 0 split / joined | net names only (13a), 0 on my parts | **0** |
| B | 0 / 0 | 5, 5 accepted, **0 left** | **53 / 53** | net names only | **0** |
| C | 0 / 0 | 8, 8 accepted, **0 left** | **68 / 68**, names 0 differ | **0 left** | **0** |
| D | 0 / 0 | 10, 10 accepted, **0 left** | **70 / 70** | net names only | **0** |

Pictures: pages `work/schematic/xm/<B>_fix-3.png` (A, B, C, D); crops `work/schematic/xm/fix_<B>_straps.png`,
`fix_A_map.png`, `fix_B_map.png`. At 100 % every line ends inside its frame; nothing touches.
