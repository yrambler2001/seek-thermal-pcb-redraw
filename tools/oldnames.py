"""oldnames.py -- the old-name pass (agent on1, 2026-12-13; the owner: "the current repo (current active files) should
have no mention of old names"). Every earlier name of the nine boards is rewritten to the board's current name in the
active files; the finished rename migrations leave the tree (git rm; history keeps them); the review reports and git
history stay as written. Report: schematic/reviews/oldnames_tooling_on1.md.

The tool decides nothing and names no old name itself: the old names, the context rules, the keep-list, the removals
and the owner's per-case answers are in the rules file (default work/oldnames/rules.yaml). Every edit of the plan is
bound to the BASE bytes of its file (sha256); a file that changed since the dry run is refused.

  oldnames.py [--rules R] [--out work/oldnames]        dry run at BASE -> <out>/plan.yaml, plan.md, unsure.md
  oldnames.py --apply PLAN [--part data|docs|all] [--skip-decisions]
                                                       the planned edits (data = every file but the .md docs, docs =
                                                       the .md files: two commits), each file read back: YAML = the
                                                       old file's data with every planned edit mapped from its source
                                                       position into the scalar's value (structure, keys, types and
                                                       every other value unchanged); Python = parses, the code tokens
                                                       unchanged; every file = a second run of the rule finds nothing.
                                                       --skip-decisions leaves out the owner-decision items (a test
                                                       variant: the rebuild must then equal BASE's exactly)
  oldnames.py --remove PLAN                            git rm the planned removals (after the verified rebuild)
  oldnames.py --scan [--rules R] [--list N]            residual scan of the tracked files as they are: every old-name
                                                       token outside the keep-list / review reports, by class; exit 1
                                                       if a token is left that the rules would rewrite or that no
                                                       rule settles (unsure)

Classes of a token (the rules file's sections): `keep_files` (whole files kept: review reports), `remove` (files that
leave the tree), `keep_spans` (owner's photo paths, product / firmware / model names ...), `drop_blocks` (dated rename
notes in the docs, removed whole), `texts` (exact rewrites of a phrase the token rule cannot word), the token rules
(`sensors`, `short`, `letters` with `letter_board` / `letter_not` context patterns), `decisions` (spans whose rewrite
changes a generated file and waits for the owner), `decide` (the owner's / orchestrator's answer per unsure token).
"""
from __future__ import annotations

import argparse
import ast
import datetime
import fnmatch
import hashlib
import io
import re
import subprocess
import sys
import tokenize
from collections import Counter, defaultdict
from pathlib import Path

import yaml

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent
OUT_DIR = "work/oldnames"
RULES = "work/oldnames/rules.yaml"
TEXT_EXT = {".md", ".yaml", ".yml", ".py", ".txt", ".html", ".json", ".sh", ".gitignore", ".gitattributes", ".csv",
            ".cfg", ".toml", ".ini", ""}


def die(msg):
    print(f"oldnames: {msg}", file=sys.stderr)
    sys.exit(2)


def git(*a, check=True, raw=False):
    r = subprocess.run(["git", *a], cwd=ROOT, capture_output=True)
    if check and r.returncode:
        die(f"git {' '.join(a)}: {r.stderr.decode('utf-8', 'replace').strip()}")
    return r.stdout if raw else r.stdout.decode("utf-8", "replace")


def tracked():
    return [f for f in git("ls-files", "-z", raw=True).decode("utf-8").split("\0") if f]


def sha(b):
    return hashlib.sha256(b).hexdigest()


def read_text(p):
    b = (ROOT / p).read_bytes()
    return b, b.decode("utf-8")


def line_starts(t):
    out = [0]
    for m in re.finditer("\n", t):
        out.append(m.end())
    return out


def line_col(starts, i):
    import bisect
    k = bisect.bisect_right(starts, i) - 1
    return k + 1, i - starts[k]


def line_at(t, starts, ln):
    a = starts[ln - 1]
    b = starts[ln] - 1 if ln < len(starts) else len(t)
    return t[a:b].rstrip("\r")


