# Firmware vs PCB pin check, round 2: Compact 4.8.1.7 / 4.8.1.9 / 4.8.1.20 (agent r2e, 2026-12-10)

Scope: the three firmware targets `s-f/targets/compact_8hz_4_8_1_7`, `compact_8hz_4_8_1_9`, `compact_8hz_4_8_1_20`
(branch 4.218.1.15), against boards B (Compact), A (Mosaic, model 603), C (Compact_Pro), D (Nano). Baseline:
4.8.2.1 XR on B (`fw_pins_B.md`, `fw_pins_review_rv1.md`). Briefs: `pcb_faithful/work/fw_pins/BRIEF.md` and
`BRIEF_others.md`. Read-only on both repositories.

## Summary

| Firmware | Board(s) | Sensor | Baseline | Differences | Conflicts |
|---|---|---|---|---|---|
| 4.8.1.7 | **B** (297 / rev 7); A (603 / rev 0) with a 206 board; not C / D | 206 die, SSP0 slave + SCT, MCLK 60 MHz | xr 4.8.2.1 | app re-muxes the SPIFI pins (AGREE) | as xr on B |
| 4.8.1.9 | the same | the same | xr | none | as xr |
| 4.8.1.20 (+ bootloader) | the same | the same | xr; bootloader md5 = xr's | none | as xr |

- **All three are xr's pin code.** Every SCU / GPIO / SSP0 / SCT / GIMA / I2C0 write has the same value, and the pin
  routines are xr's instructions (literal pools and RAM offsets aside; capstone sweep of the images, the C is 100 %
  byte-matched). The one pin-use difference: 4.8.1.7's app_init re-muxes P3_3-P3_8 to SPIFI itself (AGREE). Same
  MCLK (PLL0AUDIO 60 MHz), same I2C address 0x11, same buck MODE on P1_12, same CLKOUT on CLK2. 4.8.1.20's bootloader is
  xr's, byte for byte (md5).
- **Straps**: P6_9 only (the same as xr): high -> 297, low -> 603. **B -> 297, revision 7** (matches the silk "PN 297");
  **A -> 603, revision 0**: the 603 arm (sensor reset P1_9, FPA_EN P2_10) is A's copper, so the images run on A + S206
  boards as m3824 does (fwA3). **C and D** read P6_9 high and are taken for a B (297); their 304 die cannot be read
  (no SGPIO / PIN_INT code). These images run on B and A, not on C / D (section 6.2: the what-if list).
