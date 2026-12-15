---
tags: [linear-algebra]
aliases: [Inner Products]
date created: Tuesday, September 20th 2022, 1:11:56 pm
date modified: Sunday, August 23rd 2026, 11:53:02 am
---

# Inner Product

## Definition

A [Symmetric Positive Definite](Symmetric%20Positive%20Definite.md) [Bilinear Mapping](Bilinear%20Mapping.md) $\Omega: V \times V \rightarrow \mathbb{R}$ is defined as an Inner Product on [Vector Space](Vector%20Space.md) $V$ [^1]

$$\Omega(x, y) = \langle x, y \rangle$$

Alternatively, it is also defined as the following pair

$$
(V, \langle \cdot, \cdot \rangle)
$$

> [!TLDR] TLDR
> [Inner Product](Inner%20Product.md) is a measure of similarity

## With Respect to a Basis

Consider a $n$ dimensional [Vector Space](Vector%20Space.md) $V$ with an [Inner Product](Inner%20Product.md) $\langle \cdot, \cdot\rangle: V \times V \rightarrow \mathbb{R}$ and an ordered [Basis](Basis.md) $B = (b_1,\ldots,b_n)$ of $V$.

Since any vector in $V$ can be written as a [Linear Combination](Linear%20Combination.md) of the basis vectors, the following holds:

$$
\langle x,y\rangle
=
\left\langle
\sum_{i=1}^n\psi_ib_i,\sum_{j=1}^n\lambda_j b_j
\right\rangle
=
\sum_{i=1}^n\sum_{j=1}^n
\psi_i \langle b_i, b_j \rangle \lambda_j
= \hat{x}^{\top} A \hat{y}
$$

## Inner Product Matrix

The [Symmetric Positive Definite](Symmetric%20Positive%20Definite.md) [Matrix](Matrix.md) $A$ represents the [Inner Product](Inner%20Product.md) with respect to [Basis](Basis.md) $B$ (it is not itself the inner product)

$$
A
=
\begin{bmatrix}
	\langle b_1, b_1 \rangle & \ldots & \langle b_1, b_n \rangle \\
	\vdots & \ddots & \vdots \\
	\langle b_n, b_1 \rangle & \ldots & \langle b_n, b_n \rangle
\end{bmatrix}
=
[a_{ij} := \langle b_i, b_j \rangle]
$$

The vectors $\hat{x}, \hat{y}$ are the coordinates of $x, y$ with respect to the basis $B$

$$
\hat{x}
=
\begin{bmatrix}
\psi_1 \\ \ldots \\ \psi_n
\end{bmatrix}

\hat{y}
=
\begin{bmatrix}
\lambda_1 \\ \ldots \\ \lambda_n
\end{bmatrix}
$$

## Example

Consider the [Vector Space](Vector%20Space.md) $V = \mathbb{R}^2$. The following is an example of an inner product since it is a [Symmetric Positive Definite](Symmetric%20Positive%20Definite.md) [Bilinear Mapping](Bilinear%20Mapping.md).

$$
\langle x, y \rangle :=
	x_1 y_1 - (x_1 y_2 + x_2 y_1) + 2 x_2 y_2
$$

> [!tip]
> The [Dot Product](Dot%20Product.md) is a common example of an inner product.

## Norm Induction

- The [Inner Product](Inner%20Product.md) induces a [Norm](unrefined/Norm.md) (but not vice versa)
- Not all [Norms](unrefined/Norm.md) can be written as an [Inner Product](Inner%20Product.md) (e.g. [Manhattan Norm](Manhattan%20Norm.md))

## References

[^1]: Mathematics for Machine Learning, Ch. 3, pp. 72-73
