# Review rfx of fix fx1 (commit c22b1a7): die = SPI master, B10-H1 = SSP0_SSEL

Reviewer rfx, 2026-12-10. Independent check of `fix_fx1.md` against the firmware facts, the YAML, the generated
schematics / PCBs and the shared rebuild logs (`work/schematic/orch/fx_*`). Read-only: only this report written;
helper scripts, kicad-cli netlist exports and PNG crops in `work/fw_pins/rfx/` (`netscan.py`, `labels.py`,
`schdiff.py`, `nettypes.py`, `*_net.net`, `*_crop.png`).

## Summary

**Fix 1 (die = SPI master) and fix 2 (`SSP0_SSEL`) are applied correctly; one PROBLEM, on D's rationale.**

- OK: `Sensor_Die_18L` lands 11 / 10 `output`, 9 `input`, 8 unchanged, in the YAML, in all 14 project libraries and in
  the embedded sheet copies. Label shapes match the firmware facts on B (note), S206_full (output / output / input),
  S206_half (bidirectional on P3; die side and flash template consistent), A (bidirectional: both roles), and the S304
  boards are untouched. No `erc_accepted.yaml` or pair map changed; ERC counts as the baseline; no ERC item on an SPI
  net; no net with two output pins in any board or pair netlist.
- OK: the generated sheets differ from the pre-fix builds only in the intended labels / types / texts and the one new
  `SSP0_SSEL` label (A, B, D MCU sheets, at the link's lower corner, readable). Netlist: `SSP0_SSEL` = U2.B10 + U2.H1.
- OK: PCB `SSP0_SSEL` on exactly B10 + H1 and their tracks / vias / pad zones / teardrops on all nine A / B / D builds;
  D's two variant rule conditions renamed; samecopper x 9 shows only this net name; old name gone from every
  output incl. the fab zips.
- **PROBLEM (2.5): D.** Its six SPI labels are `bidirectional` "because D's firmware leaves SSP0 unused". Round 2
  (Nano 200, committed before fx1) runs D's SSP0 as the 206 die's slave, and no D firmware masters SPI. Choose (a)
  D -> SCLK / MOSI `input`, MISO `output`, or (b) keep `bidirectional` as A's family view. In both cases fix the
  comment (`D/.../camera.yaml` 76-78) and the D lines of `fix_fx1.md`.
- NOTEs: B note "SSEL P1_0" could say "made by the SCT from nSS"; S206_full's boot-probe caveat; DRAFTING.md
  template table rows (p3_plug, mcu_gpio) incomplete; SCHEMATIC.md has no fx1 entry; pre-existing "the user's"
  texts outside fx1 (Sensor_Die_23L, S304 sensor sheets, S206_half flash, pair roots).

## Progress

- [x] 1. Firmware facts re-read (rv1 item 4, rv2 items 3 / 4 / 7, rv3 item 5, fw_pins_A1 3.2, fw_pins_D, round 2 n200)
- [x] 2. Pin types and label shapes per board / sensor board; ERC acceptance and pair maps before / after
- [x] 3. Generated schematics (out/<B>, out/pairs): types, shapes, SSP0_SSEL placement; nothing else moved
- [x] 4. PCB side: SSP0_SSEL pads / tracks / vias; D variants; samecopper logs
- [x] 5. Texts: phrasing, provenance
- [x] 6. Stale statements in current docs

## Where I am

Done. Review complete; nothing edited outside this report and `work/fw_pins/rfx/`.

## 1. The firmware facts used (re-read, not taken from fix_fx1.md)

| Fact | Source | Holds |
|---|---|---|
| 206-die capture: SSP0 CR1.MS = 1 (slave), SOD = 0; SCK (A8) / MOSI (K1) / SSEL (H1) inputs, MISO (K2) the only SSP output; SCT CTOUT_3 on P2_9 (B10) looped to P1_0 = SSP0_SSEL (H1) | `fw_pins_review_rv1.md` item 4 (B, XR 4.8.2.1); `fw_pins_review_rv2.md` item 4 (A, 8hz) | yes |
| Connector table, processor side: MOSI in, SCLK in "from Sensor", MISO out, nSS out | `fw_pins_review_rv3.md` item 5; `SENSORS.md` 104-109 | yes |
| A is SSP0 MASTER of the half boards' flash in a boot probe (ff, 9hz, 10.109, 8hz app + bootloader), CS = GPIO P2_13, the die held in reset (ARESET_N low) | `fw_pins_review_rv2.md` item 3, `fw_pins_A1.md` 3.2 | yes ("four firmwares" in A's comment = ff / 9hz / 8hz / 10.109) |
| S206_half: flash on the die's lines, CS# = ARESET_N OR nSS (U4): the processor masters the flash only while the die is in reset | `sensor_flash.yaml` header, rv3 item 5 | yes |
| S206_full: no flash; 3.8.1.24 (its firmware) has no sensor-flash SPI; an 8hz-type image would still clock its boot probe into the die (in reset) | `fw_pins_A3.md` 115, rv2 items 4 / 7, A1 3.2 "UNSURE (206 boards)" | yes (see 2.3 NOTE) |
| D: Nano 300 never touches SSP (`fw_pins_D.md`); **Nano 200 42.32.3.10 runs on D as the SSP0 SLAVE of an 18-land 206 die** (A8 SSP0_SCK in, K1 SSP0_MOSI in, K2 SSP0_MISO out, B10 CTOUT_3 -> H1 SSP0_SSEL, "LIVE on D"); Compact Pro on D: no SSP. No D firmware masters SPI | `fw_pins_r2_pro_49x_nano200.md` 21, 32-46, 228-305 (commit f1e7510, before fx1); `fw_pins_names.md` 8b / F24 row (339, 345) | yes -> 2.5 PROBLEM |
| Land 8 (nSS): the user keeps it as the table has it (die input, processor output), though the B application only reads it (CTIN_4) | rv1 item 2; the brief | kept, as asked |

