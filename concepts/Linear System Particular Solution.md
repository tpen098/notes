---
tags: [linear-algebra]
aliases: [Linear System Special Solution, Particular Solution, Particular Solutions, Special Solution, Special Solutions]
date created: Wednesday, October 19th 2022, 2:24:25 pm
date modified: Friday, August 21st 2026, 10:12:07 am
---

# Linear System Particular Solution

## Definition

The [[Linear System Particular Solution|Particular Solution]] or [[Linear System Particular Solution|Special Solutions]] of a [[Linear System]] is any one column [[Vector Space|Vector]] $x_p$ that solves $Ax = b$

## Example

Given the following [Matrix](Matrix.md) already in [Matrix Row Reduced Row Echelon Form](Matrix%20Row%20Reduced%20Row%20Echelon%20Form.md)

$$
\begin{bmatrix}
	1 & 0 & 8 & -4 \\
	0 & 1 & 2 & 12 \\
\end{bmatrix}
\begin{bmatrix}
	x_1 \\ x_2 \\ x_3 \\ x_4
\end{bmatrix}
=
\begin{bmatrix}
	42 \\ 8
\end{bmatrix}
$$

A particular solution is the following column [[Vector Space|Vector]]

$$
\begin{bmatrix}
	x_1 \\ x_2 \\ x_3 \\ x_4
\end{bmatrix}
=
\begin{bmatrix}
	42 \\ 8 \\ 0 \\ 0
\end{bmatrix}
$$

> [!tip] Free Variables
> Set the free variables (those of the non-pivot columns, here $x_3, x_4$) to zero; the pivot variables can then be read off the right-hand side

## References

1. Mathematics for Machine Learning, Ch.2, pp. 27-33
