---
aliases: [Solving a Linear System]
tags: [linear-algebra]
status: refined
date created: 2022-09-12T15:27:47
date modified: 2026-08-21T15:12:35
---

# Solving Linear Systems

## Gaussian Elimination

Using [Gaussian Elimination](Elementary%20Transformations.md#Gaussian%20Elimination), the [Matrix](Matrix.md) can be converted into [Matrix Row Echelon Form](Matrix%20Row%20Echelon%20Form.md). In this form, the [Matrix](Matrix.md) can be reverted into a system of [Linear Equations](Linear%20Equation.md) and more conveniently solved using back substitution [^1]

### Example

$$
\left[\begin{array}{rrr|r}
	  1 & 1 & 2 & 8 \\
	  0 & 1 & -5 & -9 \\
	  0 & 0 & 1 & 2 \\
\end{array}\right]
$$

$$
\begin{align}
	 x_3 &= 2 \\
	 x_2 &= -9 + 5 x_3 =1 \\
	 x_1 &= 8 - x_2 - 2x_3 = 3
\end{align}
$$

> [!warning]
> If a row has zero entries but a non-zero $b$, then there is no solution or it is inconsistent

## Gauss-Jordan Reduction

Using [Gauss-Jordan Reduction](Elementary%20Transformations.md#Gauss-Jordan%20Reduction), the [Matrix](Matrix.md) can be converted into [Matrix Row Reduced Row Echelon Form](Matrix%20Row%20Reduced%20Row%20Echelon%20Form.md). When reverted back into a system of [Linear Equations](Linear%20Equation.md), the value of each variable is already apparent from the position of the leading entries. [^1] [^2]

### Example

$$
\left[\begin{array}{rrr|r}
  1 & 0 & 0 & 3 \\
  0 & 1 & 0 & 1 \\
  0 & 0 & 1 & 2 \\
\end{array}\right]
$$

$$
\begin{align}
	 x_3 &= 2 \\
	 x_2 &= 1 \\
	 x_1 &= 3
\end{align}
$$

## Using the Inverse

If $A$ or the [coefficient matrix](Linear%20System.md#Compact%20Matrix%20Representation) is [Invertible](Matrix%20Inverse.md), then the system of [Linear Equations](Linear%20Equation.md) $Ax = b$ has a unique solution $x = A^{-1}b$ [^3]

### Example

$$(1)
\begin{cases}
	 2x + 3y + z = -1 \\
	 3x + 3y + z = 1 \\
	 2x + 4y + z = -2 \\
\end{cases}

\;\;\;
(2)
\begin{cases}
	 2x + 3y + z = 4 \\
	 3x + 3y + z = 8 \\
	 2x + 4y + z = 5 \\
\end{cases}
$$

$$
A =
\begin{bmatrix}
	2 & 3 & 1 \\ 3 & 3 & 1 \\ 2 & 4 & 1 \\
\end{bmatrix}
\rightarrow
A^{-1} =
\begin{bmatrix}
	-1 & 1 & 0 \\ -1 & 0 & 1 \\ 6 & -2 & -3 \\
\end{bmatrix}
$$

$$
\textbf{x}_1 = A^{-1} \mathbf{b} =
\begin{bmatrix}
	-1 & 1 & 0 \\ -1 & 0 & 1 \\ 6 & -2 & -3 \\
\end{bmatrix}
\begin{bmatrix}
	-1 \\ 1 \\ -2
\end{bmatrix}
=
\begin{bmatrix}
	2 \\ -1 \\ -2
\end{bmatrix}
$$

$$
\textbf{x}_2 = A^{-1} \mathbf{b} =
\begin{bmatrix}
	-1 & 1 & 0 \\ -1 & 0 & 1 \\ 6 & -2 & -3 \\
\end{bmatrix}
\begin{bmatrix}
	4 \\ 8 \\ 5
\end{bmatrix}
=
\begin{bmatrix}
	4 \\ 1 \\ -7
\end{bmatrix}
$$

> [!tip]
> This method is more intensive than prior methods due to needing the [Matrix Inverse](Matrix%20Inverse.md) but it is best for multiple systems with the same coefficient matrix but different $b$ column vector.

[^1]: Elementary Linear Algebra, 6th ed., Ch. 1, pp. 1-10, 14-15, 19-24

[^2]: Mathematics for Machine Learning, Ch. 2.3, pp. 31, 34

[^3]: Elementary Linear Algebra, 6th ed., Ch. 2, pp. 53-56, 83-84
