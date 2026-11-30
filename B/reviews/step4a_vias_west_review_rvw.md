# Board B step 4a: via reviewer rvw, area W (x < 546) (2026-11-30)

Opus; ~228k tokens, 65 tool calls. The reviewer's final report, saved by the orchestrator. Build `--work v4a`; crops /
scripts `work\B\views\rvw\`. **Nothing wrong**: the 33 W vias complete, through all six layers, right type; free F.Cu
rings within 0.28 of the drawn centres. One hidden via, VW030, doubtful by ~0.5 in x. Checked to x <= 566 (also the
boundary vias VCW013 / 017 / 021 / 025 / 027).

| Sev. | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| doubtful | VW030 (221.0, 412.2), ring hidden on F and B | In4 anti-pad by horizontal `edges` at y + 1.46: 210.54..234.71, centre - drawn +1.63; free vias nearby read +0.70..+1.33 (median +0.89), so this one +0.74; F hole -> ring (+0.12, -0.04); B hole -> ring (+0.09, -0.05); weighted ~+0.5 in x | 221.0 | keep, or x ~221.4-221.5 if In4 is trusted; the photos cannot settle it |
| doubtful (low) | VW028-VW031, bottom row y ~412, hidden | In4 anti-pads (`circle In4.Cu --rmax 18` minus the local In4 - F offset): all four ~+0.55 in y; F / B holes -> ring dy -0.06..+0.40; VW029's B ring -> (-0.07, -0.22) | as drawn | keep (a uniform In4 shift along the row = photo distortion; the holes agree; In1 joins solid here, no help) |
| ok | VW004 (464.3, 105.6) | `circle F.Cu` d 17.65 off (-0.05, -0.85), 35 / 58 rays = an artefact of the 3-gap relief; radial `edges` r 7.93 / 8.00 / 8.08 -> d ~16.0, centred; B ring d 15.62 -> N, F position (-0.35, -0.05) | N | none |
| ok | J3 VW003 (76.7, 69.6), L | `circle F.Cu --rmax 16` d 17.71 off (-0.04, +0.05); radial r 8.56-9.01 | L | none |
| ok | J4 VW001 (428.0, 30.9), L | d 18.01 off (-0.04, +0.04); radial r 8.72-9.01; F hole d 5.0 (partly filled), B 7.52; barrel on all inner layers | L | none |
| ok | J5 VW032 (311.3, 432.9), L | d 17.25 off (+0.02, +0.02); radial r 8.47-8.62 all round (the stain above the ring, no bias) | L | none |
| ok | VW007 (170.7, 151.0), hidden | F hole -> (-0.01, +0.03); B hole -> (-0.06, +0.14); In4 anti-pad -> (+0.09, +0.34) | as drawn | none |
| ok | VW009 (268.2, 180.9), hidden on F | B ring d 15.61 -> F (-0.17, -0.04); F hole -> (-0.36, +0.46); In4 -> (+0.21, -0.30) | as drawn | none |
| ok | VW021 (60.1, 330.0), debris in the F hole | F ring d 15.62 off (-0.06, -0.05); B ring -> (-0.02, +0.20) | as drawn | none |
| ok | U3 side (x 300-560) | all vias by the bond fingers and in reliefs drawn and on centre; U3's L-shaped marks ~(278, 212), (275, 380) no hole on any layer | -- | none |
| ok | dark blob on F ~(512, 205) | irregular ~8 x 6, F only; `holes` nothing round; no hole on B / inner layers; over R22.1's land on B: a pit / stain | not drawn | none |

**Position on F.Cu**: 27 vias with a free or relief-bounded F ring (`circle F.Cu --rmax 16`, 14 for N; started from
the drawn centre and from the hole: identical): median |offset| 0.08, max 0.28 (VW014 (+0.20, +0.20), VW027 (+0.06,
-0.27)); none > 0.5 except VW004's artefact. Independent `edges` profiles on 14 vias: all within 0.15. Boundary vias
within 0.05. Offsets from the free vias (median, sd), minus F ring: F hole (-0.93, +1.15) sd (0.38, 0.31); B ring
(-0.15, +1.19) sd (0.23, 0.39); B hole (-0.93, +0.84); In4 anti-pad (+0.84, +1.46); In1 anti-pad (-0.72, +1.24). Six
hidden on F (VW007, VW009, VW028-VW031): every evidence line within ~0.6, except In4 for VW030.

**Type check**: N (30): F ring d 15.0-16.4, radial r 7.7-8.1; B 14.5-16.0 (VW023 16.9 on B, poor fit; 15.6 on F). L
(VW001, VW003, VW032): F d 17.25-18.0, radial r 8.5-9.0 (distinct from N); on B inside the oval lands; In1 anti-pads
(d ~23.3) as N's.

**Completeness**: `holes` over 0..562 x 0..472: 37 blobs per face = the 37 drawn vias one to one, no extras; 9 tiles per
face (190 x 160 zoom 4), bare and with overlay. In1-In4 at zoom 3: every via shows a barrel / anti-pad / relief / solid
join on each layer (all through); the extra inner blobs are relief gaps (In1 (338, 205), (558, 336), (558, 367); In4
(558, 154)) and specks d 2.6-3.5 on In2 / In3. No two vias at x < 1010 closer than 17.

PNGs (`work\B\views\rvw\`): `t_F.Cu_{95,285,475}_{80,240,400}_p.png`, `t_B.Cu_..._p.png`; `in_In{1,2,3,4}.Cu_{145,425}.png`;
`bot_stack.png` (VW030 / VW031 on F, B, In4); `s_L.png` (J3 / J4 / J5 L vias); `s_2.png` (VW004, VW021). Scripts
`batch*.py`, `hidden.py`, `prof.py`, `apx.py`, `rays.py`, `holes.py`.
