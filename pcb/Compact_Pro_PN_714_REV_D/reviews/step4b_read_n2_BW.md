# Board C step 4b: reader n2_BW (team 2, B.Cu west part, x < 733) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team2/B.Cu.west.yaml`;
`netcheck.py --part west` 0 problems. All 180 objects once: 153 in 62 groups, 27 isolated (6 isolated lines).

**Content:**
- g01, one big pour over most of the west half: VW014, C2.1, C5.1, C17.1, C4.1, C16.1, VW009, R1.1, VCW033, C26.1,
  VCW035, C24.1; along the board edge into the bottom pour, which crosses x = 733 (ext VCE031: in the pour east of the
  line, four thermal spokes).
- Pad groups west of U2: R2.1-R2.4 with C2.2 and VW019; TP4 / TP3 with C17.2, C5.2, R2.6, VW010; R2.8 with C3.1, C15.1,
  TP1, VW026; C3.2 with C15.2 and VW025; C4.2 with TP2 and VW021; R2.7 with C16.2. Each L5 / L2 pad joins its own
  neighbouring via, except L5.5, L5.8, L2.5 (traces into the ball field).
- TH1 / TH2: C11.1, R9.1, TH1 and U2.D9 one group; TH2 joins only R8.2; neither joins the pours round them.
- Crossing x = 733: R4.2 trace -> U2.K3; the top-edge pour with U2.A6 and VCW004 -> U2.A5, VCE002; VCW017 -> U2.E5;
  VCW019 -> U2.F5; U2.F6 + VCW022 -> U2.G5; the bottom pour (g01) -> VCE031.

**Doubtful:**
- (355-410, 449-453), the strip along the bottom edge under R1.1 / R1.2: only ~3 mil wide at x 356-378 (5 at x 410);
  looks continuous; the only link between the west pour and the bottom pour from x 460 east. If not copper, g01 splits
  (VCW033, C26.1, VCW035, C24.1 and the link to VCE031 their own group).
- (230-238, 251): the C5.2-C17.2 link, a thin trace 2.5-2.7 of constant width -> joined.
- VCW001: in a small pour piece at x 548-680, y 26-50 joining nothing else -> isolated.
- (345-365, 168-175): VW009's area joins the pour east of the octagon only at this junction (light across x 336-375 at
  y 171).

Crops `work\C\views\n2_BW\`. Agent usage: ~334k tokens, 473 tool calls, ~69 min.
