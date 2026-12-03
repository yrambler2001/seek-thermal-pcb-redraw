# Step 9: the five sensor boards' `decisions/fab.yaml` (writer f9s, 2026-12-03)

Agent f9s (Opus). Written: `S206_full/decisions/fab.yaml`, `S206_half/decisions/fab.yaml`, `S304_full/decisions/fab.yaml`,
`S304_half/decisions/fab.yaml`, `S304_full_27/decisions/fab.yaml` (new, LF). Nothing else changed; no git, no web; `fab.py`
not run (it needs the shared builds).

Two passes:
1. **Draft** (before the variant drafters finished): the faithful notes from the surveys, the fab-set notes from the
   probes, 34 lines marked `# TO CONFIRM after the variant drafters`.
2. **Final** (after every variant drafter and the 3D agent m9s): every marked line carries the final number from the
   drafters' reports, the comments are gone (0 left), and the step notes match m9s. The section "Final pass" below
   lists what changed.

Sources: SENSORS.md "G5 method surveys" and "G5 method: the user's answers" (1a, 2b, 3a, 4a, 5a, 6a, 7b, 8a); the surveys
`g5_method_survey_g5m206.md` / `_g5m304.md` / `_g5m27.md` (sections 1, 7, 8); `B/decisions/fab.yaml` (the model) and
`C/decisions/fab.yaml` / `D/decisions/fab.yaml`; `tools/fab.py`; README "Decision file fields"; each board's `board.yaml`,
`outline.yaml`, `vias.yaml`, `parts/*.yaml`, `graphics/fab_bottom.yaml` / `silk_bottom.yaml`. Final pass: the variant
drafters' reports `S206_full/reviews/step9_variants_v9sft.md` / `_v9sfz.md`, `S206_half/reviews/step9_variants_v9sht.md` /
`_v9shz.md`, `S304_full/reviews/step9_variants_v9pt.md` / `_v9pm.md` / `_v9pzf.md`, `S304_half/reviews/step9_variants_v9pt.md`
/ `_v9pm.md` / `_v9pzh.md`, `S304_full_27/reviews/step9_variants_v9zw.md` / `_v9ze.md` / `_v9zz.md`,
`sensors_common/reviews/step9_3d_models_m9s.md`, the orchestrator's facts, and the final part files (mask entries read).

## Check (after the final pass)

- Each file loads with `fa.load_yaml`; its top-level keys are B's (sets, marking, layers, origin, gerber, drill, assembly,
  step, finish_text, notes); every finish is in `decisions.FINISHES`; every set has its notes list with one `{finish}`.
- Every ref in `assembly.not_placed` exists in the board's `parts/*.yaml`; no duplicates; every `dnp: true` part is listed.
- `decisions.Design(<board>)` loads all five with 0 problems; no CR in any file; no `TO CONFIRM` left.
- `fab.py` / `draw.py` not run.

## Common to all five (as B, adapted)

- **sets**: faithful / pcbway (variant pcbway) / jlcpcb (variant jlcpcb, `assembly: jlcpcb`), each ENIG / HASL_SnPb / HASL_leadfree /
  OSP (the user's 1a).
- **layers**: `[F.Cu, In1.Cu, In2.Cu, B.Cu, F.Mask, B.Mask, F.SilkS, B.SilkS, F.Paste, B.Paste, Edge.Cuts]` (4 copper layers;
  never User.*; the fab marks on B.Fab stay documentation).
- **gerber / drill / finish_text**: B's values (X2 + net attributes, silk clipped at the mask, 6 decimals; Excellon mm decimal,
  oval route, PTH / NPTH apart, PDF map); drill notes per board.
