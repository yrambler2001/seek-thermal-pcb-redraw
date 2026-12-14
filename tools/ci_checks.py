"""ci_checks.py -- the repository's checks that need no KiCad (CI: .github/workflows/checks.yml; locally the same):

  python tools/ci_checks.py [--only yaml,python,links,photos,leaks,names] [--verbose]

  yaml    every git-tracked *.yaml / *.yml parses (yaml.safe_load_all)
  python  every tools/*.py compiles (compile(): no .pyc written)
  links   in the ACTIVE Markdown files (git-tracked *.md, none under a reviews/ folder): every relative link
          [text](target) and every backtick path that starts with a tracked top-level folder (`tools/draw.py`,
          `pcb/<board>/...` is a placeholder and skipped) names a git-tracked file or folder; LINK_ALLOW lists the
          known mentions of things that are not in the repository on purpose, each with its reason
  photos  photo/<board>/photos.yaml: every entry's files exist with the entry's bytes and sha256; every .avif in
          the folder is listed; nothing else lies there
  leaks   every git-tracked file: Windows user-profile paths (X:\\Users\\<name>, /c/Users/<name>), /home/<name>,
          /Users/<name> (generic names such as runner / kicad / Public allowed), e-mail addresses other than noreply
          ones (text files); plus every string of the environment variable LEAK_PATTERNS (a repository secret: one
          per line, # comments; case-insensitive, in every file, also as UTF-16LE). Without it the check says so
          and passes (forks, local runs)
  names   the boards' earlier sensor-board names and land suffixes do not reappear outside the review reports
          (reviews/ folders), pcb/<board>/inputs.yaml and the owner's photo-set paths (aligned_sensors/...,
          out_sensors/..., "the user's <name>/X/": the owner's folder names on disk)

Exit 1 on any finding (each printed with file:line), 0 when clean. Reads git's file list (git ls-files): run it in a
git checkout. Needs PyYAML only.
"""
from __future__ import annotations

import argparse
import hashlib
import os
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
TOP_DIRS = ("pcb", "tools", "docs", "schematic", "schematic_common", "selftest", "photo", "datasheets", "LICENSES",
            ".github")
TEXT_EXT = {".md", ".py", ".yaml", ".yml", ".txt", ".html", ".json", ".csv", ".sh", ".kicad_sym", ".kicad_mod",
            ".kicad_sch", ".kicad_pcb", ".kicad_pro", ".kicad_dru", ".gitignore", ".gitattributes", ""}

# links / backtick paths that do not resolve in the repository ON PURPOSE: (regex on the path, reason)
LINK_ALLOW = [
    (r"^pcb/[^/]+/models/[^/]+\.(step|stp|wrl)$",
     "a manufacturer's 3D model: not in git (its licence), listed in the board's models/INDEX.md"),
    (r"^datasheets/(?!INDEX\.md$)", "a datasheet file / folder: not in git (datasheets/INDEX.md says where each comes "
                                    "from)"),
    (r"^schematic/rename/", "the schematic stage's finished rename maps / order-code catalogues: removed 2026-12-14 "
                            "(commit 3f946ce), git history keeps them; the docs record their use"),
    (r"^tools/rename_check\.py$", "the renames' verification tool: removed 2026-12-14 (commit 3f946ce), git history"),
    (r"^docs/PCB_NAMES_RENAME\.md$", "a file of the firmware repository (s-f), named with its own path in "
                                     "docs/FIRMWARE.md"),
    (r"^tools/boardview_page\.html$", "the boardview viewer page's template: removed 2026-12-14 (the owner: the "
                                     "site's Boardview tab is a React view, only the raw .brd / .d356 are published); "
                                     "git history keeps it; docs/SITE.md's earlier sections record it"),
]

# generic names in a home-folder path (not a person): CI runners, containers, documentation placeholders
GENERIC_HOME = {"runner", "kicad", "root", "public", "default", "user", "username", "name", "me", "you", "example",
                "all users", "default user", "<name>", "<n>", "<user>", "github"}
NOREPLY = re.compile(r"^(noreply@anthropic\.com|git@[\w.-]+|[\w.+-]*@users\.noreply\.github\.com|noreply@[\w.-]+)$", re.I)
EMAIL = re.compile(r"(?<![\w.+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.([A-Za-z]{2,})(?![\w-])")
# "name@..." that is no address: a file name with '@' (F.Mask@Shutter.png: the tools' photo-layer names), a
# documentation placeholder (name@host.tld, ...@example.com)
NOT_EMAIL_TLD = {"jpg", "jpeg", "png", "tif", "tiff", "bmp", "avif", "webp", "gif", "svg", "yaml", "yml", "json", "txt",
                 "md", "py", "step", "pdf", "csv", "html", "raw", "tld", "kicad_pcb", "kicad_sch"}
