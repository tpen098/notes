---
aliases:
  - Jensen’s Inequality
tags:
  - linear-algebra
  - optimization
date created: Tuesday, November 15th 2022, 3:11:21 pm
date modified: Friday, August 21st 2026, 3:45:32 pm
---

# Convex

## Definition

Given a real-valued [Function](../Function.md) $f: \mathbb{R}^D \to \mathbb{R}$ whose [Domain](../Domain.md) is a [Convex Set](Convex%20Set.md), the [Function](../Function.md) is [Convex](Convex.md) if $\forall x, y$ in the [Domain](../Domain.md) of $f$, and for any scalar $0 \leq \theta \leq 1$, the following condition holds [^1]

$$
f(\theta x + (1 - \theta)y) \leq
\theta f(x) + (1-\theta)f(y)
$$

Jensen's inequality states that when a [Convex](Convex.md) $f$ is applied to a [Random Variable](../Random%20Variable.md) $X$, $\mathbb{E}[f(X)] \geq f(\mathbb{E}[X])$, provided the expectations exist and are finite [^2]

If $f$ is differentiable and [Convex](Convex.md), then it lies above its tangent hyperplane: for all points $x,y$ in its [Domain](../Domain.md) the following condition holds [^3]

$$
f(y) \geq f(x) + \nabla_{x}f(x)^{\top} (y-x)
$$

> [!NOTE] Positive-Semidefiniteness
> If $f$ is twice differentiable (on an open convex [Domain](../Domain.md)), then $f$ is [Convex](Convex.md) if and only if its [Hessian Matrix](../Hessian%20Matrix.md) $A = \nabla_{x}^2 f(x)$ is [positive semidefinite](../Symmetric%2C%20Positive%20Semidefinite.md) at every point $x$ of the [Domain](../Domain.md)
>
> $$\forall z \in \mathbb{R}^D: z^{\top}Az \geq 0$$

A [Convex](Convex.md) [Function](../Function.md) has the property that any local minimum is also a global minimum [^4]

## References

[^1]: Introduction to Algorithms, Ch. 33.3, p. 1025
[^2]: Introduction to Algorithms, App. C.3, p. 1194
[^3]: Introduction to Algorithms, Ch. 33.3, p. 1027
[^4]: Introduction to Algorithms, Ch. 33.3, p. 1026
