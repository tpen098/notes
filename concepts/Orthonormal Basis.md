---
aliases: [Orthonormal Bases]
tags: [linear-algebra]
status: refined
date created: Tuesday, September 20th 2022, 8:32:59 pm
date modified: Friday, August 21st 2026, 2:21:36 pm
---

# Orthonormal Basis

## Statement

Consider an $n$-dimensional [Vector Space](Vector%20Space.md) $V$ and [Basis](Basis.md) $B = \{ b_1, \ldots, b_n \}$ of $V$.

If the following holds (the basis vectors are pairwise [Orthogonal](Orthogonal.md) and each has unit [Norm](Norm.md), i.e. they are [Orthonormal](Orthonormal.md)) then the basis is an [Orthonormal Basis](Orthonormal%20Basis.md)

$$
\begin{cases}
	\langle b_i, b_j \rangle = 0 & i \neq j \\
	\langle b_i, b_i \rangle = 1
\end{cases}
$$

## References

1. Mathematics for Machine Learning, Ch. 3, p. 79
