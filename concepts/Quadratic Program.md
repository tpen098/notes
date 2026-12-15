---
aliases: [Quadratic Programming]
tags: [optimization, machine-learning]
date created: Tuesday, November 15th 2022, 3:44:01 pm
date modified: Friday, August 21st 2026, 2:37:18 pm
---

# Quadratic Program

## Definition

---

A [Quadratic Program](Quadratic%20Program.md) is a special case of the [Constrained Optimization](Constrained%20Optimization.md) wherein a quadratic, [Convex](unrefined/Convex.md) [Function](Function.md) $\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta$ is minimized, with the constraint that the [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times d}$ [Multiplied](unrefined/Matrix%20Multiplication.md) by $\theta$ must be less than or greater [Vector](Vector%20Space.md) $b\in \mathbb{R}^m$, as shown below

$$
\begin{align}
\min_{x \in \mathbb{R}^D}
\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta, Ax \leq b
\end{align}
$$

## References

1. Mathematics for Machine Learning, p. 241
