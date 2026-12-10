# Firmware vs PCB pin check: board D (agent fwD, 2026-12-10)

Board: D, processor board "PCB5070 REV8" (`pcb_faithful/D/`), paired through its connector J3 with the sensor
board S304_full_27 (P3) (`schematic_common/pairs/S304_full_27+D.yaml`, combined project `out/pairs/S304_full_27_D/`).

Firmware: `s-f/targets/nano_300_27hz_44_27_3_10` (Nano 300, 27 Hz, version 44.27.3.10) and its bootloader
`s-f/targets/nano_300_bootloader` (repo `s-f`, branch `4.218.1.15`). Read-only on both repositories.

Short names used below:
- `FW` = `s-f/targets/nano_300_27hz_44_27_3_10/base/nano_300_27hz_44_27_3_10/firmware_to_be_reconstructed.asm`
  (the IDA listing of the Nano 300 application image, THE TRUTH; cited by code address).
- `BLA` = `s-f/targets/nano_300_27hz_44_27_3_10/base/nano_300_27hz_44_27_3_10/bootloader_to_be_reconstructed.asm`
  (the Nano 300 bootloader, mapped at 0x14000000 = SPIFI XIP).
- `SRC/` = `s-f/targets/nano_300_27hz_44_27_3_10/src/` (the reconstructed C; it builds TWO products, the Compact PRO
  image and this Nano 300 image, so every C statement used here was checked against `FW`).
- SCU value decode (UM10503 SFS register): bits 2:0 MODE (function), bit 3 EPD (pull-down on), bit 4 EPUN (1 =
  pull-up OFF), bit 5 EHS (fast slew), bit 6 EZI (input buffer on), bit 7 ZIF (glitch filter off). So 0x40 = GPIO
  input with pull-up, 0x58 = GPIO input with pull-down, 0x10 = function 0 with no pull and no input buffer (an
  output), 0x5C = function 4 input with pull-down.

## Summary

**No CONFLICT.** Every pin the Nano 300 firmware (application 44.27.3.10 and its bootloader) drives or reads on a
model-714 board matches D's wiring and S304_full_27's far end in function, direction and level.

Counts (61 balls that at least one side uses; the 17 supply / ground balls, 8 tie-offs and 14 balls neither side
uses are listed but not counted):

| Verdict | Count | Balls |
|---|---|---|
| AGREE | 38 | data bus G2 G1 K8 H9 G10 G7 F5 G9, PCLK J8, FRAME K7 J4 J7, RW K10 J9 H8; SPIFI A7 B8 B7 C7 D7 E7; USB0 E1 E2 E3 F3; I2C0 D6 E6; BUCK_MODE H6; XTAL B1 C1; RTC_ALARM C3; straps F6 F8 F9 G5 C9; boot / ISP C6 C10 |
| NAME | 6 | MCLK K3 (C: "SGPIO clock-out"), ARESET_N J5 (C: "display enable"), shutter D8 H10 D9 D10 (C: `sensor_gpio_control`, "two coils") |
| CODE-ONLY | 2 | E8 P2_10 = FPA_EN (driven high; D has no net, S304_full_27 has no LDO), G4 P1_7 = MFi CP reset pulse (D's MFI343 has no reset ball). Both harmless |
| PCB-ONLY | 15 | the dead SSP lines A10 J2 (SCT_NSS), A8 J1 (SCLK), K1 (MOSI), K2 (MISO): no copper on the sensor side either; K4 (2nd ARESET_N ball); B10 H1 (the P2_9 - P1_0 joint = the 603 probe, not run on a 714); JTAG H2 C4 G3 H3 B6 A6 |
| CONFLICT | 0 | - |

Straps: P6_5 (F9) = GND and P6_9 (F8) = VDD give strap code 1 -> **model 714 (0x2CA)**; P6_4 (F6) = VDD, P6_1 (G5) =
GND, P6_11 (C9) = GND give **revision 4**; `app_init` then takes the 714 arm (USB platform 0xF1 = MFi, return 4).
All five are direct ties, read with the internal pull-up. The silk "PCB5070 REV8" carries neither number; the
family agrees (C's straps also give 714 and its silk is "PN 714"; B's give 297, silk "PN 297"). Boot: the four boot
pins sit HIGH (P2_9 via P1_0's pull-up, P2_8 tied, P1_2 / P1_1 floating into connector pins with no copper on the
sensor board), a combination Table 5 does not define, so the boot source is the OTP's: SPIFI, confirmed by the
bootloader living at 0x14000000 and setting P3_3-P3_8 itself. No sensor or module is detected through J3.

What the firmware revealed about the PCB: the data bus is bidirectional (the MCU writes a calibration line into the
sensor while RW is low, PIN_INT3 / PIN_INT2 switch the SGPIO drivers), and FRAME / RW are spread over two or three
balls each because each ball carries one edge interrupt (FRAME: SGPIO8 qualifier + rise + fall; RW: rise + fall +
one parked ball). F6 / F8 / F9 are the board-ID straps (the README's step-4 question); H7 is not read.

Minor observations (no action needed): the on-chip pulls the firmware leaves on joined balls oppose each other on
FRAME (parked) and RW (streaming), and on the tied straps P6_5 (pull-up vs GND) and P6_4 (pull-down vs VDD), each a
few tens of uA; MCLK only runs while streaming.

Questions for the user:
1. **MFi chip generation.** The firmware's firmware-info reply sets `i2c_present` only for a CP 2.0C (Device ID
   00 00 02 00, protocol major 2; FW 0x100035A8). D's U6 is MFI343S00176 per `parts D.txt` (C has the 2.0C
   MFI337S3959). Is the MFI343 marking certain? If it is, and the part reports its own (non-2.0C) ID as a later
   generation should (no MFI343 datasheet on disk to confirm), this firmware reports `i2c_present = 0` on D; the
   bus, address 0x10 and the register reads work either way.
2. **Revision 4 vs "REV8".** Is a mapping known between the firmware's 3-bit board revision (4 on D) and the PCB's
   artwork revision? Only informational: nothing in the image branches on the 714 revision.

## Progress

- [x] 1. Sources read (PCB side: symbols_sy1, nets, parts, README, pair; firmware side: README/STATE, the asm)
- [x] 2. Straps: board-model / revision straps, LPC4330 boot pins, sensor / module detection
- [x] 3. Sensor interface (connector J3 to S304_full_27: data, clock, control, power enable, SSP lines)
- [x] 4. Shutter (FLAG+/FLAG-)
- [x] 5. SPIFI flash
- [x] 6. USB0 / VBUS
- [x] 7. I2C0 / MFi authentication chip
- [x] 8. Buck MODE, other GPIO, remaining balls
- [x] 9. Devices (flash JEDEC id / size, I2C addresses, sensor id) vs parts
- [x] 10. Naming proposals
- [x] 11. Summary

## 1. Sources and method

