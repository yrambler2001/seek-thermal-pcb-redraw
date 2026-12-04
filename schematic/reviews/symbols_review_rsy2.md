# Symbols review rsy2 (agent rsy2, 2026-12-04)

Scope (brief SCH0_rsy, part rsy2): `MFI337S3959`, `MFI343S00176`, `FSUSB42UMX`, `ECMF02-4CMX8`, `CX60-24S-UNIT`,
`Sensor_Die_18L`, `Sensor_Die_23L`, `Conn_01x12_Tabs`, and the stock `Device:L_Pack04` for the 4-line arrays.
No symbol file changed.

How I checked (scratch in `work/schematic/rsy2/`, git-ignored):
- `tools/sch.py --lib --gallery`, PDF -> PNG at 150 and 300 dpi, crops of every symbol (`c_*.png`). Build: 0 errors,
  1 warning (`Sensor_Die_18L` width).
- `xcheck.py` -> `xcheck.txt`: for all 17 board instances of these symbols, symbol pins vs land pads (each pad
  exactly once: **all 17 equal**) and pin name / type -> the net on that pad (`nets.yaml`).
- `arrays.py` -> `arrays.txt`: all 15 bead / filter array instances, pad geometry (is pad k opposite pad 9 - k?) and
  the nets on each line.
- Datasheets: ECMF02 p.1, FSUSB42 p.2, the user's MFI337 pinout PNG, `parts C.txt` / `parts D.txt`, Hirose CX60
  drawing (interface table), KiCad 10 stock `Device:L_Pack04`, `R_Pack04_Split`, `Connector:USB_C_Plug`,
  `Interface_USB:FSUSB42MUX`.
- Proposed fixes built in a scratch copy (`proposed/`, `prop_out/`, `p_*.png`) with `--symbol-dir`: they build and
  render clean.
- Then read `symbols_sy2.md` / `symbols_sy3.md` for the authors' reasons (taken into account below).

**No wrong pin anywhere**: every number carries the right name, and the wiring of every board agrees.

## Summary

