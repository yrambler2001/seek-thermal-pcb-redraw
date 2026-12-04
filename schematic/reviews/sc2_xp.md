# Boards B, A, D, sheet "Power" (page 2): drafter xp (phase 2, 2026-12-04)

Written: `B/decisions/schematic/sheets/power.yaml`, `A/decisions/schematic/sheets/power.yaml`,
`D/decisions/schematic/sheets/power.yaml`, this report. Scratch, private builds and pictures in `work/schematic/xp/`
(git-ignored). The three templates I own (`buck_tps62590`, `ldo_main`, `mcu_power`) needed **no change**: the
phase-1b templates and their header deltas fit all three boards as they are. So C was not re-checked (nothing C uses
moved).

## 1. The sheets

Same page layout as C on all three (A3): buck [700, 900] and LDO [9100, 900] on the top row, MCU supply pins
[700, 4000] full width on the second row, the board's own "ERC power flags" frame [700, 8400] at the bottom (style
4.5). Start: dp2's proofs (`work/schematic/dp2/<B>_sch/sheets/power.yaml`, `turn:` form), checked again pad by pad
against each board's `nets.yaml`.

| Board | Template | refs / omit / turn | Board-own items |
|---|---|---|---|
| B | `buck_tps62590` | identity (TP7 on VDD, TP8 on VIN) | - |
| B | `ldo_main` | `T_C2: C7` (B has no C2; its single 2.2 uF output cap takes C2's place), omit T_C7; turn T_L27, T_C14, T_C2; TP9 as C | - |
| B | `mcu_power` | identity | - |
| A | `buck_tps62590` | omit T_TP8; turn T_C1, T_R1, T_R19, T_R24, T_C23, T_C6 (TP7 kept) | - |
| A | `ldo_main` | omit T_C7, T_TP9; turn T_L27, T_C2 | note "Off board: VIN_A also feeds the sensor board's own LDO through J3.4 (Camera sheet)" |
| A | `mcu_power` | turn T_C8, T_C25, T_C12 | - |
| D | `buck_tps62590` | `T_L1: FB1`; omit T_TP7, T_TP8; turn T_L1, T_L8, T_C6 | - |
| D | `ldo_main` | omit T_L27, T_C7, T_TP9; turn T_C14 | FB3 (`Device:FerriteBead`, another symbol than T_L27) on T_L27's point [10100, 1500] rot 90; note "Off board: +2V8 also supplies the sensor board through J3.4 (Camera sheet)" |
| D | `mcu_power` | turn T_C8, T_C25, T_R26 | - |
| all | "ERC power flags" | - | 7 PWR_FLAGs, power-tree order, 700 mil apart: VBUS, VIN, VIN_A, VDD, VDDA, VSSA, GND (as C) |

Parts on the page: B L1, C1, TP8, U4, R1, L8, R19, C23, R24, TP7, C6, L27, C14, U1, C7, TP9, U2A, C8, C24-C27, C9,
C10, R25, C12, R26 (C18 is U6's cap: USB sheet); A the same without TP8 / TP9, C2 for C7; D FB1 / FB3 for L1 / L27,
no TPs, C2. The notes of the templates hold on all three (VDD = 0.6 x (1 + 665k / 237k) = 2.28 V; R1 is 237k on A / B
/ D, the note does not name it; U1 EN = IN, PAD on GND; VBAT C5 open). +2V8 has no flag (U1 OUT is a power output).

## 2. Checks (private builds `tools/sch.py <B> --work xp_<B> --sch-dir work/schematic/xp/<B>_sch`, other sheets empty)

| Check | B | A | D |
|---|---|---|---|
| `tools/sch.py` | 0 errors; warnings only: other sheets' parts, U2 units 2-7, empty sheet files | same | same |
| Lint (whole build = my sheet) | **0 problems, 0 style notes** | **0 / 0** | **0 / 0** |
| Netlist (pad sets) | 11 nets same pads, **0 split, 0 joined** | 11, 0 / 0 | 11, 0 / 0 |
| Parity on my parts | only BUCK_FB / BUCK_SW -> `Net-(U4-FB)` / `Net-(U4-SW)` (13a, unlabelled as on C) | same | same |
| ERC | 4 items, all "U2 units B-G not placed" (gone at integration) | same | same |

## 3. For integration (orchestrator, other drafters)

- **One PWR_FLAG per net.** The Power sheets flag VBUS, VIN, VIN_A, VDD, VDDA, VSSA and GND. A second flag on one of
  these anywhere on the board is an ERC **error** ("Power output and Power output are connected"; tested in a private
  build). So the USB sheets (D's P1, A / B's J2) must not flag VBUS or GND, the Camera sheets must not flag VIN_A
  (A's J3.4) or +2V8 (D's J3.4). The rails made on other sheets (USB0_VDDA3V3 / USB0_VSSA in `usb_phy`, B's
  CAM_VCC2 / 14 / 16 at R2) take their flags there.
- **BUCK_MODE** leaves this sheet by a global label (shape input). Its other end needs a BUCK_MODE global label
  (shape output): A and D at U2.H6 (unit G, MCU sheet, xm), **B at U2.K7 (unit E, Camera sheet, xb)**.
- **ERC lines for `<B>/decisions/schematic/erc_accepted.yaml`** (expected at integration, not seen in my build: U2's
  bidirectional unit-G balls tied to VDD / GND meet the PWR_FLAGs here; worked out from the family symbol + nets.yaml,
  the method gives exactly C's 8 on C). Same form as C's file:

  | Board | `{type: pin_to_pin, where: "Symbol U2 Pin <ball> [", note: ...}` |
  |---|---|
  | A (8) | C10 "P2_7/ISP strap tied to VDD as built"; C6 "P2_8/BOOT2 strap tied to VDD as built"; A2 "ADC0_0/ADC1_0/DAC unused, tied to GND as built"; K6 "CLK2 unused, tied to GND as built"; G5 "P6_1 unused, tied to GND as built"; F6 "P6_4 unused, tied to GND as built"; F8 "P6_9 unused, tied to GND as built"; C9 "P6_11 unused, tied to GND as built" |
  | B (5) | C10 "P2_7/ISP strap tied to VDD as built"; C6 "P2_8/BOOT2 strap tied to VDD as built"; A2 "ADC0_0/ADC1_0/DAC unused, tied to GND as built"; K6 "CLK2 unused, tied to GND as built"; H6 "P1_10 unused, tied to GND as built" |
  | D (10) | C10 "P2_7/ISP strap tied to VDD as built"; C6 "P2_8/BOOT2 strap tied to VDD as built"; F6 "P6_4 unused, tied to VDD as built"; F8 "P6_9 unused, tied to VDD as built"; A2 "ADC0_0/ADC1_0/DAC unused, tied to GND as built"; K6 "CLK2 unused, tied to GND as built"; G5 "P6_1 unused, tied to GND as built"; H7 "P6_0 unused, tied to GND as built"; F9 "P6_5 unused, tied to GND as built"; C9 "P6_11 unused, tied to GND as built" |

  No other family part on VBUS / VIN / VIN_A / VDD / VDDA / VSSA / GND / +2V8 has a bidirectional or output pin.

## 4. Not mine, seen at 1x

| Where | What | Suggestion |
|---|---|---|
| B, every sub-sheet's title block (`B/decisions/schematic/schematic.yaml`, orchestrator) | "Title: Board B: camera main board with on-board sensor (18-land die): Power" runs past the title block's right edge (crop `work/schematic/xp/B_title.png`) | a title as long as C's, e.g. "Board B: camera main board with on-board sensor" (the 18-land die in the Overview notes) |
| U4 on all four boards | the stacked pin number "(6 7" at U4's GND pin | style_sg open point 2 (known, not counted by rv3 / rv4) |

## 5. Rules not followed

None new. As on C (c_dp.md section 4): 50 mil taps at the 2-pin parts (2.3 allows it); the decoupling row ordered by
value, not by ball group (6.1); the free space under the decoupling row (accepted by rv4). B's TP9 sits at the end of
the +2V8 extension 1300 mil past the +2V8 name (C's C7 sits between them on C; on B it is omitted): reads as a rail
going to its test point, left as is.

## 6. Questions for the user

None.

## 7. Pictures (150 dpi, page 2)

`work/schematic/xp/B_xp-2.png`, `A_xp-2.png`, `D_xp-2.png` (PDFs `work/schematic/xp/<B>_xp.pdf`); crops
`work/schematic/xp/A_buck.png`, `A_ldo.png`, `B_ldo.png`, `D_buck.png`, `D_ldo.png`, `B_title.png`. C's page for
comparison: `work/schematic/xp/C_ref-2.png`. Helper scripts: `work/schematic/xp/power_nets.py` (pads of the Power
parts per board), `mine.py` (parity items on my parts), `erc_expect.py` / `erc_expect2.py` (the expected ERC lines).

## Fix round (rv5, rv7) (xp, 2026-12-04)

Private copies refreshed from `<B>/decisions/schematic/` (all five sheets + `erc_accepted.yaml`); only `power.yaml`
edited; templates untouched (C unchanged).

| Item | What changed |
|---|---|
| rv5 question (orchestrator's decision), A only | A's LDO note line (local y 1800, page [9300, 2700]) now reads "As built: L27 (TDK MLF1005, rated 30 mA) feeds U1 and, through J3.4, the sensor board's LDO input" (97 characters). It replaces A's earlier "Off board: VIN_A also feeds ..." line (same fact, now with the rating), so the frame keeps its size and the template does not change. Figure verified in `datasheets/inductors-beads/inductor_commercial_standard_mlf1005_en.pdf` p.2, G series table, 2.2 uH +-5 % row (MLF1005G2R2JT000): DC resistance 1.3 ohm max (0.99 typ), rated current 30 mA max |
| rv7-2, B | applied: `ldo_main` placement omits T_TP9 too (the empty 1300 mil +2V8 extension goes with it); TP9 is B's own part at [14000, 1300] (`hide: [Value]`) on the stub [[13700, 1500], [14000, 1500], [14000, 1300]], 300 mil right of the +2V8 name. Reads better at 1x (`work/schematic/xp/B_ldo_fix.png`): the rail ends at the +2V8 name, TP9 beside it |

Checks, whole boards (`--work xp_A`, `xp_B`, all five sheets), before -> after:

| Check | A | B |
|---|---|---|
| `tools/sch.py` | 0 errors, 0 warnings | 0 errors, 0 warnings |
| ERC | 8 items, 8 accepted, **0 left** (unchanged) | 5 items, 5 accepted, **0 left** (unchanged) |
| Netlist | 67 / 67 same pads, 0 split, 0 joined (unchanged) | 53 / 53 same pads, 0 split, 0 joined (unchanged) |
| Names map | identical to the build before the fix | identical |
| Parity | 77 left, all net names (13a), same count as before | 77 left, same as before |
| Lint | **0 problems, 0 style notes** | **0 / 0** |

Pictures: `work/schematic/xp/A_xp-2.png`, `B_xp-2.png` (page 2 of the whole-board builds), crops
`work/schematic/xp/A_ldo_fix.png`, `B_ldo_fix.png`. D's sheet unchanged.