# =========================================================================================== the rules
class Rules:
    def __init__(self, path):
        p = Path(path) if Path(path).is_absolute() else ROOT / path
        if not p.is_file():
            die(f"no rules file {path}")
        self.path = p
        self.raw = p.read_bytes()
        R = yaml.safe_load(self.raw.decode("utf-8")) or {}
        self.R = R
        self.letters = {str(k): str(v) for k, v in (R.get("letters") or {}).items()}
        self.short = {str(k): str(v) for k, v in (R.get("short") or {}).items()}
        self.sensors = {str(k): str(v) for k, v in (R.get("sensors") or {}).items()}
        self.current = sorted(set(self.letters.values()) | set(self.short.values()) | set(self.sensors.values()))
        self.keep_files = [(re.compile(x["re"]), x["why"]) for x in R.get("keep_files") or []]
        self.remove = []
        trk, seen = tracked(), set()
        for x in R.get("remove") or []:
            ps = [f for f in trk if fnmatch.fnmatchcase(f, x["path"])] if x.get("glob") else [x["path"]]
            for f in ps:
                if f not in seen:
                    seen.add(f)
                    self.remove.append({"path": f, "why": x["why"]})
        self.remove_paths = seen
        self.subst = {"{L}": "[" + "".join(sorted(self.letters)) + "]",
                      "{OLD}": self.alt(list(self.short)),
                      "{PROD}": "|".join(map(re.escape, R.get("product_words") or [])),
                      "{CUR}": "|".join(map(re.escape, sorted(self.current, key=len, reverse=True))),
                      "{SENS}": self.alt(list(self.sensors))}
        self.keep_spans = [(x["name"], x.get("class", "kept"), self.rx(x["re"]), x.get("files")) for x in
                           R.get("keep_spans") or []]
        self.drop_blocks = [(x["name"], self.rx(x["re"]), x.get("files")) for x in R.get("drop_blocks") or []]
        self.texts = [dict(x) for x in R.get("texts") or []]
        self.phrases = [(x["name"], self.rx(x["re"]), x["new"], x.get("files"), x.get("decision", ""), x.get("why", ""))
                        for x in R.get("phrases") or []]
        self.decisions = [(x["name"], x["id"], self.rx(x["re"]), x.get("files"), x.get("new")) for x in
                          R.get("decisions") or []]
        self.letter_board = [(x["name"], self.rx(x["re"]), x.get("files"), x.get("form", "")) for x in
                             R.get("letter_board") or []]
        self.letter_not = [(x["name"], self.rx(x["re"]), x.get("files")) for x in R.get("letter_not") or []]
        self.list_sep = self.rx(R.get("list_sep") or r"\s*(?:/|,|\band\b|\bor\b|&|\+)\s*")
        self.emitted = [(re.compile(x["file"]), re.compile(x["path"])) for x in R.get("emitted") or []]
        self.py_emitted = [(re.compile(x["file"]), re.compile(x["re"])) for x in R.get("py_emitted") or []]
        self.decide = {str(k): str(v) for k, v in (R.get("decide") or {}).items()}
        self.used_decide = set()
        self.report = [(x["name"], x["id"], self.rx(x["re"]), x.get("files")) for x in R.get("report") or []]
        self.owner = [dict(x) for x in R.get("owner_decisions") or []]
        self.path_kids = R.get("path_kids") or []
        # tokens
        self.tok_sens = re.compile(r"(?<![A-Za-z0-9])" + self.subst["{SENS}"] + r"(?![A-Za-z0-9])")
        self.tok_short = re.compile(r"(?<![A-Za-z0-9])" + self.alt(list(self.short), guard=True) + r"(?![A-Za-z0-9])")
        L = self.subst["{L}"]
        self.tok_letter = re.compile(rf"(?<![A-Za-z0-9_\\@#$%])({L})(?![A-Za-z0-9_]|\.[A-Za-z0-9]|"
                                     rf"-(?!(?:jlcpcb|pcbway|only|specific|family)\b)[A-Za-z0-9]|[+])")
        self.lands = {str(k): str(v) for k, v in (R.get("land_abbrev") or {}).items()}
        self.tok_land = re.compile(r"(?<![A-Za-z0-9])(" + "|".join(map(re.escape, sorted(self.lands, key=len,
                                                                                       reverse=True))) +
                                   r")(?![A-Za-z0-9])") if self.lands else None

    def rx(self, s):
        for k, v in self.subst.items():
            s = s.replace(k, v)
        try:
            return re.compile(s)
        except re.error as e:
            die(f"rules: bad regex {s!r}: {e}")

    def alt(self, names, guard=False):
        """Longest first; with guard a name never matches at the start of a current name or of a longer old one."""
        names = sorted(set(names), key=len, reverse=True)
        out = []
        for o in names:
            tails = [n[len(o):] for n in list(names) + self.current_names() if n != o and n.startswith(o)]
            g = re.escape(o)
            if guard and tails:
                g += "(?!" + "|".join(map(re.escape, sorted(set(tails), key=len, reverse=True))) + ")"
            out.append(g)
        return "(" + "|".join(out) + ")" if out else "(?!)"

    def current_names(self):
        R = self.R
        return sorted({str(v) for k in ("letters", "short", "sensors") for v in (R.get(k) or {}).values()})

    def keep_file(self, path):
        for rx, why in self.keep_files:
            if rx.search(path):
                return why
        return None

    @staticmethod
    def for_file(files, path):
        return not files or any(re.search(f, path) for f in ([files] if isinstance(files, str) else files))


# =========================================================================================== places per file kind
def mask_markers(text, ext):
    """A copy of the text, same length, where line-leading comment / quote markers are spaces, so that a context
    pattern can run across the lines of one comment block or blockquote."""
    if ext in (".yaml", ".yml", ".py", ".sh", ".gitignore"):
        return re.sub(r"(?m)^([ \t]*)(#+)", lambda m: m.group(1) + " " * len(m.group(2)), text)
    if ext == ".md":
        return re.sub(r"(?m)^([ \t]*)(>+)", lambda m: m.group(1) + " " * len(m.group(2)), text)
    return text


def yaml_scalars(text):
    """[(start, end, path tuple, is_key, style)] of every scalar (source spans, quotes included)."""
    out = []
    try:
        node = yaml.compose(text)
    except yaml.YAMLError:
        return None

    def walk(n, path):
        if isinstance(n, yaml.ScalarNode):
            out.append((n.start_mark.index, n.end_mark.index, tuple(path), False, n.style))
        elif isinstance(n, yaml.SequenceNode):
            for i, c in enumerate(n.value):
                walk(c, path + [i])
        elif isinstance(n, yaml.MappingNode):
            for k, v in n.value:
                kk = k.value if isinstance(k, yaml.ScalarNode) else "?"
                if isinstance(k, yaml.ScalarNode):
                    out.append((k.start_mark.index, k.end_mark.index, tuple(path + [kk]), True, k.style))
                walk(v, path + [kk])
    if node is not None:
        walk(node, [])
    return sorted(out)


def path_str(p):
    s = ""
    for q in p:
        s += f"[{q}]" if isinstance(q, int) else (("." if s else "") + str(q))
    return s


