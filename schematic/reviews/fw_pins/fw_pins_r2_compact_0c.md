# Firmware vs PCB pin check, round 2: Compact 0.9.0.7, 0.9.1.0, 0.10.0.0, 1.0.0.0, 1.2.0.0 (agent r2c, 2026-12-10)

Scope: the five early Seek Compact 8 Hz application images in `s-f/targets/` (branch 4.218.1.15):
`compact_8hz_0_9_0_7`, `compact_8hz_0_9_1_0`, `compact_8hz_0_10_0_0`, `compact_8hz_1_0_0_0`, `compact_8hz_1_2_0_0`
(no bootloader targets). Method: `pcb_faithful/work/fw_pins/BRIEF.md` + `BRIEF_others.md` (diff against a checked
sibling). Likely baseline: 1.3.0.0 (`fw_pins_1300.md`, board B (Compact), hard-wired pins). Read-only on both
repositories. Board names: A (Mosaic), B (Compact), C (Compact_Pro), D (Nano).

## Batch table

| firmware | board | sensor | baseline | differences in pin use | conflicts |
|---|---|---|---|---|---|
| `compact_8hz_0_9_0_7` (0.9.0.7, Oct 3 2014) | B (Compact) only, hard-wired (no model straps) | B's 18-land 206 die, SSP0 slave + SCT, MCLK 60 MHz | 1.3.0.0 (`fw_pins_1300.md`) | **none** | fw13's three, unchanged (K6, A10 direction, K2 / K1 / A8 symbol types) |
| `compact_8hz_0_9_1_0` (0.9.1.0, Oct 2 2014) | B only | as above | 1.3.0.0 | **none** (only a sleep-mode clock divider differs) | the same three |
| `compact_8hz_0_10_0_0` (0.10.0.0, Oct 2 2014) | B only | as above | 1.3.0.0 (= 0.9.1.0 code) | **none** | the same three |
| `compact_8hz_1_0_0_0` (1.0.0.0, Oct 7 2014) | B only | as above | 1.3.0.0 (= 0.9.0.7 code, byte for byte) | **none** | the same three |
| `compact_8hz_1_2_0_0` (1.2.0.0, Oct 13 2014) | B only | as above | 1.3.0.0 | **none** | the same three |

## Summary

