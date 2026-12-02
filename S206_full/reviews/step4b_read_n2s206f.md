# Step 4b reader n2s206f (team 2), S206_full (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n2s206f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S206_full\netlist\team2\`; `netcheck.py S206_full S206_full\netlist\team2 --work v4`: 0 bookkeeping
problems. Crops `work\S206_full\views\n2s206f\`.

- `F.Cu.yaml`: 13 groups, 28 isolated objects (2 entries). `B.Cu.yaml`: 23 groups, 28 isolated objects (4 entries).
  `Numbers.yaml`: 18 numbers on 53 objects (51 vias + TH1 = 11, TH2 = 10), 9 unnumbered vias.

**How**: by eye on `view.py` crops (the whole board tiled at zoom 4, then every land, via and trace at 40-110 mil, zoom
7-22); each join or gap confirmed with a `measure.py cut` at chosen points (named in the notes); no region / threshold
scripts. Numbers: a small script cropped the original IMG_9523 and printed the via ids beside their predicted places
(the 22 registration points); every digit read by eye.

**Read**
- B.Cu: one large pour holds all 9 unnumbered vias (V001, V013, V032, V038, V039, V047, V053, V059, V060) solid, and all
  20 vias numbered "1", plus the caps' outer pads, U2.5, C9.2, C3.1, U2.2, the H holes, P3.MP, P3.2, P3.24, J1.1, J1.12:
  the numbers and the copper agree.
- J1 / P3: each J1 contact 1-11 joins one P3 contact (J1.11-P3.4, J1.10-P3.6, J1.9-P3.8 ... J1.2-P3.22, J1.1-P3.24);
  several chains also join an R3 land or a via.
- F.Cu: one pour (incl. the bare gold round H1 / H2, H3 and the die's border). Fan-out traces via to bond land:
  V010-U3.16, V013-U3.15, V012-U3.14, V014-U3.13, V016-U3.12, V018-U3.11, V021-U3.10, V025-U3.9, V024-U3.8, V030-U3.7,
  V033-U3.4, V034-U3.2; U3.1 runs into the pour.

**Doubtful**
1. P3's whole x 685.6 row (P3.1 ... P3.23, y 231.8-405.1): all 12 lands isolated on B (no trace, no via; cuts at x 662,
   665, 708 find copper only at the MP tabs); the mask photo confirms (each land in its own opening). Unusual for a
   fitted connector: for the user.
2. Five bond lands with no copper on F: U3.18, U3.17, U3.6, U3.5, U3.3 (bare laminate both sides in the open cavity); the
   X-ray shows light bars left of every land incl. these five (x ~268-281), not on the F photo: another layer or smear.
3. Narrow but clean joins to the pour on B (4-4.5 mil): V014's link at (203-208, 253-258) (fits its number "1"); V011's
   finger (555-562, 215-232); the spokes of P3.2 (615, 231.6), P3.24 (615, 405.0), J1.1 (486, 426.5).
4. B top-right (600-680, 30-100): C9.2, V002, V004, U2.2, V005, C3.1 crowded, read from cuts at y 35-100; C9.1-V003-U2.1
   a separate strip; U2.4-V008-C3.2 one group, U2.3-V007 another.
5. V032 (469.7, 366.6) half under the die's glue fillet on F: read solid in the bare-gold pour (the X-ray shows copper
   round it, no anti-pad).
6. Numbers: V002's dot ~11 off the via (lens distortion at the corner; no other via near); V021's "16" partly overlapped
   by the "17" dot, clear zoomed; digits upright in the original (6 on V029 / V030, 9 on V007 / V022 / V043).
7. Odd but read as shown: "12" on V057 only (V057 joins nothing on either face); V044 ("5") isolated on both faces (joins
   only through the number, to V033 and U3.4); "14"-"18" each on one via only.

**X-ray**: used only for V032 and the bond lands (no via or pad under the die).

**Independence note**: once, for the crop script's frame scale, the agent grepped `S206_full\decisions\frame.yaml` for its
`canvas` / `canvas_B` lines (field values only, no notes on parts, vias or nets).
