# Board rename, docs D1b / D1c: agent rd2 (SCHEMATIC.md, SENSORS.md), 2026-12-10

## Summary

- **SCHEMATIC.md** (git numstat 16 + / 12 -): the mapping note under the title. Live prose now uses the new names in
  three places: the intro (board list and split relation), the "Plan and compaction stops" rows 1 / SC1 / 2 / SC2 / 3,
  and the "Resume here (2026-12-10)" line ("Compact's U3").
- **SENSORS.md** (42 + / 36 -): the mapping note under the title. New names in these live sections:
  - the intro ("the main boards Mosaic, Compact, Compact_Pro and Nano");
  - "The boards": the Main board / Split of columns;
  - "What follows from them" ("as on the four main boards");
  - "Sensor + main board = a split Compact or Compact_Pro": the heading and the three bullets;
  - "Settled at the start": three bullets;
  - "Compaction checkpoints": the intro and the S2 row;
  - "Next steps": "Compact's U3 variant" and the **Next** line.
- **Left as dated** (letters kept):
  - SCHEMATIC.md: Method research, the method answers, the SC0a answers, every phase section (0 wave 1 / 2, 1, 1b, 2,
    3) with its stop tables and the user's answers, and the "After the stage" RP / X1 / fx1-fx2 sections. The last
    two include the bead table, the label-shapes table and the die-model / U3 / spokes answer records.
  - SENSORS.md: Method choices; "The board-to-board connector" notes paragraph (notes for G1 / G2 while they were
    still open); G1 method; G1 wave 1 rules; every stop, answers, survey and results section (lines ~157-975).
- **Commands / paths**: none added. I checked the D1a changes in both docs against the tree and none are wrong:
  - `Compact_Pro/decisions/schematic/*`, `work/Compact_Pro/schematic/int2` and every `schematic/rename/*_sync*` /
    `*_ssel.yaml` map exist.
  - `work/schematic/sg/A_power_sample-2.png` correctly keeps its old name.
  - `out/Compact_Pro/...`, `out/Compact`, `out/review_sch_<new>` and the pair pages `out/review_sch_S206_full_Mosaic`
    ... do not exist yet, because the rebuild is still running. They match what the tools will write: the pair stem
    is the pair name with '+' -> '_'.
- **Doubts**:
  1. I treated the stage plan (SCHEMATIC "Plan and compaction stops") and SENSORS "Compaction checkpoints" as live
     process tables. The phase and stop records below them keep their letters.
  2. I treated SENSORS "What follows from them" and "Settled at the start" as live method text (undated headings).
  3. The user's quotes stay verbatim, introduced with "in the old letters". The fw_pins reports cite SENSORS.md "206 is
     B", and that text can still be found.
  4. Only `rename_plan.md` cites the old heading "Sensor + main board = a split B or C". That is a plan with its own
     history, so no live link breaks.
  5. SENSORS.md "Next steps" (Resume here 2026-12-03) is stale beyond the rename. Its **Next** (the schematic) is done,
     and the spokes, the die model and Compact's U3 were closed 2026-12-10 (SCHEMATIC.md). I did not update the status
     because it is outside the rename.

## Progress

- [x] read the brief and rename_plan.md sections 0, 2.2, 4, 8
- [x] SCHEMATIC.md: classify sections (live / dated)
- [x] SCHEMATIC.md: mapping note + live prose (intro, plan table rows 1 / SC1 / 2 / SC2 / 3, "Resume here")
- [x] SENSORS.md: classify sections (live / dated)
- [x] SENSORS.md: mapping note + live prose
- [x] check the D1a-changed commands / paths in both docs against the tree
- [x] Summary

## Classification

SCHEMATIC.md:
- Live: the title (no letters), the intro, "Plan and compaction stops" (the stage's process table), the Status table
  (no letters), the "Resume here (2026-12-10)" line.
- Dated (kept): "Method research", "The user's method answers", "The user's SC0a answers", every phase section (0
  wave 1 / 2, 1, 1b, 2, 3) with its stop tables and the user's answers, and the "After the stage" RP / X1 / fx1-fx2
  sections (with the label-shapes table and the die-model / U3 / spokes answer records).

SENSORS.md:
- Live: the intro, "The boards", "What follows from them" (method, undated), "Sensor + main board = a split ...",
  "Settled at the start" (method, undated), "Compaction checkpoints" (process table), Status (no letters), "Next steps".
- Dated (kept): "Method choices", "The board-to-board connector" notes paragraph (notes for G1 / G2 while they were
  still open), "G1 method", "G1 wave 1: the orchestrator's rules", and every stop / answers / results / surveys section
  from line ~157 to ~975.

Not board ids, left alone in the live parts: `B.Cu` / `F.Cu`, `SHUTTER_A / B`, "(B: the parts are on B)" (side B in
"Your review in KiCad"), refs `C1-C7` / `U1` / `L3`, "A reading ...", "A field term ...".

## Where I am

Done. Line endings kept LF (0 CR in both files). Each doc has the mapping note once. The only added lines over 120
characters are table rows and the one-line "Resume here" paragraph, which were already long.
