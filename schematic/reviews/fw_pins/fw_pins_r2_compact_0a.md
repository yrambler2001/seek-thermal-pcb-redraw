# Firmware vs PCB pin check, round 2: early Compact firmwares 0.3.0.1 - 0.6.0.4 (agent r2a, 2026-12-10)

Scope: five firmware targets in `s-f/targets/` (branch 4.218.1.15): `compact_8hz_0_3_0_1`, `compact_8hz_0_5_0_2`,
`compact_8hz_0_5_1_0`, `compact_8hz_0_5_1_3`, `compact_8hz_0_6_0_4` (none has a bootloader target of its own). For
each: which board (A (Mosaic), B (Compact), C (Compact_Pro), D (Nano)) and sensor it runs on, the closest checked
sibling as baseline (1.3.0.0, `fw_pins_1300.md`, B, hard-wired pins), every pin-use difference
against that baseline with its verdict against the PCB, the identifiers per function F1-F28 of `fw_pins_names.md`, and
whether the target folder name is right. Briefs: `pcb_faithful/work/fw_pins/BRIEF.md`, `BRIEF_others.md`. Read-only on
both repositories; scratch in `pcb_faithful/work/fw_pins/r2a/`.

## Batch table

| Firmware | Board | Sensor | Baseline | Differences (vs 1.3.0.0, on B) | Conflicts (LIVE) |
|---|---|---|---|---|---|
| 0.3.0.1 (May 2014, DEBUG, own unoptimised code) | **B (Compact)**, hard-wired, no straps | B's 18-land 206 die, SSP0 slave + SCT, MCLK 60 MHz | 1.3.0.0 | no K7 / buck MODE (PCB-ONLY); K6 never CLKOUT; no revision read, no parks, no OTGSC; SCT pins set once at boot; shutter one pair at a time, normal drive; MFi P0_1 held HIGH; DIR slip without K7 | 4 doc / symbol (A10; K2, K1, A8) = base minus K6 |
| 0.5.0.2 (Jun 2014, DEBUG) | B | same | 1.3.0.0 | as 0.3.0.1 (1.3.0.0's code base); shutter SFS only at run-mode entry | same 4 |
| 0.5.1.0 (Jul 2014, DEBUG) | B | same | 1.3.0.0 | as 0.5.0.2 + **K7 MODE back** (HIGH in run mode, never released) + shutter SFS at boot | same 4 |
| 0.5.1.3 (Jul 2014, DEBUG) | B | same | 1.3.0.0 | pin-identical to 0.5.1.0 | same 4 |
| 0.6.0.4 (Aug 2014) | B | same | 1.3.0.0 | as 0.5.1.0, shutter = 1.3.0.0's `sensor_gpio_control` (identical) | same 4 |

## Summary

- **All five run on board B (Compact) with its own 18-land 206 die** ("PIR206" in every image), hard-wired like 1.3.0.0:
  no GPIO input is read anywhere (no model straps, no revision straps, no sensor detection). Every hard-wired pin is
  B's: sensor reset F5 (P2_2), MFi reset **G1 (P0_1) = B's CP_RST**, buck MODE K7 (P1_12, where driven), the B10-H1
  SCT -> SSP0_SSEL loop, A10 / A8 capture lines, MFi chip at 0x11, 24 MHz crystal. A, C, D fail on the same pins as in
  `fw_pins_1300.md` 1.2. Boot: B boots from OTP = SPIFI (no bootloader targets for these five).
- **Counts** (one verdict per ball): 0.5.1.0 / 0.5.1.3 / 0.6.0.4: **AGREE 32, NAME 5, CONFLICT 4, PCB-ONLY 14**;
  0.3.0.1 / 0.5.0.2: **AGREE 32, NAME 4, CONFLICT 4, PCB-ONLY 15** (K7 untouched); CODE-ONLY, CONST-ONLY, OTHER-MODEL,
  UNREACHED 0 in all.
- **Conflicts**: no new one. The four left are the known documentation / symbol items: A10 land 8 read as CTIN_4 while
  the die symbol types it an input (fwB 2 / fw13 2); K2 / K1 / A8 die-symbol pin types backwards (resolved by the
  user's SPI-master die-symbol change). **1.3.0.0's K6 conflict does not exist in these images** (SFSCLK2 never written).
- **Pin-use differences vs 1.3.0.0** (none is a copper conflict): K7 never driven by 0.3.0.1 / 0.5.0.2 (U4 stays on R1's
  pull-down = automatic PFM / PWM); in 0.5.1.x / 0.6.0.4 MODE is never released (the 1.3.0.0 direction-bit slip on K7
  does not exist; the early slip hits only open balls G4 / H5 / J5 / G5); the SCT and its pins are armed once at boot;
  the shutter drives one pair at a time with normal drive (0.3.0.1-0.5.1.3); P0_1 is held HIGH after the MFi pulse;
  no revision read, no P3_2 / PF_4 parks, no USB ID pull-up change.
- **Names**: every PCB name holds; NAME rows F5 `CAM_ARESET_N`, G1 `CP_RST`, K7 `BUCK_MODE`, B10 + H1 `SSP0_SSEL` as
  in `fw_pins_1300.md`. New misleading firmware identifiers: `sensor_gpio_drive_fwd / _rev(int route_b)` (c0502-c0513,
  parameter inverted), `gpio_p5_2_set_inverted` (c0301, = the sensor reset), `shutter_coil0 / coil1` (c0301, one coil).
  Folder names all right.
- **Question for the user**: Q1 Are these five 2014 images (May-Aug 2014; four "(DEBUG)") known development firmwares
  of B (PN 297), run on an earlier revision of it (B's silk: "Rev 2", 30 Sept 2014, later than all five builds)?
  Everything in the images says B's wiring; nothing on our side changes either way. Unchanged from fwB / fw13, not
  repeated: land 8 direction, die-symbol pin types, B10 + H1 name.

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: image layouts, where pins are touched, tools | done |
| 1 | Which board / sensor per firmware (model logic or hard-wired pins) | done |
| 2 | Straps: model / revision, boot pins, sensor detection | done |
| 3 | The early scheme on B: differences vs 1.3.0.0 (all five), ball table, verdict counts | done |
| 4 | 0.3.0.1 vs baseline (own code base) | done |
| 5 | 0.5.0.2 vs baseline | done |
| 6 | 0.5.1.0 and 0.5.1.3 vs baseline (pin-identical pair) | done |
| 7 | 0.6.0.4 vs baseline | done |
| 8 | Devices (flash, I2C address, crystal, sensor) | done |
| 9 | Identifiers per function F1-F28, misleading names | done |
| 10 | Target folder names | done |
| - | Batch table, Summary, questions | done |

## 0. Method

- **The truth**: each target's `base/<t>/firmware_to_be_reconstructed.bin` (segmented images, header magic 0xA1B2C3D4,
  layout in `s-f/targets/<t>/onboarding/image_layout.json`). Code runs from SRAM: 0.3.0.1, 0.5.0.2, 0.5.1.0, 0.5.1.3 at
  **0x10000000** (stored at flash 0x140002C0; runtime = file offset - 0x2C0 + 0x10000000); 0.6.0.4 at **0x10080628**
  (as 1.3.0.0). All addresses below are runtime addresses.

  | target | version (header) | size | build date (string) | identity strings | code |
  |---|---|---|---|---|---|
  | `compact_8hz_0_3_0_1` | 0.3.0.1 | 61,132 B | May 3 2014 | "SeeK Thermal PIR206 Firmware (DEBUG)", "PIR206" | gcc 4.8, `-O0`-style (every SCU / GPIO access through small helpers) |
  | `compact_8hz_0_5_0_2` | 0.5.0.2 | 42,212 B | Jun 26 2014 | "SeeK Thermal PIR206 Firmware (DEBUG)", "PIR206" | optimised, the 1.3.0.0 code base |
  | `compact_8hz_0_5_1_0` | 0.5.1.0 | 44,560 B | Jul 14 2014 | as 0.5.0.2 + "Starting sensor comm check" | as 0.5.0.2 |
  | `compact_8hz_0_5_1_3` | 0.5.1.3 | 44,552 B | Jul 16 2014 | as 0.5.1.0 | as 0.5.0.2 |
  | `compact_8hz_0_6_0_4` | 0.6.0.4 | 45,420 B | Aug 11 2014 | "Seek Thermal PIR206 Firmware " (no DEBUG) | as 0.5.0.2, relocated like 1.3.0.0 |

- **No bootloader targets** exist for these five (the folder list has none; each target's
  `base/<t>/factory_flash_reference.json` says the flash reference is a *donor* dump with the bootloader of another
  camera). So only the applications are checked; their boot assumption is the same as 1.3.0.0's (section 2.2).
- The C (`src/`) is byte-exact for every function in all five (`fidelity_ledger.md`: 0 `todo` rows) and was used for
  names only. Caution, as fw13 found for 1.3.0.0: the trees also carry sibling / donor code that is **not in the image**
  (e.g. `compact_8hz_0_3_0_1/src/gpio.c:208` `gpio_p1_10_set`, `compact_8hz_0_5_1_0/src/clocks.c:1173-1257` power-mode
  calls of `gpio_p1_10_set`): only functions listed in `layout/functions.csv` (IDA's view of the binary) count, and every
  fact below is from the bytes.
- **Tools** (scratch `pcb_faithful/work/fw_pins/r2a/`): `track2.py` = fw13's `track13.py` extended to carry register
  values across branches (state merged at branch targets, IT blocks merged), which recovers stores after a
  `bx lr` (e.g. Board_I2C_Init's SFSI2C0 store); run on every function of `layout/functions.csv` of the five images and,
  as a control, of 1.3.0.0 (it reproduces every pin access of `fw_pins_1300.md`); outputs `t<ver>_dis.txt` /
  `t<ver>_track.txt`; `norm.py` -> `n_<ver>.txt` / `na_<ver>.txt` (pin accesses per function, decoded, diffable);
  `fncmp.py` (function-by-function comparison of two images, addresses masked).
- **Cross-checks that nothing is missed**: `litfn.py` (every literal word in the peripheral windows, in every mapped
  region, attributed to its function; `lit_<ver>.txt`): all SCU / GPIO / GIMA literals sit in the functions listed in
  the sections below; **0 PINT, 0 SGPIO, 0 UART literals** in all five; the only SSP1 literal is LPCOpen's
  `Chip_SSP_SetBitRate` / `ssp_get_clock_index` clock-index compare (as 1.3.0.0). rv1's `scan.py` for every
  `STR.W/LDR.W [Rn,#imm12]` with imm12 = SFSCLK0-3 (0xC00-0xC0C), SFSI2C0 (0xC84), PINTSEL (0xE00-0xE0C): only
  SFSCLK0 (two stores) and SFSI2C0 (one) in 0.5.0.2-0.6.0.4; only SFSI2C0 in 0.3.0.1 (its SFSCLK0 store goes through the
  `Chip_SCU_ClockPinMux` helper with clknum 0). **No GPIO input read at all** in any of the five (no `B[]`, `W[]`, `PIN`
  read; no read helper called).
- SCU value decode as fw13 (bits 2:0 FUNC, 3 EPD pull-down, 4 EPUN 1 = pull-up off, 5 EHS, 6 EZI input buffer, 7 ZIF;
  EHD 9:8). PCB side: `pcb_faithful/B/decisions/nets.yaml` (checked again for every ball named below).

## 1. Which board / sensor: **all five run on B (Compact) with its own 18-land 206 die**

### 1.1 No board-model or revision detection

None of the five reads any pin (section 0: no GPIO input read anywhere), so there are **no model straps, no revision
straps** (1.3.0.0's GetFirmwareInfo case 16 read of P1_7-P1_10 does not exist yet), **no sensor detection**. All five
are hard-wired, like 1.3.0.0 (the board straps arrive in 1.3.0.8, `fw_pins_1300.md` 1.1).

### 1.2 The hard-wired pins decide it (same test as `fw_pins_1300.md` 1.2)

| Function | Ball | 0.3.0.1 | 0.5.0.2 | 0.5.1.0 / 0.5.1.3 | 0.6.0.4 | B (Compact) | A (Mosaic) / C (Compact_Pro) / D (Nano) |
|---|---|---|---|---|---|---|---|
| sensor reset out, GPIO5[2] (P2_2) | F5 | yes | yes | yes | yes | **CAM_ARESET_N** -> die land 7 | a 304-bus data line (L5); their reset is J5 |
| reset read-back CTIN_5 (P1_6) | K4 | yes | yes | yes | yes | CAM_ARESET_N | ARESET_N on all |
| MFi reset out, GPIO0[1] (P0_1) | G1 | yes | yes | yes | yes | **CP_RST** -> U6.7 | data line L2.7 on A / C / D; C's CP_RST is G4 |
| buck MODE out, GPIO1[5] (P1_12) | K7 | **no** | **no** | yes | yes | **BUCK_MODE** -> U4.2 | FRAME on A / C / D (MODE on H6) |
| SCT CTOUT_3 (P2_9) -> SSP0_SSEL (P1_0) loop | B10 + H1 | yes | yes | yes | yes | joined | joined on A, D; **open on C** |
| SSP0_SCK in (P3_0) / CTIN_4 (P2_13) | A8 / A10 | yes | yes | yes | yes | die lands 11 / 8 | J3.20 / J3.16 on A, D; open on C |
| I2C0 MFi chip at 0x11 | D6 / E6 | yes | yes | yes | yes | U6 MFI337S3959 | none on A; U6 on C; D's U6 at 0x10 |
| capture | - | SSP0 slave + SCT | same | same | same | the 206 die is the SPI master | SGPIO (304) on C, D, A + S304 |
| sensor name in the image | - | PIR206 | PIR206 | PIR206 | PIR206 | 206 die ("206 is B", SENSORS.md) | A + S206_* also 206, but wiring above |

- **B fits every pin** in all five, exactly as for 1.3.0.0 (the firmware family's first images, May-Aug 2014; B's silk
  date "30 Sept 2014" is later than all five builds, so these ran on B's predecessors or B-wired prototypes: the pins
  are B's).
- **A (+ S206_full / S206_half) does not fit**, although it shares the SSP0-slave + SCT capture: the reset goes into F5
  (on A an L5 data line, open at the S206 connector side), A's real reset J5 is never touched, so the SCT never sees
  CTIN_5 rise; G1 is an L2 data line on A; A has no MFi chip; K7 is A's FRAME.
- **C does not fit** (B10 / H1 / A8 / A10 open, 320 die on SGPIO, no SGPIO code here); **D does not fit** (304 sensor
  board over SGPIO).

### 1.3 Result

All five: **board B (Compact), its own 18-land 206 die, 24 MHz crystal, MCLK 60 MHz** (PLL0AUDIO M 10 / N 1 / P 4,
setup.freq 60,000,000, the same as 1.3.0.0). No OTHER-MODEL branches exist in any of them; every use below is LIVE on B
unless marked. Baseline for all five: **1.3.0.0** (`fw_pins_1300.md`), the closest checked sibling (same board, same
capture scheme, same code base for 0.5.0.2-0.6.0.4).

## 2. Straps

### 2.1 Board model / revision

- **None read** by any of the five. P6_x (model) never touched; P1_7 / P1_8 / P1_9 / P1_10 (1.3.0.0's revision bits,
  G4 / H5 / J5 / H6) never configured or read. The only touch: the capture-pin release clears DIR1 bits 0-2 (=
  GPIO1[0..2] = P1_7 / P1_8 / P1_9, section 3.2), i.e. it makes inputs of balls that are inputs anyway; B has G4 / H5 / J5
  open. H6 (P1_10) is tied to GND on B and is never touched (no internal pull-up on the tie, unlike 1.3.0.0 after a
  case-16 request).
- Silk check: B's README silk (Rev 2, 30 Sept 2014) cannot be compared: no revision value exists in these images.
- Verdict: nothing to compare (no strap read); H6 PCB-ONLY (tie).

### 2.2 Boot pins (datasheet Table 5) and boot source

B's boot pins as in `fw_pins_1300.md` 2.2 (P2_9 / B10 HIGH via the B10-H1 link on reset pull-ups, P2_8 / C6 VDD, P1_1 /
P1_2 die lands, P2_7 / C10 VDD): no Table 5 mode, B boots from OTP BOOT_SRC = SPIFI (rv review fact). The five
applications are the same segmented 0xA1B2C3D4 images the 1.3.0.0 bootloader loads from SPIFI (copy tables to SRAM;
tables then read through SPIFI XIP, e.g. `memcpy(0x10010000, 0x141A0000, 0x8000)` in 0.6.0.4's app_init), and each
re-programs the SPIFI pins itself (section 3.3, SPIFI rows). No bootloader of their own exists to check. **AGREE** (as baseline).

### 2.3 Sensor / module detection

None by pins. 0.5.1.0, 0.5.1.3 and 0.6.0.4 run a boot-time "sensor comm check" and all five a SECURITY check that
programs the sensor's chip id into the LPC's OTP (strings "Programming OTP with Chip ID", 0.3.0.1 also
"OTP_GP3_1..3"): data over the SSP0 link and the IAP ROM, no pin. The MFi probe selects the USB personality as in
1.3.0.0 ("iAP IC not responding.  Guessing Windows.").

## 3. The early scheme on B: what all five do, and how it differs from 1.3.0.0

### 3.1 The scheme (all five; per-image addresses in sections 4-7)

- **Boot** (0.5.0.2-0.6.0.4: `main`, then `app_init`; 0.3.0.1: `app_init` -> `capture_link_pins_init`): P2_2 = 0x04
  (FUNC4 GPIO5[2], pull-up on, no input buffer), DIR5 bit 2 set, GPIO5[2] = **LOW** (sensor held in reset; 0.5.x /
  0.6.0.4 `display_enable_set(1)`, 0.3.0.1 `gpio_p5_2_set_inverted(1)`); CLKOUT base off; P3_3-P3_8 = 0xF3, then
  `spifi_bringup` P3_4 0xF3 -> 0xD3, P3_5-P3_7 0xD3, P3_8 0x13; P1_3 / P1_4 / P1_5 = 0x10 + DIR cleared with the right
  GPIO numbers (GPIO0[10], GPIO0[11], GPIO1[8]) = inputs; then `capture_link_pins_init`: PLL0AUDIO 60 MHz +
  `clkout_pin_enable` (SFSCLK0 = **0xF1** = FUNC1 CLKOUT, BASE_OUT from PLL0AUDIO, powered down), then
  `capture_pins_release_all` / 0.3.0.1 `capture_link_init` (P1_1, P1_2, P1_0 = 0x40 = GPIO in + pull-up, DIR bits, see
  3.2) which **tail-calls `sct_capture_start`**: SCT init + `sct_capture_pins_init` (P2_13 = 0x41 CTIN_4, P1_6 = 0x59
  CTIN_5, P2_9 = 0x11 **CTOUT_3**, GIMA CTIN_4_IN = CTIN_5_IN = 4) + `sct_capture_events_init` (EVn_CTRL / STATE words
  identical to 1.3.0.0's in all five; only 0.3.0.1's two match values differ, 50 / 94 instead of 20 / 58: timing).
  **The SCT and its three pins are set once at boot and never released** (no `sct_capture_pins_release` exists in these
  images; `sct_capture_start` has no other caller).
- **Stream start** (0.5.x / 0.6.0.4 `capture_start`; 0.3.0.1 `sensor_start`): `capture_link_start` (SSP0 reset, BASE_SSP0
  from PLL1, **slave** `CR1 |= 4`, `CR0 = ..|0x8D` = 14-bit, CPOL 0, CPHA 1, `CR1 &= 7`, GPDMA, `CR1 |= 2`, then **P1_1 =
  0x05 SSP0_MISO out, P1_2 = 0x45 SSP0_MOSI in, P1_0 = 0x45 SSP0_SSEL in, P3_0 = 0x44 SSP0_SCK in**), BASE_OUT on (MCLK
  60 MHz on K3), GPIO5[2] = **HIGH** (reset released). Unlike 1.3.0.0, `capture_link_start` does not first park the four
  SSP pins at 0x40 and does not restart the SCT.
- **Stream stop** (`capture_stop` / 0.3.0.1 `sensor_teardown`): GPIO5[2] = **LOW**, BASE_OUT off (SFSCLK0 re-written
  0xF1 in 0.5.x / 0.6.0.4 `clkout_base_off`), `capture_link_stop`: DMA halt, P1_1 / P1_2 / P1_0 / P3_0 = **0x40** (GPIO
  in + pull-up; 1.3.0.0: 0x50 no pull), DIR bits (3.2).
- **MFi** (`i2c_dev_init` 0.5.x / 0.6.0.4, `i2c_init` 0.3.0.1): SFSI2C0 = **0x808** (LPCOpen `Board_I2C_Init(I2C0)` /
  0.3.0.1 `i2c_pin_config(0)`; their I2C1 branch, P2_3 / P2_4 = 0xC1, is never taken: the only callers pass 0),
  400 kHz, P0_1 = 0x10 output, `sensor_reset_pulse(1)`: GPIO0[1] HIGH 10 ms, LOW 1 ms, HIGH 10 ms; reads at 7-bit
  address **0x11**. **No i2c shutdown**: P0_1 stays an output driven HIGH afterwards (1.3.0.0 releases it to its
  pull-up). 0.5.0.2-0.6.0.4 run it at every boot from `app_init` (and from `comm_link_fsm`); 0.3.0.1 only from
  `comm_link_fsm` and `cmd_GetFirmwareInfo` (as 1.3.0.0).
- **Not present in any of the five** (all in 1.3.0.0): the revision read (GetFirmwareInfo case 16), the parks of P3_2,
  P4_7, PF_0, PF_4 and **SFSCLK0-3 = 0x19** (so **K6 / CLK2 is never set to CLKOUT**), the USB0 OTGSC ID pull-up
  switch-off, `sct_capture_pins_release` and its DIR1 bit 5 slip (so **K7 / BUCK_MODE is never released**).
- **Shutter**: 0.6.0.4 = 1.3.0.0 exactly (`sensor_gpio_control`, instruction-identical, `fncmp.py`); 0.3.0.1 / 0.5.0.2 /
  0.5.1.x drive **one pair at a time** with normal drive (section 4.3, 5.2). Same coil polarity rule in all: P2_3 and
  P1_17 always get the same level, P2_4 and P2_5 the other.
- **Buck MODE (P1_12, K7)**: 0.5.1.0 / 0.5.1.3 / 0.6.0.4 have 1.3.0.0's `gpio_p1_10_set` (instruction-identical:
  SFSP1_12 = 0x10, DIR1 |= 0x20, GPIO1[5]); 0.3.0.1 and 0.5.0.2 have **none** (K7 never touched).

### 3.2 The direction-bit slip, early form

As in 1.3.0.0 (`fw_pins_1300.md` 3.3), the capture release code clears GPIO direction bits by **port / pin number**:
`Chip_GPIO_WriteDirBit(GPIO, 1, 1 / 2 / 0, 0)` for "P1_1 / P1_2 / P1_0" (boot release and every stop) and `(GPIO, 3, 0, 0)`
for "P3_0" (every stop). The bits really hit: DIR1 bits 0-2 = GPIO1[0..2] = **P1_7 / P1_8 / P1_9 (G4 / H5 / J5)** and
DIR3 bit 0 = GPIO3[0] = **P6_1 (G5)**: all open on B and never outputs in these images, so **no effect on B**. The
1.3.0.0 slip that hits K7 (DIR1 bit 5 from "P1_5" in `sct_capture_pins_release`) does **not exist** here (no such
function; the SCT pins are never released). The real GPIOs of the SSP pins (GPIO0[8] / [9] / [4], P3_0 has none) are never
set as outputs, so the camera pins behave as intended. Firmware-side note only (fw_pins_names W13, early form).

### 3.3 Ball table on B (all five; per-firmware cells where they differ)

PCB: `pcb_faithful/B/decisions/nets.yaml`. "base" = the 1.3.0.0 verdict (`fw_pins_1300.md`).

| Ball | Port / GPIO | Firmware (all five unless noted) | Status | PCB net, other end | Verdict | vs base | Shared name | Note |
|---|---|---|---|---|---|---|---|---|
| K3 | CLK0 | SFSCLK0 = 0xF1 FUNC1 CLKOUT from boot; BASE_OUT = PLL0AUDIO 60 MHz only while streaming | LIVE | /Camera/CAM_MCLK -> U3.12 | AGREE | = | `CAM_MCLK` | 1.3.0.0 first writes 0x19 |
| F5 | P2_2 / GPIO5[2] | 0x04 out; LOW at boot and on stop, HIGH while streaming; never re-parked (1.3.0.0: idle SFS 0x54) | LIVE | /Camera/CAM_ARESET_N -> U3.7 + K4 | NAME | = | `CAM_ARESET_N` | code: `display_enable_set` / 0.3.0.1 `gpio_p5_2_set_inverted` (1 = reset held) |
| K4 | P1_6 / GPIO1[9] | 0x59 CTIN_5 (pull-down, input) **from boot on**; SCT ev0 / ev4 | LIVE | CAM_ARESET_N | AGREE | = | `CAM_ARESET_N` | 1.3.0.0 sets it only while streaming |
| A10 | P2_13 / GPIO1[13] | 0x41 CTIN_4 (pull-up, input) from boot on; never an output | LIVE | /Camera/CAM_SCT_NSS -> U3.8 (`nSS`, type input) + J2 + J4 | **CONFLICT (direction, documentation)** | = | `CAM_SCT_NSS` | as fwB 2 / fw13 2: the firmware only reads land 8; no bootloader drive here either |
| J2 | P1_4 / GPIO0[11] | 0x10 + GPIO0[11] input at boot, never touched again | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | = | `CAM_SCT_NSS` | 1.3.0.0 re-parks 0x50 |
| J4 | P1_5 / GPIO1[8] | 0x10 + GPIO1[8] input at boot, never touched again | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | = | `CAM_SCT_NSS` | - |
| K2 | P1_1 / GPIO0[8] (BOOT0) | idle 0x40 (in, pull-up); streaming 0x05 SSP0_MISO out (slave TX) | LIVE | /Camera/CAM_MISO -> U3.9 (type tri_state) | NAME AGREE / **CONFLICT (symbol pin type)** | = | `CAM_MISO` | fwB 4 / rv3 5; the die-symbol change to the SPI-master view (user's decision) resolves it |
| K1 | P1_2 / GPIO0[9] (BOOT1) | idle 0x40; streaming 0x45 SSP0_MOSI in | LIVE | /Camera/CAM_MOSI -> U3.10 (type input) | NAME AGREE / **CONFLICT (symbol pin type)** | = | `CAM_MOSI` | as K2 |
| A8 | P3_0 | reset state until the first stream; streaming 0x44 SSP0_SCK in; after a stop 0x40 | LIVE | /Camera/CAM_SCLK -> U3.11 (type input) + J1 | NAME AGREE / **CONFLICT (symbol pin type)** | = | `CAM_SCLK` | as K2 |
| J1 | P1_3 / GPIO0[10] | 0x10 + GPIO0[10] input at boot | LIVE (parked) | CAM_SCLK | AGREE (passive) | = | `CAM_SCLK` | - |
| B10 | P2_9 / GPIO1[10] (BOOT3) | 0x11 CTOUT_3 out **from boot on** (the SCT drives the select loop permanently) | LIVE | Net-(U2G-P1_0) = B10 + H1 only | NAME | = | `SSP0_SSEL` | the B10-H1 link becomes `SSP0_SSEL` (user's decision) |
| H1 | P1_0 / GPIO0[4] | idle 0x40; streaming 0x45 SSP0_SSEL in | LIVE | Net-(U2G-P1_0) | NAME | = | `SSP0_SSEL` | - |
| A7 | P3_3 | 0xF3 FUNC3 SPIFI_SCK (app_init) | LIVE | /MCU/SPIFI_SCK -> U5.6 | AGREE | = | `SPIFI_SCK` | 0.3.0.1 the same via `app_pin_mux_set` |
| B8 | P3_4 | 0xF3, then 0xD3 SPIFI_SIO3 | LIVE | /MCU/SPIFI_SIO3 -> U5.7 | AGREE | = | `SPIFI_SIO3` | - |
| B7, C7, D7 | P3_5, P3_6, P3_7 | 0xD3 SPIFI_SIO2 / MISO / MOSI | LIVE | /MCU/SPIFI_SIO2 / _MISO / _MOSI -> U5.3 / .2 / .5 | AGREE | = | as PCB | - |
| E7 | P3_8 | 0x13 SPIFI_CS | LIVE | /MCU/SPIFI_CS -> U5.1 | AGREE | = | `SPIFI_CS` | - |
| E1 / E2 / E3 | USB0_DP / DM / VBUS | USB0 device (CREG0 PHY on) | LIVE | USB0_DP / USB0_DM / VBUS | AGREE | = | as PCB | - |
| F1 | USB0_ID | **not touched** (no OTGSC write) | - | /USB/USB0_ID -> J2.4, J6.4, L3.4 | PCB-ONLY | = | `USB0_ID` | 1.3.0.0 switches the ID pull-up off; ID unread in both |
| F3; D1 / D2, D3 / F2 | USB0_RREF; USB0 analogue | hardware | - | R22 12k; USB0_VDDA3V3 / VSSA | PCB-ONLY | = | as PCB | - |
| D6 / E6 | I2C0_SCL / SDA | SFSI2C0 0x808, master 400 kHz, address 0x11 | LIVE | I2C0_SCL / SDA -> U6.6 / U6.2, R11 / R10 2k2 | AGREE | = | `I2C0_SCL` / `I2C0_SDA` | - |
| G1 | P0_1 / GPIO0[1] | 0x10 out, HIGH / 1 ms LOW / HIGH, then **held HIGH** (no release) | LIVE | **CP_RST -> U6.7** | NAME | = | `CP_RST` | the code's `sensor_reset_pulse` resets the MFi chip; reset ball as wired (as 1.3.0.0) |
| D8 / D9 | P2_3 / P2_4, GPIO5[3] / [4] | direct pair; 0.6.0.4 as 1.3.0.0 (`(EHD << 8) \| 0x14`); others 0xD4 (normal drive) | LIVE | FLAG+ -> TH2.1 / FLAG- -> TH1.1 | AGREE | = | `FLAG+` / `FLAG-` | Board_I2C_Init's I2C1 branch (0xC1 = I2C1 on these balls) is dead code |
| H10 / D10 | P1_17 / P2_5, GPIO0[12] / GPIO5[5] | 100R pair, 0x10 / 0x14 (0.6.0.4: EHD as 1.3.0.0) | LIVE | Net-(U2F-P1_17) -R8 100R- FLAG+; Net-(U2F-P2_5) -R9- FLAG- | AGREE | = | `P1_17` / `P2_5` | - |
| K7 | P1_12 / GPIO1[5] | **0.5.1.0 / 0.5.1.3 / 0.6.0.4**: 0x10 out, LOW at boot, **HIGH from "Entering RUN mode"** (`fsm_mode_gate_step`), LOW at "Entering SLEEP" (`fsm_enter_mode2_b`); never released. **0.3.0.1 / 0.5.0.2: never touched** | LIVE / - | BUCK_MODE: U4.2 (TPS62590 MODE), R1 237k to GND | **NAME** (0.5.1.x, 0.6.0.4) / **PCB-ONLY** (0.3.0.1, 0.5.0.2) | NAME | `BUCK_MODE` | the two oldest leave U4 on R1 = automatic PFM / PWM the whole time; no slip in any |
| H6 | P1_10 / GPIO1[3] | **not touched** (no revision read) | - | GND (direct) | PCB-ONLY | AGREE | `GND` | - |
| K6 | CLK2 | **never written** (reset function, Table 3 "O", EMC_CLK3) | - | GND (direct) | PCB-ONLY | **CONFLICT** | `GND` | 1.3.0.0's CLKOUT-into-GND conflict does not exist here (as 4.18.2.0 / nano300, fwC; rv2's open note on EMC_CLK3 out of reset applies to every firmware) |
| G4, H5, J5 | P1_7, P1_8, P1_9 | only DIR1 bits 0-2 cleared by the slip (3.2) | LIVE (no effect) | no net | - | AGREE (straps) | - | nothing to compare |
| G5 | P6_1 | only DIR3 bit 0 cleared (3.2) | LIVE (no effect) | no net | - | - | - | - |
| G6, H4 | P3_2, PF_4 | **not touched** | - | no net | - | CODE-ONLY | - | 1.3.0.0's parks absent |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | not touched | - | J1 debug field, R3 10k pull-ups, C19 | PCB-ONLY | = | as PCB | - |
| B1 / C1 | XTAL1 / XTAL2 | `OscRateIn` = 24,000,000 (`app_data.c:57` 0.5.x / 0.6.0.4; 0.3.0.1 `data_unattributed.c:79`) | LIVE | X1 24 MHz, C20 / C21 | AGREE | = | `XTAL1` / `XTAL2` | - |
| A1-A3, B3; A4, A5, B5, C5 | ADC0_x; WAKEUP0, RTCX1 / 2, VBAT | no pin use found | - | GND / open | AGREE | = | - | as base |
| C6, C10 | P2_8 (BOOT2), P2_7 (ISP) | never touched | - | VDD | AGREE | = | `VDD` | section 2.2 |

Open on B and untouched by all five: A9, B4, B9, C3, E8, E9, E10, F6-F9, G2, G7, G9, G10, H7-H9, J7-J10, K8-K10 (no
SGPIO, no PIN_INT, no UART, no P6_x strap read).

### 3.4 Verdict counts (one primary verdict per ball, as `fw_pins_1300.md`)

| Firmware | AGREE | NAME | CONFLICT | CODE-ONLY | PCB-ONLY | CONST-ONLY | OTHER-MODEL / UNREACHED |
|---|---|---|---|---|---|---|---|
| 1.3.0.0 (base, for comparison) | 36 | 5 | 5 | 2 | 12 | 4 | 0 |
| 0.5.1.0, 0.5.1.3, 0.6.0.4 | 32 | 5 (F5, G1, K7, B10, H1) | 4 (A10; K2, K1, A8 symbol types) | 0 | 14 (+ K6, H6) | 0 | 0 |
| 0.3.0.1, 0.5.0.2 | 32 | 4 (F5, G1, B10, H1) | 4 (as above) | 0 | 15 (+ K7) | 0 | 0 |

AGREE 32 = the base's 36 minus G4, H5, J5 (no strap read: open balls, nothing to compare) and H6 (now PCB-ONLY). **No new
conflict in any of the five; one base conflict (K6) disappears.** The four remaining conflicts are documentation /
symbol items already decided or open (A10 land-8 direction; the die symbol is being changed to the SPI-master view).

## 4. 0.3.0.1 (`compact_8hz_0_3_0_1`, May 3 2014): B + 206 die; no straps; the early scheme, own code base

Board / sensor: **B (Compact)**, 18-land 206 die (section 1). Straps: none read. Baseline: 1.3.0.0. Its code is a
different, unoptimised build (helpers `*_pin_mux(port, pin, mode, func)` = SFSP = mode | func, `*_pin_mux_set`,
`gpio_set_pin_state(base, port, pin, v)` = B[port][pin], `gpio_write_dir_bit` / `gpio_set_pin_dir_*` = DIR[port] bit
pin; all checked in the disassembly), but every pin it touches is one of the scheme's (3.1). Runtime addresses
(`r2a/t0_3_0_1_dis.txt`):

| What | Where (runtime) | Pins | C (`s-f/targets/compact_8hz_0_3_0_1/src/`) |
|---|---|---|---|
| app_init | 0x10008814 | SFSCLK0 = 0xF1 (`app_clock_pin_mux(0, 0xF0, 1)` 0x10008832); P3_3-P3_8 0xF3 (0x10008848-0x1000887A); P1_3 / P1_4 / P1_5 0x10 + DIR GPIO0[10] / [11], GPIO1[8] cleared (0x10008886-0x100088C2) | `app_init.c:237`; helpers `app_init.c:1381` / `:1391` |
| spifi_bringup | 0x1000646C | P3_4 0xF3 -> 0xD3, P3_5-P3_7 0xD3, P3_8 0x13 | `spifi.c:1232` |
| shutter_pins_init | 0x100061E0 | P2_3 0xD4, P1_17 0x10, P2_4 0xD4, P2_5 0x14, then `shutter_drive_b(0)` (the 100R pair driven from boot) | `gpio.c:1036` |
| capture_link_pins_init | 0x100067D8 | P2_2 = 0x04, DIR5 bit 2, `clk_setup_sgpio_48mhz` (PLL0AUDIO 60 MHz) -> `clkout_pin_enable` (SFSCLK0 = 0xF1, BASE_OUT from PLL0AUDIO, powered down), GPIO5[2] = LOW, `capture_link_init` | `periph_init.c:741`; `clocks.c:1212`; `periph_init.c:695` |
| capture_link_init | 0x10006ED8 | P1_1 / P1_2 / P1_0 = 0x40, DIR1 bits 1 / 2 / 0 cleared (slip 3.2), tail `sct_capture_start` 0x10006B08 -> `sct_capture_pins_init` 0x10006AD4 (P2_13 0x41, P1_6 0x59, P2_9 0x11, GIMA) | `target32k0301_capture.c:194`; `periph_init.c:730`, `:721` |
| sensor_start (from `sensor_iface_restart` 0x10008230) | 0x10006808 | BASE_OUT on; `capture_link_start` 0x1000758C (SSP0 slave, P1_1 0x05, P1_2 0x45, P1_0 0x45, P3_0 0x44 at 0x100075FA-0x10007606); GPIO5[2] = HIGH | `app_init.c:996`; `target32k0301_capture.c:1132` |
| sensor_teardown | 0x1000681C | GPIO5[2] = LOW, BASE_OUT off, `capture_link_stop` 0x10006F20 (P1_1 / P1_2 / P1_0 / P3_0 = 0x40, DIR1 bits 1 / 2 / 0, DIR3 bit 0) | `app_init.c:1003`; `target32k0301_capture.c:262` |
| gpio_p5_2_set_inverted | 0x100067AC | GPIO5[2] = !v (1 = reset held) | `gpio.c:938` |
| i2c_init (from `comm_link_fsm` 0x10001FD0, `cmd_GetFirmwareInfo` 0x10005544) | 0x10002528 | `i2c_pin_config(0)` 0x1000BF60 -> `scu_i2c0_pin_config(0x808)` (SFSI2C0 store 0x1000BF4C); 400 kHz; P0_1 0x10, DIR0 bit 1, HIGH; `sensor_reset_pulse(1)` 0x100024A4 (HIGH 10 ms / LOW 1 ms / HIGH) | `i2c.c:847`, `:512`, `:495`; `i2c.c:357` (`sensor_reset_pulse_r32k0301`) |
| shutter_drive_a / _b | 0x100062BC / 0x1000635C | argument != 0: 100R pair floated (`shutter_coil0_float`), direct pair driven, P2_3 = p, P2_4 = !p (_a; _b the reverse); argument 0: direct pair floated, P1_17 = p, P2_5 = !p (_a). p = (shutter polarity == 0) | `gpio.c:730`, `:749`; coil helpers `gpio.c:818-839` |

Differences from 1.3.0.0, each against B:

| # | Item | 1.3.0.0 | 0.3.0.1 | Verdict on B |
|---|---|---|---|---|
| 1 | K7 buck MODE | `gpio_p1_10_set` drives P1_12 | **never touched** (no SFSP1_12, no GPIO1[5] access; the C's `gpio.c:208` `gpio_p1_10_set` is donor code, not in the image) | **PCB-ONLY**: U4 MODE on R1's 237k pull-down (automatic PFM / PWM) throughout, also while streaming. Not a conflict (R1 sets a defined level) |
| 2 | K6 CLK2 | 0x19 CLKOUT into the GND tie | never written | PCB-ONLY (base conflict 1 gone) |
| 3 | SCT pins | set at stream start, released (0x50) at stop | set once at boot, kept | AGREE (same functions; CTOUT_3 drives the B10-H1 link from boot on, which is the link's only other end) |
| 4 | Shutter | both pairs, EHD per selector table | one pair at a time, normal drive (0xD4 / 0x10 / 0xD4 / 0x14); the 100R pair driven from boot (`shutter_drive_b(0)`) | AGREE (pairing P2_3 ~ P1_17, P2_4 ~ P2_5 as wired to FLAG+ / FLAG-) |
| 5 | MFi reset | P0_1 pulse, then released to the pull-up (`i2c_shutdown`) | P0_1 pulse, then **held HIGH** (no shutdown) | NAME (G1 = CP_RST, same level as the pull-up) |
| 6 | Revision read, P3_2 / PF_4 / P4_7 / PF_0 / CLK1-3 parks, OTGSC | present | absent | G4 / H5 / J5 / H6 nothing to compare; G6 / H4 no longer CODE-ONLY |
| 7 | Direction slip | DIR1 bit 5 (K7) among others | DIR1 bits 0-2, DIR3 bit 0 only | no effect on B |
| 8 | SCT match values | 20 / 58 | 50 / 94 | timing only |

Conflicts LIVE on B: only the four documentation / symbol items of 3.3 (A10; K2, K1, A8). **No new conflict.**

## 5. 0.5.0.2 (`compact_8hz_0_5_0_2`, Jun 26 2014): B + 206 die; no straps; 1.3.0.0's code base

Board / sensor: **B**, 206 die. Straps: none. Baseline 1.3.0.0. From 0.5.0.2 on the image is 1.3.0.0's code base
(same function names, `layout/functions.csv`), linked at 0x10000000. Pin code (`r2a/na_0_5_0_2.txt`), C in
`s-f/targets/compact_8hz_0_5_0_2/src/`:

| What | Where (runtime) | Pins | C |
|---|---|---|---|
| main | 0x1000501C | P2_2 = 0x04 (0x10005028), DIR5 bit 2, `display_enable_set(1)` 0x10003570 = GPIO5[2] LOW, `clkout_stop` | `fsm.c:759`; `periph_init.c:580` |
| app_init | 0x100054D4 | P3_3-P3_8 0xF3, P1_3 / P1_4 / P1_5 0x10 + DIR (0x100054E0-0x10005520); `spifi_bringup` 0x10003418; `capture_link_pins_init` 0x10003584; `i2c_dev_init` 0x10000FB0 (at every boot) | `app_init.c:1597`; `hand_spifi.c:93`; `periph_init.c:472`; `hand_i2c.c:38` |
| capture_link_pins_init | 0x10003584 | `clkout_pll0audio_start` 0x100036C8 (60 MHz) -> `clkout_pin_enable` 0x10003694 (SFSCLK0 0xF1); `capture_pins_release_all` 0x10003A70 (P1_1 / P1_2 / P1_0 0x40 + slip) -> `sct_capture_start` 0x10003754 -> `sct_capture_pins_init` 0x10003730 | `periph_init.c:316`, `:134`, `:440`, `:909`, `:189` |
| capture_start / capture_stop (from `streaming_start` / `streaming_stop`, `j_capture_stop`, `app_fatal_halt`) | 0x10003594 / 0x100035AC | `capture_link_start` 0x10003DC0 (SSP0 slave, pins at 0x10003E2A-0x10003E3A) + MCLK on + GPIO5[2] HIGH; GPIO5[2] LOW + MCLK off + `capture_link_stop` 0x10003B24 | `periph_init.c:592`, `:601`, `:1132`, `:537` |
| i2c_dev_init | 0x10000FB0 | `Board_I2C_Init(0)` 0x10007CB0 (SFSI2C0 0x808 at 0x10007CC6; the I2C1 branch P2_3 / P2_4 = 0xC1 never taken), 400 kHz, `sensor_reset_pulse(1)` 0x10000F64 (P0_1) | `hand_i2c.c:38`; `periph_init.c:1173`; `i2c.c:181` |
| shutter | 0x10003324 / 0x1000337C / 0x100033D4 / 0x10003304 | `sensor_gpio_drive_fwd(x)` / `_rev(x)`: x != 0 -> route A = direct pair (DIR5 bits 3 / 4; P2_3 = p, P2_4 = !p for fwd), route B (DIR0 bit 12, DIR5 bit 5) floated; x = 0 -> route B = 100R pair (P1_17 = p, P2_5 = !p for fwd), route A floated. `sensor_gpio_restore` (from `fsm_mode_gate_step`, run-mode entry) writes P2_3 0xD4, P1_17 0x10, P2_4 0xD4, P2_5 0x14 (0x100033E2-0x100033F0) and re-drives the last direction on the 100R pair; `sensor_gpio_release` (from `fsm_enter_mode2_b`) floats both | `gpio.c:517`, `:537`, `:557`, `:508`; route helpers `gpio.c:470-497` |

Differences from 1.3.0.0 = the five-wide list of 3.1, plus: **K7 never touched** (no `gpio_p1_10_set` in the image;
`app_init.c:1724` says so) -> **PCB-ONLY** as 0.3.0.1; shutter SFS written only at run-mode entry
(`sensor_gpio_restore`); a `cmd_ToggleShutter` before the first run-mode entry, if the FSM lets one through, would set
the GPIO direction / level bits while P2_3 / P2_4 / P2_5 / P1_17 are still in their reset function (no drive on the
coil): firmware behaviour only, not a copper question. Conflicts LIVE on B: the four of 3.3. **No new conflict.**

## 6. 0.5.1.0 and 0.5.1.3 (`compact_8hz_0_5_1_0`, Jul 14 2014; `compact_8hz_0_5_1_3`, Jul 16 2014): B + 206 die

The two images are **pin-identical** (`norm.py` diff: only data addresses differ; every pin function SAME in
`fncmp.py`). Board / sensor: **B**, 206 die. Straps: none. Baseline 1.3.0.0. Compared with 0.5.0.2 they add exactly two
things:

1. **Buck MODE on K7**: `gpio_p1_10_set` 0x10000424 (both; instruction-identical to 1.3.0.0's: SFSP1_12 = 0x10,
   DIR1 |= 0x20, GPIO1[5] = level). Calls: `main` 0x10005816 (0.5.1.0) LOW at boot; `fsm_mode_gate_step` 0x10005BDC
   ("Entering RUN mode") **HIGH**, then `set_power_mode_run`, `sensor_gpio_restore`, `streaming_start`;
   `fsm_enter_mode2_b` 0x10005BC4 LOW. Never released by the capture code (no slip). On B: P1_12 = K7 = BUCK_MODE ->
   U4.2, R1 237k: **NAME** (`BUCK_MODE`; code `gpio_p1_10_set`, `src/gpio.c:232`, head comment `gpio.c:198` "drive
   P1_10", corrected at `gpio.c:202`). Same function as 1.3.0.0 (forced PWM while streaming).
2. `sensor_gpio_pins_init` 0x10003370 (`src/gpio.c:469`, last call of `app_init`): the shutter SFS (P2_3 0xD4, P1_17
   0x10, P2_4 0xD4, P2_5 0x14) at boot instead of at run-mode entry.

Addresses (0.5.1.0; 0.5.1.3 the same or 4 bytes lower): `main` 0x100057F4 (P2_2 at 0x10005800; `src/fsm.c:761`),
`app_init` 0x10005CD4 (`src/app_init.c:1804`; 0.5.1.3 `:1801`), `display_enable_set` 0x100036C4 (`src/periph_init.c:580`),
`capture_link_pins_init` 0x100036D8 (`:472`), `capture_start` / `capture_stop` 0x100036E8 / 0x10003700 (`:592` / `:601`),
`clkout_pin_enable` 0x100037E8 (`:134`), `sct_capture_pins_init` 0x10003884 (`:189`), `sct_capture_start` 0x100038A8
(`:904`), `capture_pins_release_all` 0x10003BC4 (`:440`), `capture_link_stop` 0x10003C78 (`:537`), `capture_link_start`
0x10003F2C (`:1121`), `Board_I2C_Init` 0x100084EC (`:1162`), `i2c_dev_init` (`src/hand_i2c.c:38`),
`sensor_reset_pulse` 0x10000F24 (`src/i2c.c:181`), `spifi_bringup` 0x100034F8 (`src/hand_spifi.c:93`), shutter
`sensor_gpio_drive_fwd` / `_rev` / `_restore` / `_release` 0x10003428 / 0x10003480 / 0x100034D8 / 0x10003408
(`src/gpio.c:526`, `:546`, `:566`, `:517`), route helpers 0x10003390-0x10003408 (`src/gpio.c:479-506`),
`fsm_mode_gate_step` (`src/app_init.c:1935`; 0.5.1.3 `:1932`), `fsm_enter_mode2_b` (`src/fsm.c:391`).

Differences from 1.3.0.0: the five-wide list of 3.1 (shutter one pair at a time, K6 / H6 / G6 / H4 / F1 untouched,
SCT set once, MFi reset held HIGH and run at boot, early slip without K7). Conflicts LIVE on B: the four of 3.3.
**No new conflict.**

## 7. 0.6.0.4 (`compact_8hz_0_6_0_4`, Aug 11 2014): B + 206 die; the closest to 1.3.0.0

Board / sensor: **B**, 206 die. Straps: none. Baseline 1.3.0.0. Linked at 0x10080628 like 1.3.0.0; first image without
"(DEBUG)". Pin code = 0.5.1.x's (every capture / clock / I2C / MODE function SAME, `fncmp.py`) except the shutter, which
is now **1.3.0.0's `sensor_gpio_control`** (0x10083CC0, `src/gpio.c:360`; instruction-identical to 1.3.0.0's, only
its literal pool differs): both pairs per selector, SFS `(EHD << 8) | 0x14` / `| 0x10`, level rule as 1.3.0.0. Callers:
`cmd_ToggleShutter` (selector 0 / 2), `frame_capture_step` (two sites), `fsm_enter_mode2_b` (4, "Entering SLEEP"),
`fsm_mode_gate_step` (7, "Entering RUN mode").

| What | Where (runtime) | C (`s-f/targets/compact_8hz_0_6_0_4/src/`) |
|---|---|---|
| main: P2_2 0x04 (0x100863C0), DIR5 bit 2, `display_enable_set(1)` LOW, `clkout_stop`, `gpio_p1_10_set(0)` (0x100863D6) | 0x10086394 | `fsm.c:652` |
| app_init: P3_3-P3_8 0xF3 (0x10086AA8-0x10086ABE), P1_3 / P1_4 / P1_5 0x10 + DIR (0x10086AC4-0x10086AEA), `spifi_bringup`, `capture_link_pins_init`, `i2c_dev_init` | 0x10086A9C | `app_init.c:1544` |
| gpio_p1_10_set (P1_12 / GPIO1[5]); HIGH in `fsm_mode_gate_step` (0x10086984), LOW in `fsm_enter_mode2_b` (0x1008696A) and main | 0x1008085C | `gpio.c:232` (head comment `:198`); `app_init.c:1658`; `fsm.c:287` |
| sensor_reset_pulse (P0_1) / i2c_dev_init / Board_I2C_Init (SFSI2C0 0x808 at 0x1008916A) | 0x1008150C / 0x10081558 / 0x10089154 | `i2c.c:181`; `hand_i2c.c:24`; `periph_init.c:1125` |
| spifi_bringup (P3_4 0xF3 -> 0xD3, P3_5-P3_7 0xD3, P3_8 0x13) | 0x10083DD8 | `hand_spifi.c:87` |
| display_enable_set (GPIO5[2] = !enable) | 0x10083FBC | `periph_init.c:566` |
| capture_link_pins_init / capture_start / capture_stop | 0x10083FD0 / 0x10083FE0 / 0x10083FF8 | `periph_init.c:472`, `:578`, `:587` |
| clkout_pin_enable (SFSCLK0 0xF1) / clkout_pll0audio_start (60 MHz) / clkout_base_off | 0x100840E0 / 0x10084114 / 0x10084100 | `periph_init.c:134`, `:316` |
| sct_capture_pins_init / sct_capture_start | 0x1008417C / 0x100841A0 | `periph_init.c:189`, `:873` |
| capture_pins_release_all / capture_link_stop / capture_link_start | 0x100844DC / 0x10084588 / 0x10084820 | `periph_init.c:440`, `:523`, `:1084` |

Differences from 1.3.0.0: the five-wide list of 3.1 except the shutter (identical here): K6 never written (base
conflict 1 gone), no revision read, no parks, no OTGSC, SCT set once at boot, SSP idle 0x40, MFi init at every boot and
P0_1 held HIGH, early slip without K7 (so MODE stays HIGH for the whole run-mode session, unlike 1.3.0.0). K7: **NAME**.
Conflicts LIVE on B: the four of 3.3. **No new conflict.**

## 8. Devices the firmwares talk to vs B's parts

| Device | Firmware (all five) | B's part | Verdict |
|---|---|---|---|
| SPIFI flash U5 | NXP SPIFI library (`spifi_init`); no part name or JEDEC id in any image (searched: no S25FL string, no `01 02 15` / `01 02 19`); a 64 KiB block table up to 0x141F0000, i.e. at least 2 MiB used | S25FL032P, 4 MiB | AGREE (as 1.3.0.0) |
| MFi coprocessor U6 | I2C0 7-bit **0x11** (every transfer: e.g. 0.5.1.0 `movs r3,#0x11; strb` 0x10000E02, 0.3.0.1 0x100022D4, 0.6.0.4 0x100813C2), 400 kHz (0x61A80), reads 8 B at register 0x00 and 2 B at 0x30; reset on **P0_1** | MFI337S3959, RST = U6.7 on G1 | AGREE |
| Crystal | `OscRateIn` 24,000,000 | X1 24 MHz | AGREE |
| Sensor die U3 | "PIR206"; SSP0 slave 14-bit CPOL 0 / CPHA 1 (`CR0 ..|0x8D`); MCLK = CLKOUT from PLL0AUDIO 60 MHz; SCT select loop; boot-time "sensor comm check" (0.5.1.x, 0.6.0.4) and OTP chip-id SECURITY check (data only) | 18-land 206 die | nothing to compare beyond section 3 |
| Buck U4 | MODE on P1_12 (0.5.1.x, 0.6.0.4); none (0.3.0.1, 0.5.0.2) | TPS62590 MODE = K7, R1 237k | AGREE / PCB-ONLY (3.3) |

## 9. Identifiers per function (F1-F28 of `fw_pins_names.md`)

Paths `s-f/targets/<t>/src/`. Short names: **c0301**, **c0502**, **c0510** / **c0513** (same lines unless given),
**c0604**. Only functions present in the image are listed (the trees also carry donor functions that are not linked:
`c0301 gpio.c:208` `gpio_p1_10_set`, `c0502 gpio.c:232` `gpio_p1_10_set`, `c0502` / `c0510` `gpio.c:360`
`sensor_gpio_control`). **[W]** = wrong about the hardware, **[M]** = misleading (as `fw_pins_names.md` section 8).

| Row | c0301 | c0502 | c0510 / c0513 | c0604 |
|---|---|---|---|---|
| F1 MCLK (CLK0) | `clk_setup_sgpio_48mhz` (`clocks.c:1212`, `_r32k0301`): 60 MHz MCLK, no SGPIO in the image **[W]** (W6); `clkout_pin_enable` `periph_init.c:695`; `sensor_clock_enable` / `_disable` `app_init.c:1088` / `:1093` (right) | `clkout_pin_enable` `periph_init.c:134`, `clkout_pll0audio_start` `:316`, `clkout_start` / `clkout_stop` / `clkout_base_on` / `clkout_base_off` (right names) | as c0502 | as c0502 |
| F2 ARESET_N | `gpio_p5_2_set_inverted(v)` `gpio.c:938` (1 = reset held; "P5_2" = GPIO5[2], the ball is P2_2) **[W]** (W1 / W4); K4 CTIN_5 `sct_capture_pins_init` `periph_init.c:721` | `display_enable_set` `periph_init.c:580`, comment "drive the P5_2 enable line" `:570` **[W]** (W1); K4 `sct_capture_pins_init` `:189` | as c0502 | `display_enable_set` `periph_init.c:566`, comment `:556` **[W]** |
| F3 FPA_EN | - (B has none; P2_10 untouched) | - | - | - |
| F4 SCT_NSS | CTIN_4 in `sct_capture_pins_init` `periph_init.c:721` | `sct_capture_pins_init` `periph_init.c:189` | as c0502 | as c0502 |
| F5-F7 MOSI / MISO / SCLK | `capture_link_start` `target32k0301_capture.c:1132`; `capture_link_init` `:194`; `capture_link_stop` `:262` | `capture_link_start` `periph_init.c:1132`, `capture_pins_release_all` `:440`, `capture_link_stop` `:537` | `capture_link_start` `:1121`, others as c0502 | `capture_link_start` `:1084`, `capture_link_stop` `:523`, `capture_pins_release_all` `:440` |
| F8-F11 parallel bus | - | - | - | - |
| F12 / F13 shutter | `shutter_drive_a` / `_b` `gpio.c:730` / `:749`; `shutter_coil0_*` / `shutter_coil1_*` `gpio.c:818-839` ("coil0" = the 100R pair, "coil1" = the direct pair: one coil, two drive pairs) **[W]** (W5), comment "two coils of a two-phase actuator" `gpio.c:334`; `shutter_pins_init` `gpio.c:1036` | `sensor_gpio_drive_fwd(int route_b)` / `_rev` `gpio.c:517` / `:537` **[M]** ("sensor"), parameter `route_b` **[W] inverted** (non-zero selects route A = the direct pair); `gpio_sensor_route_a_*` / `_b_*` `gpio.c:470-497` **[M]** (route A = direct pair D8 / D9, route B = 100R pair H10 / D10); `sensor_gpio_restore` `:557`, `sensor_gpio_release` `:508` **[M]**; "two coils" `include/sequencer.h:436` **[W]** | as c0502 at `gpio.c:526` / `:546`, routes `:479-506`, restore `:566`, release `:517`; `sensor_gpio_pins_init` `gpio.c:469` **[M]** | `sensor_gpio_control` `gpio.c:360` **[M]** (M5, as 1.3.0.0); `include/sequencer.h:436` **[W]** |
| F14 BUCK_MODE | - (K7 untouched) | - (K7 untouched; `app_init.c:1724`) | `gpio_p1_10_set` `gpio.c:232` drives **P1_12** **[W]** (W3; head comment `gpio.c:198` "drive P1_10", corrected `:202`) | as c0510 |
| F15 I2C0 | `i2c_init` `i2c.c:847`, `i2c_pin_config` `i2c.c:512`, `scu_i2c0_pin_config` `i2c.c:495` | `i2c_dev_init` `hand_i2c.c:38`, `Board_I2C_Init` `periph_init.c:1173` | `hand_i2c.c:38`, `periph_init.c:1162` | `hand_i2c.c:24`, `periph_init.c:1125` |
| F16 CP_RST | `sensor_reset_pulse` (`i2c.c:357`, `_r32k0301`) pulses P0_1 = G1 **[W]** (W2) | `sensor_reset_pulse` `i2c.c:181` (P0_1 = G1) **[W]** | as c0502 | as c0502 (its comment `i2c.c:178-179` names the MFi reset: right) |
| F17 SPIFI | `spifi_bringup` `spifi.c:1232`; `app_init` `app_init.c:237` | `spifi_bringup` `hand_spifi.c:93`; `app_init` `app_init.c:1597` | `hand_spifi.c:93`; `app_init.c:1804` (c0513 `:1801`) | `hand_spifi.c:87`; `app_init.c:1544` |
| F18 sensor-board flash | - | - | - | - |
| F19-F21 USB0 | own stack; ID untouched | as c0301 | as c0301 | as c0301 |
| F22 / F23 straps | none | none | none | none |
| F24 B10-H1 link | CTOUT_3 `sct_capture_pins_init` `periph_init.c:721` + SSP0_SSEL `capture_link_start` | `periph_init.c:189` + `:1132` | `:189` + `:1121` | `:189` + `:1084` |
| F25 boot pins | - | - | - | - |
| F26 crystal | `OscRateIn` `data_unattributed.c:79` | `OscRateIn` `app_data.c:57` | `app_data.c:57` | `app_data.c:57` |
| F27, F28 | - | - | - | - |
| (K6 CLK2) | never written | never written | never written | never written |

New for the misleading list (feed for the code rename): **c0502 / c0510 / c0513 `sensor_gpio_drive_fwd(int route_b)` /
`_rev(int route_b)`**: the parameter's name is the opposite of its effect (non-zero = route A = the direct pair D8 / D9,
zero = route B = the 100R pair H10 / D10; the comment block `gpio.c:460-461` names the routes' pins right); suggest
`shutter_drive(int dir, int direct_pair)`; the route helpers -> `shutter_direct_pair_on/off`,
`shutter_100r_pair_on/off`. And **c0301 `gpio_p5_2_set_inverted`** (W1 family: GPIO5[2] = P2_2 = `CAM_ARESET_N`).
Everything else repeats W1-W6 / M5 of `fw_pins_names.md`.

## 10. Target folder names

| Folder | Family | Hz | Version | Verdict |
|---|---|---|---|---|
| `compact_8hz_0_3_0_1` | Compact (B, PIR206, 206 die; DEBUG build) | 8 Hz family (the 206 die is the SPI master and sets the rate; same MCLK 60 MHz and capture as 1.3.0.0; not measured here) | header 0x01000300 -> 0.3.0.1 | right |
| `compact_8hz_0_5_0_2` | Compact (B; DEBUG build) | as above | 0x02000500 -> 0.5.0.2 | right |
| `compact_8hz_0_5_1_0` | Compact (B; DEBUG build) | as above | 0x00010500 -> 0.5.1.0 | right |
| `compact_8hz_0_5_1_3` | Compact (B; DEBUG build) | as above | 0x03010500 -> 0.5.1.3 | right |
| `compact_8hz_0_6_0_4` | Compact (B) | as above | 0x04000600 -> 0.6.0.4 | right |

No misnamed folder in this batch (unlike W10's `compact_8hz_3_8_1_24` / `compact_pro_3_10_1_25`). Four of the five are
"(DEBUG)" builds (string "SeeK Thermal PIR206 Firmware (DEBUG)"; 0.3.0.1 also "Firmware in DEBUG mode.  Skipping OTP
write."); the folder names need not say so.

## Where I am

2026-12-10: all sections 0-10, the batch table and the Summary written. Nothing open beyond Q1. Scratch in
`pcb_faithful/work/fw_pins/r2a/`: `track2.py` (multi-value, branch-merging tracker; run with the capstone of the system
Python, the project venv has none), `pinview.py`, `norm.py`, `fncmp.py`, `litfn.py`, `findword.py`, `strs.py`, `defs.py`,
fw13's `track13.py` / `litscan.py` and rv1's `scan.py` (copies); outputs per image `t<ver>_dis.txt`, `t<ver>_track.txt`,
`n_<ver>.txt` / `na_<ver>.txt` (pin accesses), `lit_<ver>.txt` (literal scan), `defs.txt` (C definition lines); the
1.3.0.0 control run `t1_3_0_0_*`. If the orchestrator wants more: the frame rate of the five (folder "8hz") was not
measured here.
