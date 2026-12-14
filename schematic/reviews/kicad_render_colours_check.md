# KiCad render colours: applied, rebuilt, checked (2026-12-14)

The owner's decision, from the contrast ladders rendered for Compact_Pro_PN_714_REV_D and Nano_PCB5070_REV_8:
"for all green pcbs use something like b1 step 7 / for all blue use a step 5". Each board file's stack-up now carries
colours solved so that KiCad's raytraced render (`kicad-cli pcb render --use-board-stackup-colors`, KiCad's 3D view)
shows that look; the measured colours stay in the decisions and in the fab data. Method, model and how to re-solve:
docs/METHOD.md step 9, "Render colours".

## The change

| File | What |
|---|---|
| `pcb/<board>/decisions/board.yaml` (nine) | each F.Mask / B.Mask entry keeps its measured `color` and gets a `render_color`; a board-level `render_colors` {dielectric, silk} with the decision and the achieved numbers in its comment; the masks' notes say where each colour goes |
| `tools/draw.py` | `stackup_colours` (render colours where given, else the measured / default ones), `stackup_colour_map`, `set_stackup_colours`, `opaque_color`; `stackup_items(render=)`; `read_stackup` reads the colours and the build's stack-up readback compares them ("colours as board.yaml") |
| `tools/fab.py` | its fab copies get the measured colours back (`set_stackup_colours(..., stackup_colour_map(BD, mm, render=False))`): mask `#RRGGBBD4`, dielectric "FR4 natural", silk `silk_color` |
| `tools/decisions.py` | the fields `render_color` (masks only) and `render_colors` {dielectric, silk, note}; colour forms checked |
| `docs/METHOD.md` | step 9's `stackup` fields; the section "Render colours" |

## The colours (achieved = measured in the renders of the rebuilt boards)

Renders: `output/` copied as tools/site_data.py's scratch copy does, `kicad-cli pcb render --quality high
--use-board-stackup-colors --background transparent`, top / bottom `-w 1600 -h 1600`, angled `--rotate -40,0,30
--zoom 0.8 -w 1600 -h 1200` (step_render's settings), models shown. Pixel classes from difference renders of copies
of the same boards with the models hidden (mask colour black / white: the mask area; board colour black / white:
the mask over laminate = bare, the rest of the mask area = trace, i.e. the mask over copper), eroded 3 px, minus
the parts and their shadows (where the render differs from the same colours with the models hidden, dilated 4 px);
the median per class (every class is one flat colour: spread 0-1 levels). Edge: the board's lit side face in the
angled view (two board colours under opaque masks; the pieces touching the outline at the side model's face).
Targets: green bare `#11775B` (the site palette), +7 L*; blue bare = the board's measured colour per face, +5 L*.
Acceptance: bare dE2000 <= 1.5, dL* (trace - bare, CIELAB) within +-0.7 of the step.