## 2. Pin types and label shapes, board by board

### 2.1 Die symbol `Sensor_Die_18L` - OK

Lands 11 SCLK / 10 MOSI `output`, 9 MISO `input`, 8 nSS `input` (unchanged), in the YAML and in all fourteen
generated project libraries (`out/<B>/family.kicad_sym` x 9, `out/pairs/*/family.kicad_sym` x 5) and in the embedded
copies of the five sheets that place it (B camera, S206_full / S206_half sensor, the two S206 pair sensor sheets):
`input:8 input:9 output:10 output:11` everywhere. Description / source text: accurate (see 5).

### 2.2 B (local labels) - OK, one NOTE

No shapes (local `CAM_*` labels). Netlist (kicad-cli export of `out/B`): CAM_MOSI = U2.K1 bidirectional + U3.10
output; CAM_SCLK = U2.A8 / J1 bidirectional + U3.11 output; CAM_MISO = U2.K2 bidirectional + U3.9 input: no net with
two outputs. The note "SPI master = the die, slave = U2 (SSP0): SCK P3_0 / MOSI P1_2 in, MISO P1_1 out, SSEL P1_0
(MCU)" is right (rendered page 5: fits the frame, one line).
- NOTE: the next note line names nSS = P2_13 + P1_4 + P1_5; a reader may take "SSEL P1_0" for the die's nSS. Optional
  wording: "SSEL P1_0 (made by the SCT from nSS, MCU sheet)". Not required.

### 2.3 S206_full - OK, one NOTE

P3 stubs p4 / p6 / p14 redrawn on the template's points (71.12, 50.80 / 53.34 / 63.50 mm, the same as S304_half's
template labels), MOSI / SCLK `output`, MISO `input`; J1 the same; Sensor sheet P3-side the same; die side local
labels. True to the facts: the die is the only active part on this board; its firmware (3.8.1.24) has no flash SPI.
- NOTE: an 8hz-type image run with S206_full would clock its boot probe from the processor into these lines while the
  die is in reset (nothing on S206_full listens). "As seen from this board's circuit" (DRAFTING 5.3) output / input
  still reads right. Three `output` labels on one net (P3, J1, Sensor sheet) follow the established "as seen from the
  sensor board" convention (review_rv10; before fx1 the same three were all `input`): not an output-to-output pin pair,
  and KiCad does not check global-label shapes.

