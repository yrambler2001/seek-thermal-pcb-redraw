# Order codes for the non-capacitor parts without an mpn (agent oc3, 2026-12-04)

The user's request (2026-12-04): "I would like to have order codes on the schematic for all parts". Scope (brief
SCH1b): every part without an mpn on the nine boards that is not a capacitor (agent oc2) and not in the never-coded
list: the 0402 resistors, the resistor arrays, the S304 boards' 4-line filter arrays, B's Q1, the half boards' X1 and
S206_full's J1. 81 parts; 76 get a code on 18 catalogue lines, 5 stay without one (section 3).

Written: `schematic/rename/catalogue_oc3.yaml` (18 lines: mpn, manufacturer, datasheet, description, status, evidence
with URL + what it says + date, why, refs). No decision file changed. Scratch (git-ignored) `work/schematic/oc3/`:
`oc3_make.py` (the decision table; writes the catalogue), `oc3_check.py` (the file loads; every ref exists, has no
mpn and keeps its value; every scope ref in exactly one line or in the not-coded list; one line per mpn: **0
problems**), `scope.py` / `refs.py` (parts with their pad nets), `fpc_scan.py` (J1 against KiCad's FPC footprints).

Evidence: for every new code the maker's own model page (Panasonic industrial.panasonic.com: series, value,
tolerance, power, size, no discontinued / NRND label, its datasheet link) or datasheet ordering table (Diodes), and
the Digi-Key product page (Product Status), all read 2026-12-04. No files downloaded, no sign-ins. By the user's
correction (2026-12-04) the bead arrays reuse the user's own code without a status search.

## 1. The catalogue

| Line | Code | Maker | Refs | Why |
|---|---|---|---|---|
| R0402-0R | ERJ-2GE0R00X | Panasonic | 4 (A, B, C, D R26) | lists "RES 0.0 OHM .066W JUMP"; 0402 jumper, 1 A |
| R0402-10R | ERJ-2GEJ100X | Panasonic | 4 (A-D R25) | lists "RES 10 OHM 1/10W 5%" (VDD -> VDDA) |
| R0402-51R | ERJ-2GEJ510X | Panasonic | 2 (S304_full R1, S304_full_27 R1) | MCLK series termination; 5% as A-D's 100R R4 |
| R0402-100R | ERJ-2GEJ101X | Panasonic | 14 (A R2/R4/R8/R9, B R8/R9, C R4/R5/R8/R9, D R2/R4/R8/R9) | lists "RES 100 OHM 1/10W 5%" |
| R0402-2.2k | ERJ-2GEJ222X | Panasonic | 6 (B, C R10/R11; D R6/R7) | D's list "RES 2.2K OHM 1/10W 5%" (I2C0 pull-ups) |
| R0402-5.1k | ERJ-2GEJ512X | Panasonic | 1 (D R5) | D's list "RES 5.1K OHM 1/10W 5%" (USB-C CC Rd) |
| R0402-12k | ERJ-2RKF1202X | Panasonic | 4 (A-D R22) | lists "RES 12K OHM 0.1W 1%" (USB0_RREF) |
| R0402-22k | ERJ-2GEJ223X | Panasonic | 9 (B R28; S206_full R5; S206_half R5-R7; S304_full R5; S304_half R5-R7) | pull-ups / downs, B's bias feed; 5% |
| R0402-100k | ERJ-2RKF1003X | Panasonic | 1 (C R1) | C's "RES 100K OHM" (BUCK_MODE); 1% as the sister R1 (237k 1%) |
| R0402-237k | ERJ-2RKF2373X | Panasonic | 7 (A R1/R24, B R1/R24, C R24, D R1/R24) | lists "RES 237K OHM 1/16W 1%" |
| R0402-665k | ERJ-2RKF6653X | Panasonic | 4 (A-D R19) | lists "RES 665K OHM .066W 1%" |
| RA4-0R-P0.4 | EXB-18VR000X | Panasonic | 1 (C R2) | C's "RES ARRAY 0K OHM 4 RES" on A's R3 land class: EXB-18V jumper |
| RA4-10R-P0.4 | EXB-18V100JX | Panasonic | 1 (B R2) | B's note "10r" on the same land class (INDEX.md already names it) |
| RA4-10R-0804 | EXB-28V100JX | Panasonic | 5 (R2 on all five sensor boards) | the user's "10r" arrays; 0804 convex (enlarged end lands) |
| RA4-100R-0804 | EXB-28V101JX | Panasonic | 2 (S206_full R3, S206_half R3) | the user's "100r" arrays on the die's SPI |
| RA4-10k-0804 | EXB-28V103JX | Panasonic | 1 (D R3) | D's "RES ARRAY 10K OHM 4 RES"; the 0804 member of A's EXB family |
| FBA4-120R-0804 | BK20104M121-T | Taiyo Yuden | 9 (S304_full L1-L3, S304_half L1-L3, S304_full_27 U1, U2, L3) | the user's code for C's / A's / D's L2 / L5, same role (section 2.3) |
| Q-PNP-SOT523 | MMBT3906T-7-F | Diodes Inc. | 1 (B Q1) | chosen equivalent for the user's "MMBT3906" on an SOT-523 land |

