---
aliases: [Ordered Pair, Ordered Pairs, Tuples]
tags: [mathematics/sets, data-type]
status: refined
date created: 2024-03-12T20:59:34
date modified: 2026-09-30T23:15:17
---

# Tuple

## Definition

A [Tuple](Tuple.md) $\mathcal{T}$ is an ordered list of [Elements](Set%20Membership.md) $(t_{1}, t_{2}, \dots, t_{n})$; unlike a [Set](Set.md), the order of the [Elements](Set%20Membership.md) matters, so $(a, b) \neq (b, a)$ when $a \neq b$. An $n$-tuple can also be viewed as a [Finite Sequence](Finite%20Sequence.md) of length $n$. Formally, an [Ordered Pair](Tuple.md) is defined as the following [Set](Set.md), and longer tuples can be defined inductively from ordered pairs [^1]

$$
(a, b) = \{ a, \{ a, b \} \}
$$

> [!NOTE]
> A common [Tuple](Tuple.md) is a [Tuple](Tuple.md) with two elements $(a, b)$ called an [Ordered Pair](Tuple.md)

A [Tuple](Tuple.md) is similar to a [Record](Record.md) except the elements are not named. [^2]

[^1]: Introduction to Algorithms, 4th ed., pp. 1156-1157
[^2]: Concepts of Programming Languages, 11th ed., Ch. 6, pp. 292-293
