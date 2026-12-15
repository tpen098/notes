---
aliases: [Marginal Gaussian, Marginal Gaussian Distributions]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 9:01:15 pm
date modified: Friday, August 21st 2026, 10:23:20 am
---

# Marginal Gaussian Distribution

## Definition

Given a [Joint Gaussian Distribution](Joint%20Gaussian%20Distribution.md) of two [Random Variables](Random%20Variable.md) $X, Y$, the [Marginal Gaussian Distribution](Marginal%20Gaussian%20Distribution.md) can be computed by applying the [Sum Rule](Sum%20Rule.md) as shown in the following

$$
\begin{align}
p(x) &
= \int p(x, y) \, dy
= \mathcal{N}(x|\mu_{x}, \Sigma_{xx})
\\
p(y) &
= \int p(x, y) \, dx
= \mathcal{N}(y|\mu_{y}, \Sigma_{yy})
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 199-200
