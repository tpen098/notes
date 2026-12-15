---
aliases:
  - Multiplied
  - Matrix Multiplications
  - Matrix Multiply
  - Matrix Product
  - Matrix Products
tags:
  - linear-algebra
status: refined
date created: Monday, September 12th 2022, 3:27:48 pm
date modified: Friday, August 21st 2026, 1:27:58 pm
---

# Matrix Multiplication

## Statement

Let $A = [a_{ij}] \in M_{m \times p} (\mathbb{R}), B = [b_{ij}] \in M_{p \times n} (\mathbb{R})$. The [Matrix](Matrix.md) Product $AB$ is $C = [c_{ij}] \in M_{m \times n} (\mathbb{R})$ defined as the following

$$ c_{ij} = \sum_{k=1}^p a_{ik} b_{kj}$$

$$
A = \begin{bmatrix}
	a_{11} & a_{12} & \ldots & a_{1p} \\
	a_{21} & a_{22} & \ldots & a_{2p} \\
	\vdots & \vdots & \ddots & \vdots \\
	a_{m1} & a_{m2} & \ldots & a_{mp}
	\end{bmatrix}
 , B = \begin{bmatrix}
	b_{11} & b_{12} & \ldots & b_{1n} \\
	b_{21} & b_{22} & \ldots & b_{2n} \\
	\vdots & \vdots & \ddots & \vdots \\
	b_{p1} & b_{p2} & \ldots & b_{pn}
	\end{bmatrix}
 $$

$$
C
= AB
=
\begin{bmatrix}
		a_{11} & a_{12} & \ldots & a_{1p} \\
		a_{21} & a_{22} & \ldots & a_{2p} \\
		\vdots & \vdots & \ddots & \vdots \\
		a_{m1} & a_{m2} & \ldots & a_{mp}
	\end{bmatrix}
\begin{bmatrix}
		b_{11} & b_{12} & \ldots & b_{1n} \\
		b_{21} & b_{22} & \ldots & b_{2n} \\
		\vdots & \vdots & \ddots & \vdots \\
		b_{p1} & b_{p2} & \ldots & b_{pn}
\end{bmatrix}
$$

$$
C =
\begin{bmatrix}
	(a_{11}b_{11} + a_{12}b_{21} + \ldots + a_{1p}b_{p1}) &
	(a_{11}b_{12} + a_{12}b_{22} + \ldots + a_{1p}b_{p2}) &
	\ldots &
	(a_{11}b_{1n} + a_{12}b_{2n} + \ldots + a_{1p}b_{pn}) \\

	(a_{21}b_{11} + a_{22}b_{21} + \ldots + a_{2p}b_{p1}) &
	(a_{21}b_{12} + a_{22}b_{22} + \ldots + a_{2p}b_{p2}) &
	\ldots &
	(a_{21}b_{1n} + a_{22}b_{2n} + \ldots + a_{2p}b_{pn}) \\

	\vdots & \vdots & \ddots & \ldots \\

	(a_{m1}b_{11} + a_{m2}b_{21} + \ldots + a_{mp}b_{p1}) &
	(a_{m1}b_{12} + a_{m2}b_{22} + \ldots + a_{mp}b_{p2}) &
	\ldots &
	(a_{m1}b_{1n} + a_{m2}b_{2n} + \ldots + a_{mp}b_{pn}) \\
\end{bmatrix}
$$

> [!warning]
> The number of columns of $A$ must be equal to the number of rows of $B$.

## Associative Property

$$A(BC) = (AB)C$$

## Noncommutativity

In general (for $n > 1$, even for [Square Matrices](Square%20Matrix.md)) the product is not commutative:

$$AB \neq BA$$

## Identity Property

For $A \in \mathbb{R}^{m \times n}$:

$$AI_n = I_m A = A$$

## Distributive Property

$$(A + B)C = AC + BC$$

$$C(A + B) = CA + CB$$

## References

1. Elementary Linear Algebra, Ch. 2, pp. 49-53, 63-67
2. Mathematics for Machine Learning, Ch.2, pp. 22-23
3. Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1218
