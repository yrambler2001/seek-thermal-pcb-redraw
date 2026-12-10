# Board rename, step S3: second check of the emitted texts (rn2)

Checker rn2, 2026-12-10. Independent check of `schematic/rename/boards_text.yaml` (rn1, 105 entries) against
`rename_plan.md` (0, 2.1, 4, 8), rn1's report `rename_tooling_rn1.md` and the dry run `work/rename/plan.md`
(BASE b078117). Read-only: nothing in the project was changed except this report. No draw / sch / fab / dry run was
run; out/ files were only read (the baseline rebuild was running).

## Summary

- **Letters: 105 / 105 correct.** Every changed letter is a board id; no ball (`A10`, `A8`, `C9`, `F5`), net
  (`VIN_A`), unit letter, `USB-C`, `D+ / D-`, `Rev B` or `1 A` was touched; inside each text every board mention
  changed (99 entries are exact letter swaps; the 4 strap texts are the planned rewording; 2 keep `USB-C`).
  Provenance tags checked: `B's q5a`, `B's q1a` (B README step 9 answers), `C's 9a` (C README) -> `Compact's` /
  `Compact_Pro's` is right.
- **Missed texts: none.** Independent scan of every tracked YAML scalar at a place the tools write into a generated
  file (keys taken from sch.py / fab.py / kicad_build.py, wider than rn1's EMITTED list): every board mention is in
  the list or is a Y-pair / Y-fab identifier. One plan-level note (no change proposed): DRC exclusion notes go into
  `<B>.kicad_pro` as KiCad exclusion comments (5 notes name a board, e.g. "kept, as A / C / D"); the plan (2.3) keeps
  them as notes.
- **Length: one real problem the lint cannot see: the title block.** "Board Compact_Pro: camera main board with
  on-board sensor" makes every Compact_Pro sub-sheet title (`<title>: Power` .. `: Camera`) 113.6-118.7 mm long in
  a 106.5 mm title-block field: the text runs over the title block border, the page frame and (Camera) up to the
  paper edge. Compact: Power and Camera run 3.4 / 5.8 mm past the border, MCU / USB touch it. Mosaic / Nano Camera
  sheets end at the border (+0.4 / -0.2 mm). Measured on the current C Camera sheet (C_schematic.pdf p.5: 101.4 mm
  title, 106.5 mm field), new widths scaled from it. Proposal: reword the B and C titles (and A optionally);
  this departs from O4 ("only the letter changes"), so the orchestrator / user decides (proposals P1-P3).
- **Sheet texts and the pair overview fit** (3 spot checks + 1 tight one, section 4); rn1's lint result (0 new
  overlaps) holds for the places checked.
- **Wording:** natural and consistent; no "the user's word" phrasing added. Two optional tweaks where a bare
  "Nano" ends up alone as a noun (P4, P5).
- **rn1's three choices: agree with all three** (`<B>` / `<S>+<M>` synopses; "(differs per main board)";
  "board Mosaic's ZP03"). One optional follow-up in the same vein: trackcheck.py's docstring keeps "(board C: team 1
  ...)" next to the new `<B>/netlist/...` path.

## Progress

