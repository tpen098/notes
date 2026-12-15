---
tags: [linear-algebra]
status: refined
aliases: [Linearly Independent]
date created: Thursday, September 15th 2022, 9:29:31 pm
date modified: Friday, August 21st 2026, 10:08:08 am
---

# Linear Independence

## Definition of Dependency

Consider a [Vector Space](Vector%20Space.md) $V$ with $k \in \mathbb{N}$ and $x_1, \ldots, x_k \in V$. If there is a non-trivial [Linear Combination](Linear%20Combination.md) such that $\bf{0} = \sum_{i=1}^k \lambda_i x_i$ with at least one $\lambda_i \neq 0$, the [Vectors](Vector%20Space.md) are [Linearly Dependent](Linear%20Independence.md)

## Definition of Independence

If only the trivial solution exists $\lambda_1 = \ldots = \lambda_k = 0$, then the vectors are [Linearly Independent](Linear%20Independence.md)

> [!tip]
> A practical way to check if vectors are linearly independent is to use [Gaussian Elimination](Elementary%20Transformations.md#Gaussian%20Elimination). Write all the vectors as columns of a new matrix. All the vectors are linearly independent if and only if all columns are [pivot columns](Matrix.md#Pivot).

## References

1. Mathematics for Machine Learning, Ch.2, pp. 40-44
2. Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.2, p. 1220
