# Step 4c sense check and names, S206_full (PCB2435) + A = a split B -- agent sc206 (2026-12-02)

Inputs: `work\sensors\n4\S206_full_nets.txt` / `_nets_outer.txt`, the agreed reading and its reports (step4b n1 / n2 /
xs206f, n3a), the parts, `B\decisions\nets.yaml` + `B\reviews\step4_netlist_sense_check_S.md`, `A\decisions\nets.yaml`,
`C\decisions\nets.yaml`, SENSORS.md's table, LP5907 / MX25L3233F datasheets. Names: `work\sensors\n4\S206_full_names.yaml`.
Crops: `work\S206_full\views\sc206\`. Sister comparison with S206_half at the end (its report:
`S206_half\reviews\step4c_sense_sc206.md`).

## Result in short
- **Nothing wrong.** Every part's pins fit its datasheet / role (LP5907: 1 OUT, 2 GND, 3 EN, 4 IN, EP GND; the arrays
  pair 1-8 / 2-7 / 3-6 / 4-5; R2 10r feeds the die's three supply lands, R3 100r sits in the die's four signal lines).
- **The die = B's U3 land for land** (same numbering, not mirrored): GND 1 / 13 / 15, supplies 2 / 14 / 16 (10r + 2u2 +
  1n each), 7 reset, 8 select, 9 / 10 data, 11 clock, 12 MCLK; 3, 5, 6, 18 open as on B.
- **Mating map** (from GND, VIN and the shutter): P3 even n <-> A's J3 (26 - n), odd n <-> J3 (24 - n) = the table's
  P1 <-> J1 columns exactly; A's J3 numbering = the table's receptacle (J1) column on all 24 pins.
- **The composite (S206_full + A) = B** on every used signal, with design deviations only: the sensor's own LDO switched
  by FPA_EN (A's E8), series 100r (R3) plus A's 100R on MISO (R2) and MCLK (R4), no bias on land 17, and two of B's
  extra MCU balls (F5 on reset, J4 on select) that A routes to the unused odd row instead.
- **The table settles B's open names**: lands 8 / 9 / 10 / 11 are the sensor's SPI (nSS / MISO / MOSI / SCLK, on A's SSP0:
  MISO K2, MOSI K1, SCK A8, nSS = GPIO A10), land 7 is ARESET_N (A's J3.10 = J5 + K4 = C's CAM_ARESET_N set), MCLK is
  **used** here (P3.8 straight to land 12; A drives it from CLK0 through R4).
- **The user's numbers**: 10 of the 11 joining numbers supported, number 5 neutral (land 4 to a lone via); none
  contradicted; no number goes to the user.

## Wrong
None.

## Odd (works; likely the design)
1. **P3's whole odd row open** (P3.1 ... P3.23): it is the table's parallel bus (DATA0-7, FRAME, RW, PCLK) of the 304
   sensors; the 206 die uses SPI only. J1 (the unfitted FPC) carries exactly the even row (J1.2-J1.11 = P3.22 ... P3.4,
   J1.1 / J1.12 GND): the 206 variant never needs the odd row. A's mates (J3.1-J3.23 odd) go to its L2 / L5 filters
   (C's DATA0-7 path) and to J4 / J7 / K7, H8 / J9 / K10, J8: unused with this sensor.
2. **P3.7 open**, the table's third GND (A's J3.17 GND meets an open land): harmless; S304_half grounds its P3.7.
3. **R2.5 open, R2.4 on the 2.8 V side**: the array's spare line 4-5 (B: R2.4 open, R2.5 on +2V8: the same spare line).
4. **Land 17 open** (no trace; also on S206_half): B biases it (~0.6 V from Q1 / R28 22k / C28, its CAM_VBIAS). The 22k
   here (R5) is the LDO's EN pull-down, not a bias. A die / design difference, not a reading question.
5. **Land 4 to a lone via**: U3.4 - V033 -(number 5)- V044, and V044 touches nothing on either face: a probe via (S206_half
   puts TP1 on its land 4; C has TP5 on its land 4; **B puts its test land TP4 on land 3**, perhaps B's own one-finger
   slip at 0.229 mm: for B's owner, low priority).
6. **V057 (number 12) joins nothing** (a large via alone on both faces; the X-ray reader thought V056 / V057 joined on the
   outer faces, both readers measured them 17.6 apart): an orphan via, no net.
7. **TH1 / TH2 are B's TH2 / TH1 by position.** Turning B's die 180 deg onto this one: B's TH1 (173 mil beyond land 1)
   lands on this board's TH2 (173 beyond land 1), B's TH2 (level with land ~16.7) on this TH1 (land ~16.6). So the
   composite's shutter is B's exactly: this TH1 -> P3.20 -> J3.6 -> D8 + R8 -> H10 = B's SHUTTER_A (B's TH2). Only the
   designators differ (all four A-family boards call the upper lead TH1): the orchestrator's call; the nets stand.
8. **MCLK "Not Used" in the table is not true here**: U3.12 = P3.8 directly (numbers 7: V016-V015).

## The die (U3, 18 lands at 0.229 mm) against B's U3 and C's U3
| Land | S206_full | B U3 (same land) | C U3 (same no.) | Same? |
|---|---|---|---|---|
| 1 | GND (pour) | GND | GND | yes |
| 2 | CAM_VCC2: R2.8 10r, C6 2u2, C7 1n | CAM_VCC2: R2.3 10r, C5 / C17, TP3 | CAM_VCC2 | yes (no TP) |
| 3 | open | U3_3 -> TP4 | open | B's test land (odd 5) |
| 4 | V033 -> V044 only | open | U3_4 -> TP5 | test via (odd 5) |
| 5, 6 | open | open | DATA7, DATA6 | yes (B) |
| 7 | P3.16 (ARESET_N) | CAM_CTRL: F5 + K4 | DATA5 | yes |
| 8 | R3.2 -> P3.10 (nSS) | CAM_FRAME: A10 + J2 + J4 | DATA4 | yes (+100r) |
| 9 | R3.1 -> P3.14 (MISO) | CAM_DATA0: K2 | DATA3 | yes (+100r) |
| 10 | R3.4 -> P3.4 (MOSI) | CAM_DATA1: K1 | DATA2 | yes (+100r) |
| 11 | R3.3 -> P3.6 (SCLK) | CAM_PCLK: A8 + J1 | DATA1 | yes (+100r) |
| 12 | P3.8 (MCLK) | CAM_MCLK: K3 | DATA0 | yes |
| 13 | GND (V014) | GND | ARESET_N | yes |
| 14 | CAM_VCC14: R2.7, C4 2u2, C5 1n | CAM_VCC14: R2.2, C4 / C16, TP2 | FRAME | yes |
| 15 | GND (V013) | GND | RW | yes |
| 16 | CAM_VCC16: R2.6, C1 2u2, C2 1n | CAM_VCC16: R2.1, C3 / C15, TP1 | PCLK | yes |
| 17 | open | CAM_VBIAS (Q1, R28, C28) | MCLK | no (odd 4) |
| 18 | open | open | GND | yes (B) |
B: identical numbering and functions, no offset, no reversal (reversed, GND would fall on the open lands 18 / 6 / 4).
C's 23-land die is another die: only lands 1, 2 (and the test land 4) coincide; nothing to compare beyond that.

## Mating map P3 <-> A's J3 (from the nets)
- GND: P3.2 / P3.24 / MP on the pour; A's GND pins J3.2, J3.17, J3.24. VIN: P3.22 = the LDO's input; A's J3.4 = VIN_LDO
  (A's own LP5907 input, after L27). Shutter: P3.18 / P3.20 = TH2 / TH1; A's J3.6 / J3.8 = the shutter drive (D8 + R8,
  D9 + R9, C3 across: B's shutter circuit).
- Only one row-preserving map fits all three: **P3 n <-> J3 26 - n (even), 24 - n (odd)**: P3.22-J3.4, P3.24-J3.2,
  P3.2-J3.24, P3.20-J3.6, P3.18-J3.8 (identity would put VIN on J3.22 = K1; swapping rows puts GND on signal pins).
- It is the table's map (P1 4 <-> J1 22 ... P1 7 <-> J1 17), and every A J3 pin then carries the table's J1 signal
  (J3.18 CLK0 = MCLK, J3.20 SSP0_SCK = SCLK, J3.21 = C's RW balls, J3.19 = C's FRAME balls, J3.15 ... J3.1 = C's
  DATA0-7 filters): A's numbering choice agrees with the table.

## P3 pins: sensor net, names, A side, B counterpart
| P3 | Sensor net (here) | Table (P1) | B / C name | A J3 pin / net | A MCU ball, function | B counterpart | Match |
|---|---|---|---|---|---|---|---|
| 1 | open | PCLK | C: CAM_PCLK | J3.23 / J3_23 | J8 P1_14 | J8 open | unused |
| 2 | GND | GND | GND | J3.24 GND | - | GND | yes |
| 3 | open | RW | C: CAM_RW | J3.21 / J3_21 | H8 + J9 + K10 | open | unused |
| 4 | MOSI (R3.5; die U3.10) | MOSI | B: CAM_DATA1 | J3.22 / J3_22 | K1 P1_2 SSP0_MOSI (BOOT1) | U3.10-K1 | yes (+R3 100r) |
| 5 | open | FRAME | C: CAM_FRAME | J3.19 / J3_19 | J4 P1_5 + J7 + K7 | J4 on B's CAM_FRAME | diff: J4 (A side) |
| 6 | SCLK (R3.6; die U3.11) | SCLK | B: CAM_PCLK | J3.20 / J3_20 | A8 P3_0 SSP0_SCK + J1 P1_3 | U3.11-A8+J1 | yes (+R3) |
| 7 | open | GND | - | J3.17 GND | - | - | odd 2 |
| 8 | CAM_MCLK (U3.12 direct) | MCLK ("Not Used") | B: CAM_MCLK | J3.18 / J3_18 | R4 100R -> K3 CLK0 | U3.12-K3 | yes (+A's R4) |
| 9 | open | DATA0 | C: CAM_DATA0 | J3.15 / J3_15 | L2 -> G2 P0_0 | open | unused |
| 10 | nSS (R3.7; die U3.8) | nSS | B: CAM_FRAME | J3.16 / J3_16 | A10 P2_13 GPIO + J2 P1_4 | U3.8-A10+J2+J4 | yes but J4 (+R3) |
| 11 | open | DATA1 | C: CAM_DATA1 | J3.13 / J3_13 | L2 -> G1 P0_1 | G1 = CP_RST | unused |
| 12 | FPA_EN (U2.3 EN, R5 22k down) | FPA_EN | - | J3.14 / J3_14 | E8 P2_10 GPIO0[14] | E8 open; U1 EN = VIN_LDO | diff (own LDO enable) |
| 13 | open | DATA2 | C: CAM_DATA2 | J3.11 / J3_11 | L2 -> K8 P1_15 | open | unused |
| 14 | MISO (R3.8; die U3.9) | MISO | B: CAM_DATA0 | J3.12 / J3_12 | R2 100R -> K2 P1_1 SSP0_MISO (BOOT0) | U3.9-K2 | yes (+R3, +A's R2) |
| 15 | open | DATA3 | C: CAM_DATA3 | J3.9 / J3_9 | L2 -> H9 P1_16 | open | unused |
| 16 | CAM_ARESET_N (U3.7) | ARESET_N | B: CAM_CTRL; C: CAM_ARESET_N | J3.10 / J3_10 | J5 P1_9 + K4 P1_6 | U3.7-F5+K4 | yes but F5 -> J5 |
| 17 | open | DATA4 | C: CAM_DATA4 | J3.7 / J3_7 | L5 -> G10 P2_0 | open | unused |
| 18 | SHUTTER_B (TH2) | FLAG- | B: SHUTTER_B | J3.8 / J3_8 | D9 P2_4 + R9 -> D10 P2_5, C3 | B's TH1: D9, R9, C11 | yes |
| 19 | open | DATA5 | C: CAM_DATA5 | J3.5 / J3_5 | L5 -> G7 P2_1 | open | unused |
| 20 | SHUTTER_A (TH1) | FLAG+ | B: SHUTTER_A | J3.6 / J3_6 | D8 P2_3 + R8 -> H10 P1_17, C3 | B's TH2: D8, R8, C11 | yes |
| 21 | open | DATA6 | C: CAM_DATA6 | J3.3 / J3_3 | L5 -> F5 P2_2 | F5 on B's CAM_CTRL | diff: F5 (A side) |
| 22 | VIN_LDO (U2.4 IN, C3 2u2) | VIN (VIN_A) | B: VIN_LDO | J3.4 / VIN_LDO | A's U1 IN + EN, L27 from VIN | U1 IN (VIN_LDO) | yes (+ own LDO) |
| 23 | open | DATA7 | C: CAM_DATA7 | J3.1 / J3_1 | L5 -> G9 P2_6 | open | unused |
| 24 | GND | GND | GND | J3.2 GND | - | GND | yes |
**The composite vs B, net by net**: GND, VIN_LDO, the three die rails, CAM_MCLK, the four SPI lines, ARESET and the
shutter all match. Differences, each a design choice: (a) the sensor's own LP5907-2.8 (U2) with FPA_EN from A's E8 and
R5 22k pull-down, where B's single U1 (EN on VIN_LDO) feeds the die rails from its +2V8; (b) series 100r R3 (sensor side)
on lands 8-11, A's R2 100R on MISO and R4 100R on MCLK (B: no series parts); (c) A ties F5 and J4 to its odd-row filters
(the 304 bus), so the composite's ARESET reaches J5 + K4 and nSS A10 + J2 (B: F5 + K4; A10 + J2 + J4); (d) no land-17
bias, no test lands on the rails; (e) B's U6 / G1 (CP_RST) has no part here (A's G1 is DATA1 of the 304 bus).

## The user's numbers (joins that exist only by a number)
| No. | Joins | Step 3 / function | Verdict |
|---|---|---|---|
| 8 | V003 (U2.1 OUT, C9) - V026 / V046 (R2.1-4) | LDO output to the array's common side (B: +2V8 -> R2) | supported |
| 9 | V007 (U2.3 EN) - V022 (P3.12, J1.7) - V043 (R5.2) | FPA_EN to the LDO enable + 22k pull-down (table) | supported |
| 13 | V008 (U2.4 IN, C3) - V037 (P3.22, J1.2) | VIN to the LDO input | supported |
| 3 / 2 / 4 | V010-V027, V012-V040, V034-V048 | die lands 16 / 14 / 2 to R2.6 / R2.7 / R2.8 + their caps | supported (B's rails) |
| 6 | V030 (U3.7) - V029 (P3.16) | land 7 to ARESET_N | supported (B: land 7 to the MCU) |
| 7 | V016 (U3.12) - V015 (P3.8) | land 12 to MCLK | supported (B: land 12 = CLK0) |
| 10 | TH2 - V055 - V031 (P3.18) | shutter | supported (B's polarity, odd 7) |
| 11 | TH1 - V054 - V056 - V036 (P3.20) | shutter | supported |
| 5 | V033 (U3.4) - V044 | land 4 to a lone via | neither (a test via; odd 5) |
| 1 | 20 vias, all already on the outer GND pours | ground | supported (adds no join) |
| 12, 14-18 | single vias (V057; V023, V018, V021, V024, V025) | through vias, no inner join | consistent |
The 9 unnumbered vias are exactly the 9 solid in the component-side pour (GND). Nothing contradicts B, A or the copper.

## X-ray (xs206f) against the numbered groups
- p01 joined (V001, V013, V032, V038, V039, V047, V053, V059, V060) = the 9 unnumbered GND vias: **agree** (an inner GND
  area). Its "cleared" list = every via numbered 2-18: **agree** (signal vias in anti-pads). V014 ("1") also cleared: no
  conflict (V014 is GND through the B.Cu neck, n3a S1).
- x02 (TH2 -> y 585 -> near V055) and x06 (bus from near V055 to the J1 column foot): **agree** with 10 (TH2-V055-V031).
- x07 (J1 column foot -> V056) and x01 (V054 east toward x06 / V056): **agree** with 11 (V036-V056-V054).
- x05 + x04 (V007 -> bend -> down into the J1 column): **agree** with 9 (V007-V022) if it ends at V022 (blind n03).
- x08 (lower fan -> x06): **agree** with 6 (V030-V029) or 5 (V033-V044); x03 (TH1 -> H2, low), x09, p02-p03:
  **not comparable**. p04 (inner copper in TH1 / TH2's rings): agrees with their inner joins.

## Questions for the user
1. **Names (both 206 boards; open "connector net names are priority")**: the table and A prove lands 8-11 are SPI
   (nSS / MISO / MOSI / SCLK). Per your 2a the die-side nets keep B's CAM_FRAME / CAM_DATA0 / CAM_DATA1 / CAM_PCLK and the
   connector side of R3 takes the table's nSS / MISO / MOSI / SCLK; but the table's own FRAME / DATA0 / DATA1 / PCLK are
   the 304 bus on the odd row. Take the table's SPI names for the die side too? Likewise per pin: VIN or VIN_LDO, FLAG+ /
   FLAG- or SHUTTER_A / B, ARESET_N or CAM_ARESET_N (B's CAM_CTRL), MCLK or CAM_MCLK. (A naming choice: no crop.)
2. (Information, no action proposed) land 17 has no bias here (B: ~0.6 V from Q1): `work\S206_full\views\sc206\q4_die_lands_FCu.png`.

## Sister S206_half (same P3 pinout, same A side)
Same: P3's even row signal for signal, odd row open, P3.7 open, U2 + R5 + C3 / output cap, R2 10r rails with 2u2 + 1n on
lands 2 / 14 / 16, R3 100r on lands 8-11 in the same line order, ARESET to land 7, TH1 -> P3.20 / TH2 -> P3.18, land 17
open. Differences: the half board adds the flash on the SPI (lands 9 / 10 / 11 shared with its SO / SI / SCLK), a CS gate
U4 on ARESET_N, R6 (nSS pull-up), R7 (ARESET pull-down), its own MCLK oscillator X1 (P3.8 only to the unfitted R1), TP1
on land 4, R2's spare line used for the flash rail; its land 15 reads open (GND here and on B: its question 2).

## The orchestrator (2026-12-02)
- Accepted. To the S2 page: the names per P3 pin (table vs B), the die lands 8-11 named by the table's SPI names or B's (the agent's question 3), TH1 / TH2 swapped against B by position (designators only), P3's odd row and P3.7 open. Names file copied to `S206_full/netlist/names_sc206.yaml`.
