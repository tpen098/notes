---
aliases: [Primal Problem]
tags: [optimization]
status: refined
date created: 2022-11-15T14:04:13
date modified: 2026-08-21T15:45:39
---

# Constrained Optimization

## Definition

Given a real-valued [Function](Function.md) $f: \mathbb{R}^D \to \mathbb{R}$, [Constrained Optimization](Constrained%20Optimization.md) is defined as the minimization of the [Function](Function.md) $f$ with respect to its arguments $\theta$ while satisfying the condition $g_{i}(\theta) \leq 0, \forall i$. Without constraints it is an [Unconstrained Optimization](Unconstrained%20Optimization.md); the constraints can be moved into the objective with [Lagrange Multipliers](Lagrange%20Multiplier.md).

$$
\min_{\theta} f(\theta), g_{i}(\theta) \leq 0,\forall i
$$

## References

1. Mathematics for Machine Learning, Ch. 7.2, p. 233
