---
aliases: [Eigendecompositions]
tags: [linear-algebra]
status: refined
date created: Wednesday, October 19th 2022, 4:09:35 pm
date modified: Thursday, August 20th 2026, 6:22:34 pm
---

# Eigendecomposition

## Statement

A [Square Matrix](Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$ can be factored into the following if and only if it is [Diagonalizable](Diagonalizable.md) (i.e. not [Defective](Defective.md))

$$
A = PDP^{-1}
$$

Where $P = [p_1 \ldots p_n]$ are [Linearly Independent](Linear%20Independence.md) [Eigenvectors](Eigenvalue%20Equation.md) of $A$ that should form a [Basis](Basis.md) for $\mathbb{R}^n$, and $D$ is a [Diagonal Matrix](Diagonal%20Matrix.md) whose diagonal entries are the [Eigenvalues](Eigenvalue%20Equation.md) of $A$.

> [!Note] Orthogonality of $P$
> In general $P$ is only invertible. If $A$ is a [Symmetric Matrix](Symmetric%20Matrix.md), $P$ can be chosen to be an [Orthogonal Matrix](Orthogonal%20Matrix.md) so that $P^{-1} = P^{\top}$ (see [Spectral Theorem](Spectral%20Theorem.md))

## Geometrical Intuition

- $P^{-1}$ performs a [Basis Change](Basis%20Change.md) from the current [Basis](Basis.md) to the _Eigen basis_
- $D$ scales the vectors in the Eigen basis
- $P$ undoes the [Basis Change](Basis%20Change.md) done by $P^{-1}$

![Eigendecomposition|700](../attachments/Eigendecomposition.png)

## Derivation

$$
\begin{align}
A = PDP^{-1} &\to AP = PD\\
AP
&= A [p_1, \ldots, p_n]
= [Ap_1, \ldots, Ap_n]
\\
PD
&= [p_1, \ldots, p_n]
\begin{bmatrix}
	d_1 & \ldots & 0 \\
	\vdots & \ddots & \vdots\\
	0 & \ldots & d_n
\end{bmatrix}
= [\lambda_1 p_1, \ldots, \lambda_n p_n]
\end{align}
$$

The prior equations imply the following relation

$$
\begin{matrix}
	& A p_1 = \lambda_1 p_1 & \\
	& \vdots & \\
	& A p_n = \lambda_n p_n & \\
\end{matrix}
$$

## Determinant of the Eigendecomposition

$$
\begin{align}
det(A)
   &= det(PDP^{-1}) \\
   &= det(P)det(D)det(P^{-1}) \\
   &= det(D) \\
   &= \prod_i^nd_i = \prod_i^n \lambda_i
\end{align}
$$

## Power of the Eigendecomposition

$$
A^k = (PDP^{-1})^k = PD^kP^{-1}
$$

> [!note] Inverse Powers
> This also works for finding the Inverse of the Eigendecomposition, $A^{-1} = PD^{-1}P^{-1}$, provided all [Eigenvalues](Eigenvalue%20Equation.md) are nonzero (see [Diagonal Matrix > Inverse of a Diagonal Matrix](Diagonal%20Matrix.md#Inverse%20of%20a%20Diagonal%20Matrix))

## References

1. Mathematics for Machine Learning, Ch.4, pp. 116-119