### 2.4 S206_half - OK

P3 (redrawn) and Sensor-sheet P3 side: MOSI / SCLK / MISO `bidirectional` (die master while running, processor master
of the flash while the die is held in reset) - true. Die side kept: CAM_SCLK / CAM_MOSI `output`, CAM_MISO
`bidirectional`, Flash sheet (template `sensor_flash`) CAM_SCLK / CAM_MOSI `input`, CAM_MISO `output`: consistent
(the flash is always a slave). Netlist: CAM_MOSI = U5.10 output + U3.5 (flash SI/IO0) bidirectional; CAM_SCLK = U5.11
output + U3.6 input; CAM_MISO = U5.9 input + U3.2 bidirectional: no two-output net.

### 2.5 A and D - A OK; D PROBLEM (rationale wrong, shape choice to re-decide)

- A: U2 column (x 4700) and J3 column (x 7300) SCLK / MOSI / MISO `bidirectional`, SCT_NSS `output` kept: true (A runs
  both roles: 8hz / 3.8.1.24 slave, ff / 9hz / 8hz / 10.109 flash master).
- **D: PROBLEM.** Same six labels `bidirectional`, with the comment in `D/decisions/schematic/sheets/camera.yaml`
  (lines 76-78): "on D they carry nothing: D's firmware leaves SSP0 unused and S304_full_27 leaves P3.4 / 6 / 14
  open". That is out of date: Nano 200 (round 2, `fw_pins_r2_pro_49x_nano200.md`, committed in f1e7510 before fx1;
  also `fw_pins_names.md` F24 row and 8b) runs D's SSP0 as the 206 die's slave and is the first LIVE use of D's
  B10-H1 link; no known D firmware masters SPI. So D's own firmware view is SCLK / MOSI `input`, MISO `output` (B's
  direction), not "nothing". `fix_fx1.md` repeats it ("D the same pins, unused"; the D row of the decision table).
  Two acceptable outcomes, the orchestrator's / user's choice:
  (a) D's six labels -> SCLK / MOSI `input`, MISO `output` (U2 the slave of a 206 die, as Nano 200) + comment;
  (b) keep `bidirectional` as A's family view (same J3 pins / balls) and rewrite the comment to "Nano 200 uses them
  with D as the die's SSP0 slave; Nano 300 leaves them unused; S304_full_27 leaves P3.4 / 6 / 14 open".
  Either way the comment must change. Copper / ERC unaffected.

### 2.6 S304 boards - OK (untouched where they should be)

S304_half (flash only, processor master): P3 + Flash sheet MOSI / SCLK `input`, MISO `output` (template default),
true. S304_full: SPI pads on GND (no labels), unchanged. S304_full_27: template default on open one-pad nets,
unchanged (a pre-existing choice; nothing drives them). Their sheets compare item-for-item equal to the pre-fix
builds except S304_half's X1 texts, which come from commit eaf72fc (X1), not fx1 (section 3).

### 2.7 ERC acceptance and pair maps - OK

- No `erc_accepted.yaml` and no `schematic_common/pairs/*.yaml` changed in c22b1a7 (last changes 2026-12-04 /
  2026-12-07; working tree clean). Accepted counts as the baseline: A 8, B 5, C 8, D 10, S206_full 13, S206_half 14,
  S304_full 1, S304_half 2, S304_full_27 5; pairs 1 / 1 / 6 / 0 / 0 new, all pre-existing (P3_7 contact, S304_full's
  grounded SPI).
- The shared ERC reports (`work/<B>/schematic/check/erc.json`) carry only `pin_to_pin` (U2 balls on rails) and
  `isolated_pin_label` (P3 odd row, U3_4) items: none on an SPI net or SSP0_SSEL. KiCad does not check global-label
  shapes, so no shape mismatch can hide behind an acceptance; the pin-type check over the exported netlists of B,
  S206_full, S206_half and both S206 pairs finds no net with two `output` pins.
