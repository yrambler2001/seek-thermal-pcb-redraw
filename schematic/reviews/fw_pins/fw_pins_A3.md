# Firmware vs PCB pin check: board A with the full sensor boards, firmwares 3.8.1.24 and 3.10.1.25 (agent fwA3)

Scope: board A (`pcb_faithful/A/`, the Mosaic family's processor board, record in the root `README.md`) paired with
the two "full" sensor boards S206_full and S304_full (`schematic_common/pairs/S206_full+A.yaml`,
`S304_full+A.yaml`, combined projects `out/pairs/S206_full_A/`, `out/pairs/S304_full_A/`; no oscillator X1 on
either, so the die's clock comes from A's CLK0), against:

- `s-f/targets/compact_8hz_3_8_1_24` (below: **3.8**; no bootloader target)
- `s-f/targets/compact_pro_3_10_1_25` (below: **3.10**) with `s-f/targets/compact_pro_3_10_1_25_bootloader`

The user says these are Mosaic firmwares used with the full sensor boards and wrongly named compact / pro in the
repo. Read-only on both repositories; this file is the only output. PCB-side facts are reused from
`fw_pins_A1.md` / `fw_pins_A2.md` (same board) where re-verified.

## Summary

**What the two images are** (section 0): **3.8.1.24** drives the 206 x 156 die over SPI (SSP0 as a 14-bit slave +
SCT; "PIR206", "32k Starter Kit"), MCLK 60 MHz on CLK0, and publishes one frame per four die captures (8 Hz); it fits
**S206_full** (MCLK straight to the die; on S206_half the X1-clocked die would give ~2 FPS). **3.10.1.25** drives the
320 x 240 die on the parallel SGPIO bus ("PIR324"), MCLK 48 MHz, one frame per two captures (8.84 Hz); it fits
**S304_full** (R1 51R MCLK; S304_half would give ~4.4 FPS). **The user's naming point holds**: both are Starter-Kit
(Mosaic) builds (`32K_43S30_STARTER_KIT-8HZ`, `K_43S30_STARTER_KIT-CM-ALT-MIXED`; Compacts are `..._COMPACT-...`),
3.10's pin code is **identical to Mosaic 4.218.1.15**, 3.8's is **Mosaic 8.108.1.19 without its sensor-flash driver**,
and both read A as model 603. Caveat: the pin code is family-wide (3.8's equals the Compact 4.8.x pin code, 3.10's
camera / strap / buck pins the Compact Pro 1.0.3.2 code); the strap, not a pin, picks board A.

**Verdicts** (63 balls each; 3.8 judged with S206_full, 3.10 with S304_full; section 7):

| | AGREE | NAME | CONFLICT | CODE-ONLY | PCB-ONLY |
|---|---|---|---|---|---|
| 3.8.1.24 | 24 | 7 | 3 | 5 | 24 |
| 3.10.1.25 | 37 | 8 | 0 | 3 | 15 |

**Conflicts** (all 3.8.1.24, LIVE, the same as fwA1 found for 8.108.1.19 and present in the Compact 32K code):
1. **K7 + H6, buck MODE on B's pin**: 3.8 drives P1_12 (K7, A's FRAME net J3.19) as the TPS62590 MODE output and never
   drives P1_10 (H6 = A's BUCK_MODE) on model 603. Harmless on the wire with S206_full (FRAME open there), but A's buck
   mode is left at P1_10's reset pull-up against R1 237k.
2. **K6, CLK2 = CLKOUT** (SFSCLK_2 = 0x19, never changed): 60 MHz into A's GND tie while streaming.

**3.10.1.25 has no conflict** on A + S304_full.

**S304_full's grounded P3.4 / 6 / 10 / 14**: neither firmware has a sensor-board flash probe. 3.10 never touches K1,
K2, A8, J1, A10, J2 (no SSP code at all), so S304_full's GND ties meet only pull-ups - consistent with S304_full being
built for a flash-less firmware (unlike 2.27.1.33 / 10.9.1.31 / 10.109.1.15). 3.8 never makes A10 / K1 / A8 outputs.

**Straps**: both read A as **model 603, revision 0** (3.8: P6_9 only; 3.10: P6_5 + P6_9 + the P1_0-P2_9 loop; P6_4 /
P6_1 / P6_11 grounded). **Boot pins**: P2_9 = P2_8 = HIGH is no Table 5 mode, so A needs OTP BOOT_SRC = SPIFI, which the
3.10 bootloader (SPIFI pins only) assumes. **Detection**: nothing crosses J3; neither image can tell full from half
boards.

**Questions for the user**
1. 3.8.1.24's buck MODE on K7 and CLKOUT on K6 (both as in 8.108.1.19 and the Compact 32K images): accept as the
   original's behaviour on A, or re-check K6's GND tie / K7 on the photos?
2. The dumps of both firmwares are LPC43S30 parts (AES-encrypted flash, the bootloader and apps use the ROM AES API);
   A's `parts.yaml` says LPC4330FET100. Was U2's marking read? Same pinout, but a plain LPC4330 cannot run these images.
3. Rename the firmware targets to `mosaic_8hz_3_8_1_24` / `mosaic_9hz_3_10_1_25` (+ bootloader)? (Firmware repo, not done.)
4. (from fw_pins_A1.md) the P2_9-P1_0 net: `SCT_SSEL` (3.8's and 8.108.1.19's use) or the neutral `P2_9_P1_0`?

## Progress

- [x] 0. Sources, method, identification (which sensor / board each image drives; is the "Mosaic" naming right)
- [x] 1. PCB side: A's balls and J3 into S206_full / S304_full (verify A1 / A2 facts relied on)
- [x] 2. Firmware pin inventory 3.8.1.24
- [x] 3. Firmware pin inventory 3.10.1.25 + its bootloader
- [x] 4. Straps (model / revision), boot pins, sensor detection
- [x] 5. Sensor interface, sensor-board SPI flash probe, S304_full's grounded P3.4 / 6 / 10 / 14
- [x] 6. CLK2, buck MODE, shutter, MFi, USB, SPIFI, other balls
- [x] 7. Ball table (brief format) with verdicts
- [x] 8. Devices vs parts
- [x] 9. Differences: 3.8 vs 3.10, and vs the five A1 / A2 mosaic firmwares
- [x] 10. Naming proposals
- [x] 11. Summary

## 0. Sources, method, identification

### 0.1 Method

- The images `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` (3.10's bootloader:
  `s-f/targets/compact_pro_3_10_1_25/base/compact_pro_3_10_1_25/bootloader_to_be_reconstructed.bin`) were disassembled
  again function by function with capstone (Thumb), using each target's `layout/functions.csv` with the full slot
  (`slot_end`) as the extent, so the 69 (3.8) / 106 (3.10) functions the IDA `.asm` leaves undelimited (`app_init`,
  `Reset_Handler` and others) are covered. fwA2's constant tracker (`work/fw_pins/fwA2/dis_scan.py`, copied to
  `work/fw_pins/fwA3/dis_scan.py`) lists every load / store into SCU, GPIO, PIN_INT, SGPIO, SSP0/1, I2C0, SCT, GIMA,
  CGU, CREG, USB0, SPIFI, timers, ADC with the value stored. Checks: every literal word in either image that points
  into a pin-related block is loaded by a scanned function (`litcheck.py`; the only others are data words 0x40000000
  in the data areas); no SCU / GPIO access through an unresolved index; where the tracker lost a register after an
  in-code literal pool (3.8 `app_init` 0x10004AF8..0x10004B1A) the stores were read by hand.
- Both images are fully reconstructed (TRANSCRIBED 0, `fidelity_ledger.md` in each target), so the C gives faithful
  names; file:line below are the C, addresses the image (3.8 runs in place: stored = runtime; 3.10's code is
  relocated, stored 0x10004490.. runs at 0x10080628..: both given where it matters).
- For the comparison with fwA1 / fwA2's firmwares the same scanner was run on `mosaic_8hz_8_108_1_19`,
  `mosaic_18hz_4_218_1_15`, `mosaic_18hz_10_109_1_15` and, as controls, on the Compact images `compact_8hz_4_8_1_9`,
  `compact_8hz_4_8_1_20` and the Compact Pro images `compact_pro_9hz_1_0_3_2`, `compact_pro_ff_18hz_1_0_3_2`
  (scratch `mmio_*.txt`, `cmpsets.py`, `cmp_all.txt`; ff 2.27.1.33 and 10.9.1.31 have no `functions.csv`: their pin
  sets are taken from fwA1 / fwA2). Pin routines were also compared instruction by instruction (`cmpfuncs.py`,
  `difffunc.py`; literal-pool words and RAM addresses masked).

### 0.2 What the two images are

| | 3.8.1.24 (`compact_8hz_3_8_1_24`) | 3.10.1.25 (`compact_pro_3_10_1_25`) |
|---|---|---|
| Where it came from (repo docs) | the "Seek Scan" dump (`docs/FPS_SCAN_CUSTOM_SENSOR.md` 1, 16.2): LPC43S30 part, AES-encrypted flash, slot trailer version 3.8.1.24, build target `32K_43S30_STARTER_KIT-8HZ` | the "custom sensor" (HTI HT-201) dump: LPC43S30, trailer version 3.10.1.25 (`03 0A 01 19`), build target `K_43S30_STARTER_KIT-CM-ALT-MIXED` |
| Bootloader | no target; the dump's BOOT trailer says `32K_43S30_Bootloader_3.0.2.1-im`, version 3.8.1.24 | `compact_pro_3_10_1_25_bootloader` (same trailer name, version 3.10.1.25) |
| Strings in the image | USB product "PIR206 Thermal Camera", iAP "com.thermal.pir206.1", platform string **"32k Starter Kit"** (0x10008D38), model "LW-AAA" | "PIR324 Thermal Camera", "com.thermal.pir324.1", platform "80k Platform", model "LQ-XXXX" |
| Sensor | the 206 x 156 ("32K") die | the 320 x 240 ("80K", PIR324) die |
| Capture interface | SSP0 as a **14-bit SPI slave** (CR1 MS = 1, CR0 = 0x8D: 14 bit, SPI, CPHA 1; `capture_engine_start` 0x100014BA..0x100014DE) + SCT + GPDMA; the die is the SPI master; no SGPIO, no PIN_INT | SGPIO 8-bit parallel (8 slices 0, 8, 4, 9, 2, 10, 5, 11; SGPIO_MUX_CFG 0x65 = clock SGPIO10, qualifier SGPIO8; SLICE_MUX_CFG 0x1C4) + PIN_INT0-3 on FRAME / RW edges; no SSP, no SCT |
| MCLK on CLK0 (K3) | PLL0AUDIO, code's rate word **60,000,000** (`clk_setup_sgpio_48mhz` 0x1000176C, literal 0x03938700 at 0x100017E8; `src/clocks.c:573-596`); SFSCLK_0 = 0xF1 | PLL0AUDIO M 6 (MDEC 0xF), rate word **48,000,000** (`clk_setup_sgpio_48mhz` stored 0x10008E4C / runtime 0x10084FE4, literal 0x02DC6C00); SFSCLK_0 = 0xD1 |
| Crystal assumed | 24 MHz (0x016E3600 at 0x10008FC4, read by the CGU source-rate code 0x10007390..) | 24 MHz (0x016E3600 at 0x10000F80, read by 0x1000BE10..) |
| Published rate (repo emulator, `docs/FPS_SCAN_CUSTOM_SENSOR.md` 4, 12) | 8.065 Hz = one frame per **four** 31.06 ms die captures at 60 MHz (steady page count 4) | 8.84 Hz = one frame per **two** 17.68 Hz die captures at 48 MHz |

