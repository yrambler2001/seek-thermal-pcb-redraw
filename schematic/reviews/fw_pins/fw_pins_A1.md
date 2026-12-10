# Firmware vs PCB pin check: board A (agent fwA1)

Scope: board A (`pcb_faithful/A/`, the processor board of the Mosaic family, LPC4330FET100 = U2) against three
reconstructed firmwares and their bootloaders:

- `s-f/targets/mosaic_ff_27hz_2_27_1_33` (below: **ff**)
- `s-f/targets/mosaic_18hz_10_9_1_31` (below: **9hz**; the target's own build macro is `FW_TARGET_MOSAIC_9HZ`)
- `s-f/targets/mosaic_8hz_8_108_1_19` (below: **8hz**)
- bootloaders `s-f/targets/mosaic_ff_bootloader`, `s-f/targets/mosaic_9hz_bootloader`,
  `s-f/targets/mosaic_8hz_8_108_1_19_bootloader`

Every connector pin is followed into the four sensor boards A pairs with (S206_full, S206_half, S304_full,
S304_half; `schematic_common/pairs/<S>+A.yaml`). Read-only on both repositories; this file is the only output.

## Summary

**Verdicts** (64 U2 balls that either side uses, one row each in sections 3-8; balls unused on both sides and pure
supplies not counted):

| Verdict | Count | Balls |
|---|---|---|
| AGREE | 40 | the 304 bus (G2 G1 K8 H9 G10 G7 F5 G9 J8 J4 J7 K10 J9), SPI / select (K2 K1 A8 A10 H1 B10), K4, K3, SPIFI (E7 A7 D7 C7 B7 B8), USB0 (E1 E2 E3 F3), straps (F9 F8 F6 G5 C9), C6, C10, XTAL1 / 2 |
| NAME | 6 | J5 (`ARESET_N`), E8 (`FPA_EN`), D8 H10 D9 D10 (`FLAG+` / `FLAG-`) |
| CONFLICT | 3 | K7 + H6 (8hz's buck MODE), K6 (8hz's CLK2) |
| CODE-ONLY | 5 | D6 E6 G4 (MFi probe), H4 G6 (8hz parks them) |
| PCB-ONLY | 10 | H8, J1, J2 (parked third balls of RW / SCLK / SCT_NSS), F1 USB0_ID, H2 C4 G3 H3 A6 B6 (debug / reset) |

Three of the AGREE balls (K1, A8, A10) conflict with **one pair only**, A + S304_full (conflict 3 below).

**Conflicts** (all LIVE):
1. **8hz drives the buck MODE on P1_12 (K7), board B's wiring; A has it on P1_10 (H6).** On A, 8hz never controls
   U4's MODE (left at P1_10's reset pull-up against R1 237k) and drives A's FRAME net (J3.19) as a GPIO output;
   harmless with the 206 boards (FRAME open there), wrong for a 304 board. ff / 9hz use H6 correctly.
2. **8hz sets CLK2 (K6) to CLKOUT** (`SFSCLK_2` = 0x19, never changed), so it outputs the 60 MHz sensor clock
   whenever streaming runs; A ties K6 to GND (so do B, C, D).
