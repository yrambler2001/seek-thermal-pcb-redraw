"""publish_export.py [--dest DIR] [--boards LIST] [--with-zips] [--step clean|none] [--photo-quality Q] [--no-photos] [--clean]
publish_export.py --check-only DIR
-- a publishable copy of the generated KiCad files + the board photos' release copies: no personal data, no other
images, no manufacturer 3D geometry.

Reads only the output tree (tools/paths.py places every file: the board folders, their fab variants, fab sets,
boardview, schematic review, the pair projects; nothing is hard-coded) and the git-tracked photo/ (+ git's list of the
tracked own models), and writes DIR (default work/github/export, git-ignored; never inside output/) with the same
camera/ sensor/ pairs/ layout under it, so the pairs' fp-lib-table paths (${KIPRJMOD}/../../sensor/...) stay valid,
and photo/ beside them. The GitHub audit's design (work/github/audit.md 5.3).

Copied (an allow-list; anything else is left out and counted in the summary):
  KiCad projects   the faithful build (the board folder) and each fab variant's build (<board folder>/<variant>/),
                   the pair projects: .kicad_pro .kicad_sch .kicad_sym .kicad_dru .kicad_pcb fp-lib-table
                   sym-lib-table, <lib>.pretty/*.kicad_mod
  boardview        <boardview>/ .brd .d356 (the raw files for OpenBoardView, FlexBV ...; no viewer page: the project
                   site's Boardview tab views the board online, the owner 2026-12-14)
  schematic PDF    <schematic review>/*_schematic.pdf (not the review page: 93 MB of regenerable JS)
  fab              fab/<set>/<finish>/*_drawing.pdf, fab/<set>/<assembly>/*.csv; the zips only with --with-zips
  own 3D models    each build's 3dmodels/ (where draw.py puts the models the board's ${KIPRJMOD}/3dmodels/ names): only
                   the owner's own models (OWN_MODEL_NAME: the sensor dies, the shutter and the connector / filter /
                   bead-array models they recreated) whose name AND content (sha256) equal a git-tracked file
                   .../models/<name>.step (matched by that path suffix: any folder depth, e.g. pcb/<board>/models/);
                   --no-own-models leaves them out
  board photos     <dest>/photo/<board>/<KiCad layer>.avif + photos.yaml (the owner's decision, 2026-12-13): every
                   git-tracked photo/<board>/*.avif listed in the board's git-tracked photos.yaml (tools/publish_photos.py,
                   AVIF q85), its sha256 / size verified against photos.yaml first (a mismatch stops the export),
                   RE-ENCODED to AVIF quality 50 (--photo-quality; Pillow, speed 6): the whole image (caption strip
                   included) with its EXIF (ICC / XMP too if any); an entry's identical files (F.Cu = F.Mask) are
                   encoded once and written under each name; photos.yaml rewritten for the copies (quality, bytes,
                   sha256; everything else as in the source); encoded in parallel while the KiCad files are written;
                   --no-photos leaves them out
Never copied: the other 3dmodels/ files (manufacturer STEP models), STEP / VRML files, .kicad_prl*, *.generated, the KiCad XML
netlists and the pairs' check/ (both hold the absolute project path), fp-info-cache, autosave / lock / backup files,
.history/, the user (the drawing copies), selftest and compare folders, the pcb review pages.
Links, junctions and other reparse points are never followed (os.scandir + the reparse-point attribute, no copytree).
A KiCad file with embedded files (KiCad 9+ (embedded_files ...), kicad-embed:// models / datasheets) stops the export:
they may be manufacturer models or datasheets.

Changed on the way:
  .kicad_pcb   every top-level (image ...) block is dropped (the layer photos and the X-ray renders:
               kicad_photos.drop_all_images, string-aware); the "Photo ..." / "X-ray ..." user-layer names go back to
               plain User.n; then verified: brackets balance, no image / data / embedded block left, and the counts of
               footprints, pads, tracks, vias, zones, graphics, properties, models are the same as before
  .kicad_pro   layer presets named "Photo ..." / "X-ray ..." are dropped (PHOTO_NAME: the one name rule for these
               presets and the user layers above); any "last_paths" value is blanked
  line ends    the files git stores as text (.gitattributes: KiCad files, lib tables, .csv) are written with LF
               (the tools write CRLF on Windows), so MANIFEST.sha256 matches a git checkout; .brd / .d356 / .pdf /
               .zip stay byte-exact

Staging: the export is built in <DIR>.partial (beside DIR: the same git-ignored parent) holding this tool's own mark
.publish_export (tool + creation time) and EXPORT_FAILED.txt from the start; only when every check passes is
EXPORT_FAILED.txt removed, MANIFEST.sha256 written and the folder renamed to DIR (an earlier DIR is replaced only
then, and only with --clean). A run that stops or fails leaves DIR as it was and <DIR>.partial marked failed (removed
by the next run). Each final rename is retried (5 x 1 s: a virus scanner / indexer holds new files for a moment); if
it still fails (an Explorer window, a shell or a program inside DIR), DIR stays as it was and the run says so. Keep
"*.partial/" and "*.old/" git-ignored if DIR is ever a tracked folder. A DIR inside a .git folder is refused.
A folder is deleted (--clean, a leftover .partial / .old) only if this tool made it: it holds .publish_export, no
.git and no README anywhere, and every file in it is listed in its MANIFEST.sha256 (a staging folder: its
EXPORT_FAILED.txt instead). Links inside are removed, never entered.

Options:
  --dest DIR        where the export goes (default work/github/export); absent or empty, or --clean; a folder holding
                    git-tracked files is refused (git ls-files) unless --allow-tracked
  --boards LIST     comma list of boards (paths.py names) and pairs ("S+M" or the stem "S_M"); default every
                    camera / sensor board and every pair. A pair brings its two boards (its footprint libraries).
  --with-zips       also the fab zips (default off: they belong on GitHub Releases)
  --step clean      one STEP per board (its faithful build): kicad-cli exports the exported copy in a temp folder
                    (with its own models; the manufacturer models are missing there and left out; KiCad's stock models
                    stay), the STEP is checked for manufacturer names and written beside the board as <B>.step
  --no-own-models   leave the owner's own 3D models out too (no 3dmodels/ at all)
  --photo-quality Q the release photos' AVIF quality (default 50)
  --no-photos       no photo/ at all
  --step none       no STEP (default)
  --clean           replace an existing DIR (only a folder this tool made, see above)
  --allow-tracked   accept a --dest with git-tracked files (a committed export being refreshed)
  --check-only DIR  only the final checks on an existing folder, which must hold a matching MANIFEST.sha256 (a folder
                    without one is not a finished export): exit 1 on a problem

Final checks (any problem fails the export: exit 1, EXPORT_FAILED.txt lists the problems, no manifest, no rename):
  - identity: the user name, home folder name, machine name and the git user.name / user.email of whoever runs this,
    found at run time (never written in this file), as substrings, and the parts of the git name / e-mail as whole
    words only; in ASCII / UTF-8, UTF-16LE / BE and PDF-hex (UTF-16BE) forms. The one exception: the owner's GitHub
    name (tools/owner.py OWNER, the published attribution: silk mark, PCB / schematic texts, photo captions / EXIF)
    passes as a PLAIN WORD, in any of those forms, even when it equals the user / home folder / git name: not when a
    letter / digit / non-ASCII character, a path separator (/ \\ and their URL / HTML-entity encoded forms),
    "~ : . @ % _ $ - + ; & #" comes right before it, or a letter / digit / non-ASCII character,
    "/ \\ @ % _ $ ~ + &", or "." / "-" / ":" followed by a letter / digit / separator right after
    it (a path, host / file name or e-mail address: X:\\Users\\<name>, /home/<name>, <name>\\..., <name>.local, ...);
    every other identity value stays a leak (the e-mail holding the name too); path forms (also at the very start of
    a buffer): X:\\Users, /c/Users, /Users/<n>, /home/<n>, Desktop / Downloads / AppData /
    OneDrive; in text files also any drive path (X:\\..., X:/...), UNC paths (\\\\server\\share) and e-mail addresses;
    in PDF content streams a drive path only with two or more folders (KiCad's glyph strings such as "(E:\\025) Tj"
    are not paths). Scanned: every file, zip members and names, and in a PDF: every stream (inflated tolerantly:
    a truncated one keeps its output; other filters / predictors decoded by pypdf), the PDF text outside the streams,
    the document info, and each page's text as pypdf extracts it
  - photos: an AVIF only as <dest>/photo/<board>/<name>.avif, listed in <dest>/photo/<board>/photos.yaml with its
    sha256 / size (+ MANIFEST.sha256; in the staging check: the sha256 this run wrote), that entry equal to the
    git-tracked source photos.yaml's entry except quality / bytes / sha256 (its files a subset), the source file
    matching its own sha256, the decoded pixels close to the source's (mean difference per channel at 1/8 size
    <= PHOTO_MAX_DIFF: a re-encode, not another picture), the size_px of the entry, one frame; the container: ftyp
    avif + one meta + one mdat, items = one av01 image + Exif / XMP only, the items' extents covering mdat exactly
    (no hidden bytes); EXIF: IFD0 only (no thumbnail IFD, no GPS / camera sub-IFD) with only ImageDescription /
    Software / Artist / Copyright as text; the EXIF / XMP / ICC texts and the item names under the text rules, the
    whole file under the binary rules (attribution word allowed); no image signature in it after its ftyp, none in
    its EXIF / XMP / ICC; photo/ holds nothing else (no subfolder, no other kind)
  - images: JPEG / PNG / GIF / TIFF / WEBP / BMP / HEIC-HEIF-AVIF signatures at the start of every file, zip member
    and PDF stream; the long signatures (PNG, GIF87a/89a, RIFF....WEBP, ftyp brands, JPEG JFIF / Exif) anywhere; the
    short ones (JPEG FFD8FF + marker, TIFF II*\\0 / MM\\0*) anywhere in non-PDF binary data; in text files base64
    image starts (/9j/, iVBORw0KGgo, R0lGOD, UklGR, SUkqA, TU0AK) and every long base64 run decoded and tested;
    "data:image/"; in a PDF any image (pypdf: an /Image XObject or an image filter, inline or page images; none is
    allowed: PDF_IMAGE_ALLOW is empty); a KiCad (image ...) / (data ...) / (embedded_files ...) block, a
    kicad-embed:// link, zstd-base64 data ("KLUv/")
  - no file over 50 MB, no relative path over 180 characters, no link / junction / reparse point
  - 3dmodels/ holds only allowed own models (name pattern + the content of a git-tracked */models/ file of that
    name: a renamed manufacturer model fails); no other never-copied folder or file kind, nothing outside the
    allow-list's kinds
  - a STEP only if none of its strings (PRODUCT names ...) names a manufacturer (MAKER below; numbers such as the
    coordinate 1.785724259453 do not count); no .stp / .wrl / .igs at all
On success: DIR/MANIFEST.sha256 (sha256sum format, relative paths) and a summary (files and MB per kind, the size
with and without the photos, what was stripped and what was left out).
"""
from __future__ import annotations