**All five run on board B (Compact) alone, with its own 18-land 206 die, and use the pins exactly as 1.3.0.0 does.**
Like 1.3.0.0 they have no board-model detection (no P6_x access, no model codes in the bytes): the pins are
hard-wired to B's copper (sensor reset F5 = P2_2, MFi reset G1 = P0_1, buck MODE K7 = P1_12, SSP0 slave + SCT select
through the B10-H1 link, CTIN_4 on A10, MCLK on K3, MFi chip at I2C 0x11, 24 MHz crystal). Shown from the bytes: every
image disassembled whole (capstone; IDA's raw-byte functions included) and compared function by function with 1.3.0.0:
every pin-touching function is semantically identical, the peripheral literal sets are identical, and the few
functions that differ (a sleep-mode clock divider in 0.9.1.0 / 0.10.0.0, calibration-buffer handling around stream
start, frame bookkeeping, comm constants) move no pin. 0.9.0.7 and 1.0.0.0 are the same code byte for byte (version /
date only); 0.9.1.0 and 0.10.0.0 differ by one comm constant.

Counts, per firmware and identical for all five (one primary verdict per ball, as fw13): **AGREE 36, NAME 5** (F5, G1,
K7, B10, H1), **CONFLICT 5** (K6; A10 direction; K2 / K1 / A8 die-symbol pin types), **CODE-ONLY 2** (G6, H4),
**PCB-ONLY 12**, CONST-ONLY 4, OTHER-MODEL 0, UNREACHED 0.

Conflicts (none new; all LIVE on B, all already decided or open with the user):
1. K6 CLK2: SFSCLK2 = CLKOUT into B's GND tie (the user: original design).
2. A10 / die land 8: read-only (CTIN_4) in the firmware, an output in the die symbol / connector table (documentation).
3. K2 / K1 / A8: the LPC is the SSP0 slave; the die symbol's pin types are the reverse (being changed to the
   SPI-master view, the user's decision).
Firmware-side only: the K7 MODE output released at every capture stop (W13), in all five.

Strap result: no model straps read; revision only on GetFirmwareInfo case 16 (P1_7-P1_10, B: open, open, open, GND)
-> **7**, as 1.3.0.0 / 4.8.2.1. Boot: application images (no bootloader targets); B boots from OTP = SPIFI, as assumed.
No sensor detection; the MFi probe on G1 / I2C 0x11 agrees with B.

Names: the five C trees are forks of 1.3.0.0 with its identifiers on the same lines (section 5); they add nothing to
`fw_pins_names.md` and only widen W1-W5, W13, M11, M12 to five more targets. Folder names: all five right (Compact,
8 Hz, version as in the image).

Questions for the user: **none new.** Open from fwB / fw13 and unchanged here: revision 7 vs silk "Rev 2" (fwB Q1),
the K7 release slip (fw13 Q2). Note only: two pairs of folders hold the same code (0.9.0.7 = 1.0.0.0, 0.9.1.0 ~
0.10.0.0).

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: image layout, tools, how the five relate to each other and to 1.3.0.0 | done |
| 1 | Which board (model logic / hard-wired pins), sensor | done |
| 2 | Straps: model / revision, boot pins, sensor detection | done |
| 3 | Pin-use diff vs 1.3.0.0, per firmware (sensor, SPIFI, USB, I2C / MFi, shutter, buck, parks, CLK2) | done |
| 4 | Conflicts | done |
| 5 | Identifiers per function F1-F28 (file:line), misleading ones | done |
| 6 | Target folder names | done |
| - | Batch table + Summary | done |

## 0. Method, and how the five images relate

**Inputs (the truth).** `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` of each target, segmented as
1.3.0.0 (`s-f/targets/<t>/onboarding/image_layout.json`): 0x2C0-byte flash header, then the code payload copied to SRAM
**0x10080628** and run there, data to 0x10000000 / 0x10000240. Addresses below are **runtime** addresses (IDA's
`firmware_to_be_reconstructed.asm` shows the code at stored = runtime - 0x80368). No target has a bootloader of its own:
each is an application image for the flash banks 0x14050000 / 0x14070000 (`base/<t>/factory_flash_reference.json`: a
"donor" reference, the bench Compact's 4 MiB dump = the 1.3.0.0 bench unit's flash with its bootloader).

| target | image | payload | header version | build date (string in the image) | sha256 (first 8) |
|---|---|---|---|---|---|
| `compact_8hz_0_9_1_0` | 47,368 B | 0x9544 | 0.9.1.0 | Oct 2 2014 13:48:57 | f0ff04d5 |
| `compact_8hz_0_10_0_0` | 47,368 B | 0x9544 | 0.10.0.0 | Oct 2 2014 14:16:26 | 68b31405 |
| `compact_8hz_0_9_0_7` | 47,352 B | 0x9534 | 0.9.0.7 | Oct 3 2014 18:31:47 | f3ecc810 |
| `compact_8hz_1_0_0_0` | 47,352 B | 0x9534 | 1.0.0.0 | Oct 7 2014 14:55:43 | 30f8737b |
| `compact_8hz_1_2_0_0` | 47,768 B | 0x9538 | 1.2.0.0 | Oct 13 2014 11:15:52 | 38a9036a |
| (baseline) `compact_8hz_1_3_0_0` | 47,768 B | 0x9514 | 1.3.0.0 | Oct 21 2014 14:58:29 | 862717a8 |

Build dates are not in version order: 0.9.1.0 and 0.10.0.0 (Oct 2) were built before 0.9.0.7 (Oct 3). All six images
carry "Seek Thermal PIR206 Firmware", "com.thermal.pir206.1", the iAP strings and "Target Platform: Guessing IOS".

**Tools (scratch `pcb_faithful/work/fw_pins/r2c/`).** IDA leaves many functions as raw bytes, so every image was
disassembled whole with capstone 5.0.7, function by function at the runtime addresses of
`s-f/targets/<t>/layout/functions.csv` (307 functions each), with fw13's register tracker (`track.py`, a copy of
`fw13/track13.py`): every load / store into SCU, GPIO, GIMA, PINT, SGPIO, SSP, SCT, CGU, CREG, I2C0, USB0, GPDMA and
every BL with known r0-r3 (`<v>_dis.txt`, `<v>_track.txt`). Then:
- `bindiff.py`: raw byte compare of same-size images;
- `fcmp2.py`: a semantic function-by-function compare against 1.3.0.0 (functions paired by index; literal-pool words
  compared with every 0x1xxxxxxx address mapped to ADDR, peripheral addresses and constants exact; instructions
  compared as text with branch targets mapped to callee names; outputs `sem_<v>_vs_1300.txt`, `sem_0907_vs_0910.txt`);
