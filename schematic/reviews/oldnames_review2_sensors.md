# Old-name pass, review round 2 -- area `sensors`

Area: `pcb/S206_32FPS/`, `pcb/S206_8FPS/`, `pcb/S304_18FPS/`, `pcb/S304_9FPS/`, `pcb/S304_Nano_27FPS/`,
`pcb/sensors_common/` (their `reviews/` folders excluded: the pass did not touch them). Diff read: `0a68b21..9aff574`
(BASE .. the round-1 fixes), i.e. the net effect of the pass plus round 1.

**Verdict: OK after the fixes below.** Every change in the area was read in its line (and the file where the line
alone was unclear). The pass's board rewrites in this area are almost all right; 4 tokens were not boards (pocket
labels C / D in a zone note, and the netlist reader's label "A:" from round 1's open item), and 16 board letters /
old land-type suffixes were left untouched (mostly "B" in places where it is board B, not the bottom face). Round 1's
46 bottom-face restores in this area all hold: no remaining rewritten "B" is the bottom face. No fix touches data a
build reads (only `note` values, two `ref` values of the names records that no tool reads, Markdown text and one YAML
comment; every edited YAML file parsed and compared with HEAD: only those fields differ). No build was run, nothing
was committed.

**Counts:**

| | |
|---|---|
| files changed by the pass in the area | 191 (1,397 lines) |
| changes read | 2,597 token changes (1,117 distinct line windows; the jlcpcb / pcbway copies grouped), incl. the removed dated rename notes in the 7 README / INDEX headers |
| correct | 2,593 |
| wrong, fixed (restored to BASE) | 4 tokens in 3 lines (3 files) |
| missed, fixed (today's name) | 16 tokens in 16 lines (15 files) |
| doubtful, left | 0 (two judgement calls decided and fixed: section 3) |
| reported only | 0 |

## Plan

1. Parse `git diff --word-diff=porcelain 0a68b21..9aff574` for the area into one record per changed line
   (file, HEAD line, BASE line, token changes); check every record's line number against HEAD.
2. Render each change in a window of its line (identical windows across files, e.g. the jlcpcb / pcbway variant
   copies, grouped once with all their places); read every group; open the file when the window is unclear.
   Classify: correct board rewrite / wrong (not a board) / doubtful.
3. Independent grep of the area at HEAD for missed board letters and short / old sensor names.
4. Fix (only .md text, YAML comments and free-text values); restore BASE wording for a wrong rewrite.
5. Parse every edited YAML file against HEAD (data equal except the edited free-text fields).
6. Round-1 extra item: `pcb/S304_9FPS/netlist/{agreed,team1}/F.Cu.yaml` "(A: straight mask edge ...)".

## Progress

- [x] 1 parsed: 191 files, 1,397 changed lines, 2,597 token changes (all line numbers match HEAD)
- [x] 2 read every change (1,117 windows): 4 wrong tokens
- [x] 3 missed-name grep (letters in board contexts: possessives, "as / on / to / from / than X", "(X:", "ref: X",
      "X <number>", lists and ranges, "+ X", "board X", "X-family", `_X` suffixes; Mosaic / Compact / Nano; the old
      sensor names and land abbreviations) and read every hit: 16 missed tokens
- [x] 4 fixes applied (section 2)
- [x] 5 YAML data check: 14 YAML files edited, data equal to HEAD except the edited `note` / `ref` values (the
      `board.yaml` edit is a comment: data equal)
- [x] 6 extra item decided (section 3)

## 1. What the area's changes are

- Board-name rewrites in notes and comments: "as B / C", "B's U1", "A's J3.14", "ref: B CAM_VCC2", "(C: U1 OUT ...)",
  "D's VL036", the A / D / C / B lists of the variant notes, "A-D" -> "the camera boards" / "camera-board", "A-C" ->
  the three names, `B/decisions/...` -> `pcb/Compact_PN_297_REV_2/decisions/...`: correct.
- Sensor-board names in work / out paths (`work/sensors/n4/S206_full_nets.txt` -> `..._S206_32FPS_...`,
  `out/S304_full_27_draw` -> `out/S304_Nano_27FPS_draw`): correct by the owner's D4.
- The dated rename notes removed from the 5 board READMEs, `sensors_common/README.md` and `models/INDEX.md`, and
  "and board names" added to the layout note: as 0031fca intends.
- Kept as they should be (read, not changed): bottom-face B ("B's N spoke", "B's bare level", "on B", "F / B",
  "(B)"), printed glyphs (the C's stroke / back / top, "PCB2436's C / B / 2 / 3", "QVGA"'s A), X-ray poses A-D, via
  type A, pocket labels (B, B2, D1, E1 / F), template rails A / B / C, the gate's input B, catalog dimension letters
  (A 6.32, B 4.4; D / E / A of the flash), RGB "B85", the owner's photo paths (`aligned_sensors/S206_full/...`,
  `out_sensors/work/S206_full_...`), output folders ("Mosaic PCB604 REV B", "S304 Nano 27FPS"), the nicknames
  "half / full boards".

## 2. Fixes made

Line numbers are the same before and after (one-line edits).

| file:line | before | after | why |
|---|---|---|---|
| `pcb/S304_18FPS/decisions/zones/bcu.yaml:6` | `Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8 / E2 (R5.1's / C3.1's pockets` | `C / D / E2 (R5.1's / C3.1's pockets` | wrong: ZB01's pocket labels (A, D1, B, B2, C / D / E2, E1 / F), not boards |
| `pcb/S304_9FPS/netlist/agreed/F.Cu.yaml:13` | `left teal pour (Mosaic_PCB604_REV_B: straight mask edge at y~160` | `left teal pour (A: straight mask edge at y~160` | wrong: the reader's label, not board A (section 3) |
| `pcb/S304_9FPS/netlist/team1/F.Cu.yaml:12` | same | same | wrong: as above (the agreed file is a copy of this one) |
| `pcb/S206_32FPS/README.md:49` | `8.047 mm (B: 8.0455)` | `8.047 mm (Compact_PN_297_REV_2: 8.0455)` | missed: board B's TH1 -> TH2 8.0455 (holes.yaml says "board ...'s TH1 -> TH2 8.0455: the same shutter") |
| `pcb/S206_32FPS/decisions/nets.yaml:10` | `ref: B GND;` | `ref: Compact_PN_297_REV_2 GND;` | missed: board B's net name, as every other `ref:` in the file |
| `pcb/S206_32FPS/netlist/names_sc206.yaml:15` | `ref: B GND,` | `ref: Compact_PN_297_REV_2 GND,` | missed: as above (the names record's `ref`, no tool reads it; round 1 treated these as free text) |
| `pcb/S206_8FPS/decisions/nets.yaml:12` | `ref: B GND;` | `ref: Compact_PN_297_REV_2 GND;` | missed: as above |
| `pcb/S206_8FPS/netlist/names_sc206.yaml:14` | `ref: B GND,` | `ref: Compact_PN_297_REV_2 GND,` | missed: as above |
| `pcb/S206_8FPS/decisions/parts/top.yaml:4` | `mirrored to B where it lies left (Compact_PN_297_REV_2's U3 rot 0` | `mirrored to Compact_PN_297_REV_2 where it lies left (...` | missed: the die lies left on board B (the sister file: "LEFT of it on Compact_PN_297_REV_2 (rot 0)") |
| `pcb/S304_Nano_27FPS/decisions/variants/jlcpcb.yaml:14` | `(the user's q3a on B: only what is thinner` | `(the user's q3a on Compact_PN_297_REV_2: only what` | missed: q1a-q5a are board B's answers ("Compact_PN_297_REV_2's q3a" elsewhere) |
| `pcb/sensors_common/footprints/X2SON4_DQN_W10.3.yaml:7` | `...12.5 wide at +-12.8; B 11.8 at +-12.795;` | `...; Compact_PN_297_REV_2 11.8 at +-12.795;` | missed: board B in the list A / B / C / D of camera-board candidates |
| `pcb/S304_18FPS/README.md:144` | `U3 C's 23-wire 0.24 mm die` | `U3 Compact_Pro_PN_714_REV_D's 23-wire 0.24 mm die` | missed: board C's die model (the land type: "unchanged copy (= Compact_Pro_PN_714_REV_D's)") |
| `pcb/S304_9FPS/README.md:139` | `U5 C's 23-wire 0.24 mm die` | `U5 Compact_Pro_PN_714_REV_D's 23-wire 0.24 mm die` | missed: as above |
| `pcb/S304_Nano_27FPS/README.md:167` | `U3 C's 23-wire 0.24 mm die` | `U3 Compact_Pro_PN_714_REV_D's 23-wire 0.24 mm die` | missed: as above |
| `pcb/sensors_common/footprints/SENSOR_18P_P0.229_S206_32FPS.yaml:3` | `past the land side, as on B: zoom-level)` | `past the land side, as on Compact_PN_297_REV_2: zoom-level)` | missed: the user's model placed as on board B (same note: "as on Compact_PN_297_REV_2 (die 4.50 x 3.80 ...)") |
| `pcb/sensors_common/footprints/SENSOR_18P_P0.229_S206_32FPS.yaml:12` | `0.22923 mm (B: 9.0252 =` | `0.22923 mm (Compact_PN_297_REV_2: 9.0252 =` | missed: board B's pitch 9.0252 (the description: "at Compact_PN_297_REV_2's 9.0252 mil") |
| `pcb/sensors_common/footprints/ARRAY0804_8P_Mosaic_PCB604_REV_B.yaml:7` | `renamed _A because board Nano_PCB5070_REV_8 has` | `renamed _Mosaic_PCB604_REV_B because board ... has` | missed: the type's old suffix `_A` (ARRAY0804_8P_A -> _Mosaic -> today's name; the land-type analogue of `_S206F`) |
| `pcb/sensors_common/footprints/ARRAY0804_8P_Nano_PCB5070_REV_8.yaml:7` | `renamed _D because board Mosaic_PCB604_REV_B has` | `renamed _Nano_PCB5070_REV_8 because board ... has` | missed: as above (old suffix `_D`) |
| `pcb/S304_Nano_27FPS/decisions/board.yaml:58` | `# ... (ARRAY0804_8P_D 10.45 x 21.8 -> 10.0 x 21.55)` | `# ... (ARRAY0804_8P_Nano_PCB5070_REV_8 10.45 x 21.8 -> ...)` | missed: the old land-type name in a comment (today `ARRAY0804_8P_Nano_PCB5070_REV_8`) |

