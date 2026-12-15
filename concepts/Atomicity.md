---
aliases:
  - Database Atomicity
tags:
  - database
date created: Friday, August 21st 2026, 9:40:47 pm
date modified: Friday, August 21st 2026, 9:42:56 pm
---

# Atomicity

## Definition

[[Atomicity]] is the all-or-none requirement on a [[Transaction]]: either all of its operations are reflected in the [[Database]], or none are. If a [[Transaction]] fails partway, its partial effects must be undone so the [[Database]] is restored to the state before it started. [^1]

## References

[^1]: Database System Concepts, Ch. 1.6.3, pp. 20-21
