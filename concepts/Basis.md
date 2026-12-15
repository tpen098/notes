---
aliases:
  - Bases
tags:
  - linear-algebra
status: refined
date created: Thursday, September 15th 2022, 10:12:28 pm
date modified: Tuesday, August 18th 2026, 9:16:03 pm
---

# Basis

## Definition

A [Linearly Independent](Linear%20Independence.md) [Generating Set](Generating%20Set.md) of $V$ is called a [Basis](Basis.md) of $V$. Equivalently, a [Basis](Basis.md) is a minimal [Generating Set](Generating%20Set.md) (no proper subset still spans $V$), or a maximal [Linearly Independent](Linear%20Independence.md) set of [Vectors](Vector%20Space.md) in $V$.

Every [Vector](Vector%20Space.md) of $V$ is a [Linear Combination](Linear%20Combination.md) of the [Basis](Basis.md) [Vectors](Vector%20Space.md), and this representation is unique: the coefficients of the [Linear Combination](Linear%20Combination.md) are uniquely determined by the vector.

> [!NOTE] Non-unique Property
> Every [Vector Space](Vector%20Space.md) possesses a [Basis](Basis.md) and there is no unique [Basis](Basis.md). However, all [Basis](Basis.md) have the same number of [Elements](Set%20Membership.md).

## Procedure to Find the Basis of a Subspace

1. Write the spanning [Vectors](Vector%20Space.md) as columns of a new [Matrix](Matrix.md)
2. Determine the [Matrix Row Echelon Form](Matrix%20Row%20Echelon%20Form.md)
3. The [Spanning](Span.md) [Vectors](Vector%20Space.md) associated with the [pivot columns](Matrix.md#Pivot) are the [Basis](Basis.md)

### Example

For a [Vector Subspace](Vector%20Subspace.md) $U \subseteq \mathbb{R}^5$ spanned by the [Vectors](Vector%20Space.md):

$$
x_1 =
\begin{bmatrix}
1 \\ 2 \\ - 1 \\ -1 \\ -1 \\
\end{bmatrix},
x_2 =
\begin{bmatrix}
2 \\ -1 \\ 1 \\ 2 \\ -2 \\
\end{bmatrix},
x_3 =
\begin{bmatrix}
3 \\ -4 \\ 3 \\ 5 \\ -3 \\
\end{bmatrix},
x_4 =
\begin{bmatrix}
-1 \\ 8 \\ -5 \\ -6 \\ 1 \\
\end{bmatrix}
$$

The first step would be to convert the spanning columns into a [Matrix](Matrix.md)

$$
\begin{bmatrix}
x_1 & x_2 & x_3 & x_4
\end{bmatrix}
=
\begin{bmatrix}
1 & 2 & 3 & -1 \\
2 & -1 & -4 & 8 \\
-1 & 1 & 3 & -5 \\
-1 & 2 & 5 & -6 \\
-1 & -2 & -3 & 1 \\
\end{bmatrix}
$$

The second step is to convert the [Matrix](Matrix.md) into [Matrix Row Echelon Form](Matrix%20Row%20Echelon%20Form.md)

$$
\begin{bmatrix}
1 & 2 & 3 & -1 \\
2 & -1 & -4 & 8 \\
-1 & 1 & 3 & -5 \\
-1 & 2 & 5 & -6 \\
-1 & -2 & -3 & 1 \\
\end{bmatrix}
\rightarrow
\begin{bmatrix}
1 & 2 & 3 & -1 \\
0 & 1 & 2 & -2 \\
0 & 0 & 0 & 1 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 \\
\end{bmatrix}
$$

From the resulting [Matrix](Matrix.md), column [Vectors](Vector%20Space.md) $x_1, x_2, x_4$ are a [Basis](Basis.md) of $U$

## References

1. Mathematics for Machine Learning, ch.2, pp. 44-47, 50-51
