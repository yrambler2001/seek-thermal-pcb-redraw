# Step 4a vias: drafter vs206h, S206_half (2026-12-02)

Brief: the orchestrator's `S_v4_common.md` + `S_v4_vs206h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work vs206h`; scripts `work\S206_half\vs206h\`.

`S206_half\decisions\vias.yaml`: **49 vias (V001-V049), one type, all through.** One deviation from the brief: the
three vias under the potting (PV1-PV3) are placed from their F.Cu rings, not from the X-ray barrels: the potting is on
the component side only, and the sensor-side photo shows all three rings clean. Each note keeps the X-ray and
screenshot positions.

**Type V = 49** (ring ~17.4, finished hole ~7.9): `drill: 7.9`, `dia: 17.4` on every via; none clearly different. Five
vias on the sensor side's exposed tinned copper (V001, V002, V004, V010, V038) show a smaller F hole (6.6-7.5, the
tinned rim); their B holes (7.7-7.9) and rings are normal.

**Type statistics** (`measure.py circle`, the 11 vias clean on both faces: V018, V022, V024, V027, V029, V034, V039,
V042, V044, V046, V047; no relief, not under the potting, F fit error <= 2 px with >= 55 rays, B <= 1.5 px with >= 50):

| | F.Cu median (range) | B.Cu median (range) | Written (mean of faces) |
|---|---|---|---|
| Hole | 8.24 (8.07-8.37) | 7.56 (7.13-7.69) | drill 7.9 |
| Ring | 17.04 (16.68-17.89) | 17.71 (17.43-17.98) | dia 17.4 |

- On F the 9 vias whose gold pad sits free inside a larger mask opening read 17.00 (16.68-17.15). Where the pad edge
  runs under the mask the F ring fit reads 0.5-1.5 larger (the mask's light rim); the centres still agree with B.
- All vias: F hole median 8.24 (n 49), B hole 7.45 (n 46).

**F-B agreement** (F ring - B ring, B through `canvas_B`): the 11 clean vias dx -0.04 +- 0.15 (max 0.28), dy -0.31 +-
0.21 (max 0.60); all 46 vias with a B ring within 1.07. dy drifts across the board: ~+0.4 top-left, +0.6..+1.1 on the
thermal-relief column at x 165, -0.5..-0.9 at the right and bottom: the constant `canvas_B` leaves ~1 mil of tilt in y
(not changed; for the registration's owner).

**Positions**: all 49 from F.Cu ring centres (none from B.Cu or the X-ray). Seven with a restricted fit (in each note):
V004 (threshold 215, neck excluded: the default caught the tinned rim); V011, V013, V016, V021, V028 (the trace's sector
excluded); V020 (red channel; grey fit error 7.2 px).

**The three vias under the potting** (F.Cu):

| Via | F ring | X-ray barrel offset | The user's screenshot (fx3c) offset |
|---|---|---|---|
| PV1 = V006 | (300.46, 124.09) | 0.5 | (+0.2, +0.6) |
| PV2 = V008 | (372.10, 145.46) | 0.4 | (+0.7, +0.2) |
| PV3 = V002 | (412.68, 59.14) | 1.1 | (+0.6, +0.5) |

No further barrel under the potting (the X-ray shows only X1's, C11's and R1's lands besides PV1-PV3; F.Cu no other
ring). No via under the die (neither B.Cu nor the X-ray shows a barrel there).

**Vias in or touching a land**: none inside a land. Three touch a land on B.Cu (the drawn ring overlaps the land edge by
0.3-0.5; the sanded photo shows copper joining them): V003 - C8.1 (-0.48), V004 - C8.2 (-0.31), V005 - R5.2 (-0.37).
Nine more sit 0.9-2.0 from a land on B (the six relief-column vias at x 165 beside C1 / C2 / C5 / C4 / C7 / C6 pad 2,
V039 by C6.1, V007 by C3.2, V001 by C8.2); V003 / V004 are also 2.5 / 2.6 from U2.1 / U2.2.

**Blind / buried candidates**: none. Every via has a ring and hole on F.Cu and an X-ray barrel; all but PV1-PV3 also a
ring and hole on B.Cu (the potting hides B there).

**Not vias**: B.Numbers has 45 dots: 43 on vias, TH1 (9), TH2 (8); V016, V021, V028 have no dot. On the X-ray the dark
specks inside X1's lands (~(394, 108), (398, 157)) and the elongated marks in the die area are not barrels (no anti-pad
ring, nothing on F.Cu).

**Doubtful places**:
- V004 (617.14, 57.88): the B ring lost in traces (19 rays), F-B (-0.72, -0.95); the drill (+0.7, +1.0) off the F ring.
- V011 (262.71, 202.39): the drill 1.4-1.7 above the ring centre on both faces.
- V048 (157.15, 592.41): thermal relief, F fit error 6.3 px, F-B dy +1.07; four diagonal edges give (157.10, 592.31).
- V015 (164.99, 302.22), V020 (165.07, 337.94): thermal reliefs, F-B dy +0.93 / +0.90.
- V028 (212.13, 386.36): F-B dx -0.86.
- V014 (78.28, 302.59): a second dark ring inside the F hole (something in the hole); the ring itself clean.

**Build** (`draw.py S206_half --work vs206h --drc`): readback 0, no PROBLEM lines; DRC 59 / 0: drill_out_of_range 49
(every via: the board's minimum hole 8 vs 7.9, step 8), annular_width 1 (H1, known), hole_clearance 3,
solder_mask_bridge 3, via_dangling 3 (V003 / V004 / V005 touching C8.1 / C8.2 / R5.2: hole-to-land 4.3-4.4, each joined
on B only).

**Check images** (`work\S206_half\views\vs206h\`): `chk_F.Cu.png`, `chk_B.Cu.png`, `chk_XRay.png`, `chk_B.Numbers.png`
(whole board, labels: every drawn via on a photo via / barrel and every photo via / barrel drawn), `chk_C8R5_BCu.png`,
`pot_xray_fcu.png` (the potting area, X-ray beside F.Cu), the scan tiles `t00..t22_FBX.png`.

## The orchestrator (2026-12-02)
- PV1-PV3 from the F rings: accepted (the brief wrongly assumed no copper photo shows them; the F ring is the design
  position by the rule).
- The ~1 mil y tilt left by the constant `canvas_B`: noted for step 5 (B.Cu tracks); a linear term may be fitted on the
  final vias then, as A-D's per-layer fields. Not changed now.
- `drill_out_of_range`: the board's minimum hole is a step-8 rule. V003-V005 touching lands: for the readers.