import argparse
import base64
import binascii
import datetime
import hashlib
import io
import json
import logging
import os
import re
import shutil
import socket
import stat
import struct
import subprocess
import sys
import tempfile
import time
import zipfile
import zlib
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

import pypdf
import yaml
from PIL import Image, ImageChops, ImageStat

import fa
import kicad_photos
import paths
from owner import OWNER        # the owner's GitHub name (the published attribution): its one source, tools/owner.py

logging.getLogger("pypdf").setLevel(logging.ERROR)      # its warnings about odd PDFs are not ours to print
KCLI = paths.KICAD_CLI
DEFAULT_DEST = paths.ROOT / "work" / "github" / "export"
MANIFEST = "MANIFEST.sha256"
FAILED = "EXPORT_FAILED.txt"
MARKER = ".publish_export"     # this tool's own mark in every folder it makes (deleting one needs it)
CONTROL = {MANIFEST, FAILED, MARKER}
STAGING_SUFFIX = ".partial"
OLD_SUFFIX = ".old"
MB = 1e6
MAX_FILE = 50e6        # GitHub warns at 50 MB
MAX_REL = 180          # relative path length (Windows MAX_PATH 260 leaves ~80 for the clone folder)
MAX_ABS = 259          # this machine: no long paths (LongPathsEnabled 0), and KiCad fails silently above ~256

PROJECT_SUFFIXES = {".kicad_pro", ".kicad_sch", ".kicad_sym", ".kicad_dru", ".kicad_pcb"}
LIB_TABLES = {"fp-lib-table", "sym-lib-table"}
BOARDVIEW_SUFFIXES = {".brd", ".d356"}          # no .html: the boardview viewer page is gone (the site's Boardview tab)
# git stores these as text with LF (.gitattributes): written with LF here; everything else byte-exact
LF_SUFFIXES = PROJECT_SUFFIXES | {".kicad_mod", ".csv"}
KICAD_TEXT = PROJECT_SUFFIXES | {".kicad_mod", ".kicad_wks"}
# the kinds a published tree may hold at all (checked over the destination)
DEST_SUFFIXES = PROJECT_SUFFIXES | {".kicad_mod", ".brd", ".d356", ".pdf", ".csv", ".zip", ".step"}

DENY_DIR_NAMES = {"check", ".history"}            # + *-backups and the layout's own (deny_dir_names())
MODELS_DIR = "3dmodels"        # draw.py's models folder beside a built board (${KIPRJMOD}/3dmodels/<name>)
# the owner's own 3D models (published in git, commit 6a96979); everything else in 3dmodels/ is a manufacturer's
# the owner's own models: the sensor dies / shutter (their generator scripts) and the connector / filter / bead-array
# models they recreated from datasheet dimensions (2026-12-13). The name AND the sha256 must match a git-tracked file.
OWN_MODEL_NAME = re.compile(r"^(?:Sensor_COB_[^/\\]*|Shutter_PaddleCoil_[^/\\]*|Amphenol_59453-051110ECHLF|Hirose_CX60-24S-UNIT"
                            r"|Hirose_DF40C-24DP-0\.4V|Hirose_DF40C\(2\.0\)-24DS-0\.4V|ST_ECMF02-4CMX8|TaiyoYuden_BK20104M121-T)\.step$")
# a git-tracked .../models/<name>.step, by path suffix: any folder depth (<board>/models/, pcb/<board>/models/,
# pcb/sensors_common/models/ ...)
TRACKED_MODEL = re.compile(r"(?:^|/)models/[^/]+\.step$")
DENY_FILE = re.compile(r"\.kicad_prl|\.generated$|fp-info-cache|_autosave-|\.lck$|\.xml$|\.bak$|~$|^~", re.I)
MODEL_FILE = re.compile(r"\.(step|stp|wrl|wrz|igs|iges|x_t|stl)$", re.I)
MAKER = re.compile(r"DF40|CX60|Hirose|59453|Amphenol|ECMF02|BK20104|Taiyo[ _-]?Yuden|SamacSys", re.I)
STEP_STRING = re.compile(rb"'(?:[^']|'')*'")     # a STEP string ('...'): MAKER is matched in these only
# ONE name rule for what the photos add: the "Photo ..." layer presets (.kicad_pro) and the "Photo ..." / "X-ray ..."
# user-layer names (.kicad_pcb); "Board, no photos" (a kept preset) does not match
PHOTO_NAME = re.compile(r"^(?:Photo|X-?ray)\b", re.I)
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
# the attribution (the owner's decision, 2026-12-13): OWNER as a plain word passes the identity rule; these characters
# right before / after it make it a path, host / file name or e-mail (letters / digits / non-ASCII ones as well)
ATTRIB_BAD_BEFORE = frozenset("/\\:~.@%_$-+;&#")   # ";": the end of an HTML entity separator (&#92; &#x2f;)
ATTRIB_BAD_AFTER = frozenset("/\\@%_$~+&")
ATTRIB_JOIN = frozenset(".-:")  # right after it: bad when a letter / digit / separator follows ("<name>.local")
_UNIT = {"u8": 1, "le": 2, "be": 2, "hex": 4}   # bytes per character in each searched form

# --- the board photos: the repo copies (tools/publish_photos.py) re-encoded for the release (the owner, 2026-12-13)
PHOTO_SRC = paths.ROOT / "photo"     # photo/<board>/<KiCad layer>.avif + photos.yaml (git-tracked, AVIF q85)
PHOTO_DIR = "photo"                  # the same folder name in the export: <dest>/photo/<board>/, the same file names
PHOTO_YAML = "photos.yaml"
PHOTO_QUALITY, PHOTO_SPEED = 50, 6
PHOTO_WORKERS = 4      # parallel encodes (each encode is multi-threaded itself: 4 give ~25 % more throughput than 1)
PHOTO_CHECK_WORKERS = min(8, os.cpu_count() or 1)   # parallel photo checks (decodes: 8 ~3x faster than 1)
PHOTO_REDUCE = 8       # the pixel check compares the copy and its source at 1/8 size
PHOTO_MAX_DIFF = 6.0   # mean |copy - source| per channel there: a q85 -> q50 re-encode 0.5-1.1, another photo 45-80
PHOTO_FILE = re.compile(r'^(?!\.)[^/\\:*?"<>|\x00-\x1f]+\.avif$')   # a plain file name, no folder part
PHOTO_CHANGED = ("quality", "bytes", "sha256")                      # what the release copy changes in an entry
EXIF_TAGS = {0x010E: "ImageDescription", 0x0131: "Software", 0x013B: "Artist", 0x8298: "Copyright"}
AVIF_ITEMS = {"av01", "Exif", "mime"}
XMP_MIME = b"application/rdf+xml"

# --- images, embedded files ---
# long signatures: anywhere in any buffer (PDF data too: too specific to occur by chance)
IMG_SIG = re.compile(rb"\x89PNG\r\n\x1a\n|GIF8[79]a|RIFF.{4}WEBP|ftyp(?:heic|heix|hevc|hevx|heim|heis|mif1|msf1|avif|avis)|"
                     rb"\xff\xd8\xff[\xe0-\xef]..(?:JFIF|Exif)", re.S)
# short signatures: anywhere in non-PDF binary data only (in compressed PDF data they would occur by chance)
IMG_SIG_BINARY = re.compile(rb"\xff\xd8\xff[\xe0-\xef\xdb\xc0\xc4\xfe]|II\*\x00|MM\x00\*")
# text files: base64 starts of JPEG, PNG, GIF, RIFF (WEBP), TIFF (II / MM), zstd; and every long base64 run's start
B64_IMG = re.compile(rb"/9j/|iVBORw0KGgo|R0lGOD|UklGR|SUkqA|TU0AK|KLUv/")
B64_RUN = re.compile(rb"(?<![A-Za-z0-9+/])[A-Za-z0-9+/]{16,}")
DATA_URL = re.compile(rb"data:image/", re.I)
# PDF: image filters, and the PDFs (relative path -> number of images) allowed to hold images: none. KiCad plots
# vector graphics only and fab.py's drawings are KiCad plots, so an image in an exported PDF can only be a leak.
PDF_IMAGE_FILTERS = {"/DCTDecode", "/JPXDecode", "/JBIG2Decode", "/CCITTFaxDecode"}
PDF_IMAGE_ALLOW: dict = {}
# KiCad image / embedded-file blocks (KiCad 9/10: (embedded_files (file (name ..) (type ..) (data |KLUv/...|))))
KICAD_BLOCK = re.compile(rb"\(image\s*[\r\n]|\(image\s+\((?:at|scale|layer|uuid|data)\b|\(data\s*[\r\n\"|]|"
                         rb"\(embedded_files\s*\(|kicad-embed://")
