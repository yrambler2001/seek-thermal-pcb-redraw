# Independent review of the old-name pass (db8c568 + 0031fca, BASE 0a68b21)

**Verdict: OK after the listed fixes** (applied in the working tree by this review, not committed). As committed,
the pass was NOT OK: 115 tokens were rewritten that are not board names (letters for the bottom face, printed
glyphs, named traces / regions, unit / pose / type / column / key letters), and 53 board letters were left
untouched because the tool's keep rules classed them as articles, sides or rows. All 168 are fixed now. No fix
touches data that feeds a build (only `note` / `description` / `doubt` values and comments; checked by parsing
every edited YAML file against HEAD), so oldnames_check.md's PASS still holds without a rebuild.

**Counts:** sampled ~1,400 of the 7,609 changes and ~800 of the 5,503 kept tokens, read in their line (every
change in the risk classes: labels / silk / fab notes, X-ray readings, joins, sensor-board B, A-D ranges, the
`letter:decided` answers, every `not:article` / `letter rows` / `the letter` / `decided` keep); **wrong 115**
(93 lines), **missed 53** (49 lines), **fixed 168** (142 lines in 84 files), **reported-only 5** (section 6).

Before committing, note: `tools/oldnames.py --scan` now reports NOT CLEAN (114 "left", 15 "unsure"): the 114
are exactly the restored letters, which its rules would rewrite again; the 15 are its own earlier keep answers,
which no longer bind because the files' sha256 changed. Either add `decide: keep` answers to
`work/oldnames/rules.yaml` or take this review as the authority for these lines; the scan output is in
`work/oldnames/review_scan_after_fixes.txt` (git-ignored).

## Plan

1. Wrong rewrites (false positives): sample the hard cases in `git diff 0a68b21..0031fca`
   (letter B in sensor-board files, F / B sides, via types, poses, USB-C rows, units,
   revisions, dimension letters, footprint / label text, tools docstrings, netlist readings,
   product / firmware names, photo paths in inputs.yaml).
2. Missed old names (false negatives): the tool's own `--scan` plus an independent grep of
   the active tree (excluding reviews/, LICENSES/, schematic/rename/oldnames.yaml and the
   files pending removal).
3. Readability: top sections of README.md, docs/METHOD.md, docs/SENSORS.md,
   docs/SCHEMATIC.md and one board README; links in docs.
4. oldnames_check.md: is the PASS supported; spot-check rows.

## Progress

- [x] 1 wrong rewrites: 115 tokens found (classes in section 1)
- [x] 2 missed old names: 53 tokens found (section 2)
- [x] 3 readability + links (section 3)
- [x] 4 oldnames_check.md (section 4)
- [x] fixes applied (section 5); YAML data unchanged (checked); `--scan` state noted above

## 1. Wrong rewrites (false positives)

Method: `git diff --word-diff` of 0a68b21..0031fca parsed into 7,569 substitutions (6,805 single letters), each
with its line context, and `work/oldnames/plan.yaml` joined with the BASE line text. Read by risk: letter B next
to F / face / bare / X-ray words, letters next to other single letters (437 contexts), pose / glyph / unit /
column / key / dimension words, all 117 `letter:decided`, all 149 changes in labels/ and graphics/, all 13 in
netlist/xray/ and registration.yaml, all 81 `A-D` range rewrites, all netlist readings.

Classes found (every place is in the table of section 5):

