# Firmware vs PCB pin check: board C (agent fwC, 2026-12-10)

Board: **C** (`pcb_faithful/C/`, a complete camera: LPC4330 U2 + 23-land sensor die U3 on one board; silk
"PN 714 Rev D", 2017).
Firmware: `s-f/targets/compact_pro_ff_18hz_4_18_2_0` (Compact PRO FF, 4.18.2.0) + its bootloader.
Method and rules: `pcb_faithful/work/fw_pins/BRIEF.md` (read-only on both repos).

## Summary

**Board C and firmware 4.18.2.0 agree on every pin the firmware uses on this board. No CONFLICT.**

- Counts over the 63 balls that either side uses (the 17 supply / ground balls and 20 balls unused by both are not
  counted): **AGREE 32, NAME 7, CONFLICT 0, CODE-ONLY 4, PCB-ONLY 20.**
  - CODE-ONLY: E8 P2_10 (LIVE, driven high into an open ball; A's FPA_EN, harmless on C); H1 P1_0, B10 P2_9, H5 P1_8
    (other-model code only, never run on C).
  - PCB-ONLY: K4 P1_6 (2nd ball on CAM_ARESET_N) and H8 P1_13 (3rd ball on CAM_RW), never used by this firmware but
    harmless; the USB0 VBUS / ID / RREF pads, JTAG / RESET / DBGEN, the boot straps P2_7 / P2_8, and the rail-tied
    CLK2 / ADC / WAKEUP0 / RTCX1 balls.
- **Straps.** Model straps P6_5 (F9, GND) / P6_9 (F8, open, internal pull-up) -> code 1 -> **model 714**, which
  matches the silk "PN 714". The revision straps P6_4 / P6_1 / P6_11 (all GND) give **revision 0**, but the silk says
  "Rev D". On a 714 the revision is only reported, so no code depends on it (Q1). Boot pins P2_9 / P2_8 / P1_2 / P1_1
  = H H H H is not a Table 5 mode. The bootloader and firmware need SPIFI boot, so the part must have the OTP
  BOOT_SRC = SPIFI (Q2). No sensor detection exists in the firmware.
- **Bootloader:** `compact_pro_ff_bootloader` is the one paired with 4.18.2.0 (same sha256 as the target's base
  `.bin`). `compact_pro_bootloader` is the 9 Hz (4.9.1.15 / 4.9.2.0) twin. The two have identical code and differ
  in 37 data bytes. The bootloader touches only the six SPIFI pins.
- **The firmware confirms the PCB reading:** DATA0-7 = SGPIO0-7 in bit order and bidirectional (the MCU writes a line
  into the sensor while RW is low). PCLK = SGPIO10 shift clock. FRAME = SGPIO8 qualifier + rise / fall interrupts on
  J4 / J7. RW = rise / fall interrupts on K10 / J9. MCLK = CLKOUT from PLL0AUDIO, running only while streaming.
  ARESET_N = P1_9, low while idle. The shutter is one coil driven by a direct high-drive pair (P2_3 / P2_4) and a
  100R pair (P1_17 / P2_5) at the same polarity. MFi U6 is at 0x11 with its reset on P1_7. BUCK_MODE is on P1_10.
  The flash matches EF 40 16 and the crystal is 24 MHz on both sides.
- **NAME rows (7), proposed shared names:**
  - `CAM_MCLK` (CLK0; firmware "SGPIO clock-out").
  - `CAM_ARESET_N` (P1_9; firmware "display enable", whose "enable" asserts the reset).
  - `CP_RST` (P1_7; firmware `sensor_reset_pulse`).
  - `FLAG+` / `FLAG-` (P2_3 / P2_4; firmware `sensor_gpio_control`), with the MCU sides of R8 / R9 = `P1_17` /
    `P2_5`.
- Firmware-side doc slips found (no PCB impact; section 9): the "two coils" shutter comment, "P1_2" / "P0_14" for
  GPIO1[2] / GPIO0[14], and "BASE_PERIPH" for BASE_OUT. Also `FRAME_RATE.md`'s 12 MHz CLK0 rests on a 12 MHz crystal,
  while the firmware and PCB both have 24 MHz.

**Questions for the user**

- **Q1.** Board C's revision straps read 0 while the silk says "Rev D". Is that expected (the strap number is not the
  silk letter), or should the straps be re-read on the photos? No firmware behaviour on a 714 depends on it.
- **Q2.** The boot pins give no Table 5 mode, so the chip must have OTP BOOT_SRC = SPIFI. Is that known, or worth
  reading once over J-Link? The firmware and bootloader assume SPIFI boot.
- **Q3.** K4 (P1_6) on CAM_ARESET_N and H8 (P1_13) on CAM_RW are inert for this firmware. Should the schematic carry
  a note that these balls are unused by 4.18.2.0, or stay silent?
- Cross-board hint (for the orchestrator, not C): under this firmware's strap rule A -> 603, B -> 297, D -> 714. The
  firmware drives P1_10 (H6) as BUCK_MODE on every model, but B ties H6 to GND. If B runs this firmware family, H6
  would be driven high into GND in power mode 1. B's agent should check this against B's own firmware.

## Progress

- [done] 0. Which bootloader belongs to 4.18.2.0
- [done] 1. Straps (board-model / revision ID pins, boot pins, sensor detection)
- [done] 2. Sensor interface (SGPIO data, PCLK, FRAME / RW, MCLK / CLKOUT, ARESET_N)
- [done] 3. SPIFI flash
- [done] 4. USB0, clocks, JTAG / debug / reset
- [done] 5. I2C0 / MFi (U6, CP_RST)
- [done] 6. Shutter coil (H-bridge)
- [done] 7. LEDs / buttons / other GPIO, remaining balls (C has no LED or button; buck MODE, strap balls, ties)
- [done] 8. Devices (flash id, I2C addresses, sensor id) vs parts
- [done] 9. Naming proposals
- [done] Summary

## How the firmware was read