EMBEDDED = re.compile(rb"\(embedded_files\s*\(|kicad-embed://|\(data\s*\||KLUv/")
PDF_STREAM = re.compile(rb"stream\r?\n(.*?)\r?\nendstream", re.S)
PDF_IMAGE = re.compile(rb"/Subtype\s*/Image|/DCTDecode|/JPXDecode|/JBIG2Decode|/CCITTFaxDecode")   # raw (pypdf: decoded names)
PDF_OBJ = re.compile(rb"(\d+)\s+(\d+)\s+obj\b")
PDF_STATS: Counter = Counter()  # how the PDFs were scanned (streams inflated / decoded, pages, text, images)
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
def identity_values() -> tuple:
    """Who runs this, found now (this file holds no personal value): (whole, parts). whole: the user / home folder
    name, the machine name, the full git user.name and user.email (searched as substrings); parts: the words of the git
    name and the pieces of the e-mail's local part (searched as whole words only: a part like "Mark" must not hit
    "remarkable"). Generic and short values left out."""
    whole = {os.environ.get(k, "") for k in ("USERNAME", "USER", "LOGNAME")}
    whole.add(Path.home().name)
    for h in (os.environ.get("COMPUTERNAME", ""), socket.gethostname()):
        whole.update((h, h.split(".")[0]))
    parts = set()
    for key, v in git_identity():
        whole.add(v)
        if key == "user.email":
            local = v.partition("@")[0]
            parts.add(local)
            parts.update(re.split(r"[._+-]+", local))
        else:
            parts.update(v.split())

    def keep(vals):
        return {v.strip() for v in vals if len(v.strip()) >= MIN_ID and v.strip().lower() not in GENERIC_NAMES}
    whole = keep(whole)
    low_whole = {w.lower() for w in whole}
    parts = {x for x in keep(parts) if x.lower() not in low_whole}
    order = lambda vals: tuple(sorted(vals, key=len, reverse=True))  # noqa: E731
    return order(whole), order(parts)


def identity_strings() -> tuple:
    """Every identity value (whole ones and parts), longest first."""
    whole, parts = identity_values()
    return tuple(sorted(whole + parts, key=len, reverse=True))


# a letter / digit before / after a word, in each form: 1 byte, UTF-16LE, UTF-16BE, hex of UTF-16BE (on lowercased data)
_W1 = rb"[a-z0-9]"
_W16LE = rb"[a-z0-9]\x00"
_W16BE = rb"\x00[a-z0-9]"
_WHEX = rb"00(?:3[0-9]|4[1-9a-f]|5[0-9a]|6[1-9a-f]|7[0-9a])"


@lru_cache(maxsize=None)
def identity_rx(binary: bool):
    """One bytes regex over every form of the identity values, matched against the ASCII-lowercased data (None when
    there is none): UTF-8, UTF-16LE, UTF-16BE, and the hex of UTF-16BE (PDF hex strings <FEFF...>); the parts only
    as whole words (no letter / digit right before or after, in the same form)."""
    whole, parts = identity_values()
    alts = []                                             # (sort key, pattern)
    for v in whole + parts:
        word = v in parts
        low = v.lower()
        forms = []
        if not binary or len(v) >= MIN_ID_BINARY:
            forms.append((low.encode("utf-8"), _W1))
        forms += [(low.encode("utf-16-le"), _W16LE), (low.encode("utf-16-be"), _W16BE)]
        forms += [(w.encode("utf-16-be").hex().encode(), _WHEX) for w in {v, low, v.upper(), v.title()}]
        for lit, w in forms:
            pat = re.escape(lit)
            if word:                                      # the lookbehind after the literal: the regex keeps its
                pat = pat + b"(?<!" + w + pat + b")(?!" + w + b")"   # fast literal-prefix search (10x)
            alts.append((len(lit), pat))
    if not alts:
        return None
    return re.compile(b"|".join(pat for _, pat in sorted(set(alts), key=lambda a: -a[0])))


@lru_cache(maxsize=None)
def attribution_forms() -> dict:
    """{the owner's name (OWNER) in each form identity_rx() searches, as it appears in ASCII-lowercased data: the
    form}: UTF-8, UTF-16LE / BE, and the hex of UTF-16BE in each case variant (PDF hex strings)."""
    low = OWNER.lower()
    forms = {low.encode("utf-8"): "u8", low.encode("utf-16-le"): "le", low.encode("utf-16-be"): "be"}
    for w in {OWNER, low, OWNER.upper(), OWNER.title()}:
        forms[w.encode("utf-16-be").hex().encode()] = "hex"
    return forms


def _char(data: bytes, i: int, form: str, back: bool) -> str:
    """The character right before i (back) or at i, in the form's encoding: "" at the edge of the data (or a BOM /
    non-hex byte around a PDF hex string), "\\x80" for any non-ASCII or undecodable one."""
    n = _UNIT[form]
    if back and i < n:
        return ""
    b = data[i - n:i] if back else data[i:i + n]
    if len(b) < n:
        return ""
    if form == "u8":
        c = b[0]
    elif form == "le":
        c = b[0] | b[1] << 8
    elif form == "be":
        c = b[0] << 8 | b[1]
    else:
        if not re.fullmatch(rb"[0-9a-f]{4}", b):
            return ""                                     # the "<" / ">" of the hex string
        c = int(b, 16)
        if c == 0xFEFF:
            return ""                                     # the BOM that starts it
    return chr(c) if c < 0x80 else "\x80"


def attribution_word(low: bytes, s: int, e: int) -> bool:
    """low[s:e] (an identity hit in ASCII-lowercased data) is the owner's name as a plain word in one of its forms:
    not inside a path, a host / file name or an e-mail address (the characters around it, in the same form)."""
    form = attribution_forms().get(low[s:e])
    if form is None:
        return False

    def bad(ch, extra):
        return ch != "" and (ch == "\x80" or ch.isalnum() or ch in extra)
    after = _char(low, e, form, False)
    if bad(_char(low, s, form, True), ATTRIB_BAD_BEFORE) or bad(after, ATTRIB_BAD_AFTER):
        return False
    return not (after in ATTRIB_JOIN and bad(_char(low, e + _UNIT[form], form, False), "/\\"))


def identity_hit(low: bytes, rx):
    """The first identity match in low that is not the owner's name as a plain word (None if there is none);
    overlapping matches are tried too (from the start + 1 of an allowed one): nothing hides inside / behind it."""
    pos = 0
    while True:
        m = rx.search(low, pos)
        if m is None or not attribution_word(low, m.start(), m.end()):
            return m
        pos = m.start() + 1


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
        m = identity_hit(low, rx)                         # the owner's name as a plain word passes
        if m:
            yield "identity (user / machine / git name)", m
    for m in LEAK_ALL.finditer(low):
        if low[m.start():m.start() + 1] not in (b":", b"%") or _lone_letter(low, m.start()):
            yield "home path", m
            break
    for m in LEAK_HOME.finditer(data):
        b = _before(data, m.start())
        if not b or not (b.isalnum() or b in (b".", b"_")):    # at the very start of the buffer: a hit too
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
            if b and (b.isalnum() or b in (b".", b"_", b"+", b"-")):   # a local part right before the "@"
                yield "e-mail address", m
                break
    else:
        shown = PDF_SHOWN.sub(lambda q: b"(" + b" " * (len(q.group(0)) - 2) + b")", low) if mode == "pdf" else low
        m = _drive(shown, DRIVE_DEEP)                     # glyph strings ("(E:\025) Tj") blanked, same length
        if m:
            yield "drive path", m


# ------------------------------------------------------------------------------------------------- own 3D models
@lru_cache(maxsize=None)
def own_models() -> dict:
    """{sha256 of the content: {file names}} of the git-TRACKED */models/ files named like an own model (the blobs
    from the index: git ls-files -s, git cat-file); {} without git (then no own model is allowed)."""
    out = defaultdict(set)
    try:
        r = subprocess.run(["git", "-C", str(paths.ROOT), "ls-files", "-s", "-z"], capture_output=True, timeout=120)
        if r.returncode:
            return {}
        blobs = {}
        for rec in r.stdout.decode("utf-8", errors="replace").split("\0"):
            meta, _, path = rec.partition("\t")
            name = path.rsplit("/", 1)[-1]
            if path and TRACKED_MODEL.search(path) and OWN_MODEL_NAME.match(name):
                blobs.setdefault(meta.split()[1], set()).add(name)
        for blob, names in blobs.items():
            c = subprocess.run(["git", "-C", str(paths.ROOT), "cat-file", "blob", blob], capture_output=True, timeout=120)
            if c.returncode == 0:
                out[hashlib.sha256(c.stdout).hexdigest()] |= names
    except (OSError, subprocess.SubprocessError):
        return {}
    return dict(out)


def own_model_ok(name: str, data: bytes) -> bool:
    """An allowed own model: the own-model name pattern, and name + content equal a git-tracked */models/ file."""
    return bool(OWN_MODEL_NAME.match(name)) and name in own_models().get(hashlib.sha256(data).hexdigest(), ())


def step_makers(data: bytes) -> list:
    """The manufacturer names in a STEP's strings (PRODUCT names ...; not in numbers)."""
    return sorted({m.group(0) for s in STEP_STRING.findall(data) for m in MAKER.finditer(s.decode("latin-1"))})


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
    """Folders never entered: the fixed ones + the layout's user / selftest / compare / pcb review."""
    names = set(DENY_DIR_NAMES)
    for p in (paths.user_dir(), paths.selftest_out(), paths.compare_out()):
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
        self.untracked_models = []                   # own-model names left out: content not the git-tracked one

    def skip(self, reason, n, b):
        x = self.skipped[reason]
        x[0] += n
        x[1] += b


def variant_dirs(B: str) -> list:
    """The fab variants' builds: subfolders of the board folder holding <B>.kicad_pcb (draw.py --variant)."""
    bo = paths.board_out(B)
    return [Path(e.path) for e in entries(bo)
            if not is_link(e) and e.is_dir(follow_symlinks=False) and (Path(e.path) / f"{B}.kicad_pcb").is_file()]


def classifier(name: str, is_board: bool, with_zips: bool, own: bool = True):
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
        if own and par.name == MODELS_DIR and par.parent in projects and OWN_MODEL_NAME.match(p.name):
            return "own 3D model" if own_model_ok(p.name, p.read_bytes()) else None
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


