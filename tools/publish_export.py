"""publish_export.py [--dest DIR] [--boards LIST] [--with-zips] [--step clean|none] [--clean]
publish_export.py --check-only DIR
-- a publishable copy of the generated KiCad files: no personal data, no photos, no manufacturer 3D geometry.

Reads only the output tree (tools/paths.py places every file: the board folders, their fab variants, fab sets,
boardview, schematic review, the pair projects; nothing is hard-coded) and writes DIR (default work/github/export,
git-ignored; never inside output/) with the same camera/ sensor/ pairs/ layout under it, so the pairs' fp-lib-table
paths (${KIPRJMOD}/../../sensor/...) stay valid. The GitHub audit's design (work/github/audit.md 5.3).

Copied (an allow-list; anything else is left out and counted in the summary):
  KiCad projects   the faithful build (the board folder) and each fab variant's build (<board folder>/<variant>/),
                   the pair projects: .kicad_pro .kicad_sch .kicad_sym .kicad_dru .kicad_pcb fp-lib-table
                   sym-lib-table, <lib>.pretty/*.kicad_mod
  boardview        <boardview>/ .brd .d356 and the viewer .html
  schematic PDF    <schematic review>/*_schematic.pdf (not the review page: 93 MB of regenerable JS)
  fab              fab/<set>/<finish>/*_drawing.pdf, fab/<set>/<assembly>/*.csv; the zips only with --with-zips
Never copied: 3dmodels/ (manufacturer STEP models), STEP / VRML files, .kicad_prl*, *.generated, the KiCad XML
netlists and the pairs' check/ (both hold the absolute project path), fp-info-cache, autosave / lock / backup files,
.history/, the answered, user (holds a JUNCTION to the photos), selftest and compare folders, the pcb review pages.
Links, junctions and other reparse points are never followed (os.scandir + the reparse-point attribute, no copytree).
A KiCad file with embedded files (KiCad 9+ (embedded_files ...), kicad-embed:// models / datasheets) stops the export:
they may be manufacturer models or datasheets.

Changed on the way:
  .kicad_pcb   every top-level (image ...) block is dropped (the layer photos and the X-ray renders:
               kicad_photos.drop_all_images, string-aware); the "Photo ..." / "X-ray ..." user-layer names go back to
               plain User.n; then verified: brackets balance, no image / data / embedded block left, and the counts of
               footprints, pads, tracks, vias, zones, graphics, properties, models are the same as before
  .kicad_pro   layer presets named "Photo ..." are dropped; any "last_paths" value is blanked
  line ends    the files git stores as text (.gitattributes: KiCad files, lib tables, .csv, .html) are written with LF
               (the tools write CRLF on Windows), so MANIFEST.sha256 matches a git checkout; .brd / .d356 / .pdf /
               .zip stay byte-exact

Staging: the export is built in <DIR>.partial (beside DIR: the same git-ignored parent) with EXPORT_FAILED.txt in it
from the start; only when every check passes is the marker removed, MANIFEST.sha256 written and the folder renamed
to DIR (an earlier DIR is replaced only then, and only with --clean). A run that stops or fails leaves DIR as it was
and <DIR>.partial marked failed (removed by the next run). Keep "*.partial/" git-ignored if DIR is ever a tracked folder.

Options:
  --dest DIR        where the export goes (default work/github/export); absent or empty, or --clean
  --boards LIST     comma list of boards (paths.py names) and pairs ("S+M" or the stem "S_M"); default every
                    camera / sensor board and every pair. A pair brings its two boards (its footprint libraries).
  --with-zips       also the fab zips (default off: they belong on GitHub Releases)
  --step clean      one STEP per board (its faithful build): kicad-cli exports the exported, model-less copy in a
                    temp folder (the manufacturer models are missing there and left out; KiCad's stock models stay),
                    the STEP is checked for manufacturer names and written beside the board as <B>.step
  --step none       no STEP (default)
  --clean           replace an existing DIR (only a folder this tool made: it holds MANIFEST.sha256 or EXPORT_FAILED.txt)
  --check-only DIR  only the final checks on an existing folder, which must hold a matching MANIFEST.sha256 (a folder
                    without one is not a finished export): exit 1 on a problem

Final checks (any problem fails the export: exit 1, EXPORT_FAILED.txt lists the problems, no manifest, no rename):
  - identity: the user name, home folder name, machine name and the git user.name / user.email (and their parts) of
    whoever runs this, found at run time (never written in this file), in ASCII / UTF-8, UTF-16LE / BE and PDF-hex
    (UTF-16BE) forms; path forms: X:\\Users, /c/Users, /Users/<n>, /home/<n>, Desktop / Downloads / AppData /
    OneDrive; in text files also any drive path (X:\\..., X:/...), UNC paths (\\\\server\\share) and e-mail addresses;
    in PDF content streams a drive path only with two or more folders (KiCad's glyph strings such as "(E:\\025) Tj"
    are not paths). Scanned: every file, PDF streams (inflated) and the PDF text outside them, zip members and names
  - no JPEG / PNG / GIF / TIFF / WEBP / HEIC data (file magic, embedded signatures, base64 starts), no "data:image/",
    no raster image object in a PDF, no KiCad (image ...) / (data ...) / (embedded_files ...) block, no
    kicad-embed:// link, no zstd-base64 data ("KLUv/")
  - no file over 50 MB, no relative path over 180 characters, no link / junction / reparse point
  - no 3dmodels/ (or other never-copied) folder, no never-copied file kind, nothing outside the allow-list's kinds
  - a STEP only if it names no manufacturer model (MAKER below); no .stp / .wrl / .igs at all
On success: DIR/MANIFEST.sha256 (sha256sum format, relative paths) and a summary (files and MB per kind, what was
stripped and what was left out).
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import os
import re
import shutil
import socket
import stat
import subprocess
import sys
import tempfile
import time
import zipfile
import zlib
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path

import fa
import kicad_photos
import paths

KCLI = paths.KICAD_CLI
DEFAULT_DEST = paths.ROOT / "work" / "github" / "export"
MANIFEST = "MANIFEST.sha256"
FAILED = "EXPORT_FAILED.txt"
STAGING_SUFFIX = ".partial"
OLD_SUFFIX = ".old"
MB = 1e6
MAX_FILE = 50e6        # GitHub warns at 50 MB
MAX_REL = 180          # relative path length (Windows MAX_PATH 260 leaves ~80 for the clone folder)
MAX_ABS = 259          # this machine: no long paths (LongPathsEnabled 0), and KiCad fails silently above ~256

PROJECT_SUFFIXES = {".kicad_pro", ".kicad_sch", ".kicad_sym", ".kicad_dru", ".kicad_pcb"}
LIB_TABLES = {"fp-lib-table", "sym-lib-table"}
BOARDVIEW_SUFFIXES = {".brd", ".d356", ".html"}
# git stores these as text with LF (.gitattributes): written with LF here; everything else byte-exact
LF_SUFFIXES = PROJECT_SUFFIXES | {".kicad_mod", ".csv", ".html"}
KICAD_TEXT = PROJECT_SUFFIXES | {".kicad_mod", ".kicad_wks"}
# the kinds a published tree may hold at all (checked over the destination)
DEST_SUFFIXES = PROJECT_SUFFIXES | {".kicad_mod", ".brd", ".d356", ".html", ".pdf", ".csv", ".zip", ".step"}

DENY_DIR_NAMES = {"3dmodels", "check", ".history"}            # + *-backups and the layout's own (deny_dir_names())
DENY_FILE = re.compile(r"\.kicad_prl|\.generated$|fp-info-cache|_autosave-|\.lck$|\.xml$|\.bak$|~$|^~", re.I)
MODEL_FILE = re.compile(r"\.(step|stp|wrl|wrz|igs|iges|x_t|stl)$", re.I)
MAKER = re.compile(r"DF40|CX60|Hirose|59453|Amphenol|ECMF02|BK20104|Taiyo[ _-]?Yuden|SamacSys", re.I)
PHOTO_LAYER_NAME = re.compile(r"photo|x-?ray", re.I)
USER_LAYER = re.compile(r'(\(\d+ "User\.\d+" user) "([^"]*)"\)')

# --- personal paths (generic; the identity strings themselves are added at run time: identity_rx()) ---
# Each pattern starts with a literal (fast search); the character before a match is checked in leak_hits().
# separators: / \ and KiCad / JSON-escaped \\ and URL-encoded %5c %2f (the generic patterns see lowercased data)
SEP = rb"(?:[\\/]+|%5c|%2f)"
PART = rb"[\w.$~-]{2,}"
LEAK_ALL = re.compile(rb"(?::|%3a)" + SEP + rb"users|/c/users|desktop" + SEP + rb"|downloads" + SEP +
                      rb"|appdata|onedrive")                                  # lowercased data
LEAK_HOME = re.compile(rb"/(?:Users|home)/[\w.$ -]{2,}")                      # macOS / Linux home folders
DRIVE_ANY = re.compile(rb"(?::|%3a)" + SEP + rb"[\w.$~ -]")                     # X:\..., X:/... (text files)
DRIVE_DEEP = re.compile(rb"(?::|%3a)" + SEP + PART + SEP + PART + SEP + PART)   # with 2+ folders (PDF / binary)
UNC = re.compile(rb"\\{2,}[A-Za-z0-9][\w.$-]*\\{1,2}[\w$.-]+")                  # \\server\share (text files)
EMAIL = re.compile(rb"@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}")                     # name@host.tld (text files)
PDF_SHOWN = re.compile(rb"\((?:[^\\()]|\\.)*\)\s*(?:tj|'|\")")              # a PDF text string drawn by Tj (lowercased)
GENERIC_NAMES = {"user", "users", "admin", "administrator", "owner", "root", "runner", "guest", "default", "public",
                 "home", "desktop", "laptop", "localhost", "computer", "windows", "local", "kicad", "github"}
MIN_ID = 4             # identity strings shorter than this are not searched (false alarms)
MIN_ID_BINARY = 6      # in binary / PDF data the plain 1-byte form only from this length (chance hits)

# --- images, embedded files ---
# signatures anywhere (specific enough not to occur by chance), base64 starts of PNG / JPEG, zstd in base64
IMG_ANYWHERE = re.compile(rb"\x89PNG\r\n\x1a\n|ftyp(?:heic|heix|hevc|heim|heis|mif1|msf1|avif)|"
                          rb"\xff\xd8\xff[\xe0-\xef]..(?:JFIF|Exif)|iVBORw0KGgo|/9j/4|KLUv/", re.S)
DATA_URL = re.compile(rb"data:image/", re.I)
# KiCad image / embedded-file blocks (KiCad 9/10: (embedded_files (file (name ..) (type ..) (data |KLUv/...|))))
KICAD_BLOCK = re.compile(rb"\(image\s*[\r\n]|\(image\s+\((?:at|scale|layer|uuid|data)\b|\(data\s*[\r\n\"|]|"
                         rb"\(embedded_files\s*\(|kicad-embed://")
EMBEDDED = re.compile(rb"\(embedded_files\s*\(|kicad-embed://|\(data\s*\||KLUv/")
PDF_STREAM = re.compile(rb"stream\r?\n(.*?)\r?\nendstream", re.S)
PDF_IMAGE = re.compile(rb"/Subtype\s*/Image|/DCTDecode|/JPXDecode")
# s-expressions: a "..." string (skipped) | an opening bracket with its head | a closing bracket
SX = re.compile(r'"[^"\\]*(?:\\.[^"\\]*)*"|\(([A-Za-z_][\w.]*)?|\)', re.S)
# the board items whose number must not change when the images go (plain count: prose hits are equal on both sides)
ITEMS = re.compile(r"\((footprint|pad|segment|arc|via|zone|filled_polygon|gr_line|gr_arc|gr_circle|gr_rect|gr_poly|"
                   r"gr_curve|gr_text|gr_text_box|dimension|property|model|group|net|layers|title_block)[\s)]")
REPARSE = getattr(stat, "FILE_ATTRIBUTE_REPARSE_POINT", 0x400)


def mb(n) -> str:
    return f"{n / MB:.1f}"


# ------------------------------------------------------------------------------------------------- identity
def git_identity() -> list:
    """[(key, value)] of git config user.name / user.email in the project (none when git or the value is absent)."""
    out = []
    for key in ("user.name", "user.email"):
        try:
            r = subprocess.run(["git", "config", key], cwd=paths.ROOT, capture_output=True, text=True, timeout=30)
        except (OSError, subprocess.SubprocessError):
            continue
        v = r.stdout.strip()
        if r.returncode == 0 and v:
            out.append((key, v))
    return out


@lru_cache(maxsize=None)
def identity_strings() -> tuple:
    """Who runs this, found now (this file holds no personal value): the user / home folder name, the machine name,
    git user.name / user.email, each whole and in parts; generic and short values left out."""
    vals = {os.environ.get(k, "") for k in ("USERNAME", "USER", "LOGNAME")}
    vals.add(Path.home().name)
    for h in (os.environ.get("COMPUTERNAME", ""), socket.gethostname()):
        vals.update((h, h.split(".")[0]))
    for key, v in git_identity():
        vals.add(v)
        if key == "user.email":
            local, _, _domain = v.partition("@")
            vals.add(local)
            vals.update(re.split(r"[._+-]+", local))
        else:
            vals.update(v.split())
    keep = {v.strip() for v in vals if len(v.strip()) >= MIN_ID and v.strip().lower() not in GENERIC_NAMES}
    return tuple(sorted(keep, key=len, reverse=True))


@lru_cache(maxsize=None)
def identity_rx(binary: bool):
    """One bytes regex over every form of the identity strings, matched against the ASCII-lowercased data (None when
    there is none): UTF-8, UTF-16LE, UTF-16BE, and the hex of UTF-16BE (PDF hex strings <FEFF...>)."""
    alts = set()
    for v in identity_strings():
        low = v.lower()
        if not binary or len(v) >= MIN_ID_BINARY:
            alts.add(low.encode("utf-8"))
        alts.add(low.encode("utf-16-le"))
        alts.add(low.encode("utf-16-be"))
        for w in {v, low, v.upper(), v.title()}:
            alts.add(w.encode("utf-16-be").hex().encode())
    if not alts:
        return None
    return re.compile(b"|".join(re.escape(x) for x in sorted(alts, key=len, reverse=True)))


def _before(data: bytes, i: int, k: int = 1) -> bytes:
    return data[max(0, i - k):i]


def _lone_letter(data: bytes, i: int) -> bool:
    """data[i - 1] is a drive letter: a letter not preceded by a letter / digit ("C:" yes, "https:" / "C1:" no)."""
    return _before(data, i).isalpha() and not _before(data, i - 1).isalnum()


def _drive(data: bytes, rx):
    """The first X:<sep>... hit whose colon follows a lone drive letter."""
    for m in rx.finditer(data):
        if _lone_letter(data, m.start()):
            return m
    return None


def leak_hits(data: bytes, mode: str):
    """(what, match) of every personal-data rule that hits data; mode text / pdf / binary. The match offsets are
    data's (lowercasing keeps them)."""
    low = data.lower()                                    # bytes.lower(): ASCII only
    rx = identity_rx(mode != "text")
    if rx is not None:
        m = rx.search(low)
        if m:
            yield "identity (user / machine / git name)", m
    for m in LEAK_ALL.finditer(low):
        if low[m.start():m.start() + 1] not in (b":", b"%") or _lone_letter(low, m.start()):
            yield "home path", m
            break
    for m in LEAK_HOME.finditer(data):
        b = _before(data, m.start())
        if not (b.isalnum() or b in b"._"):
            yield "home path", m
            break
    if mode == "text":
        m = _drive(low, DRIVE_ANY)
        if m:
            yield "drive path", m
        m = UNC.search(data)
        if m:
            yield "UNC path", m
        for m in EMAIL.finditer(data):
            b = _before(data, m.start())
            if b.isalnum() or b in b"._+-":
                yield "e-mail address", m
                break
    else:
        shown = PDF_SHOWN.sub(lambda q: b"(" + b" " * (len(q.group(0)) - 2) + b")", low) if mode == "pdf" else low
        m = _drive(shown, DRIVE_DEEP)                     # glyph strings ("(E:\025) Tj") blanked, same length
        if m:
            yield "drive path", m


