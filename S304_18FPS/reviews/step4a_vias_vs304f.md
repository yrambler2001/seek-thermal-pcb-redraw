# Step 4a vias: drafter vs304f, S304_full (2026-12-02)

Brief: the orchestrator's `S_v4_common.md` + `S_v4_vs304f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work vs304f`; scripts `work\S304_full\vs304f\` (`gen.py` holds the per-via choices).

`S304_full\decisions\vias.yaml`: **67 vias (V001-V067), all through, no nets.** No blind / buried candidates: every via
shows a hole on both faces and an X-ray barrel.

**Count by type**
- **S (small drill)**: 56, drill 6.9, ring 16.4.
- **L (large drill)**: 11, drill 8.6, ring 19.6. Four with a visible ring (V011, V021, V061, V064); seven in the pours
  on both faces, no ring on either (V001-V003 at the top, V060, V063, V065, V066 bottom right): typed L by the drill.

**Type statistics** (median [range] n; circle fits rms <= 2 px, >= 29 rays)

| Type | Hole F | Hole B | Ring F | Ring B |
|---|---|---|---|---|
| S | 7.26 [7.16-7.43] n 28 | 6.45 [5.86-7.19] n 49 | 17.26 [15.75-17.96] n 41 | 15.51 [15.10-16.33] n 42 |
| L | 8.80 [8.57-8.99] n 11 | 8.46 [8.06-8.82] n 11 | 20.63 [20.02-21.15] n 4 | 18.51 [18.38-18.78] n 4 |

- S F holes count the open vias only: on 23 S vias the mask covers the hole on the sensor side; the others show a gold
  annulus inside the ring (may matter for step 7).
- F.Cu is seen through the mask: the ring's outer edge read at threshold 95 (between the ring under the mask ~121 and
  the clearance ~70); the default threshold gives S 16.76; on L the spokes spoil it.
- F reads every ring 1.3-2.1 larger than the sanded B (the mask's bright rim over the copper edge). Drill and ring
  written as the means of the faces (the brief); the orchestrator may pool (C: 16.25 for both its drills, 18.5 large).

**Positions**: 45 from the F ring's outer edge at threshold 95; 1 default threshold (V029); 4 at threshold 105 / 85
from the hole centre (V007, V010, V014, V024); 10 from the bright mask rim over the ring edge (concentric; inner edge
V013, V017, V019, V022, V037, V038, V050, V054, V059; outer edge V049); 7 field vias at the F hole centre. None from B.Cu
or the X-ray.

**F - B agreement** (B ring - F ring), 39 vias clean on both faces: mean (+0.01, -0.12), sd (0.21, 0.22), max 0.70
(V023 -0.64, V058 -0.68 in y). The 7 rim-placed vias with a clean B ring agree within 0.5. E.g. V046 F (185.70, 386.64) /
B (185.58, 386.65); V051 (233.15, 418.83) / (233.22, 418.89); V062 (166.20, 509.95) / (165.99, 509.97).

**Vias in or touching lands** (drawn ring to drawn pad on B.Cu, mil; negative = overlap)
- In P3's corner retention tabs (P3.MP): V014 -4.1, V015 -4.5, V053 -3.9, V054 -3.8.
- In the GND pour beside the left caps' pad 2: V026 (C1.2), V035 (C2.2), V043 (C5.2), V049 (C4.2), V055 (C7.2), V059
  (C6.2), each -2.2..-2.4.
- Touching P3 lands through via necks: V030 (P3.12) -0.01, V047 (P3.22) -0.41, V024 (P3.7) +0.08.
- Under 3 mil: V018-P3.2 +0.39, V042-P3.18 +0.49, V052-P3.MP +0.49, V048-R2.7 +0.50, V040-P3.15 +0.58, V031-P3.11 +1.38,
  V007-C3.1 +1.55, V008-R5.2 +1.59, V005-C9.1 +1.60, V006-C9.2 +1.60, V058-C6.1 +1.83, V034-C2.1 +1.96, V004-C9.2 +2.06,
  V009-C3.2 +2.37 (with the drawn ring 16.4; the photo's B ring is 15.5, so the real gaps are ~0.45 larger per side).

**Not vias**: a small white dot under the die at ~(484, 245) (no barrel ring, no B hole); dark cross-shaped bars under
the die ~(380-450, 280-357) (not round, no hole: structure in / under the die). Of the user's number dots only TH1 ("5")
and TH2 ("8") are not on vias.

**Doubtful**
- V004 (645.7, 35.7): the X-ray shows a light disc ~14 across without the dark ring of the other barrels (top-right,
  where the faces' scale difference smears); a hole on both faces: drawn through. Its B ring merges with copper.
- V010 (255.9, 175.6): noisy F readings (a neck, H2's ring near): threshold 85; B - F (-0.23, -0.52).
- V049 (165.9, 404.8): only the rim's outer edge fits clean; the inner edge (165.29, 404.44), 0.6 / 0.4 away; B merges.
- V067 (205.4, 606.8): the default threshold caught the gold / copper boundary (r 8.02, 0.74 lower in y); 95 and 120
  agree; B (205.35, 606.43).
- V023, V058: F and B ~0.65 apart in y.
- The 7 field vias: at the hole (which sits up to ~1.2 off the ring on other vias); their ring assumed from L.

**Build** (`draw.py S304_full --work vs304f --drc`): no PROBLEM lines, readback 0; DRC 93 / 0: 56 drill_out_of_range
(S below the default 8 minimum; rules not set yet), 13 hole_clearance (the six cap-pad-2 vias, the four P3.MP vias, the
vias at P3.7 / 12 / 22), 12 solder_mask_bridge (the same), 12 via_dangling.

**Check images** (`work\S304_full\views\vs304f\`): `chk_all_F.Cu.png`, `chk_all_B.Cu.png`, `chk_all_XRay.png` (every
drawn via on a photo via and every photo via drawn), `xray_all.png` (one X-ray crop per via), `tile_a..i.png` (F | B).

## The orchestrator (2026-12-02)
- Ring sizes: pooled across the boards after the reviews (the sanded B ring is the copper's edge; F through the mask
  reads the rim larger).
- Minimum hole / via rules: step 8.
