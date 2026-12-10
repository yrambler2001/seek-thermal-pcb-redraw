# Fix fx1: the 18-land die as SPI master, and the B10-H1 link named SSP0_SSEL (agent fx1, 2026-12-10)

Two schematic fixes approved on 2026-12-10 after the firmware-vs-PCB pin check (`fw_pins_B.md`,
`fw_pins_review_rv1.md` item 4, `fw_pins_review_rv3.md` item 5, `fw_pins_names.md` F24 / section 7).

> **fx2 follow-up (2026-12-10, `fix_fx2.md`, after review rfx item 2.5):** the D lines below are out of date. D's
> firmware does use these lines: Nano 200 (`fw_pins_r2_pro_49x_nano200.md` 5.1 / 5.3) runs D's SSP0 as the SLAVE of an
> 18-land 206 die on a sensor board not among ours, Nano 300 (`fw_pins_D.md` 3) leaves them idle, and no D firmware is
> the SPI master. So D's six SPI labels (U2 column x 4700, J3 column x 7300) are now SCLK / MOSI `input`, MISO
> `output` (the slave view), not `bidirectional`, and the comment in `D/decisions/schematic/sheets/camera.yaml`
> cites both reports. A stays `bidirectional`. Affected lines: Summary item 1 ("D the same pins, unused"), "Facts
> used" ("D's firmware uses no SSP block": true of Nano 300 only), the decision table's D row, the A / D rows of
> "Files changed (Fix 1)". The select loop's users (Fix 2: "four firmwares") now also include Nano 200 on D
> (`fw_pins_names.md` F24 / 8b).

## Summary

1. **Die = SPI master.** `Sensor_Die_18L`: land 11 SCLK and 10 MOSI `input` -> `output`, land 9 MISO `tri_state` ->
   `input`; land 8 unchanged; description / source now cite the firmware check (SSP0 slave). Label shapes per net:
   S206_full P3 / J1 / Sensor sheet MOSI / SCLK `output`, MISO `input` (die only); S206_half P3 and its Sensor sheet's
   P3 side `bidirectional` (die master in capture, processor master of the flash while the die is in reset); A and D
   J3 / U2 columns `bidirectional` (A runs both roles; D the same pins, unused); S304_half (flash only) and the
   `sensor_flash` / `p3_plug` defaults unchanged; B's SPI note rewritten. ERC / netlist / parity / names / lint as the
   baseline on every board.
2. **`SSP0_SSEL`.** Global label on the B10-H1 link in `mcu_gpio` (A, B, D; C omits it, byte-identical), note names
   CTOUT_3 / SSP0_SSEL; maps `schematic/rename/A|B|D_ssel.yaml` applied with rename.py (21 values); PCB builds x 9
   DRC 0 / 0, samecopper IDENTICAL x 9; schematics names 0 differ; five pairs unchanged in counts, ERC 0 left, lint 0.
3. Orchestrator: rebuild PCBs + fab sets A / B / D; schematics A, B, D, S206_full, S206_half (all nine for the project
   library); all five pairs; review pages.

## Progress

- [x] 0. Read the rules, the reports, the files that encode the old direction; baseline private builds
- [x] 1. Fix 1: `Sensor_Die_18L` pin types (lands 9 / 10 / 11), source text; label shapes and notes on B, S206_full,
      S206_half, A, D; template comments (p3_plug)
- [x] 2. Fix 2: `SSP0_SSEL` label on the B10-H1 link (template mcu_gpio), rename maps, PCB rename on A, B, D
- [x] 3. Checks: sch.py / schcheck on A, B, C, D, S206_full, S206_half (+ S304_* unchanged), draw.py --drc + samecopper
      on A, B, D, pair projects
- [x] 4. naming_nets.md line; Summary; rebuild list for the orchestrator

## Baseline (before any change)

Private builds `sch.py <B> --work fx1` + `schcheck.py <B> --work fx1` of all nine boards on the unchanged decisions:
every board 0 tool errors / 0 warnings, ERC 0 left (A 8, B 5, C 8, D 10, S206_full 13, S206_half 14, S304_full 1,
S304_half 2, S304_full_27 5 accepted), parity 0 left, netlist all same pads (A 67, B 53, C 68, D 70, S206_full 32,
S206_half 35, S304_full 36, S304_half 42, S304_full_27 38), names 0 differ, lint 0. Copies of the baseline sheet files
kept for diffs (scratch, not in the project).

## Fix 1: the 18-land die is the SPI master