def py_regions(text):
    """[(start, end, kind)] kind: comment / docstring / string (code = outside)."""
    st = line_starts(text)
    out = []
    try:
        prev = None
        for t in tokenize.generate_tokens(io.StringIO(text).readline):
            if t.type in (tokenize.COMMENT, tokenize.STRING) or (hasattr(tokenize, "FSTRING_START") and
                                                                  t.type == tokenize.FSTRING_START):
                a = st[t.start[0] - 1] + t.start[1]
                b = st[t.end[0] - 1] + t.end[1]
                if t.type == tokenize.COMMENT:
                    out.append((a, b, "comment"))
                elif t.type == tokenize.STRING:
                    doc = re.match(r"[rbuRBU]*(\"\"\"|''')", t.string) and prev in (None, tokenize.INDENT,
                                                                                     tokenize.NEWLINE, tokenize.NL,
                                                                                     tokenize.DEDENT)
                    out.append((a, b, "docstring" if doc else "string"))
                else:
                    out.append((a, b, "string"))
            if t.type not in (tokenize.COMMENT, tokenize.NL):
                prev = t.type
    except (tokenize.TokenError, IndentationError, SyntaxError):
        return None
    # f-strings (3.12+): FSTRING_START .. FSTRING_END; mark the whole f-string as a string
    if hasattr(tokenize, "FSTRING_START"):
        spans, stack = [], []
        try:
            for t in tokenize.generate_tokens(io.StringIO(text).readline):
                if t.type == tokenize.FSTRING_START:
                    stack.append(st[t.start[0] - 1] + t.start[1])
                elif t.type == tokenize.FSTRING_END and stack:
                    a = stack.pop()
                    if not stack:
                        spans.append((a, st[t.end[0] - 1] + t.end[1], "string"))
        except (tokenize.TokenError, IndentationError, SyntaxError):
            pass
        out = [x for x in out if not any(a <= x[0] < b for a, b, _ in spans)] + spans
    return sorted(out)


def py_code_tokens(text):
    """The token stream outside comments / strings (read-back: unchanged by the pass)."""
    out = []
    for t in tokenize.generate_tokens(io.StringIO(text).readline):
        if t.type in (tokenize.COMMENT, tokenize.STRING, tokenize.NL, tokenize.NEWLINE, tokenize.INDENT,
                      tokenize.DEDENT) or (hasattr(tokenize, "FSTRING_MIDDLE") and t.type in (
                          tokenize.FSTRING_START, tokenize.FSTRING_MIDDLE, tokenize.FSTRING_END)):
            continue
        out.append((t.type, t.string))
    return out


# =========================================================================================== the analysis of one text
class Hit:
    __slots__ = ("a", "b", "old", "new", "rule", "cls", "kind", "place", "note", "decision")

    def __init__(self, a, b, old, new, rule, cls, kind, place="", note="", decision=""):
        self.a, self.b, self.old, self.new, self.rule, self.cls = a, b, old, new, rule, cls
        self.kind, self.place, self.note, self.decision = kind, place, note, decision



class Analyzer:
    """Every old-name token of a text, classified. Kinds: edit (the rule rewrites it), keep (a keep span / a not-board
    letter context: counted), unsure (a letter no rule settles: listed), drop (inside a dropped note block)."""

    def __init__(self, R):
        self.R = R

    def analyze(self, path, text, place_of=None):
        R = self.R
        ext = Path(path).suffix if Path(path).name not in (".gitignore", ".gitattributes") else Path(path).name
        masked = mask_markers(text, ext)
        hits = []
        # 1. dropped note blocks
        drops = []
        for name, rx, files in R.drop_blocks:
            if not R.for_file(files, path):
                continue
            for m in rx.finditer(text):
                a, b = m.start(), m.end()
                drops.append((a, b, name))
        # 2. explicit texts (exact strings, found in the original text)
        texts = []
        for e in R.texts:
            if e["file"] != path:
                continue
            old = e["old"]
            if "\r\n" in text and "\n" in old:          # a CRLF file: the entry is written with LF
                e = dict(e, old=old.replace("\n", "\r\n"), new=e["new"].replace("\n", "\r\n"))
                old = e["old"]
            n = text.count(old)
            if n != (e.get("count") or 1):
                hits.append(Hit(0, 0, old[:60], "", "texts", "problem", "problem",
                                note=f"texts entry found {n} times (want {e.get('count') or 1})"))
                continue
            for m in re.finditer(re.escape(old), text):
                texts.append((m.start(), m.end(), e))
        # 3. keep spans
        keeps = []
        for name, cls, rx, files in R.keep_spans:
            if not R.for_file(files, path):
                continue
            for m in rx.finditer(masked):
                if m.end() > m.start():
                    keeps.append((m.start(), m.end(), name, cls))
        # 4. decision spans (owner decisions)
        decs = []
        for name, did, rx, files, new in R.decisions:
            if not R.for_file(files, path):
                continue
            for m in rx.finditer(masked):
                decs.append((m.start(), m.end(), name, did, m, new))

        def inside(lst, i):
            for x in lst:
                if x[0] <= i < x[1]:
                    return x
            return None

        for a, b, name in drops:
            hits.append(Hit(a, b, text[a:b], "", f"drop:{name}", "drop", "edit"))
        for name, rx, new, files, decision, why in R.phrases:
            if not R.for_file(files, path):
                continue
            for m in rx.finditer(masked):
                if inside(drops, m.start()) or inside(texts, m.start()):
                    continue
                texts.append((m.start(), m.end(), {"name": name, "new": m.expand(new), "why": why,
                                                   "decision": decision}))
        for a, b, e in texts:
            if inside(drops, a):
                continue
            hits.append(Hit(a, b, text[a:b], e["new"], f"text:{e.get('name', 'texts')}", "texts", "edit",
                            note=e.get("why", ""), decision=e.get("decision", "")))

        def covered(i):
            return inside(drops, i) or inside(texts, i)

        # 5. sensor names, land abbreviations, short camera names
        toks = []
        for m in R.tok_sens.finditer(text):
            toks.append((m.start(), m.end(), m.group(0), R.sensors[m.group(0)], "sensor"))
        if R.tok_land:
            for m in R.tok_land.finditer(text):
                toks.append((m.start(), m.end(), m.group(0), R.lands[m.group(0)], "land"))
        for m in R.tok_short.finditer(text):
            toks.append((m.start(), m.end(), m.group(0), R.short[m.group(0)], "short"))
        for a, b, old, new, cls in toks:
            if covered(a):
                continue
            k = inside(keeps, a)
            if k:
                hits.append(Hit(a, b, old, old, f"keep:{k[2]}", k[3], "keep"))
                continue
            d = inside(decs, a)
            if d:
                hits.append(Hit(a, b, old, self.decision_new(d, old, new), f"decision:{d[2]}", cls, "edit",
                                decision=d[3]))
                continue
            hits.append(Hit(a, b, old, new, cls, cls, "edit"))
        # 6. letters
        lets = [(m.start(), m.end(), m.group(1)) for m in R.tok_letter.finditer(text)]
        if lets:
            board, nots = {}, []
            for name, rx, files, form in R.letter_board:
                if not R.for_file(files, path):
                    continue
                for m in rx.finditer(masked):
                    gs = [g for g in m.re.groupindex if re.fullmatch(r"l\d*", g)]
                    pos = [(m.start(g), m.end(g)) for g in gs if m.group(g) is not None] if gs else \
                        [(q.start(), q.end()) for q in R.tok_letter.finditer(text, m.start(), m.end())]
                    for a, b in pos:
                        board.setdefault(a, (name, form, m))
            for name, rx, files in R.letter_not:
                if not R.for_file(files, path):
                    continue
                for m in rx.finditer(masked):
                    nots.append((m.start(), m.end(), name))
            # list propagation: a letter joined to a board letter by a list separator is a board letter too
            changed = True
            pos_of = {a: (a, b, L) for a, b, L in lets}
            order = sorted(pos_of)
            while changed:
                changed = False
                for k, a in enumerate(order):
                    if a in board:
                        continue
                    for nb in (order[k - 1] if k else None, order[k + 1] if k + 1 < len(order) else None):
                        if nb is None or nb not in board or board[nb][0].startswith("path"):
                            continue
                        lo, hi = (pos_of[nb][1], a) if nb < a else (pos_of[a][1], nb)
                        gap = masked[lo:hi]
                        if lo <= hi and R.list_sep.fullmatch(gap) and not inside(nots, a):
                            board[a] = ("list", "", None)
                            changed = True
                            break
            st = line_starts(text)
            for a, b, L in lets:
                if covered(a):
                    continue
                k = inside(keeps, a)
                if k:
                    hits.append(Hit(a, b, L, L, f"keep:{k[2]}", k[3], "keep"))
                    continue
                ln, col = line_col(st, a)
                dec = R.decide.get(f"{path}:{ln}:{col}")
                if dec:
                    R.used_decide.add(f"{path}:{ln}:{col}")
                n = inside(nots, a)
                if dec == "keep" or (n and dec != "board"):
                    hits.append(Hit(a, b, L, L, f"not:{n[2] if n else 'decided'}", "letter-not", "keep"))
                    continue
                if a in board or dec == "board":
                    name, form, m = board.get(a, ("decided", "", None))
                    new = R.letters[L]
                    if form == "pcb" and not text[max(0, a - 4):a].endswith("pcb/"):
                        new = "pcb/" + new
                    hits.append(Hit(a, b, L, new, f"letter:{name}", "letter", "edit"))
                    continue
                hits.append(Hit(a, b, L, R.letters[L], "unsure", "letter", "unsure"))
        # places (YAML key path / Python region) and emitted flags
        if place_of:
            for h in hits:
                h.place = place_of(h.a)
        return hits

    @staticmethod
    def decision_new(d, old, new):
        a, b, name, did, m, dnew = d
        return dnew if dnew else new


