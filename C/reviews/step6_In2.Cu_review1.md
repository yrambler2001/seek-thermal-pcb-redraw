# Board C step 6c batch 1 -- In2.Cu pours: independent review `rz2`

Reviewer `rz2` (Opus), 2026-11-27. Drawing reviewed: the drafter's private build **`z2`** (`work/C/drafts/z2`), zones Z201
(main GND pour), Z202 (island Q inside the L loop), Z203 (VW025's island) and the 37 via joins. Judged from the photo
and the drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`, `zonecheck.py`); no decision file, no
drafter's / surveyor's report opened. Crops: `work/C/views/rz2/`. Design values = photo reading + In2 offset (copper
-0.5, gaps +0.5, a single copper edge 0.25 inward). Scratch scripts (only batch `measure.py` cuts at chosen points,
place crops side by side, and read the drawn relief polygons' corner points): `<scratchpad>/rz2/`.

**Result: 0 wrong, 3 doubtful (D1-D3) + accepted notes. Connectivity is right everywhere; every GND via's join
(spokes, widths, closed sides) matches the photo; every edge segment within ~0.5.**

## Findings

### D1 -- TH2's In2 flare toward trace A (SHUTTER_A) and the pour's two gaps beside it (420-462, 375-420)

- **Photo**: TH2's In2 pad is not round on its SW side: where trace A leaves it, the copper flares (a teardrop) and the
  pour's gaps (dark bands A on the NW side, B on the SE side) follow that flare at the normal gap.
  - Flare widths across trace A's axis (x + y 837.3), `measure.py C cut In2.Cu X Y --angle 45 --len 16 --thr 165` at
    axis points: (448, 389.3) 25.7 raw (inside the drawn pad), **(444.5, 392.8) 20.1 raw** (-9.96 .. +10.18 from the
    axis; 3.0 outside the drawn pad's r 30.65), **(441, 396.3) 13.4** (-6.6 .. +6.8; 8 outside), **(437.5, 399.8) 7.0**
    (-3.8 .. +3.2; 13 outside), (434, 403.3) 3.8 = the plain trace from there on (3.4-3.5 at 430.5 / 427 / 423.5).
    So the flare runs ~15 mil down the trace from the pad's edge. TH2's copper also bulges W: at y 378 / 385 its edge is
    at x 437.6 raw (r 32.4 / 35.0 from (468.46, 369.14) against the drawn pad r 30.65); on the S side at x 462 it is round
    (r 31.7 raw).
  - Band A (NW gap): `cut ... --dark --thr 165` y 378: dark x 430.4-437.8 (7.35 raw), y 385: 430.3-437.3 (7.0), y 393:
    429.5-435.8 (6.3). Band B (SE gap): x 450: dark y 400.0-407.4 (7.3 raw), x 462: 400.1-406.7 (6.6).
- **Drawing**: round pad + round 75.3 knockout + the track's 7.2 channel. Where the flare is, the drawn GND fill runs
  into the photo's gaps: Z203's edge at y 385 is x 434.4 (photo pour edge 430.55: 3.8 more copper), at y 393 x 431.9
  (photo 429.75: 2.2), at y 378 x 431.9 (photo 430.7: 1.2); Z201's edge at x 450 is y 401.9 (photo 407.15: **5.3 more
  copper**), at x 462 406.2 (photo 406.45: ok). `zonecheck`: EXTRA (446.2, 408.9) 117 mil^2 and (432.0, 388.1) 66 mil^2
  (the fill over bands B / A), MISSING (448.3, 397.9) 94 and (440.4, 389.5) 71 (the flare itself). The largest
  difference on the layer apart from the pale patch; visible at 1x (crops `th2sw_ol.png`, `th2sw.png`, `th2sw_bare.png`).
- **Why doubtful**: the cause is SHUTTER_A copper (TH2's pad + teardrop), not the GND outline. **Proposal**: no change
  to Z201 / Z203; give TH2.1 a teardrop toward trace A in the teardrop step (length ~15 from the pad edge, ~20 wide
  where it leaves the pad, ~13 at 8 out, ~6.5 at 13 out), after which kicad-cli's fill makes bands A / B by the rules.
  If the flare should exist before then: a small SHUTTER_A zone traced to the points above (DRAFTING "Necks and
  bridges"), e.g. edge points (design) (437.6, 385.9) - (436.5, 391.8) - (435.0, 397.3) on the NW side and (451.5,
  399.8) - (445.7, 401.0) - (439.6, 401.9) on the SE side. The orchestrator decides.

### D2 -- narrow tips / wedges of the fill that the original's pour does not have (~250 mil^2 in all, no join)

The original's fill leaves out copper narrower than ~4.5-5 mil between neighbouring clearances (its cusps are blunt and
its narrow tips end early); KiCad with `min_width` 2.5 keeps them. The places (EXTRA = drawn copper over the photo's
laminate; photo dark across each):
1. **The finger E of T_d inside island Q (800-814, 205-235)** (Z202; crops `finger805.png`, `tip803.png`): photo finger
   right edge (`cut ... --angle 0 --len 8 --thr 165`, raw) y 204 805.0, 208 806.35, 212 808.25, 216 810.1, 220 808.7,
   224 805.9, 227 802.7 (width 3.2), tip at y ~228.5; drawn: the knockouts of VCE010 / VCE012 (r 15.75) meet in a cusp
   at (813.5, 216) (3.6 beyond the photo) and the tip runs on to y ~234.5 (~4.5 wide there, 6 mil beyond the photo).
   EXTRA 36.8 mil^2 (thick 5.0).
2. **The tip W of VW027 (422-430, 421-436)** (Z201; `w427.png`): drawn tip (428.7, 422), photo tip (426.5, 426) (cuts y
   427: 3.37 raw, y 430: 6.49, the NW edge itself matches: 419.3 vs 419.6 at y 430). EXTRA 41.2 (3.6).
3. **Both sides of where VE029's S relief sector meets VE034's knockout (1126-1148, 385-393)**: drawn copper 3.7 thick at
   x 1131; photo dark across x 1130-1147. EXTRA 32.8 + 30.2 (4.7 / 4.4).
4. **The neck between VCE029's and VCE035's knockouts (905-922, 403-412)**: drawn 2.9 wide; photo: the two knockouts
   merge. EXTRA 29.2 (4.2). Not needed for connectivity (the piece S of A3 joins the main pour below L's end at (930-945,
   355-380), as on the photo).
5. **The wedge NE of VE005 between its relief and VE003's knockout (1057-1063, 99-105)**: EXTRA 30.2 (4.8).
6. VCE031's relief SW corner (782-789, 414-421): EXTRA 24.2 (3.3); VW025's relief SE corner against Z203's free W
   edge (347-357, 403-414): EXTRA 23.6 (2.9).
7. Small cusps < ~10 mil^2 each: (708, 67) VCW003's knockout / L's channel, (686, 88), (857, 248) VCE013 / VCE020,
   (1257, 357) VE028's channel / H3.

**Proposal**: accept (KiCad's fill behaviour; none of these carries a join; each <= ~40 mil^2, hardly visible at 1x).
Not a global `min_width` raise: the necks the rules make narrower than the photo would go first (the strip under T_e
drawn 4.0, photo 4.6 design -- the known TE difference; the (688, 56) neck drawn 4.5, photo 5.7). If wanted, notch only
1 and 2 in the outlines (Z202: a free edge from ~(808.0, 212) through (809.85, 216), (808.45, 220), (805.65, 224),
(802.45, 227) to the tip (800.3, 228.6), design; Z201: end the tip at ~(426.3, 426.2)).

### D3 -- VW010's knockout (isolated S via, CAM_VCC2, (340.5, 212.5)) reads ~1.5 smaller than the rule

- Photo (`cut In2.Cu 340.5 222 --angle 90 --len 12 --dark --thr 165`, also at x 336 / 345, and `cut 350 212.5 --angle 0`):
  S edge 226.2 raw (design 226.45; drawn 228.25: **1.8**), E edge 354.7 raw (design 354.95; drawn 356.25: **1.3**); the N /
  W sides merge with VW009's relief and trace A's channel. So d ~28.5-29 design against the rule's 31.5 (the other S
  vias read 31.04 raw = 31.5). Crop `vw010_bare.png` (clean, no scratch). zonecheck MISSING (339.0, 226.6) 28 mil^2 (2.0)
  and (354.9, 215.8) 18 (1.5).
- The same kind as the README's known differences (one rule per type; no join is cut: the copper below VW010 is not
  VW009's path, VW009 joins N / E). **Proposal**: accept; add "VW010 (anti-pad ~1.5 smaller)" to the known list.

## Accepted (measured, no change proposed)

- **VW014's SW relief lobe** ends at x 27.75 design (dark `cut ... --dark --thr 165` y 268: 27.5-34.3 raw, y 271:
  27.5-35.6) against the drawn sector's 23.9; the NW lobe matches (24.55 vs 24.16). A 4 x 6 mil copper corner the
  drawing leaves out (MISSING (26.0, 267.6) 18.8 mil^2); a relief keep-out cannot show it, below 1x.
- **VE009's knockout** (VIN): r 14.18 raw about (1244.0, 147.9) (`circle`, 43 rays, rms 1.4 px) -> d 28.9 design, its pad
  gap 5.7 design against 7.6: the known **VIN** difference (MISSING (1256.1, 152.7) 50 mil^2, the 1.5-thick sliver along
  the VIN trace (1185.6, 195-271) 94 mil^2).
- **L's channel and A3's S side read wider than the track rule** (one rule per type): L at y 100 / 150 / 200 / 300 (`cut
  ... --angle 0 --len 14 --thr 165`): W gap 7.4 raw (7.9 design), E gap 7.9 raw (8.4 design) against the drawn 7.2, so the
  drawn pour is 0.7-1.2 closer (EXTRA slivers 1.5 thick at x 953.3 and (890, 335)); A3 at x 870 / 890: N gap 7.2 design
  (ok), S gap 8.1 design.
- The neck (688, 56) under VCW002: photo 6.16 raw at x 689 (5.66 design), drawn 4.53 (both knockouts by the rule); VW027's
  knockout ~1 smaller on its S side (strip under it photo ~5.0, drawn 4.6); H3's knockout 1.0 / 1.2 smaller on its W / N
  sides; H1's 1.1 larger W / 0.5 smaller E (drill registration ~0.8, plus a brown stain at (110-118, 65-95) = EXTRA
  (115.3, 79.8) 97 mil^2); VE019's S relief lobe ~2.5 shorter (MISSING (1310.5, 281.5) 17 mil^2).
- **The bottom-left chipped edge** (36-70, 405-440): band-averaged edges (`edges ... --thr 165 --band 12` along the
  normal) within -1.3 .. +1.2 of the drawn trace except one tooth at (55, 423) (4.0); the stained teeth read dark at the
  zonecheck threshold (EXTRA (48.6, 417.4) 83 mil^2): photo effect.
- The pale patch (765-815, 335-385): see-through, not copper (MISSING (792.5, 358.4) 197, (806.0, 359.6) 56, (790.4,
  343.4) 26): drawn bare, right.
- The straight hairlines in the overlay inside solid copper (e.g. y 414-421 from VE037 to x 930, y 101 / 106 W of VCW006,
  y 253.6 / 261 W of VCE016): spoke bands / fill-fracture lines, all inside copper, no gap crossed.

## What I checked and found right

| Item | Checked | Result |
|---|---|---|
| Connectivity | `trackcheck.py C In2.Cu --work z2`; by eye at every GND via | 13 groups joined, 0 open / extra join / loose; 3 fill pieces = main pour (i2g01), island Q (Z202: VCE002, VCE016), VW025's island (Z203), as on the photo; the laminate-field GND vias VCW022, VCW028, VCW035, VCE006, VCE026 bare barrels on both; no In2 item in the build's DRC |
| Spoke sets (28 joined GND vias) | contact sheets `sheet_v1..5.png` (photo + drawn relief sectors) | all as on the photo: 4 spokes VW014, VCW033, VE006, VE010, VE011, VE014, VE027, VE037; VW009 N E; VW025 E; VCW001 E S W; VCW006 N S W; VCW020 N W; VCE034 N; VCE021 E S W; VCE016 E S W (N merged with VCE014); VE005 S W; VE012 S; VE013 E S; VE018 N E W; VE019 N W; VE020 N E S; VE029 E W; VE033 N E; VE036 E S; VCE001 E W; VCE002 E (C-relief open E, the link); VCE031 S |
| Spoke widths | 3 cuts per spoke at r 11 / 12.9 / 15 (`cut ... --len 9`, Otsu; re-cut with `--thr 165` where scratched), drawn widths from the relief polygons | photo narrowest 6.0-7.1 design for the drawn 6.8 (VW025 E 6.5-6.8 at thr 165; VCE031 S neck 6.4-7.15 at y 411-415, centre 0.5 W); VW009 E photo 8.2-8.5 (drawn 8.6); VE020 N 4.6 / E >= 9.3 / S 4.3 (drawn 4.9 / 8.7 / 4.2); VE010 S 6.8-7.0 (lobe cuts y 164 / 166.5; the low single readings were scratches); VW014 W 7.4 |
| Relief size | diagonal dark cuts through VE027, VE011, VCW033, VE006, VW014 | dark from r 8.4-9.0 to 17.2-17.9 raw (pad 8.15, outer 17.5-18.0 design; drawn 8.125 / 17.625) |
| Top edge | `edgeline` y 26, x 200-560 / 720-860 / 930-1240, step 10 | 25.53 / 25.93 / 25.67 raw -> 25.8-26.2 design; drawn 26.01 |
| Bottom edge | `edgeline` y 453, x 160-300 / 470-640 / 700-950 / 960-1250 | 453.22 / 453.62 / 453.53 / 453.74 raw -> 453.0-453.5; drawn 453.35 |
| Left / right edges | `edgeline` x 17 (y 170-345), x 1354 (y 120-360) | 16.78 / 1354.57 raw -> 17.03 / 1354.32; drawn 17.02 / 1354.33 |
| Top-left arc | radial `edges` from (154, 163) at 182-252 deg | design radius 136.2-137.0 (mean -0.24 vs drawn 136.99; one -2.0 at 210 deg on a scratch); H1's knockout meets the top pull-back in a cusp at (152-157, 27) on both |
| Right corners | crops `tr.png`, `br.png`; `circle` at H2 | H2 r 56.2 design (d 112.4, rule 112); cusps (1277, 26), (1350, 101), (1278, 452), (1350, 378) on both |
| H4 / H5 | `circle` | H4 r 29.73 design (d 59.5); H5's knockout merged into the left / bottom-left pull-back as drawn |
| Necks carrying the main pour | crops + cuts | (688, 56) drawn 4.5 / photo 5.7; VCE001's strip ok; bottom strip under T_e drawn 4.0 / photo 4.56-4.68 (TE known), under VW027 drawn 4.6 / photo ~5.0; (425, 297.7) 7.8 on both; gap VW002-VW003 (403, 140) photo 6.29 / drawn 6.34; VW002-VW006 photo 6.36 / drawn 5.87; L - VCE015 (953-968, 240) ~15 on both |
| Island Q (Z202) | crops `z202n.png`, `z202s.png`, `vce002.png` | closed on all sides as on the photo; W free edge (768-774, 70-122) traced within ~0.5; VCE002's E link 6.9 design (drawn 6.8); VCE016 W / E / S |
| VW025's island (Z203) | `z203.png` | closed by the via-row band, TH2's gap, trace A's channels; E spoke only; W free edge x ~349-350 (y 410-428) on both |
| U2 laminate field / finger by T_c / pale patch | `fieldN.png`, `fieldS.png`, `finger.png` | edges = the knockouts and channels as on the photo; the finger (719-737, 372-445) and its rounded top (725, 372) right; the pale patch bare |
| No-net copper | whole layer | none on In2 (as surveyed) |
| zonecheck | `zonecheck.py C In2.Cu --work z2 --png work/C/views/rz2/zc_In2.Cu.png` | MISSING 87 blobs / 1231 mil^2, EXTRA 416 / 4392; x < 320 alone EXTRA 233 / 2112 = grinding scratches (crops `sheet_s3.png`); every blob > ~15 mil^2 explained above (D1, D2, D3, accepted notes) |

## Orchestrator's routing (2026-11-27)

Opus, ~355k tokens, 142 tool calls. 0 wrong, 3 doubtful; no fixer for In2:
- D1 (TH2.1's SW flare into trace A, ~350 mil^2): a teardrop, not pour; **step 8** (teardrops fitted to C's own
  flares, as D's step 8d; TH2.1's In2 flare is one of them). The GND outlines stay.
- D2 (seven narrow tips / wedges below ~4.5-5 that the original leaves out, ~250 mil^2, no join): **accepted** as a
  known difference (KiCad keeps fill down to min_width 2.5; a larger min_width would endanger the T_e strip 4.0 and the
  (688, 56) neck 4.5; no notches, by the no-over-polishing rule).
- D3 (VW010's knockout ~1.5 smaller than the rule): **accepted**, added to the known one-rule differences.
