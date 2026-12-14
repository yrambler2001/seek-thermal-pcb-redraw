# Old-name pass, review round 2 -- area `docs`

**Verdict: OK after the fixes below** (applied in the working tree, not committed). As committed at 9aff574 the area
had 11 wrong rewrites (non-board letters and one firmware name turned into board names) and 7 missed board names
(3 board letters, 4 references to local records under the owner's D4 rule); 5 wording fixes for readability and the
three older dead doc paths. After the orchestrator's decisions on the two doubtful items: the user's "a-d" quote
reworded (as D5), and the any-board placeholder `<B>` -> `<board>` (60 places in 4 docs). Only .md text was edited;
no file a build reads was touched.

**Counts:**

| | |
|---|---|
| changes read | every change of 0a68b21..9aff574 in the area: 942 changed lines (1,387 replaced tokens, plus the rewritten sentences of the removed rename notes), 130 removed note lines, 2 added lines |
| correct | 1,376 replaced tokens (board rewrites); the removed rename notes and their replacements read correctly; the two owner quotes in docs/SENSORS.md use today's names (D5, intended) |
| wrong, fixed | 11 tokens in 10 lines (BASE wording restored) |
| missed, fixed | 7 (3 board letters, 4 D4 references to local work/ / out/ records) + 1 after the orchestrator's decision (the user's quote "a-d", D5 applied) |
| readability / dead paths, fixed | 5 (1 awkward hyphen, 1 legend made explicit, 3 dead doc paths reworded) |
| placeholder `<B>` -> `<board>` (orchestrator's decision) | 60 places: DRAFTING.md 22, METHOD.md 13, SCHEMATIC.md 21, SENSORS.md 4; each read: all the any-board placeholder; none left in the area |
| doubtful (left) | 0 (the 2 found were decided by the orchestrator and applied) |
| reported only | 3 (outside the area or not a change for this pass) |

Area: `docs/*.md`, the four camera boards' `README.md` (`pcb/Mosaic_PCB604_REV_B/` has none: its record is
docs/METHOD.md, as the root README says) and `models/INDEX.md`, `datasheets/INDEX.md`, root `README.md` / `LICENSE`
(read-only check: README has only the trademark sentence and the product names "Seek Compact" / "Seek CompactPRO" in
its board table; LICENSE has no board name: both OK, unchanged).

## Plan

1. Parse `git diff --word-diff=porcelain 0a68b21..9aff574` for the area into single substitutions with line
   context; read every one (correct board rewrite / wrong / doubtful).
2. Grep the area at HEAD for missed board letters and short / sensor old names; read the hits.
3. Readability: doubled names, "a/an" before a long name, lists, tables broken by the long names.
4. The three older dead doc paths (`docs/PCB_NAMES_RENAME.md` x2, `tools/netrename.py`): wording fix if simple.
5. Fix in .md text only, one place at a time; write findings here.

## Progress

- [x] 1 every substitution read (per file: datasheets/INDEX 17 lines, DRAFTING 90, FIRMWARE 142, METHOD 89,
  SCHEMATIC 136, SENSORS 126, Compact README 165, Compact_Pro README 120, Nano README 121, models/INDEX 9 / 21 / 21 /
  17; Mosaic has no README; root README / LICENSE not changed by the pass)
- [x] 2 missed-name grep (section "Method")
- [x] 3 readability
- [x] 4 dead paths
- [x] 5 fixes applied (table below)

## Fixes (line numbers after the fixes)

