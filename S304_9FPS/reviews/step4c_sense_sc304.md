# Step 4c sense check and names, S304_half (PCB1887) + A = a split C (sense checker sc304, 2026-12-02)

Brief: the orchestrator's `S_sc_common.md` + `S_sc304.md`. Inputs: `work/sensors/n4/S304_half_nets.txt` / `_nets_outer.txt`,
`netlist/agreed/*`, `reviews/step4b_read_n1s304h`, `_n2s304h`, `step4b_spots_n3b`, `step4b_xray_xs304h`; `decisions/parts/*`;
C's and A's `nets.yaml`, A's `step4_netlist_sense_check.md`; SENSORS.md (the table); the LP5907 and MX25L3233F datasheets
(8-USON p.7: 1 CS#, 2 SO, 3 WP#, 4 GND, 5 SI, 6 SCLK, 7 HOLD#, 8 VCC); the sisters' reports sc27 and sc206 (S206_half's
X1 / U4). Names: `work/sensors/n4/S304_half_names.yaml` (42 lines = every set with 2+ pads; every P3 pin is in one). Crops
`work/S304_half/views/sc304/`. The mating map, A's pins and C's counterparts are derived in
`S304_full/reviews/step4c_sense_sc304.md` (the same P3 use; only this board's cells are repeated). No git, no draw.py.

## Result in short
- **One wrong, on the board as made (not a reading slip): X1's VDD (X1.4) and its 100n (C11.1) join nothing on the copper**;
  the hand-made wire joins both to X1.1 (OE), which sits on die land 2's rail (CAM_VCC2, number 6). The sister S206_half has
  exactly this join (X1.1 + X1.4 + C11.1) in its copper: the wire restores the design (question 1).
- **Die (U5) = C's U3 land for land** (same numbering, not mirrored); lands 1 / 18 / 20 GND through the inferred die pad
  (n3b, low certainty), supported by C and S304_full where they are GND (question 2). Land 4 -> TP1 (C: TP5). Land 17
  is clocked by X1.
- **Mating map** as S304_full: P3 even n <-> A's J3 (26 - n), odd n <-> J3 (24 - n) = the table's two columns; here the
  flash adds the check MOSI / SCLK / MISO <-> K1 SSP0_MOSI / A8 SSP0_SCK / K2 SSP0_MISO.
- **Composite (S304_half + A) = C** on the data bits (SGPIO0..7 in order), PCLK / RW / FRAME / ARESET_N and the shutter
  (C's polarity), with S304_full's deviations (own LDO with FPA_EN, filters in series, R2 10R), plus: a 32 Mbit SPI flash on
  A's SSP0 balls (C leaves them open) with CS# gated by ARESET_N, and **MCLK from a local oscillator** (A's CLK0 path ends at
  the unfitted R1): the table's "MCLK Not Used" is true on this board.
- **The user's numbers: all 19 joining numbers supported** (number 1 adds P3.7 and the flash's GND), 13 single-via numbers,
  none contradicted. X-ray: no paths; its p01 agrees; three number-1 vias read "cleared" (not counted, see below).

