# Step 4: netlist sense check, signal nets (board C, checker sS)

Reviewer: datasheet sense checker `sS` (agent), 2026-11-27. Only `work/C/nets_final_all.txt`, `parts C.txt` (with the
user's U3 pin list) and the datasheets in `datasheets/` were used. Board A's and D's `nets.yaml` were used for names
only. Scope: every net that is not a supply, ground, clock (XTAL), reset or boot strap; checker `sP` does those.

## Result in short

- **0 wrong.** Every signal net lands on a pin whose datasheet function fits.
- **U3 (image sensor):** the user's numbering (pin 1 at the top) is confirmed.
  - DATA0..DATA7 (pins 12..5) reach **SGPIO0..SGPIO7 in exact order** through L2 / L5.
  - PCLK (16) reaches SGPIO10 through R5; FRAME (14) reaches SGPIO8 + SGPIO15 (+ P1_11); RW (15) reaches SGPIO9 +
    SGPIO13 (+ P6_2); MCLK (17) reaches CLK0 (a clock output) through R4; ARESET_N (13) reaches two GPIOs.
  - So the interface is the LPC4330's **SGPIO** used as a parallel camera port (the chip has no camera interface).
  - A reversed row cannot be right: GND and VCC would land on open pads and on data lines.
- **Shutter coil:** an H-bridge made only from the LPC4330's **4 high-drive pins** (P2_3, P2_4 direct; P1_17, P2_5
  through 100R), with C11 across the coil. Plausible. **SHUTTER_A = TH2** (D8 / P2_3), **SHUTTER_B = TH1** (D9 /
  P2_4), by the rule "A = the terminal on the lower-numbered U2 ball".
- **U5, U6, L3, J2, J1, R3:** pin for pin as the datasheets want: SPIFI 6 / 6, CP I2C on I2C0 (not swapped), USB
  D+ / D- not swapped, filter in flow-through.
- **No part looks mirrored or rotated.**
- **3 odd items worth one look at the photo** (items 1, 2 below). Everything else that is odd is the design.
- **Every net in my scope (49 of 68) has a name** (section 6).

## 1. Odd or wrong (most important first)

1. **odd, worth one look: TP4 and U3.3.** TP3 and TP4 are both on the U3.2 VCC net; U3.3 (UNK) joins nothing.
   - TP1 = pin 21, TP2 = pin 19, TP3 = pin 2, TP5 = pin 4. With TP4 on pin 3 the pattern would be complete.
   - Check on the photo whether TP4 belongs to U3.3 rather than to the U3.2 net.
   - The netlist as read still works: two test lands on one supply is legal.
2. **odd, worth one look: R2.5 joins nothing.**
   - R2 (4 x 0R, isolated) feeds the 3 sensor VCC pins: 1-8 to U3.21, 2-7 to U3.19, 3-6 to U3.2.
   - Line 4-5 has R2.4 on +2V8 and R2.5 open.
   - A spare line is plausible. But if a trace leaves R2.5, the likely target is U3.3 (with TP4, item 1): a 4th
     supply on an UNK pin.
3. **odd (design): 3 / 3 / 2 U2 balls tied together on the sensor control lines, with no resistors.**
   - FRAME_P: J4 + J7 + K7. RW_P: H8 + J9 + K10. ARESET_N: J5 + K4.
   - All of these balls are inputs with pull-ups at reset, so nothing fights at reset. Firmware must make at most
     one ball per net an output.
   - Board A has exactly the same ball groups on its J3 (J3_19, J3_21, J3_10).
   - The designer gave firmware a choice of SGPIO / timer-capture / GPIO for each line (section 3).
4. **odd (design): shutter coil driven straight from GPIOs, no flyback diode.**
   - The kick is taken by C11 (0.1 uF across the coil) and the pads' clamps.
   - Firmware should end a pulse with both terminals at the same level (brake), not by tri-stating.
   - The 100R second pin on each terminal gives a weaker drive (for example a hold current), or protects when both
     pins of one terminal are driven.
5. **odd (minor): U3.4 (UNK) goes to TP5 only; U3.22 / U3.23 (UNK) join nothing.** That fits unknown, test or NC
   pins.
