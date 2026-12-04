# Part fields: one convention for the nine boards (agent nc, 2026-12-04)

The user (method answer 7a): "we need to unify pcbs conventions etc, e.g. we need to write part numbers into same
field across pcbs." Surveyed: all 410 part entries of the nine boards (`<B>/decisions/parts*` via
`tools/decisions.py`), their notes (part numbers, ratings, value sources), the user's lists `parts A.txt`,
`parts C.txt`, `parts D.txt`, the user's answers in `SENSORS.md` / the board READMEs, and `datasheets/INDEX.md`.

Written (no decision file changed):
- `schematic/rename/<B>_parts.yaml` for all nine boards: one line per part, only the keys that change;
  `mpn: null` = remove the key. B / C / D also carry the question Q1 option b as commented lines.
- No `<B>_refs.yaml`: no ref change is proposed (section 4).
- Scratch (git-ignored): `work/schematic/nc/nc_make.py` (the decision table, part by part; it writes the nine files),
  `nc_check.py` (YAML loads, every ref exists, no value keeps a rating, one value / description per MPN
  family-wide, every mpn has a manufacturer: 0 problems).

## 1. The convention

The schematic shows **Value**; the BOM uses **MPN**. Five fields on every part:

| Field | Rule | Examples |
|---|---|---|
| `value` | the electrical value, one style family-wide (decimal point + unit, see the list below); ICs / transistors: the maker's generic part name without package, grade or packing codes; connectors: the maker's part name without a packing suffix | `100nF` `4.7uF` `18pF` `237k` `2.2k` `10R` `0R` `2.2uH` `120R@100MHz` `24MHz`; `LPC4330` `LP5907-2.8` `TPS62590` `W25Q32JV` `FSUSB42` `74AHC1G32`; `DF40C(2.0)-24DS-0.4V` `59453-051110ECHLF` |
| `mpn` | the order code as a SOURCE gives it: the user's lists / notes (as written), the user's answers, a part decided in an earlier step (A's C2 / C14 / R3 "use common", the sensor LDO by its marking). Never built by us; a marking or a bare type is not an mpn (Q2) | `LPC4330FET100,551` `TPS62590DRV` `GRM155R61C105KA12D` `DF40C-24DP-0.4V(51)` |
| `manufacturer` | with every mpn; also where the marking itself names the maker and only the order code is open (B's U5 Spansion, the half boards' U3 Macronix): a small extension of the brief's rule, because the maker is certain there | `Texas Instruments` `NXP` `Murata` `TDK` `Hirose` |
| `datasheet` | the maker's own URL from `datasheets/INDEX.md`; empty where INDEX has none, or only a distributor's copy (Q4) | TI, NXP, Winbond, ST, Murata, Amphenol, Hirose, Taiyo Yuden, TDK, onsemi, Infineon, Macronix |
| `description` | plain text: kind, value, ratings, package. Ratings only where a source gives them (the user's lists for A, C, D; the maker's data for a known mpn); B and the sensor boards have values only | `Capacitor 100 nF 16 V X7R 10% 0402`, `Resistor 237k 1% 1/16 W 0402`, `Resistor array 4 x 10k, 0804 (2.0 x 1.0 mm, 0.5 mm pitch)`, `Image-sensor die, 18 wire-bond lands, part unknown; pin functions from the wiring` |
| `dnp` | unchanged as decided (C C18, S206_full J1, S206_half R1, S304_half R1) | |

Value style in detail:
- Capacitors: a number 1-999 with p / n / u + F: `18pF` `22pF` `1nF` `10nF` `100nF` `1uF` `2.2uF` `4.7uF` `22uF`.
- Resistors: `R` below 1k, `k` from 1k: `0R` `10R` `51R` `100R` `2.2k` `5.1k` `12k` `22k` `100k` `237k` `665k`.
- 4-resistor arrays: the element value (`10k`, `10R`, `100R`, `0R`); "4 x" and the package go to the description.
- Inductors `2.2uH`; ferrite beads and bead arrays: impedance at frequency, `120R@100MHz`, `100R@100MHz`, `600R@100MHz`.
- Crystal `24MHz` (the 6 pF load goes to the description).
- Things with no part (pads, lands, holes) keep their kind word, already one per kind family-wide: `MountingHole`,
  `Fiducial`, `TP`, `TH`, `contact land`, `5-way solder lands`; the debug pad field is `JTAG/USB pads` on A-D.
- Unknown parts: the dies take the family symbol's name (`Sensor_Die_18L`, `Sensor_Die_23L`, agent sy3's symbols);
  the unknown 0804 filter arrays `FilterArray_4L`; the half boards' oscillator `?MHz` (the frequency is the unknown
  value); a DNP part whose value is unknown `DNP`.
