# Board B step 9: tracks / vias variant drafter v9tb (2026-12-01)

Opus; ~207k tokens, 64 tool calls. The drafter's final report (saved by the orchestrator). Files
`B/decisions/variants/jlcpcb.tracks.yaml` / `pcbway.tracks.yaml`: four via entries each (one changed inner pad per via)
and one rule-removal entry; no track changed (the probe found nothing to nudge); the faithful set untouched. q5a:
nothing to draw.

## q1a: VCW005's In2 pad (CAM_PCLK, (606.3, 69.0)), both fabs

- Pad d 19.2 -> **18.24**: CAM_FRAME's track T2004 at x 590.65 has its near edge 13.15 from the via centre; the largest
  pad keeping 4.00 is 18.30, kept a 0.03 margin as C's nudges: the gap **4.03** (was 3.55).
- The faithful set's exception `clear_VCW005_In2` left out of both fab sets.
- The In2 teardrop toward T2006 still sits on the smaller pad (105.2 mil^2, 60.0 on the pad; before 107.8 / 62.5).

## q2a: the three GND vias' In1 pads near the NPTH (0.75 mm holes; a 0.03 margin each)

| via | NPTH | was | JLCPCB (min 7.874) | PCBWay (min 8.0) |
|---|---|---|---|---|
| VW031 | H12 | 7.53 | d 18.45 -> 7.905 | d 18.19 -> 8.035 |
| VW021 | H8 | 7.64 | d 18.67 -> 7.908 | d 18.42 -> 8.033 |
| VW014 | H7 | 7.76 | d 18.92 -> 7.905 | d 18.66 -> 8.035 |

- At exactly 8.00 PCBWay would allow 18.26 / 18.48 / 18.74 (the probe's sizes); JLCPCB keeps ~0.26 more.
- The In1 plane's own fill already stays 9.37 from each hole: only the part of each pad poking past that fill toward
  the hole gets smaller (copper toward the hole now ends at r 9.09-9.45 instead of 9.6). The reliefs at VW014 / VW021
  start from their 22.5 disc: unchanged. Other layers unchanged.

## Builds (`--work v9tbj` JLCPCB, `--work v9tbp` PCBWay)

| check | JLCPCB | PCBWay |
|---|---|---|
| readback | 0 | 0 |
| DRC | 14 connection width | the same 14 |
| unconnected | 0 | 0 |
| excluded as decided | 6 | 6 |
| trackcheck In1 / In2 | 1 / 11 joined | 1 / 11 joined |

The 14 connection-width items are the pour drafter's (v9zb); no extra join, nothing loose; gaps re-checked on the
readback geometry (shapely). The silk item disappeared in the final rebuild (v9mb's tool change, not v9tb's).

## Doubtful (zoom-level, no question)

- VCW005 In2: the photo pad reads r ~9.9 (the original's own gap tighter); the fab-set pad's edge ~0.5 inside the
  photo's toward T2004.
- VW031 / VW014 In1: the photo shows laminate where the old 19.2 pad poked past the plane's cut-out: the smaller pads
  are closer to the photo.
- VW021 In1 (~(49-51, 328-334)): the photo's copper reaches ~1.5-2 further toward H8 than the drawn plane fill, in the
  faithful set too (a step-6 matter; left).

Crops `work/B/views/v9tb/` (photo | probe build with the 19.2 pads | JLCPCB | PCBWay, a cross in the gap):
`v01_vcw005_In2.png`, `v02_vw031_h12_In1.png`, `v03_vw021_h8_In1.png`, `v04_vw014_h7_In1.png`.