Datasheet links: ERJ-2GE `.../RDA0000/AOA0000C301.pdf`, ERJ-2RK `.../RDA0000/AOA0000C304.pdf`, EXB arrays
`.../AOC0000/AOC0000C14.pdf` (all industrial.panasonic.com/cdbs/www-data/pdf, the links on Panasonic's model pages),
Taiyo Yuden's spec sheet (as C's L2 / L5), Diodes DS30271.

## 2. Choices

### 2.1 Resistors: one series, the lists' tolerances
- **One maker, one series**: Panasonic ERJ-2 (0402, 1.0 x 0.5 x 0.35 mm, the boards' R_0402 model): ERJ-2GE for 5 %,
  ERJ-2RKF for 1 %, all 0.1 W; arrays from Panasonic EXB, the family of A's R3 EXB-18V103JX (the user's "use common").
- **1 %**: the E96 values and the lists' 1 % parts: 12k (USB0_RREF), 237k / 665k (the TPS62590 feedback divider and
  the BUCK_MODE pull-down), and C's 100k R1 (sits where A, B, D have R1 237k 1 %). **5 %** everywhere else: the lists'
  5 % parts (10R, 100R, 2.2k, 5.1k) and the parts with no list rating and no 1 % sister (51R on MCLK, the 22k pull-ups /
  pull-downs and B's R28 bias feed); the arrays are 5 % (EXB has no 1 % grade; A's R3 is 5 %).
- **Power**: the lists say 1/10 W (10R, 100R, 2.2k, 5.1k, 12k), 1/16 W (237k) and 0.066 W (665k, the 0R jumper). ERJ-2
  is rated 0.1 W: it meets every list rating in the same 0402 body. The descriptions carry the code's own rating, so
  A / C / D's R1 / R24 / R19 descriptions change from "1/16 W" / "0.066 W" to "1/10 W", and R26 to "jumper 1 A"
  (question Q3). The actual dissipation is microwatts (dividers of several hundred kOhm on 1.8-3.3 V).
- **Same place, same part**: B's resistors have values only (the user's notes); each takes the code of the part in the
  same place on A / C / D (R1, R8, R9, R10, R11, R19, R22, R24, R25, R26). The sensor boards share theirs (R2, R3, R5-R7).

### 2.2 Arrays
- The 0.4 mm-pitch 4 x 0201 lands (B R2, C R2) are A's R3 class (EXB-18V, 1.40 x 0.60 x 0.35 mm): 4 x 10R =
  EXB-18V100JX, 4 x 0R = the family's jumper EXB-18VR000X (0.5 A per element). Both carry +2V8 to the die's supplies
  (a few mA).
