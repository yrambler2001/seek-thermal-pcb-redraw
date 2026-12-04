# Symbols sy1: the processor, the supplies, the flashes (agent sy1, 2026-12-04)

Scope (brief SCH0_sy, part sy1): LPC4330FET100, TPS62590DRV, LP5907SNX-2.8 (X2SON), the three SPI flashes.
Files written: 4 symbol files in `schematic_common/symbols/` (`LPC4330FET100`, `TPS62590DRV`, `LP5907SNX-2.8`,
`S25FL032P`); this report. Two flashes use stock KiCad symbols (no file).

Check script: `work/schematic/sy1/check_symbols.py` (git-ignored): **0 problems**. It checks that each file loads,
that the keys, names, pin types and widths are valid, and that no pin number is used twice. For every board ref
that uses a symbol it checks that each land pad has exactly one pin and each pin has a pad, and that stacked pins
share one net. For U2 it checks every ball name against the datasheet's Table 3 (read by `ds_balls.py`). It also
checks that the two stock flash symbols have the same pin numbers as their lands. A planted wrong name is caught.

## 1. What each part gets

| Part | Symbol | Board refs | Lands it fits (pad numbers) | Pin source |
|---|---|---|---|---|
| NXP LPC4330FET100 (TFBGA-100) | `family:LPC4330FET100`, 7 units | A U2, B U2, C U2, D U2 | A `BGA100_P0.8mm_10x10`, B `BGA100_P0.8_D15.45_BU`, C `BGA100_P0.8_BE`, D `BGA100_P0.8` (A1-K10, 100) | datasheet Rev. 4.6, Table 3 (TFBGA100 column), Fig 4 ball map, Table 5 boot pins |
| TI TPS62590DRV (WSON-6 + EP) | `family:TPS62590DRV` | A U4, B U4, C U4, D U4 | A `WSON6_DRV_EP`, B `WSON6_2x2_EP_P0.65_bs2`, C `WSON6_2x2_EP_BE`, D `WSON6_2x2_P0.65_EP` (1-7) | SLVS897C p.3 Pin Functions |
| TI LP5907SNX-2.8 (X2SON-4 + pad) | `family:LP5907SNX-2.8` | A U1, B U1, C U1, D U1; S206_full U2, S206_half U2, S304_full U2, S304_half U2 | A `X2SON4_DQN_EP`, B `X2SON4_1x1_P0.65_bm`, C `X2SON4_1x1_P0.65`, D `X2SON4_1x1`, sensors `X2SON4_DQN_EP` / `X2SON4_DQN_W10.3` (1-5) | SNVS798Q p.3 Fig 4-2 + Table 4-2 (X2SON) |
| Winbond W25Q32JVZPIQ (WSON-8, no EP land) | **stock `Memory_Flash:W25Q32JVSS`** (no file) | A U5, C U5, D U5 | `WSON8_6x5_P1.27mm` (A), `WSON8_6x5_P1.27` (C, D) (1-8) | Rev I p.6 Fig 1b + 3.3 |
| Spansion S25FL032P ("FL032PIF") | `family:S25FL032P` | B U5 | B `SON8_P1.27_31x15.5_te` (1-8) | 002-00650 Rev. *L p.5 Fig 2-4, p.7 Table 1 |
| Macronix MX25L3233F (USON-8 4 x 3, ZB) | **stock `Memory_Flash:MX25L3233FM2`** (no file) | S206_half U3, S304_half U3 | `USON8_4x3_P0.8` (1-8) | PM2113 Rev. 1.7 p.7 (8-land USON = 8-SOP pinout) |

Why stock or family:
- **W25Q32JVSS** has exactly pins 1-8 with Winbond's names. `W25Q32JVZP` (the real package) has a 9th pin `EP`, but
  our WSON lands have no centre pad, so parity would fail ("no pad for pin 9").
- **MX25L3233FM2** has the same 8 pins and names as the USON-8 (`MX25L3233FZN` has the extra EP 9). It is a
  derived symbol (`extends MX25R3235FM2xx1`), so the writer must flatten it (probe.md quirk 2).
