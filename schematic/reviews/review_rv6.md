# Board D schematic, phase 2: senior-designer review rv6 (all five pages), 2026-12-04

Reviewer rv6 (brief SCH2_review, common part + section rv6). Checked the integrated build `work/D/schematic/int/`
(pages `work/schematic/sc2int/D_int-1..5.png` at 100 %, 150-600 dpi crops from `D_int.pdf`), the check log
`work/schematic/orch/sc2_check_D.log`, `D/decisions/schematic/` (sheets, symbols, `erc_accepted.yaml`),
`D/decisions/nets.yaml`, D's parts files, the family symbols `CX60-24S-UNIT`, `FSUSB42UMX`, `ECMF02-4CMX8`,
`MFI343S00176`, the templates, C's finished pages `out/review_sch_C/C_schematic.pdf` and A's integrated pages, the
drafters' reports sc2_xp / xm / xu / xd / xa, reviews rv1-rv4, and the PCB (`out/D/D.kicad_pcb`, copied and exported
read-only to `work/schematic/rv6/pcb/`). Nothing in the decisions, templates or tools was changed. Helpers and crops
(git-ignored): `work/schematic/rv6/` (`crop.sh` = pdftoppm crop in page mil, `fields.py` = every placed symbol's
shown fields vs the parts files; rv4's `frames.py` / `near.py` copied and run on D).

Not reported again (decided / known): the 10 accepted `pin_to_pin` items; P1's shell as one stacked SHIELD pin with a
no-connect; net names `/<sheet>/NAME` and `Net-(...)` (13a); U4's turned stacked "(6 7"; U5's GND pin name by the
HOLD text (stock symbol); R fields at KiCad's stock 50-65 mil from their own line; the label pairs and unnamed nets
decided on C.

## 1. What was verified (correct)

- **Connections**: schcheck 70 / 70 PCB nets same pads, 0 split, 0 joined; I re-read page 4 pin by pin against
  `nets.yaml`: P1 VBUS [A4, A9, B4, B9] -> VBUS; CC A5 -> R5 (label pair USB_CC) -> cable ground; D- A7 / D+ A6 ->
  U7.1 / U7.2 (USB_DM_CONN / USB_DP_CONN, also J1.10 / J1.9); U7.7 / U7.6 -> U3.2 / U3.3 (USB_DM_SW / USB_DP_SW);
  U3.7 / U3.6 -> U2.E2 / E1; U7.9 VCC + U7.10 SEL + U3.1 + U2.E3 on VBUS; U7.8 /OE, U7.3, U3.4 ID, U3.5 / U3.8 on GND;
  cable ground P1 [A1, A12, B1, B12] + R5.1 -> FB2 -> GND; FB4 / C4 / C13 / FB5 / R22 as `nets.yaml`; U6 A1 SCL /
  B1 SDA / A2 VCC / B2 GND with R6 / R7 2.2k and C5 to +2V8. No-connects only on no-net pads (P1 B5, B6, B7, A8,
  B8, the 8 SuperSpeed contacts, S1-S4; U7.4 / U7.5; U2.F1, E9, E10; J3.14; E8; port pins of unit G).
- **Datasheets**: FSUSB42 (onsemi Rev. 3, p.2 Fig 2 + pin table, UMLP numbering): 1 D+, 2 D-, 3 GND, 4 HSD1-,
  5 HSD1+, 6 HSD2-, 7 HSD2+, 8 /OE, 9 VCC, 10 SEL = the symbol; truth table SEL HIGH + /OE LOW -> D = HSD2 (the
  note is right); VCC 2.4-4.4 V recommended, 5.6 V abs. max (p.3; the note quotes the range right). ECMF02-4CMX8
  (DS8677): 1 VBUS, 2 / 3 D- / D+ connector side, 4 ID, 5 / 8 GND, 6 / 7 D+ / D- transceiver side = the symbol and
  its flow (U7 side left, U2 side right). CX60-24S-UNIT (Hirose ADC3-631979, plug interface front view): every A / B
  contact name = the symbol (B5 VCONN, B6 / B7 no contact); Rd on CC A5 = 5.1k (`ERJ-2GEJ512X` = 5.1k) makes the
  board a sink: the note is right. MFI343S00176: the user's ball list = the symbol. LPC4330: I2C0 pads D6 / E6 type
  [10] (open-drain, 5 V tolerant); Table 5 has no pin boot mode with P2_9 = P2_8 = HIGH (the MCU notes are right).
- **Fields**: `fields.py`: all 54 D parts placed (U2 in its 7 units), every shown Value and order code = the parts file (0
  mismatches); U2's code once (U2A); P1, U3, U6 print the Value only (= code); only J1 has no code (the Overview
  legend says so). Frames / near checks: nothing new beyond the accepted stock offsets.
