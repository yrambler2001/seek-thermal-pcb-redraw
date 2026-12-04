# Tool tp: the PCB side of the schematic stage (fields, symbol links, rename, samecopper)

Agent tp, 2026-12-04. Nothing in `out/` or in any board's `decisions/` was changed; every build was private
(`draw.py <B> --work tp_*`, in `work/<B>/drafts/`), renames ran on copies in `work/schematic/tp/`.

## Summary

| Piece | State | Files |
|---|---|---|
| Part fields on the footprints | done, tested (A, S304_half, a variant, selftest) | `tools/decisions.py`, `tools/draw.py`, `tools/kicad_build.py`, `tools/kicad_readback.py`, `README.md` |
| Symbol links on the footprints | done, tested with tw's real `tools/sch_ids.py` + a test sheet tree | `tools/draw.py`, `tools/kicad_build.py` |
| fab.py BOM | MPN, Manufacturer, Description columns; `write_bom()` testable alone | `tools/fab.py` |
| `tools/rename.py` | nets / refs in all decision files; also `--parts` (the part fields) | new |
| `tools/samecopper.py` | identical-geometry check of two builds, through the rename maps | new |

## 1. Part fields on the footprints

- `parts.yaml` / `parts/*.yaml` accept `manufacturer`, `datasheet`, `description` (new) next to `value` and `mpn`
  (one line of text each; `decisions.py` reports anything else). `decisions.PART_FIELDS` is the one list of
  key -> KiCad field name (`mpn` MPN, `manufacturer` Manufacturer, `datasheet` Datasheet, `description`
  Description); `decisions.part_fields(pt)` gives a part's fields. The schematic writer should use the same.
- KiCad 10 footprints have **built-in** `Datasheet` and `Description` fields (`FIELD_T_DATASHEET`,
  `FIELD_T_DESCRIPTION`, hidden on F.Fab, empty by default); the build fills those. `MPN` / `Manufacturer` are
  user fields (`fp.SetField(name, text)`), written only where the part has the key. `SetField` creates the field
  VISIBLE on F.SilkS, so the build moves it to F.Fab and hides it (a bottom part's go to B.Fab with the flip).
- The fields are set AFTER the footprint's library copy is saved: the library copy stays the land type (shared by
  parts with other MPNs). KiCad's library-footprint check does not mind: DRC 0 / 0 on every build (A, S304_half,
  A's jlcpcb variant).
- Variants (`--variant`) carry them: same parts, same code (A jlcpcb: 5 MPN fields, readback check 0).
- Readback (`readback.json` footprint items) now has `value`, `fields`, `fields_shown`, `path`, `sheetname`,
  `sheetfile`; `draw.py`'s plan-vs-board check compares value, fields, hidden-ness and the link with the decisions
  (a negative test with a wrong MPN, a shown field and a wrong path gave the 3 expected READBACK lines).

### Parity experiments (the probe's A schematic against private A builds)

`work/schematic/tp/parity_test.py`: the probe's `A.kicad_sch` (with MPN on C2, C14, L1, L4, R3) next to a
private build, `kicad-cli pcb drc --schematic-parity`. Base: the probe's 28 items -> 23 (only the known
`unconnected-(...)` pads); the 5 "Missing symbol field 'MPN'" items are gone.

