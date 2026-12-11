# Firmware vs PCB pin check, round 2: Compact PRO 9 Hz 4.9.1.15 / 4.9.2.0 and Nano 200 (agent r2g, 2026-12-10)

Scope: five firmware targets in `s-f/targets/` (branch 4.218.1.15):
- `compact_pro_9hz_4_9_1_15`, `compact_pro_9hz_4_9_2_0` and `compact_pro_bootloader` (the 9 Hz twin of
  `compact_pro_ff_bootloader`); baseline 4.18.2.0 on C (Compact_Pro), `fw_pins_C.md`;
- `nano_200_32hz_42_32_3_10` and `nano200_bootloader`; baseline Nano 300 44.27.3.10 on D (Nano), `fw_pins_D.md`.

For each: which board (A (Mosaic), B (Compact), C (Compact_Pro), D (Nano)) and which sensor / sensor board it runs on,
the strap logic for every board, every pin-use difference against the baseline with its verdict against the PCB,
the identifiers per function F1-F28 of `fw_pins_names.md`, and whether the target folder name is right.
Briefs: `pcb_faithful/work/fw_pins/BRIEF.md`, `BRIEF_others.md`. Read-only on both repositories; scratch in
`pcb_faithful/work/fw_pins/r2g/`.

## Batch table

| firmware | board | sensor | baseline | differences in pin use | conflicts |
|---|---|---|---|---|---|
| Compact PRO 4.9.1.15 (`compact_pro_9hz_4_9_1_15`) | C (Compact_Pro): model 714 rev 0 | 23-land 304 die on C, SGPIO bus, MCLK as 4.18.2.0 | 4.18.2.0 (`fw_pins_C.md`) | **none** (RAM / frame-program only; `app_init`'s model dispatch returns FSM state 1 for a 714 and sets MFi-idle on 297 too: no pin) | 0 |
| Compact PRO 4.9.2.0 (`compact_pro_9hz_4_9_2_0`) | C: 714 rev 0 | as 4.9.1.15 | 4.18.2.0 | **none** | 0 |
| `compact_pro_bootloader` | C (the bootloader of BOTH 9 Hz apps, no other dump) | - | `compact_pro_ff_bootloader` | none: identical code, 37 data bytes differ; six SPIFI pins only | 0 |
| Nano 200 42.32.3.10 (`nano_200_32hz_42_32_3_10`) | **D (Nano)**; model hard-coded 603, rev 0 from P6_1 / P6_11 | **18-land 206 die over SPI (die = master, SSP0 slave + SCT select): a 206 sensor board without LDO, not one of our five** | Nano 300 (`fw_pins_D.md`) for the board; Mosaic 3.8.1.24 (`fw_pins_A3.md`) / XR 4.8.2.1 (`fw_pins_B.md`) for the pin code | capture bus SGPIO -> SSP0 + SCT on D's SPI lines and the B10-H1 link (K4 now an SCT input on ARESET_N); buck MODE moved H6 -> K7; CLK2 set to CLKOUT; straps reduced (no model read); MCLK rate word 60 MHz | 3, all known 32K-family traits: K7 / H6 (buck MODE on B's ball; harmless with a 206 board), K6 (CLKOUT into the GND tie) |
| `nano200_bootloader` | D | - | `nano_300_bootloader` | none: identical code, 39 data bytes differ; six SPIFI pins only | 0 |

## Summary

- **Compact PRO 9 Hz 4.9.1.15 and 4.9.2.0 run on C and use C's pins exactly as 4.18.2.0 does.** Every pin-related
  register is written with the same values from the same functions; the pin functions' instruction streams are
  identical or differ only in RAM bookkeeping. The 9 Hz is the frame program (every other frame discarded), not a pin
  or MCLK change. `fw_pins_C.md` therefore holds unchanged for both: AGREE 32, NAME 7, CONFLICT 0, CODE-ONLY 4, PCB-ONLY
  20. Straps: the same rule (A 603 rev 0, B 297 rev 7, C 714 rev 0, D 714 rev 4). `compact_pro_bootloader` belongs to
  both 9 Hz apps (their dumps' first 64 KiB) and is 4.18.2.0's bootloader code with other keys.
- **Nano 200 runs on D (Nano) with a 206-die sensor board that is not one of ours.** Evidence: "Seek Nano 200" /
  `SeekNano` / `pir206.3` / build target "32K_4320_NUGGET-32HZ"; the Nano 300 bootloader's code; the MFi chip at 0x10
  (D's MFI343); it uses exactly D's J3 SPI lines and B10-H1 link, which Nano 300 leaves idle; and it drops the P6_9
  model read (which would call D a 297) for a fixed 603 = the A / D pin arms. Our S206_full / S206_half would stay
  unpowered on D (their LDO enable FPA_EN is J3.14, which D leaves open), and S304_full_27 has the wrong die and bus.
- **Nano 200 on D: 63 balls: AGREE 23, NAME 8, CONFLICT 3, CODE-ONLY 4, PCB-ONLY 25.** Conflicts (all LIVE, all known
  from the 32K firmwares on A / B, none damaging):
  1. K7 (P1_12, D's FRAME): driven as the buck MODE output (B's wiring); harmless with a 206 board (FRAME open there).
  2. H6 (P1_10, D's BUCK_MODE): never driven, so U4 stays in power-save mode through R1. [Corrected 2026-12-11, review rsn1 / rv2 item 1: H6's reset pull-up wins over R1, so MODE is high = forced PWM, not power save.]
  3. K6 (CLK2): set to CLKOUT (the 60 MHz MCLK while capturing) into D's GND tie (the user: the original design).
- **What Nano 200 tells about D's PCB:** the B10-H1 link is the SCT-made SSP0 slave select (CTOUT_3 on P2_9 ->
  SSP0_SSEL on P1_0), LIVE on D for the first time: this supports the name **`SSP0_SSEL`** for D's link (open choice
  O3). K4 (P1_6) joined to ARESET_N is the SCT's CTIN_5, which deselects the sensor while its reset is held low: the
  reason for the K4-J5 join. The four SPI nets (`SCT_NSS`, `SCLK`, `MOSI`, `MISO`) keep their names (the die is the
  master).
- **Names:** no PCB rename beyond `SSP0_SSEL`. New firmware-side wrong / misleading items for `fw_pins_names.md`
  (section 7): n200's "SCT drives the shutter/LED" and "SSP0 master mode" comments, its "48 MHz for SGPIO" (60 MHz, no
  SGPIO), `display_pins_enable`, `sgpio_enable_pins_idle`, `sct_pwm_config`, the gpio_p1_10_set head comment (drives
  P1_12), and a W13-like DIR slip on P3_2 (harmless). The n200 target `README.md` describes the Nano 300 image.
- **Folder names:** the three application folders are right (9 Hz / 32 Hz confirmed by the build-target names);
  `compact_pro_bootloader` is ambiguous (`compact_pro_9hz_bootloader` would say which), `nano200_bootloader` is spelled
  unlike `nano_300_bootloader`.

**Questions for the user**