- Ratings in descriptions: dielectric `C0G` (the lists write NPO / NP0), power as a fraction (`1/10 W` for the
  lists' 0.1 W), `0.066 W` as the lists give it (not 1/16 W).

## 2. Changes per board

Every part gets a description (none has one today), so every part has a line.

Counts after the user's answers (section 9: Q1b adds 8 MPNs on B / C / D, 12b adds the distributor links):

| Board | Parts | Value changed | mpn added | mpn fixed | mpn removed (Q2) | manufacturer | datasheet |
|---|---|---|---|---|---|---|---|
| A | 49 | 32 | 14 | - | - | 19 | 15 |
| B | 92 | 48 | 3 (C7, C14, R3) | - | 2 (U5, Q1) | 17 | 14 |
| C | 80 | 48 | 3 (C2, C14, R3) | - | - | 19 | 15 |
| D | 54 | 42 | 2 (C2, C14) | 1 (FB3) | - | 20 | 10 |
| S206_full | 20 | 14 | - | - | - | 2 | 2 |
| S206_half | 29 | 21 | 1 (U4) | - | 1 (U3) | 4 | 3 |
| S304_full | 40 | 14 | - | - | - | 2 | 2 |
| S304_half | 28 | 18 | 1 (U4) | - | 1 (U3) | 4 | 3 |
| S304_full_27 | 18 | 12 | - | - | - | 1 | 1 |

A gains its 14 missing MPNs (it wrote them into Value); D is already closest to the convention.

## 3. Value strings that carry ratings or part numbers today

Ratings move to `description`, part numbers to `mpn`; the value keeps only the value.

| Today's value (boards: refs) | New value |
|---|---|
| `0.1uF 16V 10% X7R` (C: C11-C13, C22, C25, C27; D: C3-C5, C8, C12, C19, C22, C24-C27), `0.1uF 16V X7R 10%` (A C8), `CAP CER 0.1UF 16V 10% X7R` (C: C8, C19, C24, C26) | `100nF` |
| `CAP CER 4.7UF 6.3V 20% X5R` (C C1, C6), `4.7uF 6.3V 20% X5R` (D C1, C6, C13) | `4.7uF` |
| `2.2uF 10V X5R 10% 0402` (A C2), `1uF 16V X5R 10% 0402` (A C14) | `2.2uF`, `1uF` |
| `CAP CER 10000PF 16V 10% X7R` (C C9), `10000pF 16V 10% X7R` (D C9) | `10nF` |
| `CAP CER 1000PF 25V 5% NPO` (C C10), `1000pF 25V 5% NP0` (C C15-C17, D C10) | `1nF` |
| `18pF 50V C0G 5%` (A C20, C21), `CAP CER 18PF 50V 5% NPO` (C C20, C21), `18pF 50V 5% NP0` (D C20, C21) | `18pF` |
| `22pF 50V C0G 5%` (A C23), `CAP CER 22PF 50V 5% NPO` (C C23), `22pF 50V 5% NPO` (D C23) | `22pF` |
| `237k 1% 1/16W` (A R1, R24), `RES 237K OHM 1/16W 1%` (C R24), `237k 1/16W 1%` (D R1, R24) | `237k` |
| `RES 665K OHM .066W 1%` (C R19), `665k 0.066W 1%` (D R19) | `665k` |
| `100R 1/10W 5%` (C R4, R5, R8, R9; D R2, R4, R8, R9), `10R 1/10W 5%` (C R25, D R25), `12k 0.1W 1%` (C R22, D R22) | `100R`, `10R`, `12k` |
| `0R jumper` (A R26), `0R jumper 0.066W` (C R26), `0R 0.066W jumper` (D R26) | `0R` |
| `2.2k 1/10W 5%` (D R6, R7), `5.1k 1/10W 5%` (D R5) | `2.2k`, `5.1k` |
| `4x10k 5% isolated array 1.4 x 0.6 mm` (A R3), `RES ARRAY 10K OHM 4 RES` (C R3) | `10k` |
| `2.2uH 30mA 5%` (C L27), `600R @100MHz 300mA ferrite` (C L6) | `2.2uH`, `600R@100MHz` |
| `2.2uH MLF1005G2R2JT000` (A L27), `2.2uH MLZ2012M2R2HT000` (A L8), `600R CIM05U601NC` (A L6, L7), `24MHz XRCGB24M000F0L00R0` (A X1), `BK20104M121-T` (A L2, L5) | `2.2uH`, `600R@100MHz`, `24MHz`, `120R@100MHz` (+ mpn on A) |
| `LP5907SNX-2.8/NOPB` (A, B, C U1; four sensor boards U2), `LPC4330FET100` (A-D U2), `TPS62590DRV` (A, B, C U4), `W25Q32JVZPIQ` (A, C U5), `FSUSB42UMX` (D U7), `74AHC1G32GW` (half boards U4) | `LP5907-2.8`, `LPC4330`, `TPS62590`, `W25Q32JV`, `FSUSB42`, `74AHC1G32` |
| `MPZ1608Y101BTA00` (B, C L1, L4), `MLZ2012M2R2HT000` (B, C L8), `CIM05U601NC` (B L6, L7), `XRCGB24M000F0L00R0` (B X1), `Spansion FL032PIF` (B U5) | `100R@100MHz`, `2.2uH`, `600R@100MHz`, `24MHz`, `S25FL032P` |
| `DF40C-24DP-0.4V(51)` (P3 on all five sensor boards), `DF40C 24 pos 0.4 mm` (D J3) | `DF40C-24DP-0.4V`, `DF40C(2.0)-24DS-0.4V` |

## 4. Refs: no change proposed

Refs printed on the originals stay; for the refs we named, I looked for "same role, different ref only because of
how we named it". None is left that is worth its cost:

| Candidate | Why it stays |
|---|---|
| The die is U5 on the half boards, U3 elsewhere | the half boards print U3 on their flash |
| The sensor LDO is U2 (U1 on A-D) | printed on the sensor boards; S206_full follows S304_full's print |
| The die's land-4 test land: TP1 on the half boards, TP5 on C | TP1 is printed on S206_half (clear) and S304_half (read from a smeared print, drawn as printed): not ours |
| S304_full_27's holes start at H3 (H1 / H2 became TH1 / TH2) | numbering only, no cross-board role; renaming touches ~90 mentions in 18 files (DRC rule conditions and ids, fab notes, joins / zones notes) with a chained map H5 -> H3 -> H1: cost without gain |
| B's contact lands J3-J5, J7-J9 (J3 = the DF40 receptacle on A / D) | refs must be unique per board only; B has no board-to-board connector and is in no pair schematic (pairs prefix refs anyway) |
| B's LDO output cap is C7 (C2 on A, C, D) | the user's own note on B ("C7 2u2"); C also has a C7 on +2V8 |
| The half boards' X1 (sensor oscillator) / C11 vs A-D's X1 crystal / C's C11 | no same-role counterpart; pair schematics prefix refs |
| S304_full's TP1-TP18 vs C's TPs | different nets, no shared role |
| D's FB1-FB5 and U3 (ECMF) vs A-C's L refs | printed on D |

## 5. The same part written differently (the one form)

| Part | Strings today | One form (value / mpn) |
|---|---|---|
| TI LP5907 LDO | value `LP5907SNX-2.8/NOPB` (7 boards), `LP5907-2.8` (D); A has no mpn | `LP5907-2.8` / `LP5907SNX-2.8/NOPB` |
| NXP LPC4330 | value `LPC4330FET100`; A has no mpn | `LPC4330` / `LPC4330FET100,551` |
| TI TPS62590 | `TPS62590DRV` (A, B, C), `TPS62590` (D); A no mpn | `TPS62590` / `TPS62590DRV` |
| Winbond W25Q32JV | `W25Q32JVZPIQ` (A, C), `W25Q32JV` (D); A no mpn | `W25Q32JV` / `W25Q32JVZPIQ` |
| Murata crystal | `24MHz XRCGB24M000F0L00R0` (A, no mpn), `XRCGB24M000F0L00R0` (B), `24MHz 6pF` (C, D) | `24MHz` / `XRCGB24M000F0L00R0` |
| ST ECMF02-4CMX8, Amphenol J2 | same value; A has no mpn | mpn added on A |
| Taiyo Yuden BK20104M121-T | `BK20104M121-T` (A, no mpn), `120R@100MHz 4-line bead array 0804` (C), `120R@100MHz 4-line ferrite array` (D) | `120R@100MHz` / `BK20104M121-T` |
| 600 R beads | `600R CIM05U601NC` (A, no mpn), `CIM05U601NC` (B), `600R @100MHz 300mA ferrite` (C L6), `600R ferrite` (C L7), `600R@100MHz` (D); D FB3 mpn `TDK MMZ1005Y601CT000` | `600R@100MHz`; FB3 mpn `MMZ1005Y601CT000` |
| 0603 beads | `120R@100MHz 0603 bead` (A), `MPZ1608Y101BTA00` (B, C) | `120R@100MHz` (A's TDK S121) / `100R@100MHz` (B, C's TDK Y101): two parts, as the lists say |
| 2.2 uH inductors | `2.2uH MLZ2012M2R2HT000` (A, no mpn), `MLZ2012M2R2HT000` (B, C), `2.2uH MLF1005G2R2JT000` (A), `2.2uH` (B), `2.2uH 30mA 5%` (C) | `2.2uH` + mpn |
| Hirose DF40 | `DF40C(2.0)-24DS-0.4V` (A, no mpn), `DF40C 24 pos 0.4 mm` (D); `DF40C-24DP-0.4V(51)` as value on the sensor boards | `DF40C(2.0)-24DS-0.4V` / same; `DF40C-24DP-0.4V` / `DF40C-24DP-0.4V(51)` |
| Nexperia 74AHC1G32GW | value only (half boards) | `74AHC1G32` / `74AHC1G32GW` |
| Macronix MX25L3233F | `MX25L3233F (blank top)` (S206_half), `MX25L3233F` (S304_half), mpn `MX25L3233F` | `MX25L3233F`, no mpn (Q2) |
| Debug pad field J1 | `JTAG/USB pads` (A), `PADS 2x5 1.27mm` (B, C), `2x5 pads 1.27 mm (unlisted)` (D) | `JTAG/USB pads` |
| Sensor dies | `image sensor (unknown)` (6), `image sensor die (unknown)` (S304_full_27) | `Sensor_Die_18L` (B, S206_full, S206_half) / `Sensor_Die_23L` (C, three 304 boards) |
| Unknown filter arrays | `filter array 0804 8P` (S304_full), `filter array` (S304_half), `4-line filter array 0804` (S304_full_27) | `FilterArray_4L` |
| 4-resistor arrays | `4x10k 5% isolated array 1.4 x 0.6 mm` (A), `10R x4`, `10k` (B), `0R x4 array`, `RES ARRAY 10K OHM 4 RES` (C), `4x10k array` (D), `10r`, `10R`, `100r` (sensor boards) | `10k` / `10R` / `0R` / `100R` |
| 100 nF | `0.1uF` (A), `100n` (B, sensor boards), `CAP CER 0.1UF 16V 10% X7R`, `0.1uF 16V 10% X7R` (C, D) | `100nF` |
| 4.7 / 2.2 / 1 uF | `4.7uF`, `4u7`, `CAP CER 4.7UF ...`; `2.2uF`, `2u2`; `1uF`, `1u` | `4.7uF`, `2.2uF`, `1uF` |
| 10 n / 1 n / 18 p / 22 p | `10nF`, `10n`, `10000pF ...`; `1nF`, `1n`, `1000pF ...`; `18PF`, `18pF ...`; `22PF`, `22pF ...` | `10nF`, `1nF`, `18pF`, `22pF` |
| Resistors | `237K` / `665K` / `100r` / `10r` / `0r` (B), `2k2` (B, C), `RES 237K OHM ...` (C), with ratings (C, D) | `237k`, `665k`, `100R`, `10R`, `0R`, `2.2k` |
| Others | `unknown (under the potting)` (S206_half R1, DNP), `12-contact 0.5 mm FPC lands (not fitted)` (S206_full J1, DNP), `oscillator 2.5 x 2.0 mm, 4 pads (to be supplied: frequency not read)` (half boards X1) | `DNP`, `FPC 12P 0.5mm`, `?MHz` |

Real differences kept (not spelling): A's L1 / L4 are TDK MPZ1608S121ATAH0 (120 R), B's / C's MPZ1608Y101BTA00
(100 R); C's L7 is TDK MMZ1005S601CT000 where C's L6 and A / B use CIM05U601NC; D's L8 is Murata LQM21PN2R2NGCD where
A-C use TDK MLZ2012M2R2HT000; D's R3 is an 0804 array (0.5 mm pitch), A-C's R3 the 0.4 mm-pitch class.

## 6. Parts with no mpn (unknown or not identified)

| What | Boards: refs | Known |
|---|---|---|
| 18-land image-sensor die | B U3, S206_full U3, S206_half U5 | pins from the wiring only |
| 23-land image-sensor die | C U3, S304_full U3, S304_half U5, S304_full_27 U3 | the user's pin list (6.0 x 5.0 mm) |
| 4-line filter arrays 0804 | S304_full L1-L3, S304_half L1-L3, S304_full_27 U1, U2, L3 | role of BK20104M121-T; part not readable |
| Oscillator 2.5 x 2.0 mm | S206_half X1, S304_half X1 | frequency and part unknown ("to be supplied") |
| SPI flash, order code open | B U5 (S25FL032P, marking FL032PIF, USON 5 x 6), S304_half U3 (MX25L3233F marking), S206_half U3 (blank top, S304_half's part) | type and maker; packing digit / G-Q letter open |
| PNP transistor | B Q1 | the user's note "MMBT3906"; SOT-523 land (an MMBT3906T); maker unknown |
| DNP, value unknown | C C18 (list: N/A), S206_half R1, S304_half R1; S206_full J1 (12-contact FPC, connector unknown) | lands only |
| Capacitors / resistors / arrays | 88 with ratings from the user's lists (A, C, D), 114 with a value only (B, the sensor boards, and C's / D's 2u2, 1u, 22u, 100k, 2k2, arrays); only A's C2, C14, R3 have an mpn | see Q1 (after answer 9b: 194 without mpn, 106 of them value only) |

Datasheet left empty: Apple MFI337S3959 / MFI343S00176 (the user's screenshots / list, no URL), Hirose CX60-24S-UNIT
(the user's own download), and parts with no saved datasheet (TDK MPZ1608S121ATAH0, MMZ1005*, Murata LQM21PN2R2NGCD, the GRM capacitors,
74AHC1G32GW, MMBT3906).

## 7. Questions for the user

**Q1. Part numbers for the passives.** 202 capacitors / resistors / arrays have no mpn (88 with ratings from your
lists, 114 with a value only). A's C2, C14 and R3 carry common parts you chose on 2026-11-22 ("use common").
- a. Leave them without mpn (BOM by value + description); only A keeps its three.
- b. As a, plus A's three on the same role and package on B, C, D: 2.2 uF on +2V8 (B C7, C C2, D C2) =
  GRM155R61A225KE95D, 1 uF on VIN_LDO (B C14, C C14, D C14) = GRM155R61C105KA12D, the 0.4 mm 4 x 10k array (B R3,
  C R3) = EXB-18V103JX: 8 parts (commented `# Q1b:` lines in B / C / D's files, ready to apply).
- c. One common catalogue part for every passive (about 26 value / rating / package lines; common ratings where
  unknown, as you chose for A), on a table for you to approve.
- **Recommendation: b now** (the same part in the same place on sister boards); c later, only if you want an orderable
  BOM.

**Q2. mpn only for complete order codes?** Four entries hold a marking or a bare type today: B U5 `FL032PIF` (the
top marking), B Q1 `MMBT3906` (a type; the SOT-523 part is an MMBT3906T, maker unknown), S206_half / S304_half U3
`MX25L3233F` (no package / grade code).
- a. mpn = full order codes only: these four lose their mpn; Value keeps the type, the description says what is known.
- b. Keep the bare type in mpn when no order code is known.
- c. Write the decoded part of the code: `S25FL032P0XNFI01` (packing digit open), `MX25L3233FZBI-08` (G / Q open).
- **Recommendation: a** (a BOM line with an mpn should be orderable; the type stays visible as the Value).

**Q3. Value style.**
- a. Decimal point + unit: `100nF` `4.7uF` `2.2uF` `1nF` `18pF` `2.2k` `10R` `2.2uH`.
- b. The RKM code of your notes and the sensor value photos: `100n` `4u7` `2u2` `1n` `18p` `2k2` `10R` `2u2`.
- **Recommendation: a** (KiCad's and the datasheets' style; the files are written so).

**Q4. Datasheet links where only a distributor's copy was saved** (MPZ1608Y101BTA00 from LCSC, CIM05U601NC from
Digi-Key, EXB-18V from LCSC).
- a. Leave empty (maker's links only). b. Use the distributor's link from `datasheets/INDEX.md`.
- **Recommendation: a.**

## 8. Notes for applying (wave 2)

- `manufacturer`, `datasheet`, `description` are new part keys (agent tp adds them to `tools/decisions.py` and the
  build). `mpn: null` means: delete the key. All strings are quoted (URLs and `LPC4330FET100,551` hold commas).
- Nothing geometric changes: Value is on the hidden F.Fab text. The BOM / position files change (`fab.py` groups
  by value + mpn + land pattern), so the fab sets are regenerated anyway.
- The schematic must take Value from the parts files: sy3's die symbols default to `image sensor (unknown)`, sy2's
  FSUSB42 to `FSUSB42UMX`.
- Found on the way: D FB3's mpn held the maker (`TDK MMZ1005Y601CT000`; fixed in D's file). The J3 / P3 mpns differ
  in the packing suffix `(51)` (Hirose: 5,000 per reel; `(58)` 1,000) because the sources do (your D / A list without,
  your connector table with): kept as given. Nexperia for 74AHC1G32GW comes from the type number (GW = Nexperia's
  SOT353 code); you named the type, not the maker. The sensor boards' LP5907 mpn comes from the marking "CI" (step 3,
  as B's U1): kept. C's C7 is 22 uF in an 0402 (your list "22u"); B's C7 on the same net is 2u2: values as the sources.

## 9. The user's answers (2026-12-04, SC0a page) and what changed

| # (page) | Question | Answer | Applied in `schematic/rename/<B>_parts.yaml` |
|---|---|---|---|
| 9 | Q1 part numbers for passives | **b** | A's three common parts on the same role and package: 2.2 uF on +2V8 (B C7, C C2, D C2) = GRM155R61A225KE95D (10 V X5R 10%), C14 on B, C, D = GRM155R61C105KA12D (1 uF 16 V X5R 10%), R3 on B, C = EXB-18V103JX (4 x 10k 5%): 8 parts, mpn + manufacturer + the rating in the description |
| 10 | Q2 mpn = full order codes only | **a**, the user's note "search order codes in the internet" | the four bare entries lose their mpn FOR NOW (B U5, B Q1, S206_half U3, S304_half U3); a separate research agent searches the full codes (list below), its results are merged later |
| 11 | Q3 value style | **a** | as written (`100nF`, `4.7uF`, `2.2k`, `10R`) |
| 12 | Q4 distributor datasheet links | **b** | the INDEX links: MPZ1608Y101BTA00 (LCSC; B, C L1 / L4), CIM05U601NC (Digi-Key; A L6 / L7, B L6 / L7, C L6), EXB-18V103JX (LCSC; A R3, and B / C R3 by answer 9) |
| - | One Value for the dies | the generic name | all seven dies: `Sensor_Die_18L` (B U3, S206_full U3, S206_half U5) and `Sensor_Die_23L` (C U3, S304_full U3, S304_half U5, S304_full_27 U3), the family symbols' names: two parts, two values; today's "image sensor (unknown)" / "image sensor die (unknown)" both go |

Check (`work/schematic/nc/nc_check.py`) after the update: 0 problems; 26 distinct MPNs, each with one value /
description / manufacturer / datasheet family-wide. Lines per file (one per part): A 49, B 92, C 80, D 54,
S206_full 20, S206_half 29, S304_full 40, S304_half 28, S304_full_27 18.

### For the order-code research (answer 10: parts with a known type / marking but no full order code)

| # | Board: ref | Known: type, maker | Marking | Package / land | Open part of the code |
|---|---|---|---|---|---|
| 1 | B: U5 | S25FL032P SPI NOR flash 32 Mbit 3 V; Spansion (Cypress, now Infineon; "not recommended for new design") | `FL032PIF` (the user's note on B: FL032P + I industrial + F lead-free) | USON-8 5 x 6 mm, 1.27 mm pitch (UNE008, step 8 m3b) | datasheet table gives S25FL032P0XNFI01 + packing digit (0 tray, 1 tube, 3 reel); confirm the valid code and whether it is still sold |
| 2 | B: Q1 | MMBT3906 PNP 40 V 200 mA (the user's note on B) | part marking not read | SOT-523 (1 B, 2 E, 3 C): the MMBT3906T type | maker unknown: Diodes MMBT3906T (marking 3N, `datasheets/MMBT3906T`) or onsemi / Fairchild MMBT3906T (A06, `datasheets/MMBT3906T-onsemi`); full code with packing (e.g. a -7-F style suffix) |
| 3 | S304_half: U3 | MX25L3233F SPI NOR flash 32 Mbit 3 V; Macronix | `MX25 / L3233F` (S304_half) | 8-USON 4 x 3 mm, 0.8 mm pitch (ZB) | datasheet p.76: MX25L3233FZBI-08G or MX25L3233FZBI-08Q (G / Q open) |
| 4 | S206_half: U3 | as #3 (top blank; the user's G5 answer: S304_half's part) | blank | as #3 | as #3 |

Codes we already hold that lack only a packing / option suffix (optional for the same search):

| # | Board: ref | mpn now (source) | Open |
|---|---|---|---|
| 5 | A, B, C, D: U4 | `TPS62590DRV` (the user's lists / notes) | TI orderables add R or T (reel size) |
| 6 | A, D: J3 | `DF40C(2.0)-24DS-0.4V` (the user's lists) | Hirose packing `(51)` 5,000 per reel or `(58)` 1,000 per reel (P3 carries `(51)` from the user's connector table) |
| 7 | S206_half, S304_half: U4 | `74AHC1G32GW` (the user's G5 answer; marking AG) | Nexperia orderable suffix; maker taken from the GW type code |
| 8 | S206_full, S206_half, S304_full, S304_half: U2 | `LP5907SNX-2.8/NOPB` (step 3: marking "CI", as B's U1) | verify that TI's marking CI is this 2.8 V X2SON part |

Not for this search (no type or marking known): the seven dies, the nine unmarked 0804 filter arrays (S304_full
L1-L3, S304_half L1-L3, S304_full_27 U1, U2, L3), the half boards' X1 oscillator (no readable marking), the DNP parts
(C C18, S206_half R1, S304_half R1, S206_full J1), and the 194 capacitors / resistors / arrays without an mpn
(answer 9 = b, not c).