6. **ok but notable: the data bus is not one GPIO port.**
   - DATA0..3 = GPIO0[0..3]; DATA4..7 = GPIO5[0, 1, 2, 6]. Only SGPIO0..7 is contiguous and in order.
   - That ordered SGPIO mapping is what proves the SGPIO choice.

## 2. Datasheet facts used (LPC4350_30_20_10 Rev 4.6, Table 3, TFBGA100 column)

| Ball | Pin | Functions that matter here |
|---|---|---|
| G2 | P0_0 | GPIO0[0], SSP1_MISO, **SGPIO0** |
| G1 | P0_1 | GPIO0[1], SSP1_MOSI, **SGPIO1** |
| K8 | P1_15 | GPIO0[2], U2_TXD, **SGPIO2** |
| H9 | P1_16 | GPIO0[3], U2_RXD, **SGPIO3** |
| G10 | P2_0 | **SGPIO4** (func 0), U0_TXD, GPIO5[0] |
| G7 | P2_1 | **SGPIO5** (func 0), U0_RXD, GPIO5[1] |
| F5 | P2_2 | **SGPIO6** (func 0), U0_UCLK, GPIO5[2] |
| G9 | P2_6 | **SGPIO7** (func 0), U0_DIR, GPIO5[6] |
| K7 | P1_12 | GPIO1[5], T0_CAP1, **SGPIO8** |
| H8 | P1_13 | GPIO1[6], U1_TXD, T0_CAP0, **SGPIO9** |
| J8 | P1_14 | GPIO1[7], U1_RXD, T0_MAT2, **SGPIO10** |
| H10 | P1_17 | GPIO0[12], SGPIO11, **high-drive pad [3]** |
| K10 | P1_20 | GPIO0[15], SSP1_SSEL, T0_CAP2, SGPIO13 |
| K4 | P1_6 | GPIO1[9], CTIN_5, SGPIO14, SD_CMD |
| J4 | P1_5 | GPIO1[8], SSP1_SSEL, SGPIO15 |
| J7 | P1_11 | GPIO1[4], U1_CTS (no SGPIO) |
| J5 | P1_9 | GPIO1[2], U1_RTS (no SGPIO) |
| J9 | P6_2 | GPIO3[1], U0_DIR, T2_CAP1 (no SGPIO) |
| K3 | CLK0 | CLKOUT, high-speed pad [4], reset state output |
| D8 / D9 / D10 | P2_3 / P2_4 / P2_5 | GPIO5[3] / [4] / [5], SGPIO12 / 13 / 14; **high-drive pads [3]** |
| G4 | P1_7 | GPIO1[0], U1_DSR |
| D6 / E6 | I2C0_SCL / I2C0_SDA | open-drain I2C pads [10]: "requires an external pull-up" |

- Footnote [3] (high drive strength) applies on the TFBGA100 to exactly four balls: H10, D8, D9, D10. Those are the
  four coil-driver balls. Table 10 gives them 4 / 8 / 14 / 20 mA at VDDIO - 0.4 V (EHD 0..3).
- **From memory, not in the datasheets folder:** in the LPC43xx user manual (UM10503, SGPIO chapter), only
  SGPIO8..SGPIO11 can be the external shift-clock pin and the qualifier pin. On this board PCLK is on SGPIO10 and
  FRAME / RW are on SGPIO8 / SGPIO9, exactly those pins.

## 3. Per part, pin by pin

### U3: image sensor (user's pin list, pin 1 at the top)