- **J1 pad map** (MCU A6-A7): matches the PCB: J1 on F.Cu, rot 0, 2 x 5 round lands d 35.2 mil = 0.89 mm at 50 mil
  = 1.27 mm, pad 1 the octagon top-left, rows 1-2 / 3-4 / 5-6 / 7-8 / 9-10 downward, right of U2's lower-right corner
  at the right board edge (`work/schematic/rv6/pcb/j1zoom.png` vs `z_j1.png`); names = the PCB nets; pin-1 dot; title
  "J1 pads, top view, 1.27 mm pitch"; the two caption lines are true.
- **D's own deltas**: FB1 / FB3 on Power in place of L1 / L27 (VIN named at FB1's output, VIN_A after FB3); J3.4
  +2V8 by a power symbol, J3.14 no-connect, no FPA_EN line, E8 no-connect; port 6 drawn as built (H7, G5, F9, C9 to
  GND; F6, F8 to VDD); the Overview power tree line by line = `nets.yaml`; outline 16.2 x 24.3 mm, 0.8 mm, 6 layers
  (`board.yaml`, the PCB's Edge.Cuts); D pairs with S304_full_27 (SENSORS.md), whose P3.22 is +2V8 and P3.20 / P3.18
  FLAG+ / FLAG- (= J3.4 / J3.6 / J3.8).

## 2. Findings

| id | Sheet, zone, refs | Severity | Rule | What is wrong | What to do (who) |
|---|---|---|---|---|---|
| rv6-1 | USB C1, P1 (symbol `CX60-24S-UNIT`) | minor | 2.4, 6.6 | The two stacked numbers at P1's bottom, "(S1 S2 S3 S4)" and "(A1 A12 B1 B12)", run into each other and the SHIELD pin's no-connect cross sits between them: at 1x one red cluster, the cross reads as if it could belong to the GND contacts (crop `work/schematic/rv6/rv6-1.png`, 1x `p4_p1bottom_1x.png`). Same class as U4's turned "(6 7" (open point 2), but here two stacks + a flag collide | Symbol (orchestrator / xd): `{gap: 3}` instead of 2 between SHIELD and GND in `CX60-24S-UNIT.yaml` (xd's own suggestion), or SHIELD on the left side's bottom; re-check that FB2 / R5's wires still end on GND |
| rv6-2 | USB A3-B3 U7, notes B2-B3 | minor | 7.2 | The as-built note gives the operating range only. A reader signing off wants the risk: 5 V is below the 5.6 V abs. max (datasheet p.3), and the whole VBUS net has no capacitor (P1, U3, U7 VCC, E3, J1.7, FB1: nets.yaml), so U7's VCC is unbypassed (crop `rv6-2.png`) | xd (`usb.yaml`): replace the second note by "As built: U7 VCC on VBUS (5 V, no bypass cap): above the 2.4-4.4 V range, below the 5.6 V abs. max" (98 characters); no frame change |
| rv6-3 | USB C2-D4, R6 / R7 / U6 (Authentication) | minor | 7.2 (as rv1-7 on the SPI flash) | D pulls I2C0 up to +2V8 (U6's supply) while U2's I/O runs on VDD 2.28 V (C pulls up to VDD): two rails on one bus, visible only by comparing sheets; the block has no note at all. It works (pads [10] are open-drain, 5 V tolerant) but the drawing should say so, as the SPI flash block does (crop `rv6-3.png`) | xd (`usb.yaml`): one note "As built: I2C0 pulled up to +2V8, U2 I/O on VDD 2.28 V (I2C0 pads: open-drain, 5 V tolerant)" (92) at [4100, 7600]; frame 2700 -> 2900 high so the note clears U6's GND text and keeps 200 mil to the frame line |
| rv6-4 | USB C1, P1 GND -> FB2 / R5 (cable ground) | minor | 5.1, 13a | Left unnamed as C's J2.5 -> L4, but on D KiCad names this net after P1's pin: `Net-(P1-GND)` (`names_map.yaml`), and the 13a sync gives the PCB that name. A net called "...GND" that is NOT GND (it sits behind FB2) misleads whoever reads the PCB or probes it; on C the same net became the harmless `Net-(J2-Pin_5)` (crop `rv6-4.png`) | Orchestrator's call; designer's fix: a local label `USB_GND_CONN` (the PCB's own name) on the cable-ground wire (xd, `usb.yaml`): the run from the R5 junction [1500, 5000] down to FB2.1 is short, so move FB2 and its GND 200 mil down and put the label on that run (`dir: right`, 100 mil clear of the R5 return wire and FB2's fields); then the Overview "Cable ground" line may name it |
| rv6-5 | Overview D1, Board frame, J3 legend line (`root.yaml`) | minor | 7.3 | "J3: every pin a global label or power symbol ..." is not true on D: J3.14 has no net and carries a no-connect flag (crop `rv6-5.png`) | xu (`D/.../root.yaml`): "J3: every used pin a global label or power symbol with the family name (pairs join J3 / P3 by name)." (100) |
| rv6-6 | MCU C1-D1, U2 unit G port 6 note | minor | 7.2 | "Unused, tied as built: P6_0, P6_1, P6_5, P6_11 to GND; P6_4, P6_9 to VDD" asserts "unused", which nothing shows; GPIOs tied to VDD read like a strap, and across the family the four balls P6_0 / P6_4 / P6_5 / P6_9 (H7 / F6 / F9 / F8, open = pulled up = 1) differ on every board: A 1 0 1 0, C 1 0 0 1, D 0 1 0 1, B 1 1 1 1 (each board's nets.yaml). That is the pattern of a board-ID strap read by firmware (the step-4 sense check said the same) (crop `rv6-q1.png`) | xm (`D/.../mcu.yaml`): drop "Unused": "As built: P6_0, P6_1, P6_5, P6_11 tied to GND; P6_4, P6_9 to VDD (the pattern differs per board)" (96). A / C's wording is C's decision: only if the user confirms an ID strap (question 1) would all four boards say so |

Counts: **error 0, major 0, minor 6.**

## 3. Accepted at 1x (drafters' documented bends; not counted)

- USB: the /OE-to-GND / SEL-to-VBUS crossing at U7 (3.5; /OE above SEL, GND down and VBUS up force one crossing in
  any drawing with this pin order); the USB_CC label pair inside the plug block (5.1: R5 returns to the cable ground
  under P1, a wire from CC would cross D- / D+); four VBUS symbols on the page (blocks join by power symbols); the
  USB_DP_SW / USB0_DP texts between the 100 mil pair lines (as C's USB0 labels); the PHY frame 3400 high to line up
  with the switch frame.
- MCU: D's port-6 VDD stubs (F6, F8) crossing the GND comb twice, each 100 mil from a comb dot: no crossing-free
  drawing exists for interleaved GND / VDD balls with supplies up and grounds down; it reads at 1x.
- Camera: J3.2's GND hook and J3.17's long GND wire (xa, as on A); the J7 / RW collinear rows now 500 mil apart
  (rv4-3 resolved on D).

## 4. What is good

Page 4 is D's own and reads like an application circuit: the D- / D+ pair runs on two straight lines from the
plug through the switch and the ESD / common-mode filter into U2's USB0 balls, the VBUS rail feeds U7 and U3 from one
horizontal wire, each odd fact of the original (U7 on 5 V, the crossed D+ / D- pins, ID on GND, the open shell, the
2.8 V USB0 supply) has its one-line as-built note, and every note checks against the datasheets. The PHY and
authentication blocks are C's blocks (same geometry, D's parts), so a reader of C reads D at once. Power, MCU and
Camera are the family's pages with D's deltas cleanly placed (FB1 / FB3, J3.4 +2V8, J3.14 open, port 6), the J1 pad
map is the board's own field in top view and correct pad for pad, every order code is the part's, ERC / netlist /
lint are clean. The sheet is ready to sign once the six small items are done.

## 5. Question for the user

1. **Port 6: board-ID strap?** (MCU C1-D1, crop `work/schematic/rv6/rv6-q1.png`). D ties P6_4 / P6_9 to VDD and
   P6_0 / P6_5 to GND; A, B and C tie the same four balls in a different pattern each (A 1 0 1 0, B 1 1 1 1, C 1 0 0
   1, D 0 1 0 1, open = 1). Does the firmware read these as a hardware ID? a) yes / probably: the notes on all four
   boards say "board-ID strap (P6_0, P6_4, P6_5, P6_9)" instead of "unused"; b) unknown: keep "as built" without
   "unused" (rv6-6).
