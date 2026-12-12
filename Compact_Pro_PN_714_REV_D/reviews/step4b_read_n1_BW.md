# Board C step 4b: reader n1_BW (team 1, B.Cu west part, x < 733) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team1/B.Cu.west.yaml`;
`netcheck.py --layer B.Cu --part west --x 0 733` 0 problems. All 180 objects once: 60 groups, 27 isolated.

Method: by eye on `view.py` crops (80-120 mil tiles; zoom 12-30 at every junction and across the BGA); `measure.py
cut` only at chosen points for narrow links and gaps.

**Content:**
- g01, the big pour over most of the west half: VW014 (thermal spokes), C2.1, C5.1, C17.1, C16.1, C4.1, VW009; a copper
  strip along the bottom board edge carries it east to R1.1, VW025, C3.2, C15.2 and on to the bottom pour with VCW033,
  C26.1, C24.1, VCW035.
- Pour parts without objects: round VW018's clearance (440-580, 250-340), joined to g01 through the band at y 196-209
  and the strip at x 463-472.
- Traces from the 0402s / L5 / L2 / R2 to U2, e.g. R9.2 -> D10, C11.2 / VW001 -> D8, C11.1 / R9.1 / TH1 -> D9, L5.5 ->
  G9, L5.8 -> G10, L2.5 -> H9, R8.1 -> H10, R4.2 -> K3 (K3 in the east part).
- BGA: most U2 balls in this part pair with one via by a short dog-bone; four groups share copper between two balls or
  a ball and a via: C9 / C8 / VCW006, F9 / G8 / VCW020, H8 / J9 / K10 / VCW023 / VCW029, J6 / K6 / VCW028.

**Crossing x = 733 (`ext`):** g01 -> VCE031 (thermal spokes); g29 (R4.2) -> U2.K3; VCW017 -> U2.E5; VCW019 -> U2.F5;
U2.F6 / VCW022 -> U2.G5.

**Isolated (27):** H1, H4, H5, FID4, FID5, R2.5; vias VCW002, VCW016, VCW025, VCW032, VCW036, VCW037; VCW001 (in a
copper strip that reaches no other pad / via); 14 BGA balls dark all round: A10, B10, E10, J10, A9, B9, E9, K9, A8, E8,
F8, F7, H7, G6.

**Doubtful:**
1. (353-367, 450-453), the most important: the west pour joins the R1.1 / east-bottom part only through a copper neck
   2.7-3.1 mil wide along the board edge under the end of a dark slot; east of it the edge strip x 367-455 is 2.8-6
   wide (cuts every 3 mil: continuous). Without it g01 splits into west {VW014, C2.1, C5.1, C17.1, C16.1, C4.1, VW009}
   and east {R1.1, VW025, C3.2, C15.2, VCW033, C26.1, C24.1, VCW035}.
2. (234, 251): C5.2 and C17.2 joined only by a link 2.5-2.7 wide (a thin trace on the pads' centre line). Without it g03
   splits into {R2.6, C5.2} and {C17.2, TP4.1, TP3.1, VW010}.
3. (350, 171): a 6-mil gap joins VW009's area to the main pour (low risk: a second link at ~(340, 170)).

Agent usage: ~354k tokens, 493 tool calls, ~62 min.
