# Firmware vs PCB pin check: board A, firmwares mosaic_18hz_4_218_1_15 and mosaic_18hz_10_109_1_15 (agent fwA2)

Scope: board A (`pcb_faithful/A/`, the Mosaic processor board, record in the root `README.md`) and its four
sensor-board pairs (S206_full, S206_half, S304_full, S304_half through the board-to-board connector), against
the two newly onboarded firmwares `s-f/targets/mosaic_18hz_4_218_1_15` ("Mosaic 320x240 ... 4.218.1.15") and
`s-f/targets/mosaic_18hz_10_109_1_15` (file name "Mosaic 206x156 Flex Cable ... 10.109.1.15"). Their C is
partial (reconstruction in progress): the disassembly `base/<t>/firmware_to_be_reconstructed.asm` is the
truth, the C only gives names. Neither firmware has a bootloader target.

## Summary

- **Method**: both images disassembled again per function (the IDA `.asm` leaves `peripherals_init` and 91 other
  functions as raw bytes); every SCU / GPIO / PIN_INT / SSP / I2C / SGPIO access resolved; every routine that
  configures a pin is byte-identical (t1_sweep PASS) in both targets, so the C names describe them faithfully
  (`xflash_identify`, BLOCKED there, was read from the disassembly).
- **The two images use the pins identically**, except that 10.109.1.15 adds an SPI-flash driver on SSP0 through
  the connector (K1 MOSI, K2 MISO, A8 SCK, A10 = SCT_NSS as chip select, with ARESET_N held low): the half sensor
  boards' MX25L3233F, used as a backup of the SPIFI image. mosaic_18hz_10_9_1_31 has the same pin set as 10.109.1.15.
- **Straps**: the firmware reads P6_5 / P6_9 and a P1_0 -> P2_9 loop. Board A (F9 open, F8 GND, B10-H1 joined)
  reads **model 603, revision 0** (F6, G5, C9 GND): sensor reset on P1_9 (J5, ARESET_N), sensor power on P2_10
  (E8, FPA_EN), plain USB (no MFi - A has no MFi chip). The model codes are the boards' part numbers (B "PN 297",
  C "PN 714"); A is marked "PCB604", the firmware knows no 604 (Q1). Boot pins: P2_9 = P2_8 = HIGH is not in
  Table 5, so A relies on OTP BOOT_SRC (SPIFI), which the images assume; neither image has a bootloader target.
- **Sensor**: both drive the 320 x 240 (QVGA, 23-land) die of the S304 boards over the parallel bus (SGPIO0-7
  data, PCLK on SGPIO10, FRAME on SGPIO8 + PIN_INT0/1, RW on PIN_INT2/3), MCLK = CLK0 48 MHz. With S304_full
  (MCLK used) that is ~18 Hz; with S304_half the die runs from its own 24 MHz X1 (~9 FPS) and the firmware cannot
  tell. Neither image can take pictures from S206_full / S206_half (no SSP-slave capture). No strap or id line
  crosses the connector; only 10.109.1.15 notices a sensor board, by finding its flash (half boards).
- **Verdicts** (table rows): 4.218.1.15 AGREE 27, NAME 8, CODE-ONLY 2, PCB-ONLY 9, CONFLICT 0;
  10.109.1.15 AGREE 29 (+3 balls that agree only with the half boards), NAME 8, CODE-ONLY 2, PCB-ONLY 4,
  CONFLICT 3 balls (pairing-dependent).
- **Conflicts** (10.109.1.15 only; the same code is in 10.9.1.31):
  1. A + S304_full: A10 (P2_13, the flash CS) is driven HIGH into P3.10 = GND from every boot until reset.
  2. A + S206_full / S206_half: A10 (output HIGH), K1 (SSP0 MOSI output), A8 (SSP0 SCK output) are left driving
     against the 206 die's SPI outputs through R3 100R once the die runs.
- **CODE-ONLY**: the MFi probe at every boot (I2C0 D6 / E6 and the CP_RST pulse on G4 - all open on A).
  **PCB-ONLY**: K4 (P1_6) and J1 (P1_3) on ARESET_N / SCLK, USB0_ID, the debug pads; with 4.218.1.15 also the
  whole SPI group.
- **Names**: keep every PCB name; the code's "display enable" = `ARESET_N`, "power/reset" = `FPA_EN`, "SGPIO clock"
  = `MCLK`, `gpio_p1_10_set` = `BUCK_MODE`, "sensor reset pulse" = the MFi `CP_RST`, `sensor_gpio_control` = the
  shutter (one coil, a direct and a 100R pair) - section 10.
