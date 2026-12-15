---
aliases: [Quadratic Program Lagrangian]
tags: [optimization]
status: refined
date created: Tuesday, November 15th 2022, 3:36:39 pm
date modified: Friday, August 21st 2026, 2:37:51 pm
---

# Quadratic Program Lagrangian Duality

## Derivation

The [Lagrangian](Lagrange%20Multiplier.md) of a [Quadratic Program](Quadratic%20Program.md) is given as the following

$$
\begin{align}
\mathfrak{L}(\theta, \lambda) &
= \dfrac{1}{2} \theta ^{\top} Q \theta
+ c^{\top}\theta
+ \lambda^{\top}(A\theta-b) \\
&
= \dfrac{1}{2} \theta ^{\top} Q \theta
+ (c+A^{\top}\lambda)^{\top}\theta
- \lambda ^{\top}b \\
\end{align}
$$

If the [Derivative](Derivative.md) of both sides were taken with respect to $\theta$ for minimization, then the equation takes the following form

$$
Q\theta + (c+A^{\top}\lambda) = 0
$$

Assuming $Q$ is [Symmetric Positive Definite](Symmetric%20Positive%20Definite.md) (so the [Lagrangian](Lagrange%20Multiplier.md) is strictly [Convex](Convex.md) in $\theta$, the stationary point is its minimum, and $Q$ is [Invertible](Matrix%20Inverse.md)), the form changes to the following

$$
\theta = -Q^{-1}(c+A^{\top}\lambda)
$$

## Definition

Substituting the value of $\theta$ into the [Lagrangian](Lagrange%20Multiplier.md), the [Lagrangian Duality](Lagrangian%20Duality.md) takes the following form

$$
\begin{align}
\max_{\lambda \in \mathbb{R}^m}
-\frac{1}{2}
(c+A^{\top}\lambda)^{\top}
Q^{-1}(c+A^{\top}\lambda)
- \lambda ^{\top}b
,\lambda \geq 0
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 241-242
