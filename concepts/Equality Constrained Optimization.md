---
aliases: [Equality Constrained Optimizations]
tags: [optimization]
status: refined
date created: 2022-11-15T14:28:26
date modified: 2026-08-21T15:46:46
---

# Equality Constrained Optimization

## Definition

Given a real-valued [Function](Function.md) $f: \mathbb{R}^D \to \mathbb{R}$, [Equality Constrained Optimization](Equality%20Constrained%20Optimization.md) is the [Constrained Optimization](Constrained%20Optimization.md) defined as the minimization of the [Function](Function.md) $f$ with respect to its arguments $\theta$ while satisfying the condition $g_{i}(\theta) \leq 0, \forall i$ and $h_{j}(\theta) = 0, \forall j$

$$
\min_{\theta} f(\theta)
, g_{i}(\theta) \leq 0,\forall i
, h_{j}(\theta) = 0, \forall j
$$

## References

1. Mathematics for Machine Learning, pp. 235-236
