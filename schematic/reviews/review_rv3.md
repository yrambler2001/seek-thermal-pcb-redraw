# Board C schematic, phase 1: verification review rv3 after the fix round (2026-12-04)

Reviewer rv3 (brief SCH1_review, verification pass). Checked the fixed build `work/C/schematic/int2/` (pages
`work/schematic/int/C_int2-1..5.png` at 100 %, compared with the pre-fix `C_int-<n>.png`; crops from `C_int2.pdf` at
300 dpi or from the PNG at 1x into `work/schematic/rv3/`, helper `crop.py`, change maps `diff_<n>.png`), its checks
`work/C/schematic/int2/check/schcheck.json`, the templates and `C/decisions/schematic/`, the fixers' "Fix round"
sections of `c_dp.md`, `c_dm.md`, `c_du.md`, `c_dc.md`. Nothing else was changed.

Checks confirmed from `schcheck.json`: ERC 8 items, 8 accepted, 0 left, 0 stale; netlist 68 / 68 nets same pads,
0 split / 0 joined (only the pinless H1-H5 / FID1-6 missing, as before); lint 0 (174 symbols, 396 wires, 46 labels);
parity 144 items, all `net_conflict` (36 known no-net U2 balls, 108 net-name differences: 13a). Every note on the five
pages is <= 98 characters.

## Table 1: verification