def collect(plan: Plan, top: Path, kind, denied: set, own: bool = True):
    for e in entries(top):
        p = Path(e.path)
        if is_link(e):
            plan.links.append(paths.rel(p))
            continue
        if e.is_dir(follow_symlinks=False):
            if dir_denied(e.name, denied) or (e.name == MODELS_DIR and not own):
                n, b = tally_dir(p)
                why = " (--no-own-models)" if e.name == MODELS_DIR else ""
                plan.skip(f"folder {'*-backups' if e.name.endswith('-backups') else e.name}/{why}", n, b)
            else:
                collect(plan, p, kind, denied, own)
            continue
        if not e.is_file(follow_symlinks=False):
            continue
        size = e.stat(follow_symlinks=False).st_size
        m = DENY_FILE.search(e.name)
        k = None if m else kind(p)
        if m:
            plan.skip(f"file *{m.group(0)}*", 1, size)
        elif k:
            plan.files.append((p, p.relative_to(paths.out_root()).as_posix(), k))
        elif p.parent.name == MODELS_DIR:
            if OWN_MODEL_NAME.match(e.name):              # an own-model name whose content is not the tracked one
                plan.skip("3dmodels/: own-model name, content / name not git-tracked", 1, size)
                plan.untracked_models.append(paths.rel(p))
            else:
                plan.skip("3dmodels/: manufacturer / other model", 1, size)
        elif MODEL_FILE.search(e.name):
            plan.skip("3D model / STEP file", 1, size)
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
        if PHOTO_NAME.search(m.group(2)):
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
    """Drop the "Photo ..." / "X-ray ..." layer presets (PHOTO_NAME), blank "last_paths"; unchanged bytes when there
    is nothing to do."""
    d = json.loads(raw.decode("utf-8"))
    dropped = blanked = 0
    b = d.get("board")
    if isinstance(b, dict) and isinstance(b.get("layer_presets"), list):
        keep = [p for p in b["layer_presets"] if not PHOTO_NAME.search(str((p or {}).get("name", "")))]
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


# ------------------------------------------------------------------------------------------------- photos
@lru_cache(maxsize=None)
def tracked_photos():
    """The git-tracked files under photo/ (posix paths relative to the project); None without git."""
    try:
        r = subprocess.run(["git", "-C", str(paths.ROOT), "ls-files", "-z", "--", PHOTO_DIR], capture_output=True,
                           timeout=120)
    except (OSError, subprocess.SubprocessError):
        return None
    if r.returncode:
        return None
    return frozenset(x for x in r.stdout.decode("utf-8", errors="replace").split("\0") if x)


def read_photos_yaml(data: bytes):
    """(its leading comment lines, its entries) of a photos.yaml; ValueError when it is not one (each entry: files =
    plain .avif names, layers one per file, sha256, bytes, size_px; no file listed twice)."""
    text = data.decode("utf-8")
    head = []
    for line in text.splitlines():
        if not line.startswith("#"):
            break
        head.append(line)
    doc = yaml.safe_load(text)
    if not isinstance(doc, dict) or not isinstance(doc.get("photos"), list):
        raise ValueError("no 'photos:' list")
    for k, e in enumerate(doc["photos"], 1):
        files = e.get("files") if isinstance(e, dict) else None
        if not (isinstance(files, list) and files and all(isinstance(f, str) and PHOTO_FILE.match(f) for f in files)):
            raise ValueError(f"entry {k}: 'files' is not a list of plain .avif names")
        if not (isinstance(e.get("layers"), list) and len(e["layers"]) == len(files)):
            raise ValueError(f"entry {k}: 'layers' does not match 'files'")
        if not (isinstance(e.get("sha256"), str) and re.fullmatch(r"[0-9a-f]{64}", e["sha256"])):
            raise ValueError(f"entry {k}: no sha256")
        if type(e.get("bytes")) is not int:
            raise ValueError(f"entry {k}: no bytes")
        sz = e.get("size_px")
        if not (isinstance(sz, list) and len(sz) == 2 and all(type(v) is int for v in sz)):
            raise ValueError(f"entry {k}: no size_px")
    names = [f for e in doc["photos"] for f in e["files"]]
    if len(names) != len(set(names)):
        raise ValueError("a file listed twice")
    return head, doc["photos"]


def plan_photos(boards: list, notes: list):
    """([(board, source entry, source file, [file names to write])], {board: photos.yaml comment lines}) for every
    git-tracked photo/<board>/*.avif listed in the board's git-tracked photos.yaml. Each such file's sha256 / size is
    verified against its entry first: a mismatch stops the export. Tracked but not listed / listed but not tracked:
    left out (notes)."""
    tracked = tracked_photos()
    if tracked is None:
        fa.die(f"git ls-files failed: the photos' sources (git-tracked {PHOTO_DIR}/<board>/) are unknown; run inside "
               f"the project's git work tree or pass --no-photos")
    jobs, heads = [], {}
    for B in boards:
        top = f"{PHOTO_DIR}/{B}/"
        mine = sorted(t for t in tracked if t.startswith(top))
        if top + PHOTO_YAML not in tracked:
            notes.append(f"{B}: no photos ({top}{PHOTO_YAML} not git-tracked" +
                         (f"; {len(mine)} tracked file(s) there left out)" if mine else ")"))
            continue
        for f in [PHOTO_YAML] + sorted({f for t in mine for f in [t[len(top):]] if "/" not in f}):
            ln = link_on_the_way(PHOTO_SRC / B / f, paths.ROOT)
            if ln:
                fa.die(f"{paths.rel(ln)} is a link / junction / reparse point: not followed, export stopped")
        try:
            heads[B], entries = read_photos_yaml((PHOTO_SRC / B / PHOTO_YAML).read_bytes())
        except (OSError, ValueError, yaml.YAMLError) as ex:
            fa.die(f"{top}{PHOTO_YAML}: {ex}: export stopped")
        listed = set()
        for e in entries:
            listed.update(e["files"])
            have = [f for f in e["files"] if top + f in tracked]
            notes.extend(f"{top}{f}: listed in {PHOTO_YAML} but not git-tracked: left out"
                         for f in e["files"] if f not in have)
            for f in have:
                data = (PHOTO_SRC / B / f).read_bytes()
                h = hashlib.sha256(data).hexdigest()
                if h != e["sha256"] or len(data) != e["bytes"]:
                    fa.die(f"{top}{f}: sha256 {h[:16]}... / {len(data)} bytes, but its {PHOTO_YAML} entry says "
                           f"{e['sha256'][:16]}... / {e['bytes']} bytes: export stopped (a photo and its photos.yaml "
                           f"must match: tools/publish_photos.py writes both)")
            if have:
                jobs.append((B, e, PHOTO_SRC / B / have[0], have))
        notes.extend(f"{t}: git-tracked but not listed in its {PHOTO_YAML}: left out"
                     for t in mine if t[len(top):] != PHOTO_YAML and t[len(top):] not in listed)
    return jobs, heads


def encode_photo(src: Path, entry: dict, quality: int) -> bytes:
    """One release copy: the source photo decoded and saved again as AVIF (quality, PHOTO_SPEED): the whole image
    (caption strip included) with its EXIF (ICC / XMP too if any). The bytes decoded are verified again."""
    data = src.read_bytes()
    if hashlib.sha256(data).hexdigest() != entry["sha256"]:
        raise ValueError("it changed during the export (sha256)")
    with Image.open(io.BytesIO(data), formats=["AVIF"]) as im:
        if getattr(im, "n_frames", 1) != 1:
            raise ValueError(f"{im.n_frames} frames")
        im.load()
        if list(im.size) != list(entry["size_px"]):
            raise ValueError(f"{im.size[0]} x {im.size[1]} px, its {PHOTO_YAML} entry says {entry['size_px']}")
        meta = {k: im.info[k] for k in ("exif", "icc_profile", "xmp") if im.info.get(k)}
        out = io.BytesIO()
        im.save(out, "AVIF", quality=quality, speed=PHOTO_SPEED, **meta)
    return out.getvalue()


def start_photos(jobs: list, quality: int, pool: ThreadPoolExecutor) -> list:
    """The encodes, submitted to pool (one per distinct source content) -> a future per job."""
    by_sha = {}
    for _, e, src, _ in jobs:
        if e["sha256"] not in by_sha:
            by_sha[e["sha256"]] = pool.submit(encode_photo, src, e, quality)
    return [by_sha[e["sha256"]] for _, e, _, _ in jobs]


def write_photos(jobs: list, futures: list, heads: dict, dest: Path, quality: int):
    """The encoded copies under each name of their entry + each board's rewritten photos.yaml (quality, bytes,
    sha256 of the copy; everything else as in the source) in dest/photo/<board>/ -> ([(rel, kind, bytes)],
    {rel: sha256 of what was written})."""
    written, produced, entries = [], {}, defaultdict(list)
    for (B, e, src, names), fut in zip(jobs, futures):
        try:
            data = fut.result()
        except Exception as ex:                           # noqa: BLE001 (any encode failure stops the export)
            fa.die(f"{paths.rel(src)}: the release copy failed ({type(ex).__name__}: {ex}): export stopped")
        h = hashlib.sha256(data).hexdigest()
        d = dest / PHOTO_DIR / B
        d.mkdir(parents=True, exist_ok=True)
        for f in names:
            (d / f).write_bytes(data)
            produced[f"{PHOTO_DIR}/{B}/{f}"] = h
            written.append((f"{PHOTO_DIR}/{B}/{f}", f"photo (AVIF q{quality})", len(data)))
        keep = [i for i, f in enumerate(e["files"]) if f in names]
        ne = dict(e, files=[e["files"][i] for i in keep], layers=[e["layers"][i] for i in keep])
        ne.update(quality=quality, bytes=len(data), sha256=h)
        entries[B].append(ne)
    for B, es in entries.items():
        head = heads[B] + [f"# release copy (tools/publish_export.py): AVIF quality {quality}, speed {PHOTO_SPEED}, "
                           f"re-encoded from the repo's photo/{B}/ (the whole image, caption strip and EXIF included); "
                           f"quality / bytes / sha256 are this copy's."]
        raw = ("\n".join(head) + "\n" + yaml.safe_dump({"photos": es}, sort_keys=False, width=120)).encode("utf-8")
        raw = raw.replace(b"\r\n", b"\n")
        rel = f"{PHOTO_DIR}/{B}/{PHOTO_YAML}"
        (dest / rel).write_bytes(raw)
        produced[rel] = hashlib.sha256(raw).hexdigest()
        written.append((rel, "photos.yaml", len(raw)))
    return written, produced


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
        if (bdir / MODELS_DIR).is_dir():                  # the exported own models (checked: tracked content)
            (td / MODELS_DIR).mkdir()
            for e in entries(bdir / MODELS_DIR):
                if not is_link(e) and e.is_file(follow_symlinks=False) and own_model_ok(e.name, Path(e.path).read_bytes()):
                    shutil.copyfile(e.path, td / MODELS_DIR / e.name)
        st = td / f"{B}.step"
        r = subprocess.run([str(KCLI), "pcb", "export", "step", "-o", str(st), "--drill-origin", "--subst-models",
                            "-f", str(td / f"{B}.kicad_pcb")], capture_output=True, text=True, errors="replace")
        if r.returncode or not st.is_file():
            problems.append(f"{B}: kicad-cli STEP export failed (exit {r.returncode}): {(r.stdout + r.stderr)[-400:]}")
            return None
        data = st.read_bytes()
        txt = data.decode("latin-1")
        makers = step_makers(data)
        if makers:
            problems.append(f"{B}: the STEP still names manufacturer models: {makers}")
            return None
        for what, m in leak_hits(data, "text"):
            problems.append(f"{B}: the STEP holds a {what} near {txt[max(0, m.start() - 20):m.end() + 20]!r}")
            return None
        missing = len(re.findall(r"(?i)(could not|cannot|failed to|unable to)[^\n]*(model|3d|file)", r.stdout + r.stderr))
        products = sorted(set(re.findall(r"PRODUCT\('([^']*)'", txt)))
        own_in = sorted({x for x in products if OWN_MODEL_NAME.match(x + ".step")})
        out = bdir / f"{B}.step"
        shutil.copyfile(st, out)
    print(f"  {B}: STEP {mb(out.stat().st_size)} MB, {len(products)} product names (own models: {own_in or 'none'}), "
          f"{missing} model warnings from kicad-cli (missing models left out), {time.time() - t0:.0f} s")
    return out.relative_to(dest).as_posix()


