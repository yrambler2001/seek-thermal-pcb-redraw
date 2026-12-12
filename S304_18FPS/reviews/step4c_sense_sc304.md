# Step 4c sense check and names, S304_full (PCB2436) + A = a split C (sense checker sc304, 2026-12-02)

Brief: the orchestrator's `S_sc_common.md` + `S_sc304.md`. Inputs: `work/sensors/n4/S304_full_nets.txt` / `_nets_outer.txt`,
`netlist/agreed/*`, `reviews/step4b_read_n1s304f`, `_n2s304f`, `step4b_xray_xs304f`, `sensors_common/reviews/step4b_spots_n3a`;
`decisions/parts/*`; C's and A's `nets.yaml`, A's `step4_netlist_sense_check.md` (ball functions, boot pins), C's parts
(TH1 / TH2 / U3 positions); SENSORS.md (the table); the LP5907 datasheet; the sisters' reports sc27 (S304_full_27 + D) and
sc206 (S206_half + A). Names: `work/sensors/n4/S304_full_names.yaml` (35 lines = every set with 2+ pads; every P3 pin is in
one of them). Crops `work/S304_full/views/sc304/`. No git, no draw.py.

## Result in short
- **0 wrong.** Every net fits its parts: U2 LP5907 (1 OUT, 2 / EP GND, 3 EN, 4 IN, as C's U1), the three filters straight
  across (line k = pads k and 9 - k), R2's bus + three lines, R1 51R on MCLK, R5 22k EN pull-down, 18 test lands.
- **Die = C's U3 land for land** (same numbering, not mirrored, no offset): GND 1 / 18 / 20 (seen: a copper bar beside the
  die), VCC 2 / 19 / 21, DATA7..0 on 5..12, ARESET_N / FRAME / RW / PCLK / MCLK on 13..17, 3 / 22 / 23 open; 4 to a lone via.
- **Mating map = the table's two columns**: P3 even n <-> A's J3 (26 - n), P3 odd n <-> J3 (24 - n) (as sc27 found with D).
- **Composite (S304_full + A) = C net by net on the sensor's signals**: DATA0..7 on SGPIO0..7 in order, PCLK / RW / FRAME /
  ARESET_N / MCLK on C's balls, the shutter with C's coil polarity. Differences: the sensor's own LDO (VIN_LDO from A's J3.4,
  enabled by FPA_EN = A's E8; C: the shared +2V8, E8 open), filters / resistors in series, R2 = 10R (C 0R), and **the table's
  SPI pins tied to GND** (C leaves those balls open).