- **Q1.** Do you have (or know of) the Nano 200's sensor board? From the firmware it must be a 206 counterpart of
  S304_full_27: an 18-land 206 die on the SPI pins, powered from J3.4 (+2V8) without an LDO, P3.12 unused. None of our
  five fits: S206_full / S206_half need FPA_EN on J3.14 to switch their LDO on, and D leaves J3.14 open.
- **Q2.** Should the schematic note on D's B10-H1 link say that Nano 200 uses it as the SSP0 slave select (and K4 as
  the SCT's view of ARESET_N), so the `SSP0_SSEL` choice (O3) is settled for D as well?
- (As fwD Q1, unchanged: Nano 200 reports `i2c_present` only for a CP 2.0C id; D carries an MFI343.)

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: sources, image identity, how the diff was done | done |
| 1 | compact_pro_bootloader: which apps it belongs to, pin use | done |
| 2 | 4.9.1.15: board / sensor, straps per board, diff vs 4.18.2.0 | done |
| 3 | 4.9.2.0: board / sensor, straps per board, diff vs 4.18.2.0 / 4.9.1.15 | done |
| 4 | nano200_bootloader: pin use, diff vs nano_300_bootloader | done |
| 5 | Nano 200 42.32.3.10: board / sensor (D? which sensor board?), straps per board, diff vs Nano 300 | done |
| 6 | Devices (flash, I2C address, crystal, sensor) | done |
| 7 | Identifiers per function F1-F28, misleading names | done |
| 8 | Target folder names | done |
| - | Batch table, Summary, questions | done |

## 0. Method (done)

**Images (the truth).** Each application image is `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` (the
decrypted SRAM image the IDA listing `firmware_to_be_reconstructed.asm` beside it shows); the bootloader is the first
64 KiB of the same folder's `firmware_to_be_reconstructed_full_flash.bin` (and `bootloader_to_be_reconstructed.bin`
where present). Identity strings read from the images (scratch `r2g/strs.py`):

| target | product string | version | iAP protocol | build date | image |
|---|---|---|---|---|---|
| `compact_pro_9hz_4_9_1_15` | "Thermal Camera" (no "CompactPRO" string in this build) | 4.9.1.15 | `com.thermal.pir324.1` | Mar 14 2019 | 54,840 B: a resident prefix at 0x10000000 + a payload stored at file 0x4184 and run at 0x10080628 (target `README.md`) |
| `compact_pro_9hz_4_9_2_0` | "CompactPRO" | 4.9.2.0 | `com.thermal.pir324.1` | Feb 13 2020 | 44,760 B flat |
| baseline `compact_pro_ff_18hz_4_18_2_0` | "CompactPRO" | 4.18.2.0 | `com.thermal.pir324.1` | Feb 13 2020 | 44,808 B flat |
| `nano_200_32hz_42_32_3_10` | "Seek Nano 200", `com.thermal.SeekNano`; also the string "32k Starter Kit" | 42.32.3.10 | `com.thermal.pir206.3` | Nov 20 2024 | 43,336 B flat |
| baseline `nano_300_27hz_44_27_3_10` | "Seek Nano 300", `com.thermal.SeekNano` | 44.27.3.10 | `com.thermal.pir324.3` | Nov 21 2024 | 44,776 B flat |
| (for comparison) `compact_xr_8hz_4_8_2_1` | "Compact", "<32k Compact" | 4.8.2.1 | `com.thermal.pir206.1` | Feb 26 2020 | - |

`pir324` = the 320 x 240 (304) die, `pir206` = the 206 x 156 (206) die; `.1` = the Compact family, `.3` = the Nano
family. The bootloaders say "80K" (320 x 240 ~ 77k pixels) or "32K" (206 x 156 ~ 32k pixels) in their build names.