| Board | Family, step | F.Mask / B.Mask (render) | Board material / silk | Face | Bare target | Bare achieved (dE2000) | Trace | dL* | Edge (model) |
|---|---|---|---|---|---|---|---|---|---|
| Mosaic_PCB604_REV_B | green, +7 | `#015A48BB` / `#015A48BB` | `#245D24FF` / #ADADAAFF | top | #11775B | #11775B (0.00) | #698161 | +7.01 | #245022 (#245022) |
| | | | | bottom | #11775B | #11775B (0.00) | #698161 | +7.01 | |
| Compact_PN_297_REV_2 | green, +7 | `#015A48BB` / `#015A48BB` | `#245D24FF` / #ADADAAFF | top | #11775B | #11775B (0.00) | #698161 | +7.01 | #245022 (#245022) |
| | | | | bottom | #11775B | #11775B (0.00) | #698161 | +7.01 | |
| Compact_Pro_PN_714_REV_D | green, +7 | `#015A48BB` / `#015A48BB` | `#245D24FF` / #ADADAAFF | top | #11775B | #11775B (0.00) | #698161 | +7.01 | #245022 (#245022) |
| | | | | bottom | #11775B | #11775B (0.00) | #698161 | +7.01 | |
| S206_32FPS | green, +7 | `#015A48BB` / `#015A48BB` | `#245D24FF` / #ADADAAFF | top | #11775B | #11775B (0.00) | #698161 | +7.01 | #245022 (#245022) |
| | | | | bottom | #11775B | #11775B (0.00) | #698161 | +7.01 | |
| S206_8FPS | green, +7 | `#015A48BB` / `#015A48BB` | `#245D24FF` / #ADADAAFF | top | #11775B | #11775B (0.00) | #698161 | +7.01 | #245022 (#245022) |
| | | | | bottom | #11775B | #11775B (0.00) | #698161 | +7.01 | |
| Nano_PCB5070_REV_8 | blue, +5 | `#0A3F68D4` / `#023E67D4` | `#66662AFF` / White | top | #2F5B84 | #2E5A84 (0.41) | #596286 | +5.09 | #585826 (#585826) |
| | | | | bottom | #2B5A82 | #2A5983 (0.60) | #576185 | +5.13 | |
| S304_18FPS | blue, +5 | `#09385EDE` / `#013258DE` | `#575A2AFF` / White | top | #224F79 | #214F79 (0.16) | #4B577B | +4.91 | #4C4E26 (#4C4E26) |
| | | | | bottom | #1D4972 | #1C4872 (0.40) | #485174 | +5.40 | |
| S304_9FPS | blue, +5 | `#002D5CDA` / `#09345EDA` | `#5A5D21FF` / White | top | #1D4476 | #1C4376 (0.35) | #474C78 | +5.40 | #4E5020 (#4E501F) |
| | | | | bottom | #234B78 | #224A79 (0.48) | #4A527B | +4.91 | |
| S304_Nano_27FPS | blue, +5 | `#154976DD` / `#013B68DD` | `#5D601EFF` / White | top | #316494 | #306495 (0.16) | #5A6B97 | +4.45 | #51531D (#51531D) |
| | | | | bottom | #255583 | #245584 (0.16) | #555E87 | +5.63 | |

All 18 faces pass. Model vs render: the green values reproduce fine_ladder's Compact_Pro B1 step 7 exactly on all
five boards (the bare target is the same, the flat areas render the same on every board); the blue ones were solved
per board and met the acceptance on the first solve (renders -0.02..+0.18 L* above the model). Silk: green
`#ADADAAFF` renders as the palette's `#F0F0EC` (model; the first variant renders measured `#EFEFEC`), blue White.

