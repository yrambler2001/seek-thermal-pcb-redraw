# Firmware vs PCB pin check, round 2: Compact PRO 1.0.3.x firmwares (agent r2f, 2026-12-10)

Scope: six firmware targets in `s-f/targets/` (branch 4.218.1.15): `compact_pro_9hz_1_0_3_0` (+
`compact_pro_9hz_1_0_3_0_bootloader`), `compact_pro_9hz_1_0_3_2`, `compact_pro_ff_18hz_1_0_3_0` (+
`compact_pro_ff_18hz_1_0_3_0_bootloader`), `compact_pro_ff_18hz_1_0_3_2`. Baseline: 4.18.2.0
(`compact_pro_ff_18hz_4_18_2_0`, `fw_pins_C.md`, board C (Compact_Pro), model 714). For each: which board (A (Mosaic),
B (Compact), C (Compact_Pro), D (Nano)) and sensor it runs on, its strap logic (also: would it run on D, which reads
714 rev 4, or on other boards), every pin-use difference against the baseline with its verdict against the PCB, the
identifiers per function F1-F28 of `fw_pins_names.md`, and whether the target folder name is right. Briefs:
`pcb_faithful/work/fw_pins/BRIEF.md`, `BRIEF_others.md`. Read-only on both repositories; scratch in
`pcb_faithful/work/fw_pins/r2f/`.

## Batch table

| firmware | board | sensor | baseline | differences (pins) | conflicts |
|---|---|---|---|---|---|
| `compact_pro_9hz_1_0_3_0` (+ `_bootloader`) | **C (Compact_Pro)**, 714 rev 0; would also run on D (714 rev 4) and A (603); refuses B (297: reboot) | C's 23-land 304 die: 8-bit SGPIO bus, PCLK, FRAME, RW, MCLK = CLK0 (same PLL0AUDIO record as 4.18.2.0) | 4.18.2.0 (`fw_pins_C.md`) | sensor reset P1_9 written for every model (no 297 / 368 arms); P2_10 (E8) driven only on 603, so **not on C**; the application sets the SPIFI pins itself (all slow slew); unknown / 297 / 368 boards reboot; bootloader never writes P3_3 (keeps the boot ROM's SCK) | 0 |
| `compact_pro_ff_18hz_1_0_3_0` (+ `_bootloader`) | same | same | = 9 Hz 1.0.3.0, pin for pin | none (one firmware-info flag) | 0 |
| `compact_pro_9hz_1_0_3_2` | same | same | 4.18.2.0 | = baseline pins (per-model reset / FPA_EN arms back; E8 driven high on C as in 4.18.2.0) + the application's SPIFI pin set-up; unknown / 297 / 368 boards reboot; no bootloader target | 0 |
| `compact_pro_ff_18hz_1_0_3_2` | same | same | = 9 Hz 1.0.3.2, pin for pin | none (one firmware-info flag) | 0 |

## Summary

**No CONFLICT in any of the six images on board C (Compact_Pro).** The batch has two pin variants, 1.0.3.0 and
1.0.3.2. Within each version the 9 Hz and FF builds are pin-identical: they differ only in one firmware-info
flag and in data.

- **Counts on C (same ball set as `fw_pins_C.md`):** AGREE 32, NAME 7, CODE-ONLY 4, PCB-ONLY 20, CONFLICT 0, for both
  versions.
  - 1.0.3.0's CODE-ONLY E8 (P2_10) is now OTHER-MODEL: it is driven only on 603, so on C nothing drives it. In
    1.0.3.2 E8 is LIVE and driven high into the open ball, as in 4.18.2.0.
  - The other three CODE-ONLY balls are H1, B10 and H5, all OTHER-MODEL.
- **Straps:** the decode is the 4.18.2.0 code unchanged (P6_5 / P6_9 model code, the P1_0-P2_9 603 probe, revision
  bits P6_4 / P6_1 / P6_11). Results per board:
  - C reads 714 rev 0. The image's own log strings call PN714 "Compact 80k", PN603 the "NXP Universal Processor
    Board" and PN297 "Compact 32k".
  - **D reads 714 rev 4 and runs exactly as on C.** The 714 revision is only reported, never branched on. Its pins fit
    D + S304_full_27 as the Nano firmware's do. The MFi probe uses address 0x11, while D's MFI343 answers at 0x10
    (fwD), so the image would log "co-processor not present". That is not a pin issue.
  - A reads 603 and runs as a USB device. It fits A + S304 boards only, because it has no SSP / 206 code.
  - **B reads 297 and is refused: reboot loop.** This is new against 4.18.2.0, which ran on.
- **Boot pins:** C's boot pins match no Table 5 mode, so boot depends on the verified OTP BOOT_SRC = SPIFI. The 2016
  bootloader depends on it even more, because it never writes P3_3 (SCK).
- **Sensor detection:** none by pins, only a 110 ms frame time-out.
- **Devices:** the flash driver is NXP's `spifi_drv`, which holds no JEDEC table. The images use at most 3 MB, which
  fits the 4 MB U5. MFi at 0x11 and the 24 MHz crystal match C.
- **Folder names:** all six are right (versions 1.0.3.0 / 1.0.3.2 from the image headers; family Compact PRO).
- **New names for the code-rename list:**
  - `gpio_p0_14_set` [W] drives GPIO0[14], which is P2_10 = FPA_EN, not P0_14.
  - The 9 Hz 1.0.3.0 inventory's `streaming_disable` [M] actually starts the stream.
  - `creg` / `PERIPH_MSG_CREG*` [W, not a pin] read the OTP at 0x40045000, not CREG.

**Questions for the user**

