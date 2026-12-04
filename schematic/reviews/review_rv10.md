# Phase 3, review rv10: S304_full_27 (all pages) and the family consistency of the five sensor boards (2026-12-04)

Reviewer rv10 (brief SCH3_review, common part + section rv10). Checked the integrated build `work/S304_full_27/schematic/int/`
(pages `work/schematic/sc3int/S304_full_27_int-1..3.png` at 100 %, 300 dpi crops from `S304_full_27_int.pdf`; the build
is newer than every decision / template it uses), the check log `work/schematic/orch/sc3_check_S304_full_27.log`,
`S304_full_27/decisions/schematic/` (sheets, symbols, `erc_accepted.yaml`), `S304_full_27/decisions/nets.yaml` and parts,
the templates `p3_plug`, `die23`, `filt304`, C's Camera page and Overview (`out/review_sch_C/C_schematic.pdf`), D's Camera
page and Overview (`out/review_sch_D/D_schematic.pdf`), B's Camera page, and the five boards' pages side by side
(`work/schematic/sc3int/<B>_int-<n>.png`, pixel overlays of the sister pages). Nothing in the decisions, templates or
tools was changed. Crops and helpers (git-ignored): `work/schematic/rv10/` (`rv10-<n>.png`; overlays `diff_*.png`; ERC of
private copies of two pair projects: `pair27_erc.json`, `pairA_erc.json`).