| Finding | State | Note |
|---|---|---|
| rv1-1 BUCK_MODE `[3]` on C1's value | resolved | C1's Ref / Value left of the body; the `[3]` is ~470 mil clear of C1's plates (crop `rv3/p2_buck.png`). A's `turn: [T_C1]` with `fields: left` is listed in the header but not yet built in `turn:` form (A's proof still omit + re-place): look at it in phase 2 |
| rv1-2 `[4]` after TMS_SWDIO | resolved | New J1 / R3 layout: R3 right of J1 with one label column; USB_DM_CONN / USB_DP_CONN point right with nothing after their `[4]` (crop `rv3/p3_j1.png`) |
| rv1-3 `[4]` over the GND symbol | resolved | No symbol near either `[4]`; the frame is 6800 wide |
| rv1-4 mcu_power title (1.3) | resolved | "MCU supply: VDD -> U2 VDDREG / VDDIO, VDDA filter (U2A)" |
| rv1-5 P2_8 tied to ISP | resolved | "P2_7 (ISP) tied to VDD: no ISP entry at reset; P2_8 (BOOT2) tied to VDD (boot pin)" (82) |
| rv1-6 C's boot notes | resolved | "As built: boot pins all HIGH: P2_8 on VDD; P2_9, P1_2, P1_1 (unit E) open, pulled up inside" (91) and "As built: no pin boot mode is all HIGH, so the boot source must come from the OTP (BOOT_SRC)" (92); Straps frame 4800 wide, both lines inside |
| rv1-7 U5 on +2V8 vs SPIFI on VDD | resolved | The note is in `spi_flash` (83 characters), frame 4400 x 2900, clear of U5's GND text (crop `rv3/p3_spi.png`) |
| rv1-8 X1 an empty box | resolved | X1 now has the crystal body (two plates + quartz, case pins 2 / 4 no-connect); X1 / 24MHz above, 120 mil under the XTAL1 wire (crop `rv3/p3_x1.png`) |
| rv1-9 USB0_VSSA drawn as a supply | resolved | The flag moved to the USB sheet (`usb_phy` fl_vssa); `sch.py` now draws every name with VSS in the ground style, so USB0_VSSA (page 4) and VSSA (page 2) both point down as grounds. Rule text: rv3-1 |
| rv1-10 D's FB1 / B's C7 as ref maps | resolved | `buck_tps62590`: D `refs T_L1: FB1` + `turn`; `ldo_main`: B `refs T_C2: C7`, omit T_C7, `turn`. Header lists only; the A / B / D proofs were not rebuilt in that form (phase 2) |
| rv1-q1 J1 as one column (decided) | resolved | `symbols.yaml`: `Connector_Generic:Conn_01x10`; pads 1-5 run straight to U2B's TCK / TMS / TDI / TDO / RESET, C19 on the RESET_N line, pads 6-10 step down (GND, VBUS, GND, the two global labels); 10 labels instead of 15. A / B / D `symbols.yaml` need the same J1 line (dm's table, phase 2) |
| rv2-1 USB_GND_CONN in a note | resolved | "Cable ground: J2.5 -> L4 -> GND"; the net stays unnamed (`Net-(J2-Pin_5)`) |
| rv2-2 C18 is U6's cap | resolved | C18 (DNP cross on C) on its own tap of U6's VCC stub with GND under it, in `auth_mfi337`; gone from `mcu_power` and `power.yaml`; f_auth 4400 (crop `rv3/p4_auth.png`). DRAFTING 9 still lists C18 on Power: rv3-3 |
| rv2-3 camera labels at the die side | resolved | 13 local labels in one column, every one clear of its line's step (DATA7 too); die23 +600 mil, frame 7300 (x 800-8100), shutter at [9000, 2100], frame tops level, gap 300 (crop `rv3/p5_bus.png`) |
| rv2-4 FLAG+ / FLAG- global labels mid-wire | resolved | Global labels (output) at the line ends x 3200; TH2 / TH1 on 200 mil side stubs at x 2900, fields right; frame top at local -1100, TH2 245 mil under the frame line; ~470 mil free after each label for a later `[n]` (crop `rv3/p5_shutter.png`) |
| rv2-5 L3 body too narrow, stacked "[5,8]" | resolved | Width 15.24 mm; GND 5 / GND 8 are two bottom pins on a comb to one GND; D- / VBUS / D+ names ~115 mil apart; the `[3]` of USB_DP_CONN keeps ~140 mil to the L3.4 drop (crop `rv3/p4_fpc.png`). U4's stacked "(6 7)" on Power is style_sg open point 2, not part of this finding (unchanged) |
| rv2-6 two analog-ground symbols | resolved | By the tool route: VSSA and USB0_VSSA both in the generic ground style now (crop `rv3/p4_phy.png`, `rv3/p2_mcu.png`). Rule text: rv3-1 |
| rv2-7 PHY / Camera titles (1.3) | resolved | "USB PHY: USB0 D- / D+ -> U2 unit D (U2)"; Camera retitled "Camera bus and sensor supply: U2 unit E, +2V8 -> die (U3)" (the retitle option, not split) |
| rv2-8 three notes > 100 characters | resolved | 91 / 95 / 94 |
| rv2-9 net legend | resolved | "Nets: supplies by power symbols; between sheets by global labels; in a sheet wires + local labels." (98) |
| rv2-10 FID4-6 too near the frame line | resolved | FID4-6 values ~220 mil above the Mechanical frame's bottom line, FID1-3 ~227 mil under H4 / H5's texts (crop `rv3/p1_mech.png`) |
| rv2-11 S304_full U3.4 | resolved | `die23` header: a 200 mil stub from U3.4 with a local label U3_4 (no TP, no no-connect) |
| rv2-12 UNK note only on C | resolved | `note_die` in `die23` ("As built: the sensor is a bare die bonded to the board, part unknown (UNK = function unknown)", 93, no ref); C's own note removed; page 5 shows it once |
| Decision 1: designer's labels | resolved | Netlist: `/Camera/CAM_*` (13), `/MCU/SPIFI_*` (6), `/USB/USB0_DM`, `USB0_DP`, `USB0_ID`; FLAG+ / FLAG- global. Unnamed as decided: `Net-(U2E-P2_0)` etc. (series-part stubs), `Net-(U4-SW)` / `Net-(U4-FB)`, `Net-(U2B-XTAL1)` / `XTAL2`, `Net-(U2D-USB0_RREF)`, `Net-(J2-Pin_5)`, `Net-(TP5-Pad1)` (C's U3.4) |
| Decision 2: ERC flags | resolved | USB0_VDDA3V3 / USB0_VSSA flagged in `usb_phy`, CAM_VCC21 / 19 / 2 in `die23` where R2 makes them; the Power frame keeps 7 flags in power-tree order (VBUS, VIN, VIN_A, VDD, VDDA, VSSA, GND), frame 5300 wide; ERC 8 = the 8 `pin_to_pin`, all in `erc_accepted.yaml`, 0 left. Rule text: rv3-2 |
| Decision 3: `turn:` instead of omit + re-place | partly (as planned) | Every template header now gives its deltas as `refs:` / `turn:` / `omit` (8-pin arrays stay omit + own part: `turn` is 2-pin only). Proofs rebuilt in `turn:` form for `mcu_system`, `spi_flash` (dm), `usb_phy` (du, A), `cam_mcu`, `shutter`, `die23` (dc); `buck_tps62590`, `ldo_main`, `mcu_power` are header-only (dp): phase 2 |

