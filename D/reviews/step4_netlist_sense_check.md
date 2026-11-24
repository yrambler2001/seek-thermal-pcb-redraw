# Board D, step 4 netlist: datasheet sense check

Checked on 2026-11-24 by the datasheet sense checker.
Input: `work\D\nets_final_all.txt`, which has 70 nets with 2 or more pads and 39 single pads.
A script confirmed that every pad of every part appears exactly once:

- U2: all 100 balls A1..K10
- P1: 28 pads
- J3: 24 pads
- J1: 10 pads
- U7: 10 pads
- U1: 5 pads; U4: 7 pads
- U3 and U5: 8 pads each
- L2, L5 and R3: 8 pads each
- U6: 4 balls
- X1: 4 pads
- every 2-pin part: 2 pads

The connections were judged against the datasheets in `datasheets\` only. Board A's `A\decisions\nets.yaml` was used for names. In two places (marked "pointer") it was also used as a hint for a re-look, never as evidence.

## Result in short

- **Wrong: none.** No pin is on a net that its datasheet rules out. No two rails are shorted together, and no part is mirrored or rotated.
- **USB path: correct from end to end.**
  - P1.A6 (D+) reaches USB0_DP (U2.E1), and P1.A7 (D-) reaches USB0_DM (U2.E2). The pair is not swapped at the MCU.
  - U7 (FSUSB42) uses **channel HSD2**. SEL (pin 10) is on VBUS, so it is HIGH and selects HSD2. /OE (pin 8) is on GND, so the switch is always enabled.
  - U7's own D+/D- labels are crossed on both sides: the real D+ enters at pin 2 "D-" and leaves at pin 6 "HSD2-". This is harmless, because the switch is a symmetric analogue pass gate and each pair is kept together.
  - U3 (ECMF02) is the right way round: connector side on pins 1-4, MCU side on pins 5-8, D+ line 3->6, D- line 2->7.
- **P1:**
  - VBUS (A4, A9, B4, B9) is on VBUS.
  - GND (A1, A12, B1, B12) is on a connector ground that reaches board GND through FB2.
  - A5 = CC. R5 (5.1k) on A5 is the **Rd pull-down**, which makes the board a USB-C sink, so a C-to-C host switches VBUS on.
  - Unconnected: B5 (VCONN), SBU1 and SBU2 (A8, B8), all SuperSpeed pairs, the dummy B6/B7 fingers and the shell pads S1-S4.
- **J3.6 / J3.8: both nets make sense either way round.** The two nets have the same structure. The datasheet cannot tell which way round they go (section 2, J3).
- **Odd (works; most likely the original's design): 13 items** (section 1). The most important ones:
  - U7's VCC is on 5 V VBUS, above its recommended 4.4 V maximum.
  - J3.14 and P2_10 (E8) are both floating.
  - Seven GPIO balls are tied hard to rails.
  - The supplies are low: VDD = 2.28 V, and the USB0 analogue supply is 2.8 V.
  - The crystal is over-loaded: 18 pF caps on a crystal with CL = 6 pF.
  - C3 (100 nF) sits between two signal nets.
  - The P1 shell pads are not grounded.
- **Names:** all 70 nets with 2+ pads are named. 65 use board A's names (same chip-pin function); 5 are new: USB_DP_SW, USB_DM_SW, USB_CC, I2C0_SCL, I2C0_SDA.

## 1. Odd / wrong items (most important first)

| # | Item | Class | Why |
|---|---|---|---|
| 1 | **U7.9 VCC and U7.10 SEL on VBUS** (5 V nominal) | odd | FSUSB42 recommended VCC is 2.4-4.4 V; the absolute maximum is 5.6 V (p.3). So 5 V (up to 5.25 / 5.5 V) is out of the recommended range but below the damage limit. SEL = VCC is legal (VCNTRL 0..VCC) and keeps HSD2 selected. There is no local decoupling cap on the VBUS net; the nearest is C1, after FB1. Both pins read consistently onto the same net, so this is not a reading error: it is the original's choice. |
| 2 | **J3.14 and U2.E8 (P2_10, U2_TXD) both unconnected** | odd (pointer) | Datasheet-wise this is fine: a floating connector pin and an unused GPIO. But J3.14 is the only one of J3's 24 pins without a net. On sister board A, the net named J3_14 joins exactly these two pads. Worth one more look at the photos for a missed trace J3.14 - E8; if none is there, keep as read. |
| 3 | **GPIO balls tied hard to rails**: P6_4 (F6) and P6_9 (F8) to VDD; P6_5 (F9), P6_0 (H7), P6_11 (C9), P6_1 (G5) and CLK2 (K6) to GND | odd | These are plain GPIO/clock balls (Table 3), not supply balls. At reset they are inputs with pull-up ("N; PU"), so nothing fights. Firmware must never drive them, especially CLK2, whose reset state is listed "O; PU". The F6/F8/F9/H7 pattern differs from board A's, which looks like a **board-ID strap** (A: F6, F8 = 0, F9, H7 = pull-up; D: F6, F8 = 1, F9, H7 = 0). Electrically fine. |
| 4 | **Supply levels** | odd | VDD = 0.6 V x (1 + R19 665k / R24 237k) = **2.28 V**, just above the LPC4330's 2.2 V minimum for VDDIO / VDDREG / VDDA. TPS62590 FB tolerance is ±2.5 %, so the worst case is about 2.22 V. USB0_VDDA3V3 and _DRIVER (D1, D2) come from +2V8 through FB4, below the datasheet's **3.0 V minimum** for those pins. The flash and the I2C pull-ups run at 2.8 V while the MCU I/O runs at 2.28 V. That works: flash VIH = 0.7 x 2.8 = 1.96 V, which is below 2.28 V, and the MCU pads are 5 V tolerant. |
| 5 | **Crystal load caps** C20 / C21 = 18 pF on X1 (Murata spec: CL = 6 ± 0.1 pF) | odd | Two 18 pF caps in series plus about 2-3 pF stray give about 11-12 pF, roughly twice the specified load. The oscillator runs a few tens of ppm low, well inside USB's ±500 ppm. NXP's 18 pF row matches a CL of about 10 pF crystal. |
| 6 | **C3 (100 nF) between J3_6 and J3_8** | odd | A capacitor across two MCU signal nets, each also fed through 100R (R8 / R9) from a second GPIO. It forms a 20 µs RC between the pins. That rules out fast UART/I2C use of P2_3 / P2_4 (U3_TXD/RXD, I2C1_SDA/SCL). It is unusual but not impossible: an analogue or slow-signal pair. |
| 7 | **Boot straps** | odd | P2_8 (C6, BOOT2) is tied to VDD; P2_9 (B10, BOOT3) is joined only to P1_0 (H1), both pulled up, so it is HIGH at reset. P1_1 (BOOT0, via R2) and P1_2 (BOOT1) come from J3.12 / J3.22. Table 5 lists no mode for P2_9 = P2_8 = HIGH, and SPIFI pin-boot needs P2_8 LOW. So the board must boot from an OTP-programmed boot source (Table 4). P2_7 (C10, ISP) is tied HIGH, so ISP entry by pin is impossible. This is a design / programming matter, not a netlist one. |
| 8 | **P1 shell pads S1-S4 unconnected; USB ground through ferrite FB2** | odd | The 0.89 mm end pads solder the plug's stainless-steel end tails (item 4 on the drawing). They are not on any net, so the shell is floating. Cable GND (A1, A12, B1, B12) and Rd (R5) sit on their own net, which joins board GND through FB2 (600R bead). That works for USB 2.0 but is weak for ESD/EMI. |
| 9 | **Several MCU balls tied together** | odd | These joins give alternate peripheral functions on one pin; firmware must drive only one ball per net: J3_19 (J4, J7, K7), J3_21 (H8, J9, K10), J3_10 (J5, K4), J3_16 (A10, J2), J3_20 (A8, J1) and P2_9_P1_0 (B10, H1). |
| 10 | **Buck output capacitance**: one 4.7 µF (C6) plus 5 x 0.1 µF, 10 nF and 1 nF on VDD | odd (minor) | TI optimises the TPS62590 for 10 µF and needs at least 3.5 µF *effective*. A 4.7 µF 6.3 V X5R part at 2.28 V bias is close to that limit. |
| 11 | **J3.4 on +2V8** (the LDO output goes to the mating board) | ok | Fine: the LP5907 then also feeds the mating board's load. It differs from board A, where J3.4 was the LDO input, so D's name is +2V8, not VIN_LDO. |
| 12 | **U3.4 (ECMF ID) on GND; U2.F1 USB0_ID floating** | ok | USB-C has no ID wire. The ECMF's ID protection diode is simply shorted. USB0_ID has an internal pull-up for OTG, and device mode ignores it. |
| 13 | **Other pins left open**: VBAT (C5), TRST (B4, internal pull-up), RTCX2 (B5) with RTCX1 (A5) on GND, RTC_ALARM (C3), USB1_DP / DM (E9, E10), U7 HSD1 (4, 5), X1 terminals (2) and (4) | ok | The datasheet characterises with "VBAT floating". An unused RTC oscillator has RTCX1 grounded and RTCX2 open. USB1 is unused. Crystal terminals (2) and (4) are "No connect" per the Murata spec. |

Also ok (different from board A only in which way round a 2-terminal or symmetric part sits): R1, R2, R4, L8 and X1 have their pads 1/2 the other way round; L5 is rotated 180° (section 3). Electrically identical.

## 2. Per part, pin by pin

### U2 LPC4330FET100 (TFBGA100, Table 3 of the LPC4350/30/20/10 data sheet, Rev 4.6)

| Group | Balls -> net | Verdict |
|---|---|---|
| VDDREG | E4, E5, F4 -> VDD | ok |
| VDDIO | F10, K5 -> VDD | ok |
| VSSIO | C8, D4, D5, G8, J3, J6 -> GND | ok |
| VDDA / VSSA | B2 -> VDDA (R25 10R from VDD, C12 to VSSA); C2 -> VSSA (R26 0R to GND) | ok |
| USB0 supplies | D1 (_DRIVER) + D2 -> USB0_VDDA3V3 (FB4 from +2V8, C4 0.1 µF, C13 4.7 µF); D3 (_TERM) + F2 (_REF) -> USB0_VSSA (FB6 to GND) | ok; 2.8 V < 3.0 V min (item 4) |
| VBAT | C5 open | ok (item 13) |
| XTAL1 / XTAL2 | B1 -> X1.3 + C20; C1 -> X1.1 + C21 | ok; load caps odd (item 5) |
| RTC | A5 RTCX1 -> GND, B5 RTCX2 open, C3 RTC_ALARM open | ok |
| RESET | B6 -> R3.6 10k pull-up, C19 0.1 µF, J1.5 | ok |
| Debug | A6 DBGEN -> R3.5 pull-up (functional mode); H2 TCK -> R3.8, J1.1; C4 TMS -> R3.7, J1.2; G3 TDI -> J1.3; H3 TDO -> J1.4; B4 TRST open | ok |
| USB0 | E1 DP -> U3.6; E2 DM -> U3.7; E3 VBUS -> VBUS (5 V tolerant analogue pad); F1 ID open; F3 RREF -> R22 12k 1 % to GND | ok |
| USB1 | E9, E10 open | ok |
| I2C0 | D6 SCL -> U6.A1 + R6 2.2k; E6 SDA -> U6.B1 + R7 2.2k (open-drain pads, note [10]) | ok |
| SPIFI | A7 P3_3 SCK, B7 P3_5 SIO2, B8 P3_4 SIO3, C7 P3_6 MISO, D7 P3_7 MOSI, E7 P3_8 CS -> U5 | ok (see U5) |
| ADC / WAKEUP | A1, A2, A3, B3 (ADC0_1, 0, 3, 2), A4 WAKEUP0 -> GND | ok (unused inputs tied) |
| Boot / ISP | K2 P1_1 -> R2 -> J3.12; K1 P1_2 -> J3.22; C6 P2_8 -> VDD; B10 P2_9 -> H1 P1_0; C10 P2_7 -> VDD | odd (item 7) |
| Rail-tied GPIO | F6, F8 -> VDD; F9, H7, C9, G5, K6 -> GND | odd (item 3) |
| Buck MODE | H6 P1_10 -> U4.2 + R1 | ok |
| To J3 direct | D8 P2_3, D9 P2_4, J5 P1_9, K4 P1_6, A10 P2_13, J2 P1_4, J4 P1_5, J7 P1_11, K7 P1_12, A8 P3_0, J1 P1_3, H8 P1_13, J9 P6_2, K10 P1_20, K1 P1_2, J8 P1_14 | ok (see J3) |
| To J3 via R / L | H10 P1_17 (R8), D10 P2_5 (R9), K2 P1_1 (R2), K3 CLK0 (R4); G2 P0_0, G1 P0_1, K8 P1_15, H9 P1_16 (L2); G10 P2_0, G7 P2_1, F5 P2_2, G9 P2_6 (L5) | ok |
| Unconnected GPIO | A9 P2_11, B9 P2_12, E8 P2_10, F7 P3_1, G4 P1_7, G6 P3_2, H4 PF_4, H5 P1_8, J10 P1_18, K9 P1_19 | ok; E8 see item 2 |

### U1 LP5907SNX-2.8 (X2SON4, Fig 4-2 bottom view, Table 4-2)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | OUT | +2V8 (C2 2.2 µF, C22, C5) | ok |
| 2 | GND | GND | ok |
| 3 | EN | VIN_LDO (tied to IN: always on) | ok |
| 4 | IN | VIN_LDO (C14 1 µF; from VIN through FB3; 5 V is within 2.2-5.5 V) | ok |
| 5 | thermal pad | GND ("connect to GND or leave floating") | ok |

### U4 TPS62590DRV (WSON6 top view, p.3)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | SW | BUCK_SW -> L8 2.2 µH -> VDD | ok (TI: 2.2 µH optimum) |
| 2 | MODE | BUCK_MODE: R1 237k to GND (power-save default), P1_10 (H6) can force PWM | ok |
| 3 | FB | BUCK_FB: R19 665k to VDD, R24 237k to GND, C23 22 pF to VDD | ok: VREF 0.6 V -> 2.28 V; R1 + R2 = 902k < ~1M; feed-forward 22-33 pF |
| 4 | EN | VIN (always on; "must be terminated") | ok |
| 5 | VIN | VIN (C1 4.7 µF; 5 V within 2.5-5.5 V) | ok |
| 6, 7 | GND, exposed pad | GND | ok |

### U5 W25Q32JVZPIQ (WSON8, Fig 1b, section 3.3)

| Pin | Function | Net / MCU ball | Verdict |
|---|---|---|---|
| 1 | /CS | E7 P3_8 SPIFI_CS | ok |
| 2 | DO (IO1) | C7 P3_6 SPIFI_MISO | ok |
| 3 | /WP (IO2) | B7 P3_5 SPIFI_SIO2 | ok |
| 4 | GND | GND | ok |
| 5 | DI (IO0) | D7 P3_7 SPIFI_MOSI | ok |
| 6 | CLK | A7 P3_3 SPIFI_SCK | ok |
| 7 | /HOLD (IO3) | B8 P3_4 SPIFI_SIO3 | ok |
| 8 | VCC | +2V8 (2.7-3.6 V) | ok |

### U7 FSUSB42UMX (UMLP10, Fig 2 top-through view; truth table p.2)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | D+ | USB_DM_CONN (P1.A7 = D-, J1.10) | ok, label crossed (symmetric switch) |
| 2 | D- | USB_DP_CONN (P1.A6 = D+, J1.9) | ok, label crossed |
| 3 | GND | GND | ok |
| 4, 5 | HSD1-, HSD1+ | open | ok (channel unused) |
| 6 | HSD2- | USB_DP_SW -> U3.3 (ECMF D+ in) | ok (paired with pin 2) |
| 7 | HSD2+ | USB_DM_SW -> U3.2 (ECMF D- in) | ok (paired with pin 1) |
| 8 | /OE | GND (always enabled) | ok |
| 9 | VCC | VBUS | odd (item 1) |
| 10 | SEL | VBUS (HIGH -> D = HSD2) | ok |

### U3 ECMF02-4CMX8 (p.1 drawing; pins named, dot = 1, numbered counter-clockwise: 1 VBUS, 2 D-, 3 D+, 4 ID, 5 GND, 6 D+, 7 D-, 8 GND)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | VBUS | VBUS | ok |
| 2 | D- (connector side) | USB_DM_SW (from U7.7, which carries the real D-) | ok |
| 3 | D+ (connector side) | USB_DP_SW (from U7.6, which carries the real D+) | ok |
| 4 | ID | GND | ok (item 12) |
| 5, 8 | GND | GND | ok |
| 6 | D+ (MCU side) | USB0_DP (E1) | ok |
| 7 | D- (MCU side) | USB0_DM (E2) | ok |

### U6 MFI343S00176 (no datasheet; balls as in the user's list: A1 SCL, B1 SDA, A2 Vcc, B2 GND)

| Ball | Function | Net | Verdict |
|---|---|---|---|
| A1 | SCL | I2C0_SCL: U2.D6 I2C0_SCL, R6 2.2k to +2V8 | ok |
| B1 | SDA | I2C0_SDA: U2.E6 I2C0_SDA, R7 2.2k to +2V8 | ok |
| A2 | Vcc | +2V8 | ok |
| B2 | GND | GND | ok |

### X1 Murata XRCGB24M000F0L00R0 (spec p.3: (1), (3) crystal terminals, (2) "No connect", no polarity)

X1.1 is on XTAL2 and X1.3 on XTAL1: ok, the crystal has no polarity. X1.2 and X1.4 are open: ok. C20 / C21 (18 pF) go to GND: ok, but over-loaded (item 5).

### P1 Hirose CX60-24S-UNIT (plug interface table, front view)

| Pads | Plug contact | Net | Verdict |
|---|---|---|---|
| A1, A12, B1, B12 | GND | USB_GND_CONN (R5.1, FB2 to GND) | ok; ground through a ferrite is odd (item 8) |
| A4, A9, B4, B9 | VBUS | VBUS | ok |
| A5 | CC | USB_CC -> R5 5.1k -> USB_GND_CONN | ok: Rd, the board is a UFP / sink |
| A6 | D+ | USB_DP_CONN (U7.2, J1.9) | ok |
| A7 | D- | USB_DM_CONN (U7.1, J1.10) | ok |
| A8, B8 | SBU1, SBU2 | open | ok |
| B5 | VCONN | open | ok (a sink plug leaves it open) |
| A2, A3, A10, A11, B2, B3, B10, B11 | TX1 / RX2 / TX2 / RX1 pairs | open | ok (USB 2.0 only) |
| B6, B7 | no contact in the plug | open | ok |
| S1-S4 | shell / end tails | open | odd (item 8) |

Mirror check: the Rd on A5 (CC) rather than A8 (SBU1) confirms the A-row numbering direction, and D+ on A6 agrees with it.

### J1 debug pad field (numbered like board A)

| Pad | Net | Verdict |
|---|---|---|
| 1 | TCK_SWCLK (U2.H2, R3.8) | ok |
| 2 | TMS_SWDIO (U2.C4, R3.7) | ok |
| 3 | TDI (U2.G3) | ok |
| 4 | TDO_SWO (U2.H3) | ok |
| 5 | RESET_N (U2.B6, R3.6, C19) | ok |
| 6, 8 | GND | ok |
| 7 | VBUS | ok |
| 9 | USB_DP_CONN (P1.A6) | ok |
| 10 | USB_DM_CONN (P1.A7) | ok |

This is the same pin-to-function map as board A's J1.

### J3 DF40C(2.0)-24DS-0.4V (no pin functions in the drawing: "no polarity")

| Pin | Net -> MCU | Verdict |
|---|---|---|
| 1 | J3_1 -> L5 1-8 -> G9 P2_6 (U0_DIR) | ok |
| 2 | GND | ok |
| 3 | J3_3 -> L5 2-7 -> F5 P2_2 (U0_UCLK) | ok |
| 4 | +2V8 | ok (item 11) |
| 5 | J3_5 -> L5 3-6 -> G7 P2_1 (U0_RXD) | ok |
| 6 | J3_6: D8 P2_3 direct, H10 P1_17 via R8 100R, C3.1 | ok; C3 odd (item 6) |
| 7 | J3_7 -> L5 4-5 -> G10 P2_0 (U0_TXD) | ok |
| 8 | J3_8: D9 P2_4 direct, D10 P2_5 via R9 100R, C3.2 | ok |
| 9 | J3_9 -> L2 4-5 -> H9 P1_16 (U2_RXD) | ok |
| 10 | J3_10: J5 P1_9 + K4 P1_6 | ok (item 9) |
| 11 | J3_11 -> L2 3-6 -> K8 P1_15 (U2_TXD) | ok |
| 12 | J3_12 -> R2 100R -> K2 P1_1 (BOOT0) | ok |
| 13 | J3_13 -> L2 2-7 -> G1 P0_1 (SSP1_MOSI) | ok |
| 14 | open | odd (item 2) |
| 15 | J3_15 -> L2 1-8 -> G2 P0_0 (SSP1_MISO) | ok |
| 16 | J3_16: A10 P2_13 + J2 P1_4 | ok |
| 17 | GND | ok |
| 18 | J3_18 -> R4 100R -> K3 CLK0 | ok |
| 19 | J3_19: J4 P1_5, J7 P1_11, K7 P1_12 | ok (item 9) |
| 20 | J3_20: A8 P3_0, J1 P1_3 | ok |
| 21 | J3_21: H8 P1_13, J9 P6_2, K10 P1_20 | ok (item 9) |
| 22 | J3_22: K1 P1_2 (BOOT1) | ok |
| 23 | J3_23: J8 P1_14 (U1_RXD) | ok |
| 24 | GND | ok |

**J3.6 / J3.8 (the one spot where the photo readings differed).** The two nets have the same structure:

- one MCU GPIO connected directly: P2_3 or P2_4, a natural pair (U3_TXD / U3_RXD, I2C1_SDA / I2C1_SCL, also the USART3 boot pins);
- a second GPIO through a 100R: P1_17 via R8, or P2_5 via R9;
- one end of C3.

So they make sense either way round:

- **Swapped** (J3.6 on the D9 / R9 net, J3.8 on the D8 / R8 net): no rail conflict and nothing the datasheet rules out. Only the mating board decides which way is right.
- **One of the two pads left on no net:** still harmless electrically. But then one of the R8 / R9 / C3 networks would serve no connector pin, which makes that reading the less likely one.
- **As read:** the pin-to-function map is the same as board A's (for naming only).

### Passives (all ok)

- **R3 (4 x 10k isolated, 1-8 / 2-7 / 3-6 / 4-5):** pins 1-4 on VDD; 8 TCK, 7 TMS, 6 RESET, 5 DBGEN.
- **L2 / L5 (BK20104 4-line ferrite arrays, lines 1-8 / 2-7 / 3-6 / 4-5):** J3 side on pins 1-4, MCU side on pins 5-8.
- **Ferrites:**
  - FB1: VBUS -> VIN
  - FB3: VIN -> VIN_LDO
  - FB4: +2V8 -> USB0_VDDA3V3
  - FB6: USB0_VSSA -> GND
  - FB2: USB_GND_CONN -> GND
- **Resistors:**
  - R1: MODE pull-down
  - R2, R4, R8, R9: 100R series to J3
  - R5: Rd
  - R6, R7: I2C pull-ups
  - R19, R24: FB divider
  - R22: RREF
  - R25: VDDA filter
  - R26: VSSA 0R link
- **Capacitors:**
  - Every cap except C3, C12 and C23 has one end on GND and the other on a rail: VDD, +2V8, VIN, VIN_LDO, USB0_VDDA3V3, RESET or XTAL.
  - C12 goes VDDA - VSSA; C23 goes VDD - FB (feed-forward); C3 goes J3_6 - J3_8 (item 6).

## 3. Mirrored / rotated check

No part is mirrored or rotated.

| Part | Test | Result |
|---|---|---|
| U2 | All supply balls, the two crystal balls, USB0, JTAG, I2C0 and the six SPIFI balls are on the matching nets. Any mirror or rotation of a 10 x 10 map would move VSSIO / VDDIO onto signals. | as read |
| U1 | Rotated 180° (1<->3, 2<->4) would put OUT on VIN_LDO. | as read |
| U4 | Rotated 180° (1<->4, 2<->5, 3<->6) would put SW on VIN and GND on FB. | as read |
| U5 | Rotated 180° (1<->5, 2<->6, 3<->7, 4<->8) would swap GND and VCC. | as read |
| U7 | Rotated 180° would put VBUS on HSD1. Mirrored left-right would put HSD1+ on GND and HSD1- on VBUS. Mirrored top-bottom would put /OE on VBUS, disabling the switch. Only the reading as drawn is consistent. The crossed D+/D- labels come from the routing (the real D+ runs straight down the left column, pin 2 -> pin 6); they are not a rotation. | as read |
| U3 | Rotated 180° would put GND on VBUS. Numbering clockwise instead of counter-clockwise would put D+ and D- on GND. | as read (counter-clockwise numbering) |
| U6 | Mirrored A<->B would put GND on Vcc. Rotated 180° would put SCL on GND. The reading matches the user's ball list. | as read |
| P1 | The CC Rd on A5, not A8, fixes the A-row direction. The B row is symmetric for all used pins (GND, VBUS). | as read |
| L5 | J3 side on 1-4, MCU side on 5-8: rotated 180° compared with board A (whose J3 side was 5-8). The part is symmetric, every line keeps its signal, and the function map equals A's. | ok |
| L2, R3, X1 | Symmetric parts; line pairings are consistent. | ok |

## 4. The USB path

```
P1.A6 D+ --(USB_DP_CONN, J1.9)--> U7.2 "D-" ==SEL=H==> U7.6 "HSD2-" --(USB_DP_SW)--> U3.3 D+in ~~ U3.6 D+out --(USB0_DP)--> U2.E1 USB0_DP
P1.A7 D- --(USB_DM_CONN, J1.10)-> U7.1 "D+" ==SEL=H==> U7.7 "HSD2+" --(USB_DM_SW)--> U3.2 D-in ~~ U3.7 D-out --(USB0_DM)--> U2.E2 USB0_DM
VBUS: P1.A4/A9/B4/B9 -> U2.E3 USB0_VBUS, U3.1 (ECMF VBUS clamp), U7.9 VCC + U7.10 SEL, J1.7, FB1 -> VIN
CC:   P1.A5 -> R5 5.1k (Rd) -> USB_GND_CONN -> FB2 -> GND
```

- **D+ and D- are not swapped:** D+ reaches DP and D- reaches DM.
- **U7 (FSUSB42):** channel **HSD2** is used. SEL is on VBUS (HIGH), so D = HSD2. /OE is on GND (LOW), so the switch is always enabled.
  - HSD1 (pins 4 and 5) is open.
  - With VBUS absent the switch is unpowered and its pins are high-impedance (IOFF is specified at VCC = 0). The board has no other supply anyway, so in practice U7 is a fixed, isolating pass-through.
  - U7's D+/D- and HSD2+/- labels are both used crossed. This is consistent (pin 1 pairs with pin 7, pin 2 with pin 6) and harmless.
- **U3 (ECMF02):** real D+ runs on its D+ line (3 -> 6) and real D- on its D- line (2 -> 7). VBUS is clamped on pin 1, and the ID clamp on pin 4 is unused and grounded.
- **CC:** only A5 exists in a plug. R5 is the 5.1k Rd sink termination, returned to the cable ground. B5 (VCONN) is left open, which is correct for a sink.

## 5. Proposed net names (every net with 2+ pads)

| name | pads | reason |
|---|---|---|
| GND | C1.2, C10.2, C13.1, C14.2, C19.1, C2.1, C20.1, C21.2, C22.2, C24.1, C25.2, C26.1, C27.1, C4.1, C5.2, C6.1, C8.1, C9.2, FB2.2, FB6.1, J1.6, J1.8, J3.17, J3.2, J3.24, R1.1, R22.1, R24.1, R26.2, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.C8, U2.C9, U2.D4, U2.D5, U2.F9, U2.G5, U2.G8, U2.H7, U2.J3, U2.J6, U2.K6, U3.4, U3.5, U3.8, U4.6, U4.7, U5.4, U6.B2, U7.3, U7.8 | A's name. VSSIO balls, U1/U4/U5/U6/U7/U3 ground pins and exposed pads, decoupling returns, J1.6/8, J3.2/17/24, tied ADC/WAKEUP/RTCX1/GPIO balls, U7 /OE |
| VDD | C10.1, C23.1, C24.2, C25.1, C26.2, C27.2, C6.2, C8.2, C9.1, L8.2, R19.1, R25.1, R3.1, R3.2, R3.3, R3.4, U2.C10, U2.C6, U2.E4, U2.E5, U2.F10, U2.F4, U2.F6, U2.F8, U2.K5 | A's name. U4 buck output (L8, top of R19): VDDREG E4/E5/F4 and VDDIO F10/K5, 2.28 V; R3 pull-ups; straps C6/C10/F6/F8 |
| +2V8 | C2.2, C22.1, C5.1, FB4.1, J3.4, R6.1, R7.1, U1.1, U5.8, U6.A2 | A's name. U1 LP5907-2.8 OUT (pin 1), flash VCC, U6 Vcc, I2C pull-ups, FB4 to the USB0 analogue supply, J3.4 |
| VBUS | FB1.2, J1.7, P1.A4, P1.A9, P1.B4, P1.B9, U2.E3, U3.1, U7.10, U7.9 | A's name. USB-C VBUS contacts, USB0_VBUS E3, ECMF VBUS pin 1, J1.7, FB1 input; also U7 VCC + SEL |
| VIN | C1.1, FB1.1, FB3.1, U4.4, U4.5 | A's name. VBUS after ferrite FB1: U4 VIN (5) + EN (4), C1 4.7 µF, FB3 to the LDO |
| VIN_LDO | C14.1, FB3.2, U1.3, U1.4 | A's name. U1 IN (4) + EN (3), C14 1 µF |
| USB_GND_CONN | FB2.1, P1.A1, P1.A12, P1.B1, P1.B12, R5.1 | A's name. Plug GND contacts (cable ground) -> ferrite FB2 -> GND; Rd return |
| USB_CC | P1.A5, R5.2 | new. Plug CC contact (A5) -> R5 5.1k Rd |
| USB_DP_CONN | J1.9, P1.A6, U7.2 | A's name. Connector-side D+ (plug A6), J1.9; enters U7 at pin 2 |
| USB_DM_CONN | J1.10, P1.A7, U7.1 | A's name. Connector-side D- (plug A7), J1.10; enters U7 at pin 1 |
| USB_DP_SW | U3.3, U7.6 | new. Real D+ after the switch (U7 HSD2-, pin 6) into the ECMF D+ input (pin 3) |
| USB_DM_SW | U3.2, U7.7 | new. Real D- after the switch (U7 HSD2+, pin 7) into the ECMF D- input (pin 2) |
| USB0_DP | U2.E1, U3.6 | A's name. U2 USB0_DP E1 <- ECMF D+ out (pin 6) |
| USB0_DM | U2.E2, U3.7 | A's name. U2 USB0_DM E2 <- ECMF D- out (pin 7) |
| USB0_VDDA3V3 | C13.2, C4.2, FB4.2, U2.D1, U2.D2 | A's name. USB0_VDDA3V3_DRIVER D1 + USB0_VDDA3V3 D2, C4, C13, FB4 from +2V8 |
| USB0_VSSA | FB6.2, U2.D3, U2.F2 | A's name. USB0_VSSA_TERM D3 + USB0_VSSA_REF F2, FB6 to GND |
| USB0_RREF | R22.2, U2.F3 | A's name. USB0_RREF F3 -> R22 12k 1 % to GND |
| VDDA | C12.1, R25.2, U2.B2 | A's name. VDDA B2, R25 10R from VDD, C12 |
| VSSA | C12.2, R26.1, U2.C2 | A's name. VSSA C2, R26 0R to GND, C12 |
| BUCK_FB | C23.2, R19.2, R24.2, U4.3 | A's name. U4 FB (3): R19 665k to VDD, R24 237k to GND, C23 22 pF feed-forward |
| BUCK_SW | L8.1, U4.1 | A's name. U4 SW (1) -> L8 |
| BUCK_MODE | R1.2, U2.H6, U4.2 | A's name. U4 MODE (2), R1 237k pull-down, P1_10 (H6) |
| XTAL1 | C20.2, U2.B1, X1.3 | A's name. XTAL1 B1, crystal terminal (3), C20 18 pF |
| XTAL2 | C21.1, U2.C1, X1.1 | A's name. XTAL2 C1, crystal terminal (1), C21 18 pF |
| RESET_N | C19.2, J1.5, R3.6, U2.B6 | A's name. RESET B6, R3.6 10k pull-up, C19, J1.5 |
| DBGEN | R3.5, U2.A6 | A's name. DBGEN A6, R3.5 pull-up |
| TCK_SWCLK | J1.1, R3.8, U2.H2 | A's name. TCK/SWDCLK H2, R3.8, J1.1 |
| TMS_SWDIO | J1.2, R3.7, U2.C4 | A's name. TMS/SWDIO C4, R3.7, J1.2 |
| TDI | J1.3, U2.G3 | A's name. TDI G3, J1.3 |
| TDO_SWO | J1.4, U2.H3 | A's name. TDO/SWO H3, J1.4 |
| I2C0_SCL | R6.2, U2.D6, U6.A1 | new. I2C0_SCL D6 -> U6 SCL (A1), R6 2.2k pull-up |
| I2C0_SDA | R7.2, U2.E6, U6.B1 | new. I2C0_SDA E6 -> U6 SDA (B1), R7 2.2k pull-up |
| SPIFI_CS | U2.E7, U5.1 | A's name. P3_8 SPIFI_CS -> /CS |
| SPIFI_MISO | U2.C7, U5.2 | A's name. P3_6 SPIFI_MISO -> DO (IO1) |
| SPIFI_SIO2 | U2.B7, U5.3 | A's name. P3_5 SPIFI_SIO2 -> /WP (IO2) |
| SPIFI_MOSI | U2.D7, U5.5 | A's name. P3_7 SPIFI_MOSI -> DI (IO0) |
| SPIFI_SCK | U2.A7, U5.6 | A's name. P3_3 SPIFI_SCK -> CLK |
| SPIFI_SIO3 | U2.B8, U5.7 | A's name. P3_4 SPIFI_SIO3 -> /HOLD (IO3) |
| P2_9_P1_0 | U2.B10, U2.H1 | A's name. P2_9 (BOOT3) joined to P1_0 only |
| P1_1_BOOT0 | R2.2, U2.K2 | A's name. P1_1 (BOOT0) -> R2 100R |
| CLK0 | R4.2, U2.K3 | A's name. CLK0 K3 -> R4 100R |
| P1_17 | R8.1, U2.H10 | A's name. P1_17 H10 -> R8 100R -> J3_6 |
| P2_5 | R9.1, U2.D10 | A's name. P2_5 D10 -> R9 100R -> J3_8 |
| P0_0 | L2.8, U2.G2 | A's name. MCU side of L2 line 1-8 (G2, SSP1_MISO) |
| P0_1 | L2.7, U2.G1 | A's name. MCU side of L2 line 2-7 (G1, SSP1_MOSI) |
| P1_15 | L2.6, U2.K8 | A's name. MCU side of L2 line 3-6 (K8, U2_TXD) |
| P1_16 | L2.5, U2.H9 | A's name. MCU side of L2 line 4-5 (H9, U2_RXD) |
| U0_TXD | L5.5, U2.G10 | A's name. P2_0 G10 (U0_TXD), MCU side of L5 line 4-5 |
| U0_RXD | L5.6, U2.G7 | A's name. P2_1 G7 (U0_RXD), MCU side of L5 line 3-6 |
| P2_2 | L5.7, U2.F5 | A's name. P2_2 F5 (U0_UCLK), MCU side of L5 line 2-7 |
| P2_6 | L5.8, U2.G9 | A's name. P2_6 G9 (U0_DIR), MCU side of L5 line 1-8 |
| J3_1 | J3.1, L5.1 | A's name. J3.1 -> L5 1-8 -> P2_6 |
| J3_3 | J3.3, L5.2 | A's name. J3.3 -> L5 2-7 -> P2_2 |
| J3_5 | J3.5, L5.3 | A's name. J3.5 -> L5 3-6 -> P2_1 |
| J3_6 | C3.1, J3.6, R8.2, U2.D8 | A's name. J3.6: P2_3 (D8) direct, P1_17 via R8, C3 |
| J3_7 | J3.7, L5.4 | A's name. J3.7 -> L5 4-5 -> P2_0 |
| J3_8 | C3.2, J3.8, R9.2, U2.D9 | A's name. J3.8: P2_4 (D9) direct, P2_5 via R9, C3 |
| J3_9 | J3.9, L2.4 | A's name. J3.9 -> L2 4-5 -> P1_16 |
| J3_10 | J3.10, U2.J5, U2.K4 | A's name. J3.10: P1_9 (J5) + P1_6 (K4) |
| J3_11 | J3.11, L2.3 | A's name. J3.11 -> L2 3-6 -> P1_15 |
| J3_12 | J3.12, R2.1 | A's name. J3.12 -> R2 100R -> P1_1 |
| J3_13 | J3.13, L2.2 | A's name. J3.13 -> L2 2-7 -> P0_1 |
| J3_15 | J3.15, L2.1 | A's name. J3.15 -> L2 1-8 -> P0_0 |
| J3_16 | J3.16, U2.A10, U2.J2 | A's name. J3.16: P2_13 (A10) + P1_4 (J2) |
| J3_18 | J3.18, R4.1 | A's name. J3.18 -> R4 100R -> CLK0 |
| J3_19 | J3.19, U2.J4, U2.J7, U2.K7 | A's name. J3.19: P1_5 (J4) + P1_11 (J7) + P1_12 (K7) |
| J3_20 | J3.20, U2.A8, U2.J1 | A's name. J3.20: P3_0 (A8) + P1_3 (J1) |
| J3_21 | J3.21, U2.H8, U2.J9, U2.K10 | A's name. J3.21: P1_13 (H8) + P6_2 (J9) + P1_20 (K10) |
| J3_22 | J3.22, U2.K1 | A's name. J3.22: P1_2 (K1, BOOT1) |
| J3_23 | J3.23, U2.J8 | A's name. J3.23: P1_14 (J8, U1_RXD) |

That is 70 names for 70 nets. Board A's names not used on D: USB0_ID (D has no ID net; U2.F1 is open) and J3_14 (J3.14 is on no net, item 2).