- **S25FL032P**: KiCad has no S25FL symbol. Its numbering equals W25Q32JVSS, but the names differ: pin 3 is
  `W#/ACC/IO2` (ACC is an accelerated-program input) and pin 7 is `HOLD#/IO3` (there is no RESET). So it gets its own
  file, drawn in the same layout as the stock flash symbols, and B's flash looks like A's / C's / D's.
- **LP5907**: KiCad's `LP5907MFX-2.8` uses the SOT-23-5 numbering (1 IN, 5 OUT); ours is X2SON (1 OUT, 2 GND, 3 EN,
  4 IN, 5 pad). `TPS7A20xxxDQN` has the right numbers but it is another part, so LP5907 gets its own file.
- **TPS62590**: no stock symbol.
- **LPC4330FET100**: an own symbol, as the user asked. `MCU_NXP_LPC:LPC433xxET100` was the cross-check: its 100
  ball names equal the datasheet's. Its only naming difference is `VSS`, which Table 3 calls VSSIO on TFBGA100.

Stock symbols carry SOIC-8 text: the W25Q32JVSS / MX25L3233FM2 Description and Footprint fields describe SOIC-8. The
writer replaces the Footprint. The field convention should also set the Description, so the sheet does not call a
WSON / USON part SOIC-8.

## 2. The small symbols (pins per side; top / bottom left to right)

| Symbol | Width | Left | Right | Top | Bottom |
|---|---|---|---|---|---|
| TPS62590DRV | auto | VIN 5, EN 4, gap, MODE 2 | SW 1, gap, FB 3 | - | GND 6 + 7 (EP) stacked |
| LP5907SNX-2.8 | auto | IN 4, EN 3 | OUT 1 | - | GND 2, PAD 5 |
| S25FL032P | 17.78 (= stock W25Q32JVSS) | ~{CS} 1, SCK 6, SI/IO0 5, SO/IO1 2, ~{W}/ACC/IO2 3, ~{HOLD}/IO3 7 | - | VCC 8 | GND 4 |

- **TPS62590**: drawn like TI's typical application. Input and controls are on the left; SW and FB are on the right,
  where L8 and the divider R19 / R24 / C23 sit. Types: VIN power_in, EN / MODE / FB input, SW power_out (L8's
  side). The EP is stacked with GND: the datasheet says it "should be connected to GND", and all four boards do so
  (checked: pads 6 and 7 on GND).
- **LP5907**: drawn like KiCad's LP5907MFX: IN / EN left, OUT right, GND bottom. The thermal pad is a **separate**
  pin `PAD` (passive), because the datasheet allows "connect to GND or leave floating". All eight boards tie it
  to GND, and a wire on the sheet shows that choice. OUT is power_out, so the `+2V8` net must not get a PWR_FLAG
  (probe.md quirk 10).
- **S25FL032P**: every signal is on the left, in the stock flash order (CS, clock, IO0-IO3). The SPIFI unit of U2
  has the same order on its right side, so the six wires run straight across.

## 3. U2 LPC4330FET100: seven units by function

