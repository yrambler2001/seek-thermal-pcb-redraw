# Board S304_full_27 step 9: pours, planes and solder mask, variant drafter v9zz (2026-12-03)

Opus drafter, both fabs. Files (new, mine): `decisions/variants/jlcpcb.zones.yaml` / `pcbway.zones.yaml` (6 rules + 2
`zones` entries each, the same in both sets but for the rule ids and the fab named in the notes), `jlcpcb.mask.yaml`
(25 `mask` entries, C's 13a) and `pcbway.mask.yaml` (1 `mask` entry, P3's webs). No change to the global files
`jlcpcb.yaml` / `pcbway.yaml`. Private builds `v9zzf` (faithful reference), `v9zzj` (`--variant jlcpcb`), `v9zzp`
(`--variant pcbway`), each `--no-photos --drc`. Helpers in `work/sensors/g5v/v9zz/` (`ucmp.py` all copper of a layer,
variant vs faithful; `fillcmp.py` / `necks.py` / `thin.py` / `drckinds.py` from the survey g5m27; `necks2.py` neck
widths at the spots below; `thinall.py`; `holecu.py` hole to copper at H3-H5 / TH1 / TH2; `mask13.py` webs and land
openings vs other-net copper; `gen13.py` writes the 13a entries; `crop3.py` crops). Units mil, board frame.

**State of the measurements**: the last builds (v9zzj / v9zzp, 21:23) include all four drafters' part files as they
stood then (`*.tracks_e.yaml` v9ze 21:02, `*.tracks_w.yaml` v9zw 21:22): **DRC 0 / 0 on both, readback 0**. If the
tracks / vias files change after that, 13a is re-run with the two commands in section 4.

**Final check (21:27, the orchestrator's request once v9zw / v9ze were finished):** the track drafters' final part files
are the ones of 21:02 (`tracks_e`) / 21:22 (`tracks_w`), already in the 21:23 builds; since then only notes changed in
the global `jlcpcb.yaml` / `pcbway.yaml` (via_drill / min_hole / header notes). Rebuilt `v9zzj` / `v9zzp` with every
final file: readback 0, no PROBLEM, **DRC 0 / 0 on both** (3 excluded). 13a re-run (`mask13.py` + `gen13.py`): OPENCOUNT
0, every opening distance identical to 21:23, the regenerated file identical: **no change to `jlcpcb.mask.yaml` or
`pcbway.mask.yaml`**. Webs: JLCPCB smallest 4.368, PCBWay none below 4.5. Necks unchanged (In1 4.06 / 4.13, F finger
4.10, V028 / V031 4.10); fill vs faithful as the table in section 3 ("all files").

## 1. Pours and planes (both fabs)

### The In1 band (C's 2a) -- restored

The band of the supposed GND plane between the strips x01 (TJ001, FLAG-) and x02 (TJ002, +2V8), 6,465 mil^2 round TH2 /
V014 / TJ003, has **two** webs below 4, not one (the survey found the first only); at the 4-mil zone minimum KiCad drops
the whole band (it holds no GND item of its own).

| Web | Between | Faithful (fill) | Change | Variant (fill) |
|---|---|---|---|---|
| (293.9, 64.5) | V001's channel end (hole rule 11.5, r 14.5; TJ002's 1.8-mil stub in V001's pad draws the same r 14.5) and TJ001's bend (r 10.5 round (291.1, 76.8)) | 2.06 | V001's In1 hole clearance 11.5 -> 9.5 and the stub's plane clearance 7.5 -> 5.5 (r 12.5); next pinch, x02's y-49 run's round start (r 14.5 round (298.3, 49.0)) to the same bend, 3.72: that run's channel 7.5 -> 7.05 | **4.06** |
| (375.2, 143.1) | TH2's anti-pad (`plane_TH_hole_In1` 16.5, r 37.6) and TJ001's diagonal channel | 2.33 | TH2's In1 hole clearance 16.5 -> 14.7 (r 35.8); TH1 keeps 16.5 | **4.13** |

- Rules `*_in1_band_V001_hole` (9.5 >= JLCPCB's via hole to copper 7.87, PCBWay 7; V001's In1 pad 4.6 from the plane),
  `*_in1_band_V001_stub` (5.5), `*_in1_band_x02_y49` (7.05: the X-ray's x02 gaps read 7.3 / 7.6 / 7.3 there; the run's
  channel 0.45 narrower on both sides over x 298-410), `*_in1_band_TH2_hole` (14.7 >= JLCPCB's PTH to inner copper
  11.81 and PCBWay's 7; TH2's In1 pad 5.3 from the plane).
- Why not TJ001's channel alone (the brief's other option): the first web needs 1.9 from it (7.5 -> 5.6 along both of
  its segments, ~350 mil of the strip); the X-ray reads x01's channel at 7.55-8.35, x02's at 7.3-7.6, so the small
  ease went to x02's run.