3. **ff / 9hz with S304_full:** every boot (and every backup) runs the sensor-flash probe on SSP0 and then leaves
   P2_13 (A10, `SCT_NSS`) a GPIO output HIGH for good; S304_full ties P3.10 (nSS), P3.4 (MOSI), P3.6 (SCLK) and
   P3.14 (MISO) to GND, so A10 is shorted high-to-GND permanently and K1 / A8 toggle into GND during each transfer.
   With the other three sensor boards the same code is correct (the half boards' OR-gated flash CS, R6 / R7, the
   FLASH_VCC from the FPA_EN LDO all match the firmware's sequence exactly).

**Straps:** A reads as **model 603, revision 0** in all three firmwares (ff / 9hz: P6_5 open = 1, P6_9 GND = 0,
then the P1_0-P2_9 link passes the continuity test; 8hz: P6_9 GND; revision balls P6_4 / P6_1 / P6_11 all GND).
603 = the plain USB platform, which fits A (no MFi chip). Silk says "PCB604 Rev B": the firmware's numbering is its
own. **Boot pins:** P2_9 = P2_8 = HIGH is no Table 5 mode, so A must boot from OTP BOOT_SRC = SPIFI, which is what
all three bootloaders assume. **Sensor detection:** only the 8hz bootloader reads the sensor board (sensor-flash
JEDEC id + DATA0 level -> mode 0-3; mode 3 = flash and DATA0 low boots the slot's +0x10000 image); the applications
only use the sensor-board flash as a backup of A's own image.

**Which board each firmware drives** (section 0.3): ff = 320 x 240 at 27 Hz with a 72 MHz MCLK -> S304_full (or
D's S304_full_27); 9hz = 320 x 240 with a 48 MHz MCLK -> S304_half (its 24 MHz X1 gives 8.85 FPS) or S304_full;
8hz = 206 x 156 over SPI (die as master, LPC SSP0 slave + SCT) with a 60 MHz MCLK -> S206_half (16 MHz X1: 8.6 FPS)
or S206_full. The die frame lengths from the firmware docs (2.71 M / 1.86 M clocks) reproduce the user's 9 FPS /
8 FPS for the half boards' X1.

**Questions for the user**
1. S304_full + A: which firmware does that camera run? If ff or 9hz, conflict 3 says S304_full's grounded SPI pins
   (stop S2 answer 7a) should be re-checked on the photos - or that camera ran something else.
2. K6 (CLK2) tied to GND on all four main boards while 8hz drives CLKOUT on it: re-check the tie, or accept it as the
   original's behaviour?
3. 8hz's buck MODE on K7 (B's wiring): accept that 8.108.1.19 leaves A's buck mode uncontrolled (and drives J3.19),
   or is 8hz perhaps not an A firmware after all (it does read A correctly as model 603 and drives A's ARESET_N /
   FPA_EN pins)?
4. The P2_9-P1_0 net (now `Net-(U2G-P1_0)`): name it `SCT_SSEL` (its 8hz function) or keep the neutral `P2_9_P1_0`?
5. ff (27 Hz) needs an MCLK-fed 304 die: was the ff image taken from an A + S304_full camera or from D + S304_full_27?

## Progress

- [x] 0. Sources and identification (which bootloader goes with which firmware; which sensor each firmware drives)
- [x] 1. PCB side: every LPC4330 ball of A, connector J3 pin map into the four sensor boards
- [x] 2. Straps: board model / revision straps, boot pins, sensor detection
- [x] 3. Sensor interface (SGPIO data, pixel clock, sync, sensor serial bus, reset, power)
- [x] 4. SPIFI flash
- [x] 5. USB
- [x] 6. I2C / MFi
- [x] 7. Shutter, buck mode, clock pins, other configured balls
- [x] 8. Remaining balls
- [x] 9. Differences in pin use between the three firmwares
- [x] 10. Devices the firmware talks to vs parts on the board
- [x] 11. Naming proposals

## 0. Sources and identification

### 0.1 How the firmware was read

- The IDA listings `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.asm` are the truth. Every code line that
  names an SCU / GPIO / SGPIO / SSP / I2C / SCT / PIN_INT register was listed per function (scratch
  `work/fw_pins/fwA1/asm_refs.py`, outputs `refs_<t>.txt`). Accesses through a computed base (the code often derives
  the SCU base as `GPIO_BASE - 0x6E000`) were read by hand at their sites.
- The C (`src/*.c`) gives the names; it is byte-exact to the listing (each target's `make target-verify-image`), but
  its comments are inherited from Compact PRO / Compact XR and several are wrong about pins (section 11.2).
- ff and 9hz are the same program for pins: `src/gpio.c`, `src/periph_init.c`, `src/app_init.c`, `src/xflash.c`,
  `src/i2c.c`, `src/device.c` differ only in addresses (`FW_REV3` arms), and the per-function list of pin register
  references is identical line for line. They differ in clocks, frame timing and the stream code (section 9).
- 8hz is a different lineage: a fork of the Compact 32K / Compact XR code (`codegen/docs/recon/donor-fork/
  MOSAIC_8_108_1_19_LOG.md` hop 1: layout and bodies cloned from `compact_8hz_4_8_1_9`), with the Mosaic sensor-flash
  driver added. Its C tree still holds the SGPIO bodies of the 304 firmwares (`src/gpio.c` `sgpio_pin_config`,
  `sgpio_pin_setup`, ...), but they are not in its image: the listing has no write to SFSP1_13..16, P0_1, P2_0, P2_1
  or P2_6 and no SGPIO register access. Only what the listing contains is counted as LIVE for 8hz.

### 0.2 Which bootloader goes with which firmware

Checked by the bootloader image inside each firmware's base folder (`base/<t>/bootloader_to_be_reconstructed.bin`,
sha256) and each bootloader target's `base` link:

| Bootloader target | Its `base` link points at | Image sha256 (16) | Same as the bootloader in | Build |
|---|---|---|---|---|
| `mosaic_ff_bootloader` | `targets/mosaic_ff_27hz_2_27_1_33/base` | fb2f839e0e4f3182 | ff | Jan 7 2019 (README) |
| `mosaic_9hz_bootloader` | `targets/mosaic_18hz_10_9_1_31/base` | 8f5f3c1b1c86f287 | 9hz | May 7 2018 (README) |
| `mosaic_8hz_8_108_1_19_bootloader` | `targets/mosaic_8hz_8_108_1_19/base` | c93b7141d5e51a69 | 8hz | (DIFFERENCES_FROM_CLEAN.md) |

So the pairing in the prompt is right: ff + `mosaic_ff_bootloader`, 9hz + `mosaic_9hz_bootloader`, 8hz +
`mosaic_8hz_8_108_1_19_bootloader`. Pins the bootloaders touch:

- `mosaic_ff_bootloader` and `mosaic_9hz_bootloader`: only the six SPIFI pins P3_3..P3_8 (`src/boot_main.c:344-349`,
  ff listing `bootloader_to_be_reconstructed.asm` lines 1171-1181: P3_3/P3_5/P3_6/P3_7 = 0xD3, P3_4 = 0xF3,
  P3_8 = 0x13), then they boot from SPIFI (`inc/bootloader.h`: bootloader at 0x14000000, slots at 0x14030000 /
  0x14050000).
- `mosaic_8hz_8_108_1_19_bootloader`: the same SPIFI pins (`src/boot_select.c:196-201`) **and** a board probe
  `board_boot_mode` (`src/boot_select.c:286-328`, image `sub_14000AB8`) that reaches through the connector into the
  sensor board (section 2.3).

### 0.3 Which sensor / sensor board each firmware drives

| | ff (2.27.1.33) | 9hz (10.9.1.31) | 8hz (8.108.1.19) |
|---|---|---|---|
| Build target string (`docs/EMULATOR_CORPUS.md` table, footer) | `30_STARTER_KIT-27HZ-SENSOR-FLASH` ("Mosaic 320x240 FF") | `80K_4330_J30-9HZ` ("Mosaic 320x240") | "32k Starter Kit", trace "Seek Thermal 32K Firmware (RELEASE)", model number "LW-AAAX" (`MOSAIC_8_108_1_19_LOG.md` hop 1; listing pool at 0x100057B0) |
| Resolution | 320 x 240 (line widths 324 / 342 words, `src/frame.c:684-720`) | 320 x 240 (same, `src/frame.c:582-618`) | 206 x 156 ("32K"; the capture TX ring has 156 line slots, `src/capture_engine_target.c:913-925`) |
| Capture path | SGPIO 8-bit parallel: DATA0-7 on SGPIO0-7, clock SGPIO10 = P1_14 (PCLK), qualifier SGPIO8 = P1_12 (FRAME), frame / line syncs on PIN_INT0-3 (FRAME, RW) | same | SSP0 as a **14-bit SPI slave** (the die is the master: it drives SCLK and nSS), SCT + GPDMA; no SGPIO |
| Sensor clock on CLK0 (K3) | audio PLL M 6, PDEC 0x42 (P 2) -> **72 MHz** | M 6, PDEC 1 (P 3) -> **48 MHz** (the code's own rate word: 48,000,000) | M 10, P 4 -> **60 MHz** (the code's own rate word: 60,000,000) |
| Crystal the code assumes | 24 MHz (`OscRateIn` = 0x016E3600, `src/data_unattributed.c:81`) | 24 MHz (`src/data_unattributed.c:88`) | 24 MHz (`src/app_init.c:355`, printed as "OscRateIn=") |
| Sensor-board flash (SSP0) | yes, mirror of the SPIFI image (`src/app_init.c:224-248`) | yes (same code) | yes (`src/app_init.c:551-577`) and the bootloader's probe |
| Fits (A's pairs) | **S304_full** (die clocked by A's MCLK) | **S304_half** (flash; X1 fixes the rate) or S304_full | **S206_half** (flash; X1 fixes the rate) or S206_full |

How the clock numbers were made: `src/clocks.c:754-770` (ff / 9hz) and `src/clocks.c:478-500` (8hz) program
PLL0AUDIO from the crystal (`cgu_config_base_clock(6, 1, ...)`) and route it to `CLK_BASE_OUT` (index 20), which
`SFSCLK_0` = 0xD1 / 0xF1 (function 1, CLKOUT) puts on CLK0. MDEC / PDEC decode with the code's own LFSR (scratch
check: MDEC 15 = M 6, MDEC 255 = M 10, PDEC 1 = P 3, PDEC 2 = P 4; ff's PDEC 0x42 = P 2 is `docs/FRAME_RATE.md`'s
decode, confirmed there by the measured 1.5x frame rate against P 3). Fout = 2 x M x Fin / (2 x P) with Fin = 24 MHz
gives 48 / 60 MHz, the two rate words the vendor code itself stores, and 60 MHz is also what
`docs/HARDWARE_BRINGUP.md` 18.1 reads on a running Compact 32K. `docs/FRAME_RATE.md` 2.3 gives 12 / 18 MHz for the
same settings because it assumes a 12 MHz crystal (its own "still open" list says the absolute values rest on that);
the ratios agree.

A cross-check of the user's X1 facts falls out of this (not part of the pin check, but it decides the pairing):
- 304 die: 17.68 fps at 48 MHz (FRAME_RATE.md, Compact PRO, same 24 MHz crystal) = ~2.71 M clocks a frame.
  S304_half's 24 MHz X1 then gives **8.85 FPS** (the user: 9 FPS); A's 72 MHz MCLK (ff) gives **26.6 FPS** (27 Hz).
- 206 die: 31.06 ms at 60 MHz (HARDWARE_BRINGUP.md 18.3, Compact 32K) = ~1.86 M clocks a frame. S206_half's 16 MHz
  X1 then gives **8.6 FPS** (the user: 8 FPS); A's 60 MHz MCLK (8hz) gives 32 FPS, which the 8 Hz products publish
  every fourth frame (`docs/FPS_PATCH_ALL_FIRMWARES.md`: "Normal (IP 8) 8.0 -> 32.2 fps" when patched).
- So: ff (27 Hz) needs a 304 die clocked from A's CLK0 = S304_full (A) or S304_full_27 (D's pair); on S304_half
  R1 is not fitted and the die would run at its X1's 8.85 FPS whatever ff sets. 9hz fits S304_half (native 8.85
  FPS) and S304_full (48 MHz, 17.7 FPS native; whether 9hz publishes every second frame as the Compact PRO 9 Hz image
  does, `docs/FRAME_RATE.md` finding 9, was not checked). 8hz fits S206_half and S206_full.

Whether the firmware detects the sensor board: see 2.3 (the 8hz bootloader does; the applications only probe the
sensor-board flash for the image mirror and do not branch on the board type).

## 1. PCB side

### 1.1 Board A facts used

- U2 LPC4330FET100; X1 24 MHz crystal (Murata XRCGB24M000F0L00R0) - matches all three firmwares' 24 MHz.
- U5 W25Q32JV (SPIFI, 4 MB) on P3_3..P3_8; U4 TPS62590 buck, MODE pin = net BUCK_MODE = U2.H6 (P1_10) with R1 237k
  to GND; U1 LP5907-2.8; J2 micro-USB through L3 (ECMF02-4CMX8); J1 debug / USB pads; J3 DF40C 24-way receptacle to
  the sensor board. No DNP parts. No auth chip (no U6), I2C0 balls D6 / E6 open.
- Silk: "PCB604" / "Rev B" / "15 Mar 2016" (root `README.md`, step 7a).
- Nets: `A/decisions/nets.yaml` (names unified 2026-12-04, `schematic/rename/A_nets.yaml`). Open U2 balls: A9 B4 B5 B9
  C3 C5 D6 E6 E9 E10 F7 F9 G4 G6 H4 H5 H7 J10 K9.

### 1.2 J3 pin by pin into the four sensor boards

Mating: P3 even n <-> J3 26 - n, odd n <-> J3 24 - n (`schematic_common/pairs/*.yaml` `mate`). "open" = a one-pad net
on the sensor board. Sensor-board parts: `<S>/decisions/nets.yaml`, `<S>/decisions/parts/*.yaml`.

