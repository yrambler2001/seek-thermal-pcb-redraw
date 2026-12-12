# Board rename plan: A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano

Planning agent bp, 2026-12-10. Read-only: inventory and plan only, nothing in the project was changed. Counts are
from the tracked tree at commit 467c271 (plus the working tree where said); paths are relative to the project root.

## Summary

- **Size.** Moves: 4 board folders (862 tracked files + 22 ignored STEP models that move with them), 26 per-board
  rename maps, 5 pair maps (+2 sensor land types if O3) = ~895 renames in a commit of their own. Identifier edits:
  ~95 (pair maps 40 + 5 prefixes + 10 ERC where strings, 8 fab notes `(A.d356)`, zonecheck's `OFFSET_BOARD` keys,
  compare_html's default, ~35 usage lines in tools, 7 if O3). Text that ends up in generated files: ~109 lines
  (titles, sheet texts, pair overview notes, 5 P3 descriptions, fab notes), agent-reviewed. Docs (D1): ~450-550
  scripted command / path lines + ~150-250 lines of live prose by agents + mapping notes. Kept as history: ~13,000
  board-letter tokens in decision notes / comments and ~11,000 in review reports.
- **The tools need almost no change**: the board id is only a folder name and file stem; the only hard-coded ids
  are zonecheck's per-board offsets (silent fallback if missed) and compare_html's default.
- **Risky spots**: single letters that are not boards (`B.Cu`, KiCad rule operands `A.Type` / `B.NetName`,
  `VIN_A`, U2 units, balls, `Rev B`, `A3`, photo paths): never a blind replace; `Compact` is a prefix of
  `Compact_Pro`; every schematic UUID is keyed by the board name (all change); the pair maps' ERC where strings
  (`/A/Camera/`, `Symbol A_U2`); longer names can make texts overlap or rewrap (pair overview); folder renames fail
  with open handles; mixed CRLF / LF files; other agents editing now; review-page comments in localStorage.
- **Proof**: baseline rebuild + snapshot at BASE, then the same rebuild with the new names; samecopper IDENTICAL for
  27 PCB builds, unchanged schcheck / ERC / parity / netlist counts, UUID-normalised schematic and netlist compares,
  fab files compared per type (copper Gerbers rasterised where kicad-cli's fill differs), every remaining
  difference matched to the plan (section 5).
- **Open choices** O1-O10 (section 7), the main ones: pair ref prefix (`M_` / `N_` recommended), UUID keys (new),
  ARRAY0804_8P_A / _D (rename), title wording, docs scope (D1), what happens to the old out/ and work/ trees.

## Progress

- [x] 0. Mapping and the scope rule
- [x] 1. Inventory: identifiers (folders, files, code, YAML keys, generated names, checks, work/ and out/)
- [x] 2. Inventory: text that names a board (emitted text, current docs, notes, reviews)
- [x] 3. Git
- [x] 4. Pitfalls
- [x] 5. Verification
- [x] 6. Order of steps and the script's design
- [x] 7. Open choices for the user
- [x] Summary

## Where I am

Plan complete (2026-12-10). Nothing executed. Next (orchestrator): wait for fx1's commit and the readers, then stop
R-a with the user (section 7), then S1.

## 0. Mapping and the scope rule

| Old id | New name | Notes |
|---|---|---|
| A | `Mosaic` | the LPC4330 main board with J3 (pairs with S206_full, S206_half, S304_full, S304_half) |
| B | `Compact` | main board with the 18-land die on board |
| C | `Compact_Pro` | main board with the 23-land die on board |
| D | `Nano` | USB-C main board with J3 (pairs with S304_full_27) |

The five sensor boards (S206_full, S206_half, S304_full, S304_full_27, S304_half) and `selftest` keep their names.
No new name equals an old one and none is a prefix of an old one, so the moves can run in any order. `Compact` IS a
prefix of `Compact_Pro`: every later regex / glob that looks for `Compact` must stop at a boundary
(`Compact(?!_Pro)`), and any back-mapping must try `Compact_Pro` first.

**The scope rule (proposed):** a board id is changed where it is an IDENTIFIER (a folder, a file name, a key or
value a tool reads, a name a tool writes into a generated file) and where it is TEXT THAT ENDS UP IN A GENERATED FILE
(schematic texts and titles, part descriptions, fab notes). Prose is changed in the current docs' live parts (see
2.2). Notes / comments in decision files and all review reports keep their history as written, with a mapping note
(the same rule `tools/rename.py` applies to net / ref renames: "Notes keep their history as written"). Never a blind
replace (section 4).

## 1. Inventory: identifiers

### 1.1 Folders and file names (git mv)

| What | Count | Example | Action |
|---|---|---|---|
| Board folders `A/ B/ C/ D/` | 4 folders; 862 tracked files (A 125, B 274, C 301, D 162) + 22 git-ignored model files (`*/models/*.step`: A 6, B 4, C 7, D 5) | `A/decisions/parts.yaml` | `git mv A Mosaic` etc. (tested in a scratch repo: git renames the folder itself, so the ignored `models/*.step` move along) |
| Per-board rename maps `schematic/rename/<X>_*.yaml` | 26 (A 8: cat, codes, nets, parts, rp, rp2, sync, sync2; B 5; C 6; D 7) + any fx1 adds | `schematic/rename/A_nets.yaml` | `git mv` -> `Mosaic_nets.yaml` (globbed at run time, not a fixed list) |
| Pair role maps `schematic_common/pairs/<S>+<X>.yaml` | 5 | `S304_full_27+D.yaml` | `git mv` -> `S304_full_27+Nano.yaml`, `S206_full+Mosaic.yaml` ... (tools build the path from the pair name) |
| Sensor land types named after A / D | 2 | `sensors_common/footprints/ARRAY0804_8P_A.yaml`, `_D.yaml` | open choice O3 (rename to `_Mosaic` / `_Nano`, or keep) |
| Review reports with an id in the name | 6 | `schematic/reviews/fw_pins/fw_pins_A1.md` .. `_D.md` | keep (dated records) |
| NOT board ids (leave) | many | `tracks/B.Cu/*.yaml`, `netlist/*/B.Cu.yaml`, `B/netlist/team3/spots_B.yaml` (spot set B, also in C/) | never touched |

Untracked user files at the root / in out/ (`C.zip`, `out/C2.zip`): the user's own; not touched (ask if they should
be renamed).

### 1.2 Code (`tools/`)

The tools are board-agnostic: the board id is the first argument and is used as a folder name and file stem
(`fa.Board(name)` -> `ROOT/<name>`, `out/<B>/<B>.kicad_pro`, `out/<B>-<variant>/`, `work/<B>/`, fp library
nickname = board, sheet files `<B>_<sheet>.kicad_sch`, review pages `out/review_<B>`, `out/review_sch_<B>`, fab
`<B>_<set>_<finish>`). No argparse `choices` for boards, no `[ABCD]` regex, no one-letter assumption. The places
that DO name a board:

| File | What | Count | Action |
|---|---|---|---|
| `tools/zonecheck.py` l.33-35 | `OFFSET_BOARD = {"D": {...}, "C": {...}, "B": {...}}` (per-board edge offsets; others fall back to `OFFSET`) | 3 keys (+ 2 comment lines) | rename the keys. **Silent if missed**: the board would fall back to A's offsets and zonecheck / gerbcheck numbers change without an error |
| `tools/compare_html.py` l.147 | `--boards` default `["A", "D"]` (+ usage l.3) | 2 | rename; note: it renders the old `out/prev_*` trees, which keep A/ D/ folders, so it only works on trees made after the rename |
| `tools/sch.py` | the pair logic: sensor = the board whose name starts with `S`; default prefix `<board>_` (the maps set it) | 0 | none of the new names starts with `S`: OK. Usage / error examples `S304_half+A` (l.8, 2547-2548, 2660) |
| `tools/schcheck.py` | `PAIR_DOC` example keys (l.1318-1327), usage l.4, l.1435 | ~9 lines | update the examples |
| Usage strings | `measure.py A ...` (12 lines), `netcheck.py A` (4), `trackcheck.py A` / `A/netlist/...` (3), `innercheck.py A` / `A/netlist/...` (2), `view.py A` (1), `review_html.py C` (1) | ~23 lines | update to a new name (instructions people copy) |
| History comments in code | `board D step 7`, `board C step 8`, `A / D's P1_1/BOOT0 stub` ... (draw.py, kicad_build.py, decisions.py, fab.py, gerbcheck.py, reshape.py, samecopper.py, variants.py, schcheck.py) | ~30 | leave (history; the mapping note explains) |
| NOT board ids (must never change) | `sch.py` l.69 `"A": (279.4, 215.9), "B": ..., "C": ...` = ANSI paper sizes; l.151 / schcheck l.443 font advance widths per character; schcheck l.791 `chr(ord("A") + unit - 1)` = unit letters; `("F", "B")` sides; KiCad rule operands `A.Type`, `B.NetName`; `Ctrl+C`; innercheck's `A+B,C+D` help | - | untouched |

`tools/S304_full_27/views/` is an untracked leftover (a view run from inside tools/); unrelated.

### 1.3 YAML identifiers (values and keys a tool reads)

| File(s) | Key / value | Count | Example -> new |
|---|---|---|---|
| 5 pair maps | `pair:` | 5 | `pair: S304_full_27+D` -> `S304_full_27+Nano` (sch.py / schcheck.py build the map path and the stem from it) |
| 5 pair maps | `complete:` | 5 | `complete: C` -> `Compact_Pro` (schcheck loads that board; the overview prints "Differences from board ...") |
| 5 pair maps | board KEYS under `boards:`, `roles:`, `through:`, `extra:` (main board) and `absent:` (complete board) | 25 | `roles: {D: {...}}` -> `Nano:`; `absent: {C: [...]}` -> `Compact_Pro:` (`through: {complete: ...}` is a literal key: keep) |
| 5 pair maps | `mate: [{a: S.P3, b: A.J3}]` | 5 | `b: Mosaic.J3` |
| 5 pair maps | `boards: {A: {prefix: "A_"}}` prefix VALUES | 5 | open choice O1 (`A_` stays / `M_`, `N_` / `Mosaic_`, `Nano_`) |
| `S304_full+A.yaml` `erc:` | `where:` strings matched against KiCad's ERC text | 5 entries x 2 | `["/A/Camera/", "Symbol A_U2 Pin K1 ["]` -> `/Mosaic/Camera/` and the new prefix. **If missed: 5 ERC items become "not accepted"** (caught by schcheck --pair) |
| 4 `fab.yaml` | fab notes naming the IPC-D-356 file | 8 | `"... netlist (A.d356)."` -> `(Mosaic.d356)` (fab.py writes `<B>.d356`) |
| `ARRAY0804_8P_A/_D` (O3) | footprint `name:` 2, parts `fp:` 5 (S304_half R2; S304_full_27 R2, L1, L2, L3) | 7 | only if O3 = rename |
| Not identifiers | `marking: {text: "PCB604 Rev B", rev: B}` (A), `"PN 714 Rev D", rev: "D"` (C), silk texts `Rev B` / `Rev D`, schematic.yaml `original: {rev: "B"}`, `paper: A3`, net names `VIN_A`, `SHUTTER_A/B`, `VSSA_B`, registration `canvas_B`, BGA balls `A1`..`K10`, refs `C1`, `D9`, U2 unit letters A-G, KiCad conditions `A.Type == 'Zone' && B.NetName == ...` | - | never touched |

No processor-board YAML holds a path into another board folder (`../A/...`: none); `footprint_dirs` only names
`sensors_common/footprints` (sensor boards). `erc_accepted.yaml` (`where: "Symbol U2 Pin C10 ["`), `symbols.yaml`,
`rules.yaml`, `variants/*.yaml` hold no board id.

### 1.4 Paths into the photo folders (read-only, keep their names)

`<B>/inputs.yaml` paths are relative to the board folder (`fa.Board.photo_path`: `self.dir / file`); the new folders
sit at the same depth, so every path stays valid unchanged:
`"../../aligned_canon-v3-repaired a d/A/top/A_4TopNoMask_top.jpg"`, `"../../A_1Top_top copy.jpg"`,
`"../../../B_3Top2_top copy.jpg"` (B's notes, one level higher), `../../aligned_canon-v2-repaired-preview/A/...`
(A and `selftest`). The `A` / `D` / `B` / `C` inside these paths and photo file names are the photo sets' own names:
**never edited**. Only the comment lines of inputs.yaml mention "board A" (prose, 2.3).

### 1.5 Names the tools write into generated files (follow automatically)

All of these change by themselves when the board argument changes; nothing to edit, but every one of them is a
difference the verification must expect:

- `out/<B>/`: `<B>.kicad_pro` (`"filename": "A.kicad_pro"`, the root sheet entry `"name": "A"`), `<B>.kicad_pcb`,
  `<B>.kicad_dru`, `<B>.pretty/`, `fp-lib-table` (`(lib (name "A")`), footprint lib ids `A:SMD0402_...` in the
  PCB and in the schematic symbols' Footprint fields, `<B>.kicad_sch` + `<B>_<sheet>.kicad_sch`
  (`(project "A" ...)` in every symbol instance: 65 in `A_power.kicad_sch` alone), Sheetfile properties, the PCB
  footprints' `sheetfile "A_power.kicad_sch"`.
- **UUIDs**: `tools/sch_ids.py` makes every schematic UUID as uuid5 of a key that starts with the board name
  (`<B>/root`, `<B>/sheet/<id>`, `<B>/symbol/<ref>/<unit>`, and sch.py's `<B>/<sheet>/wire/...` etc.; pairs: the
  stem `S206_full_A/...`); `kicad_photos.py` / `fab.py` key the photo images `uuid5(NS, "<B>/<layer>")`. So after
  the rename **every schematic UUID and every footprint's symbol link `path` changes** (consistently: draw.py
  computes the links from the same keys). See open choice O2 (keep the old keys or not).