PLACEHOLDER_DOMAIN = re.compile(r"@(?:host|domain|example)\.", re.I)
HOME_PATHS = [
    re.compile(r"(?i)\b[A-Z]:(?:\\\\|\\|/)+Users(?:\\\\|\\|/)+([\w.-][^\\/\s\"'`<>|*?:]*)"),   # C:\Users\<name>
    re.compile(r"(?i)(?<![\w.])/[a-z]/Users/([\w.-][^/\s\"'`<>|*?:]*)"),                      # /c/Users/<name> (Git Bash)
    re.compile(r"(?<![\w.~:])/home/([\w.-][^/\s\"'`<>|*?:]*)"),                                  # /home/<name>
    re.compile(r"(?<![\w.~:])/Users/([\w.-][^/\s\"'`<>|*?:]*)"),                                 # /Users/<name> (macOS)
]

# the earlier sensor-board names and their land-pattern suffixes, composed so that this file does not name them
_SENS = [f"S{n}_{h}" for n in ("206", "304") for h in ("full", "half")]
_LAND = [f"_S{x}" for x in ("206F", "206H", "304F", "304H", "27")]
OLD_NAME = re.compile("(?:" + "|".join(_SENS) + ")|(?:" + "|".join(_LAND) + r")(?![A-Za-z0-9])")
# the owner's photo-set paths, where the old names are the owner's folder names on disk
OWNER_PATH = re.compile(r"(?:\.\.[/\\]+)*aligned_(?:canon|sensors|cpu)[\w.\- ]*(?:[/\\]+[^\s\"'`|,;)\]]+)+"
                        r"|out_sensors[/\\]+[^\s\"'`|,;)\]]+"
                        r"|(?:the user'{1,2}s|their|the owner's) S\d{3}_\w+[/\\]X[/\\]")


class Report:
    def __init__(self):
        self.n = {}
        self.lines = []

    def bad(self, check, where, msg):
        self.n[check] = self.n.get(check, 0) + 1
        self.lines.append(f"  {check}: {where}: {msg}")


def git_files():
    r = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True)
    if r.returncode:
        sys.exit("ci_checks: git ls-files failed (run it in a git checkout)")
    return [x for x in r.stdout.decode("utf-8").split("\0") if x]


def text_of(rel):
    try:
        return (ROOT / rel).read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return None


def is_review(rel):
    return "/reviews/" in "/" + rel


def lineno(text, pos):
    return text.count("\n", 0, pos) + 1


# ------------------------------------------------------------------------------------------------- checks
def check_yaml(files, R):
    n = 0
    for f in files:
        if f.endswith((".yaml", ".yml")):
            n += 1
            try:
                list(yaml.safe_load_all((ROOT / f).read_text(encoding="utf-8")))
            except (yaml.YAMLError, UnicodeDecodeError) as e:
                R.bad("yaml", f, str(e).replace("\n", " ")[:300])
    return f"{n} YAML files"


def check_python(files, R):
    n = 0
    for f in files:
        if f.startswith("tools/") and f.endswith(".py"):
            n += 1
            try:
                compile((ROOT / f).read_bytes(), f, "exec", dont_inherit=True)
            except SyntaxError as e:
                R.bad("python", f"{f}:{e.lineno}", e.msg)
    return f"{n} tools/*.py files"


def check_links(files, R):
    tracked = set(files)
    dirs = set()
    for f in files:
        p = Path(f).parent
        while p.as_posix() not in (".", ""):
            dirs.add(p.as_posix())
            p = p.parent
    allow = [(re.compile(rx), why) for rx, why in LINK_ALLOW]
    n_links = n_paths = n_allowed = 0

    def exists(rel):
        rel = rel.rstrip("/")
        return rel in tracked or rel in dirs

    def judge(f, text, pos, target, kind):
        nonlocal n_allowed
        if exists(target):
            return
        for rx, _why in allow:
            if rx.search(target):
                n_allowed += 1
                return
        R.bad("links", f"{f}:{lineno(text, pos)}", f"{kind} {target!r} is not a tracked file or folder")

    md = [f for f in files if f.endswith(".md") and not is_review(f)]
    for f in md:
        text = text_of(f) or ""
        base = Path(f).parent
        for m in re.finditer(r"(?<!!)\[[^\]\n]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)", text):
            t = m.group(1)
            if re.match(r"^[a-z][a-z0-9+.-]*:", t, re.I) or t.startswith("#"):
                continue                                    # a URL, mailto: or an anchor in the same file
            t = t.split("#", 1)[0]
            n_links += 1
            target = os.path.normpath((base / t).as_posix()).replace("\\", "/")
            judge(f, text, m.start(), target, "link")
        for m in re.finditer(r"(?<!`)`([^`\n]+)`(?!`)", text):
            s = m.group(1).strip().split()[0] if m.group(1).strip() else ""
            s = s.replace("\\", "/").rstrip(".,;:")
            if s.split("/", 1)[0] not in TOP_DIRS or "/" not in s:
                continue
            if re.search(r"[<>{}*?]|\.\.\.|\$", s):           # a placeholder, glob or variable: not one path
                continue
            n_paths += 1
            judge(f, text, m.start(), s, "path")
    return f"{len(md)} active .md files: {n_links} links, {n_paths} backtick paths ({n_allowed} allowed by LINK_ALLOW)"


