# Fix fx2: board D's SPI label shapes as the die's slave, and the stale docs after fx1 (agent fx2, 2026-12-10)

Follow-up to fix fx1 (commit c22b1a7; `fix_fx1.md`) after review rfx (`fix_fx1_review_rfx.md`, item 2.5 PROBLEM and
section 6). The orchestrator's decision: option (a), D gets the slave view.

## Summary

1. **D's six SPI labels** (`D/decisions/schematic/sheets/camera.yaml`; U2 column x 4700, J3 column x 7300): SCLK /
   MOSI `bidirectional` -> `input`, MISO `bidirectional` -> `output` (as seen from U2, style 5.3). Comment rewritten:
   no D firmware is the SPI master; Nano 200 runs U2's SSP0 as the slave of an 18-land 206 die on a sensor board not
   among ours (`fw_pins_r2_pro_49x_nano200.md` 5.1 / 5.3), Nano 300 leaves the lines idle (`fw_pins_D.md` 3); A stays
   `bidirectional`. SCT_NSS unchanged (`output`). A not touched.
2. **Pair `S304_full_27+D`**: nothing to change. The map holds no label shapes; S304_full_27's P3.4 / 6 / 14 are open
   one-pad nets (template `p3_plug` default MOSI / SCLK `input`, MISO `output`, now the same view as D's J3).
   Optional, not done: its `known` note "D joins U2 B10 + H1 (P1_0)" could name `SSP0_SSEL` (rfx section 6).
3. **Docs**: `DRAFTING.md` template rows `mcu_gpio` (the B10 - H1 link with the global label `SSP0_SSEL`, C omits
   `boot3_p1_0`) and `p3_plug` (flash-view SPI shapes; the 206 boards omit / redraw p4 / p6 / p14 with the die-master
   shapes; S304_full_27 SPI pins open); `SCHEMATIC.md` new section "After the stage: the firmware pin check, fixes
   fx1 / fx2 (2026-12-10)" (die = SPI master, label shapes per board, `SSP0_SSEL` on A, B, D, provenance
   `schematic/reviews/fw_pins/`, "on the user's answers"); `fix_fx1.md` a dated "fx2 follow-up" note at the top plus
   two inline `[fx2: ...]` marks on the D table rows (history kept).
4. **Checks** (private, `--work fx2`): D and the D pair the same as the baseline except the six label shapes (below).
5. **Orchestrator rebuild**: D's schematic (`sch.py D` + schcheck + its review page / PDF) and the pair
   `S304_full_27+D` (`sch.py --pair S304_full_27+D --publish`, pair check, lint, review page). No PCB, fab set or other
   board changes; the project library is unchanged (no symbol touched).

## Progress

- [x] 0. Read fix_fx1.md, the review, the Nano 200 / Nano 300 reports, D's camera sheet, the pair map; baseline build
- [x] 1. D's camera sheet: SCLK / MOSI `input`, MISO `output` (six labels), comment citing both firmware reports
- [x] 2. D pair project (`S304_full_27+D.yaml`): checked, nothing to change
- [x] 3. Docs: DRAFTING.md template rows `p3_plug`, `mcu_gpio`; SCHEMATIC.md fx1 / fx2 entry; fix_fx1.md dated note
- [x] 4. Checks: `sch.py D --work fx2`, `schcheck.py D --work fx2`; the pair with `--work fx2`
- [x] 5. Summary, rebuild list

## Where I am

Done. No commits (as asked); no shared outputs touched (only `work/D/schematic/fx2/`, `work/pairs/fx2/`).

## Facts used

| Fact | Source |
|---|---|
| Nano 200 42.32.3.10 runs on D: SSP0 slave (CR1.MS = 1), A8 SSP0_SCK in, K1 SSP0_MOSI in, K2 SSP0_MISO out (via R2), B10 CTOUT_3 -> H1 SSP0_SSEL; the die (206, 18 lands) is the master; its sensor board is not one of our five | `fw_pins_r2_pro_49x_nano200.md` 5.1, 5.3 (batch table, Summary) |
| Nano 300 never touches SSP0 / SSP1; the SSP lines PCB-ONLY; S304_full_27's P3.4 / 6 / 14 have no copper | `fw_pins_D.md` 3.1 (line 247), 3.2 |
| Compact Pro on D: no SSP; so no D firmware is the SPI master | review rfx section 1; `fw_pins_names.md` 8b |
| Shape rule: as seen from this sheet's circuit | `DRAFTING.md` style 5.3 |

## Change

| File | Old -> new |
|---|---|
| `D/decisions/schematic/sheets/camera.yaml` | labels SCLK (4700, 4500) / MOSI (4700, 4600) `bidirectional` -> `input`; MISO (4700, 4700) -> `output`; J3 side MISO (7300, 3200) -> `output`, SCLK (7300, 3600) / MOSI (7300, 3700) -> `input`; the comment over `labels:` rewritten (fx1 "on D they carry nothing: D's firmware leaves SSP0 unused" -> the Nano 200 / Nano 300 facts, both reports cited) |
| `DRAFTING.md` | template table rows `mcu_gpio`, `p3_plug` (text only) |
| `SCHEMATIC.md` | + section "After the stage: the firmware pin check, fixes fx1 / fx2 (2026-12-10)" |
| `schematic/reviews/fw_pins/fix_fx1.md` | + dated fx2 follow-up note (top); `[fx2: ...]` marks on the D row of the decision table and on the D row of "Files changed (Fix 1)" |

## Checks (private builds)

Baseline = `sch.py D --work fx2` / `sch.py --pair S304_full_27+D --work fx2` on the unchanged decisions, copied to
scratch, then rebuilt after the change.

| Build | Result |
|---|---|
| `sch.py D --work fx2` | 0 errors / 0 warnings; 5 sheets, 60 units, 357 wires (as the baseline) |
| `schcheck.py D --work fx2` | ERC 10 items, 10 accepted, 0 left (the same 10 items as the baseline, compared item by item); parity 39 known, 0 left (drc_parity.json counts equal); netlist 70 / 70 same pads, names 0 differ; exported netlist identical to the baseline (106 nets: names, nodes, pin types); lint 0 problems, 0 style notes |
| sheet files vs baseline | `D.kicad_sch`, `D_mcu`, `D_power`, `D_usb` byte-identical; `D_camera` differs only in the six `(shape ...)` lines and their intersheet-reference field x (about 1.1 mm closer: the shorter input / output label outline) |
| `sch.py --pair S304_full_27+D --work fx2` | 0 errors; 24 mated pairs, 23 joined by name, 1 open (P3.12 / J3.14, listed) |
| `schcheck.py --pair S304_full_27+D --work fx2` | vs its two boards: 1 difference, known, 0 unexplained; vs C: 84 nets same, 13 differences all known, 0 unexplained (the same 13 as the baseline; only pad order inside two message strings differs); ERC 11 items on the boards' own lists, 0 new, 0 left |
| pair lint (`schcheck.py D --dir work/pairs/fx2/S304_full_27_D.kicad_sch --no-erc --no-parity --no-net`) | 0 problems, 0 style notes (179 units, 473 wires, 133 labels: as the baseline) |
| pair sheet files vs baseline | all byte-identical except `D_camera.kicad_sch` (the same six shapes) |

KiCad does not check global-label shapes, so ERC cannot change with them; the netlist pin types come from the symbols
(none touched).
