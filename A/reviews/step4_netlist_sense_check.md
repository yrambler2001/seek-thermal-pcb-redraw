# Step 4: netlist sense check against the datasheets (board A)

Reviewer: datasheet sense checker (agent), 2026-11-22. Independent of the photo readings: only the merged netlist
(`work/A/nets_team1_all.txt`, team 1 = team 2), the part list and the datasheets were used. The agent could not
write files of this kind, so the orchestrator saved this report from its final message: sections 3 and 6 are the
agent's own generated tables (copied unchanged from its scratch files); the other sections are its text, with the
per-part tables of section 4 condensed by the orchestrator (all their verdicts were "ok" except C3).

## Result in short

- **No sign of a reading error.** Every pin whose function a datasheet fixes is on the net it must be on: all 5
  supply balls on one rail, all 6 VSSIO balls on GND; XTAL1 / XTAL2 on the crystal's 1 / 3 diagonal with their
  load caps; USB0 D+ / D- / VBUS / ID through the ECMF02 flow-through filter to J2 in micro-USB order; USB0_RREF
  12k to GND, VDDA / VSSA through 10R / 0R with their cap; the 6 SPIFI pins on the 6 matching flash pins; JTAG,
  reset and DBGEN with their 10k pull-ups and J1; U1 and U4 complete. About 40 independent matches.
- **No part looks mirrored or rotated** (section 5).
- **0 wrong, 8 odd.** The original design does all 8; both teams read them as clean copper. None needs a change
  in the netlist. Items 2, 3, 4 are worth one more look on the photo.
- **U4 output: 2.28 V with R24 = 237k, 2.79 V with R24 = 182k** (VOUT = 0.6 V x (1 + 665k / R24)). The
  datasheets favour 182k (section 2).

## 1. Odd or wrong (most important first)

1. **odd: USB0 analog supply below its range.** U2.D1 (USB0_VDDA3V3_DRIVER) and U2.D2 (USB0_VDDA3V3), with C13.2,
   are fed from U1.1 (LP5907-2.8 OUT) through ferrite L6 (L6.1 on +2V8 with U5.8, C2.1, C22.1; In4 has a separate
   plane region for +2V8: VU055 / VL026 / VL051). LPC4330 Table 10: these pins need 3.0 V min (3.3 typ, 3.6 max).
   The reading is unambiguous, so this is the original's design: the USB HS PHY runs at 2.8 V. With R24 = 182k
   the board has no rail above 2.8 V at all.
2. **odd: boot pins.** U2.C6 = P2_8 (BOOT2) is tied to VDD (dogbone to VU044 on the In4 VDD plane). U2.B10 = P2_9
   (BOOT3) goes only to U2.H1 = P1_0 (long F.Cu trace along the top edge, x ~505, round J1.1, through VL011);
   both have pull-ups at reset -> BOOT3 reads HIGH. BOOT1 = P1_2 (K1) -> J3.22; BOOT0 = P1_1 (K2) -> R2 100R ->
   J3.12. Pin code (P2_9 P2_8 P1_2 P1_1) = 1 1 x x is not a mode in Table 5 (only 0000 .. 1000 defined); the
   SPIFI boot (0001) the U5 wiring is made for is impossible with P2_8 high. Only makes sense with programmed OTP
   BOOT_SRC bits (Table 4). Worth one more look at the C6 - VU044 dogbone and the B10 - H1 trace. P2_7 (C10) on
   VDD is fine (no ISP entry at reset).
3. **odd: CLK2 grounded.** U2.K6 (CLK2) is in one F.Cu copper area with VSSIO U2.J6 and VU045 (both teams), plus a
   dead-end stub east of K6. Table 3: CLK2 reset state "O; PU" (EMC_CLK3 output); driving high into GND would be a
   short. Probably harmless if the EMC clock stays off. Worth a look on F.Cu at K6.
4. **odd: C3 between two signal nets.** C3.1 on J3_6 (J3.6, U2.D8 = P2_3, R8.2 -> R8 100R -> U2.H10 = P1_17);
   C3.2 on J3_8 (J3.8, U2.D9 = P2_4, R9.2 -> R9 100R -> U2.D10 = P2_5). With 0.1 uF: a differential RC low-pass
   (200R, f-3dB ~ 8 kHz) -- can be deliberate (PWM to analog, audio); wrong if J3.6 / J3.8 carry I2C1 SDA / SCL or
   USART3 TXD / RXD. Ask the user about C3's value and whether it is fitted.
5. **odd (for 237k only): U4 output voltage** (section 2).
6. **odd: P2_9 joined to P1_0 only** (B10 - H1, item 2): harmless (both inputs at reset), no visible purpose.
7. **odd (minor): unused GPIOs tied to GND:** U2.C9 (P6_11), F6 (P6_4), F8 (P6_9), G5 (P6_1) -- reset state
   "N; PU": ~60 uA pull-up current each; firmware must never drive them high.
8. **odd (minor): J3 pins shared by 2 - 3 MCU balls without resistors** (deliberate pin sharing; all inputs at
   reset): J3.10 = P1_9 (J5) + P1_6 (K4); J3.16 = P2_13 (A10) + P1_4 (J2); J3.19 = P1_5 (J4) + P1_11 (J7) + P1_12
   (K7); J3.20 = P3_0 (A8) + P1_3 (J1); J3.21 = P1_13 (H8) + P6_2 (J9) + P1_20 (K10). J3.6 / J3.8 do the same with
   100R (R8 / R9) on the second pin.