def check_photos(files, R):
    n = 0
    boards = sorted({f.split("/")[1] for f in files if f.startswith("photo/") and f.count("/") >= 2})
    for b in boards:
        d = ROOT / "photo" / b
        py = d / "photos.yaml"
        if not py.is_file():
            R.bad("photos", f"photo/{b}", "no photos.yaml")
            continue
        listed = set()
        for i, e in enumerate((yaml.safe_load(py.read_text(encoding="utf-8")) or {}).get("photos") or []):
            for fn in e.get("files") or []:
                listed.add(fn)
                p = d / fn
                n += 1
                if not p.is_file():
                    R.bad("photos", f"photo/{b}/{fn}", "listed in photos.yaml, missing")
                    continue
                data = p.read_bytes()
                if len(data) != e.get("bytes"):
                    R.bad("photos", f"photo/{b}/{fn}", f"{len(data)} bytes, photos.yaml says {e.get('bytes')}")
                if hashlib.sha256(data).hexdigest() != e.get("sha256"):
                    R.bad("photos", f"photo/{b}/{fn}", "sha256 differs from photos.yaml")
        for f in files:
            if f.startswith(f"photo/{b}/"):
                name = f[len(f"photo/{b}/"):]
                if name != "photos.yaml" and name not in listed:
                    R.bad("photos", f, "not listed in photos.yaml" if name.endswith(".avif") else "not a photo")
    return f"{len(boards)} photo folders, {n} photo files"


def leak_patterns():
    raw = os.environ.get("LEAK_PATTERNS", "")
    return [x.strip() for x in raw.splitlines() if x.strip() and not x.strip().startswith("#")]


def check_leaks(files, R):
    extra = leak_patterns()
    rx_extra = None
    if extra:
        alts = []
        for s in extra:
            low = s.lower().encode("utf-8")
            alts.append(re.escape(low))
            alts.append(re.escape(s.lower().encode("utf-16-le")))
        rx_extra = re.compile(b"|".join(alts))
    n = 0
    for f in files:
        p = ROOT / f
        try:
            data = p.read_bytes()
        except OSError:
            continue
        n += 1
        if rx_extra is not None:
            m = rx_extra.search(data.lower())
            if m:   # never print the matched secret: the place only
                R.bad("leaks", f"{f} (byte {m.start()})", "a LEAK_PATTERNS string")
        if Path(f).suffix.lower() not in TEXT_EXT and Path(f).name not in ("LICENSE", "fp-lib-table", "sym-lib-table"):
            continue
        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError:
            continue
        for rx in HOME_PATHS:
            for m in rx.finditer(text):
                name = m.group(1).strip().lower()
                if name in GENERIC_HOME:
                    continue
                R.bad("leaks", f"{f}:{lineno(text, m.start())}", f"a home-folder path ({m.group(0)[:60]!r})")
        for m in EMAIL.finditer(text):
            if NOREPLY.match(m.group(0)) or m.group(1).lower() in NOT_EMAIL_TLD or PLACEHOLDER_DOMAIN.search(m.group(0)):
                continue
            R.bad("leaks", f"{f}:{lineno(text, m.start())}", f"an e-mail address ({m.group(0)!r})")
    return (f"{n} files; LEAK_PATTERNS: {len(extra)} string(s)" if extra else
            f"{n} files; LEAK_PATTERNS not set (generic patterns only)")


def check_names(files, R):
    n = 0
    for f in files:
        if is_review(f) or re.fullmatch(r"pcb/[^/]+/inputs\.yaml", f):
            continue
        text = text_of(f)
        if text is None:
            continue
        spans = [m.span() for m in OWNER_PATH.finditer(text)]
        for m in OLD_NAME.finditer(text):
            if any(a <= m.start() < b for a, b in spans):
                n += 1
                continue
            R.bad("names", f"{f}:{lineno(text, m.start())}", f"an earlier board name ({m.group(0)!r})")
    return f"{n} mention(s) inside the owner's photo-set paths (kept)"


CHECKS = {"yaml": check_yaml, "python": check_python, "links": check_links, "photos": check_photos,
          "leaks": check_leaks, "names": check_names}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", help="comma list of checks: " + ",".join(CHECKS))
    a = ap.parse_args()
    only = [x.strip() for x in a.only.split(",")] if a.only else list(CHECKS)
    unknown = [x for x in only if x not in CHECKS]
    if unknown:
        sys.exit(f"ci_checks: unknown check(s) {unknown}")
    files = git_files()
    R = Report()
    for c in only:
        before = len(R.lines)
        info = CHECKS[c](files, R)
        k = R.n.get(c, 0)
        print(f"{c:7s} {'ok' if not k else f'{k} finding(s)'}: {info}")
        for ln in R.lines[before:]:
            print(ln)
    total = sum(R.n.values())
    print(f"ci_checks: {'OK' if not total else f'{total} finding(s)'}")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
