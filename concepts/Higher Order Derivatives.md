---
aliases: [Higher Order Derivative]
tags: [calculus]
status: refined
date created: Monday, October 24th 2022, 6:29:24 pm
date modified: Thursday, August 20th 2026, 7:14:03 pm
---

# Higher Order Derivatives

## Definition

[Derivatives](Derivative.md) or [Partial Derivatives](Partial%20Derivative.md) may be applied repeatedly or in cascade as long as the [Function](Function.md) is _differentiable_

$$
\frac{ \partial^{a_{1} + \dots + a_{n}} f}{ \partial x_n^{a_{n}} \partial x_{n-1}^{a_{n-1}} \dots \partial x_{1}^{a_{1}} }
:=
\frac{ \partial }{ \partial x_{n} }
\overset{a_{n}}{\dots}
\frac{ \partial }{ \partial x_{n} }
\frac{ \partial }{ \partial x_{n-1} }
\overset{a_{n-1}}{\dots}
\frac{ \partial }{ \partial x_{n-1} }
\dots
\frac{ \partial }{ \partial x_{1} }
\overset{a_{1}}{\dots}
\frac{ \partial }{ \partial x_{1} }
f
$$

Here $a_{i}$ is the number of times the [Partial Derivative](Partial%20Derivative.md) with respect to $x_{i}$ is applied, so the total order of the [Derivative](Derivative.md) is $a_{1} + \dots + a_{n}$.

## References

1. Mathematics for Machine Learning, pp. 164-165
