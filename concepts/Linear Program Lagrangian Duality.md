---
aliases: [Linear Program Lagrangian]
tags: [optimization]
status: refined
date created: Tuesday, November 15th 2022, 3:36:39 pm
date modified: Friday, August 21st 2026, 10:09:06 am
---

# Linear Program Lagrangian Duality

## Derivation

The [Lagrangian](Lagrange%20Multiplier.md) of a [Linear Program](Linear%20Program.md) is given as the following

$$
\begin{align}
\mathfrak{L}(\theta, \lambda)
&= c^{\top}\theta + \lambda ^{\top}(A\theta-b) \\
&= (c + A^{\top} \lambda)^{\top}\theta - \lambda ^{\top}b
\end{align}
$$

The [Lagrangian](Lagrange%20Multiplier.md) is affine in $\theta$, so its minimum over $\theta$ is $-\infty$ unless the coefficient of $\theta$ vanishes. Setting the [Derivative](Derivative.md) with respect to $\theta$ to zero gives this condition

$$
c+A^{\top}\lambda = 0
$$

and under it $\mathfrak{D}(\lambda) = \min_{\theta} \mathfrak{L}(\theta, \lambda) = -\lambda^{\top}b$.

## Definition

This results to the [Lagrangian Duality](Lagrangian%20Duality.md) taking the following form.

$$
\begin{align}
\max_{\lambda \in \mathbb{R}^m}
-\lambda ^{\top} b \\
c + A^{\top}\lambda
= 0, \lambda \geq 0
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 239-240
