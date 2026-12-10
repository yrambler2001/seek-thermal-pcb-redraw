# Board rename tooling (rn1): boards.yaml, board_rename.py, rename_check.py, rn0 / rn1 scripts, boards_text.yaml

Tooling agent rn1, 2026-12-10. Implements the tooling of `rename_plan.md` (sections 0-6, the user's choices in 8:
A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano; pair prefixes `Mosaic_` / `Nano_`; land types
`ARRAY0804_8P_Mosaic` / `_Nano`; titles "Board Mosaic: ..."; docs D1) and ran only the dry run. No `--apply-*` mode
was run in the project; no project file was moved or edited except the new files below; no draw / sch / fab run.

## Summary

- **Dry run at BASE b078117 (fx2): 0 problems, 0 residual hits outside the kept classes.** Counts vs the plan's
  estimates: MV-board 4 (862 tracked + 22 ignored files; est. 4 / 862), MV-maps 29 (est. 26+: fx1 added
  `{A,B,D}_ssel.yaml`), MV-pairs 5 (5), MV-land 2 (2), Y-pair 55 changes on 45 lines (est. 40 + 5 + 10), Y-fab 8 (8),
  Y-land 7 (2 + 5), T-emit 105 (est. ~109 incl. the 8 d356 notes = 113 here), C-code 40 (~40), D-doc 529 changes on
  416 lines in 13 docs (est. 450-550 lines; 22 of the changes give back spaces so code-block columns stay).
- **End-to-end test in a scratch clone** (not the project): dry run -> `--apply-moves` (898 renames, all R100, the
  ignored test file moved along) -> commit -> `--apply-edits` (56 files, `git diff --numstat` 205 / 205 = the
  planned lines, no line-end churn) -> commit -> `--apply-docs` (13 files, 416 / 416) -> commit; then
  `rename_check.py --only V1,V2,V3`: **PASS** (V1: 898 renames, same blobs, nothing else; V2: 69 files = BASE + plan;
  V3: 0 hits). Refusals tested: a dirty tree, a planned file changed since BASE.
- **rename_check.py V4-V10 tested in `--identity` mode** against a snapshot of today's tree (scratch): samecopper
  IDENTICAL for all 27 builds, schematics / netlists / pairs / fab files all equal; the only MISSING rows were logs
  the fx run never made. The name mapping itself (before side) was checked on the real out/A, out/D,
  out/S304_full_27 and out/pairs/S304_full_A files: no board letter left except `Device:C` symbols and the KiCad
  exclusion notes (unchanged both sides, by design). V4-V10 with real new names can only run after rn1.
