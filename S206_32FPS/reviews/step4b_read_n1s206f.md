# Step 4b reader n1s206f (team 1), S206_full (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n1s206f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S206_full\netlist\team1\` (`F.Cu.yaml`, `B.Cu.yaml`, `Numbers.yaml`); `netcheck.py` 0 bookkeeping
problems. Crops and notes `work\S206_full\views\n1s206f\` (helpers `map_dots.py`, `dotcrops.py` only map the dot
positions picked by eye and draw marks).

- `F.Cu.yaml`: 13 groups, 4 isolated entries (28 objects); all 83 objects with F copper (60 vias, the 18 bond lands U3.*,
  H1-H3, TH1, TH2).
- `B.Cu.yaml`: 23 groups, 5 isolated entries (29 objects); all 143 objects on B.
- `Numbers.yaml`: 18 numbers on 53 objects (51 vias + TH1, TH2), 9 unnumbered vias.

**How**: by eye on `view.py` crops, plus `measure.py` cuts at chosen points (continuity, the order of traces in bundles).
On F olive = copper under mask, cream = unmasked copper, dark teal = bare laminate; the olive and cream areas are one
sheet (every boundary checked is only the mask edge). On B bright = copper, dark = laminate.

**Sensor side (F.Cu)**: one ground pour with 27 vias, H1-H3 and U3.1 (U3.1's trace runs into the cream copper below the
die, which meets the pour near V038). 12 fan-out traces, each a bond land to one via: V010-U3.16, V013-U3.15,
V012-U3.14, V014-U3.13, V016-U3.12, V018-U3.11, V021-U3.10, V025-U3.9, V024-U3.8, V030-U3.7, V033-U3.4, V034-U3.2.
Isolated: 21 vias in clearance rings, TH1, TH2, lands U3.3, U3.5, U3.6, U3.17, U3.18. V056 / V057 share one figure-8
clearance on both faces but their pads are 17.6 apart: not joined.

**Component side (B.Cu)**: one ground pour with 28 vias, the holes, the cap column's right lands, C9.2, C3.1, U2.2,
U2.5, R5.1, J1.1, J1.12, P3.2, P3.24 and the four P3.MP tabs. LDO: U2.1 / V003 / C9.1 (output); U2.4 / V008 / C3.2
(input); U2.3 / V007 (enable). R2 and the cap column: R2.1-R2.4 / V026 / V046 one group; rails C1.1 / C2.1 / V027 / R2.6,
C5.1 / C4.1 / V040 / R2.7, C7.1 / C6.1 / V048 / R2.8. R5.2 joins V043. R3: the four fan-out vias to its left pins
(V025-R3.1, V024-R3.2, V018-R3.3, V021-R3.4); its right pins to J1 and on to P3: R3.5-J1.11-P3.4, R3.6-J1.10-P3.6,
R3.7-J1.8-P3.10, R3.8-J1.6-V023-P3.14. J1 through a via to P3: J1.9-V015-P3.8, J1.7-V022-P3.12, J1.5-V029-P3.16,
J1.4-V031-P3.18, J1.3-V036-P3.20, J1.2-V037-P3.22. Isolated: 12 vias, TH1, TH2, J1.13, J1.14, R2.5, and P3's whole odd
row (P3.1 ... P3.23).

**Numbers** (digits on the original IMG_9523, positions on B.Numbers): 1 on 20 vias; 2: V040, V012; 3: V027, V010; 4:
V048, V034; 5: V033, V044; 6: V030, V029; 7: V016, V015; 8: V026, V046, V003; 9: V043, V022, V007; 10: V055, V031, TH2;
11: V054, V056, V036, TH1; single dots: 12 V057, 13 V037 and V008, 14 V023, 15 V018, 16 V021, 17 V024, 18 V025. No dot
on H1-H3 or a land. The 9 unnumbered vias (V001, V013, V032, V038, V039, V047, V053, V059, V060) are exactly the 9 solid
in the B pour.

**The merged result** (a sense check only): the ground set holds U3.1, U3.13, U3.15 (lands 13 / 15 ground, as B).
U2's enable joins P3.12 (FPA_EN), U2's input P3.22 (VIN); TH1 joins P3.20 (FLAG+), TH2 P3.18 (FLAG-); U3.7 joins P3.16
(ARESET_N); U3.12 joins P3.8 (MCLK: used, not "Not Used"); the sensor's SPI runs U3 -> R3 -> P3.4 / 6 / 10 / 14 (MOSI,
SCLK, nSS, MISO).

**Doubtful**
- P3's odd row (~x 686, y 232-405): every land a bare island on B (no trace, via or spoke): pin 7 (ground by the table)
  and the parallel-bus pins unjoined; the X-ray there is dominated by the plug's metal. Perhaps an SPI-only sensor with
  the parallel pins unused: the orchestrator's decision.
- R2.5 (71.3, 366): no copper on either side on B, while R2.4 is in the R2 group: an unused resistor of the array?
- The right-hand B pour (x 655-700, y 25-200): joined to the main pour through V002 / C9.2 / V004 / U2.2 / U2.5 at zoom
  16, probably also along the right edge; C3.1 also carries a dead-end pour finger down to (625, 142).
- Two dots off-centre: the "1" read as V002 ~10 up-right of it; the "18" ~10 right of V025 (no other via within 25).
- U3.17 / U3.18 in the dark glue window (270-282, 218-240): no copper seen, read bare (other lands' traces show through
  the glue).
- 6 / 9: both 6s (V030, V029) and all three 9s read upright in the photo's own frame.

**X-ray**: no F object hidden under the die; no join read from the X-ray (looked at only for P3's odd row: nothing
usable).

**Not decided**: what joins P3's odd lands and R2.5, if anything.
