---
aliases: [Mapping Cardinalities, Cardinality Ratio, Cardinality Ratios]
tags: [database]
date created: Wednesday, September 2nd 2026, 1:58:00 pm
date modified: Wednesday, September 2nd 2026, 2:53:23 pm
---

# Mapping Cardinality

## Definition

A [[Mapping Cardinality]] expresses the number of [[Entity|Entities]] to which another [[Entity]] can be associated via a [[Relationship Set]] [^1]

> [!NOTE] Directions
> In E-R diagrams, a directed line ($\rightarrow$) is drawn from the [[Relationship Set]] to the "one" side: an arrow pointing to [[Entity Set]] $B$ means each [[Entity]] on the other side is associated with at most one [[Entity]] of $B$. An undirected line (—) means there is no such limit (any number, zero or more). E.g. an arrow from *advisor* to *instructor* and a plain line to *student* means a student has at most one advisor, while an instructor may advise many students. [^1]

## References
[^1]: Database System Concepts, Ch. 6.4, pp. 252, 254-255
