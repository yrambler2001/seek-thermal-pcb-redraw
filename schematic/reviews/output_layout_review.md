# Review rol: out/ -> output/ (the user's layout, 2026-12-12)

Reviewer rol. Checks only: never ran draw.py / sch.py / fab.py, never wrote into out/ or output/ (kicad-cli outputs
and my own compare scripts in my scratchpad), nothing committed. Subject: tooling commit 6486c0b, the moves
(work/output_layout/ol_moves.sh), the rebuild (work/output_layout/ol_rebuild.sh, logs/ol_rebuild.out), the check
report schematic/reviews/output_layout_check.md (PASS, 3654 pairs).

## Plan
1. Comparison classes E1-E6: the class code (tools/output_layout.py check), real before / after pairs per class and
   file type, could a class pass a real change; independent checks (samecopper / own .kicad_pcb compare for two
   boards, one fab set's Gerbers rendered, STEP / boardview / JSON re-checked my own way).
2. Completeness of output/ (boards, variants, pairs, fab sets, boardviews, schematic reviews, selftest; nothing left
   only in out/; output/user/, the junction; output/answered/ links).
3. Spaces: kicad-cli drc / erc from output/ paths, lib tables / 3D paths, HTML pages' own assets.
4. Tools: hard-coded out/ paths; .gitignore.
5. Docs: sampled paths in README.md, SENSORS.md, SCHEMATIC.md.
6. Verdict.

## Where I am
- DONE: 0-5 and the verdict (end of this file). My scripts and outputs: scratchpad `rol/` (check_full.md = every pair
  with its class, pairs.tsv, gbr_geom.py, kx/ exports, step_cmp2.py, bv_cmp2.py, strict_json.py, d356.py, pdf_px.py,
  links.py, kipaths.py, docpaths.py, complete.py). Two slips of mine, no effect: twice I started the venv python on an
  empty / unterminated heredoc (one errored at once, one I stopped); nothing was run or written by them.

## Findings

### 0. The rebuild log (work/output_layout/logs/ol_rebuild.out)
At 6486c0b, 03:01-03:08. 143 "exit 0", no other exit code. 27 draw lines "DRC: 0 violations, 0 unconnected" (+ the
decided exclusions), readback 0 differences everywhere; selftest DRC 50 (its designed violations, as before). Schematic:
every board ERC "0 left", parity "0 left", netlist same pads, lint 0 problems; pairs 0 unexplained, ERC 0 left. 27
gerbcheck lines (paste outside copper 0.0), 9 boardview --check "N/N pins matched, 0 error(s)". 33 prl copies (27 builds
+ 5 pairs + selftest). Check: PASS 3654. OK.

### 1. The comparison classes (tools/output_layout.py check)
My re-run of the check (read-only, report in my scratchpad, 7 min): the same PASS, 3654 pairs, E1 38 / E2 985 / E3 1674
/ E4 411 / E6 27 / OK 519 / old 24; 0 UNEXPECTED / MISSING / NO PLACE / NEW. Per class and file type (all 3135
EXPECTED listed): E1 = review data.json 14 + index.html 14 + pair fp-lib-table 10; E2 = drill 216, gbrjob 108, Edge
gm1 108, paste 60, sheet_N.js 92, fab_notes 48 (camera boards only: their old fab sets were from 2026-12-11), pair
erc.json 5, netlists 10, PDFs 338; E3 = Gerbers 840, d356 117, .kicad_mod 680, .kicad_pro 22, pair_check.json 5,
boardview html 9, one .kicad_pcb (selftest); E4 = copper Gerbers 276, .kicad_pcb 27, zips 108; E6 = all 27 STEP.
Byte-equal (OK): every .kicad_sch (143), .brd (9), BOM / CPL .csv (54), sensor fab_notes, .kicad_dru, lib tables,
the 3dmodels copies, the 33 .kicad_prl copies.

The class code, and what each could hide in principle (then what the real files show):
- **E1 paths** (`Paths.rewrite`: old out/ path text -> its new place by the same `legacy()` map, then equality; the pair
  fp-lib-table resolved to absolute .pretty folders): sound. Raw diffs opened: review data.json / index.html differ
  only in `"schematic": "out/Compact/Compact.kicad_sch"` -> `"output/camera/Compact PN 297/.../Compact.kicad_sch"`;
  pair fp-lib-table only in the two `uri`s (`${KIPRJMOD}/../../Mosaic/Mosaic.pretty` -> `.../../camera/Mosaic
  PCB604/Mosaic PCB604 REV B/Mosaic.pretty`); check/proj fp-lib-table the absolute uris; netlist .xml `<source>` +
  `<date>`.
- **E2 dates**: `DATETIME` = date AND time (narrow); Gerber / drill: only lines matching `TF.CreationDate`, `Created
  by KiCad`, `DRILL file KiCad`, `"CreationDate"` dropped (comment / attribute lines). Raw diffs opened (drill, gbrjob,
  gm1, gtp, sheet_N.js, erc.json, fab_notes): exactly 1-2 date lines each. Broader than needed, not hiding anything
  here: fab_notes masks any `(YYYY-MM-DD)` and the PDF compare masks every `YYYY-MM-DD` in the text; and **a PDF is
  compared by its TEXT only (pdftotext), never its drawing**. Independent: pdftoppm 100 dpi, every page old vs new:
  Compact faithful ENIG drawing (3 pages): page 1 differs in 16 px = one 13 x 15 px box, the date digit "11" ->
  "12" (crop seen), pages 2-3 pixel-identical; S304_9FPS jlcpcb OSP PTH drill map, Nano schematic (5 pages), the
  S206_8FPS + Mosaic pair schematic (11 pages): pixel-identical.
- **E3 order**:
  - .kicad_pcb: top-level items as a multiset with UUIDs masked (teardrop zone priorities masked): sound for order;
    masking every UUID would also hide a footprint re-linked to another symbol (`(path ...)`) - covered by the
    kicad-cli parity run in 3 (only the known unconnected-(..) class).
  - Gerbers (`rename_check.gerber_canon`): objects as a multiset WITH their polarity block number and aperture
    definition; returns None (-> not E3) on anything it does not model: sound (clear / dark order is kept by block).
  - d356 / .brd / CSV: line multiset (d356 without `P  JOB`): sound. Mine without dropping anything: all 117 d356
    pairs equal as line multisets, no line differs (not even JOB).
  - .kicad_mod / .kicad_sch / .kicad_sym: UUID-masked text equality (no reordering at all): sound.
  - JSON / .kicad_pro: `canon` sorts EVERY list (also number lists such as coordinates or track widths) and masks
    UUIDs in every string: in principle it could pass a swapped number pair. Mine (number lists kept in order, UUIDs
    masked only in the DRC exclusion keys): all 22 .kicad_pro the same; raw diff = the exclusion keys' item UUIDs
    (`track_dangling|122243850|103718360|<uuid>`), new each build. pair_check.json: 15 / 15 findings, the only
    difference is the run's set order inside the "what" texts (`U2.K4, U3.7 | U2.F5` -> `U2.F5 | U2.K4, U3.7`).
  - **boardview .html: equality of the SORTED CHARACTERS of the whole file - too weak in principle** (a net swapped
    between two pins, digits permuted in a coordinate would pass). Mine (the embedded `const D` parsed, pads with
    their part ref and net NAME, vias with net name, parts, loops as multisets; the page text outside D exactly):
    all 9 EQUAL; parts, nets and pads even in the same order, only the via list is in another order.
- **E4 fill**: .kicad_pcb zones paired by their text without the filled_polygon blocks (1:1 only, else UNEXPECTED),
  then the fills' XOR after a 2.5 um erosion must leave less than one 5 um pixel; copper Gerbers: rename_check's 5 um
  raster XOR after a 1-px erosion. Sound for its purpose (a real fill change is thicker than 5 um). Independent:
  - one fab set rendered by me as exact vector geometry (gerbonara primitives -> shapely, polarity applied in file
    order; not the check's raster): Compact faithful ENIG, all 13 Gerbers + 2 drill files: every layer the same area
    to 1e-4 mm2; XOR B.Cu 0.000015, F.Cu 0.000011, In3.Cu 0.000008 mm2, all other layers 0; nothing survives a 2.5 um
    erosion (= no difference 5 um thick anywhere); drill hits 145 + 8 equal.
  - the .kicad_pcb files themselves (my own way, instead of samecopper, see below): kicad-cli 10 exported from the
    OLD out/ file and the NEW output/ file (no refill) 17 layers (6 / 4 copper, masks, pastes, silks, Edge.Cuts, Fab,
    Courtyard) + `export pos` + `export ipcd356`, for Compact (faithful, an E4 board), S304_Nano_27FPS (faithful, the
    board with the old fill tie) and Mosaic pcbway (a variant): every layer the same area, copper XOR <= 0.000029 mm2
    with nothing left after a 2.5 um erosion, every other layer XOR 0; positions (pos.csv) and IPC-D-356 netlists
    equal as sorted lines.
  - samecopper (work readbacks): the old out/ build's own readback is gone (work/<B>/readback.json is the new one), so
    I used the pre-rename-2 baselines work/<B>/drafts/sr0_before (01:26, from which out/ was rebuilt by sr1 with
    rename 2's samecopper IDENTICAL 15 / 15): Mosaic IDENTICAL (fills within 0.005 mm), Compact_Pro and Compact_Pro
    jlcpcb IDENTICAL, Compact jlcpcb IDENTICAL; S206_32FPS geometry identical, "1 difference" = the footprints'
    sheet-file names S206_full_* -> S206_32FPS_* (rename 2, intended). Compact faithful vs its sr0_before differs (4
    teardrop zones only after, fills, exclusions "not excluded" before): that BASELINE is incomplete (it lacks the
    teardrops and the exclusions the old out/Compact has), not a difference old out/ -> new; the kicad-cli exports
    above show old out/Compact = new exactly.
- **E6 STEP: "sizes within 1 %" - far too weak in principle** (a missing small part's model is < 1 % of a 5.8 MB
  file). Mine on all 27 STEP pairs: entity counts per type equal, the numeric multisets of all CARTESIAN_POINTs
  (16k-40k each) and DIRECTIONs equal (the raw lines differ only by the writer's wrap spaces), the named component
  occurrences (28-81 each) and PRODUCT names equal: **27 / 27 EQUAL in content** (only entity numbering, the
  order-dependent `=>[0:1:1:N]` labels and occurrence ids differ).
- zips: every member compared by the same rules (the class = the worst member's): sound.
- Verdict on the classes: E1, E2, E3 (Gerber, d356, kicad_mod/sch, kicad_pcb), E4 are sound; three tests are weaker
  than their names (E3 boardview = sorted characters, E3 JSON = every list sorted, E6 STEP = size) and PDFs are
  compared by text only. None of them hid anything here: my stricter / independent checks above find no real change
  in any of those files. **C1 (optional, one-off tool)**: if output_layout.py check is ever reused, replace the
  boardview / STEP / JSON tests by structural ones (bv_cmp / step content / ordered number lists) - my scripts:
  scratchpad rol/bv_cmp2.py, step_cmp2.py, strict_json.py.

### 2. Completeness
- My place-by-place check through tools/paths.py (555 places: per board the .kicad_pro / pcb / sch / dru / prl and
  .pretty; jlcpcb + pcbway builds; fab/<set>/ for 3 sets x 4 finish folders ("<set> <finish>") + zips + STEP +
  drawing PDF; boardview .brd / .d356 / html; schematic review index + PDF; 5 pair projects + check/pair_check.json +
  review + PDF; selftest; the 8 answered and 11 user items): **0 missing**, exactly 4 finish folders per set.
- output/ holds: camera/<model>/<model REV>/ for the four camera boards and sensor/<name>/ for the five sensor boards,
  each with the faithful project + jlcpcb/ + pcbway/ + fab/{faithful,jlcpcb,pcbway}/ + boardview/ + "schematic
  review"/; pairs/ with the five "<S> + <M>" folders (each with "schematic review"/ and check/proj); selftest/;
  answered/ (8); user/ (10 draw folders + the junction). "pcb review"/ and compare/ do not exist: they are made on
  request only, and the old out/ had none either (no review_<B> and no compare in out/ at the rebuild).
- out/ now holds exactly the 43 generated folders of `output_layout.py moves`'s Recycle Bin list (27 builds + pairs + 14
  review_sch_* + selftest); no answered page, no user file is left in it. The check found 0 MISSING /
  0 NO PLACE (every generated file of out/ has its counterpart; only the 24 spare *.kicad_prl.generated not carried).
- output/user/: the 10 draw folders (file counts 20-33 each, with their .history/.git where they had one) and
  "aligned canon-v3-repaired b" = still a JUNCTION (`dir`: `<JUNCTION> ... [C:\Users\yrambler2001\Downloads\uploads\
  aligned_canon-v3-repaired b]`, reparse tag Mount Point), target listing A B C D boards.json ... OK.
- **F1 (to the orchestrator / the user, not a defect of the move)**: the two user zips listed in output_layout.yaml
  (`S304_full_draw.zip`, `C2.zip`) are in neither out/ nor output/user/: the Windows Recycle Bin holds both, deleted
  from `...\pcb_faithful\out` on 2026-12-12 02:11 (after 54e4b1d at 02:05, whose note still says "S304_full_draw.zip
  ... stay", and before the tooling commit 03:00; ol1 already found them gone). If the user deleted them, nothing to
  do; else restore them from the Recycle Bin into output/user/ (the yaml already names the place). The same Recycle Bin
  also holds out/compare, compare_B*, prev_*, selftest-t (02:22) - not part of this move.
- output/answered/: 8 folders; 25 HTML pages (review Compact 11, review Compact Pro 1, review schematic 2, review
  sensors 11; rp / spokes / x1 review and sc3 questions hold only PNGs). My own link check (every href / src,
  URL-unquoted, resolved from the page's folder): **633 resolve, 17 broken**:
  - 10 = 5 targets x 2 pages: s1b_choices.html and s3c_choices.html -> `../review_S206_full/index.html`,
    `../review_S206_half/...`, `../review_S304_full/...`, `../review_S304_half/...`, `../review_S304_full_27/...` (the
    old generated PCB review pages, in the Recycle Bin since 02:04; the "5 known").
  - 7 in review Compact (step6_c4a, step7, step8 x2, step8_u3, step9, step9_fab): `index.html` (the old Compact PCB
    review page that shared out/review_B|Compact) and `../compare_B_c4a|c4b|c5/index.html` (old compare pages, Recycle
    Bin 02:22). Broken already before this move (S11 / 54e4b1d fixed only the image links), not caused by it. Not in
    the orchestrator's "5 known"; harmless (old pages that no longer exist), listed so the count is complete.
  - every image link (the bulk: ../../../work/<B>/views/...) resolves, incl. the 78 re-pointed to the renamed sensor
    work folders.

### 3. Spaces: open-ability (kicad-cli 10.0 from the output/ paths; outputs in my scratchpad; nothing written into
output/, checked with find -newer)
- `pcb drc --severity-all --schematic-parity` on `output/camera/Compact Pro PN 714/Compact Pro PN 714 REV D/
  Compact_Pro.kicad_pcb`: 3 violations, all "(excluded)" (1 via_dangling, 2 isolated_copper = the decided
  exclusions), 0 unconnected; parity 36, all `net_conflict` "Pad missing net given by schematic (unconnected-(..))" =
  schcheck's known class; NO library / footprint-not-found item (the schematic and its sym-lib-table were read from
  the folder with spaces).
- `pcb drc` on the variant `.../Compact Pro PN 714 REV D/jlcpcb/Compact_Pro.kicad_pcb`: 3 (excluded), 0 unconnected;
  on `output/sensor/S304 Nano 27FPS/pcbway/S304_Nano_27FPS.kicad_pcb`: 3 (excluded), 0 unconnected.
- `sch erc` on `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/Mosaic.kicad_sch`: 8 pin_to_pin (= schcheck's "8
  items, 8 accepted"); on the pair `output/pairs/S304 Nano 27FPS + Nano/S304_Nano_27FPS_Nano.kicad_sch` (fp-lib-table
  `${KIPRJMOD}/../../camera/Nano PCB5070/Nano PCB5070 REV 8/Nano.pretty`): 11 (= "11 on the boards' own accepted
  lists"); no lib_symbol_issues.
- My resolver over all 48 KiCad projects under output/ (27 builds, 5 pairs, their 5 check/proj copies, selftest, the
  user's 10 draw copies): 77 fp- / sym-lib-table entries (`${KIPRJMOD}/<B>.pretty`, `${KIPRJMOD}/family.kicad_sym`,
  the pairs' `${KIPRJMOD}/../../camera/Mosaic PCB604/Mosaic PCB604 REV B/Mosaic.pretty`, check/proj absolute paths)
  and 412 distinct 3D model paths (`${KIPRJMOD}/3dmodels/...`, `${KICAD10_3DMODEL_DIR}/...`): 0 unresolved.
- Generated pages: the schematic review index.html loads `sheet_N.js` by bare file name from its own folder; the
  boardview HTML is self-contained (no href / src); same-folder names need no %20. Rendered for real in headless
  Chrome from file:// URLs with %20 (the app's browser pane shows local files only as a data: snapshot, useless here):
  `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/schematic review/index.html` draws its root sheet;
  `output/pairs/S304 Nano 27FPS + Nano/schematic review/index.html` (spaces and '+') draws sheet 1 of 9;
  `.../Nano PCB5070 REV 8/boardview/Nano_boardview.html` draws the board (54 parts, 312 pads, 70 nets, 153 vias);
  `output/answered/review Compact/step8_choices.html` and `review sensors/s2_choices.html` show their photo crops
  (../../../work/... links). The answered pages link only into work/ (and the 17 dead old pages), so no %20 occurs.
- Comments kept in the browser: the pages' localStorage keys are board + "shared" (not the folder), so the user's
  stored comments carry over to the new folders (file:// pages share one storage in Chrome).

### 4. Tools
- grep of tools/*.py, *.html for `out/`, `"out"`, `'out'`, `../out`: no path use outside paths.py besides
  output_layout.py (OLD = "out", the deliberate legacy map) and comments: board_rename.py:32 (docstring), :738 (a docs
  regex `\b(?:out|work)[/\\]<board>` for the camera rename - now matches nothing in the docs; cr1's business for step
  2), rename_check.py V3 (`out/prev_73d4fe7`, a record), :779 (comment), sch_review_html.py:231 (a JS comment in the page
  template "shared for out/review_sch_<B>", kept on purpose by ol1 so index.html stayed comparable; **D1**: now
  harmless to update at the next page build). Every `out` variable in draw / review_html / compare_html /
  kicad_photos / schcheck comes from paths.* (draw.py:343-347, compare_html.py:160, kicad_photos.py:152).
- .gitignore: `output/` (with its comment) and `out/` (ignored until the Recycle Bin). OK.
- (aside, not this change) a stray git-ignored `tools/S304_full_27/views/m9s/die_photo_render_photo_tmp.png` from
  2026-12-03.

### 5. Docs (README, SENSORS, SCHEMATIC + DRAFTING and the board READMEs)
Every backticked `output/...` path, my checker: 148 resolve, 76 placeholders (`<board folder>`, `<B>`, `NAME`, globs),
30 do not exist, all of them `.../pcb review/[index.html]` (README 339, Compact x9, Compact_Pro x7, the five sensor
READMEs x2) and `output/compare/index.html|data.json` (README 329 / 336): pages made on request at those places, none
built now - correct as places. The note at the top of each doc defines `<board folder>`; the kept `out/` tokens are
the old trees (`out/prev_*`, `out/compare_B_*`, FIRMWARE.md's `out/A*`). Samples read: README 11-17, 90-104, 277-301;
SCHEMATIC 155, 206-211, 339-347, 398 (`output/answered/sc3 questions/S206_half_X1_parts.png` exists), 447-473;
SENSORS 69-910 (the `output/answered/review sensors/*.html` pages all exist). OK.

### Minor (no action needed for the Recycle Bin)
- compare_pcb ignores the .kicad_pcb header line `(kicad_pcb (version ...) (generator ...)` (items start at one tab):
  harmless (format version), noted for completeness.
- The camera-rename tool's docs regex (board_rename.py:738 `\b(?:out|work)[/\\]<board>`) no longer meets output/
  paths in the docs; the docs now name boards by their folder names ("Mosaic PCB604 ..."), which step 2 keeps:
  for cr1 to confirm when planning step 2, not a defect here.
- kicad_import.py's default draw copy is `output/user/<B> draw` with the CURRENT board name ("S206 32FPS draw"); the
  user's existing copies keep the old sensor names ("S206 full draw"), as they did under out/ since rename 2 (use
  `--src`). Unchanged behaviour.
- 37 doc lines now pass 120 columns (ol1 listed them); cosmetic.
- Working tree at the end of my review: besides this file, `M tools/rename_check.py`, `?? tools/camera_rename.py`,
  `?? schematic/rename/camera.yaml`, `?? schematic/reviews/rename3_tooling_cr1.md` = cr1's parallel work (not mine,
  not touched); `A schematic/reviews/output_layout_check.md` staged by the orchestrator.

## Verdict: OK with fixes (the fixes are optional / not blocking)
- The layout is complete and in the decided places (555 / 555), the user's files and the junction are in
  output/user/, the answered pages work (633 links resolve; the 17 dead ones point at old pages that are gone -
  10 = the "5 known" targets on two pages, 7 in review Compact broken since S11, not by this move), the projects open
  from the paths with spaces (kicad-cli DRC / parity / ERC as in the logs, 0 unresolved libraries / models in 48
  projects), the pages render from their new folders, tools use paths.py only, .gitignore has output/, the docs'
  real paths exist.
- The check's PASS is right. Its E1 / E2 / E3 (Gerber, d356, kicad files) / E4 classes are sound; three of its
  tests are weaker than their names (boardview html = sorted characters, JSON = every list sorted, STEP = size within
  1 %) and PDFs are compared by text only - but my independent checks show NO real change in any of those files
  (9 / 9 boardviews structurally equal, 27 / 27 STEP equal in content, 22 / 22 .kicad_pro and 5 / 5 pair_check.json
  equal under a stricter compare, 20 rendered PDF pages pixel-identical but for the fab date), and the boards
  themselves (kicad-cli exports of old vs new .kicad_pcb for 3 boards, one fab set rendered as geometry, samecopper
  on the clean baselines) are identical up to sub-5 um fill noise.
- Fixes, none blocking:
  - **F1** the two user zips `S304_full_draw.zip`, `C2.zip`: in the Windows Recycle Bin since 02:11 (from out/); if
    the user did not mean to delete them, restore them into output/user/. Ask the user.
  - **D1** sch_review_html.py:231 page comment still says `out/review_sch_<B>`: update at the next page build.
  - **C1** only if output_layout.py check is reused: structural tests for boardview / STEP / JSON.
- **out/ can go to the Recycle Bin** (the 43 folders of `output_layout.py moves`, then out/ itself): nothing in it is
  needed (0 MISSING, only the 24 spare *.kicad_prl.generated not carried), it holds no junction or link (checked), and
  nothing was written into it after the check. F1 is independent of it (the zips are no longer in out/).
