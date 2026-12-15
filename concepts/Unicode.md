---
aliases:
  - UCS-2
  - UCS-2 Standard
tags:
  - language
status: refined
date created: Wednesday, September 30th 2026, 10:58:05 pm
date modified: Wednesday, September 30th 2026, 10:58:06 pm
---

# Unicode

## Definition

The UCS-2 Standard, published by the Unicode Consortium in 1991, is a sixteen-bit [Character](Character%20Type.md) Code System that is often called [Unicode](Unicode.md). Its first 128 characters are identical to those of [ASCII](ASCII.md). [^1] [^2]

> [!NOTE]
> The [Unicode](Unicode.md) standard itself has since outgrown sixteen bits: its code points range from U+0000 to U+10FFFF, and they are encoded with UTF-8, UTF-16, or [UTF-32](UTF-32.md). UCS-2 can only represent the Basic Multilingual Plane (U+0000 to U+FFFF). [^3]


## References
[^1]: [Unicode System](https://unicode.org/about.html)
[^2]: Concepts of Programming Languages, Ch. 6.2.3, p. 265
[^3]: The Unicode Standard, Core Specification, Ch. 2.4 (Code Points and Characters) and Ch. 2.5 (Encoding Forms), https://www.unicode.org/versions/latest/