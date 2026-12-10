# Board B step 9: probe p9b (the faithful design against JLCPCB / PCBWay limits at 4 / 4 mil; 2026-12-01)

Opus; ~327k tokens, 83 tool calls. The probe's final report (saved by the orchestrator). Report-only, plus the two
probe files `B/decisions/variants/jlcpcb.yaml` / `pcbway.yaml` (global entries only, C's answers applied: PCBWay's
medium class for via holes and rings (C's 8a / 9a), edge 0.2 mm JLCPCB / 0.25 mm PCBWay, `jlc_clearance` /
`pw_clearance` 4 mil for every non-zone pair, hole clearance 0.2 mm / 8, hole to hole 0.2 mm / 11, zone minimum width
4, silk lines 0.15 mm (texts kept), JLCPCB min via diameter 0.25 mm / annular 0.05 mm; C's `source` strings, B's
numbers in the notes). **JLCPCB and PCBWay give identical results.** Crops `work/B/views/p9b/`; helpers in the session
scratchpad `p9b/`.

## Builds

| build | readback | DRC |
|---|---|---|
| p9bf (faithful) | 0 | 0 violations / 0 unconnected, 5 excluded (EXB01-EXB04) |
| p9bj (JLCPCB) | 0 (23 tracks widened, 37 zones min width 4, 8 silk shapes widened) | 19 / 0 unconnected, 6 excluded |
| p9bp (PCBWay) | 0 | the same 19, 6 excluded |

The 19 = 1 clearance (VCW005), 3 hole clearance, 14 connection width, 1 silk clipped by mask. No PROBLEM lines.

**The exception and the exclusions at 4 / 4:** `clear_VCW005_In2`: the 4-mil rule loads after it and wins, so VCW005's
3.55 is flagged (q1). EXB01 / EXB02 (the N8 stubs): widened 2.76 -> 4, still dead ends (6.27 / 6.47 from other copper).
EXB04 (VCW025): unchanged. **EXB03 now also hides a third In4 island**: the left-end piece (39-61, 399-413) 164 mil^2,
cut off at its 3.78 neck (61.4, 401.2); EXB03 excludes by zone, so no warning (2a restores it).

## B against the limits

- Vias: 138, one hole 7.1 mil (0.180 mm), thickness : hole 8.9; 127 N vias ring 4.2 (below PCBWay normal 5, within
  medium 4), 11 L vias 5.25; the smallest inner ring 5.25 (VCW007 In3). JLCPCB (ring >= 1.97) fine everywhere.
- Copper to edge: smallest 16.35 (In1 / In4 planes); neither fab's edge rule clips anything.
- Hole to hole: smallest 13.58 (VW031 - H12); H4 17.90 from the nearest via hole (JLCPCB plated 17.72: just above).
- NPTH H6-H13 to the edge 13.48 (H12) - 16.14 (H7); neither fab states a hole-to-edge rule.

## Each kind, and what C's answer means on B

- **1a nudge gaps**: nothing to nudge (widening the 23 thin tracks closes no gap below 4; USB pairs 4.30 F.Cu / 4.42
  B.Cu). The only gap left is VCW005 (q1).
- **Pour lost at the 4-mil zone minimum**: -8,298 mil^2, both fabs (F.Cu -5,899, In1 -776, In4 -520, B.Cu -1,103);
  pieces >= 4 mil^2: F.Cu 71 (5,548), In1 17 (658), In4 35 (356), B.Cu 30 (785).
- **2a widen necks by easing the pinching neighbour** (~5,900 mil^2 + In4's island):
  - F.Cu 9 cut-off pieces, 4,826 mil^2: east of VCE011 1,075 (neck (901, 171) 2.76); N6 902 (strip y 324.6, 1.68); N7
    840 (neck (659.5, 383) 0.94); VCE016's arm 616 (necks (1017.75, 283.1) 3.48 / (1052.25, 283.1) 3.38; the tool
    also reports 3.16 at (1070.2, 300.7)); N4 522 (strip y 413.5, 1.13); at (702, 49) 356 (neck 2.68); N5 317 (necks
    1.39-1.76); (1254.6, 43.5) 169; (687.6, 400) 30.
  - In1: the left end 261 (neck near (43, 224)); VW011's south piece 215 (neck (312.5, 222) 2.34).
  - B.Cu 499: the y 263.4 strip piece 301 (neck 3.71-3.88); (285, 176) 82 (neck 3.23); strip x 951 41; (690, 407) 39;
    beside C14.1 38.
  - Necks that simply vanish: N2 (a loop, 18); the g17 SE strip (3.61, 36: g17's south / west half then joins only
    through In1); the x 1174 and VW014 (88.8, 194) strip necks (26 each); TFC016's pour sliver (645, 132) 8.5 (the
    pour pulls back 0.43 from the widened track).
  - B.Cu 0402-row strips: drawn 3.95, they survive the fill only by KiCad's tolerance (DRC flags 7 points on the y
    319.5 band); they need +0.06 (one pocket side 9.84 -> 9.78).