**How the pins were diffed (scratch `pcb_faithful/work/fw_pins/r2g/`).**
- `scan.py`: capstone Thumb disassembly of every function of an image (function lists: the targets'
  `targets/<x>/functions.csv`; for 4.18.2.0 the completed revision's `docs/image_map.csv` in the 4.9.1.15 folder),
  plus a linear sweep of every byte range no listed function covers (`--gaps`; 4.9.1.15 has two such ranges,
  0x10085114 = `sgpio_line_out` and 0x10086786 = TIMER1 / TIMER2 handlers, left as raw code by IDA), with constant
  tracking of base registers; it lists every SCU / GPIO / PIN_INT / SGPIO / SSP / SCT / GIMA / I2C0 / USB0 / CREG /
  CGU access with the value stored. `--litcheck` lists every aligned word in the image that points into a peripheral
  and that no scanned instruction loads: in all five images only the CGU / CCU clock tables and float constants
  (0x40000000 = 2.0f) remain, so no pin-touching code was missed. Outputs `mmio_<img>.txt`.
- `cmpsets.py`: the set of (register, value) per image and per function; `cmp_all.txt`, `cmp_pro_f.txt`.
- `cmpfuncs.py`: the normalised instruction stream of every pin-touching function, image against image
  (`dump_<img>.txt`); a "DIFF" was then read by hand.
- The scanner is linear (it does not follow branches), so a few stores after a branch show as unresolved; every
  pin function of Nano 200, which differs from its baseline, was therefore read by hand in the dump
  (`dump_n200_all.txt`) and in the IDA listing.
- PCB side: `<board>/decisions/nets.yaml` dumped per ball for A-D and the J3 pins of A vs D (`nets.py`,
  `nets_abcd.txt`), the sensor boards' P3 nets, `schematic_common/pairs/*.yaml`.

## 1. `compact_pro_bootloader`: which applications it belongs to, pin use (done)

- **It is the bootloader of 4.9.1.15 AND 4.9.2.0, and of no other dump on disk.** The first 64 KiB of both
  targets' 4 MB flash dumps hash to sha256 `56a8402e...95e01865`, which is the target's ground truth
  (`s-f/targets/compact_pro_bootloader/README.md`; its `base` link points into `compact_pro_9hz_4_9_1_15/base`). The
  same check on every other full-flash dump in `s-f/targets/` gives other hashes (4.18.2.0 `0f69f912...` =
  `compact_pro_ff_bootloader`; Nano 200 `22600315...`; Nano 300 `b03ed8f6...`; xr and 4.8.1.20 share `5a9b0661...`;
  1.3.0.0, 1.0.3.0 ff, the three Mosaics each their own).
- **Code identical to 4.18.2.0's bootloader.** Byte diff against `compact_pro_ff_bootloader`'s image (scratch
  `bldiff.py`): 37 bytes in 5 runs, all data: the build id byte twice (0x1C05, 0x3FCD), two `__TIME__` digits
  ("15:56:14" vs "15:56:20", 0x1C1E), a 32-byte key (0x1C2C-0x1C4B) and one stamp byte (0x3FC8). Build name
  "80K_43X0_Bootloader" in both (`s-f/targets/compact_pro_bootloader/inc/target_compact_pro.h:69`).
- **Pin use = baseline (fwC section 0):** only the six SPIFI pins, before `spifi_init()`:
  `s-f/targets/compact_pro_bootloader/src/boot_main.c:344-349` P3_3 `0xD3`, P3_4 `0xF3`, P3_5 / P3_6 / P3_7 `0xD3`,
  P3_8 `0x13`. Linked at 0x14000000 (SPIFI XIP): it assumes the ROM booted it from SPIFI (OTP BOOT_SRC, verified fact
  "boot is from OTP (SPIFI) on all four boards"). No strap read, no GPIO. Verdict on C (and on any of A-D, all wire
  P3_3-P3_8 to U5 the same way): **AGREE** for A7 B8 B7 C7 D7 E7, as in `fw_pins_C.md` section 3.

## 2. Compact PRO 4.9.1.15 (`compact_pro_9hz_4_9_1_15`) (done)

**Board and sensor: C (Compact_Pro), the 23-land 304 die on SGPIO.** The slot header in the flash dump names the build
target "80K_4330_COMPACT-9HZ" (file 0x3FFD0 and 0x7FFD0 of `firmware_to_be_reconstructed_full_flash.bin`; 4.18.2.0's
is "80K_4330_COMPACT-18HZ"); iAP protocol `pir324.1` = 4.18.2.0's; the capture path is the same SGPIO 8-bit bus with
PCLK / FRAME / RW interrupts; MCLK is started by a byte-identical `clk_setup_sgpio_48mhz` (PLL0AUDIO, the same
parameters and rate word 48,000,000; image 0x1008548C). The 9 Hz comes from the frame program, not from a pin or a
clock: the repo's `targets/compact_pro_9hz_4_9_1_15/docs/FRAME_RATE.md` measured 8.86 fps on a Compact PRO and traced
it to row 20 of the frame table (a leading un-armed substep, `src/data_unattributed.c:1535-1542`), the sensor itself
running at the 18 Hz part's 17.68 Hz.

**Straps (every board): the same rule as 4.18.2.0.** `peripherals_init` (image 0x10084998, `src/periph_init.c:45`) has
the same normalised instruction stream as 4.18.2.0's (only the `delay_ticks` veneer name differs). So, from the
verified facts: **A -> 603 rev 0, B -> 297 rev 7, C -> 714 rev 0, D -> 714 rev 4**; all direct ties, read with the
internal pull-up (fwC 1.1, fwD 2.1). On C: model 714 = silk "PN 714" (AGREE), revision 0 vs silk "Rev D" (fwC Q1,
informational only). Boot pins: as fwC 1.2 (OTP SPIFI boot; the bootloader of section 1). No sensor detection.

**One non-pin difference, the model dispatch at the end of `app_init`** (image 0x1008629C-0x100862CC,
`src/app_init.c:254-280`, the C already carries it as the "target revision"):

| model | 4.18.2.0 | 4.9.1.15 |
|---|---|---|
| 603 (A), 368 | USB platform 0xF0, FSM state 1 | same |
| 714 (C, D) | MFi-idle 0xF1, state 4 | MFi-idle 0xF1, **state 1** |
| 297 (B), 0 | no platform set, state 4 | **MFi-idle 0xF1**, state 4 |

No pin is involved (the return value is the next FSM state, `src/isr.c:157`).

**Pin-use diff against 4.18.2.0: none.**
- Every pin-related register the two images write, they write with the same values from the same functions
  (scratch `cmp_pro_f.txt`: the only rows are functions IDA left unnamed in 4.9.1.15, `sgpio_line_out` and the
  TIMER1 / TIMER2 handlers, which the gap sweep found doing the same accesses).
- The pin functions' normalised instruction streams are identical (`gpio_p1_10_set`, `sensor_reset_pulse`,
  `i2c_init`, `i2c_deinit`, `sensor_gpio_control`, `gpio_1000569C` = `gpio_display_enable_set`, `scu_1000574C` =
  `scu_display_pins_init`, `sgpio_clock_enable`, `sgpio_clock_reenable`, `clk_setup_sgpio_48mhz`, `sgpio_pin_config`,
  `device_mode1_enter`, `device_set_streaming_off`, `PIN_INT1_IRQHandler`, `usb_start`, `usb_connect`) or differ only
  in RAM bookkeeping: `PIN_INT0` / `PIN_INT2` / `PIN_INT3_IRQHandler` (line-table bounds), `sgpio_display_init` (line
  buffers in AHB SRAM 0x20000000-0x2000A050), `sgpio_pin_setup` and `sgpio_10005BD0` / `sgpio_stop` (capture-state
  offsets), `set_clock_power_mode` (the vote bookkeeping; the buck MODE calls are the same: P1_10 high in the
  full-speed arm, low in the others: `movs r0,#1` at 0x1008080E and `movs r0,#0` at 0x1008089E / 0x10080954 before the calls at 0x100808A0 / 0x10080956). `device_mode2_enter` (0x1008542C) inlines what
  4.18.2.0 reaches by a tail call: the same `gpio_display_enable_set(1)` (ARESET_N low), `sgpio_clock_reenable` (MCLK
  stopped), `sgpio_stop`.
- Bootloader: section 1 (code identical to 4.18.2.0's).

**Result on C: `fw_pins_C.md` holds unchanged for 4.9.1.15**: AGREE 32, NAME 7, CONFLICT 0, CODE-ONLY 4 (E8 P2_10
LIVE into an open ball, harmless; H1, B10, H5 other-model), PCB-ONLY 20. Every row and its shared name as fwC.

**On the other boards (pins only, if it were flashed there):** A + S304_full / S304_half: model 603 takes the same
arms as 714, so the pin set is Mosaic 4.218.1.15's (fwA2: no conflict; the MFi probe runs into A's open I2C pads). D +
S304_full_27: model 714 = Nano 300's pin set (fwD: no conflict). B: model 297 drives the reset on F5 (P2_2, right on
B) but **drives P1_10 (H6) high into B's GND tie in the full-speed mode** (fwC's cross-board hint) and has no 304 bus:
not a B firmware. Not LIVE on C, so no conflict is counted.

## 3. Compact PRO 4.9.2.0 (`compact_pro_9hz_4_9_2_0`) (done)

**Board and sensor: C, the 304 die on SGPIO** (product "CompactPRO", build target "80K_4330_COMPACT-9HZ", `pir324.1`;
built Feb 13 2020 15:26:01, 27 s before 4.18.2.0 15:26:28: the 9 Hz and 18 Hz twins of one release). It carries the
same bootloader as 4.9.1.15 (section 1).

