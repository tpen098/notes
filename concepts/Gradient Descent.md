---
aliases: []
tags:
  - optimization
  - machine-learning
status: refined
date created: Tuesday, November 15th 2022, 1:30:30 pm
date modified: Friday, August 21st 2026, 9:42:18 am
---

# Gradient Descent

## Definition

[Gradient Descent](Gradient%20Descent.md) is a first-order optimization [Algorithm](Algorithm.md) wherein a local minimum of a real-valued [Function](Function.md) $f: \mathbb{R}^d \to \mathbb{R}$ is obtained by taking steps proportional to the negative of the [Gradient](Partial%20Derivative.md) of the [Function](Function.md) at the current point.

$$
\theta_{i+1}
= \theta_{i}
- \epsilon_{i} ((\nabla f)(\theta_{i}))^{\top}
$$

## Effect of the Learning Rate

For a suitable _step size_ or _learning rate_ $\epsilon_{i}$, commonly $\epsilon \in [1\mu, 1]$, the sequence $f(\theta_{0}) \geq f(\theta_{1}) \geq \dots$ converges to a local minimum

If the step size is too small, the [Gradient Descent](Gradient%20Descent.md) can be slow but if the step size is too big then the [Gradient Descent](Gradient%20Descent.md) can overshoot, fail to converge, or may even diverge.

Variants include [Gradient Descent Momentum](Gradient%20Descent%20Momentum.md) and [Stochastic Gradient Descent](Stochastic%20Gradient%20Descent.md).

## References

1. Mathematics for Machine Learning, pp. 227-230