- **Verdicts on B** (= fwB, unchanged for all three): AGREE 34, NAME 4 (K7, F5, B10, H1), CONFLICT 6 (K6, A10, G1 + the
  die-symbol types of K2 / K1 / A8, settled by the user's SPI-master symbol change), CODE-ONLY 3, PCB-ONLY 12,
  OTHER-MODEL 3, CONST-ONLY 4. **On A + S206_full** (= fwA3's 3.8.1.24 column): AGREE 24, NAME 7, CONFLICT 3, CODE-ONLY 5,
  PCB-ONLY 24.
- **Conflicts (LIVE, none new):** B: K6 CLK2 = CLKOUT into GND (the user: original design); A10 CAM_SCT_NSS driven LOW
  by the bootloader (4.8.1.20's, = xr's) while the app only reads it; G1 / G4 MFi reset (pulse on P1_7, B's U6 RST is on
  P0_1). A: K7 / H6 buck MODE driven on K7 (A's FRAME), H6 (A's BUCK_MODE) never driven; K6 as on B.
- **Correction to a cited lead**: `compact_8hz_4_8_1_20/src/xflash.c` (fwB 3.1's "sibling firmwares' sensor-flash
  set-up") is dead donor code: no xflash function, string or SSP0 master set-up is in any 4.8.1.x image.
- **Names**: no new function, no new PCB name; every [W] / [M] identifier of xr is carried over (F1, F2, F12-F16, F24,
  W8, W12), plus the inner comment of `gpio_p1_10_set` ("against 0xA8 / 0x08 / 0x400F4023 here") which is wrong for
  these images as well. Folder names are right (genuine `32K_43X0_COMPACT-8HZ` builds).
- **Questions for the user**: none new. (Open from fwB: Q1 revision 7 vs silk "Rev 2", Q3 MFi RST on G1. Optional:
  should fwB 3.1's pointer to the 4.8.1.20 `xflash.c` be corrected, since that code is not in the image?)

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method, images, which code exists | done |
| 1 | Straps: model / revision decode per image; which board(s) each runs on; boot pins | done |
| 2-4 | Ball table on B: sensor interface, SPIFI, USB0, I2C0 / MFi, shutter, buck MODE, CLK2, remaining balls | done |
| 5 | Bootloader (4.8.1.20 image folder) | done |
| 6 | A / C / D; F1-F28 identifiers; folder names | done |
| 7 | Batch table and Summary | done |

## 0. Method and what the three images are

Short names: **c487** = `compact_8hz_4_8_1_7`, **c489** = `compact_8hz_4_8_1_9`, **c4820** = `compact_8hz_4_8_1_20`,
**xr** = `compact_xr_8hz_4_8_2_1` (the checked baseline, `fw_pins_B.md` + `fw_pins_review_rv1.md`), **m3824** =
`compact_8hz_3_8_1_24` (Mosaic 3.8.1.24, `fw_pins_A3.md`). Paths `s-f/targets/<t>/...`; image =
`base/<t>/firmware_to_be_reconstructed.bin` (runs in place at 0x10000000), listing = `.../firmware_to_be_reconstructed.asm`.

- **The C is complete and byte-identical**: every row of the three `fidelity_ledger.md` is `match` (c487 587, c489 591,
  c4820 454, `todo` 0), so the C gives faithful names; every pin fact below was still taken from the images.
- **Binary sweep** (scratch `work/fw_pins/r2e/trk.py`): each function slot of `layout/functions.csv` (incl. the
  undelimited ones) disassembled with capstone, resyncing over undecodable halfwords, with constant tracking; every
  load / store into SCU, GPIO, PIN_INT, SGPIO, SSP0/1, SCT, GIMA, I2C0, CGU, CCU, CREG, USB0 listed with its value
  (outputs `trk_<t>.txt`; xr the same way through a layout file made from its own `functions.csv`, `xr_layout.py`).
  Register x image table: `cmp.py` -> `cmp_table.txt`. Where the tracker lost a base after a mid-function literal pool
  (the per-model arm of app_init) the stores were read by hand (`app_init_<t>.dis`). Completeness: every aligned literal
  word pointing into a pin block was counted per image (`lits.py`): the same words in all four images (SCU, GPIO, I2C0,
  SCT, SSP0, the SPIFI / USB0 register bases), plus one more pool copy of the SCU, GPIO and USB0 bases in c487 /
  c489. Every such word lies inside a swept function slot except two data words 0x40000000 per image in the data
  area (no code loads them; fwA3 found the same in m3824); the one odd word 0x40000440 is table data in `g_telemetry_rows` (CONST-ONLY).
- **Function by function against xr** (`cmpf.py`: capstone, branch targets and RAM literals masked):
  `capture_ssp_pins_idle`, `capture_sct_pins_idle`, `gpio_1000569C` (= `gpio_display_enable_set`), `gpio_p1_10_set`,
  `clk_setup_sgpio_48mhz`, `capture_engine_stop`, `i2c_init`, `i2c_deinit`, `sensor_gpio_control` are the xr code
  (differences only in the literal pools and RAM offsets); `capture_engine_start` differs only in pool words and the
  scheduling of RAM stores; its pin / SSP / SCT / GIMA register writes and values are the same set in all four images.

| | c487 | c489 | c4820 |
|---|---|---|---|
| Origin (repo docs) | plaintext image, no dump; bank copy in the emulator corpus with its own `CODE` footer `32K_43X0_COMPACT-8HZ`, version 04 08 01 07 (`s-f/emu/data/corpus/compact/2018.09.04-15.36.50-4.8.1.7/`) | the same, footer `32K_43X0_COMPACT-8HZ`, 04 08 01 09 | a real 4 MB dump of a Compact, serial 291B62D4AEC5 (`s-f/docs/EMULATOR_CORPUS.md` section 46): three banks `32K_43X0_COMPACT-8HZ`, 4.8.1.20 |
| Build stamp in the image | "Sep  4 2018" 15:36:50 | "Oct 11 2018" 16:36:37 | "Mar 20 2019" 13:21:11 |
| Identity strings | USB "PIR206 Thermal Camera", platform "32k Compact", "LW-AAA ", "com.thermal.pir206.1" | the same | the same (xr: product "Compact", the same platform) |
| Bootloader on disk | none (image only) | none | `base/compact_8hz_4_8_1_20/bootloader_to_be_reconstructed.bin` = the first 64 KB of its dump, **md5-identical to xr's** (`compact_xr_bootloader`, "Jul  5 2018"); so section 5 = fwB 3.1 / rv1 item 2 |
| Sensor / capture | the 206 x 156 die over SSP0 as a 14-bit SPI **slave** + SCT + GPDMA, as xr | same | same |
| MCLK (CLK0, BASE_OUT from PLL0AUDIO, streaming only) | `clk_setup_sgpio_48mhz` (`src/clocks.c:469`, image 0x10002C04): ctrl 0x2815, MDEC loop 0x7FF7 (M 10), PDEC loop 0x1D (P 4), rate word 0x03938700 = **60 MHz**; `cgu_clock_enable(0x14, 8, 1, 0)` | same (0x10002BF8) | same (`src/clocks.c:579`, 0x10001A4C) |

**Dead source, not in any of the three images:** `src/periph_init.c` (`peripherals_init`, P6_5 + P6_9 + the P1_0 / P2_9
probe), `src/gpio.c` `gpio_power_reset_set` / `scu_display_pins_init` / `sgpio_*`, and in c4820 `src/xflash.c` (the
sensor-board flash driver, a donor copy from `mosaic_18hz_10_9_1_31`): no SFSP6_5 / SFSP7_7 / SFSP9_3 / SGPIO access,
no SSP0 master set-up, and no "MX25L3233" / "WX25Q32JV" string in any of the three images; nothing in c4820 calls an
`xflash_*` function (`fsm.c:21-22`, `rpc_cmds.c:920-924` only declare them; the ledger has SPIFI routines at the
0x10007960 the file's header claims, and commit "hop 11: two dead inherited devices removed" touched it). **So fwB's
pointer to `compact_8hz_4_8_1_20/src/xflash.c:178-190` as "the sibling firmwares' sensor-flash master set-up" names
dead code**: the only place that set-up runs on a Compact is the 2018 bootloader (`board_init_xr`), the code in the
Mosaic images (m8, mff, m9, m10109) is where it is live.

## 1. Straps, board, boot pins

### 1.1 Strap decode (all three = xr; LIVE)

The three app_inits read the straps exactly as xr (`fw_pins_B.md` 1.1, rv1 5.1), instruction for instruction in the
image:

| Step | c487 `src/app_init.c` / image | c489 | c4820 | What it does |
|---|---|---|---|---|
| model | 351-356 / 0x10004AE6-0x10004B12 | 327-332 / 0x10004A96-0x10004AC2 | 374-379 / 0x100050A4-0x100050D0 | SFSP6_9 = 0x40 (input, pull-up), DIR3 bit 5 cleared, read B[0x65] = GPIO3[5]: 1 -> **297** (0x129), 0 -> **603** (0x25B). P6_5 is not read. No 714 / 368 / 715 is ever produced |
| revision, 603 | 363-377 / 0x10004B20-0x10004B5E | 339-353 | 386-400 | P6_11, P6_1 = 0x40, `rev = GPIO3[7] \| GPIO3[0] << 1`, then both 0x10 |
| revision, 297 | 378-402 / 0x10004B64-0x10004BDE | 354-378 | 401-425 | P1_7..P1_10 = 0x40, DIR1 bits 0-3 cleared, `rev = GPIO1[0] \| [1] << 1 \| [2] << 2 \| [3] << 3`, then all four 0x10 (no pull, no input buffer) |
| per-model pins | 408-421 / 0x10004BF4-0x10004C9A | 385-398 / 0x10004BA6-0x10004C4A | 431-444 / 0x100051B2-0x1000520E | 297: SFSP2_2 = 0x14 (GPIO5[2]), DIR5 bit 2 (P2_2 output). 603: SFSP1_9 = 0x10 + DIR1 bit 2 (P1_9 output); SFSP2_10 = 0x10 + DIR0 bit 14, B[14] = GPIO0[14] = 1 (P2_10 output HIGH) |
| sensor reset | 423 / call at 0x10004C9E | 400 | 446 | `gpio_display_enable_set(1)` (`gpio_1000569C`, image 0x10002C84 / 0x10002C78 / 0x10001ACC): model 297 -> GPIO5[2] = 0, 368 -> GPIO4[15], 603 / 715 -> GPIO1[2] = 0 (the same three-way switch as xr; 368 / 715 unreachable) |

The revision is only stored and reported (no code branches on it: the only reader of the model word is
`gpio_1000569C`; the record goes out in GetFirmwareInfo, as rv1 5.3 found for xr).

### 1.2 What each board gives (PCB `<board>/decisions/nets.yaml`; ball list `work/fw_pins/r2e/balls.txt`)

| Board | F8 = P6_9 | -> model | revision balls | revision read | branch |
|---|---|---|---|---|---|
| **B (Compact)** | no net (pull-up) | **297** | P1_7 G4 open, P1_8 H5 open, P1_9 J5 open, P1_10 H6 **GND** | **7** (as xr) | its own: sensor reset on F5 = CAM_ARESET_N. **Matches the silk "PN 297"** |
| **A (Mosaic)** | **GND** | **603** | P6_11 C9 GND, P6_1 G5 GND | **0** | the 603 arm: sensor reset on J5 (A's ARESET_N), FPA_EN = E8 HIGH: A's copper (as m3824 / m8: fwA3, rv2 5) |
| C (Compact_Pro) | no net (pull-up) | 297 (C's own firmwares say 714) | G4 = CP_RST (U6.7), H5 open, J5 = CAM_ARESET_N, H6 = BUCK_MODE with R1 100k to GND | 7 or 15 (H6: ~50 k internal pull-up against 100k gives about 0.67 VDDIO, at the 0.7 VIH edge: UNSURE) | the B arm, on the wrong board |
| D (Nano) | **VDD** | 297 (D's own firmware says 714) | G4 open, H5 open, J5 = ARESET_N, H6 = BUCK_MODE with R1 237k | 15 | the B arm, on the wrong board |

So the strap logic of these Compact images knows only **B (297) and A (603)**. C and D are not recognised: P6_9 is
high on both, so they would be run as a B. They also carry the 304 die on the 8-bit parallel bus, which these images
cannot read (no SGPIO, no PIN_INT code at all): on C / D the images would boot and enumerate but not image. Section
6 lists, as a what-if, which pins they would then drive against C's / D's copper.

**A**: the 603 arm is A's copper; with S206_full (MCLK to the die) these images behave pin for pin as m3824 on A
(fwA3), see section 6. They are nevertheless Compact builds (footer `32K_43X0_COMPACT-8HZ`, platform "32k Compact");
the Mosaic build of the same code is m3824 ("32k Starter Kit").

### 1.3 Boot pins and boot source

No image reads a boot pin or programs OTP. B (and A, C, D) have P2_9 / P2_8 high (B10 on the B10-H1 link with two
pull-ups, C6 VDD), which is no Table 5 pin mode, so all boot from OTP BOOT_SRC = SPIFI (rv1 / the brief's verified
fact). c4820's own bootloader (= xr's) loads the image from SPIFI and sets P3_3-P3_8 to SPIFI first. **AGREE.** c487 /
c489 have no bootloader on disk; the repo ran them on the 4.8.2.1 Compact donor bootloader (the same 2018 bootloader,
`EMULATOR_CORPUS.md` 10.3).

### 1.4 Sensor / module detection

None, as xr: no sensor-id read, no sensor-board probe (no xflash), no P1_0 / P2_9 marker. The only probe is the MFi
chip on I2C0 at boot, which selects the USB personality (MFi / plain USB), not a board.

## 2-4. Ball table on B (Compact): every pin use, all three images

All three images do on B exactly what xr does (sections 0-1: same registers, same values, same routines), so every
verdict of `fw_pins_B.md` holds unchanged for c487, c489 and c4820; the only pin-use difference among the four is c487's
SPIFI re-mux (row A7-B8). Status LIVE unless stated. Identifiers: `c487 / c489` share line numbers unless given;
`c4820` second. Files `s-f/targets/<t>/src/`. PCB = `pcb_faithful/B/decisions/nets.yaml`.

| Ball | Port / GPIO | Firmware (all three; = xr) | Identifiers c487 / c489 ; c4820 | PCB B | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | SFSCLK0 0x19 then 0xF1 (CLKOUT, fast); BASE_OUT = PLL0AUDIO **60 MHz** only while streaming, powered down at boot / stop | `app_init.c:457` / `:434` ; `:480` (0xF1); `clk_setup_sgpio_48mhz` `clocks.c:469` ; `:579` **[W]** (comment "BASE_PERIPH at 48 MHz for SGPIO" `clocks.c:451` ; `:561`) | CAM_MCLK -> U3.12 | AGREE | `CAM_MCLK` | xr's verdict |
| F5 | P2_2 / GPIO5[2] | model 297: SFS 0x14, output; LOW at boot / stop (reset held), HIGH while streaming | `app_init.c:413` / `:390` ; `:436`; `gpio_display_enable_set` (image name `gpio_1000569C`) `gpio.c:286` ; `:273` **[W]** (comment "display enable ... 603/714 -> P1_2, 297 -> P5_2" one line above) | CAM_ARESET_N -> U3.7 + K4 | NAME | `CAM_ARESET_N` | callers: app_init, capture_engine_stop, device.c `:101/113/137` (same in all three) |
| K4 | P1_6 / GPIO1[9] | 0x59 CTIN_5 + pull-down during capture, 0x50 idle | `capture_engine_target.c:1049` / `:1055` ; `:795`; idle `capture_sct_pins_idle` `:276` | CAM_ARESET_N | AGREE | `CAM_ARESET_N` | |
| A10 | P2_13 / GPIO1[13] | app: 0x41 CTIN_4 + pull-up (input only), 0x50 idle; bootloader (c4820's = xr's): GPIO1[13] output LOW | `capture_engine_target.c:1048` / `:1054` ; `:794` | CAM_SCT_NSS -> U3.8 + J2 + J4 | **CONFLICT (direction)** as fwB | `CAM_SCT_NSS` | the app only reads land 8; the bootloader drives it low (section 5); the die-symbol part is covered by the user's SPI-master decision |
| J2, J4 | P1_4, P1_5 | 0x50 GPIO input, never read | `app_init.c:428-430` / `:405-407` ; `:451-453` | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | |
| K2 | P1_1 (BOOT0) | 0x05 SSP0_MISO = the slave's output during capture; 0x40 idle | `capture_engine_target.c:1236` / `:1245` ; `:988`; `capture_ssp_pins_idle` `:259` | CAM_MISO -> U3.9 | AGREE (net) | `CAM_MISO` | die symbol type: the user's SPI-master change |
| K1 | P1_2 (BOOT1) | 0x45 SSP0_MOSI input (pixel data) | `:1237` / `:1246` ; `:989` | CAM_MOSI -> U3.10 | AGREE (net) | `CAM_MOSI` | as K2 |
| A8 | P3_0 | 0x44 SSP0_SCK input + pull-up | `:1239` / `:1248` ; `:991`; idle `:267` | CAM_SCLK -> U3.11 + J1 | AGREE (net) | `CAM_SCLK` | as K2 |
| J1 | P1_3 | 0x50 parked | `app_init.c:426` / `:403` ; `:449` | CAM_SCLK | AGREE (passive) | `CAM_SCLK` | |
| B10 | P2_9 (BOOT3) | 0x11 CTOUT_3 output (the SCT-made select), 0x50 idle | `capture_engine_target.c:1050` / `:1056` ; `:796`; comment "three SCT capture inputs" `:1047` / `:1053` ; `:793` and `:270` **[W]** (P2_9 is an output) | Net-(U2G-P1_0) = B10 + H1 | NAME | **`SSP0_SSEL`** (the user's decision) | |
| H1 | P1_0 | 0x45 SSP0_SSEL input, 0x40 idle | `:1238` / `:1247` ; `:990` | Net-(U2G-P1_0) | NAME | `SSP0_SSEL` | |
| A7, E7, D7, C7, B7, B8 | P3_3, P3_8, P3_7, P3_6, P3_5, P3_4 | **c487 only**: the application re-muxes all six to SPIFI at the top of app_init (0xD3 each, P3_4 three times, then P3_8 = 0x13), then `spifi_setup()`; c489 / c4820 (as xr) leave the bootloader's set-up | c487 `app_init.c:262-277` (image 0x10004984-0x100049B2) | SPIFI_SCK / CS / MOSI / MISO / SIO2 / SIO3 -> U5 | AGREE | `SPIFI_*` | the only pin difference vs xr; same functions as the bootloader; P3_4 (SIO3) ends at 0xD3 (slow edge) instead of the bootloader's 0xF3 (fast): harmless |
| E1, E2, E3 | USB0_DP / DM / VBUS | ROM USB device stack on USB0 | (no pin code) | USB0_DP / USB0_DM via L3, VBUS | AGREE | as PCB | c487 / c489 also stop the USB controller (USBCMD) in `system_reset`: not a pin |
| F1, F3, D1-D3, F2 | USB0_ID, RREF, analogue supplies | not used / hardware | - | USB0_ID, R22 12k, USB0_VDDA3V3, USB0_VSSA | PCB-ONLY | as PCB | |
| D6, E6 | I2C0_SCL / SDA | SFSI2C0 0x808, 400 kHz, address **0x11** (three `movs #0x11; strb` sites per image, e.g. c487 0x10000B0A, c4820 0x10000B9A) | `i2c_init` `i2c.c:243` / `:239` ; `:239`; `slaveAddr = 17` `i2c.c:172` / `:167` ; `:167` | I2C0_SCL / SDA -> U6, R11 / R10 2k2 | AGREE | `I2C0_SCL` / `I2C0_SDA` | probe at every boot (app_init), as xr |
| G4 | P1_7 / GPIO1[0] | MFi reset pulse: 0x10 output, 1 / 0 / 1, then (i2c_deinit) 0x00 input + pull-up; also revision bit 0 | `sensor_reset_pulse` (inlined) `i2c.c:84` / `:86` ; `:86` **[W]**; `i2c_deinit` `i2c.c:115` / `:110` ; `:110` | no net | CODE-ONLY | (`CP_RST` is C's ball) | |
| G1 | P0_1 | never touched | - | CP_RST -> U6.7 | **CONFLICT (function, low impact)** as fwB | `CP_RST` | U6 RST sits on P0_1's reset pull-up; the warm reset goes to G4 |
| D8, D9 | P2_3, P2_4 | direct shutter pair, SFS `(clamp.high << 8) \| 0x14` | `sensor_gpio_control` `gpio.c:417` ; `:406` **[M]**; "two coils" `gpio.c:405` ; `:394`, `include/sequencer.h:428`, `:449` **[W]** | FLAG+ / FLAG- (TH2 / TH1) | AGREE | `FLAG+` / `FLAG-` | |
| H10, D10 | P1_17, P2_5 | 100R pair, same level as D8 / D9 | as D8 | Net-(U2F-P1_17) -R8-, Net-(U2F-P2_5) -R9- | AGREE | `P1_17` / `P2_5` (stubs) | |
| K7 | P1_12 / GPIO1[5] | buck MODE: 0x10 output, HIGH from app_init's `apply_power_mode(1)` (before the strap read), LOW in Sleep / Sleep_Apple / ResponsiveSleep / Run, unchanged in AppleCert | `gpio_p1_10_set` `gpio.c:245` ; `:232` **[W]** (name and head comment "P1_10"; inner comment "against 0xA8 / 0x08 / 0x400F4023 here" `gpio.c:251-254` ; `:238-241` is wrong for these images too: they write P1_12); callers `power_mode_body.inc:147, 194` ; `:123, 154`; image c487 0x10000A4A, c489 0x10000A46, c4820 0x100009E0 | BUCK_MODE -> U4.2, R1 237k | NAME | `BUCK_MODE` | right ball on B |
| H6 | P1_10 / GPIO1[3] | revision bit 3 only (0x40 read, then 0x10); never an output | `app_init.c:385, 402` / `:361, 378` ; `:408, 425` | GND | AGREE | `GND` | |
| K6 | CLK2 | SFSCLK2 = 0x19 (CLKOUT), never changed: BASE_OUT (60 MHz) into the GND tie while streaming | `app_init.c:440` / `:417` ; `:463` (image c487 0x10004CFE, c489 0x10004CAE, c4820 0x10005272) | GND | **CONFLICT (level)** as fwB | `GND` | the user: the tie is the original design (noted) |
| G6, H4 | P3_2, PF_4 | 0x1C / 0x19 parks | `app_init.c:433, 437` / `:410, 414` ; `:456, 460` | no net | CODE-ONLY | - | harmless |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 parks | `app_init.c:435-441` | not bonded | CONST-ONLY | - | |
| F8 | P6_9 | model strap (0x40, read) | section 1 | no net | AGREE | - | 297 |
| H5, J5 | P1_8, P1_9 | revision bits 1 / 2 (read 1); P1_9 = sensor reset only on 603 (OTHER-MODEL) | section 1 | no net | AGREE (strap open = 1) | - | |
| C9, G5, E8 | P6_11, P6_1, P2_10 | 603 only (revision; FPA_EN high) | section 1 | no net | OTHER-MODEL | - | |
| H2, C4, G3, H3, B6, A6 | debug | not touched | - | J1 field, R3 | PCB-ONLY | as PCB | |
| B1, C1 | XTAL | `OscRateIn` 24 MHz (`APP_OSC_RATE_IN` c487 `app_init.c:250`) | | X1 24 MHz | AGREE | `XTAL1` / `XTAL2` | |
| A1-A3, B3, A4, A5, B5, C5, C6, C10 | ADC, RTC, BOOT2, ISP | not used | - | ties | AGREE | - | |

**B counts (per ball, = fwB's)**: AGREE 34, NAME 4 (K7, F5, B10, H1), CONFLICT 6 as fwB counted them (K6, A10, G1 + the
die-symbol types of K2 / K1 / A8, which the user's SPI-master symbol change settles), CODE-ONLY 3 (G4, G6, H4),
PCB-ONLY 12, OTHER-MODEL 3, CONST-ONLY 4. No new conflict on B.

## 5. Bootloader

- **c4820**: `base/compact_8hz_4_8_1_20/bootloader_to_be_reconstructed.bin` (65,536 B, the first 64 KB of the 4.8.1.20
  dump) has the same md5 as `compact_xr_8hz_4_8_2_1/base/compact_xr_8hz_4_8_2_1/bootloader_to_be_reconstructed.bin`
  (24b2f534...; the repo says the same: `EMULATOR_CORPUS.md` 46.1, "byte-identical to the Compact 4.8.2.1 and Compact
  XR 4.8.2.1 dumps'", body `compact_xr_bootloader`). So fwB 3.1 / rv1 item 2 apply word for word: `board_init_xr`
  (`s-f/targets/compact_xr_bootloader/src/boot_main.c:251-279`) sets P1_1 = 0x45, P1_2 = 0x05, P3_0 = 0x04, P1_4 =
  0x40, **P2_13 = GPIO1[13] output, latch 0 = LOW** (B: A10 / CAM_SCT_NSS, die land 8, with the die out of reset on
  pull-ups), writes the latches of GPIO1[2] (0) and GPIO0[14] (1) without their DIR bits (no drive), and the SPIFI pins
  P3_3-P3_8 (`boot_main.c:319-324`). On B: the same verdicts as fwB (SPIFI AGREE; A10 the CONFLICT already counted).
  The low drive lasts into c4820's application until `capture_sct_pins_idle` in app_init (c4820 `app_init.c:485`).
- **c487, c489**: no bootloader on disk (image-only targets). The units shipped with them are not dumped; the repo
  runs them on the 4.8.2.1 Compact donor's 2018 bootloader (the same body). Nothing to add.
- This bootloader is a Compact (B) bootloader; on A the Mosaic bootloaders run (fwA1, fwA3).

## 6. The other boards: A (Mosaic), C (Compact_Pro), D (Nano)

### 6.1 A (Mosaic): runs, as model 603 (LIVE through the strap logic)

The images take the 603 arm on A (section 1.2). Their whole pin code equals m3824's (fwA3 0.3 said so for c489 / c4820
from its control scan; the register table here, `work/fw_pins/r2e/cmp_table.txt`, adds c487 and confirms it): the
same SCU / GPIO / SSP0 / SCT / GIMA / I2C0 writes with the same values, except
- the SCT match 1 / match-reload 1 value: 0x3A (58 clocks) in c487 / c489 / c4820 / xr against 0x50 (80) in m3824
  (capture timing of the select window, not a pin);
- c487's SPIFI re-mux (A7-B8, AGREE on A too: A's U5 W25Q32JV on the same six balls).

So on **A + S206_full** every verdict of fwA3's 3.8.1.24 column holds (fwA3 section 7: AGREE 24, NAME 7, **CONFLICT 3**,
CODE-ONLY 5, PCB-ONLY 24):
1. **K7 / H6, buck MODE**: the images drive P1_12 (K7 = A's `FRAME`, J3.19) as the TPS62590 MODE output (HIGH at
   boot, LOW in the run / sleep modes) and never drive P1_10 (H6 = A's `BUCK_MODE`): A's buck stays at P1_10's reset
   pull-up against R1 237k (forced PWM). With S206_full / S206_half FRAME is open at the sensor, so the K7 drive is
   harmless on the wire; with a 304 board it would meet the die's FRAME output (a pairing these 206-only images cannot
   image anyway).
2. **K6, CLK2 = CLKOUT** into A's GND tie, 60 MHz while streaming (the user: the tie is the original design).
The rest agrees: J5 / K4 ARESET_N (P1_9 output by model 603, K4 = CTIN_5), E8 FPA_EN driven HIGH once (`app_init.c:418-420`
c487), the SPI group K1 / K2 / A8 / A10 / H1 / B10 as on B (the 206 die on S206_full through R3 100R), the shutter, and
the MFi probe into A's open I2C0 pads (CODE-ONLY; the USB personality falls back to plain USB).

On **A + S206_half** the pins are the same; the die runs from the sensor board's own X1 (16 MHz, R1 DNP: K3's 60 MHz
MCLK ends at the unfitted R1), so the 1-in-4 publishing gives about 2 FPS (fwA3 0.3). These images have no flash driver
and never drive the half board's flash select (A10 is only an SCT input; the OR gate's other input, ARESET_N, is high
while streaming).

### 6.2 C (Compact_Pro) and D (Nano): not supported (strap misread as 297, 304 die)

C and D read P6_9 high, so the images treat them as a B (model 297), and their 304 die on the parallel bus cannot be
read by this SSP-slave capture (no SGPIO / PIN_INT code). These are not these images' boards; the list below is a
what-if for the case someone flashes a 4.8.1.x image onto C or D (status OTHER-board, **not counted as conflicts**):

| Ball | What the 297 arm does | C's copper | D's copper | Effect if run there |
|---|---|---|---|---|
| F5 (P2_2) | GPIO5[2] output, LOW idle / HIGH while streaming | Net-(U2E-P2_2) -L5- CAM_DATA6 (die output) | -L5- DATA6 -> J3.3 -> die | drives the 304 die's DATA6 line (through the L5 array) |
| K7 (P1_12) | buck MODE output (HIGH at boot, LOW later) | CAM_FRAME (die output, + J4, J7) | FRAME (J3.19) | drives the die's FRAME output |
| H6 (P1_10) | revision bit 3, then 0x10 (no pull) | BUCK_MODE, R1 100k to GND | BUCK_MODE, R1 237k | MODE held low by R1: power-save only, never forced PWM |
| J5 (P1_9) / K4 (P1_6) | revision bit 2, then 0x10 (float); K4 0x50 idle, 0x59 (pull-down) in capture | CAM_ARESET_N | ARESET_N (J3.10) | the die's reset is never driven (C's / D's own firmwares drive J5) |
| G4 (P1_7) | MFi reset pulse | **CP_RST** (C's real MFi reset) | no net | on C the pulse reaches U6: right |
| D6 / E6 | I2C0 at 0x11 | MFI337S3959 at 0x11 | MFI343S00176 at **0x10** (fwD) | C answers; D does not ACK, so plain USB personality |
| K6 (CLK2) | CLKOUT into the tie | GND | GND | the same as on B (C's / D's own firmwares never select CLKOUT on K6, rv1 item 1) |
| K1, K2, A8, J1, A10, J2 | the SSP0 slave / SCT pins | no net | -> J3 -> S304_full_27's P3, nothing behind | idle |
| B10 / H1 | CTOUT_3 -> SSP0_SSEL | open (no link on C) | the link | - |

So the strap check gives the honest answer only for B and A: **these three firmwares run on B (Compact) and, through
the 603 arm, on A (Mosaic) with a 206 sensor board; not on C or D.**

### 6.3 Identifiers per function (rows of `fw_pins_names.md`), all three images

Paths `s-f/targets/<t>/src/`; "c487 / c489 ; c4820" line numbers. **[W]** wrong about the hardware, **[M]** misleading,
as in `fw_pins_names.md` section 8. "dead" = in the source tree but not in the image (no ledger row, no code). Every
identifier and comment is the xr one carried over (the same W / M entries), so the rename list only gains these three
targets per row.

| Row | Identifiers (status LIVE unless stated) |
|---|---|
| F1 MCLK | SFSCLK0 = 0xF1 inline in `app_init` `app_init.c:457` / `:434` ; `:480` (comment "sgpio_clock_enable's XR shape, inlined" one line above **[M]**); `clk_setup_sgpio_48mhz` `clocks.c:469` / `:469` ; `:579` **[W]** (60 MHz, no SGPIO), comment "bring up BASE_PERIPH at 48 MHz for SGPIO" `clocks.c:451` ; `:561` **[W]**; stop inline in `capture_engine_stop` `capture_engine_target.c:297` (comment "sgpio_clock_reenable inlined" `:291`); `cgu_base_enable` `clock_18xx_43xx.c:213` (all three) **[W12]**; `gpio.c` `sgpio_clock_enable` `:264` ; `:251` and `sgpio_clock_reenable` `:338` ; `:325` dead |
| F2 ARESET_N | `gpio_display_enable_set` `gpio.c:286` ; `:273` (image symbol `gpio_1000569C`) **[W]**, its comment "display enable (active-low) ... 603/714 -> P1_2, 297 -> P5_2" `gpio.c:284-285` ; `:271-272` **[W]** (W4); inline per model `app_init.c:413 / 416` (c487), `:390 / 393` (c489), `:436 / 439` (c4820); K4 CTIN_5 `capture_engine_target.c:1049` / `:1055` ; `:795`; release at stream start `device_capture_start` `device.c:171` (c487, c489), `capture_run_target.c:326` (c4820); `scu_display_pins_init` `gpio.c:484` ; `:473` dead |
| F3 FPA_EN | 603 only, inline `app_init.c:418-420` / `:395-397` ; `:441-443`; `gpio_power_reset_set` `gpio.c:317` ; `:304` dead (comment "P0_14" **[W]** W4) |
| F4 SCT_NSS | CTIN_4 `capture_engine_target.c:1048` / `:1054` ; `:794`; J2 / J4 parked `app_init.c:428-430` / `:405-407` ; `:451-453`; c4820 `xflash.c:170-195` (`xflash_set_cs` etc.) dead |
| F5-F7 MOSI / MISO / SCLK | SSP0 slave `capture_engine_start` `capture_engine_target.c:1236-1239` / `:1245-1248` ; `:988-991`; idle `capture_ssp_pins_idle` `:259-267` (all three) |
| F8-F11 parallel bus | none in the images (`gpio.c` `sgpio_pin_setup` `:681` ; `:667`, `sgpio_display_init` `:579` ; `:568` **[M]**, `sgpio_pin_config` `:528` ; `:517` dead) |
| F12, F13 shutter | `sensor_gpio_control` `gpio.c:417` ; `:406` **[M]**; "two coils of a two-phase actuator" `gpio.c:405` ; `:394` and `include/sequencer.h:428` **[W]**, `SHUTTER_COAST` "both coils released" `include/sequencer.h:449` **[W]**; `fsm_sensor_clamp_t.low` / `.high` `include/fsm.h:8-9`, `mode_a` `:15` **[M]** |
| F14 BUCK_MODE | `gpio_p1_10_set` `gpio.c:245` ; `:232` **[W]** (drives P1_12; head comment "drive P1_10" `:241` ; `:229`; inner comment "against 0xA8 / 0x08 / 0x400F4023 here" `:251-254` ; `:238-241` **[W]**: these images write 0xB0 / 0x20 / 0x400F4025 too) |
| F15 I2C0 | `i2c_init` `i2c.c:243` / `:239` ; `:239`, `i2c_deinit` `:115` / `:110` ; `:110`, `slaveAddr = 17` `:172` / `:167` ; `:167`; "Apple MFI APN337S3959" `i2c.c:1-2` **[M]** (M9) |
| F16 CP_RST | `sensor_reset_pulse` `i2c.c:84` / `:86` ; `:86` (inlined in `i2c_init`) **[W]**; P1_7 = G4 (B: open; C's ball) |
| F17 SPIFI | c487 only: `app_init.c:262-277` (P3_3-P3_8) + `spifi_setup()`; c489 `spifi_session_open()` `app_init.c:266`, c4820 `spifi_init()` `app_init.c:335`: no pin code; c4820's bootloader `compact_xr_bootloader/src/boot_main.c:319-324` |
| F18 sensor-board flash | none (c4820 `xflash.c` dead) |
| F19-F21 USB0 | ROM stack; ID never read |
| F22 model straps | P6_9 only, inline `app_init.c:351-356` / `:327-332` ; `:374-379` (no `peripherals_init`; `periph_init.c` `strap_hi` / `strap_lo` dead) |
| F23 revision straps | inline `app_init.c:363-403` / `:339-379` ; `:386-426` (603: P6_11, P6_1; 297: P1_7..P1_10); reported only |
| F24 B10-H1 link | SCT CTOUT_3 -> SSP0_SSEL: `capture_engine_target.c:1050` + `:1238` / `:1056` + `:1247` ; `:796` + `:990`; comments "P2_13, P1_6 and P2_9 are the SCT capture inputs" `capture_engine_target.c:14`, `:270`, `:1047` / `:1053` ; `:793` **[W]** (W7) |
| F25 boot pins | none |
| F26 crystal | `APP_OSC_RATE_IN` 24 MHz `app_init.c:250` / `:251`; c4820 `OscRateIn` `clocks.c:245` |
| F27 debug, F28 LEDs / buttons | none |
| (W8) | `scu_config_pin_group` `clocks.c:332` ; `:442`, `scu_pin_apply` (c4820 `clocks.c:342`): CCU clock branches, no pins **[W]** |
| (M8) | `device_set_streaming_off` `device.c:126` (all three): dead in these images |

### 6.4 Target folder names

Right as they are: `compact_8hz_4_8_1_7`, `compact_8hz_4_8_1_9`, `compact_8hz_4_8_1_20`. Family Compact (the banks'
build target `32K_43X0_COMPACT-8HZ`, platform "32k Compact", the B model code 297 first), 8 Hz (the footer; c4820
measured 8.065 Hz in the repo's emulator, `EMULATOR_CORPUS.md` 46.2: one frame per four 206-die captures at 60 MHz
MCLK), versions from the footers / dump (04 08 01 07, 04 08 01 09, 4.8.1.20). Unlike m3824 (`compact_8hz_3_8_1_24`,
a Mosaic "Starter Kit" build, W10) these are genuine Compact builds.

## 7. Batch table

| Firmware | Board(s) by its straps | Sensor | Baseline | Pin-use differences vs baseline | Conflicts (LIVE) |
|---|---|---|---|---|---|
| 4.8.1.7 (`compact_8hz_4_8_1_7`) | **B** (297, rev 7); also **A** (603, rev 0) with S206_full / S206_half; C / D misread as 297 and cannot image | 206 x 156 die, SSP0 14-bit slave + SCT, MCLK 60 MHz | xr 4.8.2.1 on B (A: m3824 on A) | app_init re-muxes SPIFI P3_3-P3_8 itself (AGREE); else none. vs m3824: SCT match 1 0x3A vs 0x50 (timing) | B: K6, A10, G1 (as fwB). A: K7 / H6, K6 (as fwA3) |
| 4.8.1.9 (`compact_8hz_4_8_1_9`) | the same | the same | the same | none | the same |
| 4.8.1.20 (`compact_8hz_4_8_1_20`) + its dump's bootloader | the same | the same | the same; bootloader = xr's (md5) | none (its `src/xflash.c` is dead donor code) | the same |

## Where I am

Done (2026-12-10): sections 0-7 and the Summary. Nothing open. Scratch in `pcb_faithful/work/fw_pins/r2e/`: `trk.py`
(per-slot capstone sweep with resync and constant tracking; outputs `trk_<target>.txt`, `trk_xr.txt`), `xr_layout.py`
(xr's functions.csv in layout format), `cmp.py` -> `cmp_table.txt` (register x image), `cmpf.py` (function compare),
`lits.py` (pin-block literal census), `balls.py` -> `balls.txt` (the touched balls on A-D), `app_init_<target>.dis`.