def emitted_of(R, path, place):
    if not place.startswith("scalar:"):
        return False
    ps = place[7:]
    return any(fr.search(path) and pr.fullmatch(ps) for fr, pr in R.emitted)


def place_fn(path, text, R):
    """A function: offset -> place string (md: 'doc'; YAML: 'comment' / 'key:<path>' / 'scalar:<path>'; Python:
    'comment' / 'docstring' / 'string' / 'code'; other: 'text')."""
    ext = Path(path).suffix
    if ext in (".yaml", ".yml"):
        sc = yaml_scalars(text)
        if sc is None:
            return lambda i: "yaml-unreadable"
        import bisect
        starts = [s[0] for s in sc]

        def f(i):
            k = bisect.bisect_right(starts, i) - 1
            while k >= 0:
                a, b, p, is_key, style = sc[k]
                if a <= i < b:
                    return ("key:" if is_key else "scalar:") + path_str(p)
                if b <= i:
                    break
                k -= 1
            return "comment"
        return f
    if ext == ".py":
        rg = py_regions(text)
        if rg is None:
            return lambda i: "py-unreadable"

        def g(i):
            for a, b, k in rg:
                if a <= i < b:
                    return k
                if a > i:
                    break
            return "code"
        return g
    if ext == ".md":
        return lambda i: "doc"
    return lambda i: "text"


# =========================================================================================== the plan
def active_files(R):
    out, kept, removed = [], Counter(), []
    for f in tracked():
        p = Path(f)
        if p.suffix.lower() not in TEXT_EXT and p.name not in (".gitignore", ".gitattributes", "LICENSE"):
            continue
        if f in R.remove_paths:
            removed.append(f)
            continue
        why = R.keep_file(f)
        if why:
            kept[why] += 1
            continue
        out.append(f)
    return out, kept, removed


def classify_hits(R, path, text):
    pf = place_fn(path, text, R)
    hits = Analyzer(R).analyze(path, text, pf)
    for h in hits:
        if (h.cls == "letter" and h.place == "code" and h.kind in ("edit", "unsure")
                and not h.rule.startswith("letter:decided")):
            h.kind, h.new, h.rule, h.cls = "keep", h.old, "not:code identifier", "letter-not"
        if h.kind == "edit" and not h.decision:
            if emitted_of(R, path, h.place):
                h.decision = "D2-emitted"
            elif h.place == "string" and any(fr.search(path) and rx.search(text[max(0, h.a - 200):h.b + 200])
                                             for fr, rx in R.py_emitted):
                h.decision = "D2-emitted"
            elif h.place == "code":
                h.decision = "code"
    return hits