| file:line | before | after | why |
|---|---|---|---|
| `docs/FIRMWARE.md:139` | `\| Compact_PN_297_REV_2, rv1 \|` | `\| B, rv1 \|` | wrong: Report column = report file `fw_pins_B.md` (A1 / A2 / A3 in the same column were kept) |
| `docs/FIRMWARE.md:140` | `\| Compact_PN_297_REV_2, rv1 2 \|` | `\| B, rv1 2 \|` | wrong: report id (`fw_pins_B.md`) |
| `docs/FIRMWARE.md:148` | `\| Compact_Pro_PN_714_REV_D, rv1 5 \|` | `\| C, rv1 5 \|` | wrong: report id (`fw_pins_C.md`) |
| `docs/FIRMWARE.md:149` | `\| Compact_Pro_PN_714_REV_D \|` (Report) | `\| C \|` | wrong: report id (`fw_pins_C.md`) |
| `docs/FIRMWARE.md:164` | `\| Nano_PCB5070_REV_8, rv1 6 \|` | `\| D, rv1 6 \|` | wrong: report id (`fw_pins_D.md`) |
| `docs/FIRMWARE.md:165` | `\| Nano_PCB5070_REV_8 \|` (Report) | `\| D \|` | wrong: report id (`fw_pins_D.md`) |
| `docs/FIRMWARE.md:203` | `0 vs Compact_PN_297_REV_2 (b9)`, `0 vs Nano_PCB5070_REV_8 (b9)` | `0 vs B (b9)`, `0 vs D (b9)` | wrong (2): "Revision vs silk" row = the silk revision letters Rev B / Rev D (row "Silk" above; text b8 / b9 says "silk revisions B, 2, D and 8") |
| `docs/FIRMWARE.md:264` | `The SGPIO firmwares (Compact_PN_297_REV_2` / `Pro, ...` | `(Compact` / `Pro, ...` | wrong: the Compact Pro firmware family split over a line break |
| `docs/METHOD.md:257` | `mirror (default true on Compact_PN_297_REV_2.*)` | `mirror (default true on B.*)` | wrong: B.* = the bottom layers (F.SilkS / B.SilkS just before) |
| `pcb/Compact_Pro_PN_714_REV_D/README.md:230` | `the bottom, Compact_PN_297_REV_2's artwork ~0.1 % longer in y` | `the bottom, B's artwork ...` | wrong: the B.Cu artwork of this board's field ("B.Cu: dy -1.70 at the top to -1.14 at the bottom"); board B was not started then |
| `docs/METHOD.md:1119` | `(v3's routed edges agree: A height` | `... Mosaic_PCB604_REV_B height` | missed: board A (next to "Nano_PCB5070_REV_8 width 638.4") |
| `docs/METHOD.md:1140` | `vs the drawing): A vias F.Cu rms 0.49` | `... Mosaic_PCB604_REV_B vias F.Cu rms 0.49` | missed: board A (next line "Nano_PCB5070_REV_8 vias F.Cu rms 0.23") |
| `pcb/Compact_PN_297_REV_2/README.md:190` | `Not on B: Compact_Pro_PN_714_REV_D's R1, ...` | `Not on Compact_PN_297_REV_2: ...` | missed: board B (parts of board C absent on board B) |
| `docs/DRAFTING.md:913` | `` `work/schematic/sg/A_sch/` ``, `` `work/schematic/sg/A_power_sample-1.png` `` | `` `work/schematic/sg/Mosaic_PCB604_REV_B_sch/` ``, `` `..._power_sample-1.png` `` | missed (2): D4, references to local work/ records with today's names (board A's sample; files not renamed) |
| `docs/SCHEMATIC.md:151` | `` `work/schematic/sg/A_power_sample-2.png` `` | `` `work/schematic/sg/Mosaic_PCB604_REV_B_power_sample-2.png` `` | missed: D4 (as above) |
| `pcb/Compact_PN_297_REV_2/README.md:975` | `` `out/compare_B/index.html` (C3a) `` | `` `out/compare_Compact_PN_297_REV_2/index.html` `` | missed: D4; its siblings `compare_B_c3b` / `_c4a` / `_c4b` / `_c5` were rewritten (the rule matched only `compare_B_`) |
| `datasheets/INDEX.md:39` | `Note on the board-Compact_Pro_PN_714_REV_D row` | `Note on the Compact_Pro_PN_714_REV_D row` | readability: "board-C row" hyphen compound read badly with the long name |
| `docs/FIRMWARE.md:90-91` | `**Report**: in ... fw_pins/; r2_ = fw_pins_r2_.` | `... fw_pins/, by file name (A1 / B = fw_pins_A1.md / fw_pins_B.md, fwA1 / fwB in the text); ...` | readability: says the restored B / C / D are report file names, not boards |
| `docs/FIRMWARE.md:410` | `` the record `docs/PCB_NAMES_RENAME.md` and the Mac script `` | `` ... `docs/PCB_NAMES_RENAME.md` (in `s-f`) ... `` | dead path (older than the pass): a file of the firmware repository |
| `docs/FIRMWARE.md:497` | `` (repository `s-f`, branch `pcb-names`): `docs/PCB_NAMES_RENAME.md` `` | `` (repository `s-f`, branch `pcb-names`; its own paths): ... `` | dead path (older): same file; the line already named `s-f`, now says the paths are that repository's |
| `docs/SCHEMATIC.md:90` | `` `tools/netrename.py` with an identical-copper check `` | `` a net-rename tool with an identical-copper check (built as `tools/rename.py` + `tools/samecopper.py`) `` | dead path (older): the planned tool never existed under that name; b389be1 built it as rename.py + samecopper.py |
| `docs/SCHEMATIC.md:110` | `the user asked "why and where to use vin_a? why vin_ldo in a-d?"` | `... why vin_ldo in the four camera boards?"` | missed (orchestrator's decision): the old board range in the user's quote; today's names as D5, the rest of the quote as is |
| `docs/DRAFTING.md:527, 528, 628-630, 638 (2), 639, 708, 723, 724, 808, 869, 872, 880 (2), 881 (2), 884, 885, 890, 923` (22) | `<B>` | `<board>` | placeholder (orchestrator's decision): the any-board placeholder, read in each place (commands, paths, file-name patterns, the title pattern "Board <board>: <what it is>"); in the code block of lines 880-885 the comment column re-spaced so it stays aligned |
| `docs/METHOD.md:107, 319, 323, 358, 360, 1121, 1293 (2), 1296, 1318 (4)` (13) | `<B>` | `<board>` | placeholder (as above) |
| `docs/SCHEMATIC.md:41, 42 (2), 139, 140, 154, 155 (2), 247, 282, 310 (2), 339, 346, 366, 391 (2), 419, 435, 455, 457` (21) | `<B>` | `<board>` | placeholder (as above) |
| `docs/SENSORS.md:955, 967, 974, 1032` (4) | `<B>` | `<board>` | placeholder (as above) |

## Doubtful

None left: the two found (the user's "a-d" quote, the `<B>` placeholder) were decided by the orchestrator and applied
(rows above).

## Reported only

1. `tools/output_layout.py:365-367` (outside this area): its `DOCS` list still names the old folder paths
   `Mosaic/README.md`, `Compact/README.md`, `Compact_Pro/README.md`, `Nano/README.md` (a migration tool; Python code,
   not changed here). For the tools-area reviewer / orchestrator.
2. Kept on purpose, checked: the owner's file and photo names (`parts C.txt`, `parts D.txt`, `uploads/parts A|C|D.txt`,
   `..\aligned_canon-v3-repaired b\B\`, `c\C\`, `a d\`, `D_1Top`), the report ids fwA1 / fwB / fwC / fwD and
   `fw_pins_B.md` ..., firmware / product names (Mosaic / Compact / Compact Pro / Nano builds, "Compact 297 rev 7",
   "Mosaic 603 rev 0", Nano 200 / 300, "Seek Compact"), "Nano_PCB5070_REV_8-only" / "-specific" (read fine).
3. `<B>` as the any-board placeholder in other areas (not changed here): `schematic_common/templates/die23.yaml:34`
   (a comment: `pcb/<B>/decisions/schematic/sheets/sensor.yaml`). No sensor README (`pcb/S*/README.md`) and no
   other schematic_common file uses it (review reports excluded).

## Method

- Step 1: `git diff --word-diff=porcelain -U0 0a68b21..9aff574 -- <area>` parsed into one line per changed line with
  the substitutions marked inline and the new line number; every line read, the file opened where the line alone was
  unclear (FIRMWARE.md Report column and legend, Compact_Pro README registration paragraph, METHOD.md v3 section).
- Step 2, at HEAD (after the fixes): every standalone capital A-D not part of a word / path / layer name (278 hits:
  articles, F / B faces, B.* layers, revision letters, U2 unit letters, report ids, USB-C rows, named band A /
  pour D / trace A, datasheet dimension letters, transistor pins, C = capacitor: no board letter left);
  `[A-D]-[A-D]`, `[A-D]-family` / `-only`, `A|D`, `[A-D].` at sentence end, quoted letters, lowercase `a-d`;
  `\bMosaic\b|\bCompact\b|\bNano\b|\bCompact_Pro\b` (110 hits, all product / firmware names or output folder names);
  the five old sensor names and their land suffixes (no hit in the area); local-record paths `work/...` / `out/...`
  with a board letter (the 4 D4 misses above).
- Step 3: no doubled name, no "an" before a long name, no hyphen compound left except "Nano_PCB5070_REV_8-only" /
  "-specific" (fine); the long four-name lists (DRAFTING.md template table, paper rule, SCHEMATIC.md line 21) read
  correctly and break no table (no `|` came in with a substitution); headings referred to by name
  ("Width classes, board ...", "Board Compact_PN_297_REV_2" in datasheets/INDEX.md) match their targets.
- YAML: none edited (area is .md only), so no parse comparison was needed.