# ------------------------------------------------------------------------------------------------- walking
def is_reparse(st) -> bool:
    return bool(getattr(st, "st_file_attributes", 0) & REPARSE)


def is_link(e: os.DirEntry) -> bool:
    """A symlink, a junction or any other reparse point (Python 3.11 too: the attribute, not only is_junction)."""
    try:
        if e.is_symlink() or (hasattr(e, "is_junction") and e.is_junction()):
            return True
        return is_reparse(e.stat(follow_symlinks=False))
    except OSError:
        return True


def path_is_link(p: Path) -> bool:
    try:
        st = os.lstat(p)
    except OSError:
        return False
    return stat.S_ISLNK(st.st_mode) or is_reparse(st)


def link_on_the_way(p: Path, top: Path):
    """The first link / reparse point among p and its parents below top (None if there is none)."""
    q = p
    while q != top and top in q.parents:
        if path_is_link(q):
            return q
        q = q.parent
    return None


def entries(d: Path):
    """The entries of d, sorted (no link followed: the caller decides)."""
    try:
        return sorted(os.scandir(d), key=lambda e: e.name)
    except OSError as ex:
        fa.die(f"cannot read {paths.rel(d)}: {ex}")


def tally_dir(d: Path):
    """(files, bytes) under d without following a link."""
    n = b = 0
    for e in entries(d):
        if is_link(e):
            continue
        if e.is_dir(follow_symlinks=False):
            n2, b2 = tally_dir(Path(e.path))
            n, b = n + n2, b + b2
        elif e.is_file(follow_symlinks=False):
            n, b = n + 1, b + e.stat(follow_symlinks=False).st_size
    return n, b