- `gaps.py`: functions.csv covers each payload (only 2- to 6-byte gaps inside the comm code, the same as in 1.3.0.0,
  disassembled by hand: comm-packet code, no peripheral access) and a literal scan of each payload for peripheral
  words: **identical counts in all six images** (SCU 0x40086000 x14, GPIO 0x400F4000 x11 + 0x400F6000 x1, GIMA x1,
  SSP0 x4, SSP1 x1, SCT 0x40000A40 x1, I2C0 x10, CREG x5, SPIFI x4; no PINT, no SGPIO, no UART).

**The five against each other (bytes).**
- **0.9.0.7 = 1.0.0.0** byte for byte except the header image id / version, the version string and the build date
  (7 runs, 22 bytes): the same code, rebuilt and renumbered.
- **0.9.1.0 = 0.10.0.0** except the header, version string, date and two immediates in `comm_send_response`
  (0x1008195C: `movs r0,#0xE5` / `#0xE6`, `mvn r0,#0x14` / `#0x13`, a USB / comm packet constant): no pin code differs.
- **0.9.1.0 vs 0.9.0.7**: 4 functions differ: the power-mode switch (`sub_10000CC0` 0x10081028: the sleep-mode IDIVE
  divider is 24 while the platform cell reads 3 or 0xF1, else 2, where 0.9.0.7 passes 2; a clock divider, no pin;
  `s-f/targets/compact_8hz_0_9_1_0/src/clocks.c:1207-1215` calls it the 0.9.0.6 behaviour), `comm_send_start_power_updates`
  (one extra `movs r3,#0`), `frame_line_op_1` (a copy loop over a 0x680-byte record), `setProt` (an embedded address
  table shifted by 0x10). By date and by this divider code the two pairs look like two lines of the same code
  (0.9.0.6-style: 0.9.1.0, 0.10.0.0; then 0.9.0.7 = 1.0.0.0 -> 1.2.0.0 -> 1.3.0.0); for pins it does not matter.
- The repo's own calibration survey files all five (and 1.3.0.0) in one family, "c32k_2014", on the bench Compact's
  flash (`s-f/docs/CALIBRATION_ALL_TARGETS.md:85, 123, 129-130`).

**The C.** Each target is a donor fork of 1.3.0.0 (its `fidelity_ledger.md`: every row `match`, 0 `todo`; 48
LIBRARY), so the C names below are 1.3.0.0's and the pin functions sit on the same file lines. The bytes decide every
fact; the C gives names only. Caution: the fork kept 1.3.0.0's address comments (e.g. `periph_init.c:511`
"display_enable_set (0x100850B4 ...)" in 0.9.1.0 / 0.10.0.0, where the function is at 0x100850CC) and its comments on
board models (`app_init.c:145-147`, `gpio.c:254`), which do not belong to these images either (section 1).

## 1. Which board: **B (Compact) with its own 18-land 206 die**, in all five

- **Pin code identical to 1.3.0.0.** Every pin-touching function of 1.3.0.0 (fw13 section 0: `gpio_p1_10_set`,
  `sensor_reset_pulse`, `i2c_dev_init`, `i2c_shutdown`, `cmd_GetFirmwareInfo`, `sensor_gpio_control`, `spifi_bringup`,
  `display_enable_set`, `capture_link_pins_init`, `capture_start` / `capture_stop`, `clkout_pin_enable`,
  `clkout_pll0audio_start`, `clkout_enable`, `sct_capture_pins_init` / `_release`, `sct_capture_events_init`,
  `capture_pins_release_all`, `capture_link_stop` / `_start`, `usb_start`, `app_init`, `Chip_GPIO_WriteDirBit`) is
  **semantically identical** in all five images (fcmp2: not in any difference list; only moved: +0x18 in 0.9.1.0 /
  0.10.0.0 after 0x10081028, and `app_init` / `Chip_GPIO_WriteDirBit` by +0x20 to +0x30 against 1.3.0.0). The callers
  that decide WHEN the pins move are the same as well, except as listed in section 3.2 (no pin effect).

