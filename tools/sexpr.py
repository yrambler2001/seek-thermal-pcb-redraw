"""S-expression reader / writer for KiCad files (schematics, symbol libraries, boards).

Representation: a list is a Python list; a quoted string is `str`; a bare token (keyword, number as written, yes / no)
is `Sym` (a str subclass). Numbers written by us are Python int / float (written with up to 4 decimals). Stock library
symbols round-trip unchanged (quoted stays quoted, bare stays bare). No KiCad import; no decisions are made here.
"""
from __future__ import annotations

import re


class Sym(str):
    """A bare (unquoted) token."""


_TOK = re.compile(r'\s*(?:(\()|(\))|"((?:[^"\\]|\\.)*)"|([^\s()"]+))', re.S)


def _unescape(s: str) -> str:
    out, i = [], 0
    while i < len(s):
        c = s[i]
        if c == "\\" and i + 1 < len(s):
            n = s[i + 1]
            out.append({"n": "\n", "t": "\t", "\\": "\\", '"': '"'}.get(n, "\\" + n))
            i += 2
        else:
            out.append(c)
            i += 1
    return "".join(out)


def parse(text: str):
    """The first (outermost) list of a KiCad file."""
    stack, cur = [], []
    pos, n = 0, len(text)
    while pos < n:
        m = _TOK.match(text, pos)
        if not m:
            if text[pos:].strip() == "":
                break
            raise ValueError(f"bad token at {pos}: {text[pos:pos + 40]!r}")
        pos = m.end()
        if m.group(1):
            stack.append(cur)
            cur = []
        elif m.group(2):
            if not stack:
                raise ValueError(f"unbalanced ')' at {pos}")
            done = cur
            cur = stack.pop()
            cur.append(done)
        elif m.group(3) is not None:
            cur.append(_unescape(m.group(3)))
        else:
            cur.append(Sym(m.group(4)))
    if stack:
        raise ValueError("unbalanced parentheses")
    return cur[0] if len(cur) == 1 else cur


def num(v) -> str:
    if isinstance(v, bool):
        return "yes" if v else "no"
    if isinstance(v, int):
        return str(v)
    s = f"{v:.4f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def atom(v) -> str:
    if isinstance(v, Sym):
        return str(v)
    if isinstance(v, (bool, int, float)):
        return num(v)
    return '"' + str(v).replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'


def S(head, *items) -> list:
    """A list with a bare head: S("at", 1, 2, 0) -> (at 1 2 0)."""
    return [Sym(head)] + list(items)


def dump(x, ind: int = 0) -> str:
    """KiCad-like layout: a list of atoms on one line; a list with sub-lists one child per line (tabs)."""
    if not isinstance(x, list):
        return atom(x)
    if all(not isinstance(c, list) for c in x) or (x and x[0] == "pts" and len(x) <= 3) or \
            (x and x[0] in ("xy", "at", "start", "end", "mid", "center", "size", "color")):
        return "(" + " ".join(dump(c) for c in x) + ")"
    out = "(" + atom(x[0])
    i = 1
    while i < len(x) and not isinstance(x[i], list):
        out += " " + atom(x[i])
        i += 1
    for c in x[i:]:
        out += "\n" + "\t" * (ind + 1) + dump(c, ind + 1)
    return out + "\n" + "\t" * ind + ")"


def find(x, key):
    """First child list whose head is `key` (None if there is none)."""
    for c in x:
        if isinstance(c, list) and c and c[0] == key:
            return c
    return None


def find_all(x, key) -> list:
    return [c for c in x if isinstance(c, list) and c and c[0] == key]


def walk(x):
    """Every list in the tree (depth first), the root included."""
    if isinstance(x, list):
        yield x
        for c in x:
            yield from walk(c)
