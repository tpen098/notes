---
aliases:
  - Database Atomicity
tags:
  - database
status: refined
date created: Friday, August 21st 2026, 9:40:47 pm
date modified: Friday, August 21st 2026, 9:42:56 pm
---

# Atomicity

## Definition

[Atomicity](Atomicity.md) is the all-or-none requirement on a [Transaction](Transaction.md): either all of its operations are reflected in the [Database](Database.md), or none are. If a [Transaction](Transaction.md) fails partway, its partial effects must be undone so the [Database](Database.md) is restored to the state before it started. [^1]

## References

[^1]: Database System Concepts, Ch. 1.6.3, pp. 20-21
