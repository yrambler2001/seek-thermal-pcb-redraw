# Board C, sheet "MCU" (page 3): drafter dm, schematic phase 1 (2026-12-04)

Written: `C/decisions/schematic/sheets/mcu.yaml` (C's sheet), three templates `schematic_common/templates/mcu_system.yaml`,
`mcu_gpio.yaml`, `spi_flash.yaml`; private builds and proofs in `work/schematic/dm/` (git-ignored). Nothing else was
changed; `schematic.yaml` / `symbols.yaml` need no change.

## 1. Blocks on the sheet (A3, mil)

| Block (frame) | Frame at / size | Parts | How it is drawn |
|---|---|---|---|
| Clock: 24 MHz crystal (X1) | [700, 700] 2500 x 2700 | X1, C20, C21 | X1 horizontal, a load cap under each end with GND; XTAL1 / XTAL2 run as a pair to U2 unit B across the frame gap (2 wires, style 1.4); X1's NC pins 2 / 4 flagged |
| Reset and debug: U2 unit B, R3 pull-ups, J1 debug / USB pads | [3500, 700] 7800 x 2700 | U2 unit B, R3, C19, J1 | U2's six debug pins end in local labels (one column); RTCX1 / WAKEUP0 to GND, RTCX2 / TRST / RTC_ALARM no-connect; R3 with a VDD comb on top, its four signal pins split left (TCK, DBGEN) / right (TMS, RESET_N) as a staircase, C19 hangs from the RESET_N wire (reset RC); J1 with a label per signal pin, VBUS (pin 7) and GND (6, 8, comb) by power symbols on stubs led clear of the label rows, USB_DP_CONN / USB_DM_CONN global labels |
| Straps and unused pins: U2 unit G (GPIO) | [700, 3700] 4400 x 3800 | U2 unit G | ISP / BOOT2 comb to VDD; ADC0_0-3 + CLK2 comb to GND; C's P6_1 / P6_4 / P6_5 / P6_11 comb to GND; P2_9, P1_0, P6_0, P6_9 and the eight always-open balls no-connect; I2C0_SCL / I2C0_SDA, CP_RST, BUCK_MODE global labels (one column) |
| SPI flash: U2 SPIFI -> 32 Mbit quad SPI flash (U5) | [5400, 3700] 4000 x 2700 | U2 unit C, U5, C22 | SPIFI unit face to face with U5: six straight wires in pin order; +2V8 rail over U5 with the symbol at its input end, C22 at its far end; GND stubs |

Notes on the sheet (style 7.2): the load formula "CL = 18 pF x 18 pF / 36 pF = 9 pF + stray" and "As built: X1 is
specified for 6 pF load" (Murata spec 5-7: 6 pF; NXP's 18 pF suits a 10 pF crystal); the RTC tie-offs; "R3 holds
DBGEN high: functional mode with the JTAG / SWD debug port on J1" (datasheet Table 3: DBGEN high = functional mode);
"P2_7 (ISP) and P2_8 (BOOT2) tied to VDD: no ISP entry at reset"; the GND tie lists (CLK2 resets as an output, yet is
on GND); the boot-strap oddity in two "As built" lines (all four boot pins read HIGH, a combination Table 5 does not
list, so the boot source must come from the OTP BOOT_SRC bits); "U5 holds U2's program: the LPC4330 has no internal
flash".

## 2. Templates

All three are in local coordinates (frame top-left = [0, 0]), refs `T_<C's ref>`, `uses:` per ref, a description
and a header comment with every board's deltas. Items only some boards have sit on their own stub with an `id`.

| Template | Refs / units | Nets (labels, power) | Ids for `omit` |
|---|---|---|---|
| `mcu_system` | T_U2 (unit 2), T_X1, T_C20, T_C21, T_C19, T_R3, T_J1 | local TCK_SWCLK, TMS_SWDIO, TDI, TDO_SWO, RESET_N, DBGEN; global USB_DP_CONN, USB_DM_CONN; VBUS, VDD, GND | `r3_pullups` (R3 + C19 group as on B / C) |
| `mcu_gpio` | T_U2 (unit 7) | global I2C0_SCL, I2C0_SDA, BUCK_MODE; VDD, GND | `boot3_p1_0` (P2_9-P1_0 join + note), `i2c`, `buck_mode`, `nc_g4` |
| `spi_flash` | T_U2 (unit 3), T_U5 (stock W25Q32JVSS), T_C22 | +2V8, GND | `u5_gnd` (U5's GND symbol, for B) |

**Deltas per board** (from each board's nets.yaml / parts, 2026-12-04):

| Board | mcu_system | mcu_gpio | spi_flash |
|---|---|---|---|
| A | omit `[T_R3, T_C19, r3_pullups]`; own R3 at local [6700, 1000] rot 180 (pads 5-8 at the bottom: DBGEN, RESET_N left; TMS, TCK right), VDD comb on pads 4-1, C19 rot 0 at [6500, 1700] under RESET_N | omit `[i2c]` + no-connect D6, E6; own P6 comb (G5, F6, F8, C9 to GND; H7, F9 no-connect); boot note (BOOT1 / BOOT0 from J3) | omit `[T_C22]`; own C22 rot 0 at [3400, 900], wire [3400, 600] -> C22.1, GND on C22.2 |
| B | none (R3, C19 as C) | omit `[buck_mode]` + H6 to GND (stub + GND symbol, as built); P6 all open: no-connect H7, G5, F6, F9, F8, C9; boot note (BOOT0 / 1 = CAM data) | omit `[T_U5, u5_gnd]`; own U5 (`family:S25FL032P`) at [2800, 1400], the six SPIFI wires, VCC stub to the rail at [2900, 600], GND stub + symbol at [2900, 2100] (its VCC / GND pins are 100 mil right of the origin); C22 as C |
| C | none | omit `[boot3_p1_0, nc_g4]` + CP_RST global label at G4, no-connect B10, H1, H7, F8, P6 comb | none |
| D | as A, but C19 rot 180 (pad 2 = RESET_N up) | keep all ids; own P6: H7, G5, F9, C9 to GND and F6, F8 to VDD (interleaved: x 200-400 of the frame is left free for a second bus) | as A |

**Proofs** (private sch-dirs, `tools/sch.py <B> --work dm_<B>` + `tools/schcheck.py <B> --work dm_<B> --no-erc --no-parity`):

| Template | Board | Result |
|---|---|---|
| `mcu_system` + `mcu_gpio` | A (`work/schematic/dm/A_sch/`, picture `work/schematic/dm/A_dm-2.png`) | 0 tool errors; netlist 15 nets same pads, **0 split, 0 joined**; lint 0. A's R3 / C19 variant reads like C's (same place, same label sets) |
| `spi_flash` | D (`work/schematic/dm/D_sch/`) | 0 errors; **0 split, 0 joined**; lint 0 |
| `spi_flash` (extra) | B (`work/schematic/dm/B_sch/`, the S25FL032P path) | 0 errors; **0 split, 0 joined**; lint 0 |

## 3. Checks on C (`work/C/schematic/dm/`, other sheets empty)

| Check | Result |
|---|---|
| `tools/sch.py C --work dm` | **0 errors**; warnings only "not placed" (other sheets) and the three empty sheet files |
| Lint (`schcheck.py C --work dm`) | **0 problems, 0 style notes** |
| Netlist (pad sets) | **0 split, 0 joined**; every pad of U2 units B / C / G, X1, C19-C22, R3, J1, U5 on its PCB net; nets that continue on other sheets (GND, VDD, VBUS, +2V8, USB_D*_CONN, I2C0_*, CP_RST, BUCK_MODE) show the other sheets' pads missing (expected) |
| Parity | on my parts only net-name differences (13a) and pins of U2's unplaced units; no footprint / value / DNP item |
| ERC (my sheet) | expected only: 6 global labels alone (other end on another sheet), 4 "power pin not driven" (PWR_FLAGs live on the Power sheet), U2 units A / D / E / F not placed |
| ERC with PWR_FLAGs (test copy `work/schematic/dm/C_erc/`) | the 8 `pin_to_pin` warnings below appear; nothing else new |

**For `erc_accepted.yaml`** (type `pin_to_pin`, "Pins of type Bidirectional and Power output are connected", sheet
/MCU/): U2 balls C10 (P2_7/ISP) and C6 (P2_8/BOOT2) on VDD; A2 (ADC0_0/DAC), K6 (CLK2), G5 (P6_1), F6 (P6_4),
F9 (P6_5), C9 (P6_11) on GND. Note: "U2 GPIO balls tied to a rail as built (boot straps / unused pins)".

**KiCad's names of my nets** (for the 13a sync; `work/C/schematic/dm/names_map.yaml`): DBGEN, RESET_N, TCK_SWCLK,
TDI, TDO_SWO, TMS_SWDIO -> `/MCU/<name>`; XTAL1 / XTAL2 -> `Net-(U2B-XTAL1)` / `Net-(U2B-XTAL2)`; the six SPIFI nets ->
`Net-(U2C-P3_8/SPIFI_CS)` ... (KiCad escapes the "/" of the pin name: parity shows `Net-(U2C-P3_8{slash}SPIFI_CS)`).
Global labels / power symbols keep their names.

## 4. Rules I could not follow, and why

| Rule | What | Why |
|---|---|---|
| 6.4 (array in the line of its 4 signals) | R3 is not wired to U2: its signal pins end in local labels | C's R3 lines are TCK, DBGEN, RESET_N, TMS (pads 1-4) while U2 lists TCK, TMS, ..., RESET, DBGEN: every wired drawing crosses (checked: no orientation or wrap-around avoids it); J1's two pin columns cross the same way. Labels are the 5.1 case "a fan-out where wires would cross" |
| 5.2 (labels of one side in one column) | R3's four labels sit in two columns (left pair, right pair) | the staircase that lets C19 hang from RESET_N without crossing; each pair is in one column |
| 3.6 / 4.2 (short stubs) | J1's VBUS (pin 7) and GND (pins 6 / 8) leave on long stubs (800 / 1000 mil) to their symbols | at 100 mil pitch a power symbol beside the pin would sit on the next label row; the stubs end beyond the label texts |

## 5. Questions for the user

1. **SPIFI and crystal net names** (MCU sheet, SPI flash C2-C3 and Clock A1): drawn by rule 5.1 without labels, so after
   the 13a sync the PCB nets would be `Net-(U2C-P3_8{slash}SPIFI_CS)` ... and `Net-(U2B-XTAL1)`. Option: a local label on
   each of the six SPIFI wires (-> `/MCU/SPIFI_CS` ...), a common designer habit for a memory bus. Keep as drawn, or label?
2. **Crystal load** (Clock A1): C20 / C21 18 pF give 9 pF + stray, X1 (XRCGB24M000F0L00R0) is specified for 6 pF. Drawn
   as built with an "As built" note; no change proposed.

## 6. Pictures

- C's sheet: `work/schematic/dm/C_dm-3.png` (page 3 of `work/schematic/dm/C_dm.pdf`), crops `work/schematic/dm/crop_a.png`,
  `crop_b.png` (row 1), `crop_c.png` (row 2).
- A's proof: `work/schematic/dm/A_dm-2.png`, crop `work/schematic/dm/crop_A.png`.