Not reported again (decided / known): the 5 accepted one-pad P3 labels; `/Sensor/CAM_*` names (13a); the two-block A4
Sensor page joined by CAM_* label pairs, the 100 mil rail-name stubs and GND comb (ys2's A4 bends); X1's `?MHz`.

## 1. S304_full_27: what was verified (correct)

- **Connections**: schcheck 38 / 38 PCB nets same pads, 0 split, 0 joined; re-read page by page against `nets.yaml`:
  P3 odd row PCLK / RW / FRAME / GND (P3.7) / DATA0-7, even row GND / MOSI / SCLK / MCLK / SCT_NSS / FPA_EN / MISO /
  ARESET_N / FLAG- / FLAG+ / +2V8 / GND, MP GND; U1 line k = pads k / 9-k (4-5 ARESET_N, 3-6 FRAME, 2-7 RW, 1-8 PCLK),
  U2 (1-8 DATA0 ... 4-5 DATA3), L3 (5-4 DATA4 ... 8-1 DATA7), R1 2 = MCLK / 1 = CAM_MCLK -> land 17; R2 1-4 on +2V8,
  4-5 CAM_VCC21, 3-6 CAM_VCC19, 2-7 CAM_VCC2, R2.8 open; caps C1 / C2 on VCC21, C4 / C5 on VCC19, C6 / C7 on VCC2;
  die lands 1 / 18 / 20 GND, 3 / 4 / 22 / 23 no-connect (no PCB net: right); FLAG+ -> TH2, FLAG- -> TH1.
- **Pair join**: every P3 pin is a global label or power symbol with its `nets.yaml` name (P3.22 `+2V8`, D's name).
  The existing pair netlist `work/pairs/S304_full_27_D/S304_full_27_D.xml` joins all 24 mated pins by name (P3 even n
  <-> J3 26 - n, odd n <-> J3 24 - n) except P3.12 FPA_EN <-> D's J3.14 (no net on D): as designed. The mating note is
  right; the "Not used on this board" note lists exactly the five one-pad nets.
- **Values / codes** = the parts files: R1 51R `ERJ-2GEJ510X`, R2 10R `EXB-28V100JX` (4 x 10R 0804), U1 / U2 / L3
  120R@100MHz `BK20104M121-T`, C1 / C4 / C6 2.2uF `GRM155R61A225KE95D`, C2 / C5 / C7 1nF `CC0402JRNPO8BN102`, P3
  `DF40C-24DP-0.4V` / `(51)`; no code on U3, TH1 / TH2, H3-H5 (the legend says so).
- **Notes**: "Inferred: lands 18 / 20 to GND under the die" (nets.yaml: S2 3a inferred join; land 1 is seen), the die
  note, the coil note, the Overview power tree (+2V8 = D's U1 LP5907-2.8 OUT -> J3.4 -> P3.22 -> R2; D's nets.yaml),
  outline 641.4 x 725.6 mil = 16.3 x 18.4 mm, 1.0 mm, 4 layers, H3-H5 not plated with lands in the pour (the
  footprints / zones).
- **Against C and D**: the die block is C's (`die23`: same rail order 21 / 19 / 2, 2.2uF + 1nF per rail with the 1nF
  nearest the die, flags under the rails, the same die note) with the split's deltas drawn plainly (R2 10R instead of
  0R, no TPs, land 4 open, +2V8 from P3.22 instead of C's U1); P3's rows read as D's J3 turned over, label for label;
  D's own note ("no LDO: it runs from +2V8 on J3.4") and this board's Overview say the same thing. The overlay with
  S304_full's Sensor page (`work/schematic/rv10/diff_s304full_vs_27_sensor.png`) differs only where the board does
  (U1 / U2 turned, R2 100 mil lower for its line order, +2V8, land 4, the notes).

## 2. Findings

| id | Board, sheet, zone, refs | Severity | Rule | What is wrong | What to do (who) |
|---|---|---|---|---|---|
| rv10-1 | All five Overviews, Board frame line 1 (B1-B3) | minor | 7.2 | The first line is 102 characters on S206_full / S206_half / S304_full / S304_half and 106 on S304_full_27 (rule: <= 100). Crop `work/schematic/rv10/rv10-1.png` | yp (five `root.yaml`): "image-sensor die" -> "sensor die" (96 on the four); S304_full_27 also drops "for board D" (line 3 already says "Plugs into board D's J3"): "Sensor board: bare 23-land sensor die U3 (wire-bonded, part unknown), shutter TH1 / TH2;" (88) |
| rv10-2 | S304_full_27 Overview C1, power tree | minor | 7.3, family | "(10R array)" sits on the +2V8 line and the CAM_VCC line drops it; C and the other four write the rail line as "CAM_VCC...: <supply> -> R2 (<value> array) -> die ...". Crop `rv10-2.png` | yp (`S304_full_27/.../root.yaml`): "+2V8: D's U1 LDO -> J3.4 -> P3.22: R2" and "CAM_VCC2 / 19 / 21: +2V8 -> R2 (10R array) -> die U3 lands 2 / 19 / 21" (70) |
| rv10-3 | S206_half, S304_half: title block D4-D6 on every page | minor | 1.2, family | The two half boards' titles are the same text ("sensor board, oscillator and flash") and, unlike the full boards', do not name the die: a printed S206_half page cannot be told from an S304_half page by its title. Crop `rv10-3.png` | orchestrator (`schematic.yaml`): "S206_half: sensor board, 18-land die, X1, flash" and "S304_half: sensor board, 23-land die, X1, flash" (47 each; with ": Connector" 58: the A4 title field holds about 60). Not "Board <B>:" (1.2) on the sensor boards: "Board S304_full_27: ...: Connector" (62) would run out of the field, so the five stay without it |
| rv10-4 | All five, Sensor B1-B3, R2 (rail array) | minor | 2.7, family | R2's Reference / Value / code sit in three places in the same role: under the array on B / C, right-justified left of the +2V8_CAM comb on the 206 boards (the comb's dots follow "R2" / "10R"), centred above it on the three 304 boards. Below (B / C) is blocked on the half boards by the FLASH_VCC drop and its flag. Crop `rv10-4.png` | ys1 (`S206_full`, `S206_half` `sensor.yaml`): R2's fields centred above R2 as on the 304 boards (`field_at` Reference / Value at R2's x, 500 / 400 mil over its centre, the code follows), clear of the +2V8_CAM text and the rail-A riser |
| rv10-5 | S206_full Sensor D1-D2, S304_full Sensor C3: land-4 notes | minor | 7.2, family | One fact in two wordings: S206_full "As built: land 4 (U3_4) ends in vias, no part on it (a probe point)", S304_full "As built: land 4 (U3_4) goes only to a via, no test point". "(a probe point)" is a reading, not seen, inside an "As built:" line, and the two notes sound opposite. Crop `rv10-5.png` | ys1 / ys2: one form on both, "As built: land 4 (U3_4) goes only to vias, no part on it" (56; S304_full "to a via"); if the probe idea stays, as its own "Inferred: ..." line on both |
| rv10-6 | Overviews (yp): Board / Sheets frames | minor | 7.3, family | Small wording differences with no board reason: (a) S206_half "the die's own clock oscillator X1", S304_half "the die's own clock X1"; (b) S304_half "camera bus through the filter arrays L1-L3", S304_full / S304_full_27 "camera bus from P3 through ..."; (c) S206_* "label stubs with the connector table's names", S304_full_27 "... with the table's names"; (d) Sheets line S206_full "Die U3, rail array R2, series array R3", the others "Die U.., R2, ..." | yp: one wording each (the first named in each pair) |
| rv10-7 | S304_full_27 Connector C1, frame "ERC power flags" | minor | 4.5, family | The flags frame sits under P3's frame ([800, 4500] 1500 x 1200); on the four sensor Power sheets (and A-D) it is the page's bottom-left block ([700, 6100] 1600 x 1200). Optional. Crop `rv10-7.png` | ya (`S304_full_27/.../connector.yaml`): frame at [700, 6100] 1600 x 1200, +2V8 / GND at x 1100 / 1800 as on the Power sheets |
| rv10-8 | Pair projects: S304_full_27 Connector C1 (+2V8 / GND flags); the A pairs' Power D1 (VIN_A / GND flags) | minor | 4.5 | Each board needs its own PWR_FLAGs, but a pair project joins them: in a private copy of `work/pairs/S304_full_27_D` KiCad's ERC reports 2 pin_to_pin "Power output and Power output are connected": the sensor board's +2V8 flag with D's U1 OUT (the case 4.5 forbids) and its GND flag with D's GND flag (`work/schematic/rv10/pair27_erc.json`); S304_full + A has the same 2 for VIN_A / GND (`pairA_erc.json`); the other A pairs will too | orchestrator (pair tool / pair check): leave out the sensor board's PWR_FLAGs on nets joined through P3 / J3 when writing a pair (they are ERC devices, not circuit, 4.5), or accept these items in the pair check |
| rv10-9 | `S304_full_27/decisions/schematic/erc_accepted.yaml`, FPA_EN line (not drawn) | minor | - | The accepted line says the one-pad net keeps its name "for the pair join", but D's J3.14 has no net: FPA_EN joins nothing in the pair (the pair tool lists it as not joined) | orchestrator: ya's own note for that line ("P3.12 open on this board (no LDO; D's J3.14 has no net)") |