## Wrong / odd items
1. **wrong (the board's copper, fixed by rework; question 1): X1 has no supply on its own copper.** X1.4 (VDD) and C11.1 are
   single pads (n1 / n2 / n3b agree, n3b high certainty for C11.1); X1.1 (OE) joins V050 -> number 6 -> R2.7 / C5 / land 2.
   The enamelled wire runs C11.1 -> over X1.1 -> a loop on X1.4's place (the land lifted or ground away). With the wire:
   X1 VDD = OE = CAM_VCC2 (2.8 V through R2 10R) with C11 100n: works. S206_half's copper joins X1.1, X1.4 and C11.1 (its
   rail via V006 is that board's open question; this board says CAM_VCC2).
2. **odd (design): U4 = a 2-input OR on the flash's CS#.** U4.1 = CAM_ARESET_N (die side of L1, number 11; R7 22k to GND),
   U4.2 = nSS (P3.10, number 12; R6 22k up to the flash rail), U4.3 GND, U4.4 -> U3.1 CS#, U4.5 = U3_VCC (C13 100n): the
   SC70-5 single-gate pinout (1 A, 2 B, 3 GND, 4 Y, 5 VCC); "AG" read as a 1G32 code (from memory, as sc206: no gate
   datasheet in `datasheets\`). CS# = ARESET_N OR nSS: the flash answers only while A holds the sensor in reset and pulls
   nSS low; AND would hold CS# low through every reset (R7 pulls ARESET_N low). The 304 die has no SPI lands (3 / 22 / 23
   open): the gate is the 206 family's circuit (S206_half: CS# = ARESET_N alone, its U4.2 on GND), here with nSS added.
3. **odd: the flash's VCC through 10R** (R2 line 1-8 = U3_VCC: VCC, WP#, HOLD#, U4 VCC, R6, C10 2u2, C13 100n): 2.80 V
   - 10R x 10-17 mA = 2.70-2.63 V against the MX25L3233F's 2.65-3.6 V: works, little margin (as sc206).
4. **odd (design): the sensor's own LDO**, as S304_full odd 2: U2 IN = P3.22 (C3), EN = P3.12 FPA_EN + R5 22k down, OUT ->
   C8 2u2 + C2 1n -> R2's bus (+2V8).
5. **odd (design): decoupling**: one 2u2 per die rail (C1 land 21, C4 land 19, C5 land 2) and one 1n (C2) on R2's bus;
   C and S304_full: 2u2 + 1n on each rail.
6. **odd (naming only): TH1 / TH2 at C's TH2 / TH1 places**, as S304_full odd 5: turned to C's die orientation, TH2 sits at
   (193.4, -252.0) from the land row (C's TH1 (195.3, -250.6)), TH1 at (154.4, 62.3) (C's TH2 (155.1, 63.1)). TH2 -> P3.18
   -> D9 = SHUTTER_B, TH1 -> P3.20 -> D8 = SHUTTER_A: C's coil polarity.
7. **odd (design): series parts** as S304_full odd 3 (L1 on the control lines, L2 / L3 + A's L2 / L5 on the data); MCLK:
   none (local X1).
8. **ok: GND that rests on number 1 alone**: P3.7 (V022; the table's GND, A's J3.17 GND) and the flash's pin 4 (V060).
   R1 not fitted is what the nets want (fitted, X1.3 would fight A's CLK0 through R4). R6 / R7 / U4 / U3 pins all as the
   datasheet roles above.
9. **listed**: U5.3, U5.22, U5.23 open (C: open); X1.4, C11.1 (item 1); H2 NPTH; no spare R2 line; H1 on GND (n3b S3).

## The die (U5, rot 180, land 1 at the bottom) vs C's U3 (the user's list, as in the S304_full report)
| Land | Here | C's net -> MCU | Same? |
|---|---|---|---|
| 1 / 18 / 20 | GND: the die pad (inferred) with V009 / V054 (number 1); without the pad 1 stays GND (V009 / V054), 18 / 20 alone | GND | yes (Q2) |
| 2 | R2 line 2-7 + C5 2u2; X1.1 OE (+ X1 VDD and C11 by the wire) | CAM_VCC2 | yes (+X1) |
| 19 / 21 | R2 line 3-6 + C4 / line 4-5 + C1 | CAM_VCC19 / 21 | yes |
| 3, 22, 23 | open | open | yes |
| 4 | TP1 | U3_4 -> TP5 | yes |
| 5 / 6 / 7 / 8 | L3 1-8 / 2-7 / 3-6 / 4-5 -> P3.23 / 21 / 19 / 17 | CAM_DATA7..4 -> L5 -> SGPIO7..4 | yes |
| 9 / 10 / 11 / 12 | L2 1-8 / 2-7 / 3-6 / 4-5 -> P3.15 / 13 / 11 / 9 | CAM_DATA3..0 -> L2 -> SGPIO3..0 | yes |
| 13 | L1 1-8 -> P3.16; U4.1, R7 22k down | CAM_ARESET_N -> J5 + K4 | yes (+gate) |
| 14 / 15 / 16 | L1 2-7 / 3-6 / 4-5 -> P3.5 / 3 / 1 | CAM_FRAME / RW / PCLK | yes |
| 17 | X1.3 OUT; R1 (not fitted) -> P3.8 | CAM_MCLK <- R4 100R <- CLK0 | role yes, source X1 |
Not mirrored, no offset (as S304_full: GND / VCC / data on C's lands, the bits on SGPIO0..7 in order).

## P3 pin table (the composite vs C; the rows as S304_full's except these)
| P3 | Sensor net | Table (P1) | C name | A J3: net | A ball / function | C counterpart | Match |
|---|---|---|---|---|---|---|---|
| 1 / 3 / 5 / 16 | L1.5 / 6 / 7 / 8 (no TPs) | PCLK / RW / FRAME / ARESET_N | CAM_* | 23 / 21 / 19 / 10 | J8; H8+J9+K10; J4+J7+K7; J5+K4 | the same balls | yes (+L1) |
| 9..15 odd / 17..23 odd | L2.5..8 / L3.5..8 | DATA0..3 / DATA4..7 | CAM_DATA* | 15..9 / 7..1 | A's L2 / L5 -> SGPIO0..7 | the same | yes (+L2 / L3) |
| 2 / 7 / 24 / MP | GND (P3.7 by number 1) | GND | GND | 24 / 17 / 2 | - | GND | yes |
| 4 | MOSI -> U3.5 SI (9) | MOSI | - | 22: J3_22 | K1 P1_2 SSP0_MOSI (BOOT1) | K1 open | diff: + flash |
| 6 | SCLK -> U3.6 (8) | SCLK | - | 20: J3_20 | A8 P3_0 SSP0_SCK + J1 P1_3 | open | diff: + flash |
| 8 | MCLK: R1.2 only (R1 not fitted) | MCLK "Not Used" | - | 18: J3_18 | R4 100R <- K3 CLK0 | U3.17 <- R4 <- K3 | diff: open at R1; X1 clocks land 17 |
| 10 | nSS -> U4.2 + R6 (12) | nSS (SCT_NSS) | - | 16: J3_16 | A10 P2_13 (GPIO) + J2 P1_4 | open | diff: flash CS |
| 12 | FPA_EN -> U2.3 + R5 (20) | FPA_EN | - | 14: J3_14 | E8 P2_10 | E8 open | diff: own LDO |
| 14 | MISO <- U3.2 SO (10) | MISO | - | 12: J3_12 | R2 100R -> K2 P1_1 SSP0_MISO (BOOT0) | open | diff: + flash |
| 18 / 20 | TH2 (15) / TH1 (14) | FLAG- / FLAG+ | SHUTTER_B / A | 8 / 6 | D9 + R9, C3 / D8 + R8, C3 | C's TH1 / TH2 | yes (odd 6) |
| 22 | VIN_LDO -> U2.4 + C3 (13) | VIN (VIN_A) | VIN_LDO | 4: VIN_LDO | A's U1 IN + EN | C's sensor: the one LDO's +2V8 | diff: own LDO |
The flash on SSP0 has no effect on A's boot (OTP-set, A's sense check); at reset CS# is high (R6 up -> OR), SO floats.

## The user's numbers (joins that exist only by a number)
| No. | Vias (position) | Join it makes | Supported? |
|---|---|---|---|
| 1 | 19 vias, of them V022 (657.9, 276.7), V060 (333.9, 494.5) | P3.7 and U3.4 (flash GND) to GND; the rest already outer GND | yes: J3.17 GND; MX25 pin 4 GND |
| 2 | V004 (569.3, 54.8); V040 (43.3, 366.0), V055 (44.5, 461.2) | U2.1 OUT + C8 -> R2's bus + C2 | yes: C's LDO OUT -> R2 |
| 5 / 4 / 6 | V010 - V032; V015 - V044; V050 - V056 | lands 21 / 19 / 2 (+X1.1) -> R2.5 / 6 / 7 + C1 / C4 / C5 | yes: C's rails |
| 7 | V059 (302.4, 494.6), V063 (209.0, 529.3), V064 (410.3, 534.1) | WP# + R6 / VCC + HOLD# + R2.8 + C10 / U4 VCC + C13 | yes: datasheet roles |
| 9 / 8 / 10 | V016 - V066; V017 - V065; V030 - V058 | P3.4 -> SI; P3.6 -> SCLK; P3.14 <- SO | yes: K1 / A8 / K2 = SSP0 MOSI / SCK / MISO |
| 12 / 11 | V024 - V053; V019 - V061 | P3.10 -> U4.2 + R6; land 13 -> U4.1 + R7 | yes: the CS gate (S206_half: 11's twin) |
| 20 | V006 (625.4, 113.9), V028 (561.7, 308.2) | U2.3 EN + R5 -> P3.12 | yes: FPA_EN, A's E8 |
| 13 | V007 (679.3, 134.1), V047 (557.5, 402.4) | U2.4 IN + C3 -> P3.22 | yes: A's VIN_LDO |
| 14 / 15 | TH1 - V043 (561.7, 370.7); TH2 - V039 (618.4, 355.4) | TH1 -> P3.20; TH2 -> P3.18 | yes: C's polarity (odd 6) |
| 19 / 18 / 17 / 16 | V020 - V025; V027 - V029; V031 - V038; V036 - V042 | L2.5 / 6 / 7 / 8 -> P3.9 / 11 / 13 / 15 | yes: SGPIO0..3 in order |
| 3, 21-32 | V008 (MCLK), V049 (TP1), the 11 fan vias of L1-L3 | none (one via each) | - (both ends outer) |
No number contradicted; every via carries a dot. No B.Numbers crop needed.

## X-ray (xs304h, blind to the numbers) vs the numbered groups
- **No paths** to compare. **p01 joined (12)**: V001 V002 V003 V005 V012 V023 V033 V046 V052 V057 V067 V068 = all number 1:
  **agree**.
- Number-1 vias read "cleared": V011, V051, V054, V062 sit in p02's weak-ring tier (joined to one inner layer): compatible.
  **V009, V022, V060 read cleared from both: disagree**, not counted against the numbers: V009 is GND on F anyway, V022 sits
  in blind area n04, and P3.7 / the flash's pin 4 must be GND (the table / the datasheet); a narrow inner trace or the
  reader's own +-300-count tier doubt explains it.
- **p02 as one supply plane: disagree**: its non-GND vias carry four numbers (2 = +2V8 V040 / V055, 4 = V044, 5 = V032,
  13 = VIN V007): weak rings fit traces leaving on one layer, not a shared plane. "Two inner layers": not comparable.

## Sister S304_full
See `S304_full/reviews/step4c_sense_sc304.md` "Sister": the same P3 use pin for pin except P3.4 / 6 / 10 / 14 (GND there,
the flash here) and P3.8 (R1 51R there, R1 not fitted here); same LDO, filters, shutter places, die orientation.

## Questions for the user
1. **X1's supply (wrong 1)**: the copper leaves X1.4 (VDD) and C11.1 unconnected; your wire joins them to X1.1 (= CAM_VCC2).
   Draw (a) the copper as made (X1.4, C11.1 without a net; the wire in the notes), or (b) the design the wire restores, a
   trace X1.1 - X1.4 - C11.1 as on S206_half (then both pads take CAM_VCC2)? Recommendation (a) for the faithful board,
   the schematic shows the wire. Crops `work/S304_half/views/sc304/q1_X1_wire_BCu.png`, `q1_X1_wire_BMaskParts.png`;
   `work/S304_half/views/n3b/s2_4p_wire.png`.
2. **Die lands 18 / 20 (x 272.1, y 242.8 / 223.9) to GND through a die pad not seen** (n3b: three bonded lands run on under
   the die, V009 / V054 traces end there): on C and on S304_full (seen: a copper bar) they are GND; proposal GND,
   provisional (with S304_full_27's question 1). Crops `work/S304_half/views/sc304/q2_die_lands_FCu.png`,
   `work/S304_full/views/sc304/q2_die_lands_FCu.png` (the sister's visible bar), `work/S304_half/views/n3b/s1_3panel_die.png`.
3. **Names**: as S304_full's question 2 (table vs C name on P3; the TH designators), plus the part-pin names here: U3_VCC
   (the flash rail), U3_CS_N (U4's output), U5_4 (C calls die land 4 U3_4, but U3 is the flash on this board).

## The orchestrator (2026-12-02)
- Accepted. To the S2 page: X1.4 / C11.1 copper as made vs the wire's connection (question 2; recommended: as made, the wire in the notes), die lands 18 / 20 (with S304_full_27), the names, TH1 / TH2. Names file copied to `S304_half/netlist/names_sc304.yaml`.