| Unit | Name | Balls | Sides (top to bottom; top / bottom left to right) | Used on A / B / C / D |
|---|---|---|---|---|
| 1 (A) | Power | 14 | top: VDDREG E4, E5, F4, VDDIO F10, K5, gap, VDDA B2, gap, VBAT C5; bottom: VSSIO C8, D4, D5, G8, J3, J6, VSSA C2 | 13 / 13 / 13 / 13 (VBAT open) |
| 2 (B) | System | 13 | left: XTAL1 B1, XTAL2 C1, gap, RTCX1 A5, RTCX2 B5, gap, WAKEUP0 A4; right: TCK/SWDCLK H2, TMS/SWDIO C4, TDI G3, TDO/SWO H3, ~{RESET} B6, DBGEN A6, gap, ~{TRST} B4, gap, RTC_ALARM C3 | 10 each |
| 3 (C) | SPIFI | 6 | right: P3_8/SPIFI_CS E7, P3_3/SPIFI_SCK A7, P3_7/SPIFI_MOSI D7, P3_6/SPIFI_MISO C7, P3_5/SPIFI_SIO2 B7, P3_4/SPIFI_SIO3 B8 | 6 each |
| 4 (D) | USB | 11 | left: USB0_VBUS E3, USB0_DM E2, USB0_DP E1, USB0_ID F1, gap, USB0_RREF F3, gap, USB1_DM E10, USB1_DP E9; right: USB0_VDDA3V3_DRIVER D1, USB0_VDDA3V3 D2, gap 5, USB0_VSSA_TERM D3, USB0_VSSA_REF F2 (after review S2) | 9 / 9 / 9 / 8 |
| 5 (E) | Sensor | 25 | right (after review S1): CLK0, gap, P1_9, P1_6, P1_5, P1_11, P1_12, P1_13, P6_2, P1_20, P1_14, gap, P0_0, P0_1, P1_15, P1_16, P2_0, P2_1, P2_2, P2_6, gap, P2_13, P1_4, P3_0, P1_3, P1_2/BOOT1, P1_1/BOOT0, gap, P2_10 | 25 / 12 / 18 / 24 |
| 6 (F) | Shutter | 4 | right: P2_3 D8, P1_17 H10, gap, P2_4 D9, P2_5 D10 | 4 each |
| 7 (G) | GPIO | 27 | left: P2_7/ISP C10, P2_8/BOOT2 C6, P2_9/BOOT3 B10, P1_0 H1, gap, ADC0_0/ADC1_0/DAC A2, ADC0_1/ADC1_1 A1, ADC0_2/ADC1_2 B3, ADC0_3/ADC1_3 A3, gap, CLK2 K6, gap, P6_0 H7, P6_1 G5, P6_4 F6, P6_5 F9, P6_9 F8, P6_11 C9; right: I2C0_SCL D6, I2C0_SDA E6, P1_7 G4, gap, P1_10 H6, gap, P1_8, P1_18, P1_19, P2_11, P2_12, P3_1, P3_2, PF_4 | 14 / 12 / 15 / 18 |

