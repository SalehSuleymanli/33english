"""Take lesson files apart and put them back together (used for the course rebuild).

parse(path)        -> ordered dict: key -> raw TS text of the value
items(raw)         -> list of raw element texts of an array literal
write(path, day, fields) -> writes a lesson file
"""
import re
from collections import OrderedDict

KEYS = ["day", "stage", "frame", "title", "objective", "builds_on", "outcome", "minutes", "explanation", "patterns",
        "examples", "forms", "mistakes", "guided", "practice", "vocabulary", "dialogue", "review"]


def _scan(s, i, closers):
    """Return index just after the value starting at i (stops at a top-level ',' or closer)."""
    depth = 0
    q = None
    while i < len(s):
        c = s[i]
        if q:
            if c == "\\":
                i += 2
                continue
            if c == q:
                q = None
        elif c in "\"'`":
            q = c
        elif c in "[{(":
            depth += 1
        elif c in "]})":
            if depth == 0:
                return i
            depth -= 1
        elif c == "," and depth == 0:
            return i
        i += 1
    return i


def parse(path):
    s = open(path, encoding="utf-8").read()
    start = s.index("= {", s.index("const day")) + 3
    out = OrderedDict()
    i = start
    while True:
        m = re.compile(r"\s*([a-z_]+): ").match(s, i)
        if not m:
            break
        k = m.group(1)
        j = _scan(s, m.end(), "}")
        out[k] = s[m.end():j].strip()
        i = j + 1
    return out


def items(raw):
    raw = raw.strip()
    assert raw[0] == "[" and raw[-1] == "]", raw[:40]
    inner = raw[1:-1]
    res, i = [], 0
    while i < len(inner):
        while i < len(inner) and inner[i] in " \n\t,":
            i += 1
        if i >= len(inner):
            break
        j = _scan(inner, i, "]")
        res.append(inner[i:j].strip())
        i = j + 1
    return res


def arr(elems, indent="    "):
    return "[\n" + "".join(f"{indent}{e},\n" for e in elems) + "  ]"


def reid(elem, new_id):
    return re.sub(r'id: "[^"]+"', f'id: "{new_id}"', elem, count=1)


def write(path, day, f):
    name = f"day{day:02d}"
    body = []
    for k in KEYS:
        if k not in f or f[k] is None:
            continue
        v = f[k]
        if isinstance(v, list):
            v = arr(v)
        body.append(f"  {k}: {v},")
    open(path, "w", encoding="utf-8").write(
        f'import type {{ Lesson }} from "../types";\n\nconst {name}: Lesson = {{\n' + "\n".join(body) + f"\n}};\n\nexport default {name};\n"
    )


def js(s):
    import json
    return json.dumps(s, ensure_ascii=False)


def obj(**kw):
    import json
    parts = []
    for k, v in kw.items():
        if v is None:
            continue
        parts.append(f"{k}: {json.dumps(v, ensure_ascii=False)}")
    return "{ " + ", ".join(parts) + " }"


def guided(goal, steps, result):
    """steps: list of (label, role, options, answer, why)."""
    lines = [f"    goal: {js(goal)},", "    steps: ["]
    for (label, role, options, answer, why) in steps:
        lines.append("      " + obj(label=label, role=role, options=options, answer=answer, why=why) + ",")
    lines += ["    ],", f"    result: {js(result)},"]
    return "{\n" + "\n".join(lines) + "\n  }"


def dialogue(title, setting, lines, focus):
    out = [f"    title: {js(title)},", f"    setting: {js(setting)},", "    lines: ["]
    for sp, ln in lines:
        out.append("      " + obj(speaker=sp, line=ln) + ",")
    out += ["    ],", f"    focus: {js(focus)},"]
    return "{\n" + "\n".join(out) + "\n  }"


def pattern(name, slots):
    s = [f'      {{ label: {js(a)}, role: {js(b)}, text: {js(c)} }},' for a, b, c in slots]
    return "{\n      name: " + js(name) + ",\n      slots: [\n" + "\n".join("  " + x for x in s) + "\n      ],\n    }"
