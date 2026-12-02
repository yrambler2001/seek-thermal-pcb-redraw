# Step 4b reader n2s27 (team 2), S304_full_27 (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n2s27.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_full_27\netlist\team2\`; `netcheck.py S304_full_27 S304_full_27\netlist\team2 --work v4`: 0
bookkeeping problems. Crops and helpers (calls of `measure.py level` at chosen points only)
`work\S304_full_27\views\n2s27\`.

**F.Cu**: 17 groups, 26 isolated objects. One pour group: the 21-via grid, V054-V058, V002, V003 and U3.1 (a spoke on its
west side at y 268-277). 16 groups bond land + its via by a trace. Isolated: 18 vias each on its own land in a clearance
ring (V001, V023, V024, V028-V031, V035-V037, V041-V043, V047-V050, V059); TH1.1, TH2.1; six bond lands with no trace
(U3.3, U3.4, U3.18, U3.20, U3.22, U3.23).

**B.Cu**: 42 groups, 8 isolated. One pour all round the board. Pad / trace groups: the R2.1-R2.4 arch with V001;
R2.7-C6.2-C7.2-V015; R2.6-C5.2-C4.2-V019; R2.5-C2.1-V017-C1.1; C5.1-V002-V003-C4.1; R1.1-V014; R1.2-P3.8. 12 fan traces
from the vias above the die to L3.1-4, U2.5-8, U1.5-8. Pairs: V023 / V028 / V031 to U1.1-3; U2.1-4 to V036 / V043 / V050
/ V059; V024 / V029 / V030 / V035 / V037 / V041 / V048 to P3.1, 3, 5, 9, 11, 13, 15; V042 / V047 / V049 to P3.18 / 20 /
22; L3.5-8 to P3.17 / 19 / 21 / 23; U1.4 to P3.16 by one long trace. Isolated: R2.8, TH1.1, TH2.1, P3.4, P3.6, P3.10,
P3.12, P3.14. Three floating copper islands touch no pad or via (not listed): ~x 382-460 y 266-297 (+ a strip down to y
369), x 405-461 y 355-390, x 525-554 y 341-404.

**Numbers**: 11 numbers on 23 objects (21 vias + the two holes), 41 vias unnumbered: 1 = V002, V003, V058; 2 = V001,
V049; 3 = TH2.1, V047; 4 = TH1.1, V042; 5 = V059, V048; 6 = V050, V041; 7 = V043, V037; 8 = V036, V035; 9 = V031, V030;
10 = V028, V029; 11 = V023, V024. Read on the original IMG_9529 (clean, upright; 6 and 9 also follow from their place in
the two columns of seven, 11 down to 5).

**Doubtful**
1. Bond lands under the die edge: U3.18 (397, 272) and U3.20 (416, 272) have land copper running on past y ~281 under the
   die (the others stop at y ~279): may continue under the die, unreadable: isolated with a doubt; U3.3, U3.4, U3.22,
   U3.23 no visible trace either.
2. TH2.1 on F.Cu: a small tab at x 361-371, y 115-120 crosses its clearance on the west side, like a one-spoke thermal;
   read not copper (brighter and more ragged than the pour; the X-ray pose C shows the clearance band dark and unbroken
   there). If copper, TH2.1 joins the F pour.
3. P3.MP: the bottom-left land shares an island with P3.24 and V058 (~x 510-530, y 486-508), touching the pour only
   because all four MP lands share one name: put in the pour group (number 1 on V058 with V002 / V003 agrees: ground).
4. U3.1's spoke short (x ~230-233), partly in the land's glare; the clearance outline turns in toward the land at y 268
   and 277.

**X-ray**: only the TH2 check and a look under the die (dominated by the bond wires and B traces; no clear F path).

**Not decided**: what U3.3, U3.4, U3.18, U3.20, U3.22, U3.23 join under the die, if anything.