Counts: 26 items: **25 resolved, 1 partly** (decision 3, the phase-2 part as planned), **0 not**.

## Table 2: new findings

Nothing new shows at 1x on the five pages: no moved block touches another (row gaps 300 mil, the new frames keep
200 mil to their contents), no `[n]` lands on anything, every label column is straight (U2B / R3 / SPIFI / USB0 /
CAM), no note is over 100 characters, no wire runs through a text (lint 0, and by eye). The three items below are
rule or plan texts the fixes made stale; they matter for the phase-2 drafters, not for C's pages.

| id | Page, zone, refs | Severity | Rule | What is wrong | What to do | Crop |
|---|---|---|---|---|---|---|
| rv3-1 | DRAFTING "Schematic style" 4.1 (pages 2 B8 VSSA, 4 B5 USB0_VSSA) | minor | 4.1 | The rule still says KiCad's own `power:VSSA` is used for VSSA. Since the rv1-9 / rv2-6 tool change, `sch.py power_symbol_for` draws every name with GND or VSS as `power:GND` carrying the name (VSSA, USB0_VSSA). The pages are consistent, the rule is not: a drafter following 4.1 who writes `symbol: "power:VSSA"` would bring back two analog-ground styles | In 4.1, take VSSA out of the "KiCad's own symbol" list and add "names with GND or VSS: the GND style with the name (KiCad's own only for GND, GNDA ...)", as the tool's comment in "Schematic decision files" already says | - |
| rv3-2 | DRAFTING 4.5; page 4 A4 (USB0_VDDA3V3 flag), page 5 A2-B2 (CAM_VCC flags) | minor | 4.5 | 4.5 still says "All flags of a board sit in one frame". After decision 2 the flags of rails made on the USB / Camera sheets sit where the rail is made, and they are drawn two ways: USB0_VDDA3V3's flag is on a stub up beside its power symbol, the three CAM_VCC flags hang down from their rails. Both read cleanly at 1x | Text only, redraw nothing: in 4.5 add "a rail made on a sheet without the flags frame (USB0_VDDA3V3 / USB0_VSSA in `usb_phy`, CAM_VCC<n> in `die23`) takes its flag where it is made, on a 200 mil stub on the rail's free side". Turning `usb_phy`'s flag down to match the Camera sheet does not fit: U2D's body is ~400 mil under the rail | `work/schematic/rv3/p4_phy.png`, `p5_supply.png` |
| rv3-3 | DRAFTING section 9, family sheet plan, rows 2 (Power) and 4 (USB) | minor | 9, 8 | The plan still lists C18 on page 2 Power ("B: ... C18", "C: ... C18 (DNP)"). After rv2-2 it is U6's cap in `auth_mfi337` on page 4. B's phase-2 drafter reads this table | Row 2: drop C18 from B and C. Row 4: B "+ J6; U6, R10, R11, C18", C "U6, R10, R11, C18 (DNP)". In the Power row's block list, "ERC power flags" could say "(USB0 / CAM_VCC flags on their own sheets)" | - |

Counts: **error 0, major 0, minor 3** (all rule / plan text).

## Seen, not from the fixes (not counted)

The same in the pre-fix build and outside the fix list: U4's stacked pin numbers draw as a turned "(6 7)" next to the
GND pin (Power A2, style_sg open point 2), and the stock `Memory_Flash:W25Q32JVSS` symbol's "GND" pin name touches the
"HOLD/RESET/IO3" text inside U5's body (MCU C5, crop `work/schematic/rv3/p3_u5_1x.png`). Both are symbol items; they
can wait until open point 2 is fixed.

## What is good

The fixes landed cleanly and the netlist did not move (68 / 68, 0 split / 0 joined). The MCU sheet reads better than
before: the debug lines run straight from U2B to J1 with one label column, the reset RC is on the RESET_N line, and R3
is one tidy array with a comb. The camera bus has a single label column clear of every step. The shutter block is now
the same on all four boards. C18 sits where the PCB has it. The ESD part's names read cleanly, and the crystal looks
like a crystal. The drafters' staircase for J1's pads 6-10 (VBUS turned up under the GNDs) is a fair answer to a
supply pin between two grounds in one column. It has no crossing and needs no change.
