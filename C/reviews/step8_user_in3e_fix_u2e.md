# Board C step 8, the user's review batch 1: fixer u2e (In3 east, 2026-11-30)

Opus; ~206k tokens, 91 tool calls. The fixer's final report (saved by the orchestrator). The user's comments 20, 21, 23,
27-35 (`step8_user_review_comments_1.md`). Only `C/decisions/zones/in3.yaml` (Z301 east of x 700, Z304); rules
unchanged. In parallel with u2w (Z301 west + the whole outer outline). No reviewer this time (the user checks).

- **20 / 21** (Z301): the traced points (708.0, 65.25) / (740.0, 64.0) removed; the edge runs VCW003 -> VCW004 ->
  VCE002: the knockouts' own cusps (tips y ~69 / ~67).
- **23** (Z301): the flat tip at y 103.85 ((791.0, 103.73), (775.5, 103.85)) removed; the edge follows the I2C0_SCL
  track to its corner (772.7, 122.03), then VCE003 (756.6, 106.1); tip y ~108.
- **27** (Z304, P_E1, no net): the edge at x 767.85 (~2.35 off CP_RST's channel) removed; the outline runs on the
  track's centreline x 756.7 down to VCE017: the channel at x 765.5 makes the edge (+77 mil^2).
- **28** (Z304): the traced bottom between VCE017 / VCE018 removed: (803.77, 255.0) -> VCE018 -> VCE017; tip y ~257.5;
  Z304 touches P_S only at VCE018's centre, both edges inside its knockout.
- **29** (Z304): the rounded NE tip removed: (826.48, 120.96) -> VCE007 (850.8, 136.8) -> (832.38, 152.76): VCE007's
  knockout ends it (x ~835-836.7, +30 mil^2).
- **31-35** (Z301): the five holes deleted: 31 VCE022 / VCE023 (a cusp to x ~909), 32 VE023 / VE024 (a ~3 copper link
  between the knockouts), 33 VE029 / VE034, 34 VE033 / VE036, 35 VE016's loop (end where the knockouts meet).
- **Extra, same kind** (Z301): R_w (859.6, 216.0) between VCE011 / VCE013 (the edge VCE013 -> VCE011, cusp to x ~858);
  the strip's flat end (1131, 150) / (1146, 147.8) between BUCK_MODE / VBUS (the edge through VE008 / VE007 to (1084.15,
  108.93), a round tip ~(1127, 142); the dark field ~(1108, 128) stays empty: its only link is ~1 wide, below
  min_width).

**Self-check** (`--work u2e --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck In3 14
joined, 0 open / extra, 2 loose (Z304 / Z305 by design), as shared; every In3 zone one fill piece; fill diff: Z301
+~333 mil^2 (12 spots), Z304 +107 (the other differences are u2w's work in progress).

**Crops** `work/C/views/u2e/before_*` / `after_*`: 20_21, 21z, 23, 27_28, 29, 31-35, x_rw, x_ve008.

**Questions**: (1) the bottom notch x 800.8 (y 446-453.77), a free edge left alone: removing it runs a 3.3 copper strip
along the bottom edge below P0_0 to x ~570, joining the pour's W / E halves (the photo joins them only through
VCE001); partly u2w's side (`before_x_bot.png`). (2) The right-corner cuts and the bottom band's end: outer outline,
u2w's. **Doubtful**: the new copper at VE023 / VE024 and Z304's W edge / bottom / tip covers dark laminate (the user's
decision).
