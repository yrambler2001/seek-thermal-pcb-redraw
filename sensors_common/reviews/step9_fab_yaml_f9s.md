# Step 9: the five sensor boards' `decisions/fab.yaml` (writer f9s, 2026-12-03)

Agent f9s (Opus). Written: `S206_full/decisions/fab.yaml`, `S206_half/decisions/fab.yaml`, `S304_full/decisions/fab.yaml`,
`S304_half/decisions/fab.yaml`, `S304_full_27/decisions/fab.yaml` (new, LF). Nothing else changed; no git, no web; `fab.py`
not run (it needs the shared builds).

Sources: SENSORS.md "G5 method surveys" and "G5 method: the user's answers" (1a, 2b, 3a, 4a, 5a, 6a, 7b, 8a); the surveys
`g5_method_survey_g5m206.md` / `_g5m304.md` / `_g5m27.md` (sections 1, 7, 8 and the probe numbers in 4 / 5); `B/decisions/fab.yaml`
(the model) and `C/decisions/fab.yaml` / `D/decisions/fab.yaml`; `tools/fab.py`; README "Decision file fields"; each board's
`board.yaml`, `outline.yaml`, `vias.yaml`, `parts/*.yaml`, `graphics/fab_bottom.yaml` / `silk_bottom.yaml`; the probe variant files
as they stood (read only).

## Check

- Each file loads with `fa.load_yaml`; its top-level keys are B's (sets, marking, layers, origin, gerber, drill, assembly,
  step, finish_text, notes); every finish is in `decisions.FINISHES`; every set has its notes list with one `{finish}`.
- Every ref in `assembly.not_placed` exists in the board's `parts/*.yaml`; no duplicates; every `dnp: true` part is listed.
- `decisions.Design(<board>)` loads all five with 0 problems after the new files.
- `fab.py` / `draw.py` not run.

## Common to all five (as B, adapted)

- **sets**: faithful / pcbway (variant pcbway) / jlcpcb (variant jlcpcb, `assembly: jlcpcb`), each ENIG / HASL_SnPb / HASL_leadfree /
  OSP (the user's 1a).
- **layers**: `[F.Cu, In1.Cu, In2.Cu, B.Cu, F.Mask, B.Mask, F.SilkS, B.SilkS, F.Paste, B.Paste, Edge.Cuts]` (4 copper layers;
  never User.*; the fab marks on B.Fab stay documentation).
- **gerber / drill / finish_text**: B's values (X2 + net attributes, silk clipped at the mask, 6 decimals; Excellon mm decimal,
  oval route, PTH / NPTH apart, PDF map); drill notes per board.
- **step**: the user's die model placed where the photo's die is (8a), P3 a coloured local copy of Hirose's DF40C-24DP (7b,
  Hirose's terms), the arrays' Taiyo Yuden copy (304 boards), the user's shutter on TH1; local copies in `sensors_common/models`,
  not in git.
- **notes.faithful**: FR-4, 4 layers, 1.0 mm +-0.1 mm (2b); the nominal stack (0.035 / 0.21 / 0.0175 / 0.475 / 0.0175 / 0.21 /
  0.035 mm), fab's own 4-layer 1.0 mm stack acceptable, no impedance; outer 0.5 oz plated to ~1 oz, inner 0.5 oz; **In1 / In2
  reconstructed ("supposed") from the via numbering and the X-rays, not read from the original**; the survey's section 8
  numbers; the mask colour and white silk on the component side only; the bond lands wire-bond lands, no paste (test / bare
  lands too); fab marks not in the files; IPC-D-356 test; IPC-6012 class 2; coordinates from the bottom-left corner.
- **notes.pcbway / notes.jlcpcb**: B's structure with this board's numbers; the via class at 1.0 mm (thickness : hole <= 6.6:
  PCBWay normal on all five), via rings medium where < 5 mil (C's 9a), PTH rings medium (B's q5a), webs >= 4 (green) / >= 4.5 mil
  (blue, PCBWay), JLCPCB webs >= 0.10 mm and land openings >= 0.09 mm (13a), the merged openings (5a).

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
6. **Copper to edge in the fab sets** quoted from the faithful minimums (no pour edit is expected to come nearer the edge);
   S304_half PCBWay and S304_full_27 PCBWay say ">= 0.25 mm (clipped)" as the probes found.
7. S206_half's mask pull-back note is in the faithful notes only (as B's board-end strip note).

## Per board: key values and the TO CONFIRM items

Each `# TO CONFIRM after the variant drafters` comment sits at the end of the note line it covers.

### S206_full (PCB2433 REV3, green)

