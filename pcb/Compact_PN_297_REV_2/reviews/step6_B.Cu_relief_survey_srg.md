# Board B step 6c: the B.Cu via relief gap, surveyor srg (2026-12-01)

Opus; ~236k tokens, 52 tool calls. The surveyor's final report, saved by the orchestrator. Measured only (frozen build
`--work rbx`). Asked because the drafter zbc (~10.1-10.5) and the reviewer rbw (7 pieces, mean 10.2 design) read the B.Cu via
relief gaps below the decided 11.0.

**Method:** `measure.py B edges B.Cu` along 72 rays (every 5 deg, to r 30) from each via centre: the ring edge, then the
relief's outer edge; the ring a robust circle fit over all rays; the relief radius from that centre only in clean directions
picked on the crops (spoke-free, no neighbouring pocket / clearance); spokes `cut` across at r 12.0 / 12.9 / 13.8 (table: r
12.9). Angles 0 = E, 90 = S. Raw numbers.

| via | type | ring r | relief outer r (rays; directions) | gap | spokes at mid-gap |
|---|---|---|---|---|---|
| VW014 | N | 7.58 | 17.72 (14; 25-65, 320-340) | 10.14 | S 5.21, E 5.87 |
| VW012 | N | 7.93 | 17.97 (9; 295-335) | 10.04 | N 5.84, E 5.92 |
| VW033 | N | 7.87 | 17.77 (18; 205-245, 295-335) | 9.89 | N 5.74, E 5.92, W 5.90 |
| VW002 | N | 7.51 | 17.72 (16; 45-65, 115-165) | 10.21 | S 6.06 |
| VW004 | N | 7.78 | 17.98 (21; 115-155, 205-245, 295-305) | 10.20 | N 5.86, W 5.84 |
| VW008 | N | 7.77 | 17.94 (17; 125-160, 205-245) | 10.17 | W 6.00 |
| VW010 | N | 7.93 | 18.05 (15; 125-160, 210-240) | 10.12 | S 5.99, W 6.07 |
| VCW031 | N | 8.06 | 18.25 (9; 115-155) | 10.19 | S 6.00 |
| VCE032 | N | 7.62 | 18.06 (22; 25-65, 115-135, 300-335) | 10.44 | E 6.17, S 5.75 |
| VCE035 | N | 8.13 | 17.93 (14; 45-65, 115-155, 325-335) | 9.80 | W 6.12, S 6.16 |
| VCE015 | N | 7.77 | 18.13 (11; 20-40, 315-340) | 10.36 | E 5.68 |
| VCE016 | N | 8.07 | 18.25 (22; 30-45, 135-160, 205-245, 295-305) | 10.19 | W 5.81, N 5.81 |
| VE011 | N | 8.46 | 18.51 (10; 215-260) | 10.05 | S 5.57 |
| VE005 | N | 7.92 | 18.01 (13; 40-65, 110-130, 255-260) | 10.09 | S 5.77 |
| VE035 | N | 7.69 | 17.96 (8; 330-5) | 10.27 | SE wide (not cut) |
| VE018 | N | 7.65 | 18.23 (3; 240-250) | 10.58 | N 5.75 |
| VE014 | N | 7.85 | 18.43 (3; 110-120) | 10.58 | S 5.49 |

Spokes only (no clean relief edge): VE029 N 5.82 / S 5.86, VCW027 E 5.71, VCW002 E 5.68.

**Means (17 vias, all N):** ring 7.86 +- 0.23; relief outer r 18.05 +- 0.22 (17.72-18.51; s.e. 0.05); gap 10.20 +- 0.20
(9.80-10.58); spokes 5.84 +- 0.20 (29 spokes) = 6.04 design: the 5.91 standard is fine. **No via type to compare on B.Cu:** every
B.Cu relief is on an N via (the 11 L vias are inside contact lands or not GND). **On F.Cu (same method, 6 N + 6 L):** N relief
outer r 17.93 +- 0.12, ring 7.95, gap 9.98 +- 0.12; L (VE001, VE010, VE036, VW001, VW032, VW003) outer r 18.87 +- 0.16, ring
8.89, gap 9.97 +- 0.24: the gap is the same for both types; the relief is ring + a constant gap, not a constant diameter.

**Design value:** the relief edge 18.05 raw = 17.95 design with B's +0.2, or up to 18.16 if the rays read copper ~0.1 wide per
edge (they read the ring 7.86 vs step 5a's 7.62): from the decided ring (7.75) the gap is **10.20-10.41**; raw gap - 0.2 = 10.0
is too low (it applies the offset to a ring edge that already reads ~0.2 wide). F.Cu's survey read the same raw outer radius
(18.03): likely the same artwork on both faces. With 11.0 the drawn edge sits at r 18.75: a 0.6-0.8 rim of photo copper
inside every relief (what zbc / rbw saw).

**Why step 6a's survey got 11.08 (a measuring window, not the board):** zsb cut each gap with `cut --dark --len 7` centred at
r 12, so every profile stopped at r 19.0; 15 of its 16 readings carry measure.py's flag "runs past the end of the cut: not a
full width" (19.0 minus the ring edge, ~11.3, whatever the relief does). Most of its directions have no relief edge at all
(the gap runs into neighbouring clearances); re-cut with `--len 14`: VW002 E 14.58 (ends r 22.7), VW004 S 18.2 (still past),
VW008 N / S 18.3 / 18.5 (past), VCE015 W 13.57, S 15.56. Its only full-width reading, VW033 at -45 deg, is 10.07 raw.

**Doubtful:** VE018 / VE014 only 3 rays each, near a spoke; VE011's ring fit poor (rms 0.67); not measurable: VW007, VCW027,
VCW002, VE029, VE031 (the gap merges with neighbouring pockets / clearances; VE031's a cross-shaped pocket).

**Recommendation:** one gap for all B.Cu via reliefs, **10.24 (0.26 mm)** (inside 10.20-10.41; relief outer d 35.98 = 0.914 mm on
the N vias); spokes stay 5.91; no per-type gap needed or measurable. The same 0.26 mm also fits F.Cu's own readings (10.28 here,
10.38 in zsf), 0.16 below its 10.4: the orchestrator's call. Crops `work\B\views\srg\` (`m1-m4.png`, `c_<via>.png`, F.Cu `mF1.png`
L / `mF2.png` N).

**Orchestrator (2026-12-01):** B.Cu via reliefs 11.0 -> **10.24** (every `join: spokes` via entry in `joins/bcu_*.yaml`; the
half-spokes VW007 / VW012 37.5 -> 35.98 = the relief's outer diameter); VE031's closed ring stays 11.0 (rbe2 checked it; not
measurable here). F.Cu stays 10.4 (its own survey and review; 0.16 is below the 1x rule).