| Pin | User's function | Netlist | Reaches U2 | Verdict |
|---|---|---|---|---|
| 1 | GND | GND | | ok (sP) |
| 2 | VCC | R2.6 (0R from +2V8), C5 2u2, C17 1n, TP3, TP4 | | ok (sP); TP4: item 1 |
| 3 | UNK | joins nothing | | odd: item 1 |
| 4 | UNK | TP5 | | ok (item 5) |
| 5 | DATA7 | L5.4 -> L5.5 | G9 P2_6 = SGPIO7 | ok |
| 6 | DATA6 | L5.3 -> L5.6 | F5 P2_2 = SGPIO6 | ok |
| 7 | DATA5 | L5.2 -> L5.7 | G7 P2_1 = SGPIO5 | ok |
| 8 | DATA4 | L5.1 -> L5.8 | G10 P2_0 = SGPIO4 | ok |
| 9 | DATA3 | L2.4 -> L2.5 | H9 P1_16 = SGPIO3 | ok |
| 10 | DATA2 | L2.3 -> L2.6 | K8 P1_15 = SGPIO2 | ok |
| 11 | DATA1 | L2.2 -> L2.7 | G1 P0_1 = SGPIO1 | ok |
| 12 | DATA0 | L2.1 -> L2.8 | G2 P0_0 = SGPIO0 | ok |
| 13 | ARESET_N | direct | J5 P1_9 (GPIO1[2]) + K4 P1_6 (GPIO1[9] / SGPIO14) | odd (design): item 3; reset pull-ups hold the sensor out of reset until firmware drives it |
| 14 | FRAME_P | direct | J4 P1_5 (SGPIO15) + J7 P1_11 (GPIO1[4]) + K7 P1_12 (SGPIO8, T0_CAP1) | odd (design): item 3; SGPIO8 = qualifier-capable |
| 15 | RW_P | direct | H8 P1_13 (SGPIO9, T0_CAP0) + J9 P6_2 (GPIO3[1], T2_CAP1) + K10 P1_20 (SGPIO13, T0_CAP2) | odd (design): item 3 |
| 16 | PCLK_P | R5 100R | J8 P1_14 = SGPIO10 (external-clock-capable) | ok: series R on a clock input |
| 17 | MCLK_P | R4 100R | K3 CLK0 (CLKOUT, high-speed output) | ok: master clock out of U2, series termination |
| 18 | GND | GND | | ok (sP) |
| 19 | VCC | R2.7 (0R from +2V8), C4 2u2, C16 1n, TP2 | | ok (sP) |
| 20 | GND | GND | | ok (sP) |
| 21 | VCC | R2.8 (0R from +2V8), C3 2u2, C15 1n, TP1 | | ok (sP) |
| 22 | UNK | joins nothing | | ok |
| 23 | UNK | joins nothing | | ok |

**Which peripheral?** SGPIO as a parallel camera port:
- 8 data lines on SGPIO0..7 in bit order;
- pixel clock in on SGPIO10;
- frame / RW on SGPIO8 / SGPIO9 (qualifier-capable), with SGPIO15 / SGPIO13 and timer captures as alternatives;
- MCLK from CLK0;
- reset from GPIO.

**Series parts on the way:**
- L2 / L5 (BK20104, 120R at 100 MHz) on all 8 data lines;
- R5 100R on PCLK, R4 100R on MCLK;
- nothing on ARESET_N, FRAME, RW.

**The pin-1 test:**
- With the user's numbering, the power pins (1 / 18 / 20 GND, 2 / 19 / 21 VCC with caps) and the bus all fit.
- Reversed (pin k becomes 24 - k): the GND pins would sit on pads 23 / 6 / 4 and VCC on 22 / 5 / 3. That puts GND
  and VCC on open pads and on DATA6 / DATA7 / SGPIO7 lines. Impossible.
- The SGPIO order also favours the user's numbering: DATA0 = SGPIO0.

### U5: W25Q32JV (WSON-8; Rev I p.6 Fig 1b + 3.3)

| Pin | Function | Net | U2 ball | Verdict |
|---|---|---|---|---|
| 1 | /CS | SPIFI_CS | E7 P3_8 SPIFI_CS | ok |
| 2 | DO (IO1) | SPIFI_MISO | C7 P3_6 SPIFI_MISO | ok |
| 3 | /WP (IO2) | SPIFI_SIO2 | B7 P3_5 SPIFI_SIO2 | ok |
| 4 | GND | GND | | ok (sP) |
| 5 | DI (IO0) | SPIFI_MOSI | D7 P3_7 SPIFI_MOSI | ok |
| 6 | CLK | SPIFI_SCK | A7 P3_3 SPIFI_SCK | ok |
| 7 | /HOLD (IO3) | SPIFI_SIO3 | B8 P3_4 SPIFI_SIO3 | ok |
| 8 | VCC | +2V8 | | ok (sP) |

These are the same 6 balls as on boards A and D.