**Straps: the same as 4.18.2.0** (`peripherals_init` image 0x10004D68 = 4.18.2.0's stream, `src/periph_init.c:45`):
A 603 rev 0, B 297 rev 7, C 714 rev 0, D 714 rev 4. `app_init`'s model dispatch is 4.18.2.0's (714 -> 0xF1, state 4;
image 0x100066F2-0x10006722).

**Pin-use diff against 4.18.2.0: none.** Every pin function has 4.18.2.0's normalised stream; the only differences
are call-veneer names (`j_delay_ticks`, `app_clk_veneer_10000584`), RAM addresses, and literal pools that the
disassembler shows as extra "instructions" after `PIN_INT0` / `PIN_INT1` / `PIN_INT2_IRQHandler` and `IRQ49_Handler`.
`sgpio_line_out`, `sgpio_10005608`, `sgpio_clear_status` and `sgpio_reset_pos6` differ in SGPIO data / status
registers and RAM only (no pin configuration). MCLK set-up identical (rate word 48,000,000). The 9 Hz is again the
frame program (54-byte rows, row 20, `src/tu016_stream_data.c:50-55`, repo `docs/FPS_PATCH_ALL_FIRMWARES.md` 5.12).

**Result on C: `fw_pins_C.md` holds unchanged for 4.9.2.0** (AGREE 32, NAME 7, CONFLICT 0, CODE-ONLY 4, PCB-ONLY
20). Other boards: as for 4.9.1.15.

## 4. `nano200_bootloader`: pin use (done)

- **It belongs to Nano 200 42.32.3.10** (the first 64 KiB of that target's flash dump = sha256 `22600315...b4b33b3` =
  `bootloader_to_be_reconstructed.bin`; `s-f/targets/nano200_bootloader/README.md`).
- **Code identical to `nano_300_bootloader`** (the Nano family's bootloader, not the Compact / Mosaic one): byte diff
  39 bytes in 6 runs, all data: build id byte (0x2F49, 0x3FCD), `__TIME__` digits (0x2F62), a 31-byte key
  (0x2F71-0x2F8F), the stamp byte (0x3FC8), the build name "32K_4320_Bootloader" vs Nano 300's "80K_..." (0x3FD0, the
  pixel class; `s-f/targets/nano200_bootloader/inc/target_nano200.h:20-26`, `:57`) and one footer byte (0x3FF0).
- **Pin use = Nano 300's (fwD section 5):** the six SPIFI pins only,
  `s-f/targets/nano200_bootloader/src/boot_main.c:445-450` (P3_3 `0xD3`, P3_4 `0xF3`, P3_5-P3_7 `0xD3`, P3_8 `0x13`),
  SPIFI XIP boot assumed. On D: **AGREE** for A7 B8 B7 C7 D7 E7. That Nano 200 shares the Nano bootloader's code
  byte for byte is one of the hints that it is a D product (section 5).

## 5. Nano 200 42.32.3.10 (`nano_200_32hz_42_32_3_10`) (done)

The target's C is not yet byte-exact (its `STATE.MD`: 42,237 of 43,336 bytes; its `README.md` still describes the
Nano 300 image), so the image is read directly (scratch `dump_n200_all.txt`); C lines are cited where the C exists
and matches. Image addresses below are runtime = file + 0x10000000.

### 5.1 Which board and which sensor

**Board D (Nano, PCB5070), with a 206-die sensor board that is NOT one of our five.**

The capture path is not Nano 300's: it is the 32K (206 x 156) SPI capture of Compact XR 4.8.2.1 (B) and Mosaic
3.8.1.24 (A + S206_full): the 206 die is the SPI master, the LPC is an SSP0 **slave** (CR1 MS set; 14-bit frames,
CPHA 1, `ssp_capture_init` 0x10004FB0) with DMA, and the SCT makes the SSP0 slave select. No SGPIO, no PIN_INT, no
PINTSEL anywhere in the image. Its pin set (`cmpsets.py`, `cmp_xr_n200.txt`) equals Mosaic 3.8.1.24's (`fw_pins_A3.md`)
except that the model strap read is gone (below) and the 297-only revision reads are gone; the SCT match values (0x14
/ 0x50) are 3.8.1.24's, not XR's (0x3A).

Why D:
1. The product strings: "Seek Nano 200", `com.thermal.SeekNano`, iAP `com.thermal.pir206.3` (`.3` = Nano family, as Nano
   300's `pir324.3`), slot build target "32K_4320_NUGGET-32HZ" (Nano 300: "80K_4320_NUGGET-27HZ").
2. The bootloader is the Nano 300 bootloader's code byte for byte (section 4), not the Compact / Mosaic one.
3. The MFi coprocessor is addressed at 7-bit **0x10** with Nano 300's byte-identical `i2c_xfer` (image 0x10001A0C;
   B / C's firmwares use 0x11): D's MFI343 (fwD 7). After `i2c_init` `app_init` picks MFi-idle 0xF1 if the chip
   answers, else plain USB 0xF0 (image 0x10006042-0x1000604C); A has no MFi chip.
4. D's J3 carries everything this firmware uses and Nano 300 never touches: SCT_NSS (A10 + J2, J3.16), SCLK (A8 + J1,
   J3.20), MOSI (K1, J3.22), MISO (K2 via R2, J3.12) and the B10-H1 link that carries CTOUT_3 -> SSP0_SSEL (section
   5.3). A's and D's J3 differ only at J3.4 (A: VIN_A, D: +2V8) and J3.14 (A: FPA_EN, D: no net) (`nets_abcd.txt`).
5. The model is hard-coded to **603** (section 5.2) instead of XR's / 3.8.1.24's P6_9 read: on D, P6_9 is tied to VDD,
   which that read would have taken for a 297 (B, sensor reset on P2_2). 603 selects the A / D wiring (reset on P1_9).

Why none of our sensor boards: the 206 boards S206_full and S206_half carry their own LP5907 (U2), fed from P3.22
(= J3.4) and enabled by FPA_EN on P3.12 (= J3.14) with R5 22k to GND. On D, J3.14 has no net and E8 (P2_10, which
this firmware still drives high) is a free land, so U2 stays disabled and the die gets no supply. S304_full_27 (D's
pair) has a 304 die on the parallel bus, which this firmware cannot read. So the Nano 200's sensor board must be a 206
counterpart of S304_full_27: an 18-land die on the SPI lines, powered from J3.4 (+2V8) without an LDO, P3.12 unused
(question Q1). For completeness: on A + S206_full this firmware would run as 3.8.1.24 does (fwA3's three conflicts,
no MFi).

### 5.2 Straps (`peripherals_init`, image 0x1000454C, `src/periph_init.c:50-84`)

- **No model strap is read: the model is stored as 603 (0x25B) unconditionally** (image 0x10004564-0x10004568,
  `src/periph_init.c:68`). P6_5 (F9) and P6_4 (F6) are never touched. P6_9 (F8) is set to `0x40` (GPIO input,
  pull-up, DIR3 bit 5 cleared) by `display_pins_enable` (image 0x10004746, `src/gpio.c:550`) but **never read**: a
  leftover of XR's / 3.8.1.24's model read.
- **Revision = 2 bits: bit 1 = P6_1 (G5, GPIO3[0]), bit 0 = P6_11 (C9, GPIO3[7])**, read with the internal pull-up
  (`0x40`), then both parked at `0x10` (no pulls, input buffer off) (image 0x1000456A-0x100045AA,
  `src/periph_init.c:70-83`). The four OTP words are copied as before. The revision is only reported (the record at
  0x1000B374 is read by `cmd_GetFirmwareInfo`, `gpio_1000569C` and `display_pins_enable`, the last two for the model
  only).
- Per board (all direct ties or open with the internal pull-up):