- **step** (m9s): P3 the coloured local copy `Hirose_DF40C-24DP-0.4V_coloured.step` on all five (7b: black housing, gold
  tails; Hirose's terms); the dies per 8a: S304_full_27's U3 moved +6.0 / +0.7 mil and turned 1.17 deg (its wires then end
  on the neighbouring land in 3D: the user's choice), S304_full's U3 moved -2.41 mil along the row, S206_full / S206_half /
  S304_half checked and kept; the arrays' Taiyo Yuden copy (304 boards); the user's shutter on TH1; local copies in
  `sensors_common/models`, not in git.
- **notes.faithful**: FR-4, 4 layers, 1.0 mm +-0.1 mm (2b); the nominal stack (0.035 / 0.21 / 0.0175 / 0.475 / 0.0175 / 0.21 /
  0.035 mm), fab's own 4-layer 1.0 mm stack acceptable, no impedance; outer 0.5 oz plated to ~1 oz, inner 0.5 oz; **In1 / In2
  reconstructed ("supposed") from the via numbering and the X-rays, not read from the original**; the survey's section 8
  numbers; the mask colour and white silk on the component side only; the bond lands wire-bond lands, no paste (test / bare
  lands too); fab marks not in the files; IPC-D-356 test; IPC-6012 class 2; coordinates from the bottom-left corner.
- **notes.pcbway / notes.jlcpcb**: B's structure with this board's final numbers; the via class at 1.0 mm (thickness : hole
  <= 6.6: PCBWay normal on all five), via rings medium where < 5 mil (C's 9a), PTH rings medium (B's q5a), webs >= 4 (green) /
  >= 4.5 mil (blue, PCBWay), JLCPCB webs >= 0.10 mm and land openings >= 0.09 mm (13a), the merged openings (5a).

## Decisions taken here (not in the brief; for the orchestrator to keep or change)

1. **Tg 150 or higher** on the faithful / PCBWay notes as B / C, reason rewritten: no BGA here, but lead-free reflow then
   the die's attach and wire bonding heat the board. JLCPCB notes without a Tg (as B).
2. **JLCPCB vias**: "tented both sides except the N in the sensor-side window (and S304_half's 3 in the potting circle)" instead of
   B's "epoxy filled and capped (JLCPCB's 6-layer default)": that default is for 6+ layers; not re-read (no web).
3. **DNP parts in `not_placed`** (S206_full J1, S206_half R1, S304_half R1), as C's C18: KiCad's DNP flag keeps them out of
   the position file, but `fab.py`'s BOM drops only the `not_placed` refs. MW1 is not listed (not a part; KiCad keeps it out of
   the position file).
4. **S206_full's bond lands kept 0.0975 mm in both fab sets** (3a: "kept where they meet the fabs' minimum"; above JLCPCB's
   0.09 mm); only S206_half's widened to 4 mil.
5. **S304_full_27's ring flats**: the brief's "49 via layers" = 49 `dia_layers` entries = **43 outer flats (F.Cu 15, B.Cu 28;
   on 29 vias) + 6 smaller inner pads** (In2 4, In1 2: 0.391 / 0.371 mm); the faithful note says so.
6. **Copper to edge in the fab sets** quoted from the faithful minimums (no drafter brought copper nearer the edge);
   S304_half PCBWay and S304_full_27 PCBWay say ">= 0.25 mm (clipped)"; S304_full adds its pours' moved right side.
7. S206_half's mask pull-back note is in the faithful notes only (as B's board-end strip note).
8. **"The H1 / H2 mask openings are kept at the faithful size"** (the orchestrator's fact, given with S304_full_27's) read
   as the three grown plated-hole lands: S206_half H1 (both sets, d 1.750 mm), S304_full H2 (PCBWay, d 2.198 mm),
   S304_half H1 (both sets, d 1.722 mm), as the mask drafters' entries do. S304_full_27 has no H1 / H2 (its holes are
   H3-H5, NPTH, unchanged).

## Final pass: what each TO CONFIRM line became

### S206_full (PCB2433 REV3, green) -- origin [0, 646.73]; not_placed [H1, H2, H3, TH1, TH2, U3, J1]; 13 placed

