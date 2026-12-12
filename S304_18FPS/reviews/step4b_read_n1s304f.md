# Step 4b reader n1s304f (team 1), S304_full (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n1s304f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_full\netlist\team1\`; `netcheck.py S304_full S304_full\netlist\team1 --work v4`: 0 bookkeeping
problems. Crops and contact sheets `work\S304_full\views\n1s304f\` (`O_left.png`, `O_s1.png`, `O_s2.png`).

- `F.Cu.yaml`: 18 groups + 29 isolated objects in 3 entries (the bond lands U3.3, U3.22, U3.23; TH1, TH2, H2; 23 vias in
  closed clearance rings).
- `B.Cu.yaml`: 46 groups, 8 isolated (H2.1, R2.5, V010, V013, V051, V057, V062, V067).
- `Numbers.yaml`: 15 numbers on 49 objects (47 vias + TH1 = 5, TH2 = 8); 20 vias unnumbered.

**How**: `view.py` crops (zoom 5-30, overlay and bare), `measure.py` cut / edges at chosen points; a small script batched
8-ray `edges` scans round vias to tell clearance rings from spokes (works on B, not on F where the mask's bright rims
confuse it: F rests on the crops alone). Digits: a crop-only script cut the original IMG_9528.jpg round every via's
mapped position (the four hole centres + the 25 point pairs of `registration.yaml`); all 67 vias checked. No region,
flood or threshold tools.

**F.Cu**: the whole face one GND pour, including the cream (bare gold) fields (vias there show no ring or clearance; the
fields meet the masked pours with no laminate gap). The die's ground bar x 293-300 joins U3.1, U3.18, U3.20, then runs
into the pour below the die at y 413-420. 17 fan-out traces, one via to one bond land: V010-U3.21, V013-U3.19,
V012-U3.17, V016-U3.16, V017-U3.15, V019-U3.14, V020-U3.13, V022-U3.12, V029-U3.11, V036-U3.10, V037-U3.9, V041-U3.8,
V044-U3.7, V046-U3.6, V050-U3.5, V057-U3.4, V051-U3.2. The die hides x 300-520, y 180-420 but no pad or via lies under
it; nothing read from the X-ray.

**B.Cu doubtful places**
1. (574, 258), P3.6: touches the band down P3's left ends (V018, P3.2, P3.4) only by a ~2-3 mil corner (x 575 cut: a 1.5
   mil plateau at y 253.6). Read joined: P3.2 / 4 / 6 / 10 / 14 one group with V018, and so on GND. If open: {V018, P3.2,
   P3.4} and {P3.6, P3.10, P3.14}.
2. (571-577, 404-412), P3.24 to V052: a thin neck (x 574 cut dips 0.5 at y 411): read joined (both GND anyway).
3. TP14 (527, 468): a top-left touch and a lower-right neck (edge scan, copper 14.9 out toward (536, 482)): group {L3.8,
   TP14, P3.23}.
4. The neck (645-652, 45-60) from R5.1 to V004 under a brown stain: the mask photo shows copper: R5.1 on the GND pour.
5. V009 (684.5, 134.3): in C3.2's clearance frame, joined to C3.2, TP6, U2.4; not to the GND strip at x 700 or V011 (gaps
   10-16 at y 140-152).
6. R2's left lands: R2.1-R2.4 share an isolated bus at x 33-40 with V033, V056 (not the pour); R2.5 isolated (the mask
   photo agrees).

**Numbers**: 1 (21 vias): V004, V006, V007, V011, V014, V015, V018, V021, V024, V025, V026, V035, V043, V049, V052, V053,
V054, V055, V059, V061, V064; 2: V005, V033, V056; 3: V057; 4: V010, V034; 5: V045, V062, TH1; 6: V013, V048; 7: V051,
V058; 8: V042, TH2; 9: V067; 10: V038, V040; 11: V032, V039; 12: V027, V031; 13: V023, V028; 14: V008, V030; 15: V009,
V047. All digits clear (6 and 9 upright, two-digit numbers whole); no dot on a land.

**The merge suggests (for 4c)**: VIN = P3.22 (15) to U2.4; FPA_EN = P3.12 (14) to U2.3 / R5; the shutter on P3.20 (5)
and P3.18 (8); the data bus through L2 and L3 by numbers 10-13 and on B.Cu; PCLK / RW / FRAME / ARESET_N through L1.
**MCLK used**: P3.8 -> TP3 -> R1 (51R) -> V012 -> U3.17. **SPI pins on GND**: P3.4, P3.6, P3.10, P3.14 (MOSI, SCLK, nSS,
MISO) come out tied to GND (depends on doubtful place 1).

**For the comparison**: numbers 3 and 9 each on one via only (V057 (3) carries only U3.4; V067 (9) touches nothing on
either face); U3.3, U3.22, U3.23 have no outer copper.