PCB side: `schematic/reviews/symbols_sy1.md` (every U2 ball per board), `D/decisions/nets.yaml` (the final nets, names
after `schematic/rename/D_nets.yaml`), `D/decisions/parts/top.yaml` / `bottom.yaml` (values), `D/README.md`
(silk "PCB5070 REV8"), `schematic_common/pairs/S304_full_27+D.yaml` (P3 <-> J3 mate: P3 even n <-> J3 26 - n,
odd n <-> J3 24 - n), `S304_full_27/decisions/nets.yaml` (the far end of every J3 pin), `schematic/reviews/naming_nets.md`
(rules R1-R8), datasheet `datasheets/LPC4330/LPC4350_30_20_10.pdf` Table 3 (pin functions; the list
`work/schematic/sy1/ds_funcs.json`), Tables 4 / 5 (boot).

Firmware side: a scan of `FW` (script `work/fw_pins/fwD/scan_asm.py`, output `fw_periph.txt` / `fw_calls.json`)
lists, per function, every SCU / GPIO / PIN_INT / SGPIO / SSP / I2C / USB / SPIFI / timer register and every raw
peripheral literal. Result: only the functions in the table below touch pins; each was read by hand in `FW` and matched to its C
name (`targets/firmware_to_be_reconstructed/functions.csv` maps address -> C name). Not used by this image at all:
SSP0 / SSP1, USART0-3, SCT, ADC, CAN, EMC, timer match / capture pins (the three timers run internally), SCU
PINTSEL1. No pin table: every pin write is a direct SCU store. The bootloader `BLA` writes only the six SPIFI pins.

Firmware functions that touch pins (address in `FW` -> C name, file:line):

| FW address | C name | what it does with pins | reached on D? |
|---|---|---|---|
| 0x10004D00 | `peripherals_init`, `SRC/periph_init.c:50` | model straps P6_5 / P6_9, 603-probe P1_0 -> P2_9, revision straps per model | yes, from `app_init` 0x100065A4 |
| 0x100065A4 | `app_init`, `SRC/app_init.c:189` | dispatch on the model (0x2CA = 714 -> USB state 0xF1, return 4) | yes |
| 0x10000590 | `gpio_p1_10_set`, `SRC/gpio.c:197` | P1_10 output (buck MODE) | yes, from 0x100005BC |
| 0x10002208 | `sensor_reset_pulse` | P1_7 output pulse (CP reset) | yes, from `i2c_init` |
| 0x1000225C / 0x100022F8 | `i2c_init` / `i2c_deinit`, `SRC/i2c.c` | SFSI2C0; P1_7 | yes |
| 0x10004BF0 | `sensor_gpio_control`, `SRC/gpio.c:394` | shutter P2_3 / P2_4 / P1_17 / P2_5 | yes |
| 0x1000562C | `gpio_display_enable_set`, `SRC/gpio.c:235` | 714: GPIO1[2] = P1_9 (ARESET_N) | yes, model 714 arm |
| 0x10005694 | `gpio_power_reset_set`, `SRC/gpio.c:264` | 714: GPIO0[14] = P2_10 | yes, model 714 arm |
| 0x100056F8 | `scu_display_pins_init`, `SRC/gpio.c:455` | 714: P1_9 and P2_10 to outputs | yes, model 714 arm |
| 0x10005850 | `sgpio_clock_enable`, `SRC/gpio.c:213` | CLK0 = CLKOUT (MCLK) | yes |
| 0x100058D4 | `sgpio_pin_config`, `SRC/gpio.c:501` | sensor bus pins back to GPIO inputs with pull-down | yes |
| 0x100059D0 | `sgpio_display_init`, `SRC/gpio.c:552` | FRAME / RW pins to pin interrupts 0-3 | yes |
| 0x10005C94 | `sgpio_pin_setup`, `SRC/gpio.c:658` | SGPIO functions on the data / clock / frame pins, pin interrupts 0-3 armed | yes |
| 0x10005124 / 0x100051F4 / 0x10005220 / 0x100052E8 | `PIN_INT0..3_IRQHandler`, `SRC/isr.c:262 / 176 / 315 / 362` | the FRAME / RW edge handlers; PIN_INT2 tri-states and PIN_INT3 enables the SGPIO data drivers (`GPIO_OENREG`) | yes (vectors 48-51) |
| 0x100041E4, 0x1000468C | USB core (ROM USB stack) | USB0 controller (dedicated pins) | yes |
| 0x10006F50 etc. | SPIFI driver | SPIFI controller 0x40003000 (pins set by the bootloader) | yes |

PIN_INT0-2 are raw bytes in the IDA listing (not disassembled); their C (`SRC/isr.c`, no product `#if`) is
byte-identical to the image (`targets/firmware_to_be_reconstructed/t1_sweep.csv`: PASS), so the C is used for them.
Not pins, despite the names: `scu_pin_apply` / `scu_config_pin_group` / `scu_pin_table` (FW 0x10006A00 / 0x10006A4E,
table 0x1000949C, called by `i2c_init` / `i2c_deinit` / `clk_board_bringup`) only gate CCU branch clocks (they read
and write 0x40051000 / 0x40052000); no SCU register is reached through them.

The device-mode entries that call the sensor-pin functions: 0x100057A4 `device_mode1_enter` (`SRC/device.c:94`:
P1_9 / P2_10 to outputs, ARESET_N low, P2_10 high + 200 ticks, CLKOUT on, `sgpio_display_init`), 0x100057D2
`device_set_streaming_off` (`SRC/device.c:124`; despite the name it STARTS the stream: `sgpio_pin_setup`, MCLK from
the audio PLL, then ARESET_N high) and 0x10005816 `device_mode2_enter` (`SRC/device.c:106`, standby: ARESET_N low,
MCLK back to the IRC, SGPIO stop).

## 2. Straps

### 2.1 Board model and revision (`peripherals_init`, FW 0x10004D00; `SRC/periph_init.c:50-270`)

How the firmware reads them (FW 0x10004D00-0x10004D5E):
1. SCU P6_5 = 0x40 and P6_9 = 0x40 (GPIO3[4] / GPIO3[5], input, **internal pull-up**), DIR3 bits 4 / 5 cleared.
2. `code = GPIO3[5] (P6_9) | GPIO3[4] (P6_5) << 1`, each read as 0 / 1.
3. code 3 -> model 0x129 = **297**; code 1 -> 0x2CA = **714**; code 0 -> model 0; code 2 -> the probe: P1_0
   (GPIO0[4]) driven high as output (SCU 0x10), P2_9 (GPIO1[10]) read with pull-down (SCU 0x58); P1_0 driven low,
   P2_9 read again; "followed high then low" -> 0x25B = **603**, else 714 (FW 0x10004D62-0x10004DC8). Both pins are
   put back to 0x40 afterwards.