- **B = the bottom face** in F-vs-B readings, rewritten as Compact_PN_297_REV_2 (46 tokens): the sensor boards'
  X-ray readings (S304_18FPS / S304_9FPS / S304_Nano_27FPS `netlist/xray/Inner.yaml`: "only B's traces show
  through", "B's bare level"), S206_8FPS `joins/in1.yaml` (11: "F's N spoke + B's N spoke"), S206_8FPS
  board.yaml ("B's plateau" next to "where F gets better"), S206_32FPS bcu.yaml ("+0.045 per edge (B's offset)" =
  zonecheck's per-layer offset), S304_18FPS vias.yaml ("F reads every ring ... larger than B"), S304_Nano_27FPS
  rules / rings_w / zones in1, S304_9FPS In2 main ("B's +2V8 comb" = B.Cu zone ZB02); camera boards:
  FID_D27.5, vias/west, TH_PTH_41_61 (2), vias/centre_west ("placed from B: B ring"), Nano outline E_chamfer
  ("(F, ...) / (B, -45.37)"), Compact README ("relief_pads F 3.3 / B 3.0: B's 0402-row strips"); docs/SENSORS.md
  "(B: the parts are on B)" and the "Silk (B)" column.
- **Printed glyphs** in silk / label notes (40 + 7): "the C's back", "(C, rows ...)", "(C; 2 296.5 ...)" of
  designators C6 / C21 ... (Nano / Compact_Pro / Mosaic / S304_Nano_27FPS labels), the "Rev B" / "Rev D" texts'
  B / D (Mosaic / Compact_Pro silk_top), "PCB5103"'s B / C and "QVGA"'s A (S304_Nano_27FPS silk_bottom).
- **Named things with a letter**: "trace A" (i2g02) on Compact_Pro In2 (11, in joins / zones / netlist readings),
  named traces A / B (Nano team2 B.Cu), In4 plane region D (Mosaic team1 `doubt`), named pour D (Compact
  README), the "C" clearance shape (Compact_Pro team2 In2), the QFN corner lands A / D / E / H (Nano QFN8).
- **Unit / type / pose / column / key / zone letters**: KiCad unit letters (DRAFTING.md "(A, B, C ...)"), U2
  unit B / unit D (mcu_system.yaml, usb_fpc.yaml), via type A (S304_Nano_27FPS vias.yaml "one type, A (62)"),
  X-ray pose A (S304_Nano_27FPS Inner.yaml, registration.yaml), BGA columns A-D (Nano bga_w.yaml), sheet zone
  letters A-D on A4 (DRAFTING.md), the compare page's keys P / C / D (METHOD.md; the tool kept the C and
  rewrote the D), SHUTTER_A's suffix A (Compact_Pro README).
- **C = capacitor**: "0402 two-terminal land (C, R, L)" / "(C, R)" (two footprint descriptions; no tool reads
  a land type's `description`).
- **A firmware model code**: FIRMWARE.md "Compact_Pro 714 = PN 714" (beside the kept "Compact 297") had become
  "Compact_Pro_PN_714_REV_D 714"; now "Compact Pro 714".

### 1b. Inputs, photo paths, product names

- `pcb/*/inputs.yaml`: 30 changed lines, all comments; no `file:` value changed (parsed data equal).
- Photo paths (`aligned_sensors/S206_full/...`, `A_1Top` ...) unchanged; every remaining sensor old name in the
  active tree is an owner photo path.
- Product / firmware spans (Seek Compact Pro, Nano 200 / 300, "Mosaic 3.8.1.24", "Compact 297 rev 7") kept;
  the only wrong one was the FIRMWARE.md model code above. The D1 prefix `Mosaic_` / `Nano_` is kept.
- YAML data: across the whole pass only free-text keys changed (`note` 1840, `ref` 81 in the
  names_sc*.yaml records, which no tool reads, `description` 45, `source` 31, `fits` 12, `joins` 2, `doubt` 1); the D2 exclusion notes
  are emitted as intended (spot-checked in the built Compact_Pro / S304_Nano_27FPS .kicad_pro).

## 2. Missed old names (false negatives)

`tools/oldnames.py --scan` at 0031fca: OK (0 left, 0 unsure). Independent reading of its keep list (a helper
that imports the tool and lists every kept token with its class) shows board letters hidden in keep classes:

- `not:article` (307 kept): "board A adapted to JLCPCB's", "# Board A outline", "measure.py A cut", "copied
  from A by drafter", "as A read it", "P: A name", "join this board to A", "A drives it from CLK0", "Same
  method as A", "**Board A complete**", "S304_18FPS + A" -- an uppercase A after a lowercase word is not an
  article; 40 board A's in all.
- `letter rows` / `the letter` / `layer side` / `dimension list` / `unit letter list`: "the shutter coil as C
  pin for pin", "tested on the C board", "Team 3 spot checks, board B, F.Cu", "# Board B outline / pour rules",
  "# Board C / D bottom-side designators", "On D row B is on the top face", "not B's 0.229", the board-ID strap
  codes "A 0011, C 0101, D 1100", "B E6 / D6 in unit G" (auth_mfi337).
- selftest/inputs.yaml "# Board A inputs" (a copy of board A's header).

Independent greps (board / boards / as / on / from + letter, possessives, lists, `A-D` / `A/D` forms, the short
names Mosaic / Compact / Compact_Pro / Nano, the five old sensor names) found nothing else: the short names left
are product / firmware / output-folder names; the sensor names left are owner photo paths.

## 3. Readability and links

- README.md (unchanged by the pass), METHOD.md, SENSORS.md, SCHEMATIC.md, Compact_PN_297_REV_2/README.md top
  sections read well; long names but no broken sentence, no doubled name, no "a/an" slip except the owner's D5
  quote ("a Mosaic_PCB604_REV_B PCB", intended).
- FIRMWARE.md "Compact_Pro_PN_714_REV_D 714 = "PN 714"" read badly (fixed, section 1).
- Links: every markdown link and every backtick repo path in the active .md files resolves except three that
  are older than the pass (`docs/PCB_NAMES_RENAME.md` x2 = a file in the firmware repository, `tools/netrename.py`
  = a historical tool in SCHEMATIC.md's dated plan table). D4: references to work/ files use today's names
  while the files keep their old names (by the owner's decision).

## 4. oldnames_check.md

Supported for what it checks: the nine boards' builds, schematics, pairs, fab sets, review pages and boardviews
equal BASE mapped (V4-V10: 0 UNEXPECTED, 0 MISSING; the 83 EXPECTED are V9's Gerber object order and fill noise,
the known rv-rn F3 / F4 classes). Spot checks: V8's "13 of 14 files equal" is by design (the pair overview is
compared as a text set, tools/rename_check.py sch_compare); the D2 exclusion comments are in the built .kicad_pro
with today's names; the on1 logs exist. It cannot see wrong rewrites in notes / comments (they reach no
output), which is what sections 1-2 cover. The fixes of section 5 change no generated file, so no rebuild is
needed.

## 5. Fixes made

Each row: the line (after the fix), the token change (before -> after), why. "wrong" = restored a non-board
letter; "missed" = a board letter rewritten to today's name.

| Place | Change | Why |
|---|---|---|
| `docs/DRAFTING.md:656` | Mosaic_PCB604_REV_B -> A; Compact_PN_297_REV_2 -> B; Compact_Pro_PN_714_REV_D -> C | wrong: KiCad unit letters (A, B, C ...) |
| `docs/DRAFTING.md:920` | the camera boards -> A-D | wrong: KiCad sheet zone letters (A4: rows A-D) |
| `docs/FIRMWARE.md:305` | Compact_Pro_PN_714_REV_D -> Compact Pro | wrong: firmware model code next to "Compact 297" (D6), not the board name |
| `docs/METHOD.md:337` | Nano_PCB5070_REV_8 -> D | wrong: compare page keys P / C / D (tools/compare_page.html) |
| `docs/SCHEMATIC.md:47` | A -> Mosaic_PCB604_REV_B | missed: board A (Board A complete; pair S304_18FPS + A) |
| `docs/SCHEMATIC.md:408` | A -> Mosaic_PCB604_REV_B | missed: board A (Board A complete; pair S304_18FPS + A) |
| `docs/SENSORS.md:681` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom (component) side |
| `docs/SENSORS.md:806` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom (component) side |
| `pcb/Compact_PN_297_REV_2/README.md:235` | C -> Compact_Pro_PN_714_REV_D | missed: board C ("as C pin for pin") |
| `pcb/Compact_PN_297_REV_2/README.md:466` | Compact_PN_297_REV_2 -> B | wrong: B = B.Cu (relief_pads F 3.3 / B 3.0) |
| `pcb/Compact_PN_297_REV_2/README.md:577` | Nano_PCB5070_REV_8 -> D | wrong: named pour D (g41's pour D, netlist B.Cu.east) |
| `pcb/Compact_PN_297_REV_2/decisions/footprints/FID_D27.5.yaml:12` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/Compact_PN_297_REV_2/decisions/outline.yaml:1` | B -> Compact_PN_297_REV_2 | missed: board letter in a header comment |
| `pcb/Compact_PN_297_REV_2/decisions/rules.yaml:1` | B -> Compact_PN_297_REV_2 | missed: board letter in a header comment |
| `pcb/Compact_PN_297_REV_2/decisions/vias/west.yaml:42` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/Compact_PN_297_REV_2/models/INDEX.md:25` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Compact_PN_297_REV_2/models/INDEX.md:26` | A -> Mosaic_PCB604_REV_B; A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Compact_PN_297_REV_2/netlist/team3/spots_F.yaml:1` | B -> Compact_PN_297_REV_2 | missed: board letter in a header comment |
| `pcb/Compact_Pro_PN_714_REV_D/README.md:285` | Mosaic_PCB604_REV_B -> A | wrong: SHUTTER_A's suffix A (A on ball D8) |
| `pcb/Compact_Pro_PN_714_REV_D/README.md:289` | A -> Mosaic_PCB604_REV_B; C -> Compact_Pro_PN_714_REV_D; D -> Nano_PCB5070_REV_8 | missed: board-ID strap codes of boards A / C / D |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/footprints/FPC_59453_5P_P0.5.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a model note |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/footprints/RARRAY4_P0.4_BE.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a model note |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/footprints/RARRAY4_P0.4_BW.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a model note |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/footprints/TH_PTH_41_61.yaml:10` | Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/footprints/WSON6_2x2_EP_BE.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a model note |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/graphics/silk_top.yaml:10` | Nano_PCB5070_REV_8 -> D | wrong: printed glyph ("Rev D" / "Rev B") |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/joins/in2.yaml:9` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/joins/in2.yaml:11` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/bottom.yaml:1` | C -> Compact_Pro_PN_714_REV_D | missed: board letter in a header comment |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/bottom.yaml:27` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/bottom.yaml:59` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:12` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:14` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:15` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:19` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:24` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/labels/top.yaml:25` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/nets.yaml:17` | A -> Mosaic_PCB604_REV_B | missed: board A ("P: A name") |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/nets.yaml:42` | A -> Mosaic_PCB604_REV_B | missed: board A ("P: A name") |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/rules.yaml:18` | C -> Compact_Pro_PN_714_REV_D | missed: board letter in a header comment |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/vias/centre_west.yaml:77` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/in2.yaml:16` | Mosaic_PCB604_REV_B -> A; Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/decisions/zones/in2.yaml:18` | Mosaic_PCB604_REV_B -> A; Mosaic_PCB604_REV_B -> A; Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/models/INDEX.md:24` | A -> Mosaic_PCB604_REV_B; A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Compact_Pro_PN_714_REV_D/models/INDEX.md:25` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Compact_Pro_PN_714_REV_D/models/INDEX.md:26` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/In2.Cu.yaml:30` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/In2.Cu.yaml:31` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/team1/In2.Cu.yaml:27` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/team1/In2.Cu.yaml:28` | Mosaic_PCB604_REV_B -> A | wrong: the named trace "trace A" (i2g02) |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/team2/In2.Cu.yaml:19` | Compact_Pro_PN_714_REV_D -> C | wrong: C-shaped clearance |
| `pcb/Mosaic_PCB604_REV_B/decisions/fab.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/footprints/SMD0402_19x19_P1.0mm.yaml:5` | Compact_Pro_PN_714_REV_D -> C | wrong: C = capacitor ((C, R, L) / (C, R)) |
| `pcb/Mosaic_PCB604_REV_B/decisions/graphics/silk_top.yaml:11` | Compact_PN_297_REV_2 -> B | wrong: printed glyph ("Rev D" / "Rev B") |
| `pcb/Mosaic_PCB604_REV_B/decisions/labels/top.yaml:20` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Mosaic_PCB604_REV_B/decisions/labels/top.yaml:26` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Mosaic_PCB604_REV_B/decisions/labels/top.yaml:27` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Mosaic_PCB604_REV_B/decisions/labels/top.yaml:28` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Mosaic_PCB604_REV_B/decisions/labels/top.yaml:30` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Mosaic_PCB604_REV_B/decisions/outline.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/schematic/schematic.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/tracks/B.Cu/north.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/tracks/B.Cu/se.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/tracks/F.Cu/bga_w.yaml:3` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/tracks/F.Cu/nw.yaml:4` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/variants/jlcpcb.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/variants/pcbway.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/decisions/vias/lower.yaml:6` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/inputs.yaml:1` | A -> Mosaic_PCB604_REV_B | missed: board A in a header / evidence comment |
| `pcb/Mosaic_PCB604_REV_B/netlist/team1/In4.Cu.yaml:19` | Nano_PCB5070_REV_8 -> D | wrong: In4 plane region D (regions A / C / D) |
| `pcb/Nano_PCB5070_REV_8/README.md:60` | A -> Mosaic_PCB604_REV_B | missed: board A |
| `pcb/Nano_PCB5070_REV_8/decisions/footprints/P1.yaml:10` | D -> Nano_PCB5070_REV_8 | missed: board D ("On D row B is on the top face") |
| `pcb/Nano_PCB5070_REV_8/decisions/footprints/QFN8_2.5x1.2_P0.5.yaml:4` | Nano_PCB5070_REV_8 -> D; Nano_PCB5070_REV_8 -> D | wrong: corner-land letters A / D / E / H |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/bottom.yaml:1` | D -> Nano_PCB5070_REV_8 | missed: board letter in a header comment |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:11` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:12` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:13` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:14` | Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:15` | Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:17` | Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:23` | Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:24` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:29` | Compact_Pro_PN_714_REV_D -> C; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:33` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:34` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/labels/top.yaml:35` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/Nano_PCB5070_REV_8/decisions/outline.yaml:88` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/Nano_PCB5070_REV_8/decisions/schematic/sheets/camera.yaml:80` | A -> Mosaic_PCB604_REV_B | missed: board A ("A stays bidirectional") |
| `pcb/Nano_PCB5070_REV_8/decisions/tracks/F.Cu/bga_w.yaml:1` | the camera boards -> A-D | wrong: BGA columns A-D |
| `pcb/Nano_PCB5070_REV_8/models/INDEX.md:24` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Nano_PCB5070_REV_8/models/INDEX.md:25` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Nano_PCB5070_REV_8/models/INDEX.md:26` | A -> Mosaic_PCB604_REV_B | missed: board A ("copied from A", "coloured on board A") |
| `pcb/Nano_PCB5070_REV_8/netlist/team2/B.Cu.yaml:50` | Mosaic_PCB604_REV_B -> A | wrong: named traces A / B |
| `pcb/S206_32FPS/decisions/nets.yaml:20` | A -> Mosaic_PCB604_REV_B | missed: board A drives MCLK |
| `pcb/S206_32FPS/decisions/schematic/schematic.yaml:4` | A -> Mosaic_PCB604_REV_B | missed: board A (the pair join) |
| `pcb/S206_32FPS/decisions/zones/bcu.yaml:7` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_32FPS/netlist/names_sc206.yaml:25` | A -> Mosaic_PCB604_REV_B | missed: board A drives MCLK |
| `pcb/S206_8FPS/README.md:54` | B -> Compact_PN_297_REV_2 | missed: board B's 0.229 mm pitch |
| `pcb/S206_8FPS/decisions/board.yaml:42` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:23` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:30` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:35` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:36` | Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:37` | Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:40` | Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/joins/in1.yaml:43` | Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S206_8FPS/decisions/schematic/schematic.yaml:4` | A -> Mosaic_PCB604_REV_B | missed: board A (the pair join) |
| `pcb/S304_18FPS/decisions/schematic/schematic.yaml:4` | A -> Mosaic_PCB604_REV_B | missed: board A (the pair join) |
| `pcb/S304_18FPS/decisions/vias.yaml:23` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_18FPS/netlist/xray/Inner.yaml:51` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_18FPS/netlist/xray/Inner.yaml:52` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_9FPS/decisions/schematic/schematic.yaml:4` | A -> Mosaic_PCB604_REV_B | missed: board A (the pair join) |
| `pcb/S304_9FPS/decisions/tracks/In2.Cu/main.yaml:20` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_9FPS/netlist/xray/Inner.yaml:15` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_9FPS/netlist/xray/Inner.yaml:49` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_9FPS/netlist/xray/Inner.yaml:51` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_9FPS/netlist/xray/Inner.yaml:52` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/decisions/graphics/silk_bottom.yaml:8` | Compact_PN_297_REV_2 -> B; Compact_Pro_PN_714_REV_D -> C | wrong: printed glyphs ("PCB5103" B / C, "QVGA" A) |
| `pcb/S304_Nano_27FPS/decisions/graphics/silk_bottom.yaml:10` | Mosaic_PCB604_REV_B -> A; Mosaic_PCB604_REV_B -> A | wrong: printed glyphs ("PCB5103" B / C, "QVGA" A) |
| `pcb/S304_Nano_27FPS/decisions/labels/bottom.yaml:12` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/S304_Nano_27FPS/decisions/labels/bottom.yaml:23` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/S304_Nano_27FPS/decisions/labels/bottom.yaml:26` | Compact_Pro_PN_714_REV_D -> C | wrong: printed glyph C of a designator |
| `pcb/S304_Nano_27FPS/decisions/rules.yaml:30` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/decisions/rules/rings_w.yaml:45` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/decisions/rules/rings_w.yaml:48` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/decisions/vias.yaml:53` | Mosaic_PCB604_REV_B -> A | wrong: via type A |
| `pcb/S304_Nano_27FPS/decisions/zones/in1.yaml:8` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:24` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:25` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:26` | Mosaic_PCB604_REV_B -> A; Compact_PN_297_REV_2 -> B; Compact_PN_297_REV_2 -> B | wrong: X-ray pose A + B = the bottom face |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:28` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:29` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/netlist/xray/Inner.yaml:30` | Compact_PN_297_REV_2 -> B | wrong: B = the bottom face (F vs B reading) |
| `pcb/S304_Nano_27FPS/registration.yaml:49` | Mosaic_PCB604_REV_B -> A | wrong: X-ray pose A |
| `pcb/sensors_common/footprints/SMD0402_19x19_P1.0mm.yaml:4` | Compact_Pro_PN_714_REV_D -> C | wrong: C = capacitor ((C, R, L) / (C, R)) |
| `schematic_common/templates/auth_mfi337.yaml:10` | B -> Compact_PN_297_REV_2 | missed: board B's balls E6 / D6 |
| `schematic_common/templates/cam_mcu.yaml:28` | A -> Mosaic_PCB604_REV_B | missed: board A |
| `schematic_common/templates/mcu_system.yaml:4` | Compact_PN_297_REV_2 -> B | wrong: U2 unit letters (unit B / unit D) |
| `schematic_common/templates/mcu_system.yaml:11` | Compact_PN_297_REV_2 -> B | wrong: U2 unit letters (unit B / unit D) |
| `schematic_common/templates/usb_fpc.yaml:8` | Nano_PCB5070_REV_8 -> D | wrong: U2 unit letters (unit B / unit D) |
| `schematic_common/templates/usb_phy.yaml:19` | A -> Mosaic_PCB604_REV_B | missed: board A |
| `selftest/inputs.yaml:1` | Board A -> The self-test's | missed: board A (the self-test copies its inputs) |

## 6. Reported only (not changed)

1. `pcb/S304_9FPS/netlist/agreed/F.Cu.yaml:13` and `netlist/team1/F.Cu.yaml:12`: "left teal pour
   (Mosaic_PCB604_REV_B: straight mask edge at y~160 ...)" -- the BASE "(A: ...)" reads like a point label, not
   board A (a mask edge of this board). Doubtful; left for the orchestrator / owner.
2. `tools/maskcheck.py:9` docstring "thin / worn mask (Compact_PN_297_REV_2)": plausibly the board the sample
   came from; Python file, not changed.
3. `tools/oldnames.py --scan` is NOT CLEAN after these fixes (114 restored letters its rules would rewrite, 15
   earlier keep answers unbound by the new sha256): add `decide: keep` answers or rely on this review; list in
   `work/oldnames/review_scan_after_fixes.txt`. The rules copy `schematic/rename/oldnames.yaml` has the same
   leaky keep classes (`not:article` above all); it leaves the tree with the removals anyway.
4. `tools/S304_full_27/views/m9s/die_photo_render_photo_tmp.png`: an untracked, git-ignored leftover folder with
   an old sensor name (not in the repository; can be deleted by hand).
5. Three dead doc paths older than this pass (section 3).
