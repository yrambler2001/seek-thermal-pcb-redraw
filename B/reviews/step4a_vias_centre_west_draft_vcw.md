# Board B step 4a: via drafter vcw, area CW (546 <= x < 746) (2026-11-30)

Opus; ~260k tokens, 71 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/vias/centre_west.yaml`; scripts / crops `work\B\views\vcw\`.

**33 vias, VCW001-VCW033** (the survey's count), all type N (`drill: 7.1, dia: 15.5`), all through; unique ids, no
`net` / `span`.

**Type statistics** (mil)

| | F.Cu | B.Cu |
|---|---|---|
| hole d | median 7.10 (5.66-8.01, n 33) | median 7.15 (6.53-8.20, n 33) |
| ring d | median 15.51 (14.88-15.99, n 27, free on >= 16 of 24 sectors) | median 15.40 (14.79-15.84, n 29) |

- No L via; no hole of a different drill. The three F holes in the top row (y ~31-36) read 5.66-5.95, B 6.9 there: the
  photo.
- Ring size varies: ~15.5-16.0 on F at x < 640 and near the bottom, ~14.9-15.4 in U2's rows at x 668-732.

**Positions**: `ringfit.py` (measure.py's ray / threshold / robust-circle code) fits the F ring from the hole centre,
refits after dropping 15-deg sectors spoiled by necks, traces, spokes, specks. Check `measure.py circle --rmax 14` on
all 33: within 0.02 on rings free all round, 0.1 elsewhere (VCW001 0.27).

**Offsets**: F ring - F drill mean (+0.93, -0.92), sd (0.30, 0.32), n 27. B ring - B drill (+0.86, +0.61). B drill - F
drill (-0.08, -0.37). B ring - F ring mean (-0.14, +1.16), median (-0.18, +1.10), sd (0.25, 0.29), n 24; its y part
changes with y: +1.26 at y 50-120, +0.97 at 120-220, +1.04 at 220-370, +1.75 below y 370 (VCW032 +1.93), up to +2.0
in the top row (for the registration fit).

**Placed from B.Cu** (B ring minus the local B - F offset):
- VCW022 (637.5, 193.1): F ring hidden in F.Cu copper; offset (-0.20, +0.89) = mean of VCW018 / 024 / 019 / 014 / 021;
  drill-based check 0.35 off. The brief's In4 four-spoke via (confirmed on In4).
- VCW003 (694.9, 31.0): F ring hidden in the top pour; offset (-0.27, +1.17) = mean of VCW006 / 007 / 011 / 010 / 012;
  the hole ~1 west of the ring on both faces (drill estimate not used).
- VCW031 (706.0, 395.7): 3-spoke relief, only the south arc visible on F (fits d 16.70, not used); offset (+0.12,
  +1.66) = mean of VCW030 / 032 / 033 / 028; checks: drill-based (706.03, 395.43), a vertical cut gives centre y 395.4.
- None from the drill alone.

**Partial F rings** (as measured, checked against B ring + local offset): VCW002 (611.8, 31.7) 10 / 24 sectors, within
0.2; VCW026 (700.8, 287.8) 3-lens relief, 12 / 24, within 0.2; VCW032 (675.7, 417.8) 14 / 24, 0.37 off in x and y.

**Added / rejected**: none added (scan x 525-775, y 0-475, both faces, 16 tiles); none rejected; none is a ball land.
Not vias: a dark pocket in F.Cu copper ~(641, 203), a speck on F.Cu ~(673, 258) (no hole on B). In4's offset blob
(726.8, 133.0) = VCW016 (its anti-pad merges west). Across the boundaries (not listed): (534.3, 296.2) area W; the
column at x ~761-763 (y 68-352) and (~773, 421) area CE; nothing in 531-546 or 746-761.

**Doubtful**: VCW031 (706.0, 395.7) ~0.3-0.5 uncertain; VCW001 (575.0, 36.1) a yellow stain on its B ring's north edge
(d 14.54, B - F +2.04 in y; left out of the offset pool, F fit used); VCW029 (582.4, 385.9) B ring merges into a land /
teardrop east (no B reading; F good); VCW026 (700.8, 287.8) d ~16.0-16.1 on both faces, slightly large; VCW022 the
survey's F ring 17.59 is an artefact (F ring hidden).

**Check PNGs** (`work\B\views\vcw\`): `chk_F_*` / `chk_B_*` (8 + 8 crops, 120 x 125 zoom 6, overlay none, every via
marked; all 33 confirmed on both faces); `t_F_*` / `t_B_*` scan tiles; `sF_prob.png`, `sF_hidden.png`,
`sB_special.png`, `sIn4_c13_c31.png` (c13 / c31 = VCW022 / VCW016). Scripts `ringfit.py`, `batch.py`, `sheet.py`,
`table.py`, `build.py`, `gen.py`; raw fits `tmp\rfF_NN.txt` / `rfB_NN.txt`.