### U6: MFI337S3959 (CP 2.0C, PG-USON-8-1; user's pinout PNG)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | GND | GND | ok (sP) |
| 2 | SDA | U2.E6 I2C0_SDA + R10.1 (2k2 to VDD) | ok |
| 3, 4, 5 | NC, "must not be connected" | join nothing | ok |
| 6 | SCL | U2.D6 I2C0_SCL + R11.1 (2k2 to VDD) | ok |
| 7 | RST (selects the I2C address at reset; warm reset in use) | U2.G4 P1_7 (GPIO1[0]) only | ok: GPIO-controlled; the reset pull-up gives a high level until firmware drives it |
| 8 | VCC | VDD | ok (sP) |
| thermal pad | GND or open | not in the netlist | ok |

- SDA and SCL are not swapped.
- The pull-ups are on the same rail as U6's VCC and U2's I/O.
- The dedicated I2C0 pads need external pull-ups, and they have them.
- This is the same wiring as board D's U6 (D6 / E6).

### J2: 59453-051110 (5-contact 0.5 mm FPC connector, bottom contact) and L3: ECMF02-4CMX8

| J2 | Carries | L3 pin (filter side) | Onward | Verdict |
|---|---|---|---|---|
| 1 | VBUS | L3.1 VBUS (dot; ESD only) | U2.E3 USB0_VBUS, L1, J1.7 | ok (sP) |
| 2 | D- | L3.2 D- (connector side) | L3.7 D- out -> U2.E2 USB0_DM; J1.10 | ok |
| 3 | D+ | L3.3 D+ (connector side) | L3.6 D+ out -> U2.E1 USB0_DP; J1.9 | ok |
| 4 | ID | L3.4 ID (ESD only) | U2.F1 USB0_ID | ok |
| 5 | cable GND | | L4 ferrite -> GND | ok |
| MP | tabs | | join nothing | ok |

- L3's left column (pins 1-4) faces J2; the right column (pins 5-8) faces U2. Pins 5 and 8 are on GND.
- The flow-through is 2 <-> 7 (D-) and 3 <-> 6 (D+). D+ / D- are **not swapped**.
- J2 carries the micro-USB order (VBUS, D-, D+, ID, GND) over the FPC, as on board A.

### J1: 2 x 5 pad field (programming / test fixture)

| Pad | Carries | Pad | Carries |
|---|---|---|---|
| 1 | TCK_SWCLK (U2.H2, R3.1 10k pull-up) | 2 | TMS_SWDIO (U2.C4, R3.4 pull-up) |
| 3 | TDI (U2.G3) | 4 | TDO_SWO (U2.H3) |
| 5 | RESET_N (sP) | 6 | GND |
| 7 | VBUS | 8 | GND |
| 9 | USB D+ (connector side of L3) | 10 | USB D- (connector side of L3) |

- This is JTAG / SWD + reset + power + USB, identical to boards A and D: ok.
- There is no VTref pad, as on A.

### R3: 4 x 10k (isolated pairs 1-8, 2-7, 3-6, 4-5; Bourns CAY10 p.1)

| Line | Pin 1-4 side | Pin 5-8 side |
|---|---|---|
| 1-8 | TCK_SWCLK | VDD |
| 2-7 | DBGEN (A6) | VDD |
| 3-6 | RESET_N | VDD |
| 4-5 | TMS_SWDIO | VDD |

- Four pull-ups: ok.
- The order along the array differs from board A (A: TCK / TMS / RESET / DBGEN on 8..5). That makes no
  electrical difference.

### R2: 4 x 0R

| Line | Pins | Joins |
|---|---|---|
| 1-8 | R2.1 / R2.8 | +2V8 -> U3.21 |
| 2-7 | R2.2 / R2.7 | +2V8 -> U3.19 |
| 3-6 | R2.3 / R2.6 | +2V8 -> U3.2 |
| 4-5 | R2.4 / R2.5 | +2V8 -> nothing (item 2) |

### L2 / L5: BK20104 4-line bead arrays (pairs 1-8, 2-7, 3-6, 4-5)

