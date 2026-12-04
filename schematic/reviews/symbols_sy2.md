# Symbols sy2: the interface parts (agent sy2, 2026-12-04)

Scope (brief SCH0_sy, part sy2): MFI337S3959, MFI343S00176, FSUSB42 UMLP-10, ECMF02-4CMX8, the 4-line bead /
filter arrays, the CX60-24S-UNIT USB-C plug. Files written: 5 symbol files in `schematic_common/symbols/`; this
report. Check script: `work/schematic/sy2/check_symbols.py` (git-ignored): **0 problems**. It checks that each YAML
file loads, that the keys, names and pin types are valid, that widths sit on the 2.54 mm grid, and that no pin number
is used twice. It also checks, for every board ref that uses the symbol, that every land pad has exactly one pin and
every pin has a pad, and that stacked pins share one net on every board.

## 1. What each part gets

| Part | Symbol | Board refs | Lands it fits (pad numbers) | Pin source |
|---|---|---|---|---|
| Apple MFI337S3959 (CP 2.0C, PG-USON-8-1) | `family:MFI337S3959` | B U6, C U6 | B `USON8_2.5x2.5_P0.5_bn`, C `USON8_2.5x2.5_P0.5_BE` (1-8, no centre land) | the user's screenshots: Table 2-1 + Fig 2-1 (`datasheets/MFI337S3959/MFI337S3959_pinout.png`) |
| Apple MFI343S00176 (WLCSP-4) | `family:MFI343S00176` | D U6 | D `WLCSP4` (A1, A2, B1, B2) | the user's list `parts D.txt` (1A SCL, 1B SDA, 2A Vcc, 2B GND); no datasheet |
| onsemi FSUSB42UMX (UMLP-10) | `family:FSUSB42UMX` | D U7 | D `UQFN10_1.4x1.8_P0.4` (1-10) | FSUSB42/D Rev. 3 p.2, Fig 2 + Pin Description (UMLP column) |
| ST ECMF02-4CMX8 (micro QFN-8L) | `family:ECMF02-4CMX8` | A L3, B L3, C L3, D U3 | A `QFN8_L3_P0.5mm`, B `QFN8_2.5x1.2_P0.5_bs1`, C `QFN8_2.5x1.2_P0.5_BE`, D `QFN8_2.5x1.2_P0.5` (1-8) | DS8677 Rev 4 p.1 pinout + p.6 Fig 19 |
| Taiyo Yuden BK20104M121-T (4-line bead array 0804) | **stock `Device:L_Pack04`** (no family file) | A L2, L5; C L2, L5; D L2, L5 | `ARRAY0804_8P` (A, D), `ARRAY0804_8P_R19_20_20` / `_R20_19_20` (C) (1-8) | datasheet has no numbering: convention line k = pads k / 9-k, confirmed by the wiring |
| 4-line filter array 0804, part unknown | **stock `Device:L_Pack04`** (no family file) | S304_full L1-L3; S304_half L1-L3; S304_full_27 U1, U2, L3 | `ARRAY0804_8P_L23` (S304_full / _half), `ARRAY0804_8P_D` (S304_full_27) (1-8) | wiring only (line k = k / 9-k on all 9 instances) |
| Hirose CX60-24S-UNIT (USB-C plug) | `family:CX60-24S-UNIT` | D P1 | D `P1` (A1-A12, B1-B12, S1-S4: 28) | Hirose drawing ADC3-631979, "USB Type-C Plug Interface (Front View)" + "RECOMMENDED PCB LAY OUT" |

## 2. The symbols (pins per side; top / bottom left to right)

| Symbol | Width | Left | Right | Top | Bottom |
|---|---|---|---|---|---|
| MFI337S3959 | 10.16 | SDA 2, SCL 6, gap, RST 7 | NC 3, NC 4, NC 5 (type no_connect: "must not be connected") | VCC 8 | GND 1 |
| MFI343S00176 | 10.16 | SDA B1, SCL A1, gap | - | VCC A2 | GND B2 |
| FSUSB42UMX | 15.24 | D+ 1, D- 2, gap, ~{OE} 8, SEL 10 | HSD2+ 7, HSD2- 6, gap, HSD1+ 5, HSD1- 4 | VCC 9 | GND 3 |
| ECMF02-4CMX8 | 10.16 | D- 2, D+ 3, gap, ID 4 (connector side) | D- 7, D+ 6 (transceiver side) | VBUS 1 | GND 5 + 8 stacked |
| CX60-24S-UNIT | 15.24 | - | gap 2 (after review), VBUS (A4, A9, B4, B9 stacked), gap, CC A5, VCONN B5, gap, D- A7, D+ A6, gap, RX1- B10, RX1+ B11, gap, TX1- A3, TX1+ A2, gap, RX2- A10, RX2+ A11, gap, TX2- B3, TX2+ B2, gap, SBU1 A8, SBU2 B8, gap, NC B6, NC B7 | - | SHIELD (S1-S4 stacked), gap 2 (after review), GND (A1, A12, B1, B12 stacked) |