| Symbol | Verdict | Findings |
|---|---|---|
| MFI337S3959 | OK | - |
| MFI343S00176 | OK | - |
| FSUSB42UMX | OK | - (D's D+ / D- crossing is real: a drafting note) |
| ECMF02-4CMX8 | OK | - |
| CX60-24S-UNIT | pins OK | 1 should, 1 minor (stacked-number lists collide) |
| Sensor_Die_18L | pins OK | 1 should (width), 1 should for the drafting (R3 order) |
| Sensor_Die_23L | pins OK | 1 should (left-side order vs the L1 / U1 arrays) |
| Conn_01x12_Tabs | OK | - |
| stock `Device:L_Pack04` for the arrays | OK | - |

## Per symbol

### MFI337S3959: OK
- Pins = Apple's Table 2-1 / Fig 2-1: 1 GND, 2 SDA, 3-5 NC, 6 SCL, 7 RST, 8 VCC. B and C U6: 2 I2C0_SDA, 6 I2C0_SCL,
  7 CP_RST, 8 VDD, 1 GND, 3-5 no net. A mirrored land reading would put NC on 1 / 2 / 8, which carry nets: the
  numbering is right.
- Types fine (SDA bidirectional, SCL / RST input as Apple's I/O column; NC `no_connect`, as "must not be connected").
- Fields fine; no datasheet URL (Apple, none public).

### MFI343S00176: OK
- = the user's list (A1 SCL, B1 SDA, A2 VCC, B2 GND) and D's nets (I2C0_SCL, I2C0_SDA, +2V8, GND).
- Same face as the MFI337 (good: B / C and D draw the same block). The trailing gap only makes the body taller; fine.

### FSUSB42UMX: OK
- All 10 = onsemi p.2 UMLP column (1 D+, 2 D-, 3 GND, 4 HSD1-, 5 HSD1+, 6 HSD2-, 7 HSD2+, 8 ~{OE}, 9 VCC,
  10 SEL). Types = KiCad's stock FSUSB42MUX.
- Face: common pair + controls left, HSD2 (the port D uses) in line with D+ / D-, HSD1 (open on D) below: P1 -> U7 ->
  U3 draws with straight wires.
- D's crossing (pin 1 D+ on USB_DM_CONN, 2 D- on USB_DP_CONN, 7 / 6 the same) is real, not a land mistake: a mirrored
  land reading would leave VCC (9) open and put GND on SEL. The sheet needs the note sy2 proposes.

### ECMF02-4CMX8: OK
- ST names, does not number. From the dot (pin 1 = VBUS) the numbers run down that column and back up the other:
  1 VBUS, 2 D-, 3 D+, 4 ID, 5 GND, 6 D+, 7 D-, 8 GND, whichever view the drawing is. A-D all have VBUS on pad 1 and
  GND on 5 / 8; a mirrored numbering would put VBUS on 8. Right.
- Through-part face (connector side left, transceiver right, D- above D+ on both, as J2's contacts 2 / 3): good.

### CX60-24S-UNIT: pins OK, 2 findings
All 28 = Hirose's "USB Type-C Plug Interface" table (A1 GND, A2 TX1+, A3 TX1-, A4 Vbus, A5 CC, A6 D+, A7 D-,
A8 SBU1, A9 Vbus, A10 RX2-, A11 RX2+, A12 GND; B1 GND, B2 TX2+, B3 TX2-, B4 Vbus, B5 VCONN, B6 / B7 blank, B8 SBU2,
B9 Vbus, B10 RX1-, B11 RX1+, B12 GND) and D's nets. Types = stock USB_C_Plug. Empty datasheet is per the contract
(INDEX has no maker URL: the user's own download).

1. **should**: the two stacked bottom pins sit one slot apart, and KiCad draws each number list as a ~6 mm wide
   bracket left of its pin, so `[S1..S4]` and `[A1,A12,B1,B12]` overlap: illegible at 1x (`c_cx60b_150.png`).
   Fix: bottom = SHIELD, `{gap: 2}`, GND (3 slots apart, as the stock USB_C_Plug: SH at -7.62, GND at 0).
   Tested: clean (`prop_out/p_cx60.png`).
2. **minor** (same edit): VBUS's 4-number list rises ~4.5 mm above the body top into the Value text. Fix: `{gap: 2}`
   first on the right side. Tested: the list stays within the body height.

### Sensor_Die_18L: pins OK, 2 findings
Land -> function agrees with B, S206_full and S206_half pad for pad (7 ARESET_N / B's CAM_CTRL, 8 nSS, 9 MISO, 10 MOSI,
11 SCLK, 12 MCLK, 17 VBIAS on B only, 3 / 4 test lands, 5 / 6 / 18 open, 2 / 14 / 16 the three rails, 1 / 13 / 15
GND). MISO tri-state fits S206_half (shared with the flash SO; the LPC is master of both: the flash CS = ARESET_N OR
nSS). UNK passive, separate VCC / GND pins: agreed (sy3's reasons hold).

1. **should**: width 17.78 -> **20.32**. At 1x "ARESET_N" and "VBIAS" have one character between them and read as one
   phrase; it is the library's only build warning. Tested: no warning, clear gap (`prop_out/p_d18.png`).
2. **should (drafting, no symbol change)**: on S206_full and S206_half, R3 (100r array) lines 1-4 carry
   MISO, nSS, SCLK, MOSI (lands 9, 8, 11, 10), the symbol lists nSS, SCLK, MOSI, MISO: with one-body `R_Pack04`
   the MISO wire crosses the other three. Draw these two R3s as stock **`Device:R_Pack04_Split`** (4 units,
   1-8 / 2-7 / 3-6 / 4-5, checked in the KiCad 10 file), one unit in each line. (Alternative: reorder the symbol's
   SPI group to MISO, nSS, SCLK, MOSI; I prefer keeping the usual SPI order.)

### Sensor_Die_23L: pins OK, 1 finding
Names = the user's list for C's U3 exactly; types from the connector table; wiring the same on C, S304_full,
S304_half, S304_full_27 (DATA0-7 on 12-5, 13 ARESET_N, 14 FRAME, 15 RW, 16 PCLK, 17 MCLK, 4 the test land).

1. **should**: left-side order. On S304_full and S304_half, L1 carries die lands 13, 14, 15, 16 = ARESET_N, FRAME,
   RW, PCLK on its pads 1-4; on S304_full_27, U1 the same on pads 5-8. The symbol lists ARESET_N, MCLK_P, gap,
   PCLK_P, FRAME_P, RW_P, so L1 / U1's wires cross on three boards (`L_Pack04` has no split variant). Fix: left =
   MCLK_P, gap, **ARESET_N, FRAME_P, RW_P, PCLK_P**, gap, DATA0-DATA7 (same 15 slots, same body). Tested: clean
   (`prop_out/p_d23o.png`). DATA0-7 already fit L2 / L3 (and C's L2 / L5) with the array rotated.
   Considered and **not** recommended: bus and outputs to the right ("outputs right"): L1 / U1 carry the input
   ARESET_N together with the three outputs, so one host-interface side (sy3's choice) draws better.
- No change: the three VCC pins are three rails (CAM_VCC2 / 19 / 21) with one name, as the user's list; fine.

### Conn_01x12_Tabs: OK
14 pads = `FPC12_P0.5_TABS` (1-12 + tabs 13 / 14), numbers-only face like stock `Conn_01x12`, the tab pair stacked
at the bottom (one list, nothing next to it: readable). sy3's alternative (rename the tab pads to `MP`, copper
unchanged, then stock `Conn_01x12_MountingPin`) is cleaner if wave 2 renames pads anyway; either is fine.

### Stock `Device:L_Pack04` for the arrays: OK
- KiCad 10's L_Pack04 joins 1-8, 2-7, 3-6, 4-5 (pin k and pin 9 - k share a column; read from the stock file).
- All 15 instances (A / C / D L2, L5; S304_full / S304_half L1-L3; S304_full_27 U1, U2, L3): on every land type pad k
  is opposite pad 9 - k, and every line joins one signal's two sides (e.g. A L2 1 J3_15 | 8 P0_0; S304_full L2
  1 CAM_DATA3 | 8 DATA3). Matches.
- One body is right: each array's 4 lines serve one bus and run side by side. KiCad has no bead-array symbol;
  L_Pack04's coils are the usual stand-in. Coupled-coil symbols (`Filter_EMI_LLLL`) would be wrong (other pairing).

## Notes for the drafters / the SC0a page (not symbol faults)
- D U7: sheet note for the D+ / D- crossing (above).
- The die rails (CAM_VCCxx), VDD and other filtered rails have only `power_in` pins and passives: each needs a
  PWR_FLAG for ERC 0.
- Value spelling: S304_full_27 U3 is "image sensor die (unknown)", the other six dies "image sensor (unknown)"
  (for the field convention).