- **Q1.** These images refuse B, but only at the end of `app_init`. Before that, `set_power_mode(1)` drives P1_10 (H6)
  high at every boot, and B ties H6 to GND. So a 1.0.3.x flashed onto B would short H6 on every pass of the reboot
  loop. The same applies to 4.18.2.0, which then keeps running (fwC's hint). Should B's README get a note "do not load
  PN714 / PN603 firmware", or is this out of scope?
- No other questions. The OTP SPIFI boot and C's revision 0 vs "Rev D" were already answered or recorded in round 1.

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: images, how far the C is reconstructed, tools | done |
| 1 | Strap / model logic per firmware (board, revision; D and other boards) | done |
| 2 | 1.0.3.0 (9 Hz and FF, pin-identical) vs baseline | done |
| 3 | 1.0.3.2 (9 Hz and FF, pin-identical) vs baseline and vs 1.0.3.0 | done |
| 4 | (merged into 2: 1.0.3.0 FF = 1.0.3.0 9 Hz pin for pin) | - |
| 5 | (merged into 3: 1.0.3.2 FF = 1.0.3.2 9 Hz pin for pin) | - |
| 6 | Bootloaders (9 Hz, FF) pin setup, boot source | done |
| 7 | Devices (flash, I2C address, crystal, sensor) | done |
| 8 | Identifiers per function F1-F28, misleading names | done |
| 9 | Target folder names | done |
| - | Batch table, Summary, questions | done |

## 0. Method (done)

**Images (the truth).** Each target's `base/<t>/firmware_to_be_reconstructed.bin` + `.asm` (IDA). The 1.0.3.0 targets
also carry their bootloader there (`bootloader_to_be_reconstructed.bin` / `.asm`); the two `_bootloader` targets
point their `base` at those folders. The 1.0.3.2 targets have no bootloader of their own (their
`factory_flash_reference.json` is a donor splice: "the 2016 bootloader decrypts its banks").

| image | size | sha256 (first 8) | layout |
|---|---|---|---|
| 9 Hz 1.0.3.0 app | 51,848 | `5e1f3f24` | segmented: header raw 0x0-0x2C0; code raw 0x2C0 runs at 0x10080628 (SRAM bank B); data raw 0x9960.. copied to 0x10000000 / 0x10000240 |
| FF 1.0.3.0 app | 51,932 | `6f06b333` | same (`onboarding/image_layout.json`) |
| 9 Hz 1.0.3.2 app | 51,728 | `c7769247` | same scheme |
| FF 1.0.3.2 app | 51,728 | `196560c0` | same scheme |
| 9 Hz 1.0.3.0 bootloader | 65,536 | `b6cb3507` | linked at 0x14000000 (SPIFI XIP), SPIFI routines copied to 0x10010000 |
| FF 1.0.3.0 bootloader | 65,536 | `3c96d924` | same |

- **How far the C goes.** All four app targets have `src/*.c` that build these images (1.0.3.2: `target.mk`
  "byte_exact", 63.6 % compiled C, the rest library / data / fill; 1.0.3.0 9 Hz: whole image byte-identical, its
  README). File:line below cite that C; every pin fact was taken from the disassembly first. **Careful:** the IDA
  listings are flat views of the stored file at 0x10000000, while code runs at 0x10080628 + (raw - 0x2C0); listing
  addresses below are IDA's stored addresses (as in the `.asm`), runtime = stored + 0x80368.
- **Tools** (scratch `work/fw_pins/r2f/`): `dis_scan.py` (fwA3's capstone constant tracker, extended to read the
  1.0.3.0 9 Hz inventory `targets/compact_pro_9hz_1_0_3_0/functions.csv` and the bootloaders) dumps every function
  of every image (`dump_*.txt`) and lists every SCU / GPIO / PIN_INT / SGPIO / I2C0 / SPIFI / CGU / CREG access
  (`mmio_*.txt`); `mk_base_funcs.py` makes the same dump of the 4.18.2.0 baseline (`dump_4182.txt`, from its
  `image_layout.ld`); `litscan.py` + `litref.py` prove coverage: **every** peripheral literal in all six images is
  loaded by a scanned function (0 unreferenced, except two data words 0x40000400 in the 1.0.3.0 SRAM data, not
  pointers; no MOVW/MOVT-built addresses anywhere); `cmpsets.py` (per-register value sets, `cmp_all.txt`),
  `fdiff.py` (normalised whole-function diff, literal pools cut) and `pdiff.py` (diff of the pin trace only: MMIO
  accesses + values, calls, compare constants). The scanner does not follow conditional stores (`strbls` ...): those
  were read by hand (shutter, `app_init` NVIC priorities; nothing else pin-related).
- **Result of the diffs:** 9 Hz and FF of one version are pin-identical. 1.0.3.0 9 Hz vs FF: every pin function
  identical after normalisation (only RAM addresses and one renamed callee differ). 1.0.3.2 9 Hz vs FF: all pin
  functions identical; the two images differ only in `cmd_GetFirmwareInfo` (a reply field at +0x22 = 0 on 9 Hz, 1 on
  FF; listing 0x100030E4) and data (keys, ids). So the batch has **two pin variants: 1.0.3.0 and 1.0.3.2**.

## 1. Straps and model logic (done)

### 1.1 Model / revision decode: identical to 4.18.2.0

`peripherals_init` (listing 0x10005238 9 Hz 1.0.3.0, 0x10005248 FF 1.0.3.0, 0x10005328 both 1.0.3.2;
`s-f/targets/compact_pro_ff_18hz_1_0_3_0/src/periph_init.c:194`, same line in the other three) has the same pin
trace as the baseline's (`pdiff.py`: only log calls and the delay helper differ):

- P6_5 (F9) = GPIO3[4] and P6_9 (F8) = GPIO3[5], read with `0x40` (input, pull-up): code = P6_9 + 2 x P6_5.
- code 3 -> 297; code 1 -> 714; code 0 -> 0 "unknown"; code 2 -> the 603 / 714 probe: P1_0 (H1) GPIO0[4] output high,
  P2_9 (B10) GPIO1[10] read with pull-down `0x58`, 5 ms, P1_0 low, P2_9 pull-up `0x40`, 5 ms, read again: high then low
  -> 603, else 714. Both balls are then left as pulled-up inputs (`0x40`).
- revision: 714 / 603 -> P6_4 (F6) << 2 | P6_1 (G5) << 1 | P6_11 (C9), read with pull-up then parked `0x58`;
  297 -> P1_10..P1_7 (H6, J5, H5, G4) 4 bits, parked `0x58`; 368 -> P6_3..P6_1 inverted + 5 (no strap code gives 368:
  UNREACHED).
- The 2016 images still carry their log strings (the log functions are empty stubs), which name the models:
  **"BoardID: PN714 (Compact 80k)"**, **"BoardID: PN603 (NXP Universal Processor Board)"**, **"BoardID: FW does not
  support PN297 (Compact 32k) hardware"**, "BoardID: Unknown hardware", "BoardID: PN603 or PN714.  Attempting to
  distinguish..." (`src/periph_init.c:158-180`; strings at runtime 0x10001ECB-0x10001F6C in 9 Hz 1.0.3.0). Also read
  and logged: four OTP words ("Part ID", "Unknown", "Serial Number", "Boot ROM Version"), not pins.

### 1.2 What each model gets (the 2016 difference: unsupported boards reboot)

`app_init` ends with a model switch (listing 0x10006D48-0x10006D8C FF 1.0.3.0, `src/app_init.c:395-400`;
0x10006D6E-0x10006DCC 1.0.3.2, `src/app_init.c:440-459`):

| model | 4.18.2.0 (baseline) | 1.0.3.0 | 1.0.3.2 |
|---|---|---|---|
| 714 | platform 0xF1 (MFi idle), return 4 | 0xF1, "Target Platform: Guessing IOS", return 4 | same as 1.0.3.0 |
| 603 | 0xF0 (USB), return 1 | 0xF0, "Guessing Windows", return 1 | same |
| 368 | 0xF0, return 1 | **reboot** ("Firmware does not support target hardware") | **reboot** ("Firmware supports 80k but HW is for 32k") |
| 297, 0 | return 4 (runs on) | **reboot** (same message) | **reboot** (same message) |
> Correction (board-ID check, 2026-12-19), row 714, column 1.0.3.2: not "same as 1.0.3.0": 0xF1, return **1** (img 0x10006DA8-0x10006DCA: `movs r0,#0xF1` -> `bl usb_set_state`, `movs r0,#1`), so the next FSM state is 1 (`fsm_load_default_cfg`), not 4. The platform 0xF1 is right; no pin involved.

`device_reboot` = `system_reset(0)`: USB0 run bit off, SPIFI back to memory mode, RGU core reset, spin (listing
0x10000592 / 0x10000BA8 in 1.0.3.0, 0x100005A6 / 0x10000BBC in 1.0.3.2). The switch runs at the very end of
`app_init`, after `set_power_mode(1)`, `peripherals_init`, `spifi_bringup`, the mode cycle (mode 1 entry = the
sensor pins) and `i2c_init`.

### 1.3 Per board under these firmwares

| board | straps (PCB) | decode | result under 1.0.3.0 / 1.0.3.2 |
|---|---|---|---|
| **C (Compact_Pro)** | F9 GND, F8 open; F6, G5, C9 GND | **714 rev 0** | runs, iOS / MFi platform 0xF1: **this batch's board** (silk "PN 714" = the firmware's "PN714 (Compact 80k)") |
| **D (Nano)** | F9 GND, F8 VDD; F6 VDD, G5, C9 GND | **714 rev 4** | **runs exactly as on C**: no code reads the 714 revision except the GetFirmwareInfo report (listing 0x10002FEE / 0x10003056); every pin branch tests only the model. Pin for pin it then behaves as the Nano firmware does on D (`fw_pins_D.md`): data bus, PCLK, FRAME, RW, MCLK, ARESET_N, shutter, BUCK_MODE, SPIFI, USB0 all fit D + S304_full_27. Differences from the Nano firmware: the MFi probe talks to 0x11 while D's MFI343S00176 answers at 0x10 (fwD), so "Apple co-processor is not present" and no iAP (no pin issue); the CP reset pulse on P1_7 (G4) goes to D's open G4 (as in fwD: CODE-ONLY); 1.0.3.2 drives P2_10 (E8, open on D), 1.0.3.0 does not (section 2) |
| A (Mosaic) | F9 open, F8 GND, B10-H1 linked; F6, G5, C9 GND | code 2 -> probe -> **603 rev 0** | runs, USB platform 0xF0 ("NXP Universal Processor Board"); SGPIO capture fits A + S304_full / S304_half (the 304 parallel bus, P2_10 = FPA_EN driven high in both versions); no SSP code, so not with S206_full / S206_half. A has no U6: the I2C probe meets open pads. Not this batch's board; no A conflict seen in passing (H6 = A's BUCK_MODE) |
| B (Compact) | F9, F8 open; G4, H5, J5 open, H6 GND | **297 rev 7** | **does not run: reboot loop** at the end of `app_init` ("does not support PN297 (Compact 32k)"). Hazard while looping (OTHER-MODEL, not a conflict on C): `set_power_mode(1)` drives P1_10 (H6) **high** at every boot, and B ties H6 to GND (fwC's cross-board hint), until the reset; 1.0.3.2's mode-1 entry also drives P2_2 (F5, B's sensor reset) low, 1.0.3.0 drives P1_9 (J5, open on B) low |

### 1.4 Boot pins and sensor / module detection

- Boot pins (C: P2_9 open / P2_8 VDD / P1_2 open / P1_1 open = H H H H, no Table 5 mode): unchanged from `fw_pins_C.md`
  1.2. Neither app reads them except P2_9 in the code-2 probe (not run on C or D). The 2016 bootloader assumes SPIFI
  boot even more strongly than the baseline's: it never writes P3_3 (SPIFI_SCK) and keeps the boot ROM's setting
  (section 6). **AGREE under the verified OTP BOOT_SRC = SPIFI** (rv reviews).
- Sensor detection: none by pins. The FSM's "sensor communication check" (`fsm_poll_step`, listing 0x10006A94
  in 1.0.3.2; strings "Starting sensor communication check", "Sensor is not responding", "Restarting sensor
  interface") is a frame time-out (no frame for 110 ms -> modes 2 then 3 restart the interface), not an id read. No
  SSP / UART / ADC access in any of the six images. Module detection: only the MFi I2C id read (section 7).

## 2. 1.0.3.0 (9 Hz and FF) vs 4.18.2.0 on C (done)

Board C, model 714 rev 0, its own 23-land die (the 304 parallel interface). Paths below are
`s-f/targets/compact_pro_ff_18hz_1_0_3_0/src/...`; the 9 Hz target has the same files (line numbers equal except
where given). Listing addresses: FF first, 9 Hz in brackets where they differ.

**Same as the baseline, pin for pin** (normalised diff or same pin trace; every row of `fw_pins_C.md` sections 2-7
holds unchanged, with the same verdict): the strap decode (section 1); the SGPIO bus park / mux / interrupts:
`sgpio_pin_config` (park values `0x58` / `0x5C`, identical code), `sgpio_pin_setup` (P0_0 / P0_1 `0x53`, P1_15 /
P1_16 `0x52`, P2_0 / P2_1 / P2_2 / P2_6 `0x50`, P1_12 / P1_14 `0x56`, P1_5 / P1_11 / P1_20 / P6_2 `0x40`; only the
order of the PINTSEL writes moved), `sgpio_display_init` (OUT_MUX_CFG0-7 `0xB`, CFG8 / CFG10 `4`, SGPIO_MUX_CFG
`0x3065 (| 0x800)` from a config byte that holds 3, SLICE_MUX `0x1C4`, slice order A I E J C K F L, PINTSEL0 =
`0x610F2428`: PINT0 P1_5 rise, PINT1 P1_11 fall, PINT2 P1_20 rise, PINT3 P6_2 fall), the four PIN_INT handlers (bus
drive on RW fall, tri-state on RW rise; only internal bookkeeping differs); `sgpio_clock_enable` (SFSCLK0 `0xD1`),
`sgpio_clock_reenable`, `clk_setup_sgpio_48mhz` (same PLL0AUDIO record: ctrl 0x2815, mdiv 15, ndiv 1, "48 MHz"); the
shutter `sensor_gpio_control` (section below); `sensor_reset_pulse` (P1_7 `0x10`, high / low 1 ms / high; identical
code), `i2c_init` (SFSI2C0 `0x808`, 400 kHz, 0x11), `i2c_deinit` (P1_7 back to `0x00`, input); `gpio_p1_10_set`
(identical code) and the power modes (`set_power_mode` listing 0x100007DC: BUCK_MODE **high** in mode 1 / default
(0x1000086C -> 0x10000A08), **low** in modes 2 (0x10000912), 3, 5, 6 (0x10000A06), unchanged in 4: as the baseline).

**Differences (all pin uses that changed):**

| ball | port pin / GPIO | 1.0.3.0 firmware (status on C) | 4.18.2.0 | PCB (C) | verdict on C | note |
|---|---|---|---|---|---|---|
| J5 | P1_9 / GPIO1[2] | `device_mode1_enter` (`src/device.c:204`, listing 0x10005CB8 [0x10005CA8]): SFSP1_9 `0x10` output, DIR1 bit 2, **low**, for **every** model (no model test). Streaming start (`src/device.c:331`, listing 0x10005D22 [0x10005D12]) drives it **high**, `device_mode2_enter` (`src/device.c:278`, 0x10005D60 [0x10005D50]) **low**. LIVE | the same three writes, but only on 603 / 714 (`scu_display_pins_init` + `gpio_display_enable_set`) | `CAM_ARESET_N` -> U3.13 | NAME (as fwC) | same LIVE behaviour on C. The 297 / 368 arms are gone (no P2_2 `0x14` / GPIO5[2], no P9_3, P7_7, GPIO4[15], GPIO3[15] writes in the image), so the code has **no** per-model sensor-reset pin: it can only work where the reset is on P1_9 (A, C, D; not B, which it refuses anyway) |
| E8 | P2_10 / GPIO0[14] | SFSP2_10 `0x10`, DIR0 bit 14, then `gpio_p0_14_set(1)` (`src/gpio.c:379`, listing 0x10005CA4 [0x10005C94]: GPIO0[14] = 1, 200 ms) **only when the model is 603** (`device_mode1_enter`, `cmp #0x25B` at 0x10005CE4 [0x10005CD4]). **OTHER-MODEL** on C | driven high on 603 **and 714** (LIVE on C, fwC: CODE-ONLY, harmless) | open (no net) | CODE-ONLY (OTHER-MODEL; was LIVE) | improvement: on a 714 (C, D) 1.0.3.0 leaves E8 alone. On A (603) it is `FPA_EN`, driven high as A needs |
| A7, B8, B7, C7, D7, E7 | P3_3, P3_4, P3_5, P3_6, P3_7, P3_8 | **the application** sets the SPIFI pins again in `spifi_bringup` (`src/spifi.c:332` [9 Hz `src/spifi.c:325`], listing 0x10005594 [0x10005584]), called from `app_init` before the flash is used: P3_3..P3_8 `0xD3`, then P3_4 (twice), P3_5, P3_6, P3_7 `0xD3`, P3_8 `0x13`. Final: SCK / IO0-IO3 `0xD3` (FUNC3, no pull, input buffer on, glitch filter off, **slow slew**), CS `0x13` (FUNC3, no pull, input buffer off). Then `spifi_init` at a clock derived from the SPIFI base clock. LIVE | the application never writes them (only its bootloader: P3_3 `0xD3`, P3_4 `0xF3`, ...) | `SPIFI_SCK`, `SPIFI_SIO3`, `SPIFI_SIO2`, `SPIFI_MISO`, `SPIFI_MOSI`, `SPIFI_CS` -> U5 | AGREE | the same functions as the PCB. The doubled P3_4 write is the same off-by-one as in the 2016 bootloader (section 6); here P3_3 is written in the first pass, so every SPIFI pin ends configured. All six at slow slew (the baseline bootloader gave P3_4 fast slew) |

Shutter, read by hand (the scanner skips conditional stores): `sensor_gpio_control(sel)` (`src/gpio.c:556`, listing
0x10005138 [0x10005128]) now keeps one clamp byte per selector (bits 5:3 = the direct pair P2_3 / P2_4, bits 2:0 =
the 100R pair P1_17 / P2_5; 4 = float) and returns early when the device state is 4 or `sel` > 4 (or `sel` = 4 while
a flag is set). Levels: with `m` = the stored polarity, for `sel` 0 / 1 P2_3 = P1_17 = (m == 0), P2_4 = P2_5 =
(m != 0); for `sel` 2 / 3 the other way round (`strbls` / `strbhi` to GPIO5[3], GPIO5[4], GPIO0[12], GPIO5[5] at
0x1000519C-0x100051FE). SFS = `(clamp << 8) | 0x14` on P2_3 / P2_4 / P2_5, `| 0x10` on P1_17. **Same polarity
pairing as the baseline: AGREE / NAME rows of fwC section 6 unchanged, no conflict.**

**C under 1.0.3.0: no CONFLICT.** Counts (same ball set as fwC): AGREE 32, NAME 7, CODE-ONLY 4 (E8 now OTHER-MODEL,
H1, B10, H5), PCB-ONLY 20, CONFLICT 0. The only LIVE change is the application's own SPIFI pin set-up (AGREE).

## 3. 1.0.3.2 (9 Hz and FF) vs 4.18.2.0 and vs 1.0.3.0 (done)

Paths `s-f/targets/compact_pro_ff_18hz_1_0_3_2/src/...` (9 Hz target: same files and lines). The two 1.0.3.2 images
are pin-identical (section 0).

- **vs 1.0.3.0:** every pin function has the same trace (`pdiff.py`: `peripherals_init`, `spifi_bringup`,
  `sensor_gpio_control`, `set_power_mode`, I2C, SGPIO, PIN_INT, clocks) except the mode-1 entry and the reset /
  power helpers, which 1.0.3.2 **restores to the baseline's per-model form**: `device_mode1_enter`
  (`src/device.c:211`, listing 0x10005E30) inlines `scu_display_pins_init`: 297 -> P2_2 `0x14` + DIR5 bit 2; 368 ->
  P9_3 `0x10` + DIR4 bit 15, P7_7 `0x10` + DIR3 bit 15; **603 and 714 -> P1_9 `0x10` + DIR1 bit 2 and P2_10 `0x10` +
  DIR0 bit 14**; then `gpio_display_enable_set(1)` (`src/gpio.c:425`, IDA `gpio_1000569C`, listing 0x10005D84: 297
  GPIO5[2], 368 GPIO4[15], 603 / 714 GPIO1[2], each = !enable) and `gpio_power_reset_set(1)` (`src/gpio.c:452`, IDA
  `gpio_100056F8`, listing 0x10005DE0: 603 / 714 GPIO0[14] = 1 + 200 ms; 368 GPIO3[15] by revision). Streaming start
  (listing 0x10005EF2) calls `gpio_display_enable_set(0)` (P1_9 high), `device_mode2_enter` (0x10005F28)
  `gpio_display_enable_set(1)` (P1_9 low). Order changes in `sgpio_display_init` / `sgpio_pin_setup` (PINTSEL /
  IST writes) only.
- **vs 4.18.2.0:** identical pin behaviour on C, plus the application's `spifi_bringup` (`src/spifi.c:332`, listing
  0x10005674, the same writes as 1.0.3.0). `gpio_p1_10_set`, `sensor_reset_pulse`, `sgpio_pin_config`,
  `sgpio_clear_status`, `sgpio_reset_pos6` are byte-for-byte the baseline's (normalised); the rest differ only in
  clock-gate helpers, call order and internal bookkeeping (no pin, no value).

| ball | port pin / GPIO | 1.0.3.2 firmware (status on C) | PCB (C) | verdict on C | note |
|---|---|---|---|---|---|
| J5 | P1_9 / GPIO1[2] | as the baseline: output `0x10`, low in mode 1 / standby, high while streaming (603 / 714 arm). LIVE | `CAM_ARESET_N` | NAME | `gpio_display_enable_set` [W1] |
| E8 | P2_10 / GPIO0[14] | as the baseline: output `0x10`, driven **high** in mode 1 on 603 **and 714**. LIVE | open | CODE-ONLY (LIVE, harmless) | `gpio_power_reset_set` [M4] |
| F5 | P2_2 | 297 arm `0x14` GPIO5[2] output: OTHER-MODEL (never reached on C; on B the image reboots, section 1.2) | `CAM_DATA6` side of L5 | AGREE (as fwC: SGPIO6, `0x50` / park `0x5C`, LIVE) | - |
| A7, B8, B7, C7, D7, E7 | P3_3..P3_8 | application `spifi_bringup`: final `0xD3` x 5, CS `0x13`. LIVE | `SPIFI_*` -> U5 | AGREE | as section 2 |

**C under 1.0.3.2: no CONFLICT.** Counts = fwC's: AGREE 32, NAME 7, CODE-ONLY 4 (E8 LIVE, H1, B10, H5), PCB-ONLY 20,
CONFLICT 0.

## 6. Bootloaders (done)

- **Which:** `compact_pro_9hz_1_0_3_0_bootloader` and `compact_pro_ff_18hz_1_0_3_0_bootloader` are the first 64 KB of
  the 1.0.3.0 targets' 4 MB flash dumps (`base/<t>/firmware_to_be_reconstructed_full_flash.*`: sha256 of the first
  64 KB = `b6cb3507...` / `3c96d924...`, equal to the bootloader images), i.e. the bootloaders of real cameras running
  9 Hz 1.0.3.0 and FF 1.0.3.0. The 1.0.3.2 targets have none (donor splice; "the 2016 bootloader decrypts its
  banks"). The two are different builds (17 of 54 common functions differ, none in pin code), pin-identical.
- **Pin use: only the SPIFI pins, nothing else** (no GPIO, no strap, no boot-pin read, no USB / CGU set-up; every
  peripheral literal in both images is in `spifi_bringup`, `prng_seed_device_or_key` (OTP) or the SPIFI library).
  `spifi_bringup` (`s-f/targets/compact_pro_9hz_1_0_3_0_bootloader/src/hand_spifi.c:94`, listing 0x1400063C;
  FF `s-f/targets/compact_pro_ff_18hz_1_0_3_0_bootloader/src/hand_spifi.c:64`, listing 0x14000588):
  P3_4 `0xF3`, **P3_4 again** `0xD3`, P3_5 / P3_6 / P3_7 `0xD3`, P3_8 `0x13`; then `spifi_init(ctx, 3, 0xC0, 12)`.
  **P3_3 (A7, SPIFI_SCK) is never written**: the intended "P3_3 `0xF3`, P3_4..P3_7 `0xD3`" landed one pin late (the
  C reproduces it: `Chip_SCU_PinMux(3, 4, 0xF0, 3)` then `(3, 4, 0xD0, 3)`). SCK therefore keeps the boot ROM's
  SPIFI set-up, and IO3 ends at slow slew. The 2019 bootloader (`compact_pro_ff_bootloader/src/boot_main.c:344-349`)
  writes all six (P3_3 `0xD3`, P3_4 `0xF3`), which fwC read as the same off-by-one one step later.
- **Boot source:** linked at 0x14000000 (SPIFI XIP), copies the SPIFI routines to 0x10010000. Works only if the boot
  ROM booted from SPIFI and left P3_3 as SPIFI_SCK: **consistent with the verified OTP BOOT_SRC = SPIFI** on C
  (boot pins H H H H, `fw_pins_C.md` 1.2) and on D.

| ball | port pin | bootloader 1.0.3.0 (9 Hz and FF) | PCB (C) | verdict |
|---|---|---|---|---|
| A7 | P3_3 | **not written** (boot ROM setting kept) | `SPIFI_SCK` -> U5.6 | AGREE (relies on SPIFI boot) |
| B8 | P3_4 | `0xF3` then `0xD3` (FUNC3, slow slew) | `SPIFI_SIO3` -> U5.7 | AGREE |
| B7, C7, D7 | P3_5, P3_6, P3_7 | `0xD3` | `SPIFI_SIO2`, `SPIFI_MISO`, `SPIFI_MOSI` | AGREE |
| E7 | P3_8 | `0x13` | `SPIFI_CS` -> U5.1 | AGREE |

## 7. Devices vs parts (done)

| device | 1.0.3.0 / 1.0.3.2 (and their bootloader) | board C part | verdict |
|---|---|---|---|
| SPI NOR flash | NXP's prebuilt **`spifi_drv_M4.lib`** (`spifi_rom_api.o` + `spansion.o`, `s-f/targets/compact_pro_ff_18hz_1_0_3_2/spifi_drv/README.md`), not LPCSPIFILIB: **no device table, no JEDEC id in the image** (no EF 40 16 / part name in any of the six images); the driver reads the JEDEC id at run time. Flash map used: banks 0x14050000-0x1407FFFF (`factory_flash_reference.json`), data pages 0x14180000..0x142E0000 (+ 64 KB) set in `app_init` (listing 0x10006C40-0x10006CA4 in 1.0.3.2), i.e. at least 3 MB | U5 W25Q32JVZPIQ, 4 MB | AGREE (size; the part id is not checkable from these images) |
| I2C slave | 7-bit **0x11**, 400 kHz (`i2c_set_baudrate(0x61A80)`), id block from register 0 (8 bytes), certificate length from 0x30 (`src/i2c.c:855`, listing 0x10002578 in 1.0.3.2); strings "Apple co-processor is present / not present" | U6 MFI337S3959 (CP 2.0C) on I2C0, RST from P1_7 | AGREE (as fwC) |
| crystal | `OscRateIn` = 24 MHz (runtime 0x10001F94 in 1.0.3.2, logged by `app_init` as "OscRateIn=... MHz"); 12 MHz = the IRC rate in `cgu_get_source_rate` | X1 24 MHz | AGREE |
| buck converter | MODE on P1_10, high in power mode 1 (`gpio_p1_10_set`, identical to the baseline) | U4 TPS62590DRVR MODE, R1 100k down | AGREE |
| image sensor | no id read, no SSP / I2C to it; 8-bit SGPIO bus, PCLK, FRAME, RW, MCLK (CLKOUT, same PLL0AUDIO record as 4.18.2.0), ARESET_N. Only a frame time-out ("Sensor is not responding", section 1.4) | U3 23-land die | AGREE (interface) |
| USB | USB0 device; PHY on by clearing CREG0 bit 5 (`usb_start`, listing 0x1000516C in 1.0.3.2) | J2 + L3 ECMF02 | AGREE |

## 8. Identifiers per function (F1-F28 of `fw_pins_names.md`) (done)

Paths `s-f/targets/<t>/src/`; "1.0.3.0" = `compact_pro_ff_18hz_1_0_3_0` (9 Hz twin: same file and line unless given),
"1.0.3.2" = `compact_pro_ff_18hz_1_0_3_2` (9 Hz twin: same lines). [W] / [M] as in `fw_pins_names.md` section 8. All
statuses are LIVE on C unless said.

| F | 1.0.3.0 (9 Hz, FF) | 1.0.3.2 (9 Hz, FF) |
|---|---|---|
| F1 MCLK (CLK0) | `sgpio_clock_enable` `gpio.c:388`, comment "enable the SGPIO clock-out pin" 387 [M]; `sgpio_clock_reenable` `gpio.c:458` (stops MCLK) [M]; `clk_setup_sgpio_48mhz` `clocks.c:1913`, comment "bring up BASE_PERIPH at 48 MHz for SGPIO" 1905 [W] | the same names, `gpio.c:400` / `gpio.c:475`, `clocks.c:1913` / comment 1905 |
| F2 ARESET_N (J5 P1_9) | **no function**: inline `b[1][2]` writes in `device_mode1_enter` `device.c:204` (low), `device_set_streaming_off` `device.c:331` (high; 9 Hz inventory labels its body `streaming_disable` [M]: it starts the stream), `device_mode2_enter` `device.c:278` (low). (`gpio_display_enable_set` `gpio.c:410` and `scu_display_pins_init` `gpio.c:616` are in the source tree but **not in this image**) | `gpio_display_enable_set` `gpio.c:425` (IDA `gpio_1000569C`) [W], comment "603/714 -> P1_2, 297 -> P5_2, 368 -> P4_15" `gpio.c:424` [W]; `scu_display_pins_init` inlined in `device_mode1_enter` `device.c:211` |
| F3 FPA_EN (E8 P2_10) | **`gpio_p0_14_set`** `gpio.c:379` [W]: new name, says P0_14 for GPIO0[14] = **P2_10**; called on 603 only (OTHER-MODEL on C) | `gpio_power_reset_set` `gpio.c:452` (IDA `gpio_100056F8`) [M], comment "603/714 -> P0_14 ... 368 -> P3_15" `gpio.c:450` [W]; LIVE on C (open ball) |
| F4-F7 SCT_NSS, MOSI, MISO, SCLK | not used (no SSP / SCT code) | not used |
| F8 DATA0-7 | `sgpio_pin_setup` `gpio.c:832`, `sgpio_pin_config` `gpio.c:660`, `sgpio_display_init` `gpio.c:726` [M] | `gpio.c:849`, `gpio.c:677`, `gpio.c:743` [M] |
| F9 PCLK | in `sgpio_pin_setup` (SGPIO10 = P1_14) | same |
| F10 FRAME | `PIN_INT0_IRQHandler` `isr.c:364` [9 Hz 363], `PIN_INT1_IRQHandler` `isr.c:269` [268] | `isr.c:364`, `isr.c:269` |
| F11 RW | `PIN_INT2_IRQHandler` `isr.c:507` [506], `PIN_INT3_IRQHandler` `isr.c:552` [551] | `isr.c:507`, `isr.c:552` |
| F12, F13 FLAG+ / FLAG- | `sensor_gpio_control(unsigned result)` `gpio.c:556` [M]; "two coils of a two-phase actuator under wave drive" `include/sequencer.h:436-437` [W], `SHUTTER_COAST` "both coils released" `include/sequencer.h:457` [W]; `fsm_sensor_clamp_t` `include/fsm.h:7-11` [M] (the image packs it into one byte: bits 5:3 direct pair, 2:0 100R pair), `mode_a` `include/fsm.h:15` [M] | `gpio.c:573`, the same header lines |
| F14 BUCK_MODE (H6 P1_10) | `gpio_p1_10_set(int force_pwm)` `gpio.c:328`, head comment 325-327 (right ball here) [M] | `gpio.c:340` [M] |
| F15 I2C0 | `i2c_init` `i2c.c:855`, `i2c_deinit` `i2c.c:417`; "Apple MFI APN337S3959" `i2c.c:1-2` [M] | same lines |
| F16 CP_RST (G4 P1_7) | `sensor_reset_pulse` `i2c.c:393` [W]; comment "GPIO_PORT_B_32_ is the reset pin for the Apple MFI APN337S3959" `i2c.c:400` (right) | same lines |
| F17 SPIFI | **new in the application**: `spifi_bringup` `spifi.c:332` [9 Hz `spifi.c:325`]; bootloader `spifi_bringup` (`compact_pro_9hz_1_0_3_0_bootloader/src/hand_spifi.c:94`, `compact_pro_ff_18hz_1_0_3_0_bootloader/src/hand_spifi.c:64`): right names | application `spifi_bringup` `spifi.c:332`; no bootloader target |
| F18 sensor-board flash | not used | not used |
| F19-F21 USB0 | `usb_start` (CREG0 PHY bit), device stack; ID never read | same |
| F22 model straps | `peripherals_init` `periph_init.c:194`: the strap bits are unnamed locals (`v1` / `v2`, labels `MODEL_2`, `MODEL_297_VALUE`, `MODEL_714_VALUE`); log strings name the models "PN714 (Compact 80k)", "PN603 (NXP Universal Processor Board)", "PN297 (Compact 32k)" (`periph_init.c:158-180`). Side slip: the four OTP words it logs are read through `creg_board_t *creg = 0x40045000` / `info->creg[0..3]` / `PERIPH_MSG_CREG0..3` [W] (0x40045000 is the OTP, not CREG; the strings say "Part ID", "Serial Number", "Boot ROM Version") | same (`periph_init.c:194`, `creg` at 202) |
| F23 revision straps | same function; on a 714 only reported (GetFirmwareInfo) | same |
| F24 B10-H1 link | 603 marker only (code 2 probe in `peripherals_init`); not run on C (C has no link) | same |
| F25 boot pins | none read; bootloader relies on SPIFI boot (P3_3 never written) | none read |
| F26 crystal | `OscRateIn` (24 MHz) | same (`app_init.c:237` `APP_R2016_MAIN_CLK`) |
| F27 debug | - | - |
| F28 LEDs / buttons | - | - |
| (K6 CLK2) | never written | never written |

New or changed against `fw_pins_names.md` (for the code rename list):
- **`gpio_p0_14_set`** (1.0.3.0 only, `gpio.c:379`; its comment block `gpio.c:352-378` takes the name from the old
  "P0_14" spelling) [W]: GPIO0[14] is **P2_10** = `FPA_EN`; e.g. `fpa_en_set`. Same family as W4.
- **`streaming_disable`** (the 9 Hz 1.0.3.0 inventory `targets/compact_pro_9hz_1_0_3_0/functions.csv`, body of
  `device_set_streaming_off`, runtime 0x1008607A) [M]: it **starts** streaming (bus pins on, MCLK on, reset
  released); same family as M8.
- **`creg_board_t` / `info->creg[]` / `PERIPH_MSG_CREG0..3`** in `peripherals_init` (1.0.3.x, `periph_init.c:202`)
  [W, not a pin]: the block at 0x40045000 is the OTP.
- 1.0.3.0 has no `gpio_display_enable_set` / `scu_display_pins_init` / `gpio_power_reset_set` in its image (inlined
  or hoisted); W1 / M1 / M4 there apply to inline code only.

## 9. Target folder names (done)

| folder | identity from the image | verdict |
|---|---|---|
| `compact_pro_9hz_1_0_3_0` | header version 0x00030001 = **1.0.3.0** (listing 0x1000020C); runs only on PN714 "Compact 80k" (C, D) or PN603 (A); FF flag 0 | right |
| `compact_pro_ff_18hz_1_0_3_0` | 1.0.3.0; FF flag 1 (GetFirmwareInfo +34) | right |
| `compact_pro_9hz_1_0_3_2` | header version 0x02030001 = **1.0.3.2**; FF flag 0 | right |
| `compact_pro_ff_18hz_1_0_3_2` | 1.0.3.2; FF flag 1 (`src/rpc_cmds.c:3401-3429` "this image stores 1 at +34 and +42 (the 9 Hz twin ... stored 0 at +34)") | right |
| `compact_pro_9hz_1_0_3_0_bootloader`, `compact_pro_ff_18hz_1_0_3_0_bootloader` | the first 64 KB of the matching 1.0.3.0 flash dumps | right |

- The 9 Hz / FF pairs differ in no pin and in one reported flag (+34) plus data; the "9hz" / "ff_18hz" parts of the
  names cannot be checked from pins (no frame-rate constant differs in pin or clock code: same PLL0AUDIO record, same
  SGPIO set-up). Nothing suggests a misnaming. The family "compact_pro" is right: the images call PN714 their own
  board ("Compact 80k") and refuse PN297 ("Compact 32k").
- Minor: `s-f/targets/compact_pro_9hz_1_0_3_0/targets/compact_pro_9hz_1_0_3_0/target.json` describes the 9 Hz 1.0.3.0 target as "Seek Compact
  PRO Android UQ-AAA"; the image itself is platform-neutral (it picks iOS / MFi on a PN714 and falls back to Windows
  when no co-processor answers), so "Android" names the unit the dump came from, not the firmware.

## Where I am

All sections done, batch table and Summary written (2026-12-10). Nothing open. Scratch `work/fw_pins/r2f/`:
`dis_scan.py` (scanner), `run9.sh` (dump one function of one image), `dump_*.txt` / `mmio_*.txt` (full dumps and
pin-access lists of the six images and of 4.18.2.0), `lit_*.txt` + `litscan.py` / `litref.py` (coverage),
`cmp_all.txt` + `cmpsets.py`, `fdiff.py`, `pdiff.py`, `mk_base_funcs.py`, `strs.py`. If a follow-up is wanted: the B
hazard note (Q1).
