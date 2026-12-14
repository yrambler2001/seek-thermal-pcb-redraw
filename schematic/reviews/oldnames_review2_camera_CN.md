# Old-name pass, review round 2 — area `camera_CN`

Area: `pcb/Compact_Pro_PN_714_REV_D/decisions/` and `pcb/Nano_PCB5070_REV_8/decisions/`.
Diff read: `git diff --word-diff 0a68b21..9aff574` (the pass db8c568 + 0031fca and the round-1 fixes 9aff574).

**Verdict: OK after the fixes below** (working tree, not committed). The pass was right in this area except one
token (B = the B.Cu layer's artwork, rewritten as board B) and 44 board references it did not reach (backslash
`work\C\...` / `work\D\...` paths, two `C/netlist/agreed/...` repo paths after "reading", one `out/D-<variant>`,
four `schematic/rename/C_*.yaml` / `D_*.yaml` file names in the nets.yaml headers (added on the coordinator's
note; the files are `schematic/rename/<board>_*.yaml` today), two `D_z6_*` brief names). Only YAML comments
and `note` values changed; every edited YAML file parses to the same data as HEAD except those notes (28 files
checked), and none of the changed notes is emitted by a build (draw.py emits only exclusions' notes), so no
rebuild is needed.

**Counts:** changes read **1,411** (in 1,017 lines, 175 files: 316 path tokens + 1,095 letter / short-name
tokens), correct **1,410**, wrong fixed **1**, missed fixed **44** (35 backslash work paths, 2 repo paths, 1 out
path, 4 schematic/rename file names, 2 brief names), doubtful **0**, reported-only **2** (section 4).

## Plan

1. Parse every substitution of the area (word diff, whitespace tokens) with its BASE line; read each one in
   its line (the file when the line is unclear): correct board rewrite / wrong (not a board) / doubtful.
2. Missed old names: grep the area at HEAD for board letters in board contexts and the short / sensor old
   names; read the hits.
3. Fix only .md text, YAML comments and YAML free-text values; parse every edited YAML and compare with HEAD.
4. Report: counts, table, doubtful and reported-only lists.

## Progress

- [x] substitutions parsed: 1,411 in 1,017 lines (175 files): 316 path tokens, 1,095 letter / short-name tokens
- [x] path tokens: each checked to be a board folder at the start of a path (`C/...` -> `pcb/<board>/...`,
  `work/C/...` / `out/C...` -> today's name, D4); every new `pcb/...` path resolves
- [x] letter tokens: all 1,095 read in their line (793 distinct contexts); unclear ones opened in the file
  (section 2); one wrong: C frame.yaml:26 "B's artwork" = B.Cu
- [x] missed: greps of the area at HEAD (section 3): 38 places
- [x] fixes applied (39 places, 24 files); YAML data equal to HEAD except the changed notes
- [x] coordinator's note (schematic/rename file names in nets.yaml) + the same class found by a follow-up grep:
  6 more places in 4 files (45 fixes, 28 files in all); YAML check re-run; counts final

## 1. What was read

- Path tokens (316): `C/reviews/...`, `C/netlist/...`, `D/reviews/...` -> `pcb/<board>/...`;
  `work/C/...`, `work/D/...`, `out/C...`, `out/D...` -> today's names (D4). Checked mechanically that every
  rewritten component is the board folder at the start of a path, and that each new `pcb/...` path exists
  (the three template / wildcard ones: `rules/<file>.yaml`, `step4b_spots_n3_*.md`, `step7a_survey_top|bottom.md`
  match real files).
- Letter tokens (1,095): headers ("# Board C ..."), "as A / D", "P: A / D name", "S: A's name", "A's model",
  tool command lines (`measure.py C cut ...`, `draw.py D --variant ...`, `fplocal.py C U1`), variants'
  "as D)" notes (177), via notes `measure.py D edges ...`, schematic sheet headers and deltas. All boards
  except one (table, first row).
- The five non-letter rewrites: C silk_top.yaml:19 "(as on Compact)" (the owner's mark sits on board B's
  F-side bottom edge too: board B, correct); C joins/planes.yaml:5 "the build's board-D mechanism" (the `disc`
  join made for board D: correct); D mcu.yaml:78-79 "R1 = 237k as on Mosaic", "as rv2 1 found for Mosaic"
  (notes_sn1.md: rv2 item 1 = board A's circuit: correct); D mcu.yaml:5 "C (D's".

## 2. Lines opened in the file (all correct except the first)

- C `frame.yaml:26` (B.Cu layer note): "dy -1.70..-1.14 mil; B's artwork 0.1 % longer in y ... drill - B
  artwork" = the B.Cu artwork: **wrong**, restored.
- D `frame.yaml:32` "A's preview photos are on the old (v2) canvas": copied from board A's frame.yaml (board A
  has the preview photos): board A, correct.
- D `zones/*.yaml`, `variants/*.yaml` "EDGE FIT (2026-11-26, es, user: A top out 2.0 / D top in 1.2, sides out
  0.5)": board A's plane top moved out 2.0 (board A's planes.yaml), board D's top in 1.2: boards, correct.
- D `schematic/sheets/mcu.yaml:6` "D's R3 has VDD on pads 1-4 (B / C: 5-8)": boards B and C, correct.
- Kept as they are (not boards): `fw_pins_D` (a review file name), `parts C.txt` / `parts D.txt`, `C_1Top` /
  `D_1Top` (owner files), "the C type" (capacitor land type), unit letters, "trace A", glyphs, B = bottom face.

## 3. Missed old names (greps at HEAD)

Patterns: `[Bb]oards? [A-D]`, `[A-D]'s`, `[A-D] / [A-D]`, ranges / lists (`A-D`, `A/D`, `A and D`, `A, D`),
`+ X`, `(X)`, `as / on / from / to / of / like / for / than / unlike X`, a letter as a sentence subject, every
standalone A-D letter outside labels/ (409 hits read) and the labels/ ones filtered of glyph contexts, letter
path forms (`X/`, `X\`, `work\X\`, `out/X-`), `Mosaic|Compact|Compact_Pro|Nano`, the five old sensor names and
land abbreviations. Found:

- 35 backslash paths `work\C\views\...` / `work\D\views\...` (three of them `work\\C\\...` inside notes): the
  tool's work-path rule has a backslash branch but these were not reached (`plan.yaml` lists no change and no
  keep for them); D4 says such references use today's names, as the 113 + 64 forward-slash ones already do.
- `C/netlist/agreed/B.Cu.east.yaml` after "agreed reading" (zones/bcu_centre.yaml:11, zones/bcu_east.yaml:10):
  the same file is `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/...` in the tracks files.
- `out/D-<variant>` (D fab.yaml:2), beside the rewritten `out/Nano_PCB5070_REV_8` (C's fab.yaml has both).
- Added after the coordinator's note (found by the Mosaic / Compact reviewer in its boards): the nets.yaml
  headers name `schematic/rename/C_nets.yaml`, `C_sync.yaml`, `D_nets.yaml`, `D_ssel.yaml`; the files are
  `schematic/rename/Compact_Pro_PN_714_REV_D_nets.yaml` / `_sync.yaml` and `Nano_PCB5070_REV_8_nets.yaml` /
  `_ssel.yaml` (checked: they exist). A follow-up grep for letter-prefixed / -suffixed names (`X_name`,
  `name_X.ext`) found two more of the same kind: the agent briefs `D_z6_common` / `D_z6_in3` (D zones/in3.yaml:1-2,
  tracks/In3.Cu/gnd6.yaml:1; no such file in the repo or work/: local records, D4) -> today's name. Kept:
  `fw_pins_D.md` (a review file that exists under that name; reviews stay as written).

Nothing else: the remaining letters are B / F faces, printed glyphs, trace A, BGA columns A-D / balls, U2 unit
letters, QFN corner lands, datasheet dimension letters, row A / B of P1, the C (capacitor) land type; the
remaining "Nano" are product names (Nano 200 / 300); no old sensor name.

## 4. Reported only (not changed)

1. Stale build paths, not an old-name matter (older than the pass): the comments in both boards' `fab.yaml:2`
   and `variants/jlcpcb.yaml:3` / `variants/pcbway.yaml:3` name `out/<board>...` build folders; builds now go
   to `output/camera/<model>/<revision>/` (tools/draw.py header). Left for the orchestrator.
2. Line endings: many decision files in this area are stored in git with CRLF although `.gitattributes` says
   `eol=lf` (git warns "CRLF will be replaced by LF" for the edited ones). The edits kept each file's CRLF; the
   commit may normalise them (pre-existing, not from this review).

## 5. Fixes made

| file:line | before | after | why |
|---|---|---|---|
| `Compact_Pro_PN_714_REV_D/decisions/frame.yaml:26` | `Compact_PN_297_REV_2's artwork` | `B's artwork` | wrong: B = the B.Cu layer's artwork (B.Cu field note; "drill - B artwork" next) |
| `Compact_Pro_PN_714_REV_D/decisions/graphics/copper.yaml:6` | `work\C\views\n27\` | `work\Compact_Pro_PN_714_REV_D\views\n27\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/graphics/copper.yaml:34` | `work\C\views\n27b\` | `work\Compact_Pro_PN_714_REV_D\views\n27b\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/bcu_centre.yaml:4` | `work\C\views\zbc\ed.py` | `work\Compact_Pro_PN_714_REV_D\views\zbc\ed.py` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/bcu_centre.yaml:6` | `work\C\views\zbc\` | `work\Compact_Pro_PN_714_REV_D\views\zbc\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/bcu_east.yaml:2` | `work\C\views\zbe\p1a_bare` | `work\Compact_Pro_PN_714_REV_D\views\zbe\p1a_bare` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/bcu_west.yaml:2` | `work\C\views\zbw\t_*.png` | `work\Compact_Pro_PN_714_REV_D\views\zbw\t_*.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/fcu_east.yaml:2` | `work\C\views\zfe\sh_v1.png` | `work\Compact_Pro_PN_714_REV_D\views\zfe\sh_v1.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/fcu_west.yaml:4` | `work\C\views\zfw\sh_joins1.png` | `work\Compact_Pro_PN_714_REV_D\views\zfw\sh_joins1.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/fcu_west.yaml:5` | `work\C\views\zso\vj_gnd.tab` | `work\Compact_Pro_PN_714_REV_D\views\zso\vj_gnd.tab` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/fcu_west.yaml:6` | `work\C\views\zfw\spokes.py` | `work\Compact_Pro_PN_714_REV_D\views\zfw\spokes.py` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/in2.yaml:4` | `work\C\views\z2\j\<via>.png` | `work\Compact_Pro_PN_714_REV_D\views\z2\j\<via>.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/in3.yaml:7` | `work\C\views\z3\j\<via>.png` | `work\Compact_Pro_PN_714_REV_D\views\z3\j\<via>.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/joins/planes.yaml:6` | `work\C\views\zp\j\<layer>_<via>.png` | `work\Compact_Pro_PN_714_REV_D\views\zp\j\<layer>_<via>.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/vias/centre_east.yaml:11` | `work\C\views\r4v\candidates.yaml` | `work\Compact_Pro_PN_714_REV_D\views\r4v\candidates.yaml` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/vias/centre_east.yaml:12` | `work\C\views\vce\tile_F_*` | `work\Compact_Pro_PN_714_REV_D\views\vce\tile_F_*` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:7` | `work\C\views\zbc\` | `work\Compact_Pro_PN_714_REV_D\views\zbc\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:9` | `work\C\views\zbc\*.png` | `work\Compact_Pro_PN_714_REV_D\views\zbc\*.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:11` | `C/netlist/agreed/B.Cu.east.yaml` | `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/B.Cu.east.yaml` | missed: repo path of board C (as in the tracks files) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:21` | `work\\C\\views\\zbc\\g34_v.txt` | `work\\Compact_Pro_PN_714_REV_D\\views\\zbc\\g34_v.txt` | missed: work path (D4), ZBC03 note |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:22` | `work\\C\\views\\zbc\\g61_v.txt` | `work\\Compact_Pro_PN_714_REV_D\\views\\zbc\\g61_v.txt` | missed: work path (D4), ZBC04 note |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_centre.yaml:23` | `work\\C\\views\\zbc\\g53_v.txt` | `work\\Compact_Pro_PN_714_REV_D\\views\\zbc\\g53_v.txt` | missed: work path (D4), ZBC05 note |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_east.yaml:7` | `work\C\views\zbe\` | `work\Compact_Pro_PN_714_REV_D\views\zbe\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_east.yaml:9` | `work\C\views\zbe\p*_bare.png` | `work\Compact_Pro_PN_714_REV_D\views\zbe\p*_bare.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_east.yaml:10` | `C/netlist/agreed/B.Cu.east.yaml` | `pcb/Compact_Pro_PN_714_REV_D/netlist/agreed/B.Cu.east.yaml` | missed: repo path of board C |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_west.yaml:9` | `work\C\views\zbw\` | `work\Compact_Pro_PN_714_REV_D\views\zbw\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/bcu_west.yaml:15` | `work\C\views\zbw\gen.py` | `work\Compact_Pro_PN_714_REV_D\views\zbw\gen.py` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/fcu_east.yaml:7` | `work\C\views\zfe\` | `work\Compact_Pro_PN_714_REV_D\views\zfe\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/fcu_west.yaml:9` | `work\C\views\zfw\` | `work\Compact_Pro_PN_714_REV_D\views\zfw\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/in2.yaml:6` | `work\C\views\z2\` | `work\Compact_Pro_PN_714_REV_D\views\z2\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/in2.yaml:9` | `work\C\views\z2\*.png` | `work\Compact_Pro_PN_714_REV_D\views\z2\*.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/in3.yaml:7` | `work\C\views\z3\*.png` | `work\Compact_Pro_PN_714_REV_D\views\z3\*.png` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/in3.yaml:8` | `work\C\views\z3\` | `work\Compact_Pro_PN_714_REV_D\views\z3\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/zones/planes.yaml:5` | `work\C\views\zp\` | `work\Compact_Pro_PN_714_REV_D\views\zp\` | missed: work path (D4) |
| `Nano_PCB5070_REV_8/decisions/fab.yaml:2` | `out/D-<variant>` | `out/Nano_PCB5070_REV_8-<variant>` | missed: out path of board D (D4; as board C's fab.yaml) |
| `Nano_PCB5070_REV_8/decisions/tracks/B.Cu/mid.yaml:9` | `work\D\views\bbm\` | `work\Nano_PCB5070_REV_8\views\bbm\` | missed: work path (D4) |
| `Nano_PCB5070_REV_8/decisions/tracks/B.Cu/north.yaml:6` | `work\D\views\bbn\` | `work\Nano_PCB5070_REV_8\views\bbn\` | missed: work path (D4) |
| `Nano_PCB5070_REV_8/decisions/tracks/F.Cu/mid.yaml:11` | `work\D\views\fm\` | `work\Nano_PCB5070_REV_8\views\fm\` | missed: work path (D4) |
| `Nano_PCB5070_REV_8/decisions/tracks/F.Cu/ne.yaml:6` | `work\D\views\fne\` | `work\Nano_PCB5070_REV_8\views\fne\` | missed: work path (D4) |
| `Compact_Pro_PN_714_REV_D/decisions/nets.yaml:2` | `schematic/rename/C_nets.yaml` | `schematic/rename/Compact_Pro_PN_714_REV_D_nets.yaml` | missed: the file's real name today (coordinator's note) |
| `Compact_Pro_PN_714_REV_D/decisions/nets.yaml:3` | `schematic/rename/C_sync.yaml` | `schematic/rename/Compact_Pro_PN_714_REV_D_sync.yaml` | missed: the file's real name today (coordinator's note) |
| `Nano_PCB5070_REV_8/decisions/nets.yaml:2` | `schematic/rename/D_nets.yaml` | `schematic/rename/Nano_PCB5070_REV_8_nets.yaml` | missed: the file's real name today (coordinator's note) |
| `Nano_PCB5070_REV_8/decisions/nets.yaml:3` | `schematic/rename/D_ssel.yaml` | `schematic/rename/Nano_PCB5070_REV_8_ssel.yaml` | missed: the file's real name today (coordinator's note) |
| `Nano_PCB5070_REV_8/decisions/zones/in3.yaml:1-2` | `D_z6_common` / `D_z6_in3` | `Nano_PCB5070_REV_8_z6_common` / `Nano_PCB5070_REV_8_z6_in3` | missed: board letter in local brief names (D4) |
| `Nano_PCB5070_REV_8/decisions/tracks/In3.Cu/gnd6.yaml:1` | `D_z6_common` | `Nano_PCB5070_REV_8_z6_common` | missed: board letter in a local brief name (D4) |

YAML check (`.venv` python, `yaml.safe_load` of HEAD vs the working file, recursive compare): 28 files, 0
differences outside free-text fields; the only data differences are `layers.B.Cu.note` (C frame.yaml) and the
`note` of zones 2-4 (C zones/bcu_centre.yaml); the other 26 files changed only in comments (data equal).
