"""paths.py -- the place of every generated file: the output/ tree (the user's layout, 2026-12-12).

Every tool that reads or writes a generated file asks here; the folder names are DATA, in
schematic/output_layout.yaml (boards grouped camera / sensor, a camera board in <model>/<revision>/, a sensor board
flat; NO underscore in a folder name under output/; file names keep theirs). Nothing here decides a name.

  board_out(B)                 the faithful build's KiCad project folder (draw.py, sch.py); B = a board or selftest
  variant_out(B, v)            a fab variant's build (draw.py --variant v): <board folder>/<v>/
  build_out(B, v=None)         one of the two
  fab_out(B[, set])            fab.py's sets: <board folder>/fab/<set>/
  fab_finish_dir(B, set, fin)  one finish's Gerber folder inside it (spaces for underscores; its files keep names)
  boardview_out(B)             boardview.py
  review_sch_out(B or pair)    sch_review_html.py's page (+ the schematic PDF): <folder>/schematic review/
  review_pcb_out(B[, v])       review_html.py's page: <board folder>[/<v>]/pcb review/
  pair_out(pair)               the published pair project (sch.py --pair --publish); pair = "S+M" or the stem S_M
  user_dir(), user_draw_dir(B), selftest_out(), compare_out()
  out_root(), is_output(p), rel(p)

The boards' SOURCE folders (tracked: inputs.yaml, decisions/, netlist/, reviews/, models/) are not generated:
  board_dir(B)                 pcb/<B>/ (PCB_ROOT = <project>/pcb, the owner's layout of 2026-12-13; the shared
                               pcb/sensors_common/ beside them); the tools' self-test board stays at the root
                               (ROOT_BOARDS: selftest/); a name with a path separator = a folder relative to
                               the project root, taken as it is (a copy of a board folder: rename.py --dir)

For shell scripts:  paths.py get FUNC [ARG ...]  prints that path (relative to the project root when inside it), e.g.
  d="$(.venv/Scripts/python.exe tools/paths.py get board_out Compact_PN_297_REV_2)"   (quote it: the folder names have spaces)
  paths.py            lists the layout

PCB_OUTPUT_ROOT=<dir> (environment) puts the whole output tree there instead of <project>/output (a private run of
the shared commands; the work files still go to work/<B>/: for a fully private build run the tools in a copy of the
project).
"""
from __future__ import annotations

import os
import shutil
import sys
from functools import lru_cache
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
LAYOUT_FILE = ROOT / "schematic" / "output_layout.yaml"
ENV = "PCB_OUTPUT_ROOT"
# KiCad 10: the install folder (environment KICAD_DIR on another machine / install place), its command-line tool,
# its Python (has pcbnew: tools/kicad_build.py, kicad_readback.py, kicad_markers.py run under it) and its shared data
# (stock symbols, 3D models). Windows: C:\Program Files\KiCad\10.0 with bin\kicad-cli.exe, bin\python.exe and
# share\kicad\. Linux (the CI container kicad/kicad, distribution packages): the prefix of the kicad-cli found on
# PATH (/usr/bin/kicad-cli -> /usr), the system python3 the package installs pcbnew for, /usr/share/kicad/.
# KICAD_PYTHON (environment) names KiCad's Python explicitly.
WINDOWS = os.name == "nt"
EXE = ".exe" if WINDOWS else ""


def _kicad_dir() -> Path:
    if os.environ.get("KICAD_DIR"):
        return Path(os.environ["KICAD_DIR"])
    if WINDOWS:
        return Path(r"C:\Program Files\KiCad\10.0")
    w = shutil.which("kicad-cli")
    return Path(w).parent.parent if w else Path("/usr")


