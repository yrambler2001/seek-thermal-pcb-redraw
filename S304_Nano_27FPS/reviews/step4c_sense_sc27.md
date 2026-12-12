# Step 4c sense check and names, S304_full_27 (PCB5103) + D = a split C (sense checker sc27, 2026-12-02)

Brief: the orchestrator's `S_sc_common.md` + `S_sc27.md`. Inputs: `work/sensors/n4/S304_full_27_nets.txt` / `_nets_outer.txt`,
`netlist/agreed/*`, `reviews/step4b_*`, `decisions/parts/*`; C's and D's `nets.yaml`, C's `step4_netlist_sense_check_S.md`,
A's `step4_netlist_sense_check.md` (LPC4330 ball functions), the user's `parts C.txt` (U3 pin list), SENSORS.md (the table).
Names: `work/sensors/n4/S304_full_27_names.yaml` (38 lines: all 33 sets with 2+ pads + the 5 single P3 pins). Crops
`work/S304_full_27/views/sc27/`. No git, no draw.py.

## Result in short
- **0 wrong.** Every net fits its parts; every filter / array line is straight across (element k = pads k and 9 - k).
- **Die: same numbering and functions as C's U3**, no offset, no reversal: 17 of 23 lands carry C's net function; 3, 22,
  23 open as on C; 4 open (C: only a test point). **Lands 18 / 20 (GND on C and on S304_full) read alone**: they are
  hidden under the die (odd, question 1).
- **Mating map = the table's two columns**: P3 odd n <-> J3 (24 - n), P3 even n <-> J3 (26 - n).
- **Composite (sensor + D) = C net by net**: all 8 data bits on SGPIO0..7 in order, PCLK / FRAME / RW / ARESET_N / MCLK on
  C's balls, the shutter with C's polarity (TH1 = SHUTTER_B on D9, TH2 = SHUTTER_A on D8), +2V8 into R2 as on C. The
  differences are parts in series (filters, a 51 R), R2's value and the hidden lands 18 / 20.
