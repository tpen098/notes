---
aliases: [Marginal PDF, Marginal Probability Density Functions]
tags: [statistics-probability]
status: refined
date created: 2022-11-01T14:38:29
date modified: 2026-08-21T13:21:45
---

# Marginal Probability Density Function

## Definition

Given [Random Variables](Random%20Variable.md) $X = \{ X_{1}, \dots, X_{D} \} \in \mathbb{R}^D$, of a Continuous [Target Space](Target%20Space.md), the _Marginal [Probability Density Function](Probability%20Density%20Function.md)_ $p(x_{i})$ of $X_{i}$ with state $x_i \in \mathcal{T}_{i}$ is the density of $X_{i}$ irrespective of the other [Random Variables](Random%20Variable.md), obtained by integrating them out of the [Joint Probability Density Function](Joint%20Probability%20Density%20Function.md) (see [Sum Rule](Sum%20Rule.md)). It gives the [Probability](Probability.md) of $a_{i} \leq X_{i} \leq b_{i}$ by integration [^1] [^2]

$$
P(a_{i} \leq X_{i} \leq b_{i}) = \int_{a_{i}}^{b_{i}} p(x_{i}) \, dx_{i}
$$

[^1]: Mathematics for Machine Learning, p. 184

[^2]: Applied Statistics and Probability for Engineers, 7th ed., p. 100