Why they look like this:
- **Both MFi chips** have the same face: the I2C pair SDA / SCL at the top left, supply on top, GND at the bottom.
  So B / C (MFI337) and D (MFI343) draw the same block. The MFI337's RST is below the pair. Its three NC pins are
  on the right, where nothing is drawn. Types: SDA bidirectional, SCL / RST input (Apple's I/O column).
- **FSUSB42UMX** keeps the face of KiCad's `Interface_USB:FSUSB42MUX` (common D+ / D- and the controls on the
  left, HSD2 in the same rows as D+ / D-, HSD1 below), renumbered to the UMLP pins. ~{OE} gets an overbar: the truth
  table says HIGH = disconnect.
- **ECMF02-4CMX8** draws the filter as a through part: the connector side is on the left (ST's Fig 19 has the micro-USB
  receptacle on the VBUS / ID column) and the transceiver side on the right. The D- / D+ rows match across the body.
  VBUS (a TVS to GND) is on top, and both GND pins are stacked at the bottom (5 and 8 are GND on all four boards).
  The left keeps the datasheet's order, D- above D+: this matches J2's contact order 2 D-, 3 D+ on A-C, so J2 -> L3
  draws with straight wires. Pin names are ST's (D- / D+ on both sides, like the stock `USBLC6-2SC6`'s I/O1 / I/O2).
  The numbering: ST names the pins but does not number them. The dot marks pin 1 = VBUS, and the pins count
  counter-clockwise (1-4 VBUS, D-, D+, ID down one column; 5-8 GND, D+, D-, GND back up the other). Each line pairs
  across the package (2-7 D-, 3-6 D+), the same k / 9-k pattern as the arrays. The wiring of all four boards agrees
  pad for pad.
