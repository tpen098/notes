---
aliases: [Gram-Schmidt Processes]
tags: [linear-algebra]
date created: Tuesday, September 20th 2022, 8:58:58 pm
date modified: Thursday, August 20th 2026, 7:01:45 pm
---

# Gram-Schmidt Process

## Statement

Given a non-[[Orthogonal]] [[Basis]] $b_1, \ldots, b_k$ collected as the columns of a [[Matrix]] $B = [b_1, \ldots, b_k]$, [[Elementary Transformations#Gaussian Elimination|Gaussian Elimination]] (without row swaps) can be applied to the following [[Linear System#Augmented Matrix Form|Augmented Matrix]] until the left block is upper triangular.

$$
[B^{\top} B|B^{\top}]
$$

The rows of the resulting right block are the mutually [[Orthogonal]] vectors $u_1^{\top}, \ldots, u_k^{\top}$ produced by [[Gram-Schmidt Orthogonalization]]; dividing each by its [[Norm]] gives an [[Orthonormal Basis]] of $span[b_1, \ldots, b_k]$.

> [!warning]
> MML writes this as $[\tilde{B}\tilde{B}^{\top}|\tilde{B}]$, which only works if the basis vectors are the **rows** of $\tilde{B}$. With the basis vectors as columns, the elimination orthogonalises the rows of $B$ instead, which in general do not span the same space. The output is also only orthogonal, not yet orthonormal.

## References

1. Mathematics for Machine Learning, Ch. 3, p. 79