4. Revision, per model (each strap read with pull-up 0x40, then left with pull-down 0x58):
   - 297: P1_10, P1_9, P1_8, P1_7 (GPIO1[3..0]) -> bits 3..0 (FW 0x10004E00).
   - 368: P6_3, P6_2, P6_1 (GPIO3[2..0]) -> `(~bits & 7) + 5` (FW 0x10004E86). (368 is never produced by step 3.)
   - 603 / 714: P6_4 (GPIO3[3]) -> bit 2, P6_1 (GPIO3[0]) -> bit 1, P6_11 (GPIO3[7]) -> bit 0 (FW 0x10004EF6).
   The record (revision, model, OTP words 0x40045000-0x4004500C) is kept at 0x1000C284 and returned to the host by
   the firmware-info command (selector 16, `SRC/rpc_cmds.c:1950`).

What D gives (`D/decisions/nets.yaml`, all **direct ties**, no resistors):

| Strap | Ball | Firmware reads it as | D's PCB | Level read |
|---|---|---|---|---|
| P6_5 = GPIO3[4] | F9 | model bit 1 (pull-up during the read) | GND | 0 |
| P6_9 = GPIO3[5] | F8 | model bit 0 (pull-up) | **VDD** | 1 |
| P6_4 = GPIO3[3] | F6 | 714 revision bit 2 | **VDD** | 1 |
| P6_1 = GPIO3[0] | G5 | 714 revision bit 1 | GND | 0 |
| P6_11 = GPIO3[7] | C9 | 714 revision bit 0 | GND | 0 |
| P1_0 = GPIO0[4] / P2_9 = GPIO1[10] | H1 / B10 | 603 probe (only when code = 2) | joined to each other only (`Net-(U2G-P1_0)`) | not read on D |

**Result: code = 1 -> D is model 714 (0x2CA), revision 4.** The 603 probe is not run on D (it needs code 2), so
D's P2_9 - P1_0 joint plays no part in this firmware. `app_init` then takes the 714 arm: `usb_set_state(0xF1)`
(`TARGET_PLATFORM_MFI_IDLE`, the MFi platform; D does carry the MFi chip U6) and returns 4 (FW 0x10006710-0x1000674E,
`SRC/app_init.c:307-320`). Every other model switch in the image (FW 0x1000562C, 0x10005694, 0x100056F8) treats
603 / 714 / 1603 the same.

Check against the silk: D's silk "PCB5070 REV8" carries neither the model nor the revision number, so it cannot
confirm them. Cross-check with the family: board C, which `S304_full_27+D.yaml` calls the complete version of this
pair, has silk "PN 714 Rev D" (`C/README.md:79`), and C's straps give the same model (F8 open = 1 with pull-up,
F9 GND = 0 -> code 1 -> 714; revision F6 / G5 / C9 all GND = 0). B's silk "PN 297" matches B's straps (F8, F9 open
-> code 3 -> 297). So the model straps agree with the silk across the family, and D is a "714" board like C.
D's revision code 4 versus "REV8": the firmware's 714 revision field is 3 bits (0-7) and so cannot hold 8; the
two numbers are evidently different things (strap revision vs PCB artwork revision). Not a conflict; noted as a
question.

Side note (no function lost): after reading, the firmware leaves P6_5 / P6_9 with pull-up (0x40) and P6_4 / P6_1 /
P6_11 with pull-down (0x58). On D two of these fight a direct tie: P6_5 (pull-up on, tied to GND) and P6_4 (pull-down
on, tied to VDD), each a few tens of uA of static current through the on-chip pull. The levels do not change.
Verdict for all five straps: **AGREE** (the PCB gives a defined level on each strap the firmware reads; D gets
model 714, revision 4).

The other models' strap pins (OTHER-MODEL for D): P1_10 / P1_9 / P1_8 / P1_7 as revision inputs (297 only; on D
P1_10 is BUCK_MODE, P1_9 is ARESET_N, P1_8 / P1_7 open), P6_3 / P6_2 (368 only; P6_3 is not bonded on TFBGA100, P6_2
is RW on D), P1_0 / P2_9 as the 603 probe.

### 2.2 LPC4330 boot pins (datasheet Tables 4 / 5)

| Pin | Ball | D's PCB | Level at reset (all have the reset pull-up, Table 3 "N; PU") |
|---|---|---|---|
| P2_9 (BOOT3) | B10 | joined only to P1_0 (H1), also pulled up | HIGH |
| P2_8 (BOOT2) | C6 | VDD | HIGH |
| P1_2 (BOOT1) | K1 | `MOSI` -> J3.22 -> S304_full_27 P3.4, which has no copper | HIGH (floating + pull-up) |
| P1_1 (BOOT0) | K2 | R2 100R -> `MISO` -> J3.12 -> P3.14, no copper | HIGH (floating + pull-up) |
| P2_7 (ISP) | C10 | VDD | HIGH = no ISP |

