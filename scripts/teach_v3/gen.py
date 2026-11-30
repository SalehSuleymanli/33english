"""Generate src/content/teach/dayNN.ts from the translation-first data (teach_v3/a.py, b.py, c.py)."""
import json
import sys

sys.path.insert(0, "scripts/teach_v3")
from a import DAYS as A  # noqa: E402
from b import DAYS as B  # noqa: E402
from c import DAYS as C  # noqa: E402

J = lambda s: json.dumps(s, ensure_ascii=False)  # noqa: E731
loc = lambda p: f"{{ az: {J(p[0])}, ru: {J(p[1])} }}"  # noqa: E731

TITLES = {
    "goal": ("Məqsəd", "Цель"),
    "formula": ("Formula", "Формула"),
    "translate": ("Tərcümə ilə", "Через перевод"),
    "forms": ("Bütün formalar", "Все формы"),
    "examples": ("Nümunələr", "Примеры"),
    "mistakes": ("Tipik səhvlər", "Типичные ошибки"),
}


def examples(rows):
    return "{ kind: \"examples\", items: [\n" + "".join(
        f"            {{ en: {J(en)}, az: {J(az)}, ru: {J(ru)} }},\n" for en, az, ru in rows) + "          ] }"


def section(n, sid, blocks):
    az, ru = TITLES[sid]
    return (f"    {{\n      id: {J(sid)},\n      title: {{ az: {J(f'{n}. {az}')}, ru: {J(f'{n}. {ru}')} }},\n      blocks: [\n"
            + "".join(f"        {b},\n" for b in blocks) + "      ],\n    },\n")


def gen(d):
    day = d["day"]
    secs = []
    goal = [f'{{ kind: "p", text: {loc(d["goal"])} }}']
    if d.get("tip"):
        goal.append(f'{{ kind: "tip", text: {loc(d["tip"])} }}')
    secs.append(("goal", goal))
    fblocks = []
    for f in d["formulas"]:
        label, parts, ex = f
        ps = ", ".join(f"{{ text: {J(t)}, role: {J(r)}, note: {loc((a, b))} }}" for t, r, a, b in parts)
        fblocks.append(f'{{ kind: "formula", label: {loc(label)}, parts: [{ps}], example: {J(ex)} }}')
    secs.append(("formula", fblocks))
    secs.append(("translate", [f'{{ kind: "p", text: {loc(d["tr_intro"])} }}', examples(d["tr"])]))
    head = ", ".join(loc(h) for h in d["head"])
    rows = ", ".join("[" + ", ".join(J(c) for c in r) + "]" for r in d["rows"])
    secs.append(("forms", [f"{{ kind: \"table\", head: [{head}], rows: [{rows}] }}"]))
    secs.append(("examples", [examples(d["ex"])]))
    mis = ", ".join(f"{{ wrong: {J(w)}, right: {J(r)}, why: {loc((a, b))} }}" for w, r, a, b in d["mis"])
    secs.append(("mistakes", [f'{{ kind: "mistakes", items: [{mis}] }}']))
    body = "".join(section(i + 1, sid, bl) for i, (sid, bl) in enumerate(secs))
    recap = "".join(f"    {loc(r)},\n" for r in d["recap"])
    ts = (f'import type {{ Teach }} from "./types";\n\nexport const TEACH_{day:02d}: Teach = {{\n  day: {day},\n'
          f"  summary: {loc(d['summary'])},\n  sections: [\n{body}  ],\n  recap: [\n{recap}  ],\n}};\n")
    open(f"src/content/teach/day{day:02d}.ts", "w", encoding="utf-8").write(ts)


days = A + B + C
for d in days:
    gen(d)
print("generated", sorted(d["day"] for d in days))
