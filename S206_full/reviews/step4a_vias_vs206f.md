# Step 4a vias: drafter vs206f, S206_full (2026-12-02)

Brief: the orchestrator's `S_v4_common.md` + `S_v4_vs206f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work vs206f`; scripts and tiles `work\S206_full\vs206f\`.

`S206_full\decisions\vias.yaml`: **60 vias, all through, no nets**. Build: no PROBLEM lines, readback 0. Every via has a
drilled hole on both faces: no blind / buried candidates.

**Count by type**
- **S (small drill)**: 49, drill 6.0, dia 15.3.
- **L (large drill)**: 11, drill 7.9, dia 18.7. Six show a ring (V006, V009, V017, V050, V057, V058); five sit solid in
  the copper on both faces with no ring (V001, V047, V053, V059, V060): typed L by their drill, given L's ring (an
  assumption).

**How found**: 12 tiles at zoom 4, F.Cu and B.Cu side by side, then both X-rays and the numbers photo. The numbers
photo has 53 dots: 51 on vias plus TH1 / TH2. The 9 vias without a dot are exactly the ones solid in the component-side
copper (V001, V013, V032, V038, V039, V047, V053, V059, V060). No dot sits on a land.

**Type statistics** (`measure.py circle`; rings from free vias only)
- S hole: F median 6.14 (5.97-6.34, n 36), B 5.79 (5.08-6.36, n 46); mean 5.965 -> 6.0.
- S ring: F 15.54 (15.07-16.17, n 22), B 15.00 (14.87-15.31, n 11) -> 15.3.
- L hole: F 7.92 (7.59-8.11, n 11), B 7.83 (7.63-7.92, n 10) -> 7.9.
- L ring: F 18.75 (18.49-18.97, n 6), B 18.56 (18.19-18.84, n 6) -> 18.7 (only V057 free; the others from the gaps
  between thermal spokes).

**F - B ring centres**: 8 vias clean on both faces (V012, V018, V025, V043, V044, V054, V055, V057): mean (+0.14,
+0.04), sd (0.22, 0.18), max 0.52. Spoke-joined or plugged vias up to 0.78: V017 -0.78 x, V033 -0.72 y, V050 -0.64 x,
V058 -0.46 x.

**Positions**: 52 from the F.Cu ring centre; 8 from the F drilled-hole centre (no ring on either face: V001, V032,
V038, V039, V047, V053, V059, V060; each drill sits up to ~1.4 off its ring here, in no common direction, so these carry
that uncertainty). Fixed thresholds where plugged holes confused the automatic one (`--thr 135` on V003, V015, V034;
in each note). None from B.Cu or the X-ray (X-ray barrel fits are rough; on clean vias within ~0.3 of the F hole).

**Vias in or touching component-side lands** (negative = overlap, mil)
- J1's contacts into V015 / V022 / V029 / V036 (J1.9 / 7 / 5 / 3): -0.5 / -0.7 / -0.8 / -0.8.
- P3's left-row inner ends: V023 / V031 / V037 (P3.14 / 18 / 22): -0.2 / -1.2 / -1.0.
- V040 on R2.7: -0.7.
- V003 / V004 just below C9.1 / C9.2: +0.4 / +0.2, with necks on the photo.
- Within 1-3: V011 to P3.2 1.1; the column V020 / V028 / V035 / V041 / V045 / V049 to the caps' right lands 1.9-2.3;
  V008 to C3.2 2.4; V002 to C9.2 2.6. None in a land on the sensor side.

**Not vias**: a component-side pit at (211.7, 377.5) (no F hole, no barrel); a sensor-side debris blob at (530, 141)
(no B hole, no barrel); on the X-ray a light blob at (305, 403) = R5's lower land, light blobs at (500-530, 400-435) =
J1's tinned contacts and tab, R3's lands under the die.

**Doubtful**
- V038 (261.1, 396.4): solid in the copper on both faces, plugged hole; placed at the centre of the white rim round the
  hole; the B hole ~0.8 off in x; faint X-ray barrel, but the drilled hole visible on both faces.
- V032 (469.7, 366.6): half under the die's right edge; fitted on the visible half (d 6.04); the B hole within 0.5.
- V033 (234.6, 372.4): F ring with a trace and a plugged hole; 0.72 off the B ring in y.
- V017 (37.8, 288.3), V050 (42.6, 497.8): spoke-gap fits, 0.78 / 0.64 off B in x.
- The 5 ringless L vias: ring 18.7 inferred from the drill.

**Build / DRC** (`draw.py S206_full --work vs206f --drc`): 134: `drill_out_of_range` 60 and `via_diameter` 49 (the
board's provisional minimums 8 / 16; the original's vias are smaller: a step-8 rule); `hole_clearance` 9 and
`solder_mask_bridge` 8 (the touching lands above); `via_dangling` 8 (the 8 ringless vias, no zones yet).

Every drawn via sits on a photo via and every photo via is drawn. Check PNGs (`work\S206_full\views\vs206f\`):
`chk_F.Cu.png`, `chk_B.Cu.png`, `chk_XRay.png`, `xb_pourvias.png` (X-ray barrels of V013, V038, V001).

## The orchestrator (2026-12-02)
- For the readers: the user left the 9 vias solid in the component-side pour unnumbered (likely the pour's own net on
  both faces); the numbers sit on the 51 others and on TH1 / TH2.
- The minimum hole / via rules: step 8.
