# The owner's name in the title blocks and the PDFs' Author (2026-12-14)

The owner's request (2026-12-14): the schematic's title block (bottom right) names the author; their decision of
2026-12-13: the published name goes into the title blocks and the PDF metadata. The name has one source,
`tools/owner.py` (`OWNER`); the publish / leak checks allow it as a plain word.

## The change

| File | What |
|---|---|
| `tools/sch.py` | `title_values()`: one place for a title block's values; `company` = `OWNER` unless `schematic.yaml` has a `company:` (an empty one leaves it out). Every sheet sch.py writes gets it: board roots and sub-sheets, the five pair projects (their root and the boards' sheets in them), the self-test's sheets, the symbol gallery |
| `tools/draw.py` | `title_block_plan()`: the board file (`<board>.kicad_pcb`) gets the board's schematic root title block (title, date, rev, company, "Redrawn from photos, 2026", "Original: ..."), a variant's build one more comment "Fab variant <v> (decisions/variants/<v>.yaml)". The readback check compares it in the board object and in the saved file (after kicad-cli's save): a difference counts in "readback check: N differences" |
| `tools/kicad_build.py` | sets it (pcbnew `TITLE_BLOCK`) |
| `tools/kicad_readback.py` | reads it back into `readback.json` as a key of its own (`title_block`; not an item, so `samecopper.py` is unaffected) |
| `tools/fab.py` | the fab copy's title block (the fab drawing's frame) gets `company`; the drawing PDF gets `/Author` |
| `tools/owner.py` | `pdf_author()` + `owner.py pdf-author FILE...`: sets a PDF's `/Author` by an incremental update: kicad-cli's bytes stay as they are, a new information dictionary, a classic cross-reference section and a trailer are appended (checked: `qpdf --check` clean, `pdfinfo` reads the Author, pypdf reads it in strict mode, the original file is a byte prefix of the new one) |
| `tools/build_all.py` | a `/Author` step after every schematic PDF (`pdfa:<board>`, `ppdfa:<pair>`) |
| `docs/DRAFTING.md`, `README.md` | the `company:` default; the board file and PDFs carry the name |

Values: the PCB's date and rev are the schematic's (`2026-12-04`, rev 1), not the build day: a rebuild is the same.
kicad-cli writes an empty `/Author` in its schematic PDFs (it does not take the company), so the PDF step is
needed. The fab drawing PDF is merged by pypdf already; it gets `/Author` there.

## The proof build

KiCad was not running (`Get-Process kicad*` empty). Baseline: every build's `work/<board>[/variants/<v>]/` readback
and DRC JSON and the schematic checks copied to `work/titleblock/before_work/` (they match `output/`: the same
03:0x build of 2026-12-14). Then, into a scratch output root (`output/` untouched, another agent reads it):

`PCB_OUTPUT_ROOT=<project>/work/titleblock/out python tools/build_all.py --photos --gerbcheck --jobs 6 --logs work/titleblock/logs`

(the options of the build that made `output/`, commit 5b3bc8b) -> **BUILD OK: 166 steps in 7.9 min, 0 failures**
(152 steps as before + 14 `/Author` steps).

| Check | Result |
|---|---|
| readback (incl. the new title-block check, board object + saved file) | 0 differences on all 27 builds + the self-test |
| DRC | 0 / 0 on all 27 builds; the self-test 50 / 0 (its designed errors) |
| schematics | sch 0 errors; ERC 0, parity 0, drawing lint 0, netlist vs nets.yaml 0 split / 0 joined on all nine boards |
| pairs | publish problems 0, unexplained 0, ERC left 0, lint 0 on all five |
| fab, gerbcheck, boardview | every set ok; gerbcheck ok on all 27; boardview all pins matched (269 / 307 / 317 / 312 / 104 / 120 / 131 / 135 / 105) |
| samecopper (snapshot vs the new work files) | **IDENTICAL 28 / 28** (27 builds + the self-test; largest number difference 0; DRC markers the same types, counts, places) |
| netlists (KiCad XML: 9 boards, 10 pair files) | components, nets, libparts, libraries identical; the `<design>` section differs by the date, the source path (the scratch root) and `<company>` only |
| `tools/ci_checks.py` | OK (yaml, python, links, photos, leaks, names) |

## Every changed file (`output/` vs `work/titleblock/out`)

`work/titleblock/tb_diff.py` (each file of both trees classified; report `work/titleblock/tb_diff_report.md`,
git-ignored): 3677 files before, 3645 after; **389 byte-identical, 502 title block, 2707 run-to-run noise, 9 page
template, 38 KiCad GUI state, 32 only in `output/`, 0 other**.

