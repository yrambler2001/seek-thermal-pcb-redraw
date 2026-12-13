# Step 4b reader n1s27 (team 1), S304_full_27 (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n1s27.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_full_27\netlist\team1\`; netcheck 0 bookkeeping problems. Crops and point-sample scripts
`work\S304_full_27\views\n1s27\`.

- `F.Cu.yaml`: 17 groups, 6 isolated entries (26 objects). `B.Cu.yaml`: 43 groups, 4 isolated entries (8 objects).
  `Numbers.yaml`: 11 numbers on 23 objects (21 vias + TH1.1, TH2.1); 41 vias unnumbered.

**How**: by eye on view.py crops, with a green-minus-blue contrast copy for F.Cu (copper under the blue mask reads
greener); gaps and rings settled with small scripts that only print point samples (profiles, circles round a via, 1-mil
character grids). No thresholding or region growing.

**F.Cu**: one large pour, plainly ground: U3.1 (joined at its left side, x 227-233, y 266-276), V002, V003, the 7 x 3 via
grid, V054-V058, the bottom vias. A cut-out round the bond lands carries 16 fan-out traces: U3.2-V015, U3.5-V018,
U3.6-V012, U3.7-V004, U3.8-V011, U3.9-V005, U3.10-V009, U3.11-V016, U3.12-V006, U3.13-V007, U3.14-V013, U3.15-V008,
U3.16-V010, U3.17-V014 (long trace at y ~230), U3.19-V019, U3.21-V017.

**B.Cu**
- Ground pour: C6.1, C7.1, C2.2, C1.2, P3.MP, P3.2, P3.7, P3.24, V058, the via grid, V054-V057.
- Supply: R2.1-R2.4 and V001 one bar; three outputs each feed a cap pair and a die supply via: R2.7-C6.2-C7.2-V015,
  R2.6-C5.2-C4.2-V019, R2.5-C2.1-C1.1-V017. C5.1 joins V002, C4.1 joins V003.
- MCLK: V014-R1.1, R1.2-P3.8.
- Fan-out to the filter inputs: V018 / V012 / V004 / V011 to L3.1-L3.4; V005 / V009 / V016 / V006 to U2.5-U2.8; V007 /
  V013 / V008 / V010 to U1.5-U1.8.
- Filter outputs to vias: U1.1-V023, U1.2-V028, U1.3-V031, U2.1-V036, U2.2-V043, U2.3-V050, U2.4-V059.
- Direct traces to P3: U1.4-P3.16, L3.5-P3.17, L3.6-P3.19, L3.7-P3.21, L3.8-P3.23.
- P3 vias: P3.1-V024, P3.3-V029, P3.5-V030, P3.9-V035, P3.11-V037, P3.13-V041, P3.15-V048, P3.18-V042, P3.20-V047,
  P3.22-V049.
- Isolated: TH1.1, TH2.1 (full clearance rings), R2.8 (R2's fourth line unused), P3.4, P3.6, P3.10, P3.12, P3.14.

**Numbers** (all 23 digits clear on IMG_9529): 1: V002, V003, V058; 2: V001, V049; 3: TH2.1, V047; 4: TH1.1, V042; 5:
V048, V059; 6: V041, V050; 7: V037, V043; 8: V035, V036; 9: V030, V031; 10: V028, V029; 11: V023, V024. Every numbered
pair joins a filter-output via to a P3 via, or the supply, the coil terminals, ground; this matches the processor-side
table: P3.1 PCLK, P3.3 RW, P3.5 FRAME, P3.8 MCLK through R1, P3.9-P3.23 DATA0-7, P3.16 ARESET_N, P3.18 / P3.20 FLAG- /
FLAG+ to TH1 / TH2, P3.22 VIN to the R2 bar, P3.2 / P3.7 / P3.24 / MP ground.

**Doubtful**
1. A TH2 nub on F.Cu at (362-369, 115-119): a 3-mil copper-coloured bridge across the outer part of TH2's clearance ring;
   the inner dark arc at x 370-372 looks continuous: TH2 read isolated (could be one spoke to the ground pour; the
   numbers support isolated: TH2 carries 3, the pour vias 1).
2. Under the die (F.Cu): U3.18 and U3.20 run on under the die like U3.1, destination unseen; U3.3, U3.4, U3.22, U3.23 show
   no trace; all six isolated with a doubt.
3. Die-edge vias (F.Cu) V023, V028, V031, V036, V043, V050, V059: clearance arcs on their outer side, inner halves under
   the die edge: isolated with a doubt.
4. V017 on F.Cu: its trace foot (x 423-431 at y 261) centred between lands 21 and 22 but overlapping only 21: U3.21.
5. U1.4 to P3.16 on B.Cu: the trace meets U1.4 only at the land's lower-left corner (403-407, 372); the rest of the route
   clear (down x 395, diagonal to (440, 513), along y 514, up x 533-550, round V042 to P3.16).
6. P3.MP names four separate lands: the left-top joins the pour, the right ones the right edge strip, the left-bottom
   V058 and P3.24.

**X-ray**: nothing readable on this face under the die (the component side dominates); used only to confirm no barrel in
three floating copper shapes on B.Cu ((395-457, 255-298) with a strip down to y 372, (404-478, 355-392), (525-553,
342-404)); they touch no pad or via: left out of the files, named in the header.

**Undecided**: where U3.18 / U3.20 go under the die; whether the TH2 nub is a real spoke.
