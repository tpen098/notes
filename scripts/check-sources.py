"""List citations that do not match references.bib. Usage: check-sources.py VAULT BIB"""
import os
import re
import sys

vault, bib = sys.argv[1:3]
ORDINALS = "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth".split()


def clean(text):
    text = re.sub(r"\\([&%_#$])", r"\1", text).replace("{", "").replace("}", "")
    return re.sub(r"\s+", " ", text).strip().strip('"')


def edition(text):
    word = clean(text).lower().split(" ")[0]
    number = re.match(r"\d+", word)
    n = int(number[0]) if number else ORDINALS.index(word) + 1 if word in ORDINALS else 1
    suffix = "th" if 10 <= n % 100 <= 20 else {1: "st", 2: "nd", 3: "rd"}.get(n % 10, "th")
    return f", {n}{suffix} ed." if n > 1 else ""


names, titles = set(), []
with open(bib, encoding="utf-8") as f:
    for entry in re.split(r"^@", f.read(), flags=re.M)[1:]:
        fields = {k.lower(): v for k, v in re.findall(r"^\s*(\w+)\s*=\s*(.+?),?\s*$", entry, re.M)}
        if entry.lower().startswith(("incollection", "inbook")):
            continue  # chapters are cited by their book
        title = clean(fields.get("title", "")).lower()
        short = clean(fields.get("shorttitle", "")).lower()
        author = clean(fields.get("author", "")).lower().split(" and ")[0].split(",")[0]
        ed = edition(fields.get("edition", ""))
        names.add(f"{title} ({author}){ed}")
        if short.endswith(")"):
            names.add(short + ed)
        else:
            titles.append((title, ed))

# A title that several books share needs its author, as in "Precalculus (OpenStax)".
shared = [title for title, _ in titles]
names |= {title + ed for title, ed in titles if title and shared.count(title) == 1}

total, unknown = 0, 0
for folder in ("concepts", "maps"):
    for name in sorted(os.listdir(os.path.join(vault, folder))):
        if not name.endswith(".md"):
            continue
        with open(os.path.join(vault, folder, name), encoding="utf-8") as f:
            citations = re.findall(r"^\[\^[^\]]+\]:\s*(.+)$", f.read(), re.M)
        for text in citations:
            total += 1
            # Web sources are links, so compare their link text.
            cited = re.sub(r"^\[([^\]]+)\]\([^)]*\)", r"\1", text).replace("_", "").lower()
            if not any(re.match(re.escape(n) + r"(,|$| \(| by )", cited) for n in names):
                unknown += 1
                print(f"{folder}/{name}: {text}")

print(f"{unknown} of {total} citations are not in {os.path.basename(bib)}")
sys.exit(1 if unknown else 0)
