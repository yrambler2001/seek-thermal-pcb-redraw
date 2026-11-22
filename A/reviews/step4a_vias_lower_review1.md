# Step 4a review: vias, lower half (y >= 350), reviewer 1

Reviewer role: I used the photos and the drawing only (`view.py` with the overlay on, `items.py`, `measure.py`). I did not open
`A/decisions/`, `A/reviews/` or the drafters' view folders. My views are in `work\A\views\rvl\`.

Area: y >= 345 (to include the via row at y ~350). The area has **74 drawn vias**: VU078..VU083 (y 349.8..350.6) and
VL001..VL068. All are through vias with ring d 16.5 and hole 6.3.

## Summary

| Check | Result |
|---|---|
| Completeness | 74 drawn, 74 real. **0 missing, 0 extra.** All 10 J1 pads have their via. |
| Position (F.Cu ring) | 63 vias have an F.Cu ring (all except the 10 J1 vias and VL009): 58 within 0.2 mil. The other 5 have rings merged with a trace or pour, or thermal spokes (VL011, VL031, VL032, VL067, VL068). |
| Position (B.Cu ring) | 74 measured. 72 within 0.6 mil (mean (+0.04, +0.06), sd 0.2). Edge cases: VL009 0.65, VL014 0.60. |
| Misplaced > 0.6 mil | **1 small** (VL009, about 0.6-0.8 mil, agreed by 3 layers). 3 minor ones at 0.4-0.55 that several layers agree on (VL068, VL011, VL031), and a systematic ~0.4 mil y offset on the 10 J1 vias. |
| Size | Ring: F.Cu 15.90, B.Cu 16.93. The same ~1 mil top/bottom bias shows on the 0402 lands, so 16.5 is a fair single value. Hole 6.3 is fair. |
| Blind / buried | None. Every via shows its hole or barrel on all six layers, except that the hole is covered on F.Cu at 6 of them (filled vias, see 4). |

## 1. Completeness: ok

Checked:
- **Visual tile scan, overlay on**: all six copper layers, 12 tiles each (165 x 130 mil at zoom 5, covering x 0..660, y 345..735;
  `view.py A <L> <x> <y> 165 130 --zoom 5 --labels`, files `T_<layer>_<x>_<y>.png`). Every hole or barrel on every layer has a
  drawn via. Every drawn via sits on a real hole.
- **`measure.py holes`** on all six layers in 80 x 80 mil tiles (step 60, y 330..730, `--dmin 3.5 --dmax 13`): 519 blobs.
  Every blob within 4 mil of a drawn via belongs to that via. 109 blobs were further from any via. Most of them are thermal-relief
  quadrants or anti-pad pieces (d 11-13, ~13 mil from a via). The other 24 I checked on all six layers (`M_candA/B/C.png`).
  None is a via. They are thermal / anti-pad gaps, trace gaps, the H1 hole edge at (67.7, 511.8), and scratches. A round land
  at (343.75, 366.7) on F.Cu is BGA ball U2.F1 (drawn pad), not a via.
- **Per-via 6-layer montages** of all 74 vias (`M_all0..9.png`, 30 mil at zoom 6), plus one grid per layer (`G_<layer>.png`).
- Not vias, and correctly not drawn: the mouse bites at the left and right edges, the H1 mounting hole, and the thermal gaps.
- Merged or duplicate vias: none. The closest pair is VL044-VL050 at 21.6 mil, and both rings are separate on the photos.

## 2. Position

Method: I fitted the ring outer edge (light -> dark) on F.Cu and B.Cu for every via. `measure.py A circle <L> X Y --rmax 13`,
edge 2, for all 74 vias. I also ran a scripted variant of the same `measure.py` ray and robust-circle code: 144 rays, taking the
first light -> dark crossing at r 6.5..10 only, so hole debris cannot be picked up. For merged rings I also used a
**fixed-diameter** fit (F 15.9, B 16.95) on the free sectors only, which is stable on partial arcs. The In4/In1 anti-pad outer
edges (d ~26.4) served as an extra check.