## 3. Judgement calls (decided, fixed)

1. **The round-1 extra item**, `pcb/S304_9FPS/netlist/{agreed,team1}/F.Cu.yaml` F1 note: "top-left cream (H1) ->
   left teal pour (A: straight mask edge at y~160 on continuous copper) -> bottom-left teal -> cream bottom strip
   (straight mask edge at x=130) -> ...". Not board A: the note is the team-1 reader's walk round this board's own
   outer pour on its own F.Cu photo; the parenthesis describes this board's mask edge (the next stop has the same
   form without a label); a mask edge of the sensor board has no counterpart on the camera board, and no other
   sensor-board reading compares mask edges with a camera board. No other letter labels appear in the file or in the
   other readings (the reader's brief, which may have named the spot "A", is not kept; the reader's report and crop
   names do not mention it). Restored to BASE "(A: ...)" in both copies: an "A" that is not a board may stay.
2. **`renamed _A` / `renamed _D`** in the two land-type notes: the suffixes are the land types' oldest names
   (schematic/rename/boards.yaml at BASE: "ARRAY0804_8P_A -> ARRAY0804_8P_Mosaic"), i.e. old board names in a
   land-type name, like the sensor land abbreviations the brief lists; rewritten to today's suffix, which is also
   what the files are called now.

