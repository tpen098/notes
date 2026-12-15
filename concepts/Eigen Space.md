---
aliases: [Eigen Spaces]
tags: [linear-algebra]
status: refined
date created: 2022-10-17T21:06:35
date modified: 2026-08-20T18:21:28
---

# Eigen Space

## Definition

For a [Square Matrix](Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$, the set of all [Eigenvectors](Eigenvalue%20Equation.md) of $A$ associated with an [Eigenvalue](Eigenvalue%20Equation.md) $\lambda$ [Spans](Span.md) a [Vector Subspace](Vector%20Subspace.md) of $\mathbb{R}^n$ called the Eigen Space

## Solution Space

If $\lambda$ is an [Eigenvalue](Eigenvalue%20Equation.md) of [Square Matrix](Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$, then the corresponding eigenspace $E_{\lambda}$ is the solution space of the [homogeneous system of linear equations](Linear%20System%20General%20Solution.md) $(A - \lambda I)x = 0$.

> [!NOTE]
> Alternatively, the eigenspace $E_{\lambda}$ is the [Kernel](Kernel.md) of $A - \lambda I$

## References

1. Mathematics for Machine Learning, Ch. 4, p. 106
