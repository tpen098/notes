---
aliases:
  - Permutations
tags:
  - mathematics/combinatorics
status: refined
date created: Wednesday, March 13th 2024, 11:52:33 am
date modified: Wednesday, March 13th 2024, 12:03:10 pm
---

## Definition

A [Permutation](Permutation.md) of a finite [Set](Set.md) $S$ is a [Finite Sequence](Finite%20Sequence.md) of all of the [Elements](Set%20Membership.md) of $S$, with each [Element](Set%20Membership.md) only appearing once [^1]

> [!example]
> Given a [Set](Set.md) $S = \{ a, b, c \}$ then $S$ has six possible [Permutations](Permutation.md) 
> 
> $$
> abc, acb, bac, bca, cab, cba
> $$ 

Furthermore, a [Permutation](Permutation.md) can have a length $k$ smaller than the [Cardinality](Set%20Cardinality.md) of the [Set](Set.md) $n = \lvert S \rvert$ [^1]

> [!example]
> Given a [Set](Set.md) $S = \{ a, b, c, d \}$ then $S$ has twelve possible [Permutations](Permutation.md) of length $k=2$
> 
> $$
> ab, ac, ad, ba, bc, bd, ca, cb, cd, da, db, dc
> $$

## Possible Variations

For a given [Set](Set.md) $S$ of length $n$, the number of possible [Permutations](Permutation.md) $p$ with length $k$ is defined using the [Factorial](Factorial.md) as the following [^1]

$$
p = \frac{n!}{(n - k)!}
$$

## References

[^1]: Introduction to Algorithms, pp. 1179-1180
