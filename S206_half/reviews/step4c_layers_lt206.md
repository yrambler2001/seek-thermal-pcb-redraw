# Step 4c layer-count trial lt206, S206_half (2026-12-02)

Brief: `S_lt_common.md` + `S_lt206.md` (scratchpad). A sketch, not a drawing: no decision files, no draw.py. Work folder
`work\S206_half\views\lt206\`: `routes.yaml` (the routes as polylines, board mil), `measure.txt`; the draw / measure
script is S206_full's (`work\S206_full\views\lt206\sketch.py S206_half ...`), the same rules: trace 3 mil, >= 4 mil to
another net's via pad / trace, >= 20 mil inside the outline, TH1 / TH2 inner copper r 35, H1 ring drill + 8, H2 (NPTH)
drill + 8.

## The inner joins (names from the sense check sc206)
| No. | Net | Members (mil) | Pieces |
|---|---|---|---|
| 2 | CAM_VCC16 | V011 (262.7, 202.4) - V014 (78.3, 302.6) | 1 |
| 3 | CAM_VCC14 | V012 (252.9, 256.4) - V023 (83.0, 361.9) | 1 |
| 4 | +2V8 | V003 (582.5, 57.7) - V019 (41.7, 334.6); V019 - V041 already joined by R2 on B.Cu | 1 |
| 5 | FPA_EN | V005 (627.2, 116.7) - V018 (627.3, 310.6) | 1 |
| 6 | CAM_VCC2 | V031 (240.1, 404.1) - V039 (86.0, 479.4) | 1 |
| 7 | VIN_LDO | V007 (681.5, 137.7) - V029 (626.2, 389.3) | 1 |
| 8 | SHUTTER_B | TH2 (77.3, 555.1) - V024 (552.9, 358.2) | 1 |
| 9 | SHUTTER_A | TH1 (116.8, 241.0) - V027 (532.3, 373.6) | 1 |
| 10 | U3_VCC | V034 (302.2, 438.6), V045 (208.2, 531.8), V046 (410.8, 536.6) | 2 |
| 11 | CAM_DATA0 | V022 (231.3, 337.7) - V044 (270.7, 501.4) | 1 |
| 12 | CAM_PCLK | V017 (232.1, 305.5) - V047 (302.2, 557.3) | 1 |
| 13 | CAM_ARESET_N | V026 (232.3, 370.2) - V042 (387.2, 495.5) | 1 |
| - | X1_VDD | V006 (300.5, 124.1), no number (potting) -> a rail: here U3_VCC at V034 | 1 |

No inner trace needed: number 1 (19 vias) is GND, one net on the outer faces; V002 (GND by the F pour), V008 / V016 /
V021 / V028 (outer nets). Total: 13 joins, 14 route pieces.

**The brief's two vias.** **V036** (die-attach pad, F trace under the die) is already closed: B.Cu band L puts it on GND
(number 1, sense check odd 7); an inner join adds nothing (the plane may also join it; the X-ray ring is unreadable).
**V006** (X1's OE / VDD / C11.1) does need an inner join: the X-ray shows a dark band at x ~302 running straight down
from V006's ring to V034 (the reader's crops `xs206h\x_vert300_a.png` / `_b.png`, not listed as a path; neither face
has copper there), so the sketch joins V006 to U3_VCC (the sense check's candidate 3). CAM_VCC2 (the sister S304_half's
choice) or +2V8 have no X-ray line and would need a route past SHUTTER_A / the rails.

## The trial: 2 inner layers (4 copper) -- works
**In1.Cu = GND plane + 3 traces in clearance channels**:
- C1 FPA_EN: V005 -> x02's diagonal down-left -> down x 512 -> east at y ~300-305 -> V018. 368 mil.
- C2 U3_VCC: V045 -> V034, straight. 132 mil.
- C3 CAM_ARESET_N: V026 -> east under the die's left edge (y 372-382) -> down between V035 / V036 -> V042. 250 mil.
**In2.Cu = signal layer + GND fill**, 11 pieces:
- D1 SHUTTER_A: TH1 -> x01 up-right -> round V006's west and north -> east along y 104 under the potting -> down x 500
  -> V027 (734). D10 X1_VDD: V006 -> down x 302 -> V034 (315). D11 U3_VCC: V034 -> V046 (146).
- D8 CAM_DATA0 through the 13.1-mil V031 / V032 gap -> V044; D9 CAM_PCLK down x 286, between V032 and V034 -> V047.
- D5 CAM_VCC16, D6 CAM_VCC14, D7 CAM_VCC2 west through the capacitor-column gaps to V014 / V023 / V039.
- D3 +2V8 along the top (y 30, over H1) and down x 40 to V019; D4 VIN_LDO down x 665 to V029; D2 SHUTTER_B along the
  bottom (y ~620, under V049), up x ~570 to V024.

Measured (`measure.txt`): no crossing, no same-layer gap under 4 mil. Tightest: D1-V006 4.6, D11-V042 4.9, D8-V031 /
V032 5.0, D9-V032 5.2; nearest to the edge D2, 22.7. The plane's three channels are short open slits.

**Why the plane must carry traces**: the fan stacks V017 (12), V022 (11), V026 (13) top to bottom, but their targets lie
V044, V047, V042 west to east, so on one layer CAM_ARESET_N crosses CAM_DATA0 and CAM_PCLK. The only one-layer detour
(south round V044 / V047) then cuts SHUTTER_B's bottom path, and V045 -> V034 is cut off by CAM_PCLK's descent anyway.
Below the fan only two traces pass (V031 / V032 gap: one; V032 / V034: one). So C2 and C3 are required on In1; C1 is
there by choice (the X-ray's x02); a straight In2 FPA_EN down x 627 also fits. 4 inner layers (6 copper) not needed.

## X-ray check (and the sensor-side photo)
- **Fits**: x01 = D1 (a gap-trace-gap into TH1's ring). x02 = C1, and the F.Cu photo, contrast-stretched, shows the same
  soft stripe in the olive area (diagonal from V005's corner, then down x ~512): the only inner feature telegraphed
  through the sensor side (`sketch_In1_Fstripe.png`), so the layer next to F (In1) gets it. The x ~302 band = D10.
  p01 (copper on the inner layers in the fan region, every fan via cleared) fits a plane plus a fill that join no fan
  via.
- **Does not fit / doubtful**: the F stripe's vertical seems to go on below y 300 (toward V027's level) and C1's east
  leg (x 565-600, y ~305) shows no stripe: x02 may be another net or a plane slot (the reader's reading). The plane
  joins few GND vias: p02 reads possibly-on only V001, V043, V048, V049 (unreadable V002, V004, V009, V010, V036, V037,
  V038), the capacitor-column and fan GND vias cleared: odd for a GND plane, not a contradiction (GND is complete on
  the outer faces).
- **Not checkable (blind)**: D2 along the bottom (U3 and the B pattern), D3 (top-left pours, H1, potting), D4 (P3),
  the rails (left pours), D1's east run (potting), C3 under the die.

## Proposal
**4 copper layers**: F.Cu / In1.Cu = GND plane + FPA_EN (x02), CAM_ARESET_N, U3_VCC (V045-V034) channels / In2.Cu = 11
signal pieces in a GND fill / B.Cu. Reason: every join, X1's supply included, routes on 2 inner layers within the rules;
the plane needs only two short islands (C2, C3) for the fan's order. Routes: 14 (3 on In1, 11 on In2), ~4.9 in in all.
Doubtful joins: X1_VDD's rail (U3_VCC from the X-ray band; the sense check's question 1 decides); x02's net and its
lower end; SHUTTER_A's run under the potting (not seen); SHUTTER_B's bottom path (not seen); which GND vias the plane
joins.

## Sketches (`work\S206_half\views\lt206\`)
`sketch_In1_xray.png` (In1 orange over the X-ray), `sketch_In2_xray.png` (In2 magenta), `sketch_both_BCu.png` (both
over B.Cu), `sketch_In1_Fstripe.png` (C1 over the contrast-stretched F.Cu photo). Vias labelled `id#number`: number 1
green, other numbers cyan, unnumbered grey.

## The orchestrator (2026-12-02)
- Accepted: proposal 4 layers. New: an X-ray band V006 -> V034 (U3_VCC, the flash supply) closes X1's supply group: for the S2 page with the sense check's question 1 (X1's supply).