- The C in `s-f/targets/compact_pro_ff_18hz_4_18_2_0/src/` is byte-identical to the factory image (its `STATE.MD`:
  "verify-image compact_pro_ff byte-identical, 44,808 of 44,808"), so every pin access in the image is a C
  statement; file:line below cite the C. Spot checks in the IDA listing
  `s-f/codegen/targets/compact_pro_ff_18hz_4_18_2_0/base/compact_pro_ff_18hz_4_18_2_0/firmware_to_be_reconstructed.asm`
  (the target's `base/` is a link to that folder) give the same SCU offsets and values (addresses given per row).
- Inventory method: every SCU (0x40086000: SFSP, SFSCLK, SFSI2C0, PINTSEL), GPIO (0x400F4000 B / 0x400F6000 DIR /
  SET / CLR), PIN_INT (0x40087000), SGPIO (0x40101000), I2C0, USB0, SPIFI, CGU BASE_OUT and CREG access in `src/*.c`,
  `include/*.h`, `startup_lpc43xx.S`, cross-checked with a scan of the listing for every `SCU_` / `GPIO_` /
  `PIN_INT` / `SGPIO_` reference (scratch `work/fw_pins/fwC/asm_pins.py`, 346 lines, 20 functions; nothing outside the
  functions below). `scu_config_pin_group` / `scu_pin_apply` (`src/clocks.c:529-700`) are, despite their names, a
  58-record CCU clock-branch table (`src/tu007_helpers_data.c:151`), not pin setup.
- SFS value decode (UM10503 normal-drive pin): bits 2:0 FUNC, 3 EPD (pull-down on), 4 EPUN (1 = pull-up OFF), 5 EHS,
  6 EZI (input buffer on), 7 ZIF; high-drive pins add EHD 9:8. So `0x10` = FUNC0 output, no pulls, input buffer off;
  `0x40` = FUNC0 input, pull-up; `0x58` = FUNC0 input, pull-down; `0x5C` = FUNC4 input, pull-down; `0x50/0x52/0x53/0x56`
  = FUNC0/2/3/6, no pulls, input buffer on. Port pin -> GPIO / FUNC from the datasheet Table 3
  (`work/schematic/sy1/ds_funcs.json`).
- PCB side: `C/decisions/nets.yaml` (net names as of 2026-12-04 sync), `C/decisions/parts/*.yaml`; scratch dumps
  `work/fw_pins/fwC/u2_nets.py`, `parts.py`.

## 0. Which bootloader belongs to 4.18.2.0 (done)

- **`s-f/targets/compact_pro_ff_bootloader` is 4.18.2.0's bootloader.** Its README names the ground truth
  `base/compact_pro_ff_18hz_4_18_2_0/bootloader_to_be_reconstructed.bin` (sha256 `0F69F912...E55ECDBE`, build
  `Jan  7 2019 15:56:20`); its `base` link points to `targets/compact_pro_ff_18hz_4_18_2_0/base`, and the file in that
  folder hashes to `0f69f912...e55ecdbe` (checked).
- `s-f/targets/compact_pro_bootloader` is the Compact PRO **9 Hz** bootloader (README: paired firmware
  `compact_pro_9hz_4_9_1_15`, also 4.9.2.0; build `Jan  7 2019 15:56:14`, sha256 `56a8402e...`; `base` link ->
  `compact_pro_9hz_4_9_1_15/base`). Its README says the two images share every code byte and differ in 37 data bytes
  (keys, build id, time), so the pin facts below hold for both.
- **Bootloader pin use** (`s-f/targets/compact_pro_ff_bootloader/src/boot_main.c:344-349`): only the six SPIFI pins,
  before `spifi_init()`: P3_3 `0xD3`, P3_4 `0xF3`, P3_5 / P3_6 / P3_7 `0xD3`, P3_8 `0x13` (FUNC3 = SPIFI on all six, no
  pulls; input buffers on the clock and IO pins, off on CS). Nothing else: no GPIO, no strap read
  (`inc/lpc43xx_mmio.h` there is an unused copy of the firmware header). The image is linked at the SPIFI XIP window
  0x14000000 and copies itself to SRAM: it assumes the boot ROM has booted it **from SPIFI** (section 1.2).

## 1. Straps (done)

### 1.1 Board-model / revision straps (`src/periph_init.c:45-265`, `peripherals_init`, listing 0x10004D70)

Called once from `app_init` (`src/app_init.c:161`). All reads use FUNC0 GPIO input with the internal pull-up
(`0x40`), so an open ball reads 1 and a ball tied to GND reads 0.

| step | pins read | what the code does | board C gives | result on C |
|---|---|---|---|---|
| model code | P6_5 (F9) -> GPIO3[4] = `strap_hi`; P6_9 (F8) -> GPIO3[5] = `strap_lo` (`periph_init.c:65-76`) | code = lo + 2*hi: 3 -> model 297; 1 -> 714; 0 -> 0 (unknown); 2 -> the P1_0 / P2_9 probe | F9 = **GND** (net GND), F8 = **open** (no net; internal pull-up) | hi 0, lo 1 -> **code 1 -> model 714** |
| 603 / 714 probe (code 2 only) | P1_0 (H1) GPIO0[4] driven H then L; P2_9 (B10) GPIO1[10] read against the opposite internal pull (`periph_init.c:129-153`) | follows both levels -> 603, else 714 | not run (code 1). H1 and B10 are both open on C (no P2_9-P1_0 link, unlike A / B / D), so it would give 714 anyway | OTHER-MODEL |
| revision (603 / 714) | P6_4 (F6) GPIO3[3] -> bit 2, P6_1 (G5) GPIO3[0] -> bit 1, P6_11 (C9) GPIO3[7] -> bit 0; read with pull-up, then parked with pull-down `0x58` (`periph_init.c:234-261`) | `revision = b2<<2 | b1<<1 | b0` | F6, G5, C9 all **GND** | **revision 0** |
| revision (297) | P1_7..P1_10 GPIO1[0..3] (`periph_init.c:170-203`) | 4-bit revision | - | OTHER-MODEL (not 714) |
| revision (368) | P6_1..P6_3 GPIO3[0..2] (`periph_init.c:205-232`) | 3-bit, inverted, +5 | - | UNREACHED (no strap code yields 368) |

- **Silk check: C's silk says "PN 714 Rev D", and the straps give model 714: AGREE.** The pull-up on P6_9 is the
  internal one (`0x40`); the PCB has no resistor there (F8 open) and ties F9 directly to GND. No pull resistor or DNP
  is involved.
- **Revision: the straps give 0, the silk says Rev D.** On a 714 the revision is only stored in `g_board_info`
  (0x1000C2A4) and reported through RPC firmware-info selector 16 (`src/rpc_cmds.c:1814`); no 603 / 714 code branches
  on it (only model 368 does, `src/gpio.c:270`). So no behaviour depends on it; the strap number is evidently not the
  silk letter (question Q1).
- What model 714 selects (`src/app_init.c:251-263`, repo `docs/MFI_I2C_BRINGUP.md` section 3.2):
  `usb_set_state(TARGET_PLATFORM_MFI_IDLE)` (the MFi / iAP board: real per-endpoint USB queues, bulk IN 0x82, the
  iAP link FSM, FSM state 8 parks until the host acts). Every pin difference is shared by 603 and 714 (`case 603:
  case 714:` in all four model switches), so the pin rows below hold for both.
- For the other boards (only as a cross-check, their agents decide): the same rule gives A (F9 open, F8 GND, P2_9-P1_0
  linked) -> 603, B (F9, F8 open) -> 297, D (F9 GND, F8 VDD) -> 714.

### 1.2 LPC4330 boot pins (datasheet Tables 4 / 5, p.64-65)

| pin | ball | board C | level at reset |
|---|---|---|---|
| P2_9 (BOOT3) | B10 | open (no net) | HIGH (internal pull-up) |
| P2_8 (BOOT2) | C6 | VDD | HIGH |
| P1_2 (BOOT1) | K1 | open | HIGH (pull-up) |
| P1_1 (BOOT0) | K2 | open | HIGH (pull-up) |
| P2_7 (ISP) | C10 | VDD | HIGH = no ISP |

- Pin code P2_9 / P2_8 / P1_2 / P1_1 = H H H H is **not a mode in Table 5** (every row with P2_9 HIGH needs the others
  LOW). The bootloader and firmware assume **SPIFI boot** (image at 0x14000000, the ROM "only brings up enough of the
  SPIFI bus to fetch this very image", `boot_main.c:332-338`). Both are consistent only if the OTP **BOOT_SRC = 0010
  (SPIFI)** is programmed (Table 4), as `symbols_sy1.md` section 5.1 already concluded from the PCB. Nothing in the
  firmware or bootloader reads or writes OTP or the boot pins (P1_1, P1_2, P2_8 never touched; P2_9 only in the
  code-2 probe). Verdict: **AGREE under the OTP assumption** (not checkable from either repo; question Q2).
- C, unlike A / B / D, leaves P2_9 open (no link to P1_0); for the firmware this only matters on a code-2 board.
- Ball verdicts: C6 (P2_8) and C10 (P2_7) = **PCB-ONLY** (tied to VDD, sampled by the boot ROM; neither the
  bootloader nor the firmware touches them). B10 is counted in section 7; K1 / K2 are open and unused by both.

### 1.3 Sensor / module detection

- C has the sensor die on board; the firmware has **no sensor detection**: no sensor id read, no SSP / I2C to the
  sensor (no SSP, UART, SCT or ADC access anywhere in `src/`). The only identity inputs are the port-6 straps (1.1) and
  the MFi coprocessor's I2C id read (section 5), which sets `g_i2c_init_ok` (USB descriptor set / PID choice,
  `src/usb_descriptors.c:180`), not a pin path.

## 2. Sensor interface (done)

How the firmware runs the sensor (`src/device.c:84-128`, `src/gpio.c:438-657`, `src/isr.c:163-445`): mode 1 (idle,
`device_mode1_enter`) sets the "display" pins, holds P1_9 low, sets P2_10 high, configures CLK0 (powered down) and the
SGPIO engine with all its pins parked (`sgpio_pin_config`); streaming on (`device_set_streaming_off`, the name is
the firmware's) muxes the SGPIO pins (`sgpio_pin_setup`), starts CLK0 from PLL0AUDIO (`clk_setup_sgpio_48mhz`) and
drives P1_9 high; standby (`device_mode2_enter`) drives P1_9 low, stops CLK0 and parks the pins again. All LIVE on a
714 (`case 603: case 714:` in `scu_display_pins_init`, `gpio_display_enable_set`, `gpio_power_reset_set`).

SGPIO set-up (`src/gpio.c:506-531`): 8 slices {A, I, E, J, C, K, F, L} (`slice_order`, `src/tu042_gpio_data.c:58`;
`CTRL_ENABLED = 0xF35`, `src/isr.c:170`), SGPIO_MUX_CFG `0x65 | 0x3000 (| 0x800)` = external clock from pin
**SGPIO10**, qualifier from external pin **SGPIO8**, SLICE_MUX_CFG `0x1C4` = clock from the pin, 8-bit parallel,
capture on the rising edge, qualifier inverted; OUT_MUX_CFG[0..7] = `0xB` (8-bit parallel out, output enable from
GPIO_OENREG), OUT_MUX_CFG[8] / [10] = 4 with their OENREG bits never set (inputs). Pin interrupts
(`gpio.c:533-566`, `gpio.c:614-641`): PINTSEL0 = `0x610F2428`, all edge mode.

| ball | port pin / GPIO | firmware: SCU + mode, role, direction, names (file:line), status | PCB: net, other end | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| K3 | CLK0 | SFSCLK0 `0xD1` = FUNC1 CLKOUT, no pull, input buffer on (`gpio.c:217`, listing `sgpio_clock_enable` 0x10005898). BASE_OUT_CLK on IRC + powered down in mode 1 / standby (`gpio.c:218`, `gpio.c:285`), on PLL0AUDIO (CLK_SEL 8) while streaming (`clocks.c:755-768`). Output. Names: "SGPIO clock-out pin", `sgpio_clock_enable`, `clk_setup_sgpio_48mhz` (the comment says BASE_PERIPH; the code writes BASE_OUT, index 0x14). LIVE | `Net-(U2E-CLK0)` -> R4 100R -> `/Camera/CAM_MCLK` -> U3.17 MCLK_P (input) | NAME | MCU side `CLK0` (R4 rule), die side `CAM_MCLK`; firmware: "sensor MCLK (CLKOUT)" | the sensor's master clock, stopped outside streaming. Frequency: see section 8 |
| J5 | P1_9 / GPIO1[2] | SFSP1_9 `0x10` FUNC0 output, no pull (`gpio.c:424-426`, `scu_display_pins_init` 0x1000574C). Written by `gpio_display_enable_set(e)` = `!e` (`gpio.c:235-257`, 0x1000569C): `e = 1` in mode 1 and standby (`device.c:87`, `device.c:100`) -> **LOW**; `e = 0` when streaming starts (`device.c:125`) -> **HIGH**. Names: "display enable (active-low)", `gpio_display_enable_set`; repo `docs/MFI_I2C_BRINGUP.md` 3.2 calls it "P1_2" (it is GPIO1[2] = P1_9). LIVE. (297 only: also revision bit 2, OTHER-MODEL) | `/Camera/CAM_ARESET_N` -> U3.13 ARESET_N (input); also K4 | NAME | `CAM_ARESET_N` | same function: the sensor's active-low reset, low while idle / standby, released for streaming. The firmware's "enable = 1" means "reset asserted" |
| K4 | P1_6 / GPIO1[9] | **never written or read** (no SFSP1_6 / GPIO1[9] access in `src/` or the listing): stays at reset, FUNC0 input, input buffer off, **internal pull-up on** (Table 3 "N; PU") | `/Camera/CAM_ARESET_N` (with J5) | PCB-ONLY | `CAM_ARESET_N` | harmless: a ~50k internal pull-up on a line P1_9 drives push-pull. Inert second ball for this firmware (question Q3) |
| J4 | P1_5 / GPIO1[8] | SFSP1_5 `0x40` FUNC0 input, pull-up (`gpio.c:533`, `gpio.c:610`); PINT0 (PINTSEL0[7:0] `0x28`), **rising** edge (`gpio.c:623`); handler `PIN_INT0_IRQHandler` = per-row read of SGPIO REG[4] / [8] / [0], row count, re-arm (`isr.c:249-291`). Parked `0x58` (pull-down) (`gpio.c:470`). Input. Names: "frame-sync / control pin", PIN_INT0. LIVE | `/Camera/CAM_FRAME` -> U3.14 FRAME_P (output); also J7, K7 | AGREE | `CAM_FRAME` | |
| J7 | P1_11 / GPIO1[4] | SFSP1_11 `0x40` input, pull-up (`gpio.c:541`, `gpio.c:612`); PINT1 (`0x24`), **falling** edge (`gpio.c:625`); handler starts the slices (`CTRL_ENABLED = 0xF35`, `isr.c:163-172`). Not re-parked (keeps the pull-up). Input. LIVE | `/Camera/CAM_FRAME` | AGREE | `CAM_FRAME` | |
| K7 | P1_12 / GPIO1[5] / SGPIO8 | SFSP1_12 `0x56` FUNC6 = **SGPIO8**, no pull, input (`gpio.c:608`); the slices' **qualifier** (SGPIO_MUX_CFG, `gpio.c:526`), inverted (SLICE_MUX_CFG bit 8). Parked `0x58` (`gpio.c:446`). Input. LIVE | `/Camera/CAM_FRAME` | AGREE | `CAM_FRAME` | so FRAME reaches the MCU three ways: two edge interrupts (J4 rise, J7 fall) and the SGPIO qualifier (K7), exactly the PCB's J4 / J7 / K7 group |
| H8 | P1_13 / GPIO1[6] | only parked: SFSP1_13 `0x58` FUNC0 input, **pull-down**, DIR1 bit 6 cleared (`gpio.c:450-451`); never muxed to SGPIO9, never read. LIVE (parking runs in mode 1) | `/Camera/CAM_RW` -> U3.15 RW_P (output); also J9, K10 | PCB-ONLY | `CAM_RW` | the code holds it as a pulled-down input while J9 / K10 carry pull-ups: harmless while the sensor drives RW_P (interrupts are enabled only while streaming) |
| J9 | P6_2 / GPIO3[1] | SFSP6_2 `0x40` input, pull-up (`gpio.c:557`, `gpio.c:628`); PINT3 (`0x61`), **falling** edge (`gpio.c:641`); handler drives the data bus (`GPIO_OENREG |= 0xFF`) and reloads the 8 slices from `g_sgpio_line_ptr` (`isr.c:349-422`). Parked `0x58` (`gpio.c:481`). Input. LIVE. (368 revision bit: UNREACHED) | `/Camera/CAM_RW` | AGREE | `CAM_RW` | RW low = the MCU writes to the sensor |
| K10 | P1_20 / GPIO0[15] | SFSP1_20 `0x40` input, pull-up (`gpio.c:549`, `gpio.c:626`); PINT2 (`0x0F`), **rising** edge (`gpio.c:639`); handler tristates the data bus (`GPIO_OENREG &= ~0xFF`), presets the POS counters, steps the line (`isr.c:302-341`). Parked `0x58` (`gpio.c:477`). Input. LIVE | `/Camera/CAM_RW` | AGREE | `CAM_RW` | RW high = the sensor drives the bus |
| J8 | P1_14 / GPIO1[7] / SGPIO10 | SFSP1_14 `0x56` FUNC6 = **SGPIO10**, no pull, input (`gpio.c:609`); the slices' **external shift clock** (SGPIO_MUX_CFG `0x65`), rising edge (`gpio.c:526-527`). Parked `0x58` (`gpio.c:448`). Input. Names: "clock pin". LIVE | `Net-(U2E-P1_14)` -> R5 100R -> `/Camera/CAM_PCLK` -> U3.16 PCLK_P (output) | AGREE | MCU side `P1_14` (R4 rule), die side `CAM_PCLK` | the pixel clock from the sensor |
| G2 | P0_0 / SGPIO0 | SFSP0_0 `0x53` FUNC3 = SGPIO0, no pull, input buffer on (`gpio.c:600`); data bit 0 of the 8-bit parallel bus, **bidirectional**: read while RW high, driven while RW low (OENREG bits 0-7, `isr.c:310`, `isr.c:364`, `isr.c:400`, cleared after the last line `isr.c:444`). Parked `0x58` (`gpio.c:452`). LIVE | `Net-(U2E-P0_0)` -> L2 line 8-1 (120R bead) -> `/Camera/CAM_DATA0` -> U3.12 DATA0 (bidir) | AGREE | MCU side `P0_0`, die side `CAM_DATA0` | |
| G1 | P0_1 / SGPIO1 | `0x53` FUNC3 = SGPIO1 (`gpio.c:601`), as G2. LIVE | `Net-(U2E-P0_1)` -> L2 7-2 -> `CAM_DATA1` -> U3.11 | AGREE | `P0_1` / `CAM_DATA1` | |
| K8 | P1_15 / SGPIO2 | `0x52` FUNC2 = SGPIO2 (`gpio.c:602`); parked `0x58`. LIVE | `Net-(U2E-P1_15)` -> L2 6-3 -> `CAM_DATA2` -> U3.10 | AGREE | `P1_15` / `CAM_DATA2` | |
| H9 | P1_16 / SGPIO3 | `0x52` FUNC2 = SGPIO3 (`gpio.c:603`); parked `0x58`. LIVE | `Net-(U2E-P1_16)` -> L2 5-4 -> `CAM_DATA3` -> U3.9 | AGREE | `P1_16` / `CAM_DATA3` | |
| G10 | P2_0 / SGPIO4 | `0x50` FUNC0 = SGPIO4 (`gpio.c:604`); parked `0x5C` (FUNC4 GPIO5[0] input, pull-down, `gpio.c:460`). LIVE | `Net-(U2E-P2_0)` -> L5 8-1 -> `CAM_DATA4` -> U3.8 | AGREE | `P2_0` / `CAM_DATA4` | |
| G7 | P2_1 / SGPIO5 | `0x50` FUNC0 = SGPIO5 (`gpio.c:605`); parked `0x5C`. LIVE | `Net-(U2E-P2_1)` -> L5 7-2 -> `CAM_DATA5` -> U3.7 | AGREE | `P2_1` / `CAM_DATA5` | |
| F5 | P2_2 / SGPIO6 | `0x50` FUNC0 = SGPIO6 (`gpio.c:606`); parked `0x5C`. LIVE. (297 only: `0x14` GPIO5[2] output = that model's "display enable", `gpio.c:241-244`, `gpio.c:407-411`: OTHER-MODEL) | `Net-(U2E-P2_2)` -> L5 6-3 -> `CAM_DATA6` -> U3.6 | AGREE | `P2_2` / `CAM_DATA6` | |
| G9 | P2_6 / SGPIO7 | `0x50` FUNC0 = SGPIO7 (`gpio.c:607`); parked `0x5C`. LIVE | `Net-(U2E-P2_6)` -> L5 5-4 -> `CAM_DATA7` -> U3.5 | AGREE | `P2_6` / `CAM_DATA7` | |
| E8 | P2_10 / GPIO0[14] | SFSP2_10 `0x10` FUNC0 output (`gpio.c:427-429`); `gpio_power_reset_set(1)` drives it **HIGH** in mode 1 and waits 200 ticks (`gpio.c:262-280`, 0x100056F8; `device.c:88`); never driven low. Names: "power / reset GPIO"; `docs/MFI_I2C_BRINGUP.md` 3.2 calls it "P0_14" (it is GPIO0[14] = P2_10). LIVE | **open** (no net) | CODE-ONLY | - (A: `J3_14` / FPA_EN) | harmless: an output driving an unconnected ball. On C the sensor supply comes straight from +2V8 through R2 (0R), so nothing needs this enable |

Bit order: SGPIOn = DATAn for n = 0..7, exactly the PCB's order through L2 / L5 (`C/decisions/nets.yaml`, the step-4
sense check). Directions agree with the die symbol `schematic_common/symbols/Sensor_Die_23L.yaml` (MCLK_P / ARESET_N
inputs, FRAME_P / RW_P / PCLK_P outputs, DATA0-7 bidirectional): **the firmware confirms the data bus is
bidirectional** (it writes 8 slices of a stored line into the sensor while RW is low, `isr.c:390-409`).

Not used by the firmware although they are sensor-unit balls: A10 P2_13, J2 P1_4, A8 P3_0, J1 P1_3, K1 P1_2, K2 P1_1
(all open on C: nothing to compare). U3.3, U3.4 (TP5), U3.22, U3.23 have no MCU connection on either side.

## 3. SPIFI flash (done)

The firmware never writes a SPIFI pin: the bootloader sets them (`s-f/targets/compact_pro_ff_bootloader/src/boot_main.c:344-349`)
and the firmware only drives the SPIFI controller (0x40003000) through its LPCSPIFILIB copy (`src/spifi*.c`). The
matching device record is "W25Q32FV" (JEDEC EF 40 16, 64 x 64 KB, quad read + quad write, QE set through status bit 9,
`src/spifi_devices.c:240-268`), so IO2 / IO3 carry data (quad mode). LIVE.

| ball | port pin | firmware / bootloader | PCB | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| E7 | P3_8 | bootloader `0x13` FUNC3 = SPIFI_CS, no pull, input buffer off (`boot_main.c:349`); output | `/MCU/SPIFI_CS` -> U5.1 /CS | AGREE | `SPIFI_CS` | no external pull-up on either side (CS idles high under the controller) |
| A7 | P3_3 | `0xD3` FUNC3 = SPIFI_SCK, no pull, input buffer on, glitch filter off, **slow slew** (`boot_main.c:344`); output | `/MCU/SPIFI_SCK` -> U5.6 CLK | AGREE | `SPIFI_SCK` | |
| D7 | P3_7 | `0xD3` FUNC3 = SPIFI_MOSI / IO0 (`boot_main.c:348`); bidir | `/MCU/SPIFI_MOSI` -> U5.5 DI / IO0 | AGREE | `SPIFI_MOSI` | |
| C7 | P3_6 | `0xD3` FUNC3 = SPIFI_MISO / IO1 (`boot_main.c:347`); bidir | `/MCU/SPIFI_MISO` -> U5.2 DO / IO1 | AGREE | `SPIFI_MISO` | |
| B7 | P3_5 | `0xD3` FUNC3 = SPIFI_SIO2 (`boot_main.c:346`); bidir (quad) | `/MCU/SPIFI_SIO2` -> U5.3 /WP / IO2 | AGREE | `SPIFI_SIO2` | |
| B8 | P3_4 | `0xF3` FUNC3 = SPIFI_SIO3, the only one with **fast slew** (`boot_main.c:345`); bidir (quad) | `/MCU/SPIFI_SIO3` -> U5.7 /HOLD / IO3 | AGREE | `SPIFI_SIO3` | |

- Observation (not a PCB matter): NXP's LPCOpen sets `0xF3` (fast slew) on all six SPIFI pins; this bootloader gives
  fast slew to SIO3 (P3_4) and slow slew to SCK (P3_3), which looks like the fast value landed one pin late. It boots
  and runs from this flash, so it works as built.
- The names are the same on both sides (the datasheet's SPIFI function names).

## 4. USB0, crystal, JTAG / reset (done)

| ball | pin | firmware | PCB | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| E1 / E2 | USB0_DP / USB0_DM (dedicated) | USB0 device through the ROM USBD stack: PLL0USB + BASE_USB0, CREG0 bit 5 cleared = PHY on (`src/usb_core.c:377-390`); bulk IN 0x82 on a 714. LIVE | `/USB/USB0_DP`, `/USB/USB0_DM` -> L3.6 / L3.7 (ECMF02) -> `USB_DP_CONN` / `USB_DM_CONN` -> J2.3 / J2.2 and J1.9 / J1.10 | AGREE | `USB0_DP` / `USB0_DM` | D+ / D- not swapped (step-4 sense check) |
| E3 | USB0_VBUS (dedicated) | no register access (no OTGSC / PORTSC VBUS read in `src/`) | `VBUS` (J2.1, J1.7, L1.1, L3.1) | PCB-ONLY | `VBUS` | dedicated sense pad; nothing for code to do |
| F1 | USB0_ID (dedicated) | no access (device-only firmware, no OTGSC) | `/USB/USB0_ID` -> L3.4 -> J2.4 | PCB-ONLY | `USB0_ID` | |
| F3 | USB0_RREF | - | R22 12k to GND | PCB-ONLY | - | analogue reference |
| B1 / C1 | XTAL1 / XTAL2 | crystal oscillator, not bypass (XTAL_OSC_CTRL bit 1 cleared), HF range because `OscRateIn` >= 20 MHz (`src/clocks.c:475-491`); `OscRateIn = 24 MHz` (`src/data_unattributed.c:79`); PLL1 / PLL0USB / PLL0AUDIO all from input 6 = crystal. LIVE | X1 24 MHz (XRCGB24M000F0L00R0) pads 1 / 3, C20 / C21 18 pF; X1.2 / X1.4 open | AGREE | `XTAL1` / `XTAL2` | see section 8 for what 24 MHz means for CLK0 |
| H2, C4, G3, H3 | TCK, TMS, TDI, TDO | no access (the startup only reads CoreDebug DHCSR, not a pin) | `/MCU/TCK_SWCLK` (J1.1, R3 10k up), `/MCU/TMS_SWDIO` (J1.2, R3 up), `/MCU/TDI` (J1.3), `/MCU/TDO_SWO` (J1.4) | PCB-ONLY | PCB names | debug pads only |
| B6 | RESET | no access | `/MCU/RESET_N` (J1.5, R3 10k up, C19 100 nF) | PCB-ONLY | `RESET_N` | |
| A6 | DBGEN | no access | `/MCU/DBGEN` (R3 10k to VDD: debug enabled) | PCB-ONLY | `DBGEN` | |

## 5. I2C0 and the MFi coprocessor U6 (done)

`i2c_init` (`src/i2c.c:255-284`, 0x10002308) runs at every boot from `app_init` (`src/app_init.c:245-249`, then
`i2c_deinit`) and again from the iAP link FSM (`src/comm.c:521`, `src/comm.c:708`) and RPC (`src/rpc_cmds.c:1722`);
model-blind, LIVE.

| ball | pin | firmware | PCB | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| D6 | I2C0_SCL (dedicated open-drain) | SFSI2C0 `0x808` = SCL / SDA input receivers on, glitch filters on, standard (not Fm+) drive (`i2c.c:261`; listing `i2c_init` `STR.W R2,[R3,#SCU_SFSI2C0]`); master at 400 kHz (`i2c.c:262-268`) | `I2C0_SCL` -> U6.6 SCL, R11 2.2k to VDD | AGREE | `I2C0_SCL` | the pads have no internal pull-up; R10 / R11 are the only pull-ups (VDD, the same rail as U6 VCC) |
| E6 | I2C0_SDA | as D6 | `I2C0_SDA` -> U6.2 SDA, R10 2.2k to VDD | AGREE | `I2C0_SDA` | |
| G4 | P1_7 / GPIO1[0] | SFSP1_7 `0x10` output; `sensor_reset_pulse(1)` (`i2c.c:145-165`, 0x100022B4): HIGH, 10 ms, **LOW 1 ms**, HIGH, 10 ms, then the I2C id read; `i2c_deinit` (`i2c.c:169-180`, 0x100023A4) sets SFSP1_7 `0x00` (FUNC0, **pull-up on**) and makes it an input, so it idles high. Names: `sensor_reset_pulse` (C and IDA), `GPIO_PORT_B_32_`, comment "reset pin for the Apple MFI APN337S3959" (`i2c.c:152`). LIVE. (297 only: revision bit 0, OTHER-MODEL) | `CP_RST` -> U6.7 RST (MFI337S3959) | NAME | `CP_RST` | same function (the coprocessor's active-low reset). The firmware's function name says "sensor" although the pin resets the MFi chip, not the sensor |

- I2C address: every transfer uses 7-bit **0x11** (`i2c.c:226`, `386`, `406`, `448`); U6 = Apple MFI337S3959 (CP 2.0C,
  whose RST level at reset selects the address, `C/reviews/step4_netlist_sense_check_S.md:157`). The firmware
  releases RST high before talking, so it relies on the high-RST address; consistent with 0x11 being the CP's
  RST-high address (the CP spec is not on disk; the firmware repo's `docs/MFI_I2C_BRINGUP.md` shows the bus traffic
  as 0x22 / 0x23).
- Id read: 8 bytes from register 0 (DeviceVersion, FirmwareVersion, AuthProtocolMajor / Minor, DeviceID), then the
  2-byte certificate length from register 0x30 (`i2c.c:271-281`); on success `g_i2c_init_ok = 1` selects the iAP USB
  descriptor set.

## 6. Shutter coil (done)

`sensor_gpio_control(sel)` (`src/gpio.c:335-392`, 0x10004C60) is called per frame from the streaming sequencer
(`src/frame.c:945`), from the mode FSM (`src/device.c:57`, `68`; `src/fsm.c:88`, `133`, `215`) and from RPC
(`src/rpc_cmds.c:1353`, `1362`). LIVE. `sel` 0 = open stroke, 1 = hold open, 2 = close stroke, 3 = hold closed, 4 =
release both, > 4 = no change (`include/sequencer.h:445-451`). Two pin pairs, each either driven complementary or
both floated (input, input buffer off):

- pair "high" = P2_3 (D8) + P2_4 (D9), driven unless `clamp[sel].high == 4`; SFS = `(clamp[sel].high << 8) | 0x14`
  (FUNC4 GPIO5[3] / GPIO5[4], no pull, EHD drive strength = the clamp value);
- pair "low" = P1_17 (H10) + P2_5 (D10), driven unless `clamp[sel].low == 4`; SFSP1_17 = `(low << 8) | 0x10` (FUNC0
  GPIO0[12]), SFSP2_5 = `(low << 8) | 0x14` (FUNC4 GPIO5[5]).
- Levels (`gpio.c:354-375`), with `m = g_sensor_config.mode_a` (the unit's shutter polarity): for sel 0 / 1, P2_3 =
  P1_17 = (m == 0), P2_4 = P2_5 = (m != 0); for sel 2 / 3 the other way round.
- Fallback clamps if the stored config is out of range (`src/fsm.c:193-212`): strokes (0, 2) low pair driven at EHD 1,
  high pair floating; holds (1, 3) high pair driven at EHD 0, low pair floating; 4 both floating. The real values come
  from the unit's stored settings (`g_sensor_config`).

| ball | port pin / GPIO | firmware | PCB | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| D8 | P2_3 / GPIO5[3] (high-drive) | pair "high", level (m == 0) on open / hold-open, (m != 0) on close / hold-closed; output or float. LIVE | `FLAG+` -> TH2 (coil terminal) + C11.2 + R8.2 | NAME | `FLAG+` | |
| H10 | P1_17 / GPIO0[12] (high-drive) | pair "low", same level as P2_3 in every state. LIVE | `Net-(U2F-P1_17)` -> R8 100R -> `FLAG+` | NAME | MCU side `P1_17` (R4 rule), coil side `FLAG+` | |
| D9 | P2_4 / GPIO5[4] (high-drive) | pair "high", always the opposite of P2_3. LIVE | `FLAG-` -> TH1 + C11.1 + R9.1 | NAME | `FLAG-` | |
| D10 | P2_5 / GPIO5[5] (high-drive) | pair "low", same level as P2_4 in every state. LIVE | `Net-(U2F-P2_5)` -> R9 100R -> `FLAG-` | NAME | MCU side `P2_5`, coil side `FLAG-` | |

- **No conflict**: both pairs always put the same polarity on the coil (P2_3 and P1_17 on FLAG+ share a level, P2_4
  and P2_5 on FLAG- share the other), so with both pairs driven they never fight; one pair drives the coil directly,
  the other through 2 x 100R. All four are the chip's high-drive pins (datasheet Table 3 note [3]), as the PCB's
  direct coil drive needs.
- The firmware comment (`gpio.c:320-325`) reads the two pairs as "two coils of a two-phase actuator under wave drive,
  one energised while the other floats". **The PCB shows one coil (TH1 / TH2)** driven by both pairs: a direct pair
  and a 100R pair. The code's behaviour fits the PCB; only that comment's model is wrong (a firmware-side doc fix).
  The firmware has no name for the two nets (`sensor_gpio_control`, `SHUTTER_*` selector names); `FLAG+` / `FLAG-`
  are the family convention (`naming_nets.md` q1).
- Which terminal moves the blade which way depends on `mode_a` per unit, so FLAG+ / FLAG- carry no fixed open /
  close meaning (the firmware calls the selector states open / close only by inference, `gpio.c:331-334`).

## 7. Buck mode, straps as balls, the remaining balls (done)

| ball | port pin / GPIO | firmware | PCB | verdict | proposed shared name | note |
|---|---|---|---|---|---|---|
| H6 | P1_10 / GPIO1[3] | SFSP1_10 `0x10` output, no pull (`gpio.c:197-210`, `gpio_p1_10_set` 0x10000588; listing `STR.W R2,[R3,#SCU_SFSP1_10]`, `STRB.W R0,[R3,#GPIO_PORT_B_35_]`); comment: "the MODE pin for the TI TPS62590DRV step-down converter: high forces fixed 2.25 MHz PWM". Set **HIGH** in power mode 1 and unknown modes (`clocks.c:1003`, the 96 MHz arm; `app_init` calls `set_power_mode(1)` at boot, `app_init.c:160`), **LOW** in modes 2 / 3 / 5 / 6 (`clocks.c:1028`, `1045`, `1063`), unchanged in mode 4. LIVE. (297 only: revision bit 3, OTHER-MODEL) | `BUCK_MODE` -> U4.2 MODE (TPS62590DRVR), R1 100k to GND | AGREE | `BUCK_MODE` | R1 holds MODE low (power-save) until the firmware drives it; the firmware names the part exactly as the PCB has it |
| F9 | P6_5 / GPIO3[4] | model strap `strap_hi`, read with pull-up `0x40` and left so (`periph_init.c:65-76`). LIVE | GND (direct) | AGREE | - (rail tie; schematic note "model strap") | reads 0 |
| F8 | P6_9 / GPIO3[5] | model strap `strap_lo`, read with pull-up `0x40` (`periph_init.c:67-76`). LIVE | open (no net) | AGREE | - (open; schematic note "model strap") | reads 1 through the internal pull-up -> model 714 |
| F6 | P6_4 / GPIO3[3] | revision bit 2, read with pull-up, parked `0x58` (`periph_init.c:237-260`). LIVE | GND | AGREE | - (rail tie) | 0 |
| G5 | P6_1 / GPIO3[0] | revision bit 1, as F6. LIVE. (368: bit 0, UNREACHED) | GND | AGREE | - (rail tie) | 0 |
| C9 | P6_11 / GPIO3[7] | revision bit 0, as F6. LIVE | GND | AGREE | - (rail tie) | 0 |
| H1 | P1_0 / GPIO0[4] | 603 / 714 probe driver (`periph_init.c:133-146`), only on strap code 2. OTHER-MODEL | open | CODE-ONLY | - | never runs on C |
| B10 | P2_9 / GPIO1[10] | 603 / 714 probe input (`periph_init.c:137-147`), code 2 only. OTHER-MODEL | open | CODE-ONLY | - | never runs on C; also boot pin BOOT3 (1.2) |
| H5 | P1_8 / GPIO1[1] | revision bit 1 on model 297 (`periph_init.c:170-201`). OTHER-MODEL | open | CODE-ONLY | - | never runs on C |
| K6, A1, A2, A3, B3, A4, A5 | CLK2, ADC0_1, ADC0_0/DAC, ADC0_3, ADC0_2, WAKEUP0, RTCX1 | none: no SFSCLK2 write, no ADC / DAC / RTC / event-router access anywhere in `src/`; the EMC branch clocks are gated off at bring-up (`CLK_MX_EMC`, `CLK_MX_EMC_DIV` flag 0, `src/tu007_helpers_data.c:162`, `168`; `src/helpers.c:700-708`) | GND (each) | PCB-ONLY | - | rail ties; the firmware leaves CLK2 (reset state "O; PU", EMC_CLK3) as it resets, so the `symbols_sy1.md` note on CLK2 into GND stays a hardware question |

Balls neither side uses (open on C, never touched by the firmware): C5 VBAT, B5 RTCX2, C3 RTC_ALARM (the firmware only
sets CREG0 bits 7:6, `app_init.c:169`), B4 TRST, E9 / E10 USB1, H7 P6_0, A9 P2_11, B9 P2_12, F7 P3_1, G6 P3_2, H4 PF_4,
J10 P1_18, K9 P1_19, A10 P2_13, J2 P1_4, A8 P3_0, J1 P1_3, K1 P1_2, K2 P1_1.

Firmware pin uses with no ball on the TFBGA100 (all UNREACHED: model 368 only): P9_3 / GPIO4[15], P7_7 / GPIO3[15]
(`gpio.c:245-248`, `gpio.c:268-275`, `gpio.c:413-420`), P6_3 / GPIO3[2] (`periph_init.c:207-213`).

## 8. Devices the firmware talks to vs the parts (done)

| device | firmware | board C part | verdict |
|---|---|---|---|
| SPI NOR flash | LPCSPIFILIB table of 16 records, the matching one "W25Q32FV" JEDEC **EF 40 16**, 64 x 64 KB = 4 MB, quad, 104 MHz (`src/spifi_devices.c:240-268`; the bootloader has the same record, `s-f/targets/compact_pro_ff_bootloader/src/spifi_devices.c:230-231`); data pages up to 0x142E0000 (`src/app_init.c:172-200`) and the 4 MiB USB readbacks (`readback/flash4m_usb_latest/README.md`) | U5 W25Q32JVZPIQ (Winbond 32 Mbit, JEDEC EF 40 16, the FV's successor) | AGREE |
| I2C slave | one address, 7-bit **0x11**, 400 kHz; id block + certificate length (`src/i2c.c:226-281`); "Apple MFI APN337S3959" in the comments, CP 2.0C (AuthProtocolMajor 2) | U6 MFI337S3959 (CP 2.0C) on I2C0, RST from P1_7 | AGREE (the firmware's "APN337S3959" is the same part as MFI337S3959) |
| crystal | `OscRateIn = 24 MHz` (`src/data_unattributed.c:79`), HF oscillator range (`src/clocks.c:485`) | X1 24 MHz (XRCGB24M000F0L00R0), C20 / C21 18 pF | AGREE |
| buck converter | "TI TPS62590DRV" MODE pin on P1_10 (`src/gpio.c:194-196`) | U4 TPS62590DRVR, MODE = U4.2 | AGREE |
| image sensor | no id read, no register bus (no SSP / I2C to it); 8-bit SGPIO bus, PCLK in, FRAME / RW in, MCLK out, ARESET_N out (section 2) | U3 23-land die (part unknown), the user's pin list | AGREE (interface); identity not checkable from the firmware |
| USB | USB0 device, ROM USBD stack | J2 micro-USB FPC + L3 ECMF02, J1 test pads | AGREE |

- **CLK0 / MCLK frequency (firmware-doc point, not a pin issue).** The firmware repo's `docs/FRAME_RATE.md` (section
  2.3) derives CLK0 = 12 MHz for this image from PLL0AUDIO (M 6, P 3) with "Fin = crystal (12 MHz)", and itself flags
  Fin as an assumption. The firmware's own `OscRateIn` and board C's X1 are both **24 MHz**, so by that document's
  formula (Fout = Fin x M / 2P) CLK0, the sensor's MCLK through R4, would be 24 MHz on this board. Its ratio claims
  (18 vs 27 Hz) are unaffected. (`docs/HARDWARE_BRINGUP.md` 18.1 already reads 24 MHz for the 1.3.0.0 image.)
- LP5907 U1 (EN tied to its input), the ECMF02 L3, the bead arrays and R2 have no firmware control: nothing to compare.

## 9. Naming (done)

Only seven balls have the same function under different names; everything else already agrees (the PCB's CAM_*,
SPIFI_*, I2C0_*, USB0_*, BUCK_MODE match what the code does, and the code mostly has no line names of its own).
Proposed shared names (rename nothing; the PCB names follow `schematic/reviews/naming_nets.md` R3 / R4 / R6, q1, q4):

| ball(s) | PCB net now | firmware name(s) now | proposed shared name | what the firmware side would change (suggestion only) |
|---|---|---|---|---|
| K3 CLK0 (-> R4 -> U3.17) | `Net-(U2E-CLK0)` -> `/Camera/CAM_MCLK` | "SGPIO clock-out pin", `sgpio_clock_enable`, `sgpio_clock_reenable`, `clk_setup_sgpio_48mhz` | **`CAM_MCLK`** (the function; MCU side of R4 = `CLK0` by R4) | call the three functions after the sensor clock (e.g. `cam_mclk_pin_init` / `cam_mclk_stop` / `cam_mclk_start`); fix the "BASE_PERIPH" comment (`src/clocks.c:754`, it is BASE_OUT) |
| J5 P1_9 (+ K4 P1_6) | `/Camera/CAM_ARESET_N` | "display enable (active-low)", `gpio_display_enable_set`; `scu_display_pins_init`; repo doc "P1_2" | **`CAM_ARESET_N`** | `gpio_display_enable_set(1)` means "assert the sensor reset" (pin LOW); e.g. `cam_reset_set(assert)`; the comments `gpio.c:233-234` and `MFI_I2C_BRINGUP.md` 3.2 name GPIO1[2] as "P1_2" (it is P1_9) |
| G4 P1_7 | `CP_RST` | `sensor_reset_pulse`, `GPIO_PORT_B_32_`, "MFI APN337S3959 reset" | **`CP_RST`** | e.g. `cp_reset_pulse`; the pin resets the MFi coprocessor, not the sensor |
| D8 P2_3, D9 P2_4 | `FLAG+`, `FLAG-` | `sensor_gpio_control` pair "high" (GPIO5[3] / GPIO5[4]), `SHUTTER_*` selectors | **`FLAG+`**, **`FLAG-`** | e.g. `shutter_drive(sel)`; the "two coils" comment (`gpio.c:320-325`) should say one coil, a direct pair + a 100R pair |
| H10 P1_17, D10 P2_5 | `Net-(U2F-P1_17)`, `Net-(U2F-P2_5)` (-> R8 / R9 -> FLAG+ / FLAG-) | the same function's pair "low" (GPIO0[12] / GPIO5[5]) | MCU side **`P1_17`** / **`P2_5`** (R4), coil side `FLAG+` / `FLAG-` | - |

- Other firmware-side naming slips met on the way (doc fixes for the firmware repo, no PCB impact): `gpio.c:259-260`
  and `MFI_I2C_BRINGUP.md` 3.2 call GPIO0[14] "P0_14" (it is P2_10); `gpio.c:233-234` writes GPIO port bits as P pins
  for all models ("368 -> P4_15", "297 -> P5_2": GPIO4[15] = P9_3, GPIO5[2] = P2_2). The firmware calls the sensor
  pipeline "display" throughout (`sgpio_display_init`, `scu_display_pins_init`): the PCB's `CAM_` is the better
  family name.
- PCB-side detail: `naming_nets.md` R4 gives the MCU side of every series part its port name (`CLK0`, `P1_14`,
  `P1_17`, `P2_5`, `P0_0` ...), but in `C/decisions/nets.yaml` these nets are now unlabelled KiCad names
  (`Net-(U2E-CLK0)` ...; `schematic/rename/C_sync.yaml`). If labels are added, the R4 names are the shared ones.

## Where I am

All sections done, Summary written (2026-12-10). Nothing open. Scratch: `work/fw_pins/fwC/` (`u2_nets.py`, `parts.py`,
`asm_pins.py`, `asm_pins_fw.txt` = the listing scan). Possible follow-ups only if the user asks: re-read the port-6
straps on the photos (Q1); an OTP read (Q2). (remaining balls: BUCK_MODE P1_10, port-6 ties, CLK2, ADC, WAKEUP, RTC, open
balls), then 8 (devices), 9 (naming), summary. Facts for 7: BUCK_MODE `gpio.c:197-210` (0x10000588), set 1 in power
mode 1 (default case) `clocks.c:1003`, 0 in modes 2 / 3 / 5 / 6 `clocks.c:1028,1045,1063`, untouched in mode 4; R1 100k
to GND. CLK_MX_EMC gated off at bring-up (`tu007_helpers_data.c:162` flag 0, `helpers.c:700-708`); SFSCLK2 never
written. CREG0 |= 0xC0 (`app_init.c:169`).
 (sensor interface: `src/gpio.c:438-657`, `src/isr.c:249-422`,
`src/device.c:84-128`), then 3-9. Facts already collected for later sections (not yet written):
- Sensor: SGPIO0-7 data (P0_0 83, P0_1 83, P1_15 82, P1_16 82, P2_0/1/2/6 80), SGPIO10 = P1_14 ext clock (PCLK),
  SGPIO8 = P1_12 qualifier (FRAME), SGPIO_MUX_CFG 0x65, SLICE_MUX_CFG 0x1C4; PINTSEL0 0x610F2428: PINT0 P1_5 rise,
  PINT1 P1_11 fall (CAM_FRAME), PINT2 P1_20 rise, PINT3 P6_2 fall (CAM_RW); data bus driven out (OENREG |= 0xFF) on
  RW falling (`isr.c:364,400`), tristated on RW rising (`isr.c:310`); P1_13 only parked 0x58; P1_9 GPIO1[2] =
  "display enable" active-low (= CAM_ARESET_N); P1_6 never touched; P2_10 GPIO0[14] "power/reset" (open on C);
  CLK0 SFSCLK0 0xD1 CLKOUT from PLL0AUDIO (`clocks.c:755-768`).
- Shutter `src/gpio.c:335-392`: pair P2_3/P2_4 (direct) and pair P1_17/P2_5 (100R), same polarity on FLAG+/FLAG-.
- BUCK_MODE P1_10 `gpio.c:197-210`, `clocks.c:1003-1063`; MFi RST P1_7 `i2c.c:145-180`, I2C0 SFSI2C0 0x808, addr 0x11.
- OscRateIn 24 MHz (`src/data_unattributed.c:79`) = X1 24 MHz; flash table has W25Q32FV EF 40 16 (`spifi_devices.c:240`).