def deny_dir_names() -> set:
    """Folders never entered: the fixed ones + the layout's answered / user / selftest / compare / pcb review."""
    names = set(DENY_DIR_NAMES)
    for p in (paths.answered_dir(), paths.user_dir(), paths.selftest_out(), paths.compare_out()):
        names.add(p.name)
    names.add(paths.inner("review_pcb"))
    return names


def dir_denied(name: str, denied: set) -> bool:
    return name in denied or name.endswith("-backups")


# ------------------------------------------------------------------------------------------------- selection
def exportable_boards() -> list:
    return [b for b in paths.boards() if paths.group(b)]        # camera / sensor (not the self-test board)


def built_pairs(boards: list):
    """{pair key "S+M": its folder} for every folder under pairs/ that is a pair of two boards; + unknown folders."""
    names = {paths.pair_name(f"{s}+{m}"): f"{s}+{m}" for s in boards for m in boards if s != m}
    found, unknown = {}, []
    if paths.pairs_out().is_dir():
        for e in entries(paths.pairs_out()):
            if is_link(e) or not e.is_dir(follow_symlinks=False):
                continue
            if e.name in names:
                found[names[e.name]] = Path(e.path)
            else:
                unknown.append(e.name)
    return found, unknown


def select(arg: str | None):
    boards = exportable_boards()
    pairs, unknown = built_pairs(boards)
    notes = [f"pairs/{n}: not a pair of the layout's boards, left out" for n in unknown]
    if not arg:
        return boards, sorted(pairs), notes
    bs, ps = [], []
    for x in [x.strip() for x in arg.split(",") if x.strip()]:
        if x in boards:
            if x not in bs:
                bs.append(x)
        elif x in paths.boards():
            fa.die(f"{x}: not a camera / sensor board (never exported)")
        elif paths.is_pair(x):
            s, m = paths.pair_boards(x)
            key = f"{s}+{m}"
            if key not in pairs:
                fa.die(f"pair {key}: no built pair folder ({paths.rel(paths.pair_out(key))})")
            if key not in ps:
                ps.append(key)
            for b in (s, m):
                if b not in bs:
                    bs.append(b)
                    notes.append(f"{b}: added for the pair {key} (its footprint library)")
        else:
            fa.die(f"--boards: {x!r} is neither a board ({', '.join(boards)}) nor a pair (S+M)")
    return bs, ps, notes