Each unit is meant to sit on the sheet of its circuit: Power with the supply and the decoupling caps; System with
X1 and the J1 debug pads; SPIFI with U5; USB with J2 / L3 (or D's switch) and the USB analog filter L6 / C13 / L7;
Sensor with the die (B, C) or J3 (A, D); Shutter with TH1 / TH2 (B, C) or J3.6 / J3.8 (A, D); GPIO near the
straps, the auth chip and the buck.

How the units were laid out:
- **Names.** Port pins keep the datasheet's port name (P1_12), because one ball does different jobs on different
  boards. For example, K7 is CAM_FRAME on C, J3.19 on A / D and BUCK_MODE on B. A function is added only where the
  hardware fixes it on all four boards: SPIFI (the flash is on every board) and the pins sampled at reset (BOOT0-3,
  ISP). Active-low pins use overbars: `~{RESET}`, `~{TRST}`.
- **Sensor unit order** (after review S1) is the order of the die symbols' left sides, so the camera wires do not
  cross. First comes MCLK (CLK0). Then come the 23-land die's control nets (ARESET_N, FRAME, RW, PCLK) and its data
  SGPIO0-7 (C: CAM_DATA0-7 through L2 / L5). Last comes B's 18-land die SSP group (nSS, SCLK, MOSI, MISO). The balls
  of one net sit next to each other: C's FRAME is J4 / J7 / K7, RW is H8 / J9 / K10, and ARESET_N is J5 / K4. A / D
  use the same groups for J3.10 / .19 / .21 / .16 / .20, so a short wire joins each group.
- **System right side** follows the J1 pad field (1 TCK, 2 TMS, 3 TDI, 4 TDO, 5 RESET). DBGEN comes next, because
  the R3 pull-ups cover TCK, TMS, RESET and DBGEN.
- **USB left side** follows the micro-USB / J2 contact order (VBUS, D-, D+, ID). D- is above D+, the same as on the
  transceiver side of sy2's ECMF02 symbol, so those two wires do not cross. The USB PHY's own supply and ground balls
  are in this unit, on its right side (after review S2). They are filtered separately (L6 from +2V8, L7 to GND) and
  are drawn with the USB block.
- **Each supply / ground ball is its own pin** (not stacked), so a designer can draw a decoupling cap at "its" ball.
- **Types** come from the datasheet:
  - GPIO: bidirectional. XTAL2 / RTCX2 / TDO: output.
  - RTC_ALARM: open_collector (pad type [11], open-drain).
  - USB0_VBUS: **input**, where the stock symbol has power_in. It is a VBUS sense pin with an internal 64k pull-down,
    not a supply.
  - USB0_RREF: passive. SPIFI_CS / SCK: output; the four SPIFI IO pins: bidirectional.

## 4. The 13 balls tied to a rail (probe.md section 2), checked against the datasheet

| Ball | Datasheet name (Table 3) | What it is | A | B | C | D |
|---|---|---|---|---|---|---|
| A1 | ADC0_1/ADC1_1 | ADC input 1 (analog pad, no pull-up): unused | GND | GND | GND | GND |
| A2 | ADC0_0/ADC1_0/DAC | ADC input 0 / DAC output: unused | GND | GND | GND | GND |
| A3 | ADC0_3/ADC1_3 | ADC input 3: unused | GND | GND | GND | GND |
| A4 | WAKEUP0 | wake-up input, **no internal pull-up**: tied low = never wakes | GND | GND | GND | GND |
| A5 | RTCX1 | RTC 32 kHz oscillator input: RTC unused (RTCX2 B5 open) | GND | GND | GND | GND |
| B3 | ADC0_2/ADC1_2 | ADC input 2: unused | GND | GND | GND | GND |
| C9 | P6_11 (GPIO3[7]) | unused GPIO | GND | open | GND | GND |
| F6 | P6_4 (GPIO3[3]) | unused GPIO | GND | open | GND | **VDD** |
| F8 | P6_9 (GPIO3[5]) | unused GPIO | GND | open | open | **VDD** |
| G5 | P6_1 (GPIO3[0]) | unused GPIO | GND | open | GND | GND |
| K6 | CLK2 | clock pin (EMC / SD clock, CLKOUT): unused | GND | GND | GND | GND |
| C6 | P2_8 | **boot pin BOOT2** (Table 5) | VDD | VDD | VDD | VDD |
| C10 | P2_7 | **ISP entry**: LOW at reset = ISP over USART0; HIGH = never ISP | VDD | VDD | VDD | VDD |

Other tie-offs and straps, not in the probe's list:
- B ties H6 (P1_10) to GND; B's BUCK_MODE is on K7.
- C ties F9 (P6_5) to GND.
- D ties F9 (P6_5) and H7 (P6_0) to GND.
- P2_9 (B10, boot pin BOOT3) is joined only to P1_0 (H1) on A, B and D, and is open on C.

Table 3 gives most port pins the reset state "N; PU" (input buffer off, pull-up on), so open and tied both work.
The exceptions:
- P3_2 (G6) resets as "OL" and PF_4 (H4) as "O". Both are open on all boards, so this does not matter.
- CLK2 (K6) resets as "O; PU" (its function 0 is EMC_CLK3), yet all four boards tie it to GND. The datasheet does
  not say what level it drives with the EMC off. The original boards work, so it is drawn as it is. This is only a
  note for the reviewers.

The symbol does not depend on which board ties what: each board's sheet draws its own GND / VDD symbols or NC flags.

## 5. Odd things the drafters and reviewers should know

1. **Boot pins.** These are sampled at reset (pins P2_9, P2_8, P1_2, P1_1 = BOOT3..0, all with internal
   pull-ups):
   - P2_8 is tied HIGH.
   - P2_9 floats HIGH: it is joined only to P1_0, which is also pulled up.
   - Table 5 has **no pin mode with P2_9 = P2_8 = HIGH**. So the boot source almost certainly comes from the
     programmed OTP BOOT_SRC bits (Table 4), not from the straps.
   - P2_7 HIGH keeps the part out of ISP.
   - On B, BOOT0 / BOOT1 (K2 / K1) carry the die's CAM_DATA0 / 1. On A / D they go to the connector (K2 via R2 100R
     to J3.12; K1 direct to J3.22), so the sensor board can drive them at reset. This matters only with blank OTP.
     The pin names `P1_1/BOOT0` and `P1_2/BOOT1` show it on the sheet.