KICAD_DIR = _kicad_dir()
KICAD_CLI = KICAD_DIR / "bin" / f"kicad-cli{EXE}"
KICAD_PY = Path(os.environ.get("KICAD_PYTHON") or KICAD_DIR / "bin" / ("python.exe" if WINDOWS else "python3"))
KICAD_SHARE = KICAD_DIR / "share" / "kicad"
# the boards' source folders (tracked): pcb/<board>/ and pcb/sensors_common/ (the owner, 2026-12-13; moved by
# the restructure tool, removed since: git history); board_dir() is the only place that joins them, so a later move is this one line
PCB_DIR = "pcb"
PCB_ROOT = ROOT / PCB_DIR
ROOT_BOARDS = ("selftest",)     # boards whose source folder stays at the project root (the tools' self-test)


def die(msg: str):
    print("ERROR:", msg, file=sys.stderr)
    sys.exit(2)


def spaced(s) -> str:
    """The user's folder rule: every '_' -> ' '."""
    return str(s).replace("_", " ")


def board_dir(B: str) -> Path:
    """Board B's SOURCE folder (inputs.yaml, decisions/, netlist/, reviews/, models/): pcb/<B>/; the self-test's
    stays at the root (ROOT_BOARDS). A name with a path separator is a folder relative to the project root, taken
    as it is (a copy of a board folder: rename.py --dir passes one to decisions.Design)."""
    s = str(B)
    if "/" in s or "\\" in s:
        return ROOT / s
    return (ROOT if s in ROOT_BOARDS else PCB_ROOT) / s


@lru_cache(maxsize=None)
def layout() -> dict:
    L = yaml.safe_load(LAYOUT_FILE.read_text(encoding="utf-8")) or {}
    bad = []
    names = [f for e in (L.get("boards") or {}).values() for f in e.get("folders") or []]
    names += [L["root"], L["pairs"]["folder"], L["user"]["folder"], L.get("compare", "")]
    names += [v for k, v in (L.get("inner") or {}).items() if k != "variant"]
    for n in names:
        if "_" in str(n) or "/" in str(n) or "\\" in str(n):
            bad.append(str(n))
    if bad:
        die(f"{LAYOUT_FILE.name}: folder names with '_' or a path separator (the user's rule: spaces): {bad}")
    return L


def out_root() -> Path:
    e = os.environ.get(ENV)
    return Path(e).resolve() if e else ROOT / layout()["root"]


def boards() -> list:
    return list(layout()["boards"])


def _entry(B: str) -> dict:
    e = layout()["boards"].get(B)
    if e is None:
        die(f"board {B!r} has no place in {rel(LAYOUT_FILE)} (boards:)")
    return e


def group(B: str) -> str:
    return _entry(B).get("group") or ""


def board_out(B: str) -> Path:
    e = _entry(B)
    p = out_root()
    if e.get("group"):
        p = p / e["group"]
    for f in e["folders"]:
        p = p / f
    return p


def inner(key: str) -> str:
    return layout()["inner"][key]


def variant_out(B: str, v: str) -> Path:
    return board_out(B) / inner("variant").format(variant=v)


def build_out(B: str, v: str | None = None) -> Path:
    return variant_out(B, v) if v else board_out(B)


def fab_out(B: str, fab_set: str | None = None) -> Path:
    d = board_out(B) / inner("fab")
    return d / fab_set if fab_set else d


def fab_finish_name(B: str, fab_set: str, fin: str) -> str:
    return spaced(layout()["fab_finish"].format(board=B, set=fab_set, finish=fin))


def fab_finish_dir(B: str, fab_set: str, fin: str) -> Path:
    return fab_out(B, fab_set) / fab_finish_name(B, fab_set, fin)


def boardview_out(B: str) -> Path:
    return board_out(B) / inner("boardview")


def review_pcb_out(B: str, v: str | None = None) -> Path:
    return build_out(B, v) / inner("review_pcb")


def inner_folders(variants=("jlcpcb", "pcbway")) -> set:
    """The folder names a board folder holds besides the KiCad project (kicad_import.py copies without them)."""
    return ({v for k, v in layout()["inner"].items() if k != "variant"}
            | {inner("variant").format(variant=v) for v in variants})


# ------------------------------------------------------------------------------------------------- pairs
def _split_pair(pair: str):
    B = layout()["boards"]
    if "+" in pair:
        s, m = pair.split("+", 1)
        return (s, m) if s in B and m in B else None
    for s in sorted(B, key=len, reverse=True):
        if pair.startswith(s + "_") and pair[len(s) + 1:] in B:
            return s, pair[len(s) + 1:]
    return None


