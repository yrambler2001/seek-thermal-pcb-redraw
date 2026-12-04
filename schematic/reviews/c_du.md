# Board C schematic, phase 1: sheet USB (page 4) and the Overview (page 1) (drafter du, 2026-12-04)

Briefs: `SCH1_common.md`, `SCH1_drafters.md` section du. Files written:

| File | What |
|---|---|
| `C/decisions/schematic/sheets/usb.yaml` | the USB sheet: three template placements, nothing else |
| `C/decisions/schematic/sheets/root.yaml` | the Overview: frames Sheets / Board / Mechanical, notes, H1-H5, FID1-FID6 |
| `schematic_common/templates/usb_fpc.yaml` | Connector + ESD (J2, L3, L4) |
| `schematic_common/templates/usb_phy.yaml` | USB PHY (U2 unit D, L6, L7, C13, R22) |
| `schematic_common/templates/auth_mfi337.yaml` | Authentication (U6, R10, R11) |
| `work/schematic/du/` (git-ignored) | private builds: `C_sch/`, proofs `B_sch/`, `D_sch/`, `A_sch/`; PDFs / PNGs |

`schematic.yaml` and `symbols.yaml` are unchanged (no change needed).

## 1. The USB sheet (A3)

| Frame (title) | At / size (mil) | Parts | Drawing |
|---|---|---|---|
| USB connector and ESD: J2 -> USB0 (L3) | [700, 1200] 4300 x 3100 | J2, L3, L4 | J2 at the left (mirrored, pins facing right); D- / D+ run straight through L3 on the same rows; taps up / down to the global labels `USB_DM_CONN` / `USB_DP_CONN` (J1's pads on MCU); VBUS power symbols at J2.1 and at L3's VBUS pin; J2.5 -> L4 -> GND; ID goes down and under L3 (L3's ID pin joins it from below), then up and straight across to U2's USB0_ID; J2.MP no-connect + note "As built: J2's two tabs (MP) are not joined to any net" |
| USB PHY: U2 unit D, USB0 analog supply, RREF | [5300, 1200] 4000 x 3100 | U2 unit D, L6, L7, C13, R22 | D- / D+ / ID enter straight from the left frame; USB0_VBUS by a VBUS power symbol on a stub; R22 12k from RREF to GND; +2V8 -> L6 -> USB0_VDDA3V3 rail above the unit (named by a power symbol on a stub after L6), comb to D1 / D2, C13 at the rail end; D3 / F2 comb -> L7 -> GND, USB0_VSSA power symbol at the D3 stub; USB1 (E9 / E10) no-connect; note "As built: USB0_VDDA3V3 is fed from +2V8, below the datasheet's 3.0 V minimum" |
| Authentication: I2C0 -> MFi coprocessor (U6) | [700, 4600] 3700 x 2900 | U6, R10, R11 | global labels `I2C0_SDA` (bidirectional), `I2C0_SCL`, `CP_RST` (input) in one column at the left; SDA enters one row higher so R11 (on SCL) rises to VDD without crossing it; pull-ups vertical, VDD on top; U6 VCC / GND by power symbols on stubs; pins 3-5 no-connect; note "U6 RST (CP_RST): selects the I2C address at reset, later a warm reset" (Apple's Table 2-1) |

Signals leaving the sheet: `USB_DM_CONN`, `USB_DP_CONN` (J1 on MCU), `I2C0_SDA`, `I2C0_SCL`, `CP_RST` (U2 unit G on MCU;
dm's sheet has `CP_RST` as output). Supplies: VBUS, +2V8, VDD, GND, USB0_VDDA3V3, USB0_VSSA by power symbols (dp's
ERC flags frame has VBUS, USB0_VDDA3V3, USB0_VSSA).

## 2. The Overview (root)

| Frame | Content |
|---|---|
| Sheets [700, 1200] 10300 x 2100 | the four sheet symbols (schematic.yaml) + one contents line under each ("Buck U4, LDO U1, U2 supply pins" ...) |
| Board [700, 3600] 10300 x 3500 | what C is (complete main board, LPC4330 + the 23-land die on board, USB, MFi); the split variant (A + S304_full / S304_half, or D + S304_full_27); the power tree, one line per rail from `C/decisions/nets.yaml` (VBUS, VIN, VDD 2.28 V, VIN_A, +2V8, VDDA / VSSA, USB0_VDDA3V3 / USB0_VSSA, CAM_VCC2 / 19 / 21, USB_GND_CONN); the net legend; U2's unit map |
| Mechanical [11300, 1200] 4500 x 2100 | H1-H5 (MountingHole, no net), FID1-FID6 (Fiducial): no pins, no nets |

## 3. Templates

Refs `T_` + C's ref; nets = C's names; origin = the frame's top-left; each frame, note and cross-frame wire has an `id`.

| Template | Boards | Refs (uses) | Labels / power nets | Notes |
|---|---|---|---|---|
| `usb_fpc` | A, B, C | T_J2 `Conn_01x05_MountingPin`, T_L3 `family:ECMF02-4CMX8`, T_L4 `Device:FerriteBead` | USB_DM_CONN, USB_DP_CONN (global), VBUS, GND | its wires `w_dm`, `w_dp`, `w_id` end on `U2.E2 / E1 / F1` (written as U2, not T_U2: U2 is in usb_phy): place usb_phy at **this at + [4600, 0]** (the tool refuses a misplaced pair: the wire turns diagonal) |
| `usb_phy` | A, B, C, D | T_U2 unit 4, T_L6 / T_L7 `Device:FerriteBead`, T_C13 `Device:C`, T_R22 `Device:R` | VBUS, +2V8, USB0_VDDA3V3, USB0_VSSA, GND | USB0_DM / DP / ID balls left bare (wired by usb_fpc or the board); GND / VDD of 2-pin parts attached as `T_X.pin`, so `omit` of a part removes its symbol too |
| `auth_mfi337` | B, C | T_U6 `family:MFI337S3959`, T_R10 / T_R11 `Device:R` | I2C0_SDA, I2C0_SCL, CP_RST (global), VDD, GND | D's MFI343 block (R6 / R7 to +2V8, no RST) stays D's own |

Deltas per board (checked against each board's `nets.yaml` / parts):

| Board | usb_fpc | usb_phy | auth_mfi337 |
|---|---|---|---|
| A | as C (L4's value 120R@100MHz comes from A's parts) | **R22's pads are the other way round** (pad 1 = USB0_RREF): `omit: [T_R22]`, own R22 rot 0 at [5800, 3150] (C's sheet coordinates), wire U2.F3 -> [5800, 2900] -> R22.1, GND at R22.2 | not used |
| B | + J6 (5-way lands, J2's nets; sheet coordinates with usb_fpc at [700, 1200]) below J2, turned 180 (pins 5..1 top to bottom: its ID / cable-ground wires nest inside J2's, no crossing): J6.5 -> [2300, 3500] -> [2300, 2800] -> L4.2, J6.4 -> the ID corner [2500, 3600], J6.3 / J6.2 global labels USB_DP_CONN / USB_DM_CONN, J6.1 VBUS power symbol; `omit: [f_conn, n_mp]`, own taller frame + the MP note | as C | as C (B's CP_RST comes from U2 G1, unit E: same global label) |
| D | not used (own USB-C block: P1, U7, U3, R5, FB2) | T_L6 -> FB4, T_L7 -> FB5, T_C13 -> C4 (100nF); D's C13 4.7uF on the rail extended from C4.2 to local [4000, 600]; NC flag on U2.F1 (USB0_ID open); `omit: [f_phy]` + a wider frame; D's block wires U2.E2 / E1 | not used (own block) |

Proofs (private sch-dirs, `tools/sch.py <B> --work du_<B>` + `tools/schcheck.py <B> --work du_<B> --no-erc --no-parity`):

| Board | Placed | Tool | Netlist (nets the templates draw) | Lint |
|---|---|---|---|---|
| B (`work/schematic/du/B_sch`) | usb_fpc + usb_phy + auth_mfi337 + J6 | 0 errors (warnings: parts not placed) | 16 nets same pads, **0 split, 0 joined**, 0 pins without pad | 0 |
| D (`work/schematic/du/D_sch`) | usb_phy + C13 + NC U2.F1 | 0 errors; 2 warnings U2.E2 / E1 "nothing attached" (D's USB-C block not drawn) | **0 split, 0 joined** | 0 |
| A (`work/schematic/du/A_sch`, extra: R22 swap) | usb_fpc + usb_phy, own R22 | 0 errors | **0 split, 0 joined** | 0 |

## 4. Checks on C (`tools/sch.py C --work du`, `tools/schcheck.py C --work du`)

| Check | Result |
|---|---|
| Tool | 0 errors; 62 warnings: parts of the other sheets not placed + 3 empty sheets; none about my parts |
| Lint | **0 problems, 0 style notes** |
| Netlist | 0 split, 0 joined; every pad of J2, L3, L4, L6, L7, C13, R22, U6, R10, R11 and U2 unit D on its PCB net; 5 names differ, all "unnamed" (13a): USB0_DM -> `Net-(U2D-USB0_DM)`, USB0_DP -> `Net-(U2D-USB0_DP)`, USB0_ID -> `Net-(J2-Pin_4)`, USB0_RREF -> `Net-(U2D-USB0_RREF)`, USB_GND_CONN -> `Net-(J2-Pin_5)` (`work/C/schematic/du/names_map.yaml`) |
| Parity | on my parts only those 5 name differences; no wrong footprint / value; the 7 no-net pins (J2.MP x2, U2.E9 / E10, U6.3-5) filtered as known |
| ERC | 12 items, all from the partial build, none for `erc_accepted.yaml`: power_pin_not_driven x6 (GND, VBUS, VDD, +2V8, USB0_VDDA3V3, USB0_VSSA: driven by U1 OUT / dp's PWR_FLAGs at integration); pin_not_driven U6 RST and isolated_pin_label CP_RST (U2 G4 on the MCU sheet); U2's other units missing (4) |

Note for the checker (tc): the netlist section lists the placed pinless symbols H1-H5 / FID1-FID6 as "part_missing (no
pin at all)"; parity is silent on them. Placed pinless parts could be filtered.

## 5. Rules, and where I bent one

- 3.2 (at most 3 bends): the ID net's path J2.4 -> U2.F1 turns 4 times around L3; each wire between nodes has at most
  2 bends (J2.4 -> the L3.4 join, the join -> U2.F1). L3's body sits in the line, so a straight ID is impossible; a
  label pair would be the alternative.
- 4.2: VBUS has two power symbols in the connector block (J2.1 and L3's VBUS pin): a wire between them would cross the
  USB_DM_CONN tap.
- The style guide's template table (section 8) still lists `usb_fpc` with U2 unit D / L6 / L7 / C13 / R22; the brief
  split it into `usb_fpc` + `usb_phy` (D uses only usb_phy). The table needs that update (orchestrator).
- Seen at 1x, not mine: L3's stacked GND number "[5,8]" draws as a turned "(5 8" below the body (as U4's, style_sg
  open point 2); L3's small body shows D- / D+ and the vertical VBUS / GND names close together (readable).
- Tool idea (optional): a per-placement 180-degree flip of a 2-pin part would let A keep usb_phy whole instead of
  redrawing R22.

## 6. Questions for the user

1. USB sheet, PHY frame (C2-C3), nets USB0_DP / USB0_DM: drawn as plain wires (short, one wire each), so the PCB
   names become `Net-(U2D-USB0_DP)` / `Net-(U2D-USB0_DM)`. Local labels would give `/USB/USB0_DP` / `/USB/USB0_DM`
   instead. Keep plain wires, or label the USB pair?

## 7. Pictures

`work/schematic/du/C_du-1.png` (Overview), `work/schematic/du/C_du-4.png` (USB), PDF `work/schematic/du/C_du.pdf`;
proofs `work/schematic/du/B_du-2.png`, `work/schematic/du/D_du-2.png`.

## Fix round (after reviews rv1 / rv2, 2026-12-04)

| Item | Change | Where |
|---|---|---|
| Labels (decided) | local labels USB0_DM / USB0_DP / USB0_ID in one column at local x 200 of the PHY frame (on usb_fpc's wires; ids l_dm / l_dp / l_id). KiCad names: `/USB/USB0_DM`, `/USB/USB0_DP`, `/USB/USB0_ID`; USB0_RREF and the cable ground stay unnamed (decided) | `usb_phy` |
| rv2-2 C18 | U6's VCC bypass cap: T_C18 rot 180 at local [3700, 1050] on its own tap [3000, 900] of U6's VCC stub, GND under it (omit T_C18 drops cap, tap and GND); U6's fields moved to the body's lower right (the tap crossed them); block shifted 200 mil right (the intersheet references of the left labels now keep ~280 mil to the frame); f_auth 3700 -> 4400 | `auth_mfi337`, `usb.yaml` refs `T_C18: C18` |
| ERC flags | PWR_FLAG on USB0_VDDA3V3 (stub up beside the name stub, after L6) and on USB0_VSSA (stub up from the D3 stub, after L7), ids fl_vdda / fl_vssa; L6 / +2V8 moved 200 mil left to make room | `usb_phy` |
| rv2-5 ECMF02 | `ECMF02-4CMX8.yaml`: width 10.16 -> 15.24; the stacked GND [5,8] split into two bottom pins GND 5 / GND 8 (pin order kept); `sch.py --lib --gallery`: 12 symbols, 0 errors, 0 warnings. usb_fpc: L3 moved 300 mil right (L3.4 drop at x 3100, so the USB_DP_CONN label's "[3]" keeps ~150 mil), the two GND pins to one GND symbol by a comb, frame 4300 -> 4600, usb_phy now at usb_fpc + [4900, 0]. D's U3 (same symbol) gets the two GND pins too | symbol, `usb_fpc` |
| rv2-1 | power-tree line "Cable ground: J2.5 -> L4 -> GND" (no net name) | `root.yaml` |
| rv2-7 | PHY title "USB PHY: USB0 D- / D+ -> U2 unit D (U2)"; the other two titles were already in the 1.3 form | `usb_phy` |
| rv2-8 | the three long notes shortened (91 / 95 / 95 characters) | `root.yaml` |
| rv2-9 | legend "Nets: supplies by power symbols; between sheets by global labels; in a sheet wires + local labels." (98) | `root.yaml` |
| rv2-10 | FID rows y 2800 / 3100 -> 2700 / 3000 (FID4-6 values ~220 mil above the frame line) | `root.yaml` |
| rv2-6 | nothing from me; checked after the tool change landed: USB0_VSSA now draws as a ground symbol (rebuild: 0 errors, netlist 68 / 68, lint 0) | - |
| A's R22 | the template description now says `turn: [T_R22]` (tested), not omit + re-place | `usb_phy` |

Checks:

| Build | Result |
|---|---|
| C private (`--work du`, my two sheets only) | tool 0 errors; lint 0; netlist 0 split / 0 joined (every pad of my parts incl. C18 on its net); ERC only the partial-build items (GND / VBUS / VDD / +2V8 not driven, U6 RST / CP_RST, U2's other units) |
| C full check (`--work du_full`: my sheets + read-only copies of the current power / mcu / camera sheets) | tool 0 errors, 0 warnings; **netlist 68 / 68 same pads**, 0 split / 0 joined; lint 0; ERC 8 = the decided pin_to_pin items (MCU, U2 balls tied to VDD / GND); no pin_not_connected left for my flags |
| Proofs | B (usb_fpc + usb_phy + auth_mfi337 with C18 100nF + J6), A (turn: [T_R22]), D (usb_phy; l_dm / l_dp / l_id omitted because D's USB-C block is not drawn in the proof): all 0 errors, 0 split / 0 joined, lint 0 |

Looked at at 1x (`work/schematic/du/Cfull-4.png`, `-1.png`): intersheet references "[3]" clear the L3.4 drop and the
auth frame; the PWR_FLAG texts clear U2's body and the USB0_VDDA3V3 text (~140 mil); L3's names read cleanly. Files:
`C/decisions/schematic/sheets/usb.yaml`, `root.yaml`; templates `usb_fpc`, `usb_phy`, `auth_mfi337`; symbol
`ECMF02-4CMX8.yaml`.

## Round 1b (order codes, drafter du2, 2026-12-04)

Brief `SCH1b_drafters.md`: Reference / Value / MPN now print under every coded part (tx2). Private build
`work/C/schematic/du2` from `work/schematic/du2/C_sch/` (a copy of `C/decisions/schematic/`); sheets copied back to
`C/decisions/schematic/sheets/usb.yaml`, `root.yaml`. No `hide: [MPN]`, no smaller or turned text.

What the codes broke on my sheet (1x): R22's code ran onto U2D's body and the USB1 pin names; C13's 18-character code
ran past the PHY frame line; L7's code ended 70 mil from that line; R11's code crossed SDA's drop to U6.2; R10's / R11's
codes sat 25 mil over their own signal wires; L4's code ended 95 mil from the ID drop.

| Template / sheet | Moved (local mil) | Why |
|---|---|---|
| `usb_phy` | U2 unit D 600 right ([1800, 1500] -> [2400, 1500]); R22 to [1200, 1950] with `fields: left` (300 mil from the RREF ball, its three texts under the USB0_* labels); VBUS sense symbol on a 200 mil stub at [1300, 1200]; L6 to [2700, 600], +2V8 at [2300, 600] (a 20-character code under L6 clears U2D's Reference / Value: D's FB4 code is 16); rail: flag stub [3100], comb [3600], name stub USB0_VDDA3V3 [3800] (after the comb now: the two texts 200 mil apart); C13 at the rail end on a 100 mil drop ([4000, 850]); L7 / USB0_VSSA / its flag 600 right; frame 4000 -> 5300 wide | R22's code off U2; C13's / L7's codes inside the frame (>= 260 mil); the drop keeps C13's texts 125 mil under the rail, so D can run the rail on past it |
| `usb_fpc` | L4 to [700, 1850] on a 100 mil drop from J2.5's wire (corner [700, 1600]); the ID drop x 1800 -> 1900 | L4's code 300 mil from the ID drop; B's J6.5 joins at the corner without passing over L4's texts |
| `auth_mfi337` | each pull-up on a 100 mil stub above its line (texts 125 mil clear); block 200 lower (R10's VDD clear of the title); U6 400 right ([3400, 1700]: SDA's drop at x 2900, 230 mil past R11's code); C18 to [4100, 1250] (B's 100nF code); frame 4400 x 2900 -> 5400 x 3100 | R11's code no longer crosses SDA; R10 / R11 codes off their wires |
| `usb.yaml` | placements unchanged (usb_fpc [700, 1200], usb_phy [5600, 1200] = + [4900, 0], auth [700, 4600]) | - |
| `root.yaml` | legend line "Parts: Reference, Value and order code (MPN). No code: H, FID, TP, TH, J1 pads, die U3, DNP C18."; Board frame 3500 -> 3700 high | the reader of page 1 learns what the third (magenta) line is |
| `root.yaml` (review rv4-6) | second legend line "Order code printed once: U2's under U2A (Power); J2, L3, U6: the Value is the code." at [1000, 7100], U2 units line to 7300, Board frame 3700 -> 3900 high; rebuilt: tool 0 / 0, lint 0, ERC 8 accepted, netlist 68 / 68 | a reader looking for U2's code on pages 3-5 finds where it is |

Template descriptions updated: B's J6 (rot 180 at local [300, 2700]; J6.5 -> [1700, 2500] -> [1700, 1600] -> the
corner [700, 1600]; J6.4 -> [1900, 2600] -> the ID corner [1900, 2400]; frame 3600 high), D's C13 (rail from the
corner [4000, 600] to [5200, 600], C13 rot 180 at [5200, 850], frame 6600 wide). A: `turn: [T_R22]` as before.

Lint (`schcheck.py`; my sheets only):

| Build | Before (round-1 templates) | After |
|---|---|---|
| C, USB | 2 (R22 code on U2D body, on pin name USB1_DP) + the 1x issues above | **0** |
| C, Overview | 0 | **0** |
| Proof B (`work/schematic/du2/B_sch`, + J6) | 0 (placements only: the round-1 J6 wires no longer fit) | **0** |
| Proof D (`D_sch`, + C13, NC U2.F1) | 1 (U2D Value over FB4's code; placements only) | **0** |
| Proof A (`A_sch`, `turn: [T_R22]`) | 0 | **0** |

Checks: C (`--work du2`): tool 0 errors (1 warning, on the Power sheet: not mine); ERC 8, all accepted, 0 left;
netlist **68 / 68 same pads, 0 split, 0 joined**, names 0 of 68 differ; parity 0 left. Proofs (`--work du2_B`,
`du2_D`, `du2_A`): 0 tool errors (warnings: parts not placed; on D U2.E2 / E1 "nothing attached", D's USB-C block not
drawn); 0 split / 0 joined; every net's pad set and KiCad name equal to the round-1 template build of the same
placements (B 22 nets, D 11, A 15; J6 / D's C13 only add pads to existing nets). On a proof sheet U2 unit D is U2's
only unit, so it prints U2's code (`LPC4330FET100,551`) above its body; the layout holds that too (lint 0); on the
real boards the code goes on U2A (Power).

Pictures (150 dpi): `work/schematic/du2/C_du2-4.png` (USB), `C_du2-1.png` (Overview), proofs `B_du2-2.png`,
`D_du2-2.png`, `A_du2-2.png`; before `C_du2_before-4.png`. Looked at at 1x: every code readable, >= 100 mil from any
text, wire, body or frame line.
