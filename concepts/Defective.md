---
aliases: []
tags: [linear-algebra]
date created: Monday, October 17th 2022, 10:17:17 pm
date modified: Sunday, August 16th 2026, 11:29:59 pm
---

# Defective

## Definition

A [Square Matrix](unrefined/Square%20Matrix.md) is [Defective](Defective.md) if it possesses fewer than $n$ [Linearly Independent](Linear%20Independence.md) [Eigenvectors](Eigenvalue%20Equation.md).

> [!warning]
> A non-defective matrix does not necessarily require $n$ distinct [Eigenvalues](Eigenvalue%20Equation.md) but it does require that the [Eigenvectors](Eigenvalue%20Equation.md) form a basis of $\mathbb{R}^n$.

## Algebraic Multiplicity of a Defective Matrix

A [Defective](Defective.md) [Square Matrix](unrefined/Square%20Matrix.md) has at least one [Eigenvalue](Eigenvalue%20Equation.md) $\lambda_i$ with an [Algebraic Multiplicity](Algebraic%20Multiplicity.md) $m > 1$

## Geometric Multiplicity of a Defective Matrix

For such an eigenvalue $\lambda_i$, the [Geometric Multiplicity](Geometric%20Multiplicity.md) of $\lambda_i$ is less than its algebraic multiplicity $m$, so the dimensions of the eigenspaces sum to less than $n$.

## References

1. Mathematics for Machine Learning, Ch.4, p. 111
