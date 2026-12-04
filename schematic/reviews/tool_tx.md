# Intersheet references beside global labels (agent tx, 2026-12-04)

Style guide open point 1 (`style_sg.md` section 4): a production schematic prints, beside every global label, the
pages where the same net appears. KiCad 10 can do it ("intersheet references"), but our projects never showed them.
Done: found what KiCad 10.0.8 needs, `tools/sch.py` now writes it (tested on a copy, replaced in one write),
one paragraph in `DRAFTING.md` "Net names". Nothing in `out/` was written; no board decisions changed.

## What KiCad 10 needs (tested with kicad-cli SVG / PDF export)

| # | Fact | Test |
|---|---|---|
| 1 | The only switch is the project file's `schematic.drawing.intersheets_ref_show: true`. The label's `Intersheetrefs` field hide flag does not matter: hidden + setting on = shown, visible + setting off (or no setting) = not shown | `exp.py` v1, v2, v3, v8 |
| 2 | `intersheets_ref_prefix` / `_suffix` default to "" in KiCad 10 (all 36 demo projects store ""): with only the switch the text reads `2,3`. For `[2,3]` the project must say `[` / `]` | v7, v6, v10 |
| 3 | `intersheets_ref_short: true` writes ranges (`1..3`); `intersheets_ref_own_page: true` adds the label's own page (`1,2,3`). Our style: both false | v4, v5, v9 |
| 4 | The list = the pages holding a global label of the same name (power symbols do not count); a name on no other page prints prefix + suffix around nothing: `[]`. A field with an EMPTY value prints nothing (and KiCad keeps it at load) | `exp_empty.py` |
| 5 | **Place**: KiCad does not re-place a stored field when it loads a file, except that kicad-cli autoplaces the labels of the **root** sheet. On a sub-sheet the field is drawn where the file says. The writer stored it at the label's connection point, so on every sub-sheet the reference was drawn on top of the label | `work/schematic/tx/exp/v10_final/crop_sub.png` (before) |
| 6 | KiCad's autoplace (measured): on the label's axis, at flag length + 2 x text offset (0.15 x size) + pen (0.1524 mm) from the connection point; flag length = text width + 2 x 0.375 x size + 0.178 + one (size / 2 + 0.375 x size) per arrow end (input / output 1, bidirectional / tri_state 2, passive 0); field angle 0 for label angles 0 / 180, 90 for 90 / 270; justified left for 0 / 90, right for 180 / 270 | `cal.py`; `fit_demo.py`: 192 of the 214 global labels in KiCad's demo files within 0.07 mm of this rule (the rest: other ratios or moved fields) |

## What changed in `tools/sch.py`

- `SCH_DRAWING` = `{intersheets_ref_show: true, intersheets_ref_short: false, intersheets_ref_own_page: false,
  intersheets_ref_prefix: "[", intersheets_ref_suffix: "]"}`; `write_project(path)` MERGES it into
  `schematic.drawing` of the project file: `json` read, every other key kept, written as UTF-8 JSON (indent 2) via a
  temp file; a file that is not a JSON object is refused, not overwritten. Called by every project write: `sch.py <B>
  --work <id>` (the copy of `out/<B>/<B>.kicad_pro`), the orchestrator's `sch.py <B>` (`out/<B>/<B>.kicad_pro`
  itself) and `--pair` (`<pair>.kicad_pro`, created when missing). Before: `{}` when missing, else untouched.
- `emit_label`: the `Intersheetrefs` field is stored where KiCad's autoplace puts it (`intersheet_ref_at`, fact 6;
  text width from tc's measured stroke-font table, copied into `sch.py` as `ADV` / `kicad_text_w`), still
  `hide yes` as KiCad writes it (fact 1).
- A global label whose name is on no other page of the project gets an empty field (fact 4: else `[]`). The pages
  per name are counted over the whole project (`global_pages`: a board; a pair counts both boards with their
  renamed names and pair page numbers). `ISR_BLANK_LONE = False` gives KiCad's `[]` instead (one line).
- Docstring line. Nothing else: the regression below shows every written sheet equal to the old writer's apart from
  these fields.

