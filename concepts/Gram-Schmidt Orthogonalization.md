---
aliases: [Gram-Schmidt Orthogonalizations]
tags: [linear-algebra]
date created: Thursday, September 22nd 2022, 6:13:31 pm
date modified: Thursday, August 20th 2026, 7:01:24 pm
---

# Gram-Schmidt Orthogonalization

## Statement

The [[Gram-Schmidt Orthogonalization]] transforms any [[Basis]] $B = (b_1, \ldots, b_n)$ of an $n$-dimensional [[Vector Space]] $V$ into an [[Orthogonal Basis]] $U = (u_1, \ldots, u_n)$, which can be normalized into an [[Orthonormal Basis]], that [[Span|spans]] the same [[Vector Space]] $V$.

Each [[Basis]] vector $u_k$ is derived iteratively by subtracting from $b_k$ its [[Projection|Projections]] onto all previously established $u_1, \ldots, u_{k-1}$ (the sum of these projections equals the projection onto $span[u_1, \ldots, u_{k-1}]$ because the $u_i$ are [[Orthogonal]]).

$$
\begin{align}
	u_1 &:= b_1 \\
	u_k &:= b_k - \sum_{i=1}^{k-1} \pi_{u_i}(b_k), \quad k = 2, \ldots, n
\end{align}
$$

## Dot Product Formulation

Using the [Dot Product](Dot%20Product.md) as the [Inner Product](Inner%20Product.md). The generating formula reduces to the following

$$
u_k
=
b_k - \sum_{i = 1}^{k-1}
\dfrac
{b_k^{\top} u_i}
{u_i^{\top} u_i} u_i
$$

## References

1. Mathematics for Machine Learning, Ch. 3, pp. 89-90
