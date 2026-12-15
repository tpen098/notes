---
tags: [linear-algebra]
aliases: [Orthogonal Matrices]
date created: Tuesday, September 20th 2022, 7:04:25 pm
date modified: Friday, August 21st 2026, 2:20:19 pm
---

# Orthogonal Matrix

## Condition

A [Square Matrix](unrefined/Square%20Matrix.md) is an [Orthogonal Matrix](Orthogonal%20Matrix.md) if and only if its columns are [Orthonormal](Orthonormal.md)

$$
A A^{\top} = I = A^{\top} A
$$

## Implications for Inverse

The [Matrix Inverse](Matrix%20Inverse.md) of an [Orthogonal Matrix](Orthogonal%20Matrix.md) is equal to its [Matrix Transpose](Matrix%20Transpose.md)

$$
	A^{-1} = A^{\top}
$$

## Length Invariance

Using the [Dot Product](Dot%20Product.md), the [Length](unrefined/Norm.md) of a [Vector](Vector%20Space.md) $x$ is not changed when [transformed](Transformation%20Matrix.md) using an [Orthogonal Matrix](Orthogonal%20Matrix.md) $A$.

$$
\lVert A x\rVert^2
=
(Ax)^{\top}(Ax)
=
x^{\top}A^{\top}Ax
=
x^{\top}Ix
=
\lVert x\rVert^2
$$

## Angle Invariance

Using the [Dot Product](Dot%20Product.md), the [Angle](Angle.md) between [Vectors](Vector%20Space.md), $x, y$, is not changed when both are transformed with [Orthogonal Matrix](Orthogonal%20Matrix.md) $A$.

$$
\begin{align}
\cos{\omega}
&=
\dfrac{(A x)^{\top} (Ay)}
	  {\lVert A x\rVert \lVert A y\rVert}
\\
&=
\dfrac{x^{\top} A^{\top} A y}
	  {\sqrt{
	  x^{\top} A^{\top} A x
	  y^{\top} A^{\top} A y}}
\\
&=
\dfrac{x^{\top} y}
	  {\lVert x\rVert \lVert y\rVert}
\end{align}
$$

## References

1. Mathematics for Machine Learning, Ch.3, p. 78
