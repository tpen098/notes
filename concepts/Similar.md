---
tags: [linear-algebra]
status: refined
aliases: [Similar, Similar Matrices]
date created: Monday, October 17th 2022, 6:10:13 pm
date modified: Sunday, August 23rd 2026, 10:34:33 am
---

# Similar

## Definition

Two [Square Matrices](Square%20Matrix.md) $A, \tilde{A}$ are considered [Similar Matrices](Similar.md) if there exists an invertible [Matrix](Matrix.md) $S$ such that $\tilde{A} = S^{-1}AS$. Similar matrices share the same [Matrix Determinant](Matrix%20Determinant.md), but the converse does not hold.

## Property

For two [Similar Matrices](Similar.md) $A, \tilde{A} \in \mathbb{R}^{n \times n}, \exists S \in \mathbb{R}^{n \times n}$ such that the following holds:

$$
\tilde{A} = S^{-1}AS
$$

$$
det(\tilde{A}) = det(S^{-1}AS) = det(A)det(S^{-1}S)=det(A)
$$

## Eigenvalue Similarity Between Similar Matrices

Similar matrices possess the same [Eigenvalues](Eigenvalue%20Equation.md).

## References

1. Mathematics for Machine Learning, Ch. 2.7.2, p. 56; Ch. 4, pp. 103, 106