| function | 0.9.0.7 / 1.0.0.0 | 0.9.1.0 / 0.10.0.0 | 1.2.0.0 | 1.3.0.0 |
|---|---|---|---|---|
| `gpio_p1_10_set` (K7 MODE) | 0x10080FFC | 0x10080FFC | 0x10080FFC | 0x10080FFC |
| `sensor_reset_pulse` (G1 = P0_1) | 0x10081FD8 | 0x10081FF0 | 0x10081FD8 | 0x10081FD8 |
| `i2c_dev_init` / `i2c_shutdown` | 0x10082024 / 0x100820AC | 0x1008203C / 0x100820C4 | as 0.9.0.7 | as 0.9.0.7 |
| `cmd_GetFirmwareInfo` (case 16 = revision) | 0x10083684 | 0x1008369C | 0x10083684 | 0x10083684 |
| `sensor_gpio_control` (shutter) | 0x10084D90 | 0x10084DA8 | 0x10084D90 | 0x10084D90 |
| `spifi_bringup` | 0x10084EA8 | 0x10084EC0 | 0x10084EA8 | 0x10084EA8 |
| `display_enable_set` (F5 = P2_2) | 0x100850B4 | 0x100850CC | 0x100850B4 | 0x100850B4 |
| `sct_capture_pins_init` / `_release` | 0x1008527C / 0x100852BC | 0x10085294 / 0x100852D4 | as 0.9.0.7 | as 0.9.0.7 |
| `capture_link_start` (SSP0 slave) | 0x100859E0 | 0x100859F8 | 0x100859E0 | 0x100859E0 |
| `app_init` | 0x100871AC | 0x100871BC | 0x100871B0 | 0x1008718C |

- **No board-model detection** in any of the five (as 1.3.0.0): no store to SFSP6_x (no SCU offset 0x300-0x33C in any
  track file), no read of GPIO3 apart from 1.3.0.0's own DIR3 writes (the P3_0 / P3_2 slip, fw13 3.3), and the model
  codes 0x129 / 0x170 / 0x25B / 0x2CA occur neither as literal words nor as immediates (the five `#0x170` hits are PC /
  struct offsets). The pins are hard-wired, and every hard-wired pin is **B's copper** (fw13 1.2, re-checked in
  `pcb_faithful/B/decisions/nets.yaml`): sensor reset F5 = `/Camera/CAM_ARESET_N` (U3.7, + K4), MFi reset G1 =
  `CP_RST` (U6.7), buck MODE K7 = `BUCK_MODE` (U4.2, R1), the SCT -> SSP0_SSEL loop B10 + H1 = `Net-(U2G-P1_0)`, SSP0
  slave on K2 / K1 / A8 (`CAM_MISO` / `CAM_MOSI` / `CAM_SCLK`), CTIN_4 on A10 (`CAM_SCT_NSS`), MCLK on K3, I2C0 MFi chip at
  0x11, 24 MHz crystal (`OscRateIn` = 24,000,000 at 0x100017E8 in all five, `src/app_data.c:57`).
- **A (Mosaic), C (Compact_Pro), D (Nano) do not fit**, for exactly fw13's reasons (1.2): on A the reset would go into
  an L5 data line (F5) and never reach J5, MODE into A's FRAME (K7), the MFi pulse into an L2 data line (G1) with no
  MFi chip; C has no B10-H1 loop and no SSP0 lines and needs SGPIO; D is a 304 SGPIO system. No SGPIO code in any of
  the five.
- **Sensor**: the 206 die on B ("PIR206" in every image; SENSORS.md "206 is B"), SSP0 slave 14-bit, MCLK = CLKOUT from
  PLL0AUDIO at 60 MHz (same `clkout_pll0audio_start`), 8 Hz class. No sensor board, no connector.
- **Dates**: built Oct 2-13 2014, after B's silk date "30 Sept 2014" (`pcb_faithful/B/README.md`: "PN 297, Rev 2").

**Result: all five run on B alone**; every firmware use below is LIVE on B unless marked (no OTHER-MODEL branches).

## 2. Straps

### 2.1 Board model / revision

- **Model**: not read (section 1). Same as 1.3.0.0.
- **Revision**: only `cmd_GetFirmwareInfo` case 16 (identical code; `src/rpc_cmds.c:2453` in 0.9.0.7 / 1.0.0.0 /
  1.2.0.0, `:2457` in 0.9.1.0 / 0.10.0.0): P1_7 / P1_8 / P1_9 / P1_10 (G4 / H5 / J5 / H6) set to 0x40 (input +
  pull-up), GPIO1[0..3] read as bits 0-3, on host request only, left with the pull-ups on. B: G4, H5, J5 open (1),
  H6 tied to GND (0) -> **7**, as under 1.3.0.0 and 4.8.2.1 (silk "Rev 2": the open question fwB Q1, unchanged).
  Verdict AGREE (straps read as designed). The H6 pull-up on the GND tie after a case-16 request is the same note as
  fw13 2.1.