# ------------------------------------------------------------------------------------------------- what to copy
class Plan:
    def __init__(self):
        self.files = []                              # (src, rel posix, kind)
        self.skipped = defaultdict(lambda: [0, 0])   # reason -> [files, bytes]
        self.links = []

    def skip(self, reason, n, b):
        x = self.skipped[reason]
        x[0] += n
        x[1] += b


def variant_dirs(B: str) -> list:
    """The fab variants' builds: subfolders of the board folder holding <B>.kicad_pcb (draw.py --variant)."""
    bo = paths.board_out(B)
    return [Path(e.path) for e in entries(bo)
            if not is_link(e) and e.is_dir(follow_symlinks=False) and (Path(e.path) / f"{B}.kicad_pcb").is_file()]


def classifier(name: str, is_board: bool, with_zips: bool):
    """kind(p) -> the kind of an allowed file, else None."""
    if is_board:
        projects = [paths.board_out(name)] + variant_dirs(name)
        bview, review, fab = paths.boardview_out(name), paths.review_sch_out(name), paths.fab_out(name)
    else:
        projects = [paths.pair_out(name)]
        bview, review, fab = None, paths.review_sch_out(name), None

    def kind(p: Path):
        par, suf = p.parent, p.suffix.lower()
        if par in projects:
            if suf in PROJECT_SUFFIXES:
                return suf[1:]
            if p.name in LIB_TABLES:
                return "lib table"
        if par.suffix == ".pretty" and par.parent in projects and suf == ".kicad_mod":
            return "kicad_mod (footprints)"
        if bview is not None and par == bview and suf in BOARDVIEW_SUFFIXES:
            return "boardview"
        if par == review and p.name.endswith("_schematic.pdf"):
            return "schematic pdf"
        if fab is not None:
            if par.parent.parent == fab and p.name.endswith("_drawing.pdf"):
                return "fab drawing pdf"
            if par.parent.parent == fab and suf == ".csv":
                return "assembly csv"
            if with_zips and par.parent == fab and suf == ".zip":
                return "fab zip"
        return None
    return kind