Overall:
- F.Cu: for all free rings the drawn centre equals the F.Cu ring centre to 0.0-0.2 mil (`circle`, clean fits n 55: mean
  (+0.02, +0.00), sd 0.09/0.06). The drawing clearly follows the F.Cu rings.
- B.Cu: drawn minus ring is mean (+0.04, +0.06), sd 0.22/0.22, max 0.65. The B.Cu residuals are spatially correlated: x is
  +0.1..+0.4 on the row y ~502 (VL020..VL024) and -0.25..-0.46 on the row y ~667 (VL063..VL066). That looks like B.Cu photo
  registration residual (frame.yaml), not a via error. Information only.
- Hole-to-ring offset (fab registration) confirmed: F.Cu (+0.76, -1.07) sd 0.35/0.32 (n 41), B.Cu (+0.64, -0.46) sd 0.59/0.44
  (n 55). The ring is the right reference.

Full table, offset = ring centre minus drawn (mil), ring d (scripted fit). "J1 pad" means the via is inside a J1 pad on F.Cu,
so there is no free ring.

```
VL001  F -0.03,+0.05 d15.8    B -0.03,-0.03 d17.1      VL038  F -0.01,+0.04 d15.6    B +0.03,+0.25 d17.0
VL002  F -0.00,+0.02 d16.2    B -0.09,+0.28 d17.1      VL039  F J1 pad               B -0.18,+0.13 d17.0
VL003  F -0.04,-0.04 d16.2    B +0.10,-0.17 d16.9      VL040  F J1 pad               B -0.23,+0.45 d17.2
VL004  F +0.01,-0.01 d16.1    B +0.26,+0.01 d17.1      VL041  F -0.05,+0.03 d15.8    B +0.31,+0.01 d17.0
VL005  F +0.01,-0.05 d16.0    B +0.25,-0.17 d16.9      VL042  F +0.05,-0.02 d15.9    B -0.22,+0.08 d17.2
VL006  F J1 pad               B +0.20,+0.13 d16.6      VL043  F -0.01,+0.03 d15.9    B -0.01,-0.17 d16.6
VL007  F J1 pad               B +0.25,+0.29 d16.8      VL044  F -0.01,+0.03 d15.9    B +0.18,-0.18 d17.1
VL008  F +0.05,+0.02 d16.2    B +0.11,-0.18 d17.0      VL045  F -0.02,+0.01 d15.7    B +0.01,-0.01 d16.8
VL009  F (no ring, see 2a)    B -0.49,+0.42 d16.7      VL046  F -0.04,+0.02 d15.6    B +0.09,-0.13 d17.5
VL010  F -0.02,+0.18 d16.0    B -0.00,+0.03 d17.1      VL047  F +0.01,-0.06 d15.8    B -0.08,-0.12 d17.0
VL011  F +0.76,+0.24 d16.4 m  B +0.24,+0.06 d17.0      VL048  F -0.03,-0.02 d15.7    B +0.20,+0.25 d17.4
VL012  F -0.02,-0.04 d16.2    B -0.16,-0.06 d17.1      VL049  F -0.01,+0.01 d15.3    B +0.06,-0.23 d17.1
VL013  F +0.08,-0.00 d15.7    B +0.25,+0.07 d17.0      VL050  F -0.04,-0.03 d15.8    B +0.17,+0.24 d16.9
VL014  F -0.01,-0.00 d16.1    B -0.11,-0.59 d17.1      VL051  F +0.01,+0.01 d15.8    B -0.22,-0.13 d16.7
VL015  F +0.02,+0.03 d16.1    B +0.16,-0.06 d16.8      VL052  F +0.16,+0.06 d16.0    B -0.37,+0.08 d16.8
VL016  F J1 pad               B +0.12,+0.08 d17.1      VL053  F -0.03,+0.03 d15.6    B +0.23,+0.19 d17.0
VL017  F J1 pad               B +0.25,+0.26 d16.8      VL054  F +0.02,+0.01 d15.7    B -0.20,+0.36 d17.1
VL018  F J1 pad               B +0.01,+0.27 d17.1      VL055  F -0.03,-0.04 d15.7    B +0.10,+0.26 d16.9
VL019  F J1 pad               B +0.00,+0.34 d17.2      VL056  F -0.02,-0.05 d15.8    B -0.11,+0.10 d17.1
VL020  F +0.03,-0.03 d15.9    B +0.39,-0.10 d17.1      VL057  F +0.04,-0.00 d15.7    B +0.02,+0.38 d17.0
VL021  F +0.00,-0.05 d16.1    B +0.10,-0.14 d17.0      VL058  F +0.03,+0.00 d15.3    B +0.16,-0.01 d16.8
VL022  F +0.03,+0.02 d16.0    B +0.36,-0.03 d17.0      VL059  F -0.02,-0.04 d16.0    B +0.10,+0.06 d17.0
VL023  F +0.00,-0.06 d16.1    B +0.12,-0.15 d17.1      VL060  F +0.03,-0.02 d15.8    B -0.03,+0.11 d17.0
VL024  F +0.04,-0.03 d16.0    B +0.40,-0.07 d17.2      VL061  F +0.03,-0.05 d15.8    B -0.00,+0.05 d16.8
VL025  F -0.04,-0.01 d16.1    B +0.08,-0.07 d17.1      VL062  F +0.04,-0.01 d16.1    B -0.14,+0.19 d17.1
VL026  F -0.03,+0.03 d16.1    B +0.38,+0.20 d16.9      VL063  F +0.03,-0.04 d15.9    B -0.25,-0.18 d17.0
VL027  F -0.01,+0.04 d15.7    B +0.41,+0.30 d17.0      VL064  F +0.01,+0.02 d16.0    B -0.36,+0.04 d17.1
VL028  F +0.03,+0.03 d15.8    B -0.29,+0.41 d16.4      VL065  F -0.02,-0.03 d16.0    B -0.42,+0.21 d17.1
VL029  F J1 pad               B -0.10,+0.34 d16.9      VL066  F -0.01,-0.04 d15.9    B -0.46,-0.15 d16.7
VL030  F J1 pad               B -0.19,+0.50 d17.6      VL067  F -0.32,+0.02 d16.7 s  B -0.22,-0.35 d16.8
VL031  F +0.38,+0.49 d17.0 m  B +0.10,+0.21 d17.2      VL068  F -0.04,-0.67 d16.4 m  B +0.16,-0.38 d16.4
VL032  F +0.25,+0.14 d15.8 m  B +0.25,-0.08 d16.9      VU078  F -0.07,+0.14 d16.0    B -0.21,+0.38 d16.7
VL033  F +0.01,-0.01 d15.8    B -0.03,+0.21 d17.3      VU079  F +0.05,-0.03 d16.1    B -0.10,+0.22 d16.7
VL034  F -0.04,-0.02 d16.1    B +0.23,-0.29 d17.0      VU080  F +0.02,+0.02 d16.1    B -0.03,+0.11 d16.8
VL035  F -0.04,+0.01 d15.7    B +0.02,+0.18 d16.6      VU081  F +0.02,-0.01 d15.8    B +0.29,-0.33 d17.0
VL036  F -0.03,-0.02 d15.7    B +0.52,+0.14 d17.1      VU082  F +0.06,+0.04 d16.0    B -0.00,-0.05 d16.7
VL037  F +0.02,+0.01 d16.2    B -0.11,+0.00 d16.9      VU083  F -0.01,+0.01 d16.0    B +0.39,-0.09 d16.7
(m = ring merged with a trace or pour on that layer; s = thermal spokes)
```

