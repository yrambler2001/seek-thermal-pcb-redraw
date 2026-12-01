# Board B step 6c: B.Cu west fixer fbw (after review rbw) (2026-12-01)

Opus; ~266k tokens, 61 tool calls. The fixer's final report, saved by the orchestrator. Build `draw.py B --work fbw --drc
--no-photos`: no PROBLEM line, readback 0; DRC 117 as the shared state (the 27 B.Cu items identical to rbx); trackcheck B.Cu
106 joined, 0 open / extra / loose (one middle build showed eastg36 open at VCW029: fbe1's area, gone in the next build);
zonecheck x 0-470 vs rbx: MISSING 295 -> 258, EXTRA 3914 -> 3100 mil^2; no new MISSING blob outside the spots below.

1. **W1 U1.2's pocket cut the +2V8 band:** JBW019 one W spoke 31.48 wide (land height 11.80 + 2 x 9.84; like VW012 / VW007's
   37.5 half spokes); N / E / SE sides keep the standard 9.84 pocket. The band's E edge now from the 7.87 rule at 402.68:
   MISSING 85 -> 20 (the 20 = the known "U1.2 to the band 7.34"). Cost: the G08 notch above the stub EXTRA 66 -> 97 (the +2V8
   fill to 7.87 of U1.2's bottom instead of 9.84; listed as staying filled); VW012W 275 -> 246.
2. **TBA025:** path point (103.3, 292.35) (Q1.3's pocket W edge), `pour_gap [null, 7.0, null]`: channel 238 -> 77 (the 77 =
   rbw's 13.3-wide pocket E of the diagonal); K3 777 -> 541; Q1.3's spokes intact.
3. **TBA027:** `pour_gap [null, 7.0, 7.0]`, ZBW01's notch removed (its bottom side straight from x 298.58 to the BL arc):
   TBA027W 246 -> 0; no fill between VW029's ring and H11's clearance (zoomed crop): P2 joins the main body only through N1.
4. **New GND track TBP001 VW011 -> C17.1** (w 7.48, mid class): rbw's square corner left 28 EXTRA + 17 / 6 MISSING; 45-deg
   cuts show a diagonal bend on x+y 520.2 (520.59 / 519.64 / 520.45): path `[VW011, [323.5, 196.7], [329.82, 190.38], [333.2,
   190.38], C17.1]`, `pour_gap [7.0, 7.0, 7.0, null]` (x 333.2 = C17.1's pocket W edge; the stub to VW011's centre by
   DRAFTING's "Ends" rule). JBW027 VW011 a closed ring (`join: none, gap: 7.2`); JBW015 C17.1's W spoke dropped (the track
   replaces it; C17.1 joined through TBA028 -> C5.1). VW011NW 198 -> 49 (42 = a tongue where the photo's channel widens near
   the bend, 8.3-9.5 raw: the same kind of residue as TBA024's at VW009).
5. **VW007:** the photo has no N / S spoke (cut at x 170.7: both gap pieces reach the ring, dark 138.86-142.77 above the ring
   top 143.25, 158.97-165.21 below the bottom 158.75; the S piece runs past x 173.5): JBW024 `spokes [E]`, `spoke_w 37.5`
   (TBA029 still crosses the W side). MISSING 25 -> 54, EXTRA 65 -> 31: the photo's pieces taper to tips at x ~175, which the
   standard relief cannot draw; the pattern is now right.

Files: `joins/bcu_west.yaml` (JBW015, JBW019, JBW024, JBW027, header), `zones/bcu_west.yaml` (ZBW01), `tracks/B.Cu/far_west.yaml`
(TBA025, TBA027, new TBP001 after TBA028); `mid_west.yaml` unchanged; notes `FIXER fbw (step 6c)` on every change. Not done:
the via relief gap (surveyor), J3.1's pocket, the westg03 strip, the tip N of U1.3, TBA009's lobe (the brief); TBA024's
residues untouched. Crops `work\B\views\fbw\`: `w1_*`, `tba025_*`, `tba027_*`, `vw011_*`, `vw007_*` (`_photo` / `_rbx` /
`_fbw` / `_trio`), `vw029_s_fbw.png`, `zc_box_fbw.png`; logs `zc_rbx.txt`, `zc_fbw1.txt`, `zc_box_*.txt`, `build3.txt`, `tc3.txt`.

## Follow-up (after re-review rr4ba: the +2V8 channel W of U1.2)

ZBW05's E side now a straight free edge x 404.0 down to the stub's top y 262.1, then into U1.1: points `U1.2, [404.0,
240.945], [404.0, 262.1], [419.6, 262.1], U1.1` (was U1.2 straight down x 419.6 to U1.1); joins unchanged (U1.2 keeps its W
spoke: above y ~251.2 its own 7.87 clearance, x 402.68, is the tighter edge). Photo: the band's E edge 403.96 / 403.96 / 403.96
/ 403.87 / 403.81 / 403.91 raw at y 248-258 -> 404.0 design; the stub's top 261.85 / 262.15 / 262.2 raw at x 405 / 407 / 409
-> 262.1; U1.1's land top (260.6) ~1.5 above the stub, as drawn. Build `fbw` (incl. the shared changes): no PROBLEM, readback
0, DRC 117; trackcheck B.Cu 106 joined, 0 open / extra / loose. zonecheck box 385-440 x 215-270 rg10 -> fbw: the channel's
EXTRA 97 gone (box EXTRA 279 -> 182); MISSING the one known 20 (U1.2 to the band); the GND fill W of VW012 above the band (91,
rr4ba's pocket list) unchanged. Crop `w1b_duo.png`.
