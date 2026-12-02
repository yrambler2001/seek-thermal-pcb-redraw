# Step 4b reader n2s206h (team 2), S206_half (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n2s206h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S206_half\netlist\team2\`; `netcheck.py S206_half S206_half\netlist\team2 --work v4`: 0 problems.
Crops and helpers (crops / `measure.py` edge listings only) `work\S206_half\views\n2s206h\`.

- `F.Cu.yaml`: 13 groups, 4 isolated entries (34 objects). The pour: H1.1, V001, V002, V010, V038, V048 and the x 165 via
  column (V015, V020, V025, V030, V033, V040). 12 trace groups bond land to via: U5.16, 14, 13, 12, 11, 10, 9, 8, 7, 4, 2,
  1 to V011, V012, V013, V008, V017, V016, V022, V021, V026, V028, V031, V032 in that order. Isolated: bond lands U5.3, 5,
  6, 15, 17, 18; TH1, TH2; 26 vias.
- `B.Cu.yaml`: 34 groups, 3 isolated entries (18 objects: H1, TH1, TH2, V011, V012, V031, P3's whole odd row P3.1-P3.23).
- `Numbers.yaml`: 13 numbers on 45 objects (43 vias + TH1, TH2), 6 unnumbered (V002, V006, V008 under the potting; the fan
  vias V016, V021, V028 with no dot); 45 dots counted on the original, none on a land.

**Cross-check**: the 19 vias numbered 1 are exactly the 19 vias in the B ground group. Other numbers join sensible
signals: 4 the LDO output to R2's common side, 7 VIN to P3.22, 5 EN to P3.12, 12 / 11 the flash SCLK / SO to die lands,
10 the flash supply. No reading contradicts a number.

**Doubtful**
1. The potting area (~x 300-455, y 59-200), B: the sanded photo shows nothing; three groups from the user's screenshot of
   another unit (the X-ray shows the diagonals faintly): {C11.1, X1.1, X1.4, V006}, {C11.2, X1.2, V002}, {X1.3, V008, R1.1}.
2. R1.2 to P3.8: the MCLK trace visible from P3.8 to the potting edge (455, 171); under the potting only the X-ray shows it
   going left to x ~440 and diagonally down to R1.2 (R1 under the flex in the screenshot).
3. V006 (300.5, 124): no copper on the sensor side and no number: the oscillator supply group (C11.1, X1.1, X1.4, V006)
   reaches no supply on either face: an inner join the user could not number (under the potting), or the screenshot's
   unit differs.
4. V036 (382, 443), F: its trace runs straight up into the die's bottom edge at (382, 397), most likely to the die-attach
   pad (not a drawn object): isolated; the X-ray cannot separate that pad from the B middle pour.
5. The B ground group joined in two weak places: the south pours join the rest only by a 3-mil strip along the bottom
   edge under U4.4's trace (y 626-629, x 380-440); the north-west pour (V013, V009, the cap rail, P3.2) only through P3.MP
   (one name for four pads). If either is rejected the group splits in two or three (all its vias numbered 1 anyway).
6. V011 (262.7, 202.4), B: its clearance merges into the potting edge ~5 from the ring.
7. Numbers by P3.18 / P3.20: the 8 and 9 dots overlap near V024 (553, 358) and V027 (532, 374): 8 to V024, 9 to V027 by
   their order on the original photo.
8. TH1 is 9, not 6 (its loop on top, unlike the 6s at V031 and V039 in the same photo).
9. Six bond lands (U5.3, 5, 6, 15, 17, 18) with no copper on the sensor side; the X-ray's short stubs at every land not
   usable.
10. P3's odd row (P3.1-P3.23) entirely unconnected on B, and no sensor-side copper on those pins.

**X-ray**: only the potting paths (items 1-2); under the die nothing usable.

**Not decided**: whether the oscillator supply (V006) and the die-attach pad (V036) connect to anything else.
