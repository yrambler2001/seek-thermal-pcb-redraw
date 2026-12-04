# Apply ra4: family renames on S304_full, S304_half and S304_full_27, copper proved unchanged

Agent ra4, 2026-12-04. Maps applied: `schematic/rename/<B>_nets.yaml` / `<B>_parts.yaml` for S304_full, S304_half,
S304_full_27, through `tools/rename.py` (dry run read line by line first; the apply's changed lines are exactly the
dry run's). Builds all private (`--work ra_before*` / `ra_after*`, in `work/<B>/drafts/`); nothing in `out/`, nothing
committed, nothing edited by hand. Logs: `work/schematic/ra4/` (dry runs, applies + diffs, build logs, samecopper
outputs, `fields.py` = the field check on the board files).

## Counts

| Board | Nets renamed (values) | Part lines changed (values) | Values / lines / files (rename.py) | Dry run: refused / unknown / ambiguous |
|---|---|---|---|---|
| S304_full | 2: `+2V8` -> `+2V8_CAM` (10), `VIN` -> `VIN_A` (8) | 40 (bottom 34, holes 5, top 1; 58 values) | 76 / 58 / 7 | none |
| S304_half | 5: `+2V8` -> `+2V8_CAM` (10), `VIN` -> `VIN_A` (6), `U3_VCC` -> `FLASH_VCC` (18), `U3_CS_N` -> `FLASH_CS_N` (4), `nSS` -> `SCT_NSS` (7) | 28 (bottom 23, holes 4, top 1; 55 values) | 100 / 73 / 12 | none |
| S304_full_27 | 1: `nSS` -> `SCT_NSS` (1: the single-pad net in nets.yaml) | 18 (bottom 12, holes 5, top 1; 32 values) | 33 / 19 / 4 | none |

- Files touched: S304_full `nets.yaml`, `parts/{bottom,holes,top}.yaml`, `tracks/B.Cu/main.yaml`,
  `tracks/In2.Cu/main.yaml`, `vias.yaml`; S304_half the same set + `tracks/In1.Cu/user.yaml`,
  `tracks/In2.Cu/user.yaml`, `zones/bcu.yaml`, `variants/{jlcpcb,pcbway}.zones.yaml` (6 rule conditions
  `B.NetName == 'U3_CS_N' / 'U3_VCC'` -> `FLASH_*`; the variant builds' `.kicad_dru` carry the new names, none of the
  old); S304_full_27 `nets.yaml`, `parts/{bottom,holes,top}.yaml`. Line endings kept (LF, as in git).
- Reload after writing: nets, refs and part fields as planned; decision problems 0 before, 0 after on all three.
- `sensors_common/footprints/` needed no change (no rename touches a land type).
- One free text names an old name (rename.py lists it, does not change it): S304_full `fab.yaml` line 65,
  `notes.jlcpcb` (printed on the fab drawing): "... the supposed In2 +2V8 run moved 1.24 mil off H1" - that run is now
  `+2V8_CAM`. Left as written (not in this brief's hand-edit list): **for the orchestrator** (a one-word edit, or
  regenerate with the fab sets after the sync). Notes / sources naming old names left as history (S304_full 22,
  S304_half 26, S304_full_27 2, per rename.py).

## Builds and samecopper

| Board | Build | DRC before | DRC after | Readback check (after) | samecopper (before vs after, net map) |
|---|---|---|---|---|---|
| S304_full | base | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |
| S304_full | jlcpcb | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |
| S304_full | pcbway | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |
| S304_half | base | 0 / 0 | 0 / 0 | 0 differences | **IDENTICAL** |
| S304_half | jlcpcb | 0 / 0 | 0 / 0 | 0 differences | **IDENTICAL** |
| S304_half | pcbway | 0 / 0 | 0 / 0 | 0 differences | **IDENTICAL** |
| S304_full_27 | base | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** |
| S304_full_27 | jlcpcb | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** |
| S304_full_27 | pcbway | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** |

(DRC = violations / unconnected; the excluded ones are the decided exclusions, the same markers before and after.)
Every item kind identical (pads, tracks, vias, zones, graphics, labels, footprints, edges); fills within 0.005 mm
everywhere (largest edge distance 0.102 mil = 0.0026 mm, S304_full_27 base); no inner-via flashing note in any run;
no `PROBLEM` line in any of the 18 builds (decisions-level problems 0 before and after). "Not geometry" lists exactly
the planned value / field changes (S304_full 40, S304_half 28, S304_full_27 18 footprints). The after boards carry
only the new names (`+2V8_CAM`, `VIN_A`, `FLASH_VCC`, `FLASH_CS_N`, `SCT_NSS`; S304_full_27 keeps `+2V8` by its map).

**Fields on the footprints** (after-builds' `.kicad_pcb`; all hidden on B.Fab, these are bottom parts; draw.py's
readback check compares them with the decisions: 0 differences):

| Board | Part | Value | MPN | Manufacturer | Datasheet | Description |
|---|---|---|---|---|---|---|
| S304_full | U2 | LP5907-2.8 | LP5907SNX-2.8/NOPB | Texas Instruments | ti.com lp5907.pdf | LDO regulator 2.8 V 250 mA ... |
| S304_full | P3 | DF40C-24DP-0.4V | DF40C-24DP-0.4V(51) | Hirose | hirose.com DF40 catalog | Board-to-board plug 24 contacts ... |
| S304_half | U4 | 74AHC1G32 | 74AHC1G32GW | Nexperia | (none) | Single 2-input OR gate, SC-70-5 ... |
| S304_half | U3 | MX25L3233F | (removed, as mapped) | Macronix | macronix.com MX25L3233F pdf | SPI NOR flash 32 Mbit 3 V ... |
| S304_full_27 | P3 | DF40C-24DP-0.4V | DF40C-24DP-0.4V(51) | Hirose | hirose.com DF40 catalog | Board-to-board plug 24 contacts ... |
| S304_full_27 | C1 | 2.2uF | - | - | (none) | Capacitor 2.2 uF 0402 |

The variants carry the same fields (S304_half jlcpcb U2 checked; samecopper lists the same field changes on every
variant pair).

## Odd but as the maps say (for a glance, not changed)

- S304_half R1 keeps value `DNP` (its new description: "Resistor 0402, not fitted (value unknown)").
- S304_half X1 value `?MHz` (frequency unknown); U3 keeps value `MX25L3233F` with no MPN.
- Board-folder readings and history outside `decisions/` keep the old names (`netlist/names_sc304.yaml`,
  `names_sc27.yaml`, README, reviews); not decisions, not changed.

## Summary

- S304_full: 2 nets (18 values), 40 part lines (58 values), 7 files; S304_half: 5 nets (45 values), 28 part lines
  (55 values), 12 files incl. 6 variant rule conditions; S304_full_27: 1 net (1 value), 18 part lines (32 values),
  4 files. No refusals, no unknown or ambiguous names; apply = dry run.
- 18 private builds (base + jlcpcb + pcbway, before / after): DRC 0 / 0 everywhere (same exclusions), readback 0
  differences, decision problems 0. samecopper IDENTICAL on all nine pairs; fields show on the footprints.
- Open: S304_full's fab note (jlcpcb) still says "+2V8 run" (now `+2V8_CAM`): a free text for the orchestrator.