- **The user's numbers: all 11 supported**, none contradicted (10 make a join; number 1 is redundant: GND). **MCLK is
  used** (the table's "Not Used" is not true here).

## Wrong / odd items
1. **odd (hidden, proposed GND): U3.18, U3.20 alone.** On C and on the sister S304_full they are GND. Their land copper
   runs on past the die edge (bottoms 283.4 vs 279.8 for the plain lands, step 3; both readers' doubt) into the copper
   under the die, which neither the photo nor the X-ray (blind area n01) shows. Proposal: GND (as C), provisional.
2. **odd (design): two filters in series on every data line**: U2 / L3 here + D's L2 / L5 (C: L2 / L5 only). U1 also
   filters PCLK / RW / FRAME / ARESET_N (C: none on these).
3. **odd (design): MCLK has two series resistors**: R1 51R here + D's R4 100R (C: R4 100R). **PCLK has none** in the
   composite (C: R5 100R; D's J3.23 goes straight to J8; here only U1's line 8-1).
4. **odd (value): R2 = 10 R x 4** (C: 0 R x 4): an RC with each 2u2. R2.8 (line 1-8) is the spare (C's spare: R2.5).
5. **odd (naming): P3.22 = the table's "VIN 3.3-5.0 V", but with D it carries +2V8** (D's J3.4 = LP5907 OUT; A's J3.4 =
   VIN_LDO, the A-family boards have their own LDO). This board has no LDO: the sensor runs from D's +2V8 via R2, as C.
6. **ok: P3.4 / 6 / 10 / 12 / 14 (table MOSI, SCLK, nSS, FPA_EN, MISO) alone.** On D they reach P1_2 (K1, BOOT1 /
   SSP0_MOSI), P3_0 (A8, SSP0_SCK) + P1_3 (J1), P2_13 (A10) + P1_4 (J2), nothing (J3.14), R2 100R -> P1_1 (K2, BOOT0 /
   SSP0_MISO). C leaves all these balls open: the composite = C.
7. **ok: C4.1 / C5.1** reach GND only through V002 / V003 into the sensor-side pour (their B.Cu piece is cut off from
   the B.Cu pour: n3a S3); **P3.24 + bottom-left MP** (a B.Cu island) reach GND through V058 in the sensor-side pour, so
   their GND does not depend on the four MP lands sharing one name.
8. **ok: TH2's west tab on F.Cu read as not copper**: TH2 is SHUTTER_A, it must not touch the GND pour.
9. **ok / listed: single pads** R2.8 (spare), U3.3, U3.4, U3.22, U3.23 (C: U3.4 -> TP5 only, the rest open), U3.18,
   U3.20 (item 1); the five P3 pins (item 6). The three floating B.Cu islands touch nothing (no net).

## The die: land n here vs C's U3 land n (the user's pin list: 1 GND 2 VCC 3/4 UNK 5..12 DATA7..0 13 ARESET_N
## 14 FRAME_P 15 RW_P 16 PCLK_P 17 MCLK_P 18 GND 19 VCC 20 GND 21 VCC 22/23 UNK)
| Land | Here | C's net -> MCU | Same? |
|---|---|---|---|
| 1 | GND (pour spoke) | GND | yes |
| 2 / 19 / 21 | R2 line 2-7 / 3-6 / 4-5 + 2u2 + 1n each, bus = P3.22 | CAM_VCC2 / 19 / 21: R2 lines from +2V8 + 2.2 uF + 1 nF | yes |
| 3, 22, 23 | alone | no net | yes |
| 4 | alone | U3_4 -> TP5 (test land only) | yes (no TP here) |
| 5 / 6 / 7 / 8 | L3 1-8 / 2-7 / 3-6 / 4-5 -> P3.23 / 21 / 19 / 17 | CAM_DATA7..4 -> L5 -> G9 / F5 / G7 / G10 = SGPIO7..4 | yes |
| 9 / 10 / 11 / 12 | U2 5-4 / 6-3 / 7-2 / 8-1 -> P3.15 / 13 / 11 / 9 | CAM_DATA3..0 -> L2 -> H9 / K8 / G1 / G2 = SGPIO3..0 | yes |
| 13 | U1 5-4 -> P3.16 | CAM_ARESET_N -> J5 + K4 | yes |
| 14 / 15 / 16 | U1 6-3 / 7-2 / 8-1 -> P3.5 / 3 / 1 | CAM_FRAME / RW / PCLK -> J4+J7+K7 / H8+J9+K10 / R5 -> J8 | yes |
| 17 | R1 51R -> P3.8 | CAM_MCLK <- R4 100R <- CLK0 (K3) | yes |
| 18, 20 | alone (hidden under the die) | GND | item 1 |

Numbering not mirrored: a reversal (n -> 24 - n) would put GND (1) on C's open land 23, VCC 19 on C's DATA7 land 5 and
DATA0..7 on C's control / clock lands; the data bits reach SGPIO0..7 in C's order, so no offset either.

## Mating map P3 <-> D's J3
P3 odd pin n <-> J3 pin 24 - n; P3 even pin n <-> J3 pin 26 - n (= the table: P1 column -> J1 column, every row).
Evidence: GND P3.2 / 7 / 24 <-> J3.24 / 17 / 2 (exactly D's three GND pins); P3.22 (R2's bus) <-> J3.4 (D's +2V8);
TH1 (P3.18) <-> J3.8 (D9 + R9 + C3 = C's SHUTTER_B, which is C's TH1); TH2 (P3.20) <-> J3.6 (D8 + R8 + C3 = C's
SHUTTER_A = C's TH2). The 180-degree alternative (P3 odd n <-> J3 n + 1, even n <-> J3 n - 1) would put GND P3.2 / 7 /
24 on J3.1 / J3.8 / J3.23 (data, shutter, PCLK): impossible. The 17 signal pins then all land on C's balls.

## P3 pin table (the composite vs C)
| P3 | Sensor net (name) | Table (P1) | C name | D J3 pin: net | D ball / function | C counterpart | Match |
|---|---|---|---|---|---|---|---|
| 1 | U1.1 <- U3.16 (PCLK) | PCLK | CAM_PCLK | 23: J3_23 | J8 P1_14 = SGPIO10 | U3.16 -> R5 100R -> J8 | yes (no R5) |
| 2 | GND | GND | GND | 24: GND | - | GND | yes |
| 3 | U1.2 <- U3.15 (RW) | RW | CAM_RW | 21: J3_21 | H8 + J9 + K10 (SGPIO9 / 13) | U3.15 -> same 3 balls | yes |
| 4 | alone (MOSI) | MOSI | - | 22: J3_22 | K1 P1_2 BOOT1 / SSP0_MOSI | K1 open | yes |
| 5 | U1.3 <- U3.14 (FRAME) | FRAME | CAM_FRAME | 19: J3_19 | J4 + J7 + K7 (SGPIO15 / 8) | U3.14 -> same 3 balls | yes |
| 6 | alone (SCLK) | SCLK | - | 20: J3_20 | A8 P3_0 SSP0_SCK + J1 P1_3 | A8, J1 open | yes |
| 7 | GND | GND | GND | 17: GND | - | GND | yes |
| 8 | R1.2 -> R1 51R -> U3.17 (MCLK) | MCLK "Not Used" | (CAM_MCLK) | 18: J3_18 | R4 100R -> K3 CLK0 | U3.17 <- R4 100R <- K3 | yes (+51R) |
| 9 / 11 / 13 / 15 | U2.1 / 2 / 3 / 4 <- U3.12 / 11 / 10 / 9 (DATA0..3) | DATA0..3 | CAM_DATA0..3 | 15 / 13 / 11 / 9: J3_15 / 13 / 11 / 9 | L2 -> G2 / G1 / K8 / H9 = SGPIO0..3 | U3.12..9 -> L2 -> same balls | yes (+U2) |
| 10 | alone (nSS) | nSS (SCT_NSS) | - | 16: J3_16 | A10 P2_13 + J2 P1_4 | A10, J2 open | yes |
| 12 | alone (FPA_EN) | FPA_EN | - | 14: open on D | - | - | yes |
| 14 | alone (MISO) | MISO | - | 12: J3_12 | R2 100R -> K2 P1_1 BOOT0 / SSP0_MISO | K2 open | yes |
| 16 | U1.4 <- U3.13 (ARESET_N) | ARESET_N | CAM_ARESET_N | 10: J3_10 | J5 + K4 (GPIOs) | U3.13 -> J5 + K4 | yes |
| 17 / 19 / 21 / 23 | L3.5 / 6 / 7 / 8 <- U3.8 / 7 / 6 / 5 (DATA4..7) | DATA4..7 | CAM_DATA4..7 | 7 / 5 / 3 / 1: J3_7 / 5 / 3 / 1 | L5 -> G10 / G7 / F5 / G9 = SGPIO4..7 | U3.8..5 -> L5 -> same balls | yes (+L3) |
| 18 | TH1 (SHUTTER_B) | FLAG- | SHUTTER_B | 8: J3_8 | D9 P2_4 + R9 -> D10 P2_5, C3 | TH1 -> D9 + R9, C11 | yes |
| 20 | TH2 (SHUTTER_A) | FLAG+ | SHUTTER_A | 6: J3_6 | D8 P2_3 + R8 -> H10 P1_17, C3 | TH2 -> D8 + R8, C11 | yes |
| 22 | R2 bus (+2V8) | VIN (VIN_A) | +2V8 | 4: +2V8 | D's LP5907 OUT | R2 bus = +2V8 | yes |
| 24 / MP | GND | GND / 0 (shell) | GND | 2: GND | - | GND | yes |

## The user's numbers (joins that exist only by a number)
| No. | Vias (position) | Join it makes | Supported by the composite? |
|---|---|---|---|
| 1 | V002 (300.6, 194.8), V003 (333.4, 196.1), V058 (521.9, 497.7) | none new: all three already in the sensor-side GND pour | yes (redundant, GND) |
| 2 | V001 (297.0, 50.3), V049 (535.2, 459.8) | R2's bus + P3.22 | yes: D's J3.4 = +2V8 = C's R2 bus |
| 3 | TH2.1 (403.1, 117.4), V047 (534.0, 440.3) | TH2 + P3.20 | yes: J3.6 -> D8 = C's TH2 net (same coil polarity as C) |
| 4 | TH1.1 (88.1, 78.2), V042 (536.4, 419.8) | TH1 + P3.18 | yes: J3.8 -> D9 = C's TH1 net |
| 5..11 | V059/V048, V050/V041, V043/V037, V036/V035, V031/V030, V028/V029, V023/V024 | U2.4..1 / U1.3..1 + P3.15 / 13 / 11 / 9 / 5 / 3 / 1 | yes, each bit and control line on C's ball (a swap of any two would show) |

No number is contradicted; no via that needs an inner join lacks one (every outer set "via + one pad" is numbered).
No crops of B.Numbers needed (no number goes to the user).

## X-ray (xs27, blind to the numbers) vs the numbered groups
- **Plane p01 = the GND plane**: V002, V003, V058 (number 1) and the unnumbered GND vias (21-grid, V054-V057) joined:
  **agree**. Cleared in p01: the west column V023, V028, V031, V036, V043, V050, V059 (exactly numbers 11..5's U1 / U2
  ends) and TH1, TH2: **agree** (signals passing the plane).
- **x01 from TH1** (~9 mil, east along y ~77, then down-right under R2, lost at ~(373, 157)): **agrees** with number 4's
  TH1 end; the far end (V042) not seen. **x02 from V001** (~17 mil, a supply-width strip, east to x ~410, then 45 deg to
  ~(574, 213)): **agrees** with number 2's V001 end; the far end (V049) not seen. Both strips sit in the GND plane's layer.
- **Not comparable**: the east column V024 ... V048, the middle column V042 / V047 / V049 (blind area n03); TH2's path
  (none seen); the data jumpers 5..11 between the columns (no inner path seen).

## Questions for the user
1. **U3.18 / U3.20 (die lands 18 and 20, x 396.9 / 415.8, y 272.5)**: the reading leaves them unconnected; on board C
   and on S304_full they are GND, and here their copper runs on under the die (the tapered tails below the lands; land
   1 does the same and is GND). Proposal: GND under the die, as C. Crops
   `work/S304_full_27/views/sc27/q1_lands18_20_fcu.png`, `q1_landrow_fcu.png` (the whole row, F.Cu),
   `q1_lands18_20_xray.png` (XRay, the die hides it).
2. **Names at the connector** (the open "connector net names are priority"): proposed scheme: the die side keeps C's
   CAM_* names; the P3 side of the sensor's own filters takes the table's names (PCLK, RW, FRAME, ARESET_N, DATA0..7,
   MCLK); where one net is both (P3.18 / 20 / 22) C's SHUTTER_B / SHUTTER_A / +2V8 are used, the table's FLAG- / FLAG+ /
   VIN beside them (VIN is +2V8 with D). Your choice per pin at S2 (both columns are in the names file).

## The orchestrator (2026-12-02)
- Accepted. To the S2 page: question 1 (die lands 18 / 20 to GND under the die, as on C; provisional GND) and the names
  per P3 pin (the table's name beside C's). The table's "VIN" on P3.22 is +2V8 with D (VIN 3.3-5 V only with A): for the
  user. The names file `work/sensors/n4/S304_full_27_names.yaml` (38 names) is the source for nets.yaml.