def apply_hits(text, hits, skip_decisions=False):
    edits = sorted([h for h in hits if h.kind == "edit" and h.new != h.old and
                    not (skip_decisions and h.decision)], key=lambda h: h.a)
    out, pos = [], 0
    for h in edits:
        if h.a < pos:
            raise ValueError(f"overlapping edits at {h.a}")
        out.append(text[pos:h.a])
        out.append(h.new)
        pos = h.b
    out.append(text[pos:])
    s = "".join(out)
    # a dropped block leaves no double blank line behind
    if any(h.cls == "drop" for h in edits):
        s = re.sub(r"(\r?\n)(?:[ \t]*\r?\n){2,}", lambda m: m.group(1) * 2 if "\r" not in m.group(0) else "\r\n\r\n",
                   s)
    return s


def dry_run(a):
    R = Rules(a.rules)
    base = git("rev-parse", "HEAD").strip()
    files, kept_files, removed = active_files(R)
    plan = {"base": base, "date": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
            "rules": {"path": str(R.path.relative_to(ROOT).as_posix()) if R.path.is_relative_to(ROOT) else str(R.path),
                      "sha256": sha(R.raw)},
            "files": [], "removals": [], "kept_files": dict(kept_files)}
    cnt, keepcnt, unsure, problems, decisions = Counter(), Counter(), [], [], defaultdict(list)
    area_cnt = Counter()
    reports = defaultdict(list)
    answers = []
    for f in files:
        b, t = read_text(f)
        hits = classify_hits(R, f, t)
        st = line_starts(t)
        for name, rid, rx, rfiles in R.report:
            if R.for_file(rfiles, f):
                for m in rx.finditer(mask_markers(t, Path(f).suffix)):
                    ln, col = line_col(st, m.start())
                    reports[rid].append({"file": f, "line": ln, "text": m.group(0),
                                         "context": line_at(t, st, ln).strip()[:200]})
        ch = []
        for h in sorted(hits, key=lambda h: h.a):
            ln, col = line_col(st, h.a)
            if h.kind == "problem":
                problems.append(f"{f}: {h.note}: {h.old!r}")
                continue
            if h.rule in ("not:decided", "letter:decided"):
                line = line_at(t, st, ln)
                answers.append({"file": f, "line": ln, "col": col, "letter": h.old,
                                "answer": "keep" if h.kind == "keep" else "board",
                                "context": (line[max(0, col - 70):col] + "[" + h.old + "]" +
                                            line[col + len(h.old):col + len(h.old) + 50]).strip()})
            if h.kind == "keep":
                keepcnt[(h.cls, h.rule)] += 1
                continue
            if h.kind == "unsure":
                unsure.append({"file": f, "line": ln, "col": col, "letter": h.old, "place": h.place,
                               "text": line_at(t, st, ln).strip()[:240], "note": h.note})
                continue
            e = {"line": ln, "col": col, "old": h.old, "new": h.new, "rule": h.rule, "place": h.place}
            if h.decision:
                e["decision"] = h.decision
                decisions[h.decision].append((f, ln, h.old, h.new, h.place, line_at(t, st, ln).strip()[:200]))
            ch.append(e)
            cnt[h.rule.split(":")[0] if not h.rule.startswith("letter") else "letter"] += 1
            area_cnt[area(f)] += 1
        if ch:
            entry = {"path": f, "sha256": sha(b)}
            for v, skip in (("", False), ("_skip", True)):
                new = apply_hits(t, hits, skip)
                entry["new_sha256" + v] = sha(new.encode("utf-8"))
                # the tokens answered `keep` per position (rules `decide:`): their places after the edits, for --scan
                pos, st2 = new_positions(t, hits, skip), line_starts(new)
                entry["kept_after" + v] = ["%d:%d" % line_col(st2, pos(h.a)) for h in hits
                                           if h.kind == "keep" and h.rule == "not:decided"]
            entry["changes"] = ch
            plan["files"].append(entry)
    for x in R.remove:
        p = x["path"]
        if p not in set(tracked()):
            problems.append(f"remove: {p} is not tracked")
        plan["removals"].append(x)
    unused = sorted(set(R.decide) - R.used_decide)
    plan["decide_unused"] = unused             # answers that met no letter (a file changed since: check them)
    plan["unsure"] = unsure
    plan["answers"] = answers
    plan["report"] = dict(reports)
    plan["problems"] = problems
    plan["decisions"] = {k: [{"file": f, "line": ln, "old": o, "new": n, "place": pl} for f, ln, o, n, pl, _ in v]
                         for k, v in decisions.items()}
    plan["counts"] = {"edits_by_rule": dict(cnt), "edits_by_area": dict(area_cnt),
                      "kept": {f"{c} / {r}": n for (c, r), n in sorted(keepcnt.items())},
                      "unsure": len(unsure), "files": len(plan["files"]), "removals": len(plan["removals"])}
    out = ROOT / a.out
    out.mkdir(parents=True, exist_ok=True)
    (out / "plan.yaml").write_text(yaml.safe_dump(plan, sort_keys=False, allow_unicode=True, width=200),
                                   encoding="utf-8")
    write_md(out, plan, R, decisions)
    nch = sum(len(x["changes"]) for x in plan["files"])
    print(f"oldnames dry run at {base[:7]}: {len(plan['files'])} files / {nch} changes "
          f"({dict(sorted(cnt.items()))}); decisions "
          f"{{{', '.join(f'{k}: {len(v)}' for k, v in sorted(decisions.items()))}}}; "
          f"unsure {len(unsure)}; removals {len(plan['removals'])}; kept {sum(keepcnt.values())}; "
          f"answers unused {len(unused)}; "
          f"problems {len(problems)}")
    for p in problems[:40]:
        print("PROBLEM:", p)
    print(f"plan: {a.out}/plan.yaml, plan.md, unsure.md")
    return 1 if problems else 0


def area(f):
    parts = f.split("/")
    if parts[0] == "pcb" and len(parts) > 2:
        k = parts[2]
        return "pcb/*/" + (k if "." in k else k + "/")
    return parts[0] + ("/" if len(parts) > 1 else "")


