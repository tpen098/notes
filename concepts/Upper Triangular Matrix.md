---
tags:
  - linear-algebra
status: refined
aliases:
  - Upper Triangular Matrices
date created: Wednesday, October 19th 2022, 12:27:37 pm
date modified: Friday, August 21st 2026, 3:42:06 pm
---

# Upper Triangular Matrix

## Definition

An [Upper Triangular Matrix](Upper%20Triangular%20Matrix.md) is a [Square Matrix](Square%20Matrix.md) wherein all elements to the left and below the diagonal components are zero. [^1]

$$
A = [a_{ij}]:
\begin{cases}
	 a_{ij} = 0 & i > j\\
\end{cases}
$$

$$
A_{n \times n} = \begin{bmatrix}
	a_{11} & a_{12} & a_{13} & \ldots & a_{1n} \\
	0 & a_{22} & a_{23} &\ldots & a_{2n} \\
	0 & 0 & a_{33} & \ldots & a_{3n} \\
	\vdots & \vdots & \ldots &\ddots & \vdots \\
	0 & 0 & 0 &\ldots & a_{nn}
	\end{bmatrix}
$$

## References

[^1]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1216
