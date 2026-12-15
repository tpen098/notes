---
aliases: [Quadratic Programming]
tags: [optimization, machine-learning]
status: refined
date created: 2022-11-15T15:44:01
date modified: 2026-08-21T14:37:18
---

# Quadratic Program

## Definition

---

A [Quadratic Program](Quadratic%20Program.md) is a special case of the [Constrained Optimization](Constrained%20Optimization.md) wherein a quadratic [Function](Function.md) $\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta$, [Convex](Convex.md) because $Q \in \mathbb{R}^{d \times d}$ is [Symmetric Positive Definite](Symmetric%20Positive%20Definite.md), is minimized, with the constraint that the [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times d}$ [Multiplied](Matrix%20Multiplication.md) by $\theta$ must be less than or equal to the [Vector](Vector%20Space.md) $b\in \mathbb{R}^m$, as shown below. Its dual is derived in [Quadratic Program Lagrangian Duality](Quadratic%20Program%20Lagrangian%20Duality.md)

$$
\begin{align}
\min_{\theta \in \mathbb{R}^d}
\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta, A\theta \leq b
\end{align}
$$

## References

1. Mathematics for Machine Learning, p. 241