Checked and fine, worth knowing: L4 (600R) in the cable ground (J2.5 -> L4 -> GND) and L1 in VBUS; U4 MODE driven
by P1_10 (H6) with R1 pull-down (the pin's reset pull-up wins: forced PWM until firmware sets it); VBAT (C5) open
is allowed (RTC from VDDREG via the internal switch, datasheet 7.22.9); J1 has no VTref pad (1 TCK, 2 TMS, 3 TDI,
4 TDO, 5 RESET, 6 GND, 7 VBUS, 8 GND, 9 D+, 10 D-), TP7 is on VDD; J3.4 is J3's only supply pin (VIN_LDO);
unused balls that should be connected: none (TRST B4, RTCX2 B5, RTC_ALARM C3, VBAT C5, I2C0 D6 / E6, USB1 E9 /
E10, 11 GPIOs A9 B9 F7 F9 G4 G6 H4 H5 H7 J10 K9: all may be open).

## 2. U4 output voltage (TPS62590, VREF 0.6 V; VOUT = VREF x (1 + R19 / R24))

R19 = 665k from VDD (R19.2) to FB (R19.1); R24 from FB (R24.1) to GND (R24.2); C23 22 pF across R19.

| R24 | VOUT nominal | with 1 % resistors, VFB +-2.5 % | vs LPC4330 VDDREG / VDDIO / VDDA 2.2 - 3.6 V | vs flash on +2V8 |
|---|---|---|---|---|
| 237k | 2.28 V | 2.19 - 2.38 V | in range nominally; low end at the 2.2 V limit | MCU I/O 0.5 V below the flash |
| 182k | 2.79 V | 2.68 - 2.91 V | comfortable | same level |

R19 + R24 below TI's ~1 MOhm limit; C23 22 pF = TI's feed-forward value; L8 2.2 uH = TI's optimum; EN tied to VIN
(always on), VIN 5 V inside 2.5 - 5.5 V. Output capacitance: TI wants 4.7 - 22 uF (>= 3.5 uF effective): with C8
= 0.1 uF (user's list) only C6 4.7 uF remains (~2 - 3 uF at DC bias) -> C8 = 4.7 uF (parts.yaml) makes sense.
Verdict: both work; 182k gives margin and one logic level for the whole board (TI's own R2 value).

## 3. U2 (LPC4330FET100), ball by ball (agent's table)

| Ball | Function (TFBGA100) | Net (suggested) | Other pads on the net | Verdict | Comment |
|---|---|---|---|---|---|
| A1 | ADC0_1/ADC1_1: ADC ch 1 | GND | (52 pads) | ok | unused analog input tied to GND |
| A2 | ADC0_0/ADC1_0/DAC: ADC ch 0 / DAC | GND | (52 pads) | ok | unused analog input tied to GND |
| A3 | ADC0_3/ADC1_3: ADC ch 3 | GND | (52 pads) | ok | unused analog input tied to GND |
| A4 | WAKEUP0: wake-up input, no internal pull-up | GND | (52 pads) | ok | unused; no internal pull-up, so it must be tied -- GND is right |
| A5 | RTCX1: RTC 32 kHz osc in | GND | (52 pads) | ok | RTC oscillator unused: RTCX1 grounded, RTCX2 open |
| A6 | DBGEN: JTAG control, internal 50k pull-up | DBGEN | R3.5 | ok | R3 10k pull-up to VDD = functional mode (datasheet option "pull up to VDDIO") |
| A7 | P3_3: SPIFI_SCK (SSP0_SCK) | SPIFI_SCK | U5.6 | ok | the matching SPIFI pin of U5 |
| A8 | P3_0: SSP0_SCK, I2S0_RX_SCK | J3_20 | J3.20, U2.J1 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| A9 | P2_11: GPIO1[11], CTOUT_5, U2_RXD | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| A10 | P2_13: U2_DIR, CTIN_4, GPIO1[13] | J3_16 | J3.16, U2.J2 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| B1 | XTAL1: oscillator input | XTAL1 | C20.2, X1.1 | ok | crystal X1 (1 / 3 diagonal) + 18 pF load cap to GND |
| B2 | VDDA: analog supply / ADC ref | VDDA | C12.2, R25.2 | ok | R25 10R from VDD + C12 0.1 uF to VSSA |
| B3 | ADC0_2/ADC1_2: ADC ch 2 | GND | (52 pads) | ok | unused analog input tied to GND |
| B4 | TRST: JTAG reset, internal pull-up | (unconnected) | -- | ok | open: internal pull-up keeps the TAP out of reset |
| B5 | RTCX2: RTC 32 kHz osc out | (unconnected) | -- | ok | open (RTC oscillator unused) |
| B6 | RESET: external reset, no internal pull-up | RESET_N | C19.1, J1.5, R3.6 | ok | R3 10k pull-up + C19 0.1 uF + J1.5 (needed: no internal pull-up) |
| B7 | P3_5: SPIFI_SIO2 | SPIFI_SIO2 | U5.3 | ok | the matching SPIFI pin of U5 |
| B8 | P3_4: SPIFI_SIO3 | SPIFI_SIO3 | U5.7 | ok | the matching SPIFI pin of U5 |
| B9 | P2_12: GPIO1[12], CTOUT_4, EMC_A3 | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| B10 | P2_9: GPIO1[10] / boot pin BOOT3 | P2_9_P1_0 | U2.H1 | odd | joined only to P1_0 (H1) by a long F.Cu trace through VL011; both pins have pull-ups at reset -> BOOT3 reads HIGH |
| C1 | XTAL2: oscillator output | XTAL2 | C21.1, X1.3 | ok | crystal X1 (1 / 3 diagonal) + 18 pF load cap to GND |
| C2 | VSSA: analog ground | VSSA | C12.1, R26.2 | ok | R26 0R to GND + C12 |
| C3 | RTC_ALARM: RTC alarm output | (unconnected) | -- | ok | output, open |
| C4 | TMS/SWDIO: JTAG TMS / SWDIO | TMS_SWDIO | J1.2, R3.7 | ok | R3 10k pull-up + J1.2 |
| C5 | VBAT: RTC supply | (unconnected) | -- | ok (minor) | open: the RTC domain then runs from VDDREG through the internal power switch (datasheet 7.22.9; "VBAT floating" is a characterised condition); many designs tie it to VDD |
| C6 | P2_8: GPIO / boot pin BOOT2 (Table 5) | VDD | (24 pads) | odd | boot pin tied hard to VDD (dogbone to VU044 on the In4 VDD plane); with B10 high the pin code is 11xx, not in Table 5 -> needs a programmed OTP BOOT_SRC |
| C7 | P3_6: SPIFI_MISO / SIO1 | SPIFI_MISO | U5.2 | ok | the matching SPIFI pin of U5 |
| C8 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| C9 | P6_11: GPIO3[7], EMC_CKEOUT0 | GND | (52 pads) | odd (minor) | unused GPIO tied to GND (reset state input + pull-up: ~60 uA each); firmware must never drive it high |
| C10 | P2_7: GPIO0[7]; LOW at reset = ISP via USART0 | VDD | (24 pads) | ok | tied to VDD: never enters ISP at reset |
| D1 | USB0_VDDA3V3_DRIVER: USB0 3.3 V driver supply | USB0_VDDA3V3 | C13.2, L6.2, U2.D2 | odd | fed from U1 LP5907-2.8 via L6: 2.8 V, datasheet range 3.0-3.6 V (Table 10) |
| D2 | USB0_VDDA3V3: USB0 3.3 V supply | USB0_VDDA3V3 | C13.2, L6.2, U2.D1 | odd | fed from U1 LP5907-2.8 via L6: 2.8 V, datasheet range 3.0-3.6 V (Table 10) |
| D3 | USB0_VSSA_TERM: USB0 analog ground (termination) | USB0_VSSA | L7.2, U2.F2 | ok | both USB0 analog grounds together, L7 ferrite to GND |
| D4 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| D5 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| D6 | I2C0_SCL: I2C0 SCL (open drain) | (unconnected) | -- | ok | unused open-drain pins, open |
| D7 | P3_7: SPIFI_MOSI / SIO0 | SPIFI_MOSI | U5.5 | ok | the matching SPIFI pin of U5 |
| D8 | P2_3: I2C1_SDA, U3_TXD (boot USART3), CTIN_1, T3_MAT0 | J3_6 | C3.1, J3.6, R8.2 | odd | J3 pin + C3 to the other line (J3_6 / J3_8); see the list above |
| D9 | P2_4: I2C1_SCL, U3_RXD (boot USART3), CTIN_0, T3_MAT1 | J3_8 | C3.2, J3.8, R9.2 | odd | J3 pin + C3 to the other line (J3_6 / J3_8); see the list above |
| D10 | P2_5: CTIN_2, T3_MAT2, USB1_VBUS, ADCTRIG1 | P2_5 | R9.1 | ok | second MCU pin on J3_6 / J3_8 through 100R (R8 / R9): sensible protection |
| E1 | USB0_DP: USB0 D+ | USB0_DP | L3.6 | ok | MCU side of the L3 common-mode filter (flow-through) |
| E2 | USB0_DM: USB0 D- | USB0_DM | L3.7 | ok | MCU side of the L3 common-mode filter (flow-through) |
| E3 | USB0_VBUS: USB0 VBUS sense (5 V tolerant) | VBUS | J1.7, J2.1, L1.1, L3.1 | ok | VBUS direct (J2.1, L3.1, J1.7); pin is 5 V tolerant |
| E4 | VDDREG: main regulator supply | VDD | (24 pads) | ok | VDDREG / VDDIO all on one rail (datasheet: tie them together) |
| E5 | VDDREG: main regulator supply | VDD | (24 pads) | ok | VDDREG / VDDIO all on one rail (datasheet: tie them together) |
| E6 | I2C0_SDA: I2C0 SDA (open drain) | (unconnected) | -- | ok | unused open-drain pins, open |
| E7 | P3_8: SPIFI_CS | SPIFI_CS | U5.1 | ok | the matching SPIFI pin of U5 |
| E8 | P2_10: U2_TXD, CTOUT_2 | J3_14 | J3.14 | ok | direct to one J3 pin |
| E9 | USB1_DP: USB1 D+ (FS) | (unconnected) | -- | ok | USB1 unused, open |
| E10 | USB1_DM: USB1 D- (FS) | (unconnected) | -- | ok | USB1 unused, open |
| F1 | USB0_ID: USB0 ID | USB0_ID | J2.4, L3.4 | ok | J2.4 + L3.4 (ID) |
| F2 | USB0_VSSA_REF: USB0 analog ground (reference) | USB0_VSSA | L7.2, U2.D3 | ok | both USB0 analog grounds together, L7 ferrite to GND |
| F3 | USB0_RREF: 12.0k 1 % to ground | USB0_RREF | R22.1 | ok | R22 12k 1 % to GND (the datasheet value) |
| F4 | VDDREG: main regulator supply | VDD | (24 pads) | ok | VDDREG / VDDIO all on one rail (datasheet: tie them together) |
| F5 | P2_2: U0_UCLK | P2_2 | L5.3 | ok | through one L5 bead line each to the J3 odd row |
| F6 | P6_4: GPIO3[3], U0_TXD, EMC_CAS | GND | (52 pads) | odd (minor) | unused GPIO tied to GND (reset state input + pull-up: ~60 uA each); firmware must never drive it high |
| F7 | P3_1: I2S0_TX_WS, I2S0_RX_WS, CAN0_RD | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| F8 | P6_9: GPIO3[5], EMC_DYCS0 | GND | (52 pads) | odd (minor) | unused GPIO tied to GND (reset state input + pull-up: ~60 uA each); firmware must never drive it high |
| F9 | P6_5: GPIO3[4], CTOUT_6, U0_RXD | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| F10 | VDDIO: I/O supply | VDD | (24 pads) | ok | VDDREG / VDDIO all on one rail (datasheet: tie them together) |
| G1 | P0_1: SSP1_MOSI, GPIO0[1] | P0_1 | L2.7 | ok | through one L2 bead line each to the J3 odd row |
| G2 | P0_0: SSP1_MISO, GPIO0[0] | P0_0 | L2.8 | ok | through one L2 bead line each to the J3 odd row |
| G3 | TDI: JTAG TDI | TDI | J1.3 | ok | to J1 (debug pads) |
| G4 | P1_7: GPIO1[0], U1_DSR, CTOUT_13 | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| G5 | P6_1: GPIO3[0], EMC_DYCS1 | GND | (52 pads) | odd (minor) | unused GPIO tied to GND (reset state input + pull-up: ~60 uA each); firmware must never drive it high |
| G6 | P3_2: I2S0_TX_SDA, I2S0_RX_SDA, CAN0_TD | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| G7 | P2_1: U0_RXD (boot USART0) | U0_RXD | L5.2 | ok | through one L5 bead line each to the J3 odd row |
| G8 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| G9 | P2_6: U0_DIR | P2_6 | L5.4 | ok | through one L5 bead line each to the J3 odd row |
| G10 | P2_0: U0_TXD (boot USART0) | U0_TXD | L5.1 | ok | through one L5 bead line each to the J3 odd row |
| H1 | P1_0: GPIO0[4], CTIN_3, SSP0_SSEL | P2_9_P1_0 | U2.B10 | odd | joined only to P2_9 (B10); no other load |
| H2 | TCK/SWDCLK: JTAG TCK / SWCLK (floating, no pull) | TCK_SWCLK | J1.1, R3.8 | ok | R3 10k pull-up + J1.1 (TCK floats otherwise) |
| H3 | TDO/SWO: JTAG TDO / SWO | TDO_SWO | J1.4 | ok | to J1 (debug pads) |
| H4 | PF_4: SSP1_SCK, GP_CLKIN, TRACECLK | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| H5 | P1_8: GPIO1[1], U1_DTR, CTOUT_12 | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| H6 | P1_10: GPIO1[3], SD_DAT1 | BUCK_MODE | R1.1, U4.2 | ok | drives U4 MODE; R1 pull-down (the pin has its own reset pull-up, which beats R1: MODE is high = forced PWM until firmware sets it) |
| H7 | P6_0: I2S0_RX_MCLK, I2S0_RX_SCK | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| H8 | P1_13: U1_TXD, SD_CD, GPIO1[6] | J3_21 | J3.21, U2.J9, U2.K10 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| H9 | P1_16: U2_RXD, GPIO0[3] | P1_16 | L2.5 | ok | through one L2 bead line each to the J3 odd row |
| H10 | P1_17: GPIO0[12], U2_UCLK, ENET_MDIO, T0_CAP3, CAN1_TD | P1_17 | R8.1 | ok | second MCU pin on J3_6 / J3_8 through 100R (R8 / R9): sensible protection |
| J1 | P1_3: SSP1_MISO, GPIO0[10] | J3_20 | J3.20, U2.A8 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J2 | P1_4: SSP1_MOSI, GPIO0[11] | J3_16 | J3.16, U2.A10 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J3 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| J4 | P1_5: SSP1_SSEL, EMC_CS0, SD_POW, GPIO1[8] | J3_19 | J3.19, U2.J7, U2.K7 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J5 | P1_9: U1_RTS, SD_DAT0, GPIO1[2] | J3_10 | J3.10, U2.K4 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J6 | VSSIO: ground | GND | (52 pads) | ok | VSSIO on GND |
| J7 | P1_11: U1_CTS, SD_DAT2, GPIO1[4] | J3_19 | J3.19, U2.J4, U2.K7 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J8 | P1_14: U1_RXD, GPIO1[7] | J3_23 | J3.23 | ok | direct to one J3 pin |
| J9 | P6_2: U0_DIR, I2S0_RX_SDA, GPIO3[1] | J3_21 | J3.21, U2.H8, U2.K10 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| J10 | P1_18: GPIO0[13], U2_DIR, ENET_TXD0 | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| K1 | P1_2: GPIO0[9] / boot pin BOOT1, SSP0_MOSI | J3_22 | J3.22 | ok | BOOT1 straight to J3.22 (the mating board can strap it) |
| K2 | P1_1: GPIO0[8] / boot pin BOOT0, SSP0_MISO | P1_1_BOOT0 | R2.1 | ok | BOOT0 via R2 100R to J3.12 |
| K3 | CLK0: CLKOUT, EMC_CLK0, SD_CLK, SSP1_SCK (reset state O) | CLK0 | R4.1 | ok | clock out through R4 100R series resistor to J3.18 |
| K4 | P1_6: SD_CMD, EMC_WE, GPIO1[9] | J3_10 | J3.10, U2.J5 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| K5 | VDDIO: I/O supply | VDD | (24 pads) | ok | VDDREG / VDDIO all on one rail (datasheet: tie them together) |
| K6 | CLK2: CLKOUT, EMC_CLK3, SD_CLK (reset state O) | GND | (52 pads) | odd | tied to GND (one copper area with J6 / VU045); CLK2 reset state is "O" (output, EMC_CLK3): a high level would be a short |
| K7 | P1_12: U1_DCD, SD_DAT3, GPIO1[5] | J3_19 | J3.19, U2.J4, U2.J7 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |
| K8 | P1_15: U2_TXD, GPIO0[2] | P1_15 | L2.6 | ok | through one L2 bead line each to the J3 odd row |
| K9 | P1_19: SSP1_SCK, CLKOUT, I2S0_RX_MCLK | (unconnected) | -- | ok | unused GPIO, open (reset state: input buffer off, pull-up) |
| K10 | P1_20: SSP1_SSEL, ENET_TXD1, GPIO0[15] | J3_21 | J3.21, U2.H8, U2.J9 | odd (minor) | shares a J3 pin directly with other MCU ball(s); fine while only one of them is an output |

## 4. Other parts, pin by pin (condensed; every verdict "ok" unless said)

- **U1 LP5907SNX-2.8** (1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad): U1.1 OUT on +2V8 (C2 2.2 uF, C22, L6.1, U5.8);
  U1.2 / U1.5 GND; U1.3 EN + U1.4 IN on VIN_LDO (C14 1 uF, L27.1, J3.4): always on.
- **U4 TPS62590DRV** (1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND, EP): SW -> L8.2 (L8.1 on VDD); MODE on R1.1 + U2.H6;
  FB on R19.1 / R24.1 / C23.1; EN + VIN on VIN (C1 4.7 uF, L1.2 from VBUS, L27.2 to VIN_LDO); GND + EP on GND.
- **U5 W25Q32JV** (1 /CS, 2 DO, 3 /WP, 4 GND, 5 DI, 6 CLK, 7 /HOLD, 8 VCC): 1 -> E7 SPIFI_CS, 2 -> C7 SPIFI_MISO,
  3 -> B7 SPIFI_SIO2, 4 GND, 5 -> D7 SPIFI_MOSI, 6 -> A7 SPIFI_SCK, 7 -> B8 SPIFI_SIO3, 8 VCC on +2V8 (2.7 - 3.0 V
  allowed, max clock 104 MHz there).
- **X1 Murata XRCGB24M** ((1) / (3) crystal, others no connect, CL 6 pF): X1.1 XTAL1 (U2.B1, C20.2), X1.3 XTAL2
  (U2.C1, C21.1), X1.2 / X1.4 open.
- **L3 ECMF02-4CMX8**: L3.1 (dot) VBUS; L3.2 D- in (J2.2, J1.10); L3.3 D+ in (J2.3, J1.9); L3.4 ID (J2.4, U2.F1);
  L3.5 / L3.8 GND; L3.6 D+ out (U2.E1); L3.7 D- out (U2.E2). Flow-through 2 <-> 7, 3 <-> 6 confirmed; J2.1 - J2.4
  in line with L3.1 - L3.4.
- **J2 59453**: 1 VBUS, 2 D-, 3 D+, 4 ID, 5 cable GND -> L4 -> GND (micro-USB order, pin 1 at -x consistent); MP
  tabs open.
- **R3 4 x 10k, isolated pairs**: 1-8 VDD / TCK, 2-7 VDD / TMS, 3-6 VDD / RESET_N (RC 10k x C19 0.1 uF = 1 ms), 4-5
  VDD / DBGEN: four pull-ups, consistent with an isolated array.
- **L5 / L2 BK20104 bead arrays** (lines 1-8, 2-7, 3-6, 4-5): each line one MCU ball <-> one J3 odd pin. L5: G10
  U0_TXD -> J3.7, G7 U0_RXD -> J3.5, F5 P2_2 -> J3.3, G9 P2_6 -> J3.1; L2: G2 P0_0 -> J3.15, G1 P0_1 -> J3.13, K8
  P1_15 -> J3.11, H9 P1_16 -> J3.9.
- **J1** (user's 2 x 5): 1 TCK, 2 TMS, 3 TDI, 4 TDO, 5 RESET_N, 6 GND, 7 VBUS, 8 GND, 9 USB D+, 10 USB D-.
- **J3 DF40C**: 2 / 17 / 24 GND, 4 VIN_LDO, odd pins via L5 / L2 beads, 6 / 8 / 10 / 16 / 19 / 20 / 21 see section 1,
  12 -> R2 -> BOOT0, 14 -> E8, 18 -> R4 -> CLK0, 22 -> K1 BOOT1, 23 -> J8. No polarity (not checkable).
- **Passives**: C1 VIN / GND, C2 +2V8 / GND, **C3 J3_6 / J3_8 (odd)**, C6 / C8 / C9 / C10 / C24-C27 VDD / GND, C12
  VDDA / VSSA, C13 USB0_VDDA3V3 / GND, C14 VIN_LDO / GND, C19 RESET_N / GND, C20 XTAL1 / GND, C21 XTAL2 / GND, C22
  +2V8 / GND, C23 BUCK_FB / VDD, R1 BUCK_MODE / GND, R2 / R4 / R8 / R9 100R series, R19 BUCK_FB / VDD, R22 12k 1 %
  USB0_RREF / GND, R24 BUCK_FB / GND, R25 10R VDD / VDDA, R26 0R GND / VSSA, L1 VBUS / VIN, L4 GND / cable GND, L6
  +2V8 / USB0_VDDA3V3, L7 GND / USB0_VSSA, L8 VDD / BUCK_SW, L27 VIN_LDO / VIN, TP7 VDD, H1 GND.

## 5. Pin numbering: is any part mirrored or rotated?

No. U2: ~30 independent ball-function matches (supplies, grounds, XTAL, USB0, SPIFI, JTAG, RESET, DBGEN) -- any
90 / 180 / 270 deg or mirror error would scatter them. U5: 8 of 8 pins match (a column mirror would put GND on DI
and VCC on /CS). U4: SW on the inductor, FB on the divider, EN + VIN together (180 deg would put SW on EN / VIN).
U1: OUT on 1 with the load, EN + IN on 3 / 4 (a mirror would put the output on GND). X1: crystal on 1 / 3 (90 deg
would use 2 / 4). L3: VBUS on the dot pin, flow-through, GND on 5 / 8 (a mirror would swap VBUS and ID). J2:
micro-USB order. R3 / L2 / L5: straight-across pairs, a 180 deg turn maps each pair onto itself (pin-1 choice not
distinguishable electrically). J3: no polarity. J1: the user's numbering; JTAG order plausible.

## 6. Suggested net names (all 67 sets with 2+ pads; agent's table)

Supplies: GND, VDD (buck output; voltage-neutral until R24 is decided), +2V8 (U1 output), VBUS, VIN (VBUS after
L1, feeds U4), VIN_LDO (behind L27, feeds U1); local: USB0_VDDA3V3, VDDA, VSSA, USB0_VSSA, USB_GND_CONN.

| # | Pads | Suggested name | Reason |
|---|---|---|---|
| 1 | 52 pads: C1.1, C10.2, C13.1, C14.1, C19.2, C2.2, C20.1, C21.2, C22.2, C24.1, C25.2, C26.1, C27.1, C6.1, C8.1, C9.2, H1.1, J1.6, J1.8, J3.17, J3.2, J3.24, L3.5, L3.8, L4.1, L7.1, R1.2, R22.2, R24.2, R26.1, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.C8, U2.C9, U2.D4, U2.D5, U2.F6, U2.F8, U2.G5, U2.G8, U2.J3, U2.J6, U2.K6, U4.6, U4.7, U5.4 | **GND** | all VSSIO balls, U1/U4/U5 GND + EPs, H1, J1.6/8, J3.2/17/24, L3 GND pins, every decoupling cap's return |
| 2 | 24 pads: C10.1, C23.2, C24.2, C25.1, C26.2, C27.2, C6.2, C8.2, C9.1, L8.1, R19.2, R25.1, R3.1, R3.2, R3.3, R3.4, TP7.1, U2.C10, U2.C6, U2.E4, U2.E5, U2.F10, U2.F4, U2.K5 | **VDD** | U4 buck output (L8.1, R19 top): VDDREG E4/E5/F4 + VDDIO F10/K5, pull-ups R3.1-4, R25 to VDDA, TP7; 2.28 V (R24 237k) or 2.79 V (R24 182k) -- a voltage name (+2V3 / +2V8) only once R24 is decided |
| 3 | C14.2, J3.4, L27.1, U1.3, U1.4 | **VIN_LDO** | U1 IN (4) + EN (3), C14 1 uF; fed from VIN through L27 (2.2 uH LC filter) and from J3.4 |
| 4 | C2.1, C22.1, L6.1, U1.1, U5.8 | **+2V8** | U1 LP5907-2.8 OUT (1): C2 2.2 uF, C22, flash VCC U5.8, L6 to the USB0 analog supply |
| 5 | J1.7, J2.1, L1.1, L3.1, U2.E3 | **VBUS** | J2.1 (micro-USB pin-1 order), L3.1 (ECMF VBUS), USB0_VBUS E3, J1.7, L1 input |
| 6 | C1.2, L1.2, L27.2, U4.4, U4.5 | **VIN** | VBUS after ferrite L1: U4 VIN (5) + EN (4), C1 4.7 uF, L27 to VIN_LDO |
| 7 | C19.1, J1.5, R3.6, U2.B6 | **RESET_N** | U2 RESET B6, 10k pull-up R3.6, C19 0.1 uF to GND, J1.5 |
| 8 | C3.1, J3.6, R8.2, U2.D8 | **J3_6** | J3.6: P2_3 (D8) direct, P1_17 (H10) via R8 100R, C3 to J3_8 |
| 9 | C3.2, J3.8, R9.2, U2.D9 | **J3_8** | J3.8: P2_4 (D9) direct, P2_5 (D10) via R9 100R, C3 to J3_6 |
| 10 | J1.2, R3.7, U2.C4 | **TMS_SWDIO** | U2 TMS/SWDIO C4, 10k pull-up R3.7, J1.2 |
| 11 | J3.16, U2.A10, U2.J2 | **J3_16** | J3.16: P2_13 (A10) + P1_4 (J2, SSP1_MOSI) |
| 12 | J3.19, U2.J4, U2.J7, U2.K7 | **J3_19** | J3.19: P1_5 (J4, SSP1_SSEL) + P1_11 (J7) + P1_12 (K7) |
| 13 | J3.20, U2.A8, U2.J1 | **J3_20** | J3.20: P3_0 (A8, SSP0_SCK) + P1_3 (J1, SSP1_MISO) |
| 14 | J3.21, U2.H8, U2.J9, U2.K10 | **J3_21** | J3.21: P1_13 (H8, U1_TXD) + P6_2 (J9) + P1_20 (K10, SSP1_SSEL) |
| 15 | C13.2, L6.2, U2.D1, U2.D2 | **USB0_VDDA3V3** | USB0_VDDA3V3_DRIVER D1 + USB0_VDDA3V3 D2, C13 0.1 uF, L6 from +2V8 |
| 16 | C23.1, R19.1, R24.1, U4.3 | **BUCK_FB** | U4 FB (3): R19 665k to VDD, R24 to GND, C23 22 pF feed-forward |
| 17 | J1.10, J2.2, L3.2 | **USB_DM_CONN** | connector-side D-: J2.2, J1.10, L3.2 (ECMF D- in) |
| 18 | J1.9, J2.3, L3.3 | **USB_DP_CONN** | connector-side D+: J2.3, J1.9, L3.3 (ECMF D+ in) |
| 19 | J3.10, U2.J5, U2.K4 | **J3_10** | J3.10: P1_9 (J5, SD_DAT0) + P1_6 (K4, SD_CMD) |
| 20 | R1.1, U2.H6, U4.2 | **BUCK_MODE** | U4 MODE (2): R1 pull-down, driven by P1_10 (H6) |
| 21 | R3.5, U2.A6 | **DBGEN** | U2 DBGEN A6, 10k pull-up R3.5 |
| 22 | C12.1, R26.2, U2.C2 | **VSSA** | U2 VSSA C2, R26 0R to GND, C12 |
| 23 | C12.2, R25.2, U2.B2 | **VDDA** | U2 VDDA B2, R25 10R from VDD, C12 |
| 24 | J1.1, R3.8, U2.H2 | **TCK_SWCLK** | U2 TCK/SWDCLK H2, 10k pull-up R3.8, J1.1 |
| 25 | J1.3, U2.G3 | **TDI** | U2 TDI G3, J1.3 |
| 26 | J1.4, U2.H3 | **TDO_SWO** | U2 TDO/SWO H3, J1.4 |
| 27 | J3.1, L5.5 | **J3_1** | J3.1 -> L5 line 4-5 -> P2_6 (U0_DIR) |
| 28 | J3.11, L2.3 | **J3_11** | J3.11 -> L2 line 3-6 -> P1_15 (U2_TXD) |
| 29 | J3.12, R2.2 | **J3_12** | J3.12 -> R2 100R -> P1_1 (BOOT0) |
| 30 | J3.13, L2.2 | **J3_13** | J3.13 -> L2 line 2-7 -> P0_1 (SSP1_MOSI) |
| 31 | J3.14, U2.E8 | **J3_14** | J3.14: P2_10 (E8, U2_TXD) |
| 32 | J3.15, L2.1 | **J3_15** | J3.15 -> L2 line 1-8 -> P0_0 (SSP1_MISO) |
| 33 | J3.23, U2.J8 | **J3_23** | J3.23: P1_14 (J8, U1_RXD) |
| 34 | J3.3, L5.6 | **J3_3** | J3.3 -> L5 line 3-6 -> P2_2 (U0_UCLK) |
| 35 | J3.5, L5.7 | **J3_5** | J3.5 -> L5 line 2-7 -> P2_1 (U0_RXD) |
| 36 | J3.7, L5.8 | **J3_7** | J3.7 -> L5 line 1-8 -> P2_0 (U0_TXD) |
| 37 | J3.9, L2.4 | **J3_9** | J3.9 -> L2 line 4-5 -> P1_16 (U2_RXD) |
| 38 | L2.5, U2.H9 | **P1_16** | MCU side of L2 line 4-5 (H9) |
| 39 | L2.6, U2.K8 | **P1_15** | MCU side of L2 line 3-6 (K8) |
| 40 | L5.1, U2.G10 | **U0_TXD** | P2_0 (G10) -> L5.1 (USART0 TXD, also the ISP/boot USART) |
| 41 | L5.2, U2.G7 | **U0_RXD** | P2_1 (G7) -> L5.2 (USART0 RXD, ISP/boot USART) |
| 42 | L5.3, U2.F5 | **P2_2** | MCU side of L5 line 3-6 (F5, U0_UCLK) |
| 43 | L5.4, U2.G9 | **P2_6** | MCU side of L5 line 4-5 (G9, U0_DIR) |
| 44 | R2.1, U2.K2 | **P1_1_BOOT0** | P1_1 (K2, boot pin) -> R2 100R |
| 45 | U2.D7, U5.5 | **SPIFI_MOSI** | P3_7 SPIFI_MOSI/SIO0 (D7) -> U5.5 DI (IO0) |
| 46 | C20.2, U2.B1, X1.1 | **XTAL1** | U2 XTAL1 B1, X1.1, C20 18 pF to GND |
| 47 | C21.1, U2.C1, X1.3 | **XTAL2** | U2 XTAL2 C1, X1.3, C21 18 pF to GND |
| 48 | J2.4, L3.4, U2.F1 | **USB0_ID** | U2 USB0_ID F1, J2.4, L3.4 (ECMF ID) |
| 49 | J3.22, U2.K1 | **J3_22** | J3.22: P1_2 (K1, BOOT1) |
| 50 | L7.2, U2.D3, U2.F2 | **USB0_VSSA** | USB0_VSSA_TERM D3 + USB0_VSSA_REF F2, L7 ferrite to GND |
| 51 | L8.2, U4.1 | **BUCK_SW** | U4 SW (1) -> L8 |
| 52 | R22.1, U2.F3 | **USB0_RREF** | U2 USB0_RREF F3 -> R22 12k 1% to GND |
| 53 | R4.1, U2.K3 | **CLK0** | U2 CLK0 K3 -> R4 100R (series termination) |
| 54 | R8.1, U2.H10 | **P1_17** | H10 -> R8 100R -> J3_6 |
| 55 | R9.1, U2.D10 | **P2_5** | D10 -> R9 100R -> J3_8 |
| 56 | U2.A7, U5.6 | **SPIFI_SCK** | P3_3 SPIFI_SCK (A7) -> U5.6 CLK |
| 57 | U2.B10, U2.H1 | **P2_9_P1_0** | P2_9 (B10, BOOT3) joined to P1_0 (H1) only |
| 58 | U2.B7, U5.3 | **SPIFI_SIO2** | P3_5 SPIFI_SIO2 (B7) -> U5.3 /WP (IO2) |
| 59 | U2.B8, U5.7 | **SPIFI_SIO3** | P3_4 SPIFI_SIO3 (B8) -> U5.7 /HOLD (IO3) |
| 60 | U2.C7, U5.2 | **SPIFI_MISO** | P3_6 SPIFI_MISO/SIO1 (C7) -> U5.2 DO (IO1) |
| 61 | U2.E7, U5.1 | **SPIFI_CS** | P3_8 SPIFI_CS (E7) -> U5.1 /CS |
| 62 | J2.5, L4.2 | **USB_GND_CONN** | J2.5 (cable GND) -> L4 ferrite -> GND |
| 63 | J3.18, R4.2 | **J3_18** | J3.18 -> R4 100R -> CLK0 |
| 64 | L2.7, U2.G1 | **P0_1** | MCU side of L2 line 2-7 (G1, SSP1_MOSI) |
| 65 | L2.8, U2.G2 | **P0_0** | MCU side of L2 line 1-8 (G2, SSP1_MISO) |
| 66 | L3.6, U2.E1 | **USB0_DP** | U2 USB0_DP E1 -> L3.6 (ECMF D+ out) |
| 67 | L3.7, U2.E2 | **USB0_DM** | U2 USB0_DM E2 -> L3.7 (ECMF D- out) |

The 22 single pads (no net): U2.A9, B4, B5, B9, C3, C5, D6, E6, E9, E10, F7, F9, G4, G6, H4, H5, H7, J10, K9;
X1.2, X1.4; J2.MP (both tabs). Their datasheets allow all of them to be open.

## 7. Side notes on values (not netlist; relevant to the open questions)

- **C20 / C21** (open question 1): X1's load capacitance is 6 pF (Murata 5 - 7). With 18 pF each the crystal sees
  ~11 - 14 pF (twice its CL): it oscillates but runs low by tens of ppm (inside USB's +-500 ppm). With 4 pF each it
  sees ~4 - 7 pF = its CL. So the photo note "4 pF" fits this crystal. (C23's 22 pF is TI's feed-forward range.)
- **C2 / C14** (open question 4): C14 sits on VIN_LDO (~5 V): >= 6.3 V, 10 V better. C2 sees 2.8 V. C1 (4.7 uF
  6.3 V per the list) on ~5 V works with heavy DC-bias derating; TI suggests 10 uF.
- **L1 / L4** (open question 3): both carry the whole board current (VBUS, cable ground): a power-rated bead fits;
  the 0603-size lands suit that better than a 300 mA 0402.
- **L27** (MLF1005G2R2J, ~30 mA per the list) feeds all of +2V8: USB0 HS PHY ~18 mA typ / 31 mA transmitting
  (LPC4330 p.126) plus flash reads (W25Q32JV 15 - 25 mA) can exceed 30 mA.
- **C8**: 4.7 uF (parts.yaml) keeps U4 stable; the list's 0.1 uF does not.

## 8. Sources (PDF page numbers)

- NXP LPC4350/30/20/10 Rev. 4.6: p.7 Fig 4 (ball map); Table 3 p.9 - 60 (TFBGA100 column; P2_7 ISP note p.17;
  CLK2 reset state p.56; debug / USB0 / reset / XTAL / RTC pins p.57 - 58; supply and ground pins p.58 - 60);
  Tables 4 / 5 boot modes p.64 - 65; 7.22.9 power control + Fig 9 p.82 - 83; Table 10 supply ranges and pull-up
  current p.88 - 89; USB remark p.125; USB0 supply current p.126; crystal tables p.135 - 136.
- TI TPS62590 SLVS897C: p.3 pin functions; p.5 VREF 600 mV, VFB +-2.5 %, MODE / EN VIH 1.0 V; p.11 Equation 2, R2
  180k / 360k, sum <= ~1 MOhm, C1 22 - 33 pF, L 1.5 - 4.7 uH, COUT 4.7 - 22 uF; p.16 Fig 21 (820k / 182k).
- TI LP5907 SNVS798Q: p.3 Fig 4-2 / Table 4-2.
- Winbond W25Q32JV Rev. I: p.6 Fig 1b + 3.3 pin table; 8.2 operating ranges.
- Murata JGC49-2648B: p.2 (CL 6 pF, ESR); p.3 Fig 1 (terminals).
- ST ECMF02-4CMX8 DS8677: p.1 pinout (names as in datasheets/INDEX.md; the drawing itself was not rendered).
- Amphenol 59453 drawing (no text layer; the micro-USB order of the nets supports pin 1 at -x).
- Also: Bourns CAY10 (isolated pairs), Hirose DF40 catalog (no polarity), TDK MLF1005 catalog.
