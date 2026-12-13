# Step 6 (S3c) draft, S304_full -- drafter d3c304f (2026-12-02)

Teardrops, pour rules, the F.Cu / B.Cu GND pours with their areas and keep-out, the In1 GND plane, the via / pad joins.
Private build `--work d3c304f`. Helper scripts (they only batch measure.py-style readings at points / lines I chose, or do
arithmetic on my numbers) in the scratchpad folder `d3c304f\`: `tdj.py` / `tde.py` / `trial.py` / `gstat.py` (teardrop cuts
and trials, after board B's tdb), `hscan.py` (grey edge crossings along chosen lines), `gbedge.py` (the same by colour on
the masked F.Cu), `vclass.py` (copper / bare at 8 directions round each GND via), `xrad.py` / `xspk.py` (X-ray radial /
angular readings), `keyholes.py` (keyhole outlines from my measured edges), `mkzones.py` + `zdefs.py`, `mkjoins.py` +
`jdefs.py` (they format my decisions into the YAML files), `fzc.py` (a colour zonecheck for the masked F.Cu, see Checks).

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` | the `teardrops:` key only (classes via / round / rect, each with its evidence note) |
| `decisions/teardrops/main.yaml` | 60 (TD001-TD012 the cap links' own class; TD013-TD056 `false`: L1-L3 and U3's bond lands; TD057-TD060 `false`: TH1 / TH2 / TP2 / TP17, the keyholes) |
| `decisions/rules.yaml` | 11 zone-only rules (7 outer, 4 In1) |
| `decisions/zones/fcu.yaml` | 3: ZF01 GND pour (2 holes), ZF02 supposed copper under the die, ZF03 keep-out (bond-land window) |
| `decisions/zones/bcu.yaml` | 3: ZB01 GND pour (11 traced holes), ZB02 FLAG+ keyhole TH2-TP2, ZB03 FLAG- keyhole TH1-TP17 |
| `decisions/zones/in1.yaml` | 1: ZJ01 the In1 GND plane (supposed) |
| `decisions/joins/fcu.yaml` | 21 via reliefs |
| `decisions/joins/bcu.yaml` | 19 (13 via reliefs, 6 pad reliefs: the left caps' pads 2) |
| `decisions/joins/in1.yaml` | 12 via reliefs (supposed) |

## Teardrops (before the pours)

192 track ends inside lands / vias enumerated on a build without teardrops (B.Cu 154, F.Cu 38), width cuts every 0.5 mil
from the drawn edge (B.Cu Otsu per junction, offset 0; F.Cu through the mask at thr 95, -2.33: DRAFTING's reading rule),
~14 private builds; 140 junctions used (left out: 7 F via junctions the mask makes unreadable, wide ends running into pours
/ areas, the keyholes). rms drawn - photo over the used groups: **0.64** (no teardrops 1.17).

| Class | Values (all curved, prefer_zone false, mil caps) | Photo (s 0 / 0.5 / 1 / 2 / 3 / 4 from the edge) | Drawn / rms (none) |
|---|---|---|---|
| via | 6.5 long, 10.5 wide | B thin (20) 6.9 / 6.2 / 5.6 / 4.4 / 3.7 / 3.1; F fan (10) 7.6 / 6.8 / 5.9 / 4.5 / 3.8 / 2.8 | 7.0 / 6.2 / 5.5 / 4.4 / 3.7 / 3.3; B 0.34 (1.52), F 0.74 (1.85) |
| round (TPs) | 4 long, 7.5 wide | thin (26) 6.7 / 6.3 / 5.5 / 3.9 / 3.2 / 3.1 (the dark lens round TP9-TP12 is residue in the gap, not copper) | 7.4 / 6.9 / 6.0 / 3.7 / 3.1; 0.56 (1.23) |
| rect | 4 long, 7.5 wide | P3 thin (15) 5.9 / 5.3 / 4.7 / 3.7 / 3.5; R1 8.5 / 5.7 / 5.0 / 3.4 | P3 0.57 (1.07), R1 0.35 (1.10) |
| per pad: the caps' wide links (C1-C7 pads 1 / 2, 12) | 7 long, 16 wide | 13.7 / 12.4 / 11.6 / 10.3 / 9.6 / 9.0 (hourglass) | 12.5 / 11.3 / 10.0 / 9.4; 0.38 (1.62) |
| per pad `false` | L1-L3 (24), U3 (20 with tracks) | arrays 3.6 / 3.2 / 2.9 / 2.6 = the track; die lands no flare (g3m304) | arrays 0.33 |

The fits are flat (via 6-6.5 x 10-11, round / rect 3.5-4.5 x 7-8 within ~0.05 rms). **For the land library:** the shared
types ARRAY0804_8P_L23 and SENSOR_23P_P0.24_S304F would want their own `teardrops: false` (done per pad here; I did not
edit the shared files). Known: R2's +2V8 column TB065 runs *through* R2.1-R2.4 (no track end): KiCad draws no teardrop,
the photo's hourglass flares (10.6 / 9.2 / 8.0 at s 0.5 / 1 / 2) stay undrawn (rms 1.60).

## Rules (`rules.yaml`, design values, zone-only)

| Rule | Value | Evidence (raw = design on B.Cu) |
|---|---|---|
| pour_pad_B (SMD lands) | 7.4 | cap pads 1 to the GND strip 7.63 / 7.21 / 7.25 / 7.47 / 7.33 / 7.08, R1.1 / R1.2 tops 7.57 / 7.20, ws1 7.65 / 7.85: n 10, mean 7.43 |
| pour_round_B (TP*, H2) | 8.2 | TP3 8.04 / 8.16 / 8.20, TP4 8.06 / 8.08 / 7.72; H2 8.89 / 8.58 / 8.57 / 8.06 / 8.73 / 8.09: n 12, mean 8.27 (the round lands clear ~0.8 wider than the SMD lands) |
| pour_pad_F | 8.5 | bond land ends to the die strip (bare) 8.66 / 8.47 / 8.37 / 8.33 / 8.38 / 8.58, ws1 8.5; TH / H2 masked 7.0-7.7 + ~1.4 rim |
| pour_track_outer | 8.0 | B 8.21 / 7.98 / 8.12 / 8.22 / 7.99 + ws1 7.88-8.08: n 9, ~8.05; F as B (ws1: one rule set; the masked edges are not readable to 0.5) |
| pour_via_S_outer (hole < 0.2 mm) | 8.6 | radial cuts V062 mean 8.41 (circle d 32.34), V057 9.49 (d 33.96), V067 8.85, V010 7.9-8.7, ws1 8.30-8.47 / 9.2-9.3: mean over 7 vias ~8.6 (= drill + 25.8) |
| pour_via_L_outer (hole > 0.2 mm) | 7.95 | the same hole-based d = drill + 25.8; every L via is GND: no effect today (written for the per-via-type answer) |
| pour_zone_B (the keyholes) | 8.5 | TH2 8.16 / 8.12 / 8.20 / 7.63, TH1 9.03 / 9.23 / 8.94 / 8.66 / 8.81 / 8.60: n 10, mean 8.5 |
| plane_via_hole_In1 | 12.9 from the hole | the outer faces' isolated d 32.7; X-ray dark discs r 18.1 / 17.8 / 16.9 / 15.8 (V057 / V062 / V050 / V067), 1.1-1.6 above B's own r at the same vias (blur, clipping) |
| plane_track_In1 | 7.5 | the X-ray channels x01 / x02 17.5-18.2 wide round one 2.76 trace |
| plane_TH_In1 (TH1 / TH2) | 17.0 from the hole | X-ray dark disc r 38.7 / 38.0 (B 38.3 / 38.9) |
| plane_H2_In1 | 12.4 from the hole | X-ray dark disc r 45.3 |

Checked in the read-back fill: TP3 / TP4 gap 8.22, V062 8.62, H2 B 8.21 / F 8.51, In1 V057 16.37 from the centre, TH2 38.36,
H2 45.32 (the `memberOfFootprint('TP*')` wildcard works).

## Zones and keep-out

Outline (all three layers): one straight side each at the decided pull-backs (ws1: top 19.55, left 26.0, right 23.6, bottom
26.15 = x 26.0-709.06, y 19.55-620.27), each corner one tangent arc fitted to my B.Cu edge points on 7 rays: **TL R 56.7,
TR 54.9, BR 55.9, BL 60.4** (rms 0.13-0.29; the brief's "R ~56": BL is rounder on the photo, TR's smaller radius comes
with the right side's tilt).

- **ZF01 F.Cu GND pour** (photo): the teal pour and the cream field are one copper. The **die strip** x 292.5-298.6 is
  this pour's edge by the pad rule (land ends 284.0 + 8.5; photo 292.40-292.69), the **band** under the die's bottom edge
  and U3.1 / U3.18 / U3.20 (by their tracks) join it. Holes: the die (for ZF02) and **HF1**, the bare channel along the x
  166 GND via column (no other-net cause; colour scans: free edges x 156.2 / 176.0 design, centred on the column; notches
  keep the W / E necks reaching the rings).
- **ZF02** (supposed, hidden under the die U3): the die's outline (298.6-497.0 x 181.8-415.5, measured) + 1 mil overlap,
  priority 1 -- the cream field and the strip / band reach the die on all four sides (g3m304 sec. 5); the X-ray is blind there.
- **ZF03 keep-out** (copper; the user's 7a): the bond-land window (olive bare laminate between the fan's end, H2's ring, the
  strip and the band; its bottom-left corner follows the pour's edge under TF017). The small no-net cream triangle at
  (273-281, 179-186) in the window is left out (a fleck, as S206_full's residue).
- **ZB01 B.Cu GND pour** (photo), min_width 1.0 (the photo's narrowest necks: the U2.2 neck 1.0-1.7, the finger 1.8, the GND
  strip 2.9-3.4 -- all in the fill, checked). 11 traced holes (bare pockets, no other-net cause), from my grey edge scans:
  the U2 corner A / B / B2 / C / D / D1 / E1 / E2 / F (C9.2 + V004 + V006 + U2.2, R5.1, C3.1 + V007, the frame, the band y
  94.6-97.6 keep the photo's necks: R5.1 N / W / S, C3.1 E / S, V004 E / S); **BH** the P3 field (no pour inside the ring of
  other-net traces round P3; edges on those traces' centrelines); **H11** round V011 (only its N spoke, its E link and the
  edge strip x ~700-709 are copper). By the rules (no hand cut): the **GND strip** x 128.0-131.1 beside the cap column
  (pad-1 rule on its left, the pads 2's relief gap 9.9 on its right), the band between the U2 rows and the **finger**
  x 665.7-667.5 between R5.2 / C3.2 down to a GND piece at (656-668, 131-150) (photo 1.8 = R5.2 + 7.4 / C3.2 - 7.4).
  **P3.MP tabs** merged with V014 / V015 / V052-V054 as pads + vias (no pour round them, as the photo).
- **ZB02 / ZB03** the TH2 - TP2 (FLAG+) / TH1 - TP17 (FLAG-) **keyholes** (areas, the user's 6a): TH ring + the photo's
  flare (27.6 wide at the ring, concave to the 6.6-6.9 stem over ~16 mil) + the stem + the TP land, edges measured every 1-2
  mil (zone notes); teardrops off on those four pads.
- **ZJ01 In1 GND plane** (supposed): the same outline (the X-ray's outermost copper 19.3 / 25.4 / 22.6 / 24.1 is all layers
  at once, within its blur of the outer pull-backs); anti-pads, TH / H2 clearances and the island channels by the plane
  rules; H1 / H3 and the field vias V001-V003 / V060 / V063 / V065 / V066 joined solid (no dark ring on the X-ray, reader's
  p02 / p03); the X-ray's splits x ~280 / 330 / 377 and the x03 band filled (4a). The ~1.8 sliver between the TJ001 / TJ002
  legs into V042 / V045 goes by min_width 2.0 (no hand cut). Island TJ003 (#7) crosses the plane where the X-ray shows no
  channel: kept, cleared by the rule (as briefed).

## Joins (reliefs as each face shows them)

Standard relief: gap from the ring S 11.1 / L 10.5 (outer d 37.7 / 39.5, ws1), spokes 4.33, petal corners rounded 3.
Spokes read per via at r = ring/2 + 5.5 on 8 directions (F by colour g - b under the blue mask, B grey) and on crops.

- **F.Cu (21)**: 4 spokes V007, V014, V018, V064; 3 V011 (N E W), V021 / V061 (N E S), V025 (N E W), V053 (N E S), V054 (N S W);
  2 V004 (E S), V006 (N S), V015 (S W), V024 (N E), V052 (S W), V055 / V059 (E W); 1 (W) the column V026 / V035 / V043 /
  V049. Solid: the 7 field vias.
- **B.Cu (19)**: V007 (N E S), V011 (N E), V021 (N E S), V025 (N S W), V054 (N = the MP tab, S 6.0), V061 / V064 (4); the
  column V026-V049 one W spoke 15 wide (the neck into the cap's pad 2), V055 / V059 W 15 + E 5; **the left caps' pads 2**
  (C1.2, C2.2, C5.2, C4.2, C7.2, C6.2) as pad reliefs: W neck 5.5 to the GND strip, E 15 (the via), the hourglass link 8.4-9.0,
  C1.2's N / C6.2's S necks 5.6 / 5.3, gap W 9.9 (N 11.3 / S 10.3 at the ends). Solid / by tracks: field vias, V004, V006,
  V014, V015, V018, V024, V052, V053 (merged into lands / tabs by their tracks).
- **In1 (12, supposed)**: the X-ray reader's p04 thermal vias, spokes where the clipped X-ray is bright at r ~13 (V004 E S,
  V007 N E S, V011 N E, V015 E W, V021 N E S, V053 N S, V054 N E S, V061 4, V064 N S), else the outer faces' shared spokes
  (V014 / V018 4, V025 N W). Every other GND via solid (the rule "solid unless the X-ray shows reliefs"; the column and
  P3-field vias are in the X-ray's blind areas).

## Checks (build `--work d3c304f --drc`)

- **draw.py**: no PROBLEM line, readback 0 differences, every zone filled (166 fill pieces), 158 teardrop pieces, 52 joins
  (134 relief pieces). **DRC: 1 violation, 0 unconnected**: `via_dangling` V057 (U3_4, the single numbered via, known). No
  clearance / short / hole-clearance item.
- **trackcheck**: F.Cu 18 groups joined, B.Cu 46 joined; 0 open, 0 EXTRA JOIN, 0 loose on both.
- **innercheck** (no --extra): 13 joined, 0 open, 2 single (#3 V057, #9 V067), **0 EXTRA JOIN**, 0 loose; 9 same-net (H1,
  H3 and the 7 field vias, unnumbered GND items in the plane with number 1).
- **zonecheck B.Cu** (`zc_bcu.png`): 29 MISSING (356 mil^2), 134 EXTRA (1225 mil^2), all thin: the largest EXTRA are the
  bottom pull-back x 92-196 (thick 1.5-2.5: the photo's 0.2-deg tilt, ws1), the main pour's edge beside the +2V8 column
  x ~572-577 (1.8: the photo's gap there ~2 wider than the track rule), the strip's left edge at the pad-1 waists (~2:
  the rule follows the narrower waist, the photo's strip stays straight), small rounded clearance corners; the largest
  MISSING are outside the outline (the board's laminate edge x 2-6) and 10-20 mil^2 specks / scratches.
- **zonecheck F.Cu**: zonecheck reads grey, and under the blue mask copper (teal) and bare laminate both read ~75: usable
  only on the bare cream field (`zc_fcu_top.png`, `zc_fcu_br.png`, thr 200: 6 + 1 thin MISSING <= 20 mil^2, the EXTRA there
  is the masked teal at the boxes' edges). For the whole face my colour check `fzc.py` (`zc_fcu.png`): what remains is the
  via rings (masked rings read bare by colour, ~80 mil^2 each), the hole interiors, the mask edge lines and the TH rims --
  not copper differences -- plus: **H2's bottom-right / the die's top-left corner** (MISSING 47 mil^2, ~3 thick: H2's F
  clearance reads 7.45 on its bare side against the F pad rule 8.5 taken from the bond lands) and the cream fleck (30).
- Overview crops: `work\S304_full\views\d3c304f\ov_fcu.png`, `ov_bcu.png`, `ov_in1.png` (In1 over the X-ray); detail crops
  in the same folder (`sh_relief_fill.png`, `capblock_fill.png`, `b_keyholes.png`, `f_die_fill.png`, `j_legs.png`,
  `u2_fill.png`, `finger_fill.png`).

## For the user / the reviewer

1. **Hidden copper under the die** (ZF02, supposed): the F pour continued under U3 (the strip, the band and the cream field
   run up to the die on every side).
2. **Two pad rules on B.Cu**: SMD lands 7.4, the round TP lands / H2 8.2 (n 12 vs 10, 0.8 apart, beyond the noise).
3. **H2 on F.Cu**: its bare side reads 7.45 (2 readings) vs the F pad rule 8.5 -- one rule per layer kept.
4. **Areas kept at the photo width** (the user's 6a, min_width 1.0 on ZB01): the U2.2 neck, the GND strip, the finger and
   its dead-end GND piece between R5.2 / C3.2 (a pour stub touching nothing, like S206_full's N206-4 -- not in the survey).
5. **In1 (supposed)**: spokes / solid joins as above; the undecided X-ray vias solid; the sliver between the V042 / V045
   legs removed by min_width.
6. The cream no-net fleck in the bond window dropped (residue); the shared land types ARRAY0804_8P_L23 /
   SENSOR_23P_P0.24_S304F would want `teardrops: false`.