- [x] 1. Which YAML keys reach a generated file (from the tools, not from rn1's EMITTED list)
- [x] 2. Every entry: false positives, meaning, wording
- [x] 3. Missed texts (independent scan)
- [x] 4. Length spot checks (+ the title block)
- [x] 5. rn1's three choices
- [x] Summary

## Where I am

Done (2026-12-10). Nothing edited but this report. Proposed changes in section 6 for the orchestrator.

## 1. What reaches a generated file (read from the tools)

- **sch.py**: sheet `texts[].text`, `frames[].title`, `padmaps[].title / names`, symbol `fields` (sheets and
  templates; a template's `description` is NOT drawn: `extra = set(tdata) - SHEET_KEYS - {"uses", "description"}`);
  `schematic.yaml` `title` / `root_title` (sub-sheet titles default to `<title>: <sheet name>`), `company`,
  `comments`, `original` (title block); part `value / mpn / manufacturer / replacement_* / datasheet / description`;
  symbol library `description / keywords / unit and pin names`; pair maps `split`, `notes`, `contacts[].note`,
  `known[].note`, `extra / absent` group notes (the pair overview; `erc[].note` is only read by schcheck).
- **fab.py**: `notes.<set>[]` (fab_notes.txt + drawing), `finish_text`, `marking.text`; its title / header lines are
  code ("Board <B> redraw: ...", follow the name).
- **draw.py / kicad_build.py**: part fields on the footprint; footprint `description` is not written anywhere (no
  `descr`); `exclusions[].note` -> `<B>.kicad_pro` `drc_exclusions` comment (`"<id>: <note>"[:300]`).
- erc_accepted notes: schcheck report only.

Same set as rn1's EMITTED plus the exclusion comments (kept by the plan) and labels / zone names / variant graphics
texts (checked: no board mention).

## 2. Every entry

Checked per entry: old -> new character diff (script), each changed letter's meaning in context, the sentence as a
whole. Numbers = order in boards_text.yaml.

| # | Entries | Verdict |
|---|---|---|
| 1, 4, 7, 10 | the four main-board titles | letters right; **length: see P1-P3** (title block) |
| 2, 5, 8, 11 | MCU strap "(differs on A-D)" -> "(differs per main board)" | OK (agree; reads naturally, keeps the meaning) |
| 3, 6, 9, 12 | root "Pairs with ... (= split board Compact) ..." / "Split variant: board Mosaic + ..., or Nano + ..." / "(Nano + S304_full_27 = a split variant of board Compact_Pro)" | OK |
| 13, 20, 27, 35, 36, 37, 45 | sensor fab notes `B's q5a` / `C's 9a` / `B's q1a` | OK (board B / C answers: B README l.863 / 867, C README l.1200, SENSORS.md l.827 / 851) |
| 34 | S304_full_27 fab faithful[0] "D, from the same fab, is 0.8 mm" | OK; optional P5 ("board Nano, ...") |
| 14, 21, 28, 38, 46 | P3 description "(to Mosaic's / Nano's J3)" | OK |
| 15-19, 22-26, 29-33, 47-50 | sensor sheet texts (A's J3, VIN_A, FPA_EN, Q1 on board B, MOSI ... on A's J3) | OK (`VIN_A` net names untouched, only "A's" changes) |
| 39-41, 43, 44 | S304_full_27 title / connector / root texts | OK |
| 42 | S304_full_27 root texts[3] "... the die's supply comes from Nano." | OK; optional P4 ("from board Nano.") |
| 51-103 | pair-map split / notes / contacts / known / extra / absent | OK (balls `J5 K4 F5 A10 J2 J4 H6 K7 C9 F6 F8 G5 J7 H8 J9 K10 K1 A8 J1 K2 B10 H1 F9 H7 F1 K3` untouched; `USB-C` kept in 94) |
| 104 | template p3_plug "Mates with Mosaic's J3" | OK (S304_full_27 omits this note, has its own "Nano's J3", entry 40) |
| 105 | template sensor_ldo "(Mosaic: LPC4330 P2_10 via J3.14)" | OK (used only by the four A-paired sensor boards) |

False positives correctly left out (rn1's list holds): U2 units A-G ("U2 units: A Power; B System ...", "U2 unit
B / D" frame titles), `D- / D+`, `USB-C`, `Rev B` / `Rev D` silk and marking, `1 A` / `2 A`, `N/A`, F / B / In1
sides, MFi ball rows "(A-B)", `Device:C`, datasheet URLs.

## 3. Missed texts

Independent scan (`scan_keys.py` / `scan_loose.py` in rn2's scratchpad): every tracked YAML outside reviews /
netlist / rename maps, every scalar at an emitted key path (section 1), tokens A-D not inside a word (also next to
`.`, `+`, `-`, `/`), minus the false positives above; plus string literals in sch.py / fab.py / draw.py /
kicad_build.py / kicad_photos.py / sch_review_html.py / decisions.py.

- Result: every hit is a boards_text entry, a Y-fab `(X.d356)` note (8) or a Y-pair identifier (`complete`, `mate
  b`). No other title, comment, frame title, padmap, symbol field, part field, fab note, silk text or pair note
  names a board. Code strings: only usage / error examples (C-code) and false positives (paper sizes, font table,
  `type("D", ...)`).
- Counts match the plan 2.1: titles 5, root 4, sensor sheets 24, templates 2, pair notes 53 (absent 5, contacts 7,
  extra 2, known 32, notes 2, split 5), P3 descriptions 5, sensor fab notes 8 lines / 11 mentions; + the 4 strap
  texts the plan's table did not count = 105.
- **Plan-level note (no change proposed):** DRC exclusion notes are written into `<B>.kicad_pro` and shown in
  KiCad's DRC dialog; within their first 300 characters 5 name a board: C [0] "(as D's islands)", S304_full [0]
  "as C's EXC03 VCW023", S304_full_27 [0]-[2] "kept, as A / C / D". The plan (2.3) keeps notes as history; V6 must
  then expect them unchanged in the new `.kicad_pro` (rn1's report says it does).
- Not emitted (checked, kept as the plan says): template descriptions ("boards A, B, C, D", 13), footprint
  descriptions (27 + 10), symbol `fits`.

## 4. Length

Spot checks against the real layout (positions from the sheet YAMLs and the published `.kicad_sch`; widths from
plan.md's KiCad stroke-font table):

| Text | New width | Room | Result |
|---|---|---|---|
| D mcu strap (+7.7 mm; the longest of the four) at x 22.86 mm, y 187.96 | 107.1 mm -> ends 129.9 mm | frame right edge 139.7 mm; the line below is already 99 characters | fits, 9.8 mm free |
| S304_full root texts[5] (+21.9 mm) at x 25.4 (S304_half texts[7] the same) | 110.0 mm -> ends 135.4 mm | "Board" frame right edge 168.9 mm, "Mechanical" frame from 176.5 | fits, 33.5 mm free |
| Pair split S304_full_27+D (+25.8 mm) at x 167.64 | 125.4 mm -> ends 293 mm | "what it is" frame right edge 401.3 mm; 5-7 lines of the 9 drawn (no "same name" collision line, so the longer prefixes add none) | fits |
| Differences, S304_full+A known[1] (two columns after the re-flow) | 126.5 mm | column 134.6 mm | fits, 8 mm free |
| (tight) S206_full root texts[0] "P3 (to Mosaic's J3), J1 (FPC, not fitted), TH1 / TH2" | 51.9 mm from x 25.4 | next text at x 83.8 | 6.5 mm gap: fine |

**Title block (not covered by schcheck's Drawing lint).** KiCad's default drawing sheet prints "Title: <title>" in
2 mm bold italic from 109 mm left of the frame corner; measured on out/review_sch_C/C_schematic.pdf p.5 (C Camera):
title 101.4 mm, room to the title block border 106.5 mm, to the frame line 108.5 mm. New widths (sch.py's table at
2 mm, scaled by the measured 0.992):

| Sheet title "Title: <title>: <sheet>" | Old | New | vs 106.5 mm border |
|---|---|---|---|
| Compact_Pro Power / MCU / USB / Camera | 99.0 / 96.6 / 96.2 / 101.4 | 116.5 / 114.0 / 113.6 / 118.7 | **+10.0 / +7.5 / +7.1 / +12.2** (Camera reaches the paper edge) |
| Compact Power / MCU / USB / Camera | 99.0 / 96.6 / 96.2 / 101.4 | 109.9 / 107.4 / 107.0 / 112.3 | **+3.4 / +0.9 / +0.5 / +5.8** |
| Mosaic Camera (also in the 4 pair projects) | 98.6 | 106.9 | +0.4 (touches) |
| Nano Camera (also in the S304_full_27 pair) | 100.9 | 106.3 | -0.2 (touches) |
| roots: Compact_Pro / Compact / Mosaic / Nano | | 105.2 / 98.7 / 93.3 / 92.7 | fit |
| pair roots (code): S304_full_27 + Nano / S304_full + Mosaic | | 104.9 / 102.2 | fit |
| S304_full_27 Connector (title entry 39) | 98.2 | 103.7 | fits (-2.8) |
| fab drawing (code): "Board Compact_Pro redraw: pcbway set, HASL, tin-lead" | | ~94 | fits |

The rename plan's reviewer looks at one root sheet and one pair overview (5.3), where the problem does not show.

## 5. rn1's three choices

1. **`<B>` / `<S>+<M>` in usage synopses: agree.** Same form as draw.py / sch.py / fab.py already use, keeps the
   columns, nothing to rename again; concrete examples / defaults / keys take the new names (`--boards Mosaic Nano`,
   PAIR_DOC, "e.g. S304_half+Mosaic"). Optional: trackcheck.py l.8 then reads "(default `<B>/netlist/agreed/...`
   where that folder exists (board C: team 1 ...)": "board C" there could become "board Compact_Pro" (a live usage
   docstring), or stay as history.
2. **"(differs on A-D)" -> "(differs per main board)": agree.** "on Mosaic-Nano" would be wrong (not a range any
   more); "per main board" keeps the meaning and grows only 7.7 mm (fits, section 4).
3. **samecopper `--fill-tol` help "board Mosaic's ZP03": agree.** A help text the user reads; ZP03 is in
   A/decisions/zones/planes.yaml, so the zone is found under the new folder name.

## 6. Proposed changes

| # | at | old | new (proposed) | reason |
|---|---|---|---|---|
| P1 | C/decisions/schematic/schematic.yaml `title` (entry 7) | Board C: camera main board with on-board sensor | Board Compact_Pro: main board, on-board sensor | sub-sheet titles 113.6-118.7 mm in a 106.5 mm field (over the frame, Camera to the paper edge); new Camera title ~99.9 mm. **Needs the user's / orchestrator's OK (O4 said only the letter changes).** Alternative keeping "camera": "Board Compact_Pro: camera board, on-board sensor" (~103.6 mm, 2.9 mm free) |
| P2 | B/decisions/schematic/schematic.yaml `title` (entry 4) | Board B: camera main board with on-board sensor | Board Compact: main board, on-board sensor | Power / Camera 3.4 / 5.8 mm over the border, MCU / USB touch it; same words as P1 for the two on-board-sensor boards (Camera ~93.3 mm). Same OK needed |
| P3 (optional) | A/decisions/schematic/schematic.yaml `title` (entry 1) | Board A: camera main board, sensor board on J3 | Board Mosaic: camera main board, sensor on J3 | Camera title touches the border (+0.4 mm, also in the 4 pair projects); D's own wording ("sensor on J3"); ~97 mm. D (-0.2 mm) could stay or take "Board Nano: USB-C main board, sensor on J3" (~94 mm) |
| P4 (optional) | S304_full_27/decisions/schematic/sheets/root.yaml `texts[3].text` (entry 42) | ...No LDO: the die's supply comes from D. | ...No LDO: the die's supply comes from board Nano. | a bare "Nano" as the last word reads like an adjective; +6.6 mm (ends ~120 mm, frame edge 168.9) |
| P5 (optional) | S304_full_27/decisions/fab.yaml `notes.faithful[0]` (entry 34) | ...thickness; D, from the same fab, is 0.8 mm). | ...thickness; board Nano, from the same fab, is 0.8 mm). | fab note read by a fab house; "board" says what Nano is |

Alternative to P1-P3 that keeps O4's root titles word for word: add `root_title: "Board Compact_Pro: camera main
board with on-board sensor"` and set `title: "Board Compact_Pro"` (sch.py: the root uses `root_title`, sub-sheets
`<title>: <sheet>` -> "Board Compact_Pro: Camera"), for all four main boards. That adds a key (not a T-emit
replacement), so it needs a plan line of its own.
