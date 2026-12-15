---
aliases: []
tags:
  - optimization
status: refined
date created: Tuesday, November 15th 2022, 2:36:34 pm
date modified: Thursday, August 20th 2026, 4:04:56 pm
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
