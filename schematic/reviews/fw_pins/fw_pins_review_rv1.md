# Review rv1 of the firmware pin checks for boards B, C, D (2026-12-10)

Reviewer: rv1 (independent). Scope: six claims from `fw_pins_B.md`, `fw_pins_C.md`, `fw_pins_D.md`, verified in the
factory images, not in the agents' text. Read-only on both repositories. Rules: `pcb_faithful/work/fw_pins/BRIEF.md`.

Verdicts: CONFIRMED / WRONG / PARTLY (with what exactly).

## Summary

Counts: CONFIRMED 4 (items 2, 3, 4, 5), PARTLY 2 (items 1, 6), WRONG 0. Everything was checked in the factory images
(IDA listings, plus my own capstone disassembly where IDA left raw bytes, plus a whole-image register-tracking sweep of
the three applications and three bootloaders). No new PCB conflict found.

1. **B, CLK2 (K6): PARTLY.** On B everything fwB says is right: app_init stores SFSCLK2 = 0x19 (FUNC1 CLKOUT) at
   0x1000581A and never changes it. The pin carries BASE_OUT_CLK, the same clock as CAM_MCLK on CLK0. That clock runs
   from PLL0AUDIO only while streaming (sub_10001ED8). It is powered down at boot (0x10005872) and at every
   capture_engine_stop (0x10001FCC). The bootloader never touches SFSCLK. 4.18.2.0 and nano300 never write SFSCLK2
   (only SFSCLK0 = 0xD1), and neither does their bootloader: confirmed. Hence the WRONG part: fwB's "the same tie on
   A / C / D, a family-wide firmware mismatch" (its Q4 "every board") does not hold for C and D. For A, see rv2:
   mosaic_8hz and the compact 4.8.1.x / 4.16.1.7 images do write SFSCLK2.
2. **B, CAM_SCT_NSS: CONFIRMED.** The application only reads land 8 (CTIN_4 or a GPIO input; J2 / J4 stay GPIO
   inputs). board_init_xr (0x14000508) makes GPIO1[13] an output without writing its latch, so the pin is driven LOW.
   The low drive lasts through the bootloader and into the application until app_init 0x10005880. The die is out of
   reset on internal pull-ups until app_init 0x10005788. But it has no MCLK in that window, so a real fight is unproven.
3. **B, MFi: CONFIRMED.** The pulse goes to P1_7 (G4, open on B). P0_1 (G1, CP_RST) is never touched by either image.
   The address is 0x11 at every call site.
4. **B, SPI slave: CONFIRMED.** SSP0 CR1.MS = 1, SOD = 0, CR0 = 0x8D (14-bit, CPHA 1). MISO is the only SSP output.
   TX DMA (M2P, peripheral 10) and RX DMA (P2M, peripheral 9) are both set up. SSEL comes from SCT CTOUT_3 through
   the B10-H1 loop.
5. **Straps: CONFIRMED.** B gives 297 / 7, C gives 714 / 0, D gives 714 / 4. In all three images the revision is only
   reported (GetFirmwareInfo selector 16), except in the unreachable model-368 arm. In 4.8.2.1, H6 is read once with
   the pull-up and never driven; its buck MODE output is K7. 4.18.2.0 drives H6 with no model test, and earlier than
   fwC says: app_init's set_power_mode(1) runs before peripherals_init.
6. **D, MFi presence: PARTLY.** The test needs regs 0x04-0x07 = 00 00 02 00, reg 0x02 = 2 **and** a non-zero
   certificate length. fwD omitted that third condition. Regs 0x00 / 0x01 / 0x03 are not compared. Whether an
   MFI343S00176 passes is not decidable from disk, because no register data for it is on disk. The result is a reported
   byte only: the USB personality depends on the ACK alone.

Questions for the user:
- Q1 (from item 1): should fwB's Q4 be narrowed to B (4.8.2.1) and, if rv2 agrees, to A's mosaic_8hz? On C and D the
  firmware leaves K6 in its reset function.
- Q2 (from item 6): if a D unit is at hand, one GetFirmwareInfo selector-9 read returns the chip's 12 raw info bytes
  (the firmware copies them into the reply), which settles what MFI343S00176 reports.

## Progress

