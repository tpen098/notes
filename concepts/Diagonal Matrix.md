---
tags: [linear-algebra]
status: refined
aliases: [Diagonal Matrices]
date created: 2022-10-19T15:49:05
date modified: 2026-08-18T21:47:10
---

# Diagonal Matrix

## Definition

A [Diagonal Matrix](Diagonal%20Matrix.md) is a [Square Matrix](Square%20Matrix.md) wherein all non-diagonal elements in the [Matrix](Matrix.md) are zero-valued. [^1] [^2]

$$D_n =
\begin{bmatrix}
	d_1 & 0 & 0 & \ldots & 0 \\
	0 & d_2 & 0 &\ldots & 0 \\
	0 & 0 & d_3 & \ldots & 0 \\
	\vdots & \vdots & \vdots &\ddots & \vdots \\
	0 & 0 & 0 &\ldots & d_n
\end{bmatrix}
$$

## Determinant of a Diagonal Matrix

$$
det(D_n) = \prod_{i=1}^{n} d_{i}
$$

## Inverse of a Diagonal Matrix

$$
D_n^{-1} =
\begin{bmatrix}
	d_1^{-1} & 0 & 0 & \ldots & 0 \\
	0 & d_2^{-1} & 0 &\ldots & 0 \\
	0 & 0 & d_3^{-1} & \ldots & 0 \\
	\vdots & \vdots & \vdots &\ddots & \vdots \\
	0 & 0 & 0 &\ldots & d_n^{-1}
\end{bmatrix}
$$

> [!warning] Division by Zero
> This holds assuming all diagonal components are nonzero.

## Powers of a Diagonal Matrix

$$
D_n^k =
\begin{bmatrix}
	d_1^k & 0 & 0 & \ldots & 0 \\
	0 & d_2^k & 0 &\ldots & 0 \\
	0 & 0 & d_3^k & \ldots & 0 \\
	\vdots & \vdots & \vdots &\ddots & \vdots \\
	0 & 0 & 0 &\ldots & d_n^k
\end{bmatrix}
$$

[^1]: Mathematics for Machine Learning, Ch.4, pp. 115-116

[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1215