- Pair projects: `out/pairs/<S>_<X>/` (stem = pair name with `+` -> `_`), `<stem>.kicad_pro/.kicad_sch`, the main
  board's sheets keep their own file names (`A_power.kicad_sch` inside the pair folder), sheet name `A` ->
  hierarchical paths `/A/Power/`, local-label nets `/A/...`, the overview texts ("Pair S304_full + A: a split
  variant of board C", "Differences from board C (role map schematic_common/pairs/S304_full+A.yaml ...)"), the
  title block comments ("Originals: PCB604 rev B + ..."; the rev is the original's, not a board id).
- Fab (`fab.py`): `out/<B>/fab/<set>/<B>_<set>_<finish>/` + zip, Gerbers `<B>-F_Cu.gtl` .. (kicad-cli), drill
  `<B>-PTH.drl`, `<B>-job.gbrjob`, `<B>.d356` (header `P  JOB   A`), drawing `<B>_<set>_<fin>_drawing.pdf` (title
  "Board A redraw: faithful set, ENIG"), `fab_notes.txt` ("FAB NOTES: board A, ..."), `assembly/<B>_<set>_BOM.csv`,
  `_pos.csv`, `_CPL.csv`, `<B>_<set>.step`. Gerber X2 headers: `%TF.ProjectId,A,412e6b69-6361-4645-9f70-636258585858,B*%`
  (KiCad derives the project GUID from the file name -- its first bytes are "A.kicad" in hex -- so it changes with
  the name; the trailing `B` is the title block rev = the original's "Rev B", not the board).
- Review pages: `out/review_<B>[-<variant>]/`, `out/review_sch_<B>/` (+ `<B>_schematic.pdf`),
  `out/review_sch_<stem>/`; comments live in the browser's localStorage under `review-<B>-comments` /
  `schreview-<B>-shared-comments`: **comments typed on the old pages are not shown on the new ones** (pitfall P10).
- `work/<B>/` (plan.json, readback.json, drc.json, idmap.json, views/, drafts/, variants/<v>/, schematic/),
  `work/<B>/schematic/names_map.yaml`, `work/pairs/<stem>/`.
- The pcb has no title block of its own (draw.py writes none; fab.py adds one in its copies). `.kicad_dru` holds
  only KiCad's `A.` / `B.` rule operands (never a board id).

### 1.6 Checks with board-dependent expectations

- `zonecheck.py` OFFSET_BOARD (1.2): per-board edge offsets used by zonecheck and gerbcheck (which calls zonecheck).
- `schcheck.py --pair`: the map's `complete`, board keys, `erc` where strings (1.3).
- `samecopper.py`: compares readback items by ids / refs / nets (no board name inside readback.json except the
  links: `path`, `sheetfile`, listed apart as "not geometry", exit code unaffected). Footprint `fp` = the land type
  name without library: unchanged unless O3 renames ARRAY0804_8P_A / _D.
- `gerbcheck.py`: finds `out/<B>/fab/<set>/<B>_<set>_<fin>`; `gerber.py` globs `*-<LAYER>.*` (the new names have no
  `-`: fine).
- `draw.py`'s readback check (plan vs board incl. symbol links) and the selftest (`draw.py selftest --drc`: 0
  differences) hold no board id.
- `sch.py`'s stale-sheet cleanup `d.glob(f"{board}*.kicad_sch")` runs inside `out/<B>/` only, so `Compact*` cannot
  catch `Compact_Pro*` files there (separate folders).

### 1.7 work/, out/ and the orchestrator scripts (git-ignored)

- `out/`: `A A-jlcpcb A-pcbway B B-jlcpcb B-pcbway C C-jlcpcb C-pcbway D D-jlcpcb D-pcbway`, `pairs/S206_full_A
  S206_half_A S304_full_A S304_half_A S304_full_27_D`, `review_B review_B-jlcpcb review_B-pcbway review_C
  review_C-jlcpcb review_C-pcbway`, `review_sch_A B C D`, `review_sch_S206_full_A ... S304_full_27_D`,
  `compare_B compare_B_c3b compare_B_c4a compare_B_c4b compare_B_c5`, `prev_*` (old trees, A/ D/ inside),
  `out/A/A.kicad_prl` (the user's own KiCad view settings, one per project).
- `work/`: `A B C D` (incl. drafts/ and views/ that review reports point to, e.g. `work/B/views/m3b`),
  `pairs/S206_full_A ...`, `S304_full_A/`, `S304_full_27_D/` (leftover --work folders), `fw_pins/` (fx1's
  current work).
- `work/schematic/orch/*.sh` (rp_shared.sh, rp_f2.sh, sc3_pairs.sh, sc3_int.sh, x1_shared.sh, ...): dated
  orchestrator records with hard-coded lists (`B="A C D S304_full ..."`, `for P in S206_full+A ... S304_full_27+D`,
  `schcheck.py A --dir out/pairs/... --no-erc --no-parity --no-net` = lint with any board as a dummy). **Leave them
  as records**; the rebuild uses a new script with the new names (6.3). Nothing tracked calls them.

## 2. Inventory: text that names a board

Counting method: a scan of the tracked text files for a standalone `A`-`D` (not part of a word, ref, layer, ball,
`B.Cu`, `D+`, ...) = "tokens" (an upper bound with false positives such as `F / B`, `unit B`, `1 A`, `USB C`), and
the unambiguous forms = "strong" (`board A`, `boards A / D`, `A's`, `A/<path>`, `out/A`, `work/A`, `<tool>.py A`,
`+A`, `S304_full_A`, `A_<kind>`, `A.kicad_*`, `A:C3`). Tokens in all tracked text files: ~27,800.

### 2.1 Text that ends up in a generated file (change; agent-reviewed list) -- ~109 lines

These are drawn on a schematic sheet, written into a title block, a footprint / symbol field, the BOM or the fab
notes. Leaving "A's J3" on a sheet whose neighbour sheet is called Mosaic would be wrong, so they change; each line
is in the dry-run list and is read by an agent (several hold false positives in the same line).

| Where | Lines | Examples (old) |
|---|---|---|
| `schematic.yaml` `title` (root title; sub-sheet titles default to "<title>: <sheet>") | 5 | `Board A: camera main board, sensor board on J3`; S304_full_27 `sensor board for D, 23-land die` |
| processor `sheets/root.yaml` `texts` | 4 | A: `Pairs with ... (= split board B) or ... (= split board C) on J3.`; C: `Split variant: board A + S304_full or S304_half, or D + S304_full_27 ...` |
| sensor `sheets/*.yaml` `texts` | 24 | `P3 (to A's J3), TH1 / TH2`; `Plugs into board A's J3 by P3 (DF40C plug); S206_full + A = a split variant of board B.`; `+2V8: D's U1 LDO -> J3.4 -> P3.22: R2`; `land 17 (VBIAS; biased by Q1 on board B)` |
| templates `texts` | 2 | `p3_plug`: `Mates with A's J3 (...)`; `sensor_ldo`: `(A: LPC4330 P2_10 via J3.14)` |
| pair maps `split`, `notes`, `known[].note`, `contacts[].note`, `extra/absent` group notes (all drawn on the pair overview) | 53 | `S304_full_27 + D = a split variant of board C: C's 23-land die block ...`; `A ties U2 C9 / F6 / F8 / G5 (unused) to GND; B leaves them open.`; `authentication block (A has none)` |
| parts `description` (PCB footprint field, schematic field, BOM) | 5 | the five sensor boards' P3: `Board-to-board plug ... (to A's / D's J3)` |
| processor `fab.yaml` notes (fab_notes.txt, drawing) | 8 | `(A.d356)` (also an identifier, 1.3) |
| sensor `fab.yaml` notes | 8 lines / 11 mentions | `B's q5a` x5, `C's 9a` x3, `B's q1a` x2, `D, from the same fab, is 0.8 mm` |
| False positives in these fields (never change) | ~20 | `U2 units: A Power; B System, C SPIFI, ... D USB` (x4), `U2 unit B` / `unit D` frame titles, `D- / D+`, `Rev B` / `Rev D` silk and marking, `1 A`, `USB C Type-C`, `F / B / In1 GND pours`, `on F, In1 and B` |

Longer names make these lines longer (`A` -> `Compact_Pro` = +10 characters): a text can run into a frame edge or
another item, and the pair overview wraps by length (pitfall P7). schcheck's Drawing lint catches overlaps; any new
finding is fixed by rewording (agent).

Generated by code (follow automatically, no edit): fab.py's `Board <B> redraw: ...` title and `FAB NOTES: board
<B>, ...`; sch.py's pair overview (`Pair <S> + <M>: a split variant of board <C>`, `Differences from board <C>`,
`refs <prefix>*`, `Not on <C>:`, `<C> parts not in the pair:`) and the pair title block comments.

### 2.2 Current docs (instructions + status)

| Doc | Lines | Lines with a strong mention | Lines with any token |
|---|---|---|---|
| `README.md` | 1230 | 140 | 200 |
| `DRAFTING.md` | 1148 | 87 | 190 |
| `SCHEMATIC.md` | 547 | 70 | 136 |
| `SENSORS.md` | 1007 | 53 | 123 |
| `B/README.md` / `C/README.md` / `D/README.md` (A has none: its record is the root README) | 956 / 1272 / 1030 | 139 / 134 / 112 | 211 / 211 / 186 |
| five `S*/README.md` | 792 | 42 | 89 |
| `*/models/INDEX.md` (A, B, C, D, sensors_common), `datasheets/INDEX.md`, `sensors_common/README.md` | 230 | 40 | 58 |
| **Total** | | **817** | **~1400** |

What they hold: (a) INSTRUCTIONS: commands (`draw.py A --work <id>`, `view.py A LAYER ...`, `sch.py --pair
S304_half+A`, `schcheck.py --pair`), paths (`A/decisions/...`, `out/A/A.kicad_pro`, `work\A\views\<id>\`,
`out/pairs/S304_half_A/`, `schematic/rename/<B>_nets.yaml`), the README "Layout" block and "Tools" list, DRAFTING's
tool section (written for board A: "commands and paths below read `D`"), KiCad review instructions ("open
`out/D/D.kicad_pro`"); (b) LIVE prose: titles ("boards A and D redrawn ..."), the intro, Status, Next steps, Open
questions, the process checklist, SENSORS.md "The boards" / "Sensor + main board = a split B or C",
DRAFTING's style rules (`J3.4 VIN_A (A) / +2V8 (D)`), the template table; (c) DATED records: "Step 5 results
(2026-11-23)", "The user's SC2 answers", phase results -- the bulk.

Recommended (open choice O5, default D1): (a) all instructions in all these docs to the new names (scripted from the
strong patterns, dry-run listed, ~450-550 lines); (b) live prose rewritten by an agent per doc (~150-250 lines);
(c) a mapping note under each doc's title ("2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C ->
Compact_Pro, D -> Nano; dated sections keep the letters they were written with; their paths are updated"); (d)
dated prose keeps its letters. D2 = also every dated mention (~1400 lines, mostly agent work; high false-positive
risk in prose: `F / B`, `side B`, `row A`, `class B`, `rev B`). D3 = only (c) + paths in commands.

### 2.3 Notes and comments inside decision files and data (keep: history)

| Group | Tokens | Strong (examples) |
|---|---|---|
| `A/decisions` (+ schematic/, inputs.yaml, netlist/) | ~400 | `A/netlist/team1/F.Cu.yaml` in track file headers (76 paths), `board A has ...` |
| `B/decisions` (+ ...) | ~2,370 | `C's answers reused` (466 `X's`), `B/README.md "Step 6a results"` |
| `C/decisions` (+ ...) | ~3,110 | `as A / D`, `C/frame_points.yaml` |
| `D/decisions` (+ ...) | ~1,380 | `D/decisions/rules/fcu.yaml RF*` |
| sensor boards' decisions / netlists | ~5,080 | `A's land type`, `D's +2V8` (936 `X's`) |
| `sensors_common/footprints`, `schematic_common/symbols`, `templates` (descriptions, notes), pair-map comments and `erc` notes | ~1,020 | `Board A's values (A/decisions/footprints/...)` |
| `schematic/rename/*.yaml` (maps, catalogues: `- A:C3`, order_codes `{board: A, ref: U4}`) | ~440 | 136 `A:C3` refs (not read by any tool; made by work scripts) |

`note:` / `source:` fields and `#` comments are evidence written on a date; rename.py's own rule keeps them (only
counted). Recommended: keep all of them (including their paths, which then point at the old folder names; the
mapping note covers it), except the emitted fields of 2.1. Exclusion notes ARE written into `<B>.kicad_pro` as
KiCad's exclusion comments (`"<id>: <note>"`): they keep their text (a note; the before / after diff lists them as
unchanged). `schematic/rename/` catalogues (`A:C3`, `{board: A}`): data records of applied changes, read by no
tool: keep (open choice O6 if the user wants them converted).

### 2.4 Review reports (keep: dated records)

| Group | Files | Tokens |
|---|---|---|
| `A/reviews` .. `D/reviews` (move with their folder) | 40 / 144 / 167 / 70 | 429 / 1,513 / 1,353 / 811 |
| `S*/reviews`, `sensors_common/reviews` | 119 + 19 | 1,537 + 842 |
| `schematic/reviews` (+ `fw_pins/`) | 57 + 11 | 3,367 + 1,303 |

Recommended: leave contents AND file names (`fw_pins_A1.md`, `step4b_spots_n3_B.md`) as written; their paths
(`out\D\fab\...`, `work/B/views/m3b`) are historical. One mapping note in README.md and SCHEMATIC.md (where the
reviews are indexed) and in each board README. This report (`rename_plan.md`) is itself a dated record.

## 3. Git

- **Preconditions**: fx1's edits (Sensor_Die_18L symbol, sheet YAMLs, rename maps) committed; the seven read-only
  agents finished (a folder cannot be renamed on Windows while a process holds a file or its cwd inside it); KiCad
  and Explorer windows on the board folders closed; `git status` clean apart from the known untracked files (today:
  `C.zip`, six new `schematic/reviews/fw_pins/fw_pins_r2_*.md` from other agents: commit or set aside first). Record
  the base commit (BASE).
- **Moves with `git mv`, in a commit of their own** (commit 1, no content change): `git mv A Mosaic`, `B Compact`,
  `C Compact_Pro`, `D Nano`; the 26+ per-board maps; the 5 pair maps; (O3) the 2 land types. With no content change
  every entry is a 100 % rename, so `git log --follow`, `git blame` and `git diff -M` follow each file. The tree is
  inconsistent between commit 1 and commit 2 (tools and pair maps still say A); the message says so ("rename 1/3:
  moves only; tools / maps follow in 2/3"). Checked in a scratch repo: `git mv <dir>` renames the folder itself, so
  the git-ignored `models/*.step` (22 files) move with it.
- **Content edits** (commit 2: identifiers + emitted texts + code), **docs** (commit 3), **status after the
  verification** (commit 4: README / SCHEMATIC status line, the verification report). Never pushed (the user's
  rule); commit at each checkpoint without asking.
- **Line endings**: the working tree is mixed (core.autocrlf true; many YAML / .py files are CRLF in the working tree,
  README.md is LF; the index is LF). Edits must keep each file's own line ends and UTF-8 bytes (as rename.py does),
  so `git diff --numstat` shows exactly the planned lines per file (no whole-file churn).
- **Case**: core.ignorecase true, but no rename differs only in case; no new name collides with an existing path.
- `work/` and `out/` are git-ignored: not moved by git; handled in step S7 / S11 (section 6).
- No tag is needed (BASE is in the commit log and in the mapping note); a local tag `pre-board-rename` is harmless
  if the user wants one.

## 4. Pitfalls

- **P1 Single letters that are not board ids** (the reason no blind replace is possible): layers `F.Cu` `B.Cu`
  `B.Mask` `B.SilkS` `B.Fab` and file names `tracks/B.Cu/*.yaml`; KiCad rule operands in rules / variants /
  `.kicad_dru` (`A.Type == 'Zone' && B.NetName == '/MCU/TMS_SWDIO'`, `B.memberOfFootprint('TH1')`); BGA balls `A1`
  .. `K10` and "row A"; refs `C1`, `D9`, `B1`; U2 unit letters A-G ("U2 unit B", "A Power; B System ..."); net names
  `VIN_A`, `SHUTTER_A`, `SHUTTER_B`, `VSSA_B`; ids with side suffixes `pour_TH_B`, `jlc_neck_TMS_B`, B.Cu group ids
  `B_L31`, registration `canvas_B`, `spots_B.yaml`; the original's revision (`marking: {text: "PCB604 Rev B", rev:
  B}`, silk `Rev B` / `Rev D`, `original: {rev: "B"}`, the Gerber X2 `ProjectId ...,B`); paper sizes `A3`, sch.py's
  ANSI `"A"/"B"/"C"` sizes and per-character font widths; `USB-C`, `Type-C`, `D+` / `D-`, `1 A`, `F / B`, `side B`,
  `IPC class 2`; the photo set paths and file names (`aligned_canon-v3-repaired a d/A/top/A_4TopNoMask_top.jpg`,
  `A_1Top_top copy.jpg`, `parts C.txt`).
- **P2 `Compact` is a prefix of `Compact_Pro`**: every matcher / back-map needs a boundary (`Compact(?!_Pro)`) and
  `Compact_Pro` first.
- **P3 Silent failures** (no error, different results): zonecheck's `OFFSET_BOARD` keys (the board falls back to
  A's offsets); a pair map without its `prefix` (default `<board>_` = `Mosaic_`); the pair `erc` where strings
  (`/A/Camera/`, `Symbol A_U2 ...`): 5 ERC items reappear as not accepted. Loud ones (a tool dies): a missing folder,
  `complete:`, pair map file name, `mate` board prefix.
- **P4 UUIDs depend on the board name** (sch_ids keys, kicad_photos / fab photo images): every schematic UUID and
  every footprint link `path` changes, so before / after files cannot be compared as text without mapping the
  UUIDs (5.3); a KiCad window still open on an old project would hold stale links (close KiCad first). See O2.
- **P5 Layout follows text length**: the emitted texts grow (`A` -> `Compact_Pro` +10 characters); the pair overview
  wraps "Not on <C>:" / "<C> parts not in the pair:" lists at 100 characters and joins a group's note only when the
  line stays under 98 (`sch.py` `pair_wrap`, `pair_root`), so a longer complete-board name can move lines; longer
  ref prefixes (O1) lengthen every main-board ref in the pair projects. schcheck's Drawing lint (text overlaps, texts
  over bodies / wires) reports any new overlap; the fix is rewording (agent), not tool changes.
- **P6 Line ends / encoding** (section 3): byte-preserving edits only.
- **P7 Windows**: folder renames fail with open handles (agents, KiCad, Explorer, a shell with its cwd inside, the
  `.venv` Python run from inside a board folder); paths grow by up to 10 characters per name occurrence (longest
  today: `work/B/schematic/dp2_B_old/check/proj/B.pretty/<fp>__<model>.kicad_mod`, 120 characters relative, about
  185 with the project folder and the new name: below 260); no spaces, `-`, `+`, `.` or `:` in the new names (`-` is
  this project's variant separator `out/<B>-<variant>` and the Gerber name separator `<B>-F_Cu`, `+` its pair
  separator), `_` is fine (sensor names have it; nothing parses a name back by `_`).
- **P8 Concurrency**: other agents edit files now (fx1); the apply step refuses any file whose sha256 differs from
  the dry-run plan; nothing runs beside another pipeline run (the user's one-run-at-a-time rule).
- **P9 Stale builds**: fab.py refuses a board older than its decision files; every edited file is newer, so the
  rebuild must run in order draw -> sch -> schcheck -> fab -> gerbcheck -> review, all nine boards (the sensor
  boards change too: P3 descriptions, sheet texts, fab notes, O3).
- **P10 Review-page comments** are kept in the browser's localStorage under a key with the board / stem name
  (`review-<B>-comments`, `schreview-<B>-shared-comments`): the new pages start empty. Before the rename the user
  copies any comment not yet sent (Copy all comments).
- **P11 Old trees and old scripts**: `out/prev_*` (A/ D/ folders inside) and `compare_html.py --prev` cannot map
  names; the dated `work/schematic/orch/*.sh` use the old names and must not be re-run (they would fail loudly:
  "no board folder A").
- **P12 Hand-made data with ids**: `schematic/rename/catalogue_oc*.yaml` (`- A:C3`), `order_codes.yaml` (`{board:
  A, ref: U4}`): read by no tool (kept, O6).
- **P13 Outside the repo**: the orchestrator's own memory / notes and the user's KiCad recent-project list name the
  old paths; update the memory note after the rename (not part of the repo commits).

## 5. Verification

Goal: prove that after the rename every board, variant, schematic, pair project and fab set regenerates and checks
exactly as before, with only (a) the names, (b) the UUIDs derived from the names and (c) the ~109 planned emitted
texts different.

### 5.1 Baseline and snapshot (before any change)

1. **Baseline rebuild at BASE** (old names; all nine boards, so every output comes from one commit): per board
   `draw.py <B> --drc`, `draw.py <B> --variant jlcpcb --drc`, `--variant pcbway --drc`, `sch.py <B>`, `schcheck.py
   <B>`, `fab.py <B>`, `gerbcheck.py <B> --set faithful|jlcpcb|pcbway`, `sch_review_html.py <B>` + kicad-cli PDF;
   the five pairs (`sch.py --pair <P> --publish`, `schcheck.py --pair <P> --dir ...`, the lint run, review page,
   PDF); `draw.py selftest --drc`. The same sequence as `work/schematic/orch/rp_shared.sh` + `sc3_pairs.sh` (board
   A's steps took ~3 min on 2026-12-07, so ~40 min in all). Every exit code and summary line must match the last
   recorded state (the rp / x1 logs); if not, stop: the baseline itself is not clean.
2. **Snapshot** into `work/rename_before/` (old names; ~300 MB; never touched later):
   - per board and build (shared, jlcpcb, pcbway): `readback.json`, `drc.json`, the draw log's `readback check` and
     `DRC` lines;
   - per board schematic: `out/<B>/*.kicad_sch`, `*.kicad_pro`, `fp-lib-table`, `sym-lib-table`,
     `family.kicad_sym`, a fresh `kicad-cli sch export netlist --format kicadxml` of `<B>.kicad_sch`, the schcheck
     log + `schcheck.json`;
   - per pair: the same from `out/pairs/<stem>/` (+ its netlist export and the schcheck --pair / lint logs);
   - per board and set: the first finish's fab folder (Gerbers, drill + maps, job file, d356, fab_notes.txt),
     every finish's `fab_notes.txt`, `assembly/` (BOM, pos, CPL), the zip file lists, the gerbcheck logs;
   - a sha256 manifest of every file in `A/ B/ C/ D/` (tracked and ignored) for V1.

### 5.2 Checks (all scripted in a report-only `rename_check.py`; every remaining difference is listed)

| # | Check | Pass when |
|---|---|---|
| V1 | Moves: `git diff --cached -M --name-status` of commit 1; the sha256 manifest of each new folder vs the old one (paths mapped) | exactly the planned renames, all `R100`; every file (incl. the 22 ignored models) present with the same hash |
| V2 | Content edits (commit 2 / 3): the plan re-applied to BASE's blobs vs the committed files; `git diff --numstat` | byte-identical; per file the changed lines = the planned lines (no EOL churn) |
| V3 | Residual scan of the new tree (the inventory scan + targeted greps: pair map names / `pair:` / `complete:` / board keys, `OFFSET_BOARD`, `(A.d356)`, `/A/Camera/`, `Symbol A_U2`, in out/<NEW>: `"A:`, `(project "A"`, `A_power.kicad_sch`, `(lib (name "A")`) | nothing left outside the kept categories (notes, comments, reviews, dated doc text); each kept hit is in a known file group |
| V4 | PCB, per board x build (9 x 3) + selftest: draw log `readback check: 0 differences`, `DRC` line; `samecopper.py work/rename_before/<OLD>/<build> work/<NEW>/<build>` (no maps unless O1 / O3) | `RESULT: IDENTICAL` (geometry, fills within 0.005 mm, DRC types / counts / places); the "not geometry" list holds only `path` (new UUIDs, same number of levels) and `sheetfile` `<OLD>_<sheet>.kicad_sch` -> `<NEW>_<sheet>.kicad_sch` on every linked footprint, plus the 5 planned P3 `Description` changes; (O3: the 5 parts' land type name, listed) |
| V5 | Schematic, per board: sch.py `0 errors / 0 warnings` as before; schcheck summary lines (`ERC`, `Parity`, `Netlist` e.g. `68 / 68 same pads`, `names`, `Drawing`) | identical to the snapshot, except Drawing findings caused by a longer emitted text (fixed by rewording, then re-run) |
| V6 | Schematic text compare: each `.kicad_sch` / `.kicad_pro` / tables / `family.kicad_sym` after (1) every UUID replaced by `U<n>` in order of first appearance per file and (2) the names mapped in known contexts only (`(project "<B>"`, lib ids `"<B>:`, `<B>.kicad_sch`, `<B>_<sheet>.kicad_sch`, `"filename": "<B>.kicad_pro"`, `"name": "<B>"`, `(lib (name "<B>")`) | identical except the planned emitted texts (each listed difference matched to a line of the plan) |
| V7 | Netlist compare (kicad-cli export, before vs after): components (ref, value, footprint with the nickname mapped, fields, sheet path names), nets (name, node list); `tstamps` / `uuid` dropped | identical except the 5 P3 descriptions (and O3 / O1 if chosen) |
| V8 | Pairs (5): publish exit 0; schcheck --pair (`pair project vs <complete>`, `nets match`, ERC with the accepted entries, lint `Drawing`); V6 / V7 on the pair folders with sheet paths `/A/` -> `/<NEW>/` and the ref prefix map (O1) | same counts; differences = names, the planned texts, and the overview lines a longer name rewraps (agent looks at page 1 before / after) |
| V9 | Fab, per board x set: file list (names mapped); CSVs (BOM, pos, CPL) byte-identical; `.d356` identical but the `P  JOB` line; drill files and `-job.gbrjob` identical but header date / ProjectId / file names; Gerbers: non-copper layers identical after dropping `%TF.CreationDate`, `%TF.ProjectId` and the KiCad date comment; copper layers identical, or (kicad-cli's fill is not bit-identical run to run) rasterised with `tools/gerber.py` and XOR'ed: within the fill tolerance; `fab_notes.txt`: identical but the planned lines; drawing PDF: `pdftotext` identical but the title; STEP: size within 1 % (names / dates inside); gerbcheck summary lines | as stated |
| V10 | Review pages: `sch_review_html.py` exit 0 for 9 boards + 5 pairs, same sheet counts; PDFs written; (O8: PCB review pages) | as stated |

What is NOT compared: `.kicad_pcb` as text (KiCad assigns random item ids at each build; samecopper on the readback
is the project's equality test), zips byte-wise (timestamps), PNG views.

### 5.3 Who looks

`rename_check.py` only measures; one reviewer agent (Opus) reads its report and every listed difference, and looks
at two page renders before / after (one board root sheet, one pair overview); the user opens one renamed project in
KiCad at the end (stop R-b).

## 6. Order of steps and the script's design

### 6.1 Steps

| Step | What | Who | Commit / stop |
|---|---|---|---|
| S0 | Preconditions (section 3): fx1 committed, readers done, KiCad closed, the user's open review-page comments copied (P10), tree clean; record BASE | orchestrator, user (comments) | - |
| S1 | Baseline rebuild at BASE, old names (5.1.1); script `work/rename/rn0_baseline.sh` (as rp_shared.sh + sc3_pairs.sh, all nine boards, five pairs, selftest; logs `work/rename/logs/rn0_*`) | script | - |
| S2 | Snapshot `work/rename_before/` (5.1.2) | script | - |
| S3 | Dry run: `tools/board_rename.py --dry-run` -> `work/rename/plan.yaml` + `plan.md` (every move and edit, counts per rule and file, residual-scan preview); the emitted-text list `schematic/rename/boards_text.yaml` written by an agent from the candidates (2.1), checked by a second agent (false positives, wording, length) | script + 2 agents | **stop R-a**: the user answers section 7 and sees the counts |
| S4 | `board_rename.py --apply-moves plan.yaml` (git mv only); V1 | script | commit 1 "rename 1/3: moves" |
| S5 | `--apply-edits plan.yaml` (identifiers, code, emitted texts; refuses a file whose sha256 differs from the plan); V2 | script | commit 2 "rename 2/3: tools, maps, texts" |
| S6 | Docs: `--apply-docs` (instruction patterns, D1a) + agents for the live prose (D1b) and the mapping notes (D1c); can run while S8 builds | script + ~4 agents (README + DRAFTING; SCHEMATIC + SENSORS; Compact / Compact_Pro / Nano READMEs; sensor READMEs + INDEX files) | commit 3 "rename 3/3: docs" |
| S7 | Git-ignored trees: `mv work/A work/Mosaic` etc. (plain renames on one volume; keeps 9-14 GB of drafts / views per board under the new name; the rebuild then overwrites plan / readback / drc / variants in place); out/<OLD>* left as they are until S11 | script | - |
| S8 | Rebuild with the new names: `work/rename/rn1_rebuild.sh` = S1 with the new names (nine boards, five pairs `S206_full+Mosaic` ... `S304_full_27+Nano`, the lint run with `Mosaic` as the dummy board, selftest) | script (one run at a time) | - |
| S9 | `rename_check.py` V1-V10 -> report `schematic/reviews/rename_check.md`; a reviewer agent reads it; fixes (rewording a text that now overlaps, a missed identifier) go through the plan file again (S3-S5 for the affected files) and the affected boards are rebuilt | script + reviewer agent | commit 4 "rename: verified" (+ README / SCHEMATIC status lines) |
| S10 | The user opens `out/Mosaic/Mosaic.kicad_pro` (and one pair) in KiCad and the review pages | user | **stop R-b** (then compaction checkpoint) |
| S11 | After the user's OK: delete (or archive, O7) an EXPLICIT list, never a glob such as `out/C*` (it would catch the user's `out/C2.zip`): `out/A`, `out/A-jlcpcb`, `out/A-pcbway` (same for B, C, D: 12 folders), `out/pairs/S206_full_A S206_half_A S304_full_A S304_half_A S304_full_27_D`, `out/review_sch_A B C D`, `out/review_sch_S206_full_A S206_half_A S304_full_A S304_half_A S304_full_27_D`, `out/review_B review_B-jlcpcb review_B-pcbway review_C review_C-jlcpcb review_C-pcbway` (or regenerate them under the new names first, O8), `out/compare_B compare_B_c3b compare_B_c4a compare_B_c4b compare_B_c5`, `work/pairs/S206_full_A ... S304_full_27_D`, `work/S304_full_A`, `work/S304_full_27_D`, last `work/rename_before/`; copy the user's `.kicad_prl` files to the new names (O9); update the orchestrator's memory note | orchestrator (deletion only after the user's OK) | - |

Estimated: S1 ~40 min, S8 ~40 min, S9 ~15 min of scripts; agents ~1-2 h (emitted texts, docs, reviews).

### 6.2 The script `tools/board_rename.py` (one-off; executes, decides nothing)

- **The decision file** `schematic/rename/boards.yaml` (the mapping table and the answered choices):
  `boards: {A: Mosaic, B: Compact, C: Compact_Pro, D: Nano}`, `pair_prefix: {Mosaic: "M_", Nano: "N_"}` (O1),
  `land_types: {ARRAY0804_8P_A: ARRAY0804_8P_Mosaic, ARRAY0804_8P_D: ARRAY0804_8P_Nano}` or `{}` (O3),
  `titles` wording (O4), `docs: D1` (O5). Plus `schematic/rename/boards_text.yaml`: the emitted texts, one entry per
  scalar `{file, at (key path, e.g. texts[7].text), old, new}` (written and reviewed by agents, not by the script).
- **Rules** (each = a file set + a matcher; nothing outside them is touched; every rule's matches are listed):

  | Rule | Files | Matcher | Planned count |
  |---|---|---|---|
  | MV-board | `A/ B/ C/ D/` | `git mv` of the folder | 4 (862 tracked files) |
  | MV-maps | `schematic/rename/{A,B,C,D}_*.yaml` (glob at run time) | `git mv` to `<NEW>_*` | 26 + |
  | MV-pairs | `schematic_common/pairs/*+{A,B,C,D}.yaml` | `git mv` | 5 |
  | MV-land (O3) | `sensors_common/footprints/ARRAY0804_8P_{A,D}.yaml` | `git mv` | 2 |
  | Y-pair | the 5 pair maps | YAML-located scalars: `pair`, `complete`, top-level board keys of `boards / roles / through / extra / absent`, the `X.` prefix of `mate[].a / b`, `boards.<X>.prefix` (O1), `erc[].where[]` substrings `/X/` and `Symbol X_` | 40 + 5 + 10 |
  | Y-fab | `<B>/decisions/fab.yaml` `notes.*[]` | `\((A|B|C|D)\.d356\)` inside the scalar | 8 |
  | Y-land (O3) | footprint `name:`; parts `fp:` in `S304_half/`, `S304_full_27/` | exact scalar | 2 + 5 |
  | T-emit | `boards_text.yaml` entries | the scalar at `at` must equal `old` exactly, then becomes `new` | ~109 |
  | C-code | `tools/*.py` | an explicit line list `{file, line, old, new}` (zonecheck keys, compare_html default, ~35 usage / doc lines) | ~40 |
  | D-doc | the current docs (2.2) | strong instruction patterns only: `<tool>.py X\b`, `` `X/`` path starts, `out[/\\]X\b`, `work[/\\]X\b`, `+X\b` in pair names, `S..._X\b` stems, `X\.kicad_\w+`, `X_(nets|refs|parts|codes|cat|rp2?|sync2?)\.yaml`, `X\.d356`; an exclude list per line for false hits | ~450-550 lines |

- **Editing**: per file read bytes, edit only the planned character spans (YAML scalars located with the parser and
  the line text, as `tools/rename.py` does), keep quotes, line ends (CRLF / LF per file), comments and the one-line
  style; read back: YAML structure equal and only the planned scalars changed; text files: the diff equals the plan;
  otherwise the file is left and reported. Never touches `note:` / `source:` values or `#` comments (except a T-emit
  entry, which names its key path explicitly).
- **Modes**: `--dry-run` (default; writes only `work/rename/plan.yaml` / `plan.md`), `--apply-moves`, `--apply-edits`,
  `--apply-docs` (each applies exactly the plan file it is given; refuses a dirty tree, a changed file (sha256), or a
  plan made from another BASE).
- **Residual scan** (also used by V3): the inventory scan of 2 with each hit classified by place (YAML key path,
  comment, doc section, review) and listed when it falls outside the kept classes.

### 6.3 The rebuild script and the check script

- `work/rename/rn1_rebuild.sh` (git-ignored, as the orch scripts): `B="Mosaic Compact Compact_Pro Nano S206_full
  S206_half S304_full S304_half S304_full_27"`; pairs `S206_full+Mosaic S206_half+Mosaic S304_full+Mosaic
  S304_half+Mosaic S304_full_27+Nano`; lint dummy `Mosaic`; logs `work/rename/logs/rn1_*`.
- `tools/rename_check.py OLDMAP` (report-only, V1-V10, reads `work/rename_before/` and the new trees, the mapping
  table and the plan; exit 0 only when every difference is an expected one).

## 7. Open choices for the user (stop R-a)

| # | Question | Options (recommended first) |
|---|---|---|
| O1 | Ref prefix of the main board in the five pair projects (today `A_U2`, `D_U2`; the sensor's `S_` stays) | **`M_` / `N_`** (same length as today: the pair sheets keep their layout, refs stay short) / `Mosaic_` / `Nano_` (every main-board ref on the pair sheets grows by 5-6 characters: likely new lint overlaps to reword) / keep `A_` / `D_` (the old letter stays visible in the pair projects) |
| O2 | UUID keys (sch_ids / sch.py / kicad_photos / fab key every UUID by the board name) | **new names** (no code change; every UUID and footprint link path changes consistently; the check maps UUIDs by position) / keep the old letters as hidden UUID keys (a small table in sch_ids and the callers: UUIDs byte-identical, the old letters stay inside the code) |
| O3 | Sensor land types `ARRAY0804_8P_A` / `ARRAY0804_8P_D` (named after boards A / D) | **rename to `ARRAY0804_8P_Mosaic` / `_Nano`** (2 moves + 7 edits; 5 parts show a land-type name change in samecopper / BOM / schematic Footprint field) / keep (history: "board A's land type") |
| O4 | Title wording on the four main boards' schematics (`Board A: camera main board, sensor board on J3`) | **`Board Mosaic: ...`** (only the letter changes; fab drawings say `Board Mosaic redraw: ...` from fab.py) / `Mosaic: ...` / the user's own titles |
| O5 | Docs | **D1**: all commands / paths everywhere + the live sections' prose + a mapping note; dated sections keep their letters / D2: every mention in the docs (~1400 lines) / D3: mapping note + commands only |
| O6 | Hand-made data with board ids, read by no tool (`schematic/rename/catalogue_oc*.yaml` `- A:C3`, `order_codes.yaml` `{board: A}`), decision-file notes / comments, review reports | **keep as written** (history; mapping note) / convert the two data files too |
| O7 | Old git-ignored trees after the verification | **`work/A` .. `work/D` renamed to the new names before the rebuild (keeps drafts / views); old `out/` folders deleted after the user's OK** / archived as `out/prev_<BASE>` / kept as they are |
| O8 | PCB review pages `out/review_B*`, `out/review_C*` (comments stored per board name) | **regenerate as `review_Compact*`, `review_Compact_Pro*` only when the user wants to review again** / regenerate now (~50 MB each, 6 pages) |
| O9 | The user's own files: `C.zip`, `out/C2.zip`, `out/<B>/<B>.kicad_prl` (KiCad view settings) | **leave the zips; copy each `.kicad_prl` to the new project name** / leave all |
| O10 | Commits | **four (moves / tools + maps + texts / docs / verified status)** / one |

## 8. The user's decisions (2026-12-10)

| # | Decision |
|---|---|
| O1 | **`Mosaic_` / `Nano_`** as the main board's ref prefix in the five pair projects (the user, after the reason was explained: unique refs in a combined project). Expect longer refs on the pair sheets: lint overlaps get reworded / re-spaced by agents. |
| O2 | new names as UUID keys (recommended default) |
| O3 | rename the land types to `ARRAY0804_8P_Mosaic` / `ARRAY0804_8P_Nano` (recommended default) |
| O4 | **`Board Mosaic: ...`** (only the letter changes) |
| O5 | **D1**: commands / paths everywhere + the live sections' prose + a mapping note; dated sections keep their letters |
| O6 | keep hand-made data, notes and review reports as written (mapping note) (recommended default) |
| O7 | rename `work/A`..`work/D` in place before the rebuild; delete the old `out/` folders only after the user's OK, from an explicit list (recommended default) |
| O8 | regenerate the PCB review pages under the new names only when the user wants to review again; the old pages (and their stored comments) stay until the S11 deletion, which needs the user's OK |
| O9 | leave the user's zips; copy each `.kicad_prl` to the new project name (recommended default) |
| O10 | four commits (recommended default) |

**S11 addendum (doc agent rd3, 2026-12-10):** `out/review_B/` and `out/review_C/` hold 12 hand-made choice pages
(`step*_choices.html`) that no tool regenerates. Before S11 deletes the old `out/` folders, copy them to
`out/review_Compact/` / `out/review_Compact_Pro/` (or leave those two folders out of the deletion list).

## 9. Result (2026-12-11)

- **Commits:** moves c8b7a0b, edits 14cfc03, docs ffc4a07 + 0d0ea61.
- **Baseline and rebuild:** baseline rn0 at 581dc15, rebuild rn1 with the new names, then `rename_check.py`. The
  first run flagged 132 UNEXPECTED. Review `rename_check_review.md` classified all of them with evidence:
  - 0 real changes;
  - 102 name / reorder only;
  - 7 intended;
  - 23 tool artefacts.

  The checker fixes made it compare the 12 main-board fab sets too and recognise the proven benign classes. After
  them, 2 items remain. Both are S304_full_27's fill tie-break, which existed before the rename: zones PZB_V005 /
  PZB_V009 have equal priority and random UUIDs, so the ~1 mil gap goes to either zone; DRC 0 in both states.
- **S10:** the user's KiCad view settings were copied: `out/<new>/<new>.kicad_prl` taken from the old projects;
  the generated ones are kept as `.kicad_prl.generated`.
- **S11 waits for the user's OK:** delete the old `out/A*`..`out/D*`, `out/pairs/*_A|_D` and old review folders
  from an explicit list. Keep the hand-made `step*_choices.html` pages (see the addendum).

**S11 done (2026-12-12, the user's OK: "Recycle Bin, all")**: the old A-D-era folders (out/A..D x3, out/pairs/*_A|_D, out/review_sch_A..D, out/review_sch_*_A|_D, out/review_A..D x3) moved to the Windows Recycle Bin from an explicit list (work/rename2/recycle_list.txt, together with the sensor rename's old folders); the 12 hand-made `step*_choices.html` pages copied first to `out/review_Compact/` and `out/review_Compact_Pro/` with their image links fixed to work/Compact|Compact_Pro/ (161 links, all resolve).
