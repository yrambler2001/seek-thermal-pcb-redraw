# Board B step 4a: via drafter ve, area E (x >= 1003) (2026-11-30)

Opus; ~260k tokens, 88 tool calls. The drafter's final report, saved by the orchestrator. File `B/decisions/vias/east.yaml`;
scratch `work\B\views\ve\`.

**36 vias, VE001-VE036: 28 N (`drill: 7.1, dia: 15.5`), 8 L (`drill: 7.1, dia: 17.6`)**, all through; no `span` /
`net`; only id, at, drill, dia, note.

- The survey's 36 candidates all real (hole on F.Cu and B.Cu); scan x 988-1384 on both faces (12 tiles per face, zoom
  4): no other via. All 36 F rings measurable: every position the F ring centre (none from B.Cu or the drill).
- L: the 5 free (VE015, VE016, VE017, VE033, VE034) and the ones in J7 / J8 / J9 (VE001, VE010, VE036; fitted on the
  arcs of their F.Cu thermal reliefs).
- Fit: `ringfit.py` (measure.py's ray / threshold / robust-circle code, 144 rays); free rings all round, rings with
  traces / necks / spokes on the angle windows named in each note (plain `measure.py circle` agrees within 0.2; worst
  VE008 0.20).

| Type | Hole F | Hole B | Ring F | Ring B |
|---|---|---|---|---|
| N | 7.01 (6.26-8.48, n 28) | 7.10 (6.67-8.11, n 28) | 15.76 (15.44-16.25, n 19 free); in reliefs 15.77 (n 9) | 15.39 (15.20-15.90, n 23) |
| L | 6.78 (6.54-8.62, n 8) | 7.59 (6.78-8.14, n 8) | 17.91 (17.71-18.39, n 5 free); J7-J9 17.85 (n 3) | 17.48 (17.33-17.54, n 5) |

- L statistics on n 5 (only 5 free L in E). Circle fits read the F ring ~0.25 larger than the survey's cut medians
  (15.52; the survey's own circle fits 15.65). Inner barrels one drill for both types: In4 N 9.39 / L 9.49, In1 N 9.67
  / L 9.62.

**Offsets**: F ring - F drill median (+0.86, -0.96), n 24 free (all 36: (+0.97, -0.94); dx 0.39-1.38, dy -1.37..-0.32).
B ring - F ring median (-0.20, +0.96), n 28, changing with y: y < 260 (-0.24, +0.90) n 16; y 260-350 (-0.24, +1.05) n
6; y > 350 (+0.21, +1.60) n 6 (VE030-VE035). B ring - B drill (+0.97, +0.42); B drill - F drill (-0.03, -0.28).

**Added / rejected**: none. Across the boundary (area CE, not in the file): F drill (990.36, 225.61), F ring (991.29,
224.73), d 15.50. Not vias: the F.Cu pit (1131.1, 358.3), FID3 / FID6 (no hole), the In1 blobs (= VE024, VE026, VE007
off-centre).

**Doubtful:**
- VE021 (1317.0, 258.5), U4's first via: finished hole large (F 8.48 / B 8.00) but inner barrel (In4 9.44) and inner
  hole (In1 5.59) common: the same drill. B ring hidden in U4's copper: typed N from F only (15.76).
- VE022 (1343.4, 258.5), U4's second via: B ring hidden in U4's copper; N from F only (15.43); a speck spoils part of
  the hole fit (98 / 144 rays), ring fit clean (87 / 88).
- VE033 (1204.7, 390.1), VE034 (1228.5, 390.0): F ring 18.25 / 18.39 and hole 8.45 / 8.62, large near the bottom edge;
  B rings (17.46 / 17.33) and barrels a normal L.
- B ring hidden, typed by F only: VE012, VE013 (in a B.Cu land), VE029 (the copper cross between the C10 lands), VE001
  / VE010 / VE036 (J7 / J8 / J9 lands).
- J7 / J8 / J9 centring: each via within ~0.6 of its land centre with the B offset.
- VE024-VE027 (row y ~301): on B.Cu only the N / S ring arcs show (copper band between the C10 / C9 / C8 / C6 lands);
  F rings free all round.

**Check PNGs** (`work\B\views\ve\`): `check_F_*.png` / `check_B_*.png` (10 per face, 150 x 150 zoom 5, every via
marked); `scan_F_*` / `scan_B_*` (12 per face); `relF_a.png`, `relF_b.png`, `relF_c.png` (obstructed F rings);
`hidB.png` (hidden B rings).
