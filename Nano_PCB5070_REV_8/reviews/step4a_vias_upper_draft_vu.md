# Board D step 4a: vias, upper part (y < 350) -- drafter vu's report (2026-11-24)

Saved by the orchestrator from the drafter's final message. File: `D/decisions/vias/upper.yaml`, 74 vias
VU001-VU074.

## Result
- 74 vias, one type, all through (hole or plated barrel on all six layers on six-layer crops of every via; no hole on
  an inner layer without one on F.Cu / B.Cu): no blind / buried via. Valid YAML, ids unique, closest pair 19.1 mil.
- Found with `measure.py holes` on all six layers (blobs cross-matched between layers) plus a visual scan of 15 tiles
  on F.Cu and on B.Cu; every via checked by eye on all six layers. One real via missed by the blob finder: VU064
  (528.8, 292.2) (light-filled F.Cu hole).

## Via type (27 vias free on both outer faces)
| | F.Cu | B.Cu | written |
|---|---|---|---|
| ring outer d | median 15.81, IQR 15.69-15.84 | 15.81, IQR 15.63-15.92 | dia 15.8 (mean of the medians) |
| visible plated hole d | median 5.62 | 5.74 | drill 5.7 (mean 5.68) |

- Unlike board A, F.Cu does not read smaller than B.Cu here.
- Drilled hole (the barrel's outer edge on the inner layers): d ~9.0 (8.85-9.31 by layer).
- Drill minus ring: F.Cu (+0.51, +1.08) (IQR x 0.46-0.72, y 0.98-1.18); B.Cu (-0.64, +0.15); the same over the half,
  each hole scatters ~0.3.

## Positions
- 63 vias: the F.Cu ring centre (`measure.py circle`); horizontal / vertical chords agree within 0.32 (median 0.1).
- VU055 (516.2, 259.9): from chords (the circle fit failed on its light-filled hole).
- 10 vias with the ring hidden on both faces: the F.Cu drill centre minus the local drill-vs-ring offset (mean of the
  4 nearest free vias, named in each note): VU001, VU010, VU019, VU030, VU039 (the stitching column at x ~42), VU057,
  VU058, VU065 (in the F.Cu pour beside C22.2), VU073 (at the edge of land C9.2), VU074.
- None placed from B.Cu: every via with a hidden F.Cu ring also has a hidden B.Cu ring.

## Inner-layer pattern (15 sample vias)
- In1 / In4 (planes): joined through a 4-spoke thermal relief (diagonal spokes, relief inner d ~23.4) or in an
  anti-pad without a pad (In1 d 23.5, In4 d 23.9; barrel only inside).
- In2 / In3: an unconnected via sits in an anti-pad (d 25.2 / 24.9) without a pad; a connected via has a pad (~17.8-19.1,
  measured with the trace on it); some sit solid in an In2 / In3 pour.
- On every inner layer the anti-pads / pads sit ~3 mil off the drilled hole: (-3.1, +0.6) In1, (-3.4, +0.5) In2,
  (-3.2, +1.5) In3, (-2.4, +0.4) In4. A registration fitted on the inner artwork against the F.Cu rings takes this in.
- For the registration fit (B.Cu hole minus F.Cu hole): (-1.4, +1.3) top-left, (0, +0.35) top-right, (-1.1, +0.45) at
  (0, 350), (+0.2, -0.5) at (640, 350); the In4 holes sit ~+2 in x from F.Cu.

## Doubtful places
- The 10 drill-based positions carry ~0.3-0.5 of drill-wander uncertainty.
- Fits on part of the ring: VU064 (528.8, 292.2) (ring merges east into the neck to C22.1), VU072 (531.5, 337.7)
  (east into the neck to C9.1).
- x readings 0.2-0.3 off from an off-centre chord: VU063 (453.2, 287.5), VU024 (230.8, 168.6): below noise, the circle
  values kept.
- Stained holes: VU059 (234.3, 294.6), VU047 (580.8, 245.0), VU074 (26.6, 345.8) (its centre holds within 0.1 at three
  thresholds).
- VU001 on In2 sits in a light strip, probably joined (uncertain; does not affect the via).
- VU013 (197.7, 137.6): no copper beyond its ring on F.Cu or B.Cu; pads only on In2 and In3.
- In land U5.5: VU016 (504.6, 136.1); its F.Cu ring is free; the B.Cu hole at (504.81, 137.05), d 5.9.

## Rejected candidates
- F.Cu-only blobs d 13-14: (49.9, 110.3) an irregular dark pocket in the pour between C8.1 and C8.2; (598.3, 275.2) /
  (598.5, 302.5) the two lens-shaped relief gaps N and S of C22.2 / VU065.
- B.Cu-only blob (303.2, 147.5) d 9.6: a dark notch at a copper edge, not round, nothing on the other layers.
- F.Cu blob (357.3, 233.1) d 3.1: a stain on the rim of VU044's hole.
- Near the line, left to the lower drafter: F.Cu holes (139.53, 352.95), (103.30, 354.05) (rings ~1 mil higher: still
  the lower half).

Crops: `work/D/views/vu/` (six-layer montages `m01..m19.png`, position checks `chk1.png`, `chk2.png`).
