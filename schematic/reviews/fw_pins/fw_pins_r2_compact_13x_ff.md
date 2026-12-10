# Firmware vs PCB pin check, round 2: Compact 1.3.0.8 (8 Hz), Compact FF 1.3.0.8 (16 Hz), Compact FF 4.16.1.7 (agent r2d, 2026-12-10)

Scope: firmware targets `s-f/targets/compact_8hz_1_3_0_8`, `s-f/targets/compact_ff_16hz_1_3_0_8`,
`s-f/targets/compact_ff_16hz_4_16_1_7` (branch 4.218.1.15). Baselines: 1.3.0.0 (`fw_pins_1300.md`) and 4.8.2.1
(`fw_pins_B.md`); for board A also 3.8.1.24 (`fw_pins_A3.md`, the checked SSP-capture firmware on A). Boards:
A (Mosaic) with its sensor boards, B (Compact), C (Compact_Pro), D (Nano). None of the three targets has a
bootloader target or bootloader bytes in the repo. Briefs: `pcb_faithful/work/fw_pins/BRIEF.md`, `BRIEF_others.md`.
Read-only on both repositories.

## Summary

| Firmware | Board (strap) | Sensor | Baseline | Pin-use differences | Conflicts |
|---|---|---|---|---|---|
| `compact_8hz_1_3_0_8` (1.3.0.8, Jan 2017, "32k Compact", LW-AAA) | **B** (P6_9 open -> variant 1 = 297, rev 7) and **A** (P6_9 GND -> variant 2 = 603, rev 0); not C / D | 206 die, SSP0 slave + SCT, MCLK 60 MHz, 1 frame per 4 captures: B's die (8 FPS) or **A + S206_full** (8 FPS; S206_half ~2 FPS; no 304 board) | 1.3.0.0 (B) / 4.8.2.1; for A 3.8.1.24 | vs 4.8.2.1: none on the pins except the application also sets the SPIFI pins. vs 1.3.0.0: straps added, sensor reset per variant (P2_2 / P1_9), FPA_EN P2_10 (A), **MFi reset moved P0_1 -> P1_7**, I2C probe at every boot, W13 direction-bit slip **fixed**, idle values 0x40 / 0x44, SPIFI SCK 0xD3, no USB0 ID pull-up write | B: **G1 / G4 MFi reset** (open question), K6 (decided). A: K7 + H6 buck MODE, K6 (all decided) |
| `compact_ff_16hz_1_3_0_8` (1.3.0.8 FF, "LW-AAAX") | as above | as above, 1 frame per 2 captures: 16 FPS (S206_half ~4 FPS) | `compact_8hz_1_3_0_8` | **none** (pin for pin identical; only the frame program and the update-image crypto differ) | as above |
| `compact_ff_16hz_4_16_1_7` (4.16.1.7 FF, Sept 2018, "LW-AAAX") | B (297, rev 7) and A (603, rev 0) | as the FF 1.3.0.8: 16 FPS on B's die or A + S206_full | 4.8.2.1 (B); 3.8.1.24 (A) | = Compact 4.8.1.7 pin for pin; vs 4.8.2.1 only the application's SPIFI pin writes (and no bootloader in the repo); vs 3.8.1.24 the SPIFI writes and SCT match1 58 vs 80 | as above |

**What the three are.** All three are **Compact (B) builds** of the 32K SSP-capture code ("32k Compact", "LW-AAA" /
"LW-AAAX", "com.thermal.pir206.1"): the 1.3.0.8 pair are the 8 Hz and FF builds of one version (the same version word,
built 72 s apart), 4.16.1.7 is the FF twin of Compact 4.8.1.7 (built 10 s apart). "FF" changes only the frame program (2
instead of 4 captures per published frame); no pin, strap or clock differs. **1.3.0.8 is the first image with straps**
(`board_variant_detect`: P6_9 -> variant 1 / 2), and its variants are exactly the later 297 / 603 branches: variant 1 drives
B's reset ball F5, variant 2 drives A's J5 + FPA_EN E8. So every image of the batch runs on **B** and, through the shared
branch, on **A + S206_full** (the only A pairing that gives the build's frame rate; no SGPIO for a 304 board). 1.3.0.8 on A
has one device caveat: its SPIFI driver knows only Spansion parts, A's U5 is a Winbond W25Q32JV (generic fallback, reads
fine, writes not established); 4.16.1.7's spifilib knows both.

**Counts** (sections 2.2, 3.3, 4.3; the same for all three firmwares):

| | AGREE | NAME | CONFLICT | CODE-ONLY | PCB-ONLY | OTHER-MODEL | CONST-ONLY |
|---|---|---|---|---|---|---|---|
| on B | 32 | 4 (F5, K7, B10, H1) | 2 (G1; K6) | 3 (G4, G6, H4) | 12 | 3 (E8, C9, G5) | 4 |
| on A + S206_full | 30 | 3 (J5, B10, H1) | 3 (K7, H6, K6) | 5 (D6, E6, G4, G6, H4) | 24 | 2 (F5, H5) | 4 |

**Conflicts:**
1. **B, G1 / G4 (MFi reset)**: all three pulse P1_7 (G4, open on B) and never touch B's U6.RST ball G1 (P0_1); RST sits on
   P0_1's reset pull-up (high = address 0x11, the probe works), the warm reset is lost. = fwB conflict 3; 1.3.0.0 still pulsed G1 (fw13), 1.3.0.8 is
   where the pulse moved to P1_7. Not covered by a decision yet (fwB Q3).
2. K6 CLK2 = CLKOUT (0x19) into the GND tie, B and A: decided (original design).
3. A: K7 = buck MODE output into A's `FRAME` (open on S206_full) while A's `BUCK_MODE` H6 is never driven: decided (A's
   buck-mode pin, original design); the same as 3.8.1.24 / 8.108.1.19.
- Settled by the user's decisions and therefore listed as AGREE / NAME: fwB conflicts 2 and 4 (land 8 direction, die
  symbol pin types: the SPI-master die symbol), the B10-H1 name (`SSP0_SSEL`).

**Straps:** B reads variant 1 / 297, revision 7 (P1_7 / P1_8 / P1_9 open, P1_10 GND); A reads variant 2 / 603, revision 0
(P6_11, P6_1 GND). All direct ties; the silk ("PN 297 Rev 2", "PCB604 Rev B") as in fwB / fwA3. **Boot pins:** no image
here touches or assumes a boot pin; B and A boot from OTP BOOT_SRC = SPIFI (verified fact); no bootloader target exists
for these images (1.3.0.8's factory flash reference is a donor dump). **Sensor detection:** none (no id line through J3, no
sensor-flash code); the only probe is the MFi chip on I2C0 (absent on A -> plain USB).

**Firmware-side notes (no copper change):** 1.3.0.8 fixed 1.3.0.0's W13 slip (direction bits now on the right GPIOs, so B's
buck MODE is no longer released at every capture stop); the buck MODE is forced to PWM only in SystemInitialization (1.3.0.0:
in mode 6); the 1.3.0.8 C says the variant -> model mapping "is NOT claimed": the pins settle it (1 = 297 = B, 2 = 603 = A).
Folder names: all three right.