def collect(plan: Plan, top: Path, kind, denied: set):
    for e in entries(top):
        p = Path(e.path)
        if is_link(e):
            plan.links.append(paths.rel(p))
            continue
        if e.is_dir(follow_symlinks=False):
            if dir_denied(e.name, denied):
                n, b = tally_dir(p)
                plan.skip(f"folder {'*-backups' if e.name.endswith('-backups') else e.name}/", n, b)
            else:
                collect(plan, p, kind, denied)
            continue
        if not e.is_file(follow_symlinks=False):
            continue
        size = e.stat(follow_symlinks=False).st_size
        m = DENY_FILE.search(e.name)
        if m:
            plan.skip(f"file *{m.group(0)}*", 1, size)
        elif MODEL_FILE.search(e.name):
            plan.skip("3D model / STEP file", 1, size)
        else:
            k = kind(p)
            if k:
                plan.files.append((p, p.relative_to(paths.out_root()).as_posix(), k))
            else:
                plan.skip(f"not in the allow-list: {p.suffix.lower() or e.name}", 1, size)


# ------------------------------------------------------------------------------------------------- transforms
def sx_scan(text: str):
    """String-aware: (brackets balanced, Counter of every head)."""
    depth, heads, ok = 0, Counter(), True
    for m in SX.finditer(text):
        t = m.group(0)
        if t[0] == '"':
            continue
        if t == ")":
            depth -= 1
            ok = ok and depth >= 0
        else:
            depth += 1
            heads[m.group(1)] += 1
    return ok and depth == 0, heads


def strip_pcb(text: str, what: str):
    """No image left, nothing else lost: drop the images, reset the photo layer names, then verify."""
    n_img = text.count("\n\t(image")
    before = Counter(ITEMS.findall(text))
    try:
        new = kicad_photos.drop_all_images(text)
    except ValueError as ex:
        fa.die(f"{what}: {ex}")
    renamed = 0

    def ren(m):
        nonlocal renamed
        if PHOTO_LAYER_NAME.search(m.group(2)):
            renamed += 1
            return m.group(1) + ")"
        return m.group(0)
    new = USER_LAYER.sub(ren, new)
    balanced, heads = sx_scan(new)
    if not balanced:
        fa.die(f"{what}: the brackets do not balance after the image strip")
    left = {h: heads[h] for h in ("image", "data", "embedded_files") if heads[h]}
    if left:
        fa.die(f"{what}: blocks survived the strip: {left}")
    after = Counter(ITEMS.findall(new))
    if after != before:
        diff = {k: (before[k], after[k]) for k in set(before) | set(after) if before[k] != after[k]}
        fa.die(f"{what}: the image strip changed the board's items (before, after): {diff}")
    return new, n_img, renamed


def clean_pro(raw: bytes):
    """Drop the "Photo ..." layer presets, blank "last_paths"; unchanged bytes when there is nothing to do."""
    d = json.loads(raw.decode("utf-8"))
    dropped = blanked = 0
    b = d.get("board")
    if isinstance(b, dict) and isinstance(b.get("layer_presets"), list):
        keep = [p for p in b["layer_presets"] if not str((p or {}).get("name", "")).startswith("Photo")]
        dropped = len(b["layer_presets"]) - len(keep)
        b["layer_presets"] = keep

    def walk(o):
        nonlocal blanked
        if isinstance(o, dict):
            for k, v in o.items():
                if k == "last_paths" and isinstance(v, dict):
                    for kk, vv in v.items():
                        if isinstance(vv, str) and vv:
                            v[kk] = ""
                            blanked += 1
                else:
                    walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(d)
    if not dropped and not blanked:
        return raw, 0, 0
    return (json.dumps(d, indent=2, ensure_ascii=False) + "\n").encode("utf-8"), dropped, blanked


def export(plan: Plan, dest: Path):
    stats = {"images": 0, "boards_stripped": 0, "photo_bytes": 0, "layers": 0, "presets": 0, "last_paths": 0}
    out = []   # (rel, kind, bytes written)
    for src, rel, kind in plan.files:
        dst = dest / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        suf = src.suffix.lower()
        lf = suf in LF_SUFFIXES or src.name in LIB_TABLES
        if suf in KICAD_TEXT or lf:
            raw = src.read_bytes()
            if suf in KICAD_TEXT:
                m = EMBEDDED.search(raw)
                if m:
                    fa.die(f"{rel}: KiCad embedded files ({m.group(0).decode('latin-1')!r}): an embedded 3D model / "
                           f"datasheet may be a manufacturer's file; not exported (export stopped)")
            if suf == ".kicad_pcb":
                text, n_img, renamed = strip_pcb(raw.decode("utf-8"), rel)
                new = text.encode("utf-8")
                if n_img:
                    stats["boards_stripped"] += 1
                stats["images"] += n_img
                stats["layers"] += renamed
                stats["photo_bytes"] += len(raw) - len(new)
                raw = new
            elif suf == ".kicad_pro":
                raw, dropped, blanked = clean_pro(raw)
                stats["presets"] += dropped
                stats["last_paths"] += blanked
            if lf:
                raw = raw.replace(b"\r\n", b"\n")
            dst.write_bytes(raw)
            out.append((rel, kind, len(raw)))
        else:
            shutil.copyfile(src, dst)
            out.append((rel, kind, dst.stat().st_size))
    return out, stats


