---
aliases: [Projection Matrix, Projections, Projection Matrices]
tags: [linear-algebra]
status: refined
date created: Thursday, September 22nd 2022, 3:18:55 pm
date modified: Friday, August 21st 2026, 2:36:16 pm
---

# Projection

## Statement

Let $V$ be a [Vector Space](Vector%20Space.md) and $U \subseteq V$ a [Vector Subspace](Vector%20Subspace.md) of $V$.

A [Linear Mapping](Linear%20Mapping.md) $\pi: V \rightarrow U$ is called a [Projection](Projection.md) if the following holds

$$\pi^2 = \pi \circ \pi = \pi$$

## Matrices Form

Since a [Linear Mapping](Linear%20Mapping.md) can be expressed as a [Transformation Matrix](Transformation%20Matrix.md), the [Projection](Projection.md) can be defined using a Projection Matrix $\bf{P_{\pi}}$ with the following property.

$$
P_{\pi}^2
=
P_{\pi}
$$

For the orthogonal [Projection](Projection.md) onto $U = span[b_1, \ldots, b_m]$, where the [Basis](Basis.md) vectors are the columns of $B = [b_1, \ldots, b_m]$, the Projection Matrix is

$$
P_{\pi}
=
B(B^{\top}B)^{-1} B^{\top}
$$

> [!tip]
> When projecting orthogonally onto a line spanned by $b$, $P_{\pi}=\dfrac{bb^{\top}}{\lVert b \rVert^2}$

### Orthonormal Basis Projection Matrix

If the basis $B$ is an [Orthonormal Basis](Orthonormal%20Basis.md), then the [Projection](Projection.md) greatly simplifies to the following

$$
\pi_U(x) = BB^{\top} x
$$

## References

1. Mathematics for Machine Learning, Ch. 3, pp. 81-88
