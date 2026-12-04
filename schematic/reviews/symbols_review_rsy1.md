# Symbols review rsy1: LPC4330FET100, TPS62590DRV, LP5907SNX-2.8, S25FL032P, stock flashes (2026-12-04)

Reviewer rsy1 (brief SCH0_rsy). No symbol file changed. Scratch: `work/schematic/rsy1/` (gallery PDF + PNG crops,
`t3parse.py` = datasheet Table 3 read from the PDF by word position, `cmp_lpc.py` / `cmp_kicad.py` = symbol vs
datasheet vs KiCad's stock symbol, `u2nets.py` / `refnets.py` = pad nets per board, `stock.py` = stock symbol pins).
Library built with `tools/sch.py --lib --gallery`: 0 errors (the one warning, Sensor_Die_18L's width, is rsy2's scope).

Marks: **wrong** = a pin / number / name error; **should** = quality a reviewer would insist on; **minor** = small.

## Summary

| Symbol | Pins / numbers / names | Verdict |
|---|---|---|
| `LPC4330FET100` (7 units) | 100 / 100 balls right (Table 3 + ball map + KiCad cross-check) | OK on pins; 3 should (S1-S3), 1 minor |
| `TPS62590DRV` | 7 / 7 right | OK |
| `LP5907SNX-2.8` | 5 / 5 right | OK |
| `S25FL032P` | 8 / 8 right | OK on pins; 1 should (S4, a tool cause) |
| stock `Memory_Flash:W25Q32JVSS` (A, C, D U5) | 8 / 8 right vs our lands | OK, right choice |
| stock `Memory_Flash:MX25L3233FM2` (S206_half, S304_half U3) | 8 / 8 right vs our lands | OK, right choice |

No **wrong** finding.

## 1. LPC4330FET100

### Pin check

- **Every ball once**: the 7 units hold exactly A1-K10 (rows A-H, J, K; 100 pins, no duplicate). All four BGA lands
  (A `BGA100_P0.8mm_10x10`, B `BGA100_P0.8_D15.45_BU`, C `BGA100_P0.8_BE`, D `BGA100_P0.8`) have exactly these 100
  pads.
- **Names vs the datasheet** (Rev. 4.6): Table 3's TFBGA100 column was read from the PDF by word position
  (`t3parse.py`, p.9-60) and the multi-ball supplies by hand (p.59-60: VDDREG E4 E5 F4, VDDIO F10 K5, VSSIO C8 D4 D5
  G8 J3 J6). **0 mismatches** on 100 balls. Fig 4 (p.7) only gives the grid (A1 index, rows A-K without I, columns
  1-10), which the ball numbers follow.
- **Added functions checked**: P3_3 / P3_4 / P3_5 / P3_6 / P3_7 / P3_8 = SPIFI_SCK / SIO3 / SIO2 / MISO / MOSI / CS
  (Table 3 p.20-22); BOOT0-3 = P1_1, P1_2, P2_8, P2_9 (Table 5, the boot pins in that order); P2_7 = ISP entry
  (p.17: "pulled LOW at reset, the part enters ISP mode").
- **KiCad's `MCU_NXP_LPC:LPC433xxET100`**: 100 / 100 names equal (its VSS = VSSIO here; note [14]: VSS joined to VSSIO
  inside the TFBGA100). Type differences are deliberate and fine: USB0_VBUS input (sense pin, not a supply), USB0_RREF
  passive, SPIFI CS / SCK output, RTC_ALARM open_collector (pad type [11] = open-drain).
- Each board's net on every ball matches the function (the same table as sy1's appendix; re-derived from nets.yaml).
- The ERC warnings on the rail-tied GPIO balls (bidirectional vs PWR_FLAG, 8 on A): agree with sy1, put them on the
  accepted list; no symbol change.

### Can each unit sit beside its circuit?

Yes on A, C, D. On B two signals land in the Sensor unit (G1 = CP_RST to U6, K7 = BUCK_MODE to U4) and H6 (GPIO
unit) is a GND tie: a global label each. Acceptable for one symbol shared by four boards; no change.

### Findings

**S1 (should): the Sensor unit's order does not match the die symbols it faces, so the camera wires cross on B
and C.** Unit 5 (right side) runs data first, then ARESET, FRAME, RW, PCLK / MCLK, then B's group FRAME, DATA0
(MISO), DATA1 (MOSI), PCLK (SCLK). The die symbols (made in parallel by another agent) run, on their left side:

| Die symbol (left side, top to bottom) | Board | Wired to U2 |
|---|---|---|
| `Sensor_Die_23L`: ARESET_N, MCLK_P, gap, PCLK_P, FRAME_P, RW_P, gap, DATA0-DATA7 | C | through L2 / L5 (data), R4 (MCLK), R5 (PCLK) |
| `Sensor_Die_18L`: ARESET_N, MCLK, gap, nSS, SCLK, MOSI, MISO | B | direct |

On C the 5 control nets cross the 8 data lines; on B SCLK crosses MOSI / MISO. Suggested fix (U2 only; A / D face
J3, whose pin order makes them cross anyway, so they lose nothing), unit 5 right side:

```
J5 P1_9, K4 P1_6          C ARESET_N; B CAM_CTRL (K4); A/D J3.10
K3 CLK0                   MCLK (C via R4; B direct)
gap
J8 P1_14                  C PCLK (via R5); A/D J3.23
J4 P1_5, J7 P1_11, K7 P1_12   C FRAME; B FRAME (J4) / BUCK_MODE (K7); A/D J3.19
H8 P1_13, J9 P6_2, K10 P1_20  C RW; A/D J3.21
gap
G2 P0_0, G1 P0_1, K8 P1_15, H9 P1_16, G10 P2_0, G7 P2_1, F5 P2_2, G9 P2_6   data 0-7 (C); B: G1 CP_RST, F5 CAM_CTRL
gap
A10 P2_13, J2 P1_4        B nSS (FRAME); A/D J3.16
A8 P3_0, J1 P1_3          B SCLK (PCLK); A/D J3.20
K1 P1_2/BOOT1             B MOSI (DATA1); A/D J3.22
K2 P1_1/BOOT0             B MISO (DATA0); A/D J3.12 via R2
gap
E8 P2_10                  A J3.14
```
Same 25 balls. C then runs straight to the 23-land die; B's die pins nSS / SCLK / MOSI / MISO meet U2 in the same
order (only the extra balls F5 and J4 need a short loop). Alternatively reorder the two die symbols, but those also
face P3 on the sensor boards; U2 is the cheaper side.

**S2 (should): the USB unit (D) is 15.24 x 73.66 mm for 13 pins.** The two 19-character supply names
(USB0_VDDA3V3_DRIVER) run vertically from the top edge and the two ground names (USB0_VSSA_TERM) from the bottom; the
tool reserves their whole length above and below the 11 left slots, so the 8 used signals sit in a long empty box
(a quarter of an A3 sheet's height). Fix: move the four USB0 analog balls to the right side, which is empty (top:
D1, D2; then gaps; bottom: D3, F2): about 38.1 x 33.0 mm by the tool's own sizing, and L6 / C13 / L7 sit to the
right of the unit. Or keep them top / bottom once the tool gets T1 below (with a wider body).

