# Edge pours on the v3 photos: drafter es (A and D, 2026-11-26)

Saved by the orchestrator. Drafter es measured every edge-following pour / plane edge on both boards (a sampler once
per mil along each zone outline, the KiCad fill edge vs the photo's copper-to-laminate step on the same normal, only
where the fill edge is the outline itself; agrees with `measure.py edgeline` within ~0.1 mil). Positive = the photo's
copper reaches further out than drawn. Helper scripts / samples: `work/A/views/es/` (edges_es.py, props.py,
samples_A.csv), `work/D/views/es/samples_D.csv`.

## Measured (mean per side, mil)
- A: top +1.92..+2.58 on all six layers (falls slightly to the right); bottom -0.77..+0.13; left -0.49..+1.29;
  right -0.55..+0.56; corner arcs not circular on the photo (TR upper half -2.0..-2.8 on F.Cu / In2 / B.Cu).
  rms 1.36.
- D: top -0.23..-2.00 (mean -1.23); right +0.46..+1.55 (mean +0.82); left -0.18..+0.80; chamfer -0.4..-0.85 (In1
  -2.16); notches / steps / tongue / tip within +-0.5 (artefacts left out: In2 tongue L -5.6, In4 right dent +4.1 ...).
  rms 0.95.

## Proposals (rms after)
- One inset change per layer: A 1.20 (cannot fix top vs bottom), D 0.94.
- Per side and layer: A 0.67, D 0.49 (left / right not symmetric: copies per-layer quirks).
- The same per-side change on all layers: A 0.81 (top only: 0.90), D 0.62 (sides tied: 0.66).
- Recommended and chosen by the user: A top out 2.0 on all layers; D top in 1.2, both body sides out 0.5 (mirrored),
  on all layers.

## Done (es, second round)
- A: top line pours 17.08 -> 15.08, planes 20.40 -> 18.40; the top corner arcs keep r 62.92 / 59.60, centres y 80 -> 78
  (ZF02, Z2N01, ZB01, ZB05, Z3N01, ZP01, ZP02); Z3N01's east end slid along its free edge to (342.859, 15.08).
  B.Cu pour ends at the J3_8 run: sliding them would have left a 2.96-wide band above J3_8 (> the 3-mil minimum) drawn
  ~8 mil past the photo's copper end, so ZB01 / ZB05 end where the photo's copper ends: (335.3, 15.08) / (519.9, 15.08).
- D: every layer's shape: TR arc centre (562.272, 76.444) -> (562.772, 77.644); bottom body corners' centres x 563.518
  / 75.169 -> 564.018 / 74.669 (a 0.5 flat into the unchanged notch corners); the pours' chamfer-to-top blend refitted
  tangent, same radius, centre (115.492, 15.837) -> (114.292, 17.037); the planes' sharp chamfer corners slid along the
  unchanged chamfer; free edges meeting a moved line slid onto it (ZF01's VL022 pocket, ZI301's right end, In4's split
  edges / step); the fab variants' own ZP01 copies edited the same way (v10's chamfer near VU010 kept).
- Builds: private A / D and all four variants DRC 0 / 0, readback 0; fill check: A only gained inside the moved strips,
  D lost ~590 mil^2 per layer along the top and gained along the sides; one D F.Cu piece (x 610-628, y 183-212) now joins
  the main pour along the right edge over the GND track TGF002 (no new copper beyond the track).
- Re-measured: A rms 0.88 (top +0.19, bottom -0.38, left +0.62, right -0.24; TR arc -1.94, F.Cu / In2 / B.Cu upper
  half -3.4..-3.9: the photo's corner, one radius kept); D rms 0.68 (top -0.03, right +0.33, left -0.28, chamfer -0.85
  unchanged). PCBWay's 0.25 mm edge rule clips D's side pours on B.Cu / In2 / In3 (DRC clean).

## Orchestrator (2026-11-26)
Adopted; crops checked (A In2 top, A B.Cu ZB05 end, D B.Cu top / right, A F.Cu TR corner) and sent to the user. Shared
builds: all six DRC 0 / 0, fab files regenerated, gerbcheck = design.