- **N8 strip**: 129 mil^2 of fill along TFF001; TFF001 itself widens 3.54 -> 4 and covers it (no copper lost).
- **3a widen dead-end fingers**: two elongated F.Cu tips, (1246.5, 389.8) 28 and (62, 160) 26 mil^2.
- **4a / 5a accept tapers / edge pull-backs**: taper tips / slivers between anti-pads F.Cu 41 (379), B.Cu 19 (130), In1
  9 (100), In4 18 (180); sides / ends F.Cu 9 (87), B.Cu 2 (12), In1 6 (82), In4 17 (177); crumbs < 4 mil^2 ~957;
  nothing at the edge itself.
- **6a trim rings at the edge**: nothing on B.
- **7a grow inner cut-outs round plated holes**: JLCPCB only, In1 / In4 at all 7 PTH: TH1 / TH2 9.02 (+2.79), H1-H3
  9.47 (+2.34), H4 / H5 9.87 (+1.94); costs up to ~7,400 mil^2 of plane. PCBWay's 8 met everywhere.
- **8a / 9a PCBWay medium via class**: all 138 holes (ratio 8.9) and the 127 N rings (4.2).
- **10a grow too-small inner pads**: nothing on B. **11 copper text**: none on B.
- **12a mask to 4**: two webs between openings below 4: B.Mask H2.1 - J7.1 3.74 at (1263.7, 40.6); F.Mask H12's
  opening - the window beside it 3.80. No stubs in the windows (29 corner wedges 0.4-0.67 thick, <= 0.8 mil^2:
  zoom-level, as C's two). The 199 bridges are window pairs with copper gaps 5.08 (U3) - 14.47 (X1): they stay the
  original's windows.
- **13a JLCPCB openings >= 0.09 mm from other-net copper**: 24 in the JLCPCB build (23 faithful): C22.1 - TFC016 2.76,
  C20.1 - TBE001 2.67, C14.1 - TBA034 2.91, 17 U2 ball openings 3.01-3.53, C11.2 3.41, C1.2 3.43.
- **Hole clearance** (C's "smallest fix"): three GND vias' In1 pads near the NPTH (q2).
- **Connection width** (C: loops as documented rules): four In1 plane necks at VE012 / VE013 (1263, 154.4) / (1263,
  186.6) 3.50-3.73 (loops); F.Cu ZFW01 3.33 (probably the pinch at (119.4, 223)); ZFE01 3.83 (probably the (924.4,
  401.4) neck of an 88 mil^2 piece); **doubtful**: ZFE03's 3.81 not located (x 1237-1260, y 221-331).
- **14c**: four finishes.

## New kinds: questions for the user (recommendation first)

- **q1 VCW005 on In2, 3.55 at 4 mil**: (a) shrink VCW005's In2 pad 19.2 -> 18.3, as step 8 did for VCE017 / VCE020 /
  VCW007 [rec.] / (b) move T2004's 186-mil run at x 590.65 0.45 west (C's 1a) / (c) a variant exception. `q1_vcw005_In2.png`.
- **q2 GND via In1 pads near the NPTH**: VW031 7.53 from H12, VW021 7.64 from H8, VW014 7.77 from H7 (JLCPCB 7.87 /
  PCBWay 8): (a) shrink those three In1 pads to d 18.26 / 18.48 / 18.74 [rec.] / (b) move the vias 0.47 / 0.36 / 0.23 /
  (c) an exception. `q2_vw031_h12_In1.png` (the photo is ambiguous about the via's bulge into H12's cut-out).
- **q3 silk marks**: J6's 3.2-wide bar widened to 0.15 mm runs 2.95 into J6.1's opening ("silk clipped by mask"); the
  tool also strokes filled marks already wide enough (Q1's two 16 wide, U1 19.3, U4 22.0: each grows 2.95 per side):
  (a) widen only what is too thin: J6's bar to 5.9 toward +x (its edge kept on the opening), L3's dot to d 5.9; Q1 / U1
  / U4's filled marks as drawn (a small tool change) [rec.] / (b) accept the tool's result. `q3_j6_mark_FMask.png`.
- **q4 B.Cu horns over laminate** (kept by the user in step 8): at 4 mil they drop out ((314, 271) 58 mil^2, (996, 109)
  34 mil^2; laminate on the photo there): (a) let them go in the fab sets [rec.] / (b) restore them as 2a would.
  `q4_horn311_BCu.png`, `q4_horn997_BCu.png`.
- **q5 PCBWay PTH rings**: H4 / H5 6.3, TH1 6.15 (oval 62.0 x 53.6, drill 41.3): PCBWay normal 8 (18 um copper), medium
  6; TH2 9.4 and H1-H3 16.55 fine; JLCPCB's 5.91 met: (a) accept PCBWay's medium class, as the via rings (9a) [rec.] /
  (b) grow H4 / H5 / TH1's lands in the PCBWay set. `q5_pth_rings_H4_F.png`, `q5_pth_rings_TH1_F.png`.

## The faithful spec sheet's numbers (for fab.yaml)

- Vias: 138, hole 0.180 mm, tented both sides; 127 N outer 0.394 mm / inner pads 0.488 mm (VCE017 / VCE020 In2 0.475 /
  0.480, VCW007 In3 0.447); 11 L outer 0.447 / inner 0.523.
- Plated holes: H1-H3 drill 1.593 / land 2.433 mm; H4 / H5 1.019 / 1.339; TH1 1.049, oval land 1.575 x 1.361; TH2
  1.049 / 1.527 (+ an In3 pad). Unplated: H6-H13 0.75 mm.
- Finest track 2.76 (the N8 stubs); then TFC016 3.15, TFF001 3.54, then 3.94 (0.1 mm); classes 4.33 outer / 5.0 inner.
- Finest gap 3.55 (VCW005, the exception), then 4.00 (inner pads); outer 4.30 (F.Cu) / 4.42 (B.Cu).
- Finest necks: F.Cu N2 0.93, N7 0.94; In1 2.34; B.Cu 3.94.
- Copper to edge 16.35 (In1 / In4); F.Cu 20.80 (TH1).
- Outline 35.151 x 11.999 mm; corners top-left r 4.036 mm, bottom-left r 3.176 mm, right r 0.246 mm (ol9b kept the
  left arcs).
- U3's fingers: 18, 0.100 x 0.291 mm, pitch 0.229 mm, gaps 0.129 mm; wire-bond lands, no paste.
- Silk: top designators 12.5 tall / 3.0 stroke (13), bottom 13.0 / 3.1 (58), board text 26.6 / 4.9; lines from 2.9.
- Mask expansion 0-3.3 mil.

## Outside the probe's files

- `silk_min_line` (tools/variants.py) strokes filled shapes that are already >= 0.15 mm (q3).
- EXB03 excludes by zone, so it hides new In4 islands in the fab sets.
