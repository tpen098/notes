---
aliases: [Gram-Schmidt Processes]
tags: [linear-algebra]
status: refined
date created: Tuesday, September 20th 2022, 8:58:58 pm
date modified: Thursday, August 20th 2026, 7:01:45 pm
---

# Gram-Schmidt Process

## Statement

Given a non-[Orthogonal](Orthogonal.md) [Basis](Basis.md) $b_1, \ldots, b_k$ collected as the columns of a [Matrix](Matrix.md) $B = [b_1, \ldots, b_k]$, [Gaussian Elimination](Elementary%20Transformations.md#Gaussian%20Elimination) (without row swaps) can be applied to the following [Augmented Matrix](Linear%20System.md#Augmented%20Matrix%20Form) until the left block is upper triangular.

$$
[B^{\top} B|B^{\top}]
$$

The rows of the resulting right block are the mutually [Orthogonal](Orthogonal.md) vectors $u_1^{\top}, \ldots, u_k^{\top}$ produced by [Gram-Schmidt Orthogonalization](Gram-Schmidt%20Orthogonalization.md); dividing each by its [Norm](Norm.md) gives an [Orthonormal Basis](Orthonormal%20Basis.md) of $span[b_1, \ldots, b_k]$.

> [!warning]
> MML writes this as $[\tilde{B}\tilde{B}^{\top}|\tilde{B}]$, which only works if the basis vectors are the **rows** of $\tilde{B}$. With the basis vectors as columns, the elimination orthogonalises the rows of $B$ instead, which in general do not span the same space. The output is also only orthogonal, not yet orthonormal.

## References

1. Mathematics for Machine Learning, Ch. 3, p. 79