| Line (set) | Draft (probe) | Final |
|---|---|---|
| tracks (both) | fan gaps nudged <= 0.15 mil; plane necks with another path | fan gaps nudged 0.05-0.23 mil; V023 - P3.14 a 4-mil track; nine pour necks 3.6-3.8 mil between same-net reliefs (documented loops); **V002 loses its F.Cu spoke at the 4-mil minimum but stays joined on B.Cu / In1** |
| mask (PCBWay) | smallest web 4.18 | every web >= 4 mil (v9sft could not reproduce the 4.18) |
| vias (JLCPCB) | TK007 ~0.3 mil off V020 / V028 | 0.25 / 0.32 mil with a **0.8-mil jog** between the vias (7.905 from both holes) |
| mask (JLCPCB) | R2.5 shrunk | R2.5's opening 0.066 -> 0.039 mm |
| step | die "placed where the photo's die is" | U3 checked and kept (<= 0.35 mil); P3 coloured copy |

### S206_half (PCB1830 REV2, green) -- origin [0, 646.20]; not_placed [H1, H2, TH1, TH2, U5, TP1, R1]; 22 placed

| Line (set) | Draft (probe) | Final |
|---|---|---|
| classes (PCBWay) | H1 land d 2.004 (proposal) | H1 land d 2.004 mm (78.9 mil, ring 10 mil), mask opening kept at d 1.750 mm |
| tracks (both) | nudges <= 0.07 mil; necks | nudges 0.05-0.11 mil; copper connections 4 mil (no exception: KiCad reports none) |
| bond lands (both) | 4 mil | 0.1016 mm (4 mil), gaps 0.131 mm |
| mask (PCBWay) | smallest 5.60 | every web >= 4 mil (none below 4.2) |
| vias (JLCPCB) | H1 d 2.004; In2 runs 0.3-0.4 mil | H1 d 2.004 mm, opening kept; In2 runs 0.36-0.46 mil off V006 / V032 |
| mask (JLCPCB) | 48 openings | shrunk per land type (0402s, U3, U4, P3's land ends, TP1, TH1 / TH2: expansion 0.054-0.059 mm; R6.2 0.037 mm) |
| step | as above | U5 checked and kept (1.6-1.8 mil, under the ~2-mil rule); P3 coloured copy |

### S304_full (PCB2436 REV 3, blue) -- origin [0, 646.42]; not_placed [H1-H3, TH1, TH2, U3, TP1-TP18]; 16 placed

| Line (set) | Draft (probe) | Final |
|---|---|---|
| classes (PCBWay) | H2 land d 2.078 (81.81) | **H2 land d 2.080 mm (81.87 mil, ring 8.03 mil)**, mask opening kept at d 2.198 mm |
| tracks (both) | six spots <= 0.32 mil; necks | four tracks nudged 0.16-0.35 mil; connections 4 mil except C6.2's S spoke root 3.2 mil (joined on three other sides) |
| copper to edge (both; added) | -- | **the three GND pours' right side moved 1.75 mil (0.044 mm) out**, 0.555 mm from the edge |
| mask (PCBWay) | webs >= 4.5; merged | smallest web 4.555 mil (P3 28, L1-L3 21, TP3 / TP7 / TP9 / TP12); R5.2 + TP1.1 one opening |
| vias (JLCPCB) | In2 ~0.4 off V030 / V021; off H1 | 0.35-0.40 mil off V030 / V021; 1.24 mil off H1 |
| mask (JLCPCB) | P3 + four TP webs; 13 openings | smallest web 4.058 mil (P3 28, TP3 / TP9 / TP12; TP7's web already 4.12); merged; **21** openings shrunk (13 + 8 from the eased capacitor-column pour) |
| step | as above | U3 moved -2.41 mil along the row; P3 coloured copy |

### S304_half (PCB1887 REV 3, blue) -- origin [0, 643.68]; not_placed [H1, H2, TH1, TH2, U5, TP1, R1]; 21 placed

| Line (set) | Draft (probe) | Final |
|---|---|---|
| classes (PCBWay) | H1 ring >= 8 mil | **H1 land d 1.909 mm (75.16 mil, ring 8.03 mil)**, mask opening kept at d 1.722 mm |
| tracks (both) | five gaps <= 0.22 mil; necks | four tracks nudged 0.03-0.25 mil; connections 4 mil (no exception) |
| mask (PCBWay) | webs >= 4.5; merged | C4.1's opening shrunk to 4.555 mil from R2.7's; merged: potting circle + L1.3 / L1.4, C4.1 + R2.6 |
| vias (JLCPCB) | H1 >= 70.9; In2 moves | **H1 land d 1.803 mm (70.97 mil, ring 0.151 mm)**, opening kept; TK014 0.75 mil off V043; TK004 1.81 mil off TH2 |
| mask (JLCPCB) | 10 openings | **12** openings shrunk (L1 / L3, P3.2, C4.1, C5.1, U4.5); merged as PCBWay |
| step | as above | U5 checked and kept (<= 1.4 mil); P3 coloured copy |

### S304_full_27 (PCB5103 REV1, blue) -- origin [0, 725.55]; not_placed [TH1, TH2, H3, H4, H5, U3]; 12 placed

| Line (set) | Draft (probe) | Final |
|---|---|---|
| set notes (both) | "P3's tab trimmed" | **P3's tabs kept** (the tool changes only the first `MP` pad): the tracks moved instead |
| classes (PCBWay) | flats grown to 4 on 30 layers | **30 via layers grown to round pads 14.0-14.05 mil (ring 4.0-4.025)** |
| tracks (PCBWay) | nudges 0.03-0.53, neighbours <= 1.87, P3 trims <= 0.95 | nudges 0.02-1.91 mil; V023 moved 0.99 mil, V058 0.12 mil; P3.7 / 9 / 12 / 16 / 19 cut back 0.51-1.11 mil; **the fan enters U3's lands with 22.5-degree chamfers**; connections 4 mil |
| vias (PCBWay) | two tracks off V011 / V016 | copper >= 7 mil from every hole; ring-flat pads >= 0.356 mm |
| bond lands (both) | 5.43 mil + tab trim ~0.45 | **5.43 mil (0.138 mm)**, gaps 0.102 mm; no tab trim |
| mask (PCBWay) | P3 webs >= 4.5 | P3's expansion 0.037 -> 0.034 mm: webs 4.37 -> 4.55 mil |
| tracks (JLCPCB) | nudges 0.03-0.53 | nudges 0.02-1.75 mil; the 22.5-degree fan chamfers; connections 4 mil |
| vias (JLCPCB) | tracks <= 1.72, P3 ends <= 0.82 | via holes >= 0.2 mm on every layer: tracks up to 1.75 mil, **V023 moved 0.85 mil**, P3.7 / 9 / 12 / 16 / 19 cut back 0.30-0.93 mil |
| mask (JLCPCB) | 37 openings | **39** openings shrunk (P3, L3, U1, U2, C4, C5); smallest web 4.37 mil (P3's, as the original) |
| step | "~8 mil right" | U3 moved +6.0 / +0.7 mil and turned 1.17 deg; its wires end on the neighbouring land in 3D (the user's choice) |

## For the orchestrator

- The five files are ready for `fab.py <board>` once the shared builds are rebuilt with KiCad closed (m9s: `out/<board>/`
  still carries Hirose's grey file and the old die placements), then `gerbcheck.py` and the review pages.
- Not in the fab notes (drafters' open items, no fab effect): S206_full V002's F spoke (a faithful `relief_spokes_cross` or a
  variant `joins` field would bring it back), S206_half's strip x 625 and C8.2's spoke tip, S304_full's right pour side 1 mil
  beyond the photo's edge (v9pzf: doubtful, kept), the global files' `via_drill` 0.15 mm entries that set no hole at 1.0 mm.
