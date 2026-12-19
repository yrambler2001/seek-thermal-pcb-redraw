# Firmware vs PCB: what runs on which board, and what the check found (2026-12-10 / 11; board-ID check 2026-12-19)

> "The half boards" / "the halves" = S206_8FPS and S304_9FPS; "the full boards" / "the full pair" = S206_32FPS and
> S304_18FPS.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths and board names of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

The original cameras' firmware was reconstructed in a separate repository (`s-f` below). This file records the
check of that firmware against our redrawn PCBs: which firmware runs on which board and sensor board, what the
board straps read, every conflict found and what was decided and done about it.

The reports in `schematic/reviews/fw_pins/` were written before the boards' renames and use the board names of
their day.

Contents:
1. What was checked and how
2. The board <-> firmware map (all 51 targets)
3. Straps and boot, per board
4. Findings: (a) errors in our redraw, (b) quirks of the original, (c) firmware bugs, (d) misleading firmware
   names, (e) misnamed firmware folders
5. The user's decisions
6. The renames (PCB done; firmware waiting for the Mac run)
7. Open items
8. Index of the reports

## 1. What was checked and how

**The firmware side.** Repository `s-f`, branch `4.218.1.15`, read-only. Each target folder `s-f/targets/<t>/` holds
one factory image (an application or a bootloader) with:
- `base/<t>/firmware_to_be_reconstructed.asm`: the IDA disassembly of the factory image. **This is the truth.**
  Where IDA left raw bytes, the agents disassembled them again (capstone).
- `src/`, `include/`: reconstructed C, matched byte for byte to the image where it is finished. It gives the names,
  nothing more: much of it is dead donor code that is not in the image.

The agents listed every access to the pin hardware (SCU pin mux, GPIO, PIN_INT, SGPIO, SSP, SCT, I2C, USB0, SPIFI,
CLKn) and followed each one to a ball of U2 (LPC4330, TFBGA100) and on through the copper.

**The PCB side.** `pcb/<board>/decisions/nets.yaml` and the parts files; for Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 also the connector into
each sensor board (`schematic_common/pairs/`). Review rv3 checked the facts that the conflicts rest on against the
layer photos.

**Rounds.**
- Round 1: one report per board (Mosaic_PCB604_REV_B in three, plus Compact 1.3.0.0), then three independent reviews: rv1
  (Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 claims, in the images), rv2 (Mosaic_PCB604_REV_B claims, in the images), rv3 (the copper, on the
  photos).
- Round 2: the other 28 applications and 4 bootloaders, each diffed against its closest checked sibling.
- `fw_pins_names.md`: one shared name per signal function (28 functions) and the firmware rename list.

**Status of each firmware pin use** (only a LIVE use can be a conflict):

| Status | Meaning |
|---|---|
| LIVE | runs on this board, given its straps and its sensor |
| OTHER-MODEL | a branch taken only on another board model / revision / sensor |
| UNREACHED | never called, or a table entry never used |
| CONST-ONLY | a constant or data, not used as a pin (e.g. balls not bonded on TFBGA100) |
| UNSURE | the report says why |

**Verdict per ball:**

| Verdict | Meaning |
|---|---|
| AGREE | same function, same or equivalent name |
| NAME | same function, different name |
| CONFLICT | function / direction / pull / level disagree |
| CODE-ONLY | the code drives or reads it; the PCB leaves it unconnected |
| PCB-ONLY | the PCB connects it; the code never uses it |

**Model codes.** The firmware's board-model codes are the boards' part numbers: **297** = Compact_PN_297_REV_2 (silk "PN 297"),
**714** = Compact_Pro_PN_714_REV_D (silk "PN 714") and Nano_PCB5070_REV_8, **603** = Mosaic_PCB604_REV_B (silk "PCB604"; the 2016 images' log calls PN603
the "NXP Universal Processor Board"). 368, 715 and Nano 300's 1603 appear in tables but no strap produces them (UNREACHED).

## 2. The board <-> firmware map

`s-f` has **51 target folders: 39 applications and 12 bootloaders**. All 51 are covered, one row each below.

Key to the columns:
- **Folder**: `s-f/targets/<folder>`. "->" gives the new name on the firmware branch `pcb-names` (section 6).
- **Board(s)**: where it runs. "(also ...)" = it would run there too by its strap rule; not that board's firmware.
- **Straps**: which strap rule it uses (section 3) and what it reads on its board. "hard-wired" = no strap read; the
  pins are fixed for one board.
- **Quirks**: LIVE conflicts and quirks, by the ids of section 4: b1-b10 = quirks of the original, c1-c3 = firmware
  bugs. "0" = no conflict on that board. The schematic items of section 4(a) (the die's SPI pin types, now fixed;
  die land 8's direction, kept) showed in every 206-die build and are not repeated in the rows.
- **Report**: in `schematic/reviews/fw_pins/`, by file name (`A1` / `B` = `fw_pins_A1.md` / `fw_pins_B.md`, fwA1 / fwB
  in the text); `r2_` = `fw_pins_r2_`.

### Mosaic builds (board Mosaic_PCB604_REV_B)

| # | Folder | Version, product | Board(s) | Sensor board, sensor | Straps -> result | Quirks | Report |
|---|---|---|---|---|---|---|---|
| 1 | `mosaic_ff_27hz_2_27_1_33` | Mosaic FF 2.27.1.33 ("Mosaic 320x240 FF") | Mosaic_PCB604_REV_B | 304 die, parallel bus (SGPIO), MCLK 72 MHz. 27 Hz needs the die on Mosaic_PCB604_REV_B's MCLK: S304_18FPS (fwA1 also named Nano_PCB5070_REV_8's S304_Nano_27FPS). Which one: the user is not sure | P6_5 + P6_9 + loop -> 603 rev 0 | b5 with S304_18FPS | A1, rv2 |
| 2 | `mosaic_ff_bootloader` | its bootloader (Jan 2019) | Mosaic_PCB604_REV_B | - | none | 0 (SPIFI pins only) | A1 |
| 3 | `mosaic_18hz_10_9_1_31` -> `mosaic_9hz_10_9_1_31` | Mosaic 10.9.1.31 ("Mosaic 320x240", build `80K_4330_J30-9HZ`) | Mosaic_PCB604_REV_B | 304 die, SGPIO, 48 MHz: S304_9FPS (~9 FPS from its X1; flash used) or S304_18FPS | 603 rev 0 | b5 with S304_18FPS or a 206 board | A1, A2 9.1, rv2 |
| 4 | `mosaic_9hz_bootloader` | its bootloader (May 2018) | Mosaic_PCB604_REV_B | - | none | 0 (SPIFI only) | A1 |
| 5 | `mosaic_8hz_8_108_1_19` | Mosaic 8.108.1.19 ("32k Starter Kit", PIR206) | Mosaic_PCB604_REV_B | 206 die over SPI (die master, SSP0 slave + SCT), 60 MHz: S206_8FPS (8.6 FPS from X1) or S206_32FPS | P6_9 -> 603 rev 0 | b1, b2; flash probe leaves A10 high until the first capture | A1, rv2 |
| 6 | `mosaic_8hz_8_108_1_19_bootloader` | its bootloader | Mosaic_PCB604_REV_B | reads the sensor board: flash JEDEC id + DATA0 -> boot mode 0-3 | none | 0 | A1 2.3, rv2 6 |
| 7 | `mosaic_18hz_4_218_1_15` | Mosaic 4.218.1.15 ("Mosaic 320x240", PIR324) | Mosaic_PCB604_REV_B | 304 die, SGPIO, 48 MHz: S304_18FPS (~18 Hz) or S304_9FPS (~9) | 603 rev 0 | 0 | A2 |
| 8 | `mosaic_18hz_10_109_1_15` | Mosaic 10.109.1.15 (file name says "206x156 Flex Cable"; the code is 320x240) | Mosaic_PCB604_REV_B | 304 die, SGPIO, 48 MHz: S304_9FPS (flash found and used) | 603 rev 0 | b5 with S304_18FPS or a 206 board | A2, rv2 |
| 9 | `compact_8hz_3_8_1_24` -> `mosaic_8hz_3_8_1_24` | Mosaic 3.8.1.24 (Starter Kit, PIR206) | Mosaic_PCB604_REV_B | 206 die, SPI, 60 MHz, 1 frame in 4 = 8 Hz: **S206_32FPS** (the user) | P6_9 -> 603 rev 0 | b1, b2 | A3 |
| 10 | `compact_pro_3_10_1_25` -> `mosaic_9hz_3_10_1_25` | Mosaic 3.10.1.25 (Starter Kit, PIR324) | Mosaic_PCB604_REV_B | 304 die, SGPIO, 48 MHz, 1 frame in 2 = 8.84 Hz: **S304_18FPS** (the user) | 603 rev 0 | 0 (no SSP code at all) | A3 |
| 11 | `compact_pro_3_10_1_25_bootloader` -> `mosaic_9hz_3_10_1_25_bootloader` | its bootloader | Mosaic_PCB604_REV_B | - | none | 0 (SPIFI only) | A3 |