HHHH is not a row of Table 5 (P2_9 HIGH exists only as USART3 with the other three LOW), so the pins cannot select
the boot source: it must come from the OTP BOOT_SRC bits (Table 4). The firmware side confirms which: the bootloader
is linked and runs at 0x14000000, the SPIFI XIP window (`BLA` header, ORG 0x14000000), and its first act is to set
the SPIFI pins P3_3-P3_8 (`BLA` `boot_main`, the stores after "PUSH.W {R4-R11,LR}"; `s-f/targets/nano_300_bootloader/src/boot_main.c:445-450`).
So the part boots from **SPIFI = OTP BOOT_SRC 0010**, which needs the flash U5 on P3_3-P3_8: D has it. Verdict:
**AGREE** (boot source SPIFI; the boot pins are don't-care with OTP programmed). The application never touches
P2_7 / P2_8 / P1_1 / P1_2; it touches P2_9 / P1_0 only in the 603 probe (not run on D).

Risk note for the user (not a conflict): with a blank OTP the pins would read HHHH (undefined mode). On D the sensor
board cannot change that, because P3.4 / P3.14 have no copper on S304_full_27.

### 2.3 Sensor / module detection through the connector

The firmware has no sensor-presence or sensor-ID read on any pin: no pin is read except the straps of 2.1 (all on
D itself). The only "module detection" is the 603 probe (P1_0 drives, P2_9 reads), which tells two boards apart by
a P1_0 - P2_9 joint on the board; it is not run on D. No pin of J3 is read for detection. Verdict: nothing to
compare (the sensor board's own identity reaches the host through the image stream / calibration data, not pins).

## 3. Sensor interface: J3 pin by pin into S304_full_27

### 3.1 How the firmware runs the sensor bus (FW, all LIVE on D)

- **Data DATA0-7 = SGPIO0-7**, 8-bit parallel capture (`sgpio_display_init` FW 0x100059D0: SGPIO_MUX_CFG
  `0x65` = clock from pin SGPIO10, qualifier from pin SGPIO8; SLICE_MUX_CFG `0x1C4` = external clock, rising edge,
  8-bit parallel, qualifier inverted). Pins set by `sgpio_pin_setup` (FW 0x10005C94): P0_0 / P0_1 = 0x53 (function 3
  SGPIO0 / 1), P1_15 / P1_16 = 0x52 (function 2 SGPIO2 / 3), P2_0 / P2_1 / P2_2 / P2_6 = 0x50 (function 0 SGPIO4-7),
  all without pulls, input buffer on.
- **The data bus is bidirectional.** OUT_MUX_CFG0-7 = 0x0B (8-bit parallel output) with the output enable taken from
  `GPIO_OENREG`: PIN_INT3 (RW falling) sets OENREG |= 0xFF and loads a line of the 344-byte calibration record into
  the slices (FW 0x100052E8, the stores after `ORR.W R3, R3, #0xFF` and `ORR.W R7, R7, #0xFF`); PIN_INT2 (RW rising)
  clears OENREG bits 0-7 = tri-state (`SRC/isr.c:315-325`). So the MCU writes a line of data to the sensor while RW
  is low and reads pixels while RW is high; RW itself is an input (driven by the sensor).
- **PCLK = SGPIO10** (P1_14 = 0x56, function 6), the capture clock. **FRAME** feeds three balls: P1_12 = 0x56
  (SGPIO8, the capture qualifier), P1_5 = 0x40 (GPIO1[8], PINTSEL0 int 0 = 0x28, **rising** edge, PIN_INT0 "per-row
  capture") and P1_11 = 0x40 (GPIO1[4], int 1 = 0x24, **falling** edge, PIN_INT1 "frame sync"). **RW** feeds three
  balls: P1_20 = 0x40 (GPIO0[15], int 2 = 0x0F, **rising**, PIN_INT2), P6_2 = 0x40 (GPIO3[1], int 3 = 0x61,
  **falling**, PIN_INT3) and P1_13, which the firmware only parks (0x58, input with pull-down). This explains the
  PCB's joins: one interrupt per edge needs one ball per edge, so the PCB ties two (FRAME also the SGPIO qualifier)
  balls to each control line.
- **Parking** (`sgpio_pin_config` FW 0x100058D4, called by `sgpio_display_init` and the SGPIO stop): P1_12 / P1_14 /
  P1_13 / P0_0 / P0_1 / P1_15 / P1_16 / P1_5 / P1_20 / P6_2 = 0x58 (GPIO input, pull-down), P2_0 / P2_1 / P2_2 / P2_6 =
  0x5C (function 4 GPIO5[x] input, pull-down), all GPIO directions cleared, pin interrupts 0-3 disabled. P1_11 is
  NOT re-written there (its direction is cleared, its SCU stays 0x40 = pull-up), so while parked the FRAME net has
  two pull-downs (P1_5, P1_12) against one pull-up (P1_11); while streaming RW has two pull-ups (P1_20, P6_2) against
  one pull-down (P1_13). Harmless (on-chip pulls only, the sensor drives both lines), but the levels of an undriven
  FRAME / RW are only defined by this pull mix. Faithful to the image (`SRC/gpio.c:531-535` likewise).
- **MCLK** = CLK0 = 0xD1 (function 1 CLKOUT, no pull, input buffer on, filter off; `sgpio_clock_enable` FW
  0x10005850). The same function sets BASE_OUT_CLK to the IRC with its power-down bit SET (FW 0x10008774: 4th
  argument -> bit 0 of the base register), so MCLK is stopped in mode 1 and in standby; it runs only while
  streaming, from the audio PLL (`clk_setup_sgpio_48mhz` FW 0x10005874: BASE_OUT_CLK source 8, power-down clear).
- **ARESET_N** = P1_9 = GPIO1[2], SCU 0x10 + DIR1 bit 2 = push-pull output (`scu_display_pins_init` 714 arm, FW
  0x1000576E). Driven by `gpio_display_enable_set(x)` as `!x` (FW 0x1000567C): `device_mode1_enter` and standby call it
  with 1 (pin LOW = sensor held in reset), the stream start with 0 (pin HIGH = reset released). Before
  `device_mode1_enter` runs, P1_9 is in its reset state (input, pull-up), so the line idles high.
- **FPA_EN** = P2_10 = GPIO0[14], SCU 0x10 + DIR0 bit 14 = output (FW 0x10005784-0x10005792), driven HIGH once by
  `gpio_power_reset_set(1)` in `device_mode1_enter`, followed by a 200-tick wait (FW 0x100056DE); never driven low.
- **Never touched by this firmware**: P1_6 (K4), P2_13 (A10), P1_4 (J2), P3_0 (A8), P1_3 (J1), P1_2 (K1), P1_1 (K2).
  No SSP block is used at all (no SSP0 / SSP1 register access in FW).

### 3.2 The table (J3 = D's connector; P3 = S304_full_27's; mate: P3 even n <-> J3 26 - n, odd n <-> J3 24 - n)

| ball | port pin / GPIO | firmware: SCU + mode, role, dir, name(s), status | PCB D: net, path, far end on S304_full_27 | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| G2 | P0_0 / GPIO0[0] | 0x53 SGPIO0 (parked 0x58); data bit 0, bidir; "SGPIO data pin" (`SRC/gpio.c:666`); LIVE | `Net-(U2E-P0_0)` -> L2 8-1 -> `DATA0` J3.15 -> P3.9 -> L2 -> die land 12 `CAM_DATA0` | AGREE | CAM_DATA0 (D's connector net stays `DATA0`, rule R2) | order checked bit by bit |
| G1 | P0_1 / GPIO0[1] | 0x53 SGPIO1; data bit 1; LIVE | L2 7-2 -> `DATA1` J3.13 -> P3.11 -> land 11 | AGREE | CAM_DATA1 | |
| K8 | P1_15 / GPIO0[2] | 0x52 SGPIO2; data bit 2; LIVE | L2 6-3 -> `DATA2` J3.11 -> P3.13 -> land 10 | AGREE | CAM_DATA2 | |
| H9 | P1_16 / GPIO0[3] | 0x52 SGPIO3; data bit 3; LIVE | L2 5-4 -> `DATA3` J3.9 -> P3.15 -> land 9 | AGREE | CAM_DATA3 | |
| G10 | P2_0 / GPIO5[0] | 0x50 SGPIO4 (parked 0x5C); data bit 4; LIVE | L5 5-4 -> `DATA4` J3.7 -> P3.17 -> L3 -> land 8 | AGREE | CAM_DATA4 | |
| G7 | P2_1 / GPIO5[1] | 0x50 SGPIO5; data bit 5; LIVE | L5 6-3 -> `DATA5` J3.5 -> P3.19 -> land 7 | AGREE | CAM_DATA5 | |
| F5 | P2_2 / GPIO5[2] | 0x50 SGPIO6; data bit 6; LIVE. (Model 297 would drive GPIO5[2] as its "display enable": OTHER-MODEL) | L5 7-2 -> `DATA6` J3.3 -> P3.21 -> land 6 | AGREE | CAM_DATA6 | |
| G9 | P2_6 / GPIO5[6] | 0x50 SGPIO7; data bit 7; LIVE | L5 8-1 -> `DATA7` J3.1 -> P3.23 -> land 5 | AGREE | CAM_DATA7 | |
| J8 | P1_14 / GPIO1[7] | 0x56 SGPIO10 = capture clock (rising edge), input; LIVE | `PCLK` J3.23 -> P3.1 -> L1 -> land 16 `CAM_PCLK` | AGREE | CAM_PCLK | |
| K7 | P1_12 / GPIO1[5] | 0x56 SGPIO8 = capture qualifier (inverted), input; LIVE | `FRAME` J3.19 (with J4, J7) -> P3.5 -> L1 -> land 14 `CAM_FRAME` | AGREE | CAM_FRAME | |
| J4 | P1_5 / GPIO1[8] | 0x40 input + PIN_INT0 rising ("per-row capture", `SRC/isr.c:262`); LIVE | `FRAME` (same net) | AGREE | CAM_FRAME | |
| J7 | P1_11 / GPIO1[4] | 0x40 input + PIN_INT1 falling ("frame-sync edge", `SRC/isr.c:176`); LIVE | `FRAME` (same net) | AGREE | CAM_FRAME | stays pulled up while parked (3.1) |
| K10 | P1_20 / GPIO0[15] | 0x40 input + PIN_INT2 rising: tri-state DATA0-7 ("end-of-row"); LIVE | `RW` J3.21 (with H8, J9) -> P3.3 -> L1 -> land 15 `CAM_RW` | AGREE | CAM_RW | |
| J9 | P6_2 / GPIO3[1] | 0x40 input + PIN_INT3 falling: drive DATA0-7 with a calibration line; LIVE | `RW` (same net) | AGREE | CAM_RW | |
| H8 | P1_13 / GPIO1[6] | only parked: 0x58 input with pull-down; LIVE (park only) | `RW` (same net) | AGREE | CAM_RW | a passive third ball; its pull-down opposes the two pull-ups while streaming |
| K3 | CLK0 | 0xD1 CLKOUT (BASE_OUT_CLK), output; `sgpio_clock_enable` "SGPIO clock-out pin" (`SRC/gpio.c:212`); LIVE | `Net-(U2E-CLK0)` -> R4 100R -> `MCLK` J3.18 -> P3.8 -> R1 51R -> land 17 `CAM_MCLK` | NAME | CAM_MCLK (C: `cam_mclk_enable`) | not an SGPIO clock: the sensor's master clock |
| J5 | P1_9 / GPIO1[2] | 0x10 output; `gpio_display_enable_set` "display enable (active-low)" (`SRC/gpio.c:233-259`), `scu_display_pins_init` (`SRC/gpio.c:453-497`); 1 = pin low; LIVE (714 arm) | `ARESET_N` J3.10 (with K4) -> P3.16 -> L1 -> land 13 `CAM_ARESET_N` | NAME | CAM_ARESET_N (C: `cam_reset_assert(int on)`) | the "display enable" IS the sensor reset: enable = 1 holds the sensor in reset |
| K4 | P1_6 / GPIO1[9] | never touched (reset state: input buffer off, pull-up) | `ARESET_N` (same net) | PCB-ONLY | CAM_ARESET_N | passive; its reset pull-up opposes P1_9 driving low (a few tens of uA) |
| E8 | P2_10 / GPIO0[14] | 0x10 output, driven high once + 200 ticks; `gpio_power_reset_set` "power/reset GPIO" (`SRC/gpio.c:261-339`); LIVE (714 arm) | **no net** (free land); J3.14 no net; P3.12 `FPA_EN` no copper (S304_full_27 has no LDO) | CODE-ONLY | FPA_EN (C: `fpa_en_set`) | harmless: on A this ball reaches J3.14 = FPA_EN, the sensor LDO enable of S304_full / S206; on this pair the sensor runs from +2V8 (J3.4) always |
| A10 | P2_13 / GPIO1[13] | never touched | `SCT_NSS` J3.16 (with J2) -> P3.10, no copper | PCB-ONLY | CAM_SCT_NSS | dead at both ends on this pair (the SPI of the 206 die) |
| J2 | P1_4 / GPIO0[11] | never touched | `SCT_NSS` (same net) | PCB-ONLY | CAM_SCT_NSS | |
| A8 | P3_0 (SSP0_SCK func 4) | never touched | `SCLK` J3.20 (with J1) -> P3.6, no copper | PCB-ONLY | CAM_SCLK | |
| J1 | P1_3 / GPIO0[10] | never touched | `SCLK` (same net) | PCB-ONLY | CAM_SCLK | |
| K1 | P1_2 / GPIO0[9] (BOOT1) | never touched | `MOSI` J3.22 -> P3.4, no copper | PCB-ONLY | CAM_MOSI | boot pin, floats high (2.2) |
| K2 | P1_1 / GPIO0[8] (BOOT0) | never touched | `Net-(U2E-P1_1/BOOT0)` -> R2 100R -> `MISO` J3.12 -> P3.14, no copper | PCB-ONLY | CAM_MISO | boot pin, floats high (2.2) |

Power and ground through J3 (no ball): J3.4 `+2V8` (D's U1 LP5907 OUT) -> P3.22 -> R2 (10R x 4) -> the die rails
`CAM_VCC21/19/2`; J3.2 / J3.17 / J3.24 GND <-> P3.24 / P3.7 / P3.2. The firmware has no control over the sensor
supply on this pair (FPA_EN goes nowhere, see E8).

Section result: 15 AGREE, 2 NAME (MCLK, ARESET_N), 1 CODE-ONLY (FPA_EN / E8), 7 PCB-ONLY (K4 and the six SSP-line
balls). No conflict: every firmware output on the bus (MCLK, ARESET_N, the data bus while RW is low) has a matching
input on the sensor side, every firmware input (PCLK, FRAME, RW, data while RW is high) is driven by the sensor, and
the data bit order matches SGPIO0-7 -> DATA0-7 -> die lands 12..5.

## 4. Shutter (FLAG+ / FLAG-)

Firmware: `sensor_gpio_control(sel)` (FW 0x10004BF0, `SRC/gpio.c:394-451`; LIVE: called from `set_device_mode`,
`usb_stream_handler`, `fsm_poll_sensor`, `fsm_enter_mode2_b`, `fsm_enter_mode3`; skipped only when the IP mode is 4).
It drives two complementary pin PAIRS from one per-selector record (`g_sensor_config.clamp[sel]`, fields "high" bits
5:3 and "low" bits 2:0; 4 = release that pair = both inputs, other values = drive strength EHD):
- pair 1: P2_3 = GPIO5[3] and P2_4 = GPIO5[4], SCU `(high << 8) | 0x14` (function 4 GPIO, no pull, no input buffer,
  EHD = drive strength);
- pair 2: P1_17 = GPIO0[12] (SCU `(low << 8) | 0x10`, function 0) and P2_5 = GPIO5[5] (`(low << 8) | 0x14`).
For sel 0 / 1: P2_3 = P1_17 = (mode == 0), P2_4 = P2_5 = (mode != 0); for sel 2 / 3 the opposite (`mode` =
`g_sensor_config.mode_a`, the shutter polarity). So P2_3 and P1_17 ALWAYS get the same level, and so do P2_4 and P2_5.

| ball | port pin / GPIO | firmware | PCB D | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| D8 | P2_3 / GPIO5[3] | pair 1, high-drive output (or released); LIVE | `FLAG+` direct -> J3.6 -> P3.20 -> TH2 (shutter +) | NAME | FLAG+ | |
| H10 | P1_17 / GPIO0[12] | pair 2, same level as P2_3; LIVE | `Net-(U2F-P1_17)` -> R8 100R -> `FLAG+` | NAME | FLAG+ (ball side `P1_17`, rule R4) | current-limited path |
| D9 | P2_4 / GPIO5[4] | pair 1, complement of P2_3; LIVE | `FLAG-` direct -> J3.8 -> P3.18 -> TH1 (shutter -) | NAME | FLAG- | |
| D10 | P2_5 / GPIO5[5] | pair 2, same level as P2_4; LIVE | `Net-(U2F-P2_5)` -> R9 100R -> `FLAG-` | NAME | FLAG- (ball side `P2_5`) | |

C3 100 nF sits across FLAG+ / FLAG-. Function: AGREE (direction, pairing and polarity all fit the PCB: the two
balls on one net are never driven against each other). Verdict NAME, because the C describes it otherwise: the
function is called `sensor_gpio_control`, and its comment (`SRC/gpio.c:372-393`) reads the two pairs as "two coils
of a two-phase actuator". On this PCB both pairs drive the SAME single coil (TH1 / TH2 on the sensor board): pair 1
directly at high drive, pair 2 through R8 / R9 100R. The selector's "strokes" (0 / 2) and "holds" (1 / 3) are then
most simply read as full-current drive (direct pins) and limited-current hold (the 100R pins), chosen per record.
Proposed: C name `shutter_drive`, fields `direct` / `via_100r` instead of `high` / `low`; pins named FLAG+ / FLAG-
as on the PCB.

## 5. SPIFI flash

The bootloader sets the six SPIFI pins before its own SPIFI driver starts (`BLA` `boot_main`, the six stores
`STR.W R2/R1, [R3,#(SCU_SFSP3_x ...)]` right after its PUSH; `s-f/targets/nano_300_bootloader/src/boot_main.c:445-450`);
the application never re-writes them (no SFSP3_x store in FW) and runs the SPIFI controller at 0x40003000 through
spifilib (FW 0x10006F50 and the spifilib functions). All LIVE.

| ball | port pin | firmware (bootloader SCU value, role) | PCB D | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| A7 | P3_3 | 0xD3: function 3 SPIFI_SCK, pull-up off, input buffer on (SCK feedback), filter off; output | `/MCU/SPIFI_SCK` -> U5.6 CLK | AGREE | SPIFI_SCK | |
| B8 | P3_4 | 0xF3: function 3 SPIFI_SIO3, as above + fast slew (EHS); bidir | `/MCU/SPIFI_SIO3` -> U5.7 /HOLD (IO3) | AGREE | SPIFI_SIO3 | |
| B7 | P3_5 | 0xD3: SPIFI_SIO2; bidir | `/MCU/SPIFI_SIO2` -> U5.3 /WP (IO2) | AGREE | SPIFI_SIO2 | |
| C7 | P3_6 | 0xD3: SPIFI_MISO (IO1); bidir | `/MCU/SPIFI_MISO` -> U5.2 DO (IO1) | AGREE | SPIFI_MISO | |
| D7 | P3_7 | 0xD3: SPIFI_MOSI (IO0); bidir | `/MCU/SPIFI_MOSI` -> U5.5 DI (IO0) | AGREE | SPIFI_MOSI | |
| E7 | P3_8 | 0x13: SPIFI_CS, pull-up off, no input buffer; output | `/MCU/SPIFI_CS` -> U5.1 /CS | AGREE | SPIFI_CS | no external pull-up on /CS (none needed once the bootloader drives it) |

The flash is the boot device (OTP BOOT_SRC = SPIFI, 2.2); the application image and its calibration pages live in
it (0x14130000-0x142EFFFF used by `app_init`, `SRC/app_init.c:219-248`), inside 4 MB. Device check in section 9.

## 6. USB0

USB0 has dedicated pins (no SCU setting). The firmware runs the ROM USB device stack (`usbd_rom`) on USB0 and reads
PORTSC1 to choose 512- or 64-byte packets (FW 0x100041E4: `UBFX R3, R3, #0x1A, #2; CMP R3, #2` = high speed);
it never reads OTGSC (no ID / A-B detection) and never touches USB1 or `SFSUSB`. All LIVE.

| ball | pin | firmware | PCB D | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| E1 | USB0_DP | USB device D+ (ROM stack) | `/USB/USB0_DP` <- U3 (ECMF02) 6 <- 3 `USB_DP_SW` <- U7 (FSUSB42) HSD2 <- `USB_DP_CONN` <- P1.A6 | AGREE | USB0_DP | the switch U7 has SEL on VBUS, /OE on GND: no firmware control |
| E2 | USB0_DM | USB device D- | `/USB/USB0_DM` <- U3 7 <- 2 `USB_DM_SW` <- U7 <- `USB_DM_CONN` <- P1.A7 | AGREE | USB0_DM | |
| E3 | USB0_VBUS | VBUS sense (ROM stack) | `VBUS` (USB-C VBUS, 5 V tolerant pin) | AGREE | VBUS | |
| F1 | USB0_ID | not used (device only) | open (no ID on USB-C) | - (neither uses it) | USB0_ID | both sides unused |
| F3 | USB0_RREF | PHY reference | R22 12k 1 % to GND | AGREE | USB0_RREF | |
| D1 / D2, D3 / F2 | USB0 PHY supply / ground | PHY | `USB0_VDDA3V3` (FB4 from +2V8), `USB0_VSSA` (FB5 to GND) | (supply, not counted) | as PCB | PHY supply at 2.8 V, below the datasheet's 3.0-3.6 V (sy1 note 3); the firmware still expects high speed |
| E9 / E10 | USB1_DP / DM | not used | open | - (neither uses it) | - | both unused |

## 7. I2C0 and the MFi authentication chip U6

| ball | pin | firmware | PCB D | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| D6 | I2C0_SCL | `SFSI2C0` = 0x808 (both receivers on, 50 ns glitch filters on, standard / fast drive) in `i2c_init` FW 0x1000225C; I2C0 at 400 kHz (0x61A80), master, slave 7-bit **0x10**; LIVE (app_init and the comm FSM) | `I2C0_SCL` -> U6.A1 SCL, R6 2.2k to +2V8 | AGREE | I2C0_SCL | |
| E6 | I2C0_SDA | as above | `I2C0_SDA` -> U6.B1 SDA, R7 2.2k to +2V8 | AGREE | I2C0_SDA | the dedicated I2C0 pads are open-drain and tolerate the 2.8 V pull-up above VDDIO 2.28 V |
| G4 | P1_7 / GPIO1[0] | `sensor_reset_pulse` FW 0x10002208 (`SRC/i2c.c:188-210`, "reset pin for the Apple MFI APN337S3959"): SCU 0x10 output, high 10 ms then LOW (called with 0 by `i2c_init`); `i2c_deinit` FW 0x100022F8 sets SCU 0 + input; LIVE | **no net** (U6 MFI343S00176, WLCSP-4: SCL / SDA / VCC / GND only, no reset ball) | CODE-ONLY | CP_RST (family name, board C) | harmless: driving an open ball. On C this ball is `CP_RST` to the MFI337's RST pin |

What the firmware does on the bus: after the reset pulse it reads 8 bytes from register 0x00 (device version,
firmware version, protocol major / minor, device ID) and 2 bytes from register 0x30 (certificate length), FW
0x100022A0 and 0x100022C2 (SFSI2C0 store at 0x10002280); if the first read fails while the platform is 0xF1 (D's), it falls back to state 0xF0
(plain USB). The address 0x10 is the MFi coprocessor's address (the 2.0C with RST low, and the 3.0 parts). D's
U6 is powered from +2V8 (C5 100 nF), the same rail as its pull-ups. Device check in section 9.

## 8. Buck MODE, clock, debug, tie-offs and every other ball

| ball | port pin / GPIO | firmware | PCB D | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| H6 | P1_10 / GPIO1[3] | `gpio_p1_10_set(force_pwm)` FW 0x10000590 (`SRC/gpio.c:194-210`, comment "MODE pin for the TI TPS62590DRV"): SCU 0x10 + DIR1 bit 3 = output; 1 in the full-power mode, 0 in the other power modes (`set_power_mode`, `SRC/clocks.c:1021-1081`); LIVE. (Model 297 would read it as a revision strap: OTHER-MODEL) | `BUCK_MODE` -> U4.2 MODE, R1 237k to GND | AGREE | BUCK_MODE (C: `buck_mode_set`) | R1 holds MODE low (power save) until the firmware drives it |
| B1 / C1 | XTAL1 / XTAL2 | crystal oscillator, `OscRateIn` = 0x16E3600 = **24 MHz** (FW data 0x10009ABC), HF mode set because > 20 MHz (FW 0x10008428) | X1 24 MHz (XRCGB24M000F0L00R0), C20 / C21 18 pF | AGREE | XTAL1 / XTAL2 | |
| C3 | RTC_ALARM | CREG0 ALARMCTRL = 11 = pin inactive (`app_init`, FW 0x100065DC-0x100065E4) | open | AGREE | - | both unused |
| A5 / B5, C5, A4 | RTCX1 / RTCX2, VBAT, WAKEUP0 | not used (CREG0 32 kHz bits untouched) | A5 GND, B5 open, C5 open, A4 GND | - (tie-off / unused, not counted) | - | RTC and wake-up unused on both sides |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | not used by firmware | J1 pads 1-5, R3 10k pull-ups on TCK / TMS / RESET / DBGEN, C19 on RESET (B4 TRST open: neither uses it) | PCB-ONLY | as PCB (`TCK_SWCLK`, ...) | debug / reset hardware, nothing for the firmware to do |
| B10 / H1 | P2_9 (BOOT3) / P1_0 | only the 603 probe (OTHER-MODEL, 2.1) | joined to each other only (`Net-(U2G-P1_0)`, sy1 calls it `P2_9_P1_0`) | PCB-ONLY on D | P2_9_P1_0 | the joint is the 603 marker; it does nothing on a 714 board |
| F6, F8, F9, G5, C9 | P6_4, P6_9, P6_5, P6_1, P6_11 | the model / revision straps (2.1); LIVE | VDD, VDD, GND, GND, GND | AGREE | see 10 | D = model 714, revision 4 |
| H7 | P6_0 | not used (no GPIO function on P6_0) | GND | tie-off (not counted) | - | tie-off. Answers the README step-4 question "F6 / F8 / F9 / H7 ... a board-ID strap?": F6, F8, F9 are read as straps, H7 is not |
| C6, C10 | P2_8 (BOOT2), P2_7 (ISP) | not touched | VDD, VDD | AGREE (boot, 2.2) | BOOT2 / ISP | |
| A1, A2, A3, B3, K6 | ADC0_1, ADC0_0/DAC, ADC0_3, ADC0_2, CLK2 | not used (no ADC, no CLK2 write) | GND | tie-off (not counted) | - | tie-offs; sy1's note on CLK2 resetting as an output stands (the firmware never changes SFSCLK_2) |
| A9, B9, F7, G6, H4, H5, J10, K9 | P2_11, P2_12, P3_1, P3_2, PF_4, P1_8, P1_18, P1_19 | not touched (P1_8 only as a 297 revision strap: OTHER-MODEL) | open | - (neither uses it) | - | unused on both sides |

Firmware pin writes to pins that are not bonded on TFBGA100 (all OTHER-MODEL, the 368 arms): P9_3 / GPIO4[15]
and P7_7 / GPIO3[15] (`scu_display_pins_init`, `gpio_display_enable_set`, `gpio_power_reset_set`), P6_3 (368
revision strap). Model 368 is never produced by `peripherals_init`, so these are effectively UNREACHED.

Also seen, not a pin: `app_init` sets CREG0 BODLVL1 = BODLVL2 = 0 (FW 0x100065C8-0x100065CE), the lowest brown-out levels
(reset 1.70 V); with D's VDD at 2.28 V a higher reset level (3 = 2.00 V) would still pass, so this is consistent.

## 9. Devices the firmware talks to vs the parts on D

| Device | Firmware expects | Board D has | Verdict |
|---|---|---|---|
| SPI NOR flash (U5) | spifilib device record "W25Q32FV": JEDEC **EF 40 16**, 64 blocks x 64 KB = **4 MB**, in BOTH images (application record at FW 0x10009E58, bootloader record at 0x14003100); the image's calibration pages reach 0x142EFFFF; the factory full-flash dump is 4,194,304 bytes | W25Q32JVZPIQ: JEDEC EF 40 16 (`datasheets/W25Q32JV/W25Q32JV_RevI_20210504.pdf`, ID table: "W25Q32JV-IQ/JQ ... 4016h"), 32 Mbit = 4 MB | AGREE (the JV-IQ answers the FV's ID, so spifilib picks the FV record) |
| Crystal (X1) | `OscRateIn` 24 MHz | XRCGB24M000F0L00R0, 24 MHz | AGREE |
| Buck (U4) MODE | TPS62590 MODE: 1 = forced PWM, 0 = power save (comment `SRC/gpio.c:194-196`) | TPS62590DRVR, MODE on P1_10 with R1 237k pull-down | AGREE |
| MFi coprocessor (U6) | I2C0, 7-bit address 0x10, 400 kHz; reads registers 0x00 (8 bytes) and 0x30 (2 bytes); the C names the part "APN337S3959" (the 2.0C). `cmd_GetFirmwareInfo` (FW 0x10003440, raw in IDA, byte-identical to `SRC/rpc_cmds.c:1897-1914`) sets `i2c_present` ONLY if the Device ID word (registers 4-7) equals 0x00020000, i.e. bytes 00 00 02 00 = CP 2.0C, AND the protocol major (register 2) is 2: in the image `LDR.W R2, [R8,#4]` / `CMP.W R2, #0x20000` at FW 0x100035A8 (found in the raw bytes `d8f80420 ... b2f5003f`) | **MFI343S00176** (the user's `parts D.txt`: WLCSP-4, SCL / SDA / Vcc / GND), a later-generation (3.0) coprocessor; board C carries the 2.0C MFI337S3959 | QUESTION (no pin conflict: address 0x10 and the register reads fit both generations). A 3.0 part is expected to report a different Device ID / major version (no MFI343 datasheet on disk to confirm), in which case this firmware reports `i2c_present = 0` on D |
| Sensor | no ID read over any pin: the sensor (23-land die on S304_full_27) is driven over the parallel bus only (sections 3.1 / 3.2); the firmware's "model" is D's own straps | S304_full_27 | nothing to compare |

## 10. Naming: one shared name per function

The PCB names on D follow the family rules (`schematic/reviews/naming_nets.md` R1-R8: connector nets carry the
connector table's names, `CAM_` on the die side and on the complete boards, series-part nets after the end they
reach). The firmware names are the ones that disagree, mostly because the C was written for the Compact PRO and
calls the thermal sensor a "display". Proposals (rename nothing now; the C identifiers are the firmware team's):

| Function | PCB name (D) | Firmware name(s) | Proposed shared name |
|---|---|---|---|
| sensor master clock, CLK0 / CLKOUT | `MCLK` (J3.18), ball side `CLK0` (R4) | `sgpio_clock_enable` ("SGPIO clock-out pin", `SRC/gpio.c:212`), `sgpio_clock_reenable` (it powers MCLK DOWN, `SRC/gpio.c:341`), `clk_setup_sgpio_48mhz` (its comment says BASE_PERIPH, the code sets BASE_OUT_CLK = 0x400500AC, `SRC/clocks.c:764`) | **CAM_MCLK**; C: `cam_mclk_enable` / `cam_mclk_stop` / `cam_mclk_start` |
| sensor reset, P1_9 (+ P1_6) | `ARESET_N` (J3.10) | `gpio_display_enable_set` ("display enable, active-low": enable = 1 drives LOW = reset asserted), `scu_display_pins_init` | **CAM_ARESET_N**; C: `cam_reset_assert(int on)`, `cam_ctrl_pins_init` |
| sensor-board LDO enable, P2_10 | none on D (on A: `FPA_EN`, J3.14) | `gpio_power_reset_set` ("power/reset GPIO") | **FPA_EN**; C: `fpa_en_set` |
| shutter coil drive, P2_3 + P1_17 / P2_4 + P2_5 | `FLAG+` / `FLAG-` (ball sides `P1_17`, `P2_5` behind R8 / R9) | `sensor_gpio_control`, `g_sensor_config.clamp[].high / .low`, "two coils" (`SRC/gpio.c:372-394`) | **FLAG+ / FLAG-**; C: `shutter_drive`, fields `direct` / `via_100r` |
| buck mode, P1_10 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` | **BUCK_MODE**; C: `buck_mode_set` |
| MFi coprocessor reset, P1_7 | none on D (on C: `CP_RST`) | `sensor_reset_pulse` ("reset pin for the Apple MFI") | **CP_RST**; C: `cp_reset_pulse` |
| data bus SGPIO0-7 | `DATA0`..`DATA7` (J3), `CAM_DATA0-7` on the die | "SGPIO data/clock pins", `sgpio_display_init` / `sgpio_pin_setup` / `sgpio_pin_config`, `g_sgpio_display_config` | **CAM_DATA0..7**; C: `cam_bus_init` / `cam_bus_start` / `cam_bus_park` |
| pixel clock SGPIO10 | `PCLK` | "SGPIO clock" (none per pin) | **CAM_PCLK** |
| frame line: SGPIO8 qualifier + PIN_INT0 (rise) + PIN_INT1 (fall) | `FRAME` | "frame-sync/control pins", PIN_INT0 "per-row capture", PIN_INT1 "frame-sync edge" | **CAM_FRAME** (`CAM_FRAME_RISE` / `_FALL` for the two interrupts) |
| bus-direction line: PIN_INT2 (rise, tri-state) + PIN_INT3 (fall, drive) | `RW` | PIN_INT2 "end-of-row", PIN_INT3 "refill" | **CAM_RW** (`CAM_RW_RISE` / `_FALL`) |
| model / revision straps P6_5, P6_9 / P6_4, P6_1, P6_11 | none (direct ties to VDD / GND) | `strap_hi` / `strap_lo`, `rev603_b2..b0` (`SRC/periph_init.c:55-56`) | **BOARD_MODEL1 / BOARD_MODEL0**, **BOARD_REV2 / REV1 / REV0** (C names; on D's sheet a text note at the ties: "model 714, revision 4") |
| CCU clock gating table | - | `scu_pin_table`, `scu_pin_apply`, `scu_config_pin_group` | C: `ccu_branch_table`, `ccu_branch_gate`, `ccu_base_gate` (no SCU pins are touched) |

Also in the C comments: GPIO numbers are written like SCU pin names, which on this chip are different pins:
"P1_2" (`SRC/gpio.c:234`) means GPIO1[2] = ball J5 = **P1_9**; "P0_14" (`SRC/gpio.c:262`) = GPIO0[14] = **P2_10**;
"P5_2" = GPIO5[2] = **P2_2**; "P3_15" = GPIO3[15] = **P7_7**; "P4_15" = GPIO4[15] = **P9_3**. Proposal: write
`P1_9 (GPIO1[2])` everywhere. And `device_set_streaming_off` (`SRC/device.c:124`) STARTS the stream (`device_stream_start`).

## Where I am

All sections done (1-10 and the Summary at the top), 2026-12-10. Open leads: none for D; the two user questions are in the Summary. Scratch: `work/fw_pins/fwD/`
(`fw_periph.txt` = every pin access per function, `ds_funcs.txt` = Table 3 functions, `lpc_ds.txt` = datasheet text,
`w25q32jv.txt` = the flash datasheet text, `scan_asm.py` = the scanner).
