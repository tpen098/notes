---
aliases: [Linear Programming]
tags: [optimization]
status: refined
date created: Tuesday, November 15th 2022, 3:27:16 pm
date modified: Friday, August 21st 2026, 10:08:46 am
---

# Linear Program

## Definition

A [Linear Program](Linear%20Program.md) is a special case of the [Constrained Optimization](Constrained%20Optimization.md) wherein a linear [Function](Function.md) $c^{\top}\theta$ is minimized, with the constraint that the [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times d}$ [Multiplied](Matrix%20Multiplication.md) by $\theta$ must be less than or equal to the [Vector](Vector%20Space.md) $b\in \mathbb{R}^m$, as shown below. Its dual is derived in [Linear Program Lagrangian Duality](Linear%20Program%20Lagrangian%20Duality.md). [^1]

$$
\min_{\theta \in \mathbb{R}^d} c^{\top}\theta, A\theta \leq b
$$

## References

[^1]: Mathematics for Machine Learning, p. 239
