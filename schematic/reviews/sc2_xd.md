# Phase 2: board D, sheet USB (page 4), and template `usb_phy` (drafter xd, 2026-12-04)

Briefs: `SCH2_common.md`, `SCH1_common.md`, `SCH2_drafters.md` section xd. Files written:

| File | What |
|---|---|
| `D/decisions/schematic/sheets/usb.yaml` | D's USB sheet: three own blocks + the `usb_phy` placement |
| `schematic_common/templates/usb_phy.yaml` | description / header only (D's placement recorded); no drawing change |
| `work/schematic/xd/` (git-ignored) | private sch-dir `D_sch/`, a check copy `D_full_sch/` (pilot proof sheets of Power / MCU / Camera + mine), PDFs / PNGs |

`D/decisions/schematic/schematic.yaml` and `symbols.yaml`: unchanged, nothing needed.

## 1. D's USB sheet (A3)

Signal path left -> right on one line: the D- / D+ pair runs straight at y 2500 / 2600 from P1 through U7 and U3 to
U2's USB0_DM / USB0_DP balls, across two frame gaps (style 1.4: main path, two wires).

| Frame (title) | At / size (mil) | Parts | Drawing |
|---|---|---|---|
| USB-C plug: cable -> D- / D+ (P1) | [700, 1200] 2900 x 5100 | P1, R5, FB2 | P1 left, contacts facing right; VBUS by a power symbol on a stub; CC on a stub to a local label `USB_CC`; D- / D+ straight on to U7 with taps up / down to the global labels `USB_DM_CONN` / `USB_DP_CONN` (J1's USB pads on MCU); the unused contacts (VCONN, TX / RX, SBU, B6 / B7, shell) no-connect; cable ground: P1's GND contacts -> FB2 (vertical, as C's L4) -> GND, R5 hangs from it with the second `USB_CC` label on top. Notes: "R5: Rd 5.1k on CC, the board is a USB sink"; "As built: P1's shell (S1-S4) is not joined to any net" |
| USB switch and ESD: D- / D+ -> USB0 (U7, U3) | [3900, 1200] 4100 x 3400 | U7, U3 | a VBUS rail over U7 (VCC) and U3 (VBUS TVS), named at its left end; U7: /OE to GND, SEL to its own VBUS symbol; HSD1+ / HSD1- no-connect; the pair U7 -> U3 labelled `USB_DM_SW` / `USB_DP_SW` (local); U3's ID to GND, its two GND pins by a comb (as C's L3). Notes: "U7 always on (/OE on GND); SEL on VBUS selects HSD2"; "As built: U7 VCC on VBUS (5 V), above the datasheet's 2.4-4.4 V range" (FSUSB42 recommended operating conditions; abs. max 5.6 V); "As built: U7's D+ / D- pins carry D- / D+ on both sides (no swap)"; "As built: U3's ID line (pin 4) tied to GND" |
| USB PHY: USB0 D- / D+ -> U2 unit D (U2) | [8300, 1200] 6600 x 3400 | U2 unit D, FB4, FB5, C4, R22, C13 | template `usb_phy` (below) + D's C13 4.7uF on the rail beyond C4 + a no-connect on U2.F1 (USB0_ID open on D); the template's note re-placed at the frame's bottom |
| Authentication: I2C0 -> MFi coprocessor (U6) | [3900, 4900] 5400 x 2700 | U6, R6, R7, C5 | D's own block on auth_mfi337's geometry (same offsets): `I2C0_SDA` (bidirectional) / `I2C0_SCL` (input) global labels at the left, SDA one row higher so R6 (on SCL) rises without crossing it; R7 / R6 2.2k pull-ups to +2V8 on 100 mil stubs; U6 VCC by +2V8 on a stub, C5 on its own tap of that stub (as C18 in the template), GND under each; U6's fields at the body's lower right. No RST, no NC pins (MFI343) |

Template `usb_phy` placed at [8300, 1200]: refs `T_U2: U2, T_L6: FB4, T_L7: FB5, T_C13: C4, T_R22: R22`, omit
`f_phy, l_id, n_vdda`; no `turn:` needed (D's FB4 / FB5 / C4 / R22 pads run as C's). Board-own beside it: frame 6600 x
3400, C13 rot 180 at [13500, 2050] on the rail from [12300, 1800], NC U2.F1, the note at [8500, 4400].

Labels (13a): global `USB_DM_CONN`, `USB_DP_CONN`, `I2C0_SDA`, `I2C0_SCL`; local `USB_CC` (a pair), `USB_DM_SW`,
`USB_DP_SW`, `USB0_DM`, `USB0_DP` (template). Unlabelled: the cable ground (one wire, as C) and USB0_RREF (as C).
Supplies by power symbols: VBUS, +2V8, GND, USB0_VDDA3V3, USB0_VSSA (the last two flagged in the template).

PCB names after the 13a sync (`work/D/schematic/xd_D/names_map.yaml`): USB_CC -> `/USB/USB_CC`, USB_DM_SW ->
`/USB/USB_DM_SW`, USB_DP_SW -> `/USB/USB_DP_SW`, USB0_DM / USB0_DP -> `/USB/USB0_DM` / `/USB/USB0_DP`, USB0_RREF ->
`Net-(U2D-USB0_RREF)`, USB_GND_CONN -> `Net-(P1-GND)`; all others keep their names.

## 2. Template `usb_phy` (owner)

No drawing change: du2's D proof fitted (the pair enters at local [200, 1300] / [200, 1400], where the labels sit).
Only the description now records D's placement (frame 3400 high beside D's switch frame, `n_vdda` re-placed at local
[200, 3200]). Re-checks after the edit:

| Build | Result |
|---|---|
| C (`--work xd_C`, real decisions) | tool 0 / 0; ERC 8, all accepted, 0 left; parity 0 left; netlist 68 / 68 same pads, 0 split, 0 joined, names 0 differ; lint 0; USB page pixel-identical to du2's `work/schematic/du2/C_du2-4.png` |
| du2's proof A (`--work xd_A`, `work/schematic/du2/A_sch`) | 0 errors; 0 split / 0 joined; lint 0 |
| du2's proof B (`--work xd_B`, `work/schematic/du2/B_sch`) | 0 errors; 0 split / 0 joined; lint 0 |

For xu (A / B): nothing changes; place `usb_phy` as du2 proved it.

## 3. Checks on D

| Build | Tool | Lint | Netlist | Parity (my parts) | ERC |
|---|---|---|---|---|---|
| private (`--work xd_D`, my sheet only) | 0 errors; warnings only for parts / units of other sheets | **0** | my 16 nets same pads, 0 split; 1 "joined" (P1 shell, below) | only the 7 name differences above (13a); no footprint / value / field fault | 7: power_pin_not_driven GND / VBUS / +2V8 (driven on Power at integration), U2's other units: all partial-build |
| integration (`--work xd_Dint`, all five sheets now in `D/decisions`) | 0 / 0 | **0** | **70 / 70 same pads, 0 split**, the P1 shell "joined" only | names only | 10 pin_to_pin on MCU (U2 balls tied to rails: xm's accepted-list items); **none on USB** |

ERC accepted-list lines from my sheet: none.

**The one netlist item, P1's shell**: schcheck reports `unconnected-(P1-SHIELD-PadS1)` joining P1.S1-S4, pads with no
PCB net. The CX60 symbol draws the shell as one stacked pin `[S1,S2,S3,S4]` (one metal shell: physically right); the
PCB leaves the four pads without a net (as built, noted). KiCad's parity filters it as known. Orchestrator: accept it
in the check (a stacked pin whose pads all have no net), or split the symbol's SHIELD pin into four no-connect pins.

## 4. Rules bent, and why

- 3.5: one crossing without a dot (U7's /OE tie to GND crosses SEL's tie to VBUS): adjacent pins, /OE above SEL, one
  goes down, one up; the stock FSUSB42MUX has the same pin order. A detour avoiding it read worse.
- 5.1 label pair `USB_CC`: P1's CC contact sits above the pair, so R5 (to the cable ground under P1) cannot hang from
  it without crossing D- / D+.
- 4.2: VBUS has three power symbols on the sheet (P1, the switch rail, U7's SEL): blocks join by power symbols (1.4),
  SEL's own symbol avoids crossing the pair.
- The PHY frame is 3400 high (template 3100) so it lines up with the switch frame, whose four notes need the height.

## 5. For the orchestrator / other drafters

- VBUS's PWR_FLAG belongs in D's Power flags frame (xp): VBUS reaches Power at FB1, as on C.
- CX60 symbol (not mine): the stacked numbers at P1's bottom (S1-S4 beside A1 / A12 / B1 / B12) sit close together
  at 1x; a gap of 3 instead of 2 between SHIELD and GND would separate them (optional).

## 6. Questions for the user

None blocking. Drawn as built with notes: U7's supply from VBUS (5 V, above the FSUSB42's 4.4 V), P1's open shell,
U3's ID on GND.

## 7. Pictures

`work/schematic/xd/D_xd-4.png` (private build), `work/schematic/xd/D_int-4.png` (integrated, with the intersheet
references), PDFs `work/schematic/xd/D_xd.pdf`, `D_int.pdf`; C's re-check `work/schematic/xd/C_xd-4.png`.

## Fix round (rv6)

Review `schematic/reviews/review_rv6.md` rows rv6-1 .. rv6-4. Private copy refreshed from `D/decisions/schematic/` (all
five sheets), only `usb.yaml` (and the CX60 symbol) edited; sheet copied back to `D/decisions/schematic/sheets/usb.yaml`.

| Row | Change | Checked against |
|---|---|---|
| rv6-1 P1's bottom numbers | symbol `schematic_common/symbols/CX60-24S-UNIT.yaml`: gap between SHIELD and GND 2 -> 3 (pins, numbers, names unchanged; used only by D's P1). SHIELD moves 100 mil left (now P1 x - 200), GND stays at P1 x + 200, so FB2 / R5's wires are unchanged; the two stacked numbers and SHIELD's no-connect cross now read as two groups | `sch.py --lib`: 12 symbols, 0 errors, 0 warnings |
| rv6-2 U7 note | "As built: U7 VCC on VBUS 5 V (no cap on VBUS): > 4.4 V operating max, < 5.6 V abs. max" (86 characters; the suggested 98-character line would run past the frame line) | FSUSB42 datasheet: recommended VCC 2.4-4.4 V, absolute maximum 5.6 V; `D/decisions/nets.yaml` VBUS: FB1.2, J1.7, P1 (4), U2.E3, U3.1, U7.9, U7.10: no capacitor |
| rv6-3 I2C0 rails | note "As built: I2C0 pulled up to +2V8, U2 I/O on VDD 2.28 V (I2C0 pads: open-drain, 5 V tolerant)" at [4100, 7600]; Authentication frame 2700 -> 2900 high | LPC4330 data sheet Table 3: I2C0_SCL D6 / I2C0_SDA E6 are pad type [10] "open-drain 5 V tolerant"; VDD = 0.6 V x (1 + 665k / 237k) = 2.28 V (D's R19 / R24), VDDIO F10 / K5 on VDD |
| rv6-4 cable ground | local label `USB_GND_CONN` on a 200 mil stub from the P1 GND -> FB2 run (T at [1500, 5200], label at [1700, 5200]); FB2 and its GND 200 mil lower ([1500, 5550]); the plug frame 5100 -> 5300 high, its two notes 200 lower. KiCad name now `/USB/USB_GND_CONN` (was `Net-(P1-GND)`); the Overview's "Cable ground" line (xu's root) may now name it | names_map |

Whole board D (`--work xd_D`, sch-dir `work/schematic/xd/D_sch` = the five current sheets): tool 0 errors, 0 warnings;
**ERC 10, all accepted, 0 left**; **netlist 70 / 70 same pads, 0 split, 0 joined** (the checker now notes P1's
shell stacked pin instead of calling it joined); parity 84 left, all net-name differences (13a), none a wrong pad /
footprint / value / field; **lint 0**. Page 4 looked at at 100 % (`work/schematic/xd/D_xd-4.png`): the P1 groups
separate, the new label clear of R5's return wire (150 mil) and FB2's fields, both notes inside their frames.