| Array | Sensor side (pins 1-4) | MCU side (pins 5-8) |
|---|---|---|
| L2 | 1 DATA0, 2 DATA1, 3 DATA2, 4 DATA3 | 8 G2, 7 G1, 6 K8, 5 H9 |
| L5 | 1 DATA4, 2 DATA5, 3 DATA6, 4 DATA7 | 8 G10, 7 G7, 6 F5, 5 G9 |

- Every line goes straight across its pair: ok.
- L2 has the same orientation as on board A. L5 has the same orientation as on board D (A's L5 was turned 180
  degrees).

### Shutter coil: TH1 / TH2, R8 / R9, C11

| Terminal | Direct ball | Through 100R | Other |
|---|---|---|---|
| TH2.1 | D8 P2_3 (high-drive) | R8: H10 P1_17 (high-drive) | C11.2 |
| TH1.1 | D9 P2_4 (high-drive) | R9: D10 P2_5 (high-drive) | C11.1 |

How it works:
- The circuit is an H-bridge from GPIOs: TH2 high + TH1 low drives the coil one way, the reverse drives it the
  other way. That suits a latching / polarised shutter actuator.
- Each terminal has 2 parallel high-drive pins: direct for full current (up to 20 mA per pin in ultra-high mode),
  or through 100R for a limited current.
- C11 0.1 uF across the coil snubs the switching edges.

Verdict:
- Plausible, and a deliberate use of the only 4 high-drive pins on the TFBGA100.
- Board A has the identical circuit on J3.6 / J3.8 (with C3), which suggests that A's coil sat on its mating board.
  That is a naming reference only.

**Rule for the names:** SHUTTER_A is the terminal on the lower-numbered U2 ball. Direct balls: D8 < D9, also P2_3 <
P2_4, and the same order as board A's J3_6 < J3_8.
- **SHUTTER_A = TH2 net** (D8, R8.2, C11.2).
- **SHUTTER_B = TH1 net** (D9, R9.1, C11.1).

If you would rather have A = TH1, swap the two names; nothing else changes.

### TP1-TP9 (test lands)

| TP | Net |
|---|---|
| TP1 | U3.21 VCC (R2.8, C3, C15) |
| TP2 | U3.19 VCC (R2.7, C4, C16) |
| TP3 | U3.2 VCC (R2.6, C5, C17) |
| TP4 | U3.2 VCC, the same net as TP3 (item 1) |
| TP5 | U3.4 (UNK) |
| TP7 | VDD (U4 buck output) |
| TP8 | VIN (VBUS after L1) |
| TP9 | +2V8 (U1 output) |

There is no TP6.

### U2: other used balls in my scope

| Ball | Net | Verdict |
|---|---|---|
| F3 USB0_RREF | R22 12k to GND | ok |
| A6 DBGEN | R3.2 pull-up | ok |
| E1 / E2 / F1 | USB0_DP / USB0_DM / USB0_ID | see J2 / L3 above |

- Balls that board A used for J3 and that are open here: A8, A10, E8, H1 / B10, J1, J2, K1, K2. All may be left
  open. The boot pins among them (K1 / K2 / B10) belong to sP.
- H6 BUCK_MODE, F9 / F6 / C9 / G5 / K6 on GND and C6 / C10 on VDD belong to sP.

## 4. Mirrored or rotated?

**No.**
- **U2:** about 45 independent ball-function matches in this scope alone (SPIFI 6, USB 4, I2C 2, JTAG 4 + DBGEN,
  4 / 4 high-drive balls on the coil, SGPIO0..7 in order, SGPIO10 on PCLK, CLK0 on MCLK). Any turn or mirror would
  scatter them.
- **U3:** the user's orientation is the only one that fits (section 3).
- **U5:** 8 / 8.
- **U6:** 8 / 8. A 180-degree turn (pin n -> n + 4) would swap SDA and SCL and put GND on NC5; a mirror would put GND
  on NC4.
- **L3:** VBUS on the dot pin, flow-through, D+ / D- not swapped.
- **J2:** standard micro-USB order from contact 1.
- **R2 / R3 / L2 / L5:** straight-across pairs. The pin-1 choice cannot be told apart electrically.

## 5. Side note (naming reference only, not evidence)

