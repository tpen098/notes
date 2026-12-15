---
aliases: [Matrix Determinants, Determinant, Determinants]
tags: [linear-algebra]
date created: Monday, September 12th 2022, 3:27:48 pm
date modified: Friday, August 21st 2026, 1:24:12 pm
---

# Matrix Determinant

## Recursive Definition Using Cofactor or Laplace Expansion

Let $A$ be a [Square Matrix](unrefined/Square%20Matrix.md). The [Matrix Determinant](Matrix%20Determinant.md) of $A$ is recursively defined as the following

$$
		det(A) = |A| = \sum_{j=1}^n (-1)^{(1+j)} a_{1j} M_{1j}
$$

where $M_{ij}$, the minor of the element $a_{ij}$, is the determinant of matrix $A$ if the $ith$ row and $jth$ column were removed

> [!note] Cofactor
> The $C_{ij} = (-1)^{(i+j)} M_{ij}$ is called the **cofactor** of element $a_{ij}$

### First Order

$$
A = \begin{bmatrix}
	a_{11}
\end{bmatrix}
$$

$$
det(A) = a_{11}
$$

### Second Order

$$
A = \begin{bmatrix}
	a_{11} & a_{12} \\
	a_{21} & a_{22} \\
\end{bmatrix}
$$

$$
\begin{align}
det(A)
&= a_{11}M_{11} - a_{12}M_{12} \\
&= a_{11}a_{22} - a_{12}a_{21}
\end{align}
$$

### Third Order

$$
A = \begin{bmatrix}
	a_{11} & a_{12} & a_{13} \\
	a_{21} & a_{22} & a_{23} \\
	a_{31} & a_{32} & a_{33} \\
\end{bmatrix}
$$

$$
\begin{align}
	det(A)
	&= a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13} \\
	&= a_{11}
		\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix}
		-a_{12}
		\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix}
		+a_{13}
		\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} \\
	&= a_{11} (a_{22}a_{33} - a_{23}a_{32})
		- a_{12} (a_{21}a_{33} - a_{23}a_{31})
		+ a_{13} (a_{21}a_{32} - a_{22}a_{31})

\end{align}
$$

## Properties

1. $det(A^{\top}) = det(A)$
2. $det(A) = 0$ if it has a zero column or zero row
3. $det(A) = 0$ if it has two identical columns or rows
4. $det(AB) = det(A)det(B)$ for square matrices $A, B$ of the same size (e.g. when $A$ is an [Elementary Matrix](Elementary%20Matrix.md))
5. $det(A^{-1}) = \dfrac{1}{det(A)}$ if A is invertible
6. The determinant is invariant to the choice of a [Basis](Basis.md) of a [Linear Mapping](Linear%20Mapping.md)

### Row Operation

Let $B$ be the matrix obtained from $A$ by one row operation.

#### Interchange Any Rows

With the row operation: [Interchanging of rows](Elementary%20Row%20Operations.md#Interchange%20Any%20Rows)

$$det(B) = -det(A)$$

#### Multiply a Row by a Nonzero Constant

With the row operation: [Multiplying a Row by a Nonzero Constant](Elementary%20Row%20Operations.md#Multiply%20a%20Row%20by%20a%20Nonzero%20Constant)

$$det(B) = kdet(A)$$

#### Add a Multiple of a Row to Another Row

With the row operation: [Adding a multiple of a row to another row](Elementary%20Row%20Operations.md#Add%20a%20Multiple%20of%20a%20Row%20to%20another%20Row)

$$ det(B) = det(A) $$

## Laplace Expansion Theorem

The [Determinant](Matrix%20Determinant.md) can be computed using any row or column (as opposed to just using the first row in the previous examples)

$$
\begin{align}
det(A)
	&= a_{i1} C_{i1} + a_{i2} C_{i2} + \ldots + a_{in} C_{in} \\
	&= a_{1j} C_{1j} + a_{2j} C_{2j} + \ldots + a_{nj} C_{nj}
\end{align}
$$

> [!tip]
> Choose the row or column with the most number of zero entries for easier calculations.

### Matrix Determinant by Row

Let $A = [a_{ij}] \in M_{n \times n} (\mathbb{R})$. The determinant of [matrix](Matrix.md) $A$ is recursively defined with row $x$ as the following

$$
		det(A) = |A| = \sum_{j=1}^n (-1)^{x+j} a_{xj} M_{xj}
$$

### Matrix Determinant by Column

Let $A = [a_{ij}] \in M_{n \times n} (\mathbb{R})$. The determinant of [matrix](Matrix.md) $A$ is recursively defined with column $y$ as the following

$$
		det(A) = |A| = \sum_{i=1}^n (-1)^{i+y} a_{iy} M_{iy}
$$

## Row Echelon Form Shortcut

The determinant of a triangular matrix (e.g. a square matrix in row echelon form) is the product of its diagonal entries. So reduce $A$ to an [Upper Triangular Matrix](unrefined/Upper%20Triangular%20Matrix.md) with row operations, take the product of the diagonal entries, and correct for the operations used
1. Multiply the determinant by $(-1)^s$ where $s$ is the number of row swaps done
2. Divide the determinant by every factor $k$ a row was scaled with (equivalently, factor $k$ out of the row as in the example below)
3. Adding a multiple of a row to another row needs no correction

### Example

$$
\begin{align*}
	&=
	\begin{vmatrix}
		  0 & 0 & 4 & -7 \\
		  3 & 4 & 1 & 7 \\
		 -2 & -2 & 1 & 0 \\
		  2 & 2 & 0 & 4 \\
	\end{vmatrix}
	\\
	&=
	(-1)
	\begin{vmatrix}
		  2 & 2 & 0 & 4 \\
		  3 & 4 & 1 & 7 \\
		 -2 & -2 & 1 & 0 \\
		  0 & 0 & 4 & -7 \\
	\end{vmatrix}
	[R_1 \leftrightarrow R_4]
	\\
	&=
	(-1)(2)
	\begin{vmatrix}
		  1 & 1 & 0 & 2 \\
		  3 & 4 & 1 & 7 \\
		 -2 & -2 & 1 & 0 \\
		  0 & 0 & 4 & -7 \\
	\end{vmatrix}
	\left[ \dfrac{1}{2} R_1 \right]
	\\
	&=
	(-1)(2)
	\begin{vmatrix}
		  1 & 1 & 0 & 2 \\
		  0 & 1 & 1 & 1 \\
		  0 & 0 & 1 & 4 \\
		  0 & 0 & 4 & -7 \\
	\end{vmatrix}
	[R_2 - 3 R_1, R_3 + 2R_1]
	\\
	&=
	(-1)(2)
	\begin{vmatrix}
		  1 & 1 & 0 & 2 \\
		  0 & 1 & 1 & 1 \\
		  0 & 0 & 1 & 4 \\
		  0 & 0 & 0 & -23 \\
	\end{vmatrix}
	[R_4 - 4R_3]
	\\
	&= (-1)^1(2)(1)(1)(1)(-23) = 46
\end{align*}
$$

## Definition Using Eigenvalues

The [Determinant](Matrix%20Determinant.md) of a [Square Matrix](unrefined/Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$ equals the product of its [Eigenvalues](Eigenvalue%20Equation.md) $\lambda_i \in \mathbb{C}$, repeated according to their algebraic multiplicity, as shown in the following.

$$
det(A) = \prod_{i=1}^{n}\lambda_i
$$

## References

1. Elementary Linear Algebra, Ch. 3, pp. 122-148
2. Mathematics for Machine Learning, Ch. 4.1, pp. 99, 102, 112
3. Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.2, p. 1221