# ------------------------------------------------------------------------------------------------- checks
def image_magic(b: bytes):
    """The image format whose file signature b starts with (None if none)."""
    if b[:3] == b"\xff\xd8\xff":
        return "JPEG"
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return "PNG"
    if b[:6] in (b"GIF87a", b"GIF89a"):
        return "GIF"
    if b[:4] in (b"II*\x00", b"MM\x00*"):
        return "TIFF"
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        return "WEBP"
    if b[4:8] == b"ftyp":
        return "HEIC / HEIF / AVIF / MP4 (ftyp " + b[8:12].decode("latin-1") + ")"
    if b[:2] == b"BM" and len(b) >= 10 and b[6:10] == b"\x00\x00\x00\x00":      # BMP: "BM", size, 4 reserved zeros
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


def b64_image(data: bytes):
    """(format, match) of the first base64 run (16+ characters) whose start decodes to an image signature."""
    for m in B64_RUN.finditer(data):
        try:
            head = base64.b64decode(m.group(0)[:16])
        except (binascii.Error, ValueError):
            continue
        k = image_magic(head)
        if k:
            return k, m
    return None


def pdf_names(v) -> list:
    """A PDF /Filter value (a name or an array of names) as a list of strings."""
    if v is None:
        return []
    v = v.get_object() if hasattr(v, "get_object") else v
    return [str(x) for x in v] if isinstance(v, (list, pypdf.generic.ArrayObject)) else [str(v)]


def pdf_object_number(data: bytes, pos: int):
    """The number of the object whose "N G obj" header comes last before pos (its stream keyword); None if none."""
    k = data.rfind(b"obj", max(0, pos - 8192), pos)
    if k >= 0:
        m = re.search(rb"(\d+)\s+\d+\s+$", data[max(0, k - 32):k])
        if m:
            return int(m.group(1))
    hdr = None
    for hdr in PDF_OBJ.finditer(data, max(0, pos - 8192), pos):
        pass
    return int(hdr.group(1)) if hdr else None


def scan_pdf(label: str, data: bytes, problems: list, depth: int) -> bytes:
    """A PDF's streams (raw pass: every stream ... endstream, inflated tolerantly), then pypdf: every stream object
    with other filters / predictors decoded, image objects, the document info, each page's text and images.
    Returns the PDF bytes outside the streams (scanned by the caller)."""
    S = PDF_STATS
    S["PDF files"] += 1
    rest, last, covered = [], 0, set()                    # covered: objects whose stream the raw pass inflated fully
    for i, sm in enumerate(PDF_STREAM.finditer(data)):
        rest.append(data[last:sm.start(1)])
        last = sm.end(1)
        body = sm.group(1)
        S["streams found (raw pass)"] += 1
        o = zlib.decompressobj()
        try:
            out = o.decompress(body)
            if o.eof:
                S["  inflated completely"] += 1
                num = pdf_object_number(data, sm.start())
                if num is not None:
                    covered.add(num)
                if o.unused_data.strip():                 # a capture running past its stream (no EOL before
                    scan_bytes(f"{label} [stream {i}, after its end]", o.unused_data, ".pdfstream", problems,
                               depth + 1)                 # endstream): the bytes after it, raw
            else:                                         # short capture / truncated: pypdf decodes it again by /Length
                S["  inflated, partial output kept (decoded again by pypdf)"] += 1
            body = out
        except zlib.error:
            S["  not deflate data (stored, or another filter: pypdf decodes those)"] += 1
        scan_bytes(f"{label} [stream {i}]", body, ".pdfstream", problems, depth + 1)
    rest.append(data[last:])
    if PDF_IMAGE.search(data):
        problems.append(f"{label}: an image object / image filter in the PDF (raw bytes)")
    allowed = PDF_IMAGE_ALLOW.get(label, 0)
    try:
        r = pypdf.PdfReader(io.BytesIO(data), strict=False)
        pages = list(r.pages)
    except Exception as ex:                               # noqa: BLE001 (any parser failure: not fully checked)
        problems.append(f"{label}: pypdf cannot read the PDF ({type(ex).__name__}: {ex}): not fully checked")
        return b"".join(rest)
    images = page_images = 0
    for gen, objs in r.xref.items():
        for num in objs:
            try:
                ob = r.get_object(pypdf.generic.IndirectObject(num, gen, r))
            except Exception as ex:                       # noqa: BLE001
                problems.append(f"{label}: object {num} {gen} not readable ({type(ex).__name__}): not checked")
                continue
            if not isinstance(ob, pypdf.generic.StreamObject):
                continue
            S["stream objects (pypdf)"] += 1
            filters = pdf_names(ob.get("/Filter"))
            if str(ob.get("/Subtype")) == "/Image" or set(filters) & PDF_IMAGE_FILTERS:
                images += 1
            plain = filters in ([], ["/FlateDecode"]) and "/DecodeParms" not in ob and "/DP" not in ob
            if plain and num in covered:
                continue                                  # the raw pass inflated it completely
            try:
                dec = ob.get_data()
            except Exception as ex:                       # noqa: BLE001
                problems.append(f"{label}: stream object {num} ({filters}) not decodable ({type(ex).__name__}): "
                                f"not scanned")
                continue
            S["  decoded by pypdf (" + ("not inflated fully by the raw pass" if plain else "other filters / predictors")
              + ")"] += 1
            scan_bytes(f"{label} [object {num}]", dec, ".pdfstream", problems, depth + 1)
    info = r.metadata or {}
    for k, v in info.items():
        scan_text(f"{label} [info {k}]", str(v), problems)
    for n, pg in enumerate(pages):
        S["pages"] += 1
        try:
            page_images += len(pg.images)
        except Exception as ex:                           # noqa: BLE001
            problems.append(f"{label}: page {n + 1}: images not listable ({type(ex).__name__}): not checked")
        try:
            tx = pg.extract_text() or ""
        except Exception as ex:                           # noqa: BLE001
            problems.append(f"{label}: page {n + 1}: text not extractable ({type(ex).__name__}): not checked")
            continue
        S["page text characters"] += len(tx)
        scan_text(f"{label} [page {n + 1} text]", tx, problems)
    S["image objects"] += images
    S["page images (incl. inline)"] += page_images
    if max(images, page_images) > allowed:
        problems.append(f"{label}: image(s) in the PDF: {images} image object(s), {page_images} page image(s) "
                        f"(inline ones included; allowed: {allowed})")
    return b"".join(rest)


def scan_text(label: str, text: str, problems: list):
    """Personal data in a decoded text (PDF page text, document info)."""
    data = text.encode("utf-8")
    for what, m in leak_hits(data, "text"):
        s = data[max(0, m.start() - 25):m.end() + 25].decode("utf-8", errors="replace")
        problems.append(f"{label}: {what} near {s!r}")


def scan_bytes(label: str, data: bytes, suffix: str, problems: list, depth: int = 0):
    """Every content rule on one buffer (a file, a zip member, a PDF stream, the PDF outside its streams)."""
    m = image_magic(data)
    if m:
        problems.append(f"{label}: {m} image data (signature at the start)")
    for rx in (IMG_SIG, DATA_URL):
        m = rx.search(data)
        if m:
            problems.append(f"{label}: image signature / data URL {m.group(0)[:12]!r} at byte {m.start()}")
    if suffix == ".pdf" and depth < 2:
        data = scan_pdf(label, data, problems, depth)     # the PDF's own bytes (objects, Info) without the streams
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
    if mode == "binary":
        m = IMG_SIG_BINARY.search(data)
        if m:
            problems.append(f"{label}: image signature {m.group(0)!r} at byte {m.start()} (binary data)")
    elif mode == "text":
        m = B64_IMG.search(data)
        if m:
            problems.append(f"{label}: base64 image / embedded data start {m.group(0)!r} at byte {m.start()}")
        hit = b64_image(data)
        if hit:
            problems.append(f"{label}: a base64 run decoding to {hit[0]} at byte {hit[1].start()}")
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
        hits = step_makers(data)
        if hits:
            problems.append(f"{label}: a STEP naming manufacturer models {hits}")


