---
aliases:
  - Ranks
  - Matrix Rank
  - Matrix Ranks
tags:
  - linear-algebra
date created: Thursday, September 15th 2022, 10:37:07 pm
date modified: Friday, August 21st 2026, 2:41:31 pm
---

# Rank

## Definition

The number of [linearly independent](../Linear%20Independence.md) columns of a [matrix](../Matrix.md) $A \in \mathbb{R}^{(m \times n)}$, or the number of linearly independent rows is called the [Rank](Rank.md) of $A$

$$
rk(A)
$$

## Invariance on Matrix Trace

$$rk(A) = rk(A^{\top})$$

## Matrix Inversion

[Matrix inversion](../Matrix%20Inverse.md) can only be done ($A$ is invertible) if and only if $rk(A) = n$

## References

1. Mathematics for Machine Learning, Ch.2, pp. 47-48
