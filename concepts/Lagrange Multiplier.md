---
aliases: [Lagrange Multipliers, Dual Variable, Dual Variables]
tags: [optimization]
status: refined
date created: 2022-11-15T14:14:24
date modified: 2026-08-21T09:58:51
---

# Lagrange Multiplier

## Definition

---

Given a [Constrained Optimization](Constrained%20Optimization.md) problem, the constraint $g_{i}(\theta) \leq 0, \forall i$ can be embedded into the base [Function](Function.md) $f$ linearly by scaling each constraint with a multiplier $\lambda \geq 0$, known as the [Lagrange Multipliers](Lagrange%20Multiplier.md). The result is the _Lagrangian_ used in [Lagrangian Duality](Lagrangian%20Duality.md). [^1]

$$
\begin{align}
\mathfrak{L}(\theta, \lambda)
&= f(\theta)
+ \sum_{i=1}^{m}\lambda_{i} g_{i}(\theta) \\
&= f(\theta) + \lambda ^{\top} g(\theta) \\
\end{align}
$$

## References

[^1]: Mathematics for Machine Learning, pp. 233-234