### 2a. VL009 (31.7, 410.1): wrong (small, about 0.6-0.8 mil)
- Photo: on F.Cu the copper around VL009 is gone. The photo there is ground below the top copper, and only the plated barrel
  shows (light annulus d 8.6). F.Mask still shows a normal ring with a trace going up. B.Cu has a normal ring in a pour with
  thermal gaps.
- Numbers:
  - B.Cu ring: `measure.py A circle B.Cu 31.7 410.1 --rmax 13` gives edge 2 at (31.15, 410.44), d 16.9. The scripted fit gives
    (31.21, 410.52) d 16.72. The fixed-d fit gives (31.26, 410.45).
  - In4 anti-pad outer edge: (31.04, 410.55), d 25.9, rms 0.13.
  - F.Cu barrel: `circle F.Cu` gives hole (32.08, 409.71) and barrel (32.07, 409.51) d 8.64. Plus the mean F hole-to-ring offset
    (-0.76, +1.07), that puts the ring at about (31.31, 410.58).
  - Three independent estimates agree to about 0.25 mil.
- Drawing: (31.7, 410.1).
- Suggested change: move VL009 to **(31.25, 410.5)**.

### 2b. VL068 (171.9, 681.0): doubtful (minor, 0.4-0.55 mil, consistent across layers)
- Photo: on F.Cu the ring merges with a trace going up and with the pour lower left. On B.Cu the ring is mostly free.
- Numbers:
  - F.Cu: `circle` edge 2 at (-0.05, -0.75). The fixed-d fit on the free sectors gives (172.09, 680.47).
  - B.Cu: `circle` gives (+0.28, -0.43). The scripted fit gives (172.06, 680.62).
  - In4 anti-pad: (171.59, 680.73). In1: (171.86, 680.19).
  - All four layers say y is too large by 0.3-0.8.
