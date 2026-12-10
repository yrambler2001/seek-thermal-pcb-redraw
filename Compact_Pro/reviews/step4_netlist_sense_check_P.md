# Board C, step 4: datasheet sense check P (power, clocks, reset, boot, U2 supply / ground balls)

Checker `sP`, 2026-11-27. Input: `work\C\nets_final_all.txt` (114 sets, 322 pads; every U2 ball and every pin of U1, U3, U4, U5, U6, L3, X1, J1, R2, R3 is present exactly once), `parts C.txt`, the datasheets under `datasheets\` (LPC4330 Table 3 / Table 5 / Table 10, LP5907 Table 4-2 and section 5.6, TPS62590 p.3 and section 8.2.2, XRCGB24M Fig. 1, W25Q32JV section 3, ECMF02-4CMX8 p.1, MFI337S3959 pinout page, TDK MLF1005 / MLZ2012 tables). Board A / D net names (`A\` / `D\decisions\nets.yaml`) were used for naming only.

## Result in short

- **Wrong: none.** No power, ground, clock, reset or boot connection contradicts a datasheet.
- **Mirrored / rotated: none.** U1, U4, X1, U5, U6, L3, U2 and U3 all land their supply and ground pins on the right functions. U3's supply pattern confirms the user's pin 1 end (pin 1 = GND).
- **Rails:**

  | Rail | Source | Feeds |
  |---|---|---|
  | VBUS | J2.1 | L1, ECMF L3.1, USB0_VBUS, J1.7 |
  | VIN | VBUS after L1 | U4 VIN + EN, C1, L27, TP8 |
  | VIN_LDO | VIN after L27 | U1 IN + EN, C14 |
  | VDD | U4 buck output via L8, 0.6 x (1 + 665k / 237k) = **2.28 V** | VDDREG, VDDIO, P2_7 / P2_8 straps, R3 pull-ups, I2C pull-ups, U6 VCC, VDDA (through R25), TP7 |
  | +2V8 | U1 LP5907-2.8 OUT | U5 VCC, USB0_VDDA3V3 (through L6), the sensor (through the 0 R array R2), TP9 |

  Return paths:
  - GND;
  - VSSA (0 R R26);
  - USB0_VSSA (ferrite L7);
  - USB_GND_CONN (cable ground, ferrite L4).

  These are the same rails as A / D, plus three sensor branches.
- **Buck output:** the divider is R19 665k (VDD to FB) over R24 237k (FB to GND), with C23 22 pF feed-forward, so VDD = 2.28 V, as on A / D. R1 (100k) is not part of the divider: it is the MODE pull-down (MODE is driven by P1_10 / H6).
- **U3 VCC:** U3 pins 2, 19 and 21 come from **+2V8**, each through its own line of the 0 R array R2:
  - pin 2 through R2 line 3-6, with C5 2.2 uF + C17 1 nF, TP3, TP4;
  - pin 19 through line 2-7, with C4 + C16, TP2;
  - pin 21 through line 1-8, with C3 + C15, TP1.

  Line 4-5 is unused (R2.5 is open). U3 GND pins 1, 18 and 20 are on GND.
- **Boot straps: same fixed straps as A / D**, but C cannot reach P1_1 / P1_2 from outside:
  - **P2_8 (C6) is tied to VDD**, as on A / D.
  - **P2_7 (C10) is tied to VDD**, as on A / D, so USART0 ISP is never entered.
  - P2_9 (B10), P1_2 (K1) and P1_1 (K2) are left open on their internal pull-ups.
    - On A / D, P1_1 and P1_2 go to the host connector J3, and P2_9 is joined to P1_0.
  - The resulting pattern 1111 is not listed in Table 5. The same goes for A / D, which also have P2_8 hard-high and P2_9 pulled up. All three boards must therefore boot from the OTP BOOT_SRC setting (presumably SPIFI to U5).
- **Odd but most likely original:**
  1. C7 22 uF on +2V8, giving the LDO roughly 31 uF of output capacitance;
  2. CLK2 (K6) tied to GND;
  3. GPIO ID straps on port 6;
  4. USB0 analogue supply at 2.8 V;
  5. VDD only 2.28 V;
  6. 18 pF load capacitors on a 6 pF crystal;
  7. VBAT open;
  8. L27 rated 30 mA feeds the whole +2V8 rail.

  Details below.
- **Every net in scope has a name** (table at the end).

## Odd / wrong items, most important first

| # | Class | Item | Detail |
|---|---|---|---|
| 1 | odd (worth one look) | **C7 22 uF on +2V8** (C7.1 on +2V8, C7.2 on GND) | The LP5907 output capacitance is specified as 0.7-10 uF (datasheet 5.6, 7.2). +2V8 carries C2 2.2 uF + C22 0.1 uF + C7 22 uF, plus C3 / C4 / C5 2.2 uF each through the 0 R array: about 31 uF. The input capacitor C14 (1 uF, behind L27 2.2 uH) is far smaller than the output capacitance; the datasheet asks for C_IN >= C_OUT. C7 does not exist on A / D, and its value is the user's note. It would fit the buck output instead: VDD has only C6 4.7 uF, and the TPS62590 range is 4.7-22 uF. Not "wrong": an over-capacitive LP5907 normally still regulates. But if a photo re-check is cheap, confirm that C7's top pad really joins +2V8 and not VDD. |
| 2 | odd (original) | **CLK2 (K6) tied to GND** | On TFBGA100, K6 is CLK2: function 0 EMC_CLK3, reset state "O; PU". It is not a ground ball, although on the TFBGA180, K6 is a VSS ball. A and D tie K6 to GND too, so this is the original design, not a reading error. |
| 3 | odd (original, consistent) | **Port-6 GPIOs strapped to rails** | P6_11 (C9) and P6_1 (G5) go to GND on all three boards. The pins P6_4 (F6), P6_9 (F8), P6_5 (F9) and P6_0 (H7) differ per board, with an open pin read as 1 through the reset pull-up. The (F6, F8, F9, H7) codes are:<br>- A = 0 0 1 1 (F6, F8 to GND);<br>- D = 1 1 0 0 (F6, F8 to VDD; F9, H7 to GND);<br>- **C = 0 1 0 1** (F6, F9 to GND; F8, H7 open).<br>All three codes differ, so this looks like a board-ID strap set. C's F9 (rather than A's F8) is therefore plausible, not a misread neighbour. |
| 4 | odd (original) | **USB0_VDDA3V3 (D1, D2) from +2V8 through L6** | The LPC4330 asks for 3.0-3.6 V on USB0_VDDA3V3_DRIVER / USB0_VDDA3V3 (Table 10); here they get 2.8 V. A and D have the same arrangement. |
| 5 | odd (original) | **VDD = 2.28 V** | This is at the bottom of the 2.2-3.6 V range for VDDIO, VDDREG and VDDA. With the +-2.5 % FB tolerance, the worst case is about 2.22 V. The design differs from the TPS62590 example (R_bot 180k / 360k; 237k is used), but R_top + R_bot = 902k stays under the 1 M limit, and the 22 pF feed-forward capacitor is in range. Same as A / D. The flash and sensor run at 2.8 V while the MCU drives them at 2.28 V. This works: 0.7 x 2.8 = 1.96 V < 2.28 V, and the LPC inputs are 5 V tolerant. |
| 6 | odd (original) | **Crystal load C20 / C21 = 18 pF** | The XRCGB24M000F0L00R0 is specified for C_L = 6 pF. 18 pF + 18 pF in series plus stray gives about 11-12 pF, so the frequency is pulled low by some tens of ppm. That is harmless for USB full speed. Same values as A / D. |
| 7 | odd (original) | **L27 (MLF1005G2R2J, 2.2 uH, rated 30 mA, 1.3 ohm max) feeds all of +2V8** | The load is U5 flash, the USB0 analogue supply and, on C, also the image sensor's three VCC pins. 30 mA may be tight with the sensor. A has the same part, but without a sensor. |
| 8 | odd | **R2.5 open** | Line 4-5 of the 0 R array has +2V8 on R2.4 and nothing on R2.5. This is a spare branch, harmless. |
| 9 | ok / odd (original) | **VBAT (C5) open; RTCX1 (A5) to GND, RTCX2 (B5) open; RTC_ALARM (C3) open; WAKEUP0 (A4) to GND** | The datasheet lists "VBAT floating" conditions, and the RTC takes power from the main supply when present. The RTC oscillator is unused. Same as A / D. |
| 10 | ok / odd (original) | **TPS62590 capacitors at the low end** | VIN: C1 4.7 uF (10 uF recommended). VDD: C6 4.7 uF + 5 x 0.1 uF + 10 nF + 1 nF, which is the minimum of the 4.7-22 uF range. C18 (N/A, not fitted) is a spare VDD-GND position. Same as A / D. |
| 11 | odd (differs from A / D) | **P2_9 (B10) and P1_0 (H1) both open** | A and D join these two balls with a trace and nothing else. On C, both are single pads. Electrically it changes nothing, since both pins have reset pull-ups. Worth a glance only if the B10 / H1 area is re-checked anyway. |
| 12 | ok | **J2.MP (connector tabs) has no net; J1 has no target-voltage pad** (J1.6 / J1.8 GND, J1.7 VBUS) | Same as A. |

## Per part, pin by pin

### U2 LPC4330FET100 (balls in this scope)

The signal balls not listed here are sS's.

| Ball | Datasheet function | Net (pads) | Verdict |
|---|---|---|---|
| E4, E5, F4 | VDDREG | VDD | ok |
| F10, K5 | VDDIO | VDD | ok (tied to VDDREG, as the datasheet requires) |
| B2 | VDDA (ADC reference) | VDDA: R25 10 R from VDD, C12 0.1 uF | ok |
| C2 | VSSA | VSSA: R26 0 R to GND, C12 | ok |
| C5 | VBAT | open | ok / odd (#9) |
| D1, D2 | USB0_VDDA3V3_DRIVER, USB0_VDDA3V3 | USB0_VDDA3V3: L6 from +2V8, C13 0.1 uF | ok, 2.8 V odd (#4) |
| D3, F2 | USB0_VSSA_TERM, USB0_VSSA_REF | USB0_VSSA: L7 to GND | ok |
| E3 | USB0_VBUS | VBUS | ok |
| F3 | USB0_RREF | R22 12k 1 % to GND | ok |
| C8, D4, D5, G8, J3, J6 | VSSIO (all six of the package) | GND | ok |
| B1 / C1 | XTAL1 / XTAL2 | X1.1 + C20 18 pF / X1.3 + C21 18 pF | ok (#6 odd value) |
| A5 / B5 | RTCX1 / RTCX2 | GND / open | ok (RTC oscillator unused) |
| C3 | RTC_ALARM | open | ok (output) |
| K3 | CLK0 (CLKOUT) | R4 100 R, then sensor MCLK U3.17 | ok: a clock output drives the sensor master clock |
| K6 | CLK2 | GND | odd (#2) |
| B6 | RESET | RESET_N: R3 10k to VDD, C19 0.1 uF to GND, J1.5 | ok (no internal pull-up, so the external pull-up is needed) |
| A4 | WAKEUP0 | GND | ok (no internal pull-up; held inactive) |
| A6 | DBGEN | R3 10k to VDD | ok (functional mode per Table 3) |
| H2 | TCK/SWDCLK (reset state floating) | R3 10k to VDD, J1.1 | ok |
| C4 | TMS/SWDIO | R3 10k to VDD, J1.2 | ok |
| G3 / H3 | TDI / TDO/SWO | J1.3 / J1.4 | ok |
| B4 | TRST | open | ok (internal pull-up) |
| C6 | P2_8 (boot) | VDD | ok, as A / D |
| C10 | P2_7 (low at reset = USART0 ISP) | VDD | ok, as A / D |
| B10 | P2_9 (boot) | open (pull-up) | odd (#11) |
| K1 / K2 | P1_2 / P1_1 (boot) | open (pull-ups) | ok (A / D route them to J3, which C does not have) |
| A1, A2, A3, B3 | ADC0_1, ADC0_0/DAC, ADC0_3, ADC0_2 | GND | ok (unused analogue inputs grounded) |
| C9, G5 | P6_11, P6_1 | GND | odd, original (#3) |
| F6, F9 / F8, H7 | P6_4, P6_5 / P6_9, P6_0 | GND / open | odd, ID straps (#3) |
| H6 | P1_10 | BUCK_MODE | ok |
| G4 | P1_7 | U6.7 RST (CP warm reset / address select) | ok (reset pull-up keeps it high) |

### U1 LP5907 X2SON-4 (DQN; pinout per Table 4-2: 1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | OUT | +2V8 | ok (output capacitance odd: #1) |
| 2 | GND | GND | ok |
| 3 | EN | VIN_LDO | ok (always on) |
| 4 | IN | VIN_LDO: C14 1 uF, L27 from VIN | ok |
| 5 | thermal pad | GND | ok |

### U4 TPS62590 WSON-6 (1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND, 7 exposed pad)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | SW | BUCK_SW: L8.2 | ok |
| 2 | MODE | BUCK_MODE: R1 100k to GND, P1_10 | ok (power-save by default, PWM when P1_10 is driven high) |
| 3 | FB | BUCK_FB: R19 665k to VDD, R24 237k to GND, C23 22 pF to VDD | ok, 2.28 V |
| 4 | EN | VIN | ok |
| 5 | VIN | VIN: C1 4.7 uF | ok |
| 6, 7 | GND, exposed pad | GND | ok |

L8 (MLZ2012M2R2H: 2.2 uH, Isat 400 mA, 0.16 ohm max) runs from SW to VDD: ok, the datasheet's optimum value.

### X1 XRCGB24M000F0L00R0 (terminals (1) and (3) are the crystal; (2) is no-connect, internally tied to the fourth pad)

| Pad | Net | Verdict |
|---|---|---|
| 1 | XTAL1 | ok |
| 3 | XTAL2 | ok |
| 2, 4 | open | ok: the no-connect pair. Pads 1 and 3 are diagonal, so a 90 degree turn would have put the crystal on 2 / 4; it is not rotated. |

### Ferrites, inductors, resistors on rails

| Part | Pad 1 | Pad 2 | Verdict |
|---|---|---|---|
| L1 MPZ1608 100 R | VBUS | VIN | ok (as A) |
| L4 MPZ1608 100 R | GND | USB_GND_CONN (J2.5) | ok (as A) |
| L6 CIM05U601 600 R | +2V8 | USB0_VDDA3V3 | ok (as A) |
| L7 MMZ1005S601 600 R | GND | USB0_VSSA | ok (as A) |
| L27 MLF1005 2.2 uH | VIN | VIN_LDO | ok (30 mA rating odd: #7) |
| L8 MLZ2012 2.2 uH | VDD | BUCK_SW | ok |
| R1 100k | GND | BUCK_MODE | ok |
| R19 665k / R24 237k | VDD-FB / GND-FB | | ok |
| R22 12k 1 % | GND | USB0_RREF | ok (datasheet: 12.0k 1 % to ground) |
| R25 10 R | VDD | VDDA | ok |
| R26 0 R | GND | VSSA | ok |
| R3 10k x 4 (isolated 1-8, 2-7, 3-6, 4-5) | 1 TCK, 2 DBGEN, 3 RESET_N, 4 TMS | 8, 7, 6, 5 all VDD | ok. Each line runs from a signal to VDD. The line-to-signal assignment differs from A (A: 1-4 VDD, 5 DBGEN, 6 RESET_N, 7 TMS, 8 TCK), which does not matter for four equal pull-ups. |
| R2 0 R x 4 | 1-4 all +2V8 | 8 SENS_VCC21, 7 SENS_VCC19, 6 SENS_VCC2, 5 open | ok (#8) |
| R10 / R11 2k2 | U6 SDA / SCL | VDD | ok (the I2C pull-ups share U6's VDD domain) |

### Decoupling and other capacitors

| Cap (value) | Rail side | Other side | Verdict |
|---|---|---|---|
| C1 4.7 uF | VIN | GND | ok |
| C14 1 uF | VIN_LDO | GND | ok |
| C2 2.2 uF, C22 0.1 uF, C7 22 uF | +2V8 | GND | ok; C7 odd (#1) |
| C6 4.7 uF, C8 / C24 / C25 / C26 / C27 0.1 uF, C9 10 nF, C10 1 nF, C18 N/A | VDD | GND | ok |
| C23 22 pF | VDD | BUCK_FB | ok (feed-forward, 22-33 pF per datasheet) |
| C12 0.1 uF | VDDA | VSSA | ok |
| C13 0.1 uF | USB0_VDDA3V3 | GND | ok |
| C19 0.1 uF | RESET_N | GND | ok (10k x 0.1 uF = 1 ms) |
| C20 / C21 18 pF | XTAL1 / XTAL2 | GND | ok (value odd: #6) |
| C5 2.2 uF + C17 1 nF | SENS_VCC2 | GND | ok |
| C4 2.2 uF + C16 1 nF | SENS_VCC19 | GND | ok |
| C3 2.2 uF + C15 1 nF | SENS_VCC21 | GND | ok |
| C11 0.1 uF | coil nets (TH1 / TH2) | | sS scope |

All 27 capacitors have one pad on a rail, except C11 (coil), C12 (VDDA-VSSA) and C23 (feed-forward).

### Supply and ground pins of the other parts

| Part / pin | Function | Net | Verdict |
|---|---|---|---|
| U3.1, U3.18, U3.20 | GND (user) | GND | ok |
| U3.2 / U3.19 / U3.21 | VCC (user) | SENS_VCC2 / SENS_VCC19 / SENS_VCC21 (+2V8 via R2) | ok |
| U3.17 / U3.16 | MCLK / PCLK | R4 to CLK0 (K3) / R5 to P1_14 (J8, SGPIO10, a clock-capable SGPIO input) | ok (clock check only; the bus is sS's) |
| U3.3, U3.22, U3.23 / U3.4 | UNK | open / TP5 | sS scope |
| U5.4 / U5.8 | GND / VCC | GND / +2V8 | ok (W25Q32JV: 2.7-3.6 V) |
| U5.3 /WP (IO2), U5.7 /HOLD (IO3) | quad I/O | SPIFI_SIO2 (B7) / SPIFI_SIO3 (B8), no external pull-ups | ok (P3_4 / P3_5 reset with pull-ups, so the flash is neither held nor write-protected at boot; same as A / D) |
| U6.1 / U6.8 | GND / VCC | GND / VDD | ok (D used +2V8; C uses VDD) |
| U6.3-5 | NC ("must not be connected") | open | ok |
| L3.5, L3.8 | GND | GND | ok |
| L3.1 | VBUS | VBUS | ok |
| J1.6, J1.8 / J1.7 | GND / VBUS | | ok (as A) |
| J2.1 / J2.5 | VBUS / cable GND | VBUS / USB_GND_CONN | ok (as A) |
| TP7 / TP8 / TP9 | | VDD / VIN / +2V8 | ok |
| TP1 / TP2 / TP3 + TP4 | | SENS_VCC21 / SENS_VCC19 / SENS_VCC2 | ok |

## Mirrored / rotated check

| Part | Test | Result |
|---|---|---|
| U1 | OUT / GND / EN / IN | all on the right nets: not mirrored |
| U4 | SW to the inductor, FB to the divider, EN and VIN together, 6 and 7 to GND | not mirrored |
| X1 | The crystal sits on the diagonal pads 1 / 3; 2 / 4 are open | not rotated |
| U5 | 4 GND, 8 VCC | not mirrored; a flip would put GND on VCC |
| U6 | 1 GND, 8 VCC | not mirrored |
| L3 | 1 VBUS; 5 and 8 GND; 6 / 7 to USB0_DP / USB0_DM | not mirrored |
| U2 | All six VSSIO balls on GND, VDDREG E4 / E5 / F4 and VDDIO F10 / K5 on VDD | not rotated; a 180 degree turn would put VDDREG on F6 / F7 / E7 (GND / open / SPIFI_CS) |
| U3 | GND on 1 / 18 / 20 and individually decoupled VCC on 2 / 19 / 21 | the user's pin 1 end is right. Reversed, GND would be on 23 / 6 / 4 and VCC on 22 / 5 / 3: data lines, open pads and TP5. |
| R2 / R3 | isolated arrays | line pairs consistent with 1-8 / 2-7 / 3-6 / 4-5 |

## Proposed net names

| name | pads | reason |
|---|---|---|
| GND | C1.2, C2.1, C3.2, C4.1, C5.1, C6.2, C7.2, C8.2, C9.2, C10.2, C13.1, C14.1, C15.2, C16.1, C17.1, C18.1, C19.2, C20.1, C21.2, C22.1, C24.1, C25.1, C26.1, C27.1, J1.6, J1.8, L3.5, L3.8, L4.1, L7.1, R1.1, R22.1, R24.1, R26.1, U1.2, U1.5, U2.A1, U2.A2, U2.A3, U2.A4, U2.A5, U2.B3, U2.C8, U2.C9, U2.D4, U2.D5, U2.F6, U2.F9, U2.G5, U2.G8, U2.J3, U2.J6, U2.K6, U3.1, U3.18, U3.20, U4.6, U4.7, U5.4, U6.1 (+33 vias) | A / D name: VSSIO balls, regulator / flash / CP / sensor grounds, decoupling returns, tied ADC / WAKEUP / RTCX1 / CLK2 / port-6 strap balls |
| VDD | C6.1, C8.1, C9.1, C10.1, C18.2, C23.1, C24.2, C25.2, C26.2, C27.2, L8.1, R3.5, R3.6, R3.7, R3.8, R10.2, R11.2, R19.1, R25.1, TP7.1, U2.C6, U2.C10, U2.E4, U2.E5, U2.F4, U2.F10, U2.K5, U6.8 (+15 vias) | A / D name: buck output (L8, top of R19), 2.28 V; VDDREG + VDDIO; P2_7 / P2_8 straps; R3 / R10 / R11 pull-ups; U6 VCC |
| +2V8 | C2.2, C7.1, C22.2, L6.1, R2.1, R2.2, R2.3, R2.4, TP9.1, U1.1, U5.8 (+5 vias) | A / D name: LP5907-2.8 OUT; flash VCC; L6 to USB0; R2 to the sensor |
| VBUS | J1.7, J2.1, L1.1, L3.1, U2.E3 (+4 vias) | A name: connector VBUS, ECMF VBUS, USB0_VBUS, L1 input |
| VIN | C1.1, L1.2, L27.1, TP8.1, U4.4, U4.5 (+2 vias) | A / D name: VBUS after L1; U4 VIN + EN |
| VIN_LDO | C14.2, L27.2, U1.3, U1.4 | A / D name: U1 IN + EN after L27 |
| BUCK_FB | C23.2, R19.2, R24.2, U4.3 | A / D name: U4 FB |
| BUCK_SW | L8.2, U4.1 | A / D name: U4 SW |
| BUCK_MODE | R1.2, U2.H6, U4.2 (+4 vias) | A / D name: U4 MODE, R1 pull-down, P1_10 |
| USB0_VDDA3V3 | C13.2, L6.2, U2.D1, U2.D2 (+1 via) | A / D name |
| USB0_VSSA | L7.2, U2.D3, U2.F2 (+2 vias) | A / D name |
| USB0_RREF | R22.2, U2.F3 (+1 via) | A / D name |
| VDDA | C12.1, R25.2, U2.B2 (+1 via) | A / D name |
| VSSA | C12.2, R26.2, U2.C2 (+1 via) | A / D name |
| USB_GND_CONN | J2.5, L4.2 (+2 vias) | A name: cable ground before L4 |
| XTAL1 | C20.2, U2.B1, X1.1 | A / D name |
| XTAL2 | C21.1, U2.C1, X1.3 | A / D name |
| RESET_N | C19.1, J1.5, R3.3, U2.B6 (+4 vias) | A / D name |
| TCK_SWCLK | J1.1, R3.1, U2.H2 | A / D name |
| TMS_SWDIO | J1.2, R3.4, U2.C4 (+3 vias) | A / D name |
| TDI | J1.3, U2.G3 (+2 vias) | A / D name |
| TDO_SWO | J1.4, U2.H3 | A / D name |
| DBGEN | R3.2, U2.A6 (+2 vias) | A / D name |
| CLK0 | R4.2, U2.K3 | A / D name: CLK0 (K3) to the series resistor R4 |
| SENS_VCC2 | C5.2, C17.2, R2.6, TP3.1, TP4.1, U3.2 (+1 via) | new: +2V8 branch (R2 line 3-6) to sensor VCC pin 2 |
| SENS_VCC19 | C4.2, C16.2, R2.7, TP2.1, U3.19 (+1 via) | new: +2V8 branch (R2 line 2-7) to sensor VCC pin 19 |
| SENS_VCC21 | C3.1, C15.1, R2.8, TP1.1, U3.21 (+1 via) | new: +2V8 branch (R2 line 1-8) to sensor VCC pin 21 |

Clock and reset nets shared with sS's signal scope. These are suggestions; sS's prefix wins if it differs.

| name | pads | reason |
|---|---|---|
| SENS_MCLK | R4.1, U3.17 (+1 via) | new: sensor MCLK, from CLK0 / CLKOUT through R4 100 R |
| SENS_PCLK | R5.1, U3.16 (+1 via) | new: sensor pixel clock, into R5 100 R |
| P1_14 | R5.2, U2.J8 (+2 vias) | A / D style for the MCU side of a series resistor (as P1_17, P2_5): P1_14 (J8, SGPIO10 clock input) |
| SENS_ARESET_N | U2.J5, U2.K4, U3.13 (+2 vias) | new: sensor reset ARESET_N from P1_9 + P1_6 |
| CP_RST | U2.G4, U6.7 (+2 vias) | new: U6 RST (warm reset / I2C address select), driven by P1_7 |

Every net in the P scope has a name. Not in scope:
- single pads (no net): U2 open balls, X1.2 / X1.4, R2.5, J2.MP, H1-H5, FID1-6, U3.3 / 22 / 23, U6.3-5;
- sS's signal nets.
