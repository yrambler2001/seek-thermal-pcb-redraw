# Firmware vs PCB pin check: Compact 1.3.0.0 (agent fw13, 2026-12-10)

Scope: the firmware target `s-f/targets/compact_8hz_1_3_0_0` ("Seek Compact (32K, PIR206) firmware 1.3.0.0, October
2014", byte-exact compiled C) and its bootloader `s-f/targets/compact_8hz_1_3_0_0_bootloader`. First: which of our
boards (B, A + S206_full / S206_half, C, D) it runs on; then the full pin check against that board.
Brief: `pcb_faithful/work/fw_pins/BRIEF.md`. Read-only on both repositories.

## Summary

**1.3.0.0 runs on board B, with B's own 18-land 206 die, and on no other board.** It has **no board-model detection
at all** (no P6_x read; the codes 297 / 368 / 603 / 714 occur nowhere in the image; the 0x170 / 0x25B / 0x2CA comment
in `src/app_init.c:145-147` belongs to the sibling revisions): it is hard-wired, and every hard-wired pin is B's
copper: sensor reset on P2_2 (F5 = CAM_ARESET_N), **MFi reset on P0_1 (G1 = B's CP_RST)**, buck MODE on P1_12 (K7),
SSP0-slave + SCT capture through the B10-H1 loop, 24 MHz crystal, MFi chip at 0x11. A (+ S206 boards) shares the
capture scheme but has its reset on J5, MODE on H6, FRAME on K7, a data line on G1 and no MFi chip; C lacks the
B10-H1 loop / A8 / A10; D is a 304 (SGPIO) system. The model straps arrived in 1.3.0.8 (P6_9 -> variant 1 = B /
variant 2 = A's wiring), which also moved the MFi reset to P1_7.

Counts (one primary verdict per ball): **AGREE 36**, **NAME 5** (F5, G1, K7, B10, H1), **CONFLICT 5** (K6 on copper;
A10 direction; K2 / K1 / A8 die-symbol pin types), **CODE-ONLY 2** (G6, H4), **PCB-ONLY 12** (USB0_ID, USB0_RREF, 4
USB0 analogue balls, 6 debug balls), CONST-ONLY 4 (P4_7, PF_0, CLK1, CLK3: not bonded), OTHER-MODEL 0, UNREACHED 0.

Conflicts:
1. **K6 CLK2**: app_init sets SFSCLK2 = 0x19 = CLKOUT and never changes it; K6 is tied to GND on B: the 60 MHz MCLK is
   driven into the tie while streaming (as 4.8.2.1, fwB 1).
2. **A10 / land 8 (CAM_SCT_NSS) direction**: the firmware only reads it (CTIN_4: a line sync from the die), the die
   symbol / connector table make it a processor output. Documentation only; the bootloader drive LOW of 4.8.2.1 does
   **not** exist in 1.3.0.0.
3. **K2 / K1 / A8**: the LPC is the SSP0 slave (die drives SCLK land 11 and MOSI land 10, LPC drives MISO land 9);
   `Sensor_Die_18L.yaml` has the opposite pin types (fwB 4, rv3 item 5).

Resolved under this firmware: **fwB's conflict 3 (MFi reset on G4 while B wires G1) does not apply**: 1.3.0.0 pulses
P0_1 = G1, B's U6.RST, and leaves it on the pull-up between pulses (address 0x11 as used).

Firmware-side finding (not a copper conflict): the capture-pin release code clears GPIO direction bits by **port pin
number** instead of GPIO number (section 3.3). The only bonded pin it really hits as an output is **K7 (BUCK_MODE)**:
every capture stop / sensor restart turns the MODE output into an input, so U4 falls from forced PWM (power mode 6,
streaming) to R1's pull-down (auto PFM / PWM) until the next power-mode change (section 8).

Strap result: no model straps read; revision (GetFirmwareInfo case 16 only) P1_7 / P1_8 / P1_9 open = 1, P1_10 GND = 0
-> **7** (as 4.8.2.1; silk "Rev 2"). Boot: P2_9 = P2_8 = HIGH is no Table 5 mode -> OTP BOOT_SRC = SPIFI, which is
what the XIP bootloader assumes. No sensor detection.

Questions for the user:
- **Q1** Is 1.3.0.0 known to be B's (PN 297) shipping firmware, i.e. the first Compact firmware before the board
  straps existed? Everything in the image says so; nothing on our side changes either way.
- **Q2** K7 release slip: note it only (the original firmware's behaviour; copper unchanged)?
- Unchanged from fwB / rv3 (not repeated as new questions): K6 tie (fwB Q4), land 8 / die symbol pin types (fwB Q2,
  rv3 Q3), revision 7 vs "Rev 2" (fwB Q1), B10 + H1 name (fwB Q5).

## Progress

| # | Section | Status |
|---|---|---|
| 0 | Method: image layout, where pins are touched | done |
| 1 | Which board: model detection, B / A / C / D | done |
| 2 | Straps: model / revision, boot pins, sensor detection | done |
| 3 | Sensor interface (MCLK, SSP0 / SGPIO, SCT, reset, select A10) | done |
| 4 | SPIFI flash | done |
| 5 | USB0 | done |
| 6 | I2C0 / MFi (reset P1_7 vs P0_1) | done |
| 7 | Shutter | done |
| 8 | Buck MODE, other GPIO | done |
| 9 | Remaining balls (CLK2 K6, debug, clocks, open) | done |
| 10 | Devices (flash id, I2C address, crystal) | done |
| 11 | 1.3.0.0 vs 4.8.2.1 pin-use differences | done |
| 12 | Naming proposals | done |
| - | Summary | done |

## 0. Method

- **The truth**: `s-f/targets/compact_8hz_1_3_0_0/base/compact_8hz_1_3_0_0/firmware_to_be_reconstructed.bin` (47,768 B,
  sha256 862717a8...). It is a segmented image (`s-f/targets/compact_8hz_1_3_0_0/onboarding/image_layout.json`): the
  code is copied from flash offset 0x2C0 to SRAM **0x10080628** (0x9514 B) and runs there; data go to 0x10000000 /
  0x10000240. The IDA listing `.../firmware_to_be_reconstructed.asm` shows the code at its stored address (runtime =
  stored + 0x80368), and IDA left 61 functions as raw `DCB` bytes (among them app_init's neighbours and
  cmd_GetFirmwareInfo). So I disassembled the whole payload myself with capstone 5.0.7, function by function at the
  runtime addresses of `s-f/targets/compact_8hz_1_3_0_0/layout/functions.csv` (all 307 functions, IDA's and the
  undelimited ones), with a small register tracker that resolves every load / store into SCU, GPIO, GIMA, PINT,
  SGPIO, SSP, SCT, CGU, CREG, I2C0, USB0, GPDMA and every BL with known r0-r3 (scratch `work/fw_pins/fw13/track13.py`,
  output `app_dis.txt` / `app_track.txt`). Addresses below are **runtime** addresses (IDA's = minus 0x80368).
- Cross-checks that nothing is missed: a byte scan of the payload for every literal word in the peripheral windows
  (`fw13/litscan.py`): 14 SCU, 12 GPIO, 1 GIMA, 0 PINT, 0 SGPIO literals, every one used by a function listed below;
  and a scan for every `STR.W/LDR.W [Rn,#imm12]` with an SCU pin offset (rv1's `scan.py`): no store outside the
  functions below. Pin code exists only in: gpio_p1_10_set 0x10080FFC, sensor_reset_pulse 0x10081FD8, i2c_dev_init
  0x10082024, i2c_shutdown 0x100820AC, cmd_GetFirmwareInfo 0x10083684 (case 16), sensor_gpio_control 0x10084D90,
  spifi_bringup 0x10084EA8, display_enable_set 0x100850B4, capture_start / capture_stop 0x100850D8 / 0x100850F8,
  clkout_pin_enable 0x100851DC, sct_capture_pins_init 0x1008527C, sct_capture_pins_release 0x100852BC,
  capture_pins_release_all 0x10085674, capture_link_stop 0x10085744, capture_link_start 0x100859E0, app_init
  0x1008718C (+ Chip_GPIO_WriteDirBit 0x100897A4, called only by app_init). **No SGPIO code, no PIN_INT, no UART.**
- The C (`src/app_init.c:1196-1305`, `src/periph_init.c`, `src/rpc_cmds.c:2301-2483`, `src/i2c.c`, `src/gpio.c`) is
  byte-exact (README: 260 PASS + 47 LIBRARY, 0 TRANSCRIBED) and was used for names; every fact below is from the
  bytes. Caution: `src/app_init.c` and `src/periph_init.c` also carry comments and prototypes of the sibling
  revisions (the board-model codes 0x170 / 0x25B / 0x2CA in the comment at `src/app_init.c:145-147`,
  `board_variant_detect`, `peripherals_init`); those are **not in this image** (section 1.1).
- Bootloader: `.../bootloader_to_be_reconstructed.bin` (64 KiB, identical to block 0 of the bench unit's 4 MiB flash
  dump `firmware_to_be_reconstructed_full_flash.bin`, which also holds this application at 0x50000 and 0x70000),
  XIP at 0x14000000; target `s-f/targets/compact_8hz_1_3_0_0_bootloader` ("NOT YET RECONSTRUCTED", layout only).
  Swept the same way (`fw13/boot_dis.txt`, `boot_track.txt`): one SCU literal (0x140006D8, in Chip_SCU_PinMuxSet),
  no GPIO literal; its only pin writes are the SPIFI pins (section 4).
- SCU value decode (as fwB): bits 2:0 FUNC, 3 EPD (pull-down on), 4 EPUN (1 = pull-up off), 5 EHS, 6 EZI (input
  buffer on), 7 ZIF; EHD bits 9:8 on the high-drive pins. GPIO: byte pins B[] at 0x400F4000 + 32*port + pin, DIR[port]
  at 0x400F6000 + 4*port.

## 1. Which board does 1.3.0.0 run on? **B** (with its own 18-land 206 die)

### 1.1 There is no board-model detection in this image

- app_init (0x1008718C-0x10087426, `src/app_init.c:1196-1305`) has **no strap read and no model switch**: its pin
  writes are P2_2 (= GPIO5[2] output), P1_3 / P1_4 / P1_5, P3_2, P4_7, PF_0, PF_4, CLK0-3 (sections 3, 9), nothing on
  port 6. The constants 0x129 / 0x170 / 0x25B / 0x2CA (297 / 368 / 603 / 714) occur nowhere in the payload (searched
  as immediates and literal words), and no code reads P6_x (no SFSP6_x store, no GPIO3 read).
- The only "board" read is the 4-bit revision of cmd_GetFirmwareInfo case 16 (section 2.1), on host request only.
- So 1.3.0.0 is **hard-wired for one board**. The model straps came later: the sibling `compact_8hz_1_3_0_8`
  (same tracker run, `fw13/a1308_track.txt`) adds `board_variant_detect` (0x10085048: P6_9 with pull-up -> variant 1
  = the P2_2 sensor reset, revision from P1_7-P1_10; P6_9 low -> variant 2 = the P1_9 reset + P2_10 high, revision
  from P6_11 / P6_1, i.e. board A's wiring) and moves the MFi reset to P1_7. 4.8.2.1 (fwB) then names the variants
  297 / 603.

### 1.2 The pins that decide it

| Function in 1.3.0.0 | Ball | B | A (+ S206_full / S206_half) | C | D (+ S304_full_27) |
|---|---|---|---|---|---|
| sensor reset out, GPIO5[2] (P2_2) | F5 | **CAM_ARESET_N** -> die land 7 | Net-(U2E-P2_2) -> L5.3 (a 304-bus data line); A's ARESET_N is J5 + K4 | L5.6 (sensor data line); reset on J5 | L5.7 (data line); reset on J5 |
| reset read-back CTIN_5 (P1_6) | K4 | CAM_ARESET_N | ARESET_N | CAM_ARESET_N | ARESET_N |
| MFi reset out, GPIO0[1] (P0_1) | G1 | **CP_RST** -> U6.7 | L2.7 (data line), no MFi chip | L2.7 (data line); CP_RST on G4 | L2.7 (data line); U6 has no reset |
| buck MODE out, GPIO1[5] (P1_12) | K7 | **BUCK_MODE** -> U4.2 | FRAME (J3.19 + J4 + J7); MODE on H6 | CAM_FRAME; MODE on H6 | FRAME; MODE on H6 |
| SCT CTOUT_3 -> SSP0_SSEL loop | B10 + H1 | joined | joined | **both open** | joined |
| SSP0_SCK in / CTIN_4 | A8 / A10 | die lands 11 / 8 | J3.20 / J3.16 | **open** | J3.20 / J3.16 |
| I2C0 to an MFi chip at 0x11 | D6 / E6 | U6 MFI337S3959 | **not connected** | U6 MFI337S3959 | U6 MFI343S00176 |
| capture | - | SSP0 slave + SCT (no SGPIO) | needs SGPIO for 304 boards | needs SGPIO | needs SGPIO |

- **B fits every pin**: the 206 die on the board (SENSORS.md: "206 is B"; the image calls itself "Seek Thermal
  PIR206 Firmware", log string at 0x10001942), CAM_ARESET_N on F5 + K4, MFi RST on G1, MODE on K7, the B10-H1 loop,
  24 MHz crystal, I2C MFi chip. The image is dated Oct 21 2014, three weeks after B's silk "30 Sept 2014".
- **A does not fit**, although A + S206_full / S206_half uses the same SSP0-slave + SCT capture (fwA1: mosaic_8hz):
  1.3.0.0 would drive the sensor reset into F5 (on A an L5 line) and never touch A's real reset J5, so ARESET_N would
  stay high on its pull-ups, CTIN_5 would never rise and the SCT would never start a frame; it would drive MODE into
  A's FRAME net (K7) and leave A's MODE (H6) on R1; it would pulse G1 (an L2 data line) and look for an MFi chip A
  does not have.
- **C does not fit**: B10 / H1 / A8 / A10 are open on C (no SCT select loop, no SSP0 clock), its sensor is the 23-land
  320 die on an SGPIO bus (no SGPIO code here), MODE is on H6, CP_RST on G4.
- **D does not fit**: its sensor board S304_full_27 is a 304 (SGPIO) sensor, MODE on H6 (K7 = FRAME), reset on J5, G1
  a data line, and its MFi chip has no reset.

### 1.3 Result

1.3.0.0 runs on **B alone, with B's own 18-land 206 die**. Every pin row below is checked against B
(`pcb_faithful/B/decisions/nets.yaml`, parts in `B/decisions/parts/*.yaml`); all firmware uses are LIVE on B unless
marked (there are no OTHER-MODEL branches in this image).

## 2. Straps

### 2.1 Board model / revision

| Strap | Ball | Firmware (cmd_GetFirmwareInfo case 16, 0x10083996-0x10083A0A; `src/rpc_cmds.c:2452-2471`) | B's PCB | B reads |
|---|---|---|---|---|
| P1_7 = GPIO1[0] | G4 | SFS 0x40 (input + pull-up), DIR1 bit 0 cleared, bit 0 of the value | no net | 1 |
| P1_8 = GPIO1[1] | H5 | idem, bit 1 | no net | 1 |
| P1_9 = GPIO1[2] | J5 | idem, bit 2 | no net | 1 |
| P1_10 = GPIO1[3] | H6 | idem, bit 3 | **GND** (direct) | 0 |
| P6_x (model) | F9 / F8 / ... | **not read** (section 1.1) | open on B | - |

- Only on host request (GetFirmwareInfo with info index 16); the 2-byte value is returned and nothing branches on it.
  B gives **0b0111 = 7**, as under 4.8.2.1 (fwB Q1: not the silk's "Rev 2").
- Unlike 4.8.2.1, case 16 does **not park** the four balls afterwards: they stay at 0x40 (pull-up on) until reset. On
  B that leaves H6's internal pull-up (~50 kOhm) on the GND tie, a few tens of uA from the first case-16 request on.
  Not a conflict (a strap read is meant to do this), a note only.
- Verdict: AGREE (straps read as designed; the revision value is a reporting question, fwB Q1).

### 2.2 Boot pins (datasheet Table 5) and boot source

B's boot pins (fwB 1.2, rv3 item 6): P2_9 (B10) joined only to P1_0 (H1), both on reset pull-ups -> HIGH; P2_8 (C6)
VDD; P1_2 (K1) die land 10; P1_1 (K2) die land 9 (reset pull-up); P2_7 (C10) VDD. P2_9 = P2_8 = HIGH is no Table 5
mode, so B boots from OTP BOOT_SRC. The 1.3.0.0 bootloader is a SPIFI XIP image (vectors at 0x14000000, reset
0x14000269), re-programs the SPIFI pins (section 4), loads the application from the SPIFI flash (slots at flash
0x50000 / 0x70000 in the bench dump) and reads no boot pin and no OTP word (its only CREG access is the chip-id read
0x4004312C in the clock code). The application runs from SRAM with its calibration in SPIFI XIP (0x14130000-0x14210000).
**AGREE** (as fwB: B boots from OTP = SPIFI).

### 2.3 Sensor / module detection

None. No sensor-id read (SSP0 is slave receive / transmit DMA only), no sensor-board detection. The only probe is the
MFi chip (section 6), which selects the USB personality (0xF1 "Target Platform: Guessing IOS" -> 0xF0 "iAP IC not
responding.  Guessing Windows." if the chip does not answer, i2c_dev_init 0x1008205E-0x10082070). One check of the unit itself: app_init returns FSM state 1 only when the 12-byte
chip id in flash at 0x14020004 equals the run-time copy at 0x10001F20 (else state 4 = settings_load_or_default); that
is data, not a pin.

## 3. Sensor interface (die U3, 18 lands)

### 3.1 What 1.3.0.0 builds (all LIVE on B; the same scheme as 4.8.2.1, fwB section 3)

- **Boot** (app_init): P2_2 = 0x04 (FUNC4 GPIO5[2], pull-up, no input buffer) at 0x100871E4, DIR5 bit 2 set
  (Chip_GPIO_WriteDirBit(GPIO, 5, 2, 1), 0x100871EA), display_enable_set(1) writes B[0xA2] = GPIO5[2] = !1 = **LOW**
  (0x100850BE): the die is held in reset. clkout_enable (BASE_OUT_CLK from IRC, powered down). SFSCLK0..3 = 0x19
  (0x10087398-0x100873A4). Then capture_link_pins_init (0x100850C8): clkout_pin_enable (SFSCLK0 = **0xF1**, BASE_OUT
  IRC + PD) and capture_pins_release_all (P1_1, P1_2, P1_0, P3_0, P1_3 = 0x50) + sct_capture_pins_release (P2_13,
  P1_6, P2_9, P1_4, P1_5 = 0x50, P2_2 = 0x54: FUNC4 kept, input buffer on, no pull; GPIO5[2] stays an output, see
  3.3).
- **capture_start** (0x100850D8; `src/periph_init.c:533-539`), from streaming_start / stream_session_restart:
  capture_link_start (0x100859E0, `src/periph_init.c:1037-1072`) = SSP0 pins as GPIO inputs with pull-up (0x40),
  sct_capture_start (SCT + sct_capture_pins_init: P2_13 = 0x41 CTIN_4, P1_6 = 0x59 CTIN_5, P2_9 = 0x11 CTOUT_3, GIMA
  CTIN_4_IN = CTIN_5_IN = 4), SSP0 clock / reset, BASE_SSP0 from PLL1, **SSP0 slave** (`CR1 |= 4` at 0x10085A5C,
  `CR0 = ..|0x8D` = 14-bit SPI, CPOL 0, CPHA 1, `CR1 &= 7` = SOD 0, DMA, `CR1 |= 2`), GPDMA ch0 memory -> SSP0 DR
  (CONFIG 0xCA80, 0x1008565E: the per-line transmit table, 156 x (105 + 103) halfwords + header, out of MISO) and
  ch1 SSP0 DR -> memory (CONFIG 0xD012, 0x1008560C: the pixel lines), then the pins: **P1_1 = 0x05** (SSP0_MISO, no
  input buffer = output), **P1_2 = 0x45** (SSP0_MOSI in), **P1_0 = 0x45** (SSP0_SSEL in), **P3_0 = 0x44** (SSP0_SCK
  in, pull-up). Then clkout_pll0audio_start (PLL0AUDIO from the 24 MHz crystal, M 10 / N 1 / P 4, setup.freq =
  60,000,000; BASE_OUT_CLK from PLL0AUDIO, PD 0 = **MCLK on**), then GPIO5[2] = **1** (0x100850EA): reset released.
- **SCT** (sct_capture_events_init 0x10085364, decoded from the EVn_CTRL words): ev0 = CTIN_5 (P1_6, the reset line)
  rising, state 0 -> 3, sets OUT3; ev3 = match0 (20) in state 3 -> 2, clears OUT3 (select); ev2 = **CTIN_4 (P2_13,
  land 8) rising** in state 2 -> 1, sets OUT3; ev1 = match1 (58) in state 1 -> 2, clears OUT3; ev4 = CTIN_5 low, any
  state -> 0, sets OUT3. OUT3 = CTOUT_3 on P2_9, looped on copper to P1_0 = SSP0_SSEL. Identical to 4.8.2.1.
- **capture_stop** (0x100850F8): GPDMA IRQ masked, GPIO5[2] = **0** (reset), clkout_enable (MCLK off, PLL0AUDIO
  off), capture_link_stop (DMA halt, P1_1 / P1_2 / P1_0 / P3_0 = 0x50, SSP0 clock off, SCT de-init,
  sct_capture_pins_release).
- **Bootloader: touches none of these pins** (section 0). So 4.8.2.1's bootloader drive of A10 LOW (fwB conflict 2,
  rv1 item 2) does not exist under 1.3.0.0.

### 3.2 Ball by ball

PCB: `pcb_faithful/B/decisions/nets.yaml` (no series part or pull resistor on any camera line). Die symbol:
`pcb_faithful/schematic_common/symbols/Sensor_Die_18L.yaml`.

| Ball | Port / GPIO | Firmware: SCU + mode, role, direction, names | Status | PCB net, other end | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K3 | CLK0 | 0x19 at boot, then 0xF1 = FUNC1 CLKOUT, fast; BASE_OUT from PLL0AUDIO (60 MHz) only while streaming; `clkout_pin_enable` / `clkout_pll0audio_start` (`src/periph_init.c:120-132, 278-302`) | LIVE | /Camera/CAM_MCLK -> U3.12 (MCLK) | AGREE | `CAM_MCLK` | as 4.8.2.1 |
| F5 | P2_2 / GPIO5[2] | 0x04 (FUNC4, pull-up, no input buffer) out; LOW at boot and on stop, HIGH while streaming; idle SFS 0x54 (still FUNC4, DIR5 stays set); `display_enable_set` (`src/periph_init.c:521-524`, "drive the P5_2 enable line", argument 1 = LOW) | LIVE (no model test) | /Camera/CAM_ARESET_N -> U3.7 (ARESET_N) + K4 | NAME | `CAM_ARESET_N` | the code's "display enable" is the active-low sensor reset (the comment's "P5_2" is the GPIO5[2] byte, ball P2_2) |
| K4 | P1_6 / GPIO1[9] | streaming 0x59 = FUNC1 CTIN_5, in, pull-down; idle 0x50 GPIO in; SCT ev0 (rising = start) / ev4 (low = idle) | LIVE | CAM_ARESET_N (with F5) | AGREE | `CAM_ARESET_N` | reads back F5's reset line |
| A10 | P2_13 / GPIO1[13] | streaming 0x41 = FUNC1 **CTIN_4, in**, pull-up; idle 0x50 in; SCT ev2 on its rising edge. Never an output (GPIO1[13] DIR never set; the bootloader does not touch it) | LIVE | /Camera/CAM_SCT_NSS -> U3.8 (`nSS`, type input) + J2 + J4 | **CONFLICT (direction, documentation)** | `CAM_SCT_NSS` | as fwB conflict 2 without its bootloader part: the firmware only READS land 8 (a die output: a line sync that re-arms the select), the die symbol types it `input` and the user's connector table says processor "Out". Copper fine; fwB Q2 / rv3 Q3 |
| J2 | P1_4 / GPIO0[11] | boot 0x10 + GPIO0[11] input; idle 0x50; never read | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | - |
| J4 | P1_5 / GPIO1[8] | boot 0x10 + GPIO1[8] input; idle 0x50; never read | LIVE (parked) | CAM_SCT_NSS | AGREE (passive) | `CAM_SCT_NSS` | - |
| K2 | P1_1 / GPIO0[8] (BOOT0) | streaming 0x05 = FUNC5 **SSP0_MISO, out** (slave, SOD 0, TX DMA); before 0x40 in + pull-up; idle 0x50 in | LIVE | /Camera/CAM_MISO -> U3.9 (`MISO`, type tri_state) | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_MISO` | land 9 is a die input; symbol `tri_state` backwards (fwB conflict 4, rv3 item 5) |
| K1 | P1_2 / GPIO0[9] (BOOT1) | streaming 0x45 = FUNC5 **SSP0_MOSI, in** (pixel data); idle 0x40 / 0x50 in | LIVE | /Camera/CAM_MOSI -> U3.10 (`MOSI`, type input) | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_MOSI` | land 10 is a die output; symbol `input` |
| A8 | P3_0 | streaming 0x44 = FUNC4 **SSP0_SCK, in**, pull-up; idle 0x40 / 0x50 | LIVE | /Camera/CAM_SCLK -> U3.11 (`SCLK`, type input) + J1 | NAME AGREE / **CONFLICT (symbol pin type)** | `CAM_SCLK` | land 11 is a die output (the die clocks the LPC) |
| J1 | P1_3 / GPIO0[10] | boot 0x10 + GPIO0[10] input; idle 0x50; never read | LIVE (parked) | CAM_SCLK | AGREE (passive) | `CAM_SCLK` | - |
| B10 | P2_9 / GPIO1[10] (BOOT3) | streaming 0x11 = FUNC1 **CTOUT_3, out**; idle 0x50 in | LIVE | Net-(U2G-P1_0) = B10 + H1 only | NAME | `SSP0_SSEL` (or keep `P2_9_P1_0`, rule R7) | as fwB: the loop is the SCT-made slave select |
| H1 | P1_0 / GPIO0[4] | streaming 0x45 = FUNC5 **SSP0_SSEL, in**; idle 0x40 / 0x50 in | LIVE | Net-(U2G-P1_0) | NAME | as B10 | - |

### 3.3 A firmware slip with one effect on B: GPIO direction bits indexed by port pin

Every DIR write in capture_pins_release_all, capture_link_start / _stop, sct_capture_pins_init / _release (and
cmd_GetFirmwareInfo case 16) uses the **SCU port / pin number as if it were the GPIO port / bit**: "P2_13" clears or
sets DIR2 bit 13, "P1_6" DIR1 bit 6, "P2_9" DIR2 bit 9, "P2_2" DIR2 bit 2, "P1_4" / "P1_5" DIR1 bits 4 / 5, "P1_0" /
"P1_1" / "P1_2" / "P1_3" DIR1 bits 0-3, "P3_0" DIR3 bit 0 (the real GPIOs are GPIO1[13], GPIO1[9], GPIO1[10],
GPIO5[2], GPIO0[11], GPIO1[8], GPIO0[4] / [8] / [9] / [10], none). Only app_init's four Chip_GPIO_WriteDirBit calls
use the right numbers. The bits really hit (datasheet Table 3, TFBGA100):

| DIR bit hit | Pin it really is | Ball | B | Effect on B |
|---|---|---|---|---|
| DIR2 bits 2 / 9 / 13 (set 9 / 13 while streaming) | P4_2 / P5_0 / P5_4 | not bonded on TFBGA100 | - | none |
| DIR1 bit 4, bit 6 (cleared) | P1_11 / P1_13 | J7 / H8 | open | none (never outputs) |
| DIR1 bits 0-3 (cleared) | P1_7 / P1_8 / P1_9 / P1_10 | G4 / H5 / J5 / H6 | open / open / open / GND | none (never outputs in 1.3.0.0) |
| DIR3 bit 0 (cleared) | P6_1 | G5 | open | none |
| **DIR1 bit 5 (cleared, "P1_5")** | **P1_12 = BUCK_MODE output** | **K7** | **U4.2 MODE, R1 237k to GND** | see section 8: every capture stop (and app_init) releases the MODE output to R1's pull-down |

Since the right DIR bits are never set (the pins come out of reset as inputs), the camera pins themselves behave as
intended; and GPIO5[2] (F5) stays an output while "released" (its DIR5 bit is never cleared), which is what keeps
CAM_ARESET_N driven LOW between streams. The SFS values are written to the right registers. Firmware-side note only,
except K7.

## 4. SPIFI flash (U5)

Both images program the pins. Bootloader spifi_bringup (0x1400071C, through Chip_SCU_PinMux 0x140006DC): P3_4 = 0xF3
then 0xD3, P3_5 / P3_6 / P3_7 = 0xD3, P3_8 = 0x13; **P3_3 (SCK) is not written** (left as the boot ROM set it for
the SPIFI boot). Application spifi_bringup (0x10084EA8, called twice by app_init): P3_3-P3_8 = 0xF3, then P3_4-P3_7 =
0xD3, P3_8 = 0x13, then the NXP SPIFI library's spifi_init (pins untouched there). All LIVE.

| Ball | Port | Firmware (final value) | PCB | Verdict | Shared name |
|---|---|---|---|---|---|
| A7 | P3_3 | 0xF3 = FUNC3 SPIFI_SCK, fast slew, input buffer, no pull (app); boot ROM's setting in the bootloader | /MCU/SPIFI_SCK -> U5.6 SCK | AGREE | `SPIFI_SCK` |
| B8 | P3_4 | 0xD3 = FUNC3 SPIFI_SIO3, input buffer, no pull | /MCU/SPIFI_SIO3 -> U5.7 HOLD#/IO3 | AGREE | `SPIFI_SIO3` |
| B7 | P3_5 | 0xD3 SPIFI_SIO2 | /MCU/SPIFI_SIO2 -> U5.3 W#/ACC/IO2 | AGREE | `SPIFI_SIO2` |
| C7 | P3_6 | 0xD3 SPIFI_MISO (IO1) | /MCU/SPIFI_MISO -> U5.2 SO/IO1 | AGREE | `SPIFI_MISO` |
| D7 | P3_7 | 0xD3 SPIFI_MOSI (IO0) | /MCU/SPIFI_MOSI -> U5.5 SI/IO0 | AGREE | `SPIFI_MOSI` |
| E7 | P3_8 | 0x13 = FUNC3 SPIFI_CS, no pull, no input buffer | /MCU/SPIFI_CS -> U5.1 CS# | AGREE | `SPIFI_CS` |

## 5. USB0

The application's own USB device stack on USB0 (usb_start 0x10083240: USB PLL, BASE_USB0, branch clock, CREG0 bit 5
cleared = USB0 PHY on, 0x10083268). Dedicated pins, no SCU write. One addition to 4.8.2.1: app_init clears **USB0
OTGSC bit 5 (IDPU, the ID-pin pull-up)** at 0x10087374, and nothing reads OTGSC afterwards.

| Ball | Pin | Firmware | Status | PCB | Verdict | Shared name |
|---|---|---|---|---|---|---|
| E1 / E2 | USB0_DP / USB0_DM | device data lines | LIVE | /USB/USB0_DP / _DM -> L3 -> USB_DP_CONN / USB_DM_CONN (J2, J6, J1.9 / J1.10) | AGREE | as PCB |
| E3 | USB0_VBUS | VBUS sense (controller) | LIVE | VBUS (J2.1, J6.1, J1.7, L1, L3.1) | AGREE | `VBUS` |
| F1 | USB0_ID | ID pull-up switched off, ID never read | LIVE (pull-up off) | /USB/USB0_ID -> J2.4, J6.4, L3.4 | PCB-ONLY | `USB0_ID` | 
| F3 | USB0_RREF | hardware | - | R22 12k to GND | PCB-ONLY (hardware) | `USB0_RREF` |
| D1 / D2, D3 / F2 | USB0 analogue supply | hardware | - | USB0_VDDA3V3, USB0_VSSA | PCB-ONLY (hardware) | as PCB |

## 6. I2C0 and the MFi coprocessor (U6): the reset is on **P0_1 = G1**, as B's copper

- i2c_dev_init (0x10082024; `src/i2c.c`): I2C0 branch clock on, **SFSI2C0 = 0x808** (0x10082034; both input
  receivers on, glitch filter on, standard drive), Chip_I2CM_Init, **400 kHz** (0x61A80), then
  sensor_reset_pulse(1) (0x10081FD8): **SFSP0_1 = 0x10** (store `[SCU,#4]` at 0x10081FDE: FUNC0 GPIO0[1], no pull, no
  input buffer), **DIR0 |= 2** (0x10081FF0), **B[1] = GPIO0[1]**: HIGH, 10 ms, LOW, 1 ms, HIGH, 10 ms
  (0x10081FF4-0x10082012). Then reads 8 bytes from register 0x00 and 2 bytes from register 0x30 (i2c_xfer
  0x10081E78). Address: every transfer stores **0x11** as the 7-bit slave address (`movs r3,#0x11; strb r3,[r1]` into
  the I2CM_XFER_T at 0x1000472C: 0x10081E0C, 0x10081E8E, 0x10081EE8, 0x10081F66). A failed first read on platform 0xF1
  -> "iAP IC not responding.  Guessing Windows." and usb_set_state(0xF0).
- i2c_shutdown (0x100820AC): I2C0 de-init, clock off, **SFSP0_1 = 0x00** (FUNC0, **pull-up on**, input buffer off),
  DIR0 bit 1 cleared (0x100820BE-0x100820CA): RST then sits on the internal pull-up.
- Callers: comm_link_fsm 0x10081874 (when a host packet matches the 6-byte iAP header FF 55 02 00 EE 10 at
  0x10000848; a failure there -> app_fatal_halt), comm_fsm_step 0x10081B08, cmd_GetFirmwareInfo case 9 (opens and closes it when idle; reports
  i2c_present = Device ID 0x00020000 and protocol major 2 and a non-zero certificate length, `src/rpc_cmds.c:2386`).
  i2c_shutdown from comm_fsm_step 0x10081CDA and case 9. Not called at boot (app_init only logs "Target Platform:
  Guessing IOS" and sets USB state 0xF1). LIVE on B (an iOS host session).
- P1_7 (G4) is never driven by 1.3.0.0 (only case 16's strap read, input + pull-up).

| Ball | Port | Firmware | Status | PCB (`B/decisions/nets.yaml`) | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| D6 | I2C0_SCL | SFSI2C0 0x808, I2C0 master 400 kHz | LIVE | I2C0_SCL -> U6.6 SCL, R11 2k2 to VDD | AGREE | `I2C0_SCL` | - |
| E6 | I2C0_SDA | as D6 | LIVE | I2C0_SDA -> U6.2 SDA, R10 2k2 to VDD | AGREE | `I2C0_SDA` | - |
| G1 | P0_1 / GPIO0[1] | MFi reset: SFS 0x10, output, high / 1 ms low / high, then 0x00 (pull-up) input on shutdown; code name `sensor_reset_pulse` (0x10081FD8) | LIVE | **CP_RST -> U6.7 RST**, no resistor | **NAME** (function agrees) | `CP_RST` | fwB's conflict 3 (pulse on P1_7 / G4 under 4.8.2.1) **does not exist under 1.3.0.0**: this firmware pulses exactly B's RST ball. Between pulses RST is held by P0_1's reset / shutdown pull-up (high), which is the RST level for address 0x11 (`s-f/docs/MFI_I2C_BRINGUP.md` 9.3) |
| G4 | P1_7 / GPIO1[0] | only the revision read (0x40, input + pull-up), never an output | LIVE (strap) | no net | AGREE (strap open = 1) | - | (C's CP_RST ball) |

## 7. Shutter (coil TH1 / TH2)

sensor_gpio_control (0x10084D90-0x10084E88; `src/gpio.c`), from cmd_ToggleShutter, frame_capture_step (two sites),
fsm_enter_mode2_b and fsm_enter_mode3: no action in mode gate 4 or for a selector > 4. Level `p` = 1 when the
shutter polarity word (0x10004450, cmd_SetShutterPolarity) is 0, else 0. Per selector a table byte (0x10004452 +
selector) gives the high pair's drive in bits 5:3 and the low pair's in bits 2:0; drive 4 = that pair's DIR bits
cleared (float). Selector 0 / 1: P2_3 = p, P2_4 = !p, P1_17 = p, P2_5 = !p; selector 2-4: the reverse. So **P2_3 and
P1_17 always carry the same level, P2_4 and P2_5 the other**: the same as 4.8.2.1.

| Ball | Port / GPIO | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| D8 | P2_3 / GPIO5[3] | SFS (drive.high << 8) \| 0x14 (FUNC4, no pull), DIR5 bit 3, B[0xA3]; end A | LIVE | FLAG+ -> TH2.1, C11.2, R8.2 | AGREE | `FLAG+` | direct drive |
| D9 | P2_4 / GPIO5[4] | (drive.high << 8) \| 0x14, DIR5 bit 4, B[0xA4]; end B | LIVE | FLAG- -> TH1.1, C11.1, R9.1 | AGREE | `FLAG-` | direct drive |
| H10 | P1_17 / GPIO0[12] | (drive.low << 8) \| 0x10 (FUNC0), DIR0 bit 12, B[0x0C]; same level as D8 | LIVE | Net-(U2F-P1_17) -> R8 100R -> FLAG+ | AGREE | `P1_17` (naming_nets.md) | through 100 Ohm |
| D10 | P2_5 / GPIO5[5] | (drive.low << 8) \| 0x14, DIR5 bit 5, B[0xA5]; same level as D9 | LIVE | Net-(U2F-P2_5) -> R9 100R -> FLAG- | AGREE | `P2_5` | through 100 Ohm |

## 8. Buck MODE (force PWM) on P1_12 = K7

- gpio_p1_10_set (0x10080FFC; IDA sub_10000C94): **SFSP1_12 = 0x10** (store `[SCU,#0xB0]`), **DIR1 |= 0x20**,
  **B[0x25] = GPIO1[5]** = (argument != 0). Despite the name, the ball is P1_12 = **K7**, as in 4.8.2.1.
- Its only caller is the power-mode switch (IDA sub_10000CC0 at 0x10081028, reached through set_power_mode
  0x10081024): mode 6 (crystal, PLL1 72 MHz; set by fsm_enter_mode3 just before streaming_start) drives MODE
  **HIGH** (forced PWM, 0x10081200-0x10081202); every other mode (1 = boot default, 2-5) drives it **LOW**.
- P1_10 (H6) is never an output in 1.3.0.0 (only case 16's strap read): no drive into B's GND tie (the lead that
  4.18.2.0 drives H6, fwC / rv1 5.4, does not apply).
- **Firmware slip (section 3.3)**: sct_capture_pins_release clears DIR1 bit 5 ("P1_5") at 0x10085310, i.e. it turns
  the MODE output into an input. It runs from app_init (capture_link_pins_init; MODE is LOW then anyway) and from every
  capture_stop (capture_link_stop -> sct_capture_disable): streaming_stop, every stream_session_restart ("sync lost,
  restarting sensor"), the DMA error path (j_capture_stop). capture_start does not re-drive MODE. So after a
  restart in the middle of a stream (power mode 6), U4's MODE falls from forced PWM to R1's pull-down (237k: automatic
  PFM / PWM) for the rest of that session, until the next set_power_mode. Copper and firmware agree on the pin; the
  firmware loses its own drive.

| Ball | Port / GPIO | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K7 | P1_12 / GPIO1[5] | SFS 0x10, output, HIGH in power mode 6, LOW otherwise; released to input by every capture stop (slip above); `gpio_p1_10_set` | LIVE | BUCK_MODE: U4.2 (TPS62590 MODE), R1 237k to GND | NAME | `BUCK_MODE` | function agrees; firmware name says P1_10 (suggest `buck_mode_set`); the release is a firmware-side bug, not a copper conflict (question Q3) |
| H6 | P1_10 / GPIO1[3] | revision bit 3 only (0x40 read, left with the pull-up on) | LIVE (strap) | GND (direct) | AGREE | `GND` | section 2.1 |

## 9. Remaining balls

| Ball | Port / pin | Firmware | Status | PCB | Verdict | Shared name | Note |
|---|---|---|---|---|---|---|---|
| K6 | CLK2 | **SFSCLK2 = 0x19 = FUNC1 CLKOUT**, pull-down, output (app_init 0x100873A0; no later store: imm12 scan) | LIVE | **GND** (direct; rv3 item 1 confirmed on the photos) | **CONFLICT (level)** | `GND` | the same as 4.8.2.1 (fwB conflict 1): CLKOUT = BASE_OUT_CLK = the 60 MHz MCLK while streaming, driven into the GND tie; idle the base clock is powered down. Before app_init (and in the bootloader) K6 is in its reset function. fwB Q4 / rv3 Q1 |
| G6 | P3_2 | 0x1C = FUNC4 GPIO5[9], pull-down, no input buffer (park); the DIR3 bit 2 cleared next to it is GPIO3[2], not GPIO5[9] | LIVE | no net | CODE-ONLY | - | harmless park (as 4.8.2.1) |
| H4 | PF_4 | 0x19 = FUNC1 GP_CLKIN, pull-down, no input buffer (park) | LIVE | no net | CODE-ONLY | - | harmless (as 4.8.2.1) |
| - | P4_7, PF_0, CLK1, CLK3 | 0x19 (park) | CONST-ONLY | not bonded on TFBGA100 | - | - | - |
| J5 | P1_9 / GPIO1[2] | revision bit 2 only | LIVE (strap) | no net | AGREE (open = 1) | - | (A / C / D: ARESET_N; 1.3.0.8's variant 2 drives it) |
| H5 | P1_8 / GPIO1[1] | revision bit 1 only | LIVE (strap) | no net | AGREE (open = 1) | - | - |
| J7, H8, G5 | P1_11, P1_13, P6_1 | only their DIR bits cleared by the slip of 3.3 (they are never outputs) | LIVE (no effect) | no net | - | - | no comparison |
| E8 | P2_10 | not touched (1.3.0.8 variant 2 drives it) | - | no net | - | - | - |
| F8, F9, F6, C9, H7 | P6_9, P6_5, P6_4, P6_11, P6_0 | not touched (no model straps in 1.3.0.0) | - | no net | - | - | the later firmwares read them |
| H2, C4, G3, H3, B6, A6 | TCK, TMS, TDI, TDO, RESET, DBGEN | not touched | - | J1 debug field; R3 10k pull-ups on TCK, TMS, RESET_N, DBGEN; C19 on RESET_N | PCB-ONLY (hardware) | as PCB | - |
| B1 / C1 | XTAL1 / XTAL2 | crystal oscillator, `OscRateIn` = 24,000,000 (0x1000180C; Chip_Clock_EnableCrystal sets the > 20 MHz HF bit, 0x100891FE) | LIVE | X1 XRCGB24M000F0L00R0 24 MHz, C20 / C21 18 pF | AGREE | `XTAL1` / `XTAL2` | - |
| A1-A3, B3 | ADC0_x | ADC never used | - | GND | AGREE | `GND` | - |
| A4, A5, B5, C5 | WAKEUP0, RTCX1, RTCX2, VBAT | RTC de-initialised (Chip_RTC_DeInit), CREG0 \|= 0xC0 (alarm output inactive); no pin use | - | GND, GND, open, open | AGREE | - | - |
| C6, C10 | P2_8 (BOOT2), P2_7 (ISP) | never touched | - | VDD | AGREE | `VDD` | section 2.2 |

Open on B and untouched by 1.3.0.0 (nothing to compare): A9, B4, B9, C3, E9, E10, F7, G2, G7, G9, G10, H9, J8, J9,
J10, K8, K9, K10 (no SGPIO, no UART code).

## 10. Devices the firmware talks to vs the parts

| Device | Firmware | B's part | Verdict |
|---|---|---|---|
| SPIFI flash U5 | NXP SPIFI library (spifi_drv_M4.lib, with the Spansion member `span` / `moreId`; no part names in the image); the bench unit's flash dump is 4 MiB; data used up to the 64 KiB block at 0x14210000 | S25FL032P, 32 Mbit = 4 MiB | AGREE |
| MFi coprocessor U6 | I2C0, address **0x11**, 400 kHz, registers 0x00 (8 B) and 0x30 (2 B); reset on **P0_1** | MFI337S3959 (CP 2.0C), RST = U6.7 on G1 | AGREE (address and reset ball) |
| Crystal | 24 MHz | X1 24 MHz | AGREE |
| Sensor die U3 | "PIR206"; SSP0 slave 14-bit, CPOL 0 / CPHA 1; MCLK = CLKOUT from PLL0AUDIO, 60 MHz; TX chain 156 x (105 data + 103 filler) halfwords, RX in 832-halfword lines (`dma_capture_descriptors_build`, `src/periph_init.c:955-984`) | 18-land die, the 206 (SENSORS.md "206 is B"), part unknown | nothing to compare beyond section 3 |
| Buck U4 | MODE on P1_12 | TPS62590 MODE = K7 | AGREE (slip: section 8) |

## 11. Where 1.3.0.0 differs from 4.8.2.1 (B's later firmware, fwB) in pin use

| Item | 4.8.2.1 (fwB, rv1) | 1.3.0.0 (this report) | Effect on B |
|---|---|---|---|
| Board model | P6_9 read at boot -> 297 / 603 (F8 open -> 297) | **none**: no P6_x read, no model code in the image | 1.3.0.0 is B-only; 1.3.0.8 introduced the variant read (P6_9) |
| Revision P1_7-P1_10 | read once in app_init, then parked (0x10) | read only by GetFirmwareInfo case 16, left at 0x40 (pull-ups on) | same value 7; H6's pull-up stays on the GND tie after a case-16 request |
| **MFi reset** | P1_7 = G4 (open on B): **conflict** (fwB 3) | **P0_1 = G1 = B's CP_RST**: agrees | 1.3.0.0 resets U6 as wired; 4.8.2.1 (and 1.3.0.8) moved it to C's ball |
| MFi init | i2c_init at every boot (app_init) | only when an iOS host talks iAP (comm FSM) or on GetFirmwareInfo case 9 | - |
| Sensor reset P2_2 (F5) | GPIO5[2] output only for model 297 (SFS 0x14) | unconditional (SFS 0x04, pull-up on; idle 0x54) | same function |
| **Bootloader** | board_init_xr: SSP0 pin functions + **GPIO1[13] (A10) driven LOW** for the whole bootloader (fwB 2, rv1 2) | SPIFI pins P3_4-P3_8 only | the land-8 drive is absent under 1.3.0.0 |
| SPIFI pins | set by the bootloader only (P3_3 0xD3, P3_4 0xF3) | bootloader P3_4-P3_8 (not P3_3); the application sets all six (P3_3 0xF3, P3_4-P3_7 0xD3, P3_8 0x13) | slew settings only |
| SSP0 / SCT capture | SSP0 slave 14-bit + SCT CTOUT_3 -> P1_0 loop, CTIN_4 / CTIN_5 | the same (same SFS values while streaming, same SCT events) | same; idle values 0x50 (no pull) where 4.8.2.1 parks 0x40 |
| GPIO DIR bits of the capture pins | correct GPIO numbers (e.g. GPIO1[13] for P2_13) | **port / pin used as GPIO / bit** (section 3.3) | only K7 affected: MODE output released at every capture stop |
| Buck MODE | P1_12 = K7 | P1_12 = K7 (HIGH in power mode 6 only) | same pin |
| CLK2 (K6) | SFSCLK2 = 0x19 CLKOUT | the same | the same conflict |
| USB0 ID | not touched | ID pull-up switched off (OTGSC bit 5) | none (ID not read) |
| Shutter, P3_2 / PF_4 / P4_7 / PF_0 parks, CLK0 / MCLK | - | the same | same |
| Other-model pins | P1_9 / P2_10 (603), GPIO4[15] (368) | none | - |

## 12. Naming proposals (rename nothing; one shared name per function)

| Ball(s) | PCB name (nets.yaml) | Firmware name(s) in 1.3.0.0 | Proposed shared name | Why |
|---|---|---|---|---|
| F5 (+ K4) | `/Camera/CAM_ARESET_N` | `display_enable_set(enable)` ("drive the P5_2 enable line", `src/periph_init.c:511-524`); K4 CTIN_5 | `CAM_ARESET_N` | it is the active-low sensor reset (LOW except while streaming); firmware side: `sensor_reset_set(assert)` |
| G1 | `CP_RST` | `sensor_reset_pulse` (0x10081FD8) | `CP_RST` | it resets the MFi coprocessor, not the sensor; firmware side: `mfi_reset_pulse` |
| K7 | `BUCK_MODE` | `gpio_p1_10_set(force_pwm)` | `BUCK_MODE` | the ball is P1_12; firmware side: `buck_mode_set` |
| B10 + H1 | `Net-(U2G-P1_0)` today (naming_nets.md: `P2_9_P1_0`) | SCT CTOUT_3 -> SSP0_SSEL (`sct_capture_pins_init`, `capture_link_start`) | `SSP0_SSEL` (or keep `P2_9_P1_0` by rule R7) | as fwB Q5 |
| A10 + J2 + J4 | `/Camera/CAM_SCT_NSS` | CTIN_4 (SCT input) | `CAM_SCT_NSS` | name fits; direction is fwB Q2 |
| K2 / K1 / A8 + J1 | `CAM_MISO` / `CAM_MOSI` / `CAM_SCLK` | SSP0_MISO / SSP0_MOSI / SSP0_SCK | keep | SPI names with the die as master |
| K3 | `/Camera/CAM_MCLK` | `clkout_pin_enable` / `clkout_pll0audio_start` | `CAM_MCLK` | - |
| D8 / D9, H10 / D10 | `FLAG+` / `FLAG-`, `P1_17` / `P2_5` | `sensor_gpio_control` pairs | keep | firmware side: `shutter_drive` |

Same proposals as fwB except G1 (now a NAME row: 1.3.0.0 uses the ball as wired).

## Where I am

All sections 0-12 and the Summary written (2026-12-10). Nothing open beyond the questions. Scratch in
`work/fw_pins/fw13/`: `track13.py` (per-function capstone disassembly + register tracker for a relocated image),
`litscan.py` (peripheral literal scan), outputs `app_dis.txt` / `app_track.txt` (1.3.0.0 application),
`boot_dis.txt` / `boot_track.txt` (its bootloader), `a1308_dis.txt` / `a1308_track.txt` (sibling 1.3.0.8, for
section 1.1), `payload.bin` (the relocated payload, for rv1's `scan.py`). compact_ff_16hz_1_3_0_8 was not compared
(no layout files in its target; 1.3.0.8 8 Hz was enough).