- **The user's numbers: all 12 joining numbers supported**, none contradicted (1 redundant GND; 3 and 9 single vias). **MCLK
  is used** (the table's "Not Used" is not true here). X-ray: agrees wherever comparable.

## Wrong / odd items
1. **odd (design; question 1): P3.4 / 6 / 10 / 14 (table MOSI / SCLK / nSS / MISO) on GND.** Both readers: a B.Cu comb
   V018 - P3.2 - P3.4 - P3.6 (the 2-3 mil doubt at (575, 258) is a continuous taper on the crop) and a bar along the right
   ends P3.6 - P3.10 - P3.14; V018 spokes into the F pour. With A this grounds K1 (P1_2 BOOT1 / SSP0_MOSI), A8 + J1 (P3_0
   SSP0_SCK, P1_3), A10 + J2 (P2_13, P1_4) directly and K2 (P1_1 BOOT0 / SSP0_MISO) through A's R2 100R. Works while A keeps
   these pins inputs with this board (A boots by OTP: A's sense check, P2_8 / P2_9 high, so low BOOT0 / 1 change nothing).
   C leaves these balls open; S304_half puts its flash there: likely a "no flash" strap.
2. **odd (design): the sensor's own LDO** (as on the 206 boards): U2 IN = P3.22 (VIN_LDO, C3 2u2, TP6), EN = P3.12 FPA_EN
   with R5 22k to GND (a pull-down: R5.1 is on the pour; step 3's note says "pull-up"), OUT -> C9 2u2 -> R2's bus (+2V8).
   C's sensor rails hang on the board's one LDO (its EN = VIN_LDO, always on). The table's FPA_EN "power enable to the LDO"
   fits exactly.
3. **odd (design): series parts.** Each data bit passes two 4-line filters (L2 / L3 here + A's L2 / L5; C: one);
   PCLK / RW / FRAME / ARESET_N pass L1 (C: none; C's PCLK has R5 100R, A's J3.23 goes straight to J8); MCLK passes R1 51R +
   A's R4 100R (C: R4 only).
4. **odd (value): R2 = 10R x 4** (C 0R x 4; B 10R x 4): an RC with each 2u2 + 1n pair. R2.5 (line 4-5) is the spare, as on
   C; lands 2 / 21 use lines 1-8 / 3-6 (C: 3-6 / 1-8): same values, no effect.
5. **odd (naming only; question 2): TH1 / TH2 sit at C's TH2 / TH1 places.** The die is turned 180 deg against C (rot 180):
   relative to the land row and turned to C's orientation, TH2 sits at (193.8, -251.8) = C's TH1 (195.3, -250.6) and TH1 at
   (154.6, 62.4) = C's TH2 (155.1, 63.1) (S304_full_27's TH1 sits at C's TH1). So TH2 -> P3.18 -> J3.8 -> D9 = C's TH1 net
   SHUTTER_B, TH1 -> P3.20 -> J3.6 -> D8 = SHUTTER_A: **the coil polarity is C's**; only the designators (named by position,
   none printed) differ.
6. **ok / listed**: land 4 -> V057 (number 3, alone; C: U3_4 -> TP5 only); V067 (number 9) touches nothing; U3.3, U3.22,
   U3.23 open (C: open); R2.5 spare; H2 no net. The 18 test lands: TP4 / 7 / 5 / 8 on the control lines, TP9-16 on the data
   bits (P3 side), TP3 MCLK, TP1 FPA_EN, TP6 VIN_LDO, TP2 / TP17 the shutter, TP18 GND: every used P3 signal has one.

## The die (U3, rot 180, land 1 at the bottom) vs C's U3 (the user's list: 1 GND 2 VCC 3 / 4 UNK 5..12 DATA7..0
## 13 ARESET_N 14 FRAME 15 RW 16 PCLK 17 MCLK 18 GND 19 VCC 20 GND 21 VCC 22 / 23 UNK)
| Land | Here | C's net -> MCU | Same? |
|---|---|---|---|
| 1 / 18 / 20 | GND: the bar x 292-298 into the F pour (crop q2) | GND | yes |
| 2 / 19 / 21 | R2 line 1-8 / 2-7 / 3-6 (10R) + 2u2 + 1n each; bus = +2V8 | CAM_VCC2 / 19 / 21 (0R + 2.2u + 1n) | yes |
| 3, 22, 23 | open | open | yes |
| 4 | V057 only (number 3 alone) | U3_4 -> TP5 | yes (no TP) |
| 5 / 6 / 7 / 8 | L3 1-8 / 2-7 / 3-6 / 4-5 -> P3.23 / 21 / 19 / 17 | CAM_DATA7..4 -> L5 -> G9 / F5 / G7 / G10 = SGPIO7..4 | yes |
| 9 / 10 / 11 / 12 | L2 1-8 / 2-7 / 3-6 / 4-5 -> P3.15 / 13 / 11 / 9 | CAM_DATA3..0 -> L2 -> H9 / K8 / G1 / G2 = SGPIO3..0 | yes |
| 13 / 14 / 15 / 16 | L1 1-8 / 2-7 / 3-6 / 4-5 -> P3.16 / 5 / 3 / 1 | ARESET_N -> J5+K4; FRAME -> J4+J7+K7; RW -> H8+J9+K10; PCLK -> R5 -> J8 | yes |
| 17 | R1 51R -> P3.8 | CAM_MCLK <- R4 100R <- CLK0 (K3) | yes |
Not mirrored: a reversal (n -> 24 - n) would put GND 1 on C's open land 23 and the data on C's control lands; the bits reach
SGPIO0..7 in C's order (no offset).

## Mating map P3 <-> A's J3 (A's pin numbering as drawn)
P3 even n <-> J3 (26 - n); P3 odd n <-> J3 (24 - n) = the table, P1 column -> J1 column, every row. Evidence: GND P3.2 / 7 / 24
<-> J3.24 / 17 / 2 (exactly A's three GND pins); P3.22 (the sensor LDO's IN) <-> J3.4 VIN_LDO (A's U1 IN, fed from VIN);
P3.12 (the LDO's EN) <-> J3.14 (E8 P2_10, used nowhere else on A); P3.18 / 20 (the coil) <-> J3.8 / 6 (D9 / D8 + R9 / R8 +
C3 = A's shutter drive); P3.8 (MCLK) <-> J3.18 (R4 -> CLK0); the data bits <-> A's L2 / L5 -> SGPIO0..7 in order; on S304_half
also MOSI / SCLK / MISO <-> K1 SSP0_MOSI / A8 SSP0_SCK / K2 SSP0_MISO. The 180 deg alternative (odd n <-> n + 1, even n <->
n - 1) puts GND P3.2 / 7 / 24 on J3.1 / 8 / 23 (data, shutter, PCLK): impossible.

## P3 pin table (the composite vs C)
| P3 | Sensor net | Table (P1) | C name | A J3: net | A ball / function | C counterpart | Match |
|---|---|---|---|---|---|---|---|
| 1 | PCLK: L1.5 <- U3.16, TP4 | PCLK | CAM_PCLK | 23: J3_23 | J8 P1_14 = SGPIO10 | U3.16 -> R5 100R -> J8 | yes (L1 for R5) |
| 2 / 7 / 24 / MP | GND | GND / shell | GND | 24 / 17 / 2: GND | - | GND | yes |
| 3 | RW: L1.6 <- U3.15, TP7 | RW | CAM_RW | 21: J3_21 | H8 + J9 + K10 (SGPIO9 / 13) | U3.15 -> same | yes (+L1) |
| 4 | GND (comb) | MOSI | - | 22: J3_22 | K1 P1_2 BOOT1 / SSP0_MOSI | K1 open | diff: grounded |
| 5 | FRAME: L1.7 <- U3.14, TP5 | FRAME | CAM_FRAME | 19: J3_19 | J4 + J7 + K7 (SGPIO15 / 8) | U3.14 -> same | yes (+L1) |
| 6 | GND (comb) | SCLK | - | 20: J3_20 | A8 P3_0 SSP0_SCK + J1 P1_3 | open | diff: grounded |
| 8 | MCLK: R1 51R -> U3.17, TP3 | MCLK "Not Used" | (CAM_MCLK) | 18: J3_18 | R4 100R <- K3 CLK0 | U3.17 <- R4 <- K3 | yes (+R1): used |
| 9 / 11 / 13 / 15 | DATA0..3: L2.5..8 <- U3.12..9, TP9..12 | DATA0..3 | CAM_DATA0..3 | 15 / 13 / 11 / 9 | A's L2 -> G2 / G1 / K8 / H9 = SGPIO0..3 | U3.12..9 -> L2 -> same | yes (+L2 here) |
| 10 | GND (comb) | nSS (SCT_NSS) | - | 16: J3_16 | A10 P2_13 + J2 P1_4 | open | diff: grounded |
| 12 | FPA_EN: U2.3, R5 22k down, TP1 | FPA_EN | - | 14: J3_14 | E8 P2_10 (GPIO) | E8 open (C's LDO always on) | diff: own LDO |
| 14 | GND (comb) | MISO | - | 12: J3_12 | R2 100R -> K2 P1_1 BOOT0 / SSP0_MISO | open | diff: grounded |
| 16 | ARESET_N: L1.8 <- U3.13, TP8 | ARESET_N | CAM_ARESET_N | 10: J3_10 | J5 P1_9 + K4 P1_6 | U3.13 -> same | yes (+L1) |
| 17 / 19 / 21 / 23 | DATA4..7: L3.5..8 <- U3.8..5, TP13 / 16 / 15 / 14 | DATA4..7 | CAM_DATA4..7 | 7 / 5 / 3 / 1 | A's L5 -> G10 / G7 / F5 / G9 = SGPIO4..7 | U3.8..5 -> L5 -> same | yes (+L3) |
| 18 | TH2 (+TP17) | FLAG- | SHUTTER_B | 8: J3_8 | D9 P2_4 + R9 -> D10, C3 | C's TH1 -> D9 + R9, C11 | yes (odd 5) |
| 20 | TH1 (+TP2) | FLAG+ | SHUTTER_A | 6: J3_6 | D8 P2_3 + R8 -> H10 P1_17, C3 | C's TH2 -> D8 + R8, C11 | yes |
| 22 | VIN_LDO: U2.4 IN, C3, TP6 | VIN (VIN_A) 3.3-5 V | VIN_LDO (C's U1 IN) | 4: VIN_LDO | A's U1 IN + EN, L27 from VIN | C's sensor: +2V8 of the one LDO | diff: own LDO |

## The user's numbers (joins that exist only by a number)
| No. | Vias (position) | Join it makes | Supported by the composite? |
|---|---|---|---|
| 2 | V005 (586.4, 55.4); V033 (48.4, 325.4), V056 (47.5, 455.0) | U2.1 OUT + C9 -> R2's bus | yes: C's LDO OUT -> R2 bus |
| 4 / 6 / 7 | V010 (255.9, 175.6) - V034 (91.7, 333.3); V013 (247.9, 207.8) - V048 (91.7, 405.0); V051 (233.2, 418.8) - V058 (91.8, 475.7) | lands 21 / 19 / 2 -> R2.6 / 7 / 8 + caps | yes: C's CAM_VCC21 / 19 / 2 |
| 5 | TH1 (122.3, 236.9), V045 (552.0, 370.9), V062 (166.2, 510.0) | TH1 + TP2 -> P3.20 | yes: J3.6 -> D8 = C's SHUTTER_A (C's TH2 place) |
| 8 | TH2 (83.1, 551.1), V042 (568.4, 355.7) | TH2 + TP17 -> P3.18 | yes: J3.8 -> D9 = SHUTTER_B |
| 13 / 12 / 11 / 10 | V023 - V028, V027 - V031, V032 - V039, V038 - V040 | L2.5 / 6 / 7 / 8 -> P3.9 / 11 / 13 / 15 | yes: SGPIO0..3 in C's order (a swap would show) |
| 14 | V008 (629.5, 114.3), V030 (568.9, 308.4) | U2.3 EN + R5 + TP1 -> P3.12 | yes: the table's LDO enable, A's E8 |
| 15 | V009 (684.5, 134.3), V047 (569.3, 387.0) | U2.4 IN + C3 + TP6 -> P3.22 | yes: A's J3.4 = VIN_LDO |
| 1 | 21 vias | none new: all on the outer GND | yes (redundant) |
| 3 / 9 | V057 (230.1, 460.0) / V067 (205.4, 606.1) | none (one via each) | - (land 4's stub; a lone via) |
No number contradicted; every via needing an inner join carries one (the 20 unnumbered: GND in the pours, or the 13 fan vias
whose both ends are outer copper). No B.Numbers crop needed.

## X-ray (xs304f, blind to the numbers) vs the numbered groups
- **p04 halos: agree, 24 of 24.** Thermal-spoke vias V004 V007 V011 V014 V015 V018 V021 V025 V053 V054 V061 V064 = all
  number 1; ring vias cleared V005 V008 V009 V033 V034 V048 V051 V056 V057 V058 V062 V067 = numbers 2 14 15 2 4 6 7 2 3 7 5 9
  (none 1). p01: V064 joined, V051 / V057 / V062 / V067 cleared: agree. p02 / p03 (V060 V063 V065 V066; V001-V003 solid):
  unnumbered, outer GND: agree.
- **x01** TH2 -> an inner ~10 mil trace along y ~553 to x ~440, then up-right, lost in the P3 field: **agrees** with 8
  (TH2 -> V042); the far end not seen. **x02** V062 -> along y ~521, lost at (490, 465): **agrees** with 5 (V062 -> V045);
  TH1 -> V062 not seen (blind n02). **x03** (low) TP2 -> H2 band at y ~146: **not comparable** (TP2 has no hole; no via).

## Sister S304_half (same die family, same A side)
Same P3 use for every signal pin (control, data, VIN, FPA_EN, GND incl. P3.7, the shutter with the same TH places), the same
LDO / R5 / C3 / output cap, the same filter lines, die rot 180 with the same land use, R1 in the same place on the MCLK line.
Differences: SPI pins GND here / the flash there; MCLK from A's CLK0 through R1 51R here / a local oscillator X1 with R1 not
fitted there; 18 test lands here / one (land 4) there; 2u2 + 1n per rail here / one 2u2 per rail + one 1n on the bus there;
R2 lines 1-8 / 2-7 / 3-6 to lands 2 / 19 / 21 + 4-5 spare here / 2-7 / 3-6 / 4-5 + 1-8 to the flash there.

## Questions for the user
1. **P3.4 / 6 / 10 / 14 tied to GND (odd 1).** With A this holds K1 (BOOT1 / SSP0_MOSI), K2 (BOOT0 / SSP0_MISO, via R2),
   A8 / J1 and A10 / J2 low, which C leaves open (S304_half: its flash). Read as the design (a strap); one thin link (P3.6
   to the V018 trace) decides whether P3.6 / 10 / 14 belong to it: a continuity check P3.6 - P3.2 settles it. Crops
   `work/S304_full/views/sc304/q1_spi_comb_BCu.png`, `q1_spi_comb_BMask.png`, `q1_P3_6_link_BCu.png`,
   `q1_spi_comb_lower_BCu.png` (the bar ends at P3.14; P3.16 separate).
2. **Names** (the open "connector net names are priority"; both columns in the names file): die side C's CAM_* names, the
   P3 side of the sensor's filters the table's names (PCLK, RW, FRAME, ARESET_N, DATA0..7, MCLK); one net, two names on
   P3.18 / 20 / 22 (SHUTTER_B / SHUTTER_A / VIN_LDO beside FLAG- / FLAG+ / VIN): your choice. And the designators TH1 / TH2
   (odd 5): keep them by position (TH1 = SHUTTER_A here, on S304_half and on both 206 boards) or swap so TH1 = SHUTTER_B as
   on C and S304_full_27? No crop (positions in odd 5).

## The orchestrator (2026-12-02)
- Accepted. To the S2 page: the four SPI pins on GND (the agent's question 1), the names per P3 pin, TH1 / TH2 designators vs C. Names file copied to `S304_full/netlist/names_sc304.yaml`.
