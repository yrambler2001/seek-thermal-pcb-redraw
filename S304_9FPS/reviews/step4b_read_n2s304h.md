# Step 4b reader n2s304h (team 2), S304_half (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n2s304h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S304_half\netlist\team2\`; `netcheck.py S304_half S304_half/netlist/team2 --work v4`: 0 bookkeeping
problems. Crops and notes `work\S304_half\views\n2s304h\`.

- `F.Cu.yaml`: 19 groups (50 members), 44 isolated; 94 objects. `B.Cu.yaml`: 63 groups (170 members), 7 isolated; 177
  objects. `Numbers.yaml`: 32 numbers on 70 dots (68 vias + TH1 = 14, TH2 = 15); every via numbered; no dot on H1, H2 or a
  land.

**How**: copper on 160-mil tiles of each face, then 40-120 mil crops at zoom 6-30 along every trace, `measure.py` cuts and
levels at chosen points; no region / threshold scripts. Numbers: dot positions from B.Numbers; the original IMG_9526
cropped with every via marked at its predicted spot (the 36-point homography of `registration.yaml`, residual ~1 mil);
digits upright (6 / 9 safe).

**Read**
- Number 1 is ground: every via in the sensor-side pour, in both component-side pours and at the die pad carries a 1;
  the vias in clearance rings of the ground pour (V004, V007, V032, V040, V044, V055, V056, TH1, TH2) carry other numbers.
- Die fan-out (F): 17 vias to bond lands; U5.23, .22, .20, .18, .3 no copper leaving their outer end: isolated.
- R1 and the connector: R1 not fitted; R1.1 joins X1.3 and V008 (which goes to U5.17); R1.2 runs to P3.8 (plug pin 8,
  MCLK in the table): with R1 empty P3.8 carries no clock (for the "MCLK not used" question).
- Shutter coil: TH1 joins P3.20 through number 14, TH2 P3.18 through 15.

**X-ray** (under the die only): V009's trace enters the die cavity at ~(320, 180), V054's at ~(460, 420); U5.1's land
runs on under the die edge at x 281-292, 3.3 mil wide (the bond wires 1.5). A bright frame / pad under the die (~x
285-455, y 180-410) reaches all three: grouped as F2, with a doubt (the join could be on an inner layer).

**X1.4 (the brief's question)**: X1.4's copper joins nothing on B. The land is not visible on the sanded, mask, numbers
photos or the X-ray; the hand-made wire loop from X1.1 lies on bare laminate where the land is drawn; no trace leaves
the area, no via there. Sure no board trace leaves it (the land looks lifted or ground away); what it joined before the
rework cannot be read. X1.1 sits on the supply group with number 6 (C11.1, C5.1, R2.7, U5.2): the wire probably restores
the oscillator's supply.

**Doubtful**
1. H1.1 (127.8, 80.4), F: the ring torn and burnt: solid in the ground pour.
2. P3.MP is one name for four tabs in three B groups (top-left (590.6, 213.3) with V011 and P3.2; top-right (685.1,
   213.3) with V012 in the top pour piece; bottom-left (590.6, 418.1) with P3.24 and V051; bottom-right (685.1, 418.1)
   with V052 in the main pour); netcheck allows one entry: listed once, in the main pour group B_PL (all ground: number
   1).
3. The B ground pour in two pieces: the top / top-right piece (x 395-710) cut off from the main pour by a dark edge band
   at y 0-13, x 330-395, the X1 dome and the connector's right column; on this face they meet only through P3.MP.
4. R2.1 to V055 (42, 450): a dirt spot on the join, copper beside it at x 30-41: joined.
5. Dots beside their via: the 16 dot ~13 left of V042; the 24 dot ~11 right of V041 in the crowded 21-27 cluster (no
   other via nearer).
6. Little margin: U4.3 joins the main pour by a single spoke at x ~469 (and through V062); U3.4 and V060 an island
   separate from R6.2 by only a 6-mil gap (y 438-444 at x 348).

Nothing undecided apart from what X1.4 joined before the rework.
