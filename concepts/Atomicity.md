---
aliases:
  - Database Atomicity
tags:
  - database
status: refined
date created: 2026-08-21T21:40:47
date modified: 2026-08-21T21:42:56
---

# Atomicity

## Definition

[Atomicity](Atomicity.md) is the all-or-none requirement on a [Transaction](Transaction.md): either all of its operations are reflected in the [Database](Database.md), or none are. If a [Transaction](Transaction.md) fails partway, its partial effects must be undone so the [Database](Database.md) is restored to the state before it started. [^1]

## References

[^1]: Database System Concepts, Ch. 1.6.3, pp. 20-21
