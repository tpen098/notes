---
aliases: [Matrix Inverses, Regular, Nonsingular, Inverse, Invertible]
tags: [linear-algebra]
status: refined
date created: Monday, September 12th 2022, 3:27:48 pm
date modified: Friday, August 21st 2026, 1:26:57 pm
---

# Matrix Inverse

## Row Reduced Echelon Form Method

The [Matrix Inverse](Matrix%20Inverse.md) of a [Square Matrix](Square%20Matrix.md) can be obtained by treating its [Identity Matrix](Identity%20Matrix.md) as the solution in an [augmented matrix](Linear%20System.md#Augmented%20Matrix%20Form), and then converting the left side into [Matrix Row Reduced Row Echelon Form](Matrix%20Row%20Reduced%20Row%20Echelon%20Form.md).

$$
\begin{align}
	I_n &= \left(\prod E_i\right)A \\
	A^{-1} &= \left(\prod E_i\right)
\end{align}
$$

$$
\begin{align}
	\left(\prod E_i\right) [A | I_n]
		&= \left[\left(\prod E_i\right) A | \left(\prod E_i\right) I_n \right] \\
	\left(\prod E_i\right) [A | I_n]
		&= [I_n | A^{-1}]
\end{align}
$$

> [!note]
> If the inverse of a matrix exists, the matrix is called **regular**, **invertible**, or **nonsingular**

> [!warning]
> If the left side matrix cannot be converted into the identity matrix using row operations, then it is singular (or it's not invertible)

## Example

$$
\begin{align}
	A = \begin{bmatrix}
		2 & 0 & 6 \\ -1 & 5 & 3 \\ 1 & 3 & -1
	\end{bmatrix}
	\rightarrow
	\left[\begin{array}{rrr|rrr}
		 2 & 0 & 6 & 1 & 0 & 0 \\
		-1 & 5 & 3 & 0 & 1 & 0 \\
		 1 & 3 & -1 & 0 & 0 & 1 \\
	\end{array}\right]
	\\
	\begin{array}{r}
		R_2 + (1/2)R_1 \\
		R_3 - (1/2)R_1
	\end{array}
	\left[\begin{array}{rrr|rrr}
		 2 & 0 & 6 & 1 & 0 & 0 \\
		 0 & 5 & 6 & 1/2 & 1 & 0 \\
		 0 & 3 & -4 & -1/2 & 0 & 1 \\
	\end{array}\right]
	\\
	\begin{array}{r}
		R_3 - (3/5)R_2
	\end{array}
	\left[\begin{array}{rrr|rrr}
		 2 & 0 & 6 & 1 & 0 & 0 \\
		 0 & 5 & 6 & 1/2 & 1 & 0 \\
		 0 & 0 & -38/5 & -4/5 & -3/5 & 1 \\
	\end{array}\right]
	\\
	\begin{array}{r}
		(1/2)R_1 \\
		(-5/38)R_3
	\end{array}
	\left[\begin{array}{rrr|rrr}
		 1 & 0 & 3 & 1/2 & 0 & 0 \\
		 0 & 5 & 6 & 1/2 & 1 & 0 \\
		 0 & 0 & 1 & 2/19 & 3/38 & -5/38 \\
	\end{array}\right]
	\\
	\begin{array}{r}
		R_1 - 3R_3 \\
		R_2 - 6R_3
	\end{array}
	\left[\begin{array}{rrr|rrr}
		 1 & 0 & 0 & 7/38 & -9/38 & 15/38 \\
		 0 & 5 & 0 & -5/38 & 10/19 & 15/19 \\
		 0 & 0 & 1 & 2/19 & 3/38 & -5/38 \\
	\end{array}\right]
	\\
	\begin{array}{r}
		(1/5)R_2
	\end{array}
	\left[\begin{array}{rrr|rrr}
		 1 & 0 & 0 & 7/38 & -9/38 & 15/38 \\
		 0 & 1 & 0 & -1/38 & 2/19 & 3/19 \\
		 0 & 0 & 1 & 2/19 & 3/38 & -5/38 \\
	\end{array}\right]
	\\
	A^{-1} = \begin{bmatrix}
		7/38 & -9/38 & 15/38 \\
		-1/38 & 2/19 & 3/19 \\
		 2/19 & 3/38 & -5/38 \\
	\end{bmatrix}
	= \frac{1}{38}
	\begin{bmatrix}
		7 & -9 & 15 \\
		-1 & 4 & 6 \\
		 4 & 3 & -5 \\
	\end{bmatrix}
\end{align}
$$

## Inverse of 2D Square Matrix

For $A = \begin{bmatrix} a & b \\ c & d\end{bmatrix}$:

$$
A^{-1}
	= \dfrac{1}{ad - bc}
	  \begin{bmatrix} d & -b \\ -c & a\end{bmatrix}
$$

> [!warning]
> This is not applicable if $ad - bc = 0$

## Properties

| Property           | Statement                                   |
| ------------------ | ------------------------------------------- |
|                    | $(A^{-1})^{-1} = A$                         |
|                    | $(A^k)^{-1} = (A^{-1})^k$                   |
|                    | $(cA)^{-1} = \dfrac{1}{c} A^{-1}, c \neq 0$ |
|                    | $(A^{\top})^{-1} = (A^{-1})^{\top}$         |
|                    | $(AB)^{-1} = B^{-1}A^{-1}$                  |
| Right Cancellation | $AC = BC \rightarrow A = B$ ($C$ invertible) |
| Left Cancellation  | $CA = CB \rightarrow A = B$ ($C$ invertible) |

## Using Adjoint and Determinant

Assuming $A$ is an invertible square matrix, the inverse can be solved by taking the [Matrix Adjoint](Matrix%20Adjoint.md) and scaling it with the inverse of the matrix's [determinant](Matrix%20Determinant.md)

$$A^{-1} = \dfrac{1}{det(A)} Adj(A)$$

## References

1. Elementary Linear Algebra, Ch. 2, pp. 73-82
2. Elementary Linear Algebra, Ch. 3, pp. 159-160
3. Mathematics for Machine Learning, Ch. 2.2.2, pp. 24-25, 34
4. Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.2, p. 1220
