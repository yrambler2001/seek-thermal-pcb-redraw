# Step 4c sense check and names, S206_half (PCB1830) + A = a split B -- agent sc206 (2026-12-02)

Inputs: `work\sensors\n4\S206_half_nets.txt` / `_nets_outer.txt`, the agreed reading and its reports (step4b n1 / n2 /
xs206h, n3a; step3 fx3c), the parts, B's / A's / C's nets, B's step-4 sense check S, SENSORS.md's table, the LP5907 and
MX25L3233F datasheets; the sister S304_half's 4b readings (team1 / team2) for U4 / X1. Names:
`work\sensors\n4\S206_half_names.yaml`. Crops: `work\S206_half\views\sc206\`. The mating map, A's pins and B's
counterparts are the same as on S206_full (`S206_full\reviews\step4c_sense_sc206.md`, derivation there).

## Result in short
- **One wrong (incomplete) set**: X1's supply {C11.1, X1.1 OE, X1.4 VDD, V006} reaches no supply: V006 is under the
  potting, unnumbered (question 1). Everything else fits the datasheets / roles.
- **The die (U5) = B's U3 land for land** (same numbering, not mirrored), except **land 15 open** (GND on B and on
  S206_full; question 2).
- **Mating map** as S206_full: P3 even n <-> A's J3 (26 - n), odd n <-> J3 (24 - n) (GND P3.2 / 24 <-> J3.24 / 2, VIN
  P3.22 <-> J3.4 VIN_LDO, shutter P3.18 / 20 <-> J3.8 / 6) = the table's P1 <-> J1 columns.
- **The composite (S206_half + A) = B** on the sensor's signals and supplies, with S206_full's deviations (own LDO with
  FPA_EN, series 100r, no land-17 bias, F5 / J4 on A's odd row) plus this board's own parts: the SPI flash U3 sharing the
  sensor's SPI, the CS gate U4 on ARESET_N, and a local MCLK oscillator X1 (A's CLK0 path open at the unfitted R1).
- **The user's numbers**: all 12 number-only joins supported (U4.1 + R7 on ARESET_N also as on the sister S304_half);
  none contradicted.
- **MCLK**: the table's "Not Used" fits this board: P3.8 reaches only R1.2 (R1 not fitted); land 12 is clocked by X1.

## Wrong
1. **X1 has no supply** {C11.1, X1.1, X1.4, V006}: OE tied to VDD with C11 100n to GND (C11.2-X1.2 on GND by V002), but
   V006 (300.46, 124.09) has no copper on the sensor side and no number (hidden by the potting): the join V006 -> a rail
   is missing, not misread. The sister S304_half (same can, all vias numbered) has X1.1 on its R2.7 line, the rail of
   die land 2; R2.7 feeds land 2 here too (CAM_VCC2, number 6: V031, V039). Candidates: CAM_VCC2 (sister), +2V8 (4: V003,
   V019, V041), U3_VCC (10: V034, V045, V046). Named X1_VDD provisionally; merges into the answer.

## Odd (works; likely the design)
1. **U5.15 open** (no trace, though the reader saw its bond wires, doubled with land 13's): GND on B (U3.15) and
   S206_full (V013). Here land 13 takes V013. A hidden join (via-in-land, or under the die to the GND die-attach pad
   V036) or unused: question 2.
2. **U4 (SC70-5 "AG") = flash CS# from ARESET_N, not from nSS**: U4.1 = ARESET_N (number 13) with R7 22k pull-down,
   U4.2 and U4.3 GND, U4.4 -> U3.1 CS#, U4.5 = the flash rail. Fits a 2-input OR (1G32 pinout 1 A, 2 B, 3 GND, 4 Y, 5
   VCC; "AG" may be TI's SN74AHC1G32 code, from memory, no gate datasheet in `datasheets\`): CS# = ARESET_N, so the
   flash is selected exactly while the sensor is held in reset and the MCU reads it over the same SSP0 lines. AND / NAND
   / NOR or a 1G125 / 1G126 buffer would leave CS# always low, always high or floating. **The sister S304_half has nSS
   on U4.2** (CS# = ARESET_N OR nSS); here both readers put U4.2 on the GND strip that runs down between R6's and R7's
   lands from the pour above (crop `q2_U4_R6_BCu.png`: the strip reaches the pour; R6.1's frame closed). Works either
   way; a sister difference.
3. **The flash's VCC through 10 ohm** (R2 line 1-8; also WP#, HOLD#, U4 VCC, R6 pull-up, C9 1n / C10 2u2 / C13 100n):
   the MX25L3233F needs 2.65-3.6 V; 2.80 V - 10 ohm x 15-17 mA (max program / quad read) = 2.63-2.65 V, typ. 10 mA ->
   2.70 V. Works, little margin.
4. **R1 not fitted (the user's 2a) is what the nets want**: X1.3 drives land 12 and R1.1; a fitted R1 would tie X1's
   output to A's CLK0 (through A's R4 100R). The X-ray's solder blobs on R1's lands: bare lands carry solder too.
5. **P3's odd row open, P3.7 (the table's GND) open, land 17 open (no bias), TH1 / TH2 = B's TH2 / TH1 by position
   (the shutter polarity is B's)**: as S206_full (its odd 1, 2, 4, 7).
6. **Land 4 -> TP1** (C: TP5 on its land 4; S206_full: a lone via; B: TP4 on land 3).
7. **V036 joins the die-attach pad** (F trace under the die) to GND (B.Cu band L, number 1): the die's substrate on GND.

## The die (U5, 18 lands at 0.233 mm) against B's U3 and C's U3
| Land | S206_half | B U3 (same land) | C U3 (same no.) | Same? |
|---|---|---|---|---|
| 1 | GND (V032) | GND | GND | yes |
| 2 | CAM_VCC2: R2.7 10r, C6 2u2, C7 1n | CAM_VCC2: R2.3, C5 / C17, TP3 | CAM_VCC2 | yes |
| 3 | open | U3_3 -> TP4 | open | (odd 6) |
| 4 | TP1 (V028) | open | U3_4 -> TP5 | (odd 6) |
| 5, 6 | open | open | DATA7, DATA6 | yes (B) |
| 7 | ARESET_N: P3.16, U4.1, R7 | CAM_CTRL: F5 + K4 | DATA5 | yes |
| 8 | R3.2 -> P3.10 (nSS), R6 22k up | CAM_FRAME: A10 + J2 + J4 | DATA4 | yes (+100r, pull-up) |
| 9 | R3.1 -> P3.14 (MISO), flash SO | CAM_DATA0: K2 | DATA3 | yes (+flash) |
| 10 | R3.4 -> P3.4 (MOSI), flash SI | CAM_DATA1: K1 | DATA2 | yes (+flash) |
| 11 | R3.3 -> P3.6 (SCLK), flash SCLK | CAM_PCLK: A8 + J1 | DATA1 | yes (+flash) |
| 12 | X1.3 OUT, R1.1 (-> P3.8 if fitted) | CAM_MCLK: K3 | DATA0 | role yes, source X1 |
| 13 | GND (V013) | GND | ARESET_N | yes |
| 14 | CAM_VCC14: R2.6, C4 2u2, C5 1n | CAM_VCC14 | FRAME | yes |
| 15 | **open** | GND | RW | no (odd 1) |
| 16 | CAM_VCC16: R2.5, C1 2u2, C2 1n | CAM_VCC16 | PCLK | yes |
| 17 | open | CAM_VBIAS (Q1) | MCLK | no (no bias) |
| 18 | open | open | GND | yes (B) |
Land 1 at the bottom (rot 180) is confirmed: GND 1 / 13, supplies 2 / 14 / 16 as B; reversed, GND would fall on open
lands. C's 23-land die is another die (only 1, 2, 4 coincide).

## The board's own circuit (beyond S206_full's)
- U2 LP5907: 1 OUT (C8 2u2, R2.1-4), 2 / EP GND, 3 EN (P3.12 FPA_EN, R5 22k down), 4 IN (P3.22, C3 2u2): ok.
- U3 MX25L3233F 8-USON (datasheet p.7): 1 CS# <- U4.4, 2 SO = land 9 / MISO, 3 WP# and 7 HOLD# on VCC, 4 GND, 5 SI =
  land 10 / MOSI, 6 SCLK = land 11, 8 VCC (U3_VCC): ok. R6 22k pulls nSS up to U3_VCC; R7 22k pulls ARESET_N down.
- X1 4-pad can: 1 OE = 4 VDD (C11 100n), 2 GND, 3 OUT -> land 12: ok but for the supply (wrong 1).

## P3 pins (A side and B counterparts: S206_full's table; only this board's cells differ)
| P3 | Sensor net (here) | Table (P1) | B / C name | A J3 pin / net | A MCU ball, function | B counterpart | Match |
|---|---|---|---|---|---|---|---|
| 2, 24 | GND | GND | GND | J3.24 / J3.2 GND | - | GND | yes |
| 4 | MOSI (R3.5; land 10 + flash SI) | MOSI | B: CAM_DATA1 | J3.22 / J3_22 | K1 P1_2 SSP0_MOSI | U3.10-K1 | yes (+R3, +flash) |
| 6 | SCLK (R3.6; land 11 + flash SCLK) | SCLK | B: CAM_PCLK | J3.20 / J3_20 | A8 SSP0_SCK + J1 P1_3 | U3.11-A8+J1 | yes (+R3, +flash) |
| 8 | MCLK (R1.2 only; R1 not fitted) | MCLK ("Not Used") | B: CAM_MCLK | J3.18 / J3_18 | R4 100R -> K3 CLK0 | U3.12-K3 | diff: open at R1, X1 clocks land 12 |
| 10 | nSS (R3.7; land 8 + R6) | nSS | B: CAM_FRAME | J3.16 / J3_16 | A10 P2_13 + J2 P1_4 | U3.8-A10+J2+J4 | yes but J4 (+R3, pull-up) |
| 12 | FPA_EN (U2.3, R5) | FPA_EN | - | J3.14 / J3_14 | E8 P2_10 | E8 open | diff (own LDO enable) |
| 14 | MISO (R3.8; land 9 + flash SO) | MISO | B: CAM_DATA0 | J3.12 / J3_12 | R2 100R -> K2 SSP0_MISO | U3.9-K2 | yes (+R3, +R2, +flash) |
| 16 | CAM_ARESET_N (land 7, U4.1, R7) | ARESET_N | B: CAM_CTRL; C: CAM_ARESET_N | J3.10 / J3_10 | J5 P1_9 + K4 P1_6 | U3.7-F5+K4 | yes but F5 (+flash CS) |
| 18 | SHUTTER_B (TH2) | FLAG- | B: SHUTTER_B | J3.8 / J3_8 | D9 + R9 -> D10, C3 | B's TH1 | yes |
| 20 | SHUTTER_A (TH1) | FLAG+ | B: SHUTTER_A | J3.6 / J3_6 | D8 + R8 -> H10, C3 | B's TH2 | yes |
| 22 | VIN_LDO (U2.4, C3) | VIN (VIN_A) | B: VIN_LDO | J3.4 / VIN_LDO | A's U1 IN + EN | U1 IN | yes (+ own LDO) |
| odd 1-23 | open | PCLK, RW, FRAME, GND (7), DATA0-7 | C's CAM_* | J3.23 ... J3.1 | A's L2 / L5 filters, J4 / J7 / K7, H8 / J9 / K10, J8 | B: mostly open (F5, J4, G1 used) | unused |
**The composite vs B**: as S206_full ((a)-(e) there), and: the flash on the sensor's SPI lines (B has no sensor flash:
its U5 is the MCU's SPIFI flash, as A's U5), selected by ARESET_N through U4; MCLK from X1, not from A's CLK0.

## The user's numbers (joins that exist only by a number)
| No. | Joins | Step 3 / function | Verdict |
|---|---|---|---|
| 4 | V003 (U2.1 OUT, C8) - V019 / V041 (R2.1-4) | LDO output to the array | supported |
| 5 | V005 (U2.3 EN, R5) - V018 (P3.12) | FPA_EN | supported |
| 7 | V007 (U2.4 IN, C3) - V029 (P3.22) | VIN | supported |
| 2 / 3 / 6 | V011-V014, V012-V023, V031-V039 | die lands 16 / 14 / 2 to R2.5 / R2.6 / R2.7 + caps | supported (B's rails) |
| 13 | V026 (land 7, P3.16) - V042 (U4.1, R7.1) | ARESET_N to the CS gate + pull-down | supported (S304_half: same) |
| 11 | V022 (land 9, R3.1) - V044 (U3.2 SO) | MISO shared with the flash | supported |
| 12 | V017 (land 11, R3.3) - V047 (U3.6 SCLK) | SCLK shared | supported |
| 10 | V045 (U3.8 VCC, C9, C10, R2.8) - V046 (U4.5, R6.2, C13) - V034 (U3.3 WP#) | the flash rail; WP# high | supported |
| 8 / 9 | V024 (P3.18) - TH2; V027 (P3.20) - TH1 | shutter | supported (B's polarity) |
| 1 | 19 vias, all on the outer GND | ground | supported (adds no join) |
Unnumbered: V002 (GND by the F pour), V016 / V021 / V028 (outer joins), V008 (MCLK), **V006 (wrong 1)**.

## X-ray (xs206h) against the numbered groups
- x01 TH1 -> V006 (low): the reader took V008's F trace for V006's (V006 has no F copper). A TH1-V006 join would power X1
  from the shutter drive: implausible. Read as TH1's inner exit toward its partner V027 (number 9) or a plane slot:
  **not comparable** (does not answer question 1).
- x02 (no via at either end) and p01 (fan-region copper; every fan via cleared, incl. the GND-numbered V013 / V032 /
  V035, all GND on the outer faces): **not comparable** (that copper's net unknown; maybe not GND).
- p02 "cleared" (N / S of each via only) includes numbered pairs (2, 3, 5-7, 10-13): **not comparable** (a trace leaving
  east / west is outside the reader's view). Possibly-on V001, V043, V048, V049 (all "1"): **agree** (GND).

## Questions for the user
1. **X1's supply (V006)**: which rail does X1.4 / C11.1 meet? On the potting-free unit of your screenshot, probe X1.4
   (or C11.1) against C6.1 (die land-2 rail, as on S304_half), C8.1 (the LDO's 2.8 V) and C10.1 (the flash rail). Crops
   `work\S206_half\views\sc206\q1_V006_BCu.png`, `q1_V006_BNumbers.png`, `q1_V006_FCu.png`, `q1_V006_XRay.png`;
   `work\S206_half\views\fx3c\pot_compare_shot_xray.png` (your screenshot registered).
2. **Die land 15**: GND on B and S206_full, here no copper read although bonded. Continuity from land 15 to GND (e.g.
   C1.2 / H1)? Crops `work\S206_half\views\sc206\q3_U5_15_FCu.png`, `q4_die_lands_FCu.png` (S206_full's for comparison:
   `work\S206_full\views\sc206\q4_die_lands_FCu.png`).
3. **Names**: as S206_full's question 1 (the SPI names for lands 8-11; VIN / VIN_LDO; FLAG+ / - or SHUTTER_A / B;
   ARESET_N; MCLK). No crop.
(Information: U4.2 on GND here, nSS on S304_half: `q2_U4_R6_BCu.png`, `q2_U4_R6_BMask.png`.)

## Sister S206_full
Same P3 pinout signal for signal, the same LDO / R2 / R3 / shutter arrangement and the same numbered-join structure;
differences: the flash, U4, R6 / R7, X1 / C11 / R1 and TP1 here; J1 (unfitted FPC), MCLK from P3.8 and land 15 on GND
there; R2's spare line (4-5 there) feeds the flash rail here (1-8; the die rails shift to 2-7 / 3-6 / 4-5).

## The orchestrator (2026-12-02)
- Accepted. To the S2 page: X1's supply (V006, under the potting, no number: an inferred inner join to a 2.8 V rail, the agent's question 1), die land 15 open (GND on B and S206_full: question 2), the names (question 3); U4.2 on GND (the flash selected from reset) and R1 not fitted (P3.8 reaches only R1) as odd. Names file copied to `S206_half/netlist/names_sc206.yaml`.
