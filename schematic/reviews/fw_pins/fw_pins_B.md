# Firmware vs PCB pin check: board B (agent fwB, 2026-12-10)

Scope: board B (`pcb_faithful/B/`, the complete camera: LPC4330 U2 + the 18-land sensor die U3 on one board; top
silk "PN 297, Rev 2", "30 Sept 2014"; MFi chip U6 MFI337S3959) against the firmware target
`s-f/targets/compact_xr_8hz_4_8_2_1` (Compact XR 4.8.2.1) and its bootloader `s-f/targets/compact_xr_bootloader`.
Brief: `pcb_faithful/work/fw_pins/BRIEF.md`. Read-only on both repositories.

## Summary

**B is the board this firmware was written for.** The XR image reads P6_9 (open on B, internal pull-up) and selects
**model 297 = the silk "PN 297"**; its capture path (SSP0 slave + SCT + GPDMA, no SGPIO), its buck-MODE ball (P1_12 =
K7) and its 24 MHz crystal all match B's copper.

Counts (one primary verdict per ball): **AGREE 34**, **NAME 4** (K7, F5, B10, H1), **CONFLICT 6** (3 on copper or
function: K6, A10, G1; 3 in the die symbol's pin types: K2, K1, A8), **CODE-ONLY 3** (G4, G6, H4), **PCB-ONLY 12**
(USB0_ID, USB0_RREF, 4 USB0 analogue supply balls, 6 debug balls), OTHER-MODEL 3 (C9, G5, E8), UNREACHED 1 (F9,
legacy `peripherals_init`), CONST-ONLY 4 (P4_7, PF_0, CLK1, CLK3: not bonded).

Conflicts:
1. **K6 CLK2**: app_init sets all four SFSCLK to 0x19 = FUNC1 CLKOUT; B (and A / C / D) tie K6 to GND, so while
   streaming the sensor clock is driven into the GND tie (section 9).
2. **A10 / land 8 (CAM_SCT_NSS) direction**: the application only reads it (CTIN_4, SCT event on its rising edge; no
   LPC output drives the net), while the die symbol (`nSS` input) and the user's connector table ("out" from the
   processor) say the processor drives it; and the bootloader drives it LOW (GPIO1[13] output) for its whole run,
   with the die out of reset (section 3).
3. **G1 / G4, MFi reset**: the firmware pulses P1_7 (G4, open on B; it is C's CP_RST ball); B's U6.RST is on P0_1
   (G1), which the firmware never touches. RST stays high on the LPC's reset pull-up, so U6 answers at 0x11 as the
   code expects; only the warm reset is lost (section 6).
4. **K2 / K1 / A8, die symbol pin types**: the firmware makes the LPC the SSP0 **slave** (die drives SCLK land 11 and
   MOSI land 10, LPC drives MISO land 9 with a per-line data stream); `Sensor_Die_18L.yaml` types 11 / 10 as
   `input` and 9 as `tri_state`. The net names are right; only the symbol's types are backwards (section 3).

Not a conflict (the coordinator's lead): 4.8.2.1 never drives P1_10 (H6, GND on B): it reads it once as revision
bit 3 with the pull-up and then floats it; the buck MODE output is P1_12 (K7) (section 8).

Strap result: model **297** (matches the silk); revision word **7** (P1_7 / P1_8 / P1_9 open = 1, P1_10 GND = 0),
not the silk's "Rev 2", reported to the host only. Boot: P2_9 = P2_8 = HIGH is no Table 5 mode, so B boots from OTP
BOOT_SRC = SPIFI, which is what the bootloader assumes.

Questions for the user:
- **Q1** Revision 7 vs silk "Rev 2": is that expected (does a B unit report revision 7 in GetFirmwareInfo)? No
  behaviour depends on it.
- **Q2** Land 8 (CAM_SCT_NSS): change the die symbol to the firmware's directions (8 output or bidirectional, 9
  input, 10 / 11 output), or keep the connector table's view? (The compact 4.8.1.x targets have the same capture
  code, so this likely holds for the 206 boards too: board A's agent to confirm.)
- **Q3** MFi RST on G1 with no firmware drive and no resistor: draw as is (faithful)? Nothing to change on copper.
- **Q4** CLK2 = CLKOUT into the GND tie on every board: note only (faithful), or flag it for a firmware fix
  (SFSCLK2 = 0x10)?
- **Q5** Names: B10 + H1 `SSP0_SSEL` instead of `P2_9_P1_0`? (nets.yaml currently holds the auto names
  `Net-(U2G-P1_0)`, `Net-(U2F-P1_17)`, `Net-(U2F-P2_5)` where naming_nets.md says `P2_9_P1_0`, `P1_17`, `P2_5`.)

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: which code runs on B | done |
| 1 | Straps: board model / revision, boot pins, sensor detection (incl. boot source) | done |
| 3 | Sensor interface (CLK0, SSP0 slave, SCT, CAM_ARESET_N, CAM_SCT_NSS) | done |
| 4 | SPIFI flash | done |
| 5 | USB0 | done |
| 6 | I2C0 / MFi (U6, CP_RST) | done |
| 7 | Shutter (FLAG+ / FLAG-, P1_17, P2_5) | done |
| 8 | Buck MODE / force PWM, other GPIO | done |
| 9 | Remaining balls (debug, clocks, ties, open) | done |
| 10 | Devices (flash id, I2C addresses, crystal) | done |
| 11 | Naming proposals | done |

## 0. Which firmware code runs on B (method)

- The truth is the factory image `s-f/targets/compact_xr_8hz_4_8_2_1/base/compact_xr_8hz_4_8_2_1/firmware_to_be_reconstructed.bin`
  (0x10000000-0x1000A6B8) and its IDA listing `.../firmware_to_be_reconstructed.asm`. IDA left some bodies as raw
  `DCB` bytes; the biggest is **app_init at 0x100055C4-0x10005964** (`s-f/targets/compact_xr_8hz_4_8_2_1/target.json`,
  row app_init). For those I use the C that the repo proves byte-identical (T1 PASS in
  `s-f/targets/compact_xr_8hz_4_8_2_1/targets/compact_xr_8hz_4_8_2_1/t1_sweep.csv`: app_init, capture_*,
  sensor_gpio_control, i2c_init / i2c_deinit, gpio_p1_10_set, gpio_1000569C all PASS).
- To be sure nothing is missed I scanned the binary for every literal-pool word that points into SCU / GPIO / GIMA /
  SSP / I2C / SGPIO / SPIFI / USB0 (scratch `work/fw_pins/fwB/scan_bin.py`) and for every `STR.W/LDR.W [Rn,#imm12]`
  with an SCU pin offset. Pin code exists only in: gpio_p1_10_set 0x10000CDE, capture_ssp_pins_idle 0x10001A1C,
  capture_engine_start 0x10001A58, capture_sct_pins_idle 0x10001E9C, gpio_1000569C (= gpio_display_enable_set)
  0x10001F58, i2c_deinit 0x100033C0, i2c_init 0x1000340C, sensor_gpio_control 0x10004E3C, app_init 0x100055C4.
  **The XR image has no SGPIO code at all** (capture is SSP0-slave + SCT + GPDMA) and **no `peripherals_init`**:
  `src/periph_init.c` (P6_5 + P6_9, codes 297 / 368 / 603 / 714) and `src/gpio.c:gpio_power_reset_set` /
  `scu_display_pins_init` / `sgpio_*` are the completed (legacy) image's code, not in this image (status UNREACHED
  for B). `scu_config_pin_group` / `scu_pin_apply` (0x100061CA / 0x1000617C) despite their names only switch CCU
  clock branches (`s-f/docs/batch_reports/BATCH_scu_config_pin_group_report.md`): no pin is touched there.
