# Title blocks: the owner's name, titles that fit, fab drawings clear of the title block (2026-12-14)

The owner's request (2026-12-14): the schematic's title block (bottom right) names the author; their decision of
2026-12-13: the published name goes into the title blocks and the PDF metadata. The name has one source,
`tools/owner.py` (`OWNER`); the publish / leak checks allow it as a plain word. Part 1 (commit b689a5c) put the name
in; part 2 (the coordinator, the owner asleep, same day) fixed two older problems found on the way, in the same
title block: titles running past it, and fab-drawing notes drawn over it.

## Part 1: the name (commit b689a5c)

| File | What |
|---|---|
| `tools/sch.py` | `title_values()`: one place for a title block's values; `company` = `OWNER` unless `schematic.yaml` has a `company:` (an empty one leaves it out): every sheet (board roots and sub-sheets, the pair projects, the self-test, the symbol gallery) |
| `tools/draw.py`, `kicad_build.py`, `kicad_readback.py` | the board file (`<board>.kicad_pcb`) gets the board's schematic root title block (variants: + "Fab variant <v>"); read back (`readback.json` key `title_block`, not an item: `samecopper.py` unaffected) and compared in the board object and the saved file (a difference counts in "readback check") |
| `tools/fab.py` | the fab drawing's title block `company`; the drawing PDF's `/Author` |
| `tools/owner.py` | `pdf_author()` / `owner.py pdf-author FILE...`: `/Author` by an incremental update (kicad-cli's bytes kept as they are; `qpdf --check` clean); `tools/build_all.py` runs it after every schematic PDF |

kicad-cli writes an empty `/Author` (it does not take the company), hence the PDF step.

## Part 2: titles that fit, fab drawings clear of the title block

### 1. Every title-block line fits (the rule lives in `tools/sch.py`)

KiCad's default title block: a text line starts 1 mm inside the block and must end at its right edge 107 mm on
(kicad-cli's SVG: x 300.989 -> 407.989 on A3; my part-1 note measured to the frame line at 410 and under-counted).
`tb_text_w()` gives a line's width as kicad-cli draws it, fitted to kicad-cli's own text lengths on all 92 sheets:
the title row `2 x sum(ADV) + 0.04 n + 0.8` (2 mm bold; exact to 0.001 mm), the other lines `1.5 x sum(ADV) + 0.0254 n
+ 0.2` (to 0.5 mm). `title_block_problems()` refuses a line wider than 105.5 mm (1.5 mm kept free) and a comment past
the 4th (KiCad draws comments 1-4 only):

- `tools/sch.py`: every sheet of every board (an ERROR: nothing is written), the pair roots (a publish problem)
- `tools/draw.py`: the board file's title block (a PROBLEM line: `build_all.py` fails)
- `tools/fab.py`: the fab drawing's (dies)

The titles: the board name first and a short role; the rest in `detail:` (new `schematic.yaml` key: comment lines
after the original's, comment 3 / 4); sub-sheets keep the rule "<title>: <sheet name>":

| Board / title | Before | After (title; comment 3) |
|---|---|---|
| Compact_PN_297_REV_2 | "Board Compact_PN_297_REV_2: main board, on-board sensor" | "Compact_PN_297_REV_2: main board"; "On-board sensor" |
| Compact_Pro_PN_714_REV_D | "Board Compact_Pro_PN_714_REV_D: main board, on-board sensor" | "Compact_Pro_PN_714_REV_D: main board"; "On-board sensor" |
| Mosaic_PCB604_REV_B | "Board Mosaic_PCB604_REV_B: camera main board, sensor on J3" | "Mosaic_PCB604_REV_B: camera main board"; "Sensor on J3" |
| Nano_PCB5070_REV_8 | "Board Nano_PCB5070_REV_8: USB-C camera main board, sensor on J3" | "Nano_PCB5070_REV_8: USB-C camera main board"; "Sensor on J3" |
| S304_Nano_27FPS | "S304_Nano_27FPS: sensor board for Nano_PCB5070_REV_8, 23-land die" | "S304_Nano_27FPS: sensor board, 23-land die"; "For Nano_PCB5070_REV_8" |
| the 5 pair roots (sch.py's rule) | "Pair S + M: split variant of board X" | "Pair S + M"; comment 4 "Split variant of board X" |
| fab drawings (fab.py's rule) | "Board B redraw: S set, F" | "B: fab drawing, S set"; comment 3 "Finish: F" |
| selftest (comment 1, 108.6 mm) | one long comment | split: comment 1 + `detail:` "Also: texts, frames, field places" |

The four other sensor boards fit as they were. Nothing is dropped: every word left out of a title is now a comment
line in the same block.

### 2. Fab drawing page 1 clear of the title block (`tools/fab.py` `drawing_layout`)

Before, page 1 was plotted with kicad-cli's autoscale: it centres KiCad's own board box on the page, and that box
also holds items it does not plot (on Compact_PN_297_REV_2 its centre sat at (104, 84) mm, far from the content),
so the drawing came out small and in the lower right, the notes running over the title block. Now:

- a plot at scale 1 (KiCad does not centre then) gives the content's box (outline, dimensions, notes);
- the largest scale that fits it, 8 mm inside the frame, into the region above the title block (full width) or
  left of it (4 mm clear), whichever is larger;
- two tiny circles on a layer that is not plotted (Cmts.User), 1500 mm either side of the right point, make
  KiCad's centring put the content's centre on the region's centre;
- a plot at the chosen scale checks it: the content inside its region, and no two texts overlapping (the notes
  block, dimensions, captions; `text_overlaps`): fab.py dies otherwise;
- the "4 x R" corner caption moved under the origin caption: beside the corner it ran into the notes column on 60
  of the 108 drawings (found by the new text check).

All 108 drawings use the region above the title block; scale 2.06-4.88; the notes text is now 1.49-2.16 mm high
(Compact_PN_297_REV_2 was 0.79 mm under autoscale).

## The proof build

KiCad was not running (`Get-Process kicad*` empty). Baseline: every build's readback / DRC JSON and the schematic
checks of the build that made `output/` (03:0x, 2026-12-14), copied to `work/titleblock/before_work/`. Then into a
scratch output root, `output/` untouched (the earlier scratch tree went to the Recycle Bin first):

`PCB_OUTPUT_ROOT=<project>/work/titleblock/out python tools/build_all.py --photos --gerbcheck --jobs 6`

-> **BUILD OK: 166 steps in 9.3 min, 0 failures**.

| Check | Result |
|---|---|
| readback (incl. the title-block check) | 0 differences on all 27 builds + the self-test |
| DRC | 0 / 0 on all 27 builds; the self-test 50 / 0 (its designed errors) |
| schematics | sch 0 errors (incl. the new fit rule); ERC 0, parity 0, drawing lint 0, netlist vs nets.yaml 0 / 0 on all nine |
| pairs | publish problems 0 (incl. the fit rule), unexplained 0, ERC left 0, lint 0 on all five |
| fab, gerbcheck, boardview | all sets ok; gerbcheck ok on all 27; boardview all pins matched |
| samecopper (snapshot vs the new work files) | **IDENTICAL 28 / 28** (27 builds + the self-test; DRC markers the same types, counts, places) |
| netlists (KiCad XML: 9 boards, 10 pair files) | components, nets, libparts, libraries identical; `<design>` differs by the date, source path, title blocks |
| **title-block fit**, measured in kicad-cli's rendered SVG (each line's stroked-glyph ink vs the block's right edge; `work/titleblock/tb_fit.py`) | **92 sheets (1073 lines), 27 board files, 108 fab drawings: 0 lines past the edge**. Tightest: a sheet title 4.0 mm inside (S206_8FPS / S304_9FPS "...: Connector"), a sheet comment 4.1 mm (the pair's "mated by"), board titles 20.8 mm, fab titles 15.3 mm. Before (`output/`): **55 of 92 sheets** had a line past the edge, by up to 55.5 mm |
| **fab drawings**, rendered (page 1 at 100 dpi minus a frame-only plot of the same board = the content's ink; `work/titleblock/fab_overlap.py`) | **108 of 108: no content ink in the title block, none outside the frame, no overlapping texts** (closest: 2.3 mm above the 46 mm-high check box, about 4 mm above the block's top line). The same detector on the old autoscale layout of the same 108 boards: **88 of 108** put content into the title block (Nano_PCB5070_REV_8: 4 of 12; every other board: 12 of 12) |
| `tools/ci_checks.py` | OK |

## Every changed file (`output/` vs `work/titleblock/out`)

`work/titleblock/tb_diff.py` (each file of both trees classified; report `work/titleblock/tb_diff_report2.md`,
git-ignored): 3677 files before, 3645 after; **389 byte-identical, 286 title block, 216 fab drawing layout, 2716
run-to-run noise, 38 KiCad GUI state, 32 only in `output/`, 0 other**.

| Class | Files | What changed |
|---|---|---|
| title block | 143 `.kicad_sch` (9 boards' 41 sheets, 5 pairs' 51 + their 51 `check/proj` copies) | only the `title_block` (cut out, the files are equal): the title, the company, the comment lines |
| title block | 27 `.kicad_pcb` | a `title_block` (none before); besides it only KiCad's per-run fill vertices / UUIDs |
| title block | 14 schematic PDFs | `/Author`; changed pixels only in the title block's rows (from its left edge to the page edge: the old overflow) |
| title block | 92 review sheets (`sheet_<n>.js`), 10 pair XML netlists | the same once the title block's texts / `<title_block>` sections are cut out |
| fab drawing layout | 108 drawing PDFs, 108 fab zips | page 1 re-laid out: the same characters (pdftotext) but the title block's changed lines; the drill-map pages pixel-identical; `/Author`. In the zips every Gerber / drill / d356 member is noise |
| noise | 1284 Gerbers, 108 job files, 216 `.drl`, 117 `.d356`, 216 drill-map PDFs | the same drawing objects (another order, header dates) or copper equal as 5 um rasters; job files: the creation date. **No Gerber or drill file carries the frame or the title block**: copper, mask, silk, paste, outline and drills are unchanged |
| noise | 27 fab `.step` | float formatting (as on every export) |
| noise | 676 `.kicad_mod`, 20 `.kicad_pro`, 23 HTML pages, 24 `data.json`, 5 `fp-lib-table`, pair `erc.json` | UUIDs; the scratch root in a path; dates; the same data in another order (the site agent regenerated `output/`'s boardview pages at 05:00 with its template, so they match now) |
| KiCad GUI state | 37 `.kicad_prl`, 1 `.kicad_pro` | `output/`'s older local-settings files (2026-12-03 to 12-13) and Compact_PN_297_REV_2's KiCad-GUI project keys (kept by `write_project`); a fresh tree has neither |
| only in `output/` | 32 `*.kicad_prl.generated` | leftovers of 2026-12-12, not made by the build |

## Pixel evidence (git-ignored, `work/titleblock/evidence/`, each image before above after)

- `sheet_Nano_PCB5070_REV_8_p1.png`, `sheet_Compact_Pro_PN_714_REV_D_p5.png` (a sub-sheet: "...: Cam" cut at the
  page edge before), `sheet_S304_Nano_27FPS_p2.png`, `sheet_S304_Nano_27FPS_Nano_PCB5070_REV_8_p1.png` (a pair root)
- `board_Nano_PCB5070_REV_8_after.png`, `board_S304_Nano_27FPS_after.png` (the board files' frames)
- `fab_Compact_PN_297_REV_2_faithful_ENIG_drawing.png`, `fab_Nano_PCB5070_REV_8_jlcpcb_OSP_drawing.png`,
  `fab_S304_Nano_27FPS_faithful_ENIG_drawing.png` (whole page 1) and their `_titleblock.png` crops
- `work/titleblock/titleblock_schematic_Nano_PCB5070_REV_8.png`, `titleblock_pcb_Nano_PCB5070_REV_8.png`

`output/` itself is not rebuilt here: it gets all of this with its next full build.