| board | G5 P6_1 | C9 P6_11 | Nano 200 reads | (Nano 300 / Pro rule, for comparison) |
|---|---|---|---|---|
| A (Mosaic) | GND | GND | 603 rev 0 | 603 rev 0 |
| B (Compact) | open | open | 603 **rev 3** (wrong model: B is 297; its reset on F5 / P2_2 would never be driven, P1_9 has no net on B) | 297 rev 7 |
| C (Compact_Pro) | GND | GND | 603 rev 0 | 714 rev 0 |
| D (Nano) | GND | GND | **603 rev 0** | 714 rev 4 |

- On D the forced 603 takes the same pin arms as Nano 300's 714 (sensor reset P1_9, FPA_EN P2_10): the model code
  differs (reported 603, not 714), the pins do not. D's silk "PCB5070 REV8" carries neither number (fwD Q2).
- The model switches still name 297 (P2_2 / GPIO5[2]), 368 (GPIO4[15]) and **715** (0x2CB, not 714) besides 603
  (`gpio_1000569C` image 0x100046E0, `src/gpio.c:579-602`; `display_pins_enable` 297 arm): all UNREACHED.
- Boot pins: as fwD 2.2 (OTP SPIFI boot; the bootloader of section 4). P1_1 / P1_2 / P2_9 are now LIVE as SSP0 MISO /
  MOSI and CTOUT_3, but only after the application has started.
- Sensor detection: none (no id read; the die is only clocked, reset and read over SPI).

### 5.3 Ball table on D (Nano 200 vs Nano 300, verdict on D for Nano 200)

SCU values: `0x40` GPIO input + pull-up, `0x50` GPIO input no pull, `0x10` output, `0x41` / `0x59` FUNC1 input with
pull-up / pull-down, `0x45` FUNC5 input + pull-up, `0x05` FUNC5 (output use), `0x44` FUNC4 input + pull-up, `0x11` FUNC1
output, `0x19` FUNC1 + pull-down, `0x1C` FUNC4 + pull-down. "idle" = `ssp_pins_idle` (0x10004AD4) / `sct_pins_release`
(0x100048EC), called at boot by `sgpio_enable_pins_idle` (0x100046D0) and at every capture stop; "capture" =
`sensor_capture_start` (0x100047B8: `ssp_capture_init` -> `sct_init` -> `sct_pins_config`, then MCLK on, then the
sensor reset released). Far ends: the expected 206 sensor board, wired as S206_full's P3 side (same connector
table).

