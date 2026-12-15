---
aliases:
  - Difference
  - Differences
  - Set Differences
tags:
  - mathematics/sets
status: refined
date created: 2024-03-12T04:51:10
date modified: 2026-08-18T21:41:55
---

# Set Difference

## Definition

The [Set Difference](Set%20Difference.md) between two [Sets](Set.md) $A, B$ is defined as the [Set](Set.md) wherein the [Elements](Set%20Membership.md) are [included](Set%20Membership.md) in [Set](Set.md) $A$ but not in [Set](Set.md) $B$ [^1]

$$
A - B = \{ x: x \in A, x \not\in B\}
$$

> [!warning] Not Associative
> Unlike [Set Union](Set%20Union.md) and [Set Intersection](Set%20Intersection.md), the [Set Difference](Set%20Difference.md) is neither commutative nor associative. For example, with $A = B = C = \{ 1 \}$, $(A - B) - C = \emptyset$ but $A - (B - C) = \{ 1 \}$

## References

[^1]: Introduction to Algorithms, p. 1154
