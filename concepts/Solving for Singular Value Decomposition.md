---
aliases: [Solving for Singular Value Decompositions]
tags: [linear-algebra]
status: refined
date created: Thursday, October 20th 2022, 10:21:15 am
date modified: Friday, August 21st 2026, 2:58:41 pm
---

# Solving for Singular Value Decomposition

## Conversion to a Symmetric, Positive Semidefinite Matrix

Convert the given [Matrix](Matrix.md) $A$ to a [Symmetric Positive Semidefinite Matrix](Symmetric%2C%20Positive%20Semidefinite.md) $S$.

$$
S = A^{\top}A
$$

## Auxiliary Eigendecomposition

Perform [Eigendecomposition](Eigendecomposition.md) on $S$

$$
S = PDP^{\top}
$$

## Singular Value Matrix Construction

The [Singular Value Matrix](Singular%20Value%20Matrix.md) is equal to the [Diagonal Matrix](Diagonal%20Matrix.md) $D$ except each element should be in square root: $\sigma_i = \sqrt{\lambda_i}$ (order the eigenvalues in descending order, and the columns of $P$ accordingly)

> [!Note] Singular Value Matrix Dimensions
> If the [Singular Value Matrix](Singular%20Value%20Matrix.md) dimension is different from the [Diagonal Matrix](Diagonal%20Matrix.md), pad zero rows or columns accordingly.

## Right-Side Change of Basis $V$ Construction

The [Matrix](Matrix.md) $V$ is simply equal to the [Matrix](Matrix.md) $P$ from the [Eigendecomposition](Eigendecomposition.md).

> [!warning] Calculate the Matrix Transposition of $V$
> The [Matrix](Matrix.md) $V$ will be used to calculate for $U$ but the [SVD](Singular%20Value%20Decomposition.md) will use the [Matrix Transpose](Matrix%20Transpose.md) of $V$ so calculate that as well.

## Left-Side Change of Basis $U$ Construction

Each column $u_i$ of $U$ with $\sigma_i \neq 0$ (i.e. $i \leq r = rk(A)$) is defined as the following

$$
u_i = \dfrac{1}{\sigma_i} Av_i
$$

If $r < m$, the remaining columns $u_{r+1}, \ldots, u_m$ are chosen to complete an [Orthonormal Basis](Orthonormal%20Basis.md) of $\mathbb{R}^m$ (e.g. with [Gram-Schmidt Orthogonalization](Gram-Schmidt%20Orthogonalization.md)).

## Example

$$
A =
\begin{bmatrix}
	1 & 0 & 1 \\ -2 & 1 & 0
\end{bmatrix}
$$

### Conversion to a Symmetric, Positive Semidefinite Matrix

$$
A^{\top}A =
\begin{bmatrix}
	1 & -2 \\ 0 & 1 \\ 1 & 0
\end{bmatrix}
\begin{bmatrix}
	1 & 0 & 1 \\ -2 & 1 & 0
\end{bmatrix}
=
\begin{bmatrix}
	5 & -2 & 1 \\
	-2 & 1 & 0 \\
	1 & 0 & 1
\end{bmatrix}
$$

### Auxiliary Eigendecomposition

$$
A^{\top}A = PDP^{\top} =
\begin{bmatrix}
	\dfrac{5}{\sqrt{30}} & 0 & -\dfrac{1}{\sqrt{6}} \\
	-\dfrac{2}{\sqrt{30}} & \dfrac{1}{\sqrt{5}} & -\dfrac{2}{\sqrt{6}} \\
	\dfrac{1}{\sqrt{30}} & \dfrac{2}{\sqrt{5}} & \dfrac{1}{\sqrt{6}}
\end{bmatrix}
\begin{bmatrix}
	6 & 0 & 0 \\
	0 & 1 & 0 \\
	0 & 0 & 0
\end{bmatrix}
{
\begin{bmatrix}
	\dfrac{5}{\sqrt{30}} & 0 & -\dfrac{1}{\sqrt{6}} \\
	-\dfrac{2}{\sqrt{30}} & \dfrac{1}{\sqrt{5}} & -\dfrac{2}{\sqrt{6}} \\
	\dfrac{1}{\sqrt{30}} & \dfrac{2}{\sqrt{5}} & \dfrac{1}{\sqrt{6}}
\end{bmatrix}
}^{\top}
$$

### Right-Side Change of Basis $V$ Construction

$$
V = P =
\begin{bmatrix}
	\dfrac{5}{\sqrt{30}} & 0 & -\dfrac{1}{\sqrt{6}} \\
	-\dfrac{2}{\sqrt{30}} & \dfrac{1}{\sqrt{5}} & -\dfrac{2}{\sqrt{6}} \\
	\dfrac{1}{\sqrt{30}} & \dfrac{2}{\sqrt{5}} & \dfrac{1}{\sqrt{6}}
\end{bmatrix}
$$

### Singular Value Matrix Construction

$$
D \to \Sigma =
\begin{bmatrix}
	\sqrt{6} & 0 & 0 \\
	0 & \sqrt{1} & 0 \\
\end{bmatrix}
$$

### Left-Side Change of Basis $U$ Construction

$$
\begin{align}
u_1 &= \dfrac{1}{\sigma_1} Av_1
=
\dfrac{1}{\sigma_1}
\begin{bmatrix}
	1 & 0 & 1 \\ -2 & 1 & 0
\end{bmatrix}
\begin{bmatrix}
	\dfrac{5}{\sqrt{30}} \\
	-\dfrac{2}{\sqrt{30}} \\
	\dfrac{1}{\sqrt{30}} \\
\end{bmatrix}
=\begin{bmatrix}
	\dfrac{1}{\sqrt{5}} \\ -\dfrac{2}{\sqrt{5}}
\end{bmatrix}
\\
u_2 &= \dfrac{1}{\sigma_2} A v_2
=
\dfrac{1}{\sigma_2}
\begin{bmatrix}
	1 & 0 & 1 \\ -2 & 1 & 0
\end{bmatrix}
\begin{bmatrix}
	0 \\
	\dfrac{1}{\sqrt{5}} \\
	\dfrac{2}{\sqrt{5}} \\
\end{bmatrix}
=
\begin{bmatrix}
	\dfrac{2}{\sqrt{5}} \\ \dfrac{1}{\sqrt{5}}
\end{bmatrix}
\\
U &=
\begin{bmatrix}
	\dfrac{1}{\sqrt{5}} & \dfrac{2}{\sqrt{5}} \\
	-\dfrac{2}{\sqrt{5}} & \dfrac{1}{\sqrt{5}} \\
\end{bmatrix}
\end{align}
$$

## References

1. Mathematics for Machine Learning, Ch.4, pp. 122-127
