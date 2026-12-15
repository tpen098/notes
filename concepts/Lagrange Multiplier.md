---
aliases: [Lagrange Multipliers, Dual Variable, Dual Variables]
tags: [optimization]
status: refined
date created: Tuesday, November 15th 2022, 2:14:24 pm
date modified: Friday, August 21st 2026, 9:58:51 am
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