| # | Item | Status |
|---|---|---|
| 0 | Method and short names | done |
| 1 | B: CLK2 (K6, SFSCLK2) clock output: which clock, when, enabled? bootloader; 4.18.2.0 / nano300 never write SFSCLK2 | done |
| 2 | B: CAM_SCT_NSS (A10, land 8) only read by 4.8.2.1; bootloader drives it low with the die out of reset | done |
| 3 | B: MFi reset pulse on P1_7 (G4); P0_1 (G1) never touched; I2C address | done |
| 4 | B: processor is SPI slave towards the die (SSP setup) | done |
| 5 | Strap decoding B / C / D; revision use; H6 read with pull-up in 4.8.2.1; 4.18.2.0 drives H6 on every model | done |
| 6 | D (nano300): MFi presence check at ~0x100035A8; would MFI343S00176 pass | done |
| - | Summary | done |

## 0. Method and short names

- `XRA` / `XRB` = `s-f/targets/compact_xr_8hz_4_8_2_1/base/compact_xr_8hz_4_8_2_1/firmware_to_be_reconstructed.asm` /
  `.bin` (Compact XR 4.8.2.1, B's firmware, loaded at 0x10000000). `XRBL` = `bootloader_to_be_reconstructed.bin` in
  the same folder (the `compact_xr_bootloader` target's `base` links there; no IDA listing of it exists, so it was
  disassembled here, viewed at 0x14000000, the address its own literals use).
- `PFA` / `PFB` = `s-f/codegen/targets/compact_pro_ff_18hz_4_18_2_0/base/compact_pro_ff_18hz_4_18_2_0/firmware_to_be_reconstructed.asm`
  / `.bin` (4.18.2.0, C's firmware; the target's `base/` links there) and its `bootloader_to_be_reconstructed.bin`.
- `NAA` / `NAB` = `s-f/targets/nano_300_27hz_44_27_3_10/base/nano_300_27hz_44_27_3_10/firmware_to_be_reconstructed.asm`
  / `.bin` (Nano 300, D's firmware) and its `bootloader_to_be_reconstructed.bin`.
- Where IDA left raw `DCB` bytes (in `XRA` all of app_init 0x100055C4-0x10005964; in `NAA` cmd_GetFirmwareInfo
  0x10003440 and the I2C functions), I disassembled the bytes with capstone 5.0.7 (scratch
  `pcb_faithful/work/fw_pins/rv1/rvdis.py`). For completeness every image (application and bootloader) was swept
  linearly with a small register tracker that resolves `base + imm` / `base + reg` for every load and store into
  SCU, GPIO, PIN_INT, SSP, SCT, GIMA, CGU, CREG, I2C0, SGPIO (`rv1/track.py`; outputs `rv1/xr_app_track.txt`,
  `pf_app_track.txt`, `na_app_track.txt`), plus a byte scan for `STR.W/LDR.W [Rn,#imm12]` with given offsets and for
  literal words in a range (`rv1/scan.py`). The C was used only for names; every fact below is from the bytes.
- SFS decode: bits 2:0 FUNC, 3 EPD (pull-down on), 4 EPUN (1 = pull-up off), 5 EHS, 6 EZI (input buffer on), 7 ZIF.
  Datasheet: `pcb_faithful/datasheets/LPC4330/LPC4350_30_20_10.pdf` Table 3 (pin functions), section 7.22.3 (CGU).

## 1. B: CLK2 (K6) as a clock output - verdict PARTLY (everything on B CONFIRMED; fwB's extension "family-wide, A / C / D" is WRONG for C and D)

What the code does (all in `XRB`, app_init, raw bytes in `XRA`, disassembled):

| Address | Instruction | Effect |
|---|---|---|
| 0x10005804-0x1000581E | `movs r2,#0x19`; `str.w r2,[r3,#0xC00/#0xC04/#0xC08/#0xC0C]`, r3 = 0x40086000 | SFSCLK0..3 = 0x19 = FUNC1 **CLKOUT**, pull-down on, pull-up off, input buffer off. 0x1000581A is the SFSCLK2 (ball K6) store |
| 0x10005864-0x10005866 | `movs r2,#0xF1`; `str.w r2,[r3,#0xC00]` | only CLK0 is then changed (0xF1 = CLKOUT, fast slew, input buffer, glitch filter off). CLK2 keeps 0x19 for the rest of the run |
| 0x1000586A-0x10005872 | `bl 0x10007E88` with r0 = 0x14, r1 = 1, r2 = 0, r3 = 1 | cgu_clock_enable(20 = BASE_OUT_CLK, CLK_SEL 1 = IRC, autoblock 0, **PD = 1**): the output stage of BASE_OUT_CLK is powered down |

- Which clock: the CLKOUT function of all four CLK pins is one signal, the CGU base clock BASE_OUT_CLK (datasheet 7.22.3:
  "One CGU base clock is routed to the CLKOUT pins"; the firmware writes it at 0x400500AC = 0x4005005C + 20 * 4,
  `XRA` sub_10007E88 line 22080: `R4 = 0x40050000 + idx*4`, `STR R0,[R4,#0x5C]`). So K6 carries exactly the clock that
  CLK0 (K3) sends to the die as CAM_MCLK.
- When it runs: only while streaming. `clk_setup_sgpio_48mhz` (`XRA` sub_10001ED8, line 5401) powers PLL0AUDIO down,
  programs it from the crystal (sub_10008030 with r0 = 6), powers it up, waits for lock, then calls
  sub_10007E88(0x14, 8 = PLL0AUDIO, autoblock 1, PD 0): BASE_OUT_CLK on. Its only caller is device_capture_setup
  (`XRA` sub_10005BBE, line 16281). `capture_engine_stop` (`XRA` sub_10001FB4, line 5529, at 0x10001FC4-0x10001FCC)
  calls sub_10007E88(0x14, 1, 1, 1) (IRC, **PD = 1**) and powers PLL0AUDIO down again. No other write to BASE_OUT_CLK
  exists: every call of sub_10007E88 / sub_10007EC4 was listed (0x14 appears only at 0x10001F4A, 0x10001FCC,
  0x10005872), and the LPCOpen-style base-clock table walked at 0x10008404-0x10008426 (entries at 0x1000A62A) has
  BASE_OUT = CLKINPUT_PD (17), which sub_10007E88 skips (`CMP R1,#0x11; BEQ`).
- Is it ever enabled: **yes**, BASE_OUT_CLK runs from PLL0AUDIO during every stream; idle it is powered down and
  the CLKOUT output sits at a static level (UM10503's PD bit; which level is not documented on disk). The pad stays an
  output the whole time after app_init (no later SFSCLK2 write; byte scan of `XRB` for `[Rn,#0xC08]` finds only
  0x1000581A). There is a window of about 20 instructions (0x1000581A to 0x10005872, no calls) in which CLK2 is
  CLKOUT while BASE_OUT_CLK still has whatever value it had from reset: negligible.
- Bootloader (`XRBL`): no SFSCLK access at all (the image has exactly two SCU literal sites, 0x14000568 used by
  board_init_xr at 0x14000508 and 0x14000704 used by the SPIFI pin block at 0x1400056C; no `[Rn,#0xC0x]` store;
  no CGU literal). During the bootloader K6 is in its reset function (FUNC0 EMC_CLK3, output, pull-up, Table 3 "O; PU").
- 4.18.2.0 and nano300 never write SFSCLK2: **CONFIRMED**. In `PFB` the only SFSCLK store is SFSCLK0 = 0xD1 at
  0x1000589E; in `NAB` SFSCLK0 = 0xD1 at 0x10005856 (the other `[Rn,#0xC04]` hit at 0x100064AC is an LDRB of a RAM
  struct, not SCU). Neither bootloader touches SFSCLK (each has one SCU literal, used only for P3_3-P3_8).

On fwB's text: the facts (SFSCLK2 = 0x19 CLKOUT, BASE_OUT from PLL0AUDIO only while streaming, K6 tied to GND on B)
are right (`pcb_faithful/B/decisions/nets.yaml` GND net contains `U2.K6`). Two corrections:
- "The same tie is on A / C / D: a family-wide design / firmware mismatch" is too broad. The tie is on all four boards,
  but C's and D's firmwares never select CLKOUT on CLK2, so on C and D there is no CLKOUT drive into the tie (K6 stays
  in its reset function EMC_CLK3 "O; PU"; whether the EMC clock reaches it is the older sy1 hardware question). For A
  (rv2's board, not checked further here): a byte scan shows a `STR.W [Rn,#0xC08]` in `mosaic_8hz_8_108_1_19` at
  0x10005886 and none in `mosaic_ff_27hz_2_27_1_33` / `mosaic_18hz_10_9_1_31`; the 206-board compact images
  `compact_8hz_4_8_1_20` (0x10005272) and `compact_ff_16hz_4_16_1_7` (0x10004D02) also have one.
- fwB's "idle, BASE_OUT is powered down and the pad sits at a static level" is right (PD set by app_init at
  0x10005872 and by every capture_engine_stop). The clock is driven into the GND tie during every stream; whether
  the idle static level is high (then a static short as well) is not decidable from disk.

## 2. B: CAM_SCT_NSS (A10, die land 8) - verdict CONFIRMED (with the window made precise)

Application (`XRB`): every access to the three balls of the net (A10 P2_13 / GPIO1[13], J2 P1_4 / GPIO0[11], J4 P1_5 /
GPIO1[8]):

| Address | Store | Meaning |
|---|---|---|
| 0x100057D2, 0x100057DE (app_init) | SFSP1_4 = 0x50, SFSP1_5 = 0x50; DIR0 bit 11 and DIR1 bit 8 cleared (0x100057D6-DC, 0x100057E8-F0) | J2 / J4 = GPIO inputs, no pull; never written again (no other store to SCU +0x90 / +0x94), so CTOUT_9 / CTOUT_10 (their FUNC1) never reach the pins |
| 0x10001A6A (capture_engine_start, `XRA` sub_10001A58 line 4957) | SFSP2_13 = 0x41 | FUNC1 = **CTIN_4** (input only; P2_13 has no CTOUT function in Table 3), pull-up, input buffer |
| 0x10001EA8 (capture_sct_pins_idle, `XRA` sub_10001E9C line 5370) | SFSP2_13 = 0x50; DIR1 &= ~0x2000 | GPIO input, no pull, and the GPIO1[13] output enable cleared |

No store to GPIO1[13]'s byte (B[45] = +0x2D), word, SET1 / CLR1 / NOT1, and no `DIR1 |= 0x2000` exists in the
application (tracker: the only DIR1 writes are bit 5 set, bits 0-3 / 8-10 / 13 cleared, bit 0 set for P1_7, bit 2 set
for model 603). GIMA CTIN_4_IN = CTIN_5_IN = 4 (0x10001A86 / 0x10001A8A). So **the application only reads land 8**.

Bootloader (`XRBL`, board_init_xr at 0x14000508, called once from boot_main at 0x14000598, right after the SPIFI
pin block and `spifi_init` 0x14000594):

| Address | Store | Meaning |
|---|---|---|
| 0x1400050E | SFSP1_1 = 0x45 | SSP0_MISO function, pull-up, input buffer |
| 0x14000514 | SFSP1_2 = 0x05 | SSP0_MOSI function, pull-up, no input buffer |
| 0x1400051A | SFSP3_0 = 0x04 | SSP0_SCK function, pull-up, no input buffer |
| 0x14000522 | SFSP2_13 = 0x00 | FUNC0 GPIO1[13], pull-up, input buffer off |
| 0x1400052A | SFSP1_4 = 0x40 | GPIO input, pull-up (passive) |
| 0x1400052E-0x14000538 | r3 = SCU + 0x6E000 = 0x400F4000; `[r3+0x2004] |= 0x2000` | DIR1 bit 13 set: **GPIO1[13] is an output** |
| 0x1400053C / 0x14000542 | B[0x22] = 0, B[0x0E] = 1 | latches of GPIO1[2] (P1_9) and GPIO0[14] (P2_10) only; their DIR bits are not set, so neither pin is driven |

The GPIO1[13] latch is never written by the bootloader (no other GPIO literal or GPIO-derived base in `XRBL`), so the
pin drives its reset latch value, **LOW**. The bootloader then decrypts / loads the image and jumps to it
(0x140006FC `blx r3`) without touching the pin again. CAM_ARESET_N on B (`U2.F5`, `U2.K4`, `U3.7`, no resistor,
`B/decisions/nets.yaml`) is not touched by the bootloader: P2_2 and P1_6 stay in their reset state (FUNC0, pull-up),
so the line is high through two internal pull-ups and the die is **out of reset** (with land 7 active-low, as the
PCB name and the application's use say).

How long: the low drive starts at board_init_xr and does not end with the bootloader. It lasts into the application
until capture_sct_pins_idle clears DIR1 bit 13 (called from app_init at 0x10005880). The die is put into reset a
little earlier in app_init: for model 297, SFSP2_2 = 0x14 at 0x1000577A and DIR5 bit 2 set at 0x10005788 (latch 0 ->
P2_2 low), then gpio_display_enable_set(1) at 0x100057BA writes GPIO5[2] = !1 = 0 (`XRA` sub_10001F58 line 5470:
`CLZ; LSRS #5` = logical not, `STRB.W R0,[R3,#0xA2]`). So "land 8 driven low while the die is out of reset" = from
board_init_xr through the whole bootloader and the start of the application up to app_init 0x10005788.

One caution to fwB's "a fight if the die drives it then": in that window the die has no MCLK from the processor
(CLK0 is still in its reset function until app_init 0x10005866, and BASE_OUT_CLK is off until a stream starts), so
whether land 8 is actively driven by the die then is not known from the firmware. The bootloader's GPIO1[13] output is
evidently the sibling compact images' sensor-flash chip select (fwB's lead, `compact_8hz_4_8_1_20` xflash), with the
SSP0 itself never clocked or enabled in `XRBL` (no SSP0 or CCU / CGU literal in the image).

## 3. B: MFi reset on P1_7, P0_1 untouched, address - verdict CONFIRMED

- i2c_init (`XRA` sub_1000340C, line 9323): SFSI2C0 = 0x808 (0x1000343A); I2C0 400 kHz (0x61A80); SFSP1_7 = 0x10
  (0x10003450); DIR1 |= 1 (0x1000345A-60); GPIO1[0] (B[0x20]) = 1 (0x10003464), delay 10, = 0 (0x10003470), delay 1,
  = 1 (0x10003478), delay 10 (sub_10006264, a millisecond wait on the timer), then reads 8 bytes from register 0x00
  and 2 bytes from 0x30 (`BL sub_10000F6C` with r0 = 0 / 0x30). i2c_deinit (`XRA` sub_100033C0, line 9286): SFSP1_7
  = 0x00 (pull-up on) and DIR1 bit 0 cleared (0x100033D4-DE). Callers: app_init 0x100058BC (every boot) and
  0x100014A2, 0x10001630, 0x10004B4A (comm / RPC).
- Address: the transfer routine stores the 7-bit slave address into the LPCOpen I2CM_XFER_T at 0x10080650:
  `movs r3,#0x11; strb r3,[r4]` at 0x10000F84 / 0x10000FF2 (`XRA` sub_10000F6C line 3518), and the two other
  transfer routines likewise (0x100016FE, 0x100019AC; the `movs r0,#0x11` at 0x100017F2 is a register number, the
  signature length). Every slave-address store in the image is **0x11** (bus bytes 0x22 / 0x23).
- P0_1 (G1): no access to SFSP0_1 (SCU +0x004), GPIO0[1] (B[1], W[1]), or DIR0 / SET0 / CLR0 bit 1 anywhere in the
  application (tracker over the whole image) or in `XRBL` (whose only GPIO writes are those listed in item 2).
  G1 therefore stays at reset: FUNC0, input buffer off, internal pull-up on.
- B's copper: `CP_RST` = `U2.G1` + `U6.7` only; `U2.G4` is in the "join nothing" list (`B/decisions/nets.yaml`).
  So the pulse goes to an open ball, and U6's RST sees only P0_1's internal pull-up (high), which is the RST level
  that goes with 0x11 per `s-f/docs/MFI_I2C_BRINGUP.md` 9.3 (the address table itself, CP 2.0C Table 2-2, is not on
  disk). fwB's conclusion stands.

## 4. B: the processor is the SPI slave towards the die - verdict CONFIRMED

capture_engine_start (`XRA` sub_10001A58, line 4957), SSP0 at 0x40083000:

| Address | Code | Meaning (SSP = ARM PL022 as in the LPC43xx) |
|---|---|---|
| 0x10001C1A-0x10001C22 | sub_10007E88(14, 9, 1, 0) | BASE_SSP0_CLK from PLL1 |
| 0x10001BF2-0x10001C14 | RGU RESET_CTRL0 = 0x80000, RESET_CTRL1 = 0x40000, wait | peripheral resets (CTRL1 bit 18 = SSP0) |
| 0x10001C26-0x10001C2E | `CR1 |= 4` | **MS = 1: slave mode** |
| 0x10001C30-0x10001C3A | `CR0 = (CR0 & ~0xFF) | 0x8D` | DSS 0xD = 14-bit, FRF 0 = SPI, CPOL 0, CPHA 1 |
| 0x10001C42-0x10001C4A | `CR1 &= 7` | SOD = 0: slave output (MISO) enabled |
| 0x10001E5A-0x10001E60 | `DMACR |= 3` | RX and TX DMA requests |
| 0x10001E62-0x10001E68 | `CR1 |= 2` | SSE: SSP on |
| 0x10001E70-0x10001E80 | SFSP1_1 = 0x05, SFSP1_2 = 0x45, SFSP1_0 = 0x45, SFSP3_0 = 0x44 | K2 SSP0_MISO without input buffer (an output), K1 SSP0_MOSI with input buffer, H1 SSP0_SSEL input, A8 SSP0_SCK input |
| 0x10001D90-0x10001D96 | C0CONFIG = 0xCA80 | channel 0: memory -> peripheral 10, flow control 1 (M2P); DMAMUX bits 21:20 cleared (0x10001D80) = SSP0 transmit |
| 0x10001E34-0x10001E3A | C1CONFIG = 0xD012 | channel 1: peripheral 9 -> memory (P2M); DMAMUX bits 19:18 cleared (0x10001E22) = SSP0 receive |

In SPI slave mode SCK, MOSI and SSEL are inputs and MISO is the only SSP output, so the die supplies SCLK (land 11,
A8 + J1) and the pixel data on MOSI (land 10, K1), and receives the processor's transmit-DMA stream on MISO (land 9,
K2). The slave select is made by the SCT: CTOUT_3 on P2_9 (0x10001A7A, SFSP2_9 = 0x11) looped on copper to P1_0 =
SSP0_SSEL (B10 + H1, net `Net-(U2G-P1_0)`). There is no SGPIO code in `XRB` (no SGPIO literal or tracked access).
fwB's statement and its die-symbol remark (lands 10 / 11 are die outputs, 9 a die input) follow from this.
(DMAMUX 9 / 10 = SSP0 RX / TX is from UM10503, not on disk; the repo's own `s-f/targets/compact_xr_8hz_4_8_2_1/src/capture_engine_target.c:743-744`
and `docs/batch_reports/BATCH_170_report.md:119-120` read the same two CONFIG values as transmit / receive.)

## 5. Straps B / C / D, revision use, H6 - verdict CONFIRMED (all five sub-claims), one refinement on H6 in 4.18.2.0

### 5.1 B under 4.8.2.1 (`XRB` app_init, raw bytes, disassembled) -> model 297, revision 7: CONFIRMED

| Address | Code | Meaning |
|---|---|---|
| 0x1000564C-0x1000565C | SFSP6_9 = 0x40; DIR3 &= ~0x20 | P6_9 (F8) = GPIO3[5] input with **internal pull-up** |
| 0x1000565E-0x1000566E | `ldrb r3,[GPIO+0x65]`; nonzero -> `movw #0x129`, zero -> `movw #0x25B`; `strh` to 0x10080EC6 | GPIO3[5] = 1 -> model **297**, 0 -> 603. P6_5 is not read by this image |
| 0x10005678-0x10005684 | model == 603 ? | 603 -> revision from P6_11 (bit 0) / P6_1 (bit 1) (0x10005686-0x100056C4); anything else -> next row |
| 0x100056CA-0x100056D6 | SFSP1_7 / 1_8 / 1_9 / 1_10 = 0x40 (r1 = 0x40 from 0x1000567E) | the four balls G4 / H5 / J5 / **H6** as inputs **with the internal pull-up** |
| 0x100056DA-0x100056FC | DIR1 &= ~1, ~2, ~4, ~8 | all four inputs |
| 0x100056FE-0x10005732 | read B[0x20..0x23]; `rev = GPIO1[0] | GPIO1[1]<<1 | GPIO1[2]<<2 | GPIO1[3]<<3`; `strh` to 0x10080EC4 | bit 0 = P1_7, bit 1 = P1_8, bit 2 = P1_9, bit 3 = P1_10 |
| 0x10005736-0x10005744 | SFSP1_7..1_10 = 0x10 | parked: no pull, no input buffer, DIR still input |

B's copper (`B/decisions/nets.yaml`): F8, G4, H5, J5 in the "join nothing" list (internal pull-up -> 1), H6 in GND
(-> 0). So model = 297 (matches the top silk "PN 297, Rev 2", `B/README.md:82`) and revision = 0b0111 = **7**.

H6 in 4.8.2.1: read once with the pull-up as revision bit 3 and never an output. The only SFSP1_10 stores in the
whole image are 0x100056D6 (0x40) and 0x10005744 (0x10); no `DIR1 |= 8`, no store to GPIO1[3] (B[0x23]; the one
`strb [Rn,#0x23]` at 0x100058AC has Rn = 0xE000ED00, SCB). The buck MODE output of this image is P1_12 (K7):
`XRA` sub_10000CDE line 3012: SFSP1_12 = 0x10, `DIR1 |= 0x20`, B[0x25] = GPIO1[5]. **CONFIRMED.**

### 5.2 C and D under 4.18.2.0 / nano300 -> 714 / 0 and 714 / 4: CONFIRMED

Both images have the same peripherals_init (`PFA` lines 11568-11815, `PFB` 0x10004D70; `NAA` sub_10004D00, lines
13107-13345):
- 0x10004D92 / 0x10004D9E (`PFB`; `NAB` 0x10004D22 / 0x10004D2E): SFSP6_5 = SFSP6_9 = 0x40 (pull-up), DIR3 bits 4 / 5
  cleared; read B[0x64] (GPIO3[4] = P6_5) and B[0x65] (GPIO3[5] = P6_9); `code = P6_9 | P6_5 << 1`; 3 -> 0x129 (297),
  1 -> 0x2CA (714), 2 -> the P1_0 / P2_9 probe (603 or 714), else 0.
- 603 / 714 revision (`PFB` 0x10004F6C-0x10004FC6, `NAB` 0x10004EFC-0x10004F56): SFSP6_4 / 6_1 / 6_11 = 0x40,
  read B[0x63] (P6_4), B[0x60] (P6_1), B[0x67] (P6_11): `rev = P6_4 << 2 | P6_1 << 1 | P6_11`, then 0x58 (pull-down).
- C (`C/decisions/nets.yaml`): F9 GND, F8 none (pull-up), F6 / G5 / C9 GND -> code 1 -> **714**, revision **0**.
- D (`D/decisions/nets.yaml`): F9 GND, F8 VDD, F6 VDD, G5 / C9 GND -> code 1 -> **714**, revision **4**.

### 5.3 Is the revision used for anything but reporting? - No, in all three images: CONFIRMED

- 4.8.2.1: the record 0x10080EC4 (revision) / 0x10080EC6 (model) is read only by gpio_display_enable_set (`XRA`
  sub_10001F58, model only) and by cmd_GetFirmwareInfo selector 16 (`XRA` line 13572, 0x10004C86: returns the
  pointer, length 0x14). No `[r,#0x66C]` read off 0x10080858 exists besides app_init's own stores.
- 4.18.2.0: users of 0x1000C2A4 (`PFA` lines 8146, 11574, 11661, 12845, 12904, 12964, 15002): besides
  peripherals_init itself (11574, 11661), all read only the model (+2), with two exceptions. gpio_100056F8 (`PFA`
  line 12904) reads the revision, but only in the model-0x170 (368) arm. GetFirmwareInfo case 16 (line 8146) reports it. peripherals_init can only produce 0 / 297 / 603 / 714, so 368 is unreachable.
- nano300: the same; sub_10005694 (`NAA` line 14725) reads the revision only for model 0x170; case 16 of
  GetFirmwareInfo at 0x1000360E returns the record (reporting).

### 5.4 Does 4.18.2.0 drive H6 as an output on every model? - CONFIRMED, and earlier than fwC says

- gpio_p1_10_set (`PFA` line 996, `PFB` 0x10000588): SFSP1_10 = 0x10, `DIR1 |= 8`, B[35] = (arg != 0). No model test.
  Its only callers are in set_clock_power_mode (`PFA` lines 1225 and 1322), which has no model test either: mode 1
  (the switch's default arm, any mode outside 2-6) -> 1 (HIGH), modes 2 / 3 / 5 / 6 -> 0 (LOW), mode 4 skips the call
  (0x10000766 -> 0x100007C4).
- app_init (`PFA` app_init): `MOVS R0,#1; BL set_power_mode` **before** `BL peripherals_init`. g_power_mode is in
  BSS (0x1000AF14, zero at boot), so this first call is a mode change and drives H6 HIGH before any strap is read. On
  a model-297 board peripherals_init then turns P1_10 back into an input with pull-up to read revision bit 3 and
  parks it with the pull-down (0x58); the next power-mode change makes it an output again. So if 4.18.2.0 ran on B
  (H6 = GND, and B's straps would give 297 under this rule), H6 would be driven high into GND from the first lines
  of app_init on, and in every later mode-1 period. That is a cross-image remark only: B's own firmware (5.1) never
  drives H6.

## 6. D (nano300): the MFi presence test at 0x100035A8 - verdict PARTLY (values right; one condition omitted; the chip question is open)

cmd_GetFirmwareInfo (`NAB` 0x10003440, raw bytes in `NAA`, disassembled; scratch `rv1/na_getfwinfo.dis`): the
selector is read from 0x1000B3CE and dispatched by `TBH` at 0x10003454; entry 9 -> 0x100034EE (the MFi info), entry
16 -> 0x1000360E (the board record of item 5). The MFi info buffer 0x1000CF3C is filled by i2c_init (`NAB`
0x1000225C): 8 bytes from register 0x00 into 0x1000CF3C-43 (0x10002298-0x100022A0), 2 bytes from register 0x30 into
0x1000CF44, byte-swapped to a host-order halfword (0x100022B8-0x100022D0). Address 0x10 (`movs r3,#0x10; strb
r3,[r4]` at 0x10002098, r4 = 0x1000CF2C, the transfer struct); reset pulse sensor_reset_pulse(0) (0x10002290 ->
0x10002208: P1_7 high 10 ms, then low and left low).

Case 9 (0x100034EE-0x100035E6):
- 0x10003504-0x10003518: if the certificate length at 0x1000CF44 is 0, i2c_init is re-run (and i2c_deinit at the
  end, 0x100035E6).
- 0x100035A0 `ldr.w r2,[r8,#4]` (r8 = 0x1000CF3C) and 0x100035A8 `cmp.w r2,#0x20000`: registers 0x04-0x07 must read
  **00 00 02 00** (Device ID 0x00000200 big-endian).
- 0x100035B6-0x100035B8: register 0x02 (Authentication Protocol Major Version) must be **2**.
- 0x100035BC-0x100035C2: the certificate data length (registers 0x30 / 0x31) must be **non-zero**.
- All three -> reply byte +0x1C = 1, else 0 (0x100035C8). Registers 0x00 (Device Version), 0x01 (Firmware Version)
  and 0x03 (Protocol Minor) are **not compared**. The 12 bytes at 0x1000CF3C are copied into the reply regardless
  (0x100035CA-0x100035D2), so one case-9 read shows the chip's real values.

What fwD got right: the Device ID 00 00 02 00 and major-version 2 test, at 0x100035A8. What it omitted: the third
condition (certificate length != 0). Its remark "the 3.0 parts" use address 0x10 is not on disk.

Would an MFI343S00176 pass? **Not decidable from disk.** Nothing on disk gives that part's register values: the user's
`parts D.txt` line 49 has only its WLCSP-4 ball list, `D/reviews/step4_netlist_sense_check.md:153` says "no
datasheet", and the firmware repo's note on later parts (`s-f/docs/MFI_I2C_BRINGUP.md` 9.3) is marked "recalled ...
UNRESOLVED". It passes only if it returns 00 00 02 00 in registers 0x04-0x07, 2 in register 0x02 and a non-zero
certificate length. If it reports any other protocol major version, it fails on that test alone, whatever its Device ID.
Either way nothing else depends on it: `i2c_present` is only a byte in the RPC reply. The USB personality depends only
on whether the first 8-byte read is ACKed (i2c_init 0x100022A6-0x100022B2: a failed read on platform 0xF1 falls
back to 0xF0); the firmware makes no ID comparison anywhere else (the only other reader of the buffer, 0x10001CCE,
uses the certificate length).

## Where I am

All six items and the Summary are written (2026-12-10). Nothing is open. Possible follow-ups (only if asked): rv2 to
confirm the SFSCLK2 value written by mosaic_8hz_8_108_1_19 (0x10005886), and a selector-9 read on a D unit.
Scratch tools are in `pcb_faithful/work/fw_pins/rv1/`: `rvdis.py` (capstone range disassembler), `track.py` (register
tracking sweep) and `scan.py` (imm12 / literal byte scan). Outputs there: `xr_full.dis`, `xr_app_init.dis`,
`na_full.dis`, `na_getfwinfo.dis`, `na_i2c.dis`, `*_track.txt`.
