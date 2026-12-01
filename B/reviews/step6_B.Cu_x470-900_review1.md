# Board B, B.Cu pours, review 1 of box x 470-900, y 0-473 (reviewer rbc, step 6c, after C4a)

Frozen build `rbx`; photos and drawing only (view / items / trackcheck / zonecheck on `--work rbx`, measure on the
photo). B.Cu reading offset +0.2: a design width = raw + 0.2, a design gap = raw - 0.2, a design copper edge = raw
edge moved 0.1 towards the laminate. Crops in `work/B/views/rbc/` (photo `*_photo.png` = `--overlay none`, drawing
`*_fill.png` = `--fill`).

## Summary

- **wrong: 0. doubtful: 1** (the top side reads ~0.5 low in this box; known from the survey). **ok: 18** (below).
- **pour_gap marks: 1** (K_VCW029: the VCW029 -> C26.1 lobe as a GND track with a channel; removes 307 mil^2, incl.
  the FID5 triangle). One more channel looked at and **not** recommended (TBD007 by ZBC04's slanted end: the free edge
  fits the photo better than the rule's round end).
- `trackcheck B B.Cu --box 470 0 900 473`: 64 groups joined, 0 open, 0 extra joins, 0 loose.
- `zonecheck --box 470 0 900 473` (`zc.png`): 21 MISSING (309 mil^2), 49 EXTRA (760 mil^2); every blob > ~20 mil^2
  explained below; the only pour blob beyond the known classes is the listed pocket K_VCW029.

## pour_gap marks

| track | segments | G | joins kept by | removes | mil^2 |
|---|---|---|---|---|---|
| **new GND track** VCW029 -> [590.8, 394.3] -> [598.0, 394.3] -> C26.1, w 11.4 (own width, = C26.1's drawn W spoke; photo 11.2-12.0) | 1, 2 (3 = into C26.1: null) | 7.87 | C26.1's S + E spokes (5.9-6.0 / 6.1-6.2 design on the photo); VCW029 by this track only | K_VCW029: the channel S of the lobe (138) + the strip N of it (31) by the rule; the triangle W of VCW029 (138) becomes an unconnected island and is removed by the fill (zones remove islands by default) | 307 |

Details in finding 1. With it: drop C26.1's 11.4 W spoke (the track replaces it; join spokes S / E only) and give
VCW029 no spokes (`join: none`, gap ~7.9, as VW009 / VW029: its only join is the track).

## Findings

### 1. K_VCW029 and the small triangle by FID5 (x 562-604, y 378-412): a channel along the GND lobe VCW029 -> C26.1 -- pour_gap mark
- **Photo** (`k29_photo.png`, `tri_fill.png`): VCW029 sits at the W end of a copper lobe that runs E into C26.1's
  whole W side (step 5 left it as pour: "VCW029's lobe to C26.1"). The lobe is the only copper W of C26.1: the pour
  keeps a bare channel S of it, and there is **no pour W / SW of VCW029** at all (bare from TBB013 to FID5's pad).
  - lobe (`cut B.Cu --angle 90`): x 592 y 384.05-399.78 (15.7 raw); x 598 y 387.88-399.68 (11.8 raw = 12.0 design,
    the narrowest); its W-spoke part x 600 / 602: 11.33 / 11.02 raw (11.5 / 11.2 design), centre y 394.3-394.4.
  - channel S of the lobe (`cut --dark --len 12 --angle 90`, x 589 / 590 / 591 / 593): 8.42 / 8.12 / 7.76 / 8.79 raw =
    **8.2 / 7.9 / 7.6 / 8.6 design (mean 8.07)**; the pour's N edge there y 407.5-408.3 design.
  - triangle W of VCW029: bare on the photo (vertical cuts x 563 / 566 / 570: no copper from TBB013's edge ~381 down to
    FID5's pad top ~405; `level` at (566, 396) 76 = laminate); 45-deg cut at (572, 388): 12.3 raw bare between
    TBB013 and VCW029's ring.
- **Drawing**: the lobe is fill + C26.1's W spoke 11.4 + VCW029 solid; the channel and the triangle are filled:
  zonecheck EXTRA (572.0, 393.7) 138 mil^2 (triangle, `--box 558 376 581 400`), (589.3, 403.3) 138 (channel), (592.1,
  381.4) 31 (between TBB013's clearance and the lobe's N side).
- **Between the two outlines** (ZBW03's line TBB013 bend -> FID5 centre, ZBC01's line FID5 centre -> (545.6, 399)):
  no fill and no join -- the sliver lies wholly inside TBB013's (9.17 from its centreline) and FID5's (r 21.99)
  clearances (`tri_fill.png`). ok.
- **Suggested change**: the lobe as a GND track `VCW029 -> [590.8, 394.3] -> [598.0, 394.3] -> C26.1`, w 11.4,
  `pour_gap: [7.87, 7.87, null]` (track S edge 400.0 + 7.87 = pour edge 407.9; photo 407.5-408.3). Checked by
  arithmetic on these points:
  - segment 2 ends at x 598 so its round end (r 5.7 + 7.87 = 13.6) stays 15.8 from the root of C26.1's S spoke
    (610.2, 404.4) and does not cut it; x 598 is already inside C26.1's pocket (W edge 594.5), so the channel meets
    the pocket; segment 3 (into C26.1) null as DRAFTING says;
  - the round end at (590.8, 394.3) and FID5's clearance overlap (35.27 apart, radii 13.6 + 21.99): the triangle
    W of VCW029 is closed off from the pour (TBB013's clearance on its NW, the track's / VCW029's on its E) and touches
    no pad / via -> removed as an island; the 31 mil^2 strip N of the lobe falls inside the track's clearance and
    C26.1's pocket (what is left is < 2 wide: min_width);
  - joins: C26.1 stays joined to the pour by its S / E spokes, VCW029 by the track; trackcheck should stay all joined.
  - Round ends: no visible difference expected here (the W end lies where the photo has no pour; the E end inside
    C26.1's pocket). A narrower 9.84 track instead needs centre y 394.9 or pour_gap 8.4 for the same pour edge.

### 2. ZBC04's slanted E end (x + y = 899.5): ok; a pour_gap on TBD007 not recommended
- Photo (`top3_photo.png`; `edgeline B.Cu 858 40 873 25 --angle 45`): edge points (858.7, 40.7) / (862.8, 37.3) /
  (866.1, 33.1) / (869.6, 29.1) -> x + y 899.4 / 900.1 / 899.2 / 898.8 raw, slope ~47 deg, straight within +-0.6. The
  drawn 45-deg free edge x + y = 899.5 fits (the "~49 deg" reads ~47 here). ok.
- It is in fact a channel along the GND track TBD007 (A1 -> VCE001), segment 2 (the NE diagonal): `cut --dark
  --angle 45` at (870, 32) / (873, 29) / (870.04, 34.04): 7.24 / 7.47 / 7.41 raw = **7.0-7.3 design**. But the photo's
  edge continues straight ~10 beyond the segment's lower end (down to (857.4, 42.1) at A2's pocket), 12.6 from the
  A1 stub (segment 1) at y 40: a `pour_gap: [7.0, 7.0, 7.0, null]` would curve round (874.16, 37.64) and leave ~20-25
  mil^2 (estimate) more copper near (860-865, 37-42), and the outline would have to run over TBD007 and A1 (A1 then
  needing a closed pocket). **Keep the free edge.**

### 3. Top side (y 23.1) in this box: doubtful (known)
- `edgeline --thr 155 --angle 90`: x 635-675 23.78 raw (rms 0.18), x 700-740 24.19 (rms 0.34, VCW003's corner), x
  770-860 23.67 (rms 0.09) -> **design 23.57-23.68 (x 655-860), 0.47-0.58 below the drawn 23.1**. The survey had the
  same (U2 top pour 23.71 vs the west 22.98; one line 23.1). At the +-0.5 limit; no change suggested unless the
  orchestrator wants the line between the two (~23.3 would leave +-0.35). Drawn corners at the top: EXTRA 7.6-14.8
  mil^2 at (631.5, 24.1), (677.5, 24.5), (712.4, 24.2), (872.7, 24.6) = the photo's rounded pour corners: faint, ok.

### ok (checked and right)
4. **VCW031: a relief with one S spoke is right, not solid** (`c24_*.png`): S neck `cut --angle 0` y 405 / 407 /
   409: 5.85 / 5.95 / 6.07 raw (6.05-6.27 design), centre x 705.5-705.6; bare on both sides (y 407: 691.4-702.7 W,
   708.6-716 E); relief edge W at y 407 -> r 18.55 = gap 10.8; SW diagonal gap 10.32 raw (10.1). Drawn relief gap 11.0
   / spoke 5.91 S: ok.
5. **VCE032: relief E + S is right, not solid** (`v32_*.png`): E spoke x 818 / 819 / 820: 5.77 / 5.90 / 6.14 raw; S
   spoke y 407 / 408 / 409: 5.55 / 5.66 / 5.91 raw (5.75-6.34 design); gaps SE / NE / SW 10.22 / 10.72 / 11.33 raw
   (10.0-11.1 design); big bare area N / W (relief + VCE031's clearance). ok.
6. **VCE035: relief W + S is right, not solid** (`v35_*.png`): W spoke x 879 / 880 / 881: 6.31 / 6.16 / 6.04 raw; S
   spoke y 429 / 430 / 431: 6.17 / 6.08 / 6.22 raw (6.2-6.5 design); SE gap 10.84 raw (10.6); N: TBC020 from C19.2. ok.
   (The step-5 survey's "solid" for VCW031 / VCE032 / VCE035 reads wrong on the photo: bare gaps either side of a
   ~6 spoke at all three.)
7. **C26.1's W spoke 11.4**: photo 11.02-11.33 raw = 11.2-11.5 design: width ok (its centre reads y 394.3, drawn
   395.5: 1.2 off, faint). Becomes the track of mark 1. C26.1 S spoke 5.72-5.81 raw (5.9-6.0), E spoke 5.89-6.02 raw
   (6.1-6.2); pocket gaps S 10.39 / 9.89 raw, E 9.51 / 9.27 raw (9.1-10.2 design vs 9.84). ok.
8. **C24.1**: E spoke into the sliver x 744.5: 6.09 / 6.09 / 6.35 raw (6.3-6.55) at x 737-740; E pocket gaps 10.29 /
   10.13 raw (10.1 / 9.9); W = TBC017 from VCW031; no S / N spoke on the photo. ok.
9. **C19.2**: W spoke x 879 / 880 / 882: 6.02 / 6.06 / 6.14 raw (6.2-6.3); S = TBC020 to VCE035. ok.
10. **Strips**: x ~633 3.85 / 3.47 raw (4.05 / 3.67 design), x 744.5 3.94 / 3.40 raw (4.14 / 3.60) -- rules give
    3.9 / 3.96: ok; strip x 868-882: 3.71-4.03 raw (3.9-4.2) at y 398-410: ok; strip x 692-708 at y 418: 17.26 raw
    (17.46) vs the rules' 17.16 between VCW032 / VCW033; x 750: 17.93 raw (18.13) vs 18.36: ok. Strip tops: EXTRA
    22.7 (635.8, 380.9), 22.4 (747.0, 381.0), 13.9 (838.7, 380.9), 10.6 (868.7, 381.0): KiCad's round clearance
    corners at C26.2 / C24.2 / C19.1's land corners (`s744_*.png`: the photo's strip ends round at y 380.8, the drawn
    one runs to 379 with a lobe E into C24.2's NW corner) = the known land-corner class: ok.
11. **The finger by VCW031** (min_width 2.0): photo y 403 / 405 / 407 / 409: 3.19 / 4.07 / 3.40 / 4.38 raw (3.4-4.6
    design); drawn present (EXTRA (686.9, 401.4) only 6.1 at its tip). ok.
12. **The band x 820-850**: gap to C19.1 8.21 / 8.49 raw (8.0 / 8.3 vs 7.87). ok.
13. **K-row strip** (ZBC02, `krow_*.png`): VCW027 joined by one E spoke 5.75-6.05 raw (5.95-6.25) with the relief
    round it, strip x ~580-686 to VCW028's (BUCK_MODE) clearance; the arcs under K10 / K9 / K8 (MISSING 16-18 each)
    = P_KROW, known. ok.
14. **Top-edge pour by U2** (ZBC03 / ZBC04, `top1-3_*.png`): VCW002 W piece joined by an E spoke 5.66-5.92 raw
    (5.9-6.1); the block x 629-679 / the pour x 711-876 kept apart by VCW003's (VDD) clearance; **A5 / A4 / A3 / A2 one
    N spoke each**, y 40: 6.09 / 5.72 / 5.91 / 6.21 raw (5.9-6.4 design); **A1 not joined** (bare between it and the
    slanted end): ok.
15. **Bottom side y 440.49**: `edgeline --thr 155 --angle 90` x 480-535 440.42, x 590-660 440.66, x 690-760 440.76,
    x 790-870 440.79 raw (rms 0.05-0.10) -> design 440.52-440.89: within 0.4. ok.
16. **westg03 band's E end at FID5** (`w3_*.png`): band ends y 416 / 425 at x 543.1 / 544.0 raw vs FID5's clearance
    543.7 / 544.4: ok; band top gap to TBB013 x 490 / 500 / 510 / 530: 6.97 / 7.02 / 6.70 / 6.97 raw (6.5-6.8 vs
    7.0): ok. ZBC01 E of FID5: y 425 pour edge 586.2 raw vs the rule's 586.65: ok.
17. **ZBC01 NE part** (x 807-891, y 318-375, `ne_*.png`): the pour between TBB013, VCE029 / TBD032 (CAM_DATA1) and
    TBE029 (TDO_SWO) incl. the strip up to y ~347: matches the photo. ok.
18. **westg02 (ZBW04) E part in this box** (x 470-520, `w4a_*`, `w4b_*`, `e476_fill.png`): EXTRA (476.7, 226.9) 48 mil^2
    = U1.3's NE land corner (+ C14.1's NW corner, R22.1's pocket corner): the photo keeps U1.3's clearance level at y
    227.5 and the strip edge straight at x 476.5, KiCad rounds those corners -- the known land-corner sliver "U1.3"
    (rbw's zone); EXTRA (481.4, 82.1) 16 = R9.1's NW land corner: same class. ok.
- **zonecheck blobs not belonging to the pours** (step 5 / teardrops, for the record): MISSING (821.0, 278.6) 38 =
  TBE009's bend; (883.8, 184.0) 38 = TBE006's bend; (579.7, 145.5) 22 = TBB004's bend; (502.2, 75.4) 25 = TBB001's
  flare into TH1; (483.8, 272.3) 23 = the VIN_LDO track's flare into its land; EXTRA (874.9, 57.4) 22 = U2.A1's S
  side (ball land). MISSING (882.3, 431.7) 17 thick 1.4 = VCE035's SW gap edge: faint.

## Not checked here
- The TBA024 test (x 227-283) lies outside this box (rbw's).
