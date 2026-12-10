# Firmware vs PCB pin check, round 2: Compact 0.7.0.7, 0.7.0.8, 0.8.0.0, 0.9.0.2, 0.9.0.6 (agent r2b, 2026-12-10)

Scope: five early Compact firmware targets in `s-f/targets/` (branch 4.218.1.15): `compact_8hz_0_7_0_7`,
`compact_8hz_0_7_0_8`, `compact_8hz_0_8_0_0`, `compact_8hz_0_9_0_2`, `compact_8hz_0_9_0_6` (no bootloader targets).
Method: `pcb_faithful/work/fw_pins/BRIEF.md` + `BRIEF_others.md` (diff against a checked sibling). Baseline (confirmed
from the code): 1.3.0.0 (`fw_pins_1300.md`, B (Compact), hard-wired pins). Board names: A (Mosaic), B (Compact), C (Compact_Pro),
D (Nano). Read-only on both repositories.

## Summary

**All five run on B (Compact) only, with B's own 18-land 206 die, and use its pins exactly as 1.3.0.0 does.** They
are earlier builds of the same hard-wired firmware (built Sep 4 - Oct 3 2014; 1.3.0.0 is Oct 21 2014, B's silk
"30 Sept 2014"): no board-model straps, sensor reset on F5 (P2_2), MFi reset on G1 (P0_1 = B's `CP_RST`), buck MODE on
K7 (P1_12), SSP0 slave + SCT CTOUT_3 -> SSP0_SSEL through the B10-H1 loop, MCLK 60 MHz on CLK0, MFi at 0x11, 24 MHz
crystal. Checked from the binaries (capstone over every function of each image, diffed against 1.3.0.0 by peripheral
access, call arguments and normalised instructions; literal scans), not from the C.

| Firmware | Board | Sensor | Baseline | Pin-use differences vs baseline | Conflicts |
|---|---|---|---|---|---|
| 0.7.0.7 | B (Compact) | 206 die, SSP0 slave 14-bit + SCT, MCLK 60 MHz | 1.3.0.0 | **no revision-strap read** (GetFirmwareInfo 0-14, P1_7..P1_10 never touched) -> H6 GND tie PCB-ONLY; clock-only changes in `set_power_mode`; mode-7 stream start without the sensor; no shutter-polarity subcodes in ToggleShutter (pins same) | none new (1.3.0.0's 5) |
| 0.7.0.8 | B | same | 1.3.0.0 | no revision-strap read (0-15); clock-only | none new |
| 0.8.0.0 | B | same | 1.3.0.0 | no revision-strap read (0-15); clock-only | none new |
| 0.9.0.2 | B | same | 1.3.0.0 | **none** (revision read present -> 7); clock-only | none new |
| 0.9.0.6 | B | same | 1.3.0.0 | **none**; = 0.9.0.2 in every pin function | none new |

Counts per ball (section 4): 0.9.0.2 / 0.9.0.6 = 1.3.0.0: **AGREE 36, NAME 5, CONFLICT 5, CODE-ONLY 2, PCB-ONLY 12,
CONST-ONLY 4**; 0.7.0.7 / 0.7.0.8 / 0.8.0.0: **AGREE 32, NAME 5, CONFLICT 5, CODE-ONLY 2, PCB-ONLY 13** (H6),
**CONST-ONLY 4** (G4 / H5 / J5 drop out: open and untouched). OTHER-MODEL 0, UNREACHED 0.

Conflicts (5 balls in 3 items, all inherited from 1.3.0.0, all LIVE on B, none new):
1. **K6 CLK2**: SFSCLK2 = CLKOUT (the 60 MHz MCLK while streaming) into B's GND tie; the user noted the tie as the
   original design.
2. **A10 / land 8 direction**: the firmware only reads it (CTIN_4); the die symbol / connector table make it a
   processor output (fwB Q2 / rv3 Q3; re-check against the SPI-master die symbol).
3. **K2 / K1 / A8**: die symbol pin types backwards for the die-as-SPI-master use; resolved by the user's decision
   (symbol changed to the SPI-master view).

Firmware-side (not copper): every capture stop releases K7 (BUCK_MODE) to R1's pull-down (W13), in all five.

Straps: no model straps in any; revision 7 (P1_7..P1_9 open, P1_10 GND) read by 0.9.0.2 / 0.9.0.6 only, nothing
branches on it. Boot: OTP = SPIFI, as all boards; these are application images, no bootloader target of their own.

Names: the same identifiers as c1300 at the same file:line (section 5); shared names unchanged (`CAM_ARESET_N`,
`CP_RST`, `BUCK_MODE`, `SSP0_SSEL` ...). New: stale 1.3.0.0 addresses in a few donor comments (comment fix). Target
folder names are right.

Questions for the user: none new. (Open from earlier reports and still applying: land 8 direction, fwB Q2 / rv3 Q3;
revision 7 vs silk "Rev 2", fwB Q1.)

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: image layout, tooling, where pins are touched | done |
| 1 | Which board (model logic / hard-wired pins), sensor | done |
| 2 | Pin-use diff per firmware vs 1.3.0.0 (2a 0.7.0.7, 2b 0.7.0.8, 2c 0.8.0.0, 2d 0.9.0.2, 2e 0.9.0.6) | done |
| 3 | Straps, boot pins, devices | done |
| 4 | Ball table for the batch (verdicts, counts) | done |
| 5 | Identifiers per function F1-F28 | done |
| 6 | Target folder names | done |
| - | Batch table + Summary | done |

## 0. Method

- **Baseline**: `fw_pins_1300.md` (agent fw13): Compact 1.3.0.0 (`s-f/targets/compact_8hz_1_3_0_0`) on B (Compact),
  hard-wired, no model straps. All five targets of this batch are forks of that tree (same file set, same image
  format, `layout/functions.csv` with the same repo names; every row of each `fidelity_ledger.md` is `match`, 0 `todo`,
  so the C is byte-exact and gives the names). None has a README / STATE / docs folder and **none has a bootloader
  target**: each `base/<t>/factory_flash_reference.json` is a *donor* reference (this image spliced into the banks
  0x14050000 / 0x14070000 of the 1.3.0.0 bench unit's 4 MiB dump, donor sha256 40447c7e...), so the bootloader those
  references carry is 1.3.0.0's, not one of these builds'.
- **The truth**: `s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` (46,616-48,120 B). Same segmented layout
  as 1.3.0.0 (`onboarding/image_layout.json`): header magic 0xA1B2C3D4, code copied from flash 0x140002C0 to SRAM
  **0x10080628** and run there (runtime = IDA stored address + 0x80368, as in fw13), data to 0x10000000 / 0x10000240.
  IDA leaves the same functions as raw `DCB` (e.g. cmd_GetFirmwareInfo), so, as fw13 did, I disassembled every
  function of each image myself with capstone 5.0.7 at its runtime address (all rows of `layout/functions.csv`,
  delimited and undelimited) with fw13's register tracker, which resolves every load / store into SCU, GPIO, GIMA,
  PINT, SGPIO, SSP0/1, SCT, CGU, CCU, CREG, I2C0, USB0, GPDMA, timers and every BL with known r0-r3. I re-ran the same
  tool on 1.3.0.0: its output is identical to fw13's `app_track.txt` (so the baseline is reproduced, not assumed).
- **Diffs against 1.3.0.0** (scratch `work/fw_pins/r2b/`):
  1. per function, the ordered list of every peripheral access (address + stored value) (`pinfuncs.py`,
     `allfuncs.py` -> `diff_<v>.txt`, `diffall_<v>.txt`);
  2. per function, every call to a pin / clock / capture / I2C function with its known arguments (`bldiff.py`) and the
     callers of every pin function (`callers_<v>.txt`);
  3. a normalised instruction diff (branch targets and SRAM / flash literal addresses masked; peripheral literals,
     other literal values such as 0x03938700 = 60 MHz, and all immediates kept) of the 35 pin-touching functions and
     of every function of the image (`insdiff.py` -> `insdiff_<v>.txt`, `insdiff_all_<v>.txt`);
  4. a scan of each payload for every literal word in a peripheral pin window, with the function that holds it, plus
     a MOVT scan for built peripheral bases and a check that `functions.csv` covers the whole payload
     (`litcov.py` -> `lit_<v>.txt`, `litown_<v>.txt`).
- Cross-checks: SCU literals 14 / 13 / 13 / 13 / 14 / 14 (1.3.0.0 14: the missing one in 0.7.0.7 / 0.7.0.8 / 0.8.0.0
  is cmd_GetFirmwareInfo's case 16), GPIO 12 in all (0.7.0.7 shows a 13th, 0x400F7086 at 0x10086A7C, which is the middle
  of two `LDRB.W` / `STRB.W` encodings in cmd_block_fields_publish, not a literal), GIMA 1, PINT 0, SGPIO 0, SSP0 4,
  SCT 1, every one in the same function as in 1.3.0.0; no MOVT builds a peripheral base in any image; the only
  payload bytes outside `functions.csv` are 2-20 B alignment gaps. So nothing touches a pin outside the functions fw13
  listed for 1.3.0.0.
- SCU / GPIO value decode as fw13 (bits 2:0 FUNC, 3 EPD, 4 EPUN, 5 EHS, 6 EZI, 7 ZIF; byte pins B[] at 0x400F4000 +
  32 * port + pin, DIR[port] at 0x400F6000 + 4 * port).

## 1. Which board: **B (Compact)** for all five, with B's own 18-land 206 die

- **No board-model detection in any of the five** (as 1.3.0.0): no P6_x access, no model code, no
  `board_variant_detect` / `peripherals_init` in the images (the C carries their prototypes and the 0x170 / 0x25B /
  0x2CA comment as donor residue: `s-f/targets/<t>/src/app_init.c:145-147`, `src/periph_init.c:52`, `:351`, `:677`,
  the same lines in all five). The model straps arrive only in 1.3.0.8 (fw13 1.1).
- **Every hard-wired pin is identical to 1.3.0.0**: in all five images the 35 pin-touching functions have the same
  peripheral accesses with the same values, the same calls (callers included, modulo two repo names that differ in
  `functions.csv`: 1.3.0.0's `fsm_enter_mode3` is these images' `fsm_mode_gate_step`, `build_usb_descriptors` is
  `device_identity_usb_start`), and, except the three functions of section 2, the same normalised instructions.
  So: sensor reset on **P2_2 = F5** (GPIO5[2], held LOW, HIGH while streaming), read back on K4 (CTIN_5); MFi reset on
  **P0_1 = G1** (B's `CP_RST`); buck MODE on **P1_12 = K7**; SSP0 **slave** + SCT CTOUT_3 -> SSP0_SSEL through the
  **B10-H1 loop**, CTIN_4 on A10; MCLK = CLKOUT on K3 from PLL0AUDIO at 60 MHz (the 0x03938700 literal); I2C0 at
  400 kHz to 7-bit address **0x11**; OscRateIn = 24,000,000 (0x100017D4 in 0.7.0.7 / 0.7.0.8, 0x100017E8 in 0.8.0.0 /
  0.9.x). fw13's table 1.2 therefore applies unchanged: **B fits every pin; A, C, D do not**.
- **Sensor**: the 206 die (B's own 18 lands), the same capture as 1.3.0.0: SSP0 slave 14-bit, CPOL 0 / CPHA 1, the
  same SCT events (match values 20 / 58), the same DMA chains (`dma_capture_descriptors_build`, `dma_lli_chain_add`,
  `dma_lli_fill` identical), MCLK 60 MHz. Each image names itself "Seek Thermal PIR206 Firmware" with
  "com.thermal.pir206.1" and the same iAP / "Target Platform" strings as 1.3.0.0.
- **Build dates** (the image's own date string): 0.7.0.7 **Sep 4 2014**, 0.7.0.8 **Sep 6**, 0.8.0.0 **Sep 17**,
  0.9.0.2 **Sep 29**, 0.9.0.6 **Oct 3 2014** (1.3.0.0: Oct 21 2014; B's silk "PN 297, Rev 2", "30 Sept 2014",
  `pcb_faithful/B/README.md:82`). The header versions agree with the folder names (0x07000700 = 0.7.0.7, 0x08000700,
  0x00000800, 0x02000900, 0x06000900).
- All firmware uses below are **LIVE on B** unless marked; there are no OTHER-MODEL branches.

## 2. Pin use per firmware against 1.3.0.0

Addresses are runtime addresses (IDA's = minus 0x80368). Paths `s-f/targets/<t>/src/`. "Identical" = same peripheral
accesses, same values, same calls and arguments, same normalised instructions (section 0).

**Common to all five** (not repeated below):
- Identical to 1.3.0.0 in: `gpio_p1_10_set` (0x10080FFC in all five), `sensor_reset_pulse`, `i2c_dev_init`,
  `i2c_shutdown`, `i2c_xfer` / `i2c_write_bytes` / `i2c_write_cmd` (address 0x11), `usb_start`, `sensor_gpio_control`,
  `spifi_bringup`, `display_enable_set`, `capture_start` / `capture_stop`, `clkout_enable` / `clkout_pin_enable` /
  `clkout_pll0audio_start` (60 MHz), `sct_capture_pins_init` / `_release`, `sct_capture_start`,
  `sct_capture_events_init`, `capture_pins_release_all`, `capture_link_start` / `_stop`, `capture_link_pins_init`,
  `dma_*`, `DMA_IRQHandler`, `Chip_GPIO_WriteDirBit`, `system_reset`, `Chip_Clock_EnableCrystal`, `comm_link_fsm`.
  So **every pin row of `fw_pins_1300.md` sections 3-9 holds for all five**, including the two firmware-side findings:
  CLK2 (K6) set to CLKOUT = the 60 MHz MCLK while streaming, into B's GND tie (app_init's SFSCLK0..3 = 0x19 stores), and
  the capture release clearing GPIO direction bits by port-pin number, which turns **K7 (BUCK_MODE)** from an output
  into an input at every capture stop (fw13 3.3 / 8; names table W13).
- `set_power_mode` body (`sub_10000CC0`, 0x10081028; C `clocks.c:1151` in 0.7.x / 0.8.0.0, `:1147` in 0.9.x,
  1.3.0.0 `:1139`): the same mode table (TBB) and the same three `gpio_p1_10_set` calls: MODE **LOW** in power
  modes 4 and 5, **HIGH** in mode 6 (the streaming mode, set by `fsm_mode_gate_step` = 1.3.0.0's `fsm_enter_mode3`).
  Only the clock sequencing differs (0.7.x / 0.8.0.0 re-park BASE_M4 / BASE_SPIFI on the IRC and call
  SystemCoreClockUpdate in mode 6; 0.9.x picks the IDIVE divider in mode 5 from a state word, 24 or 2). Clock only,
  no pin.
- The callers of every pin function are the same as in 1.3.0.0 (`callers_<v>.txt`): MFi reset / I2C only from the
  iAP link FSM (`comm_link_fsm`, `comm_fsm_step`) and GetFirmwareInfo case 9; MCLK, sensor reset and the SSP0 / SCT pins
  only from `streaming_start` / `streaming_stop` / `stream_session_restart` / the DMA error path; shutter from
  `cmd_ToggleShutter`, `frame_capture_step`, `fsm_enter_mode2_b`, `fsm_mode_gate_step` (selector 7 = no action).

### 2a. 0.7.0.7 (`compact_8hz_0_7_0_7`, Sep 4 2014)

| Item | 1.3.0.0 | 0.7.0.7 | Effect on B | Verdict |
|---|---|---|---|---|
| Revision straps P1_7..P1_10 (G4, H5, J5, H6) | GetFirmwareInfo case 16: SFS 0x40, DIR1 bits 0-3 cleared, read -> 7 | **not read at all**: GetFirmwareInfo (0x1008357C) takes indexes 0-14 only (`cmp r3, #0xe` at 0x100835B0; C `rpc_cmds.c:2232`, comment `:2379-2381`); no other code touches the four balls | no revision report; H6's internal pull-up is never switched on against B's GND tie | H6: PCB-ONLY (GND tie read only by later firmwares); G4 / H5 / J5: neither side (no row) |
| app_init (0x10087624, `app_init.c:1514`) | - | the same pin stores (P2_2, P1_3 / P1_4 / P1_5, P3_2, P4_7, PF_0, PF_4, CLK0-3, USB0 OTGSC IDPU off, the four WriteDirBit calls), scheduled in a different order, plus a RAM clear loop | none | same |
| `streaming_start` (`app_init.c:655`) | always ends in `capture_start` | in operation mode 7 it clears a 0x7F90-halfword buffer and returns **without** `capture_start` | in that mode the die stays in reset and MCLK off (no pin is driven differently) | same pins |
| `cmd_ToggleShutter` (`rpc_cmds.c:1803`) | subcodes 0xFA / 0xFB write the shutter polarity word | subcodes 0xFC-0xFF only (no polarity write here; `cmd_SetShutterPolarity` still exists) | the drive pattern of D8 / D9 / H10 / D10 is unchanged | same pins |
| TIMER0_IRQHandler | clears the match flag | different body | timer only | - |

Everything else: identical to 1.3.0.0. **Result: same as baseline, minus the revision read.**

### 2b. 0.7.0.8 (`compact_8hz_0_7_0_8`, Sep 6 2014)

As 0.7.0.7 (its 35 pin functions are identical to 0.7.0.7's), except: GetFirmwareInfo (0x1008357C, `rpc_cmds.c:2232`)
takes 0-15 (`cmp r3, #0xf`): case 15 returns the 16-byte FSM counters (no pin); still **no case 16, no revision
read**; `streaming_start` (`app_init.c:390`) is 1.3.0.0's (no mode-7 shortcut). `cmd_ToggleShutter` as 0.7.0.7 (no
0xFA / 0xFB). app_init (0x10086F28, `app_init.c:1205`) as 0.7.0.7. **Result: same as baseline, minus the revision
read.**

### 2c. 0.8.0.0 (`compact_8hz_0_8_0_0`, Sep 17 2014)

GetFirmwareInfo (0x100836A4, `rpc_cmds.c:2308`) takes 0-15, **no case 16** (C comment `rpc_cmds.c:2459`); app_init
(0x10087124, `app_init.c:1192`) differs from 1.3.0.0 only by one RAM pointer store (not a pin); `cmd_ToggleShutter` and
`streaming_start` are 1.3.0.0's. **Result: same as baseline, minus the revision read.**

### 2d. 0.9.0.2 (`compact_8hz_0_9_0_2`, Sep 29 2014)

**Identical to 1.3.0.0 in every pin access**, including GetFirmwareInfo case 16 (0x1008369C, indexes 0-16; the strap
read at 0x100839B2-0x10083A22, C `rpc_cmds.c:2457-2476`, the same lines in 0.9.0.6): SFSP1_7..P1_10 = 0x40, DIR1 bits 0-3 cleared, bits read
from B[0x20..0x23], left at 0x40 afterwards (H6's pull-up then stays on the GND tie, fw13 2.1). Only
`set_power_mode`'s clock sequencing differs (above). **Result: same as baseline.**

### 2e. 0.9.0.6 (`compact_8hz_0_9_0_6`, Oct 3 2014)

Identical to 0.9.0.2 in all pin functions (the whole-image instruction diff against 0.9.0.2 differs only in
`comm_send_start_power_updates`, `frame_line_op_8`, `setProt`, none of which touches a pin); app_init at 0x100870EC.
**Result: same as baseline.**

### 2f. No new conflict

No firmware of this batch touches a ball differently from 1.3.0.0 except that the first three do not read the
revision straps. So the batch has **no conflict of its own**; it inherits 1.3.0.0's five (section 4), all already
known and decided or open with the user.

## 3. Straps, boot pins, devices

### 3.1 Board model / revision straps

| Strap | Ball | 0.7.0.7 / 0.7.0.8 / 0.8.0.0 | 0.9.0.2 / 0.9.0.6 | B's PCB (`B/decisions/nets.yaml`) | B reads |
|---|---|---|---|---|---|
| P6_x model straps (P6_9 / P6_5 ...) | F8 / F9 ... | not read | not read | open | - |
| P1_7 = GPIO1[0] | G4 | not touched | rev bit 0 (SFS 0x40, input + pull-up), GetFirmwareInfo case 16 only | no net | 1 (0.9.x) |
| P1_8 = GPIO1[1] | H5 | not touched | rev bit 1 | no net | 1 |
| P1_9 = GPIO1[2] | J5 | not touched | rev bit 2 | no net | 1 |
| P1_10 = GPIO1[3] | H6 | not touched | rev bit 3 | **GND** (direct tie) | 0 |

- **No model straps in any of the five** (hard-wired for B, section 1). Revision: 0.7.0.7, 0.7.0.8, 0.8.0.0 have
  **none**; 0.9.0.2 and 0.9.0.6 read P1_7..P1_10 on host request only (no branch on the value) and B gives
  **0b0111 = 7**, exactly as 1.3.0.0 and 4.8.2.1 (rv verified fact "B 297 rev 7"; the silk says "Rev 2": fwB Q1,
  unchanged).
- Timing note (no action): the revision read first appears in 0.9.0.2, built Sep 29 2014, one day before B's silk date
  "30 Sept 2014"; the earlier builds of this batch were made before that silk date. Nothing in the pins depends on it:
  the firmwares without the read never touch the four balls, and all five drive the same hard-wired B pins.
- Verdict: 0.9.x AGREE (straps read as designed); 0.7.x / 0.8.0.0: the H6 GND tie is PCB-ONLY (a strap no code of
  theirs reads), G4 / H5 / J5 are open and untouched (no row).

### 3.2 Boot pins (datasheet Table 5) and boot source

The same as 1.3.0.0 (fw13 2.2, rv3 item 6): on B P2_9 (B10) is joined only to P1_0 (H1), both on reset pull-ups ->
HIGH; P2_8 (C6) and P2_7 (C10) VDD; P1_1 (K2) / P1_2 (K1) die lands 9 / 10. P2_9 = P2_8 = HIGH is no Table 5 mode, so B
boots from OTP BOOT_SRC = SPIFI (verified fact). These five are **application images** (header magic 0xA1B2C3D4, the
same format and load addresses as 1.3.0.0, stored in the SPIFI banks 0x14050000 / 0x14070000 of their donor
reference) loaded by a SPIFI-XIP bootloader; s-f has no bootloader of their own, the donor reference carries 1.3.0.0's,
whose only pin writes are the SPIFI pins (fw13 4). None of the five reads a boot pin or an OTP word. **AGREE.**

### 3.3 Sensor / module detection

None (as 1.3.0.0): no sensor-id read (SSP0 is slave receive / transmit DMA only), no sensor-board detection (B carries
its die). The only probe is the MFi chip (`i2c_dev_init`), which chooses the USB personality ("Target Platform: iAP IC
not responding.  Guessing Windows."), identical code in all five.

### 3.4 Devices the firmware talks to vs B's parts

| Device | All five firmwares | B's part | Verdict |
|---|---|---|---|
| SPIFI flash U5 | NXP SPIFI library (`spifi_init`, `setDev`, `moreId` ... with the same SPIFI accesses as 1.3.0.0); application pins via `spifi_bringup` (P3_3..P3_8) | S25FL032P, 4 MiB | AGREE |
| MFi coprocessor U6 | I2C0 400 kHz, 7-bit address **0x11**, registers 0x00 (8 B) / 0x30 (2 B); reset pulse on **P0_1 = G1** | MFI337S3959, RST = U6.7 on G1 | AGREE |
| Crystal | OscRateIn 24,000,000 (0x100017D4 in 0.7.x, 0x100017E8 in 0.8.0.0 / 0.9.x) | X1 24 MHz | AGREE |
| Sensor die U3 | "PIR206"; SSP0 slave 14-bit, CPOL 0 / CPHA 1; MCLK = CLKOUT from PLL0AUDIO 60 MHz | B's 18-land 206 die | as fw13 3 |
| Buck U4 | MODE on P1_12 (K7): HIGH in power mode 6, LOW in 4 / 5; released by every capture stop (slip) | TPS62590 MODE = K7, R1 237k to GND | AGREE (slip: firmware side) |

## 4. Ball table for the batch (B, `pcb_faithful/B/decisions/nets.yaml`)

The rows are fw13's (`fw_pins_1300.md` sections 3-9, where every value and address is given for 1.3.0.0); the code is
identical in all five unless the "differs" column says otherwise. Status LIVE on B in all five unless stated. "early" =
0.7.0.7, 0.7.0.8, 0.8.0.0; "0.9.x" = 0.9.0.2, 0.9.0.6.

| Ball | Port / GPIO | Firmware (all five) | Differs | PCB net -> other end | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | 0x19 at boot, 0xF1 CLKOUT; BASE_OUT from PLL0AUDIO 60 MHz while streaming; `clkout_pin_enable` / `clkout_pll0audio_start` | - | /Camera/CAM_MCLK -> U3.12 | AGREE | `CAM_MCLK` | - |
| F5 | P2_2 / GPIO5[2] | 0x04 out, LOW idle / HIGH streaming, idle SFS 0x54; `display_enable_set(1)` = LOW | - | /Camera/CAM_ARESET_N -> U3.7 + K4 | NAME | `CAM_ARESET_N` | code says "display enable", it is the sensor reset (W1) |
| K4 | P1_6 / GPIO1[9] | 0x59 CTIN_5 while streaming (SCT ev0 / ev4), idle 0x50 | - | CAM_ARESET_N | AGREE | `CAM_ARESET_N` | read-back |
| A10 | P2_13 / GPIO1[13] | 0x41 CTIN_4 input (SCT ev2), idle 0x50; never an output | - | /Camera/CAM_SCT_NSS -> U3.8 + J2 + J4 | **CONFLICT (direction, documentation)** | `CAM_SCT_NSS` | as fw13 / fwB 2: firmware reads land 8, symbol + connector table say processor output; re-check against the die symbol's SPI-master view (user's decision) |
| J2, J4 | P1_4, P1_5 | 0x10 inputs at boot, idle 0x50, never read | - | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | - |
| K2 | P1_1 (BOOT0) | 0x05 SSP0_MISO **out** (slave) while streaming; else 0x40 / 0x50 in | - | /Camera/CAM_MISO -> U3.9 | **CONFLICT (symbol pin type)** | `CAM_MISO` | die symbol backwards (rv3 item 5); the user decided the SPI-master view: resolved by that change |
| K1 | P1_2 (BOOT1) | 0x45 SSP0_MOSI **in** | - | /Camera/CAM_MOSI -> U3.10 | **CONFLICT (symbol pin type)** | `CAM_MOSI` | as K2 |
| A8 | P3_0 | 0x44 SSP0_SCK **in** | - | /Camera/CAM_SCLK -> U3.11 + J1 | **CONFLICT (symbol pin type)** | `CAM_SCLK` | as K2 |
| J1 | P1_3 | 0x10 input at boot, idle 0x50 | - | CAM_SCLK | AGREE (passive) | `CAM_SCLK` | - |
| B10 | P2_9 (BOOT3) | 0x11 CTOUT_3 **out** while streaming, idle 0x50 | - | Net-(U2G-P1_0) = B10 + H1 | NAME | `SSP0_SSEL` | the user's decision (B10-H1 link -> `SSP0_SSEL`) |
| H1 | P1_0 | 0x45 SSP0_SSEL in | - | Net-(U2G-P1_0) | NAME | `SSP0_SSEL` | as B10 |
| A7, B8, B7, C7, D7, E7 | P3_3..P3_8 | `spifi_bringup`: 0xF3, then P3_4..P3_7 0xD3, P3_8 0x13 | - | SPIFI_SCK / SIO3 / SIO2 / MISO / MOSI / CS -> U5 | AGREE (6 balls) | as PCB | - |
| E1, E2 | USB0_DP / DM | own USB device stack | - | USB0_DP / USB0_DM -> L3 -> connector | AGREE (2) | as PCB | - |
| E3 | USB0_VBUS | controller | - | VBUS | AGREE | `VBUS` | - |
| F1 | USB0_ID | ID pull-up switched off (OTGSC IDPU), never read | - | USB0_ID -> J2.4, J6.4 | PCB-ONLY | `USB0_ID` | - |
| F3; D1, D2, D3, F2 | USB0_RREF; USB0 analogue | hardware | - | R22 12k; USB0_VDDA3V3 / VSSA | PCB-ONLY (5) | as PCB | - |
| D6, E6 | I2C0_SCL / SDA | SFSI2C0 0x808, master 400 kHz, address 0x11 | - | I2C0_SCL / I2C0_SDA -> U6.6 / U6.2, R11 / R10 2k2 | AGREE (2) | as PCB | - |
| G1 | P0_1 / GPIO0[1] | MFi reset: 0x10 out, high / 1 ms low / high, then 0x00 (pull-up) in; `sensor_reset_pulse` | - | CP_RST -> U6.7 | NAME | `CP_RST` | the function name says sensor (W2); the ball is B's RST, so fwB's conflict 3 does not exist here |
| G4 | P1_7 / GPIO1[0] | 0.9.x: rev bit 0 (0x40 in) | **early: not touched** | no net | 0.9.x AGREE (open = 1); early: no row | - | - |
| H5 | P1_8 / GPIO1[1] | 0.9.x: rev bit 1 | **early: not touched** | no net | 0.9.x AGREE; early: no row | - | - |
| J5 | P1_9 / GPIO1[2] | 0.9.x: rev bit 2 | **early: not touched** | no net | 0.9.x AGREE; early: no row | - | - |
| H6 | P1_10 / GPIO1[3] | 0.9.x: rev bit 3 (pull-up left on) | **early: not touched** | GND (direct) | 0.9.x AGREE; **early: PCB-ONLY** | `GND` | the tie is a revision strap only later code reads |
| D8, D9 | P2_3, P2_4 / GPIO5[3], [4] | `sensor_gpio_control`, direct pair, FUNC4 | - | FLAG+ -> TH2.1; FLAG- -> TH1.1 | AGREE (2) | `FLAG+` / `FLAG-` | - |
| H10, D10 | P1_17 / GPIO0[12], P2_5 / GPIO5[5] | 100R pair, same levels as D8 / D9 | - | Net-(U2F-P1_17) -R8-; Net-(U2F-P2_5) -R9- | AGREE (2) | `P1_17` / `P2_5` | - |
| K7 | P1_12 / GPIO1[5] | `gpio_p1_10_set`: 0x10 out, HIGH in power mode 6, LOW in 4 / 5; released by every capture stop (W13) | - | BUCK_MODE -> U4.2, R1 237k | NAME | `BUCK_MODE` | name says P1_10 (W3); release = firmware slip |
| K6 | CLK2 | SFSCLK2 = 0x19 CLKOUT (app_init), never changed: the 60 MHz MCLK while streaming | - | GND (direct) | **CONFLICT (level)** | `GND` | the user: the tie is the original design (noted) |
| G6 | P3_2 | 0x1C park (FUNC4 GPIO5[9], pull-down) | - | no net | CODE-ONLY | - | harmless |
| H4 | PF_4 | 0x19 park | - | no net | CODE-ONLY | - | harmless |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 park | - | not bonded | CONST-ONLY (4) | - | - |
| H2, C4, G3, H3, B6, A6 | debug / RESET | not touched | - | J1 field, R3 10k, C19 | PCB-ONLY (6) | as PCB | - |
| B1, C1 | XTAL1 / XTAL2 | 24 MHz | - | X1 24 MHz, C20 / C21 | AGREE (2) | `XTAL1` / `XTAL2` | - |
| A1-A3, B3 | ADC0_x | no ADC use | - | GND | AGREE (4) | `GND` | - |
| A4, A5, B5, C5 | WAKEUP0, RTCX1 / 2, VBAT | RTC de-initialised, no pin use | - | GND, GND, open, open | AGREE (4) | - | - |
| C6, C10 | P2_8, P2_7 | not touched | - | VDD | AGREE (2) | `VDD` | boot pins |
| J7, H8, G5 | P1_11, P1_13, P6_1 | only their DIR bits cleared by the slip (never outputs) | - | no net | - | - | no comparison |

Open on B and untouched by all five: as fw13 (A9, B4, B9, C3, C9, E8, E9, E10, F6-F9, G2, G7, G9, G10, H7, H9,
J8-J10, K8-K10; no P6_x read, no SGPIO, PIN_INT or UART code in any of the five).

**Counts** (one primary verdict per ball, as fw13):

| Firmwares | AGREE | NAME | CONFLICT | CODE-ONLY | PCB-ONLY | CONST-ONLY | OTHER-MODEL / UNREACHED |
|---|---|---|---|---|---|---|---|
| 0.9.0.2, 0.9.0.6 (= 1.3.0.0) | 36 | 5 (F5, G1, K7, B10, H1) | 5 (K6; A10; K2, K1, A8) | 2 (G6, H4) | 12 | 4 | 0 / 0 |
| 0.7.0.7, 0.7.0.8, 0.8.0.0 | 32 | 5 (same) | 5 (same) | 2 (same) | 13 (+ H6) | 4 | 0 / 0 |

All five conflicts are 1.3.0.0's (inherited, none new); with the user's decisions: K6 is noted as the original design;
K2 / K1 / A8 go away with the SPI-master die symbol; A10 (land 8 direction) is fwB Q2 / rv3 Q3 (check it against the
new symbol).

## 5. Identifiers per function (F1-F28 of `fw_pins_names.md`)

All five targets carry c1300's identifiers at **the same file:line** (checked by grep of each `src/`), except the
lines given per target. Paths `s-f/targets/<t>/src/`. Marks as `fw_pins_names.md`: **[W]** wrong about the hardware,
**[M]** misleading.

| Row | Identifier(s), all five (file:line) | Per-target lines where they differ | Status | Mark |
|---|---|---|---|---|
| F1 MCLK | `clkout_pin_enable` `periph_init.c:120`, `clkout_pll0audio_start` `periph_init.c:278` (60 MHz), `clkout_enable` `periph_init.c:128` (turns MCLK OFF) | - | LIVE | right names; `clkout_enable` [M] (M11) |
| F2 ARESET_N | `display_enable_set(enable)` `periph_init.c:521`, comment "drive the P5_2 enable line" `periph_init.c:511`; K4 = CTIN_5 in `sct_capture_pins_init` `periph_init.c:151` | - | LIVE | [W] (W1) |
| F3 FPA_EN | - (B has none) | - | - | - |
| F4 SCT_NSS | CTIN_4 in `sct_capture_pins_init` `periph_init.c:151` (never an output) | - | LIVE | - |
| F5-F7 MOSI / MISO / SCLK | SSP0 slave: `capture_link_start` `periph_init.c:1037`, `capture_pins_release_all` `periph_init.c:404`, `capture_link_stop` `periph_init.c:482` | - | LIVE | - |
| F8-F11 parallel bus | - | - | - | - |
| F12, F13 shutter | `sensor_gpio_control(unsigned result)` `gpio.c:360`; "two coils of a two-phase actuator" `include/sequencer.h:436` | `cmd_ToggleShutter` `rpc_cmds.c:1803` (0.7.0.7), `:1804` (0.7.0.8, 0.8.0.0), `:1794` (0.9.x) | LIVE | [M] (M12); "two coils" [W] (W5) |
| F14 BUCK_MODE | `gpio_p1_10_set(int force_pwm)` `gpio.c:232` (drives P1_12; head comment "drive P1_10" `gpio.c:198`, body comment `:202` says P1_12); caller `set_power_mode` | `set_power_mode` `clocks.c:1151` (0.7.x, 0.8.0.0), `:1147` (0.9.x); the release slip in `sct_capture_pins_release` `periph_init.c:332` | LIVE | [W] (W3); slip W13 |
| F15 I2C0 | `i2c_dev_init` `hand_i2c.c:28`, `i2c_shutdown` `i2c.c:447` | - | LIVE (iAP host / GetFirmwareInfo 9) | - |
| F16 CP_RST | `sensor_reset_pulse(int deassert)` `i2c.c:181`, pulses P0_1 = B's G1 | - | LIVE | [W] (W2): the function name only; the ball is right |
| F17 SPIFI | `spifi_bringup` `hand_spifi.c:79` | - (no bootloader target) | LIVE | - |
| F18 sensor-board flash | - | - | - | - |
| F19-F21 USB0 | own stack; USB0 OTGSC IDPU cleared in `app_init` | `app_init` `app_init.c:1514` (0.7.0.7), `:1205` (0.7.0.8), `:1192` (0.8.0.0, 0.9.x) | LIVE | - |
| F22 model straps | **none in the images**; donor residue in the C only: prototypes `peripherals_init` `periph_init.c:52`, `board_variant_pins_init` `:351`, `board_variant_detect` `:677`, and the model-code comment `app_init.c:145-147` (0x170 / 0x25B / 0x2CA) | - | CONST-ONLY (comments / prototypes) | [M] (residue of sibling revisions, as in c1300) |
| F23 revision straps | 0.9.x: `cmd_GetFirmwareInfo` case 16 `rpc_cmds.c:2457-2476` | early: none (`cmd_GetFirmwareInfo` `rpc_cmds.c:2232` 0.7.x, `:2308` 0.8.0.0; comment "0.8.0.0 has no record 16" at `:2381` / `:2383` / `:2459`); 0.9.x head `rpc_cmds.c:2306` | 0.9.x LIVE (host request) | - |
| F24 B10-H1 link | P2_9 = CTOUT_3 in `sct_capture_pins_init` `periph_init.c:151`, P1_0 = SSP0_SSEL in `capture_link_start` `periph_init.c:1037` | - | LIVE | - (the PCB side: `SSP0_SSEL`, the user's decision) |
| F25 boot pins | - | - | - | - |
| F26 crystal | `OscRateIn` 24 MHz; data comment `app_data.c:10` gives 1.3.0.0's address 0x1000180C | the value sits at 0x100017D4 (0.7.x) / 0x100017E8 (0.8.0.0, 0.9.x) | LIVE | [M] stale address (below) |
| F27, F28 | - | - | - | - |
| (K6 CLK2, not a row) | `scu[APP32K_SFSCLK_2] = 0x19u` in `app_init` | `app_init.c:1600` (0.7.0.7), `:1291` (0.7.0.8), `:1278` (0.8.0.0, 0.9.x); 1.3.0.0 `:1282` | LIVE | - |

New for the names table (firmware-side, no PCB effect):
- **Stale donor addresses in comments**: the five trees are forks of c1300 and some head comments still give
  1.3.0.0's runtime addresses (4 such hits per target for 0x100850B4 / 0x10081FD8 / 0x1000180C, e.g.
  `periph_init.c:511` "display_enable_set (0x100850B4 ...)", while `display_enable_set` sits at 0x10084E84 in
  0.7.0.7, 0x10084F10 in 0.7.0.8, 0x1008504C in 0.8.0.0, 0x100850CC in 0.9.x; `app_data.c:10` OscRateIn
  0x1000180C). `layout/functions.csv` has the right addresses. Comment fix only.
- The same identifier set as c1300 otherwise: W1, W2, W3, W5, W13, M11, M12 apply to all five targets; nothing new
  is wrong about the hardware.

## 6. Target folder names

| Folder | Family | Hz | Version | Verdict |
|---|---|---|---|---|
| `compact_8hz_0_7_0_7` | Compact (B; "Seek Thermal PIR206 Firmware", hard-wired B pins, the same code tree as `compact_8hz_1_3_0_0`) | 8 Hz: the same 206 capture, SCT timing, DMA geometry and 60 MHz MCLK as 1.3.0.0, whose folder says 8hz | header 0x07000700 = 0.7.0.7 | right |
| `compact_8hz_0_7_0_8` | as above | as above | 0x08000700 = 0.7.0.8 | right |
| `compact_8hz_0_8_0_0` | as above | as above | 0x00000800 = 0.8.0.0 | right |
| `compact_8hz_0_9_0_2` | as above | as above | 0x02000900 = 0.9.0.2 | right |
| `compact_8hz_0_9_0_6` | as above | as above | 0x06000900 = 0.9.0.6 | right |

The frame rate itself is set by the 206 die (it is the SPI master); nothing in these images differs from 1.3.0.0 in
what sets it. No rename needed (unlike W10's `compact_8hz_3_8_1_24` / `compact_pro_3_10_1_25`).

## Where I am

All sections and the Summary written (2026-12-10). Nothing open beyond the carried questions. Scratch in
`work/fw_pins/r2b/`: `track.py` (fw13's tracker, capstone path added), `v<ver>_dis.txt` / `v<ver>_track.txt` (all six
images incl. 1.3.0.0), `pinfuncs.py` / `allfuncs.py` (per-function peripheral-access diff: `diff_<v>.txt`,
`diffall_<v>.txt`), `bldiff.py` (call-argument diff: `bldiff_<v>.txt`), `callers_<v>.txt`, `insdiff.py`
(normalised instruction diff: `insdiff_<v>.txt` for the 35 pin functions in `pinfunc_names.txt`, `insdiff_all_<v>.txt`
for whole images), `litcov.py` (literal / MOVT / coverage scan: `lit_<v>.txt`, `litown_<v>.txt`).
