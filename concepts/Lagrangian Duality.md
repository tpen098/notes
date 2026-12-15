---
aliases: [Lagrangian Dual Problem]
tags: [optimization]
status: refined
date created: 2022-11-15T14:24:00
date modified: 2026-08-21T09:59:07
---

# Lagrangian Duality

## Definition

Given a [Constrained Optimization](Constrained%20Optimization.md) or [Primal Problem](Constrained%20Optimization.md), with _primal variables_ $\theta$, the [Lagrangian Dual Problem](Lagrangian%20Duality.md) is given as the following

$$
\max_{\lambda\in \mathbb{R}^m} \mathfrak{D}(\lambda),
\lambda \geq 0
$$

Where $\lambda$ are the [Dual Variables](Lagrange%20Multiplier.md) and the dual function is the minimum of the [Lagrangian](Lagrange%20Multiplier.md) $\mathfrak{L}$ over the primal variables

$$
\mathfrak{D}(\lambda)
= \min_{\theta \in \mathbb{R}^D} \mathfrak{L}(\theta, \lambda)
$$

## References

1. Mathematics for Machine Learning, p. 234
