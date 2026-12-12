# Step 4c layer-count trial lt206, S206_full (2026-12-02)

Brief: `S_lt_common.md` + `S_lt206.md` (scratchpad). A sketch, not a drawing: no decision files, no draw.py. Work folder
`work\S206_full\views\lt206\`: `routes.yaml` (every route as a polyline, board mil), `sketch.py` (draws them on a view.py
crop and measures; decides nothing), `measure.txt`, `enh.py` (the mean of the two X-rays, blurred, CLAHE; display only).
Rules used: trace 3 mil; trace edge >= 4 mil from another net's via pad (inner pad = the via's outer pad) and from
another trace; >= 20 mil inside the outline; TH1 / TH2 inner copper r 35 (X-ray p04); H1 / H2 / H3 inner ring drill + 8.

## The inner joins (the numbers minus the outer copper; names from the sense check sc206)
| No. | Net | Members (mil) | Pieces |
|---|---|---|---|
| 2 | CAM_VCC14 | V012 (227.6, 239.7) - V040 (87.2, 407.1) | 1 |
| 3 | CAM_VCC16 | V010 (236.7, 192.3) - V027 (88.9, 340.5) | 1 |
| 4 | CAM_VCC2 | V034 (259.9, 372.8) - V048 (87.2, 478.1) | 1 |
| 5 | U3_4 | V033 (234.6, 372.4) - V044 (400.8, 437.5) (a lone probe via) | 1 |
| 6 | CAM_ARESET_N | V030 (211.1, 357.0) - V029 (537.3, 347.8) | 1 |
| 7 | CAM_MCLK | V016 (216.4, 279.6) - V015 (537.6, 269.2) | 1 |
| 8 | +2V8 | V003 (581.9, 57.3) - V026 (38.0, 342.7); V026 - V046 already joined by R2 on B.Cu | 1 |
| 9 | FPA_EN | V007 (607.2, 134.2), V022 (537.4, 308.7), V043 (300.8, 437.3) | 2 |
| 10 | SHUTTER_B | TH2 (78.7, 553.8), V055 (350.5, 559.3), V031 (565.9, 357.5) | 2 |
| 11 | SHUTTER_A | TH1 (117.9, 239.4), V036 (537.3, 387.3), V054 (164.7, 539.2), V056 (400.5, 559.2) | 3 |
| 13 | VIN_LDO | V008 (644.8, 136.3) - V037 (565.7, 389.2) | 1 |

No inner trace needed: number 1 (20 vias) and the 9 unnumbered vias are GND, already one net through the component-side
pour; numbers 12 (V057), 14 (V023), 15-18 (V018, V021, V024, V025) are one via each. **Ground**: 29 vias; the X-ray's p01
joins exactly the 9 unnumbered ones (V001, V013, V032, V038, V039, V047, V053, V059, V060): a GND plane, put on In1.
Total: 11 numbers, 14 route pieces.

## The trial: 2 inner layers (4 copper) -- works
**In1.Cu = GND plane** (the 9 vias) **+ 3 traces in clearance channels**, each one an X-ray path:
- A1 SHUTTER_A: TH1 -> x03 up-right -> round H2's south side at r 50 -> x04 east along y 177 -> down x 490 beside J1's
  land column -> V036 -> x07 (down x 507, then south-west) -> V056. 932 mil.
- A2 FPA_EN: V007 -> x05 down-left -> down x 503 (13 mil east of A1) -> V022. 258 mil.
- A3 SHUTTER_B: TH2 -> x02 (east along y 585.5) -> V055. 304 mil.
**In2.Cu = signal layer + GND fill**, 11 pieces:
- The bus x06 = 3 traces at 8 mil pitch: B4 CAM_ARESET_N (V030 -> x08 down-right -> east along y 470 -> bus, NW trace ->
  V029), B8 SHUTTER_A (V054 -> x01 east along y 543 -> bus -> V036), B9 SHUTTER_B (V055 -> bus -> up through the 13.3-mil
  V036 / V037 gap -> V031). V055 is the layer change of SHUTTER_B (x02 on In1, the bus on In2).
- B5 U3_4: V033 -> x08's second line -> east along y 455 (under V043) -> V044.
- B3 CAM_MCLK along y ~272 and B7 FPA_EN V022 -> V043, both under the die.
- B6 CAM_VCC2 leaves V034 northward out of the V025 / V033 / V034 pocket (V033-V034 leave 10.2 mil, V034-V038 8.5: no
  trace fits), then west between V016 / V021 and V020 / V028 to V048; B10 CAM_VCC14, B11 CAM_VCC16 west to V040 / V027.
- B2 VIN_LDO down x 632 through the P3 area to V037; B1 +2V8 along the top (y 30 over H1, y 62 under V001), down x 58
  between V017 and V019 to V026.

Measured (`measure.txt`): no crossing, no same-layer gap under 4 mil. Tightest: A1 to H2 4.6 (H2's inner ring
assumed), B6-V021 4.7, B9-V036 / V037 5.2, B5-V043 5.4; nearest to the edge B1, 28.5. The three In1 channels are open
slits (no closed loop): the plane stays one piece with all 9 vias.

**Why not one signal layer over a clean plane**: on one layer A1's descent at x 490 is a wall that B3, B7 and B4's end
must cross; A2 crosses B3; x07 (V056 -> V036) crosses B9, because V056 lies south-east of V055 while V036 lies west of
V031; x08 (B4 / B5) crosses the X-ray's x09. Re-routing TH1 down the (blind) left side and FPA_EN by the east side
removes A1's wall and A2, but x07 still needs the plane layer (one island at least) and x03 / x04 / x05 are then left
unexplained. 4 inner layers (6 copper) are not needed.

## X-ray check
- **Fits**: the plane's 9 joined vias = p01's joined list; every numbered via sits in a clearance (cleared list).
  x01, x02, x03, x04, x05, x06 (3 traces; the reader saw 3-4), x07 and two lines of x08 are all used, each by the net
  whose vias it touches; x02 + bus meeting at V055 (no outer copper) fits a layer change; x08 crossing x09 fits two
  layers of traces, both inside pour, as the reader saw.
- **Does not fit / unexplained**: x09 (x 370, y 360-500, no via at either end) is not used: on In1 it would be a
  fourth channel with no ends (or a plane split); p02 (y ~512) and p03 not used. **+2V8 (B1) is not seen anywhere**,
  though the top strip is readable (no gap pair there), and through the blind areas it cannot pass the fan in the
  rails' order: its true path is unknown (a pour area instead of a trace is possible). The thermal-spoke vias the
  reader left undecided are GND either way.
- **Not checkable**: which inner layer holds the plane (no depth separation in the X-rays); B3 / B7 under the die;
  B6 / B10 / B11 in the fan and the left capacitor column; the bus's north-east ends among the J1 vias.
- V054 and V056 each end one trace (B8, x07): stubs like V044 (probe vias?).

## Proposal
**4 copper layers**: F.Cu / In1.Cu = GND plane + the SHUTTER_A, FPA_EN and SHUTTER_B (x02) channels / In2.Cu = 11
signal pieces in a GND fill / B.Cu. Reason: every join routes on 2 inner layers within the rules, and the X-ray itself
shows exactly two layers of traces in pour (x08 x x09, x02 / bus at V055). 6 only if the plane must carry no trace.
Routes: 14 (3 on In1, 11 on In2), ~5.4 in in all.
Doubtful joins: +2V8 (unseen route); SHUTTER_A's arc round H2 and its descent beside J1 (hidden); x05's top end (V007
read; V003 possible); the bus's ends at V029 / V036 / V031; x09 unexplained; the In1 / In2 order.

## Sketches (`work\S206_full\views\lt206\`)
`sketch_In1_xray.png` (In1 orange over the averaged X-ray), `sketch_In2_xray.png` (In2 magenta), `sketch_both_BCu.png`
(both over B.Cu). Vias labelled `id#number`: number 1 green, other numbers cyan, unnumbered grey.

## The orchestrator (2026-12-02)
- Accepted: proposal 4 layers (In1 ground plane with three traces in cleared channels, In2 signals), for the S2 page.
