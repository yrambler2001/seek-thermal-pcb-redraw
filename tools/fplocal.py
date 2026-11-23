"""fplocal.py BOARD REF X Y [X Y ...] -- board point(s) -> part REF's footprint-local coordinates.

For drafting footprint graphics (e.g. a pin-1 mark or a body outline measured on a photo): prints the point as it
is written in the footprint file (footprints are defined as seen from the top, in component view; for a part with
side: bottom KiCad's flip is undone: local y mirrored, then the part's rotation). Uses the part's decided position,
rotation and side (parts.yaml); a round trip back to the board is printed as a check. Report-only helper.
"""
import math
import sys

import decisions


def main():
    if len(sys.argv) < 5 or len(sys.argv) % 2 == 0:
        sys.exit(__doc__)
    board, ref = sys.argv[1], sys.argv[2]
    vals = [float(v) for v in sys.argv[3:]]
    D = decisions.Design(board)
    part = next((p for p in D.parts if str(p["ref"]) == ref), None)
    if part is None:
        sys.exit(f"no part {ref!r}")
    at, rot, side = part["_at"], float(part.get("rot", 0)), part.get("side")
    t = math.radians(rot)
    c, s = math.cos(t), math.sin(t)
    print(f"{ref}: footprint {part['fp']}, at ({at[0]:.3f}, {at[1]:.3f}), rot {rot:g}, side {side}")
    for i in range(0, len(vals), 2):
        dx, dy = vals[i] - at[0], vals[i + 1] - at[1]
        x = c * dx - s * dy
        y = s * dx + c * dy
        if side == "bottom":
            y = -y
        back = D.place((x, y), at, rot, side)
        print(f"  board ({vals[i]:.3f}, {vals[i + 1]:.3f}) -> local [{x:.3f}, {y:.3f}]"
              f"   (check: back to ({back[0]:.3f}, {back[1]:.3f}))")


if __name__ == "__main__":
    main()
