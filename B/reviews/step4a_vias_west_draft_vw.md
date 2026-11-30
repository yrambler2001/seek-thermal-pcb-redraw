# Board B step 4a: via drafter vw, area W (x < 546) (2026-11-30)

Opus; ~289k tokens, 71 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/vias/west.yaml`; scripts / crops `work\B\views\vw\`.

**33 vias, VW001-VW033, all through: 30 N, 3 L.** Unique ids, no `net` / `span`. None added, none rejected; the survey's
33 confirmed by eye on F.Cu and B.Cu; the whole strip (x -3..573, y -3..483) scanned on both faces, nothing new.

**Method**: `at` = the F.Cu ring centre, measure.py's circle code (imported), rays every 2 deg from the hole; where a
neck joins the ring the rays skip it +-45 deg (the note names the window, 0 = east, 90 = south); free rings and reliefs
all round, the fit drops the spoke flanks (ring rms 0.07-0.26). Plain `measure.py circle --rmax 14` agrees within
0.1-0.35 except at reliefs (it keeps spoke-flank points: VW004 (464.26, 105.19) d 16.87; cuts through VW004's lenses
(464.0, 105.7) d 16.0 = the fit).

**Type statistics** (median (range, n))

| Type | Hole F | Hole B | Ring F | Ring B |
|---|---|---|---|---|
| N | 7.32 (6.72-8.83, 30) | 6.97 (5.54-8.31, 30) | 15.61 (14.72-16.50, 24) | 15.25 (14.49-16.36, 26) |
| L | 7.57 (5.00-8.15, 3) | 7.59 (6.55-7.97, 3) | 17.69 (17.25-18.02, 3) | none |

N rings free all round (5 per face): F 15.61, B 15.17. L F rings all in thermal reliefs; on B all three hidden in the
oval lands. One drill (continuous; F holes ~0.35 larger than B). Only 3 L in W.

**Offsets**

| Offset | n | Mean | Median | sd |
|---|---|---|---|---|
| F ring - F drill | 27 | (+1.09, -1.14) | (+0.94, -1.15) | (0.42, 0.28) |
| B ring - F ring | 24 | (-0.22, +1.19) | (-0.19, +1.10) | (0.30, 0.36) |
| B ring - B drill | 26 | (+0.85, +0.23) | | (0.49, 0.48) |
| B drill - F drill | 33 | (+0.03, -0.14) | | |

Each drill wanders 0.4-0.5 against the ring artwork (both faces): the B-to-F ring offset is the steadier estimator.

**Not placed from their own F ring:**
- From the B ring + the local F - B ring offset (F ring hidden in the pour): VW009 (268.2, 180.9) = B ring (267.84,
  181.86) + (+0.35, -1.00) (mean of VW011 / 013 / 016); VW029 (182.3, 412.1) = B ring (182.16, 413.29) + (+0.11, -1.23)
  (mean of VW021 / 025 / 017 / 022 / 024; drill + offset would give (181.5, 412.5): its drill wandered).
- From the F drill + the local drill-to-ring offset (ring hidden on both faces): VW007 (170.7, 151.0) + (+0.89, -1.27);
  VW028 (142.1, 413.0) + (+1.04, -1.05) (VW021 left out: its drill +2.05 in x from its ring); VW030 (221.0, 412.2) and
  VW031 (260.6, 412.3) + (+1.12, -1.16). These four carry the single-drill wander, ~+-0.5.

**The brief's spots:**
- J3 = VW003 (76.7, 69.6): L, F ring in a relief, 17.69.
- J4 = VW001 (428.0, 30.9): L, F ring 18.02; F hole 5.00 (partly filled), B hole 7.59 (the common drill).
- J5 = VW032 (311.3, 432.9): decided L: F ring 17.25, above every N reading (14.7-16.5); the survey's 16.87 was a
  stain; on B hidden in the oval land; common drill.
- (58.2, 330.7) = VW021 (60.1, 330.0), N: debris in the F hole, ring fit clean.
- Non-vias checked: the pairs at (67.0, 245.3) and (454.9, 96.9) = relief lenses / gaps; the F.Cu pit and the three
  L-marks seen; the round land ~(282, 38) has no hole.
- Boundary: five vias just across x 546 belong to CW (drills (557.8, 133.3), (557.4, 168.6), (558.0, 203.7), (560.8,
  351.6), (565.3, 273.1)).

**Doubtful:**
- VW002 (463.1, 47.2): F relief with 4 lenses; F - B ring offset (-0.30, -2.25), 1 mil off the area mean in y; a
  spoke-cross check by cuts (463.5, 47.3) supports the F centre.
- VW010 (472.3, 202.9): F ring partly in a relief, d 16.50; F - B (+0.81, -0.54), ~0.6 off the mean.
- VW007: on B.Cu two gap ends come close on the west side, no ring edge on the east half.
- VW028-VW031: faint pale halos (d ~18-20) round the F holes, no grey contrast, not measurable.
- Smallest rings: VW027 (408.2, 403.5) F 14.72 (windowed); VW017 (48.0, 286.2) F 14.88 / B 14.49 (near the left edge).

**Check PNGs** (`work\B\views\vw\`): `chk_g01.png`-`chk_g13.png` (F | B zoom 6, overlay none, numbered marks; single
layers `chk_g*_F.png` / `_B.png`); `scanFB_00.png`-`scanFB_22.png` (the strip scan); `sheet_0.png`-`sheet_2.png`
(every via F | B); close-ups `Lvias.png`, `hidden.png`, `outl.png`, `amb.png`. Scripts `ringfit.py`, `circ.py`,
`circw.py`, `gen.py`, `confirm.py`.