- `single_global_label` (SSP0_SSEL used once per project): not reported (no ERC item), as the drafter says.

## 3. Generated schematics - OK

Normalised compare (`schdiff.py`: wires, labels with shape and position, symbols, texts, no-connects, junctions,
embedded pin types; UUIDs / order ignored) of `out/` against the newest pre-fix builds on disk (A / S206_half / S304_half
in `work/pairs/x1a_*` 17:07; S206_full / S304_full `work/<B>/schematic/sp2` 18:25; C / D `rp4`; B `ys1_B`; S304_full_27
and S304_full + A `work/pairs/rp4_*`; S206_full + A `work/pairs/rp2_S206_full`):

| Sheet(s) | Only in the pre-fix build -> only in out/ |
|---|---|
| A_camera, D_camera (boards and pairs) | 6 global labels SCLK / MOSI / MISO, same positions: `output` / `output` / `input` -> `bidirectional` |
| A_mcu, B_mcu, D_mcu (boards and pairs) | + global label `SSP0_SSEL` passive at (33.02, 127.00) rot 180; the note text "As built: P2_9 (BOOT3, CTOUT_3) joined only to P1_0 (SSP0_SSEL), ..." |
| B_camera | die pin types; the SPI note |
| S206_full connector | P3 + J1: MOSI / SCLK `input` -> `output`, MISO `output` -> `input` (same positions) |
| S206_full sensor | 3 P3-side labels as above; die pin types; frame title "... SPI via R3 to P3" |
| S206_half connector | P3 MOSI / SCLK / MISO -> `bidirectional` (same positions; wires the same set, only file order) |
| S206_half sensor | 3 P3-side labels -> `bidirectional`; die pin types; frame title; (the X1 text = eaf72fc, not fx1) |
| every other sheet of the nine boards and five pairs, C's five sheets, S206_half flash, S304_* | no difference (S304_half: X1 texts from eaf72fc only) |

- `SSP0_SSEL` netlist (kicad-cli, A / B / D and the two S206 pairs): U2.B10 + U2.H1 only. C: no `SSP0_SSEL` anywhere in
  `out/C`.
- Rendered (A MCU page, 200 dpi crop): the label sits on the link's lower corner in the gap between the VDD comb
  (ends at C6) and the GND comb (starts at A2), inside the frame, readable; no intersheet reference (single use).
  S206_full / S206_half connector pages and B's camera note checked the same way: clean.

## 4. PCB side - OK

- Decisions: no `Net-(U2G-P1_0)` left in A / B / C / D decisions except the three dated header lines of
  `nets.yaml`; `P2_9_P1_0` survives only inside `note:` texts / comments (history, as the drafter says), never in a
  net value or a rule condition. The only `NetName` conditions naming the link are D's `jlc_neck_P2_9_via_F` /
  `pw_neck_P2_9_via_F` (`variants/jlcpcb.yaml`, `pcbway.yaml`): both now `B.NetName == 'SSP0_SSEL'`, and the built
  `out/D-jlcpcb/D.kicad_dru` / `out/D-pcbway/D.kicad_dru` carry it.
- Built boards (`netscan.py` over `out/<B>[-variant]/<B>.kicad_pcb`, all nine): `SSP0_SSEL` pads = exactly U2.B10 +
  U2.H1 on each. Other objects on the net: A 16 segments (TFW006 12 + TFW007 4) + via VL011 + 4 teardrop zones;
  B 10 segments + 2 vias + 5 teardrops; D 19 segments + vias VL025 / VU014 + the three named pad zones PZF_VU014 /
  PZB_VL025 / PZ2_VL025 + 6 teardrops; the same in the jlcpcb / pcbway builds. `Net-(U2G-P1_0)`: 0 files in
  `out/A*`, `out/B*`, `out/D*` (PCBs, sheets, gerbers, d356, and inside all 36 fab zips); `SSP0_SSEL` in the copper
  gerbers + d356 of every set.