- **CX60-24S-UNIT** uses the order of the stock `Connector:USB_C_Plug`, so it looks familiar. Every pin is on the
  right, with VBUS at the top and GND / SHIELD at the bottom; the pairs are grouped with D- above D+. It differs from
  the stock symbol in three ways: it has 28 pins instead of 23, B6 / B7 are named NC (type no_connect: the drawing's
  interface table leaves them blank, and D's land note says "no plug contact"), and the four end pads S1-S4 are one
  stacked SHIELD pin (the shell is one metal body; stock has a single SH pin).

## 3. Bead / filter arrays: stock `Device:L_Pack04`, one 8-pin body

The brief asks for one family symbol per kind. I use none: KiCad 10's `Device:L_Pack04` ("4 inductor network") already
fits both kinds exactly. It has pins 1-8, and each of its inductors joins k and 9-k (pins 1 / 8, 2 / 7, 3 / 6,
4 / 5 share a column; the check script reads this from the stock file). That is the numbering of every array land
on A, C, D and the three S304 boards. The script checked all 15 instances: each line joins an MCU-side or die-side
net to its connector-side partner (A L2 1 J3_15 | 8 P0_0; S304_full L2 1 CAM_DATA3 | 8 DATA3; ...).

Why one body and not 4 units:
- Each array filters 4 neighbouring lines of one bus (camera data, UART / GPIO to J3, sensor control). One body
  keeps the bus straight across the sheet, with one reference and one value instead of L2A-L2D four times.
- It draws like the resistor arrays beside it (`Device:R_Pack04`: the same 1-8 / 2-7 / 3-6 / 4-5 body).
- The stock symbol draws real coils. A family box from our YAML format would be a blank rectangle that reads like an
  IC.

The unknown S304 arrays get the same symbol: same body, the same "L" print on S304_full / S304_half, the role of
C's L2 / L5, and no ground terminal (so 4 series elements). Their Value stays the board's own (part unknown).
Drafting note: an array's MCU side is on pins 1-4 on some instances (A L5) and on 5-8 on others (A L2, D L5), so
some instances are drawn mirrored.

## 4. Stock symbols checked and not used

| Stock | Why not |
|---|---|
| `Interface_USB:FSUSB42MUX` | MSOP-10 numbering (1 VCC, 2 SEL, 3 D+ ...); ours is UMLP (1 D+, 2 D-, 3 GND ... 9 VCC, 10 SEL). Its face is kept. |
| `Power_Protection:ECMF02-2AMX6` / `ECMF04-4HSWM10` | other parts (6 / 10 pins) |
| `Connector:USB_C_Plug` / `USB_C_Plug_USB2.0` | 23 / 15 pins: no B6 / B7, one SH pin; our land has B6, B7 and S1-S4 |
| `Device:Filter_EMI_LLLL` / `_15263748` | coupled (common-mode) coils, lines 1-2 / 3-4 ... or 1-5 / 2-6 ...: not k / 9-k |
| MFi parts | no stock symbol |

A scan of all 224 stock libraries for each part's pin-number map (`work/schematic/sy2/stock_scan.py`) found no
fitting symbol for any of the five family parts.

## 5. Odd things on the boards (drawn as built; for the drafters / the user)

| Board | Item | What |
|---|---|---|
| D | U7 FSUSB42 D+ / D- used crossed | pin 1 (D+) = USB_DM_CONN, 2 (D-) = USB_DP_CONN, 7 (HSD2+) = USB_DM_SW, 6 (HSD2-) = USB_DP_SW. The switch is a symmetric pass gate, so it works. P1 lists D- above D+ (stock order), U7 lists D+ above D-, and the ECMF lists D- above D+. So the chain P1 -> U7 -> U3 -> U2 draws **without crossed wires**, while U7's pin names show the swap. Suggest a sheet note "U7 D+ / D- swapped for routing". |
| D | U7 VCC (9) and SEL (10) on VBUS | VCC on 5 V VBUS is above the recommended 2.4-4.4 V (absolute max 5.6 V). SEL high selects HSD2 (the used port); ~{OE} (8) on GND = always on; HSD1+ / HSD1- (5 / 4) open: no-connect flags. |
| D | U3 ECMF pin 4 (ID) on GND | A-C use it on USB0_ID. A USB-C plug has no ID, so the ID TVS is shorted; harmless. |
| D | P1 | GND contacts go to USB_GND_CONN (FB2 to GND), not GND. CC (A5) has R5 5.1k Rd. The shell pads S1-S4, B6 / B7, VCONN, SBU1 / 2 and all SuperSpeed pins are open (no net): the plug's shell floats. |
| B, C | U6 RST | driven by the MCU: B G1, C G4 (net CP_RST). Apple: at reset RST selects the I2C address, later it is a warm reset. Pins 3-5 open as required. No centre land: Apple allows the thermal pad open. |
| D | U6 MFI343S00176 | no datasheet in the project: names from the user's list only. Pin types assume a plain I2C slave. No reset pin (as the inventory says). |
| A, C, D | array Values differ | A "BK20104M121-T", C "120R@100MHz 4-line bead array 0804", D "120R@100MHz 4-line ferrite array" (all MPN BK20104M121-T): for the field-convention survey (nc). |

## 6. Notes for the tool (tw)

- These files use the stacked form `num: [..]` (ECMF GND 5 / 8; CX60 VBUS x4, GND x4, SHIELD x4), a trailing
  `{gap: 1}` (MFI343, to give the body room for the top / bottom names), the overbar markup `~{OE}`, duplicate pin
  names with different numbers (ECMF D- / D+ on both sides; MFI337 / CX60 NC), `no_connect` pins, `left: []` /
  `top: []`, and letter-digit pin numbers (A1, B12, S3).
- Widths are chosen so a centred top / bottom pin name (vertical text) clears the side pin names at 1.27 mm text.
  If the tool sizes heights as (slots + 1) x 2.54, the tallest body is CX60 (25 slots on the right, ~66 mm).
- Every pin number is a quoted string.

## 7. After review (rsy2, 2026-12-04)

The reviewer (`schematic/reviews/symbols_review_rsy2.md`) found no wrong pin in any of my symbols. It rated
MFI337S3959, MFI343S00176, FSUSB42UMX, ECMF02-4CMX8 and the stock `Device:L_Pack04` arrays OK. CX60-24S-UNIT had
right pins but two layout findings. I applied both as the reviewer tested them (`work/schematic/rsy2/proposed/CX60_fix.yaml`):

| Finding | Change in `CX60-24S-UNIT.yaml` | Result |
|---|---|---|
| should: the stacked number lists `[S1..S4]` and `[A1,A12,B1,B12]` overlapped at the bottom | bottom = SHIELD, `{gap: 2}`, GND (3 slots apart, like stock `Connector:USB_C_Plug`: SH at -7.62, GND at 0) | the two lists sit side by side, both readable |
| minor: VBUS's 4-number list rose above the body into the Value text | `{gap: 2}` first on the right side | the list now stays inside the body height |

Check: `tools/sch.py --lib --gallery --out work/schematic/sy2/` built the library of 12 symbols with 0 errors and
0 warnings. In the rendered gallery (`work/schematic/sy2/gal_hi-1.png`, crops `c_*.png`), all five of my symbols
read cleanly. My `check_symbols.py` still finds 0 problems (P1: 28 pads = 28 pins).

Left as it is (zoom only): the 3-character pin numbers A10, A11, B10, B11 are a little wider than the 2.54 mm pin.
KiCad centres them on the pin, so their first letter touches the body outline. They still read at 1x. The pin length
is fixed by the contract; a tool-level number offset would cure it for every symbol, if ever wanted.
