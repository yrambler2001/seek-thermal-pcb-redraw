# Step 4b reader n1s206h (team 1), S206_half (2026-12-02)

Brief: the orchestrator's `S_n_common.md` + `S_n_n1s206h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Files `S206_half\netlist\team1\` (`F.Cu.yaml`, `B.Cu.yaml`, `Numbers.yaml`); netcheck 0 bookkeeping
problems. Crops and helpers `work\S206_half\views\n1s206h\` (`rays.py` edges along rays, `vscan.py` light stretches along
a line, `shotwarp.py` warps the user's screenshot into board coordinates; point measurements only).

| File | Groups | Isolated objects | Other |
|---|---|---|---|
| F.Cu | 13 | 33 | - |
| B.Cu | 33 | 18 | - |
| Numbers | 13 numbers | - | 45 objects (43 vias + TH1 + TH2), 6 vias unnumbered |

**F.Cu**: yellow = copper under mask, teal = bare board under mask, white = bare copper, olive = bare board (the die
window). The outer pour one ring (left, top band, right band, lower right): V001, V002, V010, V038 and the left column
V015, V020, V025, V030, V033, V040, V048 join it with four spokes; V004 with one spoke from the top (617, 40-49). Twelve
traces via to die land: V011-U5.16, V012-U5.14, V013-U5.13, V008-U5.12 (a long trace past V006), V017-U5.11,
V016-U5.10, V022-U5.9, V021-U5.8, V026-U5.7, V028-U5.4, V031-U5.2, V032-U5.1.
**B.Cu**: traces thin bright lines (2.5-4 mil) in dark channels; the rest mostly one ground pour.

**Numbers** (digits on the original IMG_9527, the component side turned 90 deg): TH1 **9**, TH2 **8**; V027 9; V031,
V039 6; all clear. Unnumbered: V002, V006, V008 (under the potting), V016, V021, V028 (bare rings, no dot).

**Doubtful**
1. H1 (126, 84): on F on the pour (no clearance ring shows; stained; the eyelet may hide one); on B isolated (a dark
   residue blob covers it, r 50-90: unreadable); the X-ray unusable there (the eyelet).
2. U5.18, U5.17, U5.15, U5.6, U5.5, U5.3 (x 287): no F trace reaches them; bare board between them and the die:
   isolated (a hidden via in the land not visible on the photo or the X-ray).
3. P3's twelve odd lands (x 687, y 232-406): each an island, no trace or via on B: isolated.
4. V036 (382, 443): its F trace runs up under the die to the die-attach pad (not a drawn object): isolated on F.
5. Under the potting (B), from the user's screenshot of another unit (fx3c's trace list and the warped crop
   `shot_pot2.png`): {C11.1, X1.1, X1.4, V006}, {C11.2, X1.2, V002}, {X1.3, V008, R1.1} (the R1.1 end inferred: under the
   flex in the screenshot, faint on the X-ray).
6. R1.2 to P3.8: the trace clear up to the potting edge (470, 170); the part under the potting down to R1.2 from a faint
   line on our X-ray (`X_r1.png`).
7. R6.1's lower-right corner (432, 432): one ray reads copper through the corner toward the ground line, the zoom crop
   (`Bq_r61c.png`) shows the frame closed: not joined.
8. P3.24 and P3.2 reach the ground pour only by short traces to the left (x 562-570), not to the right.

**From the X-ray**: only the R1.2 end of the trace to P3.8 (item 6) and a faint confirmation of the screenshot's
diagonals under the potting.

**Consistency with the numbers**: all 19 "1" dots on objects the copper reading puts on the ground pour; each other number
pairs objects the copper also links: 11 V022 (to R3.1 / U5.9) with V044 (U3.2); 12 V017 (R3.3 / U5.11) with V047 (U3.6);
5 V018 (P3.12) with V005 (U2.3); 7 V029 (P3.22) with V007 (U2.4); 8 V024 (P3.18) with TH2; 9 V027 (P3.20) with TH1. No
reading contradicts a number.

**Not decided**: what joins the six die lands of item 2 and P3's odd lands; what is under H1's blob on B; whether R1.1
really closes the X1.3-V008 path.
