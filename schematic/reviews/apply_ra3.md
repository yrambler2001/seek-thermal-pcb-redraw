# Apply ra3: family renames on S206_full and S206_half, copper proved unchanged

Agent ra3, 2026-12-04. Maps applied: `schematic/rename/S206_full_nets.yaml` / `_parts.yaml`,
`schematic/rename/S206_half_nets.yaml` / `_parts.yaml`, through `tools/rename.py` (dry run read line by line first).
Builds all private (`--work ra_before*` / `ra_after*`, in `work/<B>/drafts/`); nothing in `out/`, nothing committed.
Logs: `work/schematic/ra3/` (dry runs, applies, build logs, samecopper outputs).

## Counts

| Board | Nets renamed | Part lines changed | Values / lines / files (rename.py) | Other files | Dry run: refused / unknown / ambiguous |
|---|---|---|---|---|---|
| S206_full | 18 | 20 (bottom 14, holes 5, top 1) | 87 / 69 / 10 | J1 tabs: `parts/bottom.yaml` (1 line, same file), new `footprints/FPC12_P0.5_TABS.yaml` | none |
| S206_half | 20 | 29 (bottom 24, holes 4, top 1) | 139 / 109 / 12 | - | none |

- No free texts (fab notes, footprint descriptions) named an old name. Notes / sources that do were left as history
  (S206_full 47, S206_half 44, per rename.py).
- Reload after writing: nets, refs and part fields as planned; decision problems 0 before, 0 after on both boards.
- S206_half: the four `variants/*.zones.yaml` rule conditions follow the renames (U3_VCC, U3_CS_N, CAM_DATA1, +2V8).

## Builds and samecopper

| Board | Build | DRC before | DRC after | Readback check (after) | samecopper (before vs after, net map) |
|---|---|---|---|---|---|
| S206_full | base | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** through the tab map (raw: only the 4 tab pad keys, below) |
| S206_full | jlcpcb | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** through the tab map (raw: the same 4 lines) |
| S206_full | pcbway | 0 / 0 (3 excluded) | 0 / 0 (3 excluded) | 0 differences | **IDENTICAL** through the tab map (raw: the same 4 lines) |
| S206_half | base | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |
| S206_half | jlcpcb | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |
| S206_half | pcbway | 0 / 0 (1 excluded) | 0 / 0 (1 excluded) | 0 differences | **IDENTICAL** |

(DRC = violations / unconnected; the excluded ones are the decided exclusions, the same markers before and after.)
Fills within 0.005 mm everywhere (largest 0.084 mil); no inner-via flashing note in any run; no `PROBLEM` line in any
build (decisions-level problems 0 before and after).

**The ref/pad note (S206_full)**: the raw compare lists exactly `only before: J1.13 @(573.50, 458.20)`, `J1.14
@(573.50, 179.00)`, `only after: J1.MP` at the same two places; everything else identical. samecopper has no pad map,
so `work/schematic/ra3/padmap.py` copies the before-build's readback with J1's pad numbers 13 / 14 -> MP (nothing
else changed); before-mapped vs after = IDENTICAL for all three builds (geometry, mask openings, DRC).

**Fields on the footprints** (after-builds' readback and `.kicad_pcb`, hidden on the Fab layer, none shown):

| Board | Part | Value | MPN | Manufacturer | Datasheet | Description |
|---|---|---|---|---|---|---|
| S206_full | U2 | LP5907-2.8 | LP5907SNX-2.8/NOPB | Texas Instruments | ti.com lp5907.pdf | LDO regulator 2.8 V 250 mA ... |
| S206_full | P3 | DF40C-24DP-0.4V | DF40C-24DP-0.4V(51) | Hirose | hirose.com DF40 catalog | Board-to-board plug 24 contacts ... |
| S206_half | U4 | 74AHC1G32 | 74AHC1G32GW | Nexperia | (none) | Single 2-input OR gate, SC-70-5 ... |
| S206_half | U2 | LP5907-2.8 | LP5907SNX-2.8/NOPB | Texas Instruments | ti.com lp5907.pdf | LDO regulator 2.8 V 250 mA ... |

Also seen: S206_half U3 (MPN removed as the map says, Manufacturer Macronix + datasheet), the variants carry the same
fields (U4 / P3 / U3 checked in jlcpcb / pcbway).

## S206_full J1: tabs 13 / 14 -> MP

- **Conflict found**: J1's land type `FPC12_P0.5_TABS` lives in the shared `sensors_common/footprints/` (which this
  wave must not edit). It is used by S206_full only (checked: no other board's parts name it). So the renumbered land
  type is **S206_full's own copy**, `S206_full/decisions/footprints/FPC12_P0.5_TABS.yaml` (the shared file copied,
  pads 13 / 14 -> `MP`, "was 13 / 14" in their notes, one note paragraph added). `decisions.py` lets a board's own
  file win over a shared one; the builds print `NOTE: footprints/FPC12_P0.5_TABS.yaml: the board's own file replaces
  the shared one` and `pad number MP used by 2 pads`.
- `parts/bottom.yaml` J1: `mask_pads: {13: 2.8, 14: 2.8}` -> `{MP: 2.8}` (both tabs keep 2.8: mask openings
  identical in samecopper).
- Other places naming J1.13 / J1.14, all left as written (history / readings, not decisions): `rules.yaml`
  `pour_J1_B` note (its condition `B.NetName != ''` already leaves out the no-net tabs: nothing keyed on the pad
  number), `S206_full/netlist/{agreed,team1,team2}/B.Cu.yaml` (`isolated: [J1.13, J1.14]`; one MP name cannot name
  the two tabs apart; trackcheck on B.Cu would now not find these two members), `netlist/names_sc206.yaml` comment,
  `README.md`, `reviews/*`. No labels, joins, teardrops, exclusions, tracks, zones or variants name them.
- `schematic_common/symbols/Conn_01x12_Tabs.yaml` **deleted** (the stock
  `Connector_Generic_MountingPin:Conn_01x12_MountingPin`, pads 1-12 + MP, fits J1 now). Only reviews mention it
  (`symbols_sy3.md`, `symbols_review_rsy2.md`, `inventory.md`).

## Open for the orchestrator

1. `sensors_common/footprints/FPC12_P0.5_TABS.yaml` (old numbering) is now unused: delete it, or move S206_full's copy
   over it (the shared folder's owner's call). Until then the two NOTE lines above show in S206_full's builds; no other
   board is affected.
2. S206_full's `netlist/*/B.Cu.yaml` readings still say J1.13 / J1.14 (see above), if trackcheck is run on B.Cu again.

## Summary

- S206_full: 18 nets, 20 part lines (87 values / 69 lines / 10 files) + J1's tabs -> MP (own land-type copy, 1 line
  in parts); S206_half: 20 nets, 29 part lines (139 values / 109 lines / 12 files). No refusals, no unknown names.
- 12 private builds (base + jlcpcb + pcbway, before / after): DRC 0 / 0 everywhere, readback 0 differences,
  decisions problems 0. samecopper IDENTICAL on all six pairs (S206_full through the J1 13/14 -> MP pad map; raw
  difference = those 4 pad keys only). Fields show on the footprints.
- Deleted `schematic_common/symbols/Conn_01x12_Tabs.yaml`.
- Open: the now-unused shared `FPC12_P0.5_TABS.yaml`; the old tab names in S206_full's netlist readings.