- Bootloader `s-f/targets/compact_xr_bootloader` (byte-identical, 84/84): pins only in `boot_main`
  (`src/boot_main.c:319-324`, SPIFI P3_3-P3_8) and `board_init_xr` (`src/boot_main.c:251-279`); the binary scan
  finds exactly these two SCU literal sites (0x14000568, 0x14000704).
- SCU value decode used below: bits 2:0 FUNC, 3 EPD (pull-down on), 4 EPUN (1 = pull-up OFF), 5 EHS, 6 EZI (input
  buffer on), 7 ZIF; high-drive pins have EHD in bits 9:8. So 0x40 = FUNC0 + input + pull-up, 0x50 = FUNC0 + input,
  no pull, 0x10 = FUNC0, no pull, no input buffer (output / float), 0x19 = FUNC1 + pull-down, no input.

## 1. Straps

### 1.1 Board model and revision (LIVE on B)

The XR image reads its straps in **app_init** (`s-f/targets/compact_xr_8hz_4_8_2_1/src/app_init.c:301-353`, binary
0x1000564C-0x10005744; the board-info fields are written only there: STRH.W at 0x1000566E / 0x100056BA /
0x10005732):

| Strap | Ball | Firmware | What it means | B's PCB (`pcb_faithful/B/decisions/nets.yaml`) | B reads |
|---|---|---|---|---|---|
| P6_9 = GPIO3[5] | F8 | SFS 0x40 (input + pull-up), read once: 1 -> model **297**, 0 -> model **603** | model | no net (U2.F8 in the "join nothing" list), no resistor | **1 -> 297** |
| P1_7 = GPIO1[0] | G4 | (297 branch) SFS 0x40, bit 0 of the revision; then 0x10 | revision bit 0 | no net | 1 |
| P1_8 = GPIO1[1] | H5 | idem, bit 1 | revision bit 1 | no net | 1 |
| P1_9 = GPIO1[2] | J5 | idem, bit 2 | revision bit 2 | no net | 1 |
| P1_10 = GPIO1[3] | H6 | idem, bit 3 | revision bit 3 | **GND** (U2.H6 in net GND, direct) | 0 |
| P6_11 = GPIO3[7], P6_1 = GPIO3[0] | C9, G5 | (603 branch only) revision bits 0 / 1, pull-ups | OTHER-MODEL | no net | - |

- **Model: B gives 297, which matches the top silk "PN 297, Rev 2".** The only other XR model is 603 (P6_9 low).
  The model is used in exactly one place, `gpio_1000569C` (0x10001F58: 297 -> GPIO5[2] = P2_2, 368 -> GPIO4[15],
  603 / **715** -> GPIO1[2] = P1_9; the XR image pairs 603 with 715, not 714, `src/gpio.c:301`).
  > Correction (board-ID check, 2026-12-19): not exactly one place: XR's app_init also branches on the model twice, for the revision balls (img 0x10005678) and for the 297 / 603 pin set-up (img 0x10005770 / 0x1000578C: P2_2 vs P1_9 + P2_10).
  > Correction (board-ID check, 2026-12-19): 715 is not XR's alone: all five 4.8.x images (4.8.1.7, 4.8.1.9, 4.8.1.20, FF 4.16.1.7, XR) pair 603 with 715 there, and so do 3.8.1.24, 8.108.1.19 and Nano 200; unreachable in all of them.