def pair_boards(pair: str):
    """"S+M" or the stem "S_M" (sch.py's file stem) -> (S, M)."""
    r = _split_pair(pair)
    if r is None:
        die(f"{pair!r} is not a pair of two boards of {rel(LAYOUT_FILE)}")
    return r


def is_pair(name: str) -> bool:
    return name not in layout()["boards"] and _split_pair(name) is not None


def pair_name(pair: str) -> str:
    s, m = pair_boards(pair)
    B = layout()["boards"]
    pn = lambda b: (B.get(b) or {}).get("pair_name") or spaced(b)
    return layout()["pairs"]["name"].format(sensor=pn(s), main=pn(m))


def pairs_out() -> Path:
    return out_root() / layout()["pairs"]["folder"]


def pair_out(pair: str) -> Path:
    return pairs_out() / pair_name(pair)


def review_sch_out(name: str) -> Path:
    """A board's or a pair's (stem S_M or S+M) schematic review page folder."""
    if name in layout()["boards"]:
        return board_out(name) / inner("review_sch")
    return pair_out(name) / inner("review_sch")


# ------------------------------------------------------------------------------------------------- others
def user_dir() -> Path:
    """The folder of the user's drawing copies output/user/<board> draw/ (kicad_import.py --make-copy)."""
    return out_root() / layout()["user"]["folder"]


def user_draw_dir(B: str) -> Path:
    """kicad_import.py: the user's drawing copy of board B's project."""
    return user_dir() / spaced(layout()["user"]["draw"].format(board=B))


def selftest_out() -> Path:
    return board_out("selftest")


def compare_out() -> Path:
    return out_root() / layout()["compare"]


def is_output(p) -> bool:
    p = Path(p).resolve()
    r = out_root().resolve()
    return p == r or r in p.parents


def rel(p) -> str:
    """A path for messages: relative to the project root (posix) when inside it, else as it is."""
    try:
        return Path(p).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return str(p)


def _cli(argv):
    if argv[:1] == ["get"] and len(argv) >= 2:
        fn = globals().get(argv[1])
        if argv[1].startswith("_") or not callable(fn) or argv[1] in ("die", "layout", "rel", "spaced"):
            die(f"paths.py get: no path function {argv[1]!r}")
        r = fn(*argv[2:])
        print(rel(r) if isinstance(r, Path) else r)
        return True
    return False


if __name__ == "__main__":
    if _cli(sys.argv[1:]):
        sys.exit(0)
    # a listing of the layout (for a look / the docs)
    print(f"output root: {rel(out_root())}")
    print(f"source folders: {rel(PCB_ROOT)}/<board>/ (selftest: {rel(board_dir('selftest'))}/)")
    for b in boards():
        print(f"  {b:16} {rel(board_out(b))}")
    for v in ("jlcpcb", "pcbway"):
        print(f"  variant {v}: {rel(variant_out('Mosaic_PCB604_REV_B', v))}")
    print(f"  fab: {rel(fab_finish_dir('Compact_Pro_PN_714_REV_D', 'faithful', 'HASL_leadfree'))}")
    print(f"  boardview: {rel(boardview_out('Nano_PCB5070_REV_8'))}; review: {rel(review_sch_out('Nano_PCB5070_REV_8'))}, "
          f"{rel(review_pcb_out('Nano_PCB5070_REV_8'))}, {rel(review_pcb_out('Nano_PCB5070_REV_8', 'jlcpcb'))}")
    for f in sorted((ROOT / "schematic_common" / "pairs").glob("*.yaml")):
        print(f"  pair {f.stem}: {rel(pair_out(f.stem))} | review {rel(review_sch_out(f.stem.replace('+', '_')))}")
    print(f"  user: {rel(user_dir())}, draw copy: {rel(user_draw_dir('S206_8FPS'))}, "
          f"selftest: {rel(selftest_out())}, compare: {rel(compare_out())}")