| Case (one change to the schematic) | Parity |
|---|---|
| base (fields on the footprints) | 0 items besides the 23 known pads (links on or off: same) |
| symbol has an EMPTY user field (Manufacturer "") the footprint lacks | reported: "Missing symbol field 'Manufacturer' in footprint" |
| symbol has a user field the footprint lacks | reported (same) |
| footprint has a field the symbol lacks (MPN dropped from C2's symbol) | NOT reported (the check is one-way) |
| MPN text differs | reported: "Field 'MPN' differs (PCB ..., Schematic ...)" |
| symbol Description "Resistor" (a stock symbol's), footprint "" | reported |
| symbol Datasheet "~", footprint "" | not reported (KiCad treats "~" as empty) |
| symbol Datasheet URL, footprint "" | reported |

**For the schematic writer (tw):** write MPN / Manufacturer only where parts.yaml has them (never as empty
fields); Description / Datasheet = parts.yaml's text or "" (a stock symbol's own "Resistor" / datasheet URL must be
overwritten).

## 2. Symbol links

- `draw.py` asks `tools/sch_ids.py` `footprint_link(board, ref)` for every part (no module: no links, a note) and
  checks the answer (`{path, sheetname, sheetfile}`, path `/<uuid>[/<uuid>...]`; anything else is a PROBLEM and the
  footprint stays unlinked); None = unlinked. The plan carries `link`; `kicad_build.py` writes
  `SetPath(KIID_PATH(path))`, `SetSheetname`, `SetSheetfile`. The board-only `MW1` is made by the build itself, not
  from a part: never linked (checked on S304_half: path "").
- KiCad's footprint path leaves out the ROOT sheet's uuid: "/<symbol uuid>" on the root sheet,
  "/<sheet-symbol uuid>/<symbol uuid>" below it, sheetname "/" or "/<Name>/", sheetfile = that sheet's file
  (KiCad's demo `complex_hierarchy`, the probe's netlist export). tw's `sch_ids.py` does the same.
- Tested with tw's real module and a test sheet tree (`work/schematic/tp/sch_A/`: U2 units on the root and a
  sub-sheet, R3, U5 on the root, U4 / L1 / C1 on "Power"): 6 of 49 footprints linked, the sub-sheet ones with
  `/<sheet uuid>/<symbol uuid>`, sheetname `/Power/`, sheetfile `A_power.kicad_sch`; the others unlinked; the paths
  survive kicad-cli's refill + save; readback check 0. (Before tw's module existed: a stand-in,
  `work/schematic/tp/standin/sch_ids.py`, now unused.)
