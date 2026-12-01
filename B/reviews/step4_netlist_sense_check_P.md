# Board B, step 4: datasheet sense check P (power, clocks, reset, boot, U2 supply / ground balls)

Checker `sP`, 2026-12-01. Input: `work\B\nets_final_all.txt` (the full rewrite: 53 nets + 56 single pads; 312 copper pads, each exactly once; all 100 U2 balls present). Parts: `B\README.md` (the user's notes, step-3 names), `B\reviews\step4a_research_r4p.md`, `work\B\views\r4p\pins.yaml`. Datasheets read for this check (rendered pages):
- LPC4330: Table 3 p.9, 10, 12, 13, 18, 56, 57, 59, 60; boot Tables 4 / 5 p.64-65; static characteristics p.90-92 (pull-up current);
- TPS62590: p.3 pins, p.11 section 8.2;
- LP5907: p.3 Table 4-2, p.6 section 5.6;
- S25FL032P: p.47 Tables 22 / 23;
- MFI337S3959 pinout page;
- TDK MLF1005 p.2 (G2R2 rating).

Names were taken from board C (`C\decisions\nets.yaml`, `C\reviews\step4_netlist_sense_check_P.md`), else A / D.

## Result in short

- **Wrong: none.** No supply, ground, clock, reset or boot connection contradicts a datasheet.
- **Mirrored / rotated: none.** U1, U4, X1, U5, U6, L3, Q1, U2, R2 / R3, J1, J2 and J6 land their supply and ground pins on the right functions; U3's land order fits its supply pattern.
- **Rails** (the same set as C, plus a sensor bias):

  | Rail | Source | Feeds |
  |---|---|---|
  | VBUS | J2.1 and J6.1 (the cable) | L1, L3.1 (ECMF VBUS), U2.E3 USB0_VBUS, J1.7 |
  | VIN | VBUS after L1 (MPZ1608 bead) | U4 VIN + EN, C1 4u7, L27, TP8 |
  | VIN_LDO | VIN after L27 (2.2 uH) | U1 IN + EN, C14 1u |
  | VDD | U4 buck output via L8: 0.6 x (1 + 665k / 237k) = **2.28 V** | VDDREG E4 / E5 / F4, VDDIO F10 / K5, P2_7 / P2_8 straps, R3 / R10 / R11 pull-ups, R25 to VDDA, U6 VCC, TP7 |
  | +2V8 | U1 LP5907-2.8 OUT | U5 VCC, L6 to USB0_VDDA3V3, R2 (3 lines) to the sensor, R28 to the Q1 bias, TP9 |
  | CAM_VCC2 / CAM_VCC14 / CAM_VCC16 | +2V8 through R2's 10 Ohm lines 3-6 / 2-7 / 1-8 | U3 lands 2 / 14 / 16, each with 2u2 + 1n to GND and a test land |
  | CAM_VREF | +2V8 through R28 22k into diode-connected Q1 | U3.17 only (~0.6 V, C28 1u) |
  | VDDA / USB0_VDDA3V3 | VDD via R25 10R / +2V8 via L6 | U2.B2 / U2.D1 + D2 |

  Return paths:
  - GND;
  - VSSA (R26 0R);
  - USB0_VSSA (L7 bead);
  - USB_GND_CONN (cable ground at J2.5 / J6.5, L4 bead to GND).
- **Buck:** R19 665k runs from VDD to FB and R24 237k from FB to GND, with C23 22 pF feed-forward across R19. That gives 2.28 V, as on A / C / D; the sum of 902k is under the 1 M limit. **R27 "237k" (top) is U4's MODE pull-down**: R27.1 GND, R27.2 on MODE (U4.2), which U2.K7 (P1_12) drives. This is C's R1 role (C: 100k); D's MODE pull-down R1 is 237k too.
- **U3's supplies:** lands 2 / 14 / 16 come from **+2V8**, each through its own 10 Ohm line of R2 with a 2u2 + 1n pair, which makes RC filters of about 7 kHz:
  - land 2: line 3-6, C5 + C17, TP3;
  - land 14: line 2-7, C4 + C16, TP2;
  - land 16: line 1-8, C3 + C15, TP1.

  Line 4-5 is spare. U3's grounds are lands 1, 13 and 15. This is C's pattern exactly: C's VCC 2 / 19 / 21 and GND 1 / 18 / 20 used the same R2 lines, capacitor pairs and test lands.
- **Q1 + R28 + C28: a ~0.6 V Vbe reference (or temperature diode) for the sensor, not read by U2.** +2V8 feeds R28 22k into Q1's emitter; base and collector are on GND, so the emitter-base junction is forward biased at ~100 uA. C28 1u filters the node (22 ms), and **only U3.17** takes it. No U2 ball is on this net, and U2's ADC inputs (A1, A2, A3, B3) are all on GND.
- **Boot straps:**
  - P2_8 (C6) and P2_7 (C10) are tied to VDD, as on C.
  - P2_9 (B10) is joined to P1_0 (H1) only, as on A / D (C: both open). The level is the same: both pins have pull-ups.
  - P1_2 (K1) and P1_1 (K2) go to the sensor lands U3.10 / U3.9 (their SGPIO9 / SGPIO8 functions).

  With P2_8 hard high and P2_9 pulled high, the pin code is 11xx, which is not in Table 5 whatever the sensor drives. B therefore boots from the OTP BOOT_SRC setting, as A / C / D do.
- **Board-ID straps: none of C's port-6 straps on B.** P6_4 (F6), P6_9 (F8), P6_5 (F9), P6_0 (H7), P6_11 (C9) and P6_1 (G5) are all open, so the (F6, F8, F9, H7) code is 1 1 1 1, which differs from A 0011, D 1100 and C 0101. Instead, **P1_10 (H6) is tied to GND** (on A / C / D, H6 drives BUCK_MODE).
- **C7 2u2** sits at U1's output on +2V8 (C7.1 +2V8, C7.2 GND). Together with C22 100n, the LP5907 sees 2.3 uF, inside its 0.7-10 uF range. That is better than C's 22 uF. The sensor's 3 x 2u2 sit behind 10 Ohm; even counted in full, the total is 8.9 uF.
- **Contacts:**
  - J1: .6 / .8 GND, .7 VBUS. The conventional numbering gives exactly C's J1 assignment by number, so no renumbering is needed.
  - J3, J4, J5, J7, J8, J9: **all on GND**.
  - J6: .1 VBUS, .2 D-, .3 D+, .4 ID, .5 cable ground, in parallel with J2.1-5.
  - Test lands: TP1 / TP2 / TP3 on the three sensor supply lines, TP7 VDD, TP8 VIN, TP9 +2V8. TP4 is on U3.3 only, a signal and not a supply; the user's 4a rule holds, since TP3 is the land on C's TP3 net, CAM_VCC2.
- **Every net in scope has a name** (table at the end).

## Odd / wrong items, most important first

| # | Class | Item | Detail |
|---|---|---|---|
| 1 | odd (worth one look, if cheap) | **BUCK_MODE driven by P1_12 (K7), and P1_10 (H6) tied to GND** | A, C and D all drive U4 MODE from P1_10 (H6). On B the MODE net is R27.2 + U4.2 + U2.K7, and H6 is in GND. Both are electrically fine: P1_12 is a plain GPIO (reset "N; PU"). P1_10 to GND costs its reset pull-up current (~40-60 uA, datasheet p.90-92: Ipu typ 62 uA) until firmware turns the pull-up off; firmware must never drive H6 high. This is the one place where B's power / strap wiring at U2 differs from all three sisters. B has no port-6 straps at all, so H6 = GND may be B's own ID / strap choice. If a photo glance is cheap, confirm that H6 really drops into the GND plane and that K7 (not H6) reaches U4.2 / R27. |
| 2 | odd (original) | **L27 (MLF1005G2R2J: 2.2 uH, rated 30 mA, DCR 1.3 Ohm max) feeds all of +2V8** | The load is U5 (S25FL032P read 12-25 mA serial, up to 38 mA quad, Table 23), USB0_VDDA3V3, the three sensor supplies through R2, and the ~0.1 mA Q1 bias. The 30 mA rating is tight, but the DC drop (~50 mV) does not matter with 5 V VIN. Same part as A / C. |
| 3 | odd (original) | **USB0_VDDA3V3 (D1, D2) at 2.8 V** (+2V8 through L6) | Table 10 asks 3.0-3.6 V. Same as A / C / D. |
| 4 | odd (original) | **VDD = 2.28 V** | Bottom of the 2.2-3.6 V VDDREG / VDDIO / VDDA range (~2.22 V worst case with the FB tolerance). The flash runs at 2.8 V, and U2 drives it at 2.28 V: VIH 0.7 x 2.8 = 1.96 V < 2.28 V (ok at CMOS loads). The sensor also runs at 2.8 V on its RC-filtered lines. Same as A / C / D. |
| 5 | odd (original) | **Boot pins P1_1 / P1_2 (K2 / K1) on sensor lands U3.9 / U3.10** | Used as SGPIO8 / SGPIO9. Harmless for booting: with P2_8 tied to VDD and P2_9 high (B10 + H1 pull-ups) the pin code is 11xx, which is not in Table 5, so the OTP BOOT_SRC must be programmed (presumably SPIFI to U5). That is the same requirement as A / C / D. |
| 6 | odd (original) | **No port-6 ID straps; code (F6, F8, F9, H7) = 1111; C9 / G5 also open** | A / C / D tie C9 and G5 to GND and use F6 / F8 / F9 / H7 as an ID code. B's 1111 still differs from all three codes. See #1 for H6. |
| 7 | odd (original) | **CLK2 (K6) tied to GND** | K6 on TFBGA100 is CLK2 (reset "O; PU", EMC_CLK3 / CLKOUT), not a ground ball. A / C / D do the same. |
| 8 | odd (original) | **Crystal load C20 / C21 = 18 pF** on a CL 6 pF crystal | Pulls the frequency some tens of ppm low; harmless for USB FS. Same as A / C / D. |
| 9 | ok / odd (original) | **TPS62590 capacitors at the low end** | VIN: C1 4u7 (10 uF typical). VDD: C6 4u7 + C8 / C18 / C24 / C25 / C26 / C27 6 x 100n + C9 10n + C10 1n = ~5.3 uF, at the bottom of the 4.7-22 uF range. Same as C (C18 is fitted on B, a 100n on VDD). |
| 10 | ok / odd (original) | **VBAT (C5) open; RTCX1 (A5) GND, RTCX2 (B5) open; RTC_ALARM (C3) open; WAKEUP0 (A4) GND; TRST (B4) open** | RTC unused; WAKEUP0 has no internal pull-up, so tying it is right. Same as A / C / D. |
| 11 | ok | **Q1 diode-connected PNP** | Base (1) + collector (3) on GND, emitter (2) on R28 / C28 / U3.17. This is the standard "PNP as diode" connection. It works only with the SOT-523 numbering as drawn: a B / E swap would leave the emitter grounded and the node at 2.8 V, which would be pointless. So the pins are consistent. |
| 12 | ok | **R2 spare line 4-5: R2.5 on +2V8, R2.4 open** | The mirror of C (C: R2.4 +2V8, R2.5 open): the array sits the other way round. R2 has four equal lines and no pin 1, so this is naming only. 10 Ohm per line: fine within the 31 mW / element rating (up to ~55 mA). |
| 13 | ok | **J3, J4, J5, J7, J8, J9: all six oval contact lands on GND** | Ground / shield contacts (each with its L via into the GND net). Nothing to check against a datasheet. |
| 14 | ok | **J6 = a second (soldered) USB cable entry in parallel with J2** | J6.1 VBUS, .2 D-, .3 D+, .4 ID, .5 cable ground (USB_GND_CONN, before L4): the same order as J2.1-5 (micro-USB order), so not reversed. |
| 15 | remark (parts list, not netlist) | **Values of the six sensor filter caps** | The notes list the unnamed bottom caps as "2u2 (x 4), 1n (x 2), 2u2", that is 5 x 2u2 + 2 x 1n, but step 3 named only six caps by C's roles (C3 / C4 / C5 = 2u2, C15 / C16 / C17 = 1n). The nets give each sensor line exactly one 2-cap pair (C3+C15, C4+C16, C5+C17). The values of the pair members are worth one look at the notes when the part list is made; the nets are unaffected. |

## Per part, pin by pin

### U2 LPC4330FET100 (balls in this scope; signal balls are sS's)

Ball functions checked against Table 3 (TFBGA100 column).

| Ball | Datasheet function | Net (other pads) | Verdict |
|---|---|---|---|
| E4, E5, F4 | VDDREG | VDD | ok |
| F10, K5 | VDDIO | VDD | ok (tied to VDDREG, as required) |
| C8, D4, D5, G8, J3, J6 | VSSIO (all six) | GND | ok |
| B2 | VDDA | VDDA: R25 10R from VDD, C12 100n | ok |
| C2 | VSSA | VSSA: R26 0R to GND, C12 | ok |
| C5 | VBAT | open | ok / odd (#10) |
| D1, D2 | USB0_VDDA3V3_DRIVER / USB0_VDDA3V3 | USB0_VDDA3V3: L6 from +2V8, C13 100n | ok; 2.8 V odd (#3) |
| D3, F2 | USB0_VSSA_TERM / USB0_VSSA_REF | USB0_VSSA: L7 to GND | ok |
| E3 | USB0_VBUS | VBUS | ok (5 V tolerant pad) |
| F3 | USB0_RREF | R22 12k to GND | ok (12.0k 1 % per datasheet) |
| B1 / C1 | XTAL1 / XTAL2 | X1.1 + C20 18p / X1.3 + C21 18p | ok (value #8) |
| A5 / B5 | RTCX1 / RTCX2 | GND / open | ok |
| C3 | RTC_ALARM | open | ok (output) |
| K3 | CLK0 (reset O; PU; CLKOUT) | U3.12 directly (no series R; C had R4 100R) | ok: clock out to the sensor's master-clock land |
| K6 | CLK2 | GND | odd (#7) |
| B6 | RESET (no internal pull-up) | RESET_N: R3 10k to VDD, C19 100n to GND, J1.5 | ok (10k x 100n = 1 ms) |
| A4 | WAKEUP0 (no internal pull-up) | GND | ok |
| A6 | DBGEN | R3.2, 10k to VDD | ok (functional mode) |
| H2 | TCK/SWDCLK (reset I; F) | R3.1 10k to VDD, J1.1 | ok (needs the pull-up: floating otherwise) |
| C4 | TMS/SWDIO | R3.4 10k to VDD, J1.2 | ok |
| G3 / H3 | TDI / TDO/SWO | J1.3 / J1.4 | ok |
| B4 | TRST (I; PU) | open | ok |
| C6 | P2_8 (boot) | VDD | ok, as A / C / D |
| C10 | P2_7 (ISP strap) | VDD | ok, as A / C / D |
| B10 / H1 | P2_9 (boot) / P1_0 | joined to each other only | ok, as A / D (C: both open) |
| K1 / K2 | P1_2 / P1_1 (boot) | U3.10 / U3.9 | odd but harmless (#5) |
| A1, A2, A3, B3 | ADC0_1, ADC0_0/DAC, ADC0_3, ADC0_2 | GND | ok (unused analogue inputs grounded; none reads Q1) |
| H6 | P1_10 | GND | odd (#1) |
| K7 | P1_12 | BUCK_MODE: U4.2 + R27 237k to GND | ok (odd #1: A / C / D use H6) |
| C9, G5, F6, F8, F9, H7 | P6_11, P6_1, P6_4, P6_9, P6_5, P6_0 | all open | odd (#6) |
| E9, E10 | USB1_DP / USB1_DM | open | ok (USB1 unused) |

Not rotated: a 180 degree turn would put VDDREG on F7 / F6 / E7 (open / open / SPIFI_CS) and VSSIO on H3 / G7 / G6 / D3 / B8 / B5 (TDO, open, open, USB0_VSSA, SPIFI_SIO3, open). A column mirror would put VDDREG on E7 / E6 / F7 (SPIFI_CS, I2C0_SDA, open).

### U1 LP5907SNX-2.8 (X2SON-4: 1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | OUT | +2V8 (C7 2u2 + C22 100n) | ok: 2.3 uF in the 0.7-10 uF range |
| 2 | GND | GND | ok |
| 3 | EN | VIN_LDO | ok (always on; EN has a 1 M pull-down inside) |
| 4 | IN | VIN_LDO: C14 1u, L27 from VIN | ok (C_IN >= 0.7 uF) |
| 5 | thermal pad | GND | ok ("GND or floating") |

### U4 TPS62590DRV (1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND, 7 exposed pad)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | SW | BUCK_SW: L8.2 | ok |
| 2 | MODE | BUCK_MODE: R27 237k to GND, U2.K7 (P1_12) | ok. Low = power-save / auto PFM-PWM; high = forced PWM. At reset the pin's pull-up (~40-60 uA) beats 237k, so MODE is high (PWM) until firmware drives it, as on A / C / D. |
| 3 | FB | BUCK_FB: R19 665k to VDD, R24 237k to GND, C23 22p to VDD | ok: 2.28 V; C23 in the 22-33 pF range |
| 4 | EN | VIN | ok |
| 5 | VIN | VIN: C1 4u7 | ok (2.5-5.5 V; ~5 V) |
| 6, 7 | GND, exposed pad | GND | ok |

L8 MLZ2012M2R2H (2.2 uH) from SW to VDD: ok (1.5-4.7 uH range, optimum 2.2 uH).

### X1 XRCGB24M000F0L00R0 (crystal on the (1)-(3) diagonal; (2) no connect)

| Pad | Net | Verdict |
|---|---|---|
| 1 | XTAL1 (U2.B1, C20) | ok |
| 3 | XTAL2 (U2.C1, C21) | ok |
| 2, 4 | open | ok: the no-connect diagonal; a 90 degree turn would have put the crystal on 2 / 4 |

### Q1 MMBT3906T (SOT-523: 1 B, 2 E, 3 C), R28 22k, C28 1u

| Pad | Function | Net | Verdict |
|---|---|---|---|
| Q1.1 | base | GND | ok |
| Q1.3 | collector | GND | ok (B-C tie = diode connection) |
| Q1.2 | emitter | CAM_VREF: R28.2, C28.2, U3.17 | ok: anode of the E-B diode, ~0.6 V at ~100 uA ((2.8 - 0.6) / 22k), about -2 mV/K |
| R28.1 / C28.1 | | +2V8 / GND | ok |

### Ferrites, inductors and resistors on rails

| Part | Pad 1 | Pad 2 | Verdict |
|---|---|---|---|
| L1 MPZ1608 100R | VBUS | VIN | ok (as C) |
| L4 MPZ1608 100R | GND | USB_GND_CONN (J2.5, J6.5) | ok (as C) |
| L6 CIM05U601 600R | +2V8 | USB0_VDDA3V3 | ok (as C) |
| L7 CIM05U601 600R | GND | USB0_VSSA | ok (C used a TDK 600R bead in the same place) |
| L27 MLF1005 2.2 uH | VIN_LDO | VIN | ok (pads reversed vs C, a 2-terminal part; 30 mA rating #2) |
| L8 MLZ2012 2.2 uH | VDD | BUCK_SW | ok |
| R19 665k | VDD | BUCK_FB | ok |
| R24 237k | GND | BUCK_FB | ok |
| R27 237k (top) | GND | BUCK_MODE | ok: MODE pull-down (C's R1 role; D's R1 is 237k too) |
| R22 12k | GND | USB0_RREF | ok |
| R25 10R | VDD | VDDA | ok |
| R26 0R | GND | VSSA | ok |
| R28 22k | +2V8 | CAM_VREF | ok |
| R2 4 x 10R | 1 CAM_VCC16, 2 CAM_VCC14, 3 CAM_VCC2, 4 open | 8, 7, 6, 5 all +2V8 | ok (#12) |
| R3 4 x 10k | 1 TCK, 2 DBGEN, 3 RESET_N, 4 TMS | 8, 7, 6, 5 all VDD | ok (the same line assignment as C) |
| R10 / R11 2k2 | I2C0_SDA / I2C0_SCL | VDD | ok (pull-ups in U6's VDD domain) |

### Decoupling and other capacitors (all 26 on B)

| Cap (value from the notes / role) | Rail side | Other side | Verdict |
|---|---|---|---|
| C1 4u7 | VIN | GND | ok (#9) |
| C14 1u | VIN_LDO | GND | ok |
| C7 2u2, C22 100n | +2V8 | GND | ok (C's C2 2u2 is not on B) |
| C6 4u7, C8 / C18 / C24 / C25 / C26 / C27 100n, C9 10n, C10 1n | VDD | GND | ok |
| C23 22p | VDD | BUCK_FB | ok (feed-forward) |
| C12 100n | VDDA | VSSA | ok |
| C13 100n | USB0_VDDA3V3 | GND | ok |
| C19 100n | RESET_N | GND | ok |
| C20 / C21 18p | XTAL1 / XTAL2 | GND | ok (#8) |
| C5 2u2 + C17 1n | CAM_VCC2 | GND | ok |
| C4 2u2 + C16 1n | CAM_VCC14 | GND | ok |
| C3 2u2 + C15 1n | CAM_VCC16 | GND | ok (values #15) |
| C28 1u | CAM_VREF | GND | ok |
| C11 100n | SHUTTER_A / SHUTTER_B | | sS's scope |

Every capacitor has one pad on GND except C11 (coil), C12 (VDDA-VSSA) and C23 (feed-forward). That is the same set of exceptions as C.

### Supply and ground pins of the other parts

| Part / pin | Function | Net | Verdict |
|---|---|---|---|
| U3.1, U3.13, U3.15 | GND (from the wiring) | GND | ok |
| U3.2 / U3.14 / U3.16 | supply (from the wiring) | CAM_VCC2 / CAM_VCC14 / CAM_VCC16 (+2V8 through 10R + 2u2 / 1n) | ok |
| U3.17 | bias / reference input (from the wiring) | CAM_VREF (~0.6 V) | ok |
| U3.12 | master clock in (from the wiring) | CLK0 (U2.K3) | ok (clock check only) |
| U3.3 / U3.4-6, U3.18 | | TP4 / open | sS's scope |
| U5.4 / U5.8 | GND / VCC | GND / +2V8 | ok (2.7-3.6 V part) |
| U5.3 W#/ACC/IO2, U5.7 HOLD#/IO3 | quad I/O | U2.B7 (P3_5) / U2.B8 (P3_4), no external pull-ups | ok (the MCU pins reset with pull-ups; as A / C / D) |
| U6.1 / U6.8 | GND / VCC | GND / VDD | ok (as C) |
| U6.3-5 | NC ("must not be connected") | open | ok |
| L3.5, L3.8 / L3.1 | GND / VBUS | GND / VBUS | ok |
| J1.6, J1.8 / J1.7 | | GND / VBUS | ok (as C) |
| J2.1 / J2.5, J6.1 / J6.5 | VBUS / cable GND | VBUS / USB_GND_CONN | ok (#14) |
| J2.MP | fixing tabs | open | ok (as C) |
| J3, J4, J5, J7, J8, J9 | contact lands | GND | ok (#13) |
| TP1 / TP2 / TP3 | | CAM_VCC16 / CAM_VCC14 / CAM_VCC2 | ok |
| TP7 / TP8 / TP9 | | VDD / VIN / +2V8 | ok (as C) |
| TP4 | | U3.3 | sS's scope (not a supply) |

## Mirrored / rotated check

| Part | Test | Result |
|---|---|---|
| U1 | 1 OUT on +2V8, 2 / 5 GND, 3 + 4 together on VIN_LDO | not mirrored (a mirror would put OUT on IN's place) |
| U4 | SW to L8, FB to the divider, EN + VIN together, 6 / 7 GND | not mirrored |
| X1 | crystal on the diagonal 1 / 3, 2 / 4 open | not rotated |
| U5 | 4 GND, 8 VCC (+2V8) | not mirrored (a flip would swap GND and VCC) |
| U6 | 1 GND, 8 VCC (VDD), 3-5 open | not mirrored |
| L3 | 1 VBUS, 5 / 8 GND | not mirrored |
| Q1 | B + C tied to GND, E to the R28 node | consistent with 1 B / 2 E / 3 C; a B / E swap would make the circuit pointless |
| U2 | all six VSSIO on GND, VDDREG / VDDIO on VDD, XTAL on B1 / C1 | not rotated or mirrored (see the U2 table) |
| U3 | GND 1 / 13 / 15, decoupled supplies 2 / 14 / 16, each GND next to a supply | land order as drawn fits; the pattern equals C's (C: 1 / 18 / 20 GND, 2 / 19 / 21 VCC); reversed, GND would sit on the open lands 18 / 6 / 4 and the supplies on 17 (Q1 bias) / 5 (open) / 3 (TP4) |
| R2 / R3 | isolated arrays | line pairs 1-8 / 2-7 / 3-6 / 4-5 consistent |
| J1 / J2 / J6 | connector order | J1 = C's numbering by net; J2 / J6 VBUS at 1, cable ground at 5 |

## Proposed net names

| name | pads | reason |
|---|---|---|
| GND | C1.2, C3.1, C4.1, C5.1, C6.2, C7.2, C8.2, C9.2, C10.2, C13.1, C14.2, C15.2, C16.1, C17.1, C18.1, C19.2, C20.1, C21.2, C22.1, C24.1, C25.1, C26.1, C27.1, C28.1, J1.6, J1.8, J3.1, J4.1, J5.1, J7.1, J8.1, J9.1, L3.5, L3.8, L4.1, L7.1, Q1.1, Q1.3, R22.1, R24.1, R26.1, R27.1, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.C8, U2.D4, U2.D5, U2.G8, U2.H6, U2.J3, U2.J6, U2.K6, U3.1, U3.13, U3.15, U4.6, U4.7, U5.4, U6.1 (+50 vias) | C / A / D name: VSSIO, regulator / flash / CP / sensor grounds, decoupling returns, tied ADC / WAKEUP / RTCX1 / CLK2 / P1_10 balls, Q1 base + collector, ground contacts J3-J9 |
| VDD | C6.1, C8.1, C9.1, C10.1, C18.2, C23.1, C24.2, C25.2, C26.2, C27.2, L8.1, R3.5, R3.6, R3.7, R3.8, R10.2, R11.2, R19.1, R25.1, TP7.1, U2.C6, U2.C10, U2.E4, U2.E5, U2.F4, U2.F10, U2.K5, U6.8 (+15 vias) | C name: buck output 2.28 V; VDDREG + VDDIO; P2_7 / P2_8 straps; pull-ups; U6 VCC (pad set identical to C's) |
| +2V8 | C7.1, C22.2, L6.1, R2.5, R2.6, R2.7, R2.8, R28.1, TP9.1, U1.1, U5.8 (+3 vias) | C name: LP5907-2.8 OUT; flash VCC; L6; R2 to the sensor; R28 to the Q1 bias |
| VBUS | J1.7, J2.1, J6.1, L1.1, L3.1, U2.E3 (+4 vias) | C name; J6.1 added (second cable entry) |
| VIN | C1.1, L1.2, L27.2, TP8.1, U4.4, U4.5 (+3 vias) | C name: VBUS after L1; U4 VIN + EN; L27 input |
| VIN_LDO | C14.1, L27.1, U1.3, U1.4 | C name: U1 IN + EN after L27 |
| BUCK_FB | C23.2, R19.2, R24.2, U4.3 | C name |
| BUCK_SW | L8.2, U4.1 | C name |
| BUCK_MODE | R27.2, U2.K7, U4.2 (+2 vias) | C name: U4 MODE, R27 237k pull-down, driven by P1_12 (K7) on B |
| USB0_VDDA3V3 | C13.2, L6.2, U2.D1, U2.D2 (+1 via) | C name |
| USB0_VSSA | L7.2, U2.D3, U2.F2 (+2 vias) | C name |
| USB0_RREF | R22.2, U2.F3 | C name |
| VDDA | C12.1, R25.2, U2.B2 (+1 via) | C name |
| VSSA | C12.2, R26.2, U2.C2 (+1 via) | C name |
| USB_GND_CONN | J2.5, J6.5, L4.2 (+2 vias) | C name: cable ground before L4 (J6.5 added) |
| XTAL1 | C20.2, U2.B1, X1.1 | C name |
| XTAL2 | C21.1, U2.C1, X1.3 | C name |
| RESET_N | C19.1, J1.5, R3.3, U2.B6 (+4 vias) | C name |
| TCK_SWCLK | J1.1, R3.1, U2.H2 | C name |
| TMS_SWDIO | J1.2, R3.4, U2.C4 (+3 vias) | C name |
| TDI | J1.3, U2.G3 (+2 vias) | C name |
| TDO_SWO | J1.4, U2.H3 | C name |
| DBGEN | R3.2, U2.A6 (+2 vias) | C name |
| P2_9_P1_0 | U2.B10, U2.H1 (+2 vias) | A / D name: boot pin P2_9 joined to P1_0 only (not on C) |
| CAM_VCC2 | C5.2, C17.2, R2.3, TP3.1, U3.2 (+1 via) | C name (C's CAM_VCC2: the same R2 line 3-6, C5 / C17, TP3): sensor supply land 2 |
| CAM_VCC14 | C4.2, C16.2, R2.2, TP2.1, U3.14 (+1 via) | C style (C's CAM_VCC19 role: R2 line 2-7, C4 / C16, TP2), named by B's land 14 |
| CAM_VCC16 | C3.2, C15.1, R2.1, TP1.1, U3.16 (+1 via) | C style (C's CAM_VCC21 role: R2 line 1-8, C3 / C15, TP1), named by B's land 16 |
| CAM_VREF | C28.2, Q1.2, R28.2, U3.17 (+2 vias) | new: ~0.6 V Vbe reference / temperature diode (Q1 E-B, R28 22k from +2V8, C28 1u) into sensor land 17 |

Shared with sS's signal scope (suggestion only; sS's name wins):

| name | pads | reason |
|---|---|---|
| CAM_MCLK | U2.K3, U3.12 (+1 via) | C name for the sensor's master clock (C: CLK0 -> R4 -> CAM_MCLK). B has no series resistor, so it is one net; alternatively A / D's CLK0 |

Every net in the P scope has a name. Not in scope or no net:
- single pads (no net) in my parts: U2.B4 TRST, U2.B5 RTCX2, U2.C3 RTC_ALARM, U2.C5 VBAT, U2.C9 / F6 / F8 / F9 / G5 / H7 (port-6), U2.E9 / E10 (USB1), X1.2 / X1.4, R2.4, U6.3-5, J2.MP, H1-H5, FID1-6;
- the boot-pin nets K1-U3.10 and K2-U3.9 and the other sensor / SPIFI / I2C / USB / coil nets are sS's to name.
