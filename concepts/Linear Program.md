---
aliases: [Linear Programming]
tags: [optimization]
date created: Tuesday, November 15th 2022, 3:27:16 pm
date modified: Friday, August 21st 2026, 10:08:46 am
---

# Linear Program

## Definition

A [[Linear Program]] is a special case of the [[Constrained Optimization]] wherein a linear [[Function]] $c^{\top}\theta$ is minimized, with the constraint that the [[Matrix]] $A \in \mathbb{R}^{m \times d}$ [[Matrix Multiplication|Multiplied]] by $\theta$ must be less than or equal to the [[Vector Space|Vector]] $b\in \mathbb{R}^m$, as shown below. Its dual is derived in [[Linear Program Lagrangian Duality]]. [^1]

$$
\min_{\theta \in \mathbb{R}^d} c^{\top}\theta, A\theta \leq b
$$

## References

[^1]: Mathematics for Machine Learning, p. 239
