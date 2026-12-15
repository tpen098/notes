---
aliases: [Orthonormal Bases]
tags: [linear-algebra]
status: refined
date created: 2022-09-20T20:32:59
date modified: 2026-08-21T14:21:36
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
