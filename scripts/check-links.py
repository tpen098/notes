"""Report broken links between files in the vault. Usage: check-links.py VAULT"""
import os
import re
import sys
from urllib.parse import unquote

vault = os.path.abspath(sys.argv[1])
skip = {".git", ".obsidian", ".publish", "vault-config", "templates", "node_modules"}
notes, names = [], set()
for folder, dirs, files in os.walk(vault):
    dirs[:] = [d for d in dirs if d not in skip]
    for name in files:
        names.update({name.lower(), os.path.splitext(name)[0].lower()})
        if name.endswith(".md"):
            notes.append(os.path.join(folder, name))

broken = 0
for note in notes:
    with open(note, encoding="utf-8") as f:
        text = re.sub(r"```.*?```|`[^`\n]*`", "", f.read(), flags=re.S)
    targets = [(t, False) for t in re.findall(r"\]\(<?((?:[^()<>]|\([^()]*\))+?)>?(?:\s+\"[^\"]*\")?\)", text)]
    targets += [(t, True) for t in re.findall(r"\[\[([^\]|#]+)", text)]
    for target, wiki in targets:
        if re.match(r"[a-z][a-z0-9+.-]*:", target, re.I) or target.startswith("#"):
            continue
        path = unquote(target.split("#")[0])
        found = (
            path.rstrip("\\").split("/")[-1].lower() in names
            if wiki
            else os.path.exists(os.path.join(os.path.dirname(note), path))
        )
        if not found:
            broken += 1
            print(f"{os.path.relpath(note, vault)}: {target}")

print(f"{broken} broken links in {len(notes)} notes")
sys.exit(1 if broken else 0)
