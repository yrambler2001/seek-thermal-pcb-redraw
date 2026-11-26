# Board C -- redrawn from its layer photos, every element decided by the agent

Same principle, conventions, tools and agent rules as boards A and D: the top-level `README.md` (principle,
conventions, decision-file fields, tools) and `DRAFTING.md` (rules for drafter / reader / reviewer agents; for board
C every `A` in its commands and paths reads `C`). This file holds board C's inputs, user decisions, measurements,
results, status and next steps.

## Inputs

Photos: `..\aligned_canon-v3-repaired c\C\` (the user's v3 set for board C, 2026-11-26: board C = pcb2 of the photo
pipeline, layers aligned on the drill holes, the trace-repair project's confirmed fixes applied). All 11904 x 4800
px, aligned to C_1Top; the bottom-side files are used from `bottom_flipped\` (top view). Copper looks light, laminate
light-grey / dark-green. `C/inputs.yaml` lists them. Board C was ground from BOTH faces (A and D only from the bottom).

| KiCad layer | Photo |
|---|---|
| F.Cu | 6TopNoMask |
| In1.Cu | 8TopMinus1Internal (first internal layer from the top) |
| In2.Cu | 10TopMinus2Internal (second from the top) |
| In3.Cu | 11BottomMinus2Internal (second from the bottom) |
| In4.Cu | 9BottomMinus1Internal (first from the bottom) |
| B.Cu | 7BottomNoMask |
| F mask / silk | 5Top3NoSensorExtend3 (U3 removed: shows the land under it); also 1Top and 3Top2 (U3 on) as `F.Mask@1Top` / `F.Mask@3Top2` |
| B mask / silk | 2Bottom; also 4Bottom2 as `B.Mask@4Bottom2` |

Provisional choice of the main mask photos; step 7 picks after its survey. Also in that folder (not used as inputs):
`repair\` (the trace-repair project's pages and records: `applied.json`, `candidates.json`; 331 repair candidates on
C's copper layers, most on In3 / In4), `feedback 26 nov 18 35.txt` (the user's comments on those repairs), `check\`,
and the other boards' folders. Board B (pcb1) is a DIFFERENT design (other routing), not a second sample of C.

Intact-board photos of pcb2 (components already removed, solder on the lands): `uploads\aligned\pcb2\front|back`
(unregistered; a reading aid only, as pcb4 was for D).

## User facts and decisions (board C)

- 2026-11-26, after the first look (dialog):
  - **Order: board C now, then board B (its photos are not ready yet), then the schematic.**
  - **Each step's method is discussed with the user first** (as for D), before steps 2-9.
  - **Footprints: every land type measured fresh on C's photos** (A's / D's footprints are not used as candidates).
  - **Part values: the user adds `parts C.txt`** in `uploads\` (like `parts A.txt` / `parts D.txt`); needed in step 3.
- Step 2 (outline and holes), user's choices 2026-11-26 after the research r2c (crops `overview_marks_F.Cu.png`,
  `p_leftend.png`, `p_bl.png`):
  - **Bottom-left corner: follow the photos' cut** (every photo ends there in a straight cut-out 10-19 mil inside a
    mirrored top-left arc; not drawn as the mirror).
  - **Measured values everywhere** (no rounding to mm or mil), as on D.
  - **r2c (the research agent) drafts** `outline.yaml` + mounting holes; **a fresh independent reviewer** re-measures;
    the orchestrator resolves differences > 0.7 mil.
  - Orchestrator (from the evidence, told to the user): origin = bounding-box top-left (A / D); edges parallel to the
    axes (photo tilts differ in sign = distortion); bottom edge from the top-side photos, re-checked after step 4a;
    H1-H5 = plated mounting holes (outer rings only, no net) as parts; H6 / H7 (netted THT holes) and the three
    fiducial-like lands in step 3.
- Open question for the user: **board C's thickness** (not readable from the layer photos; `board.yaml` has a
  provisional 1.0 mm for the build only).
- Same method as A and D otherwise: the agent works as orchestrator (drafters and independent reviewers for the
  image-heavy work), net names = A's / D's where the signal is the same (same chip pin / function), new names
  otherwise.

## The board (first look, step 1)

- **6 copper layers**: In1 and In4 mostly planes (with relief / antipad patterns), In2 and In3 signals + pours.
- **About 35 x 12 mm** (~1380 x 480 mil): an elongated board with a rounded / chamfered left end on the top view
  (right end on the bottom view), four large plated mounting holes in the corners region plus two more along the
  edges, and small non-plated / plated holes.
- Top: the image sensor **U3** (a large body; a row of ~24 fine lands at ~0.24 mm pitch along its right side and a
  large land under it, seen on F.Cu / 5Top3), U1, a 5-land row at 0.5 mm pitch near L6 (a connector?), L27, C7,
  C12, C14, C26, C27, R22, R25, ...; silk "N27WP", "PN 714", "Rev D", "17 Apr 2017", UL / "94V-0" / "3321" marks.
- Bottom: **U2 = a 10 x 10 BGA at 0.8 mm** (ball lands d ~14.7 mil), U4, U6, X1, T1, L1-L5, TP1-TP8 and many
  0402 parts.

## Measurements and decisions so far

### Step 1 results: inputs and frame (orchestrator, 2026-11-26)

- **Photo checks** (report-only, scratch scripts):
  - `bottom_flipped\` is an exact mirror of `bottom\` on all five bottom photos (mean |difference| 0.005-0.017,
    max 2 grey levels: JPEG noise).
  - The photo pipeline's alignment report (`report.json`, board C): each layer fitted on its drill holes (78-548
    hole pairs) with median residuals 0.8-2.5 px (0.1-0.3 mil), p90 2.1-4.9 px; the remaining per-layer
    misregistration is measured on the vias in step 4a (frame.yaml `layers:`, cubic fields as on A / D's v3).
- **Frame** (`decisions/frame.yaml`): U2's ball lands measured on **B.Cu** (U2 is on the bottom of C; 95 of 100
  circle fits, `C/frame_points.yaml`). **The original footprint's lands sit on a 1-mil grid**: 0, 31, 63, 94, 126,
  157, 189, 220, 252, 283 mil from the corner ball, in x and in y (0.8 mm rounded to 1 mil; spacing alternates 31 /
  32 mil). Evidence: against an exact 0.8 mm grid every row's mean residual alternates +2.5 / -2.5..-3.9 px
  (+-0.35 mil) on both B.Cu and B.Mask, while the BGA's via rows are evenly spaced; a scan of all 1-mil rounding
  phases gives this pattern best on both photos (rms 2.70 px vs 3.78 on B.Cu, 2.85 vs 3.87 on B.Mask; the next
  pattern 3.95). **Scale 8.14437 px/mil = 320.645 px/mm, rotation -0.0095 deg** (A on v3: 320.90, D: 320.34);
  affine x/y ratio 0.9970 (the photo's own anisotropy, as on A / D). B.Mask alone: 320.567 (-0.02 %).
- **Cross-check on F.Cu**: the five 0.5 mm-pitch top lands near L6 also sit on 1-mil positions (spacings 20 / 20 /
  19 / 20 mil = 0.5 mm rounded); their 79-mil span gives 8.135 px/mil (-0.11 %). **The original was designed on a
  1-mil grid** (to weigh in steps 2-5: positions and sizes may be whole mils).
- **Origin provisional**: U2's top-left ball land (top view) on the photo; step 2 moves it to the outline's top-left
  corner (A / D convention).
- Tools work unchanged for C (`view.py C ...`, `measure.py C ...`); U2's ball lands measure d 14.7 mil on B.Cu.

## Status

| Step | State |
|---|---|
| 1. Inputs and frame | **done** (2026-11-26): inputs.yaml, photo checks, frame from U2's ball lands (1-mil-rounded 0.8 mm grid), cross-check on F.Cu |
| 2. Outline and holes | method chosen (2026-11-26); research r2c done (`C/reviews/step2_research_r2c.md`); r2c drafting, then an independent reviewer |
| 3. Parts | needs `parts C.txt` from the user |
| 4. Netlist | |
| 5. Routing | |
| 6. Zones | |
| 7. Silkscreen and mask | |
| 8. DRC to zero, the user's KiCad review | |
| 9. Gerbers and drill files | |

## Next steps

**Resume here (2026-11-26): board C step 1 done** (frame from U2 on B.Cu, 1-mil grid found). Next: step 2 (outline
and holes): discuss the method with the user first (D's step-2 choices as the starting proposal: measure first,
round grid only where the evidence supports it, origin = bounding-box top-left, drafter + independent reviewer).
Step 3 waits for `parts C.txt`.
