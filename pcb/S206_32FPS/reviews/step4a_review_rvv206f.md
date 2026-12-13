# Step 4a via review rvv206f, S206_full (2026-12-02)

Brief: the orchestrator's `S_rv4_common.md` + `S_rv4_rvv206f.md` (scratchpad). Review as given by the agent (saved by
the orchestrator). Build `--work v4a` (60 vias V001-V060); scripts and PNGs `work\S206_full\views\rvv206f\`.

**No via error that needs a change.** All 60 drawn vias are real through vias, every photo via is drawn, every via fits
one of the two sizes. One position (V038) cannot be settled from the photos: doubtful, keep.

| Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| doubtful | V038 (261.1, 396.4) | ring hidden on both faces (pour on F and B); F hole under mask, outline centred ~(261.0, 396.4) (`measure.py holes F.Cu`: 261.75, 396.68, d 5.61; circle fit poor, rms 3.7 px); B hole (259.49, 396.17) d 5.73 = (260.30, 396.58) in the drill frame: faces 0.7 apart; the X-ray cannot place it | at the F hole, small type | keep (the faces' mean (260.7, 396.5) is under 0.5 away) |
| ok | V001, V032, V039, V047, V053, V059, V060 (solid in copper on both faces, no ring) | all real: an open hole on both faces and an X-ray barrel with an inner clearance ring; in XRay@2 the four big ones outside the die area (V047, V053, V059, V060) show an empty-hole core. Holes F / B: V001 7.65 / 7.88, V047 7.76 / 7.84, V053 7.75 / 7.91, V059 7.59 / 7.91, V060 7.92 / 7.93 (big); V032 6.05 / 6.03, V039 6.00 / 5.89 (small) | at the F hole centres (within 0.05) | keep (XRay@2 cores +0.4..+0.6 in x = its residual) |
| ok | V032 (469.7, 366.6), half under the die's right edge | F half hole (469.70, 366.63) d 6.05, 37 rays; B hole (469.38, 365.95) d 6.02 = (470.18, 366.36) drill frame; X-ray barrel (469.82, 366.80); small type | small | keep; no other via under the die (B and X-ray show only R3's lands and traces); V039 below the die and V034, V038, V044 near it drawn |
| ok | J1 contacts / P3 left row (B) | no hole inside a contact or land. V015, V022, V029, V036 at the ends of J1.9 / 7 / 5 / 3 on the centre lines within 0.2-0.4; rings start x 529.65-529.95 (overlap the contact ends 530.45 by 0.5-0.8), holes 4.1-4.3 beyond. P3's left row (lands from x 572.36): V011's ring ends 571.25 (gap 1.1), V023 572.55, V031 573.55, V037 573.35 (overlaps 0.2-1.2). On the B photo each contact / land and its ring are one copper piece | as listed | keep (same net each) |
| ok (not vias) | (528, 142) F; (212, 382) B | debris blob on F only; 3-mil pit at a clearance edge on B only; neither on the other face or either X-ray | not drawn | none |
| note | B rings near the left edge | V017 +0.83, V050 +0.61, V048 +0.49, V019 +0.42, V026 +0.38 in x against the F rings (F agrees with the drawing to 0.02) | | a residual of the component-side alignment, not a via error |

Eight vias have a mask plug in the F hole (V003, V015, V033, V034, V038, V045, V049, V056); all have open B holes and
X-ray barrels: through.

**Position statistics** (design = F ring centre)
- F.Cu: 52 with a visible ring (47 by `circle --rmax 13`; V003, V015, V027, V033, V034 by `edges` cuts: plugged holes or
  a trace into the ring): median |offset| 0.04, max 0.26 (V015 y); none over 0.5. V033's x reads 234.0-235.0 by cut
  (a trace joins its ring), y 372.46-372.64 vs 372.4. The other 8 have no F ring.
- B.Cu: 49 rings: median 0.27, max 0.86 (V017), mean (0.00, +0.09); over 0.5: V017, V033 (0.75 y on a clean full ring;
  its F y matches), V050, V030, V005, V014, V040, V048: the face-to-face residual.
- Holes vs rings: the F hole sits a median (+0.19, +0.5) from its F ring, wandering up to ~+-1.4 per via: the 8 ringless
  vias may be up to ~1 from their true ring centres; no photo can settle it.

**Types**: two clean clusters, nothing between. Small (49; drawn 15.3 / 6.0): F ring 15.57 (15.06-16.76 through the
mask; high values = spoked rings), B ring 15.18 (14.82-15.99), F hole 6.12 (5.97-6.34 open), B hole 5.80 (5.08-6.36).
Big (11: V001, V006, V009, V017, V047, V050, V053, V057, V058, V059, V060; drawn 18.7 / 7.9): F ring 18.75
(18.51-18.97), B ring 18.62 (18.19-18.81), F hole 7.92 (7.59-8.10), B hole 7.83 (7.63-7.93). No small via with a hole
over 6.4, no big one under 7.5.

**Completeness: complete** (four 380 x 340 quadrants at zoom 3.8 on F.Cu, B.Cu, XRay, with and without overlay, plus
close-ups). Every hole on both faces drawn; no duplicates; no blind / buried candidates. X-ray: every via signature at a
drawn via (V002, V038 in copper with weak contrast; both faces show their holes). Numbers photo: every dot on a drawn
via or TH1 / TH2 (V002's dot ~12 up-right of the via, nothing else there); none on H1-H3 or a land. The 9 unnumbered
vias (V001, V013, V032, V038, V039, V047, V053, V059, V060) are all in the B pour.

PNGs (`work\S206_full\views\rvv206f\`): `ov_{F.Cu,B.Cu,XRay,B.Numbers}.png`, `scan_{F.Cu,B.Cu,XRay}_[a-d].png`,
`ringless_1.png`, `ringless_2.png`, `j1p3_B.png`, `j1p3_F.png`, `odd_F.png`, `odd2.png`, `xray_barrels.png`,
`xray_die.png`, `xray2_die.png`, `num_tr.png`, `num_l.png`, `suspects.png`, `v038.png`; scripts `batch_circle.py`
(`circles.json`), `batch_circle_x.py`, `stats.py`, `montage.py`.

## The orchestrator (2026-12-02)
- No change. V038 and the ringless vias kept at their F holes (under 1 mil, cannot be settled).
- The B-face residual near the left edge (up to 0.8): with S206_half's tilt, for G3's method page (a linear `canvas_B`).
- Sizes: with the pooled decision after all five reviews.