- **Revision: B reads 0b0111 = 7, not 2.** The four revision balls are three open balls (internal pull-ups, read 1)
  and H6 tied to GND (0). The XR firmware only stores the value and returns it to the host (cmd_GetFirmwareInfo
  selector 16 returns the 20-byte record at 0x10080EC4: revision, model, OTP id; asm line 13572); no code branches
  on it. So the mismatch with the silk "Rev 2" has no effect on behaviour. Either the revision code is not the
  silk revision, or the encoding differs (inverted would give 8, not 2). Question Q1 for the user.
- After the read the four revision balls are left at SFS 0x10 (no pull, no input buffer). P1_7 is then taken over by
  i2c_init (section 6), P1_8 / P1_9 / P1_10 stay so (fine: open / GND).
- The completed (legacy) image's `peripherals_init` (`src/periph_init.c:45-265`: P6_5 + P6_9 -> code 3 = 297,
  1 = 714, 2 = P1_0 / P2_9 probe -> 603 or 714, 0 = 0; 297 revision from GPIO1[3..0] the same way) is not in the
  XR image. If it ran on B it would also give 297 (P6_5 open = 1, P6_9 open = 1) and revision 7.
  `B/README.md` step 4 calls B's port-6 straps "code 1111": that is the PCB view (four open port-6 balls); the XR
  firmware reads only P6_9.

### 1.2 Boot pins (datasheet Table 5) and boot source

| Boot pin | Ball | B's PCB | Level at reset |
|---|---|---|---|
| P2_9 (BOOT3) | B10 | net Net-(U2G-P1_0) = B10 + H1 only (both internal pull-ups) | HIGH |
| P2_8 (BOOT2) | C6 | VDD | HIGH |
| P1_2 (BOOT1) | K1 | /Camera/CAM_MOSI -> U3.10 (a die output, see section 3) | unknown (die) |
| P1_1 (BOOT0) | K2 | /Camera/CAM_MISO -> U3.9 (a die input, section 3), internal pull-up | HIGH |
| P2_7 (ISP) | C10 | VDD | HIGH = no ISP |

P2_9 = P2_8 = HIGH is **not a Table 5 pin mode** (all listed modes but USART3 have P2_9 LOW, USART3 needs P2_8 LOW),
so B can only boot through the OTP BOOT_SRC bits (Table 4), and the firmware assumes **SPIFI**: the bootloader is
fetched from the SPIFI flash and reprograms P3_3-P3_8 to FUNC3 = SPIFI before its own `spifi_init`
(`s-f/targets/compact_xr_bootloader/src/boot_main.c:319-324`), the application runs from SPIFI XIP (calibration
blocks 0x14130000-0x142E0000, `src/app_init.c:395-405`). Nothing in the bootloader or the application reads a boot
pin or programs OTP. **Verdict: AGREE** (as the PCB team concluded: "B boots from OTP").

### 1.3 Sensor / module detection

None. B's die is on the board; the XR image has no sensor-id read (no I2C / SSP register read of the die; the SSP0
port is receive / transmit DMA only) and no sensor-board detection. The only probe is the MFi coprocessor on I2C0
(section 6), whose answer selects the USB personality (`app_init.c:426-434`), not a board type.

## 3. Sensor interface (die U3, 18 lands)

### 3.1 What the firmware builds (all LIVE on B: the capture code does not look at the model)

`s-f/targets/compact_xr_8hz_4_8_2_1/src/capture_engine_target.c` (asm sub_10001A1C / sub_10001A58 / sub_10001E9C /
sub_10001FB4, lines 4920-5605) and `src/gpio.c` gpio_display_enable_set (asm sub_10001F58, line 5469):

- **SSP0 as a SLAVE** (`capture_engine_target.c:1068-1072`, asm: `CR1 |= 4` = MS slave, `CR0 = ..|0x8D` = 14-bit
  SPI, CPOL 0, CPHA 1, `CR1 &= 7` = SOD 0 so the slave drives MISO, then `CR1 |= 2` enable). The die supplies the
  bit clock (SCK in) and the pixel data (MOSI in). GPDMA channel 1 receives the pixels; **channel 0 transmits** a
  line table (`g_calib_ram` 0x10082C14, 156 lines x 212 bytes, `capture_engine_target.c:872-873, 1080-1093`; it starts with a 0x40-byte command page copied from 0x10080E40 by device_capture_setup) out of
  **MISO into the die** while each line is read: a per-pixel word stream to the sensor (calibration / trim data).
- **The SCT makes the SSP0 slave select**: P2_9 = CTOUT_3 (SCT output 3, the only driven output) is wired on the PCB
  to P1_0 = SSP0_SSEL (the P2_9-P1_0 loop). Events (`capture_engine_target.c:984-1027`): ev0 CTIN_5 rising (sensor
  reset released) -> OUT3 high, after match0 (20 clocks) ev3 -> OUT3 low (select); ev2 **CTIN_4 rising** -> OUT3
  high, after match1 (58 clocks) ev1 -> low again; ev4 CTIN_5 low -> idle. CTIN_5 = P1_6 (the sensor reset line),
  CTIN_4 = P2_13 (die land 8). GIMA CTIN_4_IN = CTIN_5_IN = 4 (the pin, synchronised).