# ------------------------------------------------------------------------------------------------- photo checks
AVIF_META = {"hdlr", "pitm", "iloc", "iinf", "iref", "iprp", "dinf"}       # the boxes allowed in an AVIF's meta
AVIF_PROPS = {"ispe", "pixi", "av1C", "colr", "pasp", "clap", "irot", "imir", "clli", "mdcv", "auxC", "a1op", "a1lx",
              "lsel"}                                                       # item properties (no data of their own)


def _boxes(b: bytes, s: int, e: int) -> list:
    """[(type, start, payload start, end)] of the ISO-BMFF boxes filling b[s:e] (ValueError when they do not)."""
    out, i = [], s
    while i < e:
        if e - i < 8:
            raise ValueError(f"{e - i} stray byte(s) after the boxes")
        size, typ = struct.unpack(">I4s", b[i:i + 8])
        h = 8
        if size == 1:
            size, h = struct.unpack(">Q", b[i + 8:i + 16])[0], 16
        elif size == 0:
            size = e - i
        if size < h or i + size > e:
            raise ValueError(f"box {typ.decode('latin-1')!r} of {size} bytes does not fit")
        out.append((typ.decode("latin-1"), i, i + h, i + size))
        i += size
    return out


def _uint(b: bytes, p: int, n: int) -> int:
    if p + n > len(b):
        raise ValueError("truncated")
    return int.from_bytes(b[p:p + n], "big")


def iloc_extents(b: bytes, s: int, e: int) -> list:
    """[(file offset, length)] of every item extent in the iloc box payload b[s:e]; ValueError for data stored any
    other way than at file offsets (construction method 1 / 2, an external data reference)."""
    v, p = b[s], s + 4
    off_n, len_n, base_n = b[p] >> 4, b[p] & 15, b[p + 1] >> 4
    idx_n = b[p + 1] & 15 if v in (1, 2) else 0
    if {off_n, len_n, base_n, idx_n} - {0, 4, 8}:
        raise ValueError("iloc field sizes")
    id_n = 2 if v < 2 else 4
    count, p = _uint(b, p + 2, id_n), p + 2 + id_n
    out = []
    for _ in range(count):
        p += id_n                                         # item_ID
        if v in (1, 2):
            if _uint(b, p, 2) & 15:
                raise ValueError("an item stored by construction method 1 / 2 (idat / item offsets)")
            p += 2
        if _uint(b, p, 2):
            raise ValueError("an item in another file (data reference)")
        base = _uint(b, p + 2, base_n)
        n_ext, p = _uint(b, p + 2 + base_n, 2), p + 4 + base_n
        for _ in range(n_ext):
            p += idx_n
            out.append((base + _uint(b, p, off_n), _uint(b, p + off_n, len_n)))
            p += off_n + len_n
    if p > e:
        raise ValueError("iloc truncated")
    return out


def avif_container(data: bytes):
    """(problems, item names) of an AVIF file's container: ftyp (major brand avif), one meta, one mdat, nothing else
    at the top; meta: the usual boxes only, item properties without data; items: one av01 image + Exif / XMP (mime
    application/rdf+xml); the items' extents cover mdat's payload exactly (no unreferenced / hidden bytes)."""
    out, names = [], []
    try:
        top = _boxes(data, 0, len(data))
        kinds = [t for t, *_ in top]
        if kinds[:1] != ["ftyp"] or data[top[0][2]:top[0][2] + 4] != b"avif":
            out.append("not an AVIF (its first box is not ftyp with the major brand avif)")
        if sorted(kinds) != ["ftyp", "mdat", "meta"]:
            return out + [f"top-level boxes {kinds} (allowed: ftyp, meta, mdat, once each)"], names
        meta = next(x for x in top if x[0] == "meta")
        mdat = next(x for x in top if x[0] == "mdat")
        kids = {}
        for t, _, ps, en in _boxes(data, meta[2] + 4, meta[3]):     # meta is a full box (version + flags)
            if t not in AVIF_META or t in kids:
                out.append(f"a box {t!r} in meta (allowed: {', '.join(sorted(AVIF_META))}, once each)")
            kids[t] = (ps, en)
        if "iprp" in kids:
            for t, _, ps, en in _boxes(data, *kids["iprp"]):
                if t == "ipco":
                    bad = sorted({p for p, *_ in _boxes(data, ps, en)} - AVIF_PROPS)
                    if bad:
                        out.append(f"item properties {bad} (allowed: {', '.join(sorted(AVIF_PROPS))})")
                elif t != "ipma":
                    out.append(f"a box {t!r} in iprp")
        ps, en = kids["iinf"]
        w = 2 if data[ps] == 0 else 4
        n_items, items = _uint(data, ps + 4, w), []
        for t, _, q, e0 in _boxes(data, ps + 4 + w, en):
            if t != "infe" or data[q] < 2:
                raise ValueError(f"item info {t!r} version {data[q]}")
            q += 4 + (2 if data[q] == 2 else 4) + 2         # version / flags, item_ID, protection index
            typ = data[q:q + 4].decode("latin-1")
            z = data.index(b"\0", q + 4, e0)
            names.append(data[q + 4:z])
            items.append((typ, data[z + 1:data.index(b"\0", z + 1, e0)] if typ == "mime" else b""))
        if len(items) != n_items:
            raise ValueError(f"iinf: {len(items)} items, {n_items} announced")
        n = Counter(t for t, _ in items)
        if n["av01"] != 1 or set(n) - AVIF_ITEMS:
            out.append(f"items {dict(n)} (allowed: one av01 image, Exif, XMP)")
        out += [f"a mime item of type {c.decode('latin-1')!r} (only XMP: {XMP_MIME.decode()})"
                for t, c in items if t == "mime" and c != XMP_MIME]
        pos = mdat[2]
        for o, ln in sorted(iloc_extents(data, *kids["iloc"])):
            if o != pos or ln <= 0:
                out.append(f"the items' extents do not cover mdat exactly (an extent at byte {o}, {ln} bytes; expected "
                           f"one at {pos}): unreferenced or overlapping data")
                break
            pos = o + ln
        else:
            if pos != mdat[3]:
                out.append(f"{mdat[3] - pos} byte(s) at the end of mdat belong to no item (hidden data)")
    except (ValueError, KeyError, IndexError, StopIteration, struct.error) as ex:
        out.append(f"AVIF container not readable ({type(ex).__name__}: {ex})")
    return out, names


def exif_fields(raw: bytes):
    """(problems, [(field, value)], its TIFF data after the 8-byte header) of an EXIF block: IFD0 only, holding only
    the EXIF_TAGS as ASCII text; a next IFD (a thumbnail) or any other tag (GPS / camera sub-IFDs ...) is a problem."""
    t = raw[6:] if raw[:6] == b"Exif\x00\x00" else raw
    out, fields = [], []
    try:
        bo = {b"MM\x00*": ">", b"II*\x00": "<"}[t[:4]]
        off = struct.unpack(bo + "I", t[4:8])[0]
        n = struct.unpack(bo + "H", t[off:off + 2])[0]
        for k in range(n):
            q = off + 2 + 12 * k
            tag, typ, cnt = struct.unpack(bo + "HHI", t[q:q + 8])
            if tag not in EXIF_TAGS:
                out.append(f"EXIF tag 0x{tag:04X} (allowed: {', '.join(EXIF_TAGS.values())})")
            elif typ != 2:
                out.append(f"EXIF {EXIF_TAGS[tag]} is not text (type {typ})")
            else:
                vo = q + 8 if cnt <= 4 else struct.unpack(bo + "I", t[q + 8:q + 12])[0]
                if vo + cnt > len(t):
                    raise ValueError(f"{EXIF_TAGS[tag]} points past the end")
                fields.append((EXIF_TAGS[tag], t[vo:vo + cnt].rstrip(b"\x00")))
        if struct.unpack(bo + "I", t[off + 2 + 12 * n:off + 6 + 12 * n])[0]:
            out.append("EXIF has a second IFD (a thumbnail image)")
    except (KeyError, ValueError, struct.error) as ex:
        return [f"EXIF not readable ({type(ex).__name__}: {ex})"], [], t
    return out, fields, t[8:]


@lru_cache(maxsize=None)
def source_photos(B: str) -> dict:
    """{file name: entry} of the git-tracked source photo/<B>/photos.yaml, its git-tracked files only ({} when there
    is none or it does not read)."""
    tracked, top = tracked_photos() or frozenset(), f"{PHOTO_DIR}/{B}/"
    if top + PHOTO_YAML not in tracked:
        return {}
    try:
        _, entries = read_photos_yaml((PHOTO_SRC / B / PHOTO_YAML).read_bytes())
    except (OSError, ValueError, yaml.YAMLError):
        return {}
    return {f: e for e in entries for f in e["files"] if top + f in tracked}


def dest_photo_index(dest: Path, B: str):
    """({file name: entry}, problems) of <dest>/photo/<B>/photos.yaml."""
    p, rel = dest / PHOTO_DIR / B / PHOTO_YAML, f"{PHOTO_DIR}/{B}/{PHOTO_YAML}"
    if not p.is_file():
        return {}, [f"{rel}: missing (the photos in {PHOTO_DIR}/{B}/ are listed nowhere)"]
    try:
        _, entries = read_photos_yaml(p.read_bytes())
    except (ValueError, yaml.YAMLError) as ex:
        return {}, [f"{rel}: not a photos.yaml ({ex})"]
    idx = {f: e for e in entries for f in e["files"]}
    return idx, [f"{rel}: lists {f}, which is missing" for f in idx if not (p.parent / f).is_file()]


def _decoded(data: bytes):
    """(size, frames, info, the RGB image at 1/PHOTO_REDUCE size) of an AVIF (any decoder error raises)."""
    with Image.open(io.BytesIO(data), formats=["AVIF"]) as im:
        frames = getattr(im, "n_frames", 1)
        im.load()
        return im.size, frames, dict(im.info), im.convert("RGB").reduce(PHOTO_REDUCE)


