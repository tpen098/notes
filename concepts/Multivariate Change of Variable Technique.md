---
aliases: []
tags: [statistics-probability]
status: refined
date created: Wednesday, November 9th 2022, 10:33:26 pm
date modified: Friday, August 21st 2026, 2:13:57 pm
---

# Multivariate Change of Variable Technique

## Probability Density Function

Let $f(x)$ be the [Probability Density Function](Probability%20Density%20Function.md) of a multivariate, continuous [Random Variable](Random%20Variable.md) $X$. If the vector-valued [Function](Function.md) $y=U(x)$ is differentiable and invertible for all values of $x$, then for corresponding values of $y$, the [Probability Density Function](Probability%20Density%20Function.md) $Y = U(X)$ is given as the following

$$
f(y) =
f_{x}(U^{-1}(y))
\cdot
\left\lvert
\det\left(
\frac{ \partial }{ \partial y } U^{-1}(y) \right)
\right\rvert
$$

## Example

Consider a [Random Variable](Random%20Variable.md) $X$ with the following states

$$
x = \begin{bmatrix}
x_{1}\\ x_{2}
\end{bmatrix}
$$

with the following [Probability Density Function](Probability%20Density%20Function.md)

$$
f \left(
\begin{bmatrix}
x_{1}\\ x_{2}
\end{bmatrix}
\right)
=
\frac{1}{2\pi} \exp
\left(
- \frac{1}{2}
\begin{bmatrix}
x_{1}\\ x_{2}
\end{bmatrix}^{\top}
\begin{bmatrix}
x_{1}\\ x_{2}
\end{bmatrix}
\right)
$$

For a [Linear Transformation](Linear%20Mapping.md) with [Matrix](Matrix.md) $A$ defined as shown

$$
A =
\begin{bmatrix}
a & b \\ c & d \\
\end{bmatrix},
A^{-1} =
\frac{1}{ad-bc}
\begin{bmatrix}
d & -b \\ -c & a \\
\end{bmatrix}
$$

The [Random Variable](Random%20Variable.md) of interest $Y$, with states formed as $y = Ax$ can be obtained using the [Multivariate Change of Variable Technique](Multivariate%20Change%20of%20Variable%20Technique.md).

$$
f_{x}(A^{-1}y)
= \frac{1}{2\pi} \exp\left( -\frac{1}{2} y^{\top} A^{-\top} A^{-1}y \right)
$$

The [Partial Derivative](Partial%20Derivative.md) of the [Matrix](Matrix.md)-vector product $A^{-1}y$ with respect to the vector $y$ is $A^{-1}$ (see [Matrix Gradient Identities](Matrix%20Gradient%20Identities.md)), so the absolute value of its [Determinant](Matrix%20Determinant.md) is

$$
\left\lvert \det\left(
\frac{ \partial }{ \partial y } A^{-1}y
\right) \right\rvert
=\lvert \det (A^{-1}) \rvert
=\frac{1}{\lvert ad-bc \rvert}
$$

The final solution can then be evaluated as shown

$$
\begin{align}
f(y)
&= f_{x}(A^{-1}y) \left\lvert \det\left(
\frac{ \partial }{ \partial y } A^{-1}y \right) \right\rvert \\
&= \frac{1}{2\pi} \exp\left( -\frac{1}{2} y^{\top} A^{-\top} A^{-1}y \right)
\lvert ad - bc \rvert^{-1}
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 219-221
