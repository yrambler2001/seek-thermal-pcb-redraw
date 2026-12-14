# The measured solder-mask colours: applied, rebuilt, checked (2026-12-14)

The owner's answer 1 (docs/SITE.md section 17): every board's solder mask in its measured colour, so that KiCad's 3D
view, the renders, the STEP and GLB exports match the photos; the Gerbers stay as they are. Measurement: docs/SITE.md
section 19 (the over-laminate median of the rectified F.Mask / B.Mask photo; S206_8FPS uses its F value on both faces:
its B.Mask photo has residue).

## The change

| File | What |
|---|---|
| `pcb/<board>/decisions/board.yaml` (nine) | the stack-up's F.Mask / B.Mask `color` from KiCad's named Blue / Green to the measured `"#RRGGBB"`, each with a note (the old value kept in it) |
| `tools/draw.py` | `mask_color()`: a `#RRGGBB` mask colour is written as KiCad's custom stack-up colour `#RRGGBBD4` (D4 = 212 / 255 = 0.83, the opacity of KiCad's named mask colours); a name or `#RRGGBBAA` passes unchanged |
| `docs/METHOD.md` | step 9 (`stackup`): the hex form and where the colour shows |

| Board | F.Mask | B.Mask | was |
|---|---|---|---|
| Mosaic_PCB604_REV_B | #1E7D68 | #1C7D66 | Green |
| Compact_PN_297_REV_2 | #11775B | #10725B | Green |
| Compact_Pro_PN_714_REV_D | #378171 | #246B56 | Green |
| Nano_PCB5070_REV_8 | #2F5B84 | #2B5A82 | Blue |
| S206_32FPS | #27946C | #218866 | Green |
| S206_8FPS | #2F936E | #2F936E | Green |
| S304_18FPS | #224F79 | #1D4972 | Blue |
| S304_9FPS | #1D4476 | #234B78 | Blue |
| S304_Nano_27FPS | #316494 | #255583 | Blue |

## The rebuild

Before: `output/` (1.4 GB) and every build's `work/<board>[/variants/<v>]/*.json` (readback, DRC) copied to
`work/site/mask_before/` (at commit fb1a1c2). KiCad was not running (`Get-Process kicad*` empty). Then, on Windows into
the real `output/`: `python tools/build_all.py --photos --gerbcheck --jobs 6` -> **BUILD OK: 152 steps in 8.7 min, 0
failures**: readback 0 on all 27 builds, DRC 0 / 0 on all 27, sch 0 errors, ERC / parity / lint 0 on all nine boards,
the five pairs clean (publish problems 0, unexplained 0, ERC left 0, lint 0), all fab sets and gerbcheck ok, boardview
all pins matched (269 / 307 / 317 / 312 / 104 / 120 / 131 / 135 / 105), the self-test 50 / 0 (its designed errors).

## The checks

`work/ci/compare_builds.py --a-out work/site/mask_before/output --a-work work/site/mask_before/work --b-out output
--b-work work --pairs` (the CI agent's comparison; report `work/site/mask_compare_builds.md`, git-ignored):

| What | Result |
|---|---|
| samecopper (copper, drawings, fills, DRC markers) | **IDENTICAL 27 / 27 builds** (every pad, track, via, zone, graphic, label, footprint; fills within 0.005 mm, largest edge distance 0.073-0.084 board units; DRC the same types, counts, places); the self-test (faithful and its variant `t`) IDENTICAL too |
| Gerbers (every set's first finish, compare_builds) | the same drawing objects (another order / aperture numbering) or, copper, equal as 5 um rasters after one edge pixel (kicad-cli's fill): OK |
| assembly CSVs | byte-identical |
| schematics, symbol libraries, lib tables (nine boards, five pairs) | byte-identical |
| schematic PDFs (9 + 5) | pdftotext-equal |
| boardview `.brd` / `.d356` | byte-identical / the same records in another order |
| DIFF entries (43) | 27 Gerber job files: the mask `Color` (below); 7 `.kicad_pro`: only the via / track UUIDs inside `drc_exclusions` (new UUIDs per build, the known class); 9 boardview pages: the same data, the vias in another order (the known class) |

`work/site/mask_diff.py` (every file of the two trees, classified; report `work/site/mask_diff_report.md`):

3677 files in each tree, none only in one of them: **659 byte-identical, 243 colour, 27 colour + float formatting,
2748 run-to-run noise, 0 other**.

| Class | Files | What changed |
|---|---|---|
| colour | 27 `.kicad_pcb` | besides KiCad's per-run zone-fill vertices (samecopper: identical within 0.005 mm) and UUIDs, only the two stack-up lines, e.g. `(color "Green")` -> `(color "#11775BD4")` / `(color "#10725BD4")` |
| colour | 108 `*-job.gbrjob` | the two solder-mask `"Color"` entries (`"Green"` -> `"R17G119B91"` ...) and the creation date |
| colour | 108 fab zips | their job file as above; every Gerber member the same drawing objects (or copper equal as 5 um rasters), drill / d356 / drill-map PDFs dates or order only |
| colour + noise | 27 `.step` (fab sets) | the board's `COLOUR_RGB` values (28-56 entities) and, as on every STEP export, the float formatting of some other numbers; the same entities otherwise |
| noise | 1236 Gerbers (In1-In4, outer copper, mask, silk, paste, edge; every finish) | the same drawing objects in another order / aperture numbering, header dates; copper fills equal as 5 um rasters after one edge pixel |
| noise | 216 `.drl`, 117 `.d356`, 314 PDFs (drill maps, fab drawings) | dates; the same records in another order; PDF text equal |
| noise | 676 `.kicad_mod` (the boards' footprint libraries) | only UUIDs |
| noise | 21 `.kicad_pro` | only the UUIDs inside `drc_exclusions` |
| noise | 92 schematic review sheets (`sheet_<n>.js`), 10 KiCad XML netlists, 9 pair-check / ERC JSON (in `pairs/*/check/`, never published) | export dates; the pair checks' same findings in another order |
| noise | 9 boardview pages | the same data, the vias in another order |

So nothing changed but the colour: no copper, mask, silk, paste, edge or drill change, no schematic change.

## Notes for the owner

- The Gerber job files (`*-job.gbrjob`) now give the mask colour as KiCad writes a custom colour, `"R47G91B132"`
  (no alpha), instead of `"Blue"` / `"Green"`. A fab reads the colour from the order form; the fab notes (from each
  board's `decisions/fab.yaml`) still say "blue" / "green LPI" (unchanged): for ordering, blue / green stays the
  instruction.
- The STEP exports (fab sets) carry the new board colour; KiCad's own 3D view and `kicad-cli pcb render` show it (the
  site's renders and GLBs are regenerated from this build).