# ------------------------------------------------------------------------------------------------- STEP
def clean_step(B: str, dest: Path, problems: list):
    """kicad-cli STEP of the exported (model-less) faithful board, made in a temp folder; None if it fails a check."""
    bdir = dest / paths.board_out(B).relative_to(paths.out_root())
    board = bdir / f"{B}.kicad_pcb"
    if not board.is_file():
        problems.append(f"{B}: no exported board for the STEP ({board.name})")
        return None
    t0 = time.time()
    with tempfile.TemporaryDirectory(prefix="publish_step_") as td:
        td = Path(td)
        for n in (f"{B}.kicad_pcb", f"{B}.kicad_pro", f"{B}.kicad_dru", "fp-lib-table"):
            if (bdir / n).is_file():
                shutil.copyfile(bdir / n, td / n)
        st = td / f"{B}.step"
        r = subprocess.run([str(KCLI), "pcb", "export", "step", "-o", str(st), "--drill-origin", "--subst-models",
                            "-f", str(td / f"{B}.kicad_pcb")], capture_output=True, text=True, errors="replace")
        if r.returncode or not st.is_file():
            problems.append(f"{B}: kicad-cli STEP export failed (exit {r.returncode}): {(r.stdout + r.stderr)[-400:]}")
            return None
        data = st.read_bytes()
        txt = data.decode("latin-1")
        makers = sorted({m.group(0) for m in MAKER.finditer(txt)})
        if makers:
            problems.append(f"{B}: the STEP still names manufacturer models: {makers}")
            return None
        for what, m in leak_hits(data, "text"):
            problems.append(f"{B}: the STEP holds a {what} near {txt[max(0, m.start() - 20):m.end() + 20]!r}")
            return None
        missing = len(re.findall(r"(?i)(could not|cannot|failed to|unable to)[^\n]*(model|3d|file)", r.stdout + r.stderr))
        products = sorted(set(re.findall(r"PRODUCT\('([^']*)'", txt)))
        out = bdir / f"{B}.step"
        shutil.copyfile(st, out)
    print(f"  {B}: STEP {mb(out.stat().st_size)} MB, {len(products)} product names, "
          f"{missing} model warnings from kicad-cli (missing models left out), {time.time() - t0:.0f} s")
    return out.relative_to(dest).as_posix()


# ------------------------------------------------------------------------------------------------- checks
def image_magic(b: bytes):
    if b[:3] == b"\xff\xd8\xff":
        return "JPEG"
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return "PNG"
    if b[:4] == b"GIF8":
        return "GIF"
    if b[:4] in (b"II*\x00", b"MM\x00*"):
        return "TIFF"
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        return "WEBP"
    if b[4:8] == b"ftyp":
        return "HEIC / MP4-family (" + b[8:12].decode("latin-1") + ")"
    if b[:2] == b"BM" and len(b) > 14 and int.from_bytes(b[2:6], "little") == len(b):
        return "BMP"
    return None


def buffer_mode(data: bytes, suffix: str) -> str:
    """text (no NUL, valid UTF-8), pdf (a PDF or one of its streams: glyph strings look like drive paths) or binary."""
    if suffix in (".pdf", ".pdfstream"):
        return "pdf"
    if b"\x00" in data:
        return "binary"
    try:
        data.decode("utf-8")
        return "text"
    except UnicodeDecodeError:
        return "binary"


def scan_bytes(label: str, data: bytes, suffix: str, problems: list, depth: int = 0):
    """Every content rule on one buffer (a file, a zip member, a PDF stream, the PDF outside its streams)."""
    m = image_magic(data)
    if m:
        problems.append(f"{label}: {m} image data")
    for rx in (IMG_ANYWHERE, DATA_URL):
        m = rx.search(data)
        if m:
            problems.append(f"{label}: image signature / data URL / embedded data {m.group(0)[:12]!r} at byte {m.start()}")
    if suffix == ".pdf" and depth < 2:
        if PDF_IMAGE.search(data):
            problems.append(f"{label}: a raster image object in the PDF")
        rest, last = [], 0
        for i, sm in enumerate(PDF_STREAM.finditer(data)):
            rest.append(data[last:sm.start(1)])
            last = sm.end(1)
            body = sm.group(1)
            try:
                body = zlib.decompressobj().decompress(body)
            except zlib.error:
                pass                                      # scanned as it is (binary rules)
            scan_bytes(f"{label} [stream {i}]", body, ".pdfstream", problems, depth + 1)
        rest.append(data[last:])
        data = b"".join(rest)                             # the PDF's own text (objects, Info) without the streams
    if suffix == ".zip" and depth < 2:
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as z:
                for zi in z.infolist():
                    n = zi.filename
                    for what, m in leak_hits(n.encode("utf-8"), "text"):
                        problems.append(f"{label}: member name {n!r} holds a {what}")
                    if MODEL_FILE.search(n) or DENY_FILE.search(n):
                        problems.append(f"{label}: member {n!r} is a never-copied kind")
                    if not zi.is_dir():
                        scan_bytes(f"{label} :: {n}", z.read(zi), Path(n).suffix.lower(), problems, depth + 1)
        except zipfile.BadZipFile:
            problems.append(f"{label}: not a readable zip")
        return                                            # the compressed bytes themselves: only through the members
    mode = buffer_mode(data, suffix)
    for what, m in leak_hits(data, mode):
        s = data[max(0, m.start() - 25):m.end() + 25].decode("latin-1")
        problems.append(f"{label}: {what} near {s!r}")
    if suffix in KICAD_TEXT:
        m = KICAD_BLOCK.search(data)
        if m:
            problems.append(f"{label}: a KiCad image / data / embedded-file block {m.group(0)[:20]!r}")
        if suffix == ".kicad_pcb":
            balanced, heads = sx_scan(data.decode("utf-8", errors="replace"))
            left = {h: heads[h] for h in ("image", "data", "embedded_files") if heads[h]}
            if left or not balanced:
                problems.append(f"{label}: {left or ''}{' unbalanced brackets' if not balanced else ''}")
    if suffix in (".step", ".stp"):
        hits = sorted({m.group(0) for m in MAKER.finditer(data.decode("latin-1"))})
        if hits:
            problems.append(f"{label}: a STEP naming manufacturer models {hits}")


