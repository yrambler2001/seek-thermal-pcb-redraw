# Firmware vs PCB: family-wide signal name table (agent nm, 2026-12-10)

Scope: one row per signal FUNCTION across boards A, B, C, D and the five sensor boards (S206_full,
S206_half, S304_full, S304_half, S304_full_27) and the eleven firmware targets checked in
`fw_pins_{A1,A2,A3,B,C,D,1300}.md`. For each function: one proposed shared name, the current PCB net name per
board, the firmware identifiers (file:line), what would change, notes. Misleading / wrong firmware names
are listed separately. **Rename nothing** (this is a proposal only). **U2 stays LPC4330** (the user, 2026-12-10;
the 43S30 strings in some dumps are build-target names): nothing here raises it.

Sources: `schematic/reviews/fw_pins/fw_pins_{A1,A2,A3,B,C,D,1300}.md`, `schematic/reviews/naming_nets.md`,
`schematic/rename/*_nets.yaml`, `<board>/decisions/nets.yaml`, `SCHEMATIC.md`, firmware `s-f/targets/*`.

## Summary

- **28 functions** (F1-F28), unchanged by A3 / 1300 (no new function, no new PCB name). The PCB names already
  follow one family convention and the firmware confirms their meaning everywhere (`SCT_NSS` is the SCT's input in
  the four SSP-slave firmwares, `RW` is the bus direction, `MISO` / `MOSI` fit both the die-as-master and the
  flash-as-slave use). Proposal: **keep the PCB names, rename the firmware**. 18 rows already agree (or the firmware
  has no name); in 10 the firmware's words differ. Per-target status of m3824, m31025, c1300: section 8a.
