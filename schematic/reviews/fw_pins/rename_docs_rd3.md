# Board rename, docs D1b / D1c: agent rd3 (Compact, Compact_Pro, Nano READMEs), 2026-12-10

## Summary

Done: the mapping note under each title (once) and the live prose in the new names. Edits were applied by a
byte-level script: each old text had to occur exactly once, and each doc's own line endings were kept (Compact LF,
Compact_Pro CRLF, Nano CRLF with its 2 older LF lines). The diff was read back word by word. No commits; no tools
run besides read-only checks.

| Doc | Lines changed (git numstat) | What changed |
|---|---|---|
| `Compact/README.md` | +19 / -16 (9 edits) | title; note; intro (boards Mosaic / Nano / Compact_Pro, "every `Mosaic` ... reads `Compact`", Compact_Pro the closest model); Inputs (board Compact = pcb1, pcb2 / pcb4 for Compact_Pro / Nano); headings "User facts and decisions (board Compact)", "Your review in KiCad (step 8, board Compact)", "Compaction checkpoints (board Compact; ...)"; Next steps (board Compact done; U3 model variant for Compact, placed as on Compact_Pro) |
| `Compact_Pro/README.md` | +20 / -15 (11 edits) | title; note; intro (boards Mosaic and Nano, "every `Mosaic` ... reads `Compact_Pro`"); Inputs (board Compact_Pro = pcb2, ground from both faces, Mosaic and Nano only from the bottom; Compact_Pro's copper layers; board Compact (pcb1) a different design; pcb4 for Nano); the three headings; checkpoint C7 "before board Compact"; Next steps (board Compact_Pro done; next board Compact) |
| `Nano/README.md` | +15 / -12 (12 edits) | title; note; intro (board Mosaic, "every `Mosaic` ... reads `Nano`"); Inputs (same set as board Mosaic's); the two headings (User facts / Your review in KiCad); KiCad how-to "as on Mosaic"; Status rows 4 / 8 / 9 (Mosaic's names, silk rule as Mosaic, X1 like Mosaic, teardrops fitted to Nano, method as Mosaic); Next steps (board Nano reshaped; a schematic for Mosaic and Nano together) |

**Live** in these docs: the title, intro, Inputs, the undated headings, the KiCad how-to body, the checkpoint table,
Status and Next steps. The Compact and Compact_Pro Status tables had no board letters. Their `out/compare_B*` paths
are existing folder names and were kept.

**Left as dated (letters kept):**
- `Compact`: the contents of "User facts and decisions" (the 2026-11-30 answers), "The user's notes (2026-11-30)",
  "The board (first look, 2026-11-30)", "Plan (orchestrator, 2026-11-30; C's method ...)", and every Step 1-9
  method / results / user-comments section.
- `Compact_Pro`: the contents of "User facts and decisions", "The board (first look, step 1)", every Step 1-9
  section, and the dated sections "Teardrops fitted to C's own flares", "N27WP refit", "The user's sensor and shutter
  models", the user's reviews and the user's answers.
- `Nano`: the contents of "User facts and decisions", "The board (first look, step 1)" (e.g. "6 copper layers like
  A"), every Step 1-9 section, "The user's step-8 review", and "The v3 photos and the reshape".

**Not board ids, left alone:** `B mask / silk` (side), `B.Mask@4Bottom2`, "Rev D", the photo file stems `B_1Top` /
`C_1Top` / `D_1Top`, photo folders such as `aligned_canon-v3-repaired b\B\`, `parts C.txt` / `parts D.txt`,
`C_3Top2_top copy.jpg`, "A review page" (the article), and the C1-C7 checkpoint names.

**Path check (D1a instruction lines):** I checked every backticked token with a new name in all three docs. Every
repo path exists, and the globs resolve. Nothing was wrong, so nothing was fixed. Missing at check time:
- `out/Compact*`, `out/Compact_Pro*` and `out/Nano/`: the rebuild is running; only `out/Mosaic*` exists so far.
- `out/review_Compact*/` and `out/review_Compact_Pro*/`: these are not generated yet (O8).

**Doubts:**
1. The hand-made choice pages exist only in the old folders: 11 `step*_choices.html` pages in `out/review_B/` and
   `step9_choices.html` in `out/review_C/`. D1a pointed the docs at `out/review_Compact/...` and
   `out/review_Compact_Pro/...`. Regenerating with `review_html.py` (O8) will not recreate these pages, and S11
   would delete them. Suggest copying them into the new folders at S11, or keeping the old folders.
2. I changed the undated section headings while their dated contents keep the letters. Other docs cite these
   sections only as "Your review in KiCad", so no reference breaks.
3. Stale content, not part of the rename, left as is:
   - Compact_Pro's Next steps still say "Next: board Compact ... then the schematic", which are both done.
   - Nano's Inputs still name the v2 photo set; its reshape section says the drawing moved to v3.
   - Compact's Next steps line keeps "makes a model variant later" next to the 2026-12-10 "use as is".
4. Compact_Pro Inputs: I dropped the repeated "for board C" from "(the user's v3 set for board C, 2026-11-26: board
   C = pcb2 ..." because the same sentence names the board right after.

## Progress

- [x] brief and rename_plan sections 0, 2.2, 4, 8 read
- [x] live sections chosen per doc. Live: the title, intro, Inputs, the three undated headings (User facts and
      decisions / Your review in KiCad / Compaction checkpoints), the KiCad how-to body, the checkpoint table,
      Status and Next steps. Everything under a dated heading (steps, methods, answers, first look, plan) is kept
      as written.
- [x] path check (all three docs, backticked tokens with a new name): every repo path exists and the globs resolve.
      Only out/ build folders and the out/review_<new> pages are missing (rebuild running; O8).
- [x] Compact/README.md: mapping note, live prose
- [x] Compact_Pro/README.md: mapping note, live prose
- [x] Nano/README.md: mapping note, live prose
- [x] read-back (word diff; re-scan of the live sections: only the note, side B, Rev D and an article remain) and
      Summary

## Where I am

Finished.
