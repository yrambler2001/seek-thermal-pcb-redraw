# Board C step 4b: reader n2_BE (team 2, B.Cu east part, x >= 733) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team2/B.Cu.east.yaml`;
`netcheck.py --part east --x 733 1400` 0 problems. 63 groups, 28 isolated: all 208 objects once. By eye on `view.py`
crops; joins / gaps confirmed with `measure.py edges` along chosen segments (batched); no thresholding / region scripts.

**Crossing x = 733 (`ext`):** g10 (U2.E5, E4, F4): E5 -> VCW017; g17 U2.F5 -> VCW019 only; g18 U2.G5 -> VCW022 only;
g29 U2.K3: a long trace west along y ~377.5, then y ~408.7, ending in R4.2 at ~(421, 396), touching nothing on the way;
g32, the bottom-left pour (VCE031, C19.2, VCE034): continues west along the bottom edge, a strip at x ~733-741 (y
389-445) joins it to C24.1; the top strip g01 (A5..A1, B3, VCE002, VCE001, C20.1) crosses the line to x ~703 but reaches
no west pad / via.

**Doubtful:**
- U2.A2-U2.A1 (x ~851, y 57.7-60.3): joined only by a neck ~2.6 mil tall, clean copper (brightness 230), not continuing
  past the balls -> a thin trace, not a scratch. If not real, A1 / VCE001 / C20.1 split off from the top strip.
- R10.2-R11.2 (x ~1181, y 47-63): a neck 2.6-2.9 wide -> joined.
- R3.5-R3.8: the four right-column lands joined by necks 3.0-3.4 wide.
- A loose trace near TP7.1: from (1166, 176) down to a blob at (1160-1180, 274-283) just above TP7.1; its top end ~4
  from the north-east pour, the blob ~6 from TP7.1; joins no pad / via (a cut stub?).
- VE006, the only via on a large north-east pour -> isolated (noted).

**Isolated:** eleven U2 balls B5, B4, C5, C3, H5, H4, H1, J2, J1, K2, K1 (a check every 8 deg: copper ends at the land
edge all round); vias VCE005, VCE014, VCE015, VCE018, VCE032, VE032, VE035; X1.2, X1.4, U6.3, U6.4, U6.5, J1.10,
FID6.1, H2.1, H3.1.

Confirmed after first doubt: the F1 trace (g16) and the pour tip between E1 and F1 separate; E2's trace to L3.7, E1's
to L3.6 (g14, g15); C18.2 with VE007 and U6.8 (g36), not the middle pour; VCE035-J1.2 joined by a thin trace (g33);
VE029 directly under L4.1 (g45); the TP7.1 band runs into L8.1 (g44).

Crops `work\C\views\n2_BE\`. Agent usage: ~565k tokens, 566 tool calls, ~118 min.
