# Board B step 4a: via drafter vce, area CE (746 <= x < 1003) (2026-11-30)

Opus; ~203k tokens, 73 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/vias/centre_east.yaml`; scripts / crops `work\B\views\vce\`.

**36 vias, VCE001-VCE036** (the survey's count), all type N (`drill: 7.1, dia: 15.5`), all through (hole on F.Cu and
B.Cu); no L via, no `span`.

**Positions**: every one the F.Cu ring centre, fitted from 144 rays from the hole with measure.py's own profile /
threshold / circle-fit code (`ringfit.py`), refitted keeping points within 0.45 of the circle (rays into traces, necks,
spokes drop out). Each note also gives the plain `measure.py B circle F.Cu --rmax 14` (free rings agree within ~0.1;
with a trace joining up to 0.2). To 0.1 mil. Every F ring had enough free arc: none placed from B.Cu or the drill.

**Type statistics** (free = >= 108 / 144 rays kept, rms <= 0.15)

| | median | range | n |
|---|---|---|---|
| Hole F | 7.01 | 6.33-8.59 | 35 (VCE020's smudged F hole left out) |
| Hole B | 7.11 | 6.37-8.20 | 36 |
| Ring F | 15.58 | 14.81-16.14 | 31 free |
| Ring B | 15.57 | 15.11-15.81 | 28 free |

One common drill; F holes larger near the bottom edge (y > 380 median 8.09, 7.30-8.59).

**Offsets**: F ring - F hole median (+0.94, -0.97), mean (+0.95, -1.01), n 35 (single vias +0.43..+1.51 / -0.31..-2.00:
drill wander). B ring - B hole median (+1.06, +0.18), n 28. B ring - F ring median (-0.14, +0.97), mean (-0.12, +1.03),
n 25, drifting: y < 200 ~(-0.4, +0.9); y 200-360 ~(-0.1, +0.9); y > 380 ~(+0.2, +1.6) (VCE033 +1.89). B hole - F hole
median (-0.13, -0.14).

**Partly hidden F rings** (fitted on the free arcs; nothing from B or the drill):
- VCE001 (899.3, 30.9): thermal relief at the pour's top edge; three free arcs; agrees with its B ring (B - F +0.03, +0.72).
- VCE035 (892.8, 417.8): thermal relief, three lobes.
- VCE032 (807.2, 395.6): relief-like pocket with necks N / S / E and a stain; plain circle (807.35, 395.77) pulled by
  the flares; its B ring minus the local offset (807.12, 395.78), within 0.15.
- VCE020 (795.3, 287.5): F hole irregular (smudge, d 5.1), ring free apart from one trace W.
- B ring merged (F free): VCE002, VCE005, VCE009, VCE016, VCE020, VCE031.

**The brief's spots**: (779.2, 195.2) = VCE009 (779.8, 193.6), through (F d 6.86, B d 7.13; In4 barrel among four
spoke gaps, `z14_In4.png`; B ring merged into a B.Cu strip). (883.7, 427.7) not a via: VCE035's SW relief lobe, no hole
on either face. U2's east fan-out and the J2 contact ends: all in the file (VCE013 / 015 / 014 / 016 the J2 ones).

**Added / rejected**: none added (scan x 730-1026, 8 tiles zoom 4.5, overlay none, F.Cu and B.Cu); none rejected.
Doubtful: (876-879, 99-101) F.Cu a grey smudge at a gap's edge, not round, no edge on F or B: not a via.

**Neighbours outside the area** (report only): CW (F ring centres) drill (731.5, 100.0) ring (732.26, 98.79); drill
(731.1, 131.0) ring (732.26, 130.28); drill (731.2, 162.9) ring (732.04, 161.85); just outside the 15-mil margin
(730.7, 68.0), (730.3, 193.6). E: drill (1016.4, 301.9) ring (1016.95, 300.79); drill (1015.8, 341.0) ring (1016.62,
339.96).

**Check images** (`work\B\views\vce\`): `chk_F_{812,937}_{80,235,390}.png` / `chk_B_...` (final ids on F.Cu / B.Cu, 130
x 160, zoom 5.5; on B.Cu the marks ~1 above the B rings, as the offset predicts); `scan_F_*` / `scan_B_*`;
`z01_F/B`, `z02_F/B`, `z09_F`, `z14_B`, `z14_In4`, `z23_F/B`, `z37_F`, `z879_F`. Scripts / data: `batch_circle.py`,
`ringfit.py`, `build.py`, `emit.py`, `rfF.json`, `rfB.json`.
