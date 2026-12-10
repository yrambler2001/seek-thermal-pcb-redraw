# Board B step 4a: via reviewer rvce, area CE (746 <= x < 1003) (2026-11-30)

Opus; ~194k tokens, 64 tool calls. The reviewer's final report, saved by the orchestrator. Build `--work v4a`; crops /
scripts `work\B\views\rvce\`. **No wrong or doubtful finding**: the 36 vias (VCE001-VCE036) complete, all real through
vias, all N, every F.Cu ring centre within 0.18 of the drawn centre.

| Sev. | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| ok | VCE009 (779.8, 193.6) F.Cu | F ring (779.82, 193.56), d 15.52, rms 0.80, 67 / 72 rays | (779.8, 193.6), N | keep |
| ok | VCE009 / U2.E4 / U2.F4 B.Cu | note A | drawn hole to E4 land 3.88 (= DRC 3.85) | keep; the DRC entry goes once nets exist |
| ok | VCE001 (899.3, 30.9) F.Cu, relief at the top edge | ray fit (13 rays, spoke flares out) (899.34, 30.86) d 15.55 rms 0.17; B ring (899.33, 31.64) d 15.30 | as measured, N | keep |
| ok | VCE035 (892.8, 417.8) F.Cu, relief | ray fit (15) (892.80, 417.77) d 15.93 rms 0.14; edge radii NW 7.78 / SW 7.77 / NE 7.87 / SE 7.95 / E 8.02 (W a spoke) | as measured, N | keep |
| ok | VCE032 (807.2, 395.6) F.Cu, pocket with necks and a stain | ray fit (14) (807.09, 395.58) d 15.47 rms 0.20; B ring (807.26, 397.27) = the neighbours' B - F (+0.1, +1.83) | as measured, N | keep |
| ok | VCE020 (795.3, 287.5) F.Cu | odd hole with a light core; `circle` (+0.21, +0.34) off (ring joins copper); ray fit (20) (795.23, 287.53) d 15.70 rms 0.16; B ring (795.25, 288.84) d 15.99 | as measured, N | keep |
| ok | near J2 F.Cu: VCE013 / 014 / 015 / 016 / 007 | off 0.03-0.07 | as measured | keep |
| ok | two unmatched dark blobs | B.Cu (883.9, 428.5) d 12.9 = VCE035's relief lobe; In3 (938.6, 53.3) d 3.9 a pit in a stain | nothing | none |

**Note A (VCE009 on B.Cu)**: E4, the via and F4 are one piece of copper (`edges B.Cu 779.5 165 779.5 225`: copper
170.6-191.7, hole 191.7-198.9, copper 198.9-218.3): the via is on E4's net; the clearance error is same-net. On the
photo the hole is further from E4 than drawn: E4 land measured (779.25, 178.45) d 15.81 (drawn (779.34, 178.48) d
15.38), hole (779.35, 195.35) d 7.14, hole edge to land edge ~5.4-5.6 vs 3.88 drawn: the drill sits ~1.0 below the ring
centre, and U2's lands were placed from B.Cu, the vias from F.Cu (here B.Cu ~(-0.3, +0.9) from F.Cu; no registration
yet).

**Position statistics (F.Cu)**: 36 / 36 measured (`circle F.Cu --rmax 14`, batched, `ringcmp.py`): median |offset|
0.05, max 0.40 (VCE020, ring joins copper); with ray fits for the 4 partly hidden rings: median 0.05, max 0.18 (VCE002,
rms 1.83). None > 0.5. F holes a median (-0.94, +1.01) from the drawn centres. For the registration: B ring - drawn
centre median ~(-0.1, +0.95), varying: y +0.4..+1.2 at y < 260, +1.3..+1.8 at y > 380; x -0.5 top-left to +0.3
bottom-right (photo misregistration).

**Type check**: F ring d 14.89-16.20 (`circle`), 15.47-15.93 (ray fits); B 15.13-16.19; holes F median 7.01, B 7.11. Two
B fits large where the ring merges with copper: VCE009 (17.69, a 90-deg arc, edge radius 7.4-7.75), VCE020 (16.70);
their free F rings 15.52 / 15.70. All 36 N (no L in CE: none of J3-J9 in this strip).

**Completeness**: `holes` (d 4.5-11) on F.Cu and B.Cu over 731..1018 found exactly the 36 drawn vias plus E's two at x
1016 (not drawn in v4a); the only extra blob the B.Cu relief lobe above. Every via shows on In1-In4 (anti-pad / relief
/ barrel / pad; barrels missed by the blob finder checked by eye). Tiles 150 x 120 zoom 4.5 on F.Cu and B.Cu, bare and
with overlay; half-strip tiles on the inner layers. U2's east fan-out (columns 1-5, rows A-K, to x 890): nothing
missing. Near J2: no via in J2.1-J2.5 or the left tab. In1 (995, 340) = the west relief lobe of E's via at (1016, 341).
The 731-746 margin: VCW007 / 012 / 016 / 020 / 023 / 033, each on F and B holes. No via drawn twice (closest pair 22.2
apart); every drawn via real.

PNGs (`work\B\views\rvce\`, bare | overlay): tiles `F.Cu_806_{60,180,300,420}.png`, `F.Cu_956_*`, `B.Cu_806_*`,
`B.Cu_956_*`, `In{1,2,3,4}.Cu_867_{120,355}.png`; spots `B.Cu_780_194.png`, `F.Cu_899.3_31.png`,
`F.Cu_892.8_417.8.png`, `F.Cu_807.2_395.6.png`, `F.Cu_945_235.png`, `B.Cu_985_325.png`, `B.Cu_884_428.png`,
`In3.Cu_938.6_53.3.png`, `In1.Cu_975_335.png`. Scripts `ringcmp.py`, `holecmp.py`, `rayfit.py`, `tiles.py`.