- The 0804 lands (the five sensor boards' R2 / R3, D's R3): EXB-28V, 2.00 x 1.00 x 0.35 mm, 0.5 mm pitch, **convex
  terminals with the end terminals wider (A1 0.45 vs A2 0.35)**: matches the measured enlarged end lands
  (RARRAY4_0804_END_L17.9, D's RARRAY4_0804) and the photo of S304_half's R2 (straight square terminals). 0.063 W per
  element.

### 2.3 The 4-line filter arrays (S304_full L1-L3, S304_half L1-L3, S304_full_27 U1, U2, L3)
- The user's lists give the code for this part: `BK20104M121-T` (parts A.txt / C.txt / D.txt L2, L5; mpn on A, C, D).
  Per the user's correction it is reused directly.
- **Role check (nets.yaml)**: C's L2 / L5 are in series on CAM_DATA0-3 / CAM_DATA4-7 between the die and the LPC4330.
  The sensor boards' L2 / L3 (S304_full_27: U2 / L3) are in series on the same lines (die side CAM_DATA0-7 -> P3 DATA0-7,
  then A's / D's own BK20104M121-T): **the same role**. L1 (S304_full_27: U1) is in series on the die's other bus lines
  CAM_PCLK / RW / FRAME / ARESET_N; on C these have no bead (PCLK through R5 100R, the others direct). Still the same
  kind of role (one series element per line, nothing to GND or a rail), the same land and body as its neighbours: the
  same part. The circuit shows no other role. (The circuit alone cannot exclude a series-resistor array: the bodies are
  unmarked; the role on C and the 3D model already chosen in step 8 decide.)
- **Seen before the correction arrived** (not searched further): Digi-Key lists BK20104M121-T as **Obsolete** (its
  suggested substitute Murata BLA2ABD121SN4D is itself "Last Time Buy", last order 2029-09-30), Taiyo Yuden's own page
  says **"Phaseout"**; Murata's whole BLA2A 120R line is last-time-buy (Murata names single 0402 beads as the
  replacement) and TDK's MZA2010 is obsolete. So no current 0804 4-line 120R array was found. This concerns A / C / D's
  identified L2 / L5 too (not changed: not in scope). For the user's information only.