### Compact builds (board Compact_PN_297_REV_2; the later ones also run on Mosaic_PCB604_REV_B)

All use Compact_PN_297_REV_2's own 18-land 206 die over SPI (die master, SSP0 slave + SCT), MCLK 60 MHz, and the MFi chip at
I2C 0x11. Builds 12-28 are hard-wired to Compact_PN_297_REV_2's pins (they fit no other board).

| # | Folder | Version, product | Board(s) | Sensor | Straps -> result | Quirks | Report |
|---|---|---|---|---|---|---|---|
| 12 | `compact_8hz_0_3_0_1` | Compact 0.3.0.1 (May 2014, DEBUG; own code base) | Compact_PN_297_REV_2 | own die | hard-wired; no revision read | 0 (CLK2 never set; MODE never driven) | r2_compact_0a |
| 13 | `compact_8hz_0_5_0_2` | Compact 0.5.0.2 (Jun 2014, DEBUG) | Compact_PN_297_REV_2 | own die | hard-wired | 0 (as 0.3.0.1) | r2_compact_0a |
| 14 | `compact_8hz_0_5_1_0` | Compact 0.5.1.0 (Jul 2014, DEBUG) | Compact_PN_297_REV_2 | own die | hard-wired | 0 (MODE on K7 back, never released) | r2_compact_0a |
| 15 | `compact_8hz_0_5_1_3` | Compact 0.5.1.3 (Jul 2014, DEBUG) | Compact_PN_297_REV_2 | own die | hard-wired | 0 (= 0.5.1.0) | r2_compact_0a |
| 16 | `compact_8hz_0_6_0_4` | Compact 0.6.0.4 (Aug 2014) | Compact_PN_297_REV_2 | own die | hard-wired | 0 | r2_compact_0a |
| 17 | `compact_8hz_0_7_0_7` | Compact 0.7.0.7 (Sep 2014) | Compact_PN_297_REV_2 | own die | hard-wired; no revision read | b1, c1 | r2_compact_0b |
| 18 | `compact_8hz_0_7_0_8` | Compact 0.7.0.8 (Sep 2014) | Compact_PN_297_REV_2 | own die | hard-wired; no revision read | b1, c1 | r2_compact_0b |
| 19 | `compact_8hz_0_8_0_0` | Compact 0.8.0.0 (Sep 2014) | Compact_PN_297_REV_2 | own die | hard-wired; no revision read | b1, c1 | r2_compact_0b |
| 20 | `compact_8hz_0_9_0_2` | Compact 0.9.0.2 (Sep 2014) | Compact_PN_297_REV_2 | own die | hard-wired; revision 7 on request | b1, c1 | r2_compact_0b |
| 21 | `compact_8hz_0_9_0_6` | Compact 0.9.0.6 (Oct 2014) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0b |
| 22 | `compact_8hz_0_9_0_7` | Compact 0.9.0.7 (Oct 2014; same code as 1.0.0.0) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0c |
| 23 | `compact_8hz_0_9_1_0` | Compact 0.9.1.0 (Oct 2014) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0c |
| 24 | `compact_8hz_0_10_0_0` | Compact 0.10.0.0 (Oct 2014) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0c |
| 25 | `compact_8hz_1_0_0_0` | Compact 1.0.0.0 (Oct 2014) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0c |
| 26 | `compact_8hz_1_2_0_0` | Compact 1.2.0.0 (Oct 2014) | Compact_PN_297_REV_2 | own die | as 0.9.0.2 | b1, c1 | r2_compact_0c |
| 27 | `compact_8hz_1_3_0_0` | Seek Compact 1.3.0.0 (Oct 21 2014, PIR206) | Compact_PN_297_REV_2 | own die | hard-wired; revision 7 on request | b1, c1 | 1300 |
| 28 | `compact_8hz_1_3_0_0_bootloader` | its bootloader (layout only) | Compact_PN_297_REV_2 | - | none | c3 (SPIFI pins only) | 1300 |
| 29 | `compact_8hz_1_3_0_8` | Compact 1.3.0.8 (Jan 2017, "32k Compact") | Compact_PN_297_REV_2; Mosaic_PCB604_REV_B | own die; Mosaic_PCB604_REV_B + S206_32FPS (the firmware's 8 FPS) | P6_9: Compact variant 1 (the 297 branch) rev 7, Mosaic variant 2 (the 603 branch) rev 0; no model number, only the revision is reported (first image that reads straps at boot) | Compact_PN_297_REV_2: b1, b3. Mosaic_PCB604_REV_B: b1, b2 | r2_compact_13x_ff |
| 30 | `compact_ff_16hz_1_3_0_8` | Compact FF 1.3.0.8 (16 Hz) | as #29 | as #29 (16 FPS) | as #29 | as #29 | r2_compact_13x_ff |
| 31 | `compact_ff_16hz_4_16_1_7` | Compact FF 4.16.1.7 (Sep 2018; pins = 4.8.1.7) | as #29 | as #29 (16 FPS) | P6_9: Compact 297 rev 7, Mosaic 603 rev 0 | as #29 | r2_compact_13x_ff |
| 32 | `compact_8hz_4_8_1_7` | Compact 4.8.1.7 (`32K_43X0_COMPACT-8HZ`) | Compact_PN_297_REV_2; Mosaic_PCB604_REV_B with a 206 board | own die; Mosaic_PCB604_REV_B + S206_32FPS | P6_9: 297 rev 7 / 603 rev 0; Compact_Pro_PN_714_REV_D and Nano_PCB5070_REV_8 misread as 297 (cannot image) | Compact_PN_297_REV_2: b1, b3 (b6 with XR's bootloader). Mosaic_PCB604_REV_B: b1, b2 | r2_compact_48x |
| 33 | `compact_8hz_4_8_1_9` | Compact 4.8.1.9 | as #32 | as #32 | as #32 | as #32 | r2_compact_48x |
| 34 | `compact_8hz_4_8_1_20` | Compact 4.8.1.20 (its dump's bootloader = XR's) | as #32 | as #32 | as #32 | Compact_PN_297_REV_2: b1, b3, b6. Mosaic_PCB604_REV_B: b1, b2 | r2_compact_48x |
| 35 | `compact_xr_8hz_4_8_2_1` | Compact XR 4.8.2.1 | Compact_PN_297_REV_2 (also Mosaic_PCB604_REV_B, 603) | own die | P6_9 -> 297 rev 7 | b1, b3, b6 | B, rv1 |
| 36 | `compact_xr_bootloader` | the XR bootloader | Compact_PN_297_REV_2 | - | none | b6 | B, rv1 2 |

### Compact Pro builds (board Compact_Pro_PN_714_REV_D)

All drive the 23-land 304 die on the parallel bus (SGPIO), MFi chip at I2C 0x11, buck MODE on H6.

| # | Folder | Version, product | Board(s) | Sensor | Straps -> result | Quirks | Report |
|---|---|---|---|---|---|---|---|
| 37 | `compact_pro_ff_18hz_4_18_2_0` | Compact PRO FF 4.18.2.0 | Compact_Pro_PN_714_REV_D (also Nano_PCB5070_REV_8 as 714 rev 4, Mosaic_PCB604_REV_B as 603) | own 304 die | P6_5 + P6_9 -> 714 rev 0 | 0 on Compact_Pro_PN_714_REV_D; b4 if loaded on Compact_PN_297_REV_2 (runs on) | C, rv1 5 |
| 38 | `compact_pro_ff_bootloader` | its bootloader (Jan 2019) | Compact_Pro_PN_714_REV_D | - | none | 0 (SPIFI only) | C |
| 39 | `compact_pro_9hz_4_9_1_15` | Compact PRO 9 Hz 4.9.1.15 | as #37 | own 304 die | 714 rev 0 | 0 (pins = 4.18.2.0) | r2_pro_49x_nano200 |
| 40 | `compact_pro_9hz_4_9_2_0` | Compact PRO 9 Hz 4.9.2.0 | as #37 | own 304 die | 714 rev 0 | 0 | r2_pro_49x_nano200 |
| 41 | `compact_pro_bootloader` -> `compact_pro_9hz_bootloader` | bootloader of both 9 Hz apps (= #38's code) | Compact_Pro_PN_714_REV_D | - | none | 0 | r2_pro_49x_nano200 |
| 42 | `compact_pro_9hz_1_0_3_0` | Compact PRO 9 Hz 1.0.3.0 (2016) | Compact_Pro_PN_714_REV_D (also Nano_PCB5070_REV_8, and Mosaic_PCB604_REV_B with an S304 board); **refuses Compact_PN_297_REV_2: reboot loop** | own 304 die | 714 rev 0 | 0 on Compact_Pro_PN_714_REV_D; b4 on Compact_PN_297_REV_2 (every reboot) | r2_pro_103x |
| 43 | `compact_pro_9hz_1_0_3_0_bootloader` | its bootloader | Compact_Pro_PN_714_REV_D | - | none | c3 | r2_pro_103x |
| 44 | `compact_pro_ff_18hz_1_0_3_0` | Compact PRO FF 1.0.3.0 (pins = #42) | as #42 | own 304 die | 714 rev 0 | as #42 | r2_pro_103x |
| 45 | `compact_pro_ff_18hz_1_0_3_0_bootloader` | its bootloader | Compact_Pro_PN_714_REV_D | - | none | c3 | r2_pro_103x |
| 46 | `compact_pro_9hz_1_0_3_2` | Compact PRO 9 Hz 1.0.3.2 | as #42 | own 304 die | 714 rev 0 | as #42 | r2_pro_103x |
| 47 | `compact_pro_ff_18hz_1_0_3_2` | Compact PRO FF 1.0.3.2 (pins = #46) | as #42 | own 304 die | 714 rev 0 | as #42 | r2_pro_103x |

### Nano builds (board Nano_PCB5070_REV_8)

| # | Folder | Version, product | Board(s) | Sensor board, sensor | Straps -> result | Quirks | Report |
|---|---|---|---|---|---|---|---|
| 48 | `nano_300_27hz_44_27_3_10` | Nano 300 44.27.3.10 (27 Hz) | Nano_PCB5070_REV_8 | S304_Nano_27FPS (304 die, SGPIO) | P6_5 + P6_9 -> 714 rev 4 | 0; b10 | D, rv1 6 |
| 49 | `nano_300_bootloader` | its bootloader | Nano_PCB5070_REV_8 | - | none | 0 (SPIFI only) | D |
| 50 | `nano_200_32hz_42_32_3_10` | Nano 200 42.32.3.10 ("Seek Nano 200", 32 Hz) | Nano_PCB5070_REV_8 | **a 206-die board without LDO, not one of our five** (SPI, SSP0 slave + SCT) | model fixed at 603; revision P6_1 / P6_11 -> 0 | b1, b2, b7, b10 | r2_pro_49x_nano200 |
| 51 | `nano200_bootloader` -> `nano_200_bootloader` | its bootloader (= #49's code) | Nano_PCB5070_REV_8 | - | none | 0 (SPIFI only) | r2_pro_49x_nano200 |

**Per board, in short:**
- **Mosaic_PCB604_REV_B**: its own seven builds (#1-#11). Through the 603 branch it also runs the later Compact builds (#29-#35)
  with a 206 board, and the Compact Pro builds (#37-#47) with a 304 board.
- **Compact_PN_297_REV_2**: #12-#36. The Compact Pro, Mosaic SGPIO and Nano 300 builds must not be loaded on it (b4).
- **Compact_Pro_PN_714_REV_D**: #37-#47, no conflict.
- **Nano_PCB5070_REV_8**: Nano 300 (#48) with S304_Nano_27FPS, no conflict. Nano 200 (#50) needs a sensor board we do not have.
  The Compact Pro builds would also run on Nano_PCB5070_REV_8 (714).

## 3. Straps and boot, per board

**The strap rules in the firmware** (all straps read with the LPC's internal pull-up, so an open ball reads 1; the loop
test reads P2_9 first against its pull-down, then against its pull-up):

| Rule | Used by | Model | Revision |
|---|---|---|---|
| P6_5 + P6_9 (+ loop) | the Compact Pro apps (#37, #39, #40, #42, #44, #46, #47), the SGPIO Mosaic builds (#1, #3, #7, #8, #10), Nano 300 (#48) | code = P6_9 + 2 x P6_5: 3 -> 297, 1 -> 714, 0 -> unknown, 2 -> loop test (P1_0 drives high, then low, 5 ms each; P2_9 reads): follows -> 603, else 714 | 603 / 714: P6_4 (bit 2), P6_1, P6_11 (bit 0); 297: P1_10 (bit 3) .. P1_7 (bit 0); not inverted. Dead 368 arm: P6_3, P6_2, P6_1, inverted, + 5 |
| P6_9 only | the 32K code: XR 4.8.2.1, 4.8.1.x, FF 4.16.1.7, 1.3.0.8 and FF 1.3.0.8, Mosaic 8.108.1.19 and 3.8.1.24 | high -> 297, low -> 603 (1.3.0.8: variant 1 / 2, no model number) | 603: P6_1 (bit 1), P6_11 (bit 0); 297: P1_10 (bit 3) .. P1_7 (bit 0); not inverted |
| none (hard-wired) | Compact 0.3.0.1 - 1.3.0.0 | - | 0.9.0.2 - 1.3.0.0 read P1_10 (bit 3) .. P1_7 (bit 0) only for the host's selector-16 request; not stored |
| fixed | Nano 200 | always 603 | P6_1, P6_11 |

The revision is only reported to the host (GetFirmwareInfo selector 16: revision, model and the OTP unique ID, 20
bytes; 1.3.0.8: the 2-byte revision only; 0.9.0.2 - 1.3.0.0 read it only for that reply and store nothing). No
reachable code branches on it: the only revision test is in the model-368 arm of the FPA-enable routine
(gpio_power_reset_set), and no strap gives 368.

**Board identification, per firmware (check of 2026-12-19).** The board-ID code of all 51 targets was read again in
s-f `targets/` (source, and a disassembly of every factory image) and reviewed independently; the ties were taken from
the built PCBs. Every application uses one of six rules (# = section 2); no bootloader reads an ID ball (the Mosaic
8.108.1.19 bootloader reads only P0_0 (G2), for its boot mode):

| Rule | Targets | Read | Model | Revision bits (none inverted) | Selector 16 reply |
|---|---|---|---|---|---|
| A: no read | Compact 0.3.0.1 - 0.8.0.0 (#12-#19) | never | none (pins fixed for Compact_PN_297_REV_2) | none | no ID reply |
| B: revision on host request only | Compact 0.9.0.2 - 1.3.0.0 (#20-#27) | at each selector-16 request; not stored, the balls left with their pull-ups | none | P1_10 b3, P1_9 b2, P1_8 b1, P1_7 b0 | 2 bytes: the revision |
| C: 1.3.0.8, variant only | 1.3.0.8, FF 1.3.0.8 (#29, #30) | boot | variant 1 (P6_9 high) or 2 (low); no model number | variant 2: P6_1 b1, P6_11 b0; variant 1: P1_10 b3 .. P1_7 b0 | 2 bytes: the revision (the variant is not sent) |
| P6_9 only | 4.8.1.7, 4.8.1.9, 4.8.1.20, FF 4.16.1.7, XR 4.8.2.1 (#31-#35); Mosaic 8.108.1.19, 3.8.1.24 (#5, #9) | boot | P6_9 high -> 297, low -> 603 | 603: P6_1 b1, P6_11 b0; 297: P1_10 b3 .. P1_7 b0 | 20 bytes |
| P6_5 + P6_9 + loop | the Compact Pro apps (#37, #39, #40, #42, #44, #46, #47); Mosaic #1, #3, #7, #8, #10; Nano 300 (#48) | boot | P6_9 + 2 x P6_5: 3 -> 297, 1 -> 714, 0 -> 0 (unknown), 2 -> loop test: 603 or 714 | 603 / 714: P6_4 b2, P6_1 b1, P6_11 b0; 297: P1_10 b3 .. P1_7 b0 | 20 bytes (3.10.1.25: the OTP words sent as 0xFFFFFFFF) |
| Nano 200 fixed | Nano 200 (#50) | boot | always 603, no strap | P6_1 b1, P6_11 b0 | 20 bytes |

- Every strap and revision read: GPIO, pull-up and input buffer on, no settle delay (the pull-ups are on from reset).
- **Loop test** (code 2 only): P1_0 (H1) becomes a GPIO output (no pull) driven high, P2_9 (B10) a GPIO input with its
  pull-down; 5 ms; P2_9 read. P1_0 driven low, P2_9 switched to its pull-up; 5 ms; P2_9 read. 603 only if P2_9 read 1,
  then 0 (it followed P1_0 against the opposite pull both times), else 714. Both balls then get the pull-up again, but
  P1_0's direction bit is never cleared: it stays an output driving low until reset.
- **The 20-byte reply**: revision u16, model u16, then the OTP bank-0 unique ID (4 words), little-endian.
- **What branches on the model** (or on 1.3.0.8's variant):
  - which revision balls are read (above);
  - the sensor reset pin: 297 / variant 1 -> P2_2 (F5), 603 / 714 / variant 2 -> P1_9 (J5); rules A and B: always P2_2;
  - the sensor enable P2_10 (E8): set up and driven only for 603 / 714 / variant 2;
  - the USB mode, only in the P6_5 + P6_9 images (sensor detection, below); the P6_9-only builds and Nano 200 take it
    from the MFi probe alone (1.3.0.8 starts at MFi and the probe changes it);
  - 1.0.3.x (#42, #44, #46, #47) reboot on any model but 603 / 714: a reboot loop on Compact_PN_297_REV_2.
- **Dead arms** (no rule produces them): 368 (revision from P6_3 / P6_2 / P6_1, inverted, + 5; sensor reset P9_3 and
  enable P7_7, neither bonded on TFBGA-100; it holds the only revision test), 715 (paired with 603 in the sensor-reset
  switch of the five 4.8.x images, 3.8.1.24, 8.108.1.19 and Nano 200, where 714 would be), 1603 (Nano 300, four
  switches).
- The P6_9-only rule's 297 branch on Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 reads H6 = BUCK_MODE: its pull-up
  against R1 100k / 237k at VDD(IO) 2.28 V gives about 1.1-1.5 V / 1.6-1.9 V against VIH 1.60 V, so revision 7 or 15
  (inferred; not those boards' firmware anyway).
- The four camera boards' MCU sheets now carry this as a table, "Board identification: U2 balls the firmware reads at
  boot": every board's row (its own boxed), the legend under it, and tags at the strap balls (one source for the four:
  `schematic_common/tables/board_id.yaml`).

**What each board's ties give** (the balls below are direct ties, no resistors; rv3 item 6 checked them on the photos.
The P6_9-only rule's 297 branch on Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 also reads H6 = BUCK_MODE, R1 to
GND):

| | Mosaic_PCB604_REV_B | Compact_PN_297_REV_2 | Compact_Pro_PN_714_REV_D | Nano_PCB5070_REV_8 |
|---|---|---|---|---|
| P6_5 (F9) / P6_9 (F8) | open / GND | open / open | GND / open | GND / VDD |
| P1_0 (H1) - P2_9 (B10) link | yes (`SSP0_SSEL`) | yes (`SSP0_SSEL`) | no (both open) | yes (`SSP0_SSEL`) |
| Revision balls | P6_4, P6_1, P6_11 GND | P1_7, P1_8, P1_9 open, P1_10 (H6) GND | P6_4, P6_1, P6_11 GND | P6_4 VDD; P6_1, P6_11 GND |
| P6_5 + P6_9 rule | **603 rev 0** | **297 rev 7** | **714 rev 0** | **714 rev 4** |
| P6_9-only rule | 603 rev 0 | 297 rev 7 | 297 (misread; no image), rev 7 or 15 (H6 pull-up against R1 100k: undefined) | 297 (misread; no image), rev 7 or 15 (H6 pull-up against R1 237k: at the VIH edge) |
| Nano 200's rule | 603 rev 0 | 603 rev 3 (wrong) | 603 rev 0 | 603 rev 0 |
| Silk | "PCB604 Rev B" (2016) | "PN 297, Rev 2" (2014) | "PN 714 Rev D" (2017) | "PCB5070 REV8" |
| Model vs silk | 603 vs 604 (b8) | agrees | agrees | no number on the silk |
| Revision vs silk | 0 vs B (b9) | 7 vs 2 (b9) | 0 vs D (b9) | 4 vs 8 (b9) |

**Boot.** The LPC4330 boot pins (datasheet Table 5) on every board:

| Pin | Mosaic_PCB604_REV_B | Compact_PN_297_REV_2 | Compact_Pro_PN_714_REV_D | Nano_PCB5070_REV_8 |
|---|---|---|---|---|
| P2_9 BOOT3 (B10) | high (link to P1_0, pull-ups) | high (link) | high (open, pull-up) | high (link) |
| P2_8 BOOT2 (C6) | VDD | VDD | VDD | VDD |
| P1_2 BOOT1 (K1) | J3.22 MOSI; GND with S304_18FPS | die land 10 | open | J3.22 (no copper on S304_Nano_27FPS) |
| P1_1 BOOT0 (K2) | R2 100R -> J3.12 MISO; GND with S304_18FPS | die land 9 | open | R2 -> J3.12 (no copper) |
| P2_7 ISP (C10) | VDD | VDD | VDD | VDD |

P2_9 = P2_8 = high is not a Table 5 mode on any board, so every board must boot from its OTP BOOT_SRC setting, which
must be SPIFI. Every bootloader agrees: each is a SPIFI image at 0x14000000 that sets the SPIFI pins itself (some
skip P3_3, c3). No firmware reads or writes the OTP boot-source word (bank 3 word 0) or uses a boot pin to choose the
boot. Other OTP and boot-pin use: every app with a boot-time strap read except 1.3.0.8 (x2) and 3.10.1.25 reads the OTP
unique ID (bank 0, 0x40045000-0x4004500C) and reports it in selector 16, and the two 2016 bootloaders read it as a
cipher seed; 0.3.0.1 - 0.5.1.3 read OTP bank-3 GP words 1-3 and can burn words 1-2 to pair the sensor (a mismatch
halts); the loop test re-muxes P2_9 = BOOT3 as GPIO1[10] and reads it, after boot, on a board that answers code 2
(Mosaic_PCB604_REV_B). The OTP was not read from a chip (open item 10).

**Sensor detection.**
- No application identifies the sensor or the sensor board by a pin.
- The Mosaic 8.108.1.19 bootloader probes the sensor board's flash (JEDEC id) and DATA0, and boots the slot's
  second image (+0x10000) when the flash answers and DATA0 is low (rv2 item 6).
- 2.27.1.33, 10.9.1.31, 10.109.1.15 and 8.108.1.19 read the sensor-board flash at every boot. They use it only as a
  backup of the processor board's own firmware image (b5).
- Every board probes the MFi chip on I2C0; the answer never identifies a board. In the P6_9-only builds and Nano 200
  it alone picks the USB personality (MFi or plain USB). In the P6_5 + P6_9 builds the model picks the start
  personality (app_init's model switch, e.g. 4.218.1.15: 603 / 368 -> plain USB, others -> MFi; Nano 300: 603 / 714
  -> MFi; 1.0.3.x: 603 -> plain USB, 714 -> MFi, others -> reboot); the probe then picks the USB descriptor set and
  falls back from MFi to plain USB when the chip stays silent.

## 4. Findings

### (a) Errors in our redraw

**Copper: none.** Review rv3 checked on the photos every PCB fact that a conflict rests on: 7 of 7 confirmed
(`fw_pins_review_rv3.md`). So every conflict below is the original design, not our misreading.

**Schematic: three errors, all fixed.**

| What was wrong | Found by | Fixed | Commit |
|---|---|---|---|
| The 18-land die's SPI pin types were drawn with the processor as SPI master (lands 10 MOSI / 11 SCLK `input`, 9 MISO `tri_state`). Every 206 firmware makes SSP0 the slave: the die drives SCLK and MOSI | fwB (conflict 4), rv1 item 4, rv3 item 5 | fx1: `Sensor_Die_18L` lands 10 / 11 `output`, 9 `input`; label shapes per board (table in `docs/SCHEMATIC.md`, "After the stage") | c22b1a7 |
| The B10-H1 link had KiCad's automatic name `Net-(U2G-P1_0)`. It is the SCT-made SSP0 slave select (P2_9 CTOUT_3 -> P1_0 SSP0_SSEL) | fwB Q5, fwA1 Q4, `fw_pins_names.md` F24 | fx1: net and global label `SSP0_SSEL` on Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Nano_PCB5070_REV_8 (copper identical) | c22b1a7 |
| fx1 drew Nano_PCB5070_REV_8's six SPI labels `bidirectional`, on the premise that no Nano firmware uses SSP0. Nano 200 runs SSP0 as the die's slave | review rfx item 2.5 (2fa36bd) | fx2: Nano_PCB5070_REV_8's SCLK / MOSI `input`, MISO `output` | b078117 |

Kept on purpose: die land 8 (nSS, `SCT_NSS` / `CAM_SCT_NSS`) stays as the connector table gives it (die input,
processor output), although every firmware only reads A10 (SCT input CTIN_4). Documentation only (open item 5).

### (b) Quirks of the original design and firmware

None of these is a copper change. The user's answer 2 (the CLK2 tie and Mosaic_PCB604_REV_B's buck-mode pin are the original
design: note only) sets the pattern; agent sn1 is adding the notes to the schematic sheets.

| Id | Quirk | Firmwares | LIVE where | Decision |
|---|---|---|---|---|
| b1 | CLK2 (K6) set to CLKOUT into its GND tie | the 32K (206-die) code: Compact 0.7.0.7 - 1.3.0.0, 1.3.0.8, FF 1.3.0.8, FF 4.16.1.7, 4.8.1.x, XR 4.8.2.1; Mosaic 8.108.1.19, 3.8.1.24; Nano 200 | every board those run on, while streaming (60 MHz) | original design, note only (answer 2). The sensor's clock is CLK0 (K3) |
| b2 | Buck MODE driven on K7 (P1_12, Compact_PN_297_REV_2's ball); the real MODE ball H6 never driven | the 32K code when run on Mosaic_PCB604_REV_B (8.108.1.19, 3.8.1.24, 1.3.0.8 x 2, FF 4.16.1.7, 4.8.1.x, XR) or Nano_PCB5070_REV_8 (Nano 200) | Mosaic_PCB604_REV_B, Nano_PCB5070_REV_8 | original design, note only (answer 2) |
| b3 | MFi reset pulsed on P1_7 (G4, Compact_Pro_PN_714_REV_D's ball); Compact_PN_297_REV_2's U6 reset is on G1 | every image from 1.3.0.8 on (earlier ones pulse G1) | Compact_PN_297_REV_2: 1.3.0.8, FF 1.3.0.8, FF 4.16.1.7, 4.8.1.x, XR 4.8.2.1 | none asked; drawn as the copper (open item 4) |
| b4 | H6 (P1_10) driven high into Compact_PN_297_REV_2's GND tie | the H6 = BUCK_MODE firmwares: Compact Pro (4.18.2.0, 4.9.x, 1.0.3.x), the SGPIO Mosaic builds, Nano 300 | only if loaded on Compact_PN_297_REV_2 (none of Compact_PN_297_REV_2's own firmwares drives H6) | do not load them on Compact_PN_297_REV_2 (`pcb/Compact_PN_297_REV_2/README.md`) |
| b5 | Sensor-board flash probe vs S304_18FPS's grounded SPI pins | 2.27.1.33, 10.9.1.31, 10.109.1.15 (and 8.108.1.19, a 206 build) | Mosaic_PCB604_REV_B + S304_18FPS. With a 206 board the three 304 builds also leave A10 / K1 / A8 driving against the die (they cannot image it anyway) | **resolved**: S304_18FPS runs 3.10.1.25, which has no SSP code; S206_32FPS runs 3.8.1.24, no probe (the user). 2.27.1.33's board: not sure (answer 5) |
| b6 | The XR bootloader drives A10 (`CAM_SCT_NSS`, die land 8) low while the die is out of reset | XR bootloader (also in 4.8.1.20's dump) | Compact_PN_297_REV_2, from boot until app_init | note (no MCLK in that window: a real fight is unproven, rv1 item 2) |
| b7 | Nano 200 needs a 206 sensor board that is not among ours | Nano 200 | Nano_PCB5070_REV_8 | open (open item 3) |
| b8 | Model 603 vs silk "PCB604" | every firmware on Mosaic_PCB604_REV_B | Mosaic_PCB604_REV_B | note only: the firmware knows no 604 |
| b9 | Revision bits vs silk revision | all | all four | note only: two different numbers; nothing branches on it |
| b10 | Nano_PCB5070_REV_8's MFi presence check unknown | Nano 300, Nano 200 | Nano_PCB5070_REV_8 | skipped (answer 6) |

**b1, CLK2 into GND.** app_init writes SFSCLK_2 = 0x19 (CLKOUT) and never changes it. K6 then carries the sensor
clock (60 MHz) whenever streaming runs, into the GND tie on all four boards (rv3 item 1). The SGPIO firmwares (Compact
Pro, the SGPIO Mosaic builds, Nano 300) and the 2014 builds 0.3.0.1 - 0.6.0.4 never write SFSCLK_2.
Sources: fwB conflict 1, rv1 item 1, rv2 item 2, fwA3 6.1.

**b2, buck MODE on the wrong ball.** The 32K code was written for Compact_PN_297_REV_2 (MODE on K7). On Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8, K7 is
`FRAME` and MODE is on H6. So the code drives `FRAME` (open on the 206 boards: harmless on the wire) and leaves H6
alone: its reset pull-up (~62 uA) wins over R1 (237k to GND), MODE sits at ~1.6 - 1.9 V (high from 1.0 V), so the
TPS62590 runs in forced PWM, not power save (rv2 item 1; review rsn1 2026-12-11 corrected the n200 report, which
missed the pull-up). rv2 item 1: K7 goes high at boot, before the strap read.
Sources: fwA1 7.2, rv2 item 1, rv3 item 4, fwA3 6.2, r2 13x / 48x / 49x, notes_sn1_review.md.

**b3, MFi reset.** On Compact_PN_297_REV_2, U6.RST is on G1 (P0_1), confirmed on the photos (rv3 item 3). 1.3.0.0 and every earlier
image pulse G1. From 1.3.0.8 on, every image pulses P1_7 (G4), which is open on Compact_PN_297_REV_2 (Compact_Pro_PN_714_REV_D's CP_RST ball).
RST then stays high on P0_1's reset pull-up: U6 still answers at 0x11; only the warm reset is lost.
Sources: fwB conflict 3, rv1 item 3, fw13 6, r2 13x Q1.

**b4, H6 into Compact_PN_297_REV_2's GND tie.** These firmwares drive H6 as the buck MODE output at boot and at every power-mode
change, with no model test (in every one of them the first drive comes before the strap read: app_init calls the power
mode set-up with mode 1 just before peripherals_init). On Compact_PN_297_REV_2, H6 is
tied to GND (it is a revision strap there), so H6 is driven high into ground. 4.18.2.0 then runs on. 1.0.3.x refuse Compact_PN_297_REV_2 and reboot, driving H6
high again on every pass. Sources: rv1 item 5.4, fwC (cross-board hint), fwB 8, r2_pro_103x 1.3 / Q1, fwA2 3.

**b5, the sensor-board flash probe and S304_18FPS.** 2.27.1.33, 10.9.1.31 and 10.109.1.15 read the sensor board's SPI
flash at every boot. Afterwards A10 (P2_13, the flash select) stays an output driven high until reset. S304_18FPS ties
P3.4 / 6 / 10 / 14 (MOSI, SCLK, nSS, MISO) to GND (rv3 item 2; the user's stop S2 answer 7a and SC3: they stay
joined). With these firmwares, A10 would be shorted high-to-ground and K1 / A8 would toggle into ground.
**Resolved by the user's information**: the full sensor boards ran Mosaic 3.8.1.24 (S206_32FPS) and 3.10.1.25
(S304_18FPS). 3.10.1.25 has no SSP code at all, so S304_18FPS's grounded pins meet only pull-ups. That also explains why
S304_18FPS could ground them. The probing firmwares fit the half boards, whose flash they mirror.
Sources: fwA1 conflict 3, fwA2 9.2, rv2 items 3 / 4, fwA3 5.

**b6, the XR bootloader and A10.** The XR bootloader makes P2_13 an output without setting its latch, so A10 (die
land 8) is driven low from the bootloader into the application until app_init. The die is out of reset meanwhile,
but has no MCLK. Sources: fwB conflict 2, rv1 item 2, r2 48x 5.

**b7, Nano 200's sensor board.** Nano 200 drives an 18-land 206 die over SPI through Nano_PCB5070_REV_8's J3: the first LIVE use of
Nano_PCB5070_REV_8's `SSP0_SSEL` link and of K4 as the SCT's view of ARESET_N. None of our sensor boards fits:
- S206_32FPS / S206_8FPS need FPA_EN on J3.14 to switch on their LDO, and Nano_PCB5070_REV_8 leaves J3.14 open;
- S304_Nano_27FPS has the 304 die on the parallel bus.

So the Nano 200 board must be a 206 counterpart of S304_Nano_27FPS, powered from J3.4 without an LDO.
Source: r2_pro_49x_nano200 5.1, Q1.

**b8 / b9, model and revision vs silk.** The model codes are part numbers (Compact 297 = "PN 297", Compact Pro 714 =
"PN 714"). Mosaic_PCB604_REV_B reads 603, but its silk says "PCB604"; no image holds a 604 (rv2 item 5). The revision straps give
Mosaic_PCB604_REV_B 0, Compact_PN_297_REV_2 7, Compact_Pro_PN_714_REV_D 0 and Nano_PCB5070_REV_8 4, against silk revisions B, 2, D and 8. Nano_PCB5070_REV_8's 3-bit field cannot hold
8. The revision is only reported. Sources: fwA2 5.1, fwB Q1, fwC Q1, fwD Q2.

**b10, Nano_PCB5070_REV_8's MFi chip.** Nano_PCB5070_REV_8 carries MFI343S00176 (4 balls, no reset; address 0x10), not the 2.0C chip of
Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D (rv3 item 7; the part number is from the user's part list). The firmware sets `i2c_present` in
its info reply only when the chip reports Device ID 00 00 02 00, protocol major 2 and a non-zero certificate
length. Whether MFI343S00176 passes cannot be told from disk. It changes one byte of a reply. The USB personality
depends only on the chip's ACK. Skipped (answer 6). Sources: fwD Q1, rv1 item 6.

Smaller notes (no action):
- After the 603 loop test, P1_0 stays an output driving low against P2_9's pull-up (~60 uA) until reset
  (fwA2 5.1).
- Several balls are left with an on-chip pull against a direct tie (tens of uA each), e.g. Nano_PCB5070_REV_8's P6_5 / P6_4
  (fwD 2.1).
- Compact_Pro_PN_714_REV_D: E8 (P2_10, Mosaic_PCB604_REV_B's FPA_EN) is driven high into an open ball (fwC).
- 1.3.0.8's SPIFI driver knows only Spansion flash; Mosaic_PCB604_REV_B's U5 is a Winbond W25Q32JV (r2 13x Q3).

### (c) Firmware bugs

| Id | Bug | Firmwares | Effect on our boards |
|---|---|---|---|
| c1 | The capture-pin release clears GPIO direction bits by port-pin number instead of GPIO number. The one bonded pin it really hits is K7, the buck MODE output, released at every capture stop | 1.3.0.0 and its forks 0.7.0.7 - 1.2.0.0; **fixed in 1.3.0.8**. An early form in 0.3.0.1 - 0.6.0.4 hits only open balls | Compact_PN_297_REV_2: after a capture stop, U4 falls from forced PWM to R1's pull-down until the next power-mode change |
| c2 | The same slip once more: app_init sets P3_2 (G6, open) to GPIO5[9], then clears the DIR bit of GPIO3[2] (P6_3, not bonded) | 3.8.1.24, Nano 200 | none |
| c3 | The bootloader never writes P3_3 (SPIFI SCK; the pin set-up landed one pin late). It works because the boot ROM already set it for the SPIFI boot | 1.3.0.0 bootloader, Compact PRO 1.0.3.0 bootloaders (9 Hz, FF) | none (relies on the OTP SPIFI boot) |

Sources: fw13 3.3 / 8, r2 0a 3.2, r2 0b / 0c, r2 13x, fwA3 6, r2_pro_49x_nano200 7, r2_pro_103x 6.

### (d) Misleading firmware names

The code's names were guessed before the boards were known. Every PCB name holds, and the firmware confirms their
meaning, so the code is renamed, not the PCB (the user's answer 4). The full table, with file:line per target:
`schematic/reviews/fw_pins/fw_pins_names.md`.
- Sections 2-7: one shared name per function (F1-F28).
- Sections 8 / 8a / 8b: names that are wrong about the hardware (W1-W13) or misleading (M1-M12).
- Section 11: the rename list (R1-R30, C1-C12, folders).

The worst ones:
- `gpio_display_enable_set`: it is the sensor reset `ARESET_N` (no display exists).
- `sensor_reset_pulse`: it is the MFi chip's reset.
- `gpio_p1_10_set`: in the 32K images it drives P1_12.
- `clk_setup_sgpio_48mhz`: it starts the sensor MCLK, at 48, 60 or 72 MHz.
- "two coils": the shutter has one coil, driven by two pairs.
- `device_set_streaming_off`: it starts the stream.

### (e) Misnamed firmware folders

| Old folder | New (branch `pcb-names`) | Why |
|---|---|---|
| `compact_8hz_3_8_1_24` | `mosaic_8hz_3_8_1_24` | a Mosaic Starter-Kit build (fwA3; the user) |
| `compact_pro_3_10_1_25` | `mosaic_9hz_3_10_1_25` | the same; 8.84 Hz |
| `compact_pro_3_10_1_25_bootloader` | `mosaic_9hz_3_10_1_25_bootloader` | its bootloader |
| `compact_pro_bootloader` | `compact_pro_9hz_bootloader` | the 9 Hz apps' bootloader (the old name was ambiguous) |
| `nano200_bootloader` | `nano_200_bootloader` | spelled as `nano_300_bootloader` |
| `mosaic_18hz_10_9_1_31` | `mosaic_9hz_10_9_1_31` | its build target says 9HZ (the user's choice) |

Every other folder name was found right.

## 5. The user's decisions

| Date | # | Decision | Done |
|---|---|---|---|
| 2026-12-10 | - | U2 stays LPC4330 (the dumps' "43S30" strings are build-target names) | recorded in fwA3 (cf5c8eb) |
| 2026-12-10 | 1 | The 18-land die is the SPI master | fx1 (c22b1a7); Nano_PCB5070_REV_8's view fx2 (b078117) |
| 2026-12-10 | 2 | The CLK2 GND tie and Mosaic_PCB604_REV_B's buck-mode pin are the original design: note only. The sensor's clock is CLK0 | schematic notes: sn1, in progress |
| 2026-12-10 | 3 | The B10-H1 link is `SSP0_SSEL` | fx1 (c22b1a7) |
| 2026-12-10 | 4 | Rename the code and the PCBs | PCB renamed (section 6); firmware on branch `pcb-names` |
| 2026-12-10 / 11 | 5 | Which sensor board goes with 2.27.1.33: not sure | stays open |
| 2026-12-10 / 11 | 6 | Skip Nano_PCB5070_REV_8's MFi chip ID check | closed |
| 2026-12-10 | - | The "full" sensor boards ran Mosaic 3.8.1.24 (S206_32FPS) and 3.10.1.25 (S304_18FPS), which `s-f` misnamed compact / pro | confirmed by fwA3 (692a793); folders renamed on `pcb-names` |
| 2026-12-10 | - | `mosaic_18hz_10_9_1_31` -> `mosaic_9hz_10_9_1_31` | `pcb-names` (d3c45d693) |
| 2026-12-10 | - | The board rename's choices O1-O10 (e.g. `Mosaic_` / `Nano_` ref prefixes in the pair projects) | `rename_plan.md` section 8 (05ec1c1) |

## 6. The renames

### PCB boards: done and verified

The nine boards were renamed in three steps: the camera boards on 2026-12-10, then on 2026-12-12 the sensor boards
(S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS, S304_Nano_27FPS) and the camera boards again, after their
silkscreens (Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8). Only the
review reports and the git history keep the earlier names.

- Commits: moves c8b7a0b, tools / maps / texts 14cfc03, docs ffc4a07 + 0d0ea61, verified 04a03eb
  (`schematic/reviews/fw_pins/rename_plan.md` section 9).
- Check: the baseline (581dc15) was rebuilt with the new names and compared with `tools/rename_check.py` (removed since: git history). It
  flagged 132 differences. Review `rename_check_review.md` classified all 132: 0 real changes, 102 name / order
  only, 7 intended, 23 tool artefacts.
- 2 items remain, both S304_Nano_27FPS's fill tie-break: two zones of equal priority with random UUIDs, so a ~1 mil gap
  goes to either zone. It existed before the rename; DRC is 0 either way. Agent fx3 is making the zone fill
  repeatable now (`schematic/reviews/fill_determinism_fx3.md`).
- The review reports keep the board names of their day.
- Waiting for the user's OK: S11, deleting the old `out/` board trees.

### Firmware: on a branch, waiting for the Mac run

- Branch `pcb-names` in `s-f`, cut from `4.218.1.15` at c3237094b. Local only, never pushed.
- Four commits, each marked "[UNVERIFIED - gates pending on Mac]":

  | Commit | Step |
  |---|---|
  | 209f2d4f5 | identifiers R1-R30 (the 44 old identifiers of `fw_pins_names.md` 11.2) |
  | 590072a29 | comments C1-C12 |
  | d3c45d693 | the six folder renames of 4(e) |
  | a63a3486c | the record `docs/PCB_NAMES_RENAME.md` (in `s-f`) and the Mac script |

- Names do not change the bytes. The rename was checked on Windows with every tool that runs without an ARM
  compiler; this machine cannot build.
- Deviations from the list are recorded on the branch, e.g. dead donor copies keep their old name where two
  merged names meet in one tree.
- To do on the Mac: fetch the git bundle `pcb-names.bundle` into the `s-f` checkout, then run
  `codegen/docs/PCB_NAMES_RENAME_2026-12-10/verify_on_mac.sh`. The script runs every codegen gate, `make check` of
  every target and the pilot image check, then requires a clean git status. **Not yet run.**

## 7. Open items

1. **Firmware rename**: run `verify_on_mac.sh` on the Mac. Until it passes, the `pcb-names` commits stay "unverified".
2. **2.27.1.33**: which sensor board it ran with (the user: not sure). If S304_18FPS, b5 applies.
3. **Nano 200's sensor board** (206 die, no LDO): not among ours. Does the user have it? (r2_pro_49x_nano200 Q1)
4. **Compact_PN_297_REV_2's MFi reset** (b3): from 1.3.0.8 on, the firmware pulses G4; Compact_PN_297_REV_2's copper has G1. Drawn as the
   copper; `fw_pins_names.md` O6.
5. **Die land 8 direction** (section 4a): kept as the connector table; the firmware only reads it.
6. **Firmware-quirk notes on the schematic sheets** (answer 2): agent sn1, in progress.
7. **Zone fill determinism** (S304_Nano_27FPS's tie-break): agent fx3, in progress.
8. **S11**: delete the old `out/` trees after the user's OK (`rename_plan.md` section 9).
9. **Name table choices still open**: O1 (`X` / `CAM_X` spellings, keep recommended), O2 (KiCad's automatic names
   on the series stubs), O4 (two PCB-only name splits) (`fw_pins_names.md` section 9).
10. **OTP boot source**: SPIFI on all four boards is inferred (boot pins + bootloaders), not read from a chip.
    One J-Link read would confirm it (fwC Q2).

## 8. Index of the reports

All in `schematic/reviews/fw_pins/` unless a path is given. The reports use the board names of
their day.

**Round 1** (commit 9c60929; A3 692a793, 1.3.0.0 2e0e26d). Verdict counts per ball are AGREE / NAME / CONFLICT /
CODE-ONLY / PCB-ONLY. The CONFLICT counts include the die-symbol types that fx1 fixed.

| Report | Targets | Board | Verdict counts |
|---|---|---|---|
| `fw_pins_A1.md` | Mosaic FF 2.27.1.33, 10.9.1.31, 8.108.1.19 + their three bootloaders | Mosaic_PCB604_REV_B + 4 sensor boards | 40 / 6 / 3 / 5 / 10 (all three together) |
| `fw_pins_A2.md` | Mosaic 4.218.1.15, 10.109.1.15 | Mosaic_PCB604_REV_B + 4 sensor boards | 27 / 8 / 0 / 2 / 9; 29 / 8 / 3 / 2 / 4 |
| `fw_pins_A3.md` | Mosaic 3.8.1.24, 3.10.1.25 + bootloader | Mosaic_PCB604_REV_B + S206_32FPS / S304_18FPS | 24 / 7 / 3 / 5 / 24; 37 / 8 / 0 / 3 / 15 |
| `fw_pins_B.md` | Compact XR 4.8.2.1 + bootloader | Compact_PN_297_REV_2 | 34 / 4 / 6 / 3 / 12 |
| `fw_pins_1300.md` | Compact 1.3.0.0 + bootloader | Compact_PN_297_REV_2 | 36 / 5 / 5 / 2 / 12 |
| `fw_pins_C.md` | Compact PRO FF 4.18.2.0 + bootloader | Compact_Pro_PN_714_REV_D | 32 / 7 / 0 / 4 / 20 |
| `fw_pins_D.md` | Nano 300 44.27.3.10 + bootloader | Nano_PCB5070_REV_8 + S304_Nano_27FPS | 38 / 6 / 0 / 2 / 15 |

**Reviews** (95c7ada).

| Report | Result |
|---|---|
| `fw_pins_review_rv1.md` | Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 claims, in the images: 4 confirmed, 2 partly, 0 wrong |
| `fw_pins_review_rv2.md` | Mosaic_PCB604_REV_B claims, in the images: 7 of 7 confirmed |
| `fw_pins_review_rv3.md` | the copper facts, on the photos: 7 of 7 confirmed |

**Round 2** (commits fa0eac3, fbbfa34, dd1be6e, 6801536, f1e7510).

| Report | Targets | Result |
|---|---|---|
| `fw_pins_r2_compact_0a.md` | Compact 0.3.0.1 - 0.6.0.4 | Compact_PN_297_REV_2 only, hard-wired; no new conflict |
| `fw_pins_r2_compact_0b.md` | Compact 0.7.0.7 - 0.9.0.6 | as 1.3.0.0 |
| `fw_pins_r2_compact_0c.md` | Compact 0.9.0.7 - 1.2.0.0 | as 1.3.0.0 |
| `fw_pins_r2_compact_13x_ff.md` | Compact 1.3.0.8, FF 1.3.0.8, FF 4.16.1.7 | first strap read at boot; Compact_PN_297_REV_2 and Mosaic_PCB604_REV_B + S206_32FPS |
| `fw_pins_r2_compact_48x.md` | Compact 4.8.1.7 / 4.8.1.9 / 4.8.1.20 | = XR; Compact_PN_297_REV_2 and Mosaic_PCB604_REV_B |
| `fw_pins_r2_pro_103x.md` | Compact PRO 1.0.3.0 / 1.0.3.2 (9 Hz, FF) + 2 bootloaders | Compact_Pro_PN_714_REV_D, 0 conflicts; refuse Compact_PN_297_REV_2 |
| `fw_pins_r2_pro_49x_nano200.md` | Compact PRO 4.9.1.15 / 4.9.2.0 + bootloader; Nano 200 + bootloader | Compact_Pro_PN_714_REV_D 0 conflicts; Nano 200 on Nano_PCB5070_REV_8 with a board not among ours |

**Names** (467c271, 3487ea4): `fw_pins_names.md`. The shared names F1-F28, the wrong / misleading firmware names, and
the firmware rename list (section 11).

**Fixes:**

| Report | What | Commit |
|---|---|---|
| `fix_fx1.md` | die = SPI master; `SSP0_SSEL` | c22b1a7 |
| `fix_fx1_review_rfx.md` | review of fx1: all OK except Nano_PCB5070_REV_8's view | 2fa36bd |
| `fix_fx2.md` | Nano_PCB5070_REV_8's SPI labels as the die's slave | b078117 |

**Board rename:**
- `rename_plan.md`: plan, the user's choices (section 8), result (section 9).
- `rename_tooling_rn1.md`, `rename_texts_rn2.md`: the tooling and the emitted texts.
- `rename_docs_rd1.md` - `rd4.md`: the doc edits.
- `rename_check_review.md`: the 132 flagged items classified.
- `schematic/reviews/rename_check.md`: the checker's report.

**Board-ID check** (2026-12-19; its working reports are not in the repository):

| Check | What | Result |
|---|---|---|
| the board-ID check (2026-12-19) | three reports read the board-ID code of all 51 targets (Compact 8 Hz / FF / XR; Compact Pro and Nano; Mosaic); an independent review checked them against the images and the built PCBs | section 3, "Board identification, per firmware"; 14 corrections in sections 1-4 of this file; correction lines in `fw_pins_B.md` (2) and `fw_pins_r2_pro_103x.md` (1); the board-ID table on the four MCU sheets |

**In progress:**
- `notes_sn1.md`: the quirk notes on the sheets.
- `schematic/reviews/fill_determinism_fx3.md`: zone fill determinism.
- `docs_fd1.md`: this file's working notes.

**Firmware side** (repository `s-f`, branch `pcb-names`; its own paths): `docs/PCB_NAMES_RENAME.md` and
`codegen/docs/TARGET_RENAME_2026-12-10/README.md`.