Decided on the owner's behalf:
- Blue: KiCad's raytracer gives BOTH faces the F.Mask's transparency and the board one body colour, so the trace -
  bare increment is the same in linear light on both faces and the darker face gets the larger L* step. The aim was
  set so that the MEAN of the two faces' steps is +5 (each face equally far from it). S304_Nano_27FPS's faces differ
  by 6.0 L* (measured #316494 / #255583): its steps +4.45 / +5.63 are the closest both can get to 5 (+-0.59 at best).
- No second solve: all faces were inside the acceptance at the first solve (no correction for the renders' small
  offset from the model).
- The board material: the fine ladder's rule (olive `#7E8757` where the step allows, else within dE2000 3 of the
  nearest-to-olive edge with the traces' natural colour): edges dark olive (`#4C4E26` .. `#585826`, blue) and dark
  green (`#245022`, green).

## The rebuild

Before: `output/` was older than the last tool commits (title blocks / fab drawings, b689a5c / 1e61480), so a
baseline was built first at eebee58 with the same command, and that `output/` (1.5 GB with the work files' JSON) was
copied before the change: `python tools/build_all.py --photos --gerbcheck --jobs 6` -> BUILD OK, 166 steps, 8.3 min,
0 failures. KiCad was not running.

After (commit 8f23807, the same command): **BUILD OK: 166 steps in 8.3 min, 0 failures**: readback 0 on all 27 builds
(faithful, jlcpcb, pcbway), DRC 0 / 0 on all 27, sch 0 errors, ERC / parity / lint 0 on all nine boards, the five
pairs clean (publish problems 0, unexplained 0, ERC left 0, lint 0), every fab set and gerbcheck ok, boardview all
pins matched (269 / 307 / 317 / 312 / 104 / 120 / 131 / 135 / 105), the self-test 50 / 0 (its designed errors).
Every draw log: "stack-up: ... colours as board.yaml" (27 builds + the self-test, whose stack-up has no render
colours: Green / FR4 natural / White as before); no READBACK line.

## The checks

Direct checks (before = the baseline copy, after = the rebuilt `output/`):

| What | Result |
|---|---|
| the 108 Gerber job files (`*-job.gbrjob`, every set and finish) | the `"Color"` entries (both masks, the dielectrics, both silks) **identical** before / after, e.g. Nano_PCB5070_REV_8: `R47G91B132` / `R43G90B130`, dielectric `R109G116B75`, silk `White` |
| the 27 fab-set STEP files | the `COLOUR_RGB` values **identical** (to 6 decimals; the files print the same colours with float noise in the 9th digit) |
| the 27 board files (faithful, `jlcpcb/`, `pcbway/`) | the stack-up colours = board.yaml's render colours on every one (the variants inherit them: same board.yaml) |

`work/ci/compare_builds.py --a-out <before>/output --a-work <before>/work --b-out output --b-work work --pairs`
(the CI agent's comparison; report git-ignored): **IDENTICAL 27 / 27 builds** in samecopper (every pad, track, via,
zone, graphic, label, footprint; fills within 0.005 mm, largest edge distance 0.073-0.084 board units; DRC the same
types, counts, places); every fab set's first finish OK (Gerbers the same drawing objects or, copper, equal as 5 um
rasters after one edge pixel; .d356 the same lines; assembly CSVs byte-identical); schematics and the pairs
byte-identical, the PDFs pdftotext-equal; the 16 DIFF entries are the known classes: 7 `.kicad_pro` (only the UUIDs
in `drc_exclusions`) and 9 boardview pages (the same data, the vias in another order).

A file-by-file comparison of the two trees (`mask_diff.py` of the mask-colour check, made stricter: in a text file
a changed number is a finding, not noise; STEP files compared entity by entity): 3677 files in each tree, none only in
one of them: **658 byte-identical, 27 colour, 2991 noise, 1 other** (below).

| Class | Files | What changed |
|---|---|---|
| colour | 27 `.kicad_pcb` | besides KiCad's per-run zone-fill vertices and UUIDs, only the stack-up's colour lines, e.g. `(color "#11775BD4")` -> `(color "#015A48BB")`, `(color "FR4 natural")` -> `(color "#245D24FF")`, `(color "White")` -> `(color "#ADADAAFF")` |
| noise | 108 `*-job.gbrjob` | only the creation date |
| noise | 1284 Gerbers (every layer, set and finish), 108 fab zips | the same drawing objects in another order / aperture numbering, header dates; copper fills equal as 5 um rasters after one edge pixel; the zips: these members |
| noise | 216 `.drl`, 117 `.d356`, 314 PDFs (drill maps, fab drawings, schematics) | dates; the same records in another order; PDF text equal |
| noise | 26 fab-set `.step` | the same entities and colours (numbers to 6 decimals), the parts in another order in the assembly (KiCad exports the footprints in the board file's order, which follows random UUIDs) |
| other | 1 `.step` (Nano_PCB5070_REV_8 faithful) | as the 26, plus 3 tolerance entities (5e-6 -> 1e-5 mm) and 2 points moved 0.07-0.6 um on one 3D model: the STEP export of one and the same board copy is repeatable (two exports: equal), and the two builds' board files list the footprints in another order (random UUIDs), so the model is processed in another order; colours identical |
| noise | 676 `.kicad_mod`, 21 `.kicad_pro`, 9 boardview pages, 92 schematic review sheets, 20 pair-check / ERC / netlist files | UUIDs; the UUIDs in `drc_exclusions`; vias in another order; export dates |

The 108 `fab_notes.txt` and the 54 assembly CSVs (BOM, position / CPL) are byte-identical.

So the fab outputs are as before: the Gerbers, drill files, IPC-D-356, job files (their colours included), fab
notes, drawings, BOM / CPL and STEP. What changed is the board files' stack-up colours (faithful and both fab
variants), as intended.

## Notes for the owner

- The KiCad projects (`.kicad_pcb`, also in the release zips) now show the render colours in KiCad's 3D view and in
  Board Setup > Physical Stackup (e.g. F.Mask `#015A48BB` at opacity 0.73 and a dark green board material on the
  green boards, a dark olive one on the blue boards). They are not the real board's colours: those are the `color` values in board.yaml, the Gerber job files
  and the fab notes. A 3D export made from the board file in KiCad (STEP / GLB / VRML) carries the render colours;
  the fab sets' STEP the measured ones.
- The site's own 3D look does not use the stack-up; its KiCad renders and GLBs come from the board files and change
  when the site data is regenerated.