### 2.2 Boot pins (datasheet Table 5) and boot source

These are application images; no bootloader target exists for any of the five (they load from the banks
0x14050000 / 0x14070000 through the resident bootloader). B's boot pins are unchanged (fwB 1.2, rv3 item 6): P2_9
(B10) = HIGH via the B10-H1 link and the reset pull-ups, P2_8 (C6) VDD, so no Table 5 mode applies and B boots from OTP
BOOT_SRC = SPIFI, as the SPIFI XIP bootloader assumes. The applications themselves re-program the SPIFI pins with the
same `spifi_bringup` as 1.3.0.0 (section 3). **AGREE** (as fw13 2.2).

### 2.3 Sensor / module detection

None, as 1.3.0.0: no sensor-id read, no sensor-board detection. The only probe is the MFi chip at I2C 0x11 (USB
personality: "Target Platform: Guessing IOS" -> "iAP IC not responding.  Guessing Windows."), with the same
`i2c_dev_init` / `sensor_reset_pulse` code (P0_1 = G1 pulse).

## 3. Pin use against the baseline 1.3.0.0 (`fw_pins_1300.md`)

### 3.1 Result: **the same as 1.3.0.0, ball for ball, in all five**

Baseline: 1.3.0.0 (fw13), the closest checked sibling (same family, same layout, same 307 functions, built 8-19 days
later). Every pin-touching function is semantically identical (section 1 table), the peripheral literal sets are
identical (section 0), and the calls that move the pins (`set_power_mode` -> `gpio_p1_10_set`, `capture_start` /
`capture_stop`, `sensor_gpio_control`, `i2c_dev_init` / `i2c_shutdown`, `display_enable_set`) are made from the same
callers with the same known arguments (scratch `r2c/callers.txt`), except the two small sequencing differences of 3.2.
So fw13's ball tables (sections 3-9) apply unchanged to 0.9.0.7, 0.9.1.0, 0.10.0.0, 1.0.0.0 and 1.2.0.0, all LIVE on B:

| ball(s) | function (identical in all five) | B's net | verdict (as fw13) |
|---|---|---|---|
| K3 | CLK0 = CLKOUT (0x19 at boot, 0xF1 while streaming), MCLK 60 MHz from PLL0AUDIO | `CAM_MCLK` -> U3.12 | AGREE |
| F5 (+ K4) | P2_2 = GPIO5[2] out, LOW = sensor held in reset, HIGH while streaming (`display_enable_set`); K4 P1_6 = CTIN_5 | `CAM_ARESET_N` -> U3.7 | NAME (F5), AGREE (K4) |
| A10 (+ J2, J4) | P2_13 = CTIN_4 input (SCT ev2), never an output; J2 / J4 parked inputs | `CAM_SCT_NSS` -> U3.8 | CONFLICT (direction, documentation; as fw13 2) / AGREE |
| K2, K1, A8 (+ J1) | SSP0 slave: MISO out (0x05), MOSI in (0x45), SCK in (0x44); J1 parked | `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` | AGREE by name; CONFLICT with the die symbol's pin types (fw13 3; being changed by the user's decision) |
| B10 + H1 | CTOUT_3 (0x11) -> SSP0_SSEL (0x45), the SCT-made select | `Net-(U2G-P1_0)` | NAME (-> `SSP0_SSEL`, decided) |
| A7, B8, B7, C7, D7, E7 | SPIFI (P3_3 0xF3, P3_4-P3_7 0xD3, P3_8 0x13; `spifi_bringup`) | `SPIFI_*` -> U5 | AGREE |
| E1, E2, E3 / F1 / F3 / USB0 supplies | USB0 device; OTGSC IDPU cleared, ID never read | `USB0_DP` / `_DM`, `VBUS` / `USB0_ID` / R22 | AGREE / PCB-ONLY |
| D6, E6 | I2C0 400 kHz (SFSI2C0 0x808), MFi chip at 0x11 | `I2C0_SCL` / `I2C0_SDA` -> U6 | AGREE |
| G1 | P0_1 = GPIO0[1]: MFi reset pulse high / 1 ms low / high, then input with pull-up (`sensor_reset_pulse`) | `CP_RST` -> U6.7 | NAME (function agrees) |
| D8, D9, H10, D10 | shutter pairs P2_3 / P2_4 (direct), P1_17 / P2_5 (via R8 / R9) | `FLAG+`, `FLAG-`, `Net-(U2F-P1_17)`, `Net-(U2F-P2_5)` | AGREE |
| K7 | P1_12 = GPIO1[5] out: buck MODE, HIGH in power mode 6 (streaming), LOW otherwise (`gpio_p1_10_set`); released to input at every capture stop (fw13 3.3 / W13) | `BUCK_MODE` -> U4.2, R1 237k | NAME |
| G4, H5, J5, H6 | revision read only (case 16) | open, open, open, GND | AGREE (-> 7) |
| K6 | SFSCLK2 = 0x19 = CLKOUT (app_init) | GND | CONFLICT (level; the user: original design) |
| G6, H4 | P3_2 / PF_4 parks (0x1C / 0x19) | no net | CODE-ONLY (harmless) |
| P4_7, PF_0, CLK1, CLK3 | 0x19 parks | not bonded | CONST-ONLY |
| B1 / C1 | 24 MHz crystal (`OscRateIn` 0x100017E8) | X1 24 MHz | AGREE |
| debug balls, ADC, RTC, C6 / C10 | not touched | as fw13 9 | PCB-ONLY / AGREE |