- samecopper (shared, without the map, 9 logs `fx_same_*`): every difference line is `net: Net-(U2G-P1_0) ->
  SSP0_SSEL` (A 19, B 14, D 26 incl. D's 3 zones); 0 other lines; zones / fills / DRC identical (fills within 0.005
  mm). DRC 0 / 0 on the nine builds with the same decided exclusions (A 2, B 5 / 6 / 5, D 12). gerbcheck exit 0 on all
  nine sets.

## 5. Texts - OK for what fx1 publishes; one PROBLEM (D comment, 2.5), NOTEs

- Published texts added / changed by fx1 (sheet notes, frame titles, die description; symbol `source` in YAML):
  no "the user" phrasing; the die's old "the user's connector table" became "the connector table". The generated
  sheets of A, B, D, S206_full and S206_half contain no "user" text.
- Provenance checked against the sources: die `source` (rv1 item 4 register values, the table's directions, land 8
  kept, the flash gate) - accurate; mcu_gpio header + note (CTOUT_3 -> SSP0_SSEL, datasheet function names) -
  accurate; A's comment ("four firmwares") - accurate; S206_full / S206_half / p3_plug comments - accurate; rename maps'
  history (`*_sync.yaml`: `P2_9_P1_0` -> `Net-(U2G-P1_0)`) - accurate; `naming_nets.md` R7 / section 3 lines - accurate.
- PROBLEM (= 2.5): D's camera comment "on D they carry nothing: D's firmware leaves SSP0 unused" - wrong since Nano 200.
- NOTE: `fix_fx1.md` lists the select loop's users as "four firmwares (xr, m8, m3824, c1300)"; `fw_pins_names.md`
  F24 / 8b now adds n200 (on D) and the round-2 Compact images - the report is a dated record, so only worth a line
  if the D comment is fixed.
- NOTE (outside fx1, pre-existing): "the user's" still appears in published texts elsewhere - the `Sensor_Die_23L`
  description ("Pin names from the user's pin list", in every project library), S304_full / S304_half /
  S304_full_27 sensor sheets ("the user's list"), S206_half flash sheet ("the user, G5 answer 6"), and some pair root
  sheets. Not part of this fix; listed for a later pass if the rule applies to them.

## 6. Stale statements in current docs (not edited)

| Where | Says | Status |
|---|---|---|
| `D/decisions/schematic/sheets/camera.yaml` 76-78 | "on D they carry nothing: D's firmware leaves SSP0 unused" | stale vs Nano 200 (2.5) |
| `schematic/reviews/fw_pins/fix_fx1.md` lines 12, 46, 61 | "D the same pins, unused"; "D's firmware uses no SSP block"; "nothing drives them on D" | same |
| `DRAFTING.md` 1112 (template table, `p3_plug`) | "206: odd row open; ..." | incomplete: the 206 boards now also omit p4 / p6 / p14 and redraw them with the die-master shapes |
| `DRAFTING.md` 1102 (`mcu_gpio`) | straps / ties / no-connects only | incomplete: the template now places the global label `SSP0_SSEL` (id boot3_p1_0) |
| `SCHEMATIC.md` | no record of fx1 (the RP and X1 changes have "After the stage" sections, 460 / 508) | missing entry, not a wrong statement |
| `B/README.md` 238 | "names: ... P2_9_P1_0 from A / D" | historical step-2 record (also names CAM_DATA0 / 1, renamed long ago); harmless |
| `schematic_common/pairs/S304_full+A.yaml` 111, `S304_half+A.yaml` 124, `S304_full_27+D.yaml` 105 | "A / D joins U2 B10 + H1 (P1_0); C leaves both open." | right, could name `SSP0_SSEL`; optional |

Nothing in `SENSORS.md` (its connector table already gives the die-master directions), `README.md`, the other board
READMEs, `die18.yaml`, `sensor_flash.yaml` or `cam_mcu.yaml` states the old LPC-master direction, a tri-state MISO or
`Net-(U2G-P1_0)`.
