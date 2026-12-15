---
aliases:
  - Bases
tags:
  - linear-algebra
date created: Thursday, September 15th 2022, 10:12:28 pm
date modified: Tuesday, August 18th 2026, 9:16:03 pm
---

# Basis

## Definition

A [[Linear Independence|Linearly Independent]] [[Generating Set]] of $V$ is called a [[Basis]] of $V$. Equivalently, a [[Basis]] is a minimal [[Generating Set]] (no proper subset still spans $V$), or a maximal [[Linear Independence|Linearly Independent]] set of [[Vector Space|Vectors]] in $V$.

Every [[Vector Space|Vector]] of $V$ is a [[Linear Combination]] of the [[Basis]] [[Vector Space|Vectors]], and this representation is unique: the coefficients of the [[Linear Combination]] are uniquely determined by the vector.

> [!NOTE] Non-unique Property
> Every [Vector Space](Vector%20Space.md) possesses a [Basis](Basis.md) and there is no unique [Basis](Basis.md). However, all [Basis](Basis.md) have the same number of [Elements](Set%20Membership.md).

## Procedure to Find the Basis of a Subspace

1. Write the spanning [[Vector Space|Vectors]] as columns of a new [[Matrix]]
2. Determine the [[Matrix Row Echelon Form]]
3. The [[Span|Spanning]] [[Vector Space|Vectors]] associated with the [[Matrix#Pivot|pivot columns]] are the [[Basis]]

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