Facts used (all in `schematic/reviews/fw_pins/`): the 206-die capture makes the processor's SSP0 a slave (CR1.MS = 1,
SOD = 0; SCK / MOSI / SSEL inputs, MISO the only SSP output: `fw_pins_B.md` 3.1, `fw_pins_review_rv1.md` item 4; the
same in A's 8 Hz firmware, `fw_pins_review_rv2.md` item 4); the connector table agrees (processor side MOSI in, SCLK
in "from Sensor", MISO out: `fw_pins_review_rv3.md` item 5). The processor is the SPI MASTER of the half boards'
sensor flash in a boot-time probe (mff, m9, m8, m10109: `fw_pins_review_rv2.md` item 3, `fw_pins_names.md` F4-F7),
while the select gate U4 holds the die in reset. D's firmware uses no SSP block and S304_full_27 leaves P3.4 / 6 / 14
open (`fw_pins_D.md`). Land 8 (nSS / SCT_NSS) stays as the connector table gives it (die input, processor output).

Decision per net (label shapes are "as seen from this sheet's circuit", style 5.3):

| Where | MOSI / SCLK | MISO | Why |
|---|---|---|---|
| die symbol lands 10 / 11, 9 | `output` | `input` | the die drives SCLK / MOSI and reads MISO (firmware + table); plain `output` (not `tri_state`): high-Z in reset is only inferred from S206_half's gate |
| B camera sheet | (local labels, no shape) | | only the note changes |
| S206_full P3 (Connector sheet, p3_plug p4 / p6 / p14 redrawn), J1, Sensor sheet P3-side | `output` | `input` | die only, no flash on the board: the lines leave the board / come in |
| S206_half P3 (redrawn), Sensor sheet P3-side | `bidirectional` | `bidirectional` | the die masters them while it runs, the processor masters the flash on the same lines while the die is in reset |
| S206_half Sensor sheet die side `CAM_SCLK` / `CAM_MOSI` / `CAM_MISO` | `output` (kept) | `bidirectional` (kept) | both masters (the die, P3 through R3) sit on this sheet; the flash (Flash sheet) only takes SCLK / MOSI and drives MISO |
| `sensor_flash` template (S206_half, S304_half Flash sheets) | `input` (kept) | `output` (kept) | the flash is always a slave |
| `p3_plug` template default (S304_half identity, S304_full_27) | `input` (kept) | `output` (kept) | S304_half: P3's SPI reaches only the flash (processor master); S304_full_27: open one-pad nets, no driver; S304_full: omitted (GND). Comment updated |
| A J3 + U2 columns | `bidirectional` | `bidirectional` | A runs both roles: SSP0 slave to the 206 die, SSP0 master to the half boards' flash at boot |
| D J3 + U2 columns | `bidirectional` | `bidirectional` | same pins and balls as A; nothing drives them on D (no SSP use in D's firmware, S304_full_27 open): A's family view **[fx2: superseded, now MOSI / SCLK `input`, MISO `output`; see the note at the top]** |
| `SCT_NSS` everywhere | unchanged (A / D `output`, sensor boards `input`) | | land 8 as the connector table has it |

Files changed (Fix 1):

| File | Old -> new |
|---|---|
| `schematic_common/symbols/Sensor_Die_18L.yaml` | land 11 SCLK `input` -> `output`; land 10 MOSI `input` -> `output`; land 9 MISO `tri_state` -> `input`; land 8 unchanged; `description` "SPI interface on lands 8-11" -> "SPI on lands 8-11, the die the master (drives SCLK / MOSI, reads MISO)"; `source`: "(LPC master: ...)" and "MISO is tri-state: S206_half shares ..." replaced by the firmware evidence (firmware check 2026-12-10, `schematic/reviews/fw_pins/`: fw_pins_B.md 3, fw_pins_review_rv1.md 4), the table's agreement, land 8 kept as the table, the flash sharing; "the user's connector table" -> "the connector table"; a comment over the SPI pins |
| `B/decisions/schematic/sheets/camera.yaml` | note "SPI master U2 (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS by GPIO (P2_13, P1_4 or P1_5)" -> "SPI master = the die, slave = U2 (SSP0): SCK P3_0 / MOSI P1_2 in, MISO P1_1 out, SSEL P1_0 (MCU)"; header comment "B drives the die over SPI straight from U2" -> "U2 and the die share the SPI lines straight (... the die is the SPI master ...)" |
| `S206_full/decisions/schematic/sheets/connector.yaml` | p3_plug omit `[gnd7]` -> `[gnd7, p4, p6, p14]` + the three stubs / labels redrawn on the template's points: MOSI / SCLK `output`, MISO `input`; J1 labels MISO `output` -> `input`, SCLK / MOSI `input` -> `output`; header comment |
| `S206_full/decisions/schematic/sheets/sensor.yaml` | P3-side labels SCLK / MOSI `input` -> `output`, MISO `output` -> `input`; frame title "... SPI from P3 via R3" -> "... SPI via R3 to P3" |
| `S206_half/decisions/schematic/sheets/connector.yaml` | p3_plug omit `[gnd7]` -> `[gnd7, p4, p6, p14]` + the three stubs / labels redrawn: MOSI / SCLK / MISO `bidirectional`; header comment |
| `S206_half/decisions/schematic/sheets/sensor.yaml` | P3-side labels SCLK / MOSI `input` -> `bidirectional`, MISO `output` -> `bidirectional`; die-side labels kept (comment says why); frame title "... SPI from P3 via R3" -> "... SPI via R3 to P3" |
| `A/decisions/schematic/sheets/camera.yaml` | U2-side (x 4700) and J3-side (x 7300) SCLK / MOSI `output` -> `bidirectional`, MISO `input` -> `bidirectional`; comment |
| `D/decisions/schematic/sheets/camera.yaml` | the same six labels as A; comment **[fx2: the six labels now SCLK / MOSI `input`, MISO `output`; comment rewritten]** |
| `schematic_common/templates/p3_plug.yaml` | comment only (the SPI shapes = the flash view; the 206 boards redraw p4 / p6 / p14); data unchanged |

Checks after Fix 1 (private builds, `--work fx1`): A, B, D, S206_full, S206_half: 0 tool errors / 0 warnings, ERC 0
left (same accepted counts as the baseline), parity 0 left, netlist unchanged (67 / 53 / 70 / 32 / 35 same pads),
names 0 differ, lint 0. Sheet files changed vs the baseline: A / D camera (6 labels), B camera (die symbol's 3 pin
types + description, the note), S206_full / S206_half connector (the three redrawn stubs / labels, file order) and
sensor (labels, title, die symbol).

## Fix 2: the B10-H1 link named SSP0_SSEL (A, B, D)

The link U2 B10 (P2_9: FUNC1 CTOUT_3, datasheet Table 3) - H1 (P1_0: FUNC5 SSP0_SSEL) carries the SSP0 slave select made
by the SCT in four firmwares (xr, m8, m3824, c1300: `fw_pins_names.md` F24); C has no link (both balls open: nothing
to do). Mechanism as the 13a sync: a label in the template, then the PCB rename through a map.

- Schematic: template `mcu_gpio` (A, B, D place it; C omits the id): a GLOBAL label `SSP0_SSEL` (shape `passive`:
  both ends on this sheet, one driving, one reading) on the link's lower corner, local [600, 1000], text to the left
  between the VDD and GND combs, id `boot3_p1_0` (C's omit drops it with the link). Global, not local: a local label
  would make KiCad's name `/MCU/SSP0_SSEL`, and the PCB name is to be `SSP0_SSEL`. KiCad's ERC does not report a
  global label used once (the single-label check is off in these projects: none appeared). The template's note
  "As built: P2_9 (BOOT3) joined only to P1_0, both pulled up inside" -> "As built: P2_9 (BOOT3, CTOUT_3) joined only
  to P1_0 (SSP0_SSEL), both pulled up inside" (86 characters; datasheet function names only).
- PCB: maps `schematic/rename/A_ssel.yaml`, `B_ssel.yaml`, `D_ssel.yaml` (`"Net-(U2G-P1_0)": "SSP0_SSEL"`), applied with
  `tools/rename.py <B> --nets` (A 4 values in 3 files, B 6 in 6, D 11 in 11 incl. D's two variant rule conditions;
  every occurrence of the old name outside notes; notes keep `P2_9_P1_0` as history).

Files changed (Fix 2):

| File | Old -> new |
|---|---|
| `schematic_common/templates/mcu_gpio.yaml` | + label `{net: SSP0_SSEL, at: [600, 1000], dir: left, kind: global, shape: passive, id: boot3_p1_0}`; note text as above; header comment |
| `schematic/rename/A_ssel.yaml`, `B_ssel.yaml`, `D_ssel.yaml` | new maps `Net-(U2G-P1_0)` -> `SSP0_SSEL` |
| `A/decisions/nets.yaml`, `tracks/F.Cu/bga_w.yaml` (2), `vias/lower.yaml` | `Net-(U2G-P1_0)` -> `SSP0_SSEL` (rename.py) |
| `B/decisions/nets.yaml`, `tracks/B.Cu/bga_east.yaml`, `tracks/B.Cu/mid_west.yaml`, `tracks/In3.Cu/all.yaml`, `vias/centre_east.yaml`, `vias/centre_west.yaml` | the same |
| `D/decisions/nets.yaml`, `tracks/F.Cu/bga_w.yaml`, `tracks/F.Cu/mid.yaml`, `tracks/In2.Cu/all.yaml`, `vias/lower.yaml`, `vias/upper.yaml`, `zones/bcu.yaml`, `zones/fcu.yaml`, `zones/in2.yaml`, `variants/jlcpcb.yaml`, `variants/pcbway.yaml` (rule conditions) | the same |
| `A|B|D/decisions/nets.yaml` | + a dated header line (2026-12-10, fix fx1) |
| `schematic/reviews/naming_nets.md` | R7's example and the "Unchanged blocks" list: `P2_9_P1_0` (A, B, D) -> `SSP0_SSEL` with its history |

Checks (Fix 2):

| Board | PCB before / after (faithful, jlcpcb, pcbway; `draw.py --work fx1 --drc`) | samecopper before vs after (through the map) | Schematic (`sch.py --work fx1 --pcb-dir work/<B>/drafts/fx1`, schcheck) |
|---|---|---|---|
| A | DRC 0 / 0 (2 decided exclusions) x 3, before and after | IDENTICAL x 3 | 0 / 0; ERC 8 / 8 accepted, 0 left; parity 0 left; netlist 67 / 67; names 0 differ (`SSP0_SSEL` = B10 + H1); lint 0 |
| B | DRC 0 / 0 (5-6 decided) x 3, before and after | IDENTICAL x 3 | 0 / 0; ERC 5 / 5, 0 left; parity 0 left; netlist 53 / 53; names 0 differ; lint 0 |
| D | DRC 0 / 0 (12 decided) x 3, before and after | IDENTICAL x 3 (incl. the two variant rule conditions) | 0 / 0; ERC 10 / 10, 0 left; parity 0 left; netlist 70 / 70; names 0 differ; lint 0 |

`rename.py` reload on all three: nets as planned, decision problems 0 before / 0 after. In every schematic netlist
`SSP0_SSEL` = U2.B10 + U2.H1 only. C: the template change is dropped with its omitted id (C's five sheet files
byte-identical to the baseline).

## Pair projects (private builds `sch.py --pair <P> --work fx1`, `schcheck.py --pair <P> --work fx1`, lint by `schcheck.py A --dir`)

| Pair | vs its own two boards | vs the complete board | ERC | lint |
|---|---|---|---|---|
| S206_full + A | 0 differences | 81 nets same, 15 differences all known | 0 left (1 new, accepted by the map: the P3_7 contact) | 0 |
| S206_half + A | 0 | 78 same, 18 known | 0 left (1 new, accepted) | 0 |
| S304_full + A | 0 | 88 same, 10 known | 0 left (6 new, accepted: A's SPI balls on GND) | 0 |
| S304_half + A | 0 | 89 same, 7 known | 0 left | 0 |
| S304_full_27 + D | 1 known (the open contact) | 84 same, 13 known | 0 left | 0 |

The same counts as the published pairs (SCHEMATIC.md, phase 3): the shapes and the new name change no join.

## Rebuild list for the orchestrator (shared builds)

- **PCBs + fab sets: A, B, D** (faithful, jlcpcb, pcbway): the net `Net-(U2G-P1_0)` is `SSP0_SSEL` in their decisions
  (copper identical, samecopper x 9); regenerate the fab sets (net names in the outputs) + gerbcheck.
- **Schematics: A, B, D, S206_full, S206_half** (sheets changed). C, S304_full, S304_half, S304_full_27: their sheet
  files are byte-identical; only the project library `family.kicad_sym` beside each schematic carries the die's old
  pin types until rebuilt (a rebuild of all nine keeps the nine project libraries equal).
- **Pairs: all five** (A in four, D in one, the die in the two 206 pairs) + their review pages.
- **Review pages**: `out/review_sch_A|B|D|S206_full|S206_half` (+ PDFs) and the five pair pages.

## Not changed (on purpose)

- Land 8 (nSS / `SCT_NSS`, `CAM_SCT_NSS`): symbol type and every label shape as before (the connector table).
- The `sensor_flash` template (the flash is a slave), S206_half's die-side labels, S304_half's P3 labels (flash only),
  S304_full_27's unused P3 SPI labels (the template default; no driver on that board).
- B's camera sheet keeps local labels (no shapes); its frame title and the die18 template (no labels, wire comments
  only).
- No other net name; notes in the PCB decision files keep `P2_9_P1_0` as history (rename.py never edits notes).

## Where I am

Done: both fixes applied and checked, report complete.
