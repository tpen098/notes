---
aliases: [Quadratic Programming]
tags: [optimization, machine-learning]
date created: Tuesday, November 15th 2022, 3:44:01 pm
date modified: Friday, August 21st 2026, 2:37:18 pm
---

# Quadratic Program

## Definition

---

A [[Quadratic Program]] is a special case of the [[Constrained Optimization]] wherein a quadratic [[Function]] $\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta$, [[Convex]] because $Q \in \mathbb{R}^{d \times d}$ is [[Symmetric Positive Definite]], is minimized, with the constraint that the [[Matrix]] $A \in \mathbb{R}^{m \times d}$ [[Matrix Multiplication|Multiplied]] by $\theta$ must be less than or equal to the [[Vector Space|Vector]] $b\in \mathbb{R}^m$, as shown below. Its dual is derived in [[Quadratic Program Lagrangian Duality]]

$$
\begin{align}
\min_{\theta \in \mathbb{R}^d}
\dfrac{1}{2}\theta ^{\top}Q\theta+c^{\top}\theta, A\theta \leq b
\end{align}
$$

## References

1. Mathematics for Machine Learning, p. 241