**Questions for the user:**
- **Q1** (= fwB Q3, now for every Compact image from 1.3.0.8 on): B's U6.RST is on G1, these firmwares pulse G4 (C's
  ball). Keep B as drawn (RST on P0_1's pull-up, only the warm reset lost), or was there a B revision with RST on P1_7?
- **Q2** Is a Compact FF (model string "LW-AAAX") built on the same PCB as B (PN 297)? Nothing in the pins differs; the FF
  builds read B as variant 1 / 297 like the 8 Hz ones.
- **Q3** (note) 1.3.0.8 would run on A + S206_full, but its Spansion-only SPIFI driver suggests it was never meant for A's
  Winbond flash; no action proposed.

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method, images, tools | done |
| 1 | compact_8hz_1_3_0_8: board(s) + sensor, strap decode | done |
| 2 | compact_8hz_1_3_0_8: ball table on B and on A, differences vs 1.3.0.0 / 4.8.2.1 / 3.8.1.24 | done |
| 3 | compact_ff_16hz_1_3_0_8: board + sensor, differences vs compact_8hz_1_3_0_8 | done |
| 4 | compact_ff_16hz_4_16_1_7: board + sensor, differences vs 4.8.2.1 | done |
| 5 | Identifiers per function F1-F28 | done |
| 6 | Target folder names | done |
| - | Batch table + Summary | done |

## 0. Method

- **The truth** is each target's `base/<t>/firmware_to_be_reconstructed.bin`. The two 1.3.0.8 images are segmented
  (header at +0x200: magic 0xA1B2C3D4, version word 0x08000301 = **1.3.0.8 in both**); their code is copied from flash
  +0x2C0 to SRAM **0x10080628** and runs there (8 Hz: 0x8DF8 B, FF: 0x8E14 B), data to 0x10000000 / 0x10000240.
  4.16.1.7 (version 4.16.1.7, 49,896 B) runs at 0x10000000 like 4.8.2.1. Addresses below are runtime addresses.
- fw13's tracker (`work/fw_pins/fw13/track13.py`, copied to `work/fw_pins/r2d/track.py`) disassembled every function
  of each image with capstone at its runtime address (extents from `layout/functions.csv`; for the FF 1.3.0.8 and
  4.8.2.1 targets, which keep `targets/<t>/functions.csv` instead, converted by `r2d/prep.py`; the FF 1.3.0.8 layout
  decoded from its own header) and listed every load / store into SCU, GPIO, GIMA, PINT, SGPIO, SSP0/1, SCT, I2C0,
  USB0, SPIFI, CGU, CREG with the value stored (`r2d/<img>_dis.txt`, `<img>_track.txt`; pin lines filtered by
  `r2d/pins.py` into `<img>_pins.txt`). Branch targets the tracker loses (after a `bne`) were read by hand:
  `board_variant_detect`'s variant-1 arm, `board_variant_pins_init`'s variant-2 arm, 4.16.1.7's `app_init` 603 arm,
  and the force-PWM argument of the buck-MODE calls (passed into a shared call site through a `b`).
- Completeness: a literal scan of each payload (`r2d/litscan.py`, `litfn.py`): every SCU / GPIO literal in the 8 Hz
  1.3.0.8 and 4.16.1.7 images sits in a function listed below; no PINT, SGPIO, UART, ADC, SSP1 (one SSP1 literal is
  the library's `ssp_set_bit_rate` base compare), I2C1 or timer-pin access in any of the three.
- Comparisons (address-masked, function by function; `r2d/cmp.py`, `sets.py`): the same tracker was run on the
  checked siblings 1.3.0.0 (fw13's output), 4.8.2.1 (`r2d/xr_*`), 3.8.1.24 (`r2d/m3824_*`) and, as the nearest
  unchecked sibling of 4.16.1.7, Compact 4.8.1.7 (`r2d/4_8_1_7_*`).
- The C gives the names: `compact_8hz_1_3_0_8` and `compact_ff_16hz_4_16_1_7` are fully reconstructed (fidelity
  ledgers: no `todo` row); `compact_ff_16hz_1_3_0_8`'s open rows are only the SPIFI library and nullsubs. The 8 Hz
  1.3.0.8 C is a fork of the FF tree, so its comments quote FF addresses (e.g. "0x1008566C" for
  `board_variant_pins_init`, which is 0x10085454 in the 8 Hz image).
- SCU value decode as in fwB / fw13: bits 2:0 FUNC, 3 EPD, 4 EPUN (1 = pull-up off), 5 EHS, 6 EZI, 7 ZIF. 0x40 =
  GPIO in + pull-up, 0x50 = in, no pull, 0x10 = GPIO, no pull, buffer off (output use), 0x14 = FUNC4 likewise,
  0x19 = FUNC1 + pull-down.

## 1. compact_8hz_1_3_0_8: which board, which sensor

### 1.1 What the image is

- Corpus file `32k_43x0_1.3.0.8_compact-insecure-8hz_public...` (folder 2017.01.06-11.16.17, `s-f/docs/FPS_PATCH_ALL_FIRMWARES.md`
  5.3), sha256 2969d0df. Strings: "Seek Thermal PIR206 Firmware (RELEASE-IMAGE)", platform **"32k Compact"**, model
  **"LW-AAA"**, "com.thermal.pir206.1", "Target Platform: Guessing IOS", "Apple co-processor is present / not present".
- Capture: the 206 die over **SSP0 as a 14-bit slave + SCT + GPDMA** (`capture_link_start`
  `s-f/targets/compact_8hz_1_3_0_8/src/periph_init.c:1524`, 0x10085CC0), MCLK = CLKOUT on CLK0 from PLL0AUDIO, rate word
  0x03938700 = **60 MHz** (`clkout_pll0audio_start` `periph_init.c:521`, 0x10085554). No SGPIO, no PIN_INT.
- Frame program: mode 8 / 9 block 13 = `04 0d 0d 00 13 05 20 13 06 20 13 07 20 11 28 23` at file 0xB750 (checked in
  the image): **4 die captures per published frame**. A die clocked at 60 MHz captures ~32 times a second (31.06 ms
  per capture, `fw_pins_A3.md` 0.2), so 8 Hz out.

### 1.2 The strap code (new in 1.3.0.8; 1.3.0.0 had none)

- `board_variant_detect` (`src/periph_init.c:940`, 0x10085048), called by `app_init` (`src/app_init.c:1934`,
  0x10086E8C) right after `timers_init`: **P6_9 = 0x40**, DIR3 bit 5 cleared, read GPIO3[5]: **1 -> variant 1,
  0 -> variant 2** (byte 0x10003A08). Then the revision word (0x10003968, returned to the host by GetFirmwareInfo):
  - variant 1: P1_7, P1_8, P1_9, P1_10 = 0x40, DIR1 bits 0-3 cleared, revision = GPIO1[0] | GPIO1[1] << 1 | GPIO1[2]
    << 2 | GPIO1[3] << 3, then all four = 0x10 (0x100850C0-0x1008513C, read by hand);
  - variant 2: P6_11, P6_1 = 0x40, DIR3 bits 7 and 0 cleared, revision = GPIO3[7] | GPIO3[0] << 1, then both 0x10.
  - P6_9 stays at 0x40 (pull-up on).
- `board_variant_pins_init` (`src/periph_init.c:561`, 0x10085454), after `spifi_bringup` and `watchdog_init`:
  P6_9 = 0x40 again; **variant 1: P2_2 = 0x14 + DIR5 bit 2** (GPIO5[2] output); **variant 2: P1_9 = 0x10 + DIR1 bit 2,
  P2_10 = 0x10 + DIR0 bit 14, GPIO0[14] = 1**; then `gpio_display_enable_set(1)` = reset asserted (line LOW).
- `gpio_display_enable_set` (`src/gpio.c:282`; IDA / functions.csv name `gpio_1000569C`, 0x1008540C) writes !arg
  through a TBB on the variant: 1 -> GPIO5[2] (P2_2), **2 and 5 -> GPIO1[2] (P1_9)**, 3 -> GPIO4[15] (P9_3, not
  bonded on TFBGA100), 4 -> nothing.
- Nothing else reads the variant byte (0x10003A08 is loaded only by these three functions). So variant 1 / 2 are
  exactly 4.8.2.1's models **297 / 603** (same pins, same branch contents; 4.8.2.1 only adds the code numbers).

### 1.3 What each board gives

Straps from `fw_pins_names.md` F22 / F23 and the four reports (all direct ties or open balls):

| Board | P6_9 (F8) | Variant | Revision | Pins the variant drives, on this board | Capture possible? |
|---|---|---|---|---|---|
| **B** | open -> 1 | **1** (= 297) | P1_7 G4 open 1, P1_8 H5 open 1, P1_9 J5 open 1, P1_10 H6 GND 0 -> **7** | P2_2 = F5 = B's `CAM_ARESET_N` | yes: B's own 18-land 206 die, SSP0 + SCT loop, 24 MHz crystal |
| **A** | GND -> 0 | **2** (= 603) | P6_11 C9 GND, P6_1 G5 GND -> **0** | P1_9 = J5 = A's `ARESET_N`, P2_10 = E8 = A's `FPA_EN` (high) | yes, with a 206 sensor board (S206_full / S206_half) |
| C | open -> 1 | 1 | G4 = `CP_RST`, J5 = `CAM_ARESET_N`, H6 = `BUCK_MODE` (R1 pull-down): not a clean code | P2_2 = F5 = a `CAM_DATA` stub | **no**: B10 / H1 / A8 / A10 open (no SSP0 clock, no SCT loop), 304 die on SGPIO |
| D | VDD -> 1 | 1 | as C | F5 = a `DATA` stub | **no**: S304_full_27 is a 304 (SGPIO) sensor |

**1.3.0.8 runs on B (variant 1) and on A (variant 2).** Every pin each variant drives is that board's copper (section 2).
On C and D it would take B's branch and drive F5 (a data line there), and it has no SGPIO capture: not their firmware.

### 1.4 Which sensor board with A

- It needs a **206 die on SPI** (SSP0 slave + SCT through J3.12 / .16 / .20 / .22): S206_full or S206_half. A 304 board
  (S304_full, S304_half, D's S304_full_27) cannot be read (no SGPIO code). With S304_full the SSP0_MISO output on K2
  would even drive into that board's grounded P3.14 through R2 100R while streaming (`fw_pins_A3.md` 5): moot, the
  pairing cannot work.
- **S206_full**: MCLK (K3 -> R4 100R -> J3.18 -> P3.8) straight to die land 12: 60 MHz, ~32 captures/s, 1 in 4 ->
  **8 FPS**, the build's rate. **S206_half**: R1 not fitted, the die runs from its own 16 MHz X1 (~8.6 captures/s), so
  the same program would publish ~2.1 FPS, and its sensor flash (U3 MX25L3233F) is never used (no SSP0-master code;
  the OR-gated `FLASH_CS_N` stays high: `ARESET_N` high while streaming, R6 pull-up on the die side otherwise).
  So on A the pairing is **A + S206_full** (the same arithmetic as fwA3 0.3 for 3.8.1.24).
- Identity: the image is a **Compact** build ("32k Compact", "LW-AAA"; the Mosaic / Starter-Kit images say "32k Starter
  Kit", `fw_pins_A3.md` 0.3), so B is its target board; A is served by the shared variant-2 branch (the same code base
  later shipped as Mosaic 3.8.1.24 / 8.108.1.19). One device detail also points at B: the 1.3.0.x SPIFI driver
  (`spifi_drv_M4.lib`) keeps only the **Spansion** family, the other ten families (Winbond `wbd`, Macronix `mxic`, ...)
  are empty stubs (`s-f/targets/compact_8hz_1_3_0_8/spifi_drv/README.md`). B's U5 S25FL032P (01 02 15) is handled by
  `span`; A's U5 W25Q32JV (EF 40 16) hits the `wbd` stub, so `spifi_init` (0x10087686) takes the library's generic path
  (still sets memory mode, 0x10087850, and returns an error that `spifi_bringup`, `src/spifi.c:365`, ignores). XIP reads
  should still work; flash writes of settings on A were not established (UNSURE, see section 2.4).

## 2. compact_8hz_1_3_0_8: balls on B and on A

### 2.1 Pin inventory (all LIVE unless marked; the same routines and values as 4.8.2.1 / 3.8.1.24)

| Routine (C, 8 Hz target) | Image | Pins |
|---|---|---|
| `app_init` `src/app_init.c:1934` | 0x10086E8C | `set_power_mode(1)` (-> buck MODE), `board_variant_detect`, `spifi_bringup`, `board_variant_pins_init`, then parks: P1_3, P1_4 = 0x50 (DIR0 bits 10, 11 cleared), P1_5 = 0x50 (DIR1 bit 8), P3_2 = 0x1C (DIR3 bit 2), P4_7, PF_0, PF_4, **SFSCLK0..3 = 0x19**; `usb_set_state(0xF1)`; `capture_link_pins_init`; `i2c_init` (MFi probe) + `i2c_deinit` at every boot |
| `board_variant_detect` `periph_init.c:940` | 0x10085048 | section 1.2 |
| `board_variant_pins_init` `periph_init.c:561` | 0x10085454 | section 1.2 |
| `gpio_display_enable_set` `gpio.c:282` (= `gpio_1000569C`) | 0x1008540C | sensor reset, !arg: variant 1 GPIO5[2], variant 2 GPIO1[2] |
| `capture_link_pins_init` `periph_init.c:635` -> `clkout_pin_enable` `periph_init.c:327` + `capture_pins_release_all` `periph_init.c:625` | 0x100853FC | SFSCLK0 = **0xF1** (CLKOUT, BASE_OUT on the IRC, powered down); `ssp0_pins_release` (`periph_init.c:472`): P1_1, P1_2, P1_0 = 0x40 (DIR0 bits 8, 9, 4 cleared), P3_0 = 0x44; `sct_capture_pins_release` (`periph_init.c:454`): P2_13, P1_6, P2_9 = 0x50 (DIR1 bits 13, 9, 10 cleared) |
| `capture_start` `periph_init.c:1556` | 0x100854CC | `capture_link_start` (`periph_init.c:1524`): `sct_capture_start` -> `sct_capture_pins_init` (`periph_init.c:342`): P2_13 = 0x41 **CTIN_4**, P1_6 = 0x59 **CTIN_5**, P2_9 = 0x11 **CTOUT_3**, GIMA CTIN_4_IN = CTIN_5_IN = 4; SCT events (`sct_capture_events_init` `periph_init.c:1030`, match0 20 / match1 58); SSP0 slave (`CR1 |= 4`, `CR0 = ..|0x8D`); then P1_1 = 0x05 **SSP0_MISO out**, P1_2 = 0x45 **SSP0_MOSI in**, P1_0 = 0x45 **SSP0_SSEL in**, P3_0 = 0x44 **SSP0_SCK in**; `clkout_pll0audio_start` (MCLK 60 MHz on); `gpio_display_enable_set(0)` = reset released |
| `capture_stop` `periph_init.c:700` | 0x100854EC | `gpio_display_enable_set(1)` (reset LOW), `clkout_enable` (`periph_init.c:335`: MCLK off), `capture_link_stop` (`periph_init.c:686`): DMA halt, `ssp0_pins_release`, SSP0 clock off, `sct_capture_disable` -> `sct_capture_pins_release` |
| `i2c_init` `src/i2c.c:432` / `sensor_reset_pulse` `i2c.c:196` / `i2c_deinit` `i2c.c:230` | 0x1008204C / 0x10081FF8 / 0x100820E8 | SFSI2C0 = 0x808, 400 kHz; **P1_7 = 0x10 + DIR1 bit 0, GPIO1[0] high 10 ms / low 1 ms / high** (MFi reset); 7-bit address **0x11**, registers 0x00 (8 B), 0x30 (2 B); failure on platform 0xF1 -> "iAP IC not responding. Guessing Windows." -> `usb_set_state(0xF0)`; deinit: P1_7 = 0x00 (pull-up), DIR1 bit 0 cleared |
| `gpio_p1_10_set` `src/gpio.c:229` | 0x100808EC | **P1_12 = 0x10, DIR1 bit 5, GPIO1[5] = arg** (buck MODE). From `set_power_mode` (`src/clocks.c:2176`): **1** in SystemInitialization (mode 1, boot; via `b 0x10080B40` with r0 = 1), 0 in SleepMode (2), mode 3, ResponsiveSleep (5), RunMode (6); SleepMode_AppleCert (4) leaves it |
| `sensor_gpio_control` `src/gpio.c:427` | 0x10084F38 | shutter: P2_3 / P2_4 = (EHD << 8) \| 0x14, P1_17 = .. \| 0x10, P2_5 = .. \| 0x14; P2_3 = P1_17 and P2_4 = P2_5 in level, or a pair floated (as 1.3.0.0 / 4.8.2.1) |
| `spifi_bringup` `src/spifi.c:365` | 0x100851C8 | **P3_3..P3_8 = 0xD3, then P3_4..P3_7 = 0xD3, P3_8 = 0x13**; `spifi_init` (library) |

Not touched: P0_1 (G1), P6_5 (F9), P6_2, P6_4, P1_11, P1_13..P1_16, P1_20, P2_0, P2_1, P2_6, P2_7, P2_8, any SGPIO /
PIN_INT, UART, ADC; USB0 pins are dedicated (no OTGSC write: 1.3.0.0's ID pull-up switch-off is gone).

### 2.2 Ball table (B with variant 1; A + S206_full with variant 2)

PCB facts from `fw_pins_B.md` / `fw_pins_1300.md` (B) and `fw_pins_A3.md` 1.1-1.2 (A + S206_full), re-checked where a
verdict depends on them. "Decided" = settled by the user's decisions in `BRIEF_others.md` (die symbol -> SPI-master
view; B10-H1 -> `SSP0_SSEL`; CLK2 GND tie and A's buck-mode pin = the original design).

| Ball | Port | 1.3.0.8 | B: net -> other end | B verdict | A: net -> other end (S206_full) | A verdict | Shared name |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | 0x19, then 0xF1 CLKOUT; 60 MHz while streaming | CAM_MCLK -> die land 12 | AGREE | Net-(U2E-CLK0) -R4 100R- MCLK -> P3.8 -> die land 12 | AGREE | `CAM_MCLK` / `MCLK` |
| F5 | P2_2 / GPIO5[2] | variant 1: 0x14 out, LOW = reset, HIGH while streaming | CAM_ARESET_N -> die land 7 + K4 | **NAME** (`gpio_display_enable_set`) | DATA6 stub -L5- (open on S206_full) | OTHER-MODEL (not driven) | `CAM_ARESET_N` |
| J5 | P1_9 / GPIO1[2] | variant 1: revision bit 2 (0x40 read, 0x10); variant 2: 0x10 out = sensor reset | no net (reads 1) | AGREE (strap) | ARESET_N (J3.10 -> P3.16 -> die land 7) | **NAME** (`gpio_display_enable_set`) | `ARESET_N` |
| K4 | P1_6 | CTIN_5 (0x59) while streaming, 0x50 idle | CAM_ARESET_N | AGREE | ARESET_N | AGREE | as F5 / J5 |
| E8 | P2_10 / GPIO0[14] | variant 2: 0x10 out, HIGH from boot | no net | OTHER-MODEL | FPA_EN (J3.14 -> P3.12 -> LP5907 EN, R5 22k pull-down) | AGREE (no firmware name; inline in `board_variant_pins_init`) | `FPA_EN` |
| A10 | P2_13 | CTIN_4 in (0x41), idle 0x50; never an output | CAM_SCT_NSS -> die land 8 | AGREE (fwB conflict 2: decided; no bootloader drive known here) | SCT_NSS -R3- die land 8 | AGREE | `SCT_NSS` |
| J2 | P1_4 | parked 0x50 in | CAM_SCT_NSS | AGREE (passive) | SCT_NSS | AGREE (passive) | - |
| J4 | P1_5 | parked 0x50 in | CAM_SCT_NSS | AGREE (passive) | FRAME (J3.19; open on S206_full) | AGREE (passive park) | - |
| K2 | P1_1 (BOOT0) | SSP0_MISO **out** (0x05) while streaming; 0x40 idle | CAM_MISO -> die land 9 | AGREE (symbol types: decided) | P1_1 stub -R2 100R- MISO -R3- die land 9 | AGREE | `MISO` |
| K1 | P1_2 (BOOT1) | SSP0_MOSI in (0x45); 0x40 idle | CAM_MOSI -> die land 10 | AGREE (decided) | MOSI -R3- die land 10 | AGREE | `MOSI` |
| A8 | P3_0 | SSP0_SCK in (0x44) | CAM_SCLK -> die land 11 | AGREE (decided) | SCLK -R3- die land 11 | AGREE | `SCLK` |
| J1 | P1_3 | parked 0x50 in | CAM_SCLK | AGREE (passive) | SCLK | AGREE (passive) | - |
| B10 | P2_9 (BOOT3) | CTOUT_3 out (0x11) while streaming; 0x50 idle | Net-(U2G-P1_0) (B10 + H1) | **NAME** (decided: `SSP0_SSEL`) | Net-(U2G-P1_0) | **NAME** (decided) | `SSP0_SSEL` |
| H1 | P1_0 | SSP0_SSEL in (0x45); 0x40 idle | as B10 | **NAME** | as B10 | **NAME** | `SSP0_SSEL` |
| A7 B8 B7 C7 D7 E7 | P3_3..P3_8 | 0xD3 (SCK, SIO3, SIO2, MISO, MOSI), CS 0x13 | SPIFI_* -> U5 S25FL032P | AGREE (6) | SPIFI_* -> U5 W25Q32JV | AGREE (6; driver note 1.4) | `SPIFI_*` |
| E1 E2 E3 | USB0_DP / DM / VBUS | device | USB0_DP / _DM / VBUS | AGREE (3) | same | AGREE (3) | as PCB |
| F1, F3, D1 D2 D3 F2 | USB0_ID, RREF, analogue | ID never read, hardware | USB0_ID, R22 12k, supplies | PCB-ONLY (6) | same | PCB-ONLY (6) | as PCB |
| D6 E6 | I2C0 | 0x808, 400 kHz, MFi probe at every boot | I2C0_SCL / SDA -> U6, 2k2 pull-ups | AGREE (2) | no net | CODE-ONLY (2): probe fails -> "not present", plain USB | `I2C0_*` |
| G4 | P1_7 / GPIO1[0] | variant 1: revision bit 0 (0x40 read); **MFi reset pulse** (0x10 out) in `i2c_init`, 0x00 in `i2c_deinit` | no net | CODE-ONLY (pulse goes nowhere) | no net | CODE-ONLY | (`CP_RST` is C's use) |
| G1 | P0_1 | **never touched** | **CP_RST -> U6.7 RST** | **CONFLICT** (function, low impact; = fwB conflict 3) | DATA1 stub (unused) | PCB-ONLY | `CP_RST` |
| D8 D9 H10 D10 | P2_3, P2_4, P1_17, P2_5 | shutter pairs | FLAG+ / FLAG- (direct, via R8 / R9 100R) | AGREE (4) | FLAG+ / FLAG- -> J3.6 / .8 -> TH2 / TH1 | AGREE (4) | `FLAG+` / `FLAG-` |
| K7 | P1_12 / GPIO1[5] | buck MODE out (HIGH in mode 1, LOW in 2 / 3 / 5 / 6) | BUCK_MODE -> U4.2, R1 237k | **NAME** (`gpio_p1_10_set`) | **FRAME** (J3.19; open on S206_full) | **CONFLICT** (decided: original design; harmless on the wire with S206 boards) | `BUCK_MODE` |
| H6 | P1_10 | variant 1: revision bit 3; never an output | GND | AGREE (strap 0) | **BUCK_MODE** -> U4.2, R1 237k: never driven, sits on P1_10's reset pull-up | **CONFLICT** (same, decided) | `BUCK_MODE` |
| H5 | P1_8 | variant 1: revision bit 1 | no net (1) | AGREE (strap) | no net | OTHER-MODEL | - |
| F8 | P6_9 | model strap, 0x40, left on | no net (1) | AGREE | GND (0; pull-up stays on into the tie, tens of uA) | AGREE | - |
| C9, G5 | P6_11, P6_1 | variant 2: revision bits 0, 1 (0x40, then 0x10) | no net | OTHER-MODEL (2) | GND | AGREE (2) | - |
| K6 | CLK2 | **SFSCLK2 = 0x19 = CLKOUT**, never changed | GND | **CONFLICT** (decided: original design) | GND | **CONFLICT** (decided) | `GND` |
| G6 | P3_2 | 0x1C park (DIR3 bit 2 = GPIO3[2], not GPIO5[9]) | no net | CODE-ONLY | no net | CODE-ONLY | - |
| H4 | PF_4 | 0x19 park | no net | CODE-ONLY | no net | CODE-ONLY | - |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 | not bonded | CONST-ONLY (4) | not bonded | CONST-ONLY (4) | - |
| B1 C1 | XTAL1 / 2 | 24 MHz (`OscRateIn` log "OscRateIn=") | X1 24 MHz | AGREE (2) | X1 24 MHz | AGREE (2) | `XTAL1` / `XTAL2` |
| C6 C10 | P2_8, P2_7 | never touched | VDD | AGREE (2) | VDD | AGREE (2) | `VDD` |
| H2 C4 G3 H3 B6 A6 | debug, RESET | never touched | J1 field, R3 pull-ups | PCB-ONLY (6) | same | PCB-ONLY (6) | as PCB |
| G2 G1 K8 H9 G10 G7 G9 J8 J7 H8 J9 K10 | A's 304 bus, PCLK, FRAME / RW balls | never touched | open on B (G1 above) | - | DATA / PCLK / FRAME / RW nets, open on S206_full | PCB-ONLY (12, G1 counted above) | as PCB |

**Counts** (one verdict per ball; ADC / RTC ground balls not counted):

| | AGREE | NAME | CONFLICT | CODE-ONLY | PCB-ONLY | OTHER-MODEL | CONST-ONLY |
|---|---|---|---|---|---|---|---|
| 1.3.0.8 on **B** | 32 | 4 (F5, K7, B10, H1) | 2 (G1 open question; K6 decided) | 3 (G4, G6, H4) | 12 | 3 (E8, C9, G5) | 4 |
| 1.3.0.8 on **A + S206_full** | 30 | 3 (J5, B10, H1) | 3 (K7, H6, K6: all decided) | 5 (D6, E6, G4, G6, H4) | 24 | 2 (F5, H5) | 4 |

So the only conflict not yet covered by a user decision is **B's MFi reset: 1.3.0.8 pulses P1_7 (G4, open on B) and never
touches B's U6.RST ball G1 (P0_1)** - exactly fwB conflict 3, which 1.3.0.0 did not have (it pulsed G1).

### 2.3 Differences from the checked siblings

| Item | 1.3.0.0 (fw13, B only) | 1.3.0.8 | 4.8.2.1 (fwB) / 3.8.1.24 (fwA3) | Effect |
|---|---|---|---|---|
| Model straps | none | P6_9 -> variant 1 / 2 (`board_variant_detect`) | P6_9 -> 297 / 603, inline in `app_init` | 1.3.0.8 is the first with straps; same pins and branches as the later codes |
| Revision | P1_7..P1_10, only on GetFirmwareInfo case 16, left 0x40 | read once at boot per variant, then 0x10 | the same as 1.3.0.8 | B 7, A 0 |
| Sensor reset | P2_2 hard-wired (0x04, idle 0x54) | P2_2 (variant 1, 0x14) or P1_9 (variant 2) | the same as 1.3.0.8 | right ball on B and on A |
| FPA_EN P2_10 | - | variant 2: high from boot | 603: the same | A's sensor-board LDO on |
| **MFi reset** | **P0_1 = G1 (B's CP_RST)**; I2C only on iAP / GetFirmwareInfo | **P1_7 = G4**; probe at every boot | P1_7 (G4) | 1.3.0.8 brings back fwB conflict 3 on B |
| Capture pins idle | 0x50; DIR bits indexed by port pin (W13 slip: K7 released at every stop) | P1_1 / P1_2 / P1_0 = 0x40, P3_0 = 0x44, P2_13 / P1_6 / P2_9 = 0x50; **DIR bits on the right GPIOs** | the same as 1.3.0.8 | **the W13 slip is fixed**: K7 stays an output |
| Capture while streaming | SSP0 slave + SCT, same values | the same | the same (4.8.2.1 / 1.3.0.x: match1 58; 3.8.1.24 0x50) | - |
| Buck MODE K7 | HIGH in power mode 6 | HIGH in SystemInitialization (mode 1), LOW in 2 / 3 / 5 / 6 | 4.8.2.1, 4.16.1.7: the same call shape as 1.3.0.8 | level policy only |
| SPIFI pins (app) | 0xF3 x 6, then 0xD3 / 0x13 | 0xD3 x 6, then 0xD3 / 0x13 (SCK without fast slew) | 4.8.2.1, 3.8.1.24: application leaves them to the bootloader | slew only |
| USB0 ID pull-up | switched off (OTGSC) | not touched | not touched | none |
| CLK2, P3_2 / PF_4 / P4_7 / PF_0, shutter, I2C0 | - | the same as both | - | same verdicts |
| Bootloader | its own (SPIFI pins only) | **not in the repo** (the factory flash reference is a donor dump, `base/.../factory_flash_reference.json`) | 4.8.2.1's drives A10 LOW (fwB conflict 2) | unknown for 1.3.0.8 |

Against **4.8.2.1** the pin set is the same register for register (after the hand-read arms), except that 1.3.0.8's
application also sets the SPIFI pins. Against **3.8.1.24** (A) likewise, plus the SCT match value (0x3A vs 0x50).

### 2.4 Devices

| Device | 1.3.0.8 | B | A + S206_full | Verdict |
|---|---|---|---|---|
| SPIFI flash U5 | `spifi_drv_M4.lib`, Spansion family only (`span`: memory type 0x02 / 0x20); calibration XIP 0x14180000..0x14210000, factory record 0x14020004 | S25FL032P (01 02 15) | W25Q32JV (EF 40 16): `wbd` stub -> generic path, memory mode still set | B AGREE; A **UNSURE** (reads fine, settings writes not established) |
| MFi U6 | I2C0 0x11, reset P1_7 | MFI337S3959, RST on G1 | none | B: address AGREE, reset ball CONFLICT (G1); A: CODE-ONLY |
| Crystal | 24 MHz | 24 MHz | 24 MHz | AGREE |
| Sensor | 206 die, SSP0 slave, MCLK 60 MHz | own 18-land die | S206_full die (MCLK direct) | AGREE |
| Buck U4 | MODE on P1_12 | TPS62590 MODE = K7 | MODE = H6 | B AGREE; A CONFLICT (decided) |

## 3. compact_ff_16hz_1_3_0_8: the 16 Hz build of the same 1.3.0.8

### 3.1 What it is

- Corpus file `32k_43x0_1.3.0.8_compact-16hz_public_-_compact_ff_...` (folder 2017.01.06-11.17.29-1.3.0.8-FF, 72 s after
  the 8 Hz build; `s-f/docs/FPS_PATCH_ALL_FIRMWARES.md` 5.4), 49,308 B, sha256 b97ced91. Header version word 0x08000301
  = **1.3.0.8, the same as the 8 Hz image**. Strings as the 8 Hz image ("Seek Thermal PIR206 Firmware (RELEASE-IMAGE)",
  "32k Compact", "com.thermal.pir206.1") except the model: **"LW-AAAX"** (8 Hz: "LW-AAA ").
- Frame program, mode 8 / 9 block 13 at file 0xB804: `02 0d 0d 00 13 05 20 11 28 23` (checked in the image): **2 captures
  per published frame** (8 Hz build: 4). With the same 60 MHz MCLK (rate word 0x03938700 in `clkout_pll0audio_start`,
  `s-f/targets/compact_ff_16hz_1_3_0_8/src/periph_init.c:521`) that is ~16 FPS.

### 3.2 Pin use: identical to the 8 Hz 1.3.0.8

`r2d/cmp.py c8_pins.txt ff13_pins.txt` (address-masked, function by function): every SCU / GPIO / GIMA / SCT / SSP0 /
I2C0 access, every value, the strap decode (`board_variant_detect` `periph_init.c:943`, `board_variant_pins_init`
`periph_init.c:562`), the sensor reset (`gpio_display_enable_set` `src/gpio.c:283`), the SCT events (match 20 / 58),
the MFi reset on P1_7 (`sensor_reset_pulse` `src/i2c.c:196`), the buck MODE on P1_12 (`gpio_p1_10_set` `src/gpio.c:229`,
the same force-PWM call shape in `set_power_mode` `src/clocks.c:2184`), the shutter, the parks, CLK0..3 and the SPIFI pins
(`spifi_bringup` `src/spifi.c:383`) are the same. The only listed differences are the 35 SPIFI library members, which this
target's `functions.csv` leaves unnamed (the same `spifi_drv_M4.lib` members, `spifi_drv/README.md`). The non-pin
differences are firmware-image handling (`image_sum_ok_key_seeded` / `_device_seeded`, `prng_seed_device_or_key`,
`xorshift128_next`, `stream_xor_key_and_device_seeded`: an obfuscated update image; a longer `cmd_CompleteMemoryUpgrade`)
and the frame program.

### 3.3 Board and sensor

- **Same boards as the 8 Hz image: B (variant 1) and A (variant 2)**, same reasons (section 1.3); C and D no.
- **Sensor: the 206 die clocked at 60 MHz from CLK0**: B's own die (16 FPS), or on A the **S206_full** (MCLK direct,
  16 FPS). On S206_half the X1-clocked die (~8.6 captures/s) would give ~4.3 FPS. No 304 board.
- "FF" (fast frame) is only the frame program: no pin, strap or clock differs from the 8 Hz build. A Compact FF camera
  is therefore B's circuit (the firmware reads variant 1 and drives B's pins); nothing on our side distinguishes an FF
  unit's PCB (question Q2).
- Ball verdicts: **as section 2.2**, on B and on A (counts unchanged).

## 4. compact_ff_16hz_4_16_1_7: the 16 Hz build of Compact 4.8.1.7

### 4.1 What it is

- Corpus file `32k_43x0_4.16.1.7-compact-16hz_..._firmware_trimmed.bin` (folder 2018.09.04-15.37.00-4.16.1.7-FF, 10 s after
  Compact 4.8.1.7's 2018.09.04-15.36.50; build-target footer `...COMPACT-16HZ`, `s-f/docs/EMULATOR_CORPUS.md:3522`), 49,896 B,
  sha256 b1016ea1. Strings: "Seek Thermal 32K Firmware (RELEASE)", **"32k Compact"**, **"LW-AAAX"** (4.8.1.7: "LW-AAA "),
  "com.thermal.pir206.1". No bootloader target.
- Capture: SSP0 slave + SCT + GPDMA (`capture_engine_start` `s-f/targets/compact_ff_16hz_4_16_1_7/src/capture_engine_target.c:1037`,
  0x1000278C), MCLK rate word 0x03938700 = 60 MHz (`clk_setup_sgpio_48mhz` `src/clocks.c:469`, 0x10002C08). Frame program
  page 13 at file 0x9776: `02 0d 0d 00 11 05 20 10 28 23` (checked): **2 captures per publish, 16 FPS** (4.8.1.7: 4, 8 FPS).

### 4.2 Pin use

- **= Compact 4.8.1.7 pin for pin** (`r2d/cmp.py 4_8_1_7_pins.txt ff416_pins.txt`: only the RAM address of the CCU clock
  table passed to `scu_config_pin_group` / `scu_pin_apply` differs; those touch no pin, `fw_pins_names.md` W8).
- **Against the baseline 4.8.2.1** (fwB), the same routines and values (`capture_ssp_pins_idle` `capture_engine_target.c:259`,
  `capture_sct_pins_idle` `:276`, `capture_engine_start` `:1037`, `capture_engine_stop` `:297`, `gpio_display_enable_set`
  `src/gpio.c:286` = `gpio_1000569C` 0x10002C88: 297 -> GPIO5[2], 368 -> GPIO4[15], 603 / 715 -> GPIO1[2]; `i2c_init`
  `src/i2c.c:243` with the P1_7 MFi pulse inlined (the stand-alone `sensor_reset_pulse` `i2c.c:84` is not a row of this
  image), `i2c_deinit` `i2c.c:115`; `gpio_p1_10_set` `src/gpio.c:245` (image 0x10000A4A, ledger row `nullsub_6` group): P1_12,
  force PWM 1 only in the system-init arm of `set_power_mode` `src/clocks.c:161`, as 4.8.2.1; `sensor_gpio_control`
  `src/gpio.c:417`), with **one difference**:

| Item | 4.8.2.1 | 4.16.1.7 | Verdict on B / A |
|---|---|---|---|
| SPIFI pins | application leaves them to the bootloader | `app_init` (`src/app_init.c:264-275`) sets P3_3..P3_8 = 0xD3, then P3_4..P3_7 = 0xD3, P3_8 = 0x13 (as 1.3.0.8) | AGREE (SPIFI_* -> U5) |
| Bootloader | `compact_xr_bootloader`: A10 driven LOW (fwB conflict 2, now decided) | none in the repo | unknown |

- Straps inline in `app_init` (`src/app_init.c:346-415`, 0x10004AEA-0x10004CA2, the 603 arm read by hand): P6_9 = 0x40 ->
  **297 (high) / 603 (low)**; 297: P1_7..P1_10 revision; 603: P6_11 / P6_1; then 297: P2_2 = 0x14 + DIR5 bit 2; 603: P1_9 =
  0x10 + DIR1 bit 2, P2_10 = 0x10 + DIR0 bit 14, GPIO0[14] = 1; `gpio_display_enable_set(1)`. Parks P1_3 / P1_4 / P1_5 =
  0x50, P3_2 = 0x1C, P4_7 / PF_0 / PF_4 = 0x19, **SFSCLK0..3 = 0x19** (`app_init.c:438-441`), SFSCLK0 = 0xF1 (`:457`). MFi
  probe -> `usb_set_state(0xF1)` if U6 answers, else 0xF0.
- Against 3.8.1.24 (the checked SSP firmware on A): the same, plus the application's SPIFI writes, and SCT match1 0x3A
  (58) where 3.8.1.24 has 0x50.

### 4.3 Board, sensor, verdicts

- **B reads 297 (variant 1), A reads 603 (variant 2)**: the same as 1.3.0.8 / 4.8.2.1 / 3.8.1.24 (section 1.3). C (P6_9
  open) and D (P6_9 VDD) would read 297 and have no SSP capture path: no.
- **Sensor: the 206 die at 60 MHz**: B's die, or **A + S206_full** (S206_half ~4.3 FPS; no 304 board).
- SPIFI device table (spifilib, unlike 1.3.0.x): contains `S25FL032P` (B's U5) and `W25Q32FV` = EF 40 16 (A's W25Q32JV
  answers that id): **AGREE on both boards**.
- Ball verdicts: **as section 2.2** on B (297 = variant 1) and on A + S206_full (603 = variant 2); counts unchanged. Model
  codes replace the variant numbers: E8 / C9 / G5 OTHER-MODEL on B, F5 / H5 OTHER-MODEL on A.

## 5. Identifiers per function (F1-F28 of `fw_pins_names.md`)

Short names: **c1308** = `compact_8hz_1_3_0_8`, **f1308** = `compact_ff_16hz_1_3_0_8`, **f4167** =
`compact_ff_16hz_4_16_1_7`; paths `s-f/targets/<t>/src/`. Only identifiers that are rows of the image (its fidelity
ledger) are listed; **[W]** wrong about the hardware, **[M]** misleading (as in `fw_pins_names.md` 8). c1308 and f1308
have the same names and lines unless the f1308 line is given in brackets.

| # | Function | c1308 (f1308) | f4167 |
|---|---|---|---|
| F1 | MCLK on CLK0 | `clkout_pin_enable` `periph_init.c:327` (SFSCLK0 = 0xF1), `clkout_pll0audio_start` `periph_init.c:521` (60 MHz on): right names; `clkout_enable` `periph_init.c:335` turns MCLK **off** **[M]** (M11) | SFSCLK0 = 0xF1 inline `app_init.c:457`; `clk_setup_sgpio_48mhz` `clocks.c:469` = 60 MHz, no SGPIO in the image **[W]** (W6) |
| F2 | Sensor reset `ARESET_N` | `gpio_display_enable_set(enable)` `gpio.c:282` (283), ledger / IDA `gpio_1000569C`: enable = 1 holds the die in reset **[W]** (W1); its comment (`gpio.c:268-280`) says the variant -> model correspondence "is NOT claimed" and quotes the FF address 0x10003AA0: the pins settle it, **variant 1 = 297 = B, variant 2 = 603 = A** (c1308's byte is 0x10003A08) **[M]**; `board_variant_pins_init` `periph_init.c:561` (562); K4 = CTIN_5 in `sct_capture_pins_init` `periph_init.c:342` | `gpio_display_enable_set` `gpio.c:286` (`gpio_1000569C`) **[W]**; outputs inline `app_init.c:408-420`; K4 = CTIN_5 `capture_engine_target.c:1049` |
| F3 | `FPA_EN` | inline in `board_variant_pins_init` `periph_init.c:561` (variant 2, GPIO0[14] = 1): no name | inline `app_init.c:415-420` (603): no name |
| F4 | `SCT_NSS` | CTIN_4 in `sct_capture_pins_init` `periph_init.c:342`; never an output; no sensor-flash code | CTIN_4 in `capture_engine_start` `capture_engine_target.c:1037`; never an output |
| F5-F7 | `MOSI` / `MISO` / `SCLK` | SSP0 slave in `capture_link_start` `periph_init.c:1524` (1532); idle `ssp0_pins_release` `periph_init.c:472` | `capture_engine_start` `capture_engine_target.c:1037`; idle `capture_ssp_pins_idle` `:259` |
| F8-F11 | 304 bus, PCLK, FRAME, RW | - (no SGPIO, no PIN_INT) | - |
| F12, F13 | `FLAG+` / `FLAG-` | `sensor_gpio_control` `gpio.c:427` (431) **[M]**; its head comment "program the sensor/display data-bus mux ... select SGPIO vs GPIO routing" `gpio.c:421` (425) **[W]** (it drives the shutter); "two coils of a two-phase actuator" `include/sequencer.h:436` **[W]** (W5) | `sensor_gpio_control` `gpio.c:417` **[M]** (its comment `gpio.c:395` already says "drive the mechanical shutter"; `gpio.c:405` and `include/sequencer.h:428` still say "two coils" **[W]**) |
| F14 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` `gpio.c:229` drives **P1_12** (B's K7) **[W]** (W3); the head comment `gpio.c:195` says P1_10, the next block (`gpio.c:198-224`) says P1_12; caller `set_power_mode` `clocks.c:2176` (2184) | `gpio_p1_10_set` `gpio.c:245` (ledger row `nullsub_6` group) drives P1_12 **[W]**; head comment `gpio.c:241` "drive P1_10" **[W]**; caller `set_power_mode` `clocks.c:161` |
| F15 | `I2C0_SCL` / `I2C0_SDA` | `i2c_init` `i2c.c:432` (434), `i2c_deinit` `i2c.c:230`; address 0x11; comments "Apple MFI APN337S3959" `i2c.c:1-2` **[M]** (M9) | `i2c_init` `i2c.c:243`, `i2c_deinit` `i2c.c:115`; 0x11 |
| F16 | `CP_RST` | `sensor_reset_pulse` `i2c.c:196` pulses **P1_7** (G4) **[W]** (W2); its comment `i2c.c:194` (the MFi reset on P1_7) is right | inlined in `i2c_init` `i2c.c:243` (the C's stand-alone `sensor_reset_pulse` `i2c.c:84` is not a row of this image) **[W]** |
| F17 | `SPIFI_*` | `spifi_bringup` `spifi.c:365` (383) + `spifi_drv_M4.lib` (Spansion family only) | inline `app_init.c:264-275` + spifilib (table incl. S25FL032P, W25Q32FV) |
| F19-F21 | USB0 | own stack; OTGSC untouched | own stack |
| F22 | model strap P6_9 | `board_variant_detect` `periph_init.c:940` (943), byte `board_variant_r32k` / `gpio_board_variant_r32k` = 1 / 2 **[M]** (an index, not the model code; 1 = 297, 2 = 603) | inline `app_init.c:346-356`, `ctrl->board_model` = 297 / 603 |
| F23 | revision straps | `board_variant_detect` (P1_7..P1_10 / P6_11, P6_1) | inline `app_init.c:363-404`, `ctrl->board_revision` |
| F24 | B10-H1 link | CTOUT_3 in `sct_capture_pins_init` `periph_init.c:342` (`SCU_R32K_SFSP2_9` = 0x11, `:348`), SSEL in `capture_link_start`; comments read it right ("+0x124 is P2_9", `periph_init.c:283`) | CTOUT_3 / SSEL in `capture_engine_start`; "P2_13, P1_6 and P2_9 are the SCT capture inputs" `capture_engine_target.c:14`, `:270`, `:1047` **[W]** (W7) |
| F25 | boot pins | - | - |
| F26 | crystal | `OscRateIn` = 24 MHz `data_unattributed.c:79` | `OscRateIn` `data_unattributed.c:183` |
| F27, F28 | debug, LEDs / buttons | - | - |
| (K6) | CLK2 | SFSCLK2 = 0x19 inline in `app_init` (no name) | `app_init.c:440` |

Dead donor C in these trees (not rows of the images, but readers may take them for this firmware): c1308 / f1308
`gpio_power_reset_set` `gpio.c:308` (309) with "603/714 -> P0_14" `gpio.c:306` (307), the "603/714 -> P1_2, 297 -> P5_2"
pin list `gpio.c:266` **[W]** (W4), `sgpio_clock_enable` `gpio.c:245`, `sgpio_clock_reenable` `gpio.c:329` (330),
`clk_setup_sgpio_48mhz` `clocks.c:1306` (1309); f4167 `gpio_power_reset_set` `gpio.c:317`, the same W4 comments `gpio.c:285`,
`:315`, `sgpio_clock_enable` `gpio.c:264`, `sgpio_clock_reenable` `gpio.c:338`.

No new function and no new PCB name: every F-row these images use is already in the table with the same shared name.

## 6. Target folder names

| Folder | Image says | Right? |
|---|---|---|
| `compact_8hz_1_3_0_8` | version 1.3.0.8; corpus name `..._1.3.0.8_compact-insecure-8hz_...`; "32k Compact", "LW-AAA"; 4 captures per frame (8 FPS) | **yes** (Compact, 8 Hz, 1.3.0.8) |
| `compact_ff_16hz_1_3_0_8` | version word **1.3.0.8** (the same as the 8 Hz build); corpus `..._1.3.0.8_compact-16hz_..._compact_ff_...`; "LW-AAAX"; 2 captures per frame (16 FPS) | **yes** (Compact FF, 16 Hz, 1.3.0.8) |
| `compact_ff_16hz_4_16_1_7` | version 4.16.1.7; footer `...COMPACT-16HZ`; "32k Compact", "LW-AAAX"; 2 captures per frame | **yes** (the 16 Hz twin of Compact 4.8.1.7) |

All three are Compact (B) builds; unlike `compact_8hz_3_8_1_24` / `compact_pro_3_10_1_25` (W10) nothing in them is a
Mosaic / Starter-Kit identity, although their shared strap code would also drive A's pins correctly.

## Where I am

All sections, the batch table and the Summary written (2026-12-10). Done; open items are only the questions Q1-Q3.
Scratch in `work/fw_pins/r2d/`:
`track.py` (fw13's tracker), `prep.py` (layouts / functions.csv conversion), `pins.py`, `cmp.py`, `sets.py`, `fdiff*.py`,
`litscan.py`, `litfn.py`; outputs `c8_*` (8 Hz 1.3.0.8), `ff13_*` (FF 1.3.0.8), `ff416_*` (4.16.1.7), `xr_*` (4.8.2.1),
`m3824_*` (3.8.1.24), `4_8_1_7_*`, `4_8_1_9_*`, `c1300_*` (fw13's 1.3.0.0 track).