- **MCLK** = CLKOUT on CLK0 (SFSCLK0 = 0xF1, `app_init.c:408`), BASE_OUT_CLK from PLL0AUDIO only while streaming
  (`clk_setup_sgpio_48mhz`, asm sub_10001ED8: `cgu_clock_enable(0x14, 8, 1, 0)`), powered down otherwise
  (`app_init.c:409`, capture_engine_stop).
- **Sensor reset**: model 297 makes P2_2 = GPIO5[2] an output (`app_init.c:363-365`, SFS 0x14) and
  `gpio_display_enable_set(x)` writes GPIO5[2] = !x: app_init and capture_engine_stop call it with 1 (line LOW),
  device_capture_setup (asm sub_10005BBE, line 16281) with 0 (line HIGH) after starting the engine. So the line is
  low (die held in reset) except while streaming: an active-low reset. The repo's name "display enable" reads it
  backwards (argument 1 = reset asserted).
- **Bootloader** `board_init_xr` (`s-f/targets/compact_xr_bootloader/src/boot_main.c:267-274`), every boot, before
  the application: the sibling firmwares' sensor-flash master set-up (`s-f/targets/compact_8hz_4_8_1_20/src/xflash.c:178-190`,
  CS = GPIO1[13]) without the SSP0 start: P1_1 = 0x45 (SSP0_MISO, input), P1_2 = 0x05 (SSP0_MOSI, no input
  buffer), P3_0 = 0x04 (SSP0_SCK, no input buffer), P2_13 = 0x00 + DIR1 bit 13 = **GPIO1[13] output, latch not
  written (reset value 0) = drives LOW**, P1_4 = 0x40 input. SSP0 itself is not clocked or enabled by the
  bootloader. app_init later returns all of them to inputs (capture_ssp_pins_idle / capture_sct_pins_idle).
  B has no sensor flash.

### 3.2 Ball by ball

PCB: `pcb_faithful/B/decisions/nets.yaml` (no series part or pull resistor on any camera line). Die symbol:
`pcb_faithful/schematic_common/symbols/Sensor_Die_18L.yaml`. Connector table (processor side, the user's,
`pcb_faithful/SENSORS.md` "The board-to-board connector").

