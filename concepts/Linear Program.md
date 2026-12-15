---
aliases: [Linear Programming]
tags: [optimization]
date created: Tuesday, November 15th 2022, 3:27:16 pm
date modified: Friday, August 21st 2026, 10:08:46 am
---

# Linear Program

## Definition

A [Linear Program](Linear%20Program.md) is a special case of the [Constrained Optimization](Constrained%20Optimization.md) wherein a linear [Function](Function.md) $c^{\top}\theta$ is minimized, with the constraint that the [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times d}$ [Multiplied](unrefined/Matrix%20Multiplication.md) by $\theta$ must be less than or greater [Vector](Vector%20Space.md) $b\in \mathbb{R}^m$, as shown below. [^1]

$$
\min_{x \in \mathbb{R}^D} c^{\top}\theta, Ax \leq b
$$

## References

[^1]: Mathematics for Machine Learning, p. 239