2. **VBAT (C5) is open on all four boards.** The RTC is unused. The datasheet's power switch runs the RTC domain
   from the higher of VBAT and VDD(REG), and "VBAT floating" is one of its test conditions. Draw an NC flag.
3. **USB0_VDDA3V3 and _DRIVER run from +2V8** (through L6, or FB4 on D). Table 10 asks for 3.0-3.6 V on these two
   pins. VDDREG / VDDIO / VDDA run at VDD (2.28 V with R24 237k), inside their 2.2-3.6 V range. This is a board
   fact: draw it as it is. The symbol is not affected.
4. **The same ball does a different job on different boards.** The symbol uses one fixed unit per ball, so some
   board signals land in an unexpected unit:
   - B: CP_RST is on G1 (P0_1) and BUCK_MODE is on K7 (P1_12), both in the Sensor unit.
   - B: CAM_CTRL joins F5 (P2_2, data group) with K4 (P1_6).
   - B: CAM_FRAME joins A10 / J2 with J4 (the FRAME group).
   - C: CP_RST is on G4 (P1_7, GPIO unit).

   On these boards the drafter crosses units with a global label.
5. **Ground names.** The datasheet calls the six TFBGA100 grounds VSSIO (note [14]: VSS joined to VSSIO inside).
   KiCad's stock symbol calls them VSS. The symbol uses VSSIO.
6. **ERC.** GPIO balls tied to GND / VDD are bidirectional. KiCad warns when a bidirectional pin meets a PWR_FLAG
   (power_out): 8 warnings on A (C6, C10, K6, A2, C9, F6, F8, G5), the same 8 the probe saw with the stock symbol.
   Put them on the accepted ERC list, or draw the PWR_FLAG on another branch. The analog / wake / RTC inputs are type
   input and do not warn.
7. **The wiring matches the datasheet on every board.** It was checked pad by pad against nets.yaml:
   - U4: 1 SW to L8, 2 MODE, 3 FB, 4 EN = 5 VIN, 6 / 7 GND.
   - U1 / the sensor U2: 1 = +2V8 (OUT), 3 = EN, 4 = IN, 2 / 5 = GND. Fig 4-2 is a bottom view; the lands follow TI's
     numbering.
   - U5: 1 CS ... 8 +2V8 on all four.
   - The half boards' U3: 1 U3_CS_N, 2 / 5 / 6 the die's SPI, 3 / 7 / 8 U3_VCC, 4 GND.

## After review (rsy1, 2026-12-04)

The reviewer (`schematic/reviews/symbols_review_rsy1.md`) found no wrong pin, number or name. Three layout findings
were applied to `LPC4330FET100.yaml`. The ball set did not change: my check still gives 100 balls, each once, and
0 problems.

| Finding | Change |
|---|---|
| S1: the Sensor unit's order crossed the die symbols' wires on B and C | The right side now runs CLK0, gap, P1_9, P1_6, P1_5, P1_11, P1_12, P1_13, P6_2, P1_20, P1_14, gap, the data P0_0 ... P2_6, gap, P2_13, P1_4, P3_0, P1_3, P1_2/BOOT1, P1_1/BOOT0, gap, P2_10. On C this is `Sensor_Die_23L`'s new left side (MCLK_P, gap, ARESET_N, FRAME_P, RW_P, PCLK_P, gap, DATA0-7) group for group. On B the SSP group meets `Sensor_Die_18L`'s nSS, SCLK, MOSI, MISO in order. A / D face J3 and lose nothing. |
| S2: the USB unit was 15 x 74 mm | The four USB0 analog balls moved to the empty right side: D1, D2 at the top, a gap of 5, then D3, F2 in the bottom rows (opposite USB1_DM / DP). The gallery now shows about 38 x 33 mm. |
| S3: 3-character ball numbers hit the body | Added `pin_length: 5.08` at the top level, as KiCad's stock LPC433x has. |

Tool check: on the first run, `tools/sch.py --lib --gallery --out work/schematic/sy1/` did not support `pin_length`
yet ("unknown field(s) pin_length"). After tw's update (02:25) the same command gives **0 errors, 0 warnings** for all
13 family symbols.

