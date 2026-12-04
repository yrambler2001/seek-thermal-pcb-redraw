# Inventory of the nine boards for the schematic (agent si, 2026-12-04)

Research for the schematic METHOD page; nothing drawn. Sources: every board's `decisions/parts*`, `nets.yaml`,
`labels/`, footprints; `SENSORS.md`; the sense-check reports (`<board>/reviews/step4c_sense_*.md`,
`A/reviews/step4_netlist_sense_check.md`); `datasheets/INDEX.md`; the user's part lists (`parts A.txt`, `parts C.txt`,
`parts D.txt` in the uploads folder); KiCad 10's stock symbols (`share/kicad/symbols/*.kicad_sym`, 224 libraries).
Probe scripts (read-only, git-ignored): `work/schematic_probe/si_*.py` (`si_dump.py` loads the decisions with
`tools/decisions.py`; `si_symsearch.py` indexes the KiCad symbols).

Words used here: **pad set** = a land group with no part on it (debug pad fields, contact lands). **Pad number** =
one `REF.NUM` (pads that share a number, like a connector's 2-4 MP tabs, count once). **Composite** = a sensor board
joined to A (or D) through P3 <-> J3.

## 1. Summary per board

| Board | Parts | Real, fitted | DNP | Holes | Fiducials | Test points | TH (shutter) | Pad sets | Nets | 1-pad nets | Pad numbers | In a net | No net |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 49 | 46 | 0 | 1 | 0 | 1 | 0 | 1 (J1) | 67 | 0 | 268 | 246 | 22 |
| B | 92 | 56 | 0 | 13 | 6 | 7 | 2 | 8 (J1, J3-J9) | 53 | 0 | 320 | 256 | 64 |
| C | 80 | 57 | 1 (C18) | 5 | 6 | 8 | 2 | 1 (J1) | 68 | 0 | 322 | 276 | 46 |
| D | 54 | 53 | 0 | 0 | 0 | 0 | 0 | 1 (J1) | 70 | 0 | 312 | 273 | 39 |
| S206_full | 20 | 14 | 1 (J1 FPC) | 3 | 0 | 0 | 2 | 0 | 32 | 13 | 101 | 93 | 8 |
| S206_half | 29 | 23 | 1 (R1) | 2 | 0 | 1 | 2 | 0 | 35 | 12 | 118 | 112 | 6 |
| S304_full | 40 | 17 | 0 | 3 | 0 | 18 | 2 | 0 | 36 | 1 | 128 | 123 | 5 |
| S304_half | 28 | 22 | 1 (R1) | 2 | 0 | 1 | 2 | 0 | 42 | 0 | 133 | 129 | 4 |
| S304_full_27 | 18 | 13 | 0 | 3 | 0 | 0 | 2 | 0 | 38 | 5 | 99 | 91 | 8 |

- No ref is used twice on any board. `tools/decisions.py` reports 0 problems on all nine.
- "No net" pads are mostly unused MCU balls: U2 has 19 (A), 34 (B), 25 (C) and 17 (D) balls with no net. The rest
  are X1.2 / X1.4, the J2 / P1 shell or tab pads, D's unused USB-C contacts, and the dies' open lands. Each of these
  needs a no-connect flag.
- 1-pad nets: P3's unused odd row on both 206 boards (`P3_1` ... `P3_23`), `U3_4` (die land 4 to a lone via), and
  S304_full_27's P3.4 / 6 / 10 / 12 / 14 (MOSI, SCLK, nSS, FPA_EN, MISO). They carry names only for the composite.
- In the built PCBs every footprint is a normal smd / through-hole footprint. The one exception is `MW1`, a board-only
  footprint that holds the mask windows (on B, C and the five sensor boards). No footprint links to a symbol yet:
  there are no `(path)` entries.

## 2. Parts that need a real symbol (more than R / C / L / bead / crystal / LED / TP)

| Part (value / MPN) | Boards: ref | Pads on the PCB | Datasheet folder | Pin names known from | KiCad 10 stock symbol | Fits ours? |
|---|---|---|---|---|---|---|
| NXP LPC4330FET100 (TFBGA-100) | A, B, C, D: U2 | 100 | `LPC4330` | datasheet (Table 3) | `MCU_NXP_LPC:LPC433xxET100` (the flash LPC433x, same SOT926-1 package) | **yes**: all 100 ball names equal LPC4330FET100's (checked against A's ball table). Change the value only. No LPC4330 entry by name |
| TI LP5907SNX-2.8 (X2SON-4 + pad) | A, B, C, D: U1; S206_full, S206_half, S304_full, S304_half: U2 | 5 | `LP5907` | datasheet | `Regulator_Linear:LP5907MFX-2.8` is SOT-23-5 (1 IN, 2 GND, 3 EN, 4 NC, 5 OUT) | **no**: the numbers differ (X2SON: 1 OUT, 2 GND, 3 EN, 4 IN, 5 pad). `Regulator_Linear:TPS7A20xxxDQN` (another part) has exactly the X2SON numbering: copy and rename one of the two |
| TI TPS62590DRV (WSON-6 + EP) | A, B, C, D: U4 | 7 | `TPS62590` | datasheet | none (no TPS6259x; the 2 x 2 WSON-6 regulators in the library have other pinouts) | new symbol |
| Winbond W25Q32JVZPIQ (WSON-8 6 x 5) | A, C, D: U5 | 8 (no EP land) | `W25Q32JV` | datasheet | `Memory_Flash:W25Q32JVZP` (9 pins incl. EP 9) or `W25Q32JVSS` (8) | numbers match; ZP has one EP pin more than our 8 lands (use SS or drop pin 9) |
| Spansion S25FL032P (marking "FL032PIF") | B: U5 | 8 | `S25FL032P` | datasheet | none (no S25FL) | the pinout equals W25Q32's: reuse `W25Q32JVSS` with another value |
| Macronix MX25L3233F (USON-8 4 x 3, ZB) | S206_half, S304_half: U3 | 8 | `MX25L3233F` | datasheet | `Memory_Flash:MX25L3233FM2` (SOIC-8, 8 pins) / `MX25L3233FZN` (WSON + EP, 9) | FM2 yes (same numbers; the package is different). S206_half's top is blank: its part number is taken from S304_half |
| Apple MFI337S3959 (USON-8) | B, C: U6 | 8 | `MFI337S3959` (the user's screenshots) | the user's pinout (1 GND, 2 SDA, 3-5 NC, 6 SCL, 7 RST, 8 VCC) | none | new symbol |
| Apple MFI343S00176 (WLCSP-4) | D: U6 | 4 | none (spec in `parts D.txt`) | the user's spec (A1 SCL, B1 SDA, A2 VCC, B2 GND) | none | new symbol |
| onsemi FSUSB42UMX (UQFN-10) | D: U7 | 10 | `FSUSB42` | datasheet | `Interface_USB:FSUSB42MUX` (MSOP-10) | **no**: same function, other numbers (MSOP 1 VCC, 2 SEL, 3 D+ ...; UMLP 1 D+, 2 D-, 3 GND ... 9 VCC, 10 SEL). Copy and renumber. D's nets note says U7's own D+ / D- labels are used crossed on both sides (harmless), so the symbol's pin names will show D+ on a D- net |
| ST ECMF02-4CMX8 (8-pad common-mode filter + ESD) | A, B, C: L3; D: U3 | 8 | `ECMF02-4CMX8` | datasheet (pins named, not numbered; dot = 1) | none (`Power_Protection:ECMF02-2AMX6` and `ECMF04-4HSWM10` are other parts) | new symbol |
| 74AHC1G32GW (SC-70-5 OR gate; the user, G5) | S206_half, S304_half: U4 | 5 | none | standard 1G32 pinout | `74xGxx:74AHC1G32` (1 A, 2 B, 3 GND, 4 Y, 5 VCC) | yes |
| MMBT3906 (SOT-523, PNP) | B: Q1 | 3 | `MMBT3906T`, `MMBT3906T-onsemi` | datasheet | `Transistor_BJT:MMBT3906` (SOT-23; 1 B, 2 E, 3 C) | yes (same numbers; only the package differs) |
| Taiyo Yuden BK20104M121-T (4-line bead array) | A, C, D: L2, L5 | 8 | `BK20104` | none in the datasheet: convention line k = pads k / 9 - k | none (only the 2-pin `Device:FerriteBead`) | new 8-pin symbol, or 4 units |
| 4-line filter array 0804, part number unknown | S304_full, S304_half: L1-L3; S304_full_27: U1, U2, L3 | 8 | none | wiring only (k / 9 - k) | none | as BK20104 |
| 4-resistor arrays (EXB-18V class / 0804) | A R3; B R2, R3; C R2, R3; D R3; S206_full R2, R3; S206_half R2, R3; S304_full R2; S304_half R2; S304_full_27 R2 | 8 | `EXB18V` (`resistor-array` = Bourns CAY10, other pitch) | datasheet (isolated 1-8, 2-7, 3-6, 4-5) | `Device:R_Pack04` | yes (R1 = 1-8 ... R4 = 4-5) |
| Hirose DF40C(2.0)-24DS-0.4V (receptacle) | A, D: J3 | 24 | `DF40C-24DS` | the user's connector table (`SENSORS.md` lines 98-114); Hirose's drawing has no pin numbers | none (no DF40) | `Connector_Generic:Conn_02x12_Odd_Even` (24): yes |
| Hirose DF40C-24DP-0.4V(51) (plug) | all five sensor boards: P3 | 24 + 4 MP lands (25 numbers) | `DF40-sensor-connector` + catalog in `DF40C-24DS` | the same table | none | `Connector_Generic_MountingPin:Conn_02x12_Odd_Even_MountingPin` (25): yes |
| Hirose CX60-24S-UNIT (USB-C plug) | D: P1 | 28 (A1-A12, B1-B12, S1-S4) | `CX60-24S-UNIT` | drawing | `Connector:USB_C_Plug` (23 pins: no B6 / B7, one SH) | **no**: our land pattern has B6 / B7 and four shell pads (all six have no net). Copy and add them, or make a 28-pin symbol |
| Amphenol 59453-051110ECHLF (5-contact 0.5 mm FPC, ZIF; carries USB) | A, B, C: J2 | 5 + 2 tabs (6 numbers) | `59453-051110ECHLF` | drawing (contact 1) + wiring (VBUS, D-, D+, ID, GND) | none by part number | `Connector_Generic_MountingPin:Conn_01x05_MountingPin`: yes (not `USB_B_Micro`: this is an FPC connector) |
| 2 x 5 debug / USB pad field | A, B, C, D: J1 | 10 | none | wiring: 1 TCK, 2 TMS, 3 TDI, 4 TDO, 5 RESET, 6 / 8 GND, 7 VBUS, 9 D+, 10 D- (not the ARM 10-pin standard) | `Connector_Generic:Conn_02x05_Odd_Even` | yes |
| B's 5-way solder lands | B: J6 | 5 | none | wiring (VBUS, D-, D+, ID, GND) | `Connector_Generic:Conn_01x05` | yes |
| B's single contact lands (all GND) | B: J3, J4, J5, J7, J8, J9 | 1 each | none | - | `Conn_01x01` or `Connector:TestPoint` | yes |
| 12-contact FPC lands, not fitted | S206_full: J1 | 14 (12 + tabs 13, 14) | none | wiring (1 / 12 GND, 2-11 = P3's even row) | `Conn_01x12_MountingPin` has MP, not 13 / 14 | no (use `Conn_01x14`, or a copy) |
| Image-sensor die, 18 lands (part unknown) | B: U3; S206_full: U3; S206_half: U5 | 18 | none | **wiring only** (B: 1 / 13 / 15 GND, 2 / 14 / 16 rails, 7 CAM_CTRL, 8-11 CAM_FRAME / DATA0 / DATA1 / PCLK, 12 MCLK, 17 VBIAS). The 206 boards show 8-11 are SPI (nSS / MISO / MOSI / SCLK), but B's names were kept (S2 answer 2b) | none | new symbol |
| Image-sensor die, 23 lands (part unknown) | C: U3; S304_full: U3; S304_half: U5; S304_full_27: U3 | 23 | none | the user's list in `parts C.txt` (1 GND, 2 VCC, 3 / 4 UNK, 5-12 DATA7-0, 13 ARESET_N, 14 FRAME, 15 RW, 16 PCLK, 17 MCLK, 18 GND, 19 VCC, 20 GND, 21 VCC, 22 / 23 UNK) | none | new symbol |
| Shutter terminals (one plated hole each; the coil is not on the PCB) | B, C and all five sensor boards: TH1, TH2 | 1 each | none | wiring: TH1 = FLAG- / SHUTTER_B, TH2 = FLAG+ / SHUTTER_A | `Connector_Generic:Conn_01x01` each | yes (one symbol per footprint; the coil only as a note) |
| Oscillator 2.5 x 2.0 mm, 4 pads (frequency unknown) | S206_half, S304_half: X1 | 4 | none | wiring: 1 and 4 to CAM_VCC2, 2 GND, 3 CAM_MCLK = the standard XO pinout | `Oscillator:SG-210STF` / `ECS-2520MV-xxx-xx` (2.5 x 2.0, 1 OE, 2 GND, 3 OUT, 4 VDD) | yes |

Also: the crystal XRCGB24M (A-D X1, 4 pads) fits `Device:Crystal_GND24` (pads 2 / 4 have no net). Holes, fiducials
and test points fit `Mechanical:MountingHole_Pad`, `Mechanical:Fiducial` and `Connector:TestPoint`.
**Count:** 11 new or copied-and-changed symbols (TPS62590, the LP5907 X2SON numbering, MFI337, MFI343, FSUSB42 UMLP,
ECMF02-4CMX8, the 8-pad filter / bead array, the 18-land die, the 23-land die, the CX60 plug, the 14-pad FPC).
Everything else is a stock symbol.

## 3. Functional blocks

**Main boards** (nets per block. Every block also uses GND, the one net not counted):

| Block | A | B | C | D | Nets |
|---|---|---|---|---|---|
| Supply: buck (U4 TPS62590, L8, R19 665k, R24 237k, C23, R1 mode), LDO (U1 LP5907 2.8 V), input bead and filter, bulk caps | L1, L27 | L1, L27, TP7-TP9 | L1, L27, TP7-TP9 | FB1, FB3 in place of L1 / L27 | 7 (VIN, VIN_LDO, +2V8, VDD, BUCK_SW / FB / MODE) |
| Processor: U2 LPC4330, X1 + C20 / C21, VDDA / VSSA (R25, R26, C12), reset (C19, R3 pull-ups), decoupling, debug pads J1 | yes | yes | yes | yes | 11 |
| SPI flash on SPIFI (U5) | W25Q32 | FL032P | W25Q32 | W25Q32 | 6 |
| USB0: connector, ECMF02 filter, USB analog supply (L6 / L7 or FB4 / FB5, C13), R22 RREF | J2 FPC, L3, L4 | J2 + J6, L3, L4 | J2, L3, L4 | P1 USB-C, U7 switch, U3 ECMF, R5 CC, FB2, C4 | 10 (D 12) |
| Authentication coprocessor (U6 + 2k2 I2C pull-ups) | - | MFI337, R10 / R11, CP_RST | MFI337, R10 / R11, CP_RST | MFI343, R6 / R7 (no reset) | 3 (D 2) |
| Board-to-board J3 + filters L2 / L5, R2 (BOOT0), R4 (MCLK) | yes | - | - | yes | ~28 |
| Sensor die U3 + R2 rail array + rail caps (+ C: L2 / L5, R4, R5) | - | 18-land die, Q1 / R28 / C28 bias, TP1-TP4 | 23-land die, TP1-TP5 | - | B 11, C 27 |
| Shutter drive: D8 / D9 + R8 / R9 to D10 / H10, cap across | via J3 (C3) | TH1 / TH2 (C11) | TH1 / TH2 (C11) | via J3 (C3) | 4 |
| Mechanical | H1 | H1-H13, FID1-6, contact lands J3-J5, J7-J9 | H1-H5, FID1-6 | - | 0 |

**Sensor boards:**

| Block | S206_full | S206_half | S304_full | S304_half | S304_full_27 | Nets |
|---|---|---|---|---|---|---|
| Connector P3 (24 + MP) | even row only; J1 FPC (DNP) mirrors it | even row only | both rows; SPI pins on GND | both rows | both rows | 13-18 |
| Sensor 2.8 V LDO: U2 LP5907, C3 in, C9 / C8 out, R5 22k EN pull-down (FPA_EN) | yes | yes | yes | yes | **none** (P3.22 = D's +2V8) | 3 (27: 1) |
| Die rails: R2 10R array + 2u2 / 1n per rail (3 rails) | yes | yes | yes | 1 cap per rail + 1n on the bus | yes | 3 |
| Die + series parts | R3 100r on lands 8-11 | R3 100r | L1 (control), L2 / L3 (data), R1 51R | L1-L3, (R1 DNP) | U1 (control), U2 / L3 (data), R1 51R | 5-14 |
| Local SPI flash + OR gate + MCLK oscillator (U3, U4, R6, R7, C9 / C10 / C13, X1, C11) | - | yes | - | yes | - | 2 + MCLK |
| Shutter TH1 / TH2 -> P3.18 / P3.20 | yes | yes | yes (+TP2 / TP17) | yes | yes | 2 |
| Test points | - | TP1 (land 4) | TP1-TP18 (every used P3 signal) | TP1 (land 4) | - | - |
| Mechanical | H1-H3 | H1, H2 | H1-H3 | H1, H2 | H3-H5 | 0 |

**Same circuit on several boards:**
- **Processor + supply + flash + debug: A, B, C, D.** The same balls are on the same nets: SPIFI, XTAL, TDI / TDO
  and P1_17 are identical pad for pad on all four. Elsewhere the only differences are pad 1 / 2 swaps on 2-pin parts,
  the R3 array used mirrored (A / D pins 1-4, B / C pins 5-8), and a few real ones: B's BUCK_MODE is on K7 (the others
  H6); CP_RST is on G1 (B) or G4 (C); D ties F6 / F8 to VDD where A ties them to GND; D uses FB1-FB5 where A-C use
  L1 / L4 / L27 / L6 / L7.
- **J3 on A and D:** the same on 22 of 24 pins (the same MCU balls through the same filters). J3.4 differs: A has
  VIN_LDO, D has +2V8. J3.14 differs too: A has E8 (FPA_EN), D leaves it open. This matches S304_full_27 having no LDO.
- **USB:** A, B and C are the same (FPC J2 + ECMF L3; B adds J6). D is its own circuit (USB-C, switch, CC resistor).
- **Auth coprocessor:** the same on B and C. D has another part with no reset line.
- **18-land die block:** B, S206_full, S206_half. The die numbering and functions are the same land for land
  (sc206).
- **23-land die block:** C, S304_full, S304_half, S304_full_27. The numbering is the same as C's U3 on all three
  (sc304, sc27).
- **Sensor LDO block:** the same on S206_full, S206_half, S304_full and S304_half.
- **Flash / OR gate / oscillator:** the same on S206_half and S304_half.

## 4. The split relation

**Known result** (`SENSORS.md` lines 353-358, G2 results): every sensor board + A (S304_full_27 + D) **matches B / C
net by net**, with no reading or numbering slip. Mating map: P3 even n <-> J3 26 - n, odd n <-> J3 24 - n (the user's
table). The S2 answers (lines 377-396) set the names: 1a puts the table's names on every P3 net; 2b keeps B's names
on the 206 dies' lands 8-11; 3a ties hidden die lands to GND (inferred); 6a swaps TH1 / TH2 on four boards so that
TH1 = FLAG- as on B / C.

**Known deviations.** The composite works, but its parts or nets differ from the complete board:

| Pair | Known deviations (source) |
|---|---|
| S206_full / S206_half + A vs B | The sensor's own LDO (U2) is enabled by FPA_EN (A's E8) with a 22k pull-down; B has one LDO, always on. R3 100r sits in series on die lands 8-11, plus A's R2 (MISO) and R4 (MCLK); B has no series parts. ARESET reaches J5 + K4 (B: F5 + K4) and nSS reaches A10 + J2 (B: + J4). There is no land-17 bias (B's Q1 / R28 / C28) and no B U6 / CP_RST. P3's odd row is open; S206_full's P3.7 is open. B's test land sits on land 3, the sensor boards' on land 4. S206_half also has a flash on the die's SPI, the U4 CS gate, R6 / R7, its own MCLK oscillator X1 (R1 not fitted) and land 15 tied to GND (inferred). (sc206 "Odd" 1-8, "P3 pins" (a)-(e)) |
| S304_full / S304_half + A vs C | The sensor's own LDO as above. Two filters in series on every data bit; L1 on PCLK / RW / FRAME / ARESET_N (C: only R5 100R on PCLK). MCLK passes R1 51R + A's R4. R2 is 10R (C: 0R). **S304_full ties P3.4 / 6 / 10 / 14 to GND** (A's K1, A8 / J1, A10 / J2 and K2 held low; C leaves them open; the user's 7a: as read). S304_half puts its flash on those SPI pins and clocks the die from X1 (R1 DNP). (sc304 "Wrong / odd" 1-6, "Sister") |
| S304_full_27 + D vs C | Filters in series (U1, U2, L3 + D's L2 / L5). R1 51R + D's R4 on MCLK; PCLK has no series resistor (C: R5). R2 is 10R. Die lands 18 / 20 are tied to GND (inferred, 3a). P3.22 is the table's "VIN" but carries D's +2V8 (no LDO on this board). P3.4 / 6 / 10 / 12 / 14 are open, which equals C. (sc27 "Wrong / odd" 1-9) |

**Spot-check (2 nets per pair, from nets.yaml; `work/schematic_probe/si_split.py`).** All agree with the reports:

| Pair | Sensor pad -> composite (through series parts) | Complete board | Same? |
|---|---|---|---|
| S206_full + A vs B | TH2 -> P3.20 -> J3.6 -> U2.D8, R8 -> U2.H10 (cap A C3) | SHUTTER_A: TH2, U2.D8, R8 -> H10 (cap C11) | yes |
| | U3.12 -> P3.8 -> J3.18 -> A's R4 -> U2.K3 | CAM_MCLK: U3.12 - U2.K3 | yes (+R4) |
| S206_half + A vs B | U5.9 -> R3 -> P3.14 -> J3.12 -> A's R2 -> U2.K2 (+ flash U3.2) | CAM_DATA0: U3.9 - U2.K2 | yes (+R3, R2, flash) |
| | U2.4 + C3 -> P3.22 -> J3.4 = A's VIN_LDO (U1.3 / U1.4, C14, L27) | VIN_LDO: U1.3 / U1.4, C14, L27 | yes (+sensor LDO) |
| S304_full + A vs C | U3.12 -> L2 -> P3.9 -> J3.15 -> A's L2 -> U2.G2 | CAM_DATA0: U3.12 -> L2 -> U2.G2 | yes (+1 filter) |
| | U3.15 -> L1 -> P3.3 -> J3.21 -> U2.H8 / J9 / K10 | CAM_RW: U3.15 - H8 / J9 / K10 | yes (+L1) |
| S304_half + A vs C | U5.13 (+R7 22k down, U4.1) -> L1 -> P3.16 -> J3.10 -> U2.J5 / K4 | CAM_ARESET_N: U3.13 - J5 / K4 | yes (+L1, R7, U4) |
| | P3.4 (MOSI, flash U3.5) -> J3.22 -> U2.K1 | K1 has no net | known deviation (flash) |
| S304_full_27 + D vs C | P3.22 -> J3.4 = D's +2V8 -> R2.1-4 (the rail bus) | +2V8 on R2.1-4 | yes |
| | TH1 -> P3.18 -> J3.8 -> U2.D9, R9 -> U2.D10 (cap D C3) | SHUTTER_B: TH1, D9, R9 -> D10 (cap C11) | yes |

## 5. Parts with unknown values or part numbers

| Board | Unknown part / value, or a land type only | Value but no part number |
|---|---|---|
| A | J1 (pad field, no part) | MPNs are written in **Value** (no `mpn` field) on U1, U2, U4, U5, X1, L2, L3, L5, J2, J3. 31 of 35 2-pin passives have a value only |
| B | U3 die ("image sensor (unknown)"); J1 pads; J3-J5, J7-J9 contact lands; J6 solder lands | R2 "10R x4", R3 "10k" arrays. U5 "FL032PIF" is the marking, not an order code. Q1 "MMBT3906": maker / suffix not read. 38 of 44 passives have a value only |
| C | U3 die; C18 DNP (the user's list: "N/A"); J1 pads | R2 "0R x4", R3 10k arrays; 38 of 44 passives have a value only |
| D | J1 (not in the user's list; named by the orchestrator) | R3 array; 34 of 40 passives have a value only |
| S206_full | U3 die; J1 12-contact FPC (DNP, no part) | R2 / R3 arrays; all 9 passives have a value only (no rating) |
| S206_half | U5 die; X1 oscillator (frequency and part unknown, "to be supplied"); R1 DNP, value unknown (under the potting) | U3 flash: the top is blank, the part number comes from S304_half. U4 is the user's 74AHC1G32GW (no mpn field). R2 / R3 arrays; 15 passives have a value only |
| S304_full | U3 die; L1-L3 filter arrays (part number not readable) | R2 array; 10 passives have a value only |
| S304_half | U5 die; X1 oscillator (as S206_half); R1 DNP; L1-L3 filter arrays | R2 array; U4 (as S206_half); 12 passives have a value only |
| S304_full_27 | U3 die; U1, U2, L3 filter arrays | R2 array; 7 passives have a value only |

Holes, fiducials, TPs and TH terminals are left out of this table: they have no value by nature.

## 6. Reference designators: clashes and oddities

**Refs the original does not print (named by us)** (from `labels/`: `hide: true`, or added by the user's choice):

| Board | Named by us |
|---|---|
| A | H1 |
| B | **all 92** (B prints no designator; named by role after C / A; the 71 printed labels are added, not faithful) |
| C | FID1-6, H1-H5, TH1, TH2, TP9 |
| D | J1 (also FB5 is printed "FB5"; the user's list says FB6) |
| S206_full | **all 20** (nothing printed; named by the cross-board rule: S304_full's printed name for the same part, then S206_half's, then B's, then the next free number) |
| S206_half | U5 (die), X1, C11 (under the potting), H1, H2, TH1, TH2 |
| S304_full | U3 (die), TP1-TP18, H1-H3, TH1, TH2 |
| S304_half | U5 (die), X1, C11, R1, H1, H2, TH1, TH2 |
| S304_full_27 | U3 (die), H3-H5, TH1, TH2 |

TH1 / TH2 are ours on every board. On four sensor boards they were swapped to match B / C (S2 6a).

**The same role under different refs:**
- **Die:** U3 on B, C, S206_full, S304_full and S304_full_27, but **U5 on S206_half / S304_half**, because they print
  U3 on their flash. U5 is the flash on A-D.
- **2.8 V LDO:** U1 on A-D, U2 on the sensor boards (U2 is the LPC4330 on A-D).
- **ECMF02-4CMX8:** L3 on A / B / C, U3 on D (printed). **Filter arrays:** L1-L3 on S304_full / S304_half; U1, U2
  and L3 on S304_full_27 (printed).
- **Beads:** L1 / L4 / L27 / L6 / L7 on A-C; FB1 / FB2 / FB3 / FB4 / FB5 on D. **I2C pull-ups:** R10 / R11 (B, C),
  R6 / R7 (D).
- **LP5907 output cap:** C2 on A, C and D; C7 on B (B has no C2).
- **One ref, different parts:** J3 is the DF40 receptacle on A / D but a GND contact land on B. R5 is a 22k EN
  pull-down on the sensor boards but C's 100R on PCLK. R1 is 51R MCLK (304 full boards) or DNP (half boards), but the
  237k / 100k BUCK_MODE resistor on A-D. TP numbers mean different nets on S304_full and C. R28 22k is a bias on B;
  R5 22k on the sensor boards is an EN pull-down.
- **Sensor board -> complete board, same role** (rails: B's VCC16 / 14 / 2, C's VCC21 / 19 / 2):

| Role | B | S206_full | S206_half | C | S304_full | S304_half | S304_full_27 |
|---|---|---|---|---|---|---|---|
| die | U3 | U3 | U5 | U3 | U3 | U5 | U3 |
| rail array | R2 | R2 | R2 | R2 | R2 | R2 | R2 |
| rail 1: 2u2 / 1n | C3 / C15 | C1 / C2 | C1 / C2 | C3 / C15 | C1 / C2 | C1 / - | C1 / C2 |
| rail 2: 2u2 / 1n | C4 / C16 | C4 / C5 | C4 / C5 | C4 / C16 | C4 / C5 | C4 / - | C4 / C5 |
| rail 3 (VCC2): 2u2 / 1n | C5 / C17 | C6 / C7 | C6 / C7 | C5 / C17 | C6 / C7 | C5 / - | C6 / C7 |
| LDO / in cap / out cap | U1 / C14 / C7 | U2 / C3 / C9 | U2 / C3 / C8 | U1 / C14 / C2 | U2 / C3 / C9 | U2 / C3 / C8 | (D's U1) |
| data filters | - | - | - | L2 / L5 | L2 / L3 | L2 / L3 | U2 / L3 |
| test land on land 3 / 4 | TP4 (land 3) | - | TP1 | TP5 | - | TP1 | - |

**Ref clashes in a composite:** sensor + A share 10-16 refs. S206_full + A share C1-C3, C6, C9, H1, J1, R2, R3, U2.
The half boards also share R1, U4, U5, X1, C8, C10, C13. S304_full_27 + D share 10 refs, and U1, U2 and U3 are a
different part on each side (filter / LDO, filter / MCU, die / ECMF). **Gaps:** S304_full_27 has no C3 (a gap in
the original's numbering) and starts its holes at H3 (H1 / H2 became TH1 / TH2).

**Net-name oddities that show on a sheet:** one signal takes three names across the connector (FLAG+ on the sensor,
J3_6 on A / D, SHUTTER_A on B / C). The 206 dies' SPI lands keep B's names CAM_FRAME / DATA0 / DATA1 / PCLK (2b).
P3.22 is named VIN, but it carries +2V8 with D.

## What this means for the schematic method (my view)

1. Draw nine schematics, one per board, with the PCB's refs unchanged. The footprints have no symbol links, so KiCad
   can only re-link them by reference ("re-link footprints by reference" in Update PCB). Every footprint except `MW1`
   then needs a symbol, holes, fiducials, TPs, TH terminals and contact lands included. Otherwise "Update PCB" would
   remove them; the alternative is to mark them board-only.
2. Generate each schematic from the same YAML (parts + nets), with every layout choice decided in a new decisions
   file. Check it with `kicad-cli sch export netlist` against `nets.yaml`, pad by pad; the 1-pad nets and the "no
   net" pads become labels or no-connect flags.
3. Keep one project symbol library: 11 new or edited symbols (section 2); everything else is stock. Notably,
   `LPC433xxET100` is usable unchanged, and LP5907, FSUSB42 and the USB-C plug need a renumbered copy.
4. Draw the processor / supply / flash / debug block once as a template sheet and reuse it on A-D with per-board
   deltas (section 3). Treat the 18-land die block (B + 206) and the 23-land die block (C + 304) the same way.
5. Split variants: put the sensor sheet and A's / D's J3 sheet in one view with the P3 <-> J3 map. The refs clash
   (10-16 per pair), so a composite needs a per-board ref prefix or must stay two separate projects plus a mapping
   table. Section 6 gives the role table (S206_full C1 = B C3, ...).
6. Give unknown parts (dies, filter arrays, oscillators, DNP R1s, pad fields) symbols with land numbers and the
   function read from the wiring. Use value "?" plus a Source field (wiring / the user / datasheet).
7. Normalise the fields: A keeps MPNs in Value, the other boards in `mpn`. Most passives have a value but no rating
   or MPN. Suggested: Value = the electrical value, MPN = mpn (empty where unknown), Source = where it came from.
8. Ask the user one naming question for the sheets: which name a cross-connector net shows (the table's,
   A's J3_n, or B / C's), and whether the 206 SPI lands get SPI names on the schematic.
