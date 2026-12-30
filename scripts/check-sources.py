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


names, urls = [], []
with open(bib, encoding="utf-8") as f:
    for entry in re.split(r"^@", f.read(), flags=re.M)[1:]:
        fields = {k.lower(): v for k, v in re.findall(r"^\s*(\w+)\s*=\s*(.+?),?\s*$", entry, re.M)}
        # A short title such as "Data Structures (Quiwa)" replaces a title that several books share.
        short = clean(fields.get("shorttitle", ""))
        title = short if short.endswith(")") else clean(fields.get("title", ""))
        if title:
            names.append((title + edition(fields.get("edition", ""))).lower())
        if "url" in fields:
            urls.append(clean(fields["url"]))

total, unknown = 0, 0
for folder in ("concepts", "maps"):
    for name in sorted(os.listdir(os.path.join(vault, folder))):
        if not name.endswith(".md"):
            continue
        with open(os.path.join(vault, folder, name), encoding="utf-8") as f:
            citations = re.findall(r"^\[\^[^\]]+\]:\s*(.+)$", f.read(), re.M)
        for text in citations:
            total += 1
            known = any(re.match(re.escape(n) + r"(,|$| \()", text.lower()) for n in names)
            if not known and not any(u in text for u in urls):
                unknown += 1
                print(f"{folder}/{name}: {text}")

print(f"{unknown} of {total} citations are not in {os.path.basename(bib)}")
sys.exit(1 if unknown else 0)
