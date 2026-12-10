# Board C step 5 batch 3: B.Cu BGA west drafter bc -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 1. File `C/decisions/tracks/B.Cu/bga_west.yaml`,
30 entries (TBC001-TBC030) for all 24 owned groups (westg37-60, with eastg10-12 joined across x 733). No pour, island
or area in these groups. Crops `work\C\views\bc\` (`chk_*.png`).

**Dogbones:** one segment ball centre -> via centre, both named (as on board D's BGA); the measured neck lies on that
line within ~0.5 mil. The balls sit on the whole-mil grid, so these segments are 0.2-3.1 degrees off 45 (draw.py's
off-45 notes, meant). Class by the narrowest reading (raw):
- Thin `w 3` (necks 4.34-4.90): westg38-48 (B8, B7, A7, A6, B6, C7, C6, D6, E7, D7, E6 to their vias); the thin halves
  of mixed groups C9-VCW006, F5-VCW019, G5-VCW022, K6-VCW028; westg53-54, westg56-59 (G7, H6, J8, J7, K8, K7).
- Wide `w 9`: C8-VCW006 (9.31), E5-VCW017 (9.81), G8-VCW020 (9.41), J6-VCW028 (9.16), as the survey.

**Traces and links**
- westg51 F6 -> VCW022, thin: SW, S at x 693.75, SE, E into the via; raw 2.5-3.25. The E run at the via's y 263.9
  (measured 263.65, 0.25; the photo's ring also reads y 263.63).
- westg52 F9 -> G8, thin: exact 45 between the ball centres; raw 2.5-2.9.
- eastg10 (VDD, the E5-E4-F4 X-shaped band), wide: constant width (raw 9.2-10.3), so tracks, not an area. E5 -> F4
  centre to centre (0.91 degrees off 45; raw 9.24-9.76); the branch from E4 joins at 45 (raw 10.1-10.75), kept on its
  axis (0.6 from E4's centre) and ended inside the ball.
- westg60 C26.2 - VCW034, wide: land and ring tangent and merged (narrowest ~12 raw); horizontal at the via's y 402.3
  (like F.Cu's C25.2-VCW002).

**Unsure** (all kept centre to centre, in the notes)
- J8-VCW026 (~638, 318): the neck 0.5-1.0 NW of the drawn line, a little lopsided; J8's ball reads 0.4 W of its centre.
- J6-VCW028 (~702, 317): the neck 0.6-0.8 off; the ball reads 0.4 W.
- G5-VCW022 (~733, 255), G7-VCW021 (~670, 255): necks ~0.6 off.
- The E4 branch (~765, 192): 10.0 design, the top of the wide range; a very short link, `w 9`.

**Checks**
- `draw.py C --work bc --drc`: readback 0; DRC 42 clearance (all known: the F.Cu USB pair, CAM_DATA3/4, via P2_2 vs
  U5.6, via VIN vs C23.2), H5's edge, 3 dangling tracks (F.Cu / In3, not B.Cu), dangling vias.
- `trackcheck.py C B.Cu --groups` (24 + eastg10-12): 24 joined, 0 open, 0 EXTRA JOIN, 0 loose. On the whole layer 3
  groups open (eastg47, eastg52, eastg53: other drafters' groups, lands overlapping vias).
- Every track looked at over the photo with the overlay.

Agent usage: ~228k tokens, 66 tool calls, ~10 min.
