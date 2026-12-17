#!/usr/bin/env python3
"""Собирает заметки из grammar/*.md в docs/notes.js, откуда их читает сайт. Запускать после правки заметок."""
import json, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: re.sub(r"\A---\n.*?\n---\n", "", p.read_text(encoding="utf-8"), flags=re.S).strip()

groups = []
for line in read(root / "grammar/Grammar index.md").splitlines():
    if line.startswith("## "):
        groups.append({"title": line[3:], "notes": []})
    elif m := re.search(r"\[\[(.+?)\]\]", line):
        groups[-1]["notes"].append(m[1])

names = [n for g in groups for n in g["notes"]]
files = {p.stem for p in (root / "grammar").glob("*.md")} - {"Grammar index"}
if set(names) != files:
    raise SystemExit(f"Grammar index.md не совпадает с файлами: {sorted(set(names) ^ files)}")

text = {n: read(root / f"grammar/{n}.md") for n in names}
out = "// Создано tools/build_notes.py из grammar/*.md, руками не править\n"
out += f"const NOTE_GROUPS = {json.dumps(groups, ensure_ascii=False)};\n"
out += f"const NOTES = {json.dumps(text, ensure_ascii=False, indent=0)};\n"
(root / "docs/notes.js").write_text(out, encoding="utf-8")
print(f"docs/notes.js: {len(text)} заметок")
