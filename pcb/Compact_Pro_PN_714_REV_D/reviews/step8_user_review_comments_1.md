# Board C step 8: the user's review comments, batch 1 (2026-11-30)

From the review page (`tools/review_html.py`, shared build before fixer u1f; view "drawing"). Board mil (KiCad mm =
101.6 + mil x 0.0254). The user's words as written. The user's principle (comment 7): "make the copper to fill this
area automatically by rules, do not stop it by extra cuts". Also asked: stop the reviewer ru1 early (it had finished).

| n | layer | x, y mil | text |
|---|---|---|---|
| 1 | In1.Cu | 705.3, 304.9 | remove this extra cut |
| 2 | In1.Cu | 97.0, 446.3 | make this corner more smooth |
| 3 | In2.Cu | 70.4, 438.2 | corner more smooth |
| 4 | In2.Cu | 22.7, 356.8 | let copper align to the circle on its own |
| 5 | In2.Cu | 419.3, 204.4 | remove this cut (done by u1f) |
| 6 | In2.Cu | 417.6, 335.3 | remove this cut (done by u1f) |
| 7 | In2.Cu | 644.7, 101.2 | make the copper to fill this area automatically by rules, do not stop it by extra cuts (done by u1f) |
| 8 | In2.Cu | 689.5, 82.1 | same as previous (done by u1f) |
| 9 | In2.Cu | 649.7, 254.0 | same as previous (done by u1f) |
| 10 | In2.Cu | 695.0, 419.7 | same as previous (the edge under VCW035 that u1f kept: answers question Q2) |
| 11 | In2.Cu | 864.9, 425.2 | same as previous (done by u1f) |
| 12 | In2.Cu | 1243.1, 370.6 | same as previous (done by u1f) |
| 13 | In2.Cu | 1344.6, 265.6 | make this via area more natural instead of hand cuts (done by u1f) |
| 14 | In2.Cu | 1255.1, 191.5 | remove this hand cut (done by u1f) |
| 15 | In3.Cu | 77.4, 432.5 | more smooth |
| 16 | In3.Cu | 22.1, 353.3 | same as on other layers e.g. no hand cut |
| 17 | In3.Cu | 467.0, 454.7 | it should be straight, no extra angles |
| 18 | In3.Cu | 391.7, 122.1 | can we connect it somehow maybe by changing rules |
| 19 | In3.Cu | 369.8, 146.7 | same |
| 20 | In3.Cu | 709.4, 66.1 | can we remove hand cut |
| 21 | In3.Cu | 739.3, 64.6 | same |
| 22 | In3.Cu | 623.1, 310.3 | same |
| 23 | In3.Cu | 775.6, 104.6 | same |
| 24 | In3.Cu | 633.5, 219.5 | remove hand cut or make more smooth |
| 25 | In3.Cu | 651.2, 200.7 | same as prev |
| 26 | In3.Cu | 640.0, 311.2 | remove hand cut |
| 27 | In3.Cu | 767.9, 222.1 | remove this padding |
| 28 | In3.Cu | 771.8, 255.2 | remove hand cut |
| 29 | In3.Cu | 834.9, 135.3 | remove hand cut |
| 30 | In3.Cu | 650.1, 414.9 | remove hand cuts |
| 31 | In3.Cu | 907.8, 307.6 | remove hand cut |
| 32 | In3.Cu | 1030.0, 315.7 | remove hand cut |
| 33 | In3.Cu | 1136.5, 388.7 | remove hand cut |
| 34 | In3.Cu | 1229.8, 398.1 | remove hand cut |
| 35 | In3.Cu | 1192.2, 212.6 | remove hand cut |
| 36 | In4.Cu | 71.2, 434.8 | more smooth |
| 37 | In4.Cu | 408.7, 111.4 | remove this hand cut |
| 38 | In4.Cu | 529.8, 257.0 | remov ehtis hand cut |
| 39 | In4.Cu | 690.5, 414.5 | remove this hand cut |
| 40 | In4.Cu | 709.0, 106.8 | remove this hand cut |
| 41 | In4.Cu | 1250.1, 164.6 | remove this hand cut area |
| 42 | In4.Cu | 1166.9, 183.3 | make 43 degree, no extra angle (read: 45 degree) |
| 43 | In2.Cu | 768.0, 90.2 | remove this hand cut (Z202's notch S of VCE002: done by u1f) |

Not commented (questions open): Q1 the In2 neck (688, 56); Q6 F.Cu / Q7 B.Cu traced pockets of the same kind.