| J3 | A net | A side (U2 ball, port pin, series part) | S206_full | S206_half | S304_full | S304_half |
|---|---|---|---|---|---|---|
| 1 | DATA7 | L5 4-5 -> G9 P2_6 | open | open | L3 -> die 5 (CAM_DATA7) | L3 -> die 5 |
| 2 | GND | GND | GND | GND | GND | GND |
| 3 | DATA6 | L5 3-6 -> F5 P2_2 | open | open | die 6 | die 6 |
| 4 | VIN_A | VIN through L27; U1 IN / EN | U2 LDO IN, C3 | U2 LDO IN, C3 | U2 LDO IN, C3, TP6 | U2 LDO IN, C3 |
| 5 | DATA5 | L5 2-7 -> G7 P2_1 | open | open | die 7 | die 7 |
| 6 | FLAG+ | D8 P2_3 direct; H10 P1_17 via R8 100R; C3 100n to FLAG- | TH2 | TH2 | TH2 | TH2 |
| 7 | DATA4 | L5 1-8 -> G10 P2_0 | open | open | die 8 | die 8 |
| 8 | FLAG- | D9 P2_4 direct; D10 P2_5 via R9 100R | TH1 | TH1 | TH1 | TH1 |
| 9 | DATA3 | L2 4-5 -> H9 P1_16 | open | open | die 9 | die 9 |
| 10 | ARESET_N | J5 P1_9 + K4 P1_6 | die 7 | die 7; U4 (74AHC1G32) in A; R7 22k to GND | L1 -> die 13 | L1 -> die 13; U4 in A; R7 22k to GND |
| 11 | DATA2 | L2 3-6 -> K8 P1_15 | open | open | die 10 | die 10 |
| 12 | MISO | R2 100R -> K2 P1_1 (BOOT0) | R3 100r -> die 9 | R3 -> die 9; U3 flash SO | **GND** | U3 flash SO |
| 13 | DATA1 | L2 2-7 -> G1 P0_1 | open | open | die 11 | die 11 |
| 14 | FPA_EN | E8 P2_10 | U2 LDO EN, R5 22k to GND | same | same (+ TP1) | same |
| 15 | DATA0 | L2 1-8 -> G2 P0_0 | open | open | die 12 | die 12 |
| 16 | SCT_NSS | A10 P2_13 + J2 P1_4 | R3 -> die 8 | R3 -> die 8; U4 in B; R6 22k to FLASH_VCC | **GND** | U4 in B; R6 22k to FLASH_VCC |
| 17 | GND | GND | open (P3_7) | open (P3_7) | GND | GND |
| 18 | MCLK | R4 100R -> K3 CLK0 | die 12 direct | R1 (not fitted); die clocked by X1 16 MHz | R1 51R -> die 17 | R1 (not fitted); die clocked by X1 24 MHz |
| 19 | FRAME | J4 P1_5 + J7 P1_11 + K7 P1_12 | open | open | L1 -> die 14 | L1 -> die 14 |
| 20 | SCLK | A8 P3_0 + J1 P1_3 | R3 -> die 11 | R3 -> die 11; U3 SCLK | **GND** | U3 SCLK |
| 21 | RW | H8 P1_13 + J9 P6_2 + K10 P1_20 | open | open | L1 -> die 15 | L1 -> die 15 |
| 22 | MOSI | K1 P1_2 (BOOT1) | R3 -> die 10 | R3 -> die 10; U3 SI | **GND** | U3 SI |
| 23 | PCLK | J8 P1_14 | open | open | L1 -> die 16 | L1 -> die 16 |
| 24 | GND | GND | GND | GND | GND | GND |

Where the four boards differ (as it matters to the firmware):
- **206 boards**: the die talks SPI on J3.12 / .16 / .20 / .22 (MISO / nSS / SCLK / MOSI through R3 100r); the parallel
  bus (DATA0-7, PCLK, FRAME, RW) and P3.7 are open. S206_half adds the MX25L3233F flash on the same SPI lines, its CS#
  from U4 = ARESET_N OR nSS (so the flash is selected only while ARESET_N and nSS are both low), powered from
  FLASH_VCC = +2V8_CAM through R2 (so only while FPA_EN is high), and clocks the die from X1 (R1 not fitted).
  S206_full also carries an unfitted 12-way FPC J1 on the same lines.