- origin **[0, 646.73]**; marking "PCB2433 REV3", rev "3"; fab marks UL / JK1 / triangle / 94V-0 / 0820.
- not_placed **[H1, H2, H3, TH1, TH2, U3, J1]** (J1 dnp); 13 placed (P3, U2, R2, R3, R5, C1-C7, C9).
- drill: only plated holes (60 vias, H1-H3 with H2 oval, TH1 / TH2).
- faithful: 60 vias (49 x 0.152 / 0.384, 11 x 0.201 / 0.472; 7 bare in the window), H1 2.314, H2 oval 1.737 x 1.570, H3 1.532,
  TH 1.034 mm; tracks 0.070 / 0.090; gap 0.128; edge 0.545; outline 18.504 x 16.427, r 2.033; U3 18 lands 0.0975 x 0.326 at
  0.2292; mask -0.053..+0.083; silk 0.33-0.84 mm.
- PCBWay: via rings 0.116 (medium) / 0.136 mm; TH rings 0.251 mm (medium); 1.0 / 0.152 = 6.6 normal.
- **TO CONFIRM (5)**:
  - pcbway + jlcpcb tracks: three fan gaps nudged <= 0.15 mil; V023 - P3.14 widened; the remaining plane necks.
  - pcbway mask: the smallest web 4.18 mil.
  - jlcpcb vias: TK007 (In2, supposed) moved ~0.3 mil off V020 / V028.
  - jlcpcb mask: R2.5's opening shrunk (the probe's 1 opening).

### S206_half (PCB1830 REV2, green)

- origin **[0, 646.20]**; marking "PCB1830 REV2", rev "2"; fab marks UL / JK1 / triangle / 94V-0 / 1220.
- not_placed **[H1, H2, TH1, TH2, U5, TP1, R1]** (R1 dnp); 22 placed (P3, U2, U3, U4 74AHC1G32GW, X1 to be supplied, C1-C11, C13,
  R2, R3, R5-R7).
- drill: 49 vias, H1, TH1 / TH2 plated; H2 NPTH.
- faithful: 49 vias 0.201 / 0.455 (5 bare); H1 1.496 / land 1.628 (ring 0.066, the burnt land); TH 1.064; H2 NPTH 1.669; tracks
  0.076 / 0.100; gap 0.125; edge 0.362; outline 18.550 x 16.413, r 1.994; U5 18 lands 0.088 x 0.317 at 0.233; mask 0..0.080 and
  the pull-back note (0.04-0.13 mm short on the original; the files to the edge); X1 / C11 potted on the original.
