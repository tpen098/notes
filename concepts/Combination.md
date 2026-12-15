---
aliases:
  - Combinations
tags:
  - mathematics/combinatorics
status: refined
date created: Wednesday, March 13th 2024, 12:03:18 pm
date modified: Wednesday, March 13th 2024, 12:12:16 pm
---

## Definition

A [Combination](Combination.md) of a [Set](Set.md) with length $n$ is a [Subset](Subset.md) of $S$ with length $k$ [^1]

> [!example]
> Given a [Set](Set.md) $S = \{ a, b, c, d \}$ then $S$ has six possible [Combinations](Combination.md) with length $k=2$
> 
> $$
> ab, ac, ad, bc, bd, cd
> $$ 

> [!note] Difference between [Permutation](Permutation.md) 
> The main difference between a [Permutation](Permutation.md) and the [Combination](Combination.md) is that the order doesn't matter in the [Combination](Combination.md) since it is a [Set](Set.md) but a [Permutation](Permutation.md) is a [Finite Sequence](Finite%20Sequence.md) so the order does matter.

## Possible Variations

For a given [Set](Set.md) $S$ of length $n$, the number of possible [Combinations](Combination.md) $s$ with length $k$ using the [Binomial Coefficient](Binomial%20Coefficient.md) as shown[^1]

$$
s = \frac{n!}{k!(n - k)!} = {n \choose k} = {n \choose n - k}
$$

## References

[^1]: Introduction to Algorithms, p. 1180