def walk_dest(d: Path, top: Path, problems: list, out: list, denied: set):
    for e in entries(d):
        p = Path(e.path)
        rel = p.relative_to(top).as_posix()
        if is_link(e):
            problems.append(f"{rel}: a link / junction / reparse point")
            continue
        for what, _ in leak_hits(rel.encode("utf-8"), "text"):
            problems.append(f"{rel}: the path holds a {what}")
        if e.is_dir(follow_symlinks=False):
            if dir_denied(e.name, denied):
                problems.append(f"{rel}/: a never-published folder")
            walk_dest(p, top, problems, out, denied)
        elif e.is_file(follow_symlinks=False):
            out.append((p, rel, e.stat(follow_symlinks=False).st_size))
        else:
            problems.append(f"{rel}: not a regular file")


def check(dest: Path, finished: bool) -> list:
    """The final checks over dest -> the problems (empty = publishable). finished: a finished export is checked
    (--check-only: EXPORT_FAILED.txt is a problem, MANIFEST.sha256 must be there and match); else the staging folder
    of a running export (its marker and the missing manifest are expected)."""
    problems, files = [], []
    if not dest.is_dir():
        fa.die(f"{dest}: no such folder")
    if path_is_link(dest):
        problems.append(f"{dest.name}: the folder itself is a link / junction / reparse point")
    walk_dest(dest, dest, problems, files, deny_dir_names())
    for p, rel, size in files:
        name, suf = p.name, p.suffix.lower()
        if rel == FAILED:
            if finished:
                problems.append(f"{rel}: this export did not finish or failed")
            continue
        if size > MAX_FILE:
            problems.append(f"{rel}: {mb(size)} MB (over {mb(MAX_FILE)} MB)")
        if len(rel) > MAX_REL:
            problems.append(f"{rel}: relative path of {len(rel)} characters (over {MAX_REL})")
        if DENY_FILE.search(name):
            problems.append(f"{rel}: a never-published file kind")
        if MODEL_FILE.search(name) and suf != ".step":
            problems.append(f"{rel}: a 3D model file")
        if rel != MANIFEST and suf not in DEST_SUFFIXES and name not in LIB_TABLES:
            problems.append(f"{rel}: not an exportable kind")
        scan_bytes(rel, p.read_bytes(), suf, problems)
    if finished:
        mf = dest / MANIFEST
        if not mf.is_file():
            problems.append(f"{MANIFEST}: missing: not a finished export")
        else:
            listed = {}
            for line in mf.read_text(encoding="utf-8").splitlines():
                if line.strip():
                    h, _, r = line.partition("  ")
                    listed[r] = h
            have = {rel: p for p, rel, _ in files if rel not in (MANIFEST, FAILED)}
            for r in sorted(set(listed) - set(have)):
                problems.append(f"{MANIFEST}: lists {r}, which is missing")
            for r in sorted(set(have) - set(listed)):
                problems.append(f"{r}: not in {MANIFEST}")
            for r in sorted(set(have) & set(listed)):
                if sha256(have[r]) != listed[r]:
                    problems.append(f"{r}: its sha256 differs from {MANIFEST}")
    return problems


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with open(p, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def write_manifest(dest: Path):
    files = []
    walk_dest(dest, dest, [], files, set())
    lines = [f"{sha256(p)}  {rel}" for p, rel, _ in sorted(files, key=lambda f: f[1]) if rel not in (MANIFEST, FAILED)]
    (dest / MANIFEST).write_bytes(("\n".join(lines) + "\n").encode("utf-8"))
    return len(lines)


def report_problems(problems: list, limit: int = 60):
    print(f"\n{len(problems)} PROBLEM(S):")
    for q in problems[:limit]:
        print("  -", q)
    if len(problems) > limit:
        print(f"  ... and {len(problems) - limit} more")


# ------------------------------------------------------------------------------------------------- destination
def safe_dest(dest: Path):
    r = paths.out_root().resolve()
    if dest == r or r in dest.parents or dest in r.parents:
        fa.die(f"--dest {dest}: inside / around the output tree (output/ is never written)")
    if dest == paths.ROOT or dest in paths.ROOT.parents:
        fa.die(f"--dest {dest}: the project folder or above it")


def ours(d: Path) -> bool:
    """A folder this tool made (a finished or a failed export / staging folder)."""
    return (d / MANIFEST).is_file() or (d / FAILED).is_file()


def non_empty(d: Path) -> bool:
    return d.exists() and any(True for _ in os.scandir(d))


def remove_tree(d: Path):
    """Delete d; a link / junction inside is removed itself, never entered (no shutil.rmtree)."""
    if path_is_link(d):
        fa.die(f"{d}: a link / junction, not deleted")
    for e in entries(d):
        if is_link(e):
            try:
                os.unlink(e.path)
            except OSError:
                os.rmdir(e.path)          # a junction / directory link
        elif e.is_dir(follow_symlinks=False):
            remove_tree(Path(e.path))
        else:
            os.unlink(e.path)
    os.rmdir(d)


def clear_leftover(d: Path, what: str):
    """Remove a staging / old folder of an earlier run (only if this tool made it)."""
    if d.exists():
        if non_empty(d) and not ours(d):
            fa.die(f"{d} ({what}) exists and was not made by this tool: remove it yourself")
        remove_tree(d)


def finish(staging: Path, dest: Path):
    """The checked staging folder becomes dest (an earlier dest goes to <dest>.old first, then away)."""
    old = dest.with_name(dest.name + OLD_SUFFIX)
    clear_leftover(old, "an earlier export being replaced")
    moved = False
    try:
        if dest.exists():
            os.rename(dest, old)
            moved = True
        os.rename(staging, dest)
    except OSError as ex:
        if moved and not dest.exists():
            try:
                os.rename(old, dest)
            except OSError:
                pass
        fa.die(f"could not move the checked export into place ({ex}); it is complete in {staging}")
    if moved:
        remove_tree(old)


# ------------------------------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0], formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dest", type=Path, default=DEFAULT_DEST)
    ap.add_argument("--boards", help="comma list of boards / pairs (S+M); default all")
    ap.add_argument("--with-zips", action="store_true", help="also the fab zips")
    ap.add_argument("--step", choices=("clean", "none"), default="none")
    ap.add_argument("--clean", action="store_true", help="replace an existing --dest (only an earlier export)")
    ap.add_argument("--check-only", type=Path, metavar="DIR", help="only the final checks on DIR")
    a = ap.parse_args()
    print(f"identity patterns: {len(identity_strings())} strings (user, machine, git), found at run time")

    if a.check_only:
        d = a.check_only.resolve()
        t0 = time.time()
        problems = check(d, finished=True)
        if problems:
            report_problems(problems)
            print(f"\nCHECK FAILED: {d} is not publishable ({time.time() - t0:.0f} s)")
            sys.exit(1)
        print(f"check OK: {d} ({time.time() - t0:.0f} s)")
        return

    dest = a.dest.resolve()
    staging = dest.with_name(dest.name + STAGING_SUFFIX)
    for d in (dest, staging, dest.with_name(dest.name + OLD_SUFFIX)):
        safe_dest(d)
    if non_empty(dest):
        if not a.clean:
            fa.die(f"{paths.rel(dest)} is not empty: delete it or pass --clean")
        if not ours(dest):
            fa.die(f"--clean: {paths.rel(dest)} holds no {MANIFEST} / {FAILED}: not made by this tool, not replaced")
    for d, what in ((staging, "the staging folder of an earlier run"), (dest.with_name(dest.name + OLD_SUFFIX),
                                                                       "an earlier export being replaced")):
        if non_empty(d) and not ours(d):
            fa.die(f"{d} ({what}) exists and was not made by this tool: remove it yourself")
    boards, pairs, notes = select(a.boards)
    out_root = paths.out_root()
    for top in [paths.board_out(B) for B in boards] + [paths.pair_out(P) for P in pairs]:
        ln = link_on_the_way(top, out_root)
        if ln:
            fa.die(f"{paths.rel(ln)} is a link / junction / reparse point: not followed, export stopped")
    for B in boards:
        if not (paths.board_out(B) / f"{B}.kicad_pcb").is_file():
            fa.die(f"{B}: not built ({paths.rel(paths.board_out(B))}): run draw.py first")
    denied = deny_dir_names()
    plan = Plan()
    tops = [(paths.board_out(B), classifier(B, True, a.with_zips)) for B in boards]
    tops += [(paths.pair_out(P), classifier(P, False, a.with_zips)) for P in pairs]
    for top, kind in tops:
        collect(plan, top, kind, denied)
    if not plan.files:
        fa.die("nothing to export")
    longest = max(len(r) for _, r, _ in plan.files)
    if len(str(staging)) + 1 + longest > MAX_ABS:
        fa.die(f"--dest {dest} is too long: with the longest file ({longest} chars) the path of the staging folder "
               f"{staging.name} would pass {MAX_ABS} characters (Windows MAX_PATH; KiCad fails silently there): "
               f"choose a shorter --dest")

    clear_leftover(staging, "the staging folder of an earlier run")
    staging.mkdir(parents=True)
    (staging / FAILED).write_text("export started, not finished\n", encoding="utf-8")

    t0 = time.time()
    print(f"export {len(boards)} boards, {len(pairs)} pairs -> {paths.rel(staging)} (staging)")
    written, stats = export(plan, staging)
    print(f"  {len(written)} files written ({time.time() - t0:.0f} s)")

    problems = []
    if a.step == "clean":
        print("STEP (clean, from the exported copies):")
        for B in boards:
            r = clean_step(B, staging, problems)
            if r:
                written.append((r, "step (clean, no manufacturer models)", (staging / r).stat().st_size))

    t1 = time.time()
    problems += check(staging, finished=False)
    print(f"  final checks over {len(written)} files ({time.time() - t1:.0f} s)")

    # summary
    by_kind = defaultdict(lambda: [0, 0])
    for _, k, n in written:
        by_kind[k][0] += 1
        by_kind[k][1] += n
    print("\nWRITTEN (kind: files, MB)")
    for k in sorted(by_kind, key=lambda k: -by_kind[k][1]):
        print(f"  {k:40} {by_kind[k][0]:5}  {mb(by_kind[k][1]):>7}")
    total = sum(v[1] for v in by_kind.values())
    print(f"  {'total':40} {len(written):5}  {mb(total):>7}   (longest relative path {longest} chars)")
    print("\nSTRIPPED")
    print(f"  {stats['images']} (image ...) blocks from {stats['boards_stripped']} boards ({mb(stats['photo_bytes'])} MB); "
          f"{stats['layers']} photo / X-ray user-layer names reset to User.n; {stats['presets']} 'Photo' layer presets "
          f"dropped; {stats['last_paths']} last_paths blanked; text kinds written with LF")
    print("\nLEFT OUT (reason: files, MB)")
    for r in sorted(plan.skipped, key=lambda r: -plan.skipped[r][1]):
        print(f"  {r:40} {plan.skipped[r][0]:5}  {mb(plan.skipped[r][1]):>7}")
    for l in plan.links:
        print(f"  link / junction / reparse point not followed: {l}")
    for n in notes:
        print(f"  note: {n}")

    if problems:
        (staging / FAILED).write_text("\n".join(problems) + "\n", encoding="utf-8")
        report_problems(problems)
        print(f"\nEXPORT FAILED: {paths.rel(staging)} is NOT publishable (see {FAILED} there; no {MANIFEST}); "
              f"{paths.rel(dest)} was left as it was")
        sys.exit(1)
    (staging / FAILED).unlink()
    n = write_manifest(staging)
    finish(staging, dest)
    print(f"\nexport OK: {paths.rel(dest)}, {n} files in {MANIFEST} ({time.time() - t0:.0f} s)")


if __name__ == "__main__":
    main()
