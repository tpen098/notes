---
aliases: [Hessian Matrices]
tags: [linear-algebra, calculus]
date created: Sunday, August 16th 2026, 1:18:43 pm
date modified: Thursday, August 20th 2026, 7:13:27 pm
---

# Hessian Matrix

## Definition

The [Hessian Matrix](Hessian%20Matrix.md) $\nabla^2_{x_{1}, x_{2}, \dots, x_{n}} f(x_{1}, x_{2}, \dots, x_{n})$ is defined as the collection of all second-order, [Higher Order Derivatives](Higher%20Order%20Derivatives.md) of the [Function](Function.md) $f$ with respect to [Variables](Variable.md) $x_1, \dots, x_n$, represented using a [Square Matrix](unrefined/Square%20Matrix.md) as shown. If $f$ is twice continuously differentiable, the mixed partial derivatives are equal and the [Hessian Matrix](Hessian%20Matrix.md) is [Symmetric](unrefined/Symmetric%20Matrix.md).

$$
\begin{bmatrix}
\frac{ \partial^2 f }{ \partial x_{1} \partial x_{1} }  &
\frac{ \partial^2 f }{ \partial x_{1} \partial x_{2} }  & 
\dots &
\frac{ \partial^2 f }{ \partial x_{1} \partial x_{n} } \\  \\
\frac{ \partial^2 f }{ \partial x_{2} \partial x_{1} }  &
\frac{ \partial^2 f }{ \partial x_{2} \partial x_{2} }  & 
\dots &
\frac{ \partial^2 f }{ \partial x_{2} \partial x_{n} } \\  
\vdots & \vdots & \ddots & \vdots \\ \\
\frac{ \partial^2 f }{ \partial x_{n} \partial x_{1} }  &
\frac{ \partial^2 f }{ \partial x_{n} \partial x_{2} }  & 
\dots &
\frac{ \partial^2 f }{ \partial x_{n} \partial x_{n} } \\ 
\end{bmatrix}
$$

## References

1. Mathematics for Machine Learning, Ch. 5, p. 165