**S3 (should, tool): 3-character ball numbers overlap the body outline.** With 2.54 mm pins, A10, B10, C10, D10,
E10, F10, G10, H10, J10, K10 are wider than the pin; the outline runs through the first character (visible at 1x in
the gallery: "G10", "F10"). KiCad's stock LPC433xxET100 uses 5.08 mm pins for this reason. Fix: a per-symbol pin
length (3.81 or 5.08) in `tools/sch.py` for the BGA symbol (rsy2's CX60 A10-A12 / B10-B12 likely the same).

**M1 (minor, tool):** the multi-unit symbol is written without KiCad's "units not interchangeable" flag
(`ki_locked`) and without `unit_name`, so KiCad treats U2's 7 different units as swappable and lists them as A-G only.

(Optional, not a finding: P0_0 ... P2_6 could carry their SGPIO number, `P0_0/SGPIO0` ... `P2_6/SGPIO7`, to explain
C's parallel camera bus; sy1's rule "function only where fixed on every board" is also defensible.)

## 2. TPS62590DRV: OK

1 SW, 2 MODE, 3 FB, 4 EN, 5 VIN, 6 GND + 7 EP stacked = SLVS897C p.3 Pin Functions ("Exposed thermal pad ... Should
be connected to GND"; pads 6 and 7 on GND on all four boards). Lands on A-D: pads 1-7. Inputs left, SW / FB right
(where L8 and the divider sit), GND bottom; types sensible (SW power_out, FB / EN / MODE input). Fields right
(1 A, 2.25 MHz, 2.5-5.5 V: p.1). Box 12.7 x 20.32 is a bit tall (T1), not worth a change.

## 3. LP5907SNX-2.8: OK

X2SON numbering 1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad = SNVS798Q Table 4-2 (Fig 4-2 is a bottom view; the lands
follow TI's numbers). The separate passive pad pin is also KiCad's own convention for this package
(`TPS7A20xxxDQN`: 5 `Pad` passive). Lands on all 8 boards: pads 1-5; nets 1 +2V8, 2 / 5 GND, 3 EN, 4 IN everywhere.
OUT power_out (no PWR_FLAG on +2V8). Fields right.

## 4. S25FL032P

Pins OK: 1 CS#, 2 SO/IO1, 3 W#/ACC/IO2, 4 GND, 5 SI/IO0, 6 SCK, 7 HOLD#/IO3, 8 VCC = 002-00650 Fig 2-4 (p.5) and
Table 1 (p.7); B's land `SON8_P1.27_31x15.5_te` has pads 1-8 (no centre pad); B's nets match. Left order CS, SCK,
IO0-IO3 = U2's SPIFI unit order and the stock flash symbols' order: straight wires. Overbars render right. Fields right.

**S4 (should, tool cause): the box is 17.78 x 33.02 mm; the stock W25Q32JVSS used for the same circuit on A, C, D is
17.78 x 20.32.** B's flash looks different from the other three and its VCC / GND pins sit 7.62 / 5.08 mm further from
the signal rows, so the sy1 aim "B's flash looks like A's / C's / D's" holds for the pin order only. Cause: T1. Once T1 is
in, this symbol needs no change (target: CS at +7.62, VCC at +12.7, GND at -12.7, as the stock symbol).

## 5. Stock choices for W25Q32JV / MX25L3233F: OK

| Stock symbol | Used for | Pins vs datasheet | Pins vs our lands | Note |
|---|---|---|---|---|
| `Memory_Flash:W25Q32JVSS` | A, C, D U5 (W25Q32JVZPIQ, WSON-8 6 x 5) | 1 ~CS, 2 DO/IO1, 3 ~WP/IO2, 4 GND, 5 DI/IO0, 6 CLK, 7 ~HOLD/~RESET/IO3, 8 VCC = Rev I Fig 1b + 3.3 (WSON ZP = SOIC numbering) | `WSON8_6x5_P1.27mm` (A), `WSON8_6x5_P1.27` (C, D): pads 1-8, no centre pad | right choice: `W25Q32JVZP` has a 9th pin EP that would fail parity |
| `Memory_Flash:MX25L3233FM2` | S206_half, S304_half U3 (8-USON 4 x 3) | 1 ~CS, 2 SO/SIO1, 3 ~WP/SIO2, 4 GND, 5 SI/SIO0, 6 SCLK, 7 ~HOLD/SIO3, 8 VCC = PM2113 p.7 "8-LAND USON (4x3mm)" | `USON8_4x3_P0.8`: pads 1-8 | derived (`extends MX25R3235FM2xx1`): the parent's pins carry these names; the writer must flatten it |

Nets agree on all five boards (U5: 1 SPIFI_CS ... 8 +2V8; half boards' U3: 1 U3_CS_N, 2 / 5 / 6 SPI, 3 / 7 / 8
U3_VCC, 4 GND). Both stock symbols carry SOIC-8 text (Description, Footprint, fp filter) and W25Q32JVSS an old Rev G
URL: the writer must take Description and Datasheet from parts.yaml (Footprint already comes from the PCB). For the
conventions page: A's U5 has no `mpn` and D's value is `W25Q32JV` (A / C: `W25Q32JVZPIQ`); B's U5 has value
"Spansion FL032PIF" and mpn `FL032PIF` (the marking, not an orderable part number).

## 6. Tool note for tw / the orchestrator

**T1** (`tools/sch.py`, symbol layout, about line 400): `top_room` / `bot_room` reserve the full length of the
longest top / bottom pin name above / below all side pins, even where no side name can reach those pins. That
makes S4 (flash 33 vs 20.3 mm), S2 (USB unit 74 mm), and taller-than-needed TPS62590 / LP5907 boxes. Fix: reserve
the room only for side rows whose name extent reaches a top / bottom pin's x (or let a unit set its height, checked
in the gallery).

## Summary (for the orchestrator)

- Checked: all 100 U2 balls vs Table 3 (PDF-parsed) + Fig 4 + KiCad's stock symbol: 0 errors; TPS62590, LP5907,
  S25FL032P pin numbers / names / types vs datasheets and every board's lands and nets: 0 errors; the two stock flash
  choices fit our lands (8 pads, no EP): right.
- **No wrong pin.** Should: S1 U2 Sensor unit order vs the die symbols (wires cross on B and C; new order given);
  S2 U2 USB unit 74 mm tall (move the 4 analog balls right: ~38 x 33 mm); S3 3-character ball numbers hit the outline (pin
  length); S4 S25FL032P box taller than the stock flash on A / C / D (tool T1). Minor: M1 `ki_locked` / unit names.
- File written: `schematic/reviews/symbols_review_rsy1.md`.