So: 3.8.1.24 drives the 206 die over SPI, 3.10.1.25 the 304 die over the parallel bus.

### 0.3 Which sensor board each fits, and the user's naming point

- **3.8.1.24 -> S206_full.** It needs a 206 die (SPI on J3.12 / .16 / .20 / .22: S206_full / S206_half) and gets its
  8 Hz by publishing every fourth die capture of a die clocked at 60 MHz from A's CLK0. S206_full takes MCLK straight
  to die land 12 (32 captures/s -> 8 FPS out). On S206_half R1 is not fitted and the die runs from its 16 MHz X1
  (~8.6 captures/s), so the same 1-in-4 would give ~2 FPS; 3.8 also lacks the sensor-flash driver the half boards'
  MX25L3233F is for (section 5). 3.8 cannot read a 304 die (no SGPIO).
- **3.10.1.25 -> S304_full.** It needs a 304 die (parallel bus: S304_full / S304_half) and gets its 9 Hz (8.84) by
  publishing every second capture of a die clocked at 48 MHz (17.68 captures/s) from A's CLK0: S304_full (R1 51R fitted,
  die land 17). On S304_half the die runs from its 24 MHz X1 (8.84 captures/s -> ~4.4 FPS out). 3.10 has no SSP code
  at all, so it neither reads S304_half's flash nor touches the four SPI pins S304_full grounds (section 5).
- **"Mosaic, wrongly named compact / pro": holds.** Evidence from the images and their dumps:
  1. Neither is a Compact / Compact Pro build. Their build targets are Starter-Kit builds (`..._STARTER_KIT-8HZ`,
     `..._STARTER_KIT-CM-ALT-MIXED`; Mosaic FF 2.27.1.33 is `30_STARTER_KIT-27HZ-SENSOR-FLASH`, while the Compact footers
     say `32K_43X0_COMPACT-8HZ` and the Compact Pro footers `80K_4330_COMPACT-9HZ / -18HZ`, `docs/EMULATOR_CORPUS.md` table), and
     3.8's own platform string is "32k Starter Kit", the string of Mosaic 8.108.1.19 (and Nano 200), where all seven
     Compact 32K images that carry one say "32k Compact".
  2. Their pin code is that of fwA1 / fwA2's Mosaic firmwares: **3.10.1.25 = 4.218.1.15 exactly** (every SCU / GPIO /
     PIN_INT register and value; every pin routine identical instruction for instruction except
     `peripherals_init`, which stores 0xFFFFFFFF where 4.218 copies the four OTP words, and literal-pool data); **3.8.1.24
     = 8.108.1.19 minus that image's sensor-flash driver**, pin for pin (the shared pin routines are identical apart
     from pool data; one SCT match value differs, 0x50 vs 0x140, a capture timing, not a pin).
  3. On board A both read **model 603** (A's branch: sensor reset on P1_9, sensor power on P2_10, plain USB), and the
     sensor / clock arithmetic above pairs them with the two full boards.
  Caveat, stated plainly: the pin code itself is family-wide. 3.8's pin set also equals the Compact 4.8.1.9 /
  4.8.1.20 images' register for register, and 3.10's straps, camera bus, sensor control and buck pins equal the
  Compact Pro 1.0.3.2 images' (those add a SPIFI pin re-mux and SCT use and drive the shutter through other code;
  scratch `cmp_compact.txt`): one code base
  with a strap switch (297 = board B, 603 = board A, 714 = C / D). The images would run on B / C as well; what marks
  them as Mosaic builds is the Starter-Kit identity and the A branch they take, not a pin of their own.


## 1. PCB side: board A and the two full sensor boards

Re-verified from `A/decisions/nets.yaml`, `A/decisions/parts.yaml`, `S206_full/decisions/nets.yaml` +
`parts/*.yaml`, `S304_full/decisions/nets.yaml` + `parts/*.yaml` and `schematic_common/pairs/S206_full+A.yaml`,
`S304_full+A.yaml` (scratch `pcbnets.py`). Agrees with fw_pins_A1.md 1.1-1.2 and fw_pins_A2.md 2 in every point used.

### 1.1 Board A (U2 = LPC4330FET100 in `parts.yaml`)

| Ball | Port pin (GPIO) | A net | Other end on A |
|---|---|---|---|
| K3 | CLK0 | `Net-(U2E-CLK0)` -> R4 100R -> `MCLK` | J3.18 |
| J5, K4 | P1_9 (GPIO1[2]), P1_6 (GPIO1[9]) | `ARESET_N` | J3.10 |
| E8 | P2_10 (GPIO0[14]) | `FPA_EN` | J3.14 |
| K1 | P1_2 (GPIO0[9]), BOOT1 | `MOSI` | J3.22 |
| K2 | P1_1 (GPIO0[8]), BOOT0 | `Net-(U2E-P1_1/BOOT0)` -> R2 100R -> `MISO` | J3.12 |
| A8, J1 | P3_0, P1_3 (GPIO0[10]) | `SCLK` | J3.20 |
| A10, J2 | P2_13 (GPIO1[13]), P1_4 (GPIO0[11]) | `SCT_NSS` | J3.16 |
| H1, B10 | P1_0 (GPIO0[4]), P2_9 (GPIO1[10]), BOOT3 | `Net-(U2G-P1_0)` (each other only) | - |
| J4, J7, K7 | P1_5 (GPIO1[8]), P1_11 (GPIO1[4]), P1_12 (GPIO1[5]) | `FRAME` | J3.19 |
| H8, J9, K10 | P1_13 (GPIO1[6]), P6_2 (GPIO3[1]), P1_20 (GPIO0[15]) | `RW` | J3.21 |
| J8 | P1_14 (GPIO1[7]) | `PCLK` | J3.23 |
| G2, G1, K8, H9 | P0_0, P0_1, P1_15, P1_16 | -> L2 120R array -> `DATA0..3` | J3.15 / .13 / .11 / .9 |
| G10, G7, F5, G9 | P2_0, P2_1, P2_2, P2_6 | -> L5 120R array -> `DATA4..7` | J3.7 / .5 / .3 / .1 |
| D8, H10 | P2_3 (GPIO5[3]), P1_17 (GPIO0[12]) via R8 100R | `FLAG+` | J3.6; C3 100n to FLAG- |
| D9, D10 | P2_4 (GPIO5[4]), P2_5 (GPIO5[5]) via R9 100R | `FLAG-` | J3.8 |
| H6 | P1_10 (GPIO1[3]) | `BUCK_MODE` | U4.2 TPS62590 MODE, R1 237k to GND |
| F8, F6, G5, C9 | P6_9, P6_4, P6_1, P6_11 | `GND` | ties |
| F9 | P6_5 | no net | - |
| C6, C10 | P2_8 (BOOT2), P2_7 | `VDD` | ties |
| K6 | CLK2 | `GND` | tie |
| E7, A7, D7, C7, B7, B8 | P3_8, P3_3, P3_7, P3_6, P3_5, P3_4 | `SPIFI_*` | U5 W25Q32JV |
| E1, E2, E3, F1, F3 | USB0 DP / DM / VBUS / ID / RREF | via L3 to J2; R22 12k | J2 micro-USB |
| B1, C1 | XTAL1 / XTAL2 | X1 24 MHz, C20 / C21 | - |
| H2, C4, G3, H3, A6, B6 | TCK, TMS, TDI, TDO, DBGEN, RESET | J1 pads, R3 10k pull-ups | - |

No net: A9 B4 B5 B9 C3 C5 D6 E6 E9 E10 F7 F9 G4 G6 H4 H5 H7 J10 K9 (so no MFi chip, I2C0 open, P1_7 open).

### 1.2 J3 into S206_full and S304_full (mate: J3 even n <-> P3 26 - n, odd n <-> P3 24 - n)

| J3 | A net (balls) | P3 | S206_full (no X1) | S304_full (no X1) |
|---|---|---|---|---|
| 18 | MCLK (K3 via R4 100R) | 8 | **die U3.12 direct** | **R1 51R -> die U3.17** (CAM_MCLK) |
| 10 | ARESET_N (J5, K4) | 16 | die U3.7 direct | L1 -> die U3.13 |
| 14 | FPA_EN (E8) | 12 | U2 LP5907 EN, R5 22k to GND | same (+ TP1) |
| 4 | VIN_A | 22 | U2 LP5907 IN | same |
| 6 / 8 | FLAG+ / FLAG- | 20 / 18 | TH2 / TH1 (shutter coil) | TH2 / TH1 |
| 12 | MISO (K2 via R2) | 14 | R3 100R -> die U3.9 (CAM_MISO) | **GND** |
| 16 | SCT_NSS (A10, J2) | 10 | R3 100R -> die U3.8 (CAM_SCT_NSS) | **GND** |
| 20 | SCLK (A8, J1) | 6 | R3 100R -> die U3.11 (CAM_SCLK) | **GND** |
| 22 | MOSI (K1) | 4 | R3 100R -> die U3.10 (CAM_MOSI) | **GND** |
| 19 | FRAME (J4, J7, K7) | 5 | open | L1 -> die U3.14 |
| 21 | RW (H8, J9, K10) | 3 | open | L1 -> die U3.15 |
| 23 | PCLK (J8) | 1 | open | L1 -> die U3.16 |
| 15..9 | DATA0..3 | 9..15 | open | L2 -> die U3.12..9 |
| 7..1 | DATA4..7 | 17..23 | open | L3 -> die U3.8..5 |
| 17 | GND | 7 | open (net P3_7) | GND |
| 2, 24 | GND | 24, 2 | GND | GND |

