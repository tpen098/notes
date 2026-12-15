---
aliases: []
tags:
  - optimization
status: refined
date created: 2022-11-15T14:36:34
date modified: 2026-08-20T16:04:56
---

# Weak Duality

## Statement

The optimal value of the _primal problem_ in a [Constrained Optimization](Constrained%20Optimization.md) problem is always greater than or equal to the optimal value of its [Lagrangian Dual Problem](Lagrangian%20Duality.md), by the [MinMax Inequality](MinMax%20Inequality.md). The left side below equals the primal problem, since $\max_{\lambda \geq 0} \mathfrak{L}(\theta, \lambda)$ is $f(\theta)$ for feasible $\theta$ and $\infty$ otherwise

$$
\min_{\theta \in \mathbb{R}^D}
\max_{\lambda \geq 0}
\mathfrak{L}(\theta, \lambda)
\geq
\max_{\lambda \geq 0}
\min_{\theta \in \mathbb{R}^D}
\mathfrak{L}(\theta, \lambda)
$$

## References

1. Mathematics for Machine Learning, p. 235