- Drawing: (171.9, 681.0).
- Suggested change: y to **680.5**. Optional, because it is at the noise limit.

### 2c. VL011 (533.2, 411.9): doubtful (minor)
- Photo: on F.Cu the ring sits on a horizontal trace (merged left and right). B.Cu is free.
- Numbers:
  - F.Cu: `circle` edge 2 at (+0.95, +0.36) d 16.4, biased by the trace. The fixed-d fit gives (533.63..533.67, 412.22).
  - B.Cu: `circle` gives (+0.24, +0.09). The fixed-d fit gives (533.44, 411.96).
  - In4 anti-pad: (533.69, 412.20). In1: (533.60, 412.34). The In4 local offset is about +0.3 x.
- Drawing: (533.2, 411.9).
- Suggested change: optional **(533.5, 412.1)**.

### 2d. VL031 (296.1, 545.5): doubtful (minor)
- Photo: on F.Cu the ring merges with a trace going up and touches a vertical trace on the right. B.Cu is free.
- Numbers:
  - F.Cu: `circle` gives (+0.42, +0.46) with rms 3.9 px. The fixed-d fit on sector 70..250 deg gives (295.77, 545.96).
  - B.Cu: (296.20, 545.71..545.77).
  - In4 anti-pad: (296.13, 546.21). In1: (295.90, 545.94).
  - All layers say y is about +0.4.
- Suggested change: optional, y to **545.9**.

### 2e. J1 vias (VL006, VL007, VL016..VL019, VL029, VL030, VL039, VL040): doubtful (systematic ~0.4 mil in y)
- Photo: no free ring on F.Cu (inside the J1 pads). The B.Cu rings and the In1/In4 anti-pads are clean.
- Numbers (the offset of the 10 J1 vias minus the mean offset of their non-J1 neighbours: VL011, VL015, VL025, VL037, VL042,
  VL043, VL051, VL052, ...):
  - B.Cu ring: J1 dy mean +0.28, neighbours -0.06, so the J1 vias are +0.34 lower than drawn.
  - In4 anti-pad: J1 +0.24, neighbours -0.09, so +0.33.
  - In1 anti-pad: J1 +0.43, neighbours -0.13, so +0.56.
  - The F.Cu holes of the 5 visible ones, minus the hole-to-ring offset, give dy +0.58.
  - x shows no group offset.