- **304 boards**: the die talks the 8-bit parallel bus through L1 / L2 / L3. **S304_full ties MISO / nSS / SCLK / MOSI
  to GND** (the user's stop S2 answer 7a: "as read") and takes MCLK through R1 51R; S304_half puts the flash on the
  SPI lines (CS# = ARESET_N OR nSS as on S206_half, U4 / R6 / R7) and clocks the die from X1 (R1 not fitted).
- All four: FLAG+ / FLAG- to the shutter coil (TH2 / TH1), FPA_EN to their own LP5907 (22k pull-down), VIN_A to it.

## 2. Straps

### 2.1 Board model and revision straps

**ff and 9hz** (`src/periph_init.c:45-265`, listing ff `sub_10004E78`, 9hz `sub_10004E38`), run once from
`app_init` (`src/app_init.c:175`):

1. P6_5 (GPIO3[4]) and P6_9 (GPIO3[5]) are set to SFS 0x40 (GPIO, input buffer, **pull-up on**) and read:
   `strap_code = P6_9 | P6_5 << 1`. 3 -> model 297, 1 -> 714, 0 -> 0 (unknown), 2 -> step 2.
2. Code 2 only: a continuity test between P1_0 (GPIO0[4], driven) and P2_9 (GPIO1[10], read against the opposite
   internal pull): P1_0 high with P2_9 pulled down, then P1_0 low with P2_9 pulled up (`src/periph_init.c:129-153`).
   Both follow -> **603**, else 714.
3. Revision for 603 / 714: P6_4 (GPIO3[3]) bit 2, P6_1 (GPIO3[0]) bit 1, P6_11 (GPIO3[7]) bit 0, pull-up on while
   read, then parked at 0x58 (pull-down) (`src/periph_init.c:234-261`). (297 reads P1_7..P1_10, 368 reads P6_1..P6_3:
   other models.)

What A gives: P6_5 (F9) **open** -> reads 1; P6_9 (F8) **GND** -> 0; code 2. P1_0 (H1) and P2_9 (B10) are **joined
only to each other** (net `Net-(U2G-P1_0)`), so the test passes -> **model 603** (0x25B). P6_4 (F6), P6_1 (G5),
P6_11 (C9) all **GND** -> **revision 0**.

**8hz** (`src/app_init.c:428-485`, listing `sub_10005540` lines 15903-16000): only P6_9 (pull-up on): high -> 297,
low -> 603. Revision for 603: P6_11 bit 0, P6_1 bit 1 (then parked at 0x10). A: P6_9 GND -> **603**, revision **0**.
P6_5, P6_4 and the P1_0 / P2_9 test are not used.

What the model does on A:
- ff / 9hz: 603 -> `usb_set_state(TARGET_PLATFORM_USB)`, `app_init` returns 1 (`src/app_init.c:294-306`): a plain
  USB camera, streams on bulk IN 0x81 without the iAP / MFi link (`docs/MFI_I2C_BRINGUP.md` 3.2). 714 would be the MFi
  platform. A has no MFi coprocessor, so 603 is the right model for this board.
- 8hz: the platform comes from the I2C probe instead (`src/app_init.c:590-604`); with no chip on A it is USB.
- Both: model 603 selects the pin set GPIO1[2] (P1_9, sensor reset) and GPIO0[14] (P2_10, sensor power) - section 3.

Silk check: the board says "PCB604 Rev B"; the firmware calls it model 603, revision 0. The firmware's model codes
are its own numbering, not the silk number (B / C / D carry other marks), and revision 0 is simply "all three
revision straps grounded"; nothing in the code maps revision 0 to a letter. No conflict, but "603" vs "PCB604" is
worth a line in the naming notes.

A note for the other boards' agents (not checked further here): D ties P6_5 to GND and P6_9 to VDD -> ff / 9hz read
714 (the MFi platform); B leaves both open -> 297; 8hz reads B as 297 and D as 297 too (P6_9 high).

### 2.2 LPC4330 boot pins (datasheet Table 5) vs the boot source the firmware assumes

| Boot pin | Ball | A | Level at reset |
|---|---|---|---|
| P2_9 BOOT3 | B10 | joined to P1_0 only; both have the reset pull-up | HIGH |
| P2_8 BOOT2 | C6 | VDD | HIGH |
| P1_2 BOOT1 | K1 | J3.22 MOSI direct | sensor board: GND on S304_full; flash SI / die input on the others (pull-up -> HIGH) |
| P1_1 BOOT0 | K2 | R2 100R -> J3.12 MISO | GND on S304_full; flash SO / die output on the others |
| P2_7 ISP | C10 | VDD | HIGH = no ISP |

Table 5 has no mode with P2_9 = P2_8 = HIGH (USART3 is HLLL; every other mode has P2_9 LOW), so A cannot boot by the
pins; it needs the OTP BOOT_SRC bits programmed (Table 4: 0010 = SPIFI). All three bootloaders and applications
assume SPIFI: the bootloaders set P3_3..P3_8 to their SPIFI functions and run from the 0x14000000 window; the
applications run from SPIFI and never touch P3_3..P3_8 or any boot pin as a boot pin. **AGREE**, on the condition that
BOOT_SRC is programmed (the sensor board can then not disturb the boot through K1 / K2).

### 2.3 Sensor / module detection through the connector

- **8hz bootloader** (`src/boot_select.c:286-328`, image `sub_14000AB8`) - yes, it detects the sensor board:
  1. P1_9 (ARESET_N) GPIO output low, P2_10 (FPA_EN) GPIO output high (powers the sensor-board LDO, so the half
     boards' flash gets FLASH_VCC and its CS gate is open), P2_13 GPIO output (CS), SSP0 on P1_1 / P1_2 / P3_0, wait
     1,440,000 cycles, JEDEC read (0x9F). Any id other than 0x000000 / 0xFFFFFF counts as found -> bit 1.
  2. P0_0 (GPIO0[0], DATA0 through L2 -> J3.15) with its pull-up, read after 100 us: low -> bit 0.
  3. mode 3 (flash found **and** DATA0 low) boots the slot + 0x10000 image; modes 0-2 boot the slot itself.
  On A's pairs: S206_half -> flash (MX25L3233F, C2 20 16) found, DATA0 open = high -> mode 2. S304_half -> flash
  found, DATA0 = the die's output while held in reset (level not known) -> mode 2 or 3. S206_full -> MISO = the
  die's land 9 through R3; if the die leaves it undriven in reset, P1_1's pull-up gives 0xFFFFFF -> not found; DATA0
  open -> mode 0. S304_full -> MISO on GND -> 0x000000 -> not found; DATA0 from the die -> mode 0 or 1. So the bootloader can tell "206 half" from "304
  half" (and a board with no flash), and the only thing it changes is which image of the slot it boots.
- **ff / 9hz bootloaders**: no probe (SPIFI pins only).
- **All three applications**: power up the sensor-board flash bus (`xflash_bus_power_up`, ff `sub_100059A6`, 9hz
  `sub_10005966`, 8hz `sub_10003454`), read the JEDEC id, and if a part answers read a 160-byte manifest at flash
  offset 0x10000; if its magic is 0xE5BBF702 and the SPIFI blocks' checksum moved, restore those blocks from the
  sensor flash (`src/app_init.c:224-248` ff / 9hz, `:551-577` 8hz). This is a backup / restore of A's own firmware
  image kept on the sensor board, not a branch on the board type: nothing else depends on whether the flash answered.
- No firmware reads an id strap through the connector other than DATA0 in the 8hz bootloader. The sensor die itself
  is not identified by any pin (the 206 die's SPI stream and the 304 die's parallel stream carry their own headers;
  not part of this check).

## 3. Sensor interface

SFS values are decoded as MODE[2:0] (function), EPD bit 3 (pull-down on), EPUN bit 4 (pull-up OFF), EHS bit 5,
EZI bit 6 (input buffer), ZIF bit 7; so 0x40 = F0 + pull-up + input, 0x58 = F0 + pull-down + input, 0x50 = F0, no
pull, input, 0x10 = F0, no pull, output use. Functions from datasheet Table 3 (TFBGA100), parsed in
`work/schematic/sy1/ds_funcs.json`. "ff/9hz" = both 304 firmwares (identical pin code); file:line are ff's, the 9hz
lines are the same functions (9hz listing addresses in brackets where given).

### 3.1 The 304 parallel bus (ff / 9hz: LIVE on every model; 8hz: not used)

`sgpio_pin_config` (`src/gpio.c:441-485`, ff `sub_10005AF4`) parks the bus as inputs, `sgpio_display_init`
(`:492-576`, ff `sub_10005BF0`) programs the slices and the pin interrupts, `sgpio_pin_setup` (`:593-658`, ff
`sub_10005EB4`) switches the pins to SGPIO and arms PIN_INT0-3 when streaming starts (`src/device.c:115-129`). The
slices run on an external clock: `SGPIO_MUX_CFG` = 0x65 (`src/gpio.c:527`) = clock pin SGPIO10, qualifier pin SGPIO8;
`SLICE_MUX_CFG` = 0x1C4 = 8-bit parallel, qualifier inverted.

| Ball | Port pin | ff / 9hz | 8hz | A net -> sensor | Verdict |
|---|---|---|---|---|---|
| G2 | P0_0 | 0x53 = F3 SGPIO0, input (`gpio.c:601`) | app: untouched; bootloader: read as GPIO0[0] with pull-up (2.3) | DATA0 (L2) -> J3.15 -> 304 die 12 | AGREE |
| G1 | P0_1 | 0x53 SGPIO1 | untouched | DATA1 -> die 11 | AGREE |
| K8 | P1_15 | 0x52 = F2 SGPIO2 | untouched | DATA2 -> die 10 | AGREE |
| H9 | P1_16 | 0x52 SGPIO3 | untouched | DATA3 -> die 9 | AGREE |
| G10 | P2_0 | 0x50 = F0 SGPIO4 (parked 0x5C = GPIO5[0] input, pull-down) | untouched | DATA4 (L5) -> die 8 | AGREE |
| G7 | P2_1 | 0x50 SGPIO5 | untouched | DATA5 -> die 7 | AGREE |
| F5 | P2_2 | 0x50 SGPIO6. OTHER-MODEL: model 297 makes it GPIO5[2] output, "display enable" (`gpio.c:241-244, 408-411`) | OTHER-MODEL only (297, `app_init.c:494-496`) | DATA6 -> die 6 | AGREE (the 297 arm would fight DATA6; not taken on A) |
| G9 | P2_6 | 0x50 SGPIO7 | untouched | DATA7 -> die 5 | AGREE |
| J8 | P1_14 | 0x56 = F6 SGPIO10 = the slices' clock (`gpio.c:610`) | untouched | PCLK -> die 16 (L1) | AGREE |
| K7 | P1_12 | 0x56 SGPIO8 = the slices' qualifier (`gpio.c:609`) | **GPIO1[5] output = buck MODE** (section 7.2) | FRAME -> die 14 | ff / 9hz AGREE; 8hz CONFLICT (7.2) |
| J4 | P1_5 | 0x40 GPIO1[8] input, pull-up; PIN_INT0 (PINTSEL 0x28) **rising** (`gpio.c:611-626`) | 0x50 GPIO1[8] input, no pull (`app_init.c:512`) | FRAME | AGREE |
| J7 | P1_11 | 0x40 GPIO1[4]; PIN_INT1 (0x24) **falling** (`gpio.c:613-626`) | untouched | FRAME | AGREE |
| K10 | P1_20 | 0x40 GPIO0[15]; PIN_INT2 (0x0F) **rising** (`gpio.c:627-642`) | untouched | RW -> die 15 | AGREE |
| J9 | P6_2 | 0x40 GPIO3[1]; PIN_INT3 (0x61) **falling** (`gpio.c:629-642`). OTHER-MODEL: model 368's revision strap | untouched | RW | AGREE |
| H8 | P1_13 | parked 0x58 (GPIO1[6] input, pull-down) in `sgpio_pin_config` only; never read | untouched | RW | PCB-ONLY (parked) |

Why A joins three balls on FRAME and three on RW: the firmware takes each edge on its own pin interrupt (FRAME
rising on P1_5, falling on P1_11; RW rising on P1_20, falling on P6_2) and FRAME is also the SGPIO qualifier
(P1_12); the third RW ball (P1_13 = SGPIO9) is unused by these firmwares. On RW the code leaves one internal
pull-down (P1_13) against two pull-ups (P1_20, P6_2); the die drives RW, so this is harmless.

On the 206 boards these nine nets are open at the sensor end: with 8hz they stay at their reset pull-ups (except
P1_5 no pull, P1_12 driven: 7.2); nothing floats.

### 3.2 The SPI lines: sensor-board flash (all three) and the 206 die (8hz)

Two users of the same four lines:
- **xflash** (all three applications, and the 8hz bootloader): SSP0 **master**, 8 bit, CPOL 0 / CPHA 0, 10 MHz,
  software CS on GPIO1[13] = P2_13 (`src/xflash.c:289-313, 741-799`; ff `sub_100059A6`, 9hz `sub_10005966`, 8hz
  `sub_10003454`; 8hz bootloader `src/boot_select.c:292-313`). `xflash_bus_power_up` also drives P1_9 = ARESET_N low
  (`gpio_1000569C(1)`), which is exactly what the half boards' 74AHC1G32 needs to pass nSS to the flash's CS#.
- **8hz capture** (`src/capture_engine_target.c:255-283, 782-988`, image `sub_10002F14`, `sub_10002F50`,
  `sub_10003398`): SSP0 as a **14-bit slave** fed by GPDMA; the die is the SPI master. The SCT makes the SSP0 select
  from the die's nSS (CTIN_4 on P2_13) and the sensor reset (CTIN_5 on P1_6), and outputs it on CTOUT_3 = P2_9, which
  A's P2_9-P1_0 link brings back into P1_0 = SSP0_SSEL. GIMA `CTIN_4_IN` = `CTIN_5_IN` = 4 (synchronised pin input).

| Ball | Port pin | ff / 9hz | 8hz | A net -> sensor | Verdict |
|---|---|---|---|---|---|
| K2 | P1_1 (BOOT0) | xflash: 0x45 = F5 SSP0_MISO, input, pull-up (`xflash.c:298`) | xflash: same; capture: 0x05 SSP0_MISO **output** (slave) (`capture_engine_target.c:984`); idle 0x40 | MISO (R2 100R) -> S206: die 9 (+ S206_half flash SO); S304_half: flash SO; **S304_full: GND** | AGREE (S304_full: input on GND, harmless; the probe reads 0x000000 = none) |
| K1 | P1_2 (BOOT1) | xflash: 0x05 = F5 SSP0_MOSI, master output (`xflash.c:299`) | xflash: same; capture: 0x45 SSP0_MOSI **input** (slave); idle 0x40 | MOSI -> S206: die 10 (+ flash SI); S304_half: flash SI; **S304_full: GND** | AGREE; **CONFLICT with S304_full** (driven into GND during every flash transfer) |
| A8 | P3_0 | xflash: 0x04 = F4 SSP0_SCK, master output (`xflash.c:300`) | xflash: same; capture: 0x44 SSP0_SCK input (slave) | SCLK -> S206: die 11 (+ flash SCLK); S304_half: flash SCLK; **S304_full: GND** | AGREE; **CONFLICT with S304_full** (clock driven into GND during transfers; idles low) |
| J1 | P1_3 | untouched (reset: input buffer off, pull-up) | 0x50 GPIO0[10] input, no pull (`app_init.c:508`) | SCLK | PCB-ONLY (parked) |
| A10 | P2_13 | xflash: 0x00 = F0 GPIO1[13] **output**, the flash CS, parked **high** and left so (`xflash.c:301-309, 766`) | xflash: same; capture: 0x41 = F1 CTIN_4 input, pull-up; idle 0x50 input (`capture_engine_target.c:278, 793`) | SCT_NSS -> S206: die 8 (via R3); S206_half / S304_half: U4 input B (OR with ARESET_N) + R6 22k pull-up; **S304_full: GND** | AGREE on the half boards; **CONFLICT with S304_full**: after the first flash access (every boot, `app_init.c:232`) ff / 9hz hold P2_13 HIGH into GND for good |
| J2 | P1_4 | xflash: 0x40 GPIO0[11] input, pull-up (`xflash.c:302`) | xflash: same; app: 0x50 input, no pull | SCT_NSS | PCB-ONLY (parked so it does not fight P2_13) |
| H1 | P1_0 | model probe (2.1): GPIO0[4] output high then low; left a GPIO **output low** for good (`periph_init.c:133-146`; `docs/MFI_I2C_BRINGUP.md` 3.1) | capture: 0x45 = F5 **SSP0_SSEL** input; idle 0x40 (`capture_engine_target.c:265, 986`) | `Net-(U2G-P1_0)`: B10 only | AGREE |
| B10 | P2_9 (BOOT3) | model probe: GPIO1[10] input, pull-down then pull-up; parked 0x40 (input, pull-up) | capture: 0x11 = F1 **CTOUT_3** output (SCT-made select); idle 0x50 (`capture_engine_target.c:282, 795`) | same net, H1 only | AGREE |

So the P2_9-P1_0 link that A (and B, D) carry has two firmware uses: the 603 / 714 tell-apart of the 304 firmwares
and the SCT-to-SSP0 select loop of the 206 firmware. The PCB note on the net ("joined to P1_0 only") is right; it is
not a stray strap.

UNSURE (206 boards): during the flash probe the LPC drives SCLK, MOSI and nSS while the die is held in reset
(ARESET_N low); on the die side these are the die's master outputs through R3 100r. That only works if the die
releases them in reset. S206_half's design (flash on the same lines, CS gated by the reset) says it does; on
S206_full nothing else depends on it. Not checkable from the code.

### 3.3 Sensor control: reset, power, clock

| Ball | Port pin | ff / 9hz | 8hz | A net -> sensor | Verdict |
|---|---|---|---|---|---|
| J5 | P1_9 | 603 / 714: 0x10 GPIO1[2] **output** (`scu_display_pins_init`, `gpio.c:423-431`); `gpio_display_enable_set(e)` writes **!e** (`gpio.c:235-257`, ff `sub_100057A4`): low in standby and during flash access, high while streaming (`device.c:85-129`). OTHER-MODEL: 297 reads it as a revision strap | 603: 0x10 output (`app_init.c:497-499`); same set function; low in `capture_engine_stop`, high from `capture_engine_start`'s caller; bootloader low | ARESET_N -> S206: die 7; S304: die 13 (L1); half boards: U4 input A + R7 22k pull-down | NAME (function agrees: active-low sensor reset) |
| K4 | P1_6 | untouched (reset pull-up, input off) | capture: 0x59 = F1 **CTIN_5** input, pull-down (SCT event 0 = rising, event 4 = low); idle 0x50 | ARESET_N | AGREE (8hz watches its own reset output); PCB-ONLY for ff / 9hz |
| E8 | P2_10 | 603 / 714: 0x10 GPIO0[14] output (`gpio.c:428-430`); `gpio_power_reset_set(1)` drives it **high** + 200 ms (`gpio.c:262-281`, ff `sub_10005800`), called with 1 only (`device.c:89`) | 603: 0x10 output, set high in `app_init` (`app_init.c:500-502`); bootloader: high before the probe | FPA_EN -> sensor LDO U2 EN (R5 22k pull-down) on all four | NAME (function agrees: sensor power enable) |
| K3 | CLK0 | `sgpio_clock_enable`: SFSCLK_0 = 0xD1 = F1 CLKOUT (`gpio.c:213-220`, ff `sub_10005A70`); `CLK_BASE_OUT` <- PLL0AUDIO only while streaming (`clocks.c:754-770`): ff 72 MHz, 9hz 48 MHz | SFSCLK_0 = 0xF1 = F1 CLKOUT, fast slew (`app_init.c:544`); PLL0AUDIO 60 MHz while streaming (`clocks.c:478-500`) | MCLK (R4 100R) -> S206_full: die 12; S304_full: R1 51R -> die 17; half boards: R1 not fitted | AGREE (the connector table calls MCLK "Not Used": true only on the half boards) |

Sequencing checked against the half boards' flash gating: ff / 9hz `app_init` runs `device_mode_init_cycle(1)`
(mode 1 -> FPA_EN high, ARESET_N low; then mode 2, still powered and in reset) before `xflash_bus_power_up`
(`src/app_init.c:219-247`, `src/helpers.c:267-284`); 8hz sets FPA_EN high and ARESET_N low before its flash access
(`src/app_init.c:497-505, 560`), and so does the 8hz bootloader. So FLASH_VCC is up and the CS gate is open whenever
the flash is accessed: the firmware matches U4 / R2 / R6 / R7 on S206_half and S304_half.

## 4. SPIFI flash

| Ball | Port pin | Firmware | A net -> part | Verdict |
|---|---|---|---|---|
| E7 | P3_8 | bootloaders: 0x13 = F3 SPIFI_CS (ff listing `bootloader_to_be_reconstructed.asm` 1181; 9hz `src/boot_main.c:350`; 8hz `src/boot_select.c:201`); applications: untouched | SPIFI_CS -> U5.1 | AGREE |
| A7 | P3_3 | bootloaders 0xD3 = F3 SPIFI_SCK, input buffer, no pull | SPIFI_SCK -> U5.6 | AGREE |
| D7 | P3_7 | 0xD3 SPIFI_MOSI (IO0) | SPIFI_MOSI -> U5.5 | AGREE |
| C7 | P3_6 | 0xD3 SPIFI_MISO (IO1) | SPIFI_MISO -> U5.2 | AGREE |
| B7 | P3_5 | 0xD3 SPIFI_SIO2 | SPIFI_SIO2 -> U5.3 | AGREE |
| B8 | P3_4 | 0xF3 SPIFI_SIO3 (fast slew) | SPIFI_SIO3 -> U5.7 | AGREE |

The spifilib device tables of all five images contain "W25Q32FV" with JEDEC EF 40 16 (`src/spifi_devices.c:242`),
the id the W25Q32JV also returns; size 4 MB matches the flash map (bootloader 0x14000000, slots 0x14030000 /
0x14050000, calibration pages 0x14130000..0x142E0000 in `src/app_init.c:187-216`).

## 5. USB

USB0 runs from the ROM USB stack; the dedicated balls are not configured by the code (`SFSUSB` never written; one
`USB0_PORTSC1` access in ff). A wires USB0_DP / DM (E1 / E2) through L3 to J2, USB0_VBUS (E3) to VBUS, USB0_RREF
(F3) 12k to GND, the PHY supplies through L6 / L7. AGREE. USB0_ID (F1, J2.4): the firmware is a device only and
never reads it - PCB-ONLY. USB1 (E9 / E10): open on A, unused by the firmware.

On A (model 603 / I2C probe failing) all three firmwares come up as a plain USB device (`TARGET_PLATFORM_USB`).

## 6. I2C / MFi

All three firmwares probe an Apple MFi coprocessor at boot: `i2c_init` (`src/i2c.c:256-285`, ff `sub_10002340`;
8hz `sub_10000C94`) sets `SFSI2C0` = 0x808 (both I2C0 pads' input buffers on, standard mode), pulses its reset on
P1_7 = GPIO1[0] (0x10 output, high / low / high, `src/i2c.c:146-166`), reads 8 + 2 bytes; `i2c_deinit`
(`src/i2c.c:170-181`, ff `sub_100023DC`) parks P1_7 at 0x00 (input, pull-up) and leaves `SFSI2C0` as it was.

| Ball | Pin | Firmware (all three) | A | Verdict |
|---|---|---|---|---|
| D6 | I2C0_SCL | I2C0 master, 400 kHz, LIVE | open (no auth chip, no pull-up) | CODE-ONLY |
| E6 | I2C0_SDA | same | open | CODE-ONLY |
| G4 | P1_7 | GPIO1[0] output pulse = the coprocessor's reset (C's `CP_RST`); OTHER-MODEL: 297's revision strap | open | CODE-ONLY |

Effect on A: the transfer fails or times out (100 ms per attempt, `src/i2c.c:373-433`), `g_i2c_init_ok` = 0; ff /
9hz still pick the USB platform from model 603, 8hz picks it from the failed probe. Harmless, but D6 / E6 stay
floating with their input buffers enabled after boot (a few uA at worst); a note, not a conflict.

## 7. Shutter, buck mode, clock pins, other configured balls

### 7.1 Shutter (all three, identical code)

`sensor_gpio_control(sel)` (`src/gpio.c:336-393`, ff `sub_10004D68`, 9hz `sub_10004D28`, 8hz `sub_10004D14`) drives
two complementary pairs, each pair either driven or floated (selector 4 / route 4 = both float):
- pair "high": P2_3 = GPIO5[3] and P2_4 = GPIO5[4], SFS 0x14 = F4, EHD (drive strength) from the route field;
- pair "low": P1_17 = GPIO0[12] (0x10) and P2_5 = GPIO5[5] (0x14), EHD likewise.
For sel <= 1: P2_3 = P1_17 = (polarity == 0), P2_4 = P2_5 = (polarity != 0); for sel 2 / 3 the opposite.

| Ball | Port pin | Firmware | A net | Verdict |
|---|---|---|---|---|
| D8 | P2_3 | high pair, + side | FLAG+ direct | NAME |
| H10 | P1_17 | low pair, + side (same level as P2_3) | FLAG+ through R8 100R | NAME |
| D9 | P2_4 | high pair, - side | FLAG- direct | NAME |
| D10 | P2_5 | low pair, - side (same level as P2_4) | FLAG- through R9 100R | NAME |

The two pins on one net are always driven to the same level, so they never fight: A's wiring (two pins per coil
terminal, one direct for the stroke, one through 100R for the hold, C3 100n across) is an H-bridge the code drives
exactly. The firmware comment's "two coils of a two-phase actuator" (`src/gpio.c:322-326`) is a misreading: the
sensor boards have one coil, TH2 (FLAG+) to TH1 (FLAG-). Function AGREE; the names differ.

### 7.2 Buck converter MODE

| Ball | Port pin | ff / 9hz | 8hz | A | Verdict |
|---|---|---|---|---|---|
| H6 | P1_10 | `gpio_p1_10_set` (`src/gpio.c:197-210`, `sub_10000588`): 0x10 GPIO1[3] output, 1 = forced PWM, from `apply_power_mode` (`src/clocks.c:1004, 1029, 1046, 1064`); LIVE | only as a model-297 revision strap (OTHER-MODEL); **never driven on 603** | BUCK_MODE -> U4.2 MODE, R1 237k to GND | ff / 9hz AGREE (NAME); **8hz CONFLICT** |
| K7 | P1_12 | SGPIO8 (3.1) | `gpio_p1_10_set` in this image writes **P1_12**: 0x10 GPIO1[5] output (`sub_10000A3C`, listing lines 2342-2357; `src/gpio.c:244-258`), from the power manager `sub_10000F08` (1 in one state, 0 in the others) | FRAME (J3.19) | 8hz CONFLICT |

8hz carries the Compact / board-B wiring of the buck MODE (B: BUCK_MODE on K7, H6 on GND). On A it therefore (a)
never controls U4's MODE, which sits at P1_10's reset pull-up against R1 237k (likely high = forced PWM all the
time), and (b) drives A's FRAME net (J3.19, with P1_5 / P1_11 as inputs). With the 206 boards FRAME is open at the
sensor, so (b) is electrically harmless; with a 304 board it would fight the die's FRAME output (not a pairing 8hz
is meant for).

### 7.3 Clock pins and other balls 8hz configures

`app_init` (`src/app_init.c:508-523`, listing 16076-16109) parks a group of EMC / SD pins:

| Ball | Pin | 8hz | ff / 9hz | A | Verdict |
|---|---|---|---|---|---|
| K6 | CLK2 | SFSCLK_2 = 0x19 = **F1 CLKOUT**, pull-down; never changed afterwards, so it outputs `CLK_BASE_OUT` (60 MHz) whenever streaming runs | untouched (reset: F0 EMC_CLK3) | **GND** | **CONFLICT** (8hz drives a 60 MHz clock into a grounded ball while streaming) |
| H4 | PF_4 | 0x19 = F1 GP_CLKIN input, pull-down | untouched | open | CODE-ONLY (harmless input) |
| G6 | P3_2 | 0x1C = F4 GPIO5[9], pull-down, input buffer off | untouched | open | CODE-ONLY (harmless) |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 | untouched | not bonded on TFBGA100 | n/a |

The same CLK2 write sits in the Compact 32K lineage the 8hz image was cloned from; B, C and D also tie K6 to GND
(`schematic/reviews/symbols_sy1.md` section 4), so it is a family-wide question for the user, not an A drafting error.

## 8. Remaining balls

| Ball | Pin | Firmware | A | Verdict |
|---|---|---|---|---|
| F9 | P6_5 | ff / 9hz: model strap, read with pull-up, left at 0x40 (`periph_init.c:65-76`); 8hz: untouched | open -> 1 | AGREE |
| F8 | P6_9 | all three: model strap, read with pull-up, left at 0x40 (`periph_init.c:67-76`; 8hz `app_init.c:433-438, 491-492`) | GND -> 0 | AGREE (the pull-up stays on against GND: ~50 uA, a note) |
| F6 | P6_4 | ff / 9hz: revision bit 2, then parked 0x58; 8hz: untouched | GND -> 0 | AGREE |
| G5 | P6_1 | ff / 9hz: revision bit 1 (parked 0x58); 8hz: revision bit 1 (parked 0x10). OTHER-MODEL: 368 | GND -> 0 | AGREE |
| C9 | P6_11 | ff / 9hz: revision bit 0; 8hz: revision bit 0 | GND -> 0 | AGREE |
| H5 | P1_8 | OTHER-MODEL only (297 revision strap) | open | no live use either side |
| C6 | P2_8 (BOOT2) | untouched | VDD | AGREE (boot pin, 2.2) |
| C10 | P2_7 (ISP) | untouched | VDD | AGREE (no ISP) |
| B1 / C1 | XTAL1 / XTAL2 | `OscRateIn` = 24 MHz in all three (0.3); PLL1 and PLL0AUDIO from the crystal | X1 24 MHz, C20 / C21 18 pF | AGREE |
| H2, C4, G3, H3, A6 | TCK, TMS, TDI, TDO, DBGEN | not used (no SWO / trace setup in any image) | J1 pads, R3 10k pull-ups | PCB-ONLY (debug) |
| B6 | RESET_N | software resets go through the RGU, not the pin | R3 10k, C19, J1.5 | PCB-ONLY |
| A1, A2, A3, B3 | ADC0_x | no ADC / DAC access in any image | GND | no use either side |
| A4, A5, B5, C3, C5 | WAKEUP0, RTCX1, RTCX2, RTC_ALARM, VBAT | no RTC / event-router access | GND / GND / open / open / open | no use either side |
| H7, J10, K9, A9, B9, F7 | P6_0, P1_18, P1_19, P2_11, P2_12, P3_1 | untouched | open | no use either side |
| E9, E10 | USB1_DP / DM | untouched | open | no use either side |

Supply balls (VDDREG, VDDIO, VDDA, VSSIO, VSSA, USB0 supplies): nothing odd for the firmware; the USB0 PHY supply at
+2V8 (below its 3.0 V minimum) is sy1's board note and does not involve the code.

## 9. Where the three firmwares differ in pin use

| Pin use | ff (2.27.1.33) | 9hz (10.9.1.31) | 8hz (8.108.1.19) |
|---|---|---|---|
| Board model | P6_5 + P6_9 + P1_0 / P2_9 continuity test (603 / 714 / 297) | same | P6_9 only (603 / 297) |
| Board revision (603) | P6_4, P6_1, P6_11 | same | P6_11, P6_1 |
| Platform choice | from the model (603 = USB, 714 = MFi) | same | from the I2C probe (chip = MFi, none = USB) |
| Image capture | SGPIO 8-bit: P0_0, P0_1, P1_15, P1_16, P2_0, P2_1, P2_2, P2_6 data; P1_14 clock; P1_12 qualifier; PIN_INT0-3 on P1_5, P1_11, P1_20, P6_2; P1_13 parked | same | SSP0 14-bit slave + SCT + GPDMA: P1_1 MISO out, P1_2 MOSI in, P3_0 SCK in, P1_0 SSEL in, P2_9 CTOUT_3, P2_13 CTIN_4, P1_6 CTIN_5; P1_3, P1_4, P1_5 parked inputs; the parallel-bus balls untouched |
| P1_0 / P2_9 link | model test, then P1_0 left driving low | same | SCT select loop (CTOUT_3 -> SSP0_SSEL) |
| P1_6 | untouched | untouched | CTIN_5 (watches ARESET_N) |
| Buck MODE | P1_10 (A's wiring) | P1_10 | **P1_12** (B's wiring) |
| CLK0 MCLK | SFSCLK_0 0xD1; 72 MHz (PDEC 0x42) | 0xD1; 48 MHz (PDEC 1) | 0xF1; 60 MHz (M 10, P 4) |
| CPU clock (PLL1) | 120 MHz (`src/clocks.c:999, 1059` `FW_REV3` arm) | 96 MHz | (not compared) |
| CLK2, PF_4, P3_2 (+ unbonded P4_7, PF_0, CLK1, CLK3) | untouched | untouched | parked (CLK2 = CLKOUT) |
| Shutter, FPA_EN (P2_10), ARESET_N (P1_9), sensor-flash SPI (P1_1, P1_2, P3_0, P2_13, P1_4), I2C0 + P1_7, SPIFI | same code in all three | | |
| Bootloader pins | SPIFI only | SPIFI only | SPIFI + sensor-board probe (P1_9, P2_10, P2_13, P1_1, P1_2, P3_0, P1_4, P0_0) |

ff vs 9hz: no pin differs. Their differences are clocks (PLL1, PLL0AUDIO PDEC), the frame / stream code
(`src/frame.c`, `src/stream.c`), the sequencer table (28 vs 26 rows, `src/data_unattributed.c`), one SGPIO handler
argument (`src/isr.c:504-508`, 72 vs 171), the watchdog kick period (`src/fsm.c:161`, 0x6E vs 0xFA) and keys / dates.

## 10. Devices the firmware talks to vs the parts

| Device | Firmware expects | Board / pair has | Verdict |
|---|---|---|---|
| SPIFI flash | spifilib table incl. "W25Q32FV" JEDEC EF 40 16 (all five images); 4 MB map | U5 W25Q32JV (EF 40 16, 4 MB) | AGREE |
| Sensor-board flash (SSP0) | EF 70 16 "WX25Q32JV" or C2 20 16 "MX25L3233" (any other id except 0x000000 / 0xFFFFFF = "Default", 4 MB) (`src/xflash_data.c:70-79`); 160-byte manifest at 0x10000, magic 0xE5BBF702 | S206_half / S304_half U3 MX25L3233FZBI-08G (C2 20 16); none on S206_full / S304_full | AGREE (half boards); full boards = "nothing attached" |
| MFi coprocessor (I2C0, 400 kHz) | probed at boot (8-byte id + 2-byte status) | none on A | CODE-ONLY (expected: A is the USB model) |
| Crystal | 24 MHz | X1 24 MHz | AGREE |
| Sensor | ff / 9hz: 320 x 240 on the parallel bus; 8hz: 206 x 156 over SPI | S304 boards: 23-land die (parallel); S206 boards: 18-land die (SPI) | AGREE for the pairings in 0.3; no sensor-id pin is read |

## 11. Naming proposals

### 11.1 One shared name per function (rename nothing; PCB net names per `schematic/reviews/naming_nets.md`)

| Function | PCB name (A) | Firmware name(s) | Proposed shared name |
|---|---|---|---|
| Sensor reset, active low (P1_9; P1_6 the SCT's watch) | `ARESET_N` | `gpio_display_enable_set` / `gpio_1000569C` ("display enable", active low), `scu_display_pins_init` | `ARESET_N` (code: `cam_reset_assert(on)`) |
| Sensor power enable (P2_10) | `FPA_EN` | `gpio_power_reset_set` / `gpio_100056F8` ("power/reset") | `FPA_EN` |
| Shutter coil (P2_3 + P1_17 / P2_4 + P2_5) | `FLAG+` / `FLAG-` | `sensor_gpio_control`, `g_sensor_config.clamp[].high / .low`, "two coils" | `FLAG+` / `FLAG-` (code: `shutter_drive`) |
| Buck MODE (P1_10) | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` | `BUCK_MODE` |
| Sensor master clock (CLK0) | `MCLK` (J3 side), `CLK0` (U2 side) | `sgpio_clock_enable`, `clk_setup_sgpio_48mhz`, `CLK_BASE_OUT` | `MCLK` |
| SPI select / flash CS / SCT input (P2_13 + P1_4) | `SCT_NSS` | `g_xflash_cs_port/pin` (1, 13), SCT CTIN_4 | `SCT_NSS` (keep) |
| SPI data / clock | `MISO` / `MOSI` / `SCLK` | SSP0_MISO / SSP0_MOSI / SSP0_SCK | keep (they are the LPC's SSP0 pin names; in the 8hz capture the LPC is the slave, so `MISO` carries LPC -> die and `MOSI` die -> LPC) |
| 304 bus | `DATA0-7`, `PCLK`, `FRAME`, `RW` | SGPIO0-7, SGPIO10 clock, SGPIO8 qualifier + PIN_INT0 / 1, PIN_INT2 / 3 ("frame-sync / control pins") | keep the table names |
| P2_9 - P1_0 link | `Net-(U2G-P1_0)` in `A/decisions/nets.yaml` (naming_nets R7 lists `P2_9_P1_0`) | "P1_0 / P2_9 tie-break" (ff / 9hz), SCT CTOUT_3 -> SSP0_SSEL (8hz) | `SCT_SSEL` (says what 8hz uses it for; the 603 test only needs continuity). Alternative: keep R7's neutral `P2_9_P1_0`. User's choice |
| Board model | silk "PCB604 Rev B" | model 603, revision 0 | no rename; note in A's README that the firmware reads A as "model 603 rev 0" |

### 11.2 Firmware-side name errors found (for the firmware repo's owner; nothing changed)

- GPIO numbers written as port pins: "display enable ... 603/714 -> P1_2" is GPIO1[2] = **P1_9**; "power/reset ...
  P0_14" is GPIO0[14] = **P2_10**; "297 -> P5_2" is GPIO5[2] = **P2_2**; "368 -> P4_15 / P3_15" are GPIO4[15] /
  GPIO3[15] (`src/gpio.c:233-234, 259-261`; repeated in `docs/MFI_I2C_BRINGUP.md` 3.2's table, which also lists
  "P1_9, P2_10" as separate "display-controller pins" - they are the same two pins).
- 8hz `gpio_p1_10_set` (`src/gpio.c:241-258`) drives **P1_12**, not P1_10.
- `sensor_reset_pulse` (`src/i2c.c:146`) resets the MFi coprocessor (P1_7 = C's `CP_RST`), not the sensor.
- `clk_setup_sgpio_48mhz` programs `CLK_BASE_OUT` (the sensor MCLK), not BASE_PERIPH (as `docs/FRAME_RATE.md`
  already says).
- `sensor_gpio_control`'s "two coils of a two-phase actuator" (`src/gpio.c:322-326`): one coil on two
  double-driven nets (7.1).
- `docs/FRAME_RATE.md` 2.3: absolute CLK0 values assume a 12 MHz crystal; the images say 24 MHz (0.3).

## Appendix: the 64 balls in the brief's format

Firmware cells: function / SFS value, role, direction, name in code, status; "all" = ff, 9hz and 8hz; "BL" = the 8hz
bootloader. PD / PU = internal pull-down / pull-up. Details and file:line in sections 2-8.

| Ball | Port pin / GPIO | Firmware | PCB: net, other end | Verdict | Proposed shared name | Note |
|---|---|---|---|---|---|---|
| G2 | P0_0 / GPIO0[0] | ff/9hz: F3 SGPIO0 in (0x53), data bit 0, LIVE; BL: GPIO in + PU, sensor probe, LIVE | DATA0 (L2) -> J3.15 -> 304 die 12; open on 206 | AGREE | DATA0 | BL: low + flash = boot mode 3 |
| G1 | P0_1 / GPIO0[1] | ff/9hz: F3 SGPIO1 in, LIVE; 8hz: - | DATA1 (L2) -> 304 die 11 | AGREE | DATA1 | |
| K8 | P1_15 / GPIO0[2] | ff/9hz: F2 SGPIO2 in, LIVE | DATA2 (L2) -> 304 die 10 | AGREE | DATA2 | |
| H9 | P1_16 / GPIO0[3] | ff/9hz: F2 SGPIO3 in, LIVE | DATA3 (L2) -> 304 die 9 | AGREE | DATA3 | |
| G10 | P2_0 / GPIO5[0] | ff/9hz: F0 SGPIO4 in, LIVE | DATA4 (L5) -> 304 die 8 | AGREE | DATA4 | U2-side net `P2_0` (once U0_TXD) |
| G7 | P2_1 / GPIO5[1] | ff/9hz: F0 SGPIO5 in, LIVE | DATA5 (L5) -> 304 die 7 | AGREE | DATA5 | |
| F5 | P2_2 / GPIO5[2] | ff/9hz: F0 SGPIO6 in, LIVE; OTHER-MODEL (297): GPIO out "display enable" | DATA6 (L5) -> 304 die 6 | AGREE | DATA6 | the 297 arm would fight DATA6 |
| G9 | P2_6 / GPIO5[6] | ff/9hz: F0 SGPIO7 in, LIVE | DATA7 (L5) -> 304 die 5 | AGREE | DATA7 | |
| J8 | P1_14 / GPIO1[7] | ff/9hz: F6 SGPIO10 in (0x56) = slice clock, LIVE | PCLK -> 304 die 16 (L1) | AGREE | PCLK | |
| K7 | P1_12 / GPIO1[5] | ff/9hz: F6 SGPIO8 in = slice qualifier, LIVE; 8hz: GPIO out (0x10) = buck MODE (`gpio_p1_10_set`, `sub_10000A3C`), LIVE | FRAME -> 304 die 14 (L1); open on 206 | CONFLICT (8hz) | FRAME | 8hz uses B's MODE pin |
| J4 | P1_5 / GPIO1[8] | ff/9hz: GPIO in + PU, PIN_INT0 rising, LIVE; 8hz: GPIO in, no pull | FRAME | AGREE | FRAME | |
| J7 | P1_11 / GPIO1[4] | ff/9hz: GPIO in + PU, PIN_INT1 falling, LIVE | FRAME | AGREE | FRAME | |
| K10 | P1_20 / GPIO0[15] | ff/9hz: GPIO in + PU, PIN_INT2 rising, LIVE | RW -> 304 die 15 (L1) | AGREE | RW | |
| J9 | P6_2 / GPIO3[1] | ff/9hz: GPIO in + PU, PIN_INT3 falling, LIVE; OTHER-MODEL (368) strap | RW | AGREE | RW | |
| H8 | P1_13 / GPIO1[6] | ff/9hz: parked GPIO in + PD, never read | RW | PCB-ONLY | RW | |
| K2 | P1_1 / GPIO0[8], BOOT0 | all: F5 SSP0_MISO in + PU (0x45), sensor-flash read, LIVE; 8hz capture: F5 out (slave), LIVE | MISO (R2 100R) -> 206 die 9 (R3); half: flash SO; S304_full: GND | AGREE | MISO | |
| K1 | P1_2 / GPIO0[9], BOOT1 | all: F5 SSP0_MOSI out (0x05), LIVE; 8hz capture: F5 in (0x45) | MOSI -> 206 die 10; half: flash SI; S304_full: GND | AGREE | MOSI | CONFLICT with S304_full |
| A8 | P3_0 | all: F4 SSP0_SCK out (0x04), LIVE; 8hz capture: F4 in (0x44) | SCLK -> 206 die 11; half: flash SCLK; S304_full: GND | AGREE | SCLK | CONFLICT with S304_full |
| J1 | P1_3 / GPIO0[10] | 8hz: GPIO in, no pull (parked); ff/9hz: - | SCLK | PCB-ONLY | SCLK | |
| A10 | P2_13 / GPIO1[13] | all: F0 GPIO out (0x00) = sensor-flash CS, idle high, left high by ff/9hz, LIVE; 8hz capture: F1 CTIN_4 in (0x41) | SCT_NSS -> 206 die 8 (R3); half: U4 B + R6 22k PU; S304_full: GND | AGREE | SCT_NSS | CONFLICT with S304_full |
| J2 | P1_4 / GPIO0[11] | all: GPIO in + PU (parked) | SCT_NSS | PCB-ONLY | SCT_NSS | |
| H1 | P1_0 / GPIO0[4] | ff/9hz: GPIO out high / low = model test, left out low, LIVE; 8hz: F5 SSP0_SSEL in (0x45), LIVE | `Net-(U2G-P1_0)` -> B10 only | AGREE | SCT_SSEL | or `P2_9_P1_0` |
| B10 | P2_9 / GPIO1[10], BOOT3 | ff/9hz: GPIO in, PD then PU = model test, LIVE; 8hz: F1 CTOUT_3 out (0x11), LIVE | same net -> H1 | AGREE | SCT_SSEL | |
| J5 | P1_9 / GPIO1[2] | all (603): GPIO out (0x10), `gpio_display_enable_set(e)` writes !e: low = sensor in reset, LIVE; BL: low | ARESET_N -> 206 die 7 / 304 die 13 (L1); half: U4 A + R7 22k PD | NAME | ARESET_N | |
| K4 | P1_6 / GPIO1[9] | 8hz: F1 CTIN_5 in + PD (0x59), LIVE; ff/9hz: - | ARESET_N | AGREE | ARESET_N | |
| E8 | P2_10 / GPIO0[14] | all (603): GPIO out (0x10), high = `gpio_power_reset_set(1)` (ff/9hz) / `app_init` (8hz), LIVE; BL: high | FPA_EN -> sensor LDO EN, R5 22k PD | NAME | FPA_EN | |
| K3 | CLK0 | all: F1 CLKOUT (0xD1 ff/9hz, 0xF1 8hz); PLL0AUDIO while streaming: 72 / 48 / 60 MHz, LIVE | CLK0 -> R4 100R -> MCLK -> S206_full die 12; S304_full R1 51R -> die 17; half boards: R1 not fitted | AGREE | MCLK | |
| E7 | P3_8 | BL (all three): F3 SPIFI_CS (0x13), LIVE | SPIFI_CS -> U5.1 | AGREE | SPIFI_CS | |
| A7 | P3_3 | BL: F3 SPIFI_SCK (0xD3) | SPIFI_SCK -> U5.6 | AGREE | SPIFI_SCK | |
| D7 | P3_7 | BL: F3 SPIFI_MOSI / IO0 (0xD3) | SPIFI_MOSI -> U5.5 | AGREE | SPIFI_MOSI | |
| C7 | P3_6 | BL: F3 SPIFI_MISO / IO1 (0xD3) | SPIFI_MISO -> U5.2 | AGREE | SPIFI_MISO | |
| B7 | P3_5 | BL: F3 SPIFI_SIO2 (0xD3) | SPIFI_SIO2 -> U5.3 | AGREE | SPIFI_SIO2 | |
| B8 | P3_4 | BL: F3 SPIFI_SIO3 (0xF3) | SPIFI_SIO3 -> U5.7 | AGREE | SPIFI_SIO3 | |
| E1 | USB0_DP | ROM USB device stack, LIVE | USB0_DP -> L3 -> J2 | AGREE | USB0_DP | |
| E2 | USB0_DM | same | USB0_DM -> L3 -> J2 | AGREE | USB0_DM | |
| E3 | USB0_VBUS | same | VBUS (J2.1) | AGREE | VBUS | |
| F3 | USB0_RREF | same | R22 12k to GND | AGREE | USB0_RREF | |
| F1 | USB0_ID | not read (device only) | USB0_ID -> J2.4 | PCB-ONLY | USB0_ID | |
| D6 | I2C0_SCL | all: I2C0 master 400 kHz, MFi probe (`SFSI2C0` 0x808), LIVE | open | CODE-ONLY | I2C0_SCL | no chip on A |
| E6 | I2C0_SDA | same | open | CODE-ONLY | I2C0_SDA | |
| G4 | P1_7 / GPIO1[0] | all: GPIO out pulse = MFi reset (`sensor_reset_pulse`), then in + PU, LIVE | open | CODE-ONLY | CP_RST | |
| D8 | P2_3 / GPIO5[3] | all: F4 GPIO out + EHD, shutter, + side of the direct pair, LIVE | FLAG+ -> TH2 | NAME | FLAG+ | |
| H10 | P1_17 / GPIO0[12] | all: F0 GPIO out + EHD, + side of the 100R pair, LIVE | FLAG+ through R8 100R | NAME | FLAG+ | |
| D9 | P2_4 / GPIO5[4] | all: - side of the direct pair, LIVE | FLAG- -> TH1 | NAME | FLAG- | |
| D10 | P2_5 / GPIO5[5] | all: - side of the 100R pair, LIVE | FLAG- through R9 100R | NAME | FLAG- | |
| H6 | P1_10 / GPIO1[3] | ff/9hz: GPIO out (0x10), `gpio_p1_10_set`, LIVE; 8hz: OTHER-MODEL strap read only | BUCK_MODE -> U4.2, R1 237k PD | CONFLICT (8hz) | BUCK_MODE | NAME for ff/9hz |
| K6 | CLK2 | 8hz: F1 CLKOUT + PD (0x19), outputs 60 MHz while streaming, LIVE; ff/9hz: - | GND | CONFLICT (8hz) | - | same tie on B, C, D |
| H4 | PF_4 | 8hz: F1 GP_CLKIN in + PD (0x19) | open | CODE-ONLY | - | harmless |
| G6 | P3_2 / GPIO5[9] | 8hz: F4 + PD (0x1C) | open | CODE-ONLY | - | harmless |
| F9 | P6_5 / GPIO3[4] | ff/9hz: model strap, in + PU, LIVE | open (= 1) | AGREE | - | |
| F8 | P6_9 / GPIO3[5] | all: model strap, in + PU, LIVE | GND (= 0) | AGREE | - | PU stays on against GND |
| F6 | P6_4 / GPIO3[3] | ff/9hz: revision bit 2 | GND | AGREE | - | |
| G5 | P6_1 / GPIO3[0] | all: revision bit 1 | GND | AGREE | - | |
| C9 | P6_11 / GPIO3[7] | all: revision bit 0 | GND | AGREE | - | |
| C6 | P2_8, BOOT2 | - | VDD | AGREE | - | |
| C10 | P2_7, ISP | - | VDD | AGREE | - | |
| B1 | XTAL1 | 24 MHz assumed (`OscRateIn`) | X1 24 MHz | AGREE | - | |
| C1 | XTAL2 | same | X1 | AGREE | - | |
| H2 | TCK / SWDCLK | - | J1.1, R3 10k | PCB-ONLY | TCK_SWCLK | |
| C4 | TMS / SWDIO | - | J1.2, R3 10k | PCB-ONLY | TMS_SWDIO | |
| G3 | TDI | - | J1.3 | PCB-ONLY | TDI | |
| H3 | TDO / SWO | - | J1.4 | PCB-ONLY | TDO_SWO | |
| A6 | DBGEN | - | R3 10k | PCB-ONLY | DBGEN | |
| B6 | RESET | - (software reset via the RGU) | RESET_N: R3 10k, C19, J1.5 | PCB-ONLY | RESET_N | |

## Where I am

All sections and the Summary written (2026-12-10). Done; nothing open beyond the user's questions in the Summary.
Scratch: `work/fw_pins/fwA1/` (`asm_refs.py`, `refs_*.txt`, `ds_funcs.txt`, `ds.txt`).