- **Questions for the user**: Q1 is there a board "603" (A says "PCB604")? A takes the 603 branch, which fits its
  wiring, so nothing needs to change. Q2 which sensor board is 10.109.1.15 meant for? On A + S304_full it shorts
  A10 to ground at every boot (if S304_full's grounded P3.4 / 6 / 10 / 14, S2 answer 7a, is right); it fits
  S304_half. Q3 should the 10.109.1.15 file name "206x156" be treated as wrong (the pins say it cannot run a 206
  die), as the owner's "320x240" already says?

## Progress

- [x] 1. Sources and method
- [x] 2. PCB side: board A ball map + connector pin map into the four sensor boards
- [x] 3. Firmware side: pin inventory (SCU / GPIO / peripherals) for 4.218.1.15
- [x] 4. Firmware side: pin inventory for 10.109.1.15
- [x] 5. Straps (model / revision), boot pins, sensor detection
- [x] 6. Sensor interface + which sensor / board each firmware drives (resolution, FPS, clock)
- [x] 7. Ball table (one row per used ball) with verdicts
- [x] 8. Devices (flash, I2C, sensor id) vs parts
- [x] 9. Differences between the two firmwares (and vs mosaic_18hz_10_9_1_31); the conflicts
- [x] 10. Naming proposals
- [x] 11. Summary

## 1. Sources and method

PCB: `pcb_faithful/A/decisions/nets.yaml` (net names after the 2026-12-04 rename, `schematic/rename/A_nets.yaml`),
`A/decisions/parts.yaml`, `schematic/reviews/symbols_sy1.md` (ball appendix), `schematic/reviews/naming_nets.md`,
`schematic_common/pairs/<S>+A.yaml` (mate map: J3 even n <-> P3 26 - n, odd n <-> P3 24 - n), the four sensor
boards' `<S>/decisions/nets.yaml` + `parts/*.yaml`, `SENSORS.md` (connector table), the LPC4330 datasheet
Table 3 (`work/schematic/sy1/ds_funcs.json`, the sy1 agent's extract) and Table 5.

Firmware: the two images `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` were **disassembled
again** (Thumb, capstone) function by function, using each target's `layout/functions.csv` for the function
extents (the IDA `.asm` leaves 92 of 364 functions of 4.218.1.15 undelimited, as raw `DCB` bytes - among them
`peripherals_init` - so a grep of the `.asm` misses them). A small constant tracker resolves every
`LDR rX,=base` / `MOVW/MOVT` / `ADD` and reports each load / store into SCU, GPIO, PIN_INT, SGPIO, SSP0/1, I2C0,
SCT, GIMA, CGU, CCU, CREG, USB0, SPIFI, timers, USARTs, ADC, with the value stored. Checks that nothing was
missed: every literal word in the image that points into a pin-related block is loaded by a scanned function
(the only others are four data words 0x40000000 in the 0x10001xxx data area); no SCU / GPIO access goes through
an unknown index; no SCU / GPIO base is passed to a callee as an argument. Scratch scripts and outputs:
`work/fw_pins/fwA2/` (`dis_scan.py`, `callgraph.py`, `coverage.py`, `litcheck.py`, `pins_<fw>.txt`,
`mmio_<fw>.txt`). The C (`s-f/targets/<t>/src/*.c`) gives the names; where it is the donor's text it was
checked against the bytes (`layout/t1_sweep.csv` PASS rows, and by reading the disassembly).

Addresses: `stored` = the address in the image file / the `.asm` (base 0x10000000); `runtime` = where the
relocated payload runs (0x10080628 + ...). Both are given where it matters, e.g. `peripherals_init`
stored 0x100084D8 / runtime 0x10084974 (4.218.1.15).

## 2. PCB side: board A and what is on the other end of J3

Board A's U2 (LPC4330FET100) balls in use, besides supply / ground (from `A/decisions/nets.yaml`):

| ball | port pin (GPIO) | A net | other end on A |
|---|---|---|---|
| K3 | CLK0 | `CLK0` -> R4 100R -> `MCLK` | J3.18 |
| J5 | P1_9 (GPIO1[2]) | `ARESET_N` | J3.10, joined with K4 |
| K4 | P1_6 (GPIO1[9]) | `ARESET_N` | J3.10, joined with J5 |
| J4 | P1_5 (GPIO1[8]) | `FRAME` | J3.19, joined with J7, K7 |
| J7 | P1_11 (GPIO1[4]) | `FRAME` | J3.19 |
| K7 | P1_12 (GPIO1[5]) | `FRAME` | J3.19 |
| H8 | P1_13 (GPIO1[6]) | `RW` | J3.21, joined with J9, K10 |
| J9 | P6_2 (GPIO3[1]) | `RW` | J3.21 |
| K10 | P1_20 (GPIO0[15]) | `RW` | J3.21 |
| J8 | P1_14 (GPIO1[7]) | `PCLK` | J3.23 |
| G2, G1, K8, H9 | P0_0, P0_1, P1_15, P1_16 | `P0_0` `P0_1` `P1_15` `P1_16` -> L2 120R bead array | `DATA0..3` J3.15 / .13 / .11 / .9 |
| G10, G7, F5, G9 | P2_0, P2_1, P2_2, P2_6 | `P2_0` `P2_1` `P2_2` `P2_6` -> L5 120R bead array | `DATA4..7` J3.7 / .5 / .3 / .1 |
| A10 | P2_13 (GPIO1[13]) | `SCT_NSS` | J3.16, joined with J2 |
| J2 | P1_4 (GPIO0[11]) | `SCT_NSS` | J3.16 |
| A8 | P3_0 | `SCLK` | J3.20, joined with J1 |
| J1 | P1_3 (GPIO0[10]) | `SCLK` | J3.20 |
| K1 | P1_2 (GPIO0[9]) = BOOT1 | `MOSI` | J3.22 |
| K2 | P1_1 (GPIO0[8]) = BOOT0 | `P1_1` -> R2 100R -> `MISO` | J3.12 |
| E8 | P2_10 (GPIO0[14]) | `FPA_EN` | J3.14 |
| D8 | P2_3 (GPIO5[3]) | `FLAG+` | J3.6 direct; C3 100 nF to FLAG- |
| H10 | P1_17 (GPIO0[12]) | `P1_17` -> R8 100R -> `FLAG+` | J3.6 |
| D9 | P2_4 (GPIO5[4]) | `FLAG-` | J3.8 direct |
| D10 | P2_5 (GPIO5[5]) | `P2_5` -> R9 100R -> `FLAG-` | J3.8 |
| H6 | P1_10 (GPIO1[3]) | `BUCK_MODE` | U4.2 TPS62590 MODE, R1 to GND (237k in parts.yaml) |
| B10 | P2_9 (GPIO1[10]) = BOOT3 | `P2_9_P1_0` (copper: `Net-(U2G-P1_0)`) | H1 only |
| H1 | P1_0 (GPIO0[4]) | `P2_9_P1_0` | B10 only |
| F8, C9, G5, F6 | P6_9, P6_11, P6_1, P6_4 | `GND` | direct ties |
| C6, C10 | P2_8 (BOOT2), P2_7 (ISP) | `VDD` | direct ties |
| A1-A3, B3, A4, A5, K6 | ADC0_0..3, WAKEUP0, RTCX1, CLK2 | `GND` | direct ties |
| E7, A7, D7, C7, B7, B8 | P3_8, P3_3, P3_7, P3_6, P3_5, P3_4 (SPIFI) | `SPIFI_*` | U5 W25Q32JVZPIQ (Winbond, 32 Mbit) |
| E3, E2, E1, F1, F3 | USB0_VBUS / DM / DP / ID / RREF | `VBUS`, `USB0_DM/DP` (L3 ECMF02 to J2), `USB0_ID`, R22 12k | J2 micro-USB |
| B1, C1 | XTAL1 / XTAL2 | X1 24 MHz (XRCGB24M000F0L00R0), C20 / C21 18 pF | - |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | J1 debug pads, R3 10k pull-ups (TCK, TMS, RESET, DBGEN) | - |

Not connected on A (no net): A9 P2_11, B9 P2_12, D6 I2C0_SCL, E6 I2C0_SDA, F7 P3_1, F9 P6_5, G4 P1_7, G6 P3_2,
H4 PF_4, H5 P1_8, H7 P6_0, J10 P1_18, K9 P1_19, B4 TRST, B5 RTCX2, C3 RTC_ALARM, C5 VBAT, E9 / E10 USB1.
A has **no MFi / authentication chip** (B, C, D have U6 MFI337 on I2C0 with CP_RST): `schematic_common/pairs/*+A.yaml`
`absent: U6, R10, R11, C18`.

J3 (DF40C(2.0)-24DS-0.4V receptacle) into the sensor board's P3 (mate: J3 even n <-> P3 26 - n, odd n <-> P3 24 - n):

| J3 | A net (balls) | P3 | S304_full (blue, C's die, no X1) | S304_half (blue "QVGA", X1 24 MHz) | S206_full (green, B's 18-land SPI die) | S206_half (green, X1 16 MHz) |
|---|---|---|---|---|---|---|
| 1, 3, 5, 7 | DATA7..4 (G9, F5, G7, G10 via L5) | 23, 21, 19, 17 | L3 -> die U3 CAM_DATA7..4 | L3 -> die U5 | open | open |
| 9, 11, 13, 15 | DATA3..0 (H9, K8, G1, G2 via L2) | 15, 13, 11, 9 | L2 -> die CAM_DATA3..0 | L2 -> die | open | open |
| 23 | PCLK (J8) | 1 | L1 -> die CAM_PCLK (U3.16) | L1 -> die (U5.16) | open | open |
| 21 | RW (H8, J9, K10) | 3 | L1 -> die CAM_RW (U3.15) | L1 -> die | open | open |
| 19 | FRAME (J4, J7, K7) | 5 | L1 -> die CAM_FRAME (U3.14) | L1 -> die | open | open |
| 10 | ARESET_N (J5, K4) | 16 | L1 -> die CAM_ARESET_N (U3.13) | L1 -> die U5.13 + U4.1 (OR gate) + R7 22k to GND | die land 7 direct | die land 7 + U4.1 + R7 22k to GND |
| 18 | MCLK (K3 via R4 100R) | 8 | R1 51R -> die CAM_MCLK (U3.17) | R1 **DNP**: open; die clock = X1 24 MHz | die land 12 direct | R1 **DNP**: open; die clock = X1 16 MHz |
| 14 | FPA_EN (E8) | 12 | U2 LP5907 EN, R5 22k to GND | same | same | same |
| 4 | VIN_A | 22 | U2 LP5907 IN | same | same | same |
| 6 / 8 | FLAG+ / FLAG- (D8 + H10 via R8 / D9 + D10 via R9) | 20 / 18 | shutter coil TH2.1 / TH1.1 | same | same | same |
| 22 | MOSI (K1 = BOOT1) | 4 | **GND** | flash U3.5 (MX25L3233F SI) | R3 100R -> die CAM_MOSI | R3 -> die + flash U3.5 |
| 20 | SCLK (A8, J1) | 6 | **GND** | flash U3.6 | R3 -> die CAM_SCLK | R3 -> die + flash U3.6 |
| 12 | MISO (K2 = BOOT0 via R2) | 14 | **GND** | flash U3.2 | R3 -> die CAM_MISO | R3 -> die + flash U3.2 |
| 16 | SCT_NSS (A10, J2) | 10 | **GND** | U4.2 (OR: FLASH_CS_N = nSS OR ARESET_N), R6 22k to FLASH_VCC | R3 -> die CAM_SCT_NSS | R3 -> die + U4.2 + R6 22k up |
| 17 | GND | 7 | GND | GND | open | open |
| 2, 24 | GND | 24, 2 | GND | GND | GND | GND |

So the 304 boards take the parallel camera bus (the C-style sensor, 23-land die) and the 206 boards the SPI bus
(the B-style 18-land die); A carries both groups to the connector. On S304_full the four SPI pins are grounded,
so A's K1, K2 (through R2), A8 + J1 and A10 + J2 sit at 0 V with that board fitted - and **K1 / K2 are the
boot pins BOOT1 / BOOT0** (section 5).

## 3. Firmware side: every pin 4.218.1.15 touches

Short names: `T4` = `s-f/targets/mosaic_18hz_4_218_1_15`, its `.asm` = `T4/base/mosaic_18hz_4_218_1_15/
firmware_to_be_reconstructed.asm`; addresses are `stored` (the `.asm`'s), runtime in brackets. SFS values decoded
as UM10503 SFSP: bits 2:0 function, bit 3 EPD (pull-down on), bit 4 EPUN (1 = pull-up OFF), bit 6 EZI (input
buffer on), bit 7 ZIF, bits 9:8 EHD (drive, high-drive pins only). So 0x40 = GPIO input with pull-up,
0x58 = GPIO input with pull-down, 0x10 = GPIO, no pulls, no input buffer (an output).

Every routine that touches a pin, in the order the image runs them on board A (call graph from the disassembly,
`work/fw_pins/fwA2/callgraph.py`):

| # | routine (repo name, C file:line) | stored (runtime), `.asm` line | pins and what it does | when |
|---|---|---|---|---|
| 1 | `app_init` (`T4/src/app_init.c:155`) | 0x10009C5C (0x100860F8), undelimited | calls 2, then 3; at the end picks the USB platform from the model: 603 (0x25B) / 368 -> `usb_set_state(0xF0)` (plain USB), 714 (0x2CA) / 297 / 0 -> 0xF1 (MFi accessory) | boot |
| 2 | `peripherals_init` (`T4/src/periph_init.c:45`; PASS 636/636 in `T4/layout/t1_sweep.csv`) | 0x100084D8 (0x10084974), undelimited (raw `DCB` after `.asm` line 26683) | the board-model straps, section 5: P6_5 / P6_9 = 0x40, read GPIO3[4] / GPIO3[5]; code 2 -> P1_0 = 0x10 + DIR0 bit 4 (output), SET0 / CLR0 bit 4, P2_9 = 0x58 then 0x40, read GPIO1[10] twice; P1_0, P2_9 back to 0x40 (**DIR0 bit 4 stays output, GPIO0[4] left LOW**); per model a revision read (297: P1_7..P1_10; 368: P6_1..P6_3; 603 / 714: P6_4, P6_1, P6_11 = 0x40, read GPIO3[3] / [0] / [7], then 0x58) | boot |
| 3 | `i2c_init` (`T4/src/i2c.c:256`) + `sensor_reset_pulse` (`i2c.c:146`) + `i2c_deinit` (`i2c.c:170`) | 0x10005C84 / 0x10005C30 / 0x10005D20, `.asm` 19231 / 19188 / 19314 | SFSI2C0 = 0x808 (both I2C0 input receivers on), I2C0 at 400 kHz; P1_7 = 0x10, GPIO1[0] output: high, 10 ms, low 1 ms, high, 10 ms (the MFi coprocessor reset pulse); then `i2c_xfer` to 7-bit address 0x11 (registers 0x00, 8 bytes, and 0x30, 2 bytes); `i2c_deinit`: P1_7 = 0x00, DIR1 bit 0 cleared (input, pull-up) | boot (unconditional), and from `cmd_GetFirmwareInfo` / the iAP2 link FSM |
| 4 | `sub_100042FC` (the body of `apply_power_mode`, `T4/src/clocks.c:940`) -> `gpio_p1_10_set` (`T4/src/gpio.c:209`) | 0x100042FC / 0x100042D0, `.asm` 13534 / 13499 | P1_10 = 0x10, DIR1 bit 3 output, GPIO1[3] = 1 on the full-speed mode, 0 on the low-power modes (TPS62590 MODE: 1 = forced PWM, 0 = power save; the C comment says so) | boot and every power-mode change |
| 5 | `device_mode1_enter` (`T4/src/device.c:98`) via `set_device_mode(1)` from `device_mode_init_cycle` at boot | 0x10008EFC, `.asm` 28660 | calls 6, 7(1), 8(1), 9, 10 | boot, then every wake |
| 6 | `scu_1000574C` = `scu_display_pins_init` (`gpio.c:402`) | 0x10008E5C, `.asm` 28577 | 603 / 714: P1_9 = 0x10 + DIR1 bit 2 (GPIO1[2] output), P2_10 = 0x10 + DIR0 bit 14 (GPIO0[14] output). 297: P2_2 = 0x14 (GPIO5[2] output). 368: P9_3, P7_7 (not on TFBGA100) | with 5 |
| 7 | `gpio_1000569C` = `gpio_display_enable_set` (`gpio.c:247`) | 0x10008DAC, `.asm` 28456 | 603 / 714: GPIO1[2] (P1_9) = !arg; 297: GPIO5[2] (P2_2); 368: GPIO4[15]. arg 1 = pin LOW | 5 (arg 1), 11 (arg 0), 12 (arg 1) |
| 8 | `gpio_100056F8` = `gpio_power_reset_set` (`gpio.c:274`) | 0x10008E08, `.asm` 28515 | 603 / 714: GPIO0[14] (P2_10) = arg, then 200 ticks; 368: GPIO3[15] (P7_7). Called only with 1: the pin is never driven low again | with 5 |
| 9 | `sgpio_clock_enable` (`gpio.c:225`) / `clk_setup_sgpio_48mhz` (`T4/src/clocks.c:760`) | 0x10008FA8 / 0x10008FCC, `.asm` 28767 / 28789 | SFSCLK_0 = 0xD1 (CLK0 = CLKOUT, no pull, input buffer on); BASE_OUT_CLK first on the IRC, at capture start on PLL0AUDIO = **48 MHz** (24 MHz crystal, `setup.freq = 48000000`) | 5, 11 |
| 10 | `sgpio_display_init` (`gpio.c:497`) -> `sgpio_pin_config` (`gpio.c:446`) | 0x10009130 / 0x10009034, `.asm` 28955 / 28858 | first parks the bus: P1_12, P1_14, P1_13, P0_0, P0_1, P1_15, P1_16, P1_5, P1_20, P6_2 = 0x58 (GPIO in, pull-down), P2_0, P2_1, P2_2, P2_6 = 0x5C (GPIO5[x] in, pull-down), their DIR bits cleared, pin interrupts off. Then SGPIO slices (external clock SGPIO10, qualifier SGPIO8) and the four pin interrupts: P1_5 = 0x40 -> PINTSEL0 byte 0 = 0x28 (GPIO1[8]), P1_11 = 0x40 -> byte 1 = 0x24 (GPIO1[4]), P1_20 = 0x40 -> byte 2 = 0x0F (GPIO0[15]), P6_2 = 0x40 -> byte 3 = 0x61 (GPIO3[1]); all edge mode | with 5 |
| 11 | `sub_10008F2A` (capture start; repo calls the 6-byte stub before it `device_set_streaming_off`) -> `sgpio_pin_setup` (`gpio.c:597`) | 0x10008F2A / 0x100093CC, `.asm` 28694 / 29226 | P0_0, P0_1 = 0x53 (SGPIO0 / 1), P1_15, P1_16 = 0x52 (SGPIO2 / 3), P2_0, P2_1, P2_2, P2_6 = 0x50 (SGPIO4..7), P1_12 = 0x56 (SGPIO8), P1_14 = 0x56 (SGPIO10), P1_5 / P1_11 / P1_20 / P6_2 = 0x40 with PIN_INT0 rising (P1_5), PIN_INT1 falling (P1_11), PIN_INT2 rising (P1_20), PIN_INT3 falling (P6_2); then 9 (48 MHz) and 7(0) = P1_9 HIGH | every stream start |
| 12 | `device_mode2_enter` (`device.c:109`) -> `sgpio_stop` -> `sgpio_pin_config` | 0x10008F6C, `.asm` 28734 | 7(1) = P1_9 LOW, CLK0 back to the IRC, the bus parked again as in 10 | sleep |
| 13 | `sensor_gpio_control` (`gpio.c:341`) | 0x100083C8, `.asm` 26555 | the shutter: pair "high" GPIO5[3] (P2_3) / GPIO5[4] (P2_4), pair "low" GPIO0[12] (P1_17) / GPIO5[5] (P2_5); each pair driven complementary (P2_3 = P1_17 level, P2_4 = P2_5 level, set by `g_sensor_config.mode_a`) or floated (DIR cleared) per selector 0..4; SFSP2_3 / 2_4 = 0x14 + EHD, SFSP1_17 = 0x10 + EHD, SFSP2_5 = 0x14 + EHD (drive strength from the factory page 0x14020000) | every shutter step (FFC, mode changes) |
| 14 | `PIN_INT0..3_IRQHandler` (`T4/src/isr.c:258` ...) | 0x100088D0 ... 0x10008A80 | read SGPIO / timers on the FRAME and RW edges; no pin configuration | streaming |

No other pin is configured. Searched and **not** used by 4.218.1.15: SSP0 / SSP1 (no register access at all), SCT,
GIMA, USARTs, ADC, CLK1-3, P1_1, P1_2, P1_3, P1_4, P1_6, P1_8 (only in the 297 revision read), P2_11-P2_13, P3_0-P3_2,
P6_0, PF_4, the SPIFI pins (the firmware never writes their SCU registers: the boot ROM's SPIFI setup is kept) and
the USB0 pins (dedicated; USB0 PORTSC1 read for the speed). CREG0 bits 7:6 (ALARMCTRL) are set to 3 = RTC_ALARM
inactive (app_init), matching A's open C3. `peripherals_init`'s "CREG snapshot" reads 0x40045000..0x4004500C,
which is the OTP (bank 0), not CREG.

## 4. Firmware side: 10.109.1.15

The pin accesses of 10.109.1.15 are the same as 4.218.1.15's, instruction for instruction (normalised lists equal,
`work/fw_pins/fwA2/pins_4218.txt` vs `pins_10109.txt`; the model codes 0x129 / 0x170 / 0x25B / 0x2CA in the same
places), with one addition, the **external-flash ("xflash") driver** that 4.218.1.15 lacks
(`T10 = s-f/targets/mosaic_18hz_10_109_1_15`, `T10/src/xflash.c`, transplanted from mosaic_18hz_10_9_1_31):

| routine | stored (runtime), `.asm` line | pins |
|---|---|---|
| `xflash_bus_power_up` (`T10/src/xflash.c:290`; IDA splits it: `sub_10009134` 6 B + `sub_1000913A` 142 B) | 0x10009134 (0x10085544), `.asm` 29345 / 29355 | P1_1 = 0x45 (**SSP0_MISO**, pull-up, input), P1_2 = 0x05 (**SSP0_MOSI**), P3_0 = 0x04 (**SSP0_SCK**), P2_13 = 0x00 (GPIO1[13]) + DIR1 bit 13 = **output (the chip select)**, P1_4 = 0x40 (GPIO0[11] input, pull-up), P1_9 = 0x10; BASE_SSP0 on PLL1; `xflash_set_cs(1, 13)`; `xflash_ssp_init(SSP0)`: master, 8-bit SPI mode 0, 10 MHz, then CS (GPIO1[13]) = 1; then `gpio_1000569C(1)` = P1_9 LOW |
| `xflash_cs_pulse` / `_assert` / `_release` (`xflash.c:237`) | 0x1000B44C, `.asm` 34782 | GPIO byte 0x400F4000 + port x 32 + pin from RAM = GPIO1[13] (P2_13): 0 = selected |
| `xflash_identify` (`xflash.c:535`) | 0x1000B12C, `.asm` 34350 | RDID 0x9F over SSP0: 0xEF7016 (W25Q32JV, "-IM" id) = record 0, **0xC22016 (MX25L3233F) = record 1**, 0xFFFFFF = nothing |
| `xflash_bus_power_down` (`xflash.c`) | 0x100091D8 | gates the SSP0 branch clocks only: **the pins stay as set** (P2_13 output high, P1_2 / P3_0 SSP0) |

`app_init` (stored 0x10009F14, runtime 0x10086324) runs it at **every boot, with no condition**, after
`device_mode_init_cycle` (so FPA_EN is already high and P1_9 already an output): `xflash_bind(SSP0, ...)`,
`xflash_bus_power_up`, 15 ms, `xflash_read_manifest` (identify, read 160 B at flash offset 0x10000), if the magic
is 0xE5BBF702: checksum the marked 64K blocks and restore them into the SPIFI flash / rewrite the manifest; then
`xflash_bus_power_down`. Per `xflash.c`'s header the external part holds a mirror (backup) of the SPIFI image;
`cmd_SendPeripheralCommand` sub-command 0xFB arms a backup that `fsm_next_state_b` performs when the link is idle;
two RPC handlers (`sub_10006468`, `sub_100072C0`, in the RPC table) also use it.

So 10.109.1.15 talks to an SPI flash **on the sensor board** through J3: SCLK = A8 (P3_0), MOSI = K1 (P1_2),
MISO = K2 (P1_1) via R2, chip select = A10 (P2_13) on SCT_NSS, with ARESET_N (J5) held low - exactly the half
boards' circuit (U3 MX25L3233F on MOSI / MISO / SCLK, FLASH_CS_N = SCT_NSS OR ARESET_N through U4 74AHC1G32).
4.218.1.15 never touches those pins.

## 5. Straps, boot pins, sensor detection

### 5.1 Board-model and revision straps (`peripherals_init`, both firmwares identical)

The code reads P6_5 = GPIO3[4] (`hi`) and P6_9 = GPIO3[5] (`lo`), each with SFS 0x40 (GPIO, internal pull-up,
input buffer on), so an open pin reads 1. `code = lo | hi << 1`:

| code (P6_5, P6_9) | then | model | sensor reset / enable pins (routines 6-8) | USB platform (app_init) |
|---|---|---|---|---|
| 3 (open, open) | - | **297** (0x129) | P2_2 = GPIO5[2] | 0xF1 (MFi) |
| 1 (GND, open/high) | - | **714** (0x2CA) | P1_9 = GPIO1[2], P2_10 = GPIO0[14] | 0xF1 (MFi) |
| 2 (open, GND) | loop probe: P1_0 (GPIO0[4]) driven high, P2_9 (GPIO1[10]) read with pull-down; P1_0 low, P2_9 read with pull-up. Follows -> 603, else 714 | **603** (0x25B) or 714 | as 714 | **0xF0 (plain USB)** |
| 0 (GND, GND) | - | 0 (unknown: no sensor pins configured) | none | 0xF1 |

Revision (16-bit, stored beside the model and returned by GetFirmwareInfo; only model 368 uses it, in
`gpio_100056F8`): 297 = GPIO1[3..0] (P1_10..P1_7); 368 = ~GPIO3[2..0] + 5; 603 / 714 = GPIO3[3] (P6_4) << 2 |
GPIO3[0] (P6_1) << 1 | GPIO3[7] (P6_11), read with pull-ups, then the three pins set to 0x58 (pull-down).

**What board A gives:** F9 (P6_5) has no net -> internal pull-up -> 1; F8 (P6_9) is tied to GND -> 0; code 2 ->
probe: B10 (P2_9) and H1 (P1_0) are joined by A's net `P2_9_P1_0` and by nothing else -> P2_9 follows P1_0 ->
**model 603**. Revision: F6 (P6_4), G5 (P6_1), C9 (P6_11) all tied to GND -> **revision 0**. A therefore takes the
603 branch everywhere: sensor reset on P1_9 (J5 = ARESET_N), sensor power on P2_10 (E8 = FPA_EN), plain USB
(0xF0) - which fits A, the one board of the family without the MFi coprocessor (B, C, D carry U6 on I2C0).

Silk check: A is marked "PCB604 Rev B" (`A/decisions/fab.yaml` marking, `A/decisions/graphics/silk_top.yaml`
GST01-03, "15 Mar 2016"). The firmware's model codes are the boards' part numbers - B is marked "PN 297, Rev 2"
and reads 297 (P6_5, P6_9 open), C is "PN 714 Rev D" and reads 714 (F9 GND, F8 open) - but the firmware has no
604: A's straps give **603**, the code next to its number. D ("PCB5070 REV8": F9 GND, F8 VDD, F6 VDD) reads 714,
revision 4. So the straps put every board on the branch whose pins it really wires; only the A number differs
by one (question Q1).

Side effects on A (no conflict, notes): P6_5 / P6_9 are left at 0x40, so F8's pull-up feeds its GND tie
(I_pu typ. 62 uA); the probe leaves **P1_0 as an output driving LOW** (DIR0 bit 4 is never cleared, SFS back to 0x40), so
the `P2_9_P1_0` net sits at 0 V against P2_9's pull-up (I_pu typ. 62 uA) until the next reset - harmless, but P2_9 is BOOT3:
only the reset value matters, and at reset both pins are inputs with pull-ups (HIGH).

### 5.2 Boot pins (datasheet Table 5, p. 65)

Neither firmware reads or sets the boot pins or the SPIFI pins; there is **no bootloader target** for either
image (image-only onboarding: `MOSAIC_18HZ_4218115_LOG.md` / `MOSAIC_18HZ_10109115_LOG.md` U0 "no full flash, no
bootloader (none exists)"). Both are relocated application images with the 0xA1B2C3D4 header (4.218.1.15 is the
plaintext found at 0x14040000 of a Compact PRO 4.9.1.15 dump), i.e. started from the SPIFI flash by a bootloader
at 0x14000000, and they keep the SPIFI pin setup the boot ROM made. A's boot pins at reset:

| pin | ball | A | at reset |
|---|---|---|---|
| P2_9 (BOOT3) | B10 | joined to P1_0 only | HIGH (two pull-ups) |
| P2_8 (BOOT2) | C6 | VDD | HIGH |
| P1_2 (BOOT1) | K1 | J3.22 MOSI | HIGH, but **LOW with S304_full** (P3.4 = GND) |
| P1_1 (BOOT0) | K2 | R2 100R -> J3.12 MISO | HIGH, but **LOW with S304_full** (P3.14 = GND) |
| P2_7 (ISP) | C10 | VDD | HIGH (no ISP) |

Table 5 has no entry with P2_9 = P2_8 = HIGH (HHHH / HHLL), so with blank OTP the boot would be undefined; the
board relies on the OTP BOOT_SRC bits (Table 4: 0010 = SPIFI), which is what the images assume. AGREE (as sy1
said); a note for anyone fitting a blank LPC4330.

### 5.3 Sensor / sensor-board detection through J3

- **No strap or id line through the connector** in either firmware: every strap above is on A itself.
- **4.218.1.15 detects nothing** on the sensor board. It cannot tell S304_full from S304_half (or from an S206
  board, which it cannot use).
- **10.109.1.15 probes for an SPI flash on the sensor board** at every boot (`xflash_identify`, RDID over SSP0
  through J3.20 / .22 / .12 with A10 as chip select and ARESET_N held low): MX25L3233F (0xC22016) on S304_half /
  S206_half -> found; S304_full -> MISO is grounded -> id 0x000000 -> "nothing attached"; S206_full -> MISO is the
  die's line, idle -> expected 0xFFFFFF -> nothing. The result only enables the SPIFI-image backup / restore
  (section 4); it does not change the sensor settings or the frame timing.
- Neither firmware reads the sensor's frame rate or clock source from a pin. The sensor's own data stream (header,
  chip id) is the only other source; that is outside this pin check.

## 6. Sensor interface, and which sensor / sensor board each firmware drives

Both images drive one bus, the 304 (QVGA, 23-land die) **parallel camera bus** of the S304 boards, through SGPIO:

| signal (J3 / P3) | A ball(s) | firmware use (both images) |
|---|---|---|
| DATA0..7 (J3.15..1 / P3.9..23) | G2, G1, K8, H9 (L2); G10, G7, F5, G9 (L5) | SGPIO0..7 inputs (P0_0 / P0_1 func 3, P1_15 / P1_16 func 2, P2_0 / 2_1 / 2_2 / 2_6 func 0), no pulls |
| PCLK (J3.23 / P3.1) | J8 | SGPIO10 (P1_14 func 6) = the slices' external clock |
| FRAME (J3.19 / P3.5) | K7, J4, J7 | K7 = SGPIO8 (P1_12 func 6) = the slices' qualifier; J4 = PIN_INT0 rising edge, J7 = PIN_INT1 falling edge (GPIO inputs with pull-up) |
| RW (J3.21 / P3.3) | K10, J9, H8 | K10 = PIN_INT2 rising, J9 = PIN_INT3 falling (GPIO inputs with pull-up): used as the line strobe; H8 (P1_13) only parked (GPIO input, **pull-down**) |
| MCLK (J3.18 / P3.8) | K3 via R4 100R | CLK0 = CLKOUT, 48 MHz from PLL0AUDIO during capture (IRC when idle) |
| ARESET_N (J3.10 / P3.16) | J5 (+ K4) | P1_9 GPIO output: LOW = reset (power-up, sleep, 10.109's flash access), HIGH at capture start. K4 (P1_6) never configured (input, pull-up) |
| FPA_EN (J3.14 / P3.12) | E8 | P2_10 GPIO output HIGH at the first wake (with 200 ticks settle), never driven low again |
| FLAG+ / FLAG- (J3.6 / .8) | D8 + H10 (R8) / D9 + D10 (R9) | shutter, routine 13 |

The SPI group (MOSI / MISO / SCLK / SCT_NSS) that the 206 die uses is never used for imaging: no SSP slave, no
SCT, no GIMA in either image (the Compact builds that read the 206 die use SSP0 as a slave plus the SCT on P1_6 /
P2_13 / P2_9: `s-f/docs/HARDWARE_BRINGUP.md` sec. 18.1). 10.109.1.15 uses that group only as an SPI master for
the sensor board's flash.

**Which sensor:** the 320 x 240 one. Both images carry the 342 x 260 frame constants (88,920 halfwords; none of
the 208 x 156 ones of the PIR206 image mosaic_8hz_8_108_1_19) and the "PIR324 Thermal Camera" USB product string
(onboarding logs, U0). 10.109.1.15's file name ("206x156 Flex Cable") does not match its code: it has the same
SGPIO parallel capture as 4.218.1.15 and no SSP-slave capture, so it cannot read a 206 die either - the pins agree
with the owner's "320x240". Neither image can produce a picture from S206_full / S206_half.

**Clock and rate:** the images run MCLK at 48 MHz (`clk_setup_sgpio_48mhz`, PLL0AUDIO from A's 24 MHz X1; the
image's OscRateIn word is 24,000,000, at stored 0x10000FB0 in 4.218.1.15 / 0x10000FD8 in 10.109.1.15, matching
A's X1 XRCGB24M000F0L00R0). The emulator measured a 17.680 Hz frame clock for 4.218.1.15 with this CLK0
(onboarding log U0; 10.109.1.15 stops before delivering frames there, same CLK0). On the boards:
- **S304_full**: MCLK reaches the die (R4 100R on A, R1 51R on the sensor board, die land 17): **48 MHz -> ~18 Hz**,
  the rate the "18hz" target ids name. This is the pair both images are written for.
- **S304_half**: R1 is not fitted; the die runs from its own X1 24 MHz oscillator (ECS-2520MV-240) -> **~9 FPS**
  (the user's figure; half of 48 MHz). The firmware's 48 MHz MCLK ends at the open R1 pad, and nothing tells the
  firmware the rate is half: it takes frames as the FRAME / RW edges come. 10.109.1.15 does find this board's
  flash (5.3).
- **S206_full / S206_half**: the 206 die (B's, SPI). Not usable by either image (see above); S206_half's X1 is
  16 MHz (8 FPS, the user's figure) and its R1 is not fitted; S206_full takes A's MCLK directly on die land 12.

## 7. Ball table

One row per ball either side uses. "Both" = 4.218.1.15 and 10.109.1.15 alike; where they differ the row says
`4.218` / `10.109`. C names are `T4/src/...` (10.109.1.15 has the same names at the same lines, `T10/src/...`).
Other ends: S3F = S304_full, S3H = S304_half, S2F = S206_full, S2H = S206_half.

| ball | port pin / GPIO | firmware (SFS, role, direction, name, status) | PCB (A net, other end) | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| K3 | CLK0 | 0xD1 = CLKOUT, 48 MHz (PLL0AUDIO) in capture, IRC when idle; `sgpio_clock_enable` (gpio.c:225), `clk_setup_sgpio_48mhz` (clocks.c:760); LIVE | `CLK0` -> R4 100R -> `MCLK` J3.18 -> P3.8: S3F R1 51R -> die CAM_MCLK; S3H R1 DNP (open); S2F die land 12; S2H R1 DNP | NAME | `CLK0` (ball side) / `MCLK` (keep); code: `mclk_out_enable`, `mclk_setup_48mhz` | the code calls the sensor's master clock an "SGPIO clock" |
| J5 | P1_9 / GPIO1[2] | 0x10 output (`scu_1000574C` = `scu_display_pins_init`, gpio.c:402); level = !arg in `gpio_1000569C` = `gpio_display_enable_set` (gpio.c:247): LOW at power-up, sleep and (10.109) flash access, HIGH at capture start; LIVE (603). Also read as revision bit in the 297 branch: OTHER-MODEL | `ARESET_N` J3.10 -> P3.16 -> S3F / S3H: L1 -> die CAM_ARESET_N (S3H also U4.1 OR gate, R7 22k to GND); S2F: die land 7; S2H: die land 7 + U4.1 + R7 | NAME | `ARESET_N`; code: `sensor_reset_set(int hold)`, `sensor_ctrl_pins_init` | polarity agrees: arg 1 ("enable") = pin LOW = reset held |
| K4 | P1_6 / GPIO1[9] | never configured (reset: input buffer off, pull-up on) | `ARESET_N` (with J5) | PCB-ONLY | `ARESET_N` | the 206 path's ball (CTIN_5 in the Compact SSP builds); on A only its pull-up adds to the line |
| J4 | P1_5 / GPIO1[8] | parked 0x58; capture 0x40, PIN_INT0 rising (PINTSEL0 byte 0 = 0x28); `sgpio_display_init` (gpio.c:497), `sgpio_pin_setup` (gpio.c:597), `PIN_INT0_IRQHandler` (isr.c:258); LIVE | `FRAME` J3.19 -> P3.5 -> S3F / S3H: L1 -> die CAM_FRAME; S2F / S2H: open | AGREE | `FRAME` | frame start edge |
| J7 | P1_11 / GPIO1[4] | 0x40, PIN_INT1 falling (byte 1 = 0x24); LIVE | `FRAME` | AGREE | `FRAME` | frame end edge |
| K7 | P1_12 / GPIO1[5] | parked 0x58; capture 0x56 = SGPIO8 (func 6), the slices' qualifier (SGPIO_MUX_CFG 0x65); LIVE | `FRAME` | AGREE | `FRAME` | (B uses K7 for BUCK_MODE - another board) |
| H8 | P1_13 / GPIO1[6] | only parked: 0x58 (GPIO input, pull-down), in `sgpio_pin_config` (gpio.c:446); never used | `RW` J3.21 -> P3.3 -> L1 -> die CAM_RW (S3F / S3H); open on S2F / S2H | AGREE | `RW` | pull-down on the same net as J9 / K10's pull-ups during capture: harmless (the line is driven), but the three internal pulls disagree |
| J9 | P6_2 / GPIO3[1] | 0x40, PIN_INT3 falling (byte 3 = 0x61); LIVE | `RW` | AGREE | `RW` | the firmware uses RW as the line strobe (rising / falling edges) |
| K10 | P1_20 / GPIO0[15] | 0x40, PIN_INT2 rising (byte 2 = 0x0F); LIVE | `RW` | AGREE | `RW` | |
| J8 | P1_14 / GPIO1[7] | 0x56 = SGPIO10, the slices' external clock; parked 0x58; LIVE | `PCLK` J3.23 -> P3.1 -> L1 -> die CAM_PCLK (S3F / S3H); open on S2F / S2H | AGREE | `PCLK` | |
| G2, G1 | P0_0, P0_1 / GPIO0[0], [1] | 0x53 = SGPIO0, SGPIO1; parked 0x58; LIVE | `P0_0`, `P0_1` -> L2 -> `DATA0`, `DATA1` J3.15 / .13 -> P3.9 / .11 -> L2 -> die (S3F / S3H); open on S2F / S2H | AGREE | `P0_0` / `DATA0` ... (R4: each side its end) | |
| K8, H9 | P1_15, P1_16 / GPIO0[2], [3] | 0x52 = SGPIO2, SGPIO3; parked 0x58; LIVE | `P1_15`, `P1_16` -> L2 -> `DATA2`, `DATA3` | AGREE | as above | |
| G10, G7 | P2_0, P2_1 / GPIO5[0], [1] | 0x50 = SGPIO4, SGPIO5; parked 0x5C (GPIO5 input, pull-down); LIVE | `P2_0`, `P2_1` -> L5 -> `DATA4`, `DATA5` | AGREE | as above | the old names U0_TXD / U0_RXD were rightly dropped (q7) |
| F5 | P2_2 / GPIO5[2] | 0x50 = SGPIO6; parked 0x5C; LIVE. In the 297 branch 0x14 output = that board's sensor enable: OTHER-MODEL | `P2_2` -> L5 -> `DATA6` | AGREE | as above | |
| G9 | P2_6 / GPIO5[6] | 0x50 = SGPIO7; parked 0x5C; LIVE | `P2_6` -> L5 -> `DATA7` | AGREE | as above | |
| A10 | P2_13 / GPIO1[13] | 4.218: never (reset: input, pull-up). 10.109: 0x00 + DIR1 bit 13 = GPIO **output**, the external-flash chip select (`xflash_bus_power_up` xflash.c:290, `xflash_set_cs(1, 13)`, `xflash_cs_pulse` xflash.c:237); idle HIGH and **left HIGH** after `xflash_bus_power_down`; LIVE at every boot | `SCT_NSS` J3.16 -> P3.10: S3F **GND**; S3H U4.2 (FLASH_CS_N = SCT_NSS OR ARESET_N) + R6 22k pull-up; S2F R3 100R -> die CAM_SCT_NSS (the die's sync output); S2H the same + U4.2 + R6 | 4.218: PCB-ONLY. 10.109: AGREE with S3H / S2H (the flash select); **CONFLICT with S3F** (output high into GND); **CONFLICT with S2F / S2H** (output against the die's output through 100R once ARESET_N is released) | `SCT_NSS`; code: `xflash_cs` | see the conflicts list |
| J2 | P1_4 / GPIO0[11] | 4.218: never. 10.109: 0x40 (GPIO input, pull-up) | `SCT_NSS` | 4.218 PCB-ONLY; 10.109 AGREE (input) | `SCT_NSS` | |
| A8 | P3_0 | 4.218: never. 10.109: 0x04 = **SSP0_SCK** (master output, 10 MHz, idles LOW) | `SCLK` J3.20 -> P3.6: S3F GND; S3H flash U3.6; S2F / S2H R3 -> die CAM_SCLK (the die's clock output) | 4.218 PCB-ONLY; 10.109 AGREE with S3H; with S3F only the 32 RDID clocks hit GND (microseconds); **CONFLICT with S2F / S2H** (held LOW against the die's SCLK through 100R) | `SCLK` | |
| J1 | P1_3 / GPIO0[10] | never | `SCLK` | PCB-ONLY | `SCLK` | |
| K1 | P1_2 / GPIO0[9], BOOT1 | 4.218: never. 10.109: 0x05 = **SSP0_MOSI** (output) | `MOSI` J3.22 -> P3.4: S3F GND; S3H flash U3.5 SI; S2F / S2H R3 -> die CAM_MOSI (the die's output) | 4.218 PCB-ONLY; 10.109 AGREE with S3H; with S3F the RDID bits (0x9F) reach GND for microseconds, the line ends LOW; **CONFLICT with S2F / S2H** | `MOSI` | boot pin BOOT1, LOW at reset with S3F (5.2) |
| K2 | P1_1 / GPIO0[8], BOOT0 | 4.218: never. 10.109: 0x45 = SSP0_MISO (input, pull-up) | `P1_1` -> R2 100R -> `MISO` J3.12 -> P3.14: S3F GND; S3H flash U3.2 SO; S2F / S2H R3 -> die CAM_MISO | 4.218 PCB-ONLY; 10.109 AGREE | `P1_1` / `MISO` | boot pin BOOT0 |
| E8 | P2_10 / GPIO0[14] | 0x10 output (`scu_1000574C`), HIGH via `gpio_100056F8` = `gpio_power_reset_set` (gpio.c:274) + 200 ticks; never driven low; LIVE (603) | `FPA_EN` J3.14 -> P3.12 -> U2 LP5907 EN + R5 22k to GND (all four sensor boards) | NAME | `FPA_EN`; code: `fpa_power_set` | until `device_mode_init_cycle` the pin is an input with pull-up against R5 22k: an undefined EN level (note, 9.2) |
| D8 | P2_3 / GPIO5[3] | 0x14 + EHD (GPIO5[3], high-drive), the shutter's direct pair, + side (`sensor_gpio_control`, gpio.c:341); LIVE | `FLAG+` J3.6 -> P3.20 -> TH2 (coil) | NAME | `FLAG+`; code: `shutter_drive` | |
| H10 | P1_17 / GPIO0[12] | 0x10 + EHD, the 100R pair, + side, same level as D8 | `P1_17` -> R8 100R -> `FLAG+` | NAME | `P1_17` / `FLAG+` | |
| D9 | P2_4 / GPIO5[4] | 0x14 + EHD, the direct pair, - side | `FLAG-` J3.8 -> P3.18 -> TH1 | NAME | `FLAG-` | |
| D10 | P2_5 / GPIO5[5] | 0x14 + EHD, the 100R pair, - side, same level as D9 | `P2_5` -> R9 100R -> `FLAG-` | NAME | `P2_5` / `FLAG-` | the C comment calls the two pairs "two coils of a two-phase actuator": on A (and B, C, D) both pairs drive the **one** coil, one pair direct, one through 100R; the code drives P2_3 = P1_17 and P2_4 = P2_5, so the pairs never fight |
| H6 | P1_10 / GPIO1[3] | 0x10 output: 1 = forced PWM (full speed), 0 = power save (`gpio_p1_10_set(force_pwm)`, gpio.c:209, from `apply_power_mode`); LIVE. 297 revision read: OTHER-MODEL | `BUCK_MODE` -> U4.2 TPS62590 MODE, R1 (237k in parts.yaml) to GND | NAME | `BUCK_MODE`; code: `buck_mode_set` | the C comment already says TPS62590 MODE |
| F9 | P6_5 / GPIO3[4] | 0x40, model strap "hi" bit, read 1; LIVE | no net | AGREE | (none: no net) | open is what makes A read 603 |
| F8 | P6_9 / GPIO3[5] | 0x40, model strap "lo" bit, read 0; left 0x40 (pull-up into the tie) | `GND` | AGREE | (GND tie) | |
| B10 | P2_9 / GPIO1[10], BOOT3 | probe input: 0x58 (pull-down) then 0x40; left 0x40; LIVE | `P2_9_P1_0` (H1 only) | AGREE | `P2_9_P1_0` | the loop is the 603 marker (5.1) |
| H1 | P1_0 / GPIO0[4] | probe output (0x10, high then low); left an **output driving LOW** | `P2_9_P1_0` | AGREE | `P2_9_P1_0` | ~60 uA into P2_9's pull-up afterwards (note) |
| F6 | P6_4 / GPIO3[3] | revision bit 2 (0x40, then 0x58); LIVE | `GND` | AGREE | (GND tie) | revision 0 |
| G5 | P6_1 / GPIO3[0] | revision bit 1; LIVE | `GND` | AGREE | (GND tie) | |
| C9 | P6_11 / GPIO3[7] | revision bit 0; LIVE | `GND` | AGREE | (GND tie) | |
| G4 | P1_7 / GPIO1[0] | 0x10 output at boot: the MFi coprocessor reset pulse (high, 1 ms low, high), then 0x00 input (`sensor_reset_pulse` i2c.c:146, `i2c_deinit` i2c.c:170); LIVE. 297 revision read: OTHER-MODEL | no net (A has no MFi chip; C wires its CP_RST here) | CODE-ONLY | `CP_RST`; code: `mfi_reset_pulse` | the code's "sensor reset" is the coprocessor's reset |
| H5 | P1_8 / GPIO1[1] | 297 revision read only: OTHER-MODEL | no net | AGREE (unused on A) | - | |
| D6, E6 | I2C0_SCL, I2C0_SDA | SFSI2C0 = 0x808, 400 kHz master, MFi probe at 7-bit 0x11 (registers 0x00 / 0x30) at every boot and on GetFirmwareInfo; fails on A; LIVE | no net | CODE-ONLY | `I2C0_SCL` / `I2C0_SDA` | the pads float (no internal pull-up) while probed; A's model already selects plain USB (0xF0) |
| E7, A7, D7, C7, B7, B8 | P3_8, P3_3, P3_7, P3_6, P3_5, P3_4 (SPIFI) | SPIFI controller through spifilib; no SCU write (the boot ROM's pin setup is kept); device table includes JEDEC EF 40 16 ("W25Q32FV") | `SPIFI_CS`, `_SCK`, `_MOSI`, `_MISO`, `_SIO2`, `_SIO3` -> U5 W25Q32JVZPIQ (EF 40 16) | AGREE | `SPIFI_*` | |
| E3, E2, E1, F3 | USB0_VBUS, DM, DP, RREF | USB0 device controller (dedicated pins), PORTSC1 read; LIVE | `VBUS`, `USB0_DM` / `USB0_DP` via L3 to J2, R22 12k | AGREE | (keep) | |
| F1 | USB0_ID | never read | `USB0_ID` -> J2.4 | PCB-ONLY | `USB0_ID` | |
| B1, C1 | XTAL1, XTAL2 | crystal 24 MHz assumed (OscRateIn = 24,000,000) | X1 24 MHz, C20 / C21 18 pF | AGREE | (keep) | |
| C3 | RTC_ALARM | CREG0 ALARMCTRL = 3 (pin inactive), app_init | no net | AGREE | - | |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | never touched | J1 debug pads, R3 10k pull-ups | PCB-ONLY | (keep) | debug only |
| C6, C10, A1, A2, A3, B3, A4, A5, K6 | P2_8, P2_7, ADC0_0..3, WAKEUP0, RTCX1, CLK2 | never touched | tied to VDD (C6, C10) / GND | AGREE (unused) | (ties) | |
| A9, B9, F7, G6, H4, H7, J10, K9 | P2_11, P2_12, P3_1, P3_2, PF_4, P6_0, P1_18, P1_19 | never touched | no net | AGREE (unused) | - | |
| - | P9_3 / GPIO4[15], P7_7 / GPIO3[15], P6_3 / GPIO3[2] | model 368's sensor enable / power and revision pins: OTHER-MODEL | no such ball on TFBGA100 | (none) | - | 368 is a board in a larger package |

Counts (table rows, a grouped row counts once; the 368-only row not counted):

| verdict | 4.218.1.15 | 10.109.1.15 |
|---|---|---|
| AGREE | 27 | 29, plus A10 / A8 / K1, which agree with S304_half (and S206_half's flash) but conflict in other pairs |
| NAME | 8 (K3, J5, E8, D8, H10, D9, D10, H6) | 8 (the same) |
| CODE-ONLY | 2 (G4; D6 + E6) | 2 (the same) |
| PCB-ONLY | 9 (K4, J1, F1, debug group; A10, J2, A8, K1, K2) | 4 (K4, J1, F1, debug group) |
| CONFLICT | 0 | 3 balls, pairing-dependent: A10 with S304_full; A10, A8, K1 with S206_full / S206_half (section 9) |

Every pin routine named above is byte-identical to the factory in both targets (`layout/t1_sweep.csv` PASS:
`peripherals_init` 636 B, `sensor_gpio_control` 272, `sgpio_pin_setup` 352, `xflash_bus_power_up` 164,
`xflash_ssp_init` 124, ...; only `xflash_identify` is BLOCKED_MAPPING, read from the disassembly), so the C
describes these routines faithfully even where the rest of the reconstruction is partial.

## 8. Devices the firmware talks to vs the parts

| device | firmware | board | verdict |
|---|---|---|---|
| main flash (SPIFI) | spifilib device table with JEDEC EF 40 16 (named "W25Q32FV"), at stored 0x1000128C (4.218) / 0x1000132C (10.109); addresses up to 0x142E0000, factory page 0x14020000 | U5 W25Q32JVZPIQ, 32 Mbit (EF 40 16) | AGREE |
| crystal | OscRateIn = 24,000,000 | X1 24 MHz | AGREE |
| buck | P1_10 = TPS62590 MODE (C comment) | U4 TPS62590, MODE on H6 | AGREE |
| MFi coprocessor | I2C0 400 kHz, 7-bit address 0x11, registers 0x00 (8 B) and 0x30 (2 B), reset pulse on P1_7; probed at every boot | **none on A** (B, C, D: U6 MFI337 / MFI343) | CODE-ONLY; harmless: the probe fails and model 603 selects plain USB anyway |
| sensor-board flash (10.109 only) | SSP0 master, RDID 0x9F: 0xEF7016 (W25Q32JV "-IM") or **0xC22016 (MX25L3233F)**; 160-byte manifest at 0x10000, magic 0xE5BBF702, 64K blocks mirrored to / restored into the SPIFI flash | S304_half / S206_half U3 MX25L3233FZBI-08G (C2 20 16), CS through U4 74AHC1G32 | AGREE (the CS sequence - ARESET_N low, then SCT_NSS low - is what the OR gate needs) |
| sensor | 320 x 240 class (342 x 260 frame), parallel bus on SGPIO, MCLK 48 MHz | S304_full / S304_half: the 23-land die (C's) | AGREE for S304_*; S206_* not supported (section 6) |
| USB | VID 0x289D PID 0x0011, "PIR324 Thermal Camera" | J2 micro-USB, L3 ECMF02 | AGREE |

The sensor's chip id is read from the sensor's data stream and the factory page (0x14020004), not from a pin:
not checked here.

## 9. Differences between the two firmwares, and the conflicts

### 9.1 4.218.1.15 vs 10.109.1.15 (and 10.9.1.31)

| item | 4.218.1.15 | 10.109.1.15 |
|---|---|---|
| straps, sensor bus, MCLK, ARESET_N, FPA_EN, shutter, BUCK_MODE, MFi probe | identical (same SFS values, same order) | identical |
| SSP0 / external flash | none | `xflash_*`: P1_1 SSP0_MISO, P1_2 SSP0_MOSI, P3_0 SSP0_SCK, P2_13 GPIO1[13] CS (output, idles HIGH, left HIGH), P1_4 input with pull-up; run at every boot, again on RPC 0xFB backups |
| pins left on SSP0 after boot | P1_1 / P1_2 / P1_3 / P1_4 / P2_13 / P3_0 in their reset state (inputs, pull-ups, input buffer off) | P1_2 / P3_0 stay SSP0 outputs, P2_13 an output HIGH, P1_1 / P1_4 inputs with pull-up |
| sensor boards it suits | S304_full (MCLK used: ~18 Hz) and S304_half (~9 Hz); its flash ignored | S304_half (flash found and used, ~9 Hz); S304_full electrically wrong (9.2) |

mosaic_18hz_10_9_1_31 (the older 18 Hz Mosaic, whose `xflash.c` 10.109.1.15 took over): scanned the same way (IDA
subs + a push-lr sweep, `work/fw_pins/fwA2/pins_10931.txt`): **its set of SCU / GPIO writes equals 10.109.1.15's**
(straps, SGPIO bus, shutter, MFi probe, and the same xflash SSP0 pins and CS). Its C uses the same function
names, so it adds no better names. Both xflash images therefore carry the conflicts below; 4.218.1.15 does not.

### 9.2 CONFLICTS (all with 10.109.1.15, and with 10.9.1.31 by the same code; none with 4.218.1.15)

1. **A + S304_full: A10 (P2_13) drives HIGH into GND.** `xflash_bus_power_up` makes P2_13 a GPIO output and
   `xflash_ssp_init` sets it HIGH (the flash deselected); S304_full ties P3.10 (= J3.16 SCT_NSS) to GND (user's S2
   answer 7a). Nothing makes P2_13 an input again (`xflash_bus_power_down` only gates the SSP0 clocks), so from
   every boot until the next reset a GPIO output sits shorted to ground (standard pad: up to 86.5 mA, I_OHS
   "drive HIGH; connected to ground", datasheet Table 10 p. 90 - a fault condition, not an operating point). The RDID transfer also drives K1 (MOSI) and A8 (SCK) into GND for a few microseconds (both end LOW). The
   firmware does notice that no flash answers (id 0x000000) but has already driven the pins. 4.218.1.15 never
   touches these pins.
2. **A + S206_full / S206_half: A10, K1, A8 driven against the 206 die's outputs.** The 206 die is the SPI master
   of its link (it drives SCLK, MOSI and its select / frame-sync land; the Compact builds read it with SSP0 as a
   slave, `s-f/docs/HARDWARE_BRINGUP.md` 18.1). 10.109.1.15 leaves P2_13 an output HIGH, P1_2 an SSP0 MOSI output
   and P3_0 an SSP0 SCK output (LOW), and later releases ARESET_N at capture start, so the running die drives
   those lines against A through the sensor board's R3 100R (up to ~20 mA a line). On S206_half the flash access
   itself is designed for this (die held in reset), but the pins are not released afterwards. (Neither firmware
   can take a picture from a 206 board anyway.)

Not conflicts, noted: the RW net carries a pull-down (H8) and two pull-ups (J9, K10) during capture; FPA_EN and
ARESET_N are undriven inputs with pull-ups (I_pu typ. 62 uA, Table 10) against the sensor boards' 22k pull-downs
(R5; R7 on the half boards) from reset - through the bootloader - until `device_mode_init_cycle` in `app_init`
(after the strap read), so the LP5907 EN level is undefined (~1 V) for that time; P1_0 stays an output LOW after
the strap probe; the I2C0 pads float while the MFi probe runs on A.

## 10. Naming proposals (nothing renamed)

The PCB names follow the family conventions (`schematic/reviews/naming_nets.md`: the connector table's names on J3
nets, port names on the MCU side of series parts, FLAG+ / FLAG-); the firmware names are guesses from before the
boards were known ("display", "SGPIO clock", "sensor reset" for the MFi reset). Proposal: keep every PCB net name;
rename the code to match.

| function | PCB net (keep) | firmware now (`T4/src/...`) | proposed code name |
|---|---|---|---|
| sensor master clock, K3 | `CLK0` -> `MCLK` | `sgpio_clock_enable` (gpio.c:225), `clk_setup_sgpio_48mhz` (clocks.c:760), `sgpio_clock_reenable` | `mclk_out_enable`, `mclk_setup_48mhz`, `mclk_out_idle` |
| sensor reset, J5 (+ K4) | `ARESET_N` | `gpio_1000569C` = `gpio_display_enable_set(enable)` (gpio.c:247, "display enable, active-low") | `sensor_reset_set(int hold)` (hold = 1 drives ARESET_N low) |
| sensor power, E8 | `FPA_EN` | `gpio_100056F8` = `gpio_power_reset_set(level)` (gpio.c:274, "power/reset") | `fpa_power_set(int on)` |
| both, per model | - | `scu_1000574C` = `scu_display_pins_init` (gpio.c:402, "display-controller pins") | `sensor_ctrl_pins_init` |
| shutter, D8 + H10 / D9 + D10 | `FLAG+` / `FLAG-` (MCU side of R8 / R9: `P1_17`, `P2_5`) | `sensor_gpio_control(gpio_sel)` (gpio.c:341; comment "two coils of a two-phase actuator") | `shutter_drive(step)`; comment: one coil, a direct pair (P2_3 / P2_4) and a 100R pair (P1_17 / P2_5) in parallel |
| buck mode, H6 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` (gpio.c:209) | `buck_mode_set(int force_pwm)` |
| MFi reset, G4 (no net on A; `CP_RST` on C) | (`CP_RST` on B / C) | `sensor_reset_pulse(deassert)` (i2c.c:146) | `cp_reset_pulse` |
| camera bus park / init / start | `FRAME`, `RW`, `PCLK`, `DATA0..7` | `sgpio_pin_config` (gpio.c:446), `sgpio_display_init` (gpio.c:497), `sgpio_pin_setup` (gpio.c:597); `sub_10008F2A` (with the 6-byte `device_set_streaming_off` stub in front) | `cam_bus_park`, `cam_bus_init`, `cam_bus_start`; `capture_start` for the stub + body (it starts streaming) |
| frame / line edges | `FRAME` (J4, J7), `RW` (K10, J9) | `PIN_INT0..3_IRQHandler` | comments: PIN_INT0 = FRAME rising (J4), PIN_INT1 = FRAME falling (J7), PIN_INT2 = RW rising (K10), PIN_INT3 = RW falling (J9) |
| sensor-board flash select, A10 | `SCT_NSS` | `xflash_set_cs(1, 13)` / `xflash_cs_*` (T10/src/xflash.c) | keep; comment "CS = SCT_NSS (A10, P2_13) through J3.16; with ARESET_N low" |
| board straps | (ties; `P2_9_P1_0`) | `peripherals_init`: model 297 / 603 / 714 / 368, "CREG scratch words" | comments: 297 = "PN 297" (B), 714 = "PN 714" (C, and D), 603 = A ("PCB604"); the four words are OTP bank 0 (0x40045000), not CREG |

## Where I am

Done 2026-12-10: sections 1-10 and the Summary. Scratch (git-ignored) `work/fw_pins/fwA2/`: `dis_scan.py`
(disassembler + constant tracker; `--dump`, `--func`, `--regions`), `callgraph.py`, `coverage.py`, `litcheck.py`,
outputs `pins_*.txt`, `mmio_*.txt`, `dump_*.txt` (4218, 10109, 10931), `t10931/` (10.9.1.31's image + a function
list from its IDA subs and push-lr starts). Open leads, not needed for the verdicts: whether the firmware has a
frame-interval timeout that a 9 FPS S304_half would trip (`T4/src/fsm.c`, the PIN_INT handlers `T4/src/isr.c:258`);
what the sensor's chip-id check (factory page 0x14020004) does with S304_half vs S304_full. Next: firmware inventory (sections 3-4). Findings so far (scratch
`work/fw_pins/fwA2/pins_4218.txt`, `pins_10109.txt`): the SCU / GPIO / PIN_INT accesses of the two images are
identical; the board-model straps are P6_5 + P6_9 then a P1_0 -> P2_9 loop probe (603 vs 714) and a revision
code from P6_4 / P6_1 / P6_11 (`peripherals_init`, 4.218 stored 0x100084D8); board A reads as model 603,
revision 0. No SSP access at all (parallel SGPIO bus only).
