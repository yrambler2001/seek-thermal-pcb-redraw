# Board rename, docs D1b / D1c: agent rd1 (README.md, DRAFTING.md), 2026-12-10

## Summary

Both docs have the mapping note under their title (blockquote, the brief's wording) and their live prose in the new
names. No git, no builds, only `README.md` and `DRAFTING.md` were edited. Line ends are still LF (0 CR) and the files
are still ASCII.

| Doc | Lines changed (numstat -/+) | What |
|---|---|---|
| `README.md` | 31 / 38 | note; title, intro; Layout (3 board lines); Decision file fields (7 board attributions); Tools (netcheck example, KiCad notes, compare_html note); User facts; Status text + table row 10; checkpoint C7; Process checklist (title, intro, items 3, 4, 6); Next steps; 2 instruction fixes (below) |
| `DRAFTING.md` | 85 / 95 | note; intro ("every `Mosaic` ... reads `Nano`"); evidence rule 9; Ends rule; the width-class blocks of Nano / Compact_Pro / Compact / sensor boards (titles, "replace" sentences, Vias on / Not tracks on ...); zones quirks; silk `rot`; schematic.yaml example title; Fields / Replacement part; Pair projects (ref prefixes); Schematic style 1.1, 2.1, 2.4, 2.6, 2.7, 4.4, 4.5, 5.1, 6.5, 6.10, 6.11; Templates text + table; sheet plan 9 (title, header, "as Mosaic") |

**Instruction lines the D1a script got wrong, fixed here:**
1. README process checklist item 6 and Next steps "Rebuild a board": `draw.py B ...` / `fab.py B` / `gerbcheck.py B`
   was a placeholder (written 2026-11-25 / 11-27, before board B existed), and the script turned it into `Compact`.
   It now reads `<B>`, the placeholder that README / DRAFTING and `tools/review_html.py` already use.
2. README, section "The v3 photos and the reshape": the rebuild of the old tree `out/prev_73d4fe7` (git archive of
   tag `pre-v3-reshape`, folders `A/` `D/`) had become `Mosaic|Nano/inputs.yaml`, `Mosaic|Nano/models`,
   `draw.py Mosaic`. It now reads `A|D/...` and `draw.py A`, with the models copied in from today's `Mosaic|Nano/models`.
3. DRAFTING "Pair projects": the ref prefixes were `A_` / `D_`. They are now `Mosaic_` / `Nano_` (O1; `tools/sch.py`
   takes the role map's `prefix`), and the collision example `A_VIN` is now `Mosaic_VIN` (sch.py uses the same prefix for nets).
4. README Tools, `compare_html.py --prev out/prev_73d4fe7`: this no longer works. The tool looks for the same board
   name in both trees, and the old tree has `A/` / `D/` (rename_plan P11). I added a 2-line note; the tool is unchanged.

**Path check** (a report-only script over every backticked path / board argument in both docs, run against the
tree): every path exists except the ones a tool still has to write. Those are `out/review_Compact_Pro/` (written when
the review page is regenerated, O8), `out/Nano/fab/` (the rebuild is still running) and the pair outputs
`work|out/pairs/S304_half_Mosaic/` (sch.py stem = pair name with `+` -> `_`). They are correct as instructions.

**Sections left as dated (letters kept):**
- README: "Measurements and decisions so far", every "Step N method" / "Step N results" section (3 to 9, 8d), and
  "The v3 photos and the reshape (boards A and D, 2026-11-26)". Only instruction fix 2 above was made in them.
- DRAFTING has no dated result sections. All of it is rules, templates and tables, so all of it was treated as live.

**Kept on purpose (not board ids):** `B.Cu` / `F.Cu`, side letters (`F 2.83, B 2.74`, `{F: r, B: r}`, `B side`,
`B mask`), KiCad sheet zones `A-F` / `A-D`, `Power B3`, U2 unit letters (`U2 unit A` ..., "A Power; B System ..."),
balls `B10` / `H1` / `G4`, group ids `B3` / `B43`, `Rev B`, `D+`, `Device:C`, compare-page keys `P / C / D`, label-policy
option `**a**` / `13 b`, photo folders `aligned_canon-v3-repaired a d\A\`, `parts A.txt`, `A_1Top_top copy.jpg`,
`work/schematic/sg/A_sch/` (that folder still exists under the old name), review file names `c_dp.md` and similar, and the fake
original name `XYZ-C`.

**Doubts:**
- README "User facts and decisions" was treated as live (one line: "Board Mosaic 1.2 mm thick (board Nano: 0.8 mm
  ...)"). "Measurements and decisions so far" was treated as dated.
- Inline sources inside live rules now use the new names, e.g. "the user's review of Compact_Pro 2026-12-04", "pilot
  Compact_Pro", "board Compact's step-6a relief survey". You could argue they are dated records. I changed them so that
  a live section reads in one set of names.
- `<B>` as the placeholder could be read as board B. `<board>` would be the alternative, but I kept the existing convention.
- The Next steps "Resume here (2026-11-26)" entry is stale; the project is far past it. Per the brief it was still
  treated as live prose.
- The README Layout says `Mosaic/inputs.yaml` paths point into `..\aligned_canon-v2-repaired-preview`. That is stale
  (the inputs point at v3) but has nothing to do with the rename, so I left it.
- `schematic.yaml` example: the title is now "Board Compact_Pro: thermal camera core" (the O4 form). Its YAML comment column
  moved 2 characters.

## Progress

- [x] read the brief and rename_plan.md 0, 2.2, 4, 8
- [x] README.md: read, classify sections live / dated
- [x] README.md: mapping note, live prose
- [x] DRAFTING.md: read, classify sections live / dated
- [x] DRAFTING.md: mapping note, live prose (intro, width classes, zones, silk, schematic files, pair projects,
      style rules, template table, sheet plan)
- [x] instruction / path check of both docs against the tree
- [x] final residual scan (standalone A-D letters in live ranges: only the non-id kinds listed above), Summary

## Where I am

Done. The residual scan was run on README lines 1-372, 960-988 and 1135-end, and on all of DRAFTING.