def write_md(out, plan, R, decisions):
    L = []
    w = L.append
    c = plan["counts"]
    nch = sum(len(x["changes"]) for x in plan["files"])
    w("# The old-name pass: the dry-run plan (tools/oldnames.py)\n")
    w(f"BASE {plan['base'][:7]}, {plan['date']}; rules `{plan['rules']['path']}` "
      f"(sha256 {plan['rules']['sha256'][:12]}); "
      f"the machine-readable plan: `plan.yaml` (the same entries, with every file's sha256 before / after).\n")
    w("## Summary\n")
    w(f"- **{c['files']} files edited, {nch} changes**; by rule: {c['edits_by_rule']}")
    w(f"- by area: {dict(sorted(c['edits_by_area'].items()))}")
    w(f"- **{c['removals']} files removed** (git rm, after the verified rebuild); unsure letters: {c['unsure']}; "
      f"problems: {len(plan['problems'])}")
    w(f"- kept whole (never read for edits): {plan['kept_files']}; kept tokens: {sum(c['kept'].values())} "
      f"(classes below)")
    dk = Counter(R.decide.values())
    w(f"- per-case answers in the rules (`decide:`, letters no rule settles, each read in its line): "
      f"{dk.get('board', 0)} board, {dk.get('keep', 0)} keep\n")
    w("Rule names: `sensor` / `land` / `short` = an old sensor / land-type / short camera name -> the current name; "
      "`letter:<context>` = a board letter in that context; `text:<name>` = an exact or pattern rewrite (`texts`, "
      "`phrases`); `drop:<name>` = a dated rename note removed; `decision:<name>` = an owner-decision item.\n")
    w("## Owner decisions (planned with the proposal; `--apply --skip-decisions` leaves them out)\n")
    for o in R.owner:
        w(f"### {o['id']}: {o['title']}\n")
        for k in ("where", "shows_in", "proposal", "alternatives", "effect", "default"):
            if o.get(k):
                w(f"- **{k.replace('_', ' ')}**: {o[k]}")
        items = decisions.get(o["id"], []) or decisions.get(o.get("plan_id", ""), [])
        rep = plan.get("report", {}).get(o["id"], [])
        if items:
            w(f"- planned edits ({len(items)}):")
            for f, ln, old, new, pl, line in items:
                w(f"  - `{f}:{ln}` [{pl}] `{old}` -> `{new[:60]}`: {line[:150]}")
        if rep:
            w(f"- occurrences ({len(rep)}, {o.get('report_label', 'not edited')}):")
            for r in rep:
                w(f"  - `{r['file']}:{r['line']}` `{r['text']}`: {r['context'][:150]}")
        w("")
    w("## Removals (git rm after the verified rebuild; history keeps them)\n")
    for x in plan["removals"]:
        w(f"- `{x['path']}`: {x['why']}")
    w("\n## Keep-list\n")
    w("Whole files (never edited):\n")
    for rx, why in R.keep_files:
        w(f"- `{rx.pattern}`: {why}")
    w("\nSpans kept in every place (a token inside one is counted, never rewritten):\n")
    for name, cls, rx, files in R.keep_spans:
        w(f"- {name} ({cls}){' in ' + str(files) if files else ''}: `{rx.pattern[:150]}`")
    w("\nKept tokens by class / rule:\n")
    for k, n in c["kept"].items():
        w(f"- {k}: {n}")
    w("\n## Context rules for the letters (`letter_board`: rewritten; `letter_not`: kept; checked first)\n")
    for name, rx, files, form in R.letter_board:
        w(f"- board `{name}`{' (' + str(files) + ')' if files else ''}{' form ' + form if form else ''}: "
          f"`{rx.pattern[:160]}`")
    for name, rx, files in R.letter_not:
        w(f"- not `{name}`{' (' + str(files) + ')' if files else ''}: `{rx.pattern[:160]}`")
    w(f"- list separator (a letter joined to a board letter is one too): `{R.list_sep.pattern}`\n")
    w("## Exact rewrites (`texts`) and pattern rewrites (`phrases`)\n")
    for e in R.texts:
        w(f"- `{e['file']}` ({e.get('name', '')}{', decision ' + e['decision'] if e.get('decision') else ''}): "
          f"{e.get('why', '')}")
        w(f"  - old: `{e['old'][:300]}`".replace("\n", " / "))
        w(f"  - new: `{e['new'][:300]}`".replace("\n", " / "))
    for name, rx, new, files, decision, why in R.phrases:
        w(f"- phrase `{name}`: `{rx.pattern}` -> `{new}` ({why})")
    for name, rx, files in R.drop_blocks:
        w(f"- drop `{name}`: `{rx.pattern[:120]}`")
    w("\n## Per-case answers (`decide:`): every letter no rule settled, read in its line (review these)\n")
    for u in plan.get("answers") or []:
        w(f"- `{u['file']}:{u['line']}:{u['col']}` **{u['answer']}**: {u['context']}")
    w("\n## Problems\n")
    for p_ in plan["problems"]:
        w(f"- {p_}")
    w("\n## Every change (file, line:col: old -> new, rule, place)\n")
    for x in plan["files"]:
        w(f"### {x['path']} ({len(x['changes'])})\n")
        for e in x["changes"]:
            d = f" **[{e['decision']}]**" if e.get("decision") else ""
            o = e["old"] if len(e["old"]) < 120 else e["old"][:117] + "..."
            w(f"- {e['line']}:{e['col']} `{o}` -> `{e['new'][:120]}` ({e['rule']}, {e['place']}){d}"
              .replace("\n", " / "))
        w("")
    (out / "plan.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    U = ["# Letters no rule settles (unsure): file:line:col, letter, place, the line\n",
         "Answer each in the rules file's `decide:` (`\"<file>:<line>:<col>\": board` or `keep`), or add a context "
         "rule; the next dry run re-plans.\n"]
    byf = defaultdict(list)
    for u in plan["unsure"]:
        byf[u["file"]].append(u)
    for f, us in byf.items():
        U.append(f"## {f} ({len(us)})\n")
        for u in us:
            U.append(f"- `{f}:{u['line']}:{u['col']}` {u['letter']} [{u['place']}] {u['text']}")
        U.append("")
    (out / "unsure.md").write_text("\n".join(U) + "\n", encoding="utf-8")