Counts per firmware (one primary verdict per ball, as fw13): **AGREE 36, NAME 5 (F5, G1, K7, B10, H1), CONFLICT 5 (K6;
A10 direction; K2 / K1 / A8 symbol pin types), CODE-ONLY 2 (G6, H4), PCB-ONLY 12, CONST-ONLY 4, OTHER-MODEL 0,
UNREACHED 0** - identical for all five.

### 3.2 What does differ from 1.3.0.0 (no pin effect)

| function | 0.9.1.0 / 0.10.0.0 | 0.9.0.7 / 1.0.0.0 | 1.2.0.0 | effect on pins |
|---|---|---|---|---|
| power-mode switch `sub_10000CC0` (0x10081028) | sleep mode 5: IDIVE divider 24 while the platform cell reads 3 / 0xF1, else 2 (1.3.0.0: 2) | as 1.3.0.0 | as 1.3.0.0 | none: a clock divider; the three `gpio_p1_10_set` calls (LOW in modes 4 / 5, HIGH in mode 6) are the same |
| stream start: `fsm_mode_gate_step` (1.3.0.0 `fsm_enter_mode3`) | calls `power_vote_active` first, clears (state 7) or copies the 0xFD80-byte calibration buffer at 0x20000000, then `set_power_mode(6)` in every state | the same | the same | none: streaming still starts in power mode 6, so K7 MODE is HIGH while streaming, as in 1.3.0.0 (which skips the mode-6 call in state 7); the `sensor_gpio_control(7)` call (a no-op selector) and its state test are the same |
| `settings_load_or_default` | also copies the calibration buffer at boot | the same | the same | none (memory only); `set_power_mode(2)` / `(3)` as 1.3.0.0 |
| `frame_capture_step`, `frame_line_dispatch`, `frame_line_op_1` | line-record stride 14 B (1.3.0.0: 34 B), a shorter frame-header validity test (words +0x248..+0x252), log id 0xB00CA (1.3.0.0: 0xB00C9), the sync-lost restart without 1.3.0.0's extra log line | the same (no `frame_line_op_1` change) | header test and restart as 0.9.0.7, stride as 1.3.0.0, log id 0xB00C8 | none: frame bookkeeping; the `sensor_gpio_control` / `streaming_stop` / `stream_session_restart` calls are the same; the SCT MATCHREL1 store (0x40000204) is in all six |
| `comm_send_response`, `comm_send_start_power_updates`, `device_identity_usb_start` (1.3.0.0 `build_usb_descriptors`), `setProt` | packet constants, one `movs`, an embedded SPIFI-library address table | the same minus `comm_send_response` | the same | none |

Nothing in the five images is OTHER-MODEL or UNREACHED that is not also so in 1.3.0.0. The firmware-side slip of
fw13 3.3 / W13 (GPIO direction bits indexed by port pin, so every capture stop releases K7's MODE output to R1's
pull-down) is present in all five (same `sct_capture_pins_release`, `capture_pins_release_all`, `capture_link_start`
/ `_stop` bytes).

### 3.3 Devices

The same as fw13 10: SPIFI flash through the NXP SPIFI library (B: S25FL032P, 4 MiB), MFi coprocessor at I2C
**0x11**, 400 kHz, registers 0x00 / 0x30, reset on **P0_1 = G1** (B: MFI337S3959, RST = U6.7 on G1), 24 MHz crystal
(B: X1 24 MHz), sensor "PIR206" on SSP0 (B: the 18-land 206 die), buck MODE on K7 (B: TPS62590). All AGREE.