## Tests (all in `work/`; scripts in `work/schematic/tx/`)

| Test | Result |
|---|---|
| Experiments `exp.py` (11 project / field variants of a 3-page test, `work/schematic/tx/exp/`) | facts 1-3 |
| Calibration `cal.py`: 120 global labels (6 texts, 5 shapes, 4 directions, 50 / 60 mil) on the root (field at the connection point: KiCad autoplaces it) and on a sub-sheet (field where the writer puts it) | reference ink boxes, writer vs KiCad: **0.007 mm** apart at 50 mil (all 4 directions, all shapes), 0.13 mm at 60 mil |
| 3-page test `isr_sch/` (selftest board: SIG on pages 1, 2, 3 in all 4 directions, LONE on page 2 only), drawn with the new `tools/sch.py` | PDF text `[2,3]`, `[1,3]`, `[1,2]` x 2 beside the labels, LONE without a reference; ERC: only the test's own `isolated_pin_label` (LONE) |
| Regression `regress.py`: old vs new writer on 7 decision sets (selftest, the style sample `sg/A_sch`, tw's `A_sch` / `orient_sch` (`--force`) / `C_dnp`, C's own decisions, `isr_sch`) | every `.kicad_sch` equal except the Intersheetrefs fields; every project file = the PCB's + `schematic.drawing` only (`check_pro.py`) |
| Pair `pair_test.py` (tw's S304_half + A pair decisions, written to `work/schematic/tx/pair/`, not `work/pairs/`) | project file gets the setting; A's board-to-board page shows `[2]` (the sensor page), the sensor page `[5]`; 6 labels on no other page empty |
| `tools/schcheck.py` and `tools/sch_review_html.py` | both copy `*.kicad_pro` into their scratch project (`scratch_copy`): the copy holds the setting; the review page SVGs of the 3-page test show `[2,3]` / `[1,3]` / `[1,2]` (`work/selftest/schematic/tx_r6/review/`) |
| `tools/sch.py --lib --gallery --out work/schematic/tx/gallery_final` | 12 family symbols, 0 errors, 0 warnings, gallery PDF ok |
| selftest (`tools/sch.py selftest --work tx` + schcheck) | ERC 0; parity and netlist exactly as before (the known R3 empty value, J1 `symbol: none`) |
| Style sample (`tools/sch.py A --work tx --sch-dir work/schematic/sg/A_sch`) | written as before; its one global label (BUCK_MODE) is on no other page yet: empty field |

**Picture**: `work/schematic/tx/isr_labels.png` (labels with their references on the three pages, 4 directions;
LONE without one). Before: `work/schematic/tx/exp/v10_final/crop_sub.png` (the reference drawn over the label).

## Notes for the others

- **Orchestrator / tp**: `tools/draw.py` wrote `out/<B>/<B>.kicad_pro` from scratch on every PCB build, so a PCB
  rebuild dropped the `schematic` section. Fixed in follow-up 2 below (draw.py now merges).
- **Drafters / sg**: the reference needs free room past each global label's end: about 250 mil for `[2,5]`, 70 mil
  more per extra page (DRAFTING.md "Net names"). Labels in one column (5.2) give references in one ragged column
  after them. Drafts made before this change only need a rebuild (no decision changes).
- **tc**: the lint ignores label fields, so a reference overlapping a wire / symbol / text is only seen by reviewers
  on the PNG. `intersheet_ref_at(at, angle, text, size, shape)` in `tools/sch.py` gives the anchor, angle and
  justification (and `kicad_text_w` the width) if the lint should include it.
- Under the label policy 13 b (every named net carries a global label, many on one page only) the empty field for
  names on no other page matters most; `ISR_BLANK_LONE` switches it.
- Not tested: KiCad's GUI (not opened). The setting is the project's own schematic setting, read by the same code
  that plots for kicad-cli.

## Follow-ups (coordinator, 2026-12-04): template `turn`, project settings kept on a PCB rebuild

Accepted as above (names on no other page print nothing). Both changes were tested on copies
(`work/schematic/tx/sch.py`, `draw.py`; launchers `run.py`, `run_draw.py`) and put into `tools/` in one write each,
after checking that the `tools/` file had not changed since it was copied.

### 1. `turn:` in a sheet's `templates:` entry (`tools/sch.py`)

Why: `c_dp.md` section 2: most 2-pin parts have their pads numbered the other way round on A / B / D than on C, so dp
wired them by coordinates and had every such board `omit` the `T_` ref and place its own part turned by 180 by hand.

`- {template: buck_tps62590, at: [700, 900], refs: {...}, omit: [T_TP8], turn: [T_C1, T_R1, T_R19, T_C23, T_R24, T_C6]}`

- The turned refs get `rot` + 180 at the same origin (with a `mirror` too: rot + 180 then the mirror is the same as
  turning the drawn symbol on the page).
- Every `T_C1.1` in the template's wires, labels, power, flags and nc becomes "pin 1's end on the UNTURNED part":
  `shift_pt` marks it `["__turn", "C1.1"]`, `Drawing.pt` takes it from the turned part as the point mirrored through
  the origin (2 x at - pin end). So coordinate wiring and `REF.PIN` wiring both stay where the template draws them
  and end on the other pin.
- Refused: a turned symbol that is not a symmetric 2-pin symbol (exactly two pin ends, and the turn swaps them:
  `Device:R`, `C`, `L`, `FerriteBead` pass; `family:TPS62590DRV` and the 1-pin `Connector:TestPoint` are refused);
  a `turn` ref that is not in the template; a turned ref that is also omitted; `turn` not a list.
- A turned ref may be mapped to another ref of the same symbol (D: `T_L1: FB1`; B: `T_C2: C7`; the `uses` check
  still compares the symbols).
- Fields: the template's `fields:` side and `field_at` are kept as written; otherwise the tool's default for the
  turned part, which is the same side. A first version placed them on an "unturned twin" (exactly the template's
  coordinates): on `Device:L`, whose arcs bulge to one side, the Value then sat on the turned arcs (lint
  `field_on_own_body`), so the default stays; it moves L27's texts by 0.6 mm from the template's place, R / C texts not at all (A test).
- Documented in `DRAFTING.md` "Schematic decision files": the `sheets/<id>.yaml` example and the Templates bullet.

Tests (dp's templates and C's files untouched; decisions in `work/schematic/tx/`):

| Test | Result |
|---|---|
| A: dp's three templates with `turn` (`A_turn/`: buck turn C1, R1, R19, C23, R24, C6; LDO turn L27, C2; MCU turn C8, C25, C12; only A's real omissions T_TP8, T_C7, T_TP9, T_C18; no own parts) | `sch.py` 0 errors; the Power sheet **item for item equal** to dp's omit + own proof (`cmp_sch.py`: 199 / 199 items, 0 differences); schcheck `--no-erc --no-parity`: **11 nets same pads, 0 split, 0 joined**; lint 0 problems, 0 style notes |
| D (`D_turn/`: `T_L1: FB1` turned, L8, C6, C14, C8, C25, R26 turned; FB3 for L27 stays omit + own: another symbol) | 0 errors; 195 / 195 items equal to dp's proof; 11 same, 0 split, 0 joined; lint 0 / 0 |
| B (`B_turn/`: `T_C2: C7` turned, L27, C14 turned; omit only T_C7) | 0 errors; 212 / 212 items equal to dp's proof; 11 same, 0 split, 0 joined; lint 0 / 0 |
| Pins by `REF.PIN` on turned parts (test template `templates/tx_turn.yaml` on selftest: a wire from `T_R1.1`, a PWR_FLAG on `T_R1.2`, a label on `T_R3.2`, a no-connect on `T_R3.1`; drawn with the pads the wrong way for selftest) | with `turn: [T_R1, T_R3]`: 0 errors, ERC 0, netlist 2 same, 0 split, 0 joined (lint: only the test's own label on a pin end); without `turn`: refused (no-connect on R3.1, a pad with net SIG). Picture `work/schematic/tx/turn_test_crop.png` |
| Refusals (`st_turn_bad/`, `A_turn_bad/`) | `turn: T_R9 is not a ref of template`, `turn: T_R3 is omitted`, `turn: a list of template refs`, `U4: turn: family:TPS62590DRV is not a symmetric 2-pin symbol`, `TP7: turn: Connector:TestPoint ...` |
| Regression (`regress.py`, 7 decision sets incl. C's own current sheets power / usb / root) | all 19 sheet files byte-identical to the previous `tools/sch.py`; `--lib --gallery` 0 / 0; selftest ERC 0, netlist and parity as before |

How dp's templates could be simplified (dp's call, nothing changed):
- The per-board deltas become a plain placement per board, no own parts and no page coordinates to work out:
  - **A**: buck `omit: [T_TP8]`, `turn: [T_C1, T_R1, T_R19, T_C23, T_R24, T_C6]`; LDO `omit: [T_C7, T_TP9]`,
    `turn: [T_L27, T_C2]`; MCU `omit: [T_C18]`, `turn: [T_C8, T_C25, T_C12]`.
  - **B**: LDO `refs: {T_C2: C7, ...}`, `omit: [T_C7]`, `turn: [T_L27, T_C14, T_C2]`.
  - **D**: buck `refs: {T_L1: FB1, ...}`, `omit: [T_TP7, T_TP8]`, `turn: [T_L1, T_L8, T_C6]`; LDO `omit: [T_L27,
    T_C7, T_TP9]` + own FB3 (`Device:FerriteBead` for `Device:L`), `turn: [T_C14]`; MCU `omit: [T_C18]`,
    `turn: [T_C8, T_C25, T_R26]`.
- The templates' "Boards:" header lines already list these turns; they become the literal keys.
- "Wired by COORDINATES, not REF.PIN, because other boards number their pads the other way round" is no longer
  needed: `REF.PIN` on a turned part keeps the unturned place, so the 2-pin parts on every board could be wired by
  `REF.PIN` like the optional ones (the tool then refuses a wire left behind when a part moves). Coordinate wiring
  keeps working too; nothing has to change.

### 2. A PCB rebuild keeps the project's schematic settings (`tools/draw.py`)

`write_project` (the only writer that rewrote `<B>.kicad_pro` from scratch; `kicad_photos.py` and
`write_exclusions` already merge) now writes its own keys `board`, `meta`, `net_settings` fresh as before and keeps
every other top-level key of an existing project file: `schematic` (tools/sch.py's settings), and also anything else
the schematic side or KiCad puts there (`erc`, `text_variables` ...). A file that is not valid JSON is written from
scratch with a NOTE. Docstring step 2 says so.

Test (`draw_test.py`, `--work` builds of selftest only: work/selftest/drafts/tx_old|tx_new): build, merge
tools/sch.py's `SCH_DRAWING` + an `erc` and a `text_variables` key into the build's project, build again:

| draw.py | after the rebuild |
|---|---|
| before the change | keys `board`, `meta`, `net_settings` only: `schematic`, `erc`, `text_variables` lost |
| after the change (copy, then the replaced `tools/draw.py`) | `schematic`, `erc`, `text_variables` kept; `meta`, `net_settings` as after a fresh build; `board` too except `drc_exclusions`, whose uuids change with every build (as before) |

## Follow-ups 2 (review rv1-8, rv1-9; coordinator, 2026-12-04)

Tested on copies (`work/schematic/tx/sch.py`; symbol files from `work/schematic/tx/symbols/` through the launcher
`run_sym.py`), then `tools/sch.py` and `schematic_common/symbols/XRCGB24M.yaml` replaced in one write each (both
checked unchanged since copied).

### 1. Graphics in family symbols (rv1-8), X1 drawn as a crystal

New keys in a symbol file's unit (DRAFTING.md "Symbol files", new paragraph "Graphics and symbols without a box"):

| Key | What |
|---|---|
| `graphics:` | a list drawn in the unit: `{rect: [[x0, y0], [x1, y1]]}`, `{polyline: [[x, y], ...]}`, `{circle: [x, y], r: R}`, `{arc: [start, mid, end]}`; each with `width` (mm, 0 = KiCad's default line) and `fill` (`none` default, `outline`, `background`). mm, **y up**, origin = the anchor, as in `.kicad_sym` (KiCad's own graphics copy over unchanged) |
| `body: none` | no sized rectangle (default `box`); with a box the graphics are drawn over it |
| pin `at: [x, y]`, `length` | the pin's connection end (mm, y up, 1.27 mm grid) and length (multiple of 1.27); the side still gives the direction. Without `at` the row layout places the pin (also under `body: none`: `width` + rows, as if there were a box) |

`--lib` now prints each unit's drawn body `[x0, y0, x1, y1]` (the frame for graphics inside a box). Refusals (test
symbol `symtest_bad/TX_BAD.yaml`, 12 errors): unknown body, unknown or two graphics kinds, wrong point counts, a
circle without `r`, an arc with equal points, unknown fill, negative width, a bad point, a pin `at` off the 1.27 grid,
a `length` not a multiple of 1.27. Every kind and fill drawn: `symtest_good/TX_GFX.yaml`, picture
`work/schematic/tx/gfx_test.png`. Existing symbols: `family.kicad_sym` byte-identical to before.

**XRCGB24M** (fields unchanged; the unit's `note` says where the look comes from): `body: none` and the graphics of
KiCad's `Device:Crystal_GND24` (two electrodes 0.508 mm wide, the quartz rectangle, the case as brackets above and
below), plus a case lead up to pin 2 (KiCad's draws only the lower one: its 2 / 4 share one pin). Pins 1 / 3 left /
right (passive, length 2.54), 2 top / 4 bottom (no_connect, length 1.27). **The pin ends did not move**: 1 [-5.08, 0],
3 [5.08, 0], 2 [0, 5.08], 4 [0, -5.08] mm, as the box version had them; on C's MCU sheet X1.1 [1600, 2100], X1.3
[2000, 2100], X1.2 [1800, 1900], X1.4 [1800, 2300] mil (`--pins X1`): the load-cap wires need no change, and X1's
fields stay where they were. Pictures: gallery `work/schematic/tx/x1_gallery.png`, C's MCU sheet at 150 dpi
`work/schematic/tx/c_x1_mcu.png`.

### 2. Ground style for VSS names (rv1-9)

`power_symbol_for`: a name holding `GND` or `VSS` anywhere gets the ground style: `power:GND` with the net's name, or
KiCad's own symbol for its GND family (GND, GNDA, GNDD ...). Other names as before (KiCad's `power:<net>` when it
exists, else `power:VCC` with the name). New optional `style: ground | supply` on a `power:` item overrides the name
rule (refused: another value, or together with `symbol:`). Changed picks: **VSSA** (was KiCad's `power:VSSA`, a filled
arrow), **USB0_VSSA** (was `power:VCC`), VSS; all else as before (checked over 15 names, `style_test.py`). DRAFTING.md:
the `sheets/<id>.yaml` example's power lines.

### Checks

| Check | Result |
|---|---|
| `tools/sch.py --lib --gallery` | 12 symbols, 0 errors, 0 warnings; X1 reads as a crystal (picture above) |
| selftest | ERC 0; parity / netlist as before |
| style test (`st_style/`: GND drawn `style: supply`, a SIG power symbol `style: ground`; `st_style_bad/`) | `power:VCC` named GND and `power:GND` named SIG; netlist 2 same, 0 split, 0 joined; refusals as listed |
| Regression (`regress.py`, 7 decision sets) | byte-identical except the intended symbols: VSSA x 2 on the style sample's Power sheet, VSSA x 2 on C's Power, USB0_VSSA on C's USB (only the lib_id and its angle; same places, same values) |
| C integrated (`tools/sch.py C --work tx_int` + `schcheck --no-erc --no-parity`) | C's decisions are mid-fix right now: `usb.yaml`'s `auth_mfi337` placement has no `T_C18` map yet (4 errors, the same with the old tool), so built with `--force`: **68 nets same pads, 0 split, 0 joined; lint 0 problems, 0 style notes**; missing only C18 (that fix) and the fiducials / holes. VSSA / USB0_VSSA now drawn as grounds: `work/schematic/tx/c_vssa_flags.png`, `c_usb0_vssa.png` |