- **TO CONFIRM (8)**:
  - pcbway: H1's land d 2.004 mm (78.9 mil, ring 10 = normal: the probe's proposal for both sets).
  - pcbway + jlcpcb tracks: three fan gaps nudged <= 0.07 mil; the remaining necks.
  - pcbway + jlcpcb bond lands widened to 0.1016 mm (4 mil).
  - pcbway mask: the smallest web 5.60 mil.
  - jlcpcb vias: H1's land d 2.004 mm; three supposed In2 runs moved 0.3-0.4 mil off V006 / V032.
  - jlcpcb mask: 48 openings shrunk (P3's land ends, the 0402 / U3 / U4 class, TP1, TH1 / TH2).

### S304_full (PCB2436 REV 3, blue)

- origin **[0, 646.42]** (= the survey's); marking "PCB2436 REV 3", rev "3"; fab marks UL / triangle / JK1 / 94V-0 / 1320.
- not_placed **[H1, H2, H3, TH1, TH2, U3, TP1-TP18]** (24); no dnp; 16 placed (P3, U2, L1-L3, R1, R2, R5, C1-C7, C9).
- drill: only plated holes (67 vias, H1-H3, TH1 / TH2).
- faithful: 67 vias (56 x 0.175 / 0.394, 11 x 0.218 / 0.470; 6 in the window; V067 no net), H1 2.379, H2 1.672, H3 1.735 (printed
  circle d 2.234), TH 1.084; tracks 0.070 / 0.1; gap 0.124; edge 0.497; outline 18.610 x 16.419, r 1.948; U3 23 lands 0.358 x
  0.108 at 0.240; mask 0..0.079; silk 0.31-0.86 mm.
- **TO CONFIRM (6)**:
  - pcbway: H2's land d 2.078 mm (81.81 mil, ring 8 = medium; the probe's q1 (a), settled on the page).
  - pcbway + jlcpcb tracks: six spots nudged <= 0.32 mil; the remaining necks.
  - pcbway mask: webs >= 4.5 mil (P3's 28, L1-L3's 21, the four TP webs at TP3 / TP7 / TP9 / TP12); R5.2 | TP1.1 merged.
  - jlcpcb vias: the supposed In2 runs ~0.4 mil off V030 / V021; the +2V8 run off H1 (0.3 mm).
  - jlcpcb mask: P3's 28 and the four TP webs to 0.10 mm; R5.2 | TP1.1 merged; 13 openings shrunk.

### S304_half (PCB1887 REV 3, blue)

- origin **[0, 643.68]** (= the survey's); marking "PCB1887 REV 3", rev "3"; fab marks UL / JK1 / triangle / 94V-0 / 1519.
- not_placed **[H1, H2, TH1, TH2, U5, TP1, R1]** (R1 dnp); 21 placed (P3, U2, U3, U4 74AHC1G32GW, X1, L1-L3, R2, R5-R7, C1-C5, C8,
  C10, C11, C13).
- drill: 68 vias, H1, TH1 / TH2 plated; H2 NPTH.
- faithful: 68 vias 0.155 / 0.399 (6 in the window, 3 in the potting circle); H1 1.501 / land 1.626 (ring 0.062); TH 1.082; H2
  NPTH 1.699; tracks 0.076; gap 0.109; edge 0.245; outline 18.408 x 16.349, r 2.000; U5 23 lands 0.315 x 0.106 at 0.240; mask
  0..0.061, potting circle d 5.87 mm.
- **TO CONFIRM (6)**:
  - pcbway: H1's land ring >= 8 mil (d >= 1.908 mm; normal 10 = d 2.009): the probe gave only the minimums.
  - pcbway + jlcpcb tracks: five gaps (L3, the sensor fan) nudged <= 0.22 mil; the remaining necks.
  - pcbway mask: webs >= 4.5 mil; the merged openings (potting circle with L1.3 / L1.4; C4.1 with R2.6).
  - jlcpcb vias: H1's land ring >= 0.15 mm (d >= 1.80 mm; 74.85 mil recommended); TK014 ~0.5 mil off V043; TK004 off TH2.
  - jlcpcb mask: the merged openings; 10 openings shrunk.

### S304_full_27 (PCB5103 REV1, blue)

- origin **[0, 725.55]**; marking "PCB5103 REV1", rev "1"; fab marks XY-M4 / triangle / dot / 94V-0 / UL / 2432.
- not_placed **[TH1, TH2, H3, H4, H5, U3]**; no dnp; 12 placed (P3, R1, R2, C1, C2, C4-C7, U1, U2, L3).
- drill: 62 vias and TH1 / TH2 plated; H3-H5 NPTH with F / B copper lands (drill after plating).
- faithful: 62 vias 0.152 / 0.401, the ring flats (43 outer layers, ring >= 0.051 mm at V011 F), TH 1.072 / 1.552 on F / In1 / B;
  H3 / H4 / H5 1.539 / 1.626 / 1.727 with lands 2.197 / 2.487 / 2.398 (no inner copper within them); tracks 0.090; gap 0.097
  (bond lands, two fan traces, P3's tab); edge 0.200; hole to hole 0.309; outline 16.292 x 18.429, r 1.980; U3 23 lands 0.143 x
  0.375 at 0.24, window 5.51 x 0.51; mask 0..0.060, P3 webs 0.111 mm.
- **TO CONFIRM (9)**:
  - pcbway: the ring flats grown to a 4-mil ring (the probe's 30 via layers 2.0-3.95).
  - pcbway tracks: nudges 0.03-0.53 mil, neighbours up to 1.87 mil, P3's inner land ends up to 0.95 mil.
  - pcbway vias: copper >= 7 mil from holes (TF004 0.85 / TB017 0.05 off V011 / V016).
  - pcbway + jlcpcb bond lands narrowed to 0.138 mm (5.43 mil); P3's tab trim ~0.45 mil.
  - pcbway mask: P3's webs to >= 4.5 mil.
  - jlcpcb tracks: nudges 0.03-0.53 mil.
  - jlcpcb vias: via holes >= 0.2 mm from copper on every layer (17 outer pairs 0.156-0.199 mm; tracks up to 1.72 mil, P3's land
    ends up to 0.82 mil).
  - jlcpcb mask: 37 openings shrunk.

## For the orchestrator

- Send the variant drafters' results (nudges, trims, H1 / H2 land sizes, the S304_full_27 PCBWay rings, webs, shrunk / merged
  openings, the remaining necks); each marked line then gets the final numbers and loses its comment.
- The step notes name the 3D agent's outcomes in words only (the coloured P3 copy, the dies at the photo's position,
  S304_full_27's "~8 mil right"): check them against its result.
- Then `fab.py <board>` per board from the shared builds (KiCad closed), `gerbcheck.py`, and the review pages.
