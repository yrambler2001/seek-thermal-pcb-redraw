# Board C step 4a: via review rvce, area CE (740 <= x < 997, checked 725-1012) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent reviewer (photos + drawing only), the shared build
after the drafts (commit 0837f56). Opus.

**Verdict: no changes.** All 35 VCE vias real and through, none missing, every position within 0.5 mil of its F.Cu
ring, every type right (34 L, 1 S = VCE005, no R). One registration note: VCE008's B.Cu ring sits off the local F-B
offset (a bad point for the B.Cu field).

| sev | place | measured (command) | drawn | suggestion |
|---|---|---|---|---|
| ok (within 0.25) | VCE001 (890.9, 38.7), F, in the pour | visible F ring arcs (top notch, NW / NE, SW / SE gaps; 15 rays, `edges`, `rays.py`) -> **(890.86, 38.55)** d 16.81; fixed r 8.1 -> (890.85, 38.45) rms 0.44; ring top edge y 30.34; F hole (889.73, 38.15) + the strip's median hole-to-ring offset -> (890.43, 38.38); B ring (890.68, 36.51), but the local B-F dy scatters -1.3..-2.15 (B fixes y only ±0.4) | (890.9, 38.7) | below 0.5, may stay; best estimate y 38.5; type L (holes F 7.69 / B 7.48) |
| ok (drawing), doubtful (registration point) | VCE008 (882.9, 137.3) | F ring free (`edges F.Cu`): x 874.90 / 891.04, y 129.12 / 145.44 -> **(882.97, 137.28)** d 16.3; B ring (`edges B.Cu`) x 874.87 / 890.94, y 126.84 / 143.43 -> (882.91, 135.14) (ray fit (882.88, 135.12) rms 0.16): **B - F (-0.06, -2.15)**; neighbours VCE005 (-0.15, -1.30), VCE007 (-0.25, -1.28), VCE004 (-0.07, -1.35); In4 anti-pad - F ring (-1.08, +0.07) here vs (-1.04, +0.30) / (-1.06, +0.39) at VCE007 / VCE004: In4 agrees with F, the B ring is the odd one | (882.9, 137.3) | keep; down-weight / exclude VCE008's B ring in the B.Cu fit; VCE001 / VCE002 also read ~-2.1 (look at the top row's B pattern) |
| ok | VCE005 (883.0, 105.9), type | hole F 6.19 / B 5.82 (`holes` 6.18 / 5.81); In1 barrel 9.33 (S ~8.9, L ~10.6); the only S here | S | none |
| ok | VCE033 (846.7, 425.4), type | F ring free all round d 16.36 rms 0.13 (B 16.65-16.9 where a neck joins): normal, not R; drill large: F hole 9.60 (ragged rim, rms 2.0), B 8.63, barrels In4 10.97 / In1 10.85; offset (-0.07, +0.03) | L | none |
| ok | VCE031 (800.0, 402.6), spokes on F and B | F circle (800.03, 402.57) d 16.82; rays clear of the spokes (800.37, 402.43) rms 0.64 (the strip's max offset 0.41); B ring (800.18-800.74, 400.91-400.99): B-F ~-1.5..-1.7; L (8.57 / 8.25) | (800.0, 402.6) | none |
| ok | VCE034 (885.7, 424.5), spokes on F and B | F rays (885.67, 424.44) d 16.49 rms 0.23; B ring (885.69-885.75, 422.85-422.98), B-F (0, -1.5); L (8.54 / 8.20) | (885.7, 424.5) | none |
| ok | VCE012 (820.1, 231.6), debris in the F hole | rays from r 6 without the NE trace (819.94, 231.75) rms 0.20; edges x 811.78 / 828.17, y 223.89 / 239.65 -> (819.98, 231.77); F hole fit (7.29) spoiled; B hole 7.67, In1 barrel 10.89 -> L | (820.1, 231.6) | none |
| ok | VCE027 (920.8, 345.4), debris in the F hole | plain `circle` fails (fits the debris: d 13.7, rms 15); rays from r >= 6 (920.88, 345.47) d 16.18 rms 0.15; L (B hole 8.00, barrels In4 10.88 / In1 10.60) | (920.8, 345.4) | none |
| ok (note) | VCE029 (925.0, 391.5), VCE022 (920.9, 299.7) | `circle` -0.28 / -0.19 (pulled by joining traces); arc fits without the trace (+0.04, +0.01) / (-0.02, -0.02) | - | none |

**Positions (F.Cu ring - drawn):** 41 vias (the 35 VCE + VCW012 / 015 / 019 / 022, VE023 / 027 in the margins),
mostly `circle F.Cu --rmax 14`, special cases by per-ray `edges` fits: median |offset| 0.05, max 0.41 (VCE031,
spoke-free fit; full fit 0.04); none > 0.5. B ring - F ring median (+0.11, -1.51), dy -1.11..-2.15; F hole - F ring
median (-0.70, -0.23).

**Types:** 34 L, 1 S (VCE005), no R. Free F rings d 15.7-16.5; the two pour-relief rings read larger on F (gap edges
spread: VCE001 16.85, VCE031 16.82; B normal 15.94 / 16.66). L holes F 7.62-8.75, B 7.29-8.66; clean In4 barrels
10.1-11.0. Every drawn drill matches its type.

**Completeness: complete** (nothing missing, nothing extra, no duplicates). `holes F.Cu 725 0 1012 472`: 41 blobs =
37 vias + 4 irregular relief gaps (rms 8-9 px: (900.0, 47.5), (808.9, 393.1), (876.7, 415.0), (876.5, 433.7)); B.Cu 40
= 37 + 3 relief gaps; each of the 37 pairs with a drawn via. 8 F.Cu + 8 B.Cu tiles (150 x 120, zoom 4.5, bare and
overlay): no undrawn hole (incl. U2's east fan-out, via columns 756 / 788 / 820 / 851, rows 74-357; X1, J2, R3).
Six-layer sheets: hole or barrel on all six layers for all 41. Boundaries: VCW at x 724.6-725.8, VCE from 755.5; VE023
/ VE027 at 1010; F blobs at x 1013-1032 = relief gaps of VE011 (1023.2, 169.9); inner-only dark blobs (727.2, 274.8)
In1 and (727.4, 187.8) In4 = relief gaps of VCW022 / VCW017.

Files (`work\C\views\rvce\`): tile_F.Cu_{800,940}_{60,180,300,412}.png, tile_B.Cu_*; sheet6_1..4.png; vce001_F / _B,
vce008_005_F / _B, vce031_FB, vce034_FB, vce033_FB, debris_vce012_vce027_F, edge1012_FB, inner_blobs_727.png; ringfit.py,
rays.py, tiles.py, sheet.py, ringfit_F.txt, ringfit_B.txt.

Agent usage: ~221k tokens, 64 tool calls, ~14 min.
