---
aliases: []
tags: [linear-algebra]
date created: Wednesday, October 19th 2022, 3:56:56 pm
date modified: Thursday, August 20th 2026, 6:42:05 pm
---

# Diagonalizable

## Definition

A [Square Matrix](unrefined/Square%20Matrix.md) $A$ is [Diagonalizable](Diagonalizable.md) if it is [Similar](Similar.md) to a [Diagonal Matrix](Diagonal%20Matrix.md). In other words, if there exists an invertible [Square Matrix](unrefined/Square%20Matrix.md) $P$ such that the following holds then [Matrix](Matrix.md) $A$ is [Diagonalizable](Diagonalizable.md).

$$
D = P^{-1}AP
$$

## Diagonalizability of Symmetric Matrices

All [Symmetric Matrices](unrefined/Symmetric%20Matrix.md) are [Diagonalizable](Diagonalizable.md)

## Diagonalizability of Defective Matrices

A [Square Matrix](unrefined/Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$ is [Diagonalizable](Diagonalizable.md) if and only if it is not [Defective](Defective.md), i.e. if and only if its [Eigenvectors](Eigenvalue%20Equation.md) form a [Basis](Basis.md) of $\mathbb{R}^n$.

## References

1. Mathematics for Machine Learning, Ch.4, pp. 116-117