- Not testable headless: KiCad's GUI "Update PCB from Schematic" (no CLI command, no Python updater in KiCad 10).
  DRC parity ignores paths (the probe's finding; same result here with and without links).
- Cost: `sch_ids.footprint_link` re-reads the sheet files for every ref; fine now (no schematic: one file test per
  ref); with schematics it may want a cache (tw's module).

## 3. fab.py

The BOM is built by fab.py itself from parts.yaml: now `write_bom(parts, skip, path, jlcpcb)`, one line per value +
MPN + manufacturer + description + land type; columns Item, Qty, Designators, Value, MPN, **Manufacturer**,
**Description**, Land pattern, Side (Description added because the convention moves ratings out of the value:
without it the BOM would lose them). JLCPCB's BOM columns unchanged. Test (`work/schematic/tp/test_bom.py`): the new
BOM of A (faithful, jlcpcb), C and S304_half equals the BOM fab.py wrote before, minus the two new columns; on a
copy of A with nc's proposed fields the columns fill (e.g. `C2, 2.2uF, GRM155R61A225KE95D, Murata, Capacitor 2.2 uF
10 V X5R 10% 0402`). The position file comes from `kicad-cli pcb export pos` on the board: identical to the
shared build's (`out/A`, read only). fab.py itself was not run (it writes into `out/`).

## 4. Where names live (survey of all nine boards + selftest)

`work/schematic/tp/survey.py` classified every YAML scalar of every board's decisions.

| Name | Places (file kind: key) | Count (9 boards) |
|---|---|---|
| net | nets.yaml `net`; tracks/** `net`; vias `net`; zones `net` | 443 / 1575 / 885 / 316 |
| net in a condition | rules.yaml, rules/*.yaml, variants `add_rules`: `A.NetName == '...'`, `B.NetName != '...'` | ~230 literals |
| ref | parts `ref`; labels `ref`; variants `mask[].ref`; fab.yaml `assembly.not_placed` | 414 / 413 / 117 / 116 |
| pad `REF.NUM` | nets `pads`; track `path`; zone `pts` / `holes`; graphics `holes`; joins / teardrops `at`; exclusions `item`; variants `track_paths`, `zones`, `graphics`, `exclusions` | 1605 / 1095 / 192 / - / 208 / 171 / 3 / 133 |
| ref in a condition | `memberOfFootprint('...')` (also `Reference == '...'`) | ~380 |
| free texts | fab.yaml `notes` (printed on the fab drawing), footprints' `description` | reported, not changed |
| notes | every `note` / `source` | history: never changed, only counted |
| NOT names (look alike) | BGA ball numbers `C1` (footprints `num`, variants `mask[].pads`), land types (`P1` on D: parts `fp`, variants `fp`), ids (`silk_U2_ref`), zone names in conditions (`A.Name == 'ZB01'`, `intersectsArea`) | left alone |
| generated | library variants `<land type>__<ref>`, mask polygons `mask xy REF.NUM` / `mask trim REF.NUM` | follow by themselves |
| outside decisions | `<B>/netlist/` readings (trackcheck compares groups, not names), reviews, READMEs; `<B>/decisions/schematic/` (later) | not changed (schematic decisions: reported) |

## 5. rename.py

```
rename.py <B> --nets MAP.yaml [--refs MAP.yaml] [--parts MAP.yaml] [--dry-run] [--diff FILE] [--dir COPY]
```
- Maps: `{OLD: NEW}` per line (nn's files), or a list of one-pair mappings. Refs: a PRINTED ref (a labels entry
  without `hide: true`) only with `OLD: {ref: NEW, printed: true}`; else reported and left.
- Refused (reported, the rest goes on): unknown old name; a new name that exists and stays (a merge; also when the
  other rename is itself refused); two olds to one new; names with spaces / quotes; refs with `.`.
- Exact tokens only: whole scalars at the places of section 4, the quoted literal after `NetName ==/!=`, inside
  `memberOfFootprint('...')`; a `REF.NUM` only if it is a real pad of the board. Other condition literals naming an
  old name (`A.Name == 'X'`) and wildcards whose match changes with the rename are reported.
- Edits keep the text: only the value's characters change, in the scalar's own style (plain stays plain where the
  new name allows, `"@SIG"` gets quotes), CRLF files stay CRLF, comments and spacing stay. Each file must read back
  with the same structure and exactly the planned values (parts files after `--parts`: every entry as before except
  the planned fields), else it is not written (exit 1).
- Output: every changed line (`file:line: net X -> Y; pad R3.1 -> R30.1`), the free texts that mention an old
  name, the count of notes that do, the problems; after writing, the board is reloaded: nets / refs / fields as
  planned, the decision problems the same.
- `--parts` (beyond the brief: the same machinery; nc's `<B>_parts.yaml` format): sets / adds / removes (null)
  value, mpn, manufacturer, datasheet, description; a new key goes after the last of ref, fp, side, at, rot, value,
  mpn, manufacturer, datasheet, description before it (so before `note`).

Tests:

| Test | Result |
|---|---|
| A, test map (6 nets incl. a swap J3_6 <-> J3_7, J3_1 vs J3_10..19, `FB+`; refs H1 hidden, U2 printed allowed, R3 printed refused; TDI -> GND merge, unknown NOPE) dry run on the real files | 226 values on 176 lines in 27 files; the 3 refusals reported; 4 free texts reported (fab notes "H1: ...", the BGA's description); J3_1x tokens untouched (checked hunk by hunk) |
| the same applied to a copy | the copy's diff = the dry run's diff; real `A/` unchanged; reload: as planned, 0 problems before / after |
| S304_half test map (FLAG- / FLAG+, two rules-condition nets, `+3V3_FLASH`, a swap; U5 / TH1 hidden; C5 printed refused; a merge) | 91 values on 86 lines in 16 files; quoted names stay quoted; 9 free texts reported |
| selftest copy edge cases (single-quoted condition, block-style plain condition with `A.Name == 'SIG'` and wildcards `SI*` / `R1*`, a CRLF file, a new name `@SIG`) | as planned; the zone-name literal and the `SI*` wildcard reported; CRLF kept |
| `--parts` on the selftest copy (value to `"10"`, mpn removed, manufacturer added, with a ref rename in the same run, an unknown ref) | as planned; reload: fields as planned |
| **nn's and nc's proposed maps, dry run, all nine boards** (read only) | no problems; nets only: A 157, B 24, C 26, D 186, S206_full 33, S206_half 53, S304_full 18, S304_half 45, S304_full_27 1 values; with `--parts`: A 283 / 206 lines, B 189 / 116, C 181 / 106, D 311 / 240, S206_full 71 / 53, S206_half 112 / 82, S304_full 76 / 58, S304_half 100 / 73, S304_full_27 33 / 19 |

## 6. samecopper.py

```
samecopper.py BEFORE AFTER [--nets MAP.yaml] [--refs MAP.yaml] [--tol 1e-6] [--fill-tol 0.005] [--limit 30]
```
BEFORE / AFTER = build folders with `readback.json` (+ `drc.json`), e.g. `work/A/drafts/tp_a`. Item by item: pads
(per ref, number, place: copper per layer, mask openings, drill, layers, angle, net), tracks, vias, zones (outline,
net), fills (as areas), board / footprint graphics and courtyards, outline, designators (glyphs too),
footprints (place, side, library footprint through the ref map, 3D models); BEFORE's names go through the maps.
Values / fields / links are listed apart ("not geometry"). DRC: counts per type and marker places. Exit 0 =
identical.

Two findings shaped it:
- **kicad-cli's zone fill is not bit-identical from run to run** (the same board: point counts and teardrop pieces
  differ; board A's ZP03 on In4.Cu came out in two versions in 4 builds, up to 0.0033 mm apart). Fills are compared
  as areas: the largest distance between the two fills' edges must be within `--fill-tol` (default 0.005 mm).
- **The readback's inner-pad flashing of vias is not deterministic either**: it is read after KiCad Python's own
  fill inside the build (before kicad-cli's refill): in 1 of 5 identical S304_half builds, 19 GND vias came back
  without their In1.Cu pad. Listed as a note, not counted (a real change also changes the fills).

| Test | Result |
|---|---|
| A: two private builds of the unchanged board (tp_a, tp_b; also tp_c) | IDENTICAL (fills within 0.0033 mm) |
| A: one via moved 1 mil (tp_m, in memory by `work/schematic/tp/tp_build.py`) | via VU083, the 2 track ends on it, fills of ZP01 / ZP02 and two teardrop layers (1 mil), DRC +1 clearance error |
| S304_half: two builds | IDENTICAL (the flashing note) |
| S304_half: one via moved 0.02 mil (0.5 um) | via V020 and its 2 track ends (fills within tolerance) |
| A: the test renames applied to a copy, built (tp_r) | copper IDENTICAL; 2 differences = U2 -> U20 (printed, allowed): its silk glyphs and a new DRC silk_over_copper warning; MH1's Fab text listed as "not printed" |
| A: nets + the hidden ref only (tp_r2) | IDENTICAL, DRC identical |
| S304_half: test renames on a copy (tp_r) | IDENTICAL, DRC identical |
| **A: nn's net map + nc's parts map on a copy (tp_r3)** | copper IDENTICAL, DRC identical; 49 footprints' value / fields changed as planned (not geometry) |
| A: fields + links build (tp_l) vs plain build | IDENTICAL geometry; 8 footprints' fields / links listed apart |

The renamed copies were built under the board's own name by `tp_build.py --dir COPY` (it redirects the board
folder in memory; `draw.py` was not taught anything): the wave-2 way is simpler: rename the real files, build
`--work after`, compare with a `--work before` build made first.

## 7. Problems and open points

- The schematic writer must follow the field rules of section 1 (no empty user fields; Description / Datasheet
  overwritten), or parity reports them.
- A printed ref renamed changes the silk (glyphs, and on A a DRC warning): the tool refuses unless the map says
  `printed: true`; samecopper shows it.
- rename.py does not touch `<B>/decisions/schematic/` (none yet): after schematics exist, a ref rename must also
  go there (net names come from the schematic, per tw's plan, so nets do not).
- Free texts naming renamed things (fab.yaml notes printed on the fab drawing, footprint descriptions) are listed
  for a person to edit; notes keep their history.
- The readback's via flashing comes from KiCad Python's fill (non-deterministic, section 6); not fixed here
  (draw.py's readback, outside this brief).
- "Update PCB from Schematic" (GUI) was not tested; the paths are KiCad's form and DRC parity is clean.

Test material (git-ignored): `work/schematic/tp/` (maps, copies, diffs, logs, `parity_test.py`, `tp_build.py`,
`survey.py`, `test_bom.py`); builds in `work/A/drafts/tp_*`, `work/S304_half/drafts/tp_*`, `work/selftest/drafts/tp_a`.
