# Board C, sheet "Power" (page 2): drafter dp (phase 1, 2026-12-04)

Written: `C/decisions/schematic/sheets/power.yaml` (C's sheet), the templates
`schematic_common/templates/buck_tps62590.yaml`, `ldo_main.yaml`, `mcu_power.yaml`, this report. Scratch and proofs in
`work/schematic/dp/` (git-ignored). Nothing else was changed. Start: the style sample
`work/schematic/sg/A_sch/sheets/power.yaml`, made C's.

## 1. The sheet (A3)

| Frame (page place, size in mil) | Block | Parts |
|---|---|---|
| [700, 900], 7100 x 2800, template `buck_tps62590` | "Buck converter: VBUS -> VDD 2.28 V (U4)" | L1, C1, TP8, U4, R1, L8, R19, C23, R24, TP7, C6 |
| [700, 4000], 6200 x 2000, template `ldo_main` | "LDO: VIN -> +2V8 2.8 V (U1)" | L27, C14, U1, C2, C7, TP9 |
| [8100, 900], 7600 x 4100, template `mcu_power` | "MCU supply pins: U2 unit A, decoupling, VDDA filter" | U2 unit 1, C18 (DNP), C8, C24, C25, C26, C27, C9, C10, R25, C12, R26 |
| [700, 6300], 8500 x 1200, C's own | "ERC power flags" | 12 PWR_FLAGs (section 4) |

How it reads:
- **Buck**: VBUS -> L1 -> the VIN rail (VIN named on a stub after L1, C1, TP8, EN tied to VIN) -> U4. MODE has R1
  (100k) to GND and the global label BUCK_MODE (input). SW -> L8 -> the VDD rail with R19, C23, TP7, C6 and VDD named at
  the end. FB joins the R19 / R24 node 200 mil above C23's join (no 4-way). Notes: the R1 / MODE function, the VDD
  formula 0.6 x (1 + 665k / 237k) = 2.28 V (TPS62590 Vref 0.6 V, MODE high = forced PWM: datasheet SLVS897C).
- **LDO**: VIN -> L27 -> the VIN_A rail (C14, VIN_A named, EN tied to IN) -> U1 -> the +2V8 rail with C2, the +2V8 name
  on a stub, then C7 and TP9. GND and PAD on one stub. Notes: "U1: fixed 2.8 V, EN tied to IN (always on); PAD tied to
  GND" and C's own "As built: C2 2.2 uF + C7 22 uF on OUT, above the datasheet's 0.7-10 uF output range" (LP5907
  SNVS798Q: output capacitor range 0.7-10 uF).
- **MCU supply pins**: one VDD rail over the five VDDREG / VDDIO pins (a comb), the caps hanging from it, the largest
  farthest (100nF x 5, 10nF, 1nF nearest), C18 (DNP) on the rail's left end; R25 (10R) makes VDDA on a line above the
  rail to B2 and C12; VSSA (C2) under the unit through R26 (0R) to GND, C12 across VDDA / VSSA; the six VSSIO pins on
  one short comb with one GND symbol; VBAT (C5) a no-connect with the note "As built: VBAT (C5) open, the RTC is not
  used".

Leaves the sheet: BUCK_MODE (global label; on C it is U2.H6 in unit G on the MCU sheet: dm needs a BUCK_MODE global
label there, shape output). Supplies by power symbols: VBUS, VIN, VIN_A, VDD, +2V8, VDDA, VSSA, GND.

## 2. Templates

All three: local coordinates, frame top-left = [0, 0], refs `T_<C's ref>`, C's family net names (A-D use the same names
after phase 0: no `nets:` map needed on any board).

**The pad-orientation problem.** The 2-pin parts are numbered differently on each board (e.g. C23 pad 1 is VDD on B,
C, D but BUCK_FB on A; A's C8 pad 2 is VDD, C's pad 1). A template drawn with C's turn would put A's pads on the wrong
nets. So in all three templates:
- the 2-pin parts every board has are wired by **coordinates** (not `REF.PIN`): a board whose pads run the other way
  `omit`s the `T_` ref and places its own part on the same point turned by 180; the wires and the GND symbols stay;