### 2.4 B's Q1
- The user's note "MMBT3906" on an SOT-523 land (pins 1-2 at 1.0 mm, columns 1.27 mm apart = Diodes' suggested
  layout C 1.3) = the MMBT3906T type. **Chosen equivalent: Diodes `MMBT3906T-7-F`** (DS30271 ordering table: Active,
  AEC-Q101, marking 3N, 7-inch reel 3,000; Digi-Key Active, out of stock, 44-week lead time). The fitted part's maker is
  unknown (B's parts were removed before the photos); onsemi's ex-Fairchild MMBT3906T is obsolete; onsemi's MMBT3906TT1G
  is SC-75 / SOT-416 (another name for a slightly different body). Q1 is diode-connected (base and collector to GND,
  emitter = CAM_VBIAS fed by R28 22k): any MMBT3906 serves. The description says the code is a chosen equivalent.

## 3. Without a code

| Boards: refs | Why |
|---|---|
| S206_half X1, S304_half X1 | the frequency is unknown and a code needs it; not guessed (question Q1) |
| S206_full J1 | DNP, connector unknown, and no current connector's recommended land matches FPC12_P0.5_TABS (below) |
| S206_half R1, S304_half R1 | DNP with unknown value (the never-coded list) |

**J1 (FPC12_P0.5_TABS)**: measured 12 contact lands 0.975 x 0.272 mm at 0.5 mm, two tab lands 0.96 x 0.49 mm whose
centres are 1.58 mm behind the contact centre line and only 0.80 mm beyond the outermost contact (total depth 2.55 mm,
width over the tabs 7.58 mm); photo accuracy about +-0.03 mm. Compared with all 198 0.5 mm FPC footprints of KiCad 10's
Connector_FFC-FPC library (built from the makers' recommended patterns: Hirose FH12 / FH41, Molex 54548 / 502231 /
502244 / 54132 / 52559, Amphenol F32Q / F32R, TE 1734839, Omron XF2M, Jushuo AFC07; `fpc_scan.py`): every one places
its nail lands 1.0-2.3 mm beyond the last contact and 1.1-4.9 mm behind the contact line, 1.0-3.1 mm long; the only
two with nails under 0.9 mm wide are a 2 x 18 vertical (Molex 52559: contacts 1.5 x 0.6) and Hirose FH41 (nails 4.3 mm
behind). The closest 12-way, Amphenol F32Q-1A7x1-11012, has contacts 1.1 x 0.3, tabs 1.0 x 1.0, 2.25 mm beyond the
last contact, 1.13 mm behind: off by 1.4 mm. No match within the photo's accuracy, so no code. The small tabs fit a soldered FPC tail's anchor lands (hot-bar)
better than a connector's nails.

## 4. Questions for the user (none blocks the merge)

**Q1. The half boards' sensor oscillator X1 (S206_half, S304_half): which frequency?** A code needs it (2.5 x 2.0 mm
4-pad CMOS oscillator, pin 1 OE tied to VDD, running at 2.8 V from CAM_VCC2 through the 10R array). The nets cannot
tell it: on A, C and D the same dies get MCLK from the LPC4330's CLK0 pin (U2 CLK0 -> R4 100R -> MCLK; on the full
sensor boards -> R1 51R -> CAM_MCLK; on the half boards R1 is not fitted and X1 drives CAM_MCLK instead), and CLK0's
frequency is set by firmware (the 24 MHz crystal, a PLL or a divider routed to CLK0). What would decide it, any one of:
- a. a frequency counter / scope on CAM_MCLK of a powered half board (X1 pin 3, or R1's empty CAM_MCLK land);
- b. the same on CLK0 / R4 of a running C, or A / D with a full sensor board: the half board's X1 most likely gives the
  same frequency (R1 is the not-fitted alternative path for the same signal);
- c. the lid marking, if S206_half's potting comes off (S304_half's lid has no readable marking).
With the frequency, a current XO of the package of the model the boards already use (Epson SG-210 class) is chosen.

**Q2. S206_full J1**: if you know the cable or connector that went there (or that it was a soldered FPC tail), say
so; otherwise it stays without a code (not fitted).

**Q3. Power ratings in the descriptions**: the chosen 0402 series is 0.1 W, so 237k / 665k / 0R descriptions would say
"1/10 W" / "jumper 1 A" instead of your lists' "1/16 W" / "0.066 W" (a higher rating, the same body). a. Keep the code's
rating (as written). b. Keep the lists' text. Recommendation: a.

## 5. Notes for the merge

- Values unchanged. The bead-array line keeps the value `FilterArray_4L`; A / C / D's same part has the value
  `120R@100MHz`: with the code merged, the one-form rule (naming_parts.md section 5) would make it `120R@100MHz` too (an
  orchestrator / user decision; not done here).
- B Q1's description changes from "maker not known" to "Diodes MMBT3906T chosen as the equivalent (maker of the fitted
  part not known)"; supersedes order_codes.yaml's "open (maker)" line for B Q1 (the same code, MMBT3906T-7-F).
- EXB datasheet: Panasonic's model pages link the maker's catalog `AOC0000C14.pdf` (INDEX.md recorded it as not
  answering on 2026-11-30); A / B / C's R3 (EXB-18V103JX) carry LCSC's copy by the user's answer 12b. The merge may give
  the whole EXB family the maker's link.
- B's R2 note says its value came from "R25 10r" written on the array (the user: "use r2 for array"); B's R25 (0402,
  10R) is a separate part and is on line R0402-10R.
