---
aliases: [Search]
tags: [computational-thinking]
status: refined
date created: Thursday, March 14th 2024, 11:36:52 am
date modified: Sunday, August 23rd 2026, 12:07:17 pm
---

# Search Operation

## Definition

A [Search Operation](Search%20Operation.md) $SEARCH(S, k)$ is a [Query Operation](Query%20Operation.md) on a given [Data Structure](Data%20Structure.md) $S$ with [Argument](Function.md) [Key](Record.md) $k$ that returns a [Pointer](Pointer.md) to a [Record](Record.md) of the [Data Structure](Data%20Structure.md) $x$ such that $x.key = k$. If the [Record](Record.md) is not found in the [Data Structure](Data%20Structure.md), it returns an [Empty Pointer](Pointer.md) $NIL$ [^1]

> [!NOTE]
> A variation of the [Search Operation](Search%20Operation.md) for a [Data Structure](Data%20Structure.md) $S$ that contains general [Elements](Set%20Membership.md) $x$ would search for the [Element](Set%20Membership.md) itself by value $x.value = k$ or the [Element](Set%20Membership.md) itself $x = k$

## References

[^1]: Introduction to Algorithms, Part III Introduction, p. 250