- the optional parts (TP7, TP8, TP9, C7, C18) are wired by `REF.PIN` on their own stub or extension, so `omit` drops
  them with their wires and GND symbols (no dangling wire, no gap: C18 sits on the VDD rail's left extension, C7 / TP9
  on the +2V8 rail's extension right of the +2V8 name).

Recommendation (tool, not done: not my file): a placement key `turn: [T_C1, ...]` (rot + 180 for those refs) would
make these boards a plain ref map instead of omit + own part. D's FB3 still needs omit + own part (a bead where C has
the inductor L27: another symbol).

### Deltas per board (all four proven, see section 3)

"own" = omit the `T_` ref and place the board's part on the template point (local, add the placement's `at`) with
the given `rot`.

| Template | A | B | C | D |
|---|---|---|---|---|
| `buck_tps62590` | omit T_TP8; own C1 [1500,1100] rot 180, R1 [2700,1400] rot 0 (`fields: left`), R19 [4900,1100] rot 180 (`fields: left`), C23 [5300,1100] rot 180, R24 [4900,1900] rot 0, C6 [6400,1100] rot 180 | identity (all 11) | identity | omit T_L1, T_L8, T_C6, T_TP7, T_TP8; own FB1 (`Device:FerriteBead`) [800,800] rot 270, L8 [4400,800] rot 90, C6 [6400,1100] rot 180 |
| `ldo_main` | omit T_C7, T_TP9; own L27 [1100,600] rot 270, C2 [4300,900] rot 0 | omit T_L27, T_C14, T_C2, T_C7; own L27 [1100,600] rot 270, C14 [1700,900] rot 0, **C7 (B's only output cap, 2.2 uF) on C2's point** [4300,900] rot 0 | identity | omit T_L27, T_C14, T_C7, T_TP9; own FB3 (`Device:FerriteBead`) [1100,600] rot 90, C14 [1700,900] rot 0 |
| `mcu_power` | omit T_C18; own C8 [1200,1400] rot 180, C25 [2200,1400] rot 0, C12 [6500,2400] rot 180 | identity (C18 100nF fitted) | identity (C18 DNP) | omit T_C18; own C8 [1200,1400] rot 180, C25 [2200,1400] rot 0, R26 [7100,3400] rot 0 |

Board-own notes go in the free note line of the LDO frame (local y 1800); the other frames' notes hold for A-D (the
divider values 665k / 237k are the same on all four; R1 is 100k on C, 237k on A / B / D: the note does not name it).

### Proofs (private builds, the same page places as C)

