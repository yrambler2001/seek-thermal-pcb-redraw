# Step 4b reader n2s304f (team 2), S304_full (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n2s304f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_full\netlist\team2\`; `netcheck.py S304_full S304_full\netlist\team2 --work v4`: 0 bookkeeping
problems. Crops and notes `work\S304_full\views\n2s304f\` (helpers `crop.py` cuts crops of the original photo only,
`mapdots.py` fits positions on four holes and reports the nearest via to each dot).

- `F.Cu.yaml`: 18 groups, 28 isolated objects. `B.Cu.yaml`: 46 groups, 8 isolated. `Numbers.yaml`: 15 numbers on 49
  objects (47 vias + TH1 = 5, TH2 = 8), 20 unnumbered. Merged: 42 connected sets (35 join 2+ pads, 6 pads alone, 1
  vias-only set).

**How**: by eye on `view.py` crops (whole board, tiles at zoom 5-9, fine at 10-30, bare and labelled); `measure.py` cuts
at chosen points only (across the die fan, along each bond land's right end, across the B trace band, between the P3
columns at every pin row, round U2, R1 / TP3, R2, TP14-TP16). No thresholding or region growing.

**F.Cu**: one pour (F1, plainly ground): the blue pour under the mask and the gold field in the mask opening are the same
copper (boundaries checked at (277, 60), (432, 520), (570, 110), (514, 380): mask edges, no gap). Ground lands: U3.1,
U3.18, U3.20 run on past x 284 into a strip at x 292.6-298.5 beside the die, which runs into the band at y 415-420 and the
pour; the other lands stop at x 284 (an 8.6 gap). Fan: 17 lands each to one via (U3.4 to V057, climbing at x ~230, jog to
x ~222). Lands joined to nothing: U3.3, U3.22, U3.23. Isolated: TH1, TH2, H2 in closed clearances; V005, V008, V009, V033,
V034, V048, V056, V058, V062, V067 each in a closed clearance; V023 / V027 / V030 / V032 / V038 / V042 / V045 / V047 share
one clearance blob right of the die; V028 / V031 / V039 / V040 another.

**B.Cu**: B1 (plainly ground): the pours, H1, H3, TP18, the caps' pad 2, U2.5, U2.2, C9.2, R5.1, C3.1, all four P3.MP
tabs, P3.24. **B2, a separate comb: V018, P3.2, P3.4, P3.6, P3.10, P3.14.** The 13 fan traces each to one filter land
(L1.1-L1.4, L2.1-L2.4, L3.1-L3.4; trace order checked at both ends); the filters' other side through test points to P3
or to vias next to P3; the R2 / cap clusters B41-B44; the shutter coil: TH1 with TP2, TH2 with TP17. Isolated: R2.5, H2,
V010, V013, V051, V057, V062, V067.

**Numbers** (each dot's position from the registered layer with the vias drawn; each digit on the original photo, which
shows the component side transposed: dots matched keeping the order of rows and columns; the four-hole fit agrees;
digits upright and clear; 6 / 9, 1 / 7, 2 / 5, 12 / 15 checked): 1 (21 vias); 2: V005, V033, V056; 3: V057 only; 4:
V010, V034; 5: TH1, V045, V062; 6: V013, V048; 7: V051, V058; 8: TH2, V042; 9: V067 only; 10: V038, V040; 11: V032, V039;
12: V027, V031; 13: V023, V028; 14: V008, V030; 15: V009, V047. Unnumbered: V001-V003, V060, V063, V065, V066 and 13 fan
vias.

**X-ray**: looked at under the die, used for no decision (no via under the die; every land's join visible beside it).

**Doubtful (all read as shown)**: U3.18 / U3.20 to the ground strip at (284-292, 223.7) / (284-292, 242.6) (the bar runs
along the bond wire's line; cuts read 28 mil of light copper at both offsets: joined); R1.2 to TP3 only a 2.7-mil neck at
(425.5, 166.4-169.1); U2.5 to the left pour a corner contact only (continuous at y 93, split at 88 and 98); P3.4 to P3.6 in
the comb a thin ~4-mil link at (571-576, 250-257); U2.2 to the band below a 2-3 mil neck at (619, 84) (U2.2 also joins
U2.5 directly, cut at x 612); V052 to the bottom-left P3.MP tab read on one crop only (`Bz15.png`).

**For the sense check**: number 3 only on V057 (from U3.4), 9 only on V067 (no copper on either face): U3.4 and V067
reach nothing else; R2.5 isolated (the array's unused resistor?); V018 (number 1, spokes into the sensor-side pour) makes
the comb P3.2 / 4 / 6 / 10 / 14 ground; through V024 P3.7 is ground too.