- **Lint preview** (`board_rename.py --lint-preview`: the 105 texts and the `Mosaic_` / `Nano_` ref prefixes written
  into copies of the 9 published schematics and 5 pair projects, then schcheck's Drawing lint): **0 new findings**,
  no pair-overview text past its frame. The lint is sensitive (test: a 13-character prefix gives 1 overlap, 25
  characters 19), so `Mosaic_` / `Nano_` are expected to fit. The Differences frame re-flows on all five pair
  overviews (+1-3 lines; S304_full+A and S304_full_27+D go from one column to two): no line wider than its column.
  No `boards_text.yaml` entry carries a `flag:`; the reviewer still looks at page 1 of each pair (V8 lists it).
- **Human decisions / attention** (section 6 below): usage synopses in tools take `<B>` / `<S>+<M>`, not the new
  names; "(differs on A-D)" -> "(differs per main board)"; the samecopper help text; commit the rn1 files before the
  final dry run (apply-moves needs HEAD == the plan's BASE).

## Progress

- [x] 1. `schematic/rename/boards.yaml`
- [x] 2. `tools/board_rename.py` (dry run; apply modes tested in a scratch clone only)
- [x] 3. `tools/rename_check.py` (snapshot + V1-V10; V1-V3 tested on the renamed clone, V4-V10 in identity mode)
- [x] 4. `work/rename/rn0_baseline.sh`, `work/rename/rn1_rebuild.sh` (written, not run)
- [x] 5. `schematic/rename/boards_text.yaml` (105 entries; lint preview: no flags)
- [x] 6. Dry run + check of the plan (final run at b078117 after the fx2 note; all entries match their `old` texts)
- [x] Summary

## Where I am

Done. The final dry run is `work/rename/plan.yaml` + `plan.md` at b078117. Nothing committed (the orchestrator
commits the new files; then a fresh dry run gives the BASE that `--apply-moves` needs).

## 1. What each file does

**`schematic/rename/boards.yaml`** (decisions, read by both tools): `boards`, `sensors`, the answered choices
O1-O10, `pair_prefix` {Mosaic: Mosaic_, Nano: Nano_}, `land_types`, `code` (the C-code line list: 40 entries
`{file, line, old, new}`), `docs` (the 19 current docs of plan 2.2 + `exclude`, empty: no false hit needed one),
`not_board_ids` (25 regexes with reasons: layers, KiCad rule operands, D+ / D-, USB-C, Rev B, 1 A, U2 units, photo set
paths, `Device:C`, XRay@A, F / B sides, N/A, ball rows, placeholders `<B>`, code-only side letters, paper sizes, font
tables, keyboard keys, `out/prev_*` paths ...).

**`schematic/rename/boards_text.yaml`** (T-emit, 105 entries `{file, at, old, new}`, BASE paths and key paths):
4 titles + S304_full_27's title, 4 MCU strap texts, 4 root texts, 24 sensor sheet texts, 2 templates (`p3_plug`,
`sensor_ldo`), 5 P3 descriptions, 8 sensor fab notes (11 mentions), 53 pair-map notes (split, notes, contacts,
known, extra / absent groups). Only the letter changes, except "(differs on A-D)" -> "(differs per main board)".
Left out as false positives: U2 units A-G, Rev B / D, D+ / D-, USB-C, 1 A, F / B sides, N/A, ball rows (A-B).

**`tools/board_rename.py`** (one-off; executes, decides nothing):
- `--dry-run` (default): plans rules MV-board / MV-maps / MV-pairs / MV-land / Y-pair / Y-fab / Y-land / T-emit /
  C-code / D-doc; per file the planned spans (YAML scalars located with the parser, rewritten in their own style;
  quotes, comments, line ends kept), each file read back (YAML: same structure, exactly the planned scalars, keys
  included, changed; Python: parses; every file: only the planned lines differ, same line ends); writes only
  `work/rename/plan.yaml` (BASE, decision hashes, moves with file counts and ignored files, per file sha256 before /
  after and every change `{line, col, old, new, rule, what}`) and `plan.md` (counts vs estimates, every changed line
  before / after, the residual scan). Idempotent for re-plans: entries already applied are reported as "done".
- `--apply-moves` / `--apply-edits` / `--apply-docs PLAN`: apply exactly the plan; refuse tracked changes, a HEAD
  other than BASE (moves) or not BASE + the earlier planned steps (edits / docs: unplanned changed files refused), a
  file whose sha256 differs; write all or nothing; read back (sha256 = plan, YAML / Python read-back). No commits.
- `--text-candidates [--all]`: scalars at emitted places naming a board (the input of boards_text.yaml).
- `--scan`: the residual scan of the tree as it is (V3). `--lint-preview [--out F]`: the lint preview above.
- Residual scan: every standalone A-D in the tracked text files, classified by place: kept = review reports, the
  rename decisions / tools, rename maps / catalogues (O6), netlist readings, YAML comments and notes / sources /
  reading fields, footprint / template descriptions, code comments and docstring prose, Python names, doc prose
  (counted per doc section for the D1b agents), false positives (boards.yaml); listed = emitted texts, YAML values /
  keys, code strings, instruction forms left in docs or docstrings, other files.

**`tools/rename_check.py`** (report-only): `--snapshot DIR` (S2; manifest of the board folders incl. ignored files,
readback / DRC x 3 builds, schematic files + fresh kicadxml netlist + schcheck.json, fab: the first finish's folder,
every finish's notes, assembly, zip lists, STEP sizes, pairs, the run's logs; 174 MB in the test, 6 s); the checks
V1-V10 as rename_plan.md 5.2 (details in its doc string): before side mapped in known contexts, UUIDs numbered,
samecopper on a mapped copy of the before readback (land types, sheet files, link paths with the same depth,
planned field texts), copper Gerbers rasterised at 5 um when only the fill differs, PDFs through pdftotext; every
difference EXPECTED (reason given) or UNEXPECTED; report `schematic/reviews/rename_check.md`; exit 0 only without
UNEXPECTED / MISSING. `--identity` tests the checks on an unrenamed tree.

**`work/rename/rn0_baseline.sh`** (S1 + S2, old names): per board snapshot of readback / DRC, draw x3 + samecopper
against that (the baseline must equal today's builds), sch, schcheck, review page + PDF, fab, gerbcheck x3, for all
nine boards; the five pairs (publish, schcheck --pair, lint with A, review + PDF); self-test; then
`rename_check.py --snapshot work/rename_before`. `... snapshot` = S2 only. Logs `work/rename/logs/rn0_*`.
No PCB review pages (O8). **`work/rename/rn1_rebuild.sh`** (S7 + S8): stops unless the new board folders exist;
renames `work/A..D` to the new names (refuses if both exist); the same sequence with the new names (pairs
`S206_full+Mosaic` ... `S304_full_27+Nano`, lint with Mosaic); logs `rn1_*`; prints the S9 command.

## 2. Dry-run counts vs the plan

| Rule | Dry run | Plan estimate | Note |
|---|---|---|---|
| MV-board | 4 folders, 862 tracked + 22 ignored files | 4 (862) | |
| MV-maps | 29 | 26 + | fx1's `A_ssel`, `B_ssel`, `D_ssel` |
| MV-pairs | 5 | 5 | |
| MV-land | 2 | 2 | |
| Y-pair | 55 changes / 45 lines | 40 + 5 + 10 | 5 x (pair, complete, 5 board keys, mate b) + 5 prefixes + 10 erc where |
| Y-fab | 8 | 8 | |
| Y-land | 7 | 2 + 5 | |
| T-emit | 105 | ~109 | 113 with the 8 Y-fab notes |
| C-code | 40 | ~40 | 39 usage / key lines + samecopper's help text |
| D-doc | 529 changes / 416 lines / 13 docs | ~450-550 lines | 6 docs untouched (no instruction form) |

D-doc per pattern: path into a board folder 274, out / work path 95, tool command 62, review page folder 35, keep
the column (code block) 22, board file name 9, pair name / stem 8, alternations (`A|D/inputs.yaml`,
`review_sch_A|B|C|D`, `A|B|D_ssel.yaml`) 8, rename map name 6, board folder 5, land type 3, fab / schematic file 2.
Paths inside `out/prev_<commit>/` trees are left (old trees).

## 3. Residual scan of the planned tree

0 hits outside the kept classes. Kept (counted): review reports 17,142 (648 files); YAML notes / sources / readings
6,099 (+388 in path / command form); YAML comments 1,743 (+506 in path form); doc prose 1,625 (per doc and section
in plan.md, for the D1b agents: README 117, DRAFTING 232, SCHEMATIC 245, SENSORS 224, Compact 224, Compact_Pro 183,
Nano 154, sensor READMEs 121, INDEX files 125); netlist readings 927; rename maps 461; Python names 457; code
docstring prose 71, comments 44; false positives 10,000+ (layers 5,851, rule operands 3,651, the rest listed in
plan.md). During the work, the scan's first passes surfaced and I resolved: the code-side letters (side "F" / "B",
paper sizes, font tables, regex classes), photo paths, `Device:C`, XRay@A, sensor fab notes' "F / B" sides, the
MFi "(A-B)" ball rows, the compare page's keys, `prev_` paths, and the rename tools themselves (kept files).

## 4. Pitfalls handled in the tooling

`Compact` / `Compact_Pro`: no glob on names (case-sensitive regexes per file; Windows globs are case-insensitive);
mixed CRLF / LF kept per file (verified by numstat in the clone); single-letter false positives only via the listed
regexes; ERC where strings and the old prefix checked (a leftover old prefix would be a problem); the pair map's
default prefix (P3 silent) reported if a map had none (none); zonecheck's OFFSET_BOARD keys in C-code; moves refuse
existing targets; the plan is refused after any unplanned tracked change.

## 5. Notes for the orchestrator

- Order: commit the rn1 files -> fresh `board_rename.py --dry-run` (BASE = that commit) -> S1/S2 (`rn0_baseline.sh`)
  -> stop R-a -> `--apply-moves` + commit 1 -> `--apply-edits` + commit 2 -> `--apply-docs` (needs a clean tree) +
  commit 3 + D1b agents -> `rn1_rebuild.sh` -> `rename_check.py`. `--apply-moves` refuses if HEAD moved since the
  dry run.
- rn0 leaves `work/<B>/drafts/rn0_before*` (git-ignored, moved with work/<B> in S7).
- V2 / V1 list docs edited beyond the plan (the D1b prose) as EXPECTED; any other extra change is UNEXPECTED.
- rename_check's mapping will meet the real renamed outputs only at S9: a missed context shows as UNEXPECTED (never
  silently passes); a fix is a mapping / false-positive line, not a project change.