## 4. Checked and kept (looked like board letters, are not)

- `pcb/S304_18FPS/decisions/graphics/silk_bottom.yaml:12` "as Compact_PN_297_REV_2's board text" (rewritten by the
  pass): board B, correct -- board B's silk notes record the same "letters do not line up" effect.
- `pcb/S304_Nano_27FPS/decisions/footprints/MH_PTH_42_61.yaml:8` "(mean of the two copper faces,
  Compact_PN_297_REV_2's rule)": board B's rule (its MH_PTH_40_53 / NPTH_0.75mm notes), correct.
- `pcb/S304_9FPS/decisions/parts/bottom.yaml:31` "kept Mosaic_PCB604_REV_B's type as fp3b": board A's X2SON4_DQN_EP
  land type, correct.
- `pcb/sensors_common/footprints/TP_D17.3.yaml:9` "(Compact_PN_297_REV_2: B.Cu 17.1-17.66, B.Mask ...)": board B's
  readings on its own faces, correct.
- `pcb/S304_9FPS/decisions/tracks/B.Cu/main.yaml:51` "the B link rule" / "B rule": the file's B.Cu short-link rule
  (header "Reading rule (B.Cu = the sanded component side)"), the bottom face: kept.
- `pcb/S206_32FPS/decisions/zones/bcu.yaml:7` "the dark C's inner edge": a C-shaped dark ring round a via: kept.
- `pcb/S304_18FPS/decisions/zones/bcu.yaml:6` "hole B's bottom": the pocket B of the same list: kept.