# =========================================================================================== apply / read-back
def load_plan(p):
    pp = Path(p) if Path(p).is_absolute() else ROOT / p
    if not pp.is_file():
        die(f"no plan {p}")
    return yaml.safe_load(pp.read_text(encoding="utf-8"))


def planned(hits, skip_decisions=False):
    """The edits apply_hits makes (sorted by position)."""
    return sorted([h for h in hits if h.kind == "edit" and h.new != h.old and not (skip_decisions and h.decision)],
                  key=lambda h: h.a)


def expected_yaml(old_text, edits):
    """The Python data the old YAML text should read as after the edits: every edit inside a scalar is mapped from its
    source position into the scalar's value (the source and the value aligned character by character: quotes, escapes
    and line folding are where they differ) and applied there; then the node tree is constructed. (data, problems)."""
    import difflib
    node = yaml.compose(old_text)
    problems = []
    if node is None:
        return None, problems
    scal = []

    def walk(n):
        if isinstance(n, yaml.ScalarNode):
            scal.append(n)
        elif isinstance(n, yaml.SequenceNode):
            for c in n.value:
                walk(c)
        elif isinstance(n, yaml.MappingNode):
            for k, v in n.value:
                walk(k)
                walk(v)
    walk(node)
    for n in scal:
        a, b = n.start_mark.index, n.end_mark.index
        inside = [e for e in edits if a <= e.a and e.b <= b]
        if not inside:
            continue
        if n.style in ("'", '"'):
            base, src = a + 1, old_text[a + 1:b - 1]
        else:
            base, src = a, old_text[a:b]
        ops = difflib.SequenceMatcher(None, src, n.value, autojunk=False).get_opcodes()
        val, out = n.value, []
        for e in inside:
            ra, rb = e.a - base, e.b - base
            hit = next(((j1 + ra - i1) for tag, i1, i2, j1, j2 in ops if tag == "equal" and i1 <= ra and rb <= i2),
                       None)
            if hit is None:
                problems.append(f"line {n.start_mark.line + 1}: edit {e.old!r} at {e.a} not found in the value")
                continue
            out.append((hit, hit + (rb - ra), e.new))
        for va, vb, new in sorted(out, reverse=True):
            val = val[:va] + new + val[vb:]
        n.value = val
        if n.tag == "tag:yaml.org,2002:str" or n.style is not None:
            continue
        n.tag = yaml.resolver.Resolver().resolve(yaml.ScalarNode, val, (True, False))
    c = yaml.SafeLoader("")
    return c.construct_document(node), problems


def readback(R, path, old_text, new_text, hits, skip_decisions):
    """'' when the new text reads as planned, else the reason. YAML: the new file's data = the old file's data with
    the planned edits made in the scalar values (structure, keys, types and every other value unchanged). Python:
    it parses, and the code tokens (outside comments / strings) are unchanged."""
    ext = Path(path).suffix
    edits = planned(hits, skip_decisions)
    if ext in (".yaml", ".yml"):
        try:
            want, probs = expected_yaml(old_text, edits)
            got = yaml.safe_load(new_text)
        except yaml.YAMLError as e:
            return f"YAML does not parse: {e}"
        if probs:
            return "; ".join(probs[:3])
        if want != got:
            diffs = []

            def walk(x, y, p):
                if len(diffs) > 4:
                    return
                if type(x) is not type(y):
                    diffs.append(f"{path_str(p)}: {type(x).__name__} -> {type(y).__name__}")
                elif isinstance(x, dict):
                    if list(x) != list(y):
                        diffs.append(f"{path_str(p)}: keys differ")
                    for k in x:
                        if k in y:
                            walk(x[k], y[k], p + [k])
                elif isinstance(x, list):
                    if len(x) != len(y):
                        diffs.append(f"{path_str(p)}: length {len(x)} -> {len(y)}")
                    for i, (u, v) in enumerate(zip(x, y)):
                        walk(u, v, p + [i])
                elif x != y:
                    diffs.append(f"{path_str(p)}: want {str(x)[:90]!r}, got {str(y)[:90]!r}")
            walk(want, got, [])
            return "data differs from the plan: " + "; ".join(diffs)
    if ext == ".py":
        try:
            ast.parse(new_text)
        except SyntaxError as e:
            return f"Python does not parse: {e}"
        if py_code_tokens(old_text) != py_code_tokens(new_text):
            return "Python code tokens changed (only comments / strings may change)"
    return ""


def new_positions(text, hits, skip_decisions=False):
    """offset in the old text -> offset in the new text (after the planned edits)."""
    import bisect
    edits = planned(hits, skip_decisions)
    ends, shift, acc = [], [], 0
    for e in edits:
        acc += len(e.new) - (e.b - e.a)
        ends.append(e.b)
        shift.append(acc)

    def f(i):
        k = bisect.bisect_right(ends, i) - 1
        return i + (shift[k] if k >= 0 else 0)
    return f


