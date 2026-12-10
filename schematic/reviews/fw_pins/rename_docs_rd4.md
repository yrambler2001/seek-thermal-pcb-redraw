# Board rename, docs D1b / D1c: agent rd4 (sensor READMEs, model indexes, datasheets index, sensors_common README), 2026-12-10

## Summary

Every doc got the mapping note under its title (3 lines: blank + 2-line quote). The live prose with board letters was
small: the intro paragraph of each sensor README, plus the title and intro of the main-board model indexes. Everything
else that names a board by letter is a dated record and was left as written. No commands or paths were changed by me.
I checked every path that D1a changed in these docs against the tree, and all exist: `Mosaic/models/*.step`,
`Mosaic/models/INDEX.md`, `Mosaic/reviews/step8_3d_models.md`, `Nano/reviews/step8d_3d_models_draft_m38.md`,
`Compact/models/`, `Compact_Pro/models/` files, and the land types `ARRAY0804_8P_Mosaic` / `ARRAY0804_8P_Nano` in
`sensors_common/footprints/`. None were wrong. DRAFTING.md's commands read `Mosaic`, so "every `Mosaic` in its commands
and paths reads `<sensor board>`" is right.

Lines changed per doc (git numstat, + / -):

| Doc | + / - | What |
|---|---|---|
| `S206_full/README.md` | 5 / 2 | note; intro: `Mosaic` reads `S206_full`, "Main board Mosaic; a split of board Compact" |
| `S206_half/README.md` | 4 / 1 | note; intro: "Main board Mosaic; a split of board Compact" |
| `S304_full/README.md` | 8 / 4 | note; intro: "as the main boards Mosaic, Compact, Compact_Pro and Nano" (was "boards A-D"), `Mosaic` reads `S304_full`, "Main board Mosaic; a split of Compact_Pro" |
| `S304_full_27/README.md` | 6 / 2 | note; intro: `Mosaic` reads `S304_full_27`, "Main board **Nano**, a split of board **Compact_Pro**" |
| `S304_half/README.md` | 6 / 2 | note; intro: `Mosaic` reads `S304_half`, "Main board Mosaic; a split of board Compact_Pro" |
| `Mosaic/models/INDEX.md` | 4 / 1 | note; title "Board Mosaic" |
| `Compact/models/INDEX.md` | 5 / 2 | note; title "Board Compact"; intro "Nothing was downloaded for Compact" |
| `Compact_Pro/models/INDEX.md` | 7 / 3 | note; title "Board Compact_Pro"; intro "board Mosaic's local files", "board Compact_Pro has the same parts", "for Compact_Pro" (`parts C.txt` kept: the user's file name) |
| `Nano/models/INDEX.md` | 4 / 1 | note; title "Board Nano" |
| `sensors_common/models/INDEX.md` | 3 / 0 | note only |
| `datasheets/INDEX.md` | 3 / 0 | note only |
| `sensors_common/README.md` | 3 / 0 | note only |

Sections left as dated, with their letters kept:
- **Sensor READMEs:** every "Steps 1-2 draft", "Step 3 draft / fixes", "Step 4 results", "Step 7 results" and "Step 8
  results" section (for example "B's U3", "+ A = B", "as C", "D's rule"). The Inputs blocks and Status tables have no
  board letters. In S304_full_27's Inputs, the X-ray "pose A-D" and the layer `XRay@A` are not board ids. In all five,
  `B.Cu`, `canvas_B` and "B pour" are not board ids either.
- **Model indexes:** the tables are kept as dated records. Each row records where a model came from (with a Date column)
  or a choice or lookup made at step 8. Lines kept: Compact 11, Compact_Pro 9, Nano 8, sensors_common 7, Mosaic 0.
  Examples: "copied from A by drafter m3b", "(= A's, C's and D's file)", "(as A / C / D)", "Samsung's page gone (A)".
- **datasheets/INDEX.md:** the first table's two board-D rows (2026-11-23), the section "Board B (step 4a, agent r4p,
  2026-11-30)" and the pointer to it ("see "Board B" below"), and "Sensor boards (the user, 2026-12-01)".

Doubts:
1. **Model-index tables.** I treated them as records. If the orchestrator counts the "Parts on KiCad 10's own models"
   and "Not available" tables as a live inventory instead, about 20 cross-references could take the new names, for
   example "(as A / C / D)" and "(as C)". D1a's path changes leave mixed readings such as "board A's
   `Mosaic/models/ST_ECMF02-4CMX8.step`". The mapping note covers these.
2. **The footnote in `sensors_common/models/INDEX.md`** (line 33, "No model (as A-D): the test points, the holes ...")
   is a standalone sentence. I kept it with its step-8 table.
3. **`sensors_common/README.md` names no board.** It got the note only because the brief asks for one note per doc. It
   can be dropped.
4. **Line endings.** `Compact_Pro/models/INDEX.md` and `sensors_common/README.md` are CRLF in the working copy, like
   `Compact_Pro/README.md` and 18 review files. The other ten docs are LF. Every edit kept each file's own endings: no
   mixed files, no BOM.

## Progress

- [x] read the brief and rename_plan.md sections 0, 2.2, 4, 8
- [x] S206_full/README.md: note + intro (DRAFTING's `Mosaic` reads `S206_full`; main board Mosaic, split of Compact)
- [x] S206_half/README.md: note + intro (main board Mosaic, split of Compact)
- [x] S304_full/README.md: note + intro (the main boards named; `Mosaic` reads `S304_full`; Mosaic, split of Compact_Pro)
- [x] S304_full_27/README.md: note + intro (`Mosaic` reads `S304_full_27`; main board Nano, split of Compact_Pro)
- [x] S304_half/README.md: note + intro (`Mosaic` reads `S304_half`; Mosaic, split of Compact_Pro)
- [x] Mosaic/models/INDEX.md: note + title
- [x] Compact/models/INDEX.md: note + title + intro
- [x] Compact_Pro/models/INDEX.md: note + title + intro
- [x] Nano/models/INDEX.md: note + title
- [x] sensors_common/models/INDEX.md: note (tables = records)
- [x] datasheets/INDEX.md: note (rows and the Board B section = dated)
- [x] sensors_common/README.md: note (no board named)
- [x] check every command / path touched against the tree (D1a's paths in these docs: all exist)
- [x] residual scan (lone letters, "board X", "A-D" ranges): every remaining hit is dated, a record, or not a board id
- [x] Summary

## Where I am

Done. No commits made, and no tool runs other than a report-only scan script in the session scratchpad.