## 4. Conflicts

**No new conflict.** The five carry exactly 1.3.0.0's conflicts, all LIVE on B and all already in front of the user:

1. **K6 CLK2**: SFSCLK2 = 0x19 = CLKOUT at boot (`app_init.c:1278` in 0.9.0.7 / 0.9.1.0 / 0.10.0.0 / 1.0.0.0, `:1289`
   in 1.2.0.0), never changed; K6 is tied to GND on B, so the 60 MHz MCLK is driven into the tie while streaming.
   The user noted the CLK2 ground tie as the original design.
2. **A10 / die land 8 direction**: the firmware only reads it (CTIN_4); the die symbol / connector table make it a
   processor output (documentation; fwB Q2 / rv3 Q3). No bootloader drive of A10 in these images (they have none).
3. **K2 / K1 / A8 die-symbol pin types**: the LPC is the SSP0 slave; the symbol has the master's types reversed. The
   user's decision (the die symbol becomes the SPI-master view) resolves it.

Firmware-side (not copper): the K7 MODE release at every capture stop (W13), in all five.

## 5. Identifiers per function (F1-F28 of `fw_pins_names.md`)

The five C trees are forks of 1.3.0.0 and carry its identifiers on **the same lines** (checked by grep in each target),
so they extend `fw_pins_names.md` section 8a's c1300 column one for one. Paths `s-f/targets/<t>/src/` (or `include/`);
"all" = the five targets; where a line differs it is given as 0.9.0.7, 1.0.0.0 / 0.9.1.0, 0.10.0.0 / 1.2.0.0. Marks as in
the names table: **[W]** wrong about the hardware, **[M]** misleading. All LIVE on B unless stated.

| row | identifiers (file:line, all five) | mark | note |
|---|---|---|---|
| F1 MCLK (K3) | `clkout_pin_enable` `periph_init.c:120`, `clkout_pll0audio_start` `periph_init.c:278` (60 MHz), `clkout_enable` `periph_init.c:128` | `clkout_enable` [M] (it stops CLKOUT; M11) | the right model names for F1 |
| F2 ARESET_N (F5 + K4) | `display_enable_set(int enable)` `periph_init.c:521`, comment "drive the P5_2 enable line" `periph_init.c:511`; set-up `app_init.c:1212-1213` / `:1212-1213` / `:1223-1224` (`Chip_GPIO_WriteDirBit(gpio, 5, 2, 1)`, `display_enable_set(1)`); K4 = CTIN_5 in `sct_capture_pins_init` `periph_init.c:151` | [W] (W1: it is the sensor reset; "P5_2" = GPIO5[2] = P2_2) | `periph_init.c:511` also gives 1.3.0.0's address 0x100850B4, wrong for 0.9.1.0 / 0.10.0.0 (0x100850CC) |
| F3 FPA_EN | - | - | B has none; not touched |
| F4 SCT_NSS (A10) | CTIN_4 in `sct_capture_pins_init` `periph_init.c:151`; released in `sct_capture_pins_release` `periph_init.c:332` | - | never an output |
| F5-F7 MOSI / MISO / SCLK | SSP0 slave in `capture_link_start` `periph_init.c:1037`; idle in `capture_pins_release_all` `periph_init.c:404`, `capture_link_stop` `periph_init.c:482`; boot park `capture_link_pins_init` `periph_init.c:431` | - | |
| F8-F11 parallel bus | - | - | no SGPIO, no PIN_INT code |
| F12 / F13 shutter | `sensor_gpio_control(unsigned result)` `gpio.c:360`; "two coils of a two-phase ..." `include/sequencer.h:436` | [M] (M12) / [W] (W5) | |
| F14 BUCK_MODE (K7) | `gpio_p1_10_set(int force_pwm)` `gpio.c:232`, head comment "drive P1_10" `gpio.c:198` (the body comment `gpio.c:202` says P1_12); the release slip in `sct_capture_pins_release` `periph_init.c:332` (W13) | [W] (W3: drives P1_12) | |
| F15 I2C0 | `i2c_dev_init` `hand_i2c.c:28`, `i2c_shutdown` `i2c.c:447` | - | only when an iOS host talks iAP or on GetFirmwareInfo case 9 |
| F16 CP_RST (G1) | `sensor_reset_pulse(int deassert)` `i2c.c:181` (its comment `i2c.c:178` names P0_1 / GPIO0[1] right) | [W] for the function name (W2) | pulses B's G1, as c1300 |
| F17 SPIFI | `spifi_bringup` `hand_spifi.c:79` | - | no bootloader target |
| F18 sensor-board flash | - | - | |
| F19-F21 USB0 | `usb_start` `usb_core.c:1163`; OTGSC IDPU cleared `app_init.c:1270` / `:1270` / `:1281`; ID never read | - | |
| F22 model straps | **none in the image**; leftovers of the sibling revisions in the C: prototypes `peripherals_init` (`app_init.c:34`, `periph_init.c:52`), `board_variant_detect` (`app_init.c:1069` / `:1069` / `:1080`), `gpio_display_enable_set` (`gpio.c:272`), the model comments `app_init.c:146-147` and `gpio.c:254` ("368 -> P4_15, 603/714 -> P1_2, 297 -> P5_2") | [M] (comments of other revisions; W4 for the port-pin spelling) | CONST-ONLY: declarations and comments, no code in these images |
| F23 revision straps (G4, H5, J5, H6) | `cmd_GetFirmwareInfo` `rpc_cmds.c:2302` / `:2306` / `:2302`, case 16 at `rpc_cmds.c:2453` / `:2457` / `:2453` | - | -> 7 on B |
| F24 B10-H1 link | CTOUT_3 in `sct_capture_pins_init` `periph_init.c:151`, SSP0_SSEL in `capture_link_start` `periph_init.c:1037`; SCT events `sct_capture_events_init` `periph_init.c:701` | - | the SCT-made select (-> `SSP0_SSEL`) |
| F25 boot pins | - | - | |
| F26 crystal | `OscRateIn` = 24,000,000 `app_data.c:57` | - | |
| F27 debug, F28 LEDs / buttons | - | - | |
| (K6 CLK2, not a row) | `scu[APP32K_SFSCLK_2] = 0x19u` `app_init.c:1278` / `:1278` / `:1289` | - | CLKOUT into B's GND tie (conflict 1) |

