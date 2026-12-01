# Board B step 4b: reader n2_BW (team 2, B.Cu west, x < 740) (2026-12-01)

Opus; ~443k tokens, 358 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team2/B.Cu.west.yaml`: **45 groups, 42 isolated**; `netcheck.py --layer B.Cu --part west --x 0 740` 0
problems. Visual on `view.py` crops, confirmed with `measure.py` at chosen points; a small script ran `measure.py edges`
along rays from each ball / via / hole / fiducial across its clearance ring. Crops `work\B\views\n2_BW\`.

**Method warning**: with the default Otsu threshold a short ray that is all copper shows false edges (a real bridge
looks like a gap); `--thr 150` (between laminate ~73 and copper ~230) fixed it. It mattered twice: TH2.1-R8.2 joined by
a band ~7 wide at y 374-382 (default rays missed it; a crop and scans showed it); TH1.1-R9.1 joined by a neck at x
493-500, y 70-88 (only with the fixed threshold).

**Main groups**
- g01, the big pour (top-left and bottom-left): J3.1 (through a neck on its SE side), C28.1, C4.1, C3.1, C16.1, C5.1,
  C17.1, VW003, VW007, VW009, VW011, VW014, VW021, VW028, VW029.
- g12, the pour round J4: J4.1, VW001, VW002, VW004, VW008, VW010, VW012, C27.1, R22.1, C14.2, U1.2, U1.5.
- g11: C7.2, VW023, VW033 + the bottom pour x 387-547.
- g18: C26.1, VCW029, VCW031, C24.1 + the bottom pour east of FID5.
- g07: C15.2, VW030, VW031: a separate closed piece of pour, not joined to g01 on B.Cu.

**Crossing x = 740**: g17 VW026 a long thin trace east to U2.K2; g25 R22.2 a trace along y 219.5-225.5 east to U2.F3;
g18 continues east to VCE032; g45 VCW023 a dogbone to U2.F5 (first misread as isolated; corrected by the dense ray
check and a crop).

**U2**: 17 dogbone pairs; other ball links D8 (C11.2, VCW013), D9 (TH1, R9.1, C11.1), D10 (R9.2), F10 (VCW021), H10
(R8.1), K7 (VCW028), H6 / J6 / K6 (all on VCW026); 24 west balls plain lands with nothing on B.Cu: E10, G10, J10, K10,
A9, B9, C9, E9, F9, G9, H9, J9, K9, E8, F8, H8, J8, K8, F7, G7, H7, J7, F6, G6.

**Isolated**: H1.1, H4.1, H5.1, FID4.1, FID5.1; VW006, VW017, VW020, VW025, VW027; VCW003, VCW022, VCW025, VCW032,
VCW033; R2.4; VCW002 / VCW027 each joined only to copper with no other pad or via (VCW002's at the top edge x 618-678;
VCW027's a band under row K x 562-690). TH1.1 / TH2.1 not isolated (above).

**Second look (decided)**: U1.5 joins U1.2 and the g12 pour, not U1.3 / U1.4 (those with C14.1, L27.1); U1.1 joins the
R2.5-R2.8 bar, VW018, C7.1, TP9. The vertical trace at x 389-401 stops at y 290.5, not reaching R2.8 or VW018 (dark gap
6-10; crop `VT_403_292`). TP3's south neck (x 295-302) runs to VW013, >= 8 from g01's band. TP1's north neck (x 295-307,
y 376-390) joins the C15.1 -> VW024 band (g06; crop `TP1_303_375`).