| ball | port pin | Nano 300 (fwD) | Nano 200: SCU, role, name (image address / C line), status | D net -> far end (206 board) | verdict on D | shared name | note |
|---|---|---|---|---|---|---|---|
| A10 | P2_13 | untouched (PCB-ONLY) | capture `0x41` **SCT CTIN_4** (GIMA CTIN_4_IN = 4), idle `0x50` (`sct_pins_config` 0x100048C8, `src/gpio.c:358`; release `:373`); SCT event 2 = its rising edge sets CTOUT_3. LIVE | `SCT_NSS` J3.16 -> P3.10 -> R3 -> die nSS | AGREE | `SCT_NSS` | the die's select output, watched by the SCT |
| J2 | P1_4 | untouched | `0x50` input, DIR0 bit 11 cleared, never read (`app_init` 0x10005F70, `src/app_init.c:243`). LIVE (park) | `SCT_NSS` | PCB-ONLY (parked) | `SCT_NSS` | second ball, passive |
| A8 | P3_0 | untouched | `0x44` **SSP0_SCK input** + pull-up, idle and capture (0x10004B00, 0x10005042; `src/gpio.c:396`, `:309`). LIVE | `SCLK` J3.20 -> P3.6 -> R3 -> die SCLK | AGREE | `SCLK` | the die clocks the LPC |
| J1 | P1_3 | untouched | `0x50` input, DIR0 bit 10 cleared (0x10005F64, `src/app_init.c:241`). LIVE (park) | `SCLK` | PCB-ONLY (parked) | `SCLK` | |
| K1 | P1_2 (BOOT1) | untouched | idle `0x40`; capture `0x45` **SSP0_MOSI input** (0x10005038, `src/gpio.c:307`; idle `:392`). LIVE | `MOSI` J3.22 -> P3.4 -> R3 -> die MOSI (out) | AGREE | `MOSI` | pixel data in |
| K2 | P1_1 (BOOT0) | untouched | idle `0x40`; capture `0x05` **SSP0_MISO**, slave output (0x10005032, `src/gpio.c:306`; idle `:390`). LIVE | `Net-(U2E-P1_1{slash}BOOT0)` -> R2 100R -> `MISO` J3.12 -> P3.14 -> R3 -> die MISO (in) | AGREE | `MISO` (MCU side `P1_1`) | |
| B10 | P2_9 (BOOT3) | 603 probe input (OTHER-MODEL) | capture `0x11` **SCT CTOUT_3 output**, idle `0x50` (`sct_pins_config`, `src/gpio.c:360`; release `:377`). CTOUT_3 set by events 0 / 2 / 4, cleared by match events 1 / 3 (`sct_pwm_config` 0x1000493C, `src/gpio.c:425`). LIVE | `Net-(U2G-P1_0)` -> H1 only | NAME | **`SSP0_SSEL`** | the SCT-made slave select (F24) |
| H1 | P1_0 | 603 probe driver (OTHER-MODEL) | idle `0x40`; capture `0x45` **SSP0_SSEL input** (0x1000503C, `src/gpio.c:308`; idle `:394`). LIVE | `Net-(U2G-P1_0)` -> B10 | NAME | **`SSP0_SSEL`** | Nano 200 is the first D firmware that uses this link |
| K4 | P1_6 | untouched (PCB-ONLY) | capture `0x59` **SCT CTIN_5** (pull-down), idle `0x50`; SCT event 0 = its rising edge, event 4 = its low level (any state) set CTOUT_3 = deselect while the sensor is held in reset (`src/gpio.c:359`; release `:375`). LIVE | `ARESET_N` (with J5) | AGREE | `ARESET_N` | explains the K4-J5 join: the SCT watches the sensor reset. Its pull-down meets J5's push-pull drive only |
| J5 | P1_9 | ARESET_N output (NAME) | `0x10` output, DIR1 bit 2 (`display_pins_enable` 603 arm, image 0x1000477C, `src/gpio.c:557`); `gpio_1000569C(1)` = LOW at boot and at capture stop, `(0)` = HIGH at capture start (image 0x100046E0, `src/gpio.c:579`). LIVE | `ARESET_N` J3.10 -> P3.16 -> die ARESET_N | NAME | `ARESET_N` | as Nano 300 ("display enable") |
| E8 | P2_10 | FPA_EN high (CODE-ONLY) | `0x10` output, driven HIGH once in `display_pins_enable` (0x1000479E, `src/gpio.c:559`), no 200-tick wait now. LIVE | no net | CODE-ONLY | `FPA_EN` | harmless; this is exactly the line the S206 boards would need (5.1) |
| K3 | CLK0 | MCLK CLKOUT `0xD1` (NAME) | `0x19` at boot (`app_init` 0x10005FAE), then `0xF1` = FUNC1 **CLKOUT**, fast slew (`sgpio_clock_enable` 0x1000481C, `src/gpio.c:226`); BASE_OUT on PLL0AUDIO with rate word **60,000,000** while capturing (`clk_setup_sgpio_48mhz` 0x10004840), powered down otherwise. LIVE | `Net-(U2E-CLK0)` -> R4 100R -> `MCLK` J3.18 -> P3.8 -> die MCLK | NAME | `MCLK` (MCU side `CLK0`) | 60 MHz like XR / 3.8.1.24 (Nano 300: its own PLL setting) |
| D8, D9, H10, D10 | P2_3, P2_4, P1_17, P2_5 | shutter pairs (NAME) | `sensor_gpio_control` (0x10004434, `src/gpio.c:682`): the same two pairs, same polarity rule. LIVE | `FLAG+` / `FLAG-` (direct and via R8 / R9) J3.6 / J3.8 -> TH2 / TH1 | NAME | `FLAG+` / `FLAG-` (MCU sides `P1_17`, `P2_5`) | unchanged |
| K7 | P1_12 | FRAME, SGPIO8 qualifier (AGREE) | **`gpio_p1_10_set` drives P1_12**: `0x10` output, GPIO1[5], HIGH in the full-speed power mode, LOW in the others (image 0x100004BC, `src/gpio.c:206`; called at 0x10000604 and 0x100006C4 from `set_clock_power_mode`, with 1 on the full-speed path 0x10000568 and 0 on the others) = B's BUCK_MODE ball. LIVE | `FRAME` J3.19 (+ J4, J7) -> P3.5, open on a 206 board | **CONFLICT** (function) | `FRAME` | electrically harmless with a 206 board (J4 is a no-pull input, J7 keeps its reset pull-up); with a 304 board it would fight the die's FRAME output. Same as 3.8.1.24 / 8.108.1.19 on A |
| H6 | P1_10 | BUCK_MODE output (AGREE) | **never touched** | `BUCK_MODE` -> U4.2 MODE, R1 237k to GND | **CONFLICT** (function) | `BUCK_MODE` | D's buck is never forced to PWM: R1 holds power-save mode. [Corrected 2026-12-11, review rsn1 / rv2 item 1: H6's reset pull-up wins over R1, so MODE is high = forced PWM, not power save.] Same pair as fwA1 / fwA3 conflict 1 |
| K6 | CLK2 | never written (tie) | `0x19` = **FUNC1 CLKOUT** + pull-down (`app_init` 0x10005FB6, `src/app_init.c:254`); CLKOUT = BASE_OUT = MCLK runs while capturing. LIVE | GND | **CONFLICT** (level) | - | the family trait of XR / 8.108 / 3.8 (fwB Q4); the user noted the tie as the original design |
| G4 | P1_7 | CP reset pulse (CODE-ONLY) | the same `sensor_reset_pulse` (0x10001B94, `src/i2c.c:175`), from `i2c_init` at boot. LIVE | no net (MFI343 has no reset) | CODE-ONLY | `CP_RST` | harmless |
| D6, E6 | I2C0_SCL / SDA | AGREE | `SFSI2C0 = 0x808`, 400 kHz, address 0x10 (`i2c_init` 0x10001BE8, `src/i2c.c:288`). LIVE | `I2C0_SCL` / `I2C0_SDA` -> U6, R6 / R7 2.2k to +2V8 | AGREE | as PCB | fwD Q1 (the 2.0C id check, `cmp.w r2, #0x20000` at 0x10003946) applies here too |
| J4 | P1_5 | FRAME rise, PINT0 (AGREE) | `0x50` input, DIR1 bit 8 cleared, never read (0x10005F7C, `src/app_init.c:245`). LIVE (park) | `FRAME` | PCB-ONLY (parked) | `FRAME` | on B this ball is the 3rd SCT_NSS ball |
| J7 | P1_11 | FRAME fall, PINT1 (AGREE) | untouched | `FRAME` | PCB-ONLY | `FRAME` | |
| K10, J9, H8 | P1_20, P6_2, P1_13 | RW (AGREE) | untouched | `RW` J3.21 -> P3.3, open on a 206 board | PCB-ONLY | `RW` | dead line in this pairing |
| J8 | P1_14 | PCLK (AGREE) | untouched | `PCLK` J3.23 -> P3.1, open | PCB-ONLY | `PCLK` | |
| G2, G1, K8, H9, G10, G7, F5, G9 | P0_0 ... P2_6 | DATA0-7 (AGREE) | untouched (F5 P2_2 only in the 297 arm: UNREACHED) | `DATA0`-`DATA7` via L2 / L5 -> J3 odd row -> open on a 206 board | PCB-ONLY | `DATA0`-`DATA7` | |
| G5, C9 | P6_1, P6_11 | revision bits 1 / 0 (AGREE) | revision bits 1 / 0 (5.2). LIVE | GND, GND | AGREE | - (ties) | rev 0 |
| F8 | P6_9 | model bit 0 (AGREE) | `0x40`, never read | VDD | PCB-ONLY | - | leftover |
| F9, F6 | P6_5, P6_4 | model bit 1, rev bit 2 (AGREE) | untouched | GND, VDD | PCB-ONLY | - | reset pull-ups only (P6_5's against GND, a few tens of uA, as before) |
| G6 | P3_2 | untouched | `0x1C` (FUNC4 GPIO5[9], pull-down) in `app_init` (0x10005F94); the following DIR clear hits DIR3 bit 2 = GPIO3[2] (P6_3, not bonded) instead of DIR5 bit 9 | open | CODE-ONLY | - | harmless parking; the same port-pin-as-GPIO-index slip as c1300's W13 (`src/app_init.c:247-248`) |
| H4 | PF_4 | untouched | `0x19` parked (0x10005FAA) | open | CODE-ONLY | - | harmless |
| E1, E2, E3, F3 | USB0 | AGREE | ROM USB stack, PORTSC1 read (`usb_on_reset` 0x10002124). LIVE | as fwD | AGREE | as PCB | |
| B1 / C1 | XTAL | AGREE (24 MHz) | `OscRateIn` 24,000,000 (word at 0x1000A3D4) | X1 24 MHz | AGREE | `XTAL1` / `XTAL2` | |
| A7 B8 B7 C7 D7 E7 | SPIFI | AGREE | bootloader (section 4); spifilib in the app | U5 | AGREE | `SPIFI_*` | |
| C6, C10 | P2_8, P2_7 | AGREE | not touched | VDD | AGREE (boot) | - | |
| H2 C4 G3 H3 B6 A6 | JTAG / RESET / DBGEN | PCB-ONLY | not touched | J1, R3 | PCB-ONLY | as PCB | |

Writes to pins with no TFBGA100 ball (no effect): P4_7, PF_0, CLK1, CLK3 = `0x19` (`app_init`); the UNREACHED 368 arm's
GPIO4[15] (P9_3).

**Counts (Nano 200 on D, 63 balls):** AGREE 23, NAME 8 (K3, J5, B10, H1, D8, D9, H10, D10), CONFLICT 3 (K7, H6, K6),
CODE-ONLY 4 (E8, G4, G6, H4), PCB-ONLY 25 (the eight data balls, J8, J4, J7, K10, J9, H8, J2, J1, F8, F9, F6, six debug
balls).

**Conflicts, all known family traits of the 32K firmwares and none damaging to D:**
1. K7 / H6: the buck MODE output is on B's ball P1_12 (K7, D's FRAME), D's own MODE ball H6 is never driven, so U4
   stays in power-save mode [Corrected 2026-12-11, review rsn1 / rv2 item 1: H6's reset pull-up wins over R1, so MODE is high = forced PWM, not power save.]; K7 drives a FRAME stub that is open on a 206 board.
2. K6: CLK2 = CLKOUT (the 60 MHz MCLK while capturing) into D's GND tie (the user: original design).

### 5.4 Nano 200 vs Nano 300 in one line per function

Unchanged: SPIFI, USB0, crystal, I2C0 / MFi (0x10) and the P1_7 pulse, the shutter pairs, ARESET_N on P1_9, FPA_EN on
P2_10, MCLK on CLK0. Changed: the capture bus (SGPIO parallel -> SSP0 slave + SCT on the SPI lines, the B10-H1 link
and K4), the buck MODE ball (H6 -> K7), CLK2 now CLKOUT, the straps (model fixed 603; revision 2 bits from P6_1 /
P6_11), MCLK rate (60 MHz rate word).

## 6. Devices the firmwares talk to vs the parts (done)

| device | 4.9.1.15 / 4.9.2.0 | board C part | Nano 200 | board D part (+ sensor board) | verdict |
|---|---|---|---|---|---|
| SPI NOR flash | spifilib table with "W25Q32FV" (JEDEC EF 40 16; strings at image 0x1000116C / 0x10009D91), 4 MB dumps | U5 W25Q32JVZPIQ (EF 40 16) | the same table ("W25Q32FV" at 0x1000A585), 4 MB dump | U5 W25Q32JVZPIQ | AGREE (both) |
| MFi coprocessor | I2C0, 7-bit **0x11** (`i2c_xfer` identical to 4.18.2.0's, `movs r3,#0x11`) | U6 MFI337S3959 | I2C0, **0x10** (`i2c_xfer` identical to Nano 300's); `cmd_GetFirmwareInfo` sets `i2c_present` only for a CP 2.0C id (`cmp.w r2,#0x20000` at 0x10003946) | U6 MFI343S00176 | AGREE (C); on D as fwD Q1 (the same id check) |
| crystal | `OscRateIn` 24 MHz (`src/data_unattributed.c:174` / `:80`) | X1 24 MHz | `OscRateIn` 24 MHz (word at 0x1000A3D4) | X1 24 MHz | AGREE |
| buck TPS62590 MODE | P1_10 (H6) | U4.2 on H6 | **P1_12 (K7)** | U4.2 on H6 | AGREE (C); CONFLICT on D (5.3) |
| sensor | 304 die (80K, `pir324`), SGPIO 8-bit bus, MCLK rate word 48,000,000 | U3 23-land die | 206 die (32K, `pir206`; the repo's `docs/CALIBRATION_ALL_TARGETS.md:81`: "208x160 FPA, 206x156 window"), SPI with the die as master, MCLK rate word 60,000,000 | none on D; an 18-land 206 die on an LDO-less sensor board (5.1) | AGREE (C, interface); D: not among our boards (Q1) |
| MCU (build-target names only) | "80K_4330_COMPACT-9HZ" | U2 LPC4330 | "32K_4320_NUGGET-32HZ" (Nano 300: "80K_4320_NUGGET-27HZ") | U2 LPC4330 | noted only: the Nano family's build names say 4320; U2 stays LPC4330 (the user's decision); no pin in this report depends on it |

## 7. Identifiers per function (F1-F28 of `fw_pins_names.md`) (done)

Paths `s-f/targets/<t>/src/` unless given; c49115 = `compact_pro_9hz_4_9_1_15`, c4920 = `compact_pro_9hz_4_9_2_0`,
n200 = `nano_200_32hz_42_32_3_10`. **[W]** = wrong about the hardware, **[M]** = misleading (as `fw_pins_names.md` 8).
c49115 and c4920 carry the same identifiers as cpff, only at shifted lines; n200 adds new ones.

| # | function | c49115 | c4920 | n200 | marks / note |
|---|---|---|---|---|---|
| F1 | MCLK (CLK0 CLKOUT) | `sgpio_clock_enable` `gpio.c:225` (comment :224 "SGPIO clock-out pin") [M]; `sgpio_clock_reenable` `gpio.c:295` [M]; `clk_setup_sgpio_48mhz` `clocks.c:760`, comment :759 "BASE_PERIPH at 48 MHz for SGPIO" [W] | `gpio.c:213` (:212), `gpio.c:284`, `clocks.c:755` (:754) | `sgpio_clock_enable` `gpio.c:215` (:214) [M] (no SGPIO in this image at all); `sgpio_clock_reenable` `gpio.c:630` [M]; `clk_setup_sgpio_48mhz` `clocks.c:776`, comment :775 "48 MHz for SGPIO" [W] (rate word 60 MHz, no SGPIO); `sgpio_enable_pins_idle` `gpio.c:531` [M] (MCLK pin + SSP / SCT pads idle) | as F1 / W6 / M3 |
| F2 | sensor reset ARESET_N | `gpio_display_enable_set` `gpio.c:247` [W], comment :245-246 "603/714 -> P1_2" [W]; `scu_display_pins_init` `gpio.c:402` [M] | `gpio.c:235` (:233-234), `gpio.c:397` | `gpio_display_enable_set` `gpio.c:579` [W], comment :577-578 "P1_2" [W] (the code tests 715, not 714); `display_pins_enable` `gpio.c:544` [M] (reset P1_9 + FPA_EN P2_10 + the unread P6_9; no display); K4's SCT input CTIN_5 `gpio.c:359` (unnamed) | W1, W4, M1 |
| F3 | FPA_EN | `gpio_power_reset_set` `gpio.c:274` [M], comment :271-272 "P0_14" [W] | `gpio.c:262` (:259-260) | inline in `display_pins_enable` `gpio.c:559-561`; comment `gpio.c:539` "P0_14 write" [W] | M4, W4 |
| F4 | SCT_NSS | unused | unused | `sct_pins_config` `gpio.c:353` (CTIN_4 :358), `sct_pins_release` `gpio.c:368`, P1_4 park `app_init.c:243`; block comment `gpio.c:240` "drives its shutter/LED with the SCT" **[W]** (the SCT makes the SSP0 slave select from SCT_NSS and ARESET_N; the shutter is `sensor_gpio_control`); `sct_pwm_config` `gpio.c:425` [M] (the select waveform on CTOUT_3, not a PWM) | new W / M (below) |
| F5-F7 | MOSI / MISO / SCLK | unused | unused | `ssp_pins_idle` `gpio.c:385`, `ssp_capture_init` `gpio.c:282` (pads :306-309), `ssp_shutdown` `gpio.c:251`; comment `gpio.c:277` "put SSP0 into 14-bit master mode" **[W]** (CR1 MS set = slave: the die is the SPI master) | new W |
| F8-F9 | data bus, PCLK | `sgpio_pin_setup` `gpio.c:599`, `sgpio_pin_config` `gpio.c:446`, `sgpio_display_init` `gpio.c:497` [M] | `gpio.c:593`, `:441`, `:492` | unused | M2 |
| F10 | FRAME | `PIN_INT0_IRQHandler` `isr.c:258`, `PIN_INT1_IRQHandler` `isr.c:165` | `isr.c:250`, `isr.c:164` | unused (J4 parked `app_init.c:245`; K7 = F14) | |
| F11 | RW | `PIN_INT2_IRQHandler` `isr.c:307`, `PIN_INT3_IRQHandler` `isr.c:364` | `isr.c:303`, `isr.c:350` | unused | |
| F12-F13 | FLAG+ / FLAG- | `sensor_gpio_control` `gpio.c:341` [M], comment :329 "two coils" [W]; `include/sequencer.h:428`, `:449` [W]; `include/fsm.h:15` `mode_a` [M] | `gpio.c:336` (:324); same headers | `gpio.c:682` [M] (:670 [W]); `include/sequencer.h:428` [W] | M5, W5 |
| F14 | BUCK_MODE | `gpio_p1_10_set` `gpio.c:209` [M] (right ball P1_10) | `gpio.c:197` [M] | `gpio_p1_10_set` `gpio.c:197` drives **P1_12** [W]: head comment `gpio.c:194` "drive P1_10" [W] (the body comment :203-205 says P1_12) | W3 / M6 |
| F15 | I2C0 to the MFi chip | `i2c_init` `i2c.c:256`, `i2c_deinit` `i2c.c:170`; "APN337S3959" `i2c.c:1-2` [M] | same lines | `i2c.c:288`, `i2c.c:199`; address note `i2c.c:20` (0x10); "APN337S3959" [M] (D has MFI343S00176) | M9 |
| F16 | CP_RST | `sensor_reset_pulse` `i2c.c:146` [W] | `i2c.c:146` | `i2c.c:175` [W] | W2 |
| F17 | SPIFI | `compact_pro_bootloader/src/boot_main.c:344-349` | the same bootloader | `nano200_bootloader/src/boot_main.c:445-450` | right |
| F22 | model straps | `peripherals_init` `periph_init.c:45`, `strap_hi` / `strap_lo` :70-71 [M] | same lines | `peripherals_init` `periph_init.c:50`: no strap, model = 603 at :68; P6_9 configured unread `gpio.c:550` | M7 |
| F23 | revision straps | `periph_init.c` (`rev603_b2..b0`, `rev297_b3..b0` declared :50-51) | same | `periph_init.c:70-81` (P6_1 -> bit 1, P6_11 -> bit 0) | |
| F24 | B10-H1 link | 603 marker `periph_init.c:129-153` (strobe :133-146), OTHER-MODEL on C (no link) | same | **SSP0 select loop, LIVE on D**: P2_9 = CTOUT_3 `gpio.c:360`, P1_0 = SSP0_SSEL `gpio.c:308` | supports O3's `SSP0_SSEL` on D |
| F26 | crystal | `OscRateIn` `data_unattributed.c:174` | `data_unattributed.c:80` | (data word 0x1000A3D4; the C names it in `clocks.c:428`) | right |
| (W8) | CCU table | `scu_config_pin_group` `clocks.c:640`, `scu_pin_apply` `clocks.c:537` [W] | `clocks.c:635`, `:532` | `clocks.c:642`, `:539` [W] | W8 |
| (W12) | PLL power-down | `cgu_base_enable` `clocks.c:224` [W] | same | same | W12 |
| (M8) | stream start | `device_set_streaming_off` `device.c:126` [M] | `device.c:115` | none; `sensor_capture_start` `gpio.c:323` / `sensor_capture_stop` `gpio.c:342` are right names | M8 |
| (K6) | CLK2 | never written | never written | SFSCLK_2 = `0x19` CLKOUT `app_init.c:254` (no name) | conflict, not a name |

**New for `fw_pins_names.md` (from n200):**
- W (wrong): `gpio.c:240` "the nano_200 board drives its shutter/LED with the SCT" (the SCT generates the SSP0 slave
  select: CTOUT_3 on P2_9 -> the B10-H1 link -> P1_0 SSP0_SSEL, from CTIN_4 = SCT_NSS and CTIN_5 = ARESET_N); `gpio.c:277`
  "14-bit master mode" (slave); `clocks.c:775` "48 MHz for SGPIO" in a 60 MHz, SGPIO-less image.
- M (misleading): `display_pins_enable` (sensor reset + FPA_EN), `sgpio_enable_pins_idle` (MCLK + SSP / SCT pads),
  `sct_pwm_config` (select waveform), and in general "sgpio" in an image that has no SGPIO.
- Code slip (not a name): `app_init.c:247-248` sets P3_2 (G6) to GPIO5[9] and then clears DIR3 bit 2 (= GPIO3[2], P6_3,
  not bonded) instead of DIR5 bit 9: the port-pin-as-GPIO-index slip of c1300's W13; harmless on every board (G6 open).
- Firmware doc slip: `s-f/targets/nano_200_32hz_42_32_3_10/README.md` still describes the Nano 300 image (44,776 B,
  sha `31f1ed53...`); this target's image is 43,336 B (sha `d43f8de5...`, `STATE.MD`).

## 8. Target folder names (done)

| folder | evidence | right? |
|---|---|---|
| `compact_pro_9hz_4_9_1_15` | build target "80K_4330_COMPACT-9HZ", `pir324.1`, version string "4.9.1.15", measured 8.86 fps on a Compact PRO (target `docs/FRAME_RATE.md`); its USB product string is "Thermal Camera" | **right** |
| `compact_pro_9hz_4_9_2_0` | "CompactPRO", "80K_4330_COMPACT-9HZ", "4.9.2.0" | **right** |
| `compact_pro_bootloader` | the bootloader of both 9 Hz apps (section 1); its siblings are `compact_pro_ff_bootloader` (18 Hz) and `mosaic_9hz_bootloader` | **ambiguous**: `compact_pro_9hz_bootloader` would say which (the README calls the name provisional) |
| `nano_200_32hz_42_32_3_10` | "Seek Nano 200", "32K_4320_NUGGET-32HZ", "42.32.3.10"; the repo's FPS work uses 32.258 Hz as "the Nano 200 baseline" (`docs/FPS_PATCH_ALL_FIRMWARES.md:373`) | **right** |
| `nano200_bootloader` | Nano 200's bootloader (section 4) | right, but spelled unlike `nano_300_bootloader`: `nano_200_bootloader` would match |

Names only; rename nothing.

## Where I am

All sections done, batch table and Summary written (2026-12-10). Nothing open. Scratch in
`pcb_faithful/work/fw_pins/r2g/`: `scan.py` (capstone scanner), `cmpsets.py`, `cmpfuncs.py`, `nets.py`, `strs.py`,
`findstr.py`, `words.py`, `bldiff.py`; outputs `mmio_*.txt`, `dump_*.txt`, `cmp_*.txt`, `nets_abcd.txt`. Possible
follow-ups only if the user asks: the Nano 200 sensor board (Q1); fold section 7's new items into `fw_pins_names.md`
(that report belongs to its own agent).
