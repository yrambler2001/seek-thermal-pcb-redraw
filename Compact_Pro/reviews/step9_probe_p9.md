# Board C step 9: probe p9 (the faithful design against JLCPCB / PCBWay limits, 2026-11-30)

Opus; ~295k tokens, 77 tool calls. The probe's final report (saved by the orchestrator). Report-only, plus the two
probe files `C/decisions/variants/jlcpcb.yaml` / `pcbway.yaml` (global limit entries only; PCBWay's set to the 0.2 mm
via hole, 4-mil annular ring, 8-mil hole clearance, 0.25 mm edge: choices 8 / 9 may change them). Both probes built
cleanly (readback 0, no PROBLEM lines). DRC: **JLCPCB 78 / PCBWay 79** (+3 excluded as faithful). Crops
`work/C/views/p9/c01..c19_*.png`; helpers in the session scratchpad `p9/`.

## Limits (6-layer 1.6 mm FR-4; jlcpcb.com/capabilities/pcb-capabilities, pcbway.com/capabilities.html, read 2026-11-30)

| | JLCPCB | PCBWay (normal / medium) | C faithful smallest |
|---|---|---|---|
| track / space | 0.09 / 0.09 mm (the user: 4 / 4) | 4 / 4 (outer 0.5 oz 4/5 normal, 4/4 medium) | 3-mil tracks (204); gaps 4.32+ |
| via hole | 0.15 mm (also at 1.6 mm; 0.1 only <= 1 mm) | drill 0.15; thickness : hole <= 8 -> 0.2 mm at 1.6 mm normal (medium below) | S vias 6.2 (0.157 mm, ratio 10.2); L / R 8.05 |
| via ring | pad >= hole + 0.1 mm (ring 1.97) | 5 / 4 | L vias 4.1; VE012 / VE013 In1 1.88 / 1.45 |
| PTH ring | >= 0.15 mm (0.20 rec.) | 35 um 10 / 8; 18 um 8 / 6 | H4 / H5 7.87; TH1 / TH2 9.96 |
| copper to routed edge | 0.2 mm (7.87) | 0.25 mm (9.84) / 0.20 mm | 3.75 (B.Cu pour, 4.16 at the cut); H5's land 2.39 |
| via hole to copper | 0.2 mm | 8 / 6.5 | 7.67 (In2 VIN track vs BUCK_MODE via) |
| PTH to inner copper | **0.3 mm (11.81)**; to a track 0.28 mm | 8 | **7.92** on In1 / In4 at all 7 PTH; 9.27 In2 / In3 at H4 / H5 |
| hole to hole | via 0.2 mm | via 11 | 13.85 |
| mask bridge (green) | 0.10 mm | 4 / 3-4 | web 4.27 (J2.3 / J2.4); stubs 1.7-3.0 |
| mask opening to trace | >= 0.09 mm (3.54) | not stated | 1.24 |
| silk | line 0.15 mm, text 1.0 mm | line 0.15 mm, text 0.8 mm | strokes 2.45-3.5, heights 12.5-14.1 |
| copper text | not stated (3.5 copper minimum) | 18 um 8 / 40, 35 um 9 / 40 (medium 7-8 / 35) | N27WP 2-mil strokes, 23 tall |
| finish | ENIG or OSP (no HASL on 6+ layers) | | ENIG |

No hole-to-edge minimum on either site.

## DRC findings
- **Clearance 52 (both)**, all from widening the 3-mil tracks to 4: USB0_DM / DP B.Cu (TBE005 / TBE006) 11 items
  3.32-3.78 (x 880-1004, y 171-227); USB_DP / DM_CONN F.Cu (TFE005 / TFE006) 37 items 3.60-3.96 (x 922-1163, y 219-420);
  CAM_DATA3 / 4 F.Cu (TFW006 / TFW007) 3 items 3.53 (x 313-390, y 235-278); C20.1 (GND) vs TBE001 (XTAL1) B.Cu 3.74 at
  (925, 38). Every nudge fits except CAM_DATA3 / 4 (neighbours CAM_DATA5 / CAM_DATA2 only 4.02-4.06 away).
- **Hole clearance 1:** In2 VIN T2012 7.67 from VE016's hole (BUCK_MODE); needs 7.87 JLCPCB / 8.0 PCBWay.
- **Connection width 24 (JLCPCB) / 25 (PCBWay), 3.71-3.84** (positions from a neck finder on the fills): In1 / In4 plane
  loops between anti-pads ((630, 342), (662, 342), (725, 154), (804, 263), (835, 263), (1111, 269), (1251, 186) /
  (1261, 169) at VE012 / VE013); F.Cu ZFW01 (695, 57), ZFE03 (1063, 307); PCBWay only: In4 ZP02 (663, 342) 2.66 / 3.05
  (the 0.2 mm hole grows an S-via anti-pad, c13).