Counts: **error 0, major 0, minor 9.**

## 3. Noted, not counted

- Rail PWR_FLAGs stand up from the rails on the 206 boards and hang under them on the 304 boards: each family follows
  its parent (`die18` = B, `die23` = C, both "schema ok"); unifying would touch B or C.
- P3's label shapes read from the sensor board's side (MCLK input, PCLK output on the Connector page too), as A's / D's
  J3 labels read from the main board's side: the family's reading of 5.3 at connectors.
- In the split, MCLK passes D's R4 100R and the sensor board's R1 51R, and DATA0-7 pass two bead arrays (D's L2 / L5,
  then U2 / L3); facts of the pair (and of S304_full + A), visible in the pair project; no note needed on the sensor
  board.

## 4. Family consistency (the five boards side by side)

The same blocks are drawn the same: the P3 block (`p3_plug`, overlay `diff_conn.png`: only the board's own note lines,
names and flags differ), the shutter-terminal block, the LDO (`sensor_ldo`, four identical pages but C8 / C9), the Flash
page (`sensor_flash`, overlay `diff_flash.png`: C9 and the net names, as the boards differ), the 304 filter + die pages
(three alike, deltas by board), the two 206 die pages, the Overview grid (Sheets / Board / Mechanical at the same places,
the same legend lines). The differences without a board reason are rv10-1 .. rv10-7 above, all small.

## 5. What is good

S304_full_27 reads like C's camera core cut at the connector: the Connector page is P3 with a name on every pin in
the mated order, the coil terminals beside it and the board's two flags; the Sensor page flows P3 labels -> bead
arrays -> CAM_* -> die, with the supply tree (+2V8 -> R2 -> three named rails, 2.2uF + 1nF each, flags where the rails
are made) above it, exactly as on its sisters, so a reader who knows S304_full reads this board at once and sees only
what differs (U1 / U2 printed refs, R2's line order, no LDO, no TPs). Every note is true, every value and code is the
part's, ERC / netlist / lint are clean, and the pair with D joins on every used pin by name. The five sensor boards as
a set are a consistent family; only wording and a few text places need aligning.

## 6. Questions for the user

None: every item has a designer's answer from the PCB, the rules or the sister boards.