Board A's J3 carries exactly C's sensor bus, on the same U2 balls:
- J3.15 / 13 / 11 / 9 (via L2) = DATA0..3;
- J3.7 / 5 / 3 / 1 (via L5) = DATA4..7;
- J3.10 = ARESET_N; J3.19 = FRAME; J3.21 = RW; J3.23 = PCLK (direct on A); J3.18 via R4 = MCLK;
- J3.6 / J3.8 = shutter.

## 6. Proposed net names (49 nets; the other 19 are supply / ground / XTAL / reset / boot nets for sP)

**Style:**
- A's / D's name where the same U2 ball has the same role.
- New camera nets prefixed `CAM_` with the user's pin names. `_P` is dropped because its meaning is unknown; keep it
  (CAM_FRAME_P, ...) if you prefer.
- MCU-side nets of series parts are named by the port pin, as A does.

| name | pads | reason |
|---|---|---|
| CAM_DATA0 | L2.1, U3.12 | sensor DATA0 -> L2 line 1-8 -> SGPIO0 |
| CAM_DATA1 | L2.2, U3.11 | sensor DATA1 -> L2 line 2-7 -> SGPIO1 |
| CAM_DATA2 | L2.3, U3.10 | sensor DATA2 -> L2 line 3-6 -> SGPIO2 |
| CAM_DATA3 | L2.4, U3.9 | sensor DATA3 -> L2 line 4-5 -> SGPIO3 |
| CAM_DATA4 | L5.1, U3.8 | sensor DATA4 -> L5 line 1-8 -> SGPIO4 |
| CAM_DATA5 | L5.2, U3.7 | sensor DATA5 -> L5 line 2-7 -> SGPIO5 |
| CAM_DATA6 | L5.3, U3.6 | sensor DATA6 -> L5 line 3-6 -> SGPIO6 |
| CAM_DATA7 | L5.4, U3.5 | sensor DATA7 -> L5 line 4-5 -> SGPIO7 |
| P0_0 | L2.8, U2.G2 | A's / D's name: MCU side of L2 line 1-8 (P0_0 = SGPIO0) |
| P0_1 | L2.7, U2.G1 | A's / D's name: MCU side of L2 line 2-7 (P0_1 = SGPIO1) |
| P1_15 | L2.6, U2.K8 | A's / D's name: MCU side of L2 line 3-6 (P1_15 = SGPIO2) |
| P1_16 | L2.5, U2.H9 | A's / D's name: MCU side of L2 line 4-5 (P1_16 = SGPIO3) |
| U0_TXD | L5.8, U2.G10 | A's / D's name for ball G10 (P2_0); used here as SGPIO4 = DATA4 |
| U0_RXD | L5.7, U2.G7 | A's / D's name for ball G7 (P2_1); used here as SGPIO5 = DATA5 |
| P2_2 | L5.6, U2.F5 | A's / D's name: MCU side of L5 (P2_2 = SGPIO6) |
| P2_6 | L5.5, U2.G9 | A's / D's name: MCU side of L5 (P2_6 = SGPIO7) |
| CAM_ARESET_N | U2.J5, U2.K4, U3.13 | sensor ARESET_N from P1_9 + P1_6 (GPIOs) |
| CAM_FRAME | U2.J4, U2.J7, U2.K7, U3.14 | sensor FRAME_P to P1_5 (SGPIO15) + P1_11 + P1_12 (SGPIO8) |
| CAM_RW | U2.H8, U2.J9, U2.K10, U3.15 | sensor RW_P to P1_13 (SGPIO9) + P6_2 + P1_20 (SGPIO13) |
| CAM_PCLK | R5.1, U3.16 | sensor PCLK_P -> R5 100R |
| P1_14 | R5.2, U2.J8 | MCU side of R5: P1_14 = SGPIO10 (pixel clock in); named like A's P1_17 / P2_5 |
| CAM_MCLK | R4.1, U3.17 | sensor MCLK_P <- R4 100R |
| CLK0 | R4.2, U2.K3 | A's / D's name: U2 CLK0 (CLKOUT) -> R4 |
| U3_4 | TP5.1, U3.4 | U3 pin 4 (UNK) to TP5; function unknown, so named by the pin like A's J3_n |
| SHUTTER_A | C11.2, R8.2, TH2.1, U2.D8 | coil terminal TH2: P2_3 direct (lower ball D8), P1_17 via R8, C11 |
| SHUTTER_B | C11.1, R9.1, TH1.1, U2.D9 | coil terminal TH1: P2_4 direct (D9), P2_5 via R9, C11 |
| P1_17 | R8.1, U2.H10 | A's / D's name: H10 -> R8 100R -> SHUTTER_A |
| P2_5 | R9.2, U2.D10 | A's / D's name: D10 -> R9 100R -> SHUTTER_B |
| SPIFI_CS | U2.E7, U5.1 | A's / D's name: P3_8 -> /CS |
| SPIFI_MISO | U2.C7, U5.2 | A's / D's name: P3_6 -> DO (IO1) |
| SPIFI_SIO2 | U2.B7, U5.3 | A's / D's name: P3_5 -> /WP (IO2) |
| SPIFI_MOSI | U2.D7, U5.5 | A's / D's name: P3_7 -> DI (IO0) |
| SPIFI_SCK | U2.A7, U5.6 | A's / D's name: P3_3 -> CLK |
| SPIFI_SIO3 | U2.B8, U5.7 | A's / D's name: P3_4 -> /HOLD (IO3) |
| I2C0_SDA | R10.1, U2.E6, U6.2 | D's name: I2C0_SDA E6 -> U6 SDA, R10 2k2 pull-up |
| I2C0_SCL | R11.1, U2.D6, U6.6 | D's name: I2C0_SCL D6 -> U6 SCL, R11 2k2 pull-up |
| CP_RST | U2.G4, U6.7 | new: P1_7 -> U6 RST (Apple's "CP" = authentication coprocessor) |
| USB_DM_CONN | J1.10, J2.2, L3.2 | A's name: connector-side D- |
| USB_DP_CONN | J1.9, J2.3, L3.3 | A's name: connector-side D+ |
| USB0_DM | L3.7, U2.E2 | A's name: ECMF D- out -> USB0_DM |
| USB0_DP | L3.6, U2.E1 | A's name: ECMF D+ out -> USB0_DP |
| USB0_ID | J2.4, L3.4, U2.F1 | A's name: J2.4 ID, ECMF ID, USB0_ID |
| USB_GND_CONN | J2.5, L4.2 | A's name: cable ground -> L4 -> GND (shared with sP) |
| USB0_RREF | R22.2, U2.F3 | A's name: USB0_RREF -> R22 12k to GND |
| TCK_SWCLK | J1.1, R3.1, U2.H2 | A's name |
| TMS_SWDIO | J1.2, R3.4, U2.C4 | A's name |
| TDI | J1.3, U2.G3 | A's name |
| TDO_SWO | J1.4, U2.H3 | A's name |
| DBGEN | R3.2, U2.A6 | A's name (shared with sP if it counts DBGEN as a strap) |

Left to sP (19): GND, VDD, +2V8, VBUS, VIN, VIN_LDO, RESET_N, the three sensor VCC nets (U3.2 / U3.19 / U3.21),
BUCK_MODE, BUCK_FB, BUCK_SW, USB0_VDDA3V3, USB0_VSSA, VDDA, VSSA, XTAL1, XTAL2.

## 7. Sources

- NXP LPC4350/30/20/10 Rev 4.6:
  - p.7 Fig 4;
  - Table 3 p.9-18 (P0_0 .. P2_9), p.28 (P6_2), p.56 (CLK0), p.57-58 (debug, USB0, I2C0);
  - footnotes [2] / [3] / [4] / [10] p.60;
  - Table 10 p.90-91 (high-drive currents).
- Apple CP 2.0C pinout PNG (Table 2-1, Fig 2-1).
- Winbond W25Q32JV Rev I p.6.
- ST ECMF02-4CMX8 DS8677 p.1 (pinout drawing).
- Amphenol 59453 drawing sheets 1-2 (5-contact 0.5 mm FPC, bottom contact).
- Bourns CAY10 p.1 (isolated pairs).
- Taiyo Yuden BK20104M121-T spec sheet (120R at 100 MHz, 0.1 A).
- UM10503 SGPIO clock / qualifier pins: from memory, not in the folder.