def check_photo(items: list, data: bytes) -> list:
    """Every rule on one release photo's content (items: [(rel, board, name, its dest entry)] holding it): the
    container, EXIF / XMP / ICC, leaks, image signatures, size, and the pixels against its git-tracked source."""
    rels = [r for r, *_ in items]
    label = rels[0] + (f" (= {', '.join(r.rsplit('/', 1)[-1] for r in rels[1:])})" if len(rels) > 1 else "")
    out = []
    bad, names = avif_container(data)
    out += [f"{label}: {q}" for q in bad]
    for n in names:
        scan_text(f"{label} [item name]", n.decode("utf-8", errors="replace"), out)
    for what, m in leak_hits(data, "binary"):
        out.append(f"{label}: {what} near {data[max(0, m.start() - 25):m.end() + 25].decode('latin-1')!r}")
    first = struct.unpack(">I", data[:4])[0] if data[4:8] == b"ftyp" else 0    # its ftyp: the one allowed signature
    for rx in (IMG_SIG, DATA_URL):
        m = rx.search(data, first)
        if m:
            out.append(f"{label}: image signature / data URL {m.group(0)[:12]!r} at byte {m.start()} (an image in it)")
    try:
        size, frames, info, small = _decoded(data)
    except Exception as ex:                               # noqa: BLE001 (any decoder failure: not a usable photo)
        return out + [f"{label}: not a readable AVIF ({type(ex).__name__}: {ex})"]
    if frames != 1:
        out.append(f"{label}: {frames} frames (a photo has one)")
    if info.get("exif"):
        bad, fields, tiff = exif_fields(info["exif"])
        out += [f"{label}: {q}" for q in bad]
        for f, v in fields:
            scan_text(f"{label} [EXIF {f}]", v.decode("utf-8", errors="replace"), out)
        scan_bytes(f"{label} [EXIF]", tiff, ".exif", out)
    for k in ("xmp", "icc_profile"):                      # XMP: text (XML); ICC: by content (binary)
        v = info.get(k)
        if v:
            v = v.encode("utf-8") if isinstance(v, str) else bytes(v)
            if k == "xmp":
                scan_text(f"{label} [XMP]", v.decode("utf-8", errors="replace"), out)
            scan_bytes(f"{label} [{k}]", v, "." + k, out)
    sources = {}                                          # source sha256 -> (B, file name)
    for rel, B, name, e in items:
        if list(size) != list(e["size_px"]):
            out.append(f"{rel}: {size[0]} x {size[1]} px, its {PHOTO_YAML} entry says {e['size_px']}")
        se = source_photos(B).get(name)
        if se is None:
            out.append(f"{rel}: no git-tracked source {PHOTO_DIR}/{B}/{name} listed in that board's {PHOTO_YAML}: not "
                       f"a copy this tool makes")
            continue
        diff = sorted(k for k in set(se) | set(e) if k not in PHOTO_CHANGED + ("files", "layers") and se.get(k) != e.get(k))
        if diff or not set(e["files"]) <= set(se["files"]) or not set(e["layers"]) <= set(se["layers"]):
            out.append(f"{rel}: its {PHOTO_YAML} entry differs from the source's ({', '.join(diff) or 'files / layers'})")
        sources.setdefault(se["sha256"], (B, name))
    for sha, (B, name) in sources.items():
        src = PHOTO_SRC / B / name
        try:
            sdata = src.read_bytes()
            if hashlib.sha256(sdata).hexdigest() != sha:
                out.append(f"{label}: its source {paths.rel(src)} does not match its {PHOTO_YAML} (changed since: export "
                           f"again)")
                continue
            ssize, _, _, ssmall = _decoded(sdata)
        except Exception as ex:                           # noqa: BLE001
            out.append(f"{label}: its source {paths.rel(src)} not readable ({type(ex).__name__}: {ex})")
            continue
        if ssize != size:
            out.append(f"{label}: {size[0]} x {size[1]} px, its source {paths.rel(src)} {ssize[0]} x {ssize[1]} px")
            continue
        d = max(ImageStat.Stat(ImageChops.difference(small, ssmall)).mean)
        if d > PHOTO_MAX_DIFF:
            out.append(f"{label}: its pixels differ from its source {paths.rel(src)} (mean {d:.1f} per channel at "
                       f"1/{PHOTO_REDUCE} size; a re-encode stays under {PHOTO_MAX_DIFF:g}): not a copy of that photo")
    return out


def check_photos(dest: Path, avifs: list, boards: set, produced) -> list:
    """The release photos (avifs: [(path, rel)] of every photo/<board>/<name>.avif in dest; boards: every
    photo/<board>/ in dest): each listed in its photos.yaml with its sha256 / size (produced: the staging check's
    {rel: sha256} this run wrote, None for --check-only: the manifest is checked instead), then check_photo() on each
    distinct content, in parallel."""
    problems, index, groups, content = [], {}, defaultdict(list), {}
    for B in sorted(boards):
        index[B], probs = dest_photo_index(dest, B)
        problems += probs
        source_photos(B)                                  # fill the caches before the threads
    tracked_photos()
    for p, rel in avifs:
        _, B, name = rel.split("/")
        data = p.read_bytes()
        h = hashlib.sha256(data).hexdigest()
        e = index[B].get(name)
        if e is None:
            problems.append(f"{rel}: an AVIF not listed in {PHOTO_DIR}/{B}/{PHOTO_YAML}: not a release photo")
        elif e["sha256"] != h or e["bytes"] != len(data):
            problems.append(f"{rel}: its sha256 / size differs from its {PHOTO_YAML} entry")
        elif produced is not None and produced.get(rel) != h:
            problems.append(f"{rel}: not a file this export run wrote (sha256)")
        else:
            groups[h].append((rel, B, name, e))
            content[h] = data
    with ThreadPoolExecutor(PHOTO_CHECK_WORKERS) as ex:
        for probs in ex.map(lambda h: check_photo(groups[h], content[h]), list(groups)):
            problems += probs
    return problems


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


def check(dest: Path, finished: bool, produced: dict | None = None) -> list:
    """The final checks over dest -> the problems (empty = publishable). finished: a finished export is checked
    (--check-only: EXPORT_FAILED.txt is a problem, MANIFEST.sha256 must be there and match); else the staging folder
    of a running export (its marker and the missing manifest are expected). produced: {rel: sha256} of the photo
    files this run wrote (the staging check: any other photo file fails; None: not checked, the manifest is)."""
    problems, files, avifs, photo_boards = [], [], [], set()
    if not dest.is_dir():
        fa.die(f"{dest}: no such folder")
    if path_is_link(dest):
        problems.append(f"{dest.name}: the folder itself is a link / junction / reparse point")
    PDF_STATS.clear()
    walk_dest(dest, dest, problems, files, deny_dir_names())
    for p, rel, size in files:
        name, suf = p.name, p.suffix.lower()
        if rel == FAILED:
            if finished:
                problems.append(f"{rel}: this export did not finish or failed")
            continue
        if rel == MARKER:
            scan_bytes(rel, p.read_bytes(), ".txt", problems)
            continue
        if size > MAX_FILE:
            problems.append(f"{rel}: {mb(size)} MB (over {mb(MAX_FILE)} MB)")
        if len(rel) > MAX_REL:
            problems.append(f"{rel}: relative path of {len(rel)} characters (over {MAX_REL})")
        if DENY_FILE.search(name):
            problems.append(f"{rel}: a never-published file kind")
        if MODEL_FILE.search(name) and suf != ".step":
            problems.append(f"{rel}: a 3D model file")
        parts = rel.split("/")
        if MODELS_DIR in parts[:-1]:
            if parts[-2] != MODELS_DIR:
                problems.append(f"{rel}: a folder inside {MODELS_DIR}/")
            elif not own_model_ok(name, p.read_bytes()):
                problems.append(f"{rel}: not an allowed own model (needs an own-model name (OWN_MODEL_NAME) and the "
                                f"content of the git-tracked .../models/ file of that name)")
        if parts[0] == PHOTO_DIR:                         # the release photos: photo/<board>/<name>.avif + photos.yaml
            if len(parts) != 3 or not (name == PHOTO_YAML or PHOTO_FILE.match(name)):
                problems.append(f"{rel}: not a release photo file (only {PHOTO_DIR}/<board>/<name>.avif and "
                                f"{PHOTO_DIR}/<board>/{PHOTO_YAML})")
            else:
                photo_boards.add(parts[1])
                if name != PHOTO_YAML:
                    avifs.append((p, rel))
                    continue                              # check_photos(): an image, checked as a release photo
                if produced is not None and produced.get(rel) != sha256(p):
                    problems.append(f"{rel}: not the {PHOTO_YAML} this export run wrote (sha256)")
        elif suf == ".avif":
            problems.append(f"{rel}: an AVIF outside {PHOTO_DIR}/<board>/ (the release photos' only place)")
        elif rel != MANIFEST and suf not in DEST_SUFFIXES and name not in LIB_TABLES:
            problems.append(f"{rel}: not an exportable kind")
        scan_bytes(rel, p.read_bytes(), suf, problems)
    if avifs or photo_boards:
        t0 = time.time()
        problems += check_photos(dest, avifs, photo_boards, produced)
        print(f"  photo checks: {len(avifs)} AVIF(s) in {len(photo_boards)} board folder(s), decoded and compared "
              f"with their sources ({time.time() - t0:.0f} s)")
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
            have = {rel: p for p, rel, _ in files if rel not in CONTROL}
            for r in sorted(set(listed) - set(have)):
                problems.append(f"{MANIFEST}: lists {r}, which is missing")
            for r in sorted(set(have) - set(listed)):
                problems.append(f"{r}: not in {MANIFEST}")
            for r in sorted(set(have) & set(listed)):
                if sha256(have[r]) != listed[r]:
                    problems.append(f"{r}: its sha256 differs from {MANIFEST}")
    if PDF_STATS:
        print("  PDF scan: " + "; ".join(f"{k.strip()} {v}" for k, v in PDF_STATS.items()))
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
    lines = [f"{sha256(p)}  {rel}" for p, rel, _ in sorted(files, key=lambda f: f[1]) if rel not in CONTROL]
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
    if any(q.name.lower() == ".git" for q in (dest, *dest.parents)):
        fa.die(f"--dest {dest}: inside a .git folder")


def write_marker(d: Path):
    stamp = datetime.datetime.now().isoformat(timespec="seconds")
    (d / MARKER).write_bytes(f"made by tools/publish_export.py\ncreated {stamp}\n".encode("utf-8"))