Nothing new for the names table: the five add no function, no PCB name and no new wrong / misleading identifier;
they only widen W1-W5, W13, M11, M12 to five more targets (same files, same lines, except `app_init.c` and
`rpc_cmds.c` as given).

## 6. Target folder names

| folder | image says | verdict |
|---|---|---|
| `compact_8hz_0_9_0_7` | version 0.9.0.7 (header + string), PIR206 32K Compact, B | right |
| `compact_8hz_0_9_1_0` | 0.9.1.0 | right |
| `compact_8hz_0_10_0_0` | 0.10.0.0 | right |
| `compact_8hz_1_0_0_0` | 1.0.0.0 | right |
| `compact_8hz_1_2_0_0` | 1.2.0.0 | right |

Family (Compact = B with the 206 die), rate class and version are right for all five, as for c1300 (same capture
engine and SCT timing code as 1.3.0.0, so "8hz" holds as much as it does there). Two notes only: 0.9.0.7 and
1.0.0.0 are the same code under two version numbers (built Oct 3 and Oct 7), and 0.9.1.0 / 0.10.0.0 likewise (Oct 2,
one comm constant apart); version numbers are not in build order (0.9.1.0 and 0.10.0.0 precede 0.9.0.7).

## Where I am

All sections 0-6, the batch table and the Summary written (2026-12-10). Nothing open. Scratch in
`pcb_faithful/work/fw_pins/r2c/`: `track.py` (fw13's capstone disassembler + register tracker), `<v>_dis.txt` /
`<v>_track.txt` for the five and 1.3.0.0, `bindiff.py` (raw byte compare), `fcmp2.py` (semantic function compare;
outputs `sem_<v>_vs_1300.txt`, `sem_0907_vs_0910.txt`), `fcmp.py` + `cmp_track_*` / `cmp_dis_*` (first, text-level
compare), `gaps.py` + `gaps_lits.txt` (coverage and peripheral literal scan), `callers.txt` (callers of the
pin-moving functions), `strs.py` (strings / build dates). Next: section 3 (pin-use diff: "same as baseline" + the non-pin differences of
`frame_capture_step`, `settings_load_or_default`, `fsm_mode_gate_step` / `fsm_enter_mode3`, power-mode switch),
section 4 conflicts (inherited from fw13), 5 identifiers, 6 folder names. Scratch outputs in `work/fw_pins/r2c/`:
`sem_*_vs_1300.txt` (semantic diffs), `gaps_lits.txt`.
