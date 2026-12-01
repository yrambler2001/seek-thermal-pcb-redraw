# Step 4: netlist sense check, signal nets (board B, checker sS)

Reviewer: datasheet sense checker `sS` (agent), 2026-12-01.

Inputs used:
- `work/B/nets_final_all.txt` (the full rewrite: 53 nets, 56 pads alone);
- `work/B/views/r4p/pins.yaml`;
- `B/README.md` (the user's notes, step-3 names);
- the datasheets in `datasheets/`: LPC4350_30_20_10 Rev 4.6 Table 3 / Table 5 / pad footnotes; S25FL032P p.5; ECMF02-4CMX8 p.1; the MFI337S3959 pinout PNG.

Boards C, A and D (`*/decisions/nets.yaml`, C's step-4 sense checks) were used for names only.

Scope: every net that is not a supply, ground, clock (XTAL), reset or boot strap. Checker `sP` does those.

## Result in short

- **0 wrong.** Every signal net lands on a pin whose datasheet function fits.
- **U2 is not mirrored or rotated, and neither is any other part.**
  - U2 has about 40 independent ball-function matches in this scope alone.
  - U5 matches 8 / 8 and U6 8 / 8.
  - On L3, D+ and D- are not swapped.
- **U3 (unknown sensor) is a different sensor from C's.** It has only **6 signal lands (7-12)**, and they are wired as a small **serial camera port**:
  - **U3.12 -> CLK0 (K3)**, direct (no R4): the master clock out of U2.
  - **U3.11 -> P3_0 (A8) + P1_3 (J1)**. Both balls are clock pins: SSP0_SCK, I2S0 SCKs (P3_0 has **no GPIO**), and SGPIO10, the pin C uses for PCLK.
  - **U3.9 -> P1_1 (K2)** and **U3.10 -> P1_2 (K1)**: SGPIO8 / SGPIO9, and also SSP0_MISO / SSP0_MOSI. These are the only free SSP0 data pins on this package. They are also the boot pins BOOT0 / BOOT1.
  - **U3.8 -> P1_4 (J2) + P1_5 (J4) + P2_13 (A10)**: SGPIO11 (qualifier-capable) + SGPIO15 + the capture input CTIN_4. J4 is C's FRAME ball.
  - **U3.7 -> P2_2 (F5) + P1_6 (K4)**: two GPIOs with capture inputs, plus SGPIO6 / SGPIO14. K4 is part of C's ARESET_N.
  - Seen as SGPIO, this is a complete set: data on SGPIO8 / 9, clock on SGPIO10, qualifier on SGPIO11. All four "clock / qualifier" SGPIO pins are used.
  - Seen as SPI, it is SSP0: SCK on U3.11, MISO on U3.9, MOSI on U3.10.
  - Either way, U3.11 is the serial clock and U3.9 / U3.10 are the two data lines.
  - The same ball pairs appear on A's / D's host connector J3: J3_20 = A8 + J1, J3_16 = A10 + J2, J3_22 = K1, P1_1_BOOT0 = K2, CLK0. So A / D were made able to carry this sensor type too.
- **Non-signal lands on U3:**
  - GND: 1, 13, 15.
  - Supplies through R2 (10R) with 2u2 + 1n each: 2, 14, 16. TP3, TP2 and TP1 sit on these.
  - 17: the bias node of a diode-connected PNP. Q1's emitter is fed through R28 22k from +2V8, with C28 1u, so it sits at about 0.6 V.
  - 3: TP4 only.
  - 4, 5, 6, 18: join nothing.
- **U5, U6, J2 / L3, J6, J1, R3 and the shutter coil match C pin for pin.** The one difference is U6 RST, which comes from G1 P0_1 instead of G4 P1_7.
- **J1's convention numbering already matches C's J1 function order** (1 TCK ... 10 D-), so no renumbering is needed.
- **TP3 / TP4:**
  - TP3 is on U3.2's supply branch (R2 line 3, C5, C17). That is C's TP3 signal, so TP3 stays TP3.
  - TP4 is on U3.3 alone.
- **SHUTTER_A = TH2** (direct ball D8) and **SHUTTER_B = TH1** (D9), by C's rule.
- **Every net in my scope (33 of 53) has a name** (section 6). I also propose names for U3's 4 supply / bias nets, but sP decides those.

## 1. Odd or wrong (most important first)

1. **odd (design; strap side is sP's): U3's data lines sit directly on the boot pins P1_1 (K2, BOOT0) and P1_2 (K1, BOOT1).**
   - A had R2 100R on P1_1. B has no series resistor.
   - P2_8 (C6, BOOT2) is on VDD, and P2_9 (B10, BOOT3) has its pull-up (item 5). So the pin code is `1 1 x x` whatever the sensor drives.
   - No `11xx` row exists in Table 5, which is the same situation as on A / C / D (C's sP). So B, too, must boot from the OTP BOOT_SRC setting, and the sensor lines cannot change the boot source.
   - Both balls reset as inputs with pull-ups ("N; PU"), so nothing fights at reset.
2. **odd (design): several U2 balls tied together on single sensor lines, with no resistors.**
   - U3.7: F5 + K4. U3.8: A10 + J2 + J4. U3.11: A8 + J1.
   - All of these balls reset as inputs with pull-ups. Firmware must make at most one ball per net an output.
   - This is the pattern of C's FRAME / RW / ARESET_N and of A / D's J3_16 / J3_20: the designer gave firmware a choice of peripheral (SGPIO / SSP / timer capture / GPIO) per line.
3. **odd (minor, design): few U3 lands are used.**
   - U3.4, U3.5, U3.6 and U3.18 join nothing; U3.3 goes only to TP4.
   - That is plausible for a bare die with test or unbonded pads. C's sensor had 3 open pins too, and an unknown pin to a test land.
   - Not a reading error by the datasheets. There is no sensor pin list to say more.
4. **odd (minor): CAM_MCLK runs straight from CLK0 (K3) to U3.12.**
   - A / C / D put R4 100R in series. B has no such resistor and the trace is short.
   - CLK0 is an output at reset ("O; PU", pad [4] high-speed). Fine for a sensor clock input.
5. **odd (design, as A / D): P2_9 (B10, BOOT3) is joined to P1_0 (H1) and to nothing else.**
   - A and D have exactly this trace (net `P2_9_P1_0`). On C, both balls are open.
   - Both balls reset with pull-ups, so it changes nothing electrically. The strap side is sP's.
6. **odd, sP's to judge (pointer only): H6 (P1_10, a GPIO ball) is in the GND net.**
   - On A / C / D, H6 drove BUCK_MODE. On B, BUCK_MODE is K7 (P1_12) with R27 237k to GND.
   - Also, C's grounded port-6 GPIO balls (C9, F6, F9, G5) are open on B.
   - A GPIO hard-tied to GND works: its reset pull-up just sinks a few tens of uA. But it shorts if firmware drives the pin high.
   - Worth one look only if sP or the user re-checks the H6 / K7 area.
7. **odd (new on B, design): J3, J4, J5, J7, J8 and J9 (oval contact lands, each with its via) are all on GND.**
   - They are ground contacts, for example to a housing / shield or a test fixture. C has none of them. The ground side is sP's.
8. **ok, noted: J6 repeats J2's five signals in the same order** (J6.1 VBUS, .2 D-, .3 D+, .4 ID, .5 cable GND). It is a solder-on alternative to the FPC connector.
9. **ok, noted: U6 RST comes from G1 (P0_1, GPIO0[1]) instead of C's G4 (P1_7).** G1 resets as a pull-up input, so RST is high at CP reset, which selects the I2C address, until firmware drives it.
10. **ok: R2's line 4-5 is a spare.** R2.5 is on +2V8 and R2.4 is open, the mirror image of C (R2.4 +2V8 / R2.5 open). B's R2 is 4 x 10R where C's was 0R: with the 2u2 caps that is a supply RC filter (sP).

## 2. Datasheet facts used (LPC4350_30_20_10 Rev 4.6, Table 3, TFBGA100 column; function 0..7)

| Ball | Pin | Functions that matter here | Reset |
|---|---|---|---|
| K3 | CLK0 | EMC_CLK0, **CLKOUT**, SD_CLK, EMC_CLK01, **SSP1_SCK**, ENET_TX_CLK; pad [4] high-speed | O; PU |
| A8 | P3_0 | I2S0_RX_SCK, I2S0_RX_MCLK, I2S0_TX_SCK, I2S0_TX_MCLK, **SSP0_SCK** (no GPIO, no SGPIO) | N; PU |
| J1 | P1_3 | GPIO0[10], CTOUT_8, **SGPIO10**, EMC_OE, USB0_IND1, SSP1_MISO, SD_RST | N; PU |
| K2 | P1_1 | GPIO0[8] (**boot pin BOOT0**), CTOUT_7, EMC_A6, **SGPIO8**, **SSP0_MISO** | N; PU |
| K1 | P1_2 | GPIO0[9] (**boot pin BOOT1**), CTOUT_6, EMC_A7, **SGPIO9**, **SSP0_MOSI** | N; PU |
| J2 | P1_4 | GPIO0[11], CTOUT_9, **SGPIO11**, EMC_BLS0, USB0_IND0, SSP1_MOSI, SD_VOLT1 | N; PU |
| J4 | P1_5 | GPIO1[8], CTOUT_10, EMC_CS0, USB0_PWR_FAULT, SSP1_SSEL, **SGPIO15**, SD_POW | N; PU |
| A10 | P2_13 | GPIO1[13], **CTIN_4**, EMC_A4, U2_DIR (no SGPIO) | N; PU |
| F5 | P2_2 | **SGPIO6**, U0_UCLK, EMC_A11, USB0_IND1, GPIO5[2], **CTIN_6**, T3_CAP2 | N; PU |
| K4 | P1_6 | GPIO1[9], **CTIN_5**, EMC_WE, **SGPIO14**, SD_CMD | N; PU |
| G1 | P0_1 | GPIO0[1], SSP1_MOSI, ENET_COL, SGPIO1, ENET_TX_EN, I2S1_TX_SDA | N; PU |
| B10 / H1 | P2_9 / P1_0 | GPIO1[10] (boot pin BOOT3), CTOUT_3, U3_BAUD ... / GPIO0[4], CTIN_3, SSP0_SSEL, SGPIO7 | N; PU |
| D8 / D9 / D10 / H10 | P2_3 / P2_4 / P2_5 / P1_17 | GPIO5[3] / [4] / [5] / GPIO0[12]; **pad [3] high drive** (the only four [3] balls on TFBGA100) | N; PU |
| D6 / E6 | I2C0_SCL / I2C0_SDA | pad [10], open-drain: "requires an external pull-up" | |
| A7, C7, B7, D7, B8, E7 | P3_3 / P3_6 / P3_5 / P3_7 / P3_4 / P3_8 | SPIFI_SCK / _MISO / _SIO2 / _MOSI / _SIO3 / _CS | |
| E1 / E2 / E3 / F1 / F3 | USB0_DP / DM / VBUS / ID / RREF | USB0; RREF "12.0 kOhm (1 %) to ground" | |
| H2 / C4 / G3 / H3 / A6 | TCK / TMS / TDI / TDO / DBGEN | JTAG / SWD | |

- **Table 5** (boot pins P2_9, P2_8, P1_2, P1_1): rows exist only for 0000 ... 1000. `11xx` is not listed (item 1).
- **From memory, not in the folder** (as C's sS): the LPC43xx user manual UM10503, SGPIO chapter, allows only SGPIO8..SGPIO11 as the external shift-clock pin and as the qualifier pin. B's sensor uses exactly SGPIO8, 9, 10 and 11 (plus 6, 14, 15).

## 3. Per part, pin by pin

### U3: image sensor (18 lands, no pin list; numbering 1..18 top to bottom from step 3)

| Land | Netlist | Reaches U2 (functions) | Reading | Verdict |
|---|---|---|---|---|
| 1 | GND | | ground | ok (sP) |
| 2 | R2.3 (10R from +2V8), C5 2u2, C17 1n, TP3 | | supply | ok (sP); same branch as C's U3.2 "CAM_VCC2" |
| 3 | TP4 only | | unknown or test pin | odd (minor): item 3 |
| 4, 5, 6 | nothing | | | odd (minor): item 3 |
| 7 | F5 + K4 | P2_2 (SGPIO6, GPIO5[2], CTIN_6 / T3_CAP2) + P1_6 (SGPIO14, GPIO1[9], CTIN_5) | control or sync line: GPIO + timer capture on both balls; K4 = C's ARESET_N ball | odd (design): item 2 |
| 8 | A10 + J2 + J4 | P2_13 (GPIO, CTIN_4) + P1_4 (**SGPIO11**) + P1_5 (SGPIO15, SSP1_SSEL) | frame / sync: SGPIO11 is qualifier-capable, CTIN_4 is a capture; J4 = C's FRAME ball | odd (design): item 2 |
| 9 | K2 | P1_1: **SGPIO8**, **SSP0_MISO**, GPIO0[8], BOOT0 | serial data | odd (design): item 1 |
| 10 | K1 | P1_2: **SGPIO9**, **SSP0_MOSI**, GPIO0[9], BOOT1 | serial data | odd (design): item 1 |
| 11 | A8 + J1 | P3_0 (**SSP0_SCK**, I2S0 clocks only) + P1_3 (**SGPIO10**, SSP1_MISO) | serial / pixel clock | ok (item 2) |
| 12 | K3 | **CLK0** (CLKOUT) | master clock in | ok (item 4: no series R) |
| 13 | GND | | ground | ok (sP) |
| 14 | R2.2 (10R), C4 2u2, C16 1n, TP2 | | supply | ok (sP) |
| 15 | GND | | ground | ok (sP) |
| 16 | R2.1 (10R), C3 2u2, C15 1n, TP1 | | supply | ok (sP) |
| 17 | Q1 E, R28 22k from +2V8, C28 1u | | bias / reference: diode-connected PNP (B + C to GND), about 0.6 V at about 0.1 mA | ok (sP decides) |
| 18 | nothing | | | odd (minor): item 3 |

**Which interface?**
- Two readings fit the wiring, and both give the same roles:
  - **SGPIO** (as C's sensor used): data on SGPIO8 (U3.9) and SGPIO9 (U3.10), shift clock on SGPIO10 (U3.11), qualifier on SGPIO11 (U3.8). That is all four SGPIO clock / qualifier pins, plus spares SGPIO15 / 6 / 14.
  - **SPI on SSP0**: SCK on U3.11, MISO on U3.9, MOSI on U3.10. The designer wired P3_0, a pin with no GPIO, to U3.11, and the only free SSP0 data pins in this package (P1_1 / P1_2; the others are taken by SPIFI) to U3.9 / U3.10. That points to SSP0 being meant as an option.
- In both readings, U3.11 is a clock and U3.9 / U3.10 are data.
- The direction is not fixed by the wiring: SSP0 master or slave, SGPIO in or out. So the names below avoid it, except MCLK. CLK0 can only output.
- SSP1 does not form a clean set (SCK = CLK0 on U3.12, MISO on U3.11, MOSI + SSEL both on U3.8). It is not the intended interface.
- **Bit order along the row:** lands 9 -> 10 -> 11 = SGPIO8 -> 9 -> 10, ascending downwards; land 8 = SGPIO11 sits above them.
- **No series parts on any U3 signal.** R2 is on the supplies only. C's R4 / R5 / L2 / L5 are absent (as step 4a said).
- **Pin-1 test:** without a pin list, no datasheet test is possible.
  - B's land pattern does look like C's sensor family: land 1 GND, land 2 supply, then GND / supply alternating further down (B: 13 / 14 / 15 / 16; C: 18 / 19 / 20 / 21).
  - That supports the top-to-bottom numbering as a sensible convention.

### U5: S25FL032P (USON-8 5 x 6; datasheet p.5 Fig 3)

| Pin | Function | Net | U2 ball | Verdict |
|---|---|---|---|---|
| 1 | CS# | SPIFI_CS | E7 P3_8 | ok |
| 2 | SO/IO1 | SPIFI_MISO | C7 P3_6 | ok |
| 3 | W#/ACC/IO2 | SPIFI_SIO2 | B7 P3_5 | ok |
| 4 | GND | GND | | ok (sP) |
| 5 | SI/IO0 | SPIFI_MOSI | D7 P3_7 | ok |
| 6 | SCK | SPIFI_SCK | A7 P3_3 | ok |
| 7 | HOLD#/IO3 | SPIFI_SIO3 | B8 P3_4 | ok |
| 8 | VCC | +2V8 (2.7-3.6 V part) | | ok (sP) |

These are the same six balls as A / C / D. The part supports quad I/O read and quad page program, so all four IO lines being wired makes sense.

### U6: MFI337S3959 (pinout PNG, Table 2-1 / Fig 2-1)

| Pin | Function | Net | Verdict |
|---|---|---|---|
| 1 | GND | GND | ok (sP) |
| 2 | SDA | U2.E6 I2C0_SDA + R10.1 (2k2 to VDD) | ok |
| 3, 4, 5 | NC, "must not be connected" | join nothing | ok |
| 6 | SCL | U2.D6 I2C0_SCL + R11.1 (2k2 to VDD) | ok |
| 7 | RST ("at reset: selects I2C slave address; during operation: CP warm reset") | U2.G1 P0_1 only | ok (item 9) |
| 8 | VCC | VDD | ok (sP) |

- SDA and SCL are not swapped.
- The pull-ups go to U6's own VDD, which is also U2's VDDIO domain.
- The open-drain I2C0 pads get the external pull-ups they need.

### J2: 59453 FPC connector, L3: ECMF02-4CMX8, J6

| J2 | Carries | L3 pin (connector side) | Device side / onward | J6 | Verdict |
|---|---|---|---|---|---|
| 1 | VBUS | L3.1 VBUS (dot pin, ESD only) | U2.E3 USB0_VBUS, L1, J1.7 | J6.1 | ok (sP) |
| 2 | D- | L3.2 D- | L3.7 D- -> U2.E2 USB0_DM; J1.10 | J6.2 | ok |
| 3 | D+ | L3.3 D+ | L3.6 D+ -> U2.E1 USB0_DP; J1.9 | J6.3 | ok |
| 4 | ID | L3.4 ID (ESD only) | U2.F1 USB0_ID | J6.4 | ok |
| 5 | cable GND | | L4 ferrite -> GND | J6.5 | ok |
| MP | tabs | | join nothing | | ok |

- L3's left column (1-4: VBUS, D-, D+, ID) faces J2. The right column faces U2, and its pins 5 / 8 are GND (ST p.1).
- The flow-through is 2 <-> 7 (D-) and 3 <-> 6 (D+): **D+ / D- are not swapped**.
- J2 carries the micro-USB order, as on A / C. J6 carries the same five signals in the same order (item 8).

### J1: 2 x 5 pad field (convention numbering: 1 top-left, odd top row, even bottom row)

| Pad | Carries | Pad | Carries |
|---|---|---|---|
| 1 | TCK_SWCLK (U2.H2, R3.1 10k pull-up) | 2 | TMS_SWDIO (U2.C4, R3.4 pull-up) |
| 3 | TDI (U2.G3) | 4 | TDO_SWO (U2.H3) |
| 5 | RESET_N (U2.B6, R3.3, C19; sP) | 6 | GND |
| 7 | VBUS | 8 | GND |
| 9 | USB D+ (connector side of L3) | 10 | USB D- (connector side of L3) |

**Identical to C's J1 (and A's), number for number.** The convention numbering already gives C's function order, so do not renumber.

### R3: 4 x 10k (pairs 1-8, 2-7, 3-6, 4-5)

| Line | Pin 1-4 side | Pin 5-8 side |
|---|---|---|
| 1-8 | TCK_SWCLK (H2) | VDD |
| 2-7 | DBGEN (A6) | VDD |
| 3-6 | RESET_N (B6) | VDD |
| 4-5 | TMS_SWDIO (C4) | VDD |

These are the same four pull-ups in the same order as on C (TCK, DBGEN, RESET, TMS): ok.

### R2: 4 x 10R (pairs 1-8, 2-7, 3-6, 4-5)

| Line | Pins | Joins |
|---|---|---|
| 1-8 | R2.1 / R2.8 | U3.16 supply (TP1) <- +2V8 |
| 2-7 | R2.2 / R2.7 | U3.14 supply (TP2) <- +2V8 |
| 3-6 | R2.3 / R2.6 | U3.2 supply (TP3) <- +2V8 |
| 4-5 | R2.4 / R2.5 | open <- +2V8 (spare; item 10) |

### Shutter coil: TH1 / TH2, R8 / R9 (100R), C11 (0.1 uF)

| Terminal | Direct ball | Through 100R | Other |
|---|---|---|---|
| TH2.1 | D8 P2_3 (high drive) | R8 (R8.1) <- H10 P1_17 (high drive) | C11.2 |
| TH1.1 | D9 P2_4 (high drive) | R9 (R9.2) <- D10 P2_5 (high drive) | C11.1 |

- This is identical to C, including the resistor-end orientation.
- It is an H-bridge built from the TFBGA100's only four high-drive pads, with C11 across the coil. Plausible.
- **Rule for the names (C's):** SHUTTER_A is the coil terminal whose **direct** U2 ball is the lower one: row letter first, then number. D8 < D9, and also P2_3 < P2_4.
  - **SHUTTER_A = TH2 net** (C11.2, R8.2, TH2.1, U2.D8).
  - **SHUTTER_B = TH1 net** (C11.1, R9.1, TH1.1, U2.D9).

### TP1-TP4, TP7-TP9

| TP | Net |
|---|---|
| TP1 | U3.16 supply (R2 line 1-8, C3, C15) |
| TP2 | U3.14 supply (R2 line 2-7, C4, C16) |
| TP3 | U3.2 supply (R2 line 3-6, C5, C17). This is C's TP3 signal (C: U3.2 VCC through R2's third line, C5 / C17), so **TP3 stays TP3** |
| TP4 | U3.3 only (unknown sensor pin). C's TP4 was on the U3.2 supply. C's sS had suspected the U3.3 pattern for C; B shows it |
| TP7 | VDD (buck output) |
| TP8 | VIN (VBUS after L1) |
| TP9 | +2V8 (U1 output) |

There are no TP5 / TP6 on B.

### J3, J4, J5, J7, J8, J9 (single oval contact lands, each with a via)

All six are on GND (item 7). None carries a signal.

### U2: the other used balls in my scope

| Ball | Net | Verdict |
|---|---|---|
| G1 P0_1 | CP_RST (U6.7) | ok (item 9) |
| B10 P2_9 + H1 P1_0 | joined only to each other | odd (design, as A / D; item 5) |
| K3 CLK0 | U3.12 | ok (item 4) |
| F3 USB0_RREF | R22 12k to GND | ok |
| A6 DBGEN | R3.2 pull-up | ok |
| K7 P1_12 | BUCK_MODE (U4.2, R27 237k) | sP's; a GPIO driving MODE is plausible (A / C / D used H6) |
| H6 P1_10 | GND | sP's; odd (item 6) |

- Balls with no connection: A9, B9, C9, E8, F6-F9, G2, G4-G7, G9, G10, H4, H5, H7-H9, J5, J7-J10, K8-K10.
  - All are port pins that reset as inputs with pull-ups, so leaving them open is fine.
  - Many are C's sensor-bus balls; B's sensor does not need them.
- E9 / E10 (USB1, unused), B4 (TRST, internal pull-up), B5 (RTCX2), C3 (RTC_ALARM) and C5 (VBAT) are also open. Those are sP's.

## 4. Mirrored or rotated?

**No.**
- **U2:** about 40 independent ball-function matches in this scope: SPIFI 6 / 6, USB0 DP / DM / ID / VBUS / RREF, I2C0 2 / 2, JTAG 4 + DBGEN, all 4 high-drive balls on the coil, CLK0 on the sensor clock, the SSP0 SCK / MISO / MOSI trio on U3.11 / 9 / 10, and SGPIO8..11 on U3.8..11. Any mirror or turn would scatter them.
- **U5:** 8 / 8. A 180-degree turn (pin n -> n + 4) would put the chip's VCC on the GND land and its GND on +2V8. A mirror (1 <-> 8, 2 <-> 7, ...) would put VCC on the SPIFI_CS line.
- **U6:** 8 / 8. A 180-degree turn (pin n -> n + 4) swaps SDA and SCL and puts GND on NC5; a mirror puts GND on NC4.
- **L3:** VBUS on the dot pin, flow-through, D+ / D- not swapped, GND on 5 / 8.
- **J2 / J6:** the micro-USB order from contact 1.
- **J1:** C's order.
- **R2 / R3:** straight-across pairs. Electrically, pin 1 cannot be told apart from the other ends.
- **U3:** no pin list, so it cannot be tested. The numbering is a convention; section 3 explains why it fits C's sensor family.

## 5. Side note (naming reference only, not evidence)

- A / D's host connector J3 joins the same U2 ball groups that B's sensor uses: J3_20 = A8 + J1, J3_16 = A10 + J2, J3_22 = K1, J3_12 -> R2 -> K2 (P1_1_BOOT0), J3_18 -> R4 -> CLK0, J3_10 = J5 + K4.
- A / D also carry C's 8-bit bus on other J3 pins.
- So the A / D host was wired to take either sensor type. B (2014) is the board that carries this serial sensor directly.

## 6. Proposed net names (33 nets in my scope; plus 4 U3 supply / bias names for sP to decide)

Style:
- **C's name where the signal is the same** (same chip pin function); otherwise A's / D's.
- **U3 nets: CAM_ + the role the U2 side proves.**
  - MCLK: CLK0 is output-only.
  - PCLK: every function of A8 and J1's SGPIO10 is a clock; SGPIO10 is C's CAM_PCLK pin function.
  - FRAME: SGPIO11 (qualifier) + C's FRAME ball J4 + a capture input.
  - DATA0 / 1: the SGPIO8 / 9 and SSP0 data pins, in SGPIO order.
  - U3.7 gets a neutral CAM_CTRL, because its role is not proven. If the user prefers C's name by the shared ball K4, use CAM_ARESET_N.
- The unknown test pin is named by its land, as C's `U3_4`.

| name | pads | reason |
|---|---|---|
| CAM_MCLK | U2.K3, U3.12 | C's name: CLK0 (CLKOUT) -> sensor master clock; direct, no R4 on B |
| CAM_PCLK | U2.A8, U2.J1, U3.11 | C's name for the sensor clock on SGPIO10: P1_3 (SGPIO10) + P3_0 (SSP0_SCK, clocks only) |
| CAM_DATA0 | U2.K2, U3.9 | serial data: P1_1 = SGPIO8 / SSP0_MISO (also boot pin BOOT0) |
| CAM_DATA1 | U2.K1, U3.10 | serial data: P1_2 = SGPIO9 / SSP0_MOSI (also boot pin BOOT1) |
| CAM_FRAME | U2.A10, U2.J2, U2.J4, U3.8 | C's name: frame / qualifier: P1_4 (SGPIO11) + P1_5 (SGPIO15, C's FRAME ball J4) + P2_13 (CTIN_4) |
| CAM_CTRL | U2.F5, U2.K4, U3.7 | new: control / sync line on two GPIO + capture balls (P2_2 SGPIO6 / CTIN_6, P1_6 SGPIO14 / CTIN_5); alternative CAM_ARESET_N (C's, K4) |
| U3_3 | TP4.1, U3.3 | C's style (U3_4 on C): unknown sensor land to a test land only |
| SPIFI_CS | U2.E7, U5.1 | C's / A's / D's name: P3_8 -> CS# |
| SPIFI_MISO | U2.C7, U5.2 | C's name: P3_6 -> SO/IO1 |
| SPIFI_SIO2 | U2.B7, U5.3 | C's name: P3_5 -> W#/ACC/IO2 |
| SPIFI_MOSI | U2.D7, U5.5 | C's name: P3_7 -> SI/IO0 |
| SPIFI_SCK | U2.A7, U5.6 | C's name: P3_3 -> SCK |
| SPIFI_SIO3 | U2.B8, U5.7 | C's name: P3_4 -> HOLD#/IO3 |
| I2C0_SDA | R10.1, U2.E6, U6.2 | C's name: I2C0_SDA -> CP SDA, R10 2k2 pull-up |
| I2C0_SCL | R11.1, U2.D6, U6.6 | C's name: I2C0_SCL -> CP SCL, R11 2k2 pull-up |
| CP_RST | U2.G1, U6.7 | C's name: GPIO (P0_1 on B) -> CP RST |
| USB_DM_CONN | J1.10, J2.2, J6.2, L3.2 | C's name: connector-side D- (J6 added) |
| USB_DP_CONN | J1.9, J2.3, J6.3, L3.3 | C's name: connector-side D+ (J6 added) |
| USB0_DM | L3.7, U2.E2 | C's name: ECMF D- out -> USB0_DM |
| USB0_DP | L3.6, U2.E1 | C's name: ECMF D+ out -> USB0_DP |
| USB0_ID | J2.4, J6.4, L3.4, U2.F1 | C's name: ID, ECMF ID, USB0_ID |
| USB_GND_CONN | J2.5, J6.5, L4.2 | C's name: cable ground -> L4 -> GND (shared with sP) |
| USB0_RREF | R22.2, U2.F3 | C's name: USB0_RREF -> R22 12k to GND |
| TCK_SWCLK | J1.1, R3.1, U2.H2 | C's name |
| TMS_SWDIO | J1.2, R3.4, U2.C4 | C's name |
| TDI | J1.3, U2.G3 | C's name |
| TDO_SWO | J1.4, U2.H3 | C's name |
| DBGEN | R3.2, U2.A6 | C's name (shared with sP if counted as a strap) |
| SHUTTER_A | C11.2, R8.2, TH2.1, U2.D8 | C's name and rule: coil terminal TH2 on the lower direct ball D8 (P2_3), P1_17 via R8 |
| SHUTTER_B | C11.1, R9.1, TH1.1, U2.D9 | C's name: coil terminal TH1 on D9 (P2_4), P2_5 via R9 |
| P1_17 | R8.1, U2.H10 | C's name: H10 -> R8 100R -> SHUTTER_A |
| P2_5 | R9.2, U2.D10 | C's name: D10 -> R9 100R -> SHUTTER_B |
| P2_9_P1_0 | U2.B10, U2.H1 | A's / D's name: P2_9 (BOOT3) joined to P1_0 only (strap side: sP) |

U3's supply / bias nets (proposals; **sP decides**), by C's pin-number style:

| name | pads | reason |
|---|---|---|
| CAM_VCC2 | C17.2, C5.2, R2.3, TP3.1, U3.2 | C's name for the same branch (R2's third line, C5 / C17, TP3) to sensor land 2 |
| CAM_VCC14 | C16.2, C4.2, R2.2, TP2.1, U3.14 | as C's CAM_VCC19 (C4 / C16, TP2), sensor land 14 |
| CAM_VCC16 | C15.1, C3.2, R2.1, TP1.1, U3.16 | as C's CAM_VCC21 (C3 / C15, TP1), sensor land 16 |
| CAM_VBIAS | C28.2, Q1.2, R28.2, U3.17 | new: diode-connected PNP (Q1 B + C to GND) fed by R28 22k from +2V8, C28 1u: about 0.6 V bias / reference to land 17 |

Left to sP (16 more): GND, VDD, +2V8, VBUS, VIN, VIN_LDO, RESET_N, BUCK_MODE, BUCK_FB, BUCK_SW, USB0_VDDA3V3, USB0_VSSA, VDDA, VSSA, XTAL1, XTAL2. Together with the 33 above and the 4 U3 supply / bias nets, that is all 53.

## 7. Sources

- NXP LPC4350/30/20/10 Rev 4.6:
  - Table 3, p.9-58: P0_1, P1_0..P1_6, P1_10, P1_12, P1_17, P2_2..P2_5, P2_9, P2_13, P3_0, P3_3..P3_8, CLK0, debug, USB0, I2C0;
  - pad footnotes [2] / [3] / [4] / [10];
  - Table 5, p.65 (boot pins).
- Cypress S25FL032P 002-00650 Rev *L: p.1 (2.7-3.6 V, quad I/O), p.5 Fig 3 (USON-8).
- ST ECMF02-4CMX8 DS8677 Rev 4: p.1 pin drawing.
- Apple CP 2.0C pinout PNG (Table 2-1, Fig 2-1).
- `work/B/views/r4p/pins.yaml` (footprint numbering of U5, U6, L3, Q1, R2, R3, J1, J2, J6).
- UM10503 SGPIO clock / qualifier pins: from memory, not in the folder.