S206_full also carries an unfitted 12-way FPC J1 on its P3 lines. Neither full board has a flash, an oscillator or
anything else on the four SPI lines besides the die (S206_full) or GND (S304_full).


## 2. Firmware pin inventory: 3.8.1.24

`T38` = `s-f/targets/compact_8hz_3_8_1_24`; addresses = the image (in place). SFS values: bits 2:0 function, bit 3
EPD (pull-down on), bit 4 EPUN (1 = pull-up off), bit 6 EZI (input buffer), bits 9:8 EHD; 0x40 = GPIO in + pull-up,
0x50 = GPIO in, no pull, 0x58 = in + pull-down, 0x10 = GPIO, no pull, buffer off (output use), 0x19 = F1 + pull-down.

| # | Routine (C) | Image | Pins and what it does | When |
|---|---|---|---|---|
| 1 | `app_init` (`T38/src/fsm.c:1179`) | 0x1000490C (undelimited in the `.asm`) | **straps**: P6_9 = 0x40, read GPIO3[5]: high -> model 297 (0x129), low -> **603** (0x25B). 603: P6_11, P6_1 = 0x40, read GPIO3[7] (bit 0), GPIO3[0] (bit 1), then both 0x10. 297: P1_7..P1_10 = 0x40, read GPIO1[0..3], then 0x10. Second P6_9 pass (0x40). Per model: 297 -> P2_2 = 0x14 + DIR5 bit 2 (sensor enable); **603 -> P1_9 = 0x10 + DIR1 bit 2, P2_10 = 0x10 + DIR0 bit 14, GPIO0[14] = 1** (0x10004AF8..0x10004B1A, read by hand). Then #6 (1) = ARESET_N low. Parks P1_3, P1_4, P1_5 = 0x50 (DIR cleared), P3_2 = 0x1C, P4_7 / PF_0 / PF_4 = 0x19, **SFSCLK_0..3 = 0x19**, then **SFSCLK_0 = 0xF1** (CLK0 = CLKOUT, fast) with BASE_OUT on the IRC; calls #3, #4, #8 (MFi probe), picks MFi / USB from the probe | boot |
| 2 | `capture_engine_start` (`T38/src/capture_engine_target.c:683`) | 0x100012EC | #3, then P2_13 = 0x41 (F1 **CTIN_4**, pull-up), P1_6 = 0x59 (F1 **CTIN_5**, pull-down), P2_9 = 0x11 (F1 **CTOUT_3**); GIMA CTIN_4_IN = CTIN_5_IN = 4; SCT program; SSP0 slave 14 bit + GPDMA; then P1_1 = 0x05 (F5 **SSP0_MISO**, output in slave mode), P1_2 = 0x45 (F5 **SSP0_MOSI** in), P1_0 = 0x45 (F5 **SSP0_SSEL** in), P3_0 = 0x44 (F4 **SSP0_SCK** in, pull-up) | stream start (`fsm_enter_mode3` 0x10004532), restart (`sub_10004E98`, 3 x from `DMA_IRQHandler`) |
| 3 | `capture_ssp_pins_idle` (`capture_engine_target.c:259`) | 0x100012B0 | P1_1, P1_2, P1_0 = 0x40 (GPIO in + pull-up, DIR0 bits 8, 9, 4 cleared), P3_0 = 0x44 (SSP0_SCK, input, pull-up) | boot (from #1), before each start, in #5 |
| 4 | `capture_sct_pins_idle` (`capture_engine_target.c:276`) | 0x10001730 | P2_13, P1_6, P2_9 = 0x50 (GPIO in, no pull, DIR1 bits 13, 9, 10 cleared) | boot, stop |
| 5 | `capture_engine_stop` (`capture_engine_target.c:296`) | 0x10001848 | #6 (1) = ARESET_N low; BASE_OUT back to the IRC (CLK0 keeps running at 12 MHz); DMA / SSP0 off; #3; SCT off; #4 | stop, restart |
| 6 | `gpio_display_enable_set` = `gpio_1000569C` (`T38/src/gpio.c:286`) | 0x100017EC | writes **!arg**: 297 -> GPIO5[2] (P2_2); 368 -> GPIO4[15]; **603 / 715 -> GPIO1[2] (P1_9)** | #1 (1), #5 (1), after each start (0) |
| 7 | `clk_setup_sgpio_48mhz` (`T38/src/clocks.c:573`) | 0x1000176C | BASE_OUT (CLK0) <- PLL0AUDIO, rate word 60,000,000 | after each start (before #6 (0)) |
| 8 | `i2c_init` (`T38/src/i2c.c:240`, `sensor_reset_pulse` inlined) / `i2c_deinit` (`i2c.c:115`) | 0x1000331C / 0x100032D0 | SFSI2C0 = 0x808; I2C0 400 kHz; P1_7 = 0x10 + DIR1 bit 0, GPIO1[0] 1 / 0 / 1 (MFi reset pulse); reads 7-bit 0x11 regs 0x00 (8 B), 0x30 (2 B); deinit: P1_7 = 0x00, DIR1 bit 0 cleared | boot; `cmd_GetFirmwareInfo`, `comm_link_fsm`, `comm_fsm_step` |
| 9 | `gpio_p1_10_set` (`T38/src/gpio.c:245`; IDA `sub_10003EBA`) | 0x10003EBA | **P1_12 = 0x10, DIR1 bit 5, GPIO1[5] = arg** (buck MODE, B's wiring): 1 from the full-speed arm (0x10004286 -> 0x100043B2), 0 from the low-power arms (0x1000430C, 0x100043B0) of the power manager `sub_10004210` | every power-mode change |
| 10 | `sensor_gpio_control` (`T38/src/gpio.c:417`) | 0x1000109C | shutter: P2_3 / P2_4 = 0x14 + EHD (GPIO5[3] / [4]), P1_17 = 0x10 + EHD (GPIO0[12]), P2_5 = 0x14 + EHD (GPIO5[5]); P2_3 = P1_17 and P2_4 = P2_5 always the same level, or the pair floated | shutter steps (`fsm_enter_mode2_b`, `fsm_enter_mode3`, `fsm_poll_sensor`, `cmd_SendPeripheralCommand`, `sub_10005092`) |

Not used by 3.8 (searched): SGPIO (no register access), PIN_INT / PINTSEL, P0_0, P0_1, P1_11, P1_13..P1_16, P1_20,
P2_0, P2_1, P2_6, P6_2, P6_4, P6_5, P2_10 after boot, **P1_10 on model 603** (only read as a 297 revision strap),
SSP0 as a master, **no sensor-board flash code at all** (no `xflash_*`, P2_13 is never an output, P1_2 / P3_0 never
SSP0 master outputs), SSP1, USART, ADC, the SPIFI pins (the boot ROM / bootloader setup is kept), USB0 pins
(dedicated). No bootloader target exists.

## 3. Firmware pin inventory: 3.10.1.25 and its bootloader

`T310` = `s-f/targets/compact_pro_3_10_1_25`; stored address (runtime in brackets). Every routine below is
instruction-identical to the same routine of `mosaic_18hz_4_218_1_15` (fwA2 section 3), except `peripherals_init`
(see 0.3) - so fwA2's table applies one to one; the 3.10 addresses:

| # | Routine (C) | Stored (runtime) | Pins and what it does | When |
|---|---|---|---|---|
| 1 | `app_init` (`T310/src/app_init.c:155`) | 0x10009A84 (0x10085C1C) | calls 2, `device_mode_init_cycle(1)` (-> 4), 9 + MFi probe; then **603 -> `usb_set_state(0xF0)`** (plain USB), 714 -> 0xF1, 368 -> 0xF0 | boot |
| 2 | `peripherals_init` (`T310/src/periph_init.c:47`) | 0x10008330 (0x100844C8) | P6_5, P6_9 = 0x40, read GPIO3[4] (hi) / GPIO3[5] (lo); code 3 -> 297, 1 -> 714, 0 -> 0, **2 -> loop test**: P1_0 = 0x10 + DIR0 bit 4, SET0 bit 4, P2_9 = 0x58, read GPIO1[10]; CLR0 bit 4, P2_9 = 0x40, read; P1_0, P2_9 back to 0x40 (DIR0 bit 4 stays: **P1_0 left an output driving low**); follows -> **603**, else 714. Revision: 297 P1_7..P1_10; 368 P6_1..P6_3 (never reached: no strap code yields 368); **603 / 714: P6_4 << 2 \| P6_1 << 1 \| P6_11**, read with 0x40, then 0x58 | boot |
| 3 | `gpio_p1_10_set` (`T310/src/gpio.c:209`) | 0x100045D4 (0x1008076C) | **P1_10 = 0x10, DIR1 bit 3, GPIO1[3] = arg** (A's BUCK_MODE): 1 from the full-speed arm, 0 from the low-power arms of `sub_10004600` | boot, every power-mode change |
| 4 | `device_mode1_enter` (`T310/src/device.c:100`) | 0x10008D7C (0x10084F14) | 5, 6 (1), 7 (1), 8, 10 | boot / wake |
| 5 | `scu_display_pins_init` = `scu_1000574C` (`gpio.c:404`) | 0x10008CDC (0x10084E74) | **603 / 714: P1_9 = 0x10 + DIR1 bit 2, P2_10 = 0x10 + DIR0 bit 14**; 297: P2_2 = 0x14; 368: P9_3, P7_7 (not on TFBGA100) | with 4 |
| 6 | `gpio_display_enable_set` = `gpio_1000569C` (`gpio.c:249`) | 0x10008C2C (0x10084DC4) | **GPIO1[2] (P1_9) = !arg** on 603 / 714 (297: GPIO5[2]; 368: GPIO4[15]) | 4 (1), 11 (0), 12 (1) |
| 7 | `gpio_power_reset_set` = `gpio_100056F8` (`gpio.c:276`) | 0x10008C88 (0x10084E20) | 603 / 714: **GPIO0[14] (P2_10) = arg**, 200 ticks; called with 1 only | with 4 |
| 8 | `sgpio_clock_enable` (`gpio.c:225`) / `clk_setup_sgpio_48mhz` (`T310/src/clocks.c:760`) | 0x10008E28 / 0x10008E4C | SFSCLK_0 = 0xD1 (CLK0 = CLKOUT); BASE_OUT on the IRC, at capture start on PLL0AUDIO **48 MHz** | 4, 11 |
| 9 | `i2c_init` (`T310/src/i2c.c:256`) + `sensor_reset_pulse` (`i2c.c:146`) + `i2c_deinit` (`i2c.c:170`) | 0x10006098 / 0x10006044 / 0x10006134 | SFSI2C0 = 0x808, 400 kHz, P1_7 = 0x10 pulse (MFi reset), 7-bit 0x11; deinit P1_7 = 0x00 | boot, GetFirmwareInfo / iAP2 link |
| 10 | `sgpio_display_init` (`gpio.c:499`) -> `sgpio_pin_config` (`gpio.c:448`) | 0x10008FB0 / 0x10008EB4 | parks P1_12, P1_14, P1_13, P0_0, P0_1, P1_15, P1_16, P1_5, P1_20, P6_2 = 0x58, P2_0, P2_1, P2_2, P2_6 = 0x5C; slices (table at 0x10002288 = 4.218's bytes); PIN_INT0 = P1_5 (PINTSEL 0x28), PIN_INT1 = P1_11 (0x24), PIN_INT2 = P1_20 (0x0F), PIN_INT3 = P6_2 (0x61) | with 4 |
| 11 | `sub_10008DAA` (capture start, behind the 6-byte `device_set_streaming_off` stub) -> `sgpio_pin_setup` (`gpio.c:601`) | 0x10008DAA / 0x1000924C | P0_0, P0_1 = 0x53, P1_15, P1_16 = 0x52, P2_0, P2_1, P2_2, P2_6 = 0x50 (SGPIO0..7), **P1_12 = 0x56 (SGPIO8, qualifier)**, P1_14 = 0x56 (SGPIO10, clock), P1_5 / P1_11 / P1_20 / P6_2 = 0x40, PIN_INT0 rising, 1 falling, 2 rising, 3 falling; then 8 (48 MHz), 6 (0) = ARESET_N high | each stream start |
| 12 | `device_mode2_enter` (`device.c:111`) -> `sgpio_stop` (`gpio.c:305`) | 0x10008DEC / 0x10009120 | 6 (1) = ARESET_N low, CLK0 back to the IRC, the bus parked as in 10 | sleep |
| 13 | `sensor_gpio_control` (`gpio.c:343`) | 0x10008220 (0x100843B8) | the shutter, as 3.8 #10 | shutter steps |
| 14 | `PIN_INT0..3_IRQHandler` | 0x10008750 / 0x10008814 / 0x10008840 / 0x10008900 | read SGPIO on the FRAME / RW edges; no pin set-up | streaming |

Not used by 3.10 (searched): **SSP0 / SSP1 (no register access), SCT, GIMA**, P1_1, P1_2, P1_3, P1_4, P1_6, P2_13,
P3_0, P3_2, CLK1-3 (CLK2 never written), PF_x, P4_7, the SPIFI pins, ADC, USART.

**Bootloader** (`s-f/targets/compact_pro_3_10_1_25_bootloader`, `src/boot_main.c:54-59`, image `boot_main` stored
0x10000444 / runtime 0x1001C084, six calls to the out-of-line `Chip_SCU_PinMuxSet` 0x10000414): P3_3 = 0xD3, P3_4 =
0xF3, P3_5 / P3_6 / P3_7 = 0xD3, P3_8 = 0x13 (SPIFI SCK, SIO3, SIO2, MISO, MOSI, CS), then SPIFI, `fw_slot_find`
(0x14030000 'CODE', else 0x14000000), copy to 0x10000000, AES-CBC decrypt (boot-ROM AES API, LPC43S30), jump. No
other pin, no sensor-board probe, no boot-pin read.


## 4. Straps, boot pins, sensor detection

### 4.1 Board-model and revision straps

| | 3.8.1.24 (`app_init`, `T38/src/fsm.c:1229-1300`, image 0x10004992..0x10004B1A) | 3.10.1.25 (`peripherals_init`, `T310/src/periph_init.c:47`, stored 0x10008330..0x10008580) |
|---|---|---|
| Model pins | P6_9 (GPIO3[5]) only, SFS 0x40 (pull-up) | P6_5 (GPIO3[4], "hi") + P6_9 (GPIO3[5], "lo"), SFS 0x40; for code 2 the P1_0 -> P2_9 loop |
| Codes it can produce | high -> **297**, low -> **603** | 3 -> 297, 1 -> 714, 2 + loop follows -> **603**, 2 + loop open -> 714, 0 -> 0 (unknown) |
| Codes it handles but never produces (UNREACHED) | 368 (GPIO4[15]), 715 = 0x2CB (GPIO1[2]) in `gpio_display_enable_set` | 368 (P6_1..P6_3 revision, P9_3 / P7_7) |
| Revision pins (603) | P6_11 bit 0, P6_1 bit 1 (0x40 while read, then 0x10) | P6_4 bit 2, P6_1 bit 1, P6_11 bit 0 (0x40, then 0x58) |
| What the model selects | 297: sensor enable P2_2; 603: ARESET_N on P1_9, FPA_EN on P2_10 (high at boot); platform from the I2C probe | 297: P2_2; 603 / 714: P1_9 + P2_10; 603 -> plain USB (0xF0), 714 -> MFi (0xF1) |

What A gives (1.1): P6_5 (F9) **no net** -> internal pull-up -> 1; P6_9 (F8) **GND** -> 0; P1_0 (H1) and P2_9 (B10)
**joined to each other only** -> the loop follows; P6_4 (F6), P6_1 (G5), P6_11 (C9) **GND**. So:

- **3.8.1.24 reads A as model 603, revision 0.**
- **3.10.1.25 reads A as model 603, revision 0.**

Same result as fwA1 / fwA2 for the five other firmwares. 603 is the branch that drives A's ARESET_N (J5) and
FPA_EN (E8) and, for 3.10, picks plain USB (A has no MFi chip); 3.8 picks plain USB because its I2C probe finds no
chip. Silk check: A says "PCB604 Rev B" (root `README.md`); the firmware knows no 604 - its codes are part numbers
(B "PN 297", C "PN 714"), and A's straps land on 603, the code whose pin set A wires. Revision 0 = all revision
straps grounded; nothing maps it to "Rev B". No conflict (fw_pins_A2.md Q1 stands).

Side effects on A (notes, no conflict): 3.10 leaves P1_0 an output driving low after the loop test (DIR0 bit 4 never
cleared) against P2_9's pull-up (~60 uA) until reset, and leaves P6_5 / P6_9 at 0x40 (F8's pull-up into its GND tie);
3.8 leaves P6_9 at 0x40 (same) and parks P6_11 / P6_1 at 0x10 (input buffer off, no pull: harmless on GND ties).

### 4.2 Boot pins (datasheet Table 5) vs the boot source assumed

| Boot pin | Ball | A | With S206_full at reset | With S304_full at reset |
|---|---|---|---|---|
| P2_9 BOOT3 | B10 | joined to P1_0 (two pull-ups) | HIGH | HIGH |
| P2_8 BOOT2 | C6 | VDD | HIGH | HIGH |
| P1_2 BOOT1 | K1 | MOSI -> J3.22 | R3 100R -> die land 10 (the die's MOSI output; undefined while the die's power is undefined, else the LPC pull-up) | **GND** (P3.4) |
| P1_1 BOOT0 | K2 | R2 100R -> MISO -> J3.12 | R3 -> die land 9 (die input): HIGH (pull-up) | **GND** (P3.14) |
| P2_7 ISP | C10 | VDD | HIGH | HIGH |

P2_9 = P2_8 = HIGH is no Table 5 mode (every mode but USART3 has P2_9 LOW; USART3 is HLLL), with either sensor board,
so A can only boot from the OTP BOOT_SRC setting (Table 4: 0010 = SPIFI). The 3.10 bootloader sets the SPIFI pins and
reads its images from the SPIFI window 0x14000000 / 0x14030000 (section 3); both applications run from it and never touch a
boot pin. The dumps say the parts are LPC43S30 with AES-encrypted flash (0.2), whose boot is OTP-configured anyway.
**AGREE**, on the condition that BOOT_SRC is programmed; then S304_full grounding K1 / K2 (BOOT1 / BOOT0) does not
disturb the boot.

### 4.3 Sensor / sensor-board detection through J3

- **Neither firmware reads a strap or id line through the connector.** 3.8 never reads DATA0 (P0_0 untouched), has
  no sensor-flash probe and no bootloader of its own; 3.10 has no SSP code and its bootloader only the SPIFI pins.
- Neither can tell S206_full from S206_half, or S304_full from S304_half; nothing in either image depends on it.
- The only sensor identification is in the data: 3.8's `DMA_IRQHandler` compares the 32K die's chip id (from the
  frame header, by die revision 1201 / 1402) with the 12 bytes of the settings record from flash 0x14020004 and
  resets on a mismatch (`T38/src/dma_capture_isr.c:293-307`, `docs/FPS_SCAN_CUSTOM_SENSOR.md` 3); 3.10 reports the 0x14020004 cell through RPC 54. Not a pin matter.
- Power-up order before `app_init` (both, as fwA2 9.2 noted): P1_9 (ARESET_N) and P2_10 (FPA_EN) are inputs with
  pull-ups against the sensor board's R5 22k pull-down on FPA_EN (S206_full / S304_full have no pull on ARESET_N), so
  the LP5907 EN sits at an undefined level until `app_init` drives it (3.8: high in `app_init`; 3.10: high in
  `device_mode1_enter`). A note, the same in all seven firmwares.


## 5. Sensor interface, the sensor-board SPI flash, S304_full's grounded SPI pins

### 5.1 The sensor-board flash probe: neither firmware has one

- **3.10.1.25**: no access to SSP0 or SSP1 at all (no register load / store, no SSP base passed to a callee), no
  write to SFSP1_1, SFSP1_2, SFSP1_3, SFSP1_4, SFSP2_13 or SFSP3_0, and no DIR0 bit 8-11 or DIR1 bit 13 ever set
  (the only GPIO outputs it makes are DIR1 bits 0, 2, 3, DIR0 bits 4, 12, 14 and the GPIO5 / GPIO3 / GPIO4 shutter and
  other-model pins). K1, K2, A8, J1, A10 and J2 stay in their reset state (function 0, pull-up on, input buffer off)
  for the whole run. Its bootloader touches only P3_3..P3_8.
- **3.8.1.24**: no SSP0 master code, no `xflash_*`, no JEDEC read. It uses SSP0 only as the capture **slave**: K1
  (P1_2) = SSP0_MOSI input, A8 (P3_0) = SSP0_SCK input, A10 (P2_13) = CTIN_4 input, J1 / J2 = GPIO inputs; the only
  output among the six is K2 (P1_1) = SSP0_MISO, during capture.
- For comparison: fwA1 / fwA2 found the sensor-flash probe (P2_13 a GPIO output left HIGH, K1 / A8 SSP0 master outputs)
  in 2.27.1.33, 10.9.1.31, 10.109.1.15 and 8.108.1.19 (+ its bootloader); 4.218.1.15 has none.

So **with 3.10.1.25 (the S304_full firmware) nothing drives the four P3 pins S304_full ties to GND**: P3.4 (K1),
P3.6 (A8 + J1), P3.10 (A10 + J2), P3.14 (K2 via R2) only see the six balls' internal pull-ups (~50-60 uA each,
datasheet Table 10), a few hundred microamps in all. That is consistent with S304_full being built for a firmware
without the flash mirror - it explains why S304_full can ground them (stop S2 answer 7a), where the four flash-probing
firmwares would short A10 high to ground at every boot (fw_pins_A1.md conflict 3, fw_pins_A2.md 9.2). And 3.8.1.24,
the S206_full firmware, never makes A10 / K1 / A8 outputs, so with S206_full the die's SPI outputs never meet an
LPC output either (fwA2's conflict 2 for 10.109.1.15 on the 206 boards does not arise).

### 5.2 3.8.1.24 with S206_full: the 206 die on SPI

| Signal (J3 / P3) | A ball(s) | 3.8 | S206_full | Verdict |
|---|---|---|---|---|
| MCLK (18 / 8) | K3 CLK0 via R4 100R | SFSCLK_0 = 0xF1 (CLKOUT) from boot; BASE_OUT powered down at boot and after each stop (`cgu_clock_enable(20, 1, 0, 1)` 0x10004BD2, PD bit set), on PLL0AUDIO **60 MHz** from each capture start | die land 12 direct | AGREE |
| ARESET_N (10 / 16) | J5 P1_9 (+ K4 P1_6) | P1_9 GPIO out: low at boot and at each stop, high after capture start (`fsm_enter_mode3` 0x10004592, restart 0x10004ECA); P1_6 = CTIN_5 + pull-down during capture (the SCT gates SSP0's select with the reset), 0x50 idle | die land 7 direct | AGREE (NAME for J5) |
| FPA_EN (14 / 12) | E8 P2_10 | GPIO out, set high once in `app_init`, never low | LP5907 U2 EN, R5 22k to GND | AGREE (NAME) |
| SCLK (20 / 6) | A8 P3_0 (+ J1 P1_3) | SSP0_SCK slave input (0x44); J1 0x50 input | R3 100R -> die land 11 (die drives) | AGREE |
| MOSI (22 / 4) | K1 P1_2 | SSP0_MOSI slave input (0x45 capture, 0x40 idle) | R3 -> die land 10 (die drives) | AGREE |
| MISO (12 / 14) | K2 P1_1 via R2 | SSP0_MISO slave output (0x05 capture), 0x40 idle | R3 -> die land 9 (die input) | AGREE |
| SCT_NSS (16 / 10) | A10 P2_13 (+ J2 P1_4) | CTIN_4 input + pull-up (0x41 capture), 0x50 idle; J2 0x50 | R3 -> die land 8 (die's select output) | AGREE |
| (A only) | H1 P1_0 / B10 P2_9 | SSP0_SSEL input (0x45) / CTOUT_3 output (0x11): the SCT-made select looped back into SSP0 | - | AGREE |
| FRAME (19 / 5) | J4 P1_5, J7 P1_11, K7 P1_12 | J4 0x50 input; J7 untouched; **K7 = GPIO1[5] output = buck MODE** (section 6.2) | open | K7: CONFLICT (function; electrically harmless here) |
| RW, PCLK, DATA0-7 | H8 J9 K10, J8, G2 G1 K8 H9 G10 G7 F5 G9 | untouched (F5 only in the 297 arm) | open | PCB-ONLY |
| FLAG+ / FLAG- (6, 8 / 20, 18) | D8 + H10, D9 + D10 | shutter H-bridge (6.3) | TH2 / TH1 | NAME |

Data path summary: the die is the SPI master; A takes 14-bit words on MOSI (K1) clocked by the die's SCLK (A8), the
SCT combines the die's nSS (A10, CTIN_4) and the reset (K4, CTIN_5) into CTOUT_3 (B10), which A's P2_9-P1_0 link
feeds back into SSP0_SSEL (H1). A's wiring matches this exactly. With S206_half (not this pairing) the same pins
would agree too, but the die would run from X1 (2 FPS out, 0.3) and the flash would be ignored.

### 5.3 3.10.1.25 with S304_full: the 304 die on the parallel bus

| Signal (J3 / P3) | A ball(s) | 3.10 | S304_full | Verdict |
|---|---|---|---|---|
| MCLK (18 / 8) | K3 via R4 100R | SFSCLK_0 = 0xD1; IRC (powered down) when idle, PLL0AUDIO **48 MHz** from each stream start | R1 51R -> die land 17 | AGREE |
| ARESET_N (10 / 16) | J5 P1_9 (+ K4) | P1_9 GPIO out, low at wake / sleep, high at stream start; K4 never configured (reset pull-up) | L1 -> die land 13 | AGREE (NAME); K4 PCB-ONLY |
| FPA_EN (14 / 12) | E8 P2_10 | GPIO out, high at the first wake + 200 ticks, never low | LP5907 EN, R5 22k to GND | AGREE (NAME) |
| DATA0-7 (15..1 / 9..23) | G2 G1 K8 H9 G10 G7 F5 G9 | SGPIO0..7 inputs (0x53 / 0x52 / 0x50), parked 0x58 / 0x5C | L2 / L3 -> die lands 12..5 | AGREE |
| PCLK (23 / 1) | J8 P1_14 | SGPIO10 (0x56) = slice clock | L1 -> die land 16 | AGREE |
| FRAME (19 / 5) | K7, J4, J7 | K7 SGPIO8 (0x56) = qualifier; J4 PIN_INT0 rising, J7 PIN_INT1 falling (0x40) | L1 -> die land 14 | AGREE |
| RW (21 / 3) | K10, J9, H8 | K10 PIN_INT2 rising, J9 PIN_INT3 falling (0x40); H8 parked 0x58 (pull-down) | L1 -> die land 15 | AGREE (H8 PCB-ONLY) |
| MOSI / SCLK / SCT_NSS / MISO (22, 20, 16, 12 / 4, 6, 10, 14) | K1, A8 + J1, A10 + J2, K2 | never touched (5.1) | **GND** | PCB-ONLY: no conflict |
| FLAG+ / FLAG- | D8 + H10, D9 + D10 | shutter (6.3) | TH2 / TH1 | NAME |

3.10 on A + S304_full has **no conflict on the connector**: every driven line goes to an input, every die output to
an LPC input, and the grounded SPI pins are never driven.


## 6. CLK2, buck MODE, shutter, MFi, USB, SPIFI, other balls

### 6.1 CLK2 (K6, tied to GND on A)

- **3.8.1.24: written.** `app_init` sets SFSCLK_0..3 = 0x19 (F1 **CLKOUT**, pull-down, `T38/src/fsm.c:1316-1319`,
  image 0x10004B72..0x10004B7E) and only SFSCLK_0 is set again (0xF1). CLK2's function stays CLKOUT for good, so K6
  outputs CLK_BASE_OUT whenever that base clock runs: powered down at boot and between streams, **60 MHz while
  streaming** (0x1000176C..). A ties K6 to GND -> a 60 MHz output shorted to ground during every stream: **CONFLICT
  (LIVE)**, exactly fwA1's finding for 8.108.1.19. The same four SFSCLK writes are in the Compact 4.8.1.9 / 4.8.1.20
  images (`cmp_compact.txt`), and B, C, D tie K6 to GND too (fw_pins_A1.md 7.3), so it is a lineage trait of the
  Compact 32K code, not an A drafting error.
- **3.10.1.25: never written** (reset function 0, EMC_CLK3; the EMC is not used). AGREE (unused).

### 6.2 Buck converter MODE (A: P1_10 = H6 = BUCK_MODE; P1_12 = K7 = FRAME)

| | 3.8.1.24 | 3.10.1.25 |
|---|---|---|
| Pin driven as MODE | **P1_12 (K7)**: `gpio_p1_10_set` (`T38/src/gpio.c:245`, image 0x10003EBA) writes SFSP1_12 = 0x10, DIR1 bit 5, GPIO1[5]; 1 = forced PWM in the full-speed power mode, 0 in the others | **P1_10 (H6)**: `gpio_p1_10_set` (`T310/src/gpio.c:209`, stored 0x100045D4) writes SFSP1_10 = 0x10, DIR1 bit 3, GPIO1[3]; same 1 / 0 rule |
| P1_10 on A (model 603) | never driven (only read as a model-297 revision strap): reset pull-up against R1 237k, so U4's MODE sits at a fixed level, most likely high (forced PWM) | driven |
| P1_12 on A | a GPIO output on the FRAME net (J3.19, with J4 / J7 as inputs) | SGPIO8 input (the qualifier) |
| Verdict | **CONFLICT** (K7 and H6): 3.8 uses board B's MODE wiring; with S206_full FRAME is open (P3.5), so K7 drives nothing - electrically harmless in this pair, but A's buck mode is never controlled | AGREE (NAME) |

3.8 shares this with 8.108.1.19 (fwA1 conflict 1) and with the Compact 4.8.x images (B's wiring: BUCK_MODE on K7,
H6 on GND). With a 304 board 3.8's K7 output would fight the die's FRAME output - not a pairing 3.8 can use anyway.

### 6.3 Shutter (both, identical code to the five A1 / A2 firmwares)

`sensor_gpio_control` (3.8 `T38/src/gpio.c:417` 0x1000109C; 3.10 `T310/src/gpio.c:343` stored 0x10008220) drives
P2_3 (D8, 0x14 + EHD) and P1_17 (H10, 0x10 + EHD) to one level and P2_4 (D9) and P2_5 (D10) to the other, or floats a
pair. A: D8 direct and H10 through R8 100R on FLAG+, D9 direct and D10 through R9 100R on FLAG-, C3 100n across; both
full boards: TH2 (FLAG+) / TH1 (FLAG-), one coil. The two pins on a net never get opposite levels. **NAME** (4 balls;
the code's "two coils of a two-phase actuator" is one coil driven by a direct and a 100R pair).

### 6.4 I2C0 / MFi

Both probe an MFi coprocessor at every boot: SFSI2C0 = 0x808, I2C0 400 kHz, reset pulse on P1_7 (G4) = GPIO1[0]
output 1 / 0 / 1, then 7-bit address 0x11, registers 0x00 (8 B) and 0x30 (2 B); `i2c_deinit` returns P1_7 to 0x00
(3.8: `T38/src/i2c.c:240-275` with the pulse inlined, 0x1000331C; 3.10: `T310/src/i2c.c:146-285`, 0x10006044 /
0x10006098). A has no MFi chip and no net on D6, E6, G4: **CODE-ONLY** (3 balls). The probe fails; 3.8 then picks
plain USB from the failed probe, 3.10 from model 603. The I2C0 pads float with their input buffers on afterwards
(a note, as in A1 / A2).

### 6.5 USB0, SPIFI, crystal

- USB0 (E1, E2, E3, F3): dedicated pins, ROM / device stack, not configured through the SCU. AGREE. F1 USB0_ID (J2.4):
  never read (device only) - PCB-ONLY.
- SPIFI (E7, A7, D7, C7, B7, B8 = P3_8, P3_3, P3_7, P3_6, P3_5, P3_4): set only by 3.10's bootloader (0x13 / 0xD3 /
  0xF3, section 3); neither application touches them; both carry the spifilib table with "W25Q32FV" JEDEC EF 40 16
  (`T38/src/spifi_devices.c:257-259`, `T310/src/spifi_devices.c:248-250`), the id A's U5 W25Q32JV answers. AGREE.
- XTAL1 / XTAL2 (B1, C1): both assume 24 MHz (0.2); A's X1 is 24 MHz. AGREE.

### 6.6 Other balls 3.8 configures (EMC / SD park in `app_init`, `T38/src/fsm.c:1304-1319`)

| Ball | Pin | 3.8 | 3.10 | A | Verdict |
|---|---|---|---|---|---|
| J1 | P1_3 | 0x50 (GPIO0[10] in, no pull) | - | SCLK | PCB-ONLY (parked input, keeps off A8's SPI clock) |
| J2 | P1_4 | 0x50 (GPIO0[11] in) | - | SCT_NSS | PCB-ONLY (parked) |
| J4 | P1_5 | 0x50 (GPIO1[8] in) | PIN_INT0 (5.3) | FRAME | 3.8 PCB-ONLY (parked); 3.10 AGREE |
| G6 | P3_2 | 0x1C (F4 GPIO5[9], pull-down, buffer off); the code then clears DIR3 bit 2 (GPIO3[2], another pin) | - | no net | CODE-ONLY (harmless) |
| H4 | PF_4 | 0x19 (F1 GP_CLKIN in, pull-down) | - | no net | CODE-ONLY (harmless) |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 | - | not bonded on TFBGA100 | n/a |

Remaining A balls used by neither firmware on model 603: H5 (P1_8, 297 revision only), H7, J10, K9, A9, B9, F7, E9, E10
(no net on A); C6 (P2_8) and C10 (P2_7) VDD ties; ADC / RTC balls tied or open; debug balls (TCK, TMS, TDI, TDO, DBGEN,
RESET: J1 pads and R3 10k, PCB-ONLY).


## 7. Ball table

One row per ball either side uses (63; supply / ground balls left out). `T38` = `s-f/targets/compact_8hz_3_8_1_24`,
`T310` = `s-f/targets/compact_pro_3_10_1_25`. Each firmware is judged with its own pair: 3.8 with S206_full,
3.10 with S304_full. "-" in a verdict column = neither side uses the ball for that firmware (not counted). Generated by
`work/fw_pins/fwA3/balltable.py` from the findings of sections 2-6.

| Ball | Port pin / GPIO | Firmware: SCU func + mode, role, direction, name in code (file:line), status | PCB: net, other end | Verdict 3.8 (+ S206_full) | Verdict 3.10 (+ S304_full) | Proposed shared name | Note |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | 3.8: F1 CLKOUT (SFSCLK_0 0xF1), PLL0AUDIO 60 MHz while streaming, BASE_OUT powered down otherwise (`clk_setup_sgpio_48mhz` T38/src/clocks.c:573), LIVE. 3.10: F1 CLKOUT (0xD1, `sgpio_clock_enable` T310/src/gpio.c:225), 48 MHz while streaming (T310/src/clocks.c:760), LIVE | CLK0 -> R4 100R -> MCLK J3.18 -> S206_full die land 12 / S304_full R1 51R -> die land 17 | NAME | NAME | MCLK | code calls it an "SGPIO clock" |
| J5 | P1_9 / GPIO1[2] | both (603): 0x10 output; `gpio_display_enable_set(e)` writes !e: low at boot / stop, high after stream start (T38/src/gpio.c:286, T310/src/gpio.c:249), LIVE; 297: revision strap (OTHER-MODEL) | ARESET_N J3.10 -> S206_full die land 7 / S304_full L1 -> die land 13 | NAME | NAME | ARESET_N | polarity agrees (arg 1 = reset held) |
| K4 | P1_6 / GPIO1[9] | 3.8: F1 CTIN_5 in + pull-down (0x59) during capture, 0x50 idle (`capture_engine_start` / `capture_sct_pins_idle`), LIVE. 3.10: never configured | ARESET_N (with J5) | AGREE | PCB-ONLY | ARESET_N | 3.8's SCT watches the reset it drives |
| E8 | P2_10 / GPIO0[14] | both (603): 0x10 output, set high once (3.8 `app_init` T38/src/fsm.c:1296-1299; 3.10 `gpio_power_reset_set(1)` T310/src/gpio.c:276), never low, LIVE | FPA_EN J3.14 -> LP5907 U2 EN, R5 22k to GND (both boards) | NAME | NAME | FPA_EN | undefined EN level until app_init (4.3) |
| K1 | P1_2 / GPIO0[9], BOOT1 | 3.8: F5 SSP0_MOSI slave input (0x45), 0x40 idle, LIVE. 3.10: never touched | MOSI J3.22 -> S206_full R3 100R -> die land 10 / S304_full **GND** | AGREE | PCB-ONLY | MOSI | 3.10 + S304_full: grounded, never driven (5.1) |
| K2 | P1_1 / GPIO0[8], BOOT0 | 3.8: F5 SSP0_MISO slave output (0x05) during capture, 0x40 idle, LIVE. 3.10: never touched | P1_1 -> R2 100R -> MISO J3.12 -> S206_full R3 -> die land 9 / S304_full **GND** | AGREE | PCB-ONLY | MISO |  |
| A8 | P3_0 | 3.8: F4 SSP0_SCK slave input (0x44), LIVE. 3.10: never touched | SCLK J3.20 -> S206_full R3 -> die land 11 / S304_full **GND** | AGREE | PCB-ONLY | SCLK |  |
| J1 | P1_3 / GPIO0[10] | 3.8: 0x50 GPIO in, no pull (parked, `app_init` fsm.c:1304). 3.10: never touched | SCLK (with A8) | PCB-ONLY | PCB-ONLY | SCLK | parked |
| A10 | P2_13 / GPIO1[13] | 3.8: F1 CTIN_4 in + pull-up (0x41) during capture, 0x50 idle, never an output, LIVE. 3.10: never touched | SCT_NSS J3.16 -> S206_full R3 -> die land 8 / S304_full **GND** | AGREE | PCB-ONLY | SCT_NSS | no flash CS use in either (5.1) |
| J2 | P1_4 / GPIO0[11] | 3.8: 0x50 in (parked). 3.10: never touched | SCT_NSS (with A10) | PCB-ONLY | PCB-ONLY | SCT_NSS | parked |
| H1 | P1_0 / GPIO0[4] | 3.8: F5 SSP0_SSEL in (0x45) during capture, 0x40 idle, LIVE. 3.10: model loop test, GPIO out high then low, left driving low (`peripherals_init`), LIVE | `Net-(U2G-P1_0)`: B10 only | AGREE | AGREE | SCT_SSEL | or R7's neutral `P2_9_P1_0` |
| B10 | P2_9 / GPIO1[10], BOOT3 | 3.8: F1 CTOUT_3 out (0x11) during capture, 0x50 idle, LIVE. 3.10: loop-test input, pull-down then pull-up, left 0x40, LIVE | same net -> H1 | AGREE | AGREE | SCT_SSEL | HIGH at reset |
| J4 | P1_5 / GPIO1[8] | 3.8: 0x50 in (parked). 3.10: 0x40 in, PIN_INT0 rising (PINTSEL 0x28), LIVE | FRAME J3.19 -> S206_full open / S304_full L1 -> die land 14 | PCB-ONLY | AGREE | FRAME |  |
| J7 | P1_11 / GPIO1[4] | 3.10: 0x40 in, PIN_INT1 falling (0x24), LIVE. 3.8: - | FRAME | PCB-ONLY | AGREE | FRAME |  |
| K7 | P1_12 / GPIO1[5] | 3.8: **0x10 GPIO output = buck MODE** (`gpio_p1_10_set` T38/src/gpio.c:245, 0x10003EBA), 1 / 0 per power mode, LIVE. 3.10: F6 SGPIO8 in (0x56) = slice qualifier, parked 0x58, LIVE | FRAME | CONFLICT | AGREE | FRAME | 3.8 uses B's MODE pin; open P3.5 on S206_full (harmless there) |
| H8 | P1_13 / GPIO1[6] | 3.10: parked 0x58 (pull-down), never read. 3.8: - | RW J3.21 -> S206_full open / S304_full L1 -> die land 15 | PCB-ONLY | PCB-ONLY | RW |  |
| J9 | P6_2 / GPIO3[1] | 3.10: 0x40 in, PIN_INT3 falling (0x61), LIVE. 3.8: - | RW | PCB-ONLY | AGREE | RW |  |
| K10 | P1_20 / GPIO0[15] | 3.10: 0x40 in, PIN_INT2 rising (0x0F), LIVE. 3.8: - | RW | PCB-ONLY | AGREE | RW |  |
| J8 | P1_14 / GPIO1[7] | 3.10: F6 SGPIO10 in (0x56) = slice clock, LIVE. 3.8: - | PCLK J3.23 -> S206_full open / S304_full L1 -> die land 16 | PCB-ONLY | AGREE | PCLK |  |
| G2 | P0_0 / GPIO0[0] | 3.10: F3 SGPIO0 (0x53) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L2 -> DATA0 J3.15 -> S206_full open / S304_full L2 -> die land 12 | PCB-ONLY | AGREE | DATA0 | MCU side net = port name |
| G1 | P0_1 / GPIO0[1] | 3.10: F3 SGPIO1 (0x53) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L2 -> DATA1 J3.13 -> S206_full open / S304_full L2 -> die land 11 | PCB-ONLY | AGREE | DATA1 | MCU side net = port name |
| K8 | P1_15 / GPIO0[2] | 3.10: F2 SGPIO2 (0x52) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L2 -> DATA2 J3.11 -> S206_full open / S304_full L2 -> die land 10 | PCB-ONLY | AGREE | DATA2 | MCU side net = port name |
| H9 | P1_16 / GPIO0[3] | 3.10: F2 SGPIO3 (0x52) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L2 -> DATA3 J3.9 -> S206_full open / S304_full L2 -> die land 9 | PCB-ONLY | AGREE | DATA3 | MCU side net = port name |
| G10 | P2_0 / GPIO5[0] | 3.10: F0 SGPIO4 (0x50) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L5 -> DATA4 J3.7 -> S206_full open / S304_full L3 -> die land 8 | PCB-ONLY | AGREE | DATA4 | MCU side net = port name |
| G7 | P2_1 / GPIO5[1] | 3.10: F0 SGPIO5 (0x50) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L5 -> DATA5 J3.5 -> S206_full open / S304_full L3 -> die land 7 | PCB-ONLY | AGREE | DATA5 | MCU side net = port name |
| F5 | P2_2 / GPIO5[2] | 3.10: F0 SGPIO6 (0x50) input, parked 0x58 / 0x5C, LIVE. 3.8: -; 297: GPIO output = that board's sensor enable (OTHER-MODEL, both) | L5 -> DATA6 J3.3 -> S206_full open / S304_full L3 -> die land 6 | PCB-ONLY | AGREE | DATA6 | MCU side net = port name |
| G9 | P2_6 / GPIO5[6] | 3.10: F0 SGPIO7 (0x50) input, parked 0x58 / 0x5C, LIVE. 3.8: - | L5 -> DATA7 J3.1 -> S206_full open / S304_full L3 -> die land 5 | PCB-ONLY | AGREE | DATA7 | MCU side net = port name |
| D8 | P2_3 / GPIO5[3] | both: F4 GPIO out + EHD (0x14), direct pair, + side (`sensor_gpio_control` T38/src/gpio.c:417, T310/src/gpio.c:343), LIVE | FLAG+ J3.6 -> TH2 | NAME | NAME | FLAG+ |  |
| H10 | P1_17 / GPIO0[12] | both: F0 GPIO out + EHD (0x10), 100R pair, + side, same level as D8, LIVE | P1_17 -> R8 100R -> FLAG+ | NAME | NAME | FLAG+ |  |
| D9 | P2_4 / GPIO5[4] | both: direct pair, - side, LIVE | FLAG- J3.8 -> TH1 | NAME | NAME | FLAG- |  |
| D10 | P2_5 / GPIO5[5] | both: 100R pair, - side, same level as D9, LIVE | P2_5 -> R9 100R -> FLAG- | NAME | NAME | FLAG- | one coil, not two |
| H6 | P1_10 / GPIO1[3] | 3.10: 0x10 output, 1 = forced PWM (`gpio_p1_10_set` T310/src/gpio.c:209), LIVE. 3.8: only the 297 revision strap (OTHER-MODEL), **never driven on 603** | BUCK_MODE -> U4.2 MODE, R1 237k to GND | CONFLICT | NAME | BUCK_MODE | 3.8: A's buck mode uncontrolled |
| K6 | CLK2 | 3.8: **F1 CLKOUT + pull-down (0x19)** set in `app_init` (T38/src/fsm.c:1318), never changed: 60 MHz out while streaming, LIVE. 3.10: never written | GND | CONFLICT | AGREE | - | lineage trait (Compact 32K); B, C, D tie it too |
| G4 | P1_7 / GPIO1[0] | both: GPIO out pulse 1 / 0 / 1 = MFi coprocessor reset (`sensor_reset_pulse`), then 0x00 in + pull-up, LIVE; 297: revision strap (OTHER-MODEL) | no net | CODE-ONLY | CODE-ONLY | CP_RST | no MFi chip on A |
| D6 | I2C0_SCL | both: SFSI2C0 0x808, I2C0 master 400 kHz, address 0x11, LIVE | no net | CODE-ONLY | CODE-ONLY | I2C0_SCL |  |
| E6 | I2C0_SDA | both: same | no net | CODE-ONLY | CODE-ONLY | I2C0_SDA |  |
| F9 | P6_5 / GPIO3[4] | 3.10: model strap "hi", 0x40, reads 1, LIVE. 3.8: - | no net | - | AGREE | - | open = 1 is part of 603 |
| F8 | P6_9 / GPIO3[5] | both: model strap, 0x40, reads 0, left 0x40, LIVE (T38/src/fsm.c:1229, T310/src/periph_init.c:47) | GND | AGREE | AGREE | - | pull-up into the tie |
| F6 | P6_4 / GPIO3[3] | 3.10: revision bit 2 (0x40, then 0x58), LIVE. 3.8: - | GND | PCB-ONLY | AGREE | - | tie read by 3.10 (and ff / 9hz / 4.218 / 10.109) |
| G5 | P6_1 / GPIO3[0] | both: revision bit 1 (3.8 then 0x10, 3.10 then 0x58), LIVE | GND | AGREE | AGREE | - |  |
| C9 | P6_11 / GPIO3[7] | both: revision bit 0, LIVE | GND | AGREE | AGREE | - | revision 0 |
| C6 | P2_8, BOOT2 | - | VDD | AGREE | AGREE | - | boot pin (4.2) |
| C10 | P2_7, ISP | - | VDD | AGREE | AGREE | - | no ISP |
| E7 | P3_8 | 3.10 bootloader: F3 SPIFI (0x13, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_CS -> U5.1 | AGREE | AGREE | SPIFI_CS |  |
| A7 | P3_3 | 3.10 bootloader: F3 SPIFI (0xD3, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_SCK -> U5.6 | AGREE | AGREE | SPIFI_SCK |  |
| D7 | P3_7 | 3.10 bootloader: F3 SPIFI (0xD3, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_MOSI -> U5.5 | AGREE | AGREE | SPIFI_MOSI |  |
| C7 | P3_6 | 3.10 bootloader: F3 SPIFI (0xD3, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_MISO -> U5.2 | AGREE | AGREE | SPIFI_MISO |  |
| B7 | P3_5 | 3.10 bootloader: F3 SPIFI (0xD3, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_SIO2 -> U5.3 | AGREE | AGREE | SPIFI_SIO2 |  |
| B8 | P3_4 | 3.10 bootloader: F3 SPIFI (0xF3, `boot_main.c:54-59`), LIVE; both apps run from SPIFI and keep the set-up | SPIFI_SIO3 -> U5.7 | AGREE | AGREE | SPIFI_SIO3 |  |
| E1 | USB0_DP | both: USB0 device (dedicated pin), LIVE | USB0_DP -> L3 -> J2 | AGREE | AGREE | USB0_DP |  |
| E2 | USB0_DM | both: USB0 device (dedicated pin), LIVE | USB0_DM -> L3 -> J2 | AGREE | AGREE | USB0_DM |  |
| E3 | USB0_VBUS | both: USB0 device (dedicated pin), LIVE | VBUS | AGREE | AGREE | VBUS |  |
| F3 | USB0_RREF | both: USB0 device (dedicated pin), LIVE | R22 12k | AGREE | AGREE | R22 |  |
| F1 | USB0_ID | never read (device only) | USB0_ID -> J2.4 | PCB-ONLY | PCB-ONLY | USB0_ID |  |
| B1 | XTAL1 | both: 24 MHz assumed | X1 24 MHz | AGREE | AGREE | - |  |
| C1 | XTAL2 | both: same | X1 | AGREE | AGREE | - |  |
| H2 | TCK / SWDCLK | not used | J1.1, R3 10k | PCB-ONLY | PCB-ONLY | TCK_SWCLK | debug |
| C4 | TMS / SWDIO | not used | J1.2, R3 10k | PCB-ONLY | PCB-ONLY | TMS_SWDIO | debug |
| G3 | TDI | not used | J1.3 | PCB-ONLY | PCB-ONLY | TDI | debug |
| H3 | TDO / SWO | not used | J1.4 | PCB-ONLY | PCB-ONLY | TDO_SWO | debug |
| A6 | DBGEN | not used | R3 10k | PCB-ONLY | PCB-ONLY | DBGEN | debug |
| B6 | RESET | not used | RESET_N: R3 10k, C19, J1.5 | PCB-ONLY | PCB-ONLY | RESET_N | debug |
| C3 | RTC_ALARM | 3.10: CREG0 bits 7:6 = 3 (alarm pin inactive, `app_init` app_init.c:175). 3.8: - | no net | - | AGREE | - |  |
| G6 | P3_2 / GPIO5[9] | 3.8: F4 + pull-down, buffer off (0x1C). 3.10: - | no net | CODE-ONLY | - | - | harmless |
| H4 | PF_4 | 3.8: F1 GP_CLKIN in + pull-down (0x19). 3.10: - | no net | CODE-ONLY | - | - | harmless |

Counts (balls):

| Verdict | 3.8.1.24 + S206_full | 3.10.1.25 + S304_full |
|---|---|---|
| AGREE | 24 | 37 |
| NAME | 7 (K3, J5, E8, D8, H10, D9, D10) | 8 (the same + H6) |
| CONFLICT | **3** (K7, H6: buck MODE on B's pin; K6: CLK2 CLKOUT into GND) | **0** |
| CODE-ONLY | 5 (G4, D6, E6: MFi probe; G6, H4: parked) | 3 (G4, D6, E6) |
| PCB-ONLY | 24 (the 304 bus J4 J7 H8 J9 K10 J8 + DATA0-7, J1 J2 parked, F6, F1, 6 debug) | 15 (the SPI group K1 K2 A8 J1 A10 J2 + K4, H8, F1, 6 debug) |
| total | 63 | 63 |


## 8. Devices the firmware talks to vs the parts

| Device | 3.8.1.24 | 3.10.1.25 (+ bootloader) | Board / pair has | Verdict |
|---|---|---|---|---|
| MCU | image from an LPC43S30 (dump trailers; slot headers AES-decrypted with the boot-ROM AES API, `fw_slot_trailer_read`) | the same, plus the bootloader's AES-CBC image decrypt and the app's encrypted settings pages (`docs/FPS_SCAN_CUSTOM_SENSOR.md` 3, 16.2) | A `parts.yaml`: U2 LPC4330FET100 | pinout identical (same TFBGA100 family); but a plain LPC4330 has no AES engine, so these packaged images (and 3.10's bootloader) need an LPC43S30. Question for the user (Q2) |
| SPIFI flash | spifilib table incl. "W25Q32FV" EF 40 16 (`T38/src/spifi_devices.c:257-259`); slots 0x14030000 / 0x14050000 / 0x14070000, calibration blocks to 0x14220000 | same entry (`T310/src/spifi_devices.c:248-250`, and in the bootloader); calibration to 0x142E0000 | U5 W25Q32JV (EF 40 16), 4 MB | AGREE |
| Sensor-board flash | none (no driver) | none | S206_full / S304_full: none | AGREE (consistent) |
| MFi coprocessor | I2C0 400 kHz, 7-bit 0x11, regs 0x00 (8 B) / 0x30 (2 B), reset on P1_7; at boot and on demand | same | none on A | CODE-ONLY (probe fails, plain USB) |
| Crystal | 24 MHz | 24 MHz | X1 24 MHz | AGREE |
| Sensor | 206 x 156 die, SPI master; chip-id check against flash 0x14020004 by die revision 1201 / 1402 | 320 x 240 ("PIR324") die, parallel bus | S206_full: 18-land die (B's); S304_full: 23-land die (C's) | AGREE for the pairs in 0.3 |
| USB | VID 0x289D PID 0x0010, "PIR206 Thermal Camera" | VID 0x289D PID 0x0011, "PIR324 Thermal Camera" | J2 micro-USB, L3 ECMF02 | AGREE |

## 9. Where 3.8.1.24 and 3.10.1.25 differ, from each other and from the five A1 / A2 firmwares

| Pin use | 3.8.1.24 | 3.10.1.25 | 8.108.1.19 (A1) | 2.27.1.33 / 10.9.1.31 (A1) | 4.218.1.15 (A2) | 10.109.1.15 (A2) |
|---|---|---|---|---|---|---|
| Sensor / capture | 206, SSP0 14-bit slave + SCT + GPDMA | 304, SGPIO + PIN_INT0-3 | 206, as 3.8 | 304, as 3.10 | 304, as 3.10 | 304, as 3.10 |
| MCLK (CLK0) | 0xF1, 60 MHz | 0xD1, 48 MHz | 0xF1, 60 MHz | 0xD1, 72 / 48 MHz | 0xD1, 48 MHz | 0xD1, 48 MHz |
| Published rate | 8 Hz = 1 in 4 captures | 8.84 Hz = 1 in 2 captures | (8 Hz product) | 27 Hz / (`-9HZ` build target) | 17.68 Hz frame clock (A2) | as 4.218 |
| Model straps | P6_9 only (297 / 603) | P6_5 + P6_9 + P1_0 -> P2_9 loop (297 / 714 / 603) | as 3.8 | as 3.10 | as 3.10 | as 3.10 |
| Revision straps (603) | P6_11, P6_1 | P6_4, P6_1, P6_11 | as 3.8 | as 3.10 | as 3.10 | as 3.10 |
| Platform choice | I2C probe | model | I2C probe | model | model | model |
| P1_0 / P2_9 link | SCT CTOUT_3 -> SSP0_SSEL | model loop test | as 3.8 | as 3.10 | as 3.10 | as 3.10 |
| P1_6 (K4) | CTIN_5 | - | CTIN_5 | - | - | - |
| Buck MODE | **P1_12 (K7)**, B's wiring | P1_10 (H6) | P1_12 | P1_10 | P1_10 | P1_10 |
| CLK2, PF_4, P3_2 | parked; **CLK2 = CLKOUT** | - | as 3.8 | - | - | - |
| Sensor-board flash (SSP0 master, P2_13 CS output) | **none** | **none** | yes (+ bootloader probe) | yes | none | yes |
| A10 / K1 / A8 / K2 | inputs (slave SPI) + K2 MISO out | **never touched** | flash master outputs + slave capture | flash master outputs, A10 left HIGH | never touched | flash master outputs, A10 left HIGH |
| Shutter, ARESET_N (P1_9), FPA_EN (P2_10), MFi probe (I2C0 + P1_7) | same code in all seven | | | | | |
| Bootloader pins | (no target) | SPIFI only | SPIFI + sensor probe | SPIFI only | (no target) | (no target) |
| CONFLICTs on A (A1 / A2's lists) | K7 / H6 (buck), K6 (CLK2) | **none** | K7 / H6, K6 | flash probe vs S304_full's GND (A10, K1, A8) | none | flash probe vs S304_full (A10) and vs the 206 dies (A10, K1, A8) |

So, pin for pin: **3.10.1.25 = 4.218.1.15** (registers and values identical; only `peripherals_init`'s four OTP
words differ, not a pin) and **3.8.1.24 = 8.108.1.19 without its sensor-flash driver** (and without its
bootloader's sensor probe; one SCT match value 0x50 vs 0x140, a timing). Between themselves the two share only the
common family code (shutter, ARESET_N / FPA_EN on model 603, MFi probe); everything about the camera bus, clocks,
straps and buck pin differs because they come from the two different code lines (32K Compact / XR line vs the
80K Compact Pro line, 0.3). The two pairs that A1 / A2 found flash-probe conflicts for (S304_full with the flash
firmwares) are clean with 3.10, and 3.8's two conflicts are the ones 8.108.1.19 already showed.

## 10. Naming proposals (rename nothing)

### 10.1 One shared name per function

PCB names follow `schematic/reviews/naming_nets.md` (connector names on J3 nets, port names on the MCU side of
series parts, FLAG+ / FLAG-). Same proposals as fw_pins_A1.md 11.1 / fw_pins_A2.md 10, confirmed by these two images:

| Function | PCB net (keep) | 3.8 / 3.10 code name | Proposed shared name (code side) |
|---|---|---|---|
| Sensor master clock, K3 | `CLK0` (U2 side) -> `MCLK` | `sgpio_clock_enable`, `clk_setup_sgpio_48mhz` (60 MHz in 3.8, which has no SGPIO) | `MCLK`; code `mclk_out_enable`, `mclk_setup` |
| Sensor reset, J5 (+ K4) | `ARESET_N` | `gpio_display_enable_set` (`gpio_1000569C`, "display enable") | `ARESET_N`; code `sensor_reset_set(int hold)` |
| Sensor power, E8 | `FPA_EN` | `gpio_power_reset_set` (`gpio_100056F8`), 3.8 inline in `app_init` | `FPA_EN`; code `fpa_power_set` |
| Both pins, per model | - | `scu_display_pins_init` (`scu_1000574C`) | code `sensor_ctrl_pins_init` |
| Shutter, D8 + H10 / D9 + D10 | `FLAG+` / `FLAG-` (`P1_17`, `P2_5` before R8 / R9) | `sensor_gpio_control` ("two coils") | `FLAG+` / `FLAG-`; code `shutter_drive` |
| Buck mode, H6 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` (3.10 drives P1_10; 3.8's same-named routine drives P1_12) | `BUCK_MODE`; code `buck_mode_set` |
| MFi reset, G4 (no net on A) | (`CP_RST` on B / C / D) | `sensor_reset_pulse` | `CP_RST`; code `cp_reset_pulse` |
| P2_9 - P1_0 link | `Net-(U2G-P1_0)` (naming_nets R7: `P2_9_P1_0`) | 3.8: SCT CTOUT_3 -> SSP0_SSEL; 3.10: model loop test | `SCT_SSEL` (3.8's / 8.108.1.19's use) or keep `P2_9_P1_0` - user's choice (fw_pins_A1.md Q4) |
| SPI group | `MISO`, `MOSI`, `SCLK`, `SCT_NSS` | SSP0_MISO / MOSI / SCK (slave), SCT CTIN_4 | keep (in 3.8's slave capture `MOSI` carries die -> LPC, `MISO` LPC -> die) |
| Board model | silk "PCB604 Rev B" | model 603, revision 0 | no rename; A's README could note "firmware reads model 603 rev 0" |

### 10.2 Firmware-side name errors seen in these two targets (for the firmware repo's owner; nothing changed)

- Repo target names: `compact_8hz_3_8_1_24` and `compact_pro_3_10_1_25` (+ `_bootloader`) are Starter-Kit (Mosaic)
  builds (0.3). Names in the style of the other Mosaic targets would be `mosaic_8hz_3_8_1_24` and
  `mosaic_9hz_3_10_1_25` (+ `mosaic_9hz_3_10_1_25_bootloader`); the repo's prose names "Seek Scan" and "custom
  sensor / HT-201" are the products the dumps came from.
- 3.8 `gpio_p1_10_set` (`T38/src/gpio.c:245`) drives P1_12 (its comment says so); `clk_setup_sgpio_48mhz`
  (`T38/src/clocks.c:573`) programs 60 MHz and the image has no SGPIO.
- `cgu_base_enable(n)` (`T38/src/clock_18xx_43xx.c:213`, `T310/src/clocks.c:224`) sets bit 0 of PLL0USB_CTRL /
  PLL0AUDIO_CTRL, the power-down bit: it powers the PLL down; `cgu_base_clock_enable2` clears it.
- 3.8 `scu_config_pin_group` / `scu_pin_apply` (0x100055F2 / 0x100055A4) are clock-branch helpers (they call
  `ccu_clock_enable` / `cgu_clock_disable`), not SCU pin routines; `app_init`'s "pin table" loop is a clock table.
- 3.8 `app_init` sets P3_2 = 0x1C (GPIO5[9]) and then clears DIR3 bit 2 (GPIO3[2], another pin) (`T38/src/fsm.c:1311-1312`):
  harmless, an inherited slip.
- `sensor_reset_pulse` resets the MFi coprocessor, not the sensor (as A1 / A2 said).


## Where I am

All sections and the Summary written (2026-12-10). Done; nothing open beyond the user's questions in the Summary.
Scratch (`work/fw_pins/fwA3/`): `dis_scan.py` (fwA2's scanner, full-slot extents, `BINP` for the bootloader),
`mmio_*.txt` / `dump_*.txt` (both images, the bootloader, 8.108.1.19, 4.218.1.15, 10.109.1.15, Compact 4.8.1.9 /
4.8.1.20, Compact Pro 1.0.3.2 / FF 1.0.3.2), `cmpsets.py` -> `cmp_all.txt`, `cmp_compact.txt`, `cmpfuncs.py`,
`difffunc.py`, `litcheck.py`, `pcbnets.py`, `balltable.py` -> `balltable.md`, `strs.py`, `findwords.py`.

## The user's decision (2026-12-10)

Question 2 (LPC43S30 vs LPC4330): **keep LPC4330** (the user: "keep lpc4330"). U2 stays LPC4330FET100 on A, B, C
and D, as the part lists say; the firmware project recorded the same correction on 2026-09-21. The `43S30`
strings in the dump trailers are build-target names; nothing in the schematic changes.