| Ball | Port / GPIO | Firmware: SCU + mode, role, direction, names | Status | PCB net, other end | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | SFSCLK0 0x19 then 0xF1: FUNC1 CLKOUT, fast, out; BASE_OUT from PLL0AUDIO while streaming (`app_init.c:388, 408`; sub_10001ED8 "clk_setup_sgpio_48mhz") | LIVE | /Camera/CAM_MCLK -> U3.12 (MCLK, input) | AGREE | `CAM_MCLK` | table: MCLK "out", "Not Used" on the core: B uses it |
| F5 | P2_2 / GPIO5[2] | 297 only: SFS 0x14 (FUNC4 GPIO5[2], no pull, no input), out; low = reset, high while streaming; `gpio_display_enable_set` (`gpio.c:286-311`) | LIVE (model 297) | /Camera/CAM_ARESET_N -> U3.7 (ARESET_N, input) + K4 | NAME | `CAM_ARESET_N` | the code's "display enable (active-low)" is the sensor reset; the PCB name is right |
| K4 | P1_6 / GPIO1[9] | capture: 0x59 = FUNC1 CTIN_5, in, pull-down; idle 0x50 GPIO in. SCT ev0 (rising = start) / ev4 (low = idle) | LIVE | CAM_ARESET_N (same net as F5) | AGREE | `CAM_ARESET_N` | reads back the reset line F5 drives (C does the same with J5 + K4) |
| A10 | P2_13 / GPIO1[13] | app: capture 0x41 = FUNC1 **CTIN_4, in**, pull-up; idle 0x50 in; SCT ev2 on its rising edge. Bootloader: GPIO1[13] **out, LOW** | LIVE (app + bootloader) | /Camera/CAM_SCT_NSS -> U3.8 (`nSS`, type input) + J2 + J4 | **CONFLICT (direction)** | `CAM_SCT_NSS` | the application only READS land 8 (no LPC output drives it: P1_4 / P1_5 stay GPIO inputs, SCT outputs 9 / 10 are disabled), so in this firmware land 8 must be driven by the die; the symbol types it `input` and the table says processor "out". Copper is fine either way. The bootloader drives it LOW for the whole bootloader run (a fight if the die drives it then; the die is not held in reset then: F5 / K4 still have their reset pull-ups) - Q2 |
| J2 | P1_4 / GPIO0[11] | app_init 0x50 GPIO in, never read; bootloader 0x40 in + pull-up | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | could be CTOUT_9 (FUNC1); 4.8.2.1 never selects it |
| J4 | P1_5 / GPIO1[8] | app_init 0x50 GPIO in, never read | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | could be CTOUT_10 (FUNC1); never selected |
| K2 | P1_1 / GPIO0[8] (BOOT0) | capture: 0x05 = FUNC5 **SSP0_MISO, out** (slave out, SOD 0; TX DMA of the 156-line table); idle 0x40 in + pull-up; bootloader 0x45 MISO in | LIVE | /Camera/CAM_MISO -> U3.9 (`MISO`, type tri_state) | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_MISO` | the name fits the firmware (SPI with the die as master: MISO = processor -> die) and the table ("out"); the die symbol's `tri_state` (a die output) is backwards: land 9 is a die input |
| K1 | P1_2 / GPIO0[9] (BOOT1) | capture: 0x45 = FUNC5 **SSP0_MOSI, in** (pixel data); idle 0x40 in + pull-up; bootloader 0x05 (MOSI function, no input buffer) | LIVE | /Camera/CAM_MOSI -> U3.10 (`MOSI`, type input) | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_MOSI` | land 10 is a die OUTPUT (firmware, table "in"); symbol says `input` |
| A8 | P3_0 | capture and idle: 0x44 = FUNC4 **SSP0_SCK, in** + pull-up; bootloader 0x04 (SCK function, no input buffer) | LIVE | /Camera/CAM_SCLK -> U3.11 (`SCLK`, type input) + J1 | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_SCLK` | land 11 is a die OUTPUT (the die clocks the LPC; table "in from the sensor"); symbol says `input` |
| J1 | P1_3 / GPIO0[10] | app_init 0x50 GPIO in, never read | LIVE (parked) | CAM_SCLK | AGREE (passive) | `CAM_SCLK` | - |
| B10 | P2_9 / GPIO1[10] (BOOT3) | capture: 0x11 = FUNC1 **CTOUT_3, out** (the SCT-made slave select); idle 0x50 in | LIVE | Net-(U2G-P1_0) = B10 + H1 only | NAME | `SSP0_SSEL_LOOP` (or keep `P2_9_P1_0`, the R7 strap rule) | the loop is functional, not a strap: the SCT drives SSP0's own select. PCB name in nets.yaml today is the auto name `Net-(U2G-P1_0)` (the rename file and naming_nets.md say `P2_9_P1_0`) |
| H1 | P1_0 / GPIO0[4] | capture: 0x45 = FUNC5 **SSP0_SSEL, in**; idle 0x40 in + pull-up | LIVE | Net-(U2G-P1_0) | NAME | as B10 | the legacy image used this loop only as a 603 / 714 probe (`periph_init.c:128-152`), UNREACHED here |
| - | U3 lands 3 / 4 / 5 / 6 / 17 / 18 | none | - | U3.3 -> TP4 only; 4 / 5 / 6 / 18 open; 17 CAM_VBIAS (Q1) | - | - | no firmware view |

Summary of 3: every camera wire agrees with an SSP0-slave + SCT capture: the names `CAM_MCLK`, `CAM_ARESET_N`,
`CAM_MISO`, `CAM_MOSI`, `CAM_SCLK` fit the firmware. Two disagreements are documentation-level: the die symbol's
pin types for lands 9 / 10 / 11 (written for an LPC-as-master view) and land 8's direction (symbol and table:
processor drives it; 4.8.2.1: processor reads it). One is a real drive on copper: the bootloader drives land 8 low.

## 4. SPIFI flash (U5)

Only the bootloader writes these pins (`s-f/targets/compact_xr_bootloader/src/boot_main.c:319-324`); the
application's `spifi_init` (asm sub_10006674) uses the SPIFI block and leaves the pins as they are (no SCU literal
in it). All LIVE.

| Ball | Port | Firmware | PCB | Verdict | Shared name |
|---|---|---|---|---|---|
| A7 | P3_3 | 0xD3 = FUNC3 SPIFI_SCK, input buffer, no pull | /MCU/SPIFI_SCK -> U5.6 SCK | AGREE | `SPIFI_SCK` |
| E7 | P3_8 | 0x13 = FUNC3 SPIFI_CS, no pull | /MCU/SPIFI_CS -> U5.1 CS# | AGREE | `SPIFI_CS` (R6 would say `SPIFI_CS_N`; the family keeps the datasheet's name: no change proposed) |
| D7 | P3_7 | 0xD3 = FUNC3 SPIFI_MOSI (IO0) | /MCU/SPIFI_MOSI -> U5.5 SI/IO0 | AGREE | `SPIFI_MOSI` |
| C7 | P3_6 | 0xD3 = FUNC3 SPIFI_MISO (IO1) | /MCU/SPIFI_MISO -> U5.2 SO/IO1 | AGREE | `SPIFI_MISO` |
| B7 | P3_5 | 0xD3 = FUNC3 SPIFI_SIO2 | /MCU/SPIFI_SIO2 -> U5.3 W#/ACC/IO2 | AGREE | `SPIFI_SIO2` |
| B8 | P3_4 | 0xF3 = FUNC3 SPIFI_SIO3, fast slew | /MCU/SPIFI_SIO3 -> U5.7 HOLD#/IO3 | AGREE | `SPIFI_SIO3` |

## 5. USB0

The application uses the ROM USB device stack on USB0 (asm sub_1000501A: base 0x40006000, CREG0 bit 5 cleared =
USB0 PHY on, asm line 14167-14169; PORTSC1 read for the link speed, line 7815 / 13583). Dedicated pins, no SCU
write; USB0_OTGSC (the ID pin) is never read; no SFSUSB write (that register is for USB1).

| Ball | Pin | Firmware | Status | PCB | Verdict | Shared name |
|---|---|---|---|---|---|---|
| E1 / E2 | USB0_DP / USB0_DM | device data lines | LIVE | /USB/USB0_DP / _DM -> L3 (ECMF02) -> USB_DP_CONN / USB_DM_CONN (J2, J6, J1.9 / J1.10) | AGREE | as PCB |
| E3 | USB0_VBUS | VBUS sense by the USB0 controller / ROM stack | LIVE | VBUS (J2.1, J6.1, J1.7, L1, L3.1) | AGREE | `VBUS` |
| F1 | USB0_ID | not used (no OTGSC access) | - | /USB/USB0_ID -> J2.4, J6.4, L3.4 | PCB-ONLY | `USB0_ID` |
| F3 | USB0_RREF | hardware | - | R22 12k to GND | PCB-ONLY (hardware) | `USB0_RREF` |
| D1 / D2, D3 / F2 | USB0 analogue supply | hardware | - | USB0_VDDA3V3 (L6 from +2V8), USB0_VSSA (L7) | PCB-ONLY (hardware) | as PCB |

## 6. I2C0 and the MFi coprocessor (U6)

`i2c_init` (asm sub_1000340C, lines 9323-9410; `src/i2c.c`), called by app_init at boot (`app_init.c:426`) and again
by the comm / GetFirmwareInfo paths; `i2c_deinit` (asm sub_100033C0, lines 9286-9317). Address and registers:
`xfer->slaveAddr = 17` (0x11, `src/i2c.c:159`), reads 8 bytes from register 0x00 then 2 bytes from 0x30
(asm lines 9367-9390: the two `BL sub_10000F6C` = i2c_xfer at 9372 and 9389).

| Ball | Port | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| D6 | I2C0_SCL | SFSI2C0 = 0x808 (both inputs on, glitch filter on, standard drive), 400 kHz (0x61A80) | LIVE | I2C0_SCL -> U6.6 SCL, R11 2k2 to VDD | AGREE | `I2C0_SCL` | - |
| E6 | I2C0_SDA | as D6 | LIVE | I2C0_SDA -> U6.2 SDA, R10 2k2 to VDD | AGREE | `I2C0_SDA` | - |
| G4 | P1_7 / GPIO1[0] | MFi reset: SFS 0x10, output, high 10 ms, low ~1 ms, high, 10 ms, then I2C; i2c_deinit: SFS 0x00 (pull-up), input. Code name `sensor_reset_pulse` (`src/i2c.c:76-98`, inlined in this revision) | LIVE | no net (open) | CODE-ONLY | (`CP_RST` is C's use of this ball) | the pulse goes nowhere on B |
| G1 | P0_1 / GPIO0[1] | never touched (no SFSP0_1 / GPIO0[1] access in app or bootloader): stays at its reset state, input buffer off + **pull-up on** | - | CP_RST -> U6.7 RST, no resistor | PCB-ONLY = **CONFLICT (function, low impact)** | `CP_RST` | the firmware's MFi reset is on P1_7 (C's wiring); on B, U6.RST only sees P0_1's internal pull-up, so it is high from power-up: the address is 0x11 (RST high, CP 2.0C Table 2-2, `s-f/docs/MFI_I2C_BRINGUP.md` 9.3), which is what the code uses, so the probe works; but the warm reset never happens on B, and RST hangs on a ~50 k internal pull-up only (Q3) |

## 7. Shutter (coil TH1 / TH2)

`sensor_gpio_control` (asm sub_10004E3C, lines 13803-13937; `src/gpio.c:414-477`), LIVE on every model, driven by the
frame sequencer (selector 0 / 2 strokes, 1 / 3 holds, 4 release, >4 no-op; `include/sequencer.h:445-451`). The four
are the LPC4330's high-drive pins; the SCU value carries a per-selector drive strength in EHD (bits 9:8). Two pairs:
"high" = P2_3 + P2_4 (GPIO5[3] / GPIO5[4], SFS `(clamp.high << 8) | 0x14`), "low" = P1_17 + P2_5 (GPIO0[12] /
GPIO5[5], SFS `(clamp.low << 8) | 0x10` / `| 0x14`); route 4 = that pair's DIR bits cleared (float). Within a
selector **P2_3 and P1_17 always get the same level, and P2_4 and P2_5 the other one** (`gpio.c:432-462`).

| Ball | Port / GPIO | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| D8 | P2_3 / GPIO5[3] | high pair, end A, out, EHD from clamp.high | LIVE | FLAG+ -> TH2.1, C11.2, R8.2 | AGREE | `FLAG+` | direct drive |
| D9 | P2_4 / GPIO5[4] | high pair, end B (complement of D8) | LIVE | FLAG- -> TH1.1, C11.1, R9.1 | AGREE | `FLAG-` | direct drive |
| H10 | P1_17 / GPIO0[12] | low pair, same level as D8 | LIVE | Net-(U2F-P1_17) -> R8 100R -> FLAG+ | AGREE | `P1_17` (naming_nets.md, R4 rule) | drive through 100 Ohm; nets.yaml stores the KiCad auto name `Net-(U2F-P1_17)`, naming_nets.md says `P1_17` |
| D10 | P2_5 / GPIO5[5] | low pair, same level as D9 | LIVE | Net-(U2F-P2_5) -> R9 100R -> FLAG- | AGREE | `P2_5` | as H10 |

Function agrees: each coil end has a direct pin and a pin through 100 Ohm, and the firmware drives each end's two
pins to the same level (strong stroke / weaker hold or a second drive strength). The firmware's comment "two coils
of a two-phase actuator, one energised while the other floats" (`gpio.c:392-413`) does not fit B: there is one
coil (TH1-TH2), and the "two coils" are its two drive paths (direct and via R8 / R9). Not a pin conflict, a comment
for the firmware side. C11 100n across the coil.

## 8. Buck MODE (force PWM) and P1_10 (written early: the coordinator's lead from board C)

Lead: 4.18.2.0 drives H6 (P1_10) as the buck-mode output on every model, and B ties H6 to GND. **4.8.2.1 does not
drive P1_10 at all.** Checked in the binary, not only the C:

- The repo's `gpio_p1_10_set` (`s-f/targets/compact_xr_8hz_4_8_2_1/src/gpio.c:241-262`) is, in this revision,
  asm sub_10000CDE (asm line 3010-3027; T1 PASS): `SFSP1_12 = 0x10` (STR.W at 0x10000CE2, offset 0xB0),
  `DIR1 |= 0x20` (GPIO1[5] output), `B[37] = (force_pwm != 0)` (STRB.W at 0x10000CFC, offset 0x25 = GPIO1[5]).
  So the MODE line is **P1_12 = ball K7**, the source comment at `gpio.c:251-255` says so too. Callers:
  set_clock_power_mode (asm sub_100011EC +0x11C and loc_100013C8; `src/power_mode_body.inc:135, 172`), i.e. every
  power-mode change (app_init calls apply_power_mode(1)): LIVE on B, model-independent.
- The only stores to SFSP1_10 (offset 0xA8) in the whole image are in app_init: 0x100056D6 (`= 0x40`, input +
  pull-up, DIR1 bit 3 cleared, for the revision read) and 0x10005744 (`= 0x10`, no pull, no input buffer). There
  is no store to GPIO1[3]'s byte (offset 0x23 off the GPIO base: the one STRB.W #0x23 in app_init, 0x100058AC, is
  SCB SHP[11] off 0xE000ED00) and no DIR1 bit-3 set. The bootloader touches neither P1_10 nor P1_12.
- On B: K7 = net BUCK_MODE = U2.K7 + U4.2 (TPS62590 MODE) + R1.2 (R1 237k to GND, the pull-down that holds MODE low
  = power-save before the firmware drives it). H6 = GND (direct, no resistor). While the revision is read, H6 sees
  only the internal pull-up (~50 k, a few tens of uA, normal for a strap).

| Ball | Port / GPIO | Firmware (4.8.2.1) | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K7 | P1_12 / GPIO1[5] | SFS 0x10, output, level = force_pwm (1 = fixed PWM, 0 = PFM/PWM); `gpio_p1_10_set` (`gpio.c:245`), asm sub_10000CDE | LIVE | BUCK_MODE: U4.2 MODE, R1 237k to GND | NAME | `BUCK_MODE` | the code name says P1_10 but the XR body drives P1_12; rename the function, not the net (e.g. `buck_mode_set`) |
| H6 | P1_10 / GPIO1[3] | revision bit 3: SFS 0x40 read, then 0x10; never an output | LIVE (strap) | GND (direct) | AGREE | `GND` (strap bit 3 = 0) | no conflict in 4.8.2.1. A firmware that drives P1_10 (4.18.2.0 per the C agent, and the completed image's `gpio_p1_10_set`) would drive into this GND tie if flashed on B: not B's firmware, noted for the user |

## 9. Remaining balls

| Ball | Port / pin | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K6 | CLK2 | SFSCLK2 = 0x19 = **FUNC1 CLKOUT**, pull-down, output (`app_init.c:388-391`: all four SFSCLK = 0x19, then only CLK0 = 0xF1) | LIVE | **GND** (direct) | **CONFLICT (level)** | `GND` | CLKOUT is BASE_OUT_CLK, the same clock as CAM_MCLK: while streaming K6 drives that clock into the GND tie (normal-drive pad, its short-circuit current, every frame); idle, BASE_OUT is powered down and the pad sits at a static level. The reset state is already "O; PU" (EMC_CLK3, sy1 note). The same tie is on A / C / D: a family-wide design / firmware mismatch; fix in firmware (SFSCLK2 = 0x10 or 0x18) or leave as the original. Q4 |
| G6 | P3_2 | 0x1C = FUNC4 GPIO5[9], pull-down, no input buffer (park; the DIR3 bit 2 cleared next to it is GPIO3[2], not GPIO5[9]) | LIVE | no net | CODE-ONLY | - | harmless park |
| H4 | PF_4 | 0x19 = FUNC1 GP_CLKIN, pull-down, no input buffer (park) | LIVE | no net | CODE-ONLY | - | harmless |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 (park) | CONST-ONLY | not bonded on TFBGA100 | - | - | writes to absent pins |
| C9, G5 | P6_11 / GPIO3[7], P6_1 / GPIO3[0] | model 603 revision straps (0x40 read, 0x10) | OTHER-MODEL | no net | - | - | sy1 table: C9 / G5 GND on A / C / D |
| J5 | P1_9 / GPIO1[2] | revision bit 2 (LIVE, reads 1); model 603 / 715: output = their sensor reset (`app_init.c:366-371`, gpio_1000569C); bootloader writes its latch 0 without setting DIR (no drive) | LIVE strap / OTHER-MODEL output | no net | AGREE (strap open = 1) | - | on C this ball is CAM_ARESET_N |
| E8 | P2_10 / GPIO0[14] | model 603: SFS 0x10, output, high (`app_init.c:368-370`); bootloader writes its latch 1 without DIR (no drive) | OTHER-MODEL | no net | - | - | - |
| F9 | P6_5 / GPIO3[4] | only in the legacy `peripherals_init` | UNREACHED | no net | - | - | - |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | not touched (no CREG5 write) | - | J1 debug field; R3 pull-ups on TCK, TMS, RESET_N, DBGEN; C19 on RESET_N | PCB-ONLY (hardware) | as PCB | - |
| B1 / C1 | XTAL1 / XTAL2 | crystal oscillator on, `OscRateIn` = 24 000 000 (asm 0x10009694, line 26370; sub_10007B3C sets the >20 MHz HF bit) | LIVE | X1 XRCGB24M000F0L00R0 24 MHz, C20 / C21 18 pF | AGREE | `XTAL1` / `XTAL2` | - |
| A1-A3, B3 | ADC0_x | ADC never used | - | GND | AGREE | `GND` | - |
| A4, A5, B5, C5 | WAKEUP0, RTCX1, RTCX2, VBAT | RTC / wake never used (CREG0 writes touch only bits 5 and 8-11) | - | GND, GND, open, open | AGREE | - | - |
| C6, C10 | P2_8 (BOOT2), P2_7 (ISP) | never touched | - | VDD | AGREE | `VDD` | section 1.2 |

Open on B and untouched by this firmware (nothing to compare): A9, B4, B9, C3, E9, E10, F6, F7, G2, G7, G9, G10, H7,
H8, H9, J7, J8, J9, J10, K8, K9, K10 (the XR image has no SGPIO and no UART code).

## 10. Devices the firmware talks to vs the parts

| Device | Firmware | B's part | Verdict |
|---|---|---|---|
| SPIFI flash U5 | SPIFI device table in both the bootloader and the application contains `S25FL032P` (JEDEC 01 02 15; strings and id found in both images, e.g. firmware offset 0xA49C); data used up to the calibration block 0x142E0000 + 64 KiB (< 4 MiB) | Spansion S25FL032P ("FL032PIF"), 32 Mbit | AGREE |
| MFi coprocessor U6 | I2C0, 7-bit address **0x11** (RST high at reset), 400 kHz, registers 0x00 (8 bytes) and 0x30 (2 bytes) | MFI337S3959 (CP 2.0C), RST on P0_1 (pulled high by the LPC) | AGREE (address); reset ball see section 6 |
| Crystal | 24 MHz | X1 24 MHz | AGREE |
| Sensor die U3 | no id read; SSP0 slave 14-bit, CPOL 0 / CPHA 1; MCLK = CLKOUT from PLL0AUDIO | 18-land die, part unknown | nothing to compare beyond section 3 |
| Buck U4 | MODE on P1_12 | TPS62590 MODE = K7 | AGREE |

## 11. Naming proposals (rename nothing; one shared name per function)

| Ball(s) | PCB name (nets.yaml) | Firmware name(s) | Proposed shared name | Why |
|---|---|---|---|---|
| K7 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` (`gpio.c:245`), "MODE pin of the TPS62590" | `BUCK_MODE` | the firmware name carries the legacy ball (P1_10); suggest `buck_mode_set` on the firmware side |
| F5 (+ K4) | `/Camera/CAM_ARESET_N` | `gpio_display_enable_set(enable)` ("display enable, active-low", `gpio.c:286`); K4 "SCT capture input CTIN_5" | `CAM_ARESET_N` | the behaviour is a sensor reset (low except while streaming); suggest `sensor_reset_set(assert)` on the firmware side |
| B10 + H1 | `Net-(U2G-P1_0)` today (naming_nets.md: `P2_9_P1_0`) | SCT CTOUT_3 -> SSP0_SSEL ("capture-timing pins", `capture_engine_target.c:13-17`) | `SSP0_SSEL` (or keep `P2_9_P1_0` by rule R7) | on B the loop is the SCT-made slave select, not a strap; the user decides whether the family name changes |
| A10 + J2 + J4 | `/Camera/CAM_SCT_NSS` | CTIN_4 (SCT input), bootloader GPIO1[13] "CS" | `CAM_SCT_NSS` | name fits ("the select the SCT uses"); direction is Q2 |
| K2 / K1 / A8 + J1 | `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` | SSP0_MISO / SSP0_MOSI / SSP0_SCK | keep | same function, SPI names with the die as master |
| K3 | `CAM_MCLK` | CLKOUT / `clk_setup_sgpio_48mhz` | `CAM_MCLK` | firmware function name is a legacy SGPIO name |
| G1 | `CP_RST` | (none: the firmware's MFi reset is `sensor_reset_pulse` on P1_7) | `CP_RST` | suggest `mfi_reset_pulse` on the firmware side |
| D8 / D9, H10 / D10 | `FLAG+` / `FLAG-`, `P1_17` / `P2_5` | `sensor_gpio_control` pairs "high" / "low" (`gpio.c:414`) | keep | suggest `shutter_drive` on the firmware side |

Also for the schematic owners (not a net name): `Sensor_Die_18L.yaml` pin types of lands 8-11 (section 3).

## Where I am

All sections written (0, 1, 3-11) and the Summary. Done; open leads only in the questions Q1-Q5. Scratch scripts: `work/fw_pins/fwB/scan_asm.py`, `scan_bin.py` (read-only scans of the asm / binaries).

## Erratum (round 2, 2026-12-10)

Line 175 cites `s-f/targets/compact_8hz_4_8_1_20/src/xflash.c` as a sibling's sensor-flash master set-up. Round 2
(`fw_pins_r2_compact_48x.md`) found that code is in none of the 4.8.1.7 / 4.8.1.9 / 4.8.1.20 images (a source file
present in the target folder, not linked into the image); the citation does not change this report's verdicts.
