# Review rv2: board A firmware pin findings (fwA1, fwA2) checked in the disassembly

Scope: independent check of seven claims made by `fw_pins_A1.md` (targets mosaic_ff_27hz_2_27_1_33 = **ff**,
mosaic_18hz_10_9_1_31 = **9hz**, mosaic_8hz_8_108_1_19 = **8hz**, and their bootloaders) and `fw_pins_A2.md`
(mosaic_18hz_4_218_1_15 = **4.218**, mosaic_18hz_10_109_1_15 = **10.109**) against board A (`pcb_faithful/A`).
Truth = the factory images (`s-f/targets/<t>/base/<t>/firmware_to_be_reconstructed.bin` / `.asm`), disassembled
again here with capstone where the IDA `.asm` leaves raw bytes. Read-only on both repositories; scratch in
`work/fw_pins/rv2/`.

## Summary

All seven items: **7 CONFIRMED, 0 WRONG, 0 PARTLY.** The details below only add timing or precision.

| # | claim | verdict | what this check adds |
|---|---|---|---|
| 1 | 8hz drives P1_12 (K7, A's FRAME) as the buck MODE; A's MODE is on P1_10 (H6) | CONFIRMED, LIVE on 603 / rev 0 | No model gate anywhere. P1_12 becomes a GPIO output **HIGH at boot, before the strap read** (`apply_power_mode(1)` at 0x100055E0). It goes **LOW** in Sleep, Sleep_Apple, ResponsiveSleep and RunMode, and AppleCert leaves it as it is. P1_10 is never driven on 603, so U4 MODE sits at the pull-up against R1 237k (HIGH, forced PWM) |
| 2 | 8hz sets CLK2 (K6, GND on A) to CLKOUT, 60 MHz while streaming; the other images never write SFSCLK2 | CONFIRMED | SFSCLK_2 = 0x19 (F1 CLKOUT + pull-down), never rewritten. It carries BASE_OUT_CLK = PLL0AUDIO 60 MHz from StartStreaming to StopStreaming; at all other times the base clock is powered down. ff, 9hz, 4.218, 10.109 and the three bootloaders write only SFSCLK_0 (every-offset scan) |
| 3 | ff / 9hz / 10.109 probe the sensor-board flash at every boot; A10 is left HIGH; K1 / A8 toggle; 4.218 has no probe | CONFIRMED | Unconditional (straight-line in app_init after the strap read). Final state: A10 GPIO output HIGH, K1 SSP0_MOSI output LOW, A8 SSP0_SCK output LOW, all kept until reset. The same code is in all three images. 4.218 has no SSP access at all |
| 4 | 10.109 leaves A10 / K1 / A8 as outputs (against the 206 die through 100R) | CONFIRMED | Same body as ff. The 206 die drives SCLK / MOSI / nSS (8hz reads it as an SSP0 slave), so the fight happens only if 10.109 is run with a 206 board, and 10.109 cannot image one |
| 5 | A = model 603, revision 0; the firmware has no 604 | CONFIRMED | The four 304 images share one `peripherals_init`, identical instruction for instruction. 8hz uses its own P6_9-only read. No 0x25C (604) compare and no "604" text in any image |
| 6 | 8hz bootloader boots slot + 0x10000 when the sensor flash answers and DATA0 is low | CONFIRMED | "Answers" means any JEDEC id except 0x000000 / 0xFFFFFF. DATA0 = GPIO0[0] (P0_0) with its pull-up. The mode byte has no other use |
| 7 | ff 320x240 / 72 MHz, 9hz 320x240 / 48 MHz, 8hz 206x156 SPI / 60 MHz, 4.218 and 10.109 320x240 / 48 MHz | CONFIRMED | PLL0AUDIO MDEC / PDEC decoded: M 6 / P 2, M 6 / P 3, M 10 / P 4. Frame constants are 342 x 260 (the 304 images) and 208 x 156 (8hz). USB names are PIR324 and PIR206 |

Framing (the user's information of 2026-12-10): the user believes the full sensor boards ran firmwares 3.8.1.24 /
3.10.1.25, which fwA3 is checking. So the clashes of items 3 / 4 with S304_full (A10 HIGH into GND) and with the S206
boards happen **only if** ff / 9hz / 10.109 are actually run with those boards. 8hz's K7 / K6 behaviour (items 1, 2)
is live whenever 8hz runs on A, with any sensor board.

New detail that the two reports do not state:
- 8hz's MODE line is HIGH at boot, before the model is known.
- 8hz also leaves A10 HIGH from its boot probe until the first capture start.
- The CLK0-CLK3 reset state in datasheet Table 3 is "O" (EMC_CLKn). Whether K6 toggles with no firmware help is
  UNSURE and is noted for rv3.

Questions for the user: none new. Items 1 and 2 restate fwA1's questions 2 and 3, now with the exact timing.

## Progress

- [x] 1. 8hz: P1_12 (K7) as buck MODE; live on model 603 / rev 0?
- [x] 2. 8hz: CLK2 (K6) as CLKOUT; which clock and when; SFSCLK2 in the other four images
- [x] 3. ff / 9hz / 10.109: sensor-flash probe at boot; final state of P2_13 (A10), P1_2 (K1), P3_0 (A8); unconditional?; 4.218 absent?
- [x] 4. 10.109: A10 / K1 / A8 direction and level left after boot
- [x] 5. Strap decoding: A = model 603, revision 0; no model 604
- [x] 6. 8hz bootloader: slot + 0x10000 when the flash answers and DATA0 is low
- [x] 7. Sensor per firmware (resolution, MCLK)
- [x] 8. Summary

## Method

- `work/fw_pins/rv2/rvdis.py`: capstone Thumb disassembly of a range, and a "callers" search that decodes a 32-bit
  BL / B.W at **every** halfword of the image (so callers inside the raw-byte regions are found too).
- `work/fw_pins/rv2/scan_imm.py`: decodes one instruction at every halfword offset and reports instructions with a
  given immediate offset (e.g. `#0xc08` = SFSCLK_2 from the SCU base) plus aligned literal words in an address range.
  This catches SCU accesses the IDA `.asm` hides in undelimited bytes.
- SFS decoding (UM10503 SFSP): bits 2:0 function, bit 3 EPD (pull-down on), bit 4 EPUN (1 = pull-up off), bit 6 EZI
  (input buffer), bit 7 ZIF. GPIO byte pins B[port*32+pin] at 0x400F4000, DIR[port] at 0x400F6000 + 4*port.
  Pin functions from the datasheet Table 3 (`datasheets/LPC4330/LPC4350_30_20_10.pdf`, text extract in scratch).
- Board side checked in `pcb_faithful/A/decisions/nets.yaml` / `parts.yaml` for every ball named below.

## 1. 8hz drives P1_12 (K7) as the buck MODE line

**Verdict: CONFIRMED, and LIVE on A (no model gate).** fwA1's "1 in one state, 0 in the others" is right in
substance. It does not say that the HIGH comes at boot, before the strap read, or that AppleCert leaves the pin as it
is: see the level table.

Evidence (`s-f/targets/mosaic_8hz_8_108_1_19/base/mosaic_8hz_8_108_1_19/firmware_to_be_reconstructed.asm`, "8hz asm"):
- `sub_10000A3C` (C `gpio_p1_10_set`, `s-f/targets/mosaic_8hz_8_108_1_19/src/gpio.c:244-258`), 8hz asm lines
  2342-2357: `STR.W R2,[SCU,#0xB0]` with R2 = 0x10 = SFSP1_12 function 0 (GPIO1[5]), no pulls, input buffer off;
  `DIR1 |= 0x20` (0x400F6004, bit 5 = output); `STRB R0,[0x400F4000,#0x25]` = B[37] = GPIO1[5] = (arg != 0). No
  model or board test inside. capstone re-disassembly of 0x10000A3C agrees byte for byte.
- Its only callers (every-halfword BL search): 0x10001032 and 0x1000111C, both inside `sub_10000F08`, the body of
  `apply_power_mode` (`sub_10000F04` is a 4-byte entry that falls into it; C `src/power_mode_body.inc:75-190`). The
  state machine has no model test either; it switches on the requested power state:

| power state (trace string, 8hz asm 31854-31874) | `sub_10000F08` arm | P1_12 (K7) |
|---|---|---|
| default = 0, 1, >= 7 "PowerMgrState_SystemInitialization" | `def_10000F48`, 8hz asm 3075-3103: `MOVS R0,#1` -> `loc_1000111C` | output **HIGH** |
| 2 "SleepMode" | 0x10000F98, call at 0x10001032 with R0 = 0 | output LOW |
| 3 "SleepMode_Apple" | 0x1000103A -> `loc_1000111A` (R0 = 0) | output LOW |
| 4 "SleepMode_AppleCert" | 0x100010A6 -> `loc_10001120` (no call) | unchanged |
| 5 "ResponsiveSleep", 6 "RunMode" | 0x100010D4 / 0x100010D8 -> `loc_1000111A` (R0 = 0) | output LOW |

- When: the first call is `apply_power_mode(1)` at 0x100055E0 in `app_init` (`sub_10005540`, 8hz asm line 15859),
  straight after the clock trace and **before** the model strap is read (P6_9 = GPIO3[5] read at asm line 15911).
  So from early boot P1_12 is a GPIO output driven HIGH, whatever the straps say. Later callers: `apply_power_mode(6)`
  RunMode at 0x10004E82 (asm 14242, in `sub_10004E6C`, which also calls StartStreaming), 2 at 0x10004EDE and 5 at
  0x10005146 (both in raw `DCB` bytes of the IDA listing: found only by the every-halfword search), 3 at 0x10001536,
  4 at 0x10001478, plus the vote helpers at 0x10001762 (5 -> 2) / 0x1000177C (2 -> 5). Once the camera leaves
  SystemInitialization the pin is an output LOW for good (Sleep, RunMode, ResponsiveSleep all write 0).
- P1_10 (H6, A's BUCK_MODE) on 603: never written. The only SFSP1_10 stores are 0x100056FA (0x40) and 0x10005768
  (0x10) in the model-297 revision read (`loc_100056EE`, asm 15957-15996); every-offset scan for `#0xa8` / `#0x23`
  stores finds nothing else (the other `#0x23` hits are NVIC / stack). So on A, U4 MODE sits at P1_10's reset state
  (input, internal pull-up on) against R1 237k to GND (`A/decisions/parts.yaml` R1 = 237k; net `BUCK_MODE` =
  R1.1, U2.H6, U4.2). The internal pull-up is ~50 kOhm (62 uA typ. at 0 V), so against 237k MODE sits at about 0.8 x
  VDDIO. That is a logic HIGH, so the buck runs in forced PWM all the time (fwA1's "likely high" is right).
- A side: K7 is on net `FRAME` with J4, J7 and J3.19 (`A/decisions/nets.yaml` line 22). With a 206 board FRAME is
  open at the sensor (harmless); with a 304 board the die's FRAME output would meet a GPIO output HIGH at boot and
  LOW afterwards (8hz is not a 304 firmware, so that pairing is not expected).

## 2. 8hz sets CLK2 (K6) to CLKOUT

**Verdict: CONFIRMED** (CLK2 = 0x19, function 1 CLKOUT, carries BASE_OUT_CLK = PLL0AUDIO 60 MHz from StartStreaming to
StopStreaming). **CONFIRMED** that ff, 9hz, 4.218.1.15 and 10.109.1.15 (and the ff / 9hz / 8hz bootloaders) never
write SFSCLK2.

Evidence:
- 8hz `app_init` (`sub_10005540`), 0x1000587E-0x1000588A (8hz asm 16106-16109; C `src/app_init.c:517-522`):
  SFSCLK_0..3 = 0x19 = function 1, pull-down on, pull-up off, input buffer off. Datasheet Table 3, ball K6 (CLK2):
  F0 EMC_CLK3, **F1 CLKOUT**, F4 SD_CLK, F5 EMC_CLK23, F6 I2S0_TX_MCLK, F7 I2S1_RX_SCK. A ties K6 to GND (`GND` net,
  `A/decisions/nets.yaml` line 11, pad U2.K6).
- SFSCLK_0 is rewritten to 0xF1 at 0x100058E6 (asm 16139-16140, `src/app_init.c:544`); **SFSCLK_2 is never written
  again**: the every-offset scan for `#0xc00/#0xc04/#0xc08/#0xc0c` and literals 0x40086C00-0x40086C0F finds in 8hz
  only these five stores (0x1000587E/82/86/8A, 0x100058E6).
- What the CLKOUT function carries is BASE_OUT_CLK (CGU base 20, 0x400500AC). `sub_1000A36C`
  (`cgu_clock_enable(idx, src, autoblock, pd)`) writes `(old & 0xE0FFF7FE) | src<<24 | autoblock<<11 | pd` to
  0x4005005C + 4*idx. Its three idx-20 calls (8hz asm 9767, 13257, 16145):
  - app_init, right after SFSCLK_0 = 0xF1: (20, src 1 = IRC, autoblock 0, **PD 1**) -> no clock at boot / idle;
  - `sub_100033D4` (C `clk_setup_sgpio_48mhz`, `src/clocks.c:478-500`), called from `sub_10006818` "StartStreaming":
    PLL0AUDIO set up with MDEC from 32759 LFSR steps (M = 10), PDEC from 29 steps (P = 4), NDEC 0x302 (N = 1), rate
    word 0x3938700 = 60,000,000, then (20, **src 8 = PLL0AUDIO**, autoblock 1, PD 0). With the 24 MHz crystal:
    Fout = 2 x 10 x 24 / (1 x 2 x 4) = **60 MHz**;
  - `sub_10004768`, called from `sub_100067F4` "StopStreaming": (20, IRC, 1, **PD 1**).
  So K6 drives the same 60 MHz as the MCLK on K3 from StartStreaming to StopStreaming, into A's GND tie; outside
  streaming the base clock is powered down. fwA1's "60 MHz while streaming" is right.
- Other images: the same every-offset scan finds only the SFSCLK_0 store (`str.w r2,[r3,#0xc00]`) at ff 0x10005A76,
  9hz 0x10005A36, 4.218 0x10008FAE, 10.109 0x1000920A (IDA listings: ff line 15489, 9hz 15435, 4.218 28771, 10.109
  29448), and nothing in the three bootloader images. No literal 0x40086C04-0x40086C0F in any image.
- Note (not a firmware item; UNSURE): Table 3 gives the CLK0-CLK3 reset state as "O" (output, function 0
  EMC_CLKn). Whether EMC_CLK3 toggles with the EMC never set up is not stated in the datasheet; the K6-to-GND tie on
  all four main boards suggests the original designers knew it stays quiet. For rv3 / the user, not counted.

## 3. ff, 9hz and 10.109 probe the sensor-board flash at every boot and leave P2_13 (A10) HIGH

**Verdict: CONFIRMED** for ff, 9hz and 10.109 (final states below; unconditional; whatever sensor board is fitted).
**CONFIRMED** that 4.218 has no such code. Framing (new information from the user, 2026-12-10): the S304_full clash
is real **only if one of these firmwares is run with S304_full**; the user believes the full boards ran other
firmwares (3.8.1.24 / 3.10.1.25, checked by fwA3, not here).

The routine (`xflash_bus_power_up`; C `s-f/targets/mosaic_ff_27hz_2_27_1_33/src/xflash.c:289-313`), capstone on the
images: entry ff 0x100059A0, 9hz 0x10005960, 10.109 0x10009134 (IDA splits each into a 6-byte stub + body: ff
`sub_100059A6`, 9hz `sub_10005966`, 10.109 `sub_1000913A`). The three bodies are the same instruction for instruction
(normalised diff in scratch `xff.norm` / `x9.norm` / `x10109.norm`: only literal pool data addresses and BL
displacements differ). What it does, with R1 = 0x400F4000 and R2 = R1 - 0x6E000 = SCU:

| step | store | meaning |
|---|---|---|
| DIR0 \|= 0x200 | 0x400F6000 bit 9 | GPIO0[9] = P1_2 direction output (matters only if P1_2 is ever a GPIO; it is not) |
| `[SCU,#0x84]` = 0x45 | SFSP1_1 (K2) | F5 SSP0_MISO, pull-up, input buffer on |
| `[SCU,#0x88]` = 0x05 | SFSP1_2 (K1) | F5 **SSP0_MOSI** (pull-up on, input buffer off) |
| `[SCU,#0x180]` = 0x04 | SFSP3_0 (A8) | F4 **SSP0_SCK** |
| `[SCU,#0x134]` = 0x00 | SFSP2_13 (A10) | F0 **GPIO1[13]**, pull-up on, input buffer off |
| `[SCU,#0x90]` = 0x40 | SFSP1_4 (J2) | F0 GPIO0[11] input, pull-up (the second SCT_NSS ball parked) |
| `[SCU,#0xA4]` = 0x10 | SFSP1_9 (J5) | GPIO1[2] (ARESET_N) |
| DIR1 \|= 0x2000 | 0x400F6004 bit 13 | **P2_13 an output** |
| `xflash_set_cs(1, 13)` | ff 0x10007C28 | CS = GPIO1[13] |
| `xflash_ssp_init(SSP0)` | ff 0x10007C3C (9hz 0x10007C04, 10.109 0x1000B3D0) | SSP0 CR0 = 8-bit SPI, CPOL 0 / CPHA 0; rate 0x989680 = 10 MHz; CR1 \|= SSE (master); then **B[1*32+13] = 1: CS HIGH** |
| `gpio_display_enable_set(1)` | ff `sub_100057A4` | model 603: B[34] = GPIO1[2] = 0: ARESET_N LOW |

- Transfers: `xflash_identify` (ff 0x10007998) always clocks out 4 bytes 0x9F 00 00 00 (32 SCK edges at 10 MHz on
  A8; MOSI on K1 carries 0x9F then zeros), between `cs_assert` (0x10007D00 -> `sub_10007CB8(0)`: CS 1, ~10 loop
  delay, CS 0) and `cs_release` (0x10007D06 -> `sub_10007CB8(1)`: CS 0, delay, CS 1). Every assert in the image is
  paired with a release (eight pairs, every-halfword BL search), so CS ends HIGH. Ids: 0xEF7016 -> record 0,
  0xC22016 (0xEF7016 - 0x2D5000) -> record 1, 0xFFFFFF or 0 -> nothing, else a default record. The 160-byte manifest
  read at 0x10000 follows only if an id was found.
- Power-down (`xflash_bus_power_down`, ff 0x10005A44, 9hz 0x10005A04, 10.109 0x100091D8) only calls the CCU branch
  clock disable for 0x83 and 0x202 (the SSP0 clocks); it writes no SCU / GPIO register.
- Nothing undoes the pin setup: the every-offset scans find exactly one SFSP2_13 / SFSP1_2 / SFSP3_0 store per image
  (the ones above; the other `#0x180` / `#0x84` stores are on the SGPIO block 0x40101000 and NVIC 0xE000E100), no
  `bic #0x2000` on DIR1, and no GPIO1 SET / CLR / NOT / W[45] literal.
- **Final states until the next reset (ff, 9hz, 10.109): A10 = GPIO output HIGH; K1 = SSP0_MOSI output, LOW after
  the last 0x00 byte (SSP idle level, not set by code); A8 = SSP0_SCK output, idles LOW (CPOL 0); K2 = SSP0_MISO
  input with pull-up; J2 = GPIO input with pull-up; J5 (ARESET_N) LOW until capture start.**
- Unconditional: the app_init call sites run straight-line from the function entry with no conditional branch before
  them - ff 0x10006760 ... `bl 0x100059A0` at 0x10006834; 9hz 0x10006728 ... 0x100067FC; 10.109 0x10009F14 ... 0x10009FD6
  (`layout/functions.csv` row 191: `app_init`, undelimited in IDA). Each runs after `peripherals_init` (the strap
  read: ff `bl 0x10004E78`, 9hz `bl 0x10004E38`) and `device_mode_init_cycle(1)` (FPA_EN high), with no model or
  sensor test in between. The C (ff `src/app_init.c:175` `peripherals_init`, `:219` `device_mode_init_cycle(1u)`, `:232`
  `xflash_bus_power_up`, `:247` `xflash_bus_power_down`) says the same. Three more callers per image re-run it
  (ff 0x10002AD0, 0x10003B20, 0x10006674; fwA2 names them the RPC handlers and the link FSM's backup; not re-checked
  here) and leave the same states.
- 4.218: no literal in 0x40083000-0x40083FFF or 0x400C5000-0x400C5FFF (SSP0 / SSP1), no `#0x3000` offset, and no
  store to SFSP1_1 / 1_2 / 1_4 / 2_13 / 3_0 anywhere in the image (the IDA listing's single SFSCLK_0 store and the
  `#0x84` / `#0x180` hits are SGPIO / NVIC). K1, K2, A8, A10, J2 stay at their reset state (input, pull-up on, input
  buffer off). fwA2 is right.
- A side: A10 = P2_13 on `SCT_NSS` (`A/decisions/nets.yaml` line 21, with J2 and J3.16), K1 on `MOSI` (line 59), A8 on
  `SCLK` (line 23). On S304_full P3.4 / P3.6 / P3.10 / P3.14 are in its `GND` net (`S304_full/decisions/nets.yaml`
  line 10). So, **only if ff / 9hz / 10.109 run with S304_full**, A10 holds HIGH into GND from the first boot probe
  to reset, and K1 / A8 toggle into GND for ~3.2 us per probe (32 bits at 10 MHz) and then sit LOW (no current).

## 4. 10.109 leaves A10 / K1 / A8 as outputs after the probe

**Verdict: CONFIRMED** (directions and levels as in item 3: A10 GPIO output HIGH, K1 SSP0_MOSI output LOW, A8
SSP0_SCK output LOW, kept until reset). The fight with the 206 die is real **only if 10.109 is run with an S206
board**, which it cannot image (no SSP-slave capture, see item 7) - framed the same way as the S304_full clash.

- 10.109's body is the ff body (item 3 diff); its SSP init at 0x1000B3D0 ends `strb 1, [0x400F4000 + 1*32 + 13]`
  (CS HIGH), its CS pulse at 0x1000B44C is ff's `sub_10007CB8`, and its power-down 0x100091D8 only gates the CCU
  clocks 0x83 / 0x202. Callers: app_init 0x10009FD6 (unconditional, item 3) and 0x100064AE, 0x10007354, 0x10009E28.
- The 206 die's side: in 8hz's capture start (`sub_10002F50`, called from StartStreaming `sub_10006818`; 8hz asm
  9255-9285 and 9640-9660) the LPC sets SSP0 CR1 MS = 1 (**slave**, asm 9418-9421), CR0 = 0x8D (14-bit, CPHA 1), then
  P1_1 = 0x05 (SSP0_MISO, the slave's output), P1_2 = 0x45 (SSP0_MOSI **input**), P1_0 = 0x45 (SSP0_SSEL input),
  P3_0 = 0x44 (SSP0_SCK **input**), P2_13 = 0x41 (CTIN_4 input): the firmware written for the 206 die treats SCLK,
  the die's data line (A's `MOSI`) and nSS as driven by the die. (Unlike ff / 9hz / 10.109, 8hz has a park routine
  for P2_13: `sub_10003398`, asm 9680-9700, writes 0x50 and clears DIR1 bit 13; it runs at StopStreaming and in
  app_init at 0x10005900 - before 8hz's own probe at 0x1000592E, so 8hz too leaves A10 HIGH from boot to the first
  capture start.) On S206_full / S206_half these reach the die through R3 100R (`S206_full/decisions/nets.yaml` lines 21-24,
  `S206_half/decisions/nets.yaml` 30-33). So with 10.109 + a 206 board, A10 (HIGH), K1 and A8 (LOW) would meet the
  die's outputs through 100R once ARESET_N is released at capture start - fwA2's conflict 2 is correct as stated, but
  it is a pairing nobody is expected to run.

## 5. Strap decoding: A = model 603, revision 0; no model 604

**Verdict: CONFIRMED** in all five images (ff, 9hz, 4.218, 10.109 by one shared routine; 8hz by its own).

ff / 9hz / 4.218 / 10.109 - `peripherals_init`: ff `sub_10004E78` (ff asm 13510-13753), 9hz 0x10004E38, 4.218
0x100084D8, 10.109 0x10008664 (both undelimited in IDA; `layout/functions.csv` row 134 of each). The four are the same
214 instructions after normalising data addresses (scratch `pi_*.norm`, `diff` empty), so one reading covers them:
1. P6_5 (F9, GPIO3[4]) and P6_9 (F8, GPIO3[5]) = 0x40 (GPIO, pull-up, input buffer), DIR3 bits 4 / 5 cleared;
   `code = (B[101] != 0) | (B[100] != 0) << 1` (B[100] = GPIO3[4] = P6_5). code 3 -> 0x129 (297), 1 -> 0x2CA (714),
   0 -> model 0, 2 -> step 2.
2. code 2: P1_0 (H1) = 0x10, DIR0 |= 0x10, SET0 = 0x10 (GPIO0[4] HIGH); P2_9 (B10) = 0x58 (pull-down), DIR1 bit 10
   cleared; delay; first = B[42] (GPIO1[10]); CLR0 = 0x10 (P1_0 LOW); P2_9 = 0x40 (pull-up); delay; second = B[42];
   P1_0 and P2_9 back to 0x40 (DIR0 bit 4 stays set: P1_0 remains an output driving LOW). `second != 0` or
   `first == 0` -> 714, else **0x25B = 603**.
3. Revision for 603 / 714 (`loc_1000506E`): P6_4 (F6), P6_1 (G5), P6_11 (C9) = 0x40, DIR3 bits 3 / 0 / 7 cleared,
   `rev = (B[99] != 0) << 2 | (B[96] != 0) << 1 | (B[103] != 0)`, then the three pins = 0x58 (pull-down).
   (297 reads P1_7..P1_10 instead, 368 = 0x170 reads P6_1..P6_3; other models.)

Board A (`A/decisions/nets.yaml`): F9 in no net (open -> 1 through the pull-up), F8 in `GND` (-> 0): code 2. B10 and
H1 form `Net-(U2G-P1_0)` with nothing else (line 67), so P2_9 follows P1_0 (first = 1, second = 0) -> **603**. F6, G5,
C9 all in `GND` (line 11) -> **revision 0**. Port pin <-> GPIO mapping checked in the datasheet Table 3 text (P6_5
GPIO3[4] F9, P6_9 GPIO3[5] F8, P6_4 GPIO3[3] F6, P6_11 GPIO3[7] C9, P1_0 GPIO0[4] H1, P2_9 GPIO1[10] B10).

8hz (`app_init` `sub_10005540`, 8hz asm 15903-15997): P6_9 = 0x40, DIR3 bit 5 cleared, `B[101] != 0` -> 0x129 (297),
else **0x25B (603)**; for 603 P6_11 / P6_1 = 0x40, `rev = (B[96] != 0) << 1 | (B[103] != 0)`, then both = 0x10. A:
P6_9 GND -> 603, P6_1 / P6_11 GND -> revision 0. (8hz has no 714 at all: no `#0x2ca` compare in the image.)

No 604: the every-offset immediate scan finds no `movw` / `cmp` with #0x25C (604) in any of the five images (the only
`#0x25c` hits are pc-relative literal offsets), the model compares are only 0x129 / 0x170 / 0x25B / 0x2CA, and no image
contains the ASCII text "604". A's silk "PCB604" / "Rev B" (root `README.md`) is therefore not a firmware number;
A reads as 603 / 0.

## 6. 8hz bootloader: slot + 0x10000 when the sensor-board flash answers and DATA0 is low

**Verdict: CONFIRMED.** Source: `s-f/targets/mosaic_8hz_8_108_1_19/base/mosaic_8hz_8_108_1_19/bootloader_to_be_reconstructed.asm`
("BL asm"; image base 0x14000000, capstone on the `.bin` gives the same bytes), C
`s-f/targets/mosaic_8hz_8_108_1_19_bootloader/src/boot_select.c:195, 286-328` (`board_boot_mode`).

- Helpers (capstone): `sub_14000478(port, pin, mode, func)` -> SFSP = mode | func; `sub_1400051C(gpio, port, pin)`
  -> DIR[port] \|= 1 << pin; `sub_140004B4(gpio, port, pin, v)` -> B[port*32+pin] = v; `sub_140004E8(gpio, port, pin)`
  -> B[port*32+pin] != 0.
- `sub_14000AB8` (BL asm 2041-2186), in order: DIR0 bit 9; P1_1 = 0x45 (SSP0_MISO), P1_2 = 0x05 (MOSI), P3_0 = 0x04 (SCK),
  P2_13 = 0x00 (GPIO), P1_4 = 0x40, P1_9 = 0x10 + DIR1 bit 2, P2_10 = 0x10 + DIR0 bit 14, DIR1 bit 13 (CS output);
  SSP0 clock and init with CS = (1, 13); **P1_9 = 0 (ARESET_N low), P2_10 = 1 (FPA_EN high)**; delay 0x15F900
  (1,440,000); `sub_140011A8(SSP0)` = JEDEC read: the id is compared with a 2-entry table (0x1001E138), then
  0xFFFFFF or 0 -> NULL, any other id -> the default record 0x1001E120: so **found = any id except 0x000000 /
  0xFFFFFF** -> `mode = 2`, else 0. Then P0_0 = 0x40 (GPIO0[0] input, pull-up), `sub_14000574(100)`, read GPIO0[0]:
  **if low**: mode 2 -> **3**, mode 0 -> 1.
- Caller `sub_140006FC` (BL asm 1615-2017): `mode = sub_14000AB8()` first, then the six SPIFI pins (P3_3..P3_8 =
  0xD3 / 0xF3 / 0xD3 / 0xD3 / 0xD3 / 0x13), then `slot = sub_140005A4(0)` (the slot chooser; its constants are the
  slots 0x14030000 / 0x14050000, 0x14070000 and a record at 0x14010000), and `if (mode == 3) slot += 0x10000` (0x14000770-0x14000780: `cmp r3,#3; add.w r3,r3,#0x10000`).
  The image header at slot + 0x200 must then carry 0xA1B2C3D4. The mode byte has no other use (2 references to
  `var_D` in the function).
- On A, DATA0 = P0_0 (G2) -> L2 -> `DATA0` -> J3.15 -> P3.9: open on S206_full / S206_half (`P3.9` single-pad nets,
  `S206_full/decisions/nets.yaml` line 34, `S206_half/...` line 39) -> reads HIGH -> mode 0 / 2, so the 206 boards
  boot the slot itself; on the 304 boards P3.9 goes through L2 to the die's DATA0 (die held in reset at that moment,
  level not known) -> mode 0-3 possible. fwA1's per-board table (2.3) is consistent with this.

## 7. Which sensor each firmware drives (resolution, MCLK)

**Verdict: CONFIRMED** for all five (ff 320 x 240 / 72 MHz, 9hz 320 x 240 / 48 MHz, 8hz 206 x 156 over SPI / 60 MHz,
4.218 and 10.109 320 x 240 / 48 MHz).

MCLK (CLK0 = CLKOUT = BASE_OUT_CLK <- PLL0AUDIO). Each image has exactly one PLL0AUDIO set-up (one `movw #0x2815` per
image; every-offset scan): ff 0x10005A94, 9hz 0x10005A54, 8hz 0x100033D4, 4.218 0x10008FCC, 10.109 0x10009228. The
set-up routine (9hz 0x100091BC, capstone) writes `ctrl | 6 << 24` (input = crystal) to PLL0AUDIO_CTRL, then MDIV,
NP_DIV; ctrl 0x2815 has DIRECTI set, so N is bypassed. MDEC / PDEC decoded with the LPCOpen LFSR (scratch
`pll_decode.py`): MDEC 0xF = M 6, MDEC 0xFF = M 10 (8hz computes it: 32759 LFSR steps), PDEC 0x42 = P 2, PDEC 1 = P 3,
PDEC 2 = P 4. Fout = 2 x M x 24 MHz / (2 x P); the crystal word 0x016E3600 = 24,000,000 is in every image (ff
0x1000A3F8, 9hz 0x1000A3C0, 8hz 0x1000C7E4, 4.218 0x10000FB0, 10.109 0x10000FD8) and A's X1 is 24 MHz.

| image | MDIV / NP_DIV | M / P | MCLK | rate word in the code | frame constants | USB product string | capture |
|---|---|---|---|---|---|---|---|
| ff | 0xF / 0x42 | 6 / 2 | **72 MHz** | none (the struct's rate field is left unset) | 0x15B58 = 88,920 = 342 x 260 (literals 0x10001378, 0x100041B8); 260 / 342 immediates | "PIR324 Thermal Camera" (UTF-16 at 0x1000B2FC) | SGPIO (13 literals 0x40101000) |
| 9hz | 0xF / 0x1 | 6 / 3 | **48 MHz** | 48,000,000 at 0x10005AA0 | same (0x10001394, 0x10004178) | "PIR324 Thermal Camera" | SGPIO |
| 4.218 | 0xF / 0x1 | 6 / 3 | **48 MHz** | 48,000,000 at 0x10009018 | same (0x100048A8, 0x10007840) | "PIR324 Thermal Camera" | SGPIO; no SSP |
| 10.109 | 0xF / 0x1 | 6 / 3 | **48 MHz** | 48,000,000 at 0x10009274 | same (0x10004934, 0x100079CC) | "PIR324 Thermal Camera" | SGPIO; SSP0 only as master for the flash |
| 8hz | computed 0xFF / 0x302002 | 10 / 4 | **60 MHz** | 60,000,000 at 0x10003450 | 0x7EC0 = 32,448 = 208 x 156 (`movw` at 0x1000414E), 208 / 156 immediates | "PIR206 Thermal Camera" (0x1000AE70), "Seek Thermal 32K Firmware" | SSP0 14-bit **slave** (CR0 0x8D, CR1 MS) + SCT; no SGPIO literal |

So the 304 images carry a 342 x 260 buffer (the 320 x 240 die plus its margins, as fwA2 says) and capture with
SGPIO; the 8hz image carries 208 x 156 buffers (the 206 x 156 "32K" die) and reads the die as an SPI slave. The
10.109 file name's "206x156" does not match its code (fwA2's point): same PLL, frame constants, product string and
capture path as 4.218.

## Where I am

Done 2026-12-10: items 1-7 and the Summary. Nothing open for this review.
Tools: capstone 5.0.7 (user site-packages) with the PCB venv's Python. Scratch `work/fw_pins/rv2/`: `rvdis.py`,
`scan_imm.py`, `pll_decode.py`, `strs.py`, the normalised listings `x*.norm` (xflash_bus_power_up) and `pi_*.norm`
(peripherals_init), `ff_app_init_head.txt`, `a9.txt`, `a10109.txt`, `models_*.txt`, `ds.txt` (datasheet text).
Possible follow-up, not asked here: whether EMC_CLK3 on K6 toggles out of reset (UM10503, not on disk).