- ZJ01 is one piece again in both builds. The plane gained 276 mil^2 round TH2 (its anti-pad 1.8 smaller all round)
  and 63 round V001's end. Crops `c01_in1_web_V001`, `c02_in1_web_TH2`, `c03_in1_band`.

### F.Cu ZF01's finger at (553, 422) (C's 2a) -- restored

The pour's finger between V042 (FLAG-) and V041 (DATA2), 72.7 mil^2 down to y ~428 (the photo's copper), hung on a
3.10 neck between the two round F rings. `*_neck_ZF01_V041_V042`: both 6.8 -> 6.3: neck **4.10**, the finger back.
Crop `c04_F_finger_V042_V041`.

### ZB05's joint P3.24 / V058 (D's rule: an only joint widened to 4) -- done

DRC connection_width 3.57 at (516.3, 492.6): at the 4-mil minimum KiCad trimmed ZB05's horn between its round west tip
(the photo's slot end, r 3.625 round (510.2, 497.3)) and P3.24's lower edge back to x 515.2. The `zones` entry ZB05 adds
P3.24's own copper above the horn to the outline (x 510.2-517.0, y 489.0-493.67: GND on GND); the horn stays whole and
the joint follows the photo's round tip (narrowest crossing ~5.9). In the box round the island +2.2 / -3.8 mil^2 of
copper (zoom-level). V058 is a named vertex, so the outline follows v9ze's 0.12 move of V058 (PCBWay). DRC
connection_width on B.Cu 0. Crop `c07_B_ZB05_joint`.

### ZF01 / ZF02's 2.95 (lap >= 4) -- done

`zones` entry ZF02: x 224.0-471.0, y 276.5-494.5 (was 227.5-467.5 / 280-491): it laps ZF01's hole by 4.5 on every side.
Same net, same F.Cu rules, so the copper is the faithful set's -- except that ZF02's old 1-mil lap had cut two faithful
pieces at its edge, which the 4-mil minimum then dropped; with the lap they joined again on necks below 4 that DRC
flagged (connection_width 3.81 on ZF02):

- the band V028 (RW) / V031 (FRAME) at (465.3, 340.7) (a loop joining the die-area pour to ZF01): 3.76;
  `*_neck_ZF_V028_V031`: both 6.8 -> 6.63: **4.10**. Crop `c06_F_band_V028_V031`.
- the piece right of U3.23 at (456, 282) (13.8 mil^2): neck 3.75 to V023 (PCLK). I had eased V023 (6.8 -> 6.45: 4.10,
  crop `c05_F_piece_U3_23_V023`); v9ze then moved V023 0.85 toward it (JLCPCB's hole distance to P3.MP; PCBWay's
  ring), the neck is ~2.9 and the piece drops: C's 4a (nothing needs it), the rule removed. With V023's move the pour
  round it recedes too (F.Cu 28 / 34 mil^2 JLCPCB / PCBWay round (458, 281), In1 18 / 23): v9ze's item.

DRC connection_width on F.Cu 0.

### Cut-off pieces left to the 4-mil minimum (C's 4a, my call: no pad / track needs them)

| Layer | Piece | mil^2 | Between |
|---|---|---|---|
| F.Cu | band (467, 374) | 6.4 | V031 / V036 (3.36) |
| F.Cu | crumb (548.9, 451.3) | 5.9 | V048 / V049 |
| F.Cu | piece (456, 282) | 13.8 | U3.23 / V023 (above) |
| In1 | (467.0, 373.7) / (465.9, 340.7) | 15.5 / 12.3 | the anti-pads V031 / V036 (2.76), V028 / V031 (3.16) |
| In1 | tapers (538.0, 277.7) / (278.2, 224.0) | 3.2-4.6 / 3.1 | |
| B.Cu ZB01 | (264.2, 152.9), (387.9, 153.4), (235.0, 229.9), 3 smaller | 16.8, 5.1, 4.3, 3.9 / 3.9 / 3.3 | C6.2 / R2.8, TB007 / TH2, V015, ... |
| B.Cu ZB06-ZB08 (no-net islands) | (430.3, 258.3), (467.0, 373.7), (549.4, 343.0) | 4.1, 15.0, 12.7 | stay single islands under EXF01-EXF03 |

Total ~130 mil^2, all between anti-pads / at taper ends; none shows at 1x.

### PCBWay's 0.25 mm edge (C's 5a) -- accepted

The pour strips along the left / right sides: B.Cu 730 + 860, In1 730 + 860, F.Cu 1,075 (left) mil^2, as the survey.

### H3-H5 (the orchestrator's NPTH fix, f3dff0d) -- both fabs met, nothing to change

Measured on v9zzj / v9zzp (`holecu.py`), the same as the faithful build: In1's plane edge stays at the lands' radius,
**12.97 / 16.97 / 13.22 from the holes of H3 / H4 / H5** (`plane_H3/H4/H5_hole_In1`) >= JLCPCB's NPTH / via hole to
copper 0.2 mm (7.87) and PCBWay's inner 7; In2's nearest copper 133 (H5). F / B: the lands (no net) surround their own
holes (`own_hole_H345`, the original's finished annulus) and the GND pour meets them (`pour_H345` 0): the fab notes'
"NPTH with copper lands" item, not a clearance. TH1 / TH2: other-net copper >= 16.27 (F) / 16.57 (B) from the holes,
the plane on In1 >= 14.7 (TH2) / 16.5 (TH1) >= JLCPCB's PTH 11.81.

## 2. Mask

### PCBWay: P3's webs (C's 12a with D's blue-mask web) -- done

P3's land openings (mask 1.44) left 26 webs of 4.37 (< PCBWay's 4.5 for a coloured mask). `pcbway.mask.yaml`: P3's
expansion 1.44 -> 1.35 (all its lands, MP tabs and trimmed openings with them): every web **4.548** (land gap 7.25 -
2.70); C5.2 | C4.1 4.548 as drawn; with v9ze's P3 trims no web below 4.5 on either face. Crop
`c08_mask_P3_webs_pcbway`.

### JLCPCB: land openings >= 0.09 mm from other-net copper (C's 13a) -- done on the current copper

- **39 openings** below 3.5433 in the probe copper (the survey's 37 + the trimmed openings of P3.9 (2.56 to PZB_V037)
  and the bottom-left P3.MP (2.14 to TB025), which its script did not check). After the shrinks **0** (v9zzj with
  v9ze's file); the shrunk openings end 3.545-3.555 from other-net copper (iterated: the openings' corner arcs are
  polygons, a first step left C5.1 / C4.2 / P3.7 0.01-0.03 short). Re-run after the tracks drafters' nudges: values
  grew back to just enough (the MP tabs 0.03 -> 0.47 once v9ze cleared TB025 from the bottom-left tab, P3.12 0.64 ->
  1.33, U1.8 0.27 -> 0.49, L3.7 0.34 -> 0.48) or shrank a little more (L3.6 0.55 -> 0.48, U2.6 1.22 -> 1.20: tracks
  nudged toward them).
- 25 entries `{ref, pads, mask}` (the part's own `mask_pads`; land types unchanged), final (with both tracks drafters'
  files; converged: a further `gen13.py` run changes nothing): P3 1.44 -> 0.47 (P3.9 / 16 / 19 / 21 / 23 and the MP
  tabs: the four share one number, so they take the smallest value any of them needs), 0.48 (P3.8), 0.49 (P3.7 / 14),
  0.54 (P3.6), 0.73 (P3.18), 1.13-1.33 (P3.20 / 10 / 15 / 17 / 22 / 12); L3 2.0 -> 0.48 (L3.6 / 7), 0.49 (L3.5), 1.58
  (L3.3 / 4), 1.62 (L3.1 / 2 / 8); U1 2.0 -> 0.49 (U1.8), 1.31 / 1.33 (U1.7 / 6); U2 2.0 -> 1.20-1.46 (U2.6 / 7 / 8 / 4);
  C4 2.28 -> 0.55 / 1.12 (C4.1 / 2); C5 2.28 -> 2.07 / 0.94 (C5.1 / 2). Every opening still larger than its land; the
  shrunk openings end 3.545-3.554 from other-net copper (the other MP tabs 3.65-4.44).
- Webs in the JLCPCB set: smallest 4.368 (P3's, >= JLCPCB's 3.94 for blue); no stub, no web below 4 on either face.
- Crops `c09_mask_U1_8_jlcpcb`, `c10_mask_P3MP_trim_jlcpcb` (the final build).

## 3. Self-check

- Builds with my files and the probe's global files only (v9zz j3 / p3): readback **0 differences**, no PROBLEM; DRC
  JLCPCB 173 (clearance 144, hole_clearance 29), PCBWay 178 (annular 30, clearance 144, hole_clearance 4), 0
  unconnected, 3 excluded. Against the probe (g5zj / g5zp, distinct items by `drckinds.py`): the same items except
  **both connection_width items gone** (ZF01 / ZF02 2.95, P3.24 / V058 3.57); nothing new; no item involves a zone except
  the excluded islands.
- Builds with v9ze's files (v9zz j5 / p5, 21:03): DRC JLCPCB 127 / PCBWay 134 (their kinds), connection_width 0;
  readback 1 difference then (pad P3.12, their entry, gone in their 21:22 state).
- **Builds with all four drafters' files (v9zz j8 / p8, 21:23): readback 0, no PROBLEM, DRC 0 violations, 0
  unconnected on both**, 3 excluded (EXF01-03); every neck above unchanged (In1 4.06 / 4.13, F finger 4.10, V028 /
  V031 4.10); 13a 0 (JLCPCB); webs: JLCPCB smallest 4.368, PCBWay none below 4.5.
- trackcheck (every layer, both builds) = the faithful build: F.Cu 17 joined, 1 extra join (the known F GND / die
  piece), B.Cu 42 joined, 3 loose (the no-net islands); In1 / In2 have no reading: In1's ZJ01 is one piece (above).
- Zone fill vs faithful (`fillcmp.py`, the probe's measure; mil^2):

  | | JLCPCB probe | JLCPCB mine only | JLCPCB all files | PCBWay probe | PCBWay mine only | PCBWay all files |
  |---|---|---|---|---|---|---|
  | F.Cu | -398 | -188 | +30 | -1,520 | -1,311 | -1,050 |
  | In1 | -6,518 | +381 | +372 | -8,174 | -1,275 | -1,275 |
  | In2 | +19 | +19 | +19 | - | +19 | +19 |
  | B.Cu | -366 | -335 | -199 | -2,022 | -1,991 | -1,770 |

  (F.Cu includes the teardrops KiCad drops beside the widened fan tracks, -217; B.Cu's +31 is ZB05's outline over
  P3.24's own land, not new copper; PCBWay's In1 / B / F include the edge strips; "all files" includes the teardrops
  the tracks drafters' nudges bring back.) All copper of a layer (`ucmp.py`): the only pour pieces lost are those
  listed in "left to the 4-mil minimum", the edge strips, the pour round V023 after its move (F 27-33, In1 18-23
  mil^2) and, from the tracks drafters' moves, an F.Cu crumb at (277.7, 223.2) (6.7-7.5 mil^2, by TF004 / V011) and
  B.Cu no-net island crumbs (ZB06 12.5-15.4 at (457, 282) by V023's B ring, ZB08 4.0-5.7 at (527, 399)); C's 4a.

## 4. Left open / for others

- **13a if the tracks / vias files change after 21:23** (a track nudged toward a land can bring an opening under
  3.5433 again, one moved away leaves a shrink larger than needed). One command pair on a JLCPCB build:
  `work/sensors/g5v/v9zz/mask13.py <build> --maskfile S304_full_27/decisions/variants/jlcpcb.mask.yaml > out.txt`,
  `work/sensors/g5v/v9zz/gen13.py out.txt <build> > S304_full_27/decisions/variants/jlcpcb.mask.yaml`, rebuild, repeat
  until OPENCOUNT 0 and the file stops changing (one or two rounds).
- The F.Cu neck rules locate V041 / V042 / V028 / V031 by position windows of +-0.05 mm (2 mil): a via moved further by
  another drafter needs its window moved.
- Global files (not changed): the `via_drill` entries (0.15 mm) change nothing at 1.0 mm (the vias' 0.152 mm hole);
  PCBWay's note still argues the 1.6 mm high class (at 1.0 mm every via is in the normal class): the entry can go, or
  its note be updated, in `pcbway.yaml` (the orchestrator's file).
- Nothing of the other drafters is left in DRC with all files (21:23).
- `variants.py`: a part's `mask_pads` is keyed by pad number, so P3's four MP tabs take one value (v9ze met the same
  limit with `pads`, which changes only the first MP tab).

## Crops (`work/S304_full_27/views/v9zz/`, photo | faithful drawing | variant drawing, a cross on the spot)

| Crop | Shows |
|---|---|
| `c01_in1_web_V001.png` | In1 over the raw X-ray: the web at V001's channel end, 2.06 -> 4.06 (JLCPCB) |
| `c02_in1_web_TH2.png` | In1: the web between TH2's anti-pad and x01's diagonal, 2.33 -> 4.13 |
| `c03_in1_band.png` | In1: the whole band, dropped in the probe, kept here (both webs marked) |
| `c04_F_finger_V042_V041.png` | F.Cu: ZF01's finger, neck 3.10 -> 4.10 |
| `c05_F_piece_U3_23_V023.png` | F.Cu: the piece right of U3.23 (restored before v9ze moved V023; now dropped) |
| `c06_F_band_V028_V031.png` | F.Cu: the band V028 / V031, 3.76 -> 4.10 |
| `c07_B_ZB05_joint.png` | B.Cu: ZB05's joint into P3.24 (outline over the land; the slot's round tip kept) |
| `c08_mask_P3_webs_pcbway.png` | B.Mask, PCBWay: P3's openings 1.44 -> 1.35, webs 4.37 -> 4.55 |
| `c09_mask_U1_8_jlcpcb.png` | B.Mask, JLCPCB (all files): U1.8's opening 2.0 -> 0.49 (3.55 from TB020) |
| `c10_mask_P3MP_trim_jlcpcb.png` | B.Mask, JLCPCB (all files): the bottom-left MP tab's trimmed opening (mask 0.47) by TB025 |