- Drawing: y 386.3..586.1, about 0.3-1.1 above the J1 pad centres.
- Suggested change: optional, **y + 0.4** on all ten J1 vias. Each one alone is below 0.6.

### 2f. Checked and left as is
- **VL014** (283.8, 430.0): the F.Cu ring is free and exact ((-0.01, -0.05), fixed d), but B.Cu says dy -0.5..-0.6 and In4
  -0.38. The F.Cu evidence is clean, so I see no change.
- **VL036**: F exact, B (+0.52, +0.14), In4 (+0.19, -0.70). The layers disagree, so no change.
- **VL067**: thermal spokes on F.Cu. The fixed-d fit on the diagonals gives (-0.38, +0.04), B gives (-0.28, -0.34). The values
  are under 0.5, so no change.
- **VL032**: F merged with the pour on the left. The scripted fit gives (+0.25, +0.14), B (+0.25, -0.08). Ok.
- The 54 free-F.Cu vias in the table are ok.

## 3. Size: ok (16.5 / 6.3 is a fair single value)
- **Ring** (scripted ring fit, free rings, rms <= 0.3 mil):
  - F.Cu: d **15.90** sd 0.21 (n 57, p10-p90 15.65-16.15).
  - B.Cu: d **16.93** sd 0.19 (n 54, p10-p90 16.70-17.14).
  - The ~1 mil top/bottom difference is a side bias of etch or photo, not a design difference. The same bias shows on the 0402
    lands, which are drawn 19 x 19 on both sides: `measure.py A rect F.Cu 153.4 563.4 --hint 19,19` (R24.1) gives 18.31 x 18.42,
    and `rect B.Cu 152.42 563.8 --hint 19,19` (R1.1) gives 19.32 x 19.56.
  - 16.5 sits between F and B, the same way the 0402 lands do (16.4 would be the exact midpoint).
- **Hole** (`circle` edge 1, clean fits): F.Cu 6.56 sd 0.58 (n 35), B.Cu 6.25 sd 0.59 (n 40). The holes are ragged (grinding
  debris).
- **Barrel outer d** (unconnected vias on In1/In2/In4): 8.70 sd 0.15 (n 16). That means plating of about 1.2 mil per side, so a
  finished hole of 8.7 - 2.4 = 6.3 is consistent.

## 4. Blind / buried: none (ok)
- All 74 vias show the hole or barrel on In1, In2, In3 and In4 (`G_In1.Cu.png` .. `G_In4.Cu.png`) and on B.Cu. On In3 the
  barrel is light-grey, as expected.
- On F.Cu the hole is **covered** at 6 vias. They are filled vias, still through:
  - VL007, VL018: faint filled circle inside the J1 pad.
  - VL019, VL030, VL039: almost invisible on the pad (F.Cu level at VL039 is 223 = pad copper,
    `measure.py A level F.Cu 545.0 585.8 --r 2`).
  - VL051: smooth grey plug, d ~8.
- On F.Cu VL009 shows only the barrel (photo over-ground there, see 2a).

## 5. Other observations
- **VL014 / L3.8** (F.Cu): the drawn ring overlaps the drawn L3.8 pad bbox by 1.85 mil. The photo shows a copper neck joining
  the ring to the pad (`z_touch.png`), so the overlap matches the photo. For nets: VL014 must be on the L3.8 net.
- **VL067 / C2.2** (B.Cu): the drawn ring overlaps C2.2 by 1.5 mil. The photo shows the ring joined to the pad by a short neck,
  so VL067 must be on the C2.2 net.
- The B.Cu registration residual pattern (section 2) could be removed by a slightly better B.Cu frame fit. Information only.

## Views and helper outputs
`work\A\views\rvl\`:
- `T_*.png`: 72 overlay tiles.
- `M_all0..9.png`: 6-layer via montages.
- `M_candA/B/C.png`: the unmatched hole candidates.
- `M_exAB.png`, `M_vl011z.png`, `M_vl009.png`, `M_j1hide.png`, `z_touch.png`: details.
- `G_<layer>.png`: per-layer via grids.
