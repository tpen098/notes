---
aliases: [Transaction Management, Transaction Manager, Transaction Managers, Transaction Management Module, Transaction Management Modules]
tags: [database]
status: refined
date created: Friday, August 21st 2026, 8:55:55 pm
date modified: Sunday, August 23rd 2026, 11:56:40 am
---

# Transaction Management

## Definition

The [Transaction Manager](Transaction%20Management.md) is a module of the [Database Engine](Database%20Engine.md) for handling [Transactions](Transaction.md). [^1]

## Components

### Concurrency-Control Manager

This is responsible for controlling the interaction among concurrent [Transactions](Transaction.md) to ensure [Database Consistency](Consistency.md). [^1]

### Recovery Manager

This is responsible for performing failure recovery, ensuring both [Atomicity](Atomicity.md) and [Database Durability](Durability.md). [^1]

## References

[^1]: Database System Concepts, Ch. 1.6.3, pp. 20-21