| Class | Files | What changed |
|---|---|---|
| title block | 143 `.kicad_sch` (the 9 boards' 41 sheets, the 5 pairs' 51 sheets + their 51 `check/proj` copies) | one line each: `(company "yrambler2001")` added to the `title_block`; nothing else |
| title block | 27 `.kicad_pcb` | a `title_block` (none before): title, date, rev, company, comments (variants: + "Fab variant ..."); besides it only KiCad's per-run fill vertices / UUIDs (samecopper: identical) |
| title block | 14 schematic PDFs (9 + 5) | `/Author` `''` -> the name; the page content: the same characters but the name (pdftotext); the changed pixels (40 dpi) only in the company line of every page's title block (A3: x 0.716-0.754, y 0.893-0.904 of the page; A4: x 0.598-0.652, y 0.849-0.864) |
| title block | 108 fab drawing PDFs | `/Author` (none before) -> the name; page 1 (the frame) changed only in the company line (A4 box above); the drill-map pages unchanged |
| title block | 108 fab zips | their drawing PDF as above; every Gerber / drill / d356 member noise |
| title block | 92 schematic review sheets (`sheet_<n>.js`: 41 + 51) | the name drawn once more (KiCad's hidden text + its stroked text, bold) where an empty company was; every other drawing line the same |
| title block | 10 KiCad XML netlists (pairs) | only `<company/>` -> `<company>yrambler2001</company>` and the date |
| noise | 1284 Gerbers (all layers, every finish), 108 job files | the same drawing objects (another order / aperture numbering, header dates) or, copper, equal as 5 um rasters after one edge pixel; job files: the creation date. **No Gerber carries the frame**: fab.py exports them without `--include-border-title`, so the title block appears in no Gerber |
| noise | 216 drill-map PDFs, 216 `.drl`, 117 `.d356` | dates; the same records in another order; the drill maps have no page frame (text equal) |
| noise | 27 fab `.step` | the float formatting of some numbers (as on every export) |
| noise | 676 `.kicad_mod`, 20 `.kicad_pro` | UUIDs only (the drc_exclusions' per-build UUIDs) |
| noise | 14 review `index.html`, 24 `data.json`, 5 `fp-lib-table`, 5 pair `erc.json` | the scratch output root in a path; dates |
| page template | 9 boardview pages | the same board data; the page template differs: `tools/boardview_page.html` was changed by the site agent's commit f564ab5 (rotate / flip), not by this change |
| KiCad GUI state | 37 `.kicad_prl`, 1 `.kicad_pro` | KiCad's local settings: `output/`'s `.kicad_prl` are older files (2026-12-03 to 12-13, kept from earlier sessions, not rewritten by the 03:0x build); Compact_PN_297_REV_2's project file holds KiCad-GUI keys (boards, pcbnew last paths, ...) that draw.py's `write_project` keeps; a fresh tree has neither |
| only in `output/` | 32 `*.kicad_prl.generated` | leftovers of 2026-12-12 in `output/`, not made by the build |

So: copper, mask, silk, paste, outline, drills, nets and every check are unchanged; the title blocks (schematics,
boards, fab drawings) and the PDFs' Author carry the name.

Rendered title blocks (kicad-cli export, cropped; `work/titleblock/render_tb.py`, git-ignored):
`work/titleblock/titleblock_schematic_Nano_PCB5070_REV_8.png` (the root sheet) and
`work/titleblock/titleblock_pcb_Nano_PCB5070_REV_8.png` (the board's page frame); the sheet as SVG in
`work/titleblock/svg/`.

`output/` itself is not rebuilt here: it gets the name with its next full build.

## Found on the way (not changed: for the owner)

1. **Long titles run past the title block's right border** (already so in `output/`; `work/titleblock/title_width.py`
   measures KiCad's own text lengths): 50 of the 92 schematic sheets, by up to 54 mm (the pair roots "Pair ... split
   variant of board ...", +37 to +54 mm; sub-sheets "<board title>: <sheet>", the Nano / S304_Nano_27FPS ones +12 to
   +30 mm). The board files now show the root titles too: Nano_PCB5070_REV_8 +10.6 mm, S304_Nano_27FPS +12.2 mm,
   Compact_Pro_PN_714_REV_D +1.9 mm (Mosaic -0.6, Compact -4.8 and the other sensor boards fit). The title field
   holds about 56 characters after "Title: ". A fix is shorter `title:` texts in `schematic.yaml` / the pair maps
   (the title block lines only change).
2. **The fab drawing's notes overlap its title block** on some boards (e.g. Compact_PN_297_REV_2: the "FROM THE
   FILES" lines run over the comment / sheet / file lines; already so in `output/`); the company line now sits in
   that overlap too. A fix is fab.py's notes placement (or a larger drawing sheet).
