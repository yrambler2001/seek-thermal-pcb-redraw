# Board C step 4a: via drafter vw, area W (x < 545) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common via drafter brief + area W. Opus.

**27 vias** in `C/decisions/vias/west.yaml` (VW001-VW027): 25 S (`drill 6.15, dia 16.3`), 1 L (VW024 (404.1, 370.1)),
1 R (VW027). All through; none missed, none rejected; YAML parses, ids unique, no `span` / `net`.

**VW027 (444.1, 431.9) is a fourth large-ring (R) via** (not one of the survey's three):

| | F.Cu | B.Cu | standard vias here | known R vias |
|---|---|---|---|---|
| ring circle fit | 18.24 (arc 70-290 deg, 71/72 rays) / 18.49 (full) | 18.59 | 15.8-16.5 | F 18.35-18.47 |
| ring vertical chord | 18.09 | 18.54 | | |
| hole | 8.48 | 7.72 | | |

In4 barrel 10.78 (large drill). Position from the arc fit (leaves out the trace joining at the right).

**Statistics in W:**

| type | hole F | hole B | ring F | ring B | In4 barrel |
|---|---|---|---|---|---|
| S (n 25) | 6.40 (6.00-7.40) | 5.91 (5.26-6.31) | 16.18 (15.80-16.33, n 22) | 16.44 (16.11-16.84, n 21) | 9.01 (8.73-9.31, n 22) |
| L (VW024) | 8.56 | 7.85 | 15.91 | 16.18 | 10.71 |
| R (VW027) | 8.48 | 7.72 | 18.24-18.49 | 18.59 | 10.78 |

The 8 S vias with the F ring free all round: 16.04 (15.80-16.29). No B ring in W is free all round. One L and one R
only (the brief's n >= 8 not reachable).

**Offsets:** F drill to F ring median (+0.56, +0.22) (IQR dx +0.42..+0.73, dy -0.04..+0.44, n 25; the survey's
board-wide (+0.89, +0.06)); B ring - F ring (+0.27, -1.66) (IQR dx +0.08..+0.41, dy -1.79..-1.58, n 26); B drill - F
drill (-0.05, -0.11).

**Positions:** every via from its F.Cu ring (`measure.py circle`, checked by horizontal / vertical chords: 40 of 41
chords within 0.2; VW015 -0.28). No B.Cu or drill fallback, with one deliberate deviation:
- **VW014 (40.2, 261.3)**: in a thermal relief on F, B and In1-In3 (ring merged with the pour on both faces except in
  the four gaps). The brief's rule (drill + offset) would give (39.9-40.1, 260.8-261.1); the drafter used a circle fit
  on the ring arcs visible in the four F gaps (36 rays), because three other measurements agree within 0.35: F gap
  centroid (40.36, 261.45); B ring arcs + local offset (40.24, 261.66); B gap centroid corrected (40.45, 261.64). All in
  its note.
- VW002 (384.6, 137.0): mean of the full circle and a clean arc fit (120-330 deg; the trace flare spoils the full fit).
- VW015 (408.1, 259.5): from the chord centres (a trace at the lower left; full fit noisy, arc fits unstable).

**The survey's "?" vias:** VW014 (survey (39.5, 260.9)): S (F hole 6.99 spoiled; B 6.10, In4 barrel 9.03). VW020
(survey (422.5, 350.8)): S (the survey's B hole 4.65 was debris; real edge 5.60, F 6.18; In1 barrel 9.31, In2 8.93;
In4 joined by spokes, its 10.3 not a barrel).

**Doubtful:** VW019 (40.0, 301.1) typed S: both holes large (F 7.40 / B 6.26), inner barrels In1 9.71 / In2 9.46 --
nearer S (8.8-9.3) than L (10.7), the least certain type call in W. VW014's position method (above). VW015 ~0.3
position uncertainty.

**Not vias:** TH1, TH2, the mounting holes, FID1 / FID4, TP3-TP5 lands (no hole), U3's etched L-marks, VW014's relief
gaps, two laminate notches on B.Cu at (317.2, 287.6) and (263.7, 294.1). `measure.py holes` (d 4-11) over x 0-545
finds exactly these 27 vias on F.Cu and B.Cu.

PNGs (`work\C\views\vw\`): chk_F_1.png / chk_B_1.png (VW001-VW018), chk_F_3.png / chk_B_3.png (VW020-VW027),
chk_FB_2_4.png (x ~513-531, VW014, VW019), six_q1.png (VW002, VW014, VW019, VW020), six_q2.png (VW027, VW024,
VW015), z15.png (VW015), t_F_*.png / t_B_*.png (scan tiles).

Agent usage: ~200k tokens, 65 tool calls, ~10 min.
