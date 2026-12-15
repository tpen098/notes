---
tags:
  - linear-algebra
status: refined
aliases:
  - Lower Triangular Matrices
date created: 2022-10-19T12:28:20
date modified: 2026-08-21T10:20:02
---

# Lower Triangular Matrix

## Definition

A [Lower Triangular Matrix](Lower%20Triangular%20Matrix.md) is a [Square Matrix](Square%20Matrix.md) wherein all elements to the right and above the diagonal components are zero. [^1]

$$
A = [a_{ij}]:
\begin{cases}
	 a_{ij} = 0 & i < j\\
\end{cases}
$$

$$
A_{n \times n} = \begin{bmatrix}
	a_{11} & 0 & 0 & \ldots & 0 \\
	\vdots & \vdots & \ldots &\ddots & \vdots \\
	a_{(n-2)1} & \ldots & a_{(n-2)(n-2)} & 0 & 0 \\
	a_{(n-1)1} & \ldots & a_{(n-1)(n-2)} & a_{(n-1)(n-1)} & 0 \\
	a_{n1} & \ldots & a_{n(n-2)} & a_{n(n-1)} & a_{nn}
	\end{bmatrix}
$$

## References

[^1]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1216