- **PCB renames implied: 3 nets, one function**: the B10-H1 link (`Net-(U2G-P1_0)` on A, B, D) -> `SSP0_SSEL`
  (or back to `P2_9_P1_0`); it is not a series stub, and in four firmwares (xr, m8, m3824, c1300) it carries the
  SCT-made SSP0 select (in five others only a 603 board marker). The other KiCad automatic names (68 on six boards,
  41 on firmware-driven lines; fwB's `Net-(U2F-P1_17)` / `Net-(U2F-P2_5)` among them) come from the 13a sync, where
  the drafters left series stubs unlabelled; kept unless the user wants them labelled (O2). Two PCB-only name splits
  with no firmware link: `USB_GND_CONN` (labelled on D only) and the die test land (`U3_4` vs `Net-(TP*-Pad1)`) (O4).
- **Firmware renames implied: 20 identifiers** (each in up to 11 targets), 7 comment / doc fix groups, 1 code slip
  noted (c1300's direction bits, W13), and 3 misnamed target folders (names only).
- **Firmware names WRONG about the hardware** (section 8.1): `gpio_display_enable_set` / "display enable" and c1300's
  `display_enable_set` / "P5_2 enable line" = the sensor reset `ARESET_N` (enable = 1 holds the sensor in reset);
  `sensor_reset_pulse` = the MFi chip's reset `CP_RST` (P1_7, or P0_1 in c1300); `gpio_p1_10_set` drives P1_12 in
  xr, m8, m3824 and c1300; the comments' "P1_2" / "P0_14" (= P1_9 / P2_10; P1_2 is another real pin, BOOT1 / MOSI);
  "two coils of a two-phase actuator" (one coil, two parallel drive pairs); `clk_setup_sgpio_48mhz` / "BASE_PERIPH
  ... for SGPIO" (the sensor MCLK on CLKOUT, 60 / 72 MHz in m8, m3824 / mff); P2_9 called an "SCT capture input"
  (CTOUT_3, an output); `scu_config_pin_group` / `scu_pin_apply` / `scu_pin_table` (CCU clocks, no pins);
  `cgu_base_enable` (powers the PLL down); `FRAME_RATE.md`'s 12 MHz crystal (24 MHz); the target folders
  `compact_8hz_3_8_1_24` / `compact_pro_3_10_1_25` (+ its bootloader folder), which fwA3 confirms are Mosaic
  (Starter-Kit) builds for A; m10109's "206x156" file name.
- **Boards genuinely differ** (one name, different ball): sensor reset F5 on B / J5 elsewhere; `BUCK_MODE` K7 on B /
  H6 elsewhere; `CP_RST` G1 on B / G4 on C (the firmware family knows both: c1300 pulses G1, all later images G4);
  J4 is `CAM_SCT_NSS` on B but `FRAME` on A / C / D; no B10-H1 link on C.
- **Open choices** O1-O5 (section 9): keep `X` / `CAM_X` (recommended); label the auto-named stubs or not; the link's
  name (`SSP0_SSEL` recommended / `P2_9_P1_0` / auto); the two PCB-only splits; whether the firmware repo adopts the
  names (c1300's `clkout_*` names are a ready model for F1).

## Progress

- [x] 1. Inputs read (seven pin reports, naming rules, SC0a answers); conventions of this table (section 1)
- [x] 2. Sensor interface (clock, reset, power enable, SPI, frame / line sync, data bus)
- [x] 3. Shutter / flag drive
- [x] 4. Power and buck control
- [x] 5. MFi / I2C
- [x] 6. Flash SPIFI, sensor-board flash, USB, straps, boot pins, crystal, debug, LEDs / buttons
- [x] 7. Auto names still in nets.yaml
- [x] 8. Firmware names that are WRONG about the hardware (and the mere style differences)
- [x] 9. Counts, open choices, Summary
- [x] 10. Addendum (section 8a): `fw_pins_A3.md` (m3824, m31025) and `fw_pins_1300.md` (c1300): per-row identifiers and status
- [x] 11. Sections 1, 5, 6, 8, 9 and the Summary updated for the three targets; the user's LPC4330 decision noted

## 1. Inputs and conventions of this table

**Inputs.** The five pin reports (`fw_pins_A1.md`: board A vs mff / m9 / m8 + bootloaders; `fw_pins_A2.md`: A vs
m4218 / m10109; `fw_pins_B.md`; `fw_pins_C.md`; `fw_pins_D.md`; added in a second pass: `fw_pins_A3.md`: A vs
m3824 / m31025, `fw_pins_1300.md`: B vs c1300), `schematic/reviews/naming_nets.md` (rules R1-R8 and
the user's SC0a answers q1-q8, q13), `schematic/rename/<board>_nets.yaml` (the 106 renames, applied 2026-12-04) and
`<board>_sync.yaml` (the 13a sync to KiCad's names), the nine `<board>/decisions/nets.yaml` as they are today
(dump: `work/fw_pins/nm/nets_all.txt`, script `work/fw_pins/nm/dump_nets.py`), `SCHEMATIC.md` (SC0a, 13a, sync notes).
Firmware identifiers were re-located in `s-f/targets/<t>/src/` by a grep of each target (definition lines below are
the C function heads; the reports' line numbers were checked against them).

**Firmware targets (short names).** All paths are `s-f/targets/<t>/src/<file>:<line>`.

| short | target | board | capture path |
|---|---|---|---|
| cpff | `compact_pro_ff_18hz_4_18_2_0` (+ `compact_pro_ff_bootloader`) | C | SGPIO, 304 die |
| xr | `compact_xr_8hz_4_8_2_1` (+ `compact_xr_bootloader`) | B | SSP0 slave + SCT, 206 die |
| mff, m9 | `mosaic_ff_27hz_2_27_1_33`, `mosaic_18hz_10_9_1_31` (+ `mosaic_ff_bootloader`, `mosaic_9hz_bootloader`) | A | SGPIO, 304 die; xflash |
| m8 | `mosaic_8hz_8_108_1_19` (+ `mosaic_8hz_8_108_1_19_bootloader`) | A | SSP0 slave + SCT, 206 die; xflash |
| m4218, m10109 | `mosaic_18hz_4_218_1_15`, `mosaic_18hz_10_109_1_15` (no bootloader target) | A | SGPIO, 304 die; m10109 xflash |
| nano | `nano_300_27hz_44_27_3_10` (+ `nano_300_bootloader`) | D | SGPIO, 304 die |
| m3824 | `compact_8hz_3_8_1_24` (no bootloader target): **Mosaic** 3.8.1.24 (fwA3: Starter-Kit build; the folder name says "compact", W10) | A + S206_full | SSP0 slave + SCT, 206 die; = m8 without xflash |
| m31025 | `compact_pro_3_10_1_25` (+ `compact_pro_3_10_1_25_bootloader`): **Mosaic** 3.10.1.25 (same, W10) | A + S304_full | SGPIO, 304 die; = m4218 |
| c1300 | `compact_8hz_1_3_0_0` (+ `compact_8hz_1_3_0_0_bootloader`, layout only): Seek Compact 1.3.0.0, Oct 2014 (`fw_pins_1300.md`) | B only (hard-wired, no model straps) | SSP0 slave + SCT, 206 die |

In the cells, `gpio.c` 235 cpff / 286 xr ... means `s-f/targets/<that target>/src/gpio.c:<line>`. m9 has the same
lines as mff, m10109 the same as m4218 unless given.

**PCB names.** As stored in `<board>/decisions/nets.yaml` today. KiCad adds a sheet path to local labels
(`/Camera/CAM_ARESET_N` on B / C, `/Sensor/CAM_ARESET_N` on S304_full, plain `CAM_ARESET_N` on S304_half where the
label is global): per q13 the label text is the name, so the table drops the sheet path. `Net-(...)` names are
KiCad's automatic names (section 7). "-R4-" = through that series part.

**The PCB convention kept** (user's SC0a answers, `naming_nets.md` R2 / R3): a camera signal has ONE base name, the
connector table's (`ARESET_N`, `MCLK`, `DATA0` ...). It is used bare on every net that touches the board-to-board
connector (A, D, the sensor boards' P3 side) and with the `CAM_` prefix on the complete boards B / C and on the die
side of the sensor boards' series parts. The two spellings name different copper on the sensor boards (P3 side and
die side of L1 / R1 / R3), so `CAM_` cannot be dropped there; on the main boards it marks "die on this board". This
table therefore proposes the base name per function and treats `X` / `CAM_X` as the same name; it does not propose
to merge them (that would undo q2-q8 and needs a different suffix on the sensor boards). Open choice O1 in section 9.

**"Proposed name" and "what changes".** PCB rename = a net name change in `<board>/decisions/nets.yaml` (label on the
schematic); firmware rename = a C identifier or comment in `s-f` (the owner's repo; names do not change the bytes, but
`functions.csv` / `target.json` / IDA name maps carry the names too). Rename nothing now.

## 2. Sensor interface

Marks in the firmware column: **[W]** = the name or comment is wrong about the hardware (section 8.1); **[M]** =
misleading or only a style difference (section 8.2). Balls: U2 ball, port pin. **m3824, m31025 and c1300** are not
repeated in the cells of sections 2-6: their identifiers and status per row are in section 8a (same function names,
except c1300's own `display_enable_set` / `clkout_*` / `i2c_dev_init`).

| # | Function | Proposed name | PCB net now, per board | Firmware identifiers (file:line per target) | What would change | Note |
|---|---|---|---|---|---|---|
| F1 | Sensor master clock (CLK0 = CLKOUT, BASE_OUT from the audio PLL, runs only while streaming) | `MCLK`; `CAM_MCLK` on B / C / die side; MCU side of R4 `CLK0` | A: K3 `Net-(U2E-CLK0)` -R4 100R- `MCLK` (J3.18). B: K3 `CAM_MCLK` direct to die land 12. C: K3 `Net-(U2E-CLK0)` -R4- `CAM_MCLK` (U3.17). D: as A. S206_full: P3.8 `MCLK` direct to die land 12 (+ J1.9). S206_half: `MCLK` -R1 (DNP)- `CAM_MCLK` (from X1 16 MHz). S304_full: `MCLK` -R1 51R- `CAM_MCLK` (die 17). S304_half: `MCLK` -R1 (DNP)- `CAM_MCLK` (X1 24 MHz). S304_full_27: `MCLK` -R1- `CAM_MCLK` | `sgpio_clock_enable` `gpio.c` 213 cpff / 264 xr / 213 mff / 263 m8 / 225 m4218 / 213 nano, comment "enable the SGPIO clock-out pin" one line above **[M]**; `sgpio_clock_reenable` `gpio.c` 283 cpff / 338 xr / 284 mff / 337 m8 / 295 m4218 / 342 nano: it STOPS MCLK (BASE_OUT back to the IRC, powered down) **[M]**; `clk_setup_sgpio_48mhz` `clocks.c` 755 cpff / 573 xr / 755 mff / 478 m8 / 760 m4218 / 765 nano: starts MCLK at the target's rate (m8's own rate word 60,000,000; mff 72 MHz; m4218 / m9 48 MHz, per fwA1 / fwA2) **[W]** for "48mhz" on m8 / mff; its comment "bring up BASE_PERIPH at 48 MHz for SGPIO" `clocks.c` 754 cpff / 764 nano **[W]** (it is BASE_OUT = CLKOUT). xr has no SGPIO at all and still uses these names | Firmware: rename to e.g. `cam_mclk_init` / `cam_mclk_stop` / `cam_mclk_start`, fix the comment. PCB: none | The function is the sensor's clock, not an SGPIO clock (the SGPIO slices run from PCLK). The MCU-side stub of R4 has KiCad's auto name (section 7) |
| F2 | Sensor reset, active low (low while idle / standby, released for streaming) | `ARESET_N`; `CAM_ARESET_N` on B / C / die side | A: J5 P1_9 + K4 P1_6 `ARESET_N` (J3.10). B: **F5 P2_2** + K4 P1_6 `CAM_ARESET_N` (die land 7). C: J5 P1_9 + K4 `CAM_ARESET_N` (U3.13). D: as A. S206_full: P3.16 `ARESET_N` direct to die land 7 (+ J1.5). S206_half: `ARESET_N` to die land 7 + U4.1 (OR gate input A) + R7 22k pull-down. S304_full: `ARESET_N` -L1- `CAM_ARESET_N` (die 13). S304_half: `ARESET_N` -L1- `CAM_ARESET_N` (die 13 + U4.1 + R7). S304_full_27: `ARESET_N` -L1- `CAM_ARESET_N` | `gpio_display_enable_set(int enable)` `gpio.c` 235 cpff / 286 xr / 235 mff / 285 m8 / 247 m4218 / 235 nano (IDA alias `gpio_1000569C`), comment "display enable (active-low)": `enable = 1` drives the pin LOW = reset asserted **[W]**; the comment's pin list "603/714 -> P1_2, 297 -> P5_2, 368 -> P4_15" `gpio.c` 234 cpff / 285 xr / 234 mff / 284 m8 / 246 m4218 / 234 nano **[W]** (GPIO1[2] = P1_9, GPIO5[2] = P2_2, GPIO4[15] = P9_3); `scu_display_pins_init` `gpio.c` 396 cpff / 481 xr / 397 mff / 484 m8 / 402 m4218 / 455 nano (IDA `scu_1000574C`), "display-controller pins" = this reset + F3 **[M]**; inline in xr / m8 `app_init.c` 363 (297: P2_2) / 366 (603: P1_9) xr, 495 / 498 m8. K4 P1_6 = SCT `CTIN_5` in xr / m8 (`capture_engine_target.c` 964 xr / 794 m8), untouched by the SGPIO firmwares | Firmware: rename to e.g. `cam_reset_set(int assert)` (keeps the polarity: 1 = reset held, pin low) and `cam_ctrl_pins_init`; comments "P1_9 (GPIO1[2])". PCB: none | **Boards differ**: on B the reset is ball F5 (P2_2), which is `DATA6`'s MCU-side ball on A / C / D; the firmware follows by model (297 vs 603 / 714). K4 is a second ball on the same net on all four |
| F3 | Sensor-board power enable (the sensor board's own LP5907 EN; on the half boards also FLASH_VCC) | `FPA_EN` | A: E8 P2_10 `FPA_EN` (J3.14). B: E8 no net (no switched sensor supply). C: E8 no net. D: E8 no net, J3.14 no net. S206_full, S206_half, S304_full, S304_half: P3.12 `FPA_EN` to U2 EN + R5 22k pull-down (S206_full + J1.7, S304_full + TP1). S304_full_27: `FPA_EN` P3.12 alone (no LDO) | `gpio_power_reset_set(int level)` `gpio.c` 262 cpff / 317 xr / 262 mff / 316 m8 / 274 m4218 / 264 nano (IDA `gpio_100056F8`), "power/reset GPIO": only ever called with 1 = power on, never a reset **[M]**; its comment "603/714 -> P0_14 ... 368 -> P3_15" `gpio.c` 260 cpff / 315 xr / 260 mff / 314 m8 / 272 m4218 / 262 nano **[W]** (GPIO0[14] = P2_10, GPIO3[15] = P7_7); inline in m8 `app_init.c:500`, xr `app_init.c:368` (model 603 only: not on B); the m8 bootloader drives it high before its sensor-board probe (`mosaic_8hz_8_108_1_19_bootloader/src/boot_select.c:286-328`) | Firmware: rename to e.g. `fpa_en_set(int on)`; comment "P2_10 (GPIO0[14])". PCB: none | Only A's pairs use it; on C and D the firmware drives an open ball (CODE-ONLY in fwC / fwD) |
| F4 | Sensor select (206 die's SPI select = SCT input; sensor-board flash chip select through the OR gate) | `SCT_NSS` (q3 b); `CAM_SCT_NSS` on B / die side | A: A10 P2_13 + J2 P1_4 `SCT_NSS` (J3.16). B: A10 + J2 + **J4 P1_5** `CAM_SCT_NSS` (die land 8). C: A10, J2 no net. D: as A (no copper behind S304_full_27's P3.10). S206_full: P3.10 `SCT_NSS` -R3 100r- `CAM_SCT_NSS` (die land 8, + J1.8). S206_half: the same; the die side also feeds U4.2 (OR gate B) + R6 22k pull-up. S304_full: P3.10 on GND. S304_half: `SCT_NSS` to U4.2 + R6 22k pull-up. S304_full_27: `SCT_NSS` P3.10 alone | xflash chip select (mff, m9, m8, m10109, m8 bootloader), P2_13 = GPIO1[13] output: `xflash_set_cs(int port, u8 pin)` `xflash.c` 733 mff / 568 m8 / 735 m10109, `g_xflash_cs_port` / `g_xflash_cs_pin` (`xflash.c` 200-201 m10109, `stubs.c` 612-613 mff), `xflash_cs_pulse` / `_assert` / `_release` (`xflash.c:237` m10109). SCT input `CTIN_4` in the 206 capture (`capture_engine_target.c` 963 xr / 793 m8). xr bootloader `board_init_xr` (`compact_xr_bootloader/src/boot_main.c:251`, P2_13 output at 270-272) as a flash CS. Unused by cpff, m4218, nano | none | The firmware confirms the table name: an SCT input in the SSP-slave firmwares, a select in the flash firmwares. **Boards differ**: B adds J4 (P1_5) to this net, while J4 is a `FRAME` ball on A / C / D. Land 8's direction on B is fwB's Q2 (a conflict, not a name) |
| F5 | SPI data, LPC P1_2 (BOOT1) side | `MOSI`; `CAM_MOSI` on B / die side | A: K1 P1_2 `MOSI` direct (J3.22). B: K1 `CAM_MOSI` (die land 10). C: K1 no net. D: as A (dead at the sensor). S206_full: P3.4 `MOSI` -R3- `CAM_MOSI` (land 10, + J1.11). S206_half: the same + the flash's SI on the die side. S304_full: GND. S304_half: `MOSI` to U3.5 SI. S304_full_27: alone | SSP0_MOSI: master output for the sensor flash (`xflash_bus_power_up` `xflash.c` 289 mff / 170 m8 / 290 m10109, SFSP1_2 = 0x05), slave input in the 206 capture (`capture_engine_target.c` 1150 xr / 985 m8, 0x45; idle `capture_ssp_pins_idle` 259 xr / m8); xr bootloader `boot_main.c:251-279` | none | SPI names are relative to the bus master: the 206 die is the master in xr / m8 (MOSI = die -> LPC), the LPC is the master for the flash; the names fit both |
| F6 | SPI data, LPC P1_1 (BOOT0) side | `MISO`; `CAM_MISO` on B / die side; MCU side of R2 `P1_1` | A: K2 P1_1 `Net-(U2E-P1_1{slash}BOOT0)` -R2 100R- `MISO` (J3.12). B: K2 `CAM_MISO` (die land 9). C: K2 no net. D: as A. S206_full: P3.14 `MISO` -R3- `CAM_MISO` (land 9, + J1.6). S206_half: the same + the flash's SO. S304_full: GND. S304_half: `MISO` to U3.2 SO. S304_full_27: alone | SSP0_MISO: input for the flash (SFSP1_1 = 0x45, `xflash_bus_power_up`), slave output in the 206 capture (`capture_engine_target.c` 1148 xr / 984 m8, value 5) | none (the R2 stub's auto name: section 7) | |
| F7 | SPI clock | `SCLK`; `CAM_SCLK` on B / die side | A: A8 P3_0 + J1 P1_3 `SCLK` (J3.20). B: A8 + J1 `CAM_SCLK` (die land 11). C: no net. D: as A. S206_full: P3.6 `SCLK` -R3- `CAM_SCLK` (land 11, + J1.10). S206_half: the same + the flash's SCLK. S304_full: GND. S304_half: `SCLK` to U3.6. S304_full_27: alone | SSP0_SCK (P3_0 function 4): master output for the flash (0x04), slave input in the 206 capture (0x44: `capture_engine_target.c` 267 / 1152 xr, 267 / 987 m8) | none | |
| F8 | 304 parallel data bus, bidirectional (SGPIO0-7; read while RW is high, driven while RW is low) | `DATA0`..`DATA7`; `CAM_DATA0`..`7` on C / die side; MCU side of L2 / L5 `P0_0` `P0_1` `P1_15` `P1_16` `P2_0` `P2_1` `P2_2` `P2_6` (R4, q7) | A, D: G2 G1 K8 H9 G10 G7 F5 G9 as `Net-(U2E-P0_0)` ... `Net-(U2E-P2_6)` -L2 / L5- `DATA0`..`DATA7` (J3.15 ... J3.1). C: the same balls and auto names -L2 / L5- `CAM_DATA0`..`7` (die lands 12..5). B: no bus (F5 is the reset, F2). S206_full, S206_half: `DATA0`..`7` on P3's odd row, open (q5). S304_full, S304_half, S304_full_27: `DATAn` -L2 / L3- `CAM_DATAn` | `sgpio_pin_setup` `gpio.c` 592 cpff / 593 mff / 597 m4218 / 599 m10109 / 658 nano; `sgpio_pin_config` (park) `gpio.c` 440 cpff / 441 mff / 446 m4218 / 501 nano; `sgpio_display_init` `gpio.c` 491 cpff / 492 mff / 497 m4218 / 552 nano **[M]** ("display" = the sensor); not in the xr / m8 images | Firmware: `sgpio_display_init` -> e.g. `sgpio_cam_init` (the other two names are right: they set SGPIO pin functions). PCB: none | Bit order SGPIOn = DATAn confirmed on A, C, D. The eight MCU-side stubs have auto names (section 7) |
| F9 | Pixel clock from the sensor (SGPIO10 = the slices' shift clock) | `PCLK`; `CAM_PCLK` on C / die side; MCU side of R5 (C) `P1_14` | A, D: J8 P1_14 `PCLK` direct (J3.23). C: J8 `Net-(U2E-P1_14)` -R5 100R- `CAM_PCLK` (die 16). B: J8 no net. S206_*: `PCLK` P3.1 open. S304_*: `PCLK` -L1- `CAM_PCLK` | in `sgpio_pin_setup` (above), comment "clock pin"; not in xr / m8 | none | |
| F10 | Frame / row sync from the sensor (SGPIO8 qualifier + rising and falling pin interrupts) | `FRAME`; `CAM_FRAME` on C / die side | A, D: J4 P1_5 + J7 P1_11 + K7 P1_12 `FRAME` (J3.19). C: the same three balls `CAM_FRAME` (die 14). **B: no FRAME** (K7 = `BUCK_MODE`, J4 = `CAM_SCT_NSS`, J7 open). S206_*: `FRAME` P3.5 open. S304_*: `FRAME` -L1- `CAM_FRAME` | `PIN_INT0_IRQHandler` (J4 rising, "per-row SGPIO capture") `isr.c` 249 cpff / 250 mff / 258 m4218 / 262 nano; `PIN_INT1_IRQHandler` (J7 falling, "frame-sync edge") `isr.c` 163 cpff / 164 mff / 165 m4218 / 176 nano; "frame-sync / control pin" comments in `sgpio_display_init` | none (firmware comments may name the line: PIN_INT0 = FRAME rise on J4, PIN_INT1 = FRAME fall on J7) | The handler names mix "row" and "frame"; nothing in the code proves a better name than the table's. **Boards differ** on B (above). m8 drives K7 as a buck MODE output on A: fwA1 conflict 1, not a name |
| F11 | Bus direction from the sensor (rising: tri-state the bus; falling: the MCU drives a calibration line) | `RW`; `CAM_RW` on C / die side | A, D: H8 P1_13 + J9 P6_2 + K10 P1_20 `RW` (J3.21). C: the same `CAM_RW` (die 15). B: no net. S206_*: `RW` P3.3 open. S304_*: `RW` -L1- `CAM_RW` | `PIN_INT2_IRQHandler` (K10 rising, "end-of-row") `isr.c` 302 cpff / 303 mff / 307 m4218 / 315 nano; `PIN_INT3_IRQHandler` (J9 falling, "refill") `isr.c` 349 cpff / 350 mff / 364 m4218 / 362 nano; H8 only parked | none | The firmware confirms the meaning of RW (low = the MCU writes, high = the sensor drives) |

## 3. Shutter (one coil TH1 / TH2 on the sensor board or on B / C; two drive pairs)

The firmware drives two complementary pairs: the "high" pair P2_3 / P2_4 (D8 / D9, wired straight to the coil) and
the "low" pair P1_17 / P2_5 (H10 / D10, through R8 / R9 100R). P2_3 and P1_17 always get the same level, P2_4 and
P2_5 the other one, so both pairs drive the same coil the same way (all five reports agree).

| # | Function | Proposed name | PCB net now, per board | Firmware identifiers | What would change | Note |
|---|---|---|---|---|---|---|
| F12 | Shutter coil terminal "+" (TH2), driven direct by D8 P2_3 and through R8 100R by H10 P1_17 | `FLAG+` (q1); MCU side of R8 `P1_17` | A-D: D8 `FLAG+`; H10 `Net-(U2F-P1_17)` -R8- `FLAG+`; C3 (A, D) / C11 (B, C) 100n across the coil. A, D: `FLAG+` = J3.6. B, C: `FLAG+` = TH2.1. All five sensor boards: P3.20 `FLAG+` = TH2.1 (S206_full + J1.3, S304_full + TP2) | `sensor_gpio_control(unsigned gpio_sel)` `gpio.c` 335 cpff / 414 xr / 336 mff / 417 m8 / 341 m4218 / 394 nano **[M]** ("sensor"; it drives the shutter); its comment "two complementary pairs: two coils of a two-phase actuator under wave drive" `gpio.c` 323 cpff / 402 xr / 324 mff / 405 m8 / 329 m4218 / 382 nano and `include/sequencer.h:428` (all six) **[W]**; `SHUTTER_COAST` "both coils released" `include/sequencer.h:449` **[W]** (wording); per-selector record `fsm_sensor_clamp_t` with fields `low` / `high` (`include/fsm.h:7-11`, all six) **[M]** (they are the 100R pair and the direct pair, not levels); `fsm_sensor_config_t.mode_a` (`include/fsm.h:15`) = the shutter polarity **[M]**; selector names `SHUTTER_OPEN_STROKE` ... `SHUTTER_HOLD_CLOSED` (`include/sequencer.h:445-448`) fit | Firmware: rename to e.g. `shutter_drive(sel)`, fields `direct` / `via_100r`, `mode_a` -> `shutter_polarity`; comments "one coil, a direct pair and a 100R pair". PCB: none | The R8 stub's auto name: section 7. FLAG+ carries no fixed open / close meaning (the polarity is per unit) |
| F13 | Shutter coil terminal "-" (TH1), driven direct by D9 P2_4 and through R9 100R by D10 P2_5 | `FLAG-` (q1); MCU side of R9 `P2_5` | A-D: D9 `FLAG-`; D10 `Net-(U2F-P2_5)` -R9- `FLAG-`. A, D: J3.8. B, C: TH1.1. Sensor boards: P3.18 `FLAG-` = TH1.1 (S206_full + J1.4, S304_full + TP17) | as F12 | as F12 | as F12 |

## 4. Power and buck control

| # | Function | Proposed name | PCB net now, per board | Firmware identifiers | What would change | Note |
|---|---|---|---|---|---|---|
| F14 | Buck converter U4 (TPS62590) MODE: 1 = forced PWM (full-speed power mode), 0 = power save; R1 pull-down holds it low until driven | `BUCK_MODE` | A: **H6 P1_10** `BUCK_MODE` (U4.2, R1 237k to GND). B: **K7 P1_12** `BUCK_MODE` (U4.2, R1 237k); H6 tied to GND. C: H6 `BUCK_MODE` (R1 100k per fwC). D: H6 `BUCK_MODE` (R1 237k) | `gpio_p1_10_set(int force_pwm)` `gpio.c` 197 cpff / 245 xr / 197 mff / 244 m8 / 209 m4218 / 197 nano; head comment "drive P1_10 / GPIO_PORT_B_35_ ... MODE pin for the TI TPS62590DRV" (one to six lines above). xr and m8 write **P1_12** (SFSP1_12, GPIO1[5]; the body comment in xr `gpio.c:251-255` says so) **[W]** for xr / m8 (name and head comment say P1_10); called from the power-mode code (`clocks.c` 1003-1063 cpff) | Firmware: rename to e.g. `buck_mode_set(int force_pwm)` (the pin moves with the board; the function stays). PCB: none | **Boards differ**: B has the MODE line on K7 (P1_12), A / C / D on H6 (P1_10); xr and c1300 follow B. m8 and m3824 drive K7 on A (fwA1 conflict 1, fwA3 conflict 1). The name is the same on all four |

Supplies (`VIN`, `VIN_A`, `+2V8`, `+2V8_CAM`, `VDD`, `FLASH_VCC`): no firmware control (U1 EN is tied to its input on A-D;
the sensor boards' LDO EN is F3). Nothing to name.

## 5. MFi coprocessor and I2C0

| # | Function | Proposed name | PCB net now, per board | Firmware identifiers | What would change | Note |
|---|---|---|---|---|---|---|
| F15 | I2C0 to the MFi coprocessor U6 (dedicated open-drain pads D6 / E6, 400 kHz) | `I2C0_SCL` / `I2C0_SDA` | B, C: `I2C0_SCL` / `I2C0_SDA` to U6.6 / U6.2 (MFI337S3959), R11 / R10 2.2k to VDD. D: the same names to U6.A1 / U6.B1 (MFI343S00176), R6 / R7 2.2k to +2V8. A: D6 / E6 no net (no U6) | `i2c_init` `i2c.c` 255 cpff / 227 xr / 256 mff / 239 m8 / 256 m4218 / 303 nano (`SFSI2C0` = 0x808), `i2c_deinit` `i2c.c` 169 cpff / 102 xr / 170 mff / 110 m8 / 170 m4218 / 214 nano; address 7-bit 0x11 (cpff, xr, mosaic) / 0x10 (nano); comments name the part "Apple MFI APN337S3959" (`i2c.c:1-2` all) **[M]** | none (firmware comment may give the marking MFI337S3959; D's part is MFI343S00176, fwD Q1) | Names agree. A: the probe runs into open pads (CODE-ONLY) |
| F16 | MFi coprocessor reset (U6 RST; its level at reset also selects the I2C address) | `CP_RST` | B: **G1 P0_1** `CP_RST` to U6.7, no resistor (no firmware drives G1; RST sits on P0_1's internal pull-up). C: **G4 P1_7** `CP_RST` to U6.7. A: G4 no net (no U6). D: G4 no net (MFI343 has no reset ball) | `sensor_reset_pulse(int deassert)` `i2c.c` 145 cpff / 78 xr / 146 mff / 86 m8 / 146 m4218 / 190 nano **[W]** (it resets the MFi chip, not the sensor); its body comment "GPIO_PORT_B_32_ is the reset pin for the Apple MFI APN337S3959" `i2c.c` 152 cpff / 85 xr / 153 mff / 93 m8 / 153 m4218 / 197 nano (right); every target pulses **P1_7** (G4) | Firmware: rename to e.g. `cp_reset_pulse`. PCB: none | **Boards differ**: B's U6 RST is on G1 (P0_1), C's on G4 (P1_7); every firmware from 1.3.0.8 on pulses G4, so under xr the pulse goes to an open ball on B (fwB conflict 3); B's first firmware c1300 pulses G1, as wired (`fw_pins_1300.md` 6). The name `CP_RST` fits both boards |

## 6. Flash, USB, straps, boot pins, crystal, debug, LEDs

| # | Function | Proposed name | PCB net now, per board | Firmware identifiers | What would change | Note |
|---|---|---|---|---|---|---|
| F17 | Main flash U5 on SPIFI (boot device, XIP at 0x14000000) | `SPIFI_CS`, `SPIFI_SCK`, `SPIFI_MOSI`, `SPIFI_MISO`, `SPIFI_SIO2`, `SPIFI_SIO3` | A-D: E7 P3_8, A7 P3_3, D7 P3_7, C7 P3_6, B7 P3_5, B8 P3_4 under these names (sheet `/MCU/`) to U5 | only the bootloaders set the pins: `compact_pro_ff_bootloader/src/boot_main.c:344-349`, `compact_xr_bootloader/src/boot_main.c:319-324`, `nano_300_bootloader/src/boot_main.c:445-450`, `mosaic_ff_bootloader/src/boot_main.c:344-349`, `mosaic_8hz_8_108_1_19_bootloader/src/boot_select.c:196-201` (register names SFSP3_3..8 only); applications use the SPIFI block through spifilib | none | The datasheet's function names on both sides. `SPIFI_CS` is active low without `_N`: the family keeps the datasheet name (fwB), no change proposed |
| F18 | Sensor-board flash select after the OR gate (`FLASH_CS_N` = `SCT_NSS` OR `ARESET_N`) and its supply | `FLASH_CS_N`, `FLASH_VCC` | S206_half, S304_half: U4 output -> U3 CS# `FLASH_CS_N`; `FLASH_VCC` = +2V8_CAM through R2 (on while FPA_EN is high). Other boards: none | the xflash driver (mff, m9, m8, m10109; m8 bootloader): `xflash_bus_power_up` (`xflash.c` 289 mff / 170 m8 / 290 m10109) holds `ARESET_N` low (`gpio_display_enable_set(1)`) and selects with P2_13 (F4); device ids in `xflash_data.c` (mff: 70-79, per fwA1) | none | The firmware's sequence (FPA_EN high, ARESET_N low, then SCT_NSS low) is exactly what the gate needs (fwA1, fwA2) |
| F19 | USB0 data | `USB0_DP` / `USB0_DM`; connector side `USB_DP_CONN` / `USB_DM_CONN` (D after its switch U7: `USB_DP_SW` / `USB_DM_SW`) | A-D: E1 / E2 `USB0_DP` / `USB0_DM` (sheet `/USB/`) -> ECMF02 -> the connector-side names | ROM USB device stack (`usb_core.c` etc.); no pin names in code | none | |
| F20 | USB0 VBUS sense | `VBUS` | A-D: E3 `VBUS` | ROM stack | none | |
| F21 | USB0 ID | `USB0_ID` | A, B, C: F1 `USB0_ID` to the micro-USB ID pin. D: F1 open (USB-C) | never read (device only) | none | |
| F22 | Board-model straps (read with the internal pull-up: open = 1) | no net name (ties); proposed schematic note "model strap" | P6_5 (F9) / P6_9 (F8): A open / `GND`; B open / open; C `GND` / open; D `GND` / `VDD` | `peripherals_init` `periph_init.c:45` (50 nano), variables `strap_hi` / `strap_lo` (`periph_init.c` 70-71; 75-76 nano) **[M]**; xr and m8 read only P6_9, inline in `app_init.c` 301 xr / 433 m8. Model codes: B 297, A 603, C 714, D 714 | none on the PCB; firmware optional (e.g. `model_strap_p6_5` / `model_strap_p6_9`, comments "297 = B (PN 297), 603 = A (silk PCB604), 714 = C (PN 714) and D") | A's silk says "PCB604" while the firmware calls A "603" (fwA1, fwA2 Q1): a numbering note, not a net name |
| F23 | Board-revision straps | no net name (ties) | 603 / 714 set P6_4 (F6), P6_1 (G5), P6_11 (C9): A, C all `GND` (rev 0); D F6 `VDD`, G5 / C9 `GND` (rev 4). 297 set P1_7..P1_10 (G4, H5, J5, H6): B open, open, open, `GND` (rev 7) | `rev603_b2..b0`, `rev297_b3..b0` (`periph_init.c:50-51` cpff), xr `app_init.c:332-352`, m8 `app_init.c:464-484` | none | On A / C / D the 297 revision balls carry other nets (`CP_RST` on C, `ARESET_N`, `BUCK_MODE`): read only on a 297 board |
| F24 | Link P2_9 (B10, BOOT3) - P1_0 (H1): the SCT-made SSP0 slave select in the 206 capture (CTOUT_3 -> SSP0_SSEL); also the 603 / 714 board marker of the 304 firmwares | **`SSP0_SSEL`** (alternative: keep R7's neutral `P2_9_P1_0`; open choice O3) | A, B, D: `Net-(U2G-P1_0)` (B10 + H1 only; `naming_nets.md` decided `P2_9_P1_0`). C: B10, H1 open (no link) | (a) select loop in xr / m8 (and m3824, c1300: section 8a): P2_9 = `CTOUT_3` (`capture_engine_target.c` 965 xr / 795 m8, value 0x11), P1_0 = SSP0_SSEL (1151 xr / 986 m8); the file comment calls P2_9 an "SCT capture input" (`capture_engine_target.c` 14 and 932 xr, 14 and 762 m8) **[W]**. (b) marker: `peripherals_init` drives P1_0 and reads P2_9 when the model straps read code 2 (`periph_init.c:129-153` cpff / mff / m4218, 134-158 nano), LIVE on A only | PCB: rename on A, B, D (`Net-(U2G-P1_0)` -> `SSP0_SSEL`, or -> `P2_9_P1_0`) = 3 nets. Firmware: fix the comment | Not a series-part stub (both ends are U2 balls), so 13a's "stubs stay unnamed" does not cover it. **Boards differ**: C has no link, which is exactly what the 603 / 714 test looks for |
| F25 | Boot pins (datasheet Table 5) | none (ties) | P2_8 BOOT2 (C6) and P2_7 ISP (C10): `VDD` on A-D. P1_1 BOOT0 / P1_2 BOOT1 = F6 / F5; P2_9 BOOT3 = F24 | none (all bootloaders assume OTP BOOT_SRC = SPIFI) | none | |
| F26 | Crystal (24 MHz on A-D) | `XTAL1` / `XTAL2` | A-D: B1 / C1 `Net-(U2B-XTAL1)` / `Net-(U2B-XTAL2)` (decided `XTAL1` / `XTAL2`) | `OscRateIn` = 24 MHz (`data_unattributed.c:79` cpff; `:81` mff, `:88` m9 per fwA1; m8 `app_init.c:355`) | none (auto names: section 7) | the repo's `s-f/docs/FRAME_RATE.md` 2.3 assumes a 12 MHz crystal **[W]** |
| F27 | Debug and reset | `TCK_SWCLK`, `TMS_SWDIO`, `TDI`, `TDO_SWO`, `RESET_N`, `DBGEN` | A-D: H2, C4, G3, H3, B6, A6 under these names (sheet `/MCU/`) | none | none | |
| F28 | LEDs, buttons | - | none on any of the nine boards (no LED or switch part) | none in any target | none | nothing to name |

Not a row (no name to share): K6 CLK2 is tied to `GND` on A-D while xr and m8 set SFSCLK2 = CLKOUT (fwB conflict 1,
fwA1 conflict 2); the firmware gives it no name.

## 7. KiCad automatic names still in nets.yaml

`naming_nets.md` (2026-12-04) gave these nets names; the 13a sync (`schematic/rename/<board>_sync.yaml`, "the PCB's
names follow KiCad's") then replaced them with KiCad's automatic names, because the drafters left them unlabelled:
`SCHEMATIC.md` (phase 1: "series-part MCU stubs, BUCK_SW / FB, XTAL, RREF stay unnamed") and
`schematic/reviews/sc2_xm.md:69-70` (the B10-H1 join "unlabelled as a short obvious net"). So they are decisions under
13a, not slips; but they are names the firmware cannot share. 68 such names on six boards (A 19, B 10, C 19, D 18,
S206_half 1, S304_half 1); 41 of them carry a signal the firmware drives or reads (A 13, B 3, C 12, D 13), plus
`XTAL1` / `XTAL2` on A-D.

| Auto name now | Boards | Name `naming_nets.md` decided | Firmware-touched? | Proposal |
|---|---|---|---|---|
| `Net-(U2G-P1_0)` | A, B, D | `P2_9_P1_0` (R7) | yes: F24 (the SCT -> SSP0 select in xr / m8; the 603 marker) | **label it** `SSP0_SSEL` (or `P2_9_P1_0`): not a series stub, and the firmware gives it a function (O3) |
| `Net-(U2F-P1_17)`, `Net-(U2F-P2_5)` | A, B, C, D | `P1_17`, `P2_5` (R4) | yes: F12 / F13 (the shutter's 100R pair) | keep (13a series stub); a label `P1_17` / `P2_5` only if the user wants every firmware-driven ball named (O2) |
| `Net-(U2E-CLK0)` | A, C, D | `CLK0` | yes: F1 (MCLK) | as above (O2) |
| `Net-(U2E-P0_0)`, `-P0_1`, `-P1_15`, `-P1_16`, `-P2_0`, `-P2_1`, `-P2_2`, `-P2_6` | A, C, D | the port names (`P2_0` / `P2_1` by q7) | yes: F8 (data bus) | as above (O2) |
| `Net-(U2E-P1_14)` | C | `P1_14` | yes: F9 (PCLK) | as above (O2) |
| `Net-(U2E-P1_1{slash}BOOT0)` | A, D | `P1_1` (q7) | yes: F6 (MISO) | as above (O2); the stored form carries KiCad's `{slash}` escape (`SCHEMATIC.md`, SC2 sync) |
| `Net-(U2B-XTAL1)`, `Net-(U2B-XTAL2)` | A, B, C, D | `XTAL1`, `XTAL2` | only as `OscRateIn` (F26) | keep (13a) |
| `Net-(U2D-USB0_RREF)` | A, B, C, D | `USB0_RREF` | no | keep (13a) |
| `Net-(U4-SW)`, `Net-(U4-FB)` | A, B, C, D | `BUCK_SW`, `BUCK_FB` | no | keep (13a) |
| `Net-(J2-Pin_5)` | A, B, C | `USB_GND_CONN` | no | **PCB-only inconsistency**: D labels the same function `USB_GND_CONN` (`SCHEMATIC.md`, SC2: "else the sync names it `Net-(P1-GND)`"), A / B / C lost it in the sync. Not a firmware matter; listed for O4 |
| `Net-(TP4-Pad1)` (B, die land 3), `Net-(TP5-Pad1)` (C, land 4), `Net-(TP1-Pad1)` (S206_half, S304_half, land 4) | B, C, S206_half, S304_half | `U3_3`, `U3_4`, `U5_4` (R7) | no | **PCB-only inconsistency**: S206_full and S304_full keep `/Sensor/U3_4` (no test point there, so a label). Not a firmware matter; O4 |

## 8. Firmware names against the hardware

### 8.1 Wrong about the hardware (a reader following the name would wire or probe the wrong thing)

| # | Name / comment | Where | What the hardware is |
|---|---|---|---|
| W1 | `gpio_display_enable_set(enable)`, "display enable (active-low)"; c1300's `display_enable_set(enable)`, "drive the P5_2 enable line" | `gpio.c` 235 cpff / 286 xr / 235 mff / 285 m8 / 247 m4218 / 235 nano / 286 m3824 / 249 m31025; c1300 `periph_init.c:521` (comment 511; "P5_2" = GPIO5[2] = P2_2) | the **sensor reset** `ARESET_N` (F2): `enable = 1` drives the pin low = reset asserted; there is no display |
| W2 | `sensor_reset_pulse(deassert)` | `i2c.c` 145 cpff / 78 xr / 146 mff / 86 m8 / 146 m4218 / 190 nano / 91 m3824 / 146 m31025 / 181 c1300 (c1300 pulses P0_1 = B's G1) | the **MFi coprocessor reset** `CP_RST` (F16), on P1_7; the sensor reset is W1 |
| W3 | `gpio_p1_10_set`, head comment "drive P1_10 ... MODE pin" | xr `gpio.c:245` (comment 241), m8 `gpio.c:244` (comment 241), m3824 `gpio.c:245`, c1300 `gpio.c:232` (comment 198; 202 says P1_12) | in xr and m8 the body drives **P1_12** (K7): B's `BUCK_MODE` ball; on A, K7 is `FRAME` (F14). Right only in cpff, mff, m9, m4218, m10109, m31025, nano. In m3824 it drives A's `FRAME` ball (fwA3 conflict 1) |
| W4 | GPIO numbers written as port pins: "603/714 -> **P1_2**, 297 -> P5_2, 368 -> P4_15" and "603/714 -> **P0_14** ... 368 -> P3_15" | `gpio.c` 234 and 260 cpff / 285 and 315 xr / 234 and 260 mff / 284 and 314 m8 / 246 and 272 m4218 / 234 and 262 nano; repeated in `s-f/docs/MFI_I2C_BRINGUP.md:374-376` (which also lists "P1_9, P2_10" as a third, separate pin pair) | GPIO1[2] = **P1_9** (J5), GPIO5[2] = P2_2, GPIO4[15] = P9_3, GPIO0[14] = **P2_10** (E8), GPIO3[15] = P7_7. P1_2 and P0_14 are real, different pins (P1_2 = K1 = BOOT1 = `MOSI`) |
| W5 | "two coils of a two-phase actuator under wave drive"; `SHUTTER_COAST` "both coils released" | `gpio.c` 323 cpff / 402 xr / 324 mff / 405 m8 / 329 m4218 / 382 nano; `include/sequencer.h:428`, `:449` (all six) | **one coil** (TH1 / TH2) on `FLAG+` / `FLAG-`, driven by a direct pair and a 100R pair in parallel (F12 / F13) |
| W6 | `clk_setup_sgpio_48mhz`, comment "bring up BASE_PERIPH at 48 MHz for SGPIO" | `clocks.c` 755 cpff / 573 xr / 755 mff / 478 m8 / 760 m4218 / 765 nano; comment 754 cpff / 764 nano | it sets **BASE_OUT = CLKOUT = the sensor's MCLK** on CLK0 (F1), not BASE_PERIPH / SGPIO; the rate is the target's (m8's and m3824's own rate word 60 MHz, mff 72 MHz; m3824 `clocks.c:573` has no SGPIO at all). c1300's `clkout_pll0audio_start` names the same job right |
| W7 | "P2_13, P1_6 and P2_9 are the SCT capture inputs" | xr `capture_engine_target.c` 14, 932, 962; m8 14, 762, 792; m3824 14, 663, 693 | P2_9 is set to 0x11 = **CTOUT_3, an output** (965 xr / 795 m8) that drives SSP0_SSEL through the B10-H1 link (F24); only P2_13 and P1_6 are inputs |
| W8 | `scu_config_pin_group`, `scu_pin_apply`, `scu_pin_table` | `clocks.c` 635 / 532 cpff, 436 / 333 xr, 635 / 532 mff, 341 m8, 640 / 537 m4218, 643 / 540 nano | a **CCU clock-branch** table: no SCU pin is touched (fwB, fwC, fwD) |
| W9 | `s-f/docs/FRAME_RATE.md` 2.3: "Fin = crystal (12 MHz)" | `s-f/docs/FRAME_RATE.md:179` | every board has a **24 MHz** crystal (X1) and every target's `OscRateIn` is 24 MHz (F26); FRAME_RATE.md flags it as an assumption itself |
| W10 | target folders `compact_8hz_3_8_1_24`, `compact_pro_3_10_1_25` (and `compact_pro_3_10_1_25_bootloader`, the same name) | `s-f/targets/` | **Mosaic** firmwares 3.8.1.24 / 3.10.1.25 for board A, run with S206_full / S304_full (the user). Confirmed by fwA3 0.3: Starter-Kit build targets `32K_43S30_STARTER_KIT-8HZ` / `K_43S30_STARTER_KIT-CM-ALT-MIXED` (Compacts say `..._COMPACT-...`), platform string "32k Starter Kit", pin code = m8 without xflash / = m4218, both read A as model 603. Names in the Mosaic style would be `mosaic_8hz_3_8_1_24`, `mosaic_9hz_3_10_1_25` (+ `_bootloader`) (fwA3 10.2). Names only, rename nothing. (c1300's `compact_8hz_1_3_0_0` is right.) |
| W11 | m10109's file name "Mosaic 206x156 Flex Cable" | `fw_pins_A2.md` Q3 | its pins can only drive the 320 x 240 (304) die over SGPIO; it has no SSP-slave capture for a 206 die (the owner's "320x240" agrees). The user's call (fwA2 Q3) |
| W12 | `cgu_base_enable(n)` | `clock_18xx_43xx.c:213` xr / m8 / m3824; `clocks.c:224` cpff / mff / m4218 / m31025 / nano (fwA3 10.2) | it SETS bit 0 of PLL0USB_CTRL / PLL0AUDIO_CTRL, the power-down bit: it powers the PLL down (`cgu_base_clock_enable2` clears it). A clock name, not a pin, listed because it governs MCLK's PLL (F1) |
| W13 | c1300's capture-pin release: GPIO direction bits indexed by the SCU port / pin number ("P1_5" -> DIR1 bit 5) | `sct_capture_pins_release` `periph_init.c:332`, `capture_pins_release_all` 404, `capture_link_start` 1037, `capture_link_stop` 482 (fw13 3.3) | a code slip, not an identifier: DIR1 bit 5 is GPIO1[5] = **P1_12 = B's `BUCK_MODE`** (K7), so every capture stop releases the MODE output to R1's pull-down; the camera pins themselves are unaffected |

### 8.2 Misleading or only style (the hardware reading is right, the word is not)

| # | Name | Where | Better word |
|---|---|---|---|
| M1 | `scu_display_pins_init` "display-controller pins" (IDA `scu_1000574C`) | `gpio.c` 396 cpff / 481 xr / 397 mff / 484 m8 / 402 m4218 / 455 nano | the sensor's reset and power-enable pins: `cam_ctrl_pins_init` |
| M2 | `sgpio_display_init`, and "display" for the sensor pipeline in general | `gpio.c` 491 cpff / 492 mff / 497 m4218 / 552 nano | `sgpio_cam_init` (the PCB family says `CAM_`) |
| M3 | `sgpio_clock_enable` "SGPIO clock-out pin"; `sgpio_clock_reenable` (it stops the clock) | F1 | `cam_mclk_init`, `cam_mclk_stop`; xr has no SGPIO at all |
| M4 | `gpio_power_reset_set` "power/reset GPIO" (IDA `gpio_100056F8`) | F3 | only ever drives 1 = sensor-board power on: `fpa_en_set` |
| M5 | `sensor_gpio_control`; `fsm_sensor_clamp_t.low` / `.high`; `fsm_sensor_config_t.mode_a` | F12; `include/fsm.h:7-15` | `shutter_drive`; `via_100r` / `direct`; `shutter_polarity` |
| M6 | `gpio_p1_10_set` where it is right (names the ball, not the job) | F14 | `buck_mode_set` |
| M7 | `strap_hi` / `strap_lo`; model "603" for A (silk "PCB604") | F22 | optional `model_strap_p6_5` / `_p6_9`; a comment mapping 297 / 603 / 714 to B / A / C, D |
| M8 | `device_set_streaming_off` (it STARTS the stream: SGPIO pins on, MCLK on, reset released) | `device.c` 114 cpff / 126 xr / 115 mff / 126 m8 / 126 m4218 / 124 nano | `cam_stream_start` (fwA2, fwD) |
| M9 | "Apple MFI APN337S3959" | `i2c.c:1-2` and comments, all targets | the marking is MFI337S3959 (B, C); D carries MFI343S00176 at 0x10 (fwD Q1) |
| M10 | IDA aliases `gpio_1000569C`, `gpio_100056F8`, `scu_1000574C` in the targets' name maps | m4218 / m10109 / xr (fwA2, fwB) | any rename of W1 / M1 / M4 must update these maps too |
| M11 | c1300's `clkout_enable` (it turns CLKOUT / MCLK off: BASE_OUT back to the IRC, PLL0AUDIO off) | `compact_8hz_1_3_0_0/src/periph_init.c:128` | `clkout_stop` (its siblings `clkout_pin_enable` / `clkout_pll0audio_start` are right) |
| M12 | c1300's `sensor_gpio_control(unsigned result)` and "two coils" | `gpio.c:360`, `include/sequencer.h:436` | as M5 / W5 |

## 8a. Addendum: m3824, m31025 (`fw_pins_A3.md`) and c1300 (`fw_pins_1300.md`)

Added 2026-12-10 after both reports. m3824 = `compact_8hz_3_8_1_24` (Mosaic 3.8.1.24, A + S206_full, SSP0 slave + SCT;
fwA3: pin for pin = m8 without its sensor-flash driver; no bootloader target); m31025 = `compact_pro_3_10_1_25`
(+ `_bootloader`; Mosaic 3.10.1.25, A + S304_full, SGPIO; fwA3: pin for pin = m4218); c1300 = `compact_8hz_1_3_0_0`
(+ `_bootloader`, layout only; Seek Compact 1.3.0.0, Oct 2014; fw13: **B only**, hard-wired, no model straps). Status
LIVE unless stated; "-" = not used by that image. Paths `s-f/targets/<t>/src/`.

| Row | m3824 on A + S206_full | m31025 on A + S304_full | c1300 on B |
|---|---|---|---|
| F1 MCLK | SFSCLK_0 = 0xF1 inline in `app_init` (`fsm.c:1179`); `clk_setup_sgpio_48mhz` `clocks.c:573` = **60 MHz**, no SGPIO in the image **[W]** | `sgpio_clock_enable` `gpio.c:225`, `sgpio_clock_reenable` `gpio.c:297`, `clk_setup_sgpio_48mhz` `clocks.c:760` (48 MHz) | `clkout_pin_enable` `periph_init.c:120`, `clkout_pll0audio_start` `periph_init.c:278` (60 MHz): **right names**; `clkout_enable` `periph_init.c:128` turns MCLK OFF **[M]** |
| F2 ARESET_N | `gpio_display_enable_set` `gpio.c:286` (P1_9 on 603) **[W]**; P1_9 made an output inline in `app_init`; K4 = CTIN_5 (`capture_engine_start` `capture_engine_target.c:683`) | `gpio_display_enable_set` `gpio.c:249` **[W]**, `scu_display_pins_init` `gpio.c:404` **[M]**; K4 untouched | `display_enable_set(enable)` `periph_init.c:521`, comment "drive the P5_2 enable line" `periph_init.c:511` **[W]** (= GPIO5[2] = P2_2, the sensor reset; hard-wired, no model test); K4 = CTIN_5 (`sct_capture_pins_init` `periph_init.c:151`) |
| F3 FPA_EN | P2_10 driven high inline in `app_init` (603) | `gpio_power_reset_set` `gpio.c:276` **[M]** | - (B has none) |
| F4 SCT_NSS | CTIN_4 (`capture_engine_start`); never an output; no xflash | - | CTIN_4 (`sct_capture_pins_init`); never an output; the bootloader does not touch it |
| F5-F7 MOSI / MISO / SCLK | SSP0 slave (`capture_engine_start` 683; idle `capture_ssp_pins_idle` 259) | - (no SSP code: S304_full's grounded P3.4 / 6 / 10 / 14 meet only pull-ups) | SSP0 slave (`capture_link_start` `periph_init.c:1037`; release `capture_pins_release_all` 404, `capture_link_stop` 482) |
| F8-F11 parallel bus | - (no SGPIO, no PIN_INT) | `sgpio_pin_setup` `gpio.c:601`, `sgpio_pin_config` 448, `sgpio_display_init` 499 **[M]**; `PIN_INT0..3_IRQHandler` `isr.c` 258 / 165 / 307 / 359 | - (B has no bus) |
| F12, F13 shutter | `sensor_gpio_control` `gpio.c:417` **[M]** | `gpio.c:343` **[M]** | `sensor_gpio_control(unsigned result)` `gpio.c:360` **[M]**; "two coils" `include/sequencer.h:436` **[W]** |
| F14 BUCK_MODE | `gpio_p1_10_set` `gpio.c:245` drives **P1_12** = A's `FRAME` (fwA3 conflict 1) **[W]** | `gpio_p1_10_set` `gpio.c:209` drives P1_10 = A's `BUCK_MODE` (right ball) **[M]** | `gpio_p1_10_set` `gpio.c:232` drives P1_12 = B's `BUCK_MODE` (right ball, name says P1_10; comment `gpio.c:202` says so) **[W]**; the capture release clears its DIR bit (see W13) |
| F15 I2C0 | `i2c_init` `i2c.c:240`, `i2c_deinit` 115 (A: open pads) | `i2c_init` `i2c.c:256`, `i2c_deinit` 170 (A: open pads) | `i2c_dev_init` `hand_i2c.c:28`, `i2c_shutdown` `i2c.c:447`; only when an iOS host talks iAP or on GetFirmwareInfo |
| F16 CP_RST | `sensor_reset_pulse` `i2c.c:91` (inlined), P1_7 (A: open) **[W]** | `sensor_reset_pulse` `i2c.c:146`, P1_7 (A: open) **[W]** | `sensor_reset_pulse` `i2c.c:181` pulses **P0_1 = G1 = B's `CP_RST`** (its comment names the MFi reset) **[W]** for the function name only: fwB's conflict 3 does not exist under c1300 |
| F17 SPIFI | no bootloader target | bootloader `compact_pro_3_10_1_25_bootloader/src/boot_main.c:54-59` | application `spifi_bringup` `hand_spifi.c:79` + bootloader (P3_4-P3_8) |
| F18 sensor-board flash | - | - | - |
| F19-F21 USB0 | ROM stack | ROM stack | own stack; `app_init` switches the USB0_ID pull-up off (OTGSC IDPU), ID never read |
| F22 model straps | P6_9 only, inline in `app_init` -> 603 | `peripherals_init` `periph_init.c:47` (`strap_hi` / `strap_lo`) **[M]** -> 603 | **none** (no P6_x read; the model codes in `app_init.c:145-147` belong to sibling revisions) |
| F23 revision straps | P6_11, P6_1 inline -> 0 | P6_4, P6_1, P6_11 -> 0 | P1_7..P1_10, only in GetFirmwareInfo case 16 (`rpc_cmds.c:2301-2483`) -> 7 |
| F24 B10-H1 link | **SCT CTOUT_3 -> SSP0_SSEL** (`capture_engine_start`) | 603 marker (`peripherals_init`) | **SCT CTOUT_3 -> SSP0_SSEL** (`sct_capture_pins_init` 151, `capture_link_start` 1037) |
| F25 boot pins | - | - (SPIFI boot assumed) | - |
| F26 crystal | 24 MHz | 24 MHz | `OscRateIn` 24 MHz |
| F27 debug | - | - | - |
| F28 LEDs / buttons | - | - | - |
| (K6 CLK2, not a row) | SFSCLK_2 = CLKOUT into A's GND tie (fwA3 conflict 2) | never written | SFSCLK_2 = CLKOUT into B's GND tie (fw13 conflict 1) |

What the three add to the table:

- **No new function and no new PCB name.** Every PCB name is confirmed again (fwA3 10.1 and fw13 12 propose the same
  shared names); `CAM_SCT_NSS` / `SCT_NSS` is the SCT's CTIN_4 in m3824 and c1300 as in xr / m8.
- **F24 (the B10-H1 link)**: now four of the ten firmwares that run on A / B use it as the SCT-made SSP0 select (xr,
  m8, m3824 on A and B; c1300 on B), five as the 603 marker (mff, m9, m4218, m10109, m31025 on A). This strengthens
  O3's `SSP0_SSEL` (fw13 proposes it too; fwA3 repeats fwA1's `SCT_SSEL`).
- **F16 (`CP_RST`)**: the firmware family itself knows both balls: c1300 pulses B's G1, every later image C's G4. The
  shared name `CP_RST` holds on both; the ball genuinely differs between B and C.
- **F1**: c1300's `clkout_pin_enable` / `clkout_pll0audio_start` already name the hardware right (CLKOUT): a ready
  model for the rename of `sgpio_clock_enable` / `clk_setup_sgpio_48mhz` in the later images.
- **New misleading / wrong names** (section 8): c1300 `display_enable_set` + "P5_2" (W1), c1300's
  `sensor_reset_pulse` on P0_1 (W2), m3824 and c1300 `gpio_p1_10_set` on P1_12 (W3), m3824's
  `clk_setup_sgpio_48mhz` at 60 MHz without SGPIO (W6), `cgu_base_enable` powers a PLL down (W12, fwA3), c1300's
  direction bits indexed by port pin (W13, a code slip), c1300 `clkout_enable` turns CLKOUT off (M11).
- **Target folder names**: fwA3 confirms m3824 / m31025 are Mosaic (Starter-Kit) builds (W10). c1300's folder name
  `compact_8hz_1_3_0_0` is right (a Seek Compact image for B).

**Noted for the whole table:** the user decided U2 stays **LPC4330** (fwA3's Q2 on the LPC43S30 dump strings,
answered 2026-12-10: "keep lpc4330"); nothing here raises 43S30. Rename nothing (this table is a proposal only).

## 9. Counts and open choices

**Functions:** 28 rows (F1-F28): 11 sensor interface, 2 shutter, 1 buck, 2 MFi / I2C, 12 flash / USB / straps /
boot / crystal / debug / LEDs. In 18 of them the names already agree or the firmware has no name for the line (F4-F7,
F9-F11, F15, F17-F21, F23, F25-F28; F15 keeps a part-marking comment, M9); in 10 the firmware's names differ (F1-F3,
F8, F12-F14, F16, F22 optional, F24).

**Boards genuinely differ** (one name kept, the ball changes; no forced rename): the sensor reset is F5 P2_2 on B,
J5 P1_9 on A / C / D (F2); `BUCK_MODE` is K7 P1_12 on B, H6 P1_10 on A / C / D (F14); `CP_RST` is G1 P0_1 on B, G4
P1_7 on C, absent on A / D (F16; c1300 pulses G1, every later image G4); J4 P1_5 is `CAM_SCT_NSS` on B but `FRAME` on A / C / D (F4, F10); B has no FRAME /
RW / PCLK / DATA bus, C no SPI lines; C has no B10-H1 link (F24); `FPA_EN` only reaches a sensor LDO on A (F3).

**What the table implies:**

| Change | Count | Which |
|---|---|---|
| PCB net renames (recommended) | **3** nets, one function | F24: `Net-(U2G-P1_0)` -> `SSP0_SSEL` on A, B, D (or -> `P2_9_P1_0`, O3) |
| PCB, optional | up to 41 + 8 | O2: label the firmware-touched series stubs (`P1_17`, `P2_5`, `CLK0`, the eight data-bus ports, `P1_14`, `P1_1`) and `XTAL1` / `XTAL2` |
| PCB-only inconsistencies (no firmware link) | 3 + 4 | O4: `USB_GND_CONN` (A, B, C auto vs D labelled); die test land (`U3_4` labelled on two full boards, `Net-(TP*-Pad1)` on B, C, the half boards) |
| Firmware identifier renames | **20** identifiers (each in up to 11 targets) | `gpio_display_enable_set` and c1300's `display_enable_set`, `sensor_reset_pulse`, `gpio_p1_10_set`, `clk_setup_sgpio_48mhz`, `scu_config_pin_group`, `scu_pin_apply`, `scu_pin_table`, `cgu_base_enable` (the 9 wrong ones, W1-W3, W6, W8, W12); `scu_display_pins_init`, `sgpio_display_init`, `sgpio_clock_enable`, `sgpio_clock_reenable`, c1300's `clkout_enable`, `gpio_power_reset_set`, `sensor_gpio_control`, `fsm_sensor_clamp_t.low` / `.high`, `fsm_sensor_config_t.mode_a`, `device_set_streaming_off` (the 11 misleading ones, M1-M5, M8, M11) |
| Firmware comment / doc fixes | 7 groups | W4 (port-pin names; c1300's "P5_2"), W5 (two coils), W6 (BASE_PERIPH), W7 (P2_9 an "input"), W9 (`FRAME_RATE.md` 12 MHz), M9 (part marking), W3's head comments ("drive P1_10") |
| Firmware folder names (names only) | 3 folders | W10 (confirmed by fwA3) |
| Firmware code slip (not a name) | 1 | W13: c1300 releases B's `BUCK_MODE` output at every capture stop |

**Open choices for the user:**

- **O1** Keep the two spellings of one base name, `X` on connector nets and `CAM_X` on the complete boards / die side
  (the SC0a rule, recommended), or one spelling everywhere (needs new die-side names on the sensor boards, where both
  spellings name different copper).
- **O2** The KiCad automatic names on the MCU-side series stubs (13a as applied, recommended to keep) or labels with
  the R4 port names, so every ball the firmware drives has a readable name.
- **O3** The B10-H1 link: `SSP0_SSEL` (recommended: in xr, m8, m3824 and c1300 it carries the SCT-made SSP0 slave select; fwB and fw13 propose it, fwA1 / fwA3 `SCT_SSEL`; family style
  uses the LPC function name, as `SPIFI_CS`, `I2C0_SCL`, `USB0_ID`), `P2_9_P1_0` (R7, neutral), or keep the auto name.
- **O4** The two PCB-only name splits (USB cable ground, die test land): unify or leave.
- **O5** Whether the firmware repo adopts the section 8 names (its owner's tooling: `functions.csv`, `target.json`,
  the IDA name maps).

## 10. A3 pre-location (superseded)

The grep-only pre-location of m3824 / m31025 written before `fw_pins_A3.md` arrived is replaced by section 8a, which takes the lines and the LIVE status from that report (the lines agreed, except that m3824 reads its straps
inline in `app_init`, `fsm.c:1179`, not in `peripherals_init`). Scratch: `work/fw_pins/nm/a3_prelocate.txt`.

## Where I am

2026-12-10, second pass done: m3824, m31025 (`fw_pins_A3.md`) and c1300 (`fw_pins_1300.md`) added (section 8a per row; sections 1, 5, 6, 8, 9 and the Summary updated; W12 / W13 / M11 / M12 new; the user's LPC4330 decision noted at the top). Nothing open. If another report arrives: add a column to section 8a, extend the W / M rows' target lists, re-count section 9. Scratch: `work/fw_pins/nm/` (`dump_nets.py`, `nets_all.txt`, `a3_prelocate.txt`).
