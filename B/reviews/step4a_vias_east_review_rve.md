# Board B step 4a: via reviewer rve, area E (x >= 1003) (2026-11-30)

Opus; ~188k tokens, 55 tool calls. The reviewer's final report, saved by the orchestrator. Build `--work v4e`; crops /
scripts `work\B\views\rve\`. **Nothing wrong; no change suggested.** All 36 VE vias + VCE014 (991.3, 224.7) real
through vias, each drawn once, positions within 0.2 of the F.Cu rings, every N / L type matches both faces. One
doubtful: VE013's type (lean N).

| Sev. | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| ok | row of 4 at y ~301: VE024 / 025 / 026 / 027 | F ring (1016.95, 300.78), (1052.38, 300.73), (1087.87, 300.78), (1127.69, 300.60); midpoints between the C10 / C9 / C8 lands 1017.3 / 1052.4 / 1088.0; B rings (-0.36..+0.03, +0.97..+1.14) from F | as measured, N | none |
| ok | VE024 / VE029 next to C10, B.Cu (DRC 4.3-4.7) | `edges B.Cu 995 301.8 1027 301.8`: no edge between C10.1 and VE024's hole; copper unbroken C10.1 -> VE024 -> C9.1 (a B.Cu bar, notched above and below); same at y 341.2 C10.2 -> VE029 (hole 1012.1-1019.0) -> C9.2; VE029 F centre (1016.62, 339.96) | (1017.0, 300.8), (1016.6, 340.0) | positions right; the tight gap is real, a same-net join (step 4b); nets / teardrops close the 0.5 ring-to-land gap |
| ok | VE021 (1317.0, 258.5) next to U4's EP (DRC 4.9) | F ring (1316.97, 258.50) d 15.88 in a thermal relief; `edges B.Cu 1317 240..275`: copper continuous from U4's EP down to the hole (255.2-263.2) and on to 267.2; VE022 the same | N | none: in the EP's copper (same-copper join) |
| ok | VE021's large hole: a different drill? | outer hole F 8.48 / B 7.99 (VE022 7.50 / 8.12); inner bore as every via: In1 5.59 (VE022 5.20), In2 6.50, In4 6.09 barrel 9.27 (VE022 6.02 / 8.97); In1 joins both solid; In4 both in d ~24.2 anti-pads; others large on the outer faces only (F VE033 8.46, VE034 8.62, VE032 7.98, VE004 7.91; B VE028 7.97, VE036 7.96) | drill 7.1 | same drill (outer hole reading scatters 6.3-8.6 with the finish; the inner bore 5.2-6.2) |
| ok | 5 free L: VE015 (1101.3, 203.9), VE017 (1101.2, 227.9), VE016 (1219.5, 207.8), VE033 (1204.7, 390.1), VE034 (1228.5, 390.0) | F ring d 17.92 / 17.92 / 17.71 / 18.27 / 18.45; B 17.56 / 17.53 / 17.51 / 17.49 / 17.42; offsets <= 0.14 | L 17.6 | none (the brief's coordinates were the F holes) |
| ok | L in the B.Cu ovals: J7 VE001 (1237.0, 32.0), J8 VE010 (1348.1, 139.6), J9 VE036 (1225.5, 433.8) | F rings in reliefs d 17.90 / 18.03 / 17.73, offsets <= 0.07; on B hidden in the land; hole on all six layers | L | none |
| ok | rings near the bottom edge (y > 380) larger on F | F: VE032 15.82, VE035 16.07 (N); VE033 18.27 (sector 18.22, profiles 18.2 / 18.55), VE034 18.45 (sector 18.07, profiles 18.6 / 18.85), VE036 17.73 (L); B 15.24 / 15.41 (N), 17.49 / 17.42 (L) | 2 N, 3 L | types unchanged (F ~+0.4 near the bottom; the L - N gap on B still ~2.1); VE034 / VE033 profile centres within 0.4, circle fits 0.14 / 0.05 |
| doubtful (lean ok) | VE013 (1274.5, 170.6) | F ring in a relief (spokes N, E, S): full fit d 16.61 (rms 1.72, 42 / 57 rays), sectors 16.26 / 16.29; B ring hidden in a wide trace; N in reliefs read 15.5-16.4 on F, L 17.7-18.5 | N | keep N |
| ok | VE016 (1219.5, 207.8) on In2 | no hole on In2: a pad with ground-in smear covers it (`level` 212-217); hole / barrel clear on F, In1, In3, In4, B | through | none |
| ok | hole-like spots, not vias | F (1131.1, 358.3) d 4.5 = a fragment of VE031's relief gap (nothing on B); In3 (1008.6, 373.4), In2 (1320.9, 198.3) and faint In2 / In3 blobs (1304.7, 153.1), (1039.1, 240.1), (1037.5, 259.1), (998.5, 125.3), (1340.6, 165.9), (1090.0, 358.8): none on F or B | not drawn | none |

**Position statistics** (F.Cu ring vs drawn; all 37 with `circle F.Cu --rmax 14` / 16 for L): median |offset| 0.045,
max 0.20 (VE008, ring on a trace, 52 / 61 rays); none > 0.5. For the registration: B ring offset from F grows with y,
~(-0.4..+0.3, +0.6..+1.0) at y < 300, (+0.0..+0.75, +1.6..+1.9) at y 385-415.

**Type check**: N F 15.44-16.61 (median ~15.85), free B 15.24-15.83; L F 17.71-18.45, free B 17.42-17.56; cleanly
separate. E has 8 L (VE001, 010, 015, 016, 017, 033, 034, 036). Inner bore / barrel the same for both (hole 5.2-6.2,
barrel 8.6-9.8): one drill.

**Completeness**: `measure.py B holes F.Cu|B.Cu 985 0 1384 473 --dmin 4 --dmax 12`: 38 spots on F, 37 on B; all 37 on
each face drawn vias, the extra F spot the relief fragment. Six-layer contact sheets: a hole / barrel at every drawn via
on all six layers (VE016 on In2 smeared). Overview tiles zoom 4, F and B with the overlay: nothing missed. No
duplicates; nothing else drawn at x 988-1003.

PNGs (`work\B\views\rve\`): `t_F.Cu_{1090,1288}_{80,236,392}.png`, `t_B.Cu_*.png`; `sheet_1.png`-`sheet_4.png`;
`z_F_u4vias_none.png`, `z_B_u4vias_none.png`, `z_In1_u4vias_none.png`, `z_In4_u4vias_none.png`; `z_F_ve012_013.png`,
`z_B_ve012_013.png`; `z_B_c10vias.png`; `z_In2_ve016.png`; `x1_strip.png`-`x3_strip.png`. Scripts `ringbatch.py`,
`sheet.py`.
