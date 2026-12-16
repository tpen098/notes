---
tags: [report]
status: draft
date: "{{date}}"
---

# {{title}}

[LaTeX source](main.tex) · [Bibliography](references.bib) · [PDF](report.pdf)

## Question

<!-- What decision or question should this report address? -->

## Working Notes

<!-- Link relevant concepts and maps here. Only the LaTeX source goes into the PDF. -->

## Next

- [ ]

## Journal Entries

```base
filters:
  and:
    - file.inFolder("journal")
    - file.ext == "md"
    - file.hasLink(this.file)
views:
  - type: table
    name: Entries
    order:
      - file.name
      - file.mtime
    sort:
      - property: file.mtime
        direction: DESC
```