| Board | Templates | Decisions | `sch.py` | Netlist (pad sets) | Parity on the template parts | Lint |
|---|---|---|---|---|---|---|
| D (brief: buck + LDO) | all three | `work/schematic/dp/D_sch/` | 0 errors | 11 nets same pads, 0 split, 0 joined | only BUCK_FB / BUCK_SW names (13a) | 0 |
| A (brief: mcu_power) | all three | `work/schematic/dp/A_sch/` | 0 errors | 11 same, 0 split, 0 joined | only BUCK_FB / BUCK_SW names | 0 |
| B (extra: C7 in C2's place, TPs, C18) | all three | `work/schematic/dp/B_sch/` | 0 errors | 11 same, 0 split, 0 joined | only BUCK_FB / BUCK_SW names | 0 |

Pictures: `work/schematic/dp/A_proof-2.png`, `B_proof-2.png`, `D_proof-2.png`.

## 3. Checks on C (private build `tools/sch.py C --work dp`, other sheets empty)

| Check | Result |
|---|---|
| `tools/sch.py` | 0 errors; warnings only for parts / U2 units of other sheets |
| Lint | **0 problems, 0 style notes** |
| Netlist | the 11 nets drawn here: same pads as nets.yaml, **0 split, 0 joined**; VBAT C5 alone (no net, no-connect) |
| Parity on my parts | no wrong value / footprint / net; only the names BUCK_FB -> `Net-(U4-FB)`, BUCK_SW -> `Net-(U4-SW)` (unlabelled short nets, 13a: the PCB is synced to these) |
| ERC (9 items, all expected in a partial build) | 4 x U2 units B-G not placed; 5 x `pin_not_connected` on the power symbols of USB0_VDDA3V3, CAM_VCC21, CAM_VCC19, CAM_VCC2, USB0_VSSA in the flags frame (their pins are on the USB / Camera sheets; gone when those sheets are in) |

**ERC power flags** (style 4.5, all of C's in this frame, power-tree order): VBUS, VIN, VIN_A, VDD, VDDA,
USB0_VDDA3V3, CAM_VCC21, CAM_VCC19, CAM_VCC2, VSSA, USB0_VSSA, GND. +2V8 has none (U1 OUT is a power output). The
USB / camera rails are flagged here because their pins are power inputs (U2 D1 / D2 / D3 / F2, the die's VCC lands);
du's `usb_phy` names USB0_VDDA3V3 / USB0_VSSA by power symbols, dc must name CAM_VCC21 / 19 / 2 by power symbols
(style 4.1) or the flags here need labels. USB_GND_CONN gets no flag (only passive pins, no power symbol in du's
template). If the integrated ERC shows a flagged rail without a power-input pin, drop that flag.

For `erc_accepted.yaml` (expected at integration, not seen in my build): the PWR_FLAGs on VDD and GND meet U2's
bidirectional GPIO balls tied to those rails on the MCU sheet (C6 / C10 on VDD; C9, F6, F9, G5 GPIO balls on GND;
sy1 report section 5 point 6): pin-type warnings that are the board's design, note "U2 unused / strap GPIO balls tied
to VDD / GND as built".

## 4. Rules not followed, and why

| Rule | What | Why |
|---|---|---|
| 2.3 | wires end on the 50 mil grid at every 2-pin part (taps 950 / 1250 ...) | Device:R / C / L pins sit 150 mil from the origin; origins are on 100 mil, so the pins force 50 (allowed by 2.3) |
| 1.3 | the MCU frame title is not "<in> -> <out>" | the sample's wording kept ("MCU supply pins: U2 unit A, decoupling, VDDA filter"); the block has no single in -> out |
| 6.1 "order by ball group" | caps ordered by value only | on C, C8 / C9 / C10 sit between the buck and U2, C24 / C26 near VDDIO K5, C25 / C27 near VDDREG; all on one rail and one net, so the row runs largest -> smallest toward the pins |

## 5. Questions for the user

None blocking. Drawn as built with a note: C's +2V8 has 24 uF on the LP5907 output (C7 22 uF beside U1, C2 2.2 uF
far away beside the camera rail array R2), above the datasheet's 10 uF (Power, LDO frame, C2 / C7).

## 6. Picture

`work/schematic/dp/C_dp-2.png` (150 dpi, page 2; PDF `work/schematic/dp/C_dp.pdf`).

## Summary

- C's Power sheet: three template placements (buck, LDO, MCU supply pins) + C's ERC flags frame and C's LDO note; lint
  0, netlist 11 / 11 nets exact (0 split / 0 joined), parity clean except the 13a names BUCK_FB / BUCK_SW.
- Templates `buck_tps62590`, `ldo_main`, `mcu_power` proven on A, B and D (all three each): 0 tool errors, 0 split /
  0 joined, lint 0. Per-board deltas in section 2.
- Pad orientation differs per board: always-present 2-pin parts are wired by coordinates (omit + own part turned);
  optional parts by REF.PIN. A `turn:` placement key in `sch.py` would simplify A / D (recommendation).
- ERC flags include the USB / camera rails (dc must use power symbols for CAM_VCC<n>); BUCK_MODE needs a global label
  at U2.H6 on the MCU sheet (dm).

## Fix round (fixer dp, 2026-12-04; reviews `review_rv1.md`, `review_rv2.md`)

| Item | What changed |
|---|---|
| rv1-1 (BUCK_MODE `[3]` on C1's value) | `buck_tps62590`: T_C1 `fields: left`; C1's Ref / Value now sit left of the body under the rail, the `[3]` is ~300 mil clear of C1 (checked at 1x on an integrated private build, `work/schematic/dp/C_dp_int-2.png`). A's proof re-placed C1 with `fields: left` too |
| rv1-4 (MCU frame title, 1.3) | `mcu_power` frame: "MCU supply: VDD -> U2 VDDREG / VDDIO, VDDA filter (U2A)" |
| rv2-2 (C18 is U6's bypass cap) | `mcu_power`: T_C18, its rail extension and its GND symbol removed; VDD now named at the rail's left end; everything inside the frame moved 400 mil left, frame 7600 -> 7200 wide (new local points: C8 [800,1400], C25 [1800,1400], C12 [6100,2400], R26 [6700,3400]; the rest -400 in x). C's `power.yaml` drops `T_C18: C18` (C18 not placed in my build: expected, du draws it in `auth_mfi337`). Proofs A / B / D updated (C18 out, own-part points -400) and rebuilt: 0 errors, 11 nets same pads, 0 split / 0 joined, lint 0 |
| ERC flags | the 5 flags (with their power symbols and wires) of USB0_VDDA3V3, USB0_VSSA, CAM_VCC21 / 19 / 2 removed; 7 left, 700 mil apart in power-tree order: VBUS, VIN, VIN_A, VDD, VDDA, VSSA, GND; frame 8500 -> 5300 wide |
| rv1-10 (optional) | template headers now give each board's delta as `refs:` / `turn:` / `omit` (the tool's new `turn:`): D maps `T_L1: FB1` + turn (same `Device:FerriteBead`), B maps `T_C2: C7` + turn and omits T_C7; D's FB3 (another symbol than T_L27) stays omit + own part. Header lists only: the proofs were not re-written in `turn:` form (not rebuilt for this item) |

Checks after the round: private build `tools/sch.py C --work dp` 0 errors (warnings: other sheets' parts, C18);
schcheck lint **0**, netlist 11 nets same pads, **0 split / 0 joined**, parity only BUCK_FB / BUCK_SW names (13a); ERC
on my sheet: only the U2 "units not placed" items (the 5 `pin_not_connected` are gone). Integrated private build
(`C/decisions/schematic` + this sheet, `--work dp_int`): 0 errors, netlist 68 / 68 nets, 0 split / 0 joined, lint 0;
ERC 5 `power_pin_not_driven` (the USB / camera rails until du / dc add their flags) + the 8 decided `pin_to_pin`.
Picture: `work/schematic/dp/C_dp-2.png` (my build), `work/schematic/dp/C_dp_int-2.png` (page 2 with the `[3]`).

## Round 1b (order codes; drafter dp2, 2026-12-04)

The writer now prints Reference / Value / MPN under every part (tx2). On the Power sheet the codes (~900 mil each)
did not fit the phase-1 spacing: lint 8 (L1's code on C1's value, L8's code on R19's reference, the decoupling row's
codes over each other at 500 mil, C10's code crossed by E4's comb wire), and three codes ran over a frame line (C6
out of the buck frame into the gap, C7 out of the LDO frame, R26 out of the MCU frame: not linted, seen at 1x).

| Where | What moved | Why |
|---|---|---|
| `buck_tps62590` | L1 and L8 `fields: above` (Reference / Value / code over the part); L1 + 100, VIN stub 1200 -> 1400, C1 1500 -> 1800 (texts still left), TP8 2000 -> 2300; U4 and everything right of it + 300 (R1 2700 -> 3000, BUCK_MODE label 2500 -> 2800, EN tie 3100, FB bend 4200), L8 4400 -> 4600, R19 / R24 4900 -> 5100, C23 5300 -> 5500, TP7 5800 -> 6200, C6 6400 -> 6800, VDD 6800 -> 7300; frame 7100 -> 8100 wide | the codes under L1 / L8 ran into C1 / R19; C1's texts stay left of C1 and BUCK_MODE's `[3]` now ends ~200 mil right of C1; C23 -> C6 1300 apart so C23's code ends 200 mil before C6; C6's code stays inside the frame |
| `ldo_main` | input side 100 tighter (L27 1000, C14 1600, VIN_A 2000, U1 3400, EN tie 2900), C2 4100, +2V8 stub 4600, C7 5200 -> 5400, TP9 5900; frame 6200 -> 6650 wide | C2's code ran into C7; the frame fits beside the buck on the top row (right edge 15750 mil, limit 15835) |
| `mcu_power` | decoupling row 500 -> 1300 mil pitch (C8 800 ... C10 8600); U2, R25, the VDDA / VSSA parts and the VSSIO comb + 5000 (U2 at 10200); frame 7200 -> 12600 wide | a code is ~900 mil: 1300 leaves ~200 mil to the next cap; E4's comb 200 mil right of C10's code; R26's code inside the frame |
| C's `power.yaml` | buck [700, 900] and LDO [9100, 900] on the top row, MCU supply [700, 4000] full width on the second row, ERC flags [700, 8400] at the bottom; C's LDO note -> [9300, 2700] | the 12600 mil MCU block no longer fits right of the buck / LDO column; reading order buck -> LDO -> MCU supply -> flags |

Kept: every wire, label, power symbol, flag, note and pad orientation of phase 1 and the fix round (only coordinates
changed); no code hidden, no smaller or turned text. The proofs are now written in `turn:` form (the template
headers' deltas, the fix round's open item): A `turn` C1 / R1 / R19 / R24 / C23 / C6, L27 / C2, C8 / C25 / C12 (omit
TP8, C7, TP9); B identity except the LDO (`T_C2: C7`, omit C7, `turn` L27 / C14 / C2); D `T_L1: FB1` + `turn` FB1 /
L8 / C6 (omit TP7 / TP8), FB3 own part on T_L27's point [10100, 1500] rot 90 (omit L27, C7, TP9; `turn` C14), `turn`
C8 / C25 / R26. These placement blocks are what phase 2 copies (`work/schematic/dp2/<B>_sch/sheets/power.yaml`).

| Check | Before (phase-1 templates, new writer) | After |
|---|---|---|
| C, lint on Power (`--work dp2`, all of C's sheets) | 8 problems | **0** |
| C, tool / ERC / netlist | - | 0 errors 0 warnings; ERC 8 items, all accepted, 0 left; netlist 68 / 68 same pads, 0 split, 0 joined |
| A proof (`--work dp2_A`) | 8 problems (`--work dp2_A_old`) | **0**; 0 tool errors; 11 nets same pads, 0 split, 0 joined |
| B proof (`--work dp2_B`) | 8 | **0**; 0 errors; 11 / 11, 0 / 0 |
| D proof (`--work dp2_D`) | 8 | **0**; 0 errors; 11 / 11, 0 / 0 |

Parity on the template parts (all four boards): only the unlabelled names BUCK_FB / BUCK_SW -> `Net-(U4-FB)` /
`Net-(U4-SW)` (13a; synced on C). The other sheets' lint in my build (MCU / USB / Camera, 11 problems) belongs to the
other drafters' rounds running at the same time.

Rules: 4.5 says the flags frame sits "below the LDO"; with the LDO on the top row it sits at the bottom of the sheet,
below the MCU block (suggest the style guide read "at the bottom of the Power sheet"). The MCU frame has free space
under the decoupling row (left of U2): the row sets the width, U2's VDDA / VSSA parts the height; nothing to fill it
with, so it is left free.

Pictures (150 dpi, page 2): `work/schematic/dp2/C_dp2-2.png` (after), `C_dp2_before-2.png` (before);
proofs `work/schematic/dp2/A_proof-2.png`, `B_proof-2.png`, `D_proof-2.png`. Before-builds of the proofs:
`work/schematic/dp2/run_old.py` (tools/sch.py with the phase-1 templates first, kept in `old_templates/`).
rv4-1 (2026-12-04): T_L8 `field_at` Reference / Value one line higher (code 125 mil over its wire, was 24), T_L27's Value one line lower (Value / code 125 mil under its wire, was 49): the arcs no longer touch the texts (`work/schematic/dp2/rv4_1.png`: C's L8 / L27, A's turned L8 / L27, D's turned L8).
After: C 0 tool errors, ERC 8 accepted / 0 left, netlist 68 / 68 (0 split / 0 joined), lint 0 (whole build); proofs A / B / D 0 errors, 11 / 11 nets, lint 0; `power.yaml` unchanged (fix in the two templates), re-copied.