def not_removable(d: Path):
    """Why the folder d must not be deleted by this tool (None: this tool made it and it holds nothing else): it
    needs this tool's mark, no .git and no README anywhere, no link inside, and every file listed in its
    MANIFEST.sha256 (a staging folder without a manifest: its EXPORT_FAILED.txt instead)."""
    if not (d / MARKER).is_file():
        return f"no {MARKER}: not made by this tool"
    problems, files = [], []
    walk_dest(d, d, problems, files, set())
    if any("link" in q for q in problems):
        return "it holds a link / junction"
    names = [rel for _, rel, _ in files]
    dirs = {part for rel in names for part in rel.split("/")[:-1]}
    if ".git" in dirs or any(rel.split("/")[-1] == ".git" for rel in names):
        return "it holds .git"
    readme = [rel for rel in names if rel.split("/")[-1].lower().startswith("readme")]
    if readme:
        return f"it holds {readme[0]}"
    if (d / MANIFEST).is_file():
        listed = {line.partition("  ")[2] for line in (d / MANIFEST).read_text(encoding="utf-8").splitlines() if line}
        foreign = [rel for rel in names if rel not in CONTROL and rel not in listed]
        if foreign:
            return f"{len(foreign)} file(s) not in its {MANIFEST}, e.g. {foreign[0]}"
    elif not (d / FAILED).is_file():
        return f"neither {MANIFEST} nor {FAILED}"
    return None


def tracked_files(d: Path) -> list:
    """The files git tracks under d, in whatever work tree d lies in ([] when none, or no git / no work tree)."""
    anc = d
    while not anc.exists() and anc != anc.parent:
        anc = anc.parent
    try:
        r = subprocess.run(["git", "-C", str(anc), "rev-parse", "--show-toplevel"], capture_output=True, text=True,
                           timeout=60)
        if r.returncode or not r.stdout.strip():
            return []
        top = Path(r.stdout.strip()).resolve()
        rel = d.resolve().relative_to(top).as_posix()
        r = subprocess.run(["git", "-C", str(top), "ls-files", "-z", "--", rel or "."], capture_output=True,
                           timeout=120)
    except (OSError, subprocess.SubprocessError, ValueError):
        return []
    return [x for x in r.stdout.decode("utf-8", errors="replace").split("\0") if x]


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
    """Remove a staging / old folder of an earlier run (only if this tool made it and nothing else is in it)."""
    if d.exists():
        why = not_removable(d) if non_empty(d) else None
        if why:
            fa.die(f"{d} ({what}) is not deleted: {why}; remove it yourself")
        remove_tree(d)


RENAME_TRIES, RENAME_PAUSE = 5, 1.0    # a virus scanner / indexer holds a new file for a moment


def rename_retry(a: Path, b: Path):
    """os.rename, retried RENAME_TRIES times RENAME_PAUSE s apart while Windows refuses it (a handle inside a)."""
    for k in range(1, RENAME_TRIES + 1):
        try:
            os.rename(a, b)
            return
        except OSError as ex:
            if k == RENAME_TRIES:
                raise
            print(f"  rename {a.name} -> {b.name} refused ({ex.strerror or ex}); try {k + 1} of {RENAME_TRIES} in "
                  f"{RENAME_PAUSE:g} s")
            time.sleep(RENAME_PAUSE)


def finish(staging: Path, dest: Path):
    """The checked staging folder becomes dest (an earlier dest goes to <dest>.old first, then away); each rename is
    retried; if it still fails, dest is put back as it was and the checked export stays in staging."""
    old = dest.with_name(dest.name + OLD_SUFFIX)
    clear_leftover(old, "an earlier export being replaced")
    moved = False
    try:
        if dest.exists():
            rename_retry(dest, old)
            moved = True
        rename_retry(staging, dest)
    except OSError as ex:
        if moved and not dest.exists():
            try:
                rename_retry(old, dest)
            except OSError:
                pass
        fa.die(f"could not move the checked export into place ({ex.strerror or ex}): close Explorer windows, shells, "
               f"KiCad or files open inside {dest} (or a folder in it), then run again. {dest} is "
               f"{'unchanged' if dest.exists() else 'MISSING: the earlier export is in ' + str(old)}; the complete "
               f"checked export is in {staging} (the next run replaces it)")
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
    ap.add_argument("--allow-tracked", action="store_true", help="accept a --dest holding git-tracked files")
    ap.add_argument("--no-own-models", action="store_true", help="leave the owner's own 3D models out too")
    ap.add_argument("--photo-quality", type=int, default=PHOTO_QUALITY, metavar="Q",
                    help=f"the release photos' AVIF quality (default {PHOTO_QUALITY})")
    ap.add_argument("--no-photos", action="store_true", help="no board photos (no photo/)")
    ap.add_argument("--check-only", type=Path, metavar="DIR", help="only the final checks on DIR")
    a = ap.parse_args()
    if not 1 <= a.photo_quality <= 100:
        fa.die(f"--photo-quality {a.photo_quality}: 1 ... 100")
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
    tracked = tracked_files(dest)
    if tracked:
        if not a.allow_tracked:
            fa.die(f"--dest {paths.rel(dest)} holds {len(tracked)} git-tracked file(s) (e.g. {tracked[0]}): not "
                   f"written; pass --allow-tracked to refresh a committed export")
        print(f"note: --dest holds {len(tracked)} git-tracked file(s) (--allow-tracked)")
    if non_empty(dest):
        if not a.clean:
            fa.die(f"{paths.rel(dest)} is not empty: delete it or pass --clean")
        why = not_removable(dest)
        if why:
            fa.die(f"--clean: {paths.rel(dest)} is not replaced: {why}")
    for d, what in ((staging, "the staging folder of an earlier run"), (dest.with_name(dest.name + OLD_SUFFIX),
                                                                       "an earlier export being replaced")):
        why = not_removable(d) if non_empty(d) else None
        if why:
            fa.die(f"{d} ({what}) is in the way and is not deleted: {why}; remove it yourself")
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
    own = not a.no_own_models
    tops = [(paths.board_out(B), classifier(B, True, a.with_zips, own)) for B in boards]
    tops += [(paths.pair_out(P), classifier(P, False, a.with_zips, own)) for P in pairs]
    for top, kind in tops:
        collect(plan, top, kind, denied, own)
    if not plan.files:
        fa.die("nothing to export")
    # the photos: every source verified against its photos.yaml now (a mismatch stops before anything is written)
    photo_jobs, photo_heads = ([], {}) if a.no_photos else plan_photos(boards, notes)
    longest = max([len(r) for _, r, _ in plan.files] +
                  [len(f"{PHOTO_DIR}/{B}/{f}") for B, _, _, names in photo_jobs for f in names + [PHOTO_YAML]])
    # MAX_ABS guards THIS machine's write (Windows MAX_PATH; KiCad fails silently there); on Linux / macOS (the CI
    # container: /__w/<repo>/<repo>/work/release/...) only the archive's relative paths matter, kept by MAX_REL
    if os.name == "nt" and len(str(staging)) + 1 + longest > MAX_ABS:
        fa.die(f"--dest {dest} is too long: with the longest file ({longest} chars) the path of the staging folder "
               f"{staging.name} would pass {MAX_ABS} characters (Windows MAX_PATH; KiCad fails silently there): "
               f"choose a shorter --dest")

    clear_leftover(staging, "the staging folder of an earlier run")
    staging.mkdir(parents=True)
    write_marker(staging)
    (staging / FAILED).write_text("export started, not finished\n", encoding="utf-8")

    t0 = time.time()
    print(f"export {len(boards)} boards, {len(pairs)} pairs, {len(photo_jobs)} photo entries -> {paths.rel(staging)} "
          f"(staging)")
    pool = ThreadPoolExecutor(PHOTO_WORKERS)              # the photos encode while the KiCad files are written
    try:
        futures = start_photos(photo_jobs, a.photo_quality, pool)
        written, stats = export(plan, staging)
        print(f"  {len(written)} KiCad / fab files written ({time.time() - t0:.0f} s)")
        photo_written, produced = write_photos(photo_jobs, futures, photo_heads, staging, a.photo_quality)
    except BaseException:
        pool.shutdown(wait=False, cancel_futures=True)    # a stop: the queued encodes are dropped
        raise
    pool.shutdown()
    written += photo_written
    if photo_jobs:
        n = len({h for r, h in produced.items() if r.endswith(".avif")})
        print(f"  {len(photo_written)} photo files written (AVIF q{a.photo_quality}: {n} distinct images + "
              f"{PHOTO_YAML} per board; {time.time() - t0:.0f} s)")

    problems = []
    if a.step == "clean":
        print("STEP (clean, from the exported copies):")
        for B in boards:
            r = clean_step(B, staging, problems)
            if r:
                written.append((r, "step (clean, no manufacturer models)", (staging / r).stat().st_size))

    t1 = time.time()
    problems += check(staging, finished=False, produced=produced)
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
    ph = sum(n for r, _, n in written if r.startswith(PHOTO_DIR + "/"))
    print(f"  {'of which the photos (photo/)':40} {sum(r.startswith(PHOTO_DIR + '/') for r, _, _ in written):5}  "
          f"{mb(ph):>7}   (without them {mb(total - ph)} MB)")
    print("\nSTRIPPED")
    print(f"  {stats['images']} (image ...) blocks from {stats['boards_stripped']} boards ({mb(stats['photo_bytes'])} MB); "
          f"{stats['layers']} photo / X-ray user-layer names reset to User.n; {stats['presets']} 'Photo' layer presets "
          f"dropped; {stats['last_paths']} last_paths blanked; text kinds written with LF")
    print("\nLEFT OUT (reason: files, MB)")
    for r in sorted(plan.skipped, key=lambda r: -plan.skipped[r][1]):
        print(f"  {r:40} {plan.skipped[r][0]:5}  {mb(plan.skipped[r][1]):>7}")
    for l in plan.links:
        print(f"  link / junction / reparse point not followed: {l}")
    for l in plan.untracked_models:
        print(f"  NOTE: own-model name, but its content is not the git-tracked one (left out): {l}")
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
