# Board B -- redrawn from its layer photos, every element decided by the agent

Same principle, conventions, tools and agent rules as boards A, D and C: the top-level `README.md` (principle,
conventions, decision-file fields, tools, "Process checklist for every board") and `DRAFTING.md` (rules for drafter /
reader / reviewer agents; for board B every `A` in its commands and paths reads `B`). Board C (`C/README.md`) is the
closest model: same product family, same 6-layer build, same photo set layout. This file holds board B's inputs,
user decisions, measurements, results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v3-repaired b\B\` (the user's v3 set, 2026-11-30: board B = pcb1 of the photo pipeline,
layers aligned on the drill holes, the trace-repair project's fixes applied). All 11968 x 4608 px, aligned to B_1Top;
the bottom-side files are used from `bottom_flipped\` (top view). `B/inputs.yaml` lists them.

| KiCad layer | Photo |
|---|---|
| F.Cu | 6TopNoMask |
| In1.Cu | 8TopMinus1Internal (first internal layer from the top) |
| In2.Cu | 10TopMinus2Internal (second from the top) |
| In3.Cu | 11BottomMinus2Internal (second from the bottom) |
| In4.Cu | 9BottomMinus1Internal (first from the bottom) |
| B.Cu | 7BottomNoMask |
| F mask / silk | 5Top3NoSensorExtend3; also 1Top and 3Top2 (U3 on) as `F.Mask@1Top` / `F.Mask@3Top2` |
| B mask / silk | 2Bottom; also 4Bottom2 as `B.Mask@4Bottom2` |
| F.Notes / B.Notes | the user's red-note copies of 3Top2 / 4Bottom2 (2026-11-30; in the user's Downloads folder, one level above `uploads\`) |

Also: intact-board photos of pcb1 (components removed, solder on the lands; unregistered, ~4560 x 1712 px):
`uploads\aligned\pcb1\front|back_flipped` (a reading aid only, as pcb2 / pcb4 were for C / D); the trace-repair
records in `..\aligned_canon-v3-repaired b\repair\` (not inputs).

## User facts and decisions (board B)

- 2026-11-30, at the start (after board C's checkpoint C7):
  - **Order: board B now, then the schematic.** Each step's method is discussed with the user first.
  - **Parts**: no designators or values are printed on B, "but parts are very similar to the prev board" (C). **The
    user numbered most parts on the notes photos; the agents name the rest** (by C's designators where the same part
    sits in the same role, else new numbers). Values / part numbers from the notes; C's `parts C.txt` for the same
    designators where the notes give only a short value.
  - **Thickness 1.6 mm as C** (the default offered; the user did not object): board.yaml, confirmed in step 9.
  - **Steps 1-2: one research agent drafts the frame, outline and holes, a separate reviewer re-measures**; open
    points go to the user on a page with crops (the default offered; the user did not object).
  - **R25 / R2** (after the orchestrator showed both labels in a crop): the notes wrote "R25 10r" on two parts; the
    user: "lets use r2 for array". **R25 = the top 0402 between C25 and C12** (10 Ohm, where C's R25 sits); **R2 =
    the bottom 8-land 4-resistor array right of U1** (value as the note: 4 x 10 Ohm; C's R2 was a 0 Ohm array: the
    step-4 sense check looks at it).
  - **Step 3 method (the user's choices, all as recommended)**: footprints = **C's land types as candidates,
    verified on B** (B's lands measured; C's values used where they agree within ~0.5 mil, else B's own footprint);
    **unnamed parts named by role** (C's designator where the same part sits in the same role, new numbers
    otherwise; one list to confirm after the step-4 netlist); **6 small area drafters** (<= ~15 parts each, 3 at a
    time), then a reviewer per area, fixers of ~5 findings, a re-review; **whole-mil land positions** inside
    footprints if step 1 confirms the 1-mil grid on B.
  - **C's final rules apply from the start** (the user's rules from C's reviews): pour edges by clearance rules, no
    hand cuts; straight outer pour sides; plain traces as tracks (+ teardrops), not hand-drawn copper; bare test /
    programming / bond lands without paste; outline corners where the board's VISIBLE edge is (C's corner was redrawn
    at the visible corner, R 138.4, in step 9); symmetric shapes over per-layer photo quirks; questions always with
    crops (photo | drawing | cross on the spot); review pages (`tools/review_html.py B`) at checkpoints.

### The user's notes (2026-11-30, transcribed by the orchestrator; positions in the notes photos)

- Top (F.Notes): C25 100n, R25 10r, C12 100n, R26 0r, L7 CIM05U601NC, C13 100n, C22 100n, L6 CIM05U601NC (the column
  of 0402s above the U5 lands), "59453-051110ECHLF" by the 0.65-mm 5-land row + 2 tabs (= C's J2, the micro-USB),
  U5 "Spansion FL032PIF" with a pin-1 dot (8 large lands in two rows of 4), "237k" (an 0402 near the bottom-left).
- Bottom (B.Notes, as seen from the bottom): R9 100r, C11 100n, an unnamed 100n, R22 12k, U1 LP5907SNX-2.8/NOPB,
  C14 1u, "R25 10r" on the 8-land resistor array right of U1 (= **R2**, the user's word), L27 MLF1005G2R2JT000, C7 2u2, R8 100r, C26 / C24 / C19
  100n, U2 LPC4330FET100,551, C20 / C21 18PF, X1 XRCGB24M000F0L00R0, U6 MFI337S3959, R10 / R11 2k2, L1 / L4
  MPZ1608Y101BTA00, C1 4u7, C18 100n, L3 ECMF02-4CMX8, R24 237K, R19 665K, U4 TPS62590DRV, C23 22PF, L8
  MLZ2012M2R2HT000, C10 1n, C8 100n, C6 4u7, R3 10k, C9 10n, TP1-TP4 "?", an unnamed MMBT3906 (PNP transistor), and
  unnamed 22k, 1u, 2u2 (x 4), 1n (x 2), 2u2; red corner brackets / dots = pin-1 marks.

## The board (first look, 2026-11-30)

- **"PN 297, Rev 2", "30 Sept 2014"** (top silk; C is "PN 714 Rev D", 2017): an earlier design of the same camera
  module. Top silk also "MyRsky" logo, UL mark "E360046", "MRK 94V-0", a date code.
- **6 copper layers** like C: In1 / In4 mostly planes, In2 / In3 signals + pours; about **35 x 12 mm**, the same
  shape family (rounded top-left, squarer bottom-left on the top view, square right end), four large plated
  mounting holes, two smaller plated holes.
- **Left end: 9 round holes** (5 along the left edge, 4 along the bottom-left edge), plated, close to the edge
  (wire / flex terminals?): step 2 research.
- Top: the image sensor U3 (wire-bond lands along its right side, the large land under it), U5 (SPI flash, 8 large
  lands), J2 (micro-USB, 5 lands at 0.65 mm + tabs), a 5-finger land array at the right end, 0402s, test lands.
- Bottom: **U2 = LPC4330 10 x 10 BGA at 0.8 mm** (as C), U1, U4, U6, X1, L1 / L3 / L4 / L8, an MMBT3906, TP1-TP4,
  many 0402s.

## Plan (orchestrator, 2026-11-30; C's method with C's lessons applied from the start)

Each step's method is still put to the user before it starts (choices with crops); all agents Opus, ~5 items or <= ~15
parts each, reviewers (photos + drawing only) -> fixers (~5 findings) -> re-reviewers; I route, I do not re-check
single fixes; no over-polishing (1x only).

| Step | Method (as C) | C's lessons applied from the start | Checkpoint |
|---|---|---|---|
| 1-2 frame, outline, holes | r12b research + draft, rv12b independent review, the user's choices with crops | corners at the board's VISIBLE edge (C's corner redrawn in step 9); one radius for like corners | -- (on demand) |
| 3 parts | 8 area drafters (2 top, 6 bottom, <= ~15 parts), 3 at a time; reviewer per area, fixers, re-review | C's land types as candidates verified on B; whole-mil positions; bare lands without paste; the notes' labels checked against the lands; names by role | **C1** |
| 4 netlist | 4a: scale research + via survey, via drafters by area + reviewers, per-layer registration, bottom parts re-placed; 4b: 2 teams x 6 visual readers, third readers on differences, datasheet sense checks; nets.yaml with C's names | the via survey / drafting can start while step 3 is reviewed (needs only the frame); the name list of role-named parts to the user after 4b | **C2** |
| 5 routing | 5a width survey (outer / inner) -> classes; In2 + In3, F.Cu (3 areas), B.Cu (6 areas); reviews / fixes per batch | only plain constant-width traces as tracks, exact 0 / 45 / 90; small copper joins as tracks + teardrops (fitted early, as C did) | **C3** per batch |
| 6 zones | 6a pour-rule survey -> rules.yaml (one rule per layer / type); 6b planes; 6c pours in 3 batches | **copper by rules from the first draft**: outlines through via / other-net centrelines so clearances make every edge, no traced cuts / pockets; each outer side one straight line, tangent corner arcs; smooth symmetric via reliefs (`relief_round`) and square pad pockets; local rules only where a neck would break | **C4** after rules + planes and after each pour batch |
| 7 silk / mask | mask registration + 2 surveys + step-8 research in parallel; 4 drafters (top / bottom x mask / silk); reviews / fixes | fab marks ("E360046", UL, "MRK 94V-0", date code) on F.Fab, not printed; designer text "PN 297, Rev 2", "30 Sept 2014", "MyRsky" = silk | **C5** |
| 8 DRC to zero + the user's review | research first, the original's values as rules (C / D: 0.1 mm), documented exceptions; 3D models (the user's sensor / shutter models where they fit); review page `review_html.py B` | KiCad review items of C done upfront where they are rules | **C6** |
| 9 fab outputs | faithful / JLCPCB / PCBWay x ENIG / HASL SnPb / HASL lead-free / OSP; variant part files drafted in parallel; gerbcheck; the user on the review pages | C's 14 choices as the starting proposal | **C7** |

Then the schematic (PCB -> schematic, agents and checks), its method discussed first.

## Measurements and decisions so far

### Steps 1-2 draft: frame, outline, holes (agent r12b, 2026-11-30; review rv12b pending)

Report `B/reviews/step12_frame_outline_r12b.md`. Private build `--work r12b`: readback 0, DRC 0 / 0.
- **Frame: B's U2 lands sit on an EXACT 0.8 mm grid** (rms 2.85 px vs 4.40 for C's 1-mil pattern, on B.Cu and both
  bottom mask photos) -> **the user's whole-mil rule (conditional on this) does not apply on B**: measured values,
  round metric values where a pitch fits one. 320.319 px/mm, rotation -0.0774 deg; U2 ball lands d 15.4. J2 = a 0.5
  mm-class row (span 79.03); U3's bond fingers 18 at 9.03 mil (0.229 mm, C: 0.24 mm). Notes photos on their originals
  within 0.03 px.
- **Outline 1383.89 x 472.39** (35.15 x 12.00 mm), edges parallel to the axes; TL R 158.9, BL R 125.05 (measured, the
  corners differ), right corners one R 9.7; the mask pulled back ~5 from the left edge (step 7).
- **Holes**: H1-H3 plated mounting holes (ring 95.8, hole 62.7, no net; C's pattern 28.5 x 8.0 mm); L2 / L5 smaller
  plated no-net holes at C's H4 / H5 places; 7 + 1 (M1) NPTH d ~29.5 at the left end, no net (mechanical); T1 / T2 =
  C's TH1 / TH2 (shutter-coil terminals, netted) and three fiducial-like lands on both faces (C's positions): step 3.
- **Review rv12b** (`B/reviews/step12_frame_outline_review_rv12b.md`): frame, the four edges, both left corners, H1-H3
  ok; right corners and the photos' misalignment near the board ends (up to ~3.6 mil, inner layers) doubtful; the
  photos read x ~0.32 % larger than y (one uniform scale kept, as on C; step 4a measures again).
- **The user's choices (2026-11-30, choices page `out/review_B/step2_choices.html`, all as recommended)**: 1a left
  corners as measured (TL R 158.9, BL R 125.05); **2a one R 9.7 on both right corners, re-read after step 4a's
  per-layer registration**; 3a the left-end holes drawn now as mechanical holes: H4 / H5 (plated, no net) + H6-H13
  (NPTH d ~29.5, M1 = H13), positions on F.Cu (agent h2b); **4a TP3 / TP4 settled by the net in step 4** (the land
  on C's TP3 signal is TP3).

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | **done** (2026-11-30): r12b, review rv12b: U2 on an exact 0.8 mm grid, 320.319 px/mm |
| 2. Outline and holes | **done** (2026-11-30): r12b, review rv12b, the user's choices 1a-3a; 1383.89 x 472.39, H1-H3 + H4-H13 (h2b); right corners re-read after 4a |
| 3. Parts | drafted (2026-11-30): 8 area drafters (79 parts, `B/reviews/step3_*_draft_*.md`), land types merged by the orchestrator (one metric 0402 type `SMD0402_P1.0mm`, ovals, FID_D27.5, TP_D17.3); shared build 92 footprints, readback 0, DRC 17 (U3's finger gaps 4.94: step 8); 7 area reviewers r3* running, then fixers, re-review, checkpoint C1 |
| 4. Netlist | -- |
| 5. Routing | -- |
| 6. Zones | -- |
| 7. Silkscreen and mask | -- |
| 8. DRC to zero, the user's review | -- |
| 9. Gerbers and drill files | -- |

## Compaction checkpoints (board B; the user's rule from the top README)

At each checkpoint the orchestrator commits everything, makes this README current (decisions, status, open
questions, a one-line "Resume here"), updates the memory note, then stops and asks the user to run a manual
compaction (or continue without). Never with results held only in context (reviews and agent reports are saved in
`B/reviews/` first).

| # | Checkpoint |
|---|---|
| C1 | Step 3 done: parts placed, reviewed, fixed, committed (before step 4) |
| C2 | Step 4 done: vias + registration (4a) and the netlist (4b) committed |
| C3 | Step 5: after each routing batch (In2 + In3, F.Cu, B.Cu) is reviewed and committed |
| C4 | Step 6: after the rules + planes, and after each pour batch |
| C5 | Step 7 done: silkscreen and mask |
| C6 | Step 8: DRC at zero, before the user's review |
| C7 | Step 9 done: fab files (before the schematic) |

Also on demand when a session gets long, only right after a committed sub-step.

## Next steps

**Resume here (2026-11-30): board B step 3 in review.** Steps 1-2 done; step 3 drafted by 8 area drafters (reports
`B/reviews/step3_*_draft_*.md`), types merged, shared build current (`out/B`, readback 0). Reviewers r3tw / r3te /
r3bw / r3bm / r3bu / r3bn / r3bs2 (briefs in the scratchpad `briefs/B_r3_*.md`, made by `B_r3_make.py`; common part
`B_r3_common.md`) -> save each review to `B/reviews/step3_*_review_r3*.md` -> fixers (~5 findings each) -> re-review
-> checkpoint C1. Open for step 4: TP3 / TP4 by net (the user's 4a), R2's value (4 x 10R vs C's 0R), C7 2u2 (C 22u),
Q1's joined lands, the role names (R27, R28, C27, C28, C5, C17, C3 / C4 / C15 / C16, Q1, J1-J9, TP7-TP9, FID1-FID6,
TH1 / TH2) for the user to confirm, the right corners after 4a's registration.