def apply(a):
    R = Rules(a.rules)
    plan = load_plan(a.apply)
    if sha(R.raw) != plan["rules"]["sha256"]:
        die("the rules file changed since the dry run: run the dry run again")
    if plan.get("problems"):
        die(f"the plan has {len(plan['problems'])} problems")
    fails, done, nch = [], 0, 0
    sel = [x for x in plan["files"] if a.part == "all" or (a.part == "docs") == x["path"].endswith(".md")]
    for x in sel:
        p = x["path"]
        b, t = read_text(p)
        if sha(b) != x["sha256"]:
            fails.append(f"{p}: differs from the plan (sha256): changed since the dry run")
            continue
        hits = classify_hits(R, p, t)
        new = apply_hits(t, hits, a.skip_decisions)
        if sha(new.encode("utf-8")) != x["new_sha256_skip" if a.skip_decisions else "new_sha256"]:
            fails.append(f"{p}: the rule gives another text than the plan")
            continue
        why = readback(R, p, t, new, hits, a.skip_decisions)
        if why:
            fails.append(f"{p}: read-back: {why}")
            continue
        # a second run of the rule finds nothing more to rewrite (decision items left out on purpose excepted)
        keys = x.get("kept_after_skip" if a.skip_decisions else "kept_after") or []
        saved = {k: v for k, v in R.decide.items() if k.startswith(p + ":")}
        for k in saved:
            del R.decide[k]
        R.decide.update({f"{p}:{k}": "keep" for k in keys})
        again = [h for h in classify_hits(R, p, new) if h.kind in ("edit", "unsure") and h.new != h.old and
                 not (a.skip_decisions and h.decision) and not h.cls == "drop"]
        for k in keys:
            R.decide.pop(f"{p}:{k}", None)
        R.decide.update(saved)
        if again:
            ln, col = line_col(line_starts(new), again[0].a)
            fails.append(f"{p}: a second run would still find {len(again)} tokens, e.g. {again[0].old!r} "
                         f"({again[0].rule}) at {ln}:{col}: {line_at(new, line_starts(new), ln).strip()[:120]}")
            continue
        (ROOT / p).write_bytes(new.encode("utf-8"))
        done += 1
        nch += sum(1 for e in x["changes"] if not (a.skip_decisions and e.get("decision")))
    for f in fails:
        print("FAIL:", f)
    print(f"apply --part {a.part}{' --skip-decisions' if a.skip_decisions else ''}: {done} of {len(sel)} files written "
          f"({nch} changes); {len(fails)} refused")
    return 1 if fails else 0


def remove(a):
    plan = load_plan(a.remove)
    paths = [x["path"] for x in plan["removals"]]
    have = set(tracked())
    miss = [p for p in paths if p not in have]
    if miss:
        die(f"not tracked (already removed?): {miss[:5]}")
    git("rm", "-q", "--", *paths)
    left = [p for p in paths if p in set(tracked())]
    print(f"remove: git rm {len(paths) - len(left)} of {len(paths)} files"
          + (f"; STILL TRACKED {left}" if left else ""))
    return 1 if left else 0


# =========================================================================================== scan
def scan(a):
    R = Rules(a.rules)
    files, kept_files, removed = active_files(R)
    # a file the plan edited: its `keep` answers move with the edits (kept_after*), by the file's state
    pp = Path(a.plan) if Path(a.plan).is_absolute() else ROOT / a.plan
    moved = 0
    if pp.is_file():
        for x in load_plan(a.plan).get("files") or []:
            f = x["path"]
            if not (ROOT / f).is_file():
                continue
            cur = sha((ROOT / f).read_bytes())
            keys = x.get("kept_after") if cur == x.get("new_sha256") else \
                x.get("kept_after_skip") if cur == x.get("new_sha256_skip") else None
            if keys is None:
                continue
            for k in [k for k in R.decide if k.startswith(f + ":")]:
                del R.decide[k]
            R.decide.update({f"{f}:{k}": "keep" for k in keys})
            moved += 1
    left, uns, keepcnt, dec_left = [], [], Counter(), []
    for f in files:
        _, t = read_text(f)
        st = line_starts(t)
        for h in classify_hits(R, f, t):
            ln, col = line_col(st, h.a)
            if h.kind == "keep":
                keepcnt[f"{h.cls} / {h.rule}"] += 1
            elif h.kind == "unsure":
                uns.append(f"{f}:{ln}:{col} {h.old} [{h.place}] {line_at(t, st, ln).strip()[:160]}")
            elif h.kind == "edit" and h.new != h.old and h.cls != "drop":
                (dec_left if h.decision else left).append(
                    f"{f}:{ln}:{col} {h.old!r} -> {h.new!r} ({h.rule}{', ' + h.decision if h.decision else ''}) "
                    f"{line_at(t, st, ln).strip()[:140]}")
            elif h.cls == "drop":
                left.append(f"{f}:{ln} dropped note block still there")
    print(f"oldnames --scan at {git('rev-parse', '--short', 'HEAD').strip()}: {len(files)} active files; "
          f"{moved} edited files read with the plan's moved answers; "
          f"({sum(kept_files.values())} kept whole: {dict(kept_files)}; {len(removed)} planned removals still tracked)")
    print(f"  kept tokens: {sum(keepcnt.values())}")
    for k, n in sorted(keepcnt.items()):
        print(f"    {n:6d}  {k}")
    for title, xs in (("left to rewrite", left), ("owner-decision items not applied", dec_left), ("unsure", uns)):
        print(f"  {title}: {len(xs)}")
        for x in xs[:a.list]:
            print("    " + x)
        if len(xs) > a.list:
            print(f"    ... {len(xs) - a.list} more")
    if removed:
        print(f"  planned removals still tracked: {len(removed)}")
        for x in removed[:a.list]:
            print("    " + x)
    bad = len(left) + len(uns) + (len(removed) if a.final else 0) + (len(dec_left) if a.final else 0)
    print(f"--scan: {'OK' if not bad else 'NOT CLEAN'} ({len(left)} left, {len(dec_left)} decision items, "
          f"{len(uns)} unsure, {len(removed)} removals pending)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--apply", metavar="PLAN")
    g.add_argument("--remove", metavar="PLAN")
    g.add_argument("--scan", action="store_true")
    ap.add_argument("--rules", default=RULES)
    ap.add_argument("--out", default=OUT_DIR)
    ap.add_argument("--skip-decisions", action="store_true")
    ap.add_argument("--part", choices=("all", "data", "docs"), default="all",
                    help="--apply: docs = the .md files, data = every other file (two commits), all = both")
    ap.add_argument("--final", action="store_true", help="--scan: decision items and pending removals count too")
    ap.add_argument("--list", type=int, default=60)
    ap.add_argument("--plan", default=f"{OUT_DIR}/plan.yaml", help="--scan: the plan (the moved `keep` answers)")
    a = ap.parse_args()
    if a.apply:
        sys.exit(apply(a))
    if a.remove:
        sys.exit(remove(a))
    if a.scan:
        sys.exit(scan(a))
    sys.exit(dry_run(a))


if __name__ == "__main__":
    main()