- **Track dangling 1:** In3 GND T3017 (536.6, 301): its join (Z303's strip) lost.
- Nothing on annular ring, via size, hole to hole, edge, silk, mask (the edge rule clips the pours; the step-8
  exceptions still cover H5 and VE012 / VE013).

## Pour lost at the 4-mil zone minimum
Total fill change JLCPCB -12,347 mil^2 / PCBWay -15,657 (incl. the 0.5 pull-back along the 204 widened tracks). Lost
pieces >= 4 mil^2, JLCPCB ~6,880: N1 strip 1,282 (F.Cu ZFE01 x 1157-1181, y 244-412); N3 piece 1,135 (ZFE03, neck 3.7
at (1052, 292)); 96 pinch necks by widened tracks 1,971 (largest ZFE01 x 848-901, y 143-208 768; In3 Z303 along T3017
209); ZFW03 strip / fingers 576 of 1,272; ZBW03 finger 480 of 531; 38 outer-side tapers 694 (incl. In2's bottom strip
x 827-902, 293); the chipped cut 352 (B.Cu 145, In1 116, F.Cu 91); 33 plane necks between anti-pads 285; N4 63, N2 42;
one island 39 (B.Cu (695, 406)). PCBWay ~10,490: the same + ~800 at the cut (0.25 mm) + ~3,000 of In1 / In4 where the
32 S-via anti-pads grow with 0.2 mm holes.

## Mask, copper text, silk, edge
- Mask webs between distinct openings: none < 4.0 (narrowest 4.27; unlike D no web shrink). 12 stubs in B.Mask windows
  GMB10 / GMB11: R2 1.72-3.00, R3 2.65-2.80 (two tiny wedges C20.2 / C21.1 ignorable). JLCPCB's opening-to-trace 3.54:
  46 land openings closer to other-net copper (faithful), 51 (JLCPCB build); closest C20.1 to XTAL1 1.24 (0.74 with the
  4-mil track). New kind (not on A / D).
- N27WP: 2-mil strokes, 23 tall; letter gaps 3.4 (7-W) / 5.2 (W-P), 6.9 to the pocket edge. KiCad's DRC does not check
  copper graphics.
- Silk: 66 designators + 4 board texts below both fabs' text minimum (kept, as A / D); 4 outlines (U1, U2, GST04) to
  0.15 mm, no conflicts.
- Edge: besides the cut, all copper >= 16.8 from the edge. H5's land 2.39 from the cut (hole edge 10.27).

## Choices for the user (recommendation first)
1. Track gaps after widening (52, 4 places): nudge all as D (0.02-0.34 per side); CAM_DATA3 / 4 spread across
   CAM_DATA2-5. c01, c17.
2. Pour pieces cut off by necks (N1-N4 + 96 pinch necks): widen to 4 by easing the pour clearance to the pinching
   neighbour (as D; also rejoins T3017). c02, c03, c04, c07, c08.
3. Dead-end fingers < 4 (ZBW03 480, ZFW03 576 mil^2): (a) widen to 4 [rec.] / (b) drop / (c) keep at photo width as an
   exception. c05, c06.
4. Thin tapers along the straight outer sides (38, 694 mil^2): accept the loss (as D; the user kept them in Q8); In2's
   bottom strip restored under 2. c09.
5. Pours at the chipped cut pulled back to the fab's edge distance (352 / ~800 mil^2): accept (as D). c10.
6. H5's land 2.39 from the cut: (a) trim flat at the fab's edge distance (as D's P1 end pads; ring left at the cut 2.4
   JLCPCB, 0.43 PCBWay) [rec.] / (b) keep the edge_H5 exception / (c) no copper ring on PCBWay. c10.
7. PTH to inner copper (7.92 on In1 / In4 at all 7; H4 / H5 9.27 on In2 / In3): (a) grow the anti-pads (JLCPCB +3.9 In1 /
   In4, +2.55 In2 / In3; PCBWay +0.08) with a variant rule for DRC [rec.] / (b) exception. c11.
8. PCBWay via hole (32 S vias): (a) keep 0.157 mm (medium class; 9 is medium anyway) [rec.] / (b) 0.2 mm (normal; costs
   ~3,000 mil^2 of plane, the new In4 neck). c12, c13.
9. PCBWay via rings: the 101 L vias 4.1 meet medium (4), not normal (5): accept medium (A / D accepted 3) [rec.] /
   enlarge every via pad. c18.
10. VE012 / VE013's small In1 pads (rings 1.88 / 1.45): (a) grow to the fab minimum (d >= 12.0 JLCPCB, 16.25 PCBWay)
    [rec.] / (b) keep the step-8 exception. c14.
11. N27WP: (a) 4-mil strokes at the same height, letters spread so every gap >= 4 (word ~3.5 wider, ~4.2 to the pocket
    edge) [rec.] / (b) keep 2 mil / (c) PCBWay's copper-text size 8 / 40 (~1.7x, pocket grows) / (d) leave out. c15.
12. R2 / R3 mask stubs (12, 1.7-3.0): (a) shrink the openings just enough for 4.0 (as D's webs) [rec.] / (b) leave
    (the fab strips them). c16.
13. JLCPCB mask opening to trace (51, closest 0.74): (a) shrink those openings locally to 3.54 from copper (JLCPCB
    set only) [rec.] / (b) keep the original's. c19.

Settled by A / D (no choice): the VIN track at the BUCK_MODE via (smallest fix); remaining connection-width warnings
(loops = documented exceptions, a neck that is a track's / pad's only joint widened to 4); silk texts at the original
sizes; 4 / 4 on PCBWay's outer layers.