## 6. Needs a human decision (or a reviewer's look)

1. **Usage synopses in tools** (`measure.py A width ...`, `netcheck.py A DIR`, `view.py A`, `trackcheck.py A`,
   `innercheck.py A`, `review_html.py C`, `sch.py` / `schcheck.py --pair S304_half+A`): I wrote the generic `<B>` /
   `<S>+<M>` that draw.py / sch.py / schcheck.py / fab.py already use (keeps the docstring columns; no letter to
   rename again). Concrete examples, defaults and keys take the new names (`--boards Mosaic Nano`, PAIR_DOC,
   `e.g. S304_half+Mosaic`, zonecheck's keys). The plan said "update to a new name"; switch to `Mosaic` if preferred
   (measure.py's columns then shift).
2. **"(differs on A-D)"** on the four MCU sheets -> "(differs per main board)" (the only T-emit that is not a letter
   swap).
3. **samecopper's `--fill-tol` help** "board A's ZP03" -> "board Mosaic's ZP03" (a provenance note in a help text; I
   treated it as text a user reads, not a code comment).
4. zonecheck's OFFSET_BOARD lines grow to 115 / 121 / 128 characters (no linter; the history comment "board D, step
   5a" beside the `"Nano"` key stays, plan 2.3).
5. Dated doc sections get new paths / commands next to the old letters in prose (D1 as decided), e.g. C README
   "Tools work unchanged for C (`view.py Compact_Pro ...`)".
6. My slip: once I piped an empty heredoc to the venv Python (against the project's rule); it only opened a REPL
   that I stopped, no file was touched.