What the rendered gallery shows (`work/schematic/sy1/gallery.pdf`; 1x crops `crop_power_sys_spifi.png`,
`crop_usb.png`, `crop_sensor_gpio.png`):
- With 5.08 mm pins every ball number clears the body, including A10, B10, C10, D10, F10, G10, H10, J10 and K10.
- USB is now a two-sided box about 38 mm wide: signals on the left, the analog supplies at the top right, the
  grounds at the bottom right.
- The Sensor unit reads CLK0 / control / data / SSP / P2_10 top to bottom.
- Nothing overlaps.

Left for others:
- **B's two top die wires.** U2 now has MCLK above ARESET because the 23-land die wants that order.
  `Sensor_Die_18L` lists ARESET_N above MCLK, so on B the wires K3 -> MCLK and K4 -> ARESET_N cross once. Swapping
  those two pins in `Sensor_Die_18L`, as `Sensor_Die_23L` now has them, would make B straight too. That is sy3's
  choice, because the 18-land die also faces P3 on the 206 boards.
- **M1 (tool, minor).** KiCad's "units not interchangeable" flag and the unit names are tw's.

## Appendix: every U2 ball, its unit and its net on each board (nets.yaml as of 2026-12-04; `-` = no net)

| Unit | Ball | Pin name | A | B | C | D |
|---|---|---|---|---|---|---|
| 1 Power | E4 | `VDDREG` | VDD | VDD | VDD | VDD |
| 1 Power | E5 | `VDDREG` | VDD | VDD | VDD | VDD |
| 1 Power | F4 | `VDDREG` | VDD | VDD | VDD | VDD |
| 1 Power | F10 | `VDDIO` | VDD | VDD | VDD | VDD |
| 1 Power | K5 | `VDDIO` | VDD | VDD | VDD | VDD |
| 1 Power | B2 | `VDDA` | VDDA | VDDA | VDDA | VDDA |
| 1 Power | C5 | `VBAT` | - | - | - | - |
| 1 Power | C8 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | D4 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | D5 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | G8 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | J3 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | J6 | `VSSIO` | GND | GND | GND | GND |
| 1 Power | C2 | `VSSA` | VSSA | VSSA | VSSA | VSSA |
| 2 System | B1 | `XTAL1` | XTAL1 | XTAL1 | XTAL1 | XTAL1 |
| 2 System | C1 | `XTAL2` | XTAL2 | XTAL2 | XTAL2 | XTAL2 |
| 2 System | A5 | `RTCX1` | GND | GND | GND | GND |
| 2 System | B5 | `RTCX2` | - | - | - | - |
| 2 System | A4 | `WAKEUP0` | GND | GND | GND | GND |
| 2 System | H2 | `TCK/SWDCLK` | TCK_SWCLK | TCK_SWCLK | TCK_SWCLK | TCK_SWCLK |
| 2 System | C4 | `TMS/SWDIO` | TMS_SWDIO | TMS_SWDIO | TMS_SWDIO | TMS_SWDIO |
| 2 System | G3 | `TDI` | TDI | TDI | TDI | TDI |
| 2 System | H3 | `TDO/SWO` | TDO_SWO | TDO_SWO | TDO_SWO | TDO_SWO |
| 2 System | B6 | `~{RESET}` | RESET_N | RESET_N | RESET_N | RESET_N |
| 2 System | A6 | `DBGEN` | DBGEN | DBGEN | DBGEN | DBGEN |
| 2 System | B4 | `~{TRST}` | - | - | - | - |
| 2 System | C3 | `RTC_ALARM` | - | - | - | - |
| 3 SPIFI | E7 | `P3_8/SPIFI_CS` | SPIFI_CS | SPIFI_CS | SPIFI_CS | SPIFI_CS |
| 3 SPIFI | A7 | `P3_3/SPIFI_SCK` | SPIFI_SCK | SPIFI_SCK | SPIFI_SCK | SPIFI_SCK |
| 3 SPIFI | D7 | `P3_7/SPIFI_MOSI` | SPIFI_MOSI | SPIFI_MOSI | SPIFI_MOSI | SPIFI_MOSI |
| 3 SPIFI | C7 | `P3_6/SPIFI_MISO` | SPIFI_MISO | SPIFI_MISO | SPIFI_MISO | SPIFI_MISO |
| 3 SPIFI | B7 | `P3_5/SPIFI_SIO2` | SPIFI_SIO2 | SPIFI_SIO2 | SPIFI_SIO2 | SPIFI_SIO2 |
| 3 SPIFI | B8 | `P3_4/SPIFI_SIO3` | SPIFI_SIO3 | SPIFI_SIO3 | SPIFI_SIO3 | SPIFI_SIO3 |
| 4 USB | D1 | `USB0_VDDA3V3_DRIVER` | USB0_VDDA3V3 | USB0_VDDA3V3 | USB0_VDDA3V3 | USB0_VDDA3V3 |
| 4 USB | D2 | `USB0_VDDA3V3` | USB0_VDDA3V3 | USB0_VDDA3V3 | USB0_VDDA3V3 | USB0_VDDA3V3 |
| 4 USB | D3 | `USB0_VSSA_TERM` | USB0_VSSA | USB0_VSSA | USB0_VSSA | USB0_VSSA |
| 4 USB | F2 | `USB0_VSSA_REF` | USB0_VSSA | USB0_VSSA | USB0_VSSA | USB0_VSSA |
| 4 USB | E3 | `USB0_VBUS` | VBUS | VBUS | VBUS | VBUS |
| 4 USB | E2 | `USB0_DM` | USB0_DM | USB0_DM | USB0_DM | USB0_DM |
| 4 USB | E1 | `USB0_DP` | USB0_DP | USB0_DP | USB0_DP | USB0_DP |
| 4 USB | F1 | `USB0_ID` | USB0_ID | USB0_ID | USB0_ID | - |
| 4 USB | F3 | `USB0_RREF` | USB0_RREF | USB0_RREF | USB0_RREF | USB0_RREF |
| 4 USB | E10 | `USB1_DM` | - | - | - | - |
| 4 USB | E9 | `USB1_DP` | - | - | - | - |
| 5 Sensor | K3 | `CLK0` | CLK0 | CAM_MCLK | CLK0 | CLK0 |
| 5 Sensor | J5 | `P1_9` | J3_10 | - | CAM_ARESET_N | J3_10 |
| 5 Sensor | K4 | `P1_6` | J3_10 | CAM_CTRL | CAM_ARESET_N | J3_10 |
| 5 Sensor | J4 | `P1_5` | J3_19 | CAM_FRAME | CAM_FRAME | J3_19 |
| 5 Sensor | J7 | `P1_11` | J3_19 | - | CAM_FRAME | J3_19 |
| 5 Sensor | K7 | `P1_12` | J3_19 | BUCK_MODE | CAM_FRAME | J3_19 |
| 5 Sensor | H8 | `P1_13` | J3_21 | - | CAM_RW | J3_21 |
| 5 Sensor | J9 | `P6_2` | J3_21 | - | CAM_RW | J3_21 |
| 5 Sensor | K10 | `P1_20` | J3_21 | - | CAM_RW | J3_21 |
| 5 Sensor | J8 | `P1_14` | J3_23 | - | P1_14 | J3_23 |
| 5 Sensor | G2 | `P0_0` | P0_0 | - | P0_0 | P0_0 |
| 5 Sensor | G1 | `P0_1` | P0_1 | CP_RST | P0_1 | P0_1 |
| 5 Sensor | K8 | `P1_15` | P1_15 | - | P1_15 | P1_15 |
| 5 Sensor | H9 | `P1_16` | P1_16 | - | P1_16 | P1_16 |
| 5 Sensor | G10 | `P2_0` | U0_TXD | - | U0_TXD | U0_TXD |
| 5 Sensor | G7 | `P2_1` | U0_RXD | - | U0_RXD | U0_RXD |
| 5 Sensor | F5 | `P2_2` | P2_2 | CAM_CTRL | P2_2 | P2_2 |
| 5 Sensor | G9 | `P2_6` | P2_6 | - | P2_6 | P2_6 |
| 5 Sensor | A10 | `P2_13` | J3_16 | CAM_FRAME | - | J3_16 |
| 5 Sensor | J2 | `P1_4` | J3_16 | CAM_FRAME | - | J3_16 |
| 5 Sensor | A8 | `P3_0` | J3_20 | CAM_PCLK | - | J3_20 |
| 5 Sensor | J1 | `P1_3` | J3_20 | CAM_PCLK | - | J3_20 |
| 5 Sensor | K1 | `P1_2/BOOT1` | J3_22 | CAM_DATA1 | - | J3_22 |
| 5 Sensor | K2 | `P1_1/BOOT0` | P1_1_BOOT0 | CAM_DATA0 | - | P1_1_BOOT0 |
| 5 Sensor | E8 | `P2_10` | J3_14 | - | - | - |
| 6 Shutter | D8 | `P2_3` | J3_6 | SHUTTER_A | SHUTTER_A | J3_6 |
| 6 Shutter | H10 | `P1_17` | P1_17 | P1_17 | P1_17 | P1_17 |
| 6 Shutter | D9 | `P2_4` | J3_8 | SHUTTER_B | SHUTTER_B | J3_8 |
| 6 Shutter | D10 | `P2_5` | P2_5 | P2_5 | P2_5 | P2_5 |
| 7 GPIO | C10 | `P2_7/ISP` | VDD | VDD | VDD | VDD |
| 7 GPIO | C6 | `P2_8/BOOT2` | VDD | VDD | VDD | VDD |
| 7 GPIO | B10 | `P2_9/BOOT3` | P2_9_P1_0 | P2_9_P1_0 | - | P2_9_P1_0 |
| 7 GPIO | H1 | `P1_0` | P2_9_P1_0 | P2_9_P1_0 | - | P2_9_P1_0 |
| 7 GPIO | A2 | `ADC0_0/ADC1_0/DAC` | GND | GND | GND | GND |
| 7 GPIO | A1 | `ADC0_1/ADC1_1` | GND | GND | GND | GND |
| 7 GPIO | B3 | `ADC0_2/ADC1_2` | GND | GND | GND | GND |
| 7 GPIO | A3 | `ADC0_3/ADC1_3` | GND | GND | GND | GND |
| 7 GPIO | K6 | `CLK2` | GND | GND | GND | GND |
| 7 GPIO | H7 | `P6_0` | - | - | - | GND |
| 7 GPIO | G5 | `P6_1` | GND | - | GND | GND |
| 7 GPIO | F6 | `P6_4` | GND | - | GND | VDD |
| 7 GPIO | F9 | `P6_5` | - | - | GND | GND |
| 7 GPIO | F8 | `P6_9` | GND | - | - | VDD |
| 7 GPIO | C9 | `P6_11` | GND | - | GND | GND |
| 7 GPIO | D6 | `I2C0_SCL` | - | I2C0_SCL | I2C0_SCL | I2C0_SCL |
| 7 GPIO | E6 | `I2C0_SDA` | - | I2C0_SDA | I2C0_SDA | I2C0_SDA |
| 7 GPIO | G4 | `P1_7` | - | - | CP_RST | - |
| 7 GPIO | H6 | `P1_10` | BUCK_MODE | GND | BUCK_MODE | BUCK_MODE |
| 7 GPIO | H5 | `P1_8` | - | - | - | - |
| 7 GPIO | J10 | `P1_18` | - | - | - | - |
| 7 GPIO | K9 | `P1_19` | - | - | - | - |
| 7 GPIO | A9 | `P2_11` | - | - | - | - |
| 7 GPIO | B9 | `P2_12` | - | - | - | - |
| 7 GPIO | F7 | `P3_1` | - | - | - | - |
| 7 GPIO | G6 | `P3_2` | - | - | - | - |
| 7 GPIO | H4 | `PF_4` | - | - | - | - |

Scratch files (git-ignored, `work/schematic/sy1/`): `check_symbols.py` (the check), `ds_balls.py` / `ds_funcs.py`
(Table 3 read from the PDF: ball names, port functions), `stock_pins.py` (pins of a stock symbol), `dump_u2.py` +
`u2_nets.json` (pad nets per board).
